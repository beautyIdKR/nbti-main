'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import QRCode from 'qrcode';
import { analyzeStep1, analyzeStep2 } from '@/app/utils/nbtiLogic';
import type { Step1ResultType } from '@/app/utils/nbtiLogic';
import Step1Result from '@/app/components/nbti/Step1Result';
import Step2Result from '@/app/components/nbti/Step2Result';

// --- [상수 및 설정] ---
const STEPS = {
  INTRO: 'INTRO',
  STEP1_GUIDE: 'STEP1_GUIDE',
  STEP1_COMPARE: 'STEP1_COMPARE',
  STEP1_ANALYSIS: 'STEP1_ANALYSIS',
  STEP1_RESULT: 'STEP1_RESULT',
  STEP2_INTRO: 'STEP2_INTRO',
  STEP2_GUIDE: 'STEP2_GUIDE',
  STEP2_COMPARE: 'STEP2_COMPARE',
  STEP2_ANALYSIS: 'STEP2_ANALYSIS',
  FINAL_RESULT: 'FINAL_RESULT',
};

const STEP_TITLES: Record<string, string> = {
  STEP1_GUIDE: '성향 분석 (1/2)',
  STEP1_COMPARE: '사진 확인',
  STEP1_ANALYSIS: 'AI 분석중',
  STEP1_RESULT: '1단계 결과',
  STEP2_INTRO: '멘탈 분석 안내',
  STEP2_GUIDE: '멘탈 분석 (2/2)',
  STEP2_COMPARE: '사진 확인',
  STEP2_ANALYSIS: 'AI 분석중',
  FINAL_RESULT: '최종 결과',
};

const CHECK_QUESTIONS = {
  STEP1: [
    "1. 카드가 사진안에 다 나오나요?",
    "2. 손톱 4개가 다 나오나요?",
    "3. 탑뷰(위에서) 촬영했나요?"
  ],
  STEP2: [
    "1. 터널 모양(∩)이 보이나요?",
    "2. 초점이 잘 맞았나요?",
    "3. 손가락이 중앙에 있나요?"
  ]
};

interface ServerResponse {
  status: string;
  measurements: Record<string, { w: number; h: number; curvature?: number }>;
  processed_image: string;
  vis_image?: string;
  message?: string;
  error_code?: string;
}

export default function NBTIPage() {
  /**
   * =========================================================
   * ✅ [TEST ONLY] NBTI Mock 모드
   * - 프록시/AI 서버가 꺼져있을 때도 UI 플로우(가이드→촬영→분석→결과)를 테스트하기 위한 옵션
   * - 사용 방법: `.env.local` 등에 `NEXT_PUBLIC_NBTI_MOCK=1` 설정 후 실행
   * - 테스트 종료 후: `.env`에서 `NEXT_PUBLIC_NBTI_MOCK` 제거(또는 0)하면 즉시 실서버 로직으로 복귀
   * =========================================================
   */
  const NBTI_MOCK_ENABLED = process.env.NEXT_PUBLIC_NBTI_MOCK === '0';

  // --- [State 관리] ---
  const [currentStep, setCurrentStep] = useState(STEPS.INTRO);
  const [history, setHistory] = useState<string[]>([]);
  
  const [imgSrc1, setImgSrc1] = useState<string | null>(null);
  const [imgSrc2, setImgSrc2] = useState<string | null>(null);
  
  const [serverResult, setServerResult] = useState<ServerResponse | null>(null);
  const [serverResult2, setServerResult2] = useState<ServerResponse | null>(null);
  const [checks, setChecks] = useState<boolean[]>([false, false, false]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisDone, setAnalysisDone] = useState(false);

  const fileInputRef1 = useRef<HTMLInputElement>(null);
  const fileInputRef2 = useRef<HTMLInputElement>(null);

  // --- [접근 제어 / 로그인 유도] ---
  const [isMobile, setIsMobile] = useState<boolean | null>(null);
  const [pcQr, setPcQr] = useState<string | null>(null);
  const [memberId, setMemberId] = useState<string | null>(null);
  const [restoredStep1Data, setRestoredStep1Data] = useState<Step1ResultType | null>(null);

  /**
   * =========================================================
   * S3 업로드(촬영 플로우와 동일 패턴)
   * - Presigned URL 발급: POST /api/s3/upload { name, type }
   * - PUT 업로드: presigned url로 파일 업로드
   * - 저장 규칙(요구사항): nbti/YYYYMMDD/left4/* , nbti/YYYYMMDD/front4/*
   * =========================================================
   */
  const getKstDateKey = () => {
    // YYYYMMDD (Asia/Seoul)
    const s = new Intl.DateTimeFormat('sv-SE', {
      timeZone: 'Asia/Seoul',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(new Date()); // e.g. "2026-02-13"
    return s.replaceAll('-', '');
  };

  const uploadDataUrlToS3 = async (dataUrl: string, folder: 'left4' | 'front4') => {
    try {
      const blob = await (await fetch(dataUrl)).blob();
      const mime = blob.type || 'image/jpeg';
      const ext = mime.includes('png') ? 'png' : 'jpg';
      const sid = typeof window !== 'undefined' ? sessionStorage.getItem('id') : null;
      const dateKey = getKstDateKey();
      const ts = Date.now();

      // ✅ 요구사항 키 구조
      const objectKey = `nbti/${dateKey}/${folder}/${sid || 'guest'}_${ts}.${ext}`;

      // (1) presigned URL 발급
      const presignRes = await fetch('/api/s3/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: objectKey, type: mime }),
      });
      if (!presignRes.ok) {
        const t = await presignRes.text().catch(() => '');
        throw new Error(`presign failed: ${presignRes.status} ${t}`.slice(0, 300));
      }
      const presignData = await presignRes.json();
      const uploadUrl = presignData?.url as string | undefined;
      if (!uploadUrl) throw new Error('presign failed: missing url');

      // (2) S3 PUT 업로드
      const putRes = await fetch(uploadUrl, {
        method: 'PUT',
        headers: { 'Content-Type': mime },
        body: blob,
      });

      // WebView/환경에 따라 ok가 애매할 수 있어 status도 같이 봄
      if (!(putRes.ok || (putRes.status >= 200 && putRes.status < 300) || putRes.status === 0)) {
        const body = await putRes.text().catch(() => '');
        throw new Error(`s3 put failed: status=${putRes.status} ok=${putRes.ok} body=${body}`.slice(0, 300));
      }

      console.log(`[NBTI][S3] uploaded: ${objectKey}`);
      return { objectKey };
    } catch (e) {
      console.warn('[NBTI][S3] upload failed (continue analysis):', e);
      return null;
    }
  };

  // 🌟 nbtiLogic 연결
  const nbtiStep1Data = useMemo(() => {
    if (!serverResult?.measurements) return null;
    try {
        return analyzeStep1(serverResult.measurements);
    } catch (e) {
        console.error(e);
        return null;
    }
  }, [serverResult]);

  const nbtiStep2Data = useMemo(() => {
    if (!serverResult2?.measurements) return null;
    try {
        return analyzeStep2(serverResult2.measurements);
    } catch (e) {
        console.error(e);
        return null;
    }
  }, [serverResult2]);

  // 모바일 환경 감지 + PC 안내용 QR 생성
  useEffect(() => {
    const ua = typeof navigator !== 'undefined' ? navigator.userAgent : '';
    const mobile = /android|iphone|ipad|ipod/i.test(ua);
    setIsMobile(mobile);

    if (!mobile && typeof window !== 'undefined') {
      const url = window.location.href.split('#')[0];
      QRCode.toDataURL(url, { margin: 2, width: 220 })
        .then(setPcQr)
        .catch(() => setPcQr(null));
    }
  }, []);

  // 진입 시 로그인 유효성(= memberId 확보) 파악 + step2 딥링크(start=step2) 처리 + step1 결과 복원
  useEffect(() => {
    if (typeof window === 'undefined') return;

    // 0) step1 결과(최소값) 복원: 외부 도메인으로 이동 후 돌아왔을 때 final에서 사용 가능
    try {
      const saved = sessionStorage.getItem('nbti_step1_data');
      if (saved) setRestoredStep1Data(JSON.parse(saved));
    } catch {
      // ignore
    }

    const sp = new URLSearchParams(window.location.search);
    const start = sp.get('start'); // ex) start=step2

    // 1) 기존 세션 확인
    const sid = sessionStorage.getItem('id');
    if (sid) setMemberId(sid);

    // 2) URL로 넘어온 id(암호화 토큰) 확인 → 서버에서 decipher 후 세션에 저장
    const incomingId = sp.get('id'); // cafe24 test.html → nail_domain/nbti?id=암호화토큰
    if (!sid && incomingId) {
      fetch('/api/utils/decipher', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: incomingId }),
      })
        .then((r) => r.json())
        .then((data) => {
          const decrypted = data?.result;
          if (decrypted) {
            sessionStorage.setItem('id', decrypted);
            setMemberId(decrypted);
            // ✅ start=step2로 복귀한 케이스면, 복호화 성공 후에 2차 가이드로 이동
            if (start === 'step2') {
              setHistory([]);
              setCurrentStep(STEPS.STEP2_INTRO);
              setIsAnalyzing(false);
              setAnalysisDone(false);
              setChecks([false, false, false]);
            }
          }
        })
        .catch(() => {
          // ignore
        });
    }

    // 3) start=step2 딥링크 처리(로그인 게이트)
    // - MD 정리 원칙: step2는 로그인(= id 확보)된 경우에만 진행
    // - id 없이 start=step2로 들어오는 경우(TopNav 오설정/직접접속)는 로그인으로 유도
    if (start === 'step2') {
      if (sid) {
        setHistory([]);
        setCurrentStep(STEPS.STEP2_INTRO);
        setIsAnalyzing(false);
        setAnalysisDone(false);
        setChecks([false, false, false]);
      } else if (!incomingId) {
        // id가 없으면 2차로 직접 진입 불가 → 로그인 유도 (브릿지로 복귀)
        // (테스트 중이라면 확인창이 번거로울 수 있어 자동 리다이렉트)
        alert('2차(멘탈) 테스트는 로그인이 필요합니다.');
        redirectToCafe24LoginForStep2();
      }
      // incomingId는 위에서 decipher 후 성공 시 이동 처리
    }
  }, []);

  const redirectToCafe24LoginForStep2 = () => {
    if (typeof window === 'undefined') return;

    // Cafe24 로그인 페이지(기본: inail.kr)
    const loginBase = process.env.NEXT_PUBLIC_CAFE24_LOGIN_URL || 'https://inail.kr/member/login.html';

    /**
     * returnUrl은 2가지 케이스가 존재:
     * - (권장) inail.kr 내부 브릿지 페이지: /test.html?type=nbti&start=step2 ...
     * - (대안) 외부 절대 URL 허용 시: https://nail.beautyid.net/nbti?start=step2
     */
    const returnUrl =
      process.env.NEXT_PUBLIC_CAFE24_NBTI_RETURN_URL ||
      '/skin-skin80/test.html?type=nbti&start=step2';

    const u = new URL(loginBase);
    u.searchParams.set('returnUrl', returnUrl);
    // 기존 스킨 패턴과 호환 (값 없이 flag로도 동작 가능하지만, URLSearchParams는 빈값으로 세팅)
    u.searchParams.set('toMoveLoginCheckModule', '1');

    window.location.href = u.toString();
  };

  const handleStartStep2 = () => {
    // 1차 결과를 최소한으로 저장(로그인하러 inail.kr 갔다가 돌아오는 경우 대비)
    try {
      if (nbtiStep1Data) sessionStorage.setItem('nbti_step1_data', JSON.stringify(nbtiStep1Data));
    } catch {
      // ignore
    }

    // ✅ state(memberId)는 decipher 비동기 타이밍에 따라 늦게 세팅될 수 있어,
    // 클릭 시점에는 sessionStorage를 다시 읽어서 판단(가장 확실)
    const sidNow = typeof window !== 'undefined' ? sessionStorage.getItem('id') : null;
    if (sidNow) {
      if (!memberId) setMemberId(sidNow);
      goStep(STEPS.STEP2_INTRO);
      return;
    }

    const confirmLogin = window.confirm('2차(멘탈) 테스트는 로그인이 필요합니다.\n로그인/회원가입 페이지로 이동하시겠습니까?');
    if (!confirmLogin) return;
    redirectToCafe24LoginForStep2();
  };

  // --- [유틸리티] ---
  const compressImage = (file: File, maxW = 1280): Promise<string> =>
    new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const scale = img.width > maxW ? maxW / img.width : 1;
          canvas.width = img.width * scale;
          canvas.height = img.height * scale;
          canvas.getContext('2d')!.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL('image/jpeg', 0.85));
        };
        img.src = e.target!.result as string;
      };
      reader.readAsDataURL(file);
    });

  const goStep = (step: string) => {
    setHistory((prev) => [...prev, currentStep]);
    setCurrentStep(step);
    setChecks([false, false, false]);
    setAnalysisDone(false);
  };

  const goBack = () => {
    if (history.length === 0) return;
    const prevStep = history[history.length - 1];
    setHistory((prev) => prev.slice(0, -1));
    setCurrentStep(prevStep);
  };

  const toggleCheck = (index: number) => {
    const newChecks = [...checks];
    newChecks[index] = !newChecks[index];
    setChecks(newChecks);
  };

  const isAllChecked = checks.every((c) => c);

  // ✅ 다시하기: state 완전 초기화 (reload 대신)
  const resetAll = () => {
    setCurrentStep(STEPS.INTRO);
    setHistory([]);
    setImgSrc1(null);
    setImgSrc2(null);
    setServerResult(null);
    setServerResult2(null);
    setChecks([false, false, false]);
    setIsAnalyzing(false);
    setAnalysisDone(false);
    setRestoredStep1Data(null);
    // file input 초기화
    if (fileInputRef1.current) fileInputRef1.current.value = '';
    if (fileInputRef2.current) fileInputRef2.current.value = '';
  };

  const triggerCamera = (step: number) => {
    if (step === 1) fileInputRef1.current?.click();
    else fileInputRef2.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>, step: number) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const compressed = await compressImage(file);
    if (step === 1) {
      setImgSrc1(compressed);
      goStep(STEPS.STEP1_COMPARE);
    } else {
      setImgSrc2(compressed);
      goStep(STEPS.STEP2_COMPARE);
    }
    e.target.value = '';
  };

  /**
   * ✅ [TEST ONLY] 프록시 실패 시 사용할 mock 결과 생성기
   * - 실제 AI 서버 응답 형식(ServerResponse)을 최소로 맞춰서 기존 UI/로직을 그대로 태움
   * - ⚠️ 운영 반영 금지: 반드시 `NEXT_PUBLIC_NBTI_MOCK`로만 제어
   */
  const makeMockResult = (imgDataUrl: string, step: 'step1' | 'step2'): ServerResponse => {
    if (step === 'step2') {
      return {
        status: 'success',
        measurements: {
          Index: { w: 13.2, h: 15.8, curvature: 1.197 },
          Middle: { w: 14.1, h: 16.5, curvature: 1.17 },
          Ring: { w: 12.8, h: 15.1, curvature: 1.18 },
          Pinky: { w: 10.5, h: 12.3, curvature: 1.171 },
        },
        processed_image: imgDataUrl,
        vis_image: imgDataUrl,
        message: '[MOCK] step2 결과(테스트용)',
      };
    }

    // step1
    return {
      status: 'success',
      measurements: {
        Index: { w: 12.56, h: 15.56 },
        Middle: { w: 13.14, h: 16.02 },
        Ring: { w: 12.02, h: 15.88 },
        Pinky: { w: 10.1, h: 13.2 },
      },
      processed_image: imgDataUrl,
      vis_image: imgDataUrl,
      message: '[MOCK] step1 결과(테스트용)',
    };
  };

  const analyzeImage = async (imgDataUrl: string, step: 'step1' | 'step2' = 'step1'): Promise<any> => {
    try {
      // ✅ [TEST ONLY] mock 모드에서는 프록시 자체를 호출하지 않음 (프록시 터미널 에러 로그도 방지)
      // - 테스트 끝나면 `.env.local`의 `NEXT_PUBLIC_NBTI_MOCK=1`을 제거/0으로 변경 후 재시작하세요.
      if (NBTI_MOCK_ENABLED) {
        console.warn('[NBTI MOCK] mock 모드가 활성화되어 프록시 호출을 생략합니다.');
        return makeMockResult(imgDataUrl, step);
      }

      console.log(`[analyzeImage] 시작 - step: ${step}`);
      const response = await fetch(imgDataUrl);
      const blob = await response.blob();
      console.log(`[analyzeImage] Blob: size=${blob.size}`);
      if (blob.size === 0) return null;

      const formData = new FormData();
      formData.append("file", blob, "left4.jpeg");

      // step에 따라 다른 프록시 엔드포인트 호출
      const proxyUrl = step === 'step2' ? '/api/proxy?step=step2' : '/api/proxy';
      const serverRes = await fetch(proxyUrl, { method: 'POST', body: formData });
      const data = await serverRes.json();
      console.log(`[analyzeImage] 응답:`, JSON.stringify(data).substring(0, 200));
      return data;
    } catch (error: any) {
      console.error(`[analyzeImage] 에러:`, error.message);

      return null;
    }
  };

  const startRealAnalysis = async (nextStep: string) => {
    if (!isAllChecked) return;
    goStep(nextStep);
    setIsAnalyzing(true);
    setAnalysisDone(false);

    const isStep1 = nextStep === STEPS.STEP1_ANALYSIS;
    const imgSrc = isStep1 ? imgSrc1 : imgSrc2;
    const stepKey = isStep1 ? 'step1' : 'step2';
    const compareStep = isStep1 ? STEPS.STEP1_COMPARE : STEPS.STEP2_COMPARE;

    if (!imgSrc) return;

    // ✅ 체크리스트 완료 + "분석하기" 클릭 시 S3 업로드(요구사항)
    // - 업로드 실패해도 분석은 계속 진행(테스트/운영 UX 보호)
    const s3Folder = isStep1 ? 'left4' : 'front4';
    await uploadDataUrlToS3(imgSrc, s3Folder);

    const result = await analyzeImage(imgSrc, stepKey as 'step1' | 'step2');

    if (result && result.status === 'success') {
      isStep1 ? setServerResult(result) : setServerResult2(result);
      setAnalysisDone(true);
      setIsAnalyzing(false);
      return;
    }

    if (result && result.status === 'error') {
      setIsAnalyzing(false);
      const ec = result.error_code || '';
      let msg = result.message || '분석에 실패했습니다.';
      if (ec === 'NOTHING_DETECTED')
        msg = isStep1
          ? '⚠️ 카드와 손톱이 모두 감지되지 않았습니다.\n\n카드 위에 왼손 네 손가락을 올리고\n다시 촬영해주세요.'
          : '⚠️ 손톱이 감지되지 않았습니다.\n\n손톱 끝의 터널 모양(∩)이 보이도록\n다시 촬영해주세요.';
      else if (ec === 'NO_CARD')
        msg = '⚠️ 카드가 감지되지 않았습니다.\n\n카드 전체가 사진 안에 보이도록\n다시 촬영해주세요.';
      else if (ec === 'INSUFFICIENT_NAILS' || ec === 'MISSING_KEY_NAILS')
        msg = '⚠️ 손톱이 정확히 감지되지 않았습니다.\n\n4개의 손톱이 모두 선명하게 보이도록\n다시 촬영해주세요.';
      else if (ec === 'ANALYSIS_FAILED')
        msg = '⚠️ AI 분석 중 오류가 발생했습니다.\n\n다시 촬영해주세요.';
      alert(msg);
      setCurrentStep(compareStep);
      setHistory((prev) => prev.filter((s) => s !== nextStep));
      setChecks([false, false, false]);
      return;
    }

    setIsAnalyzing(false);
    alert('⚠️ 서버 연결에 실패했습니다.\n잠시 후 다시 시도해주세요.');
    setCurrentStep(compareStep);
    setHistory((prev) => prev.filter((s) => s !== nextStep));
    setChecks([false, false, false]);
  };

  // =========================================================
  // RENDER
  // =========================================================

  // ✅ 1) 모바일에서만 진행 (PC는 안내 + QR)
  // if (isMobile === false) {
  //   const currentUrl = typeof window !== 'undefined' ? window.location.href.split('#')[0] : '';
  //   return (
  //     <div style={{ maxWidth: 420, margin: '0 auto', padding: 24, fontFamily: '-apple-system, BlinkMacSystemFont, Pretendard, sans-serif' }}>
  //       <h2 style={{ fontSize: 20, fontWeight: 900, marginBottom: 12 }}>모바일에서만 이용 가능합니다</h2>
  //       <p style={{ fontSize: 14, lineHeight: 1.6, color: '#444', marginBottom: 16 }}>
  //         손톱 촬영/업로드가 포함되어 있어 PC에서는 진행할 수 없어요.
  //         <br />
  //         아래 QR로 모바일에서 접속해주세요.
  //       </p>
  //       {pcQr ? (
  //         <img src={pcQr} alt="NBTI mobile QR" style={{ width: 220, height: 220, margin: '12px auto', borderRadius: 12 }} />
  //       ) : null}
  //       <div style={{ wordBreak: 'break-all', fontSize: 12, color: '#666', marginTop: 12 }}>
  //         {currentUrl}
  //       </div>
  //     </div>
  //   );
  // }

  // =========================================================
  // NBTI-main 디자인 테마(인라인 스타일) - 통채 이식
  // =========================================================
  const C = {
    pink: '#F06292',
    pinkDark: '#D94040',
    pinkLight: '#EFDEDE',
    pinkBg: '#FFF5F7',
    pinkGrad: 'linear-gradient(135deg, #F8787C 0%, #F06292 100%)',
    coral: '#F8787C',
    headerBg: '#FAF5F5',
    headerText: '#E8D5C4',
    textDark: '#333',
    textMid: '#666',
    textLight: '#999',
    bg: '#FAF5F5',
    white: '#fff',
    border: '#F0E8E4',
    checkGreen: '#E8685A',
  };

  return (
    <div
      style={{
        width: '100%',
        maxWidth: '420px',
        height: '100dvh',
        backgroundColor: C.white,
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        overflow: 'hidden',
        margin: '0 auto',
      }}
    >
      {/* 글로벌 스타일 + 폰트 */}
      <style>{`
        /* =========================================================
           ✅ NBTI 로컬 폰트 사용 (public/fonts/nbti/*)
           - 외부 CDN(@import) 로딩 실패(CORS/MIME) 방지
           - 현재 파일: /public/fonts/nbti/Jalnan2TTF.ttf
           ========================================================= */
        @font-face {
          font-family: 'nbti-jalnan';
          src: url('/fonts/nbti/Jalnan2TTF.ttf') format('truetype');
          font-weight: 400;
          font-style: normal;
          font-display: swap;
        }
        /* 기본은 SUIT, 필요한 곳만 .font-jalnan으로 Jalnan 적용 */
        * { font-family: 'SUIT', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Noto Sans KR', 'Apple SD Gothic Neo', sans-serif; }
        .font-jalnan { font-family: 'nbti-jalnan', 'SUIT', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Noto Sans KR', 'Apple SD Gothic Neo', sans-serif !important; }
        @keyframes scan { 0% { top: 0%; opacity: 0.5; } 50% { top: 100%; opacity: 1; } 100% { top: 0%; opacity: 0.5; } }
        .scanner-line { position: absolute; width: 100%; height: 3px; background: #00E676; box-shadow: 0 0 15px #00E676; animation: scan 2s linear infinite; z-index: 20; }
        .scan-overlay { background: linear-gradient(180deg, rgba(0,230,118,0.08) 0%, rgba(0,0,0,0) 50%, rgba(0,230,118,0.08) 100%); position: absolute; top: 0; left: 0; width: 100%; height: 100%; z-index: 15; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .fade-in { animation: fadeIn 0.5s ease-out; }
      `}</style>

      <input
        type="file"
        accept="image/*"
        capture="environment"
        ref={fileInputRef1}
        onChange={(e) => handleFileChange(e, 1)}
        style={{ display: 'none' }}
      />
      <input
        type="file"
        accept="image/*"
        capture="environment"
        ref={fileInputRef2}
        onChange={(e) => handleFileChange(e, 2)}
        style={{ display: 'none' }}
      />

      {/* ====== 헤더 ====== */}
      {currentStep !== STEPS.INTRO && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '48px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 12px',
            zIndex: 100,
            background: C.headerBg,
            borderBottom: `0px solid ${C.border}`,
          }}
        >
          <button onClick={goBack} style={{ background: 'none', border: 'none', padding: '8px', cursor: 'pointer' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="2.5" strokeLinecap="round">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
          </button>
          <span style={{ fontSize: '20px', fontWeight: '800', color: C.textDark }}>
            {analysisDone && currentStep.includes('ANALYSIS') ? 'AI 분석완료' : STEP_TITLES[currentStep]}
          </span>
          <span style={{ fontSize: '12px', color: C.coral, fontWeight: '600', padding: '8px', cursor: 'pointer' }}>
            {currentStep.includes('STEP2') || currentStep === STEPS.FINAL_RESULT ? '멘탈유형' : '성격유형'}
          </span>
        </div>
      )}

      {/* ====== 메인 스크롤 영역 ====== */}
      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          width: '100%',
          paddingTop: currentStep === STEPS.INTRO ? 0 : '48px',
          background: currentStep === STEPS.INTRO ? C.pinkBg : C.bg,
          WebkitOverflowScrolling: 'touch',
        }}
      >
        <div style={{ minHeight: '100%', display: 'flex', flexDirection: 'column', paddingBottom: '20px' }}>
          {/* ===== A. INTRO (시작하기) ===== */}
          {currentStep === STEPS.INTRO && (
            <div
              style={{
                background: `linear-gradient(180deg, ${C.pinkBg} 0%, #FFE4E8 60%, ${C.pinkBg} 100%)`,
                minHeight: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                padding: '50px 24px 120px',
              }}
            >
              <h1 className="font-jalnan" style={{ fontSize: '20px', color: '#5B3E3E', marginBottom: '28px', letterSpacing: '-0.5px' }}>
                손톱으로 몰랐던 내 성격 알아보기
              </h1>

              <div style={{ marginBottom: '28px', width: '260px', textAlign: 'center' }}>
                <img
                  src="/images/nbti/nbti_logo.png"
                  alt="Nail NBTI Test"
                  style={{ width: '100%', height: 'auto' }}
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                    (e.target as HTMLImageElement).parentElement!.innerHTML = `
                    <div style="text-align:center">
                      <div style="font-size:18px;color:#E8685A;font-weight:900;margin-bottom:4px">Nail</div>
                      <div style="font-size:42px;font-weight:900;color:#D94040;letter-spacing:-2px">NBTI</div>
                      <div style="font-size:18px;color:#E8685A;font-weight:900">Test</div>
                    </div>`;
                  }}
                />
              </div>

              <p style={{ textAlign: 'center', color: '#5B3E3E', fontSize: '14px', lineHeight: '1.7', marginBottom: '32px', letterSpacing: '-0.3px' }}>
                영국 존 매닝 교수의 <b>2D:4D이론</b>을 적용하여
                <br />
                <b>손톱AI 분석 기술로 성향을 분석</b>할 수 있어요!
              </p>

              <div style={{ display: 'flex', gap: '12px', width: '100%', marginBottom: '20px' }}>
                <div
                  style={{
                    flex: 1,
                    background: '#EFDEDE',
                    borderRadius: '18px',
                    padding: '30px 14px 20px',
                    textAlign: 'center',
                    border: 'none',
                    boxShadow: 'none',
                    position: 'relative',
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      top: '-16px',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      padding: '8px 20px',
                      borderRadius: '999px',
                      background: '#5B3E3E',
                      color: '#fff',
                      fontSize: '18px',
                      fontWeight: '800',
                      lineHeight: 1,
                    }}
                    className="font-jalnan"
                  >
                    step.1
                  </div>
                  <p style={{ fontSize: '11px', color: '#5B3E3E',opacity: 0.5, marginBottom: '4px' }}>Social Persona</p>
                  <p style={{ fontSize: '14px', fontWeight: '700', color: '#5B3E3E', marginBottom: '8px', lineHeight: '1.4' }}>
                    내 손톱에 맞는
                    <br />
                    캐릭터는?
                  </p>
                  <p style={{ fontSize: '12px', color: '#5B3E3E' }}>왼손톱 Top View 분석</p>
                </div>

                <div
                  style={{
                    flex: 1,
                    background: '#EFDEDE',
                    borderRadius: '18px',
                    padding: '30px 14px 20px',
                    textAlign: 'center',
                    border: 'none',
                    boxShadow: 'none',
                    position: 'relative',
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      top: '-16px',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      padding: '8px 20px',
                      borderRadius: '999px',
                      background: '#5B3E3E',
                      color: '#fff',
                      fontSize: '18px',
                      fontWeight: '800',
                      lineHeight: 1,
                    }}
                    className="font-jalnan"
                  >
                    step.2
                  </div>
                  <p style={{ fontSize: '11px', color: '#5B3E3E',opacity: 0.5 ,marginBottom: '4px'}}>Hidden Ego</p>
                  <p style={{ fontSize: '14px', fontWeight: '700', color: '#5B3E3E', marginBottom: '8px', lineHeight: '1.4' }}>
                    내 멘탈은
                    <br />
                    얼마나 강할까?
                  </p>
                  <p style={{ fontSize: '12px', color: '#5B3E3E' }}>왼손톱 Front View 분석</p>
                </div>
              </div>
            </div>
          )}

          {/* ===== B. STEP1 촬영 가이드 ===== */}
          {currentStep === STEPS.STEP1_GUIDE && (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ textAlign: 'center', padding: '24px 20px 16px' }}>
                <p style={{ fontSize: '15px', color: C.textDark, lineHeight: '1.6' }}>
                  카드 위에 <span style={{ fontWeight: '800', color: C.textDark }}>왼손 네 손톱</span>을 올려주세요.
                </p>
              </div>

              <div
                style={{
                  width: 'calc(100% - 40px)',
                  margin: '0 20px 24px',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  background: C.pinkLight,
                }}
              >
                <img
                  src="/images/nbti/left4Guide.jpg"
                  alt="촬영가이드"
                  style={{ width: '100%', display: 'block' }}
                  onError={(e) => {
                    (e.target as HTMLImageElement).parentElement!.style.height = '220px';
                    (e.target as HTMLImageElement).parentElement!.style.display = 'flex';
                    (e.target as HTMLImageElement).parentElement!.style.alignItems = 'center';
                    (e.target as HTMLImageElement).parentElement!.style.justifyContent = 'center';
                    (e.target as HTMLImageElement).style.display = 'none';
                    (e.target as HTMLImageElement).parentElement!.innerHTML = '<span style="font-size:48px">📸</span>';
                  }}
                />
              </div>

              <div
                style={{
                  width: 'calc(100% - 40px)',
                  margin: '0 20px',
                  background: C.pinkLight,
                  borderRadius: '16px',
                  padding: '24px 20px',
                }}
              >
                {[
                  { n: '1', text: <>카드 위에 <b style={{ color: C.pinkDark }}>네 손가락을 밀착</b>해주세요.</> },
                  {
                    n: '2',
                    text: (
                      <>
                        모든 손톱이 <b>정면</b>으로 보이도록 조정하고,
                        <br />
                        특히 <b style={{ color: C.pinkDark }}>새끼 손톱</b>이 잘 보이도록 유의해 주세요.
                      </>
                    ),
                  },
                  {
                    n: '3',
                    text: (
                      <>
                        카드와 손톱이 <b>모두 화면에 보이도록</b> 하고,
                        <br />
                        <b style={{ color: C.pinkDark }}>손톱에 초점</b>을 맞춰 촬영해 주세요.
                      </>
                    ),
                  },
                ].map((item, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', marginBottom: i < 2 ? '18px' : 0 }}>
                    <div
                      style={{
                        minWidth: '28px',
                        height: '28px',
                        borderRadius: '50%',
                        background: C.coral,
                        color: C.white,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: '800',
                        fontSize: '14px',
                        marginRight: '12px',
                        marginTop: '1px',
                        flexShrink: 0,
                      }}
                    >
                      {item.n}
                    </div>
                    <span style={{ fontSize: '14px', color: C.textDark, lineHeight: '1.6' }}>{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ===== C. STEP1 사진확인 (COMPARE) ===== */}
          {currentStep === STEPS.STEP1_COMPARE && (
            <div className="fade-in">
              <div style={{ textAlign: 'center', padding: '20px 20px 12px' }}>
                <p style={{ fontSize: '15px', color: C.textDark, fontWeight: '500' }}>선명하게 잘 나왔나요?</p>
              </div>

              <div style={{ display: 'flex', gap: '10px', padding: '0 20px', marginBottom: '16px' }}>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      background: '#4A90A4',
                      borderRadius: '12px 12px 0 0',
                      padding: '8px',
                      textAlign: 'center',
                      color: C.white,
                      fontSize: '13px',
                      fontWeight: '700',
                    }}
                  >
                    잘된사진
                  </div>
                  <div style={{ aspectRatio: '3/4', borderRadius: '0 0 12px 12px', overflow: 'hidden', border: `1px solid ${C.border}`, borderTop: 'none' }}>
                    <img src="/images/nbti/left4Good.jpg" style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="잘된사진" />
                  </div>
                </div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      background: C.coral,
                      borderRadius: '12px 12px 0 0',
                      padding: '8px',
                      textAlign: 'center',
                      color: C.white,
                      fontSize: '13px',
                      fontWeight: '700',
                    }}
                  >
                    내 사진
                  </div>
                  <div style={{ aspectRatio: '3/4', borderRadius: '0 0 12px 12px', overflow: 'hidden', border: `1px solid ${C.border}`, borderTop: 'none' }}>
                    <img src={imgSrc1!} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="내사진" />
                  </div>
                </div>
              </div>

              <div style={{ margin: '0 20px', background: C.white, borderRadius: '16px', backgroundColor: C.pinkLight, border: `1px solid ${C.border}`, overflow: 'hidden' }}>
                <div style={{ padding: '16px 20px 8px', borderBottom: `1px solid ${C.border}` }}>
                  <h3 style={{ fontSize: '16px', fontWeight: '800', color: C.textDark, margin: 0, textAlign: 'center' }}>체크리스트</h3>
                </div>
                {CHECK_QUESTIONS.STEP1.map((q, i) => (
                  <div
                    key={i}
                    onClick={() => toggleCheck(i)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '16px 20px',
                      borderBottom: i < 2 ? `1px solid ${C.border}` : 'none',
                      cursor: 'pointer',
                    }}
                  >
                    <span style={{ fontSize: '14px', fontWeight: '500', color: C.textDark }}>{q}</span>
                    <div
                      style={{
                        width: '26px',
                        height: '26px',
                        borderRadius: '50%',
                        flexShrink: 0,
                        marginLeft: '12px',
                        background: checks[i] ? C.coral : '#ccc3c3',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#eeecec" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 6L9 17l-5-5" />
                      </svg>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ===== D. AI 분석중 / 분석완료 ===== */}
          {(currentStep === STEPS.STEP1_ANALYSIS || currentStep === STEPS.STEP2_ANALYSIS) && (
            <>
              <div style={{ padding: '20px 20px 12px', textAlign: 'center' }}>
                <p style={{ fontSize: '14px', color: C.textMid }}>{analysisDone ? '데이터 분석이 끝났습니다.' : 'AI가 손톱을 정밀 분석하고 있습니다.'}</p>
              </div>

              <div
                style={{
                  margin: '0 20px',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  background: analysisDone ? '#1a1a1a' : '#f5f5f5',
                  border: analysisDone ? '2px solid #333' : `2px solid ${C.border}`,
                  position: 'relative',
                  maxHeight: analysisDone ? '300px' : '400px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <img
                  src={
                    analysisDone && currentStep === STEPS.STEP1_ANALYSIS && serverResult
                      ? serverResult.vis_image || serverResult.processed_image
                      : analysisDone && currentStep === STEPS.STEP2_ANALYSIS && serverResult2
                        ? serverResult2.vis_image || serverResult2.processed_image
                        : currentStep === STEPS.STEP1_ANALYSIS
                          ? imgSrc1!
                          : imgSrc2!
                  }
                  style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                />
                {!analysisDone && (
                  <>
                    <div className="scanner-line"></div>
                    <div className="scan-overlay"></div>
                    <div
                      style={{
                        position: 'absolute',
                        bottom: '20px',
                        width: '100%',
                        textAlign: 'center',
                        color: '#00E676',
                        fontWeight: '700',
                        fontSize: '14px',
                        textShadow: '0 1px 4px rgba(0,0,0,0.6)',
                        letterSpacing: '1px',
                      }}
                    >
                      AI Analyzing...
                    </div>
                  </>
                )}
              </div>

              {analysisDone && currentStep === STEPS.STEP1_ANALYSIS && serverResult?.measurements && nbtiStep1Data && (
                <div className="fade-in" style={{ margin: '20px', background: C.pinkLight, borderRadius: '16px', border: `1px solid ${C.border}`, overflow: 'hidden' }}>
                  <div style={{ padding: '16px 20px 10px', borderBottom: `1px solid ${C.border}` }}>
                    <h3 style={{ fontSize: '16px', fontWeight: '800', color: C.textDark, margin: 0, textAlign: 'center' }}>실측 데이터 (mm)</h3>
                  </div>
                  {[
                    { key: 'Index', label: '검지손톱' },
                    { key: 'Middle', label: '중지손톱' },
                    { key: 'Ring', label: '약지손톱' },
                    { key: 'Pinky', label: '소지손톱' },
                  ].map((item, i) => (
                    <div
                      key={item.key}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '14px 20px',
                        borderBottom: i < 3 ? `1px solid ${C.border}` : 'none',
                      }}
                    >
                      <span style={{ fontSize: '14px', fontWeight: '700', color: C.textDark }}>{item.label}</span>
                      <span style={{ fontSize: '14px', color: C.textMid }}>
                        W : {serverResult.measurements[item.key]?.w?.toFixed(2) || '0.00'} | H : {serverResult.measurements[item.key]?.h?.toFixed(2) || '0.00'}
                      </span>
                    </div>
                  ))}
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '14px 20px',
                      borderTop: `1.5px solid ${C.textDark}`,
                      background: '#EFDEDE',
                    }}
                  >
                    <span style={{ fontSize: '14px', fontWeight: '800', color: C.textDark }}>검지 : 약지 비율(2D:4D)</span>
                    <span style={{ fontSize: '18px', fontWeight: '800', color: C.pinkDark }}>{nbtiStep1Data.ratio}</span>
                  </div>
                </div>
              )}

              {analysisDone && currentStep === STEPS.STEP2_ANALYSIS && serverResult2?.measurements && nbtiStep2Data && (
                <div className="fade-in" style={{ margin: '20px', background: C.pinkLight, borderRadius: '16px', border: `1px solid ${C.border}`, overflow: 'hidden' }}>
                  <div style={{ padding: '16px 20px 10px', borderBottom: `1px solid ${C.border}` }}>
                    <h3 style={{ fontSize: '16px', fontWeight: '800', color: C.textDark, margin: 0, textAlign: 'center' }}>곡률 분석 데이터</h3>
                  </div>
                  {[
                    { key: 'Index', label: '검지손톱' },
                    { key: 'Middle', label: '중지손톱' },
                    { key: 'Ring', label: '약지손톱' },
                    { key: 'Pinky', label: '소지손톱' },
                  ].map((item, i) => (
                    <div
                      key={item.key}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '14px 20px',
                        borderBottom: `1px solid ${C.border}`,
                      }}
                    >
                      <span style={{ fontSize: '14px', fontWeight: '700', color: C.textDark }}>{item.label}</span>
                      <span style={{ fontSize: '14px', color: C.textMid }}>곡률 : {serverResult2.measurements[item.key]?.curvature?.toFixed(4) || '0.0000'}</span>
                    </div>
                  ))}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 20px', borderBottom: `1px solid ${C.border}`, background: C.pinkLight }}>
                    <span style={{ fontSize: '16px', fontWeight: '800', color: C.textDark }}>평균 곡률</span>
                    <span style={{ fontSize: '16px', fontWeight: '800', color: C.textDark }}>{nbtiStep2Data.avgCurvature}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 20px', background: C.pinkLight }}>
                    <span style={{ fontSize: '16px', fontWeight: '800', color: C.textDark }}>진단 유형</span>
                    <span style={{ fontSize: '14px', fontWeight: '800', color: C.pinkDark }}>
                      {nbtiStep2Data.name} ({nbtiStep2Data.curvatureLevel})
                    </span>
                  </div>
                </div>
              )}
            </>
          )}

          {/* ===== E-0. STEP2 INTRO (멘탈 분석 안내) ===== */}
          {currentStep === STEPS.STEP2_INTRO && (
            <div
              style={{
                background: `linear-gradient(180deg, ${C.pinkBg} 0%, #FFE4E8 60%, ${C.pinkBg} 100%)`,
                minHeight: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                padding: '30px 24px 120px',
              }}
              className="fade-in"
            >
              <div
                style={{
                  padding: '8px 20px',
                  borderRadius: '999px',
                  background: '#5B3E3E',
                  color: '#fff',
                  fontSize: '16px',
                  fontWeight: '800',
                  marginBottom: '24px',
                }}
                className="font-jalnan"
              >
                step.2 멘탈 분석
              </div>

              <h2 style={{ fontSize: '22px', fontWeight: '900', color: '#5B3E3E', textAlign: 'center', marginBottom: '12px', lineHeight: 1.4 }}>
                손톱 곡률로 알아보는<br />나의 멘탈 강도
              </h2>

              <p style={{ fontSize: '14px', color: '#5B3E3E', textAlign: 'center', lineHeight: '1.7', marginBottom: '30px', opacity: 0.8 }}>
                손톱의 C커브(곡률)는 멘탈 강도와 관련이 있어요.<br />
                이번엔 손톱 끝의 <b>터널 모양(∩)</b>을 촬영해주세요.
              </p>

              {/* 안내 카드 */}
              <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '30px' }}>
                <div style={{
                  background: '#EFDEDE', borderRadius: '16px', padding: '20px',
                  display: 'flex', alignItems: 'flex-start', gap: '14px',
                }}>
                  <div style={{
                    minWidth: '36px', height: '36px', borderRadius: '50%', background: C.coral,
                    color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '18px', fontWeight: '800',
                  }}>1</div>
                  <div>
                    <p style={{ fontSize: '14px', fontWeight: '700', color: '#5B3E3E', marginBottom: '4px' }}>카드 없이 촬영</p>
                    <p style={{ fontSize: '13px', color: '#5B3E3E', opacity: 0.7, lineHeight: 1.5 }}>
                      1단계와 달리 카드가 필요 없어요.<br />손톱 끝만 보이면 됩니다.
                    </p>
                  </div>
                </div>

                <div style={{
                  background: '#EFDEDE', borderRadius: '16px', padding: '20px',
                  display: 'flex', alignItems: 'flex-start', gap: '14px',
                }}>
                  <div style={{
                    minWidth: '36px', height: '36px', borderRadius: '50%', background: C.coral,
                    color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '18px', fontWeight: '800',
                  }}>2</div>
                  <div>
                    <p style={{ fontSize: '14px', fontWeight: '700', color: '#5B3E3E', marginBottom: '4px' }}>Front View 촬영</p>
                    <p style={{ fontSize: '13px', color: '#5B3E3E', opacity: 0.7, lineHeight: 1.5 }}>
                      손톱 끝이 위로 볼록한 터널 모양(∩)이<br />보이는 각도로 촬영해주세요.
                    </p>
                  </div>
                </div>

                <div style={{
                  background: '#EFDEDE', borderRadius: '16px', padding: '20px',
                  display: 'flex', alignItems: 'flex-start', gap: '14px',
                }}>
                  <div style={{
                    minWidth: '36px', height: '36px', borderRadius: '50%', background: C.coral,
                    color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '18px', fontWeight: '800',
                  }}>3</div>
                  <div>
                    <p style={{ fontSize: '14px', fontWeight: '700', color: '#5B3E3E', marginBottom: '4px' }}>AI 곡률 분석</p>
                    <p style={{ fontSize: '13px', color: '#5B3E3E', opacity: 0.7, lineHeight: 1.5 }}>
                      손톱 곡률을 분석하여 멘탈 강도 유형을<br />Iron / Balance / Glass 중 진단합니다.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ===== E. STEP2 GUIDE ===== */}
          {currentStep === STEPS.STEP2_GUIDE && (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ textAlign: 'center', padding: '24px 20px 16px' }}>
                <p style={{ fontSize: '15px', color: C.textDark, lineHeight: '1.6' }}>
                  <span style={{ fontWeight: '800', color: C.textDark }}>손톱 끝 터널</span>이 보이게 해주세요.
                </p>
              </div>

              <div style={{ width: 'calc(100% - 40px)', margin: '0 20px 24px', borderRadius: '16px', overflow: 'hidden', background: C.pinkLight }}>
                <img
                  src="/images/nbti/front4Guide.jpg"
                  alt="촬영가이드"
                  style={{ width: '100%', display: 'block' }}
                  onError={(e) => {
                    (e.target as HTMLImageElement).parentElement!.style.height = '220px';
                    (e.target as HTMLImageElement).parentElement!.style.display = 'flex';
                    (e.target as HTMLImageElement).parentElement!.style.alignItems = 'center';
                    (e.target as HTMLImageElement).parentElement!.style.justifyContent = 'center';
                    (e.target as HTMLImageElement).style.display = 'none';
                    (e.target as HTMLImageElement).parentElement!.innerHTML = '<span style="font-size:48px">📸</span>';
                  }}
                />
              </div>

              <div style={{ width: 'calc(100% - 40px)', margin: '0 20px', background: C.pinkLight, borderRadius: '16px', padding: '24px 20px' }}>
                {[
                  { n: '1', text: <><b style={{ color: C.pinkDark }}>카드는 필요하지 않습니다.</b></> },
                  {
                    n: '2',
                    text: (
                      <>
                        엄지를 제외한 왼손 <b>네 손톱 끝 곡률선</b>이
                        <br />
                        <b style={{ color: C.pinkDark }}>위로 볼록하게</b> 보이도록 촬영해 주세요.
                      </>
                    ),
                  },
                  {
                    n: '3',
                    text: (
                      <>
                        손톱이 <b>모두 화면에 보이도록</b> 하고,
                        <br />
                        <b style={{ color: C.pinkDark }}>손톱에 초점</b>을 맞춰 촬영해 주세요.
                      </>
                    ),
                  },
                ].map((item, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', marginBottom: i < 2 ? '18px' : 0 }}>
                    <div
                      style={{
                        minWidth: '28px',
                        height: '28px',
                        borderRadius: '50%',
                        background: C.coral,
                        color: C.white,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: '800',
                        fontSize: '14px',
                        marginRight: '12px',
                        marginTop: '1px',
                        flexShrink: 0,
                      }}
                    >
                      {item.n}
                    </div>
                    <span style={{ fontSize: '14px', color: C.textDark, lineHeight: '1.6' }}>{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ===== F. STEP2 COMPARE ===== */}
          {currentStep === STEPS.STEP2_COMPARE && (
            <div className="fade-in">
              <div style={{ textAlign: 'center', padding: '20px 20px 12px' }}>
                <p style={{ fontSize: '15px', color: C.textDark, fontWeight: '500' }}>선명하게 잘 나왔나요?</p>
              </div>

              <div style={{ display: 'flex', gap: '10px', padding: '0 20px', marginBottom: '16px' }}>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      background: '#4A90A4',
                      borderRadius: '12px 12px 0 0',
                      padding: '8px',
                      textAlign: 'center',
                      color: C.white,
                      fontSize: '13px',
                      fontWeight: '700',
                    }}
                  >
                    잘된사진
                  </div>
                  <div style={{ aspectRatio: '3/4', borderRadius: '0 0 12px 12px', overflow: 'hidden', border: `1px solid ${C.border}`, borderTop: 'none' }}>
                    <img
                      src="/images/nbti/front4Good.jpg"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      alt="잘된사진"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                        (e.target as HTMLImageElement).parentElement!.style.background = '#f0f0f0';
                        (e.target as HTMLImageElement).parentElement!.style.display = 'flex';
                        (e.target as HTMLImageElement).parentElement!.style.alignItems = 'center';
                        (e.target as HTMLImageElement).parentElement!.style.justifyContent = 'center';
                        (e.target as HTMLImageElement).parentElement!.innerHTML = '<span style="color:#999;font-size:13px">가이드 사진</span>';
                      }}
                    />
                  </div>
                </div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      background: C.coral,
                      borderRadius: '12px 12px 0 0',
                      padding: '8px',
                      textAlign: 'center',
                      color: C.white,
                      fontSize: '13px',
                      fontWeight: '700',
                    }}
                  >
                    내 사진
                  </div>
                  <div style={{ aspectRatio: '3/4', borderRadius: '0 0 12px 12px', overflow: 'hidden', border: `1px solid ${C.border}`, borderTop: 'none' }}>
                    <img src={imgSrc2!} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="내사진" />
                  </div>
                </div>
              </div>

              <div style={{ margin: '0 20px', background: C.pinkLight, borderRadius: '16px', border: `1px solid ${C.border}`, overflow: 'hidden' }}>
                <div style={{ padding: '16px 20px 8px', borderBottom: `1px solid ${C.border}` }}>
                  <h3 style={{ fontSize: '16px', fontWeight: '800', color: C.textDark, margin: 0, textAlign: 'center' }}>체크리스트</h3>
                </div>
                {CHECK_QUESTIONS.STEP2.map((q, i) => (
                  <div
                    key={i}
                    onClick={() => toggleCheck(i)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '16px 20px',
                      borderBottom: i < 2 ? `1px solid ${C.border}` : 'none',
                      cursor: 'pointer',
                    }}
                  >
                    <span style={{ fontSize: '14px', fontWeight: '500', color: C.textDark }}>{q}</span>
                    <div
                      style={{
                        width: '26px',
                        height: '26px',
                        borderRadius: '50%',
                        flexShrink: 0,
                        marginLeft: '12px',
                        background: checks[i] ? C.coral : '#ccc3c3',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#eeecec" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 6L9 17l-5-5" />
                      </svg>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ===== G. RESULTS ===== */}
          {currentStep === STEPS.STEP1_RESULT && nbtiStep1Data && (
            <Step1Result data={nbtiStep1Data} onNext={handleStartStep2} onRetry={resetAll} />
          )}

          {currentStep === STEPS.FINAL_RESULT && (nbtiStep1Data || restoredStep1Data) && nbtiStep2Data && (
            <Step2Result
              step1Data={(nbtiStep1Data || restoredStep1Data)!}
              step2Data={nbtiStep2Data}
              onBuy={() => alert('구매 페이지 이동 (준비중)')}
              onRetry={resetAll}
            />
          )}
        </div>
      </div>

      {/* ====== 하단 고정 버튼 ====== */}
      {!(currentStep === STEPS.STEP1_RESULT || currentStep === STEPS.FINAL_RESULT) && (
        <div
          style={{
            flexShrink: 0,
            padding: '16px 20px',
            paddingBottom: 'calc(16px + env(safe-area-inset-bottom))',
            background: currentStep === STEPS.INTRO ? 'transparent' : C.white,
            borderTop: currentStep === STEPS.INTRO ? 'none' : `1px solid ${C.border}`,
            position: currentStep === STEPS.INTRO ? 'absolute' : 'relative',
            bottom: 0,
            width: '100%',
            zIndex: 10,
          }}
        >
          {currentStep === STEPS.INTRO ? (
            <button
              onClick={() => goStep(STEPS.STEP1_GUIDE)}
              style={{
                width: '100%',
                padding: '18px',
                borderRadius: '50px',
                border: 'none',
                background: 'linear-gradient(180deg, #F87775 0%, #EA5856 100%)',
                color: C.white,
                fontSize: '18px',
                fontWeight: '800',
                cursor: 'pointer',
                boxShadow: '0 10px 24px rgba(248,119,117,0.25)',
                letterSpacing: '-0.3px',
              }}
            >
              시작하기
            </button>
          ) : currentStep === STEPS.STEP2_INTRO ? (
            <button
              onClick={() => goStep(STEPS.STEP2_GUIDE)}
              style={{
                width: '100%',
                padding: '18px',
                borderRadius: '50px',
                border: 'none',
                background: C.pinkGrad,
                color: C.white,
                fontSize: '17px',
                fontWeight: '800',
                cursor: 'pointer',
                boxShadow: '0 4px 15px rgba(248,120,124,0.4)',
              }}
            >
              촬영 가이드 보기
            </button>
          ) : currentStep.includes('GUIDE') ? (
            <button
              onClick={() => triggerCamera(currentStep.includes('STEP1') ? 1 : 2)}
              style={{
                width: '100%',
                padding: '18px',
                borderRadius: '50px',
                border: 'none',
                background: C.pinkGrad,
                color: C.white,
                fontSize: '17px',
                fontWeight: '800',
                cursor: 'pointer',
                boxShadow: '0 4px 15px rgba(248,120,124,0.4)',
              }}
            >
              촬영하기
            </button>
          ) : currentStep.includes('COMPARE') ? (
            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                onClick={() => triggerCamera(currentStep.includes('STEP1') ? 1 : 2)}
                style={{
                  flex: 1,
                  padding: '16px',
                  borderRadius: '50px',
                  border: `2px solid ${C.coral}`,
                  background: C.white,
                  color: C.coral,
                  fontSize: '16px',
                  fontWeight: '700',
                  cursor: 'pointer',
                }}
              >
                다시 찍기
              </button>
              <button
                disabled={!isAllChecked}
                onClick={() => startRealAnalysis(currentStep.includes('STEP1') ? STEPS.STEP1_ANALYSIS : STEPS.STEP2_ANALYSIS)}
                style={{
                  flex: 1.3,
                  padding: '16px',
                  borderRadius: '50px',
                  border: 'none',
                  background: isAllChecked ? C.pinkGrad : '#E0D8D5',
                  color: isAllChecked ? C.white : '#aaa',
                  fontSize: '16px',
                  fontWeight: '800',
                  cursor: isAllChecked ? 'pointer' : 'not-allowed',
                  boxShadow: isAllChecked ? '0 4px 15px rgba(248,120,124,0.4)' : 'none',
                }}
              >
                분석하기
              </button>
            </div>
          ) : analysisDone ? (
            <button
              onClick={() => goStep(currentStep === STEPS.STEP1_ANALYSIS ? STEPS.STEP1_RESULT : STEPS.FINAL_RESULT)}
              style={{
                width: '100%',
                padding: '18px',
                borderRadius: '50px',
                border: 'none',
                background: C.pinkGrad,
                color: C.white,
                fontSize: '17px',
                fontWeight: '800',
                cursor: 'pointer',
                boxShadow: '0 4px 15px rgba(248,120,124,0.4)',
              }}
            >
              {currentStep === STEPS.STEP1_ANALYSIS ? '내 성격 유형 보기' : '최종 결과 확인하기'}
            </button>
          ) : null}
        </div>
      )}
    </div>
  );
}
