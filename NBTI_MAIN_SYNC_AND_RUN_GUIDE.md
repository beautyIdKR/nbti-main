# NBTI-main 단독 구동용 동기화 내역 + 사용자가 해야 할 작업

작성일: 2026-02-19  
목표: `NBTI-main` 폴더만 따로 빼서 `npm run dev`로 구동해도, **Cafe24(inail.kr)에서 브릿지(test.html) 통해 접근 가능한 NBTI**가 동작하도록 구성

---

## 1) 내가(assistant) `NBTI-main`에 반영한 변경 (코드/파일)

> 아래는 **ncmscnd에 적용된 변경사항을 NBTI-main으로 “이식/동기화”**한 결과입니다.  
> 단독 구동에 필요한 **페이지 + API 라우트 + 라이브러리 + 폰트**를 포함합니다.

### 1.1 페이지/라우팅
- **`NBTI-main/app/nbti/page.tsx`**
  - `ncmscnd/src/app/nbti/page.tsx` 최신본을 복사하여 동기화
  - 포함 기능(요약):
    - 모바일 전용 게이트(PC 안내+QR)
    - 로그인 게이트/복귀(start=step2, id decipher)
    - 프록시(`/api/proxy`) 호출
    - S3 업로드(분석하기 클릭 시 `nbti/YYYYMMDD/left4|front4` 규칙)
    - 테스트용 mock 옵션(`NEXT_PUBLIC_NBTI_MOCK`)
    - 로컬 폰트(Jalnan) 적용, step pill/intro 카드 스타일 등 UI 반영
- **`NBTI-main/app/page.tsx`**
  - `/`에서도 동일 NBTI 페이지가 보이도록 **래퍼 페이지**로 변경
  - 결과: `NBTI-main` 단독 서버에서
    - `/` 와 `/nbti`가 동일 플로우를 렌더링

### 1.2 API 라우트(단독 구동 필수)
- **`NBTI-main/app/api/proxy/route.ts`**
  - `ncmscnd/src/app/api/proxy/route.ts` 최신본으로 동기화
  - 포함:
    - `export const runtime = 'nodejs'` (내부망 AI 서버 접근 안정화)
    - 에러 힌트 강화(EHOSTUNREACH 등)
- **`NBTI-main/app/api/proxy/health/route.ts`**
  - 프록시→AI 서버 연결 상태 확인용 헬스체크 엔드포인트 추가
  - `GET /api/proxy/health`
    - `tcp_ok`, `fetch_ok`, `proc.env_hint(TERM_PROGRAM 등)` 제공
- **`NBTI-main/app/api/utils/cipher/route.ts`**
- **`NBTI-main/app/api/utils/decipher/route.ts`**
  - Cafe24 브릿지(test.html)에서 넘기는 `id` 토큰 처리용
- **`NBTI-main/app/api/s3/upload/route.ts`**
  - Presigned URL 발급용(촬영 플로우 방식 재사용)

### 1.3 라이브러리
- **`NBTI-main/lib/crypto.ts`**
  - `cipher/decipher`에서 사용하는 AES crypto 유틸(환경변수 `CRYPTO_SECRET_KEY` 필요)

### 1.4 폰트 파일(로컬)
- **`NBTI-main/public/fonts/nbti/Jalnan2TTF.ttf`**
  - 외부 CDN 폰트 로딩 실패를 피하기 위해 로컬 폰트로 적용

### 1.5 의존성 추가
- **`NBTI-main/package.json`**
  - 아래 패키지 의존성 추가:
    - `qrcode`
    - `crypto-js`
    - `@aws-sdk/client-s3`
    - `@aws-sdk/s3-request-presigner`

---

## 2) 사용자님이 해야 할 작업 (필수)

### 2.1 NBTI-main에서 패키지 설치
`NBTI-main` 폴더에서:

```bash
npm install
```

### 2.2 환경변수 설정(가장 중요)
`NBTI-main/.env.local`을 만들고, 아래 값을 **ncmscnd에서 쓰던 값과 동일하게** 넣어야 합니다.

#### (A) AI 서버(프록시 대상)
- `AI_SERVER_URL`
  - 예: `AI_SERVER_URL=https://192.168.0.245:8443`

#### (B) 암복호화 키
- `CRYPTO_SECRET_KEY`
  - `cipher/decipher`에서 사용 (nbti id 토큰)

#### (C) S3 업로드(프리사인 발급)
- `S3_UPLOAD_REGION`
- `S3_UPLOAD_KEY`
- `S3_UPLOAD_SECRET`
- `S3_UPLOAD_BUCKET`

#### (D) Cafe24 로그인 URL(선택)
NBTI-main에서도 2차 진입 로그인 유도 시 사용
- `NEXT_PUBLIC_CAFE24_LOGIN_URL` (예: `https://inail.kr/member/login.html`)
- `NEXT_PUBLIC_CAFE24_NBTI_RETURN_URL`
  - 예: `/skin-skin80/test.html?type=nbti&start=step2`

#### (E) 테스트용 mock (선택)
- `NEXT_PUBLIC_NBTI_MOCK=1` 이면 **프록시를 아예 호출하지 않고** mock 결과로 플로우 테스트
- 실연동 시에는 제거/0

### 2.3 로컬 서버 실행
`NBTI-main` 폴더에서:

```bash
npm run dev
```

---

## 3) 테스트 방법(추천 순서)

### 3.1 프록시 연결 확인(로컬)

```bash
curl -sS http://localhost:3000/api/proxy/health
```

- `tcp_ok:true`, `fetch_ok:true`면 프록시 실연동 가능
- `TERM_PROGRAM=vscode`에서 막히는 케이스가 있으므로(경험 사례),
  - 필요하면 **Apple_Terminal에서 `npm run dev`**로 띄우는 것을 권장

### 3.2 프록시 실분석 확인(로컬)

```bash
curl -sS -F "file=@public/images/nbti/left4Good.jpg" "http://localhost:3000/api/proxy" | head -c 250
```

`status: success`가 나오면 OK

### 3.3 Cafe24에서 접근(브릿지)
- Cafe24(inail.kr) 스킨의 `test.html?type=nbti` → `nail_domain`을 `NBTI-main` 서버 주소로 맞춰야 함
  - 예: ngrok로 `https://xxxx.ngrok-free.dev`를 만들고, `nail_domain`을 해당 주소로 세팅

---

## 4) “내가 바꾼 건 뭐고 / 내가(사용자) 바꿔야 하는 건 뭐야?” 한 줄 정리

- **내가 바꾼 것**: NBTI-main을 단독 서버로 돌릴 수 있게 **페이지/라우트/API/폰트/의존성**을 ncmscnd 최신과 동일하게 이식
- **사용자님이 바꿔야 하는 것**: `NBTI-main`에서 **`.env.local` 환경변수 세팅 + npm install + dev 실행 + Cafe24 브릿지에서 도메인(nail_domain) 연결**


