import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import type { Prisma } from '@prisma/client';

/**
 * NBTI 이벤트 트래킹 API
 * 
 * POST /api/nbti/track
 * Body: { event, data? }
 * 
 * 이벤트 종류:
 *   - page_view: 페이지 접속
 *   - step1_complete: Step1 분석 완료 (data: { result: 'P1'~'P6' })
 *   - step2_complete: Step2 분석 완료 (data: { result: 'D_A'|'D_B'|'D_C' })
 *   - share_click: 공유 버튼 클릭 (data: { step: 1|2 })
 *   - step2_intro: Step2 인트로 진입
 * 
 * 저장: PostgreSQL (Prisma) - nbti_events + 집계 테이블 upsert
 */

export const runtime = 'nodejs';

const VALID_EVENTS = [
  'page_view',
  'step1_complete',
  'step2_complete',
  'share_click',
  'step2_intro',
] as const;

type ValidEvent = (typeof VALID_EVENTS)[number];

function getKstParts(now = new Date()) {
  // ts는 "실제 시각" 그대로 저장하고,
  // 집계용(date/hour)만 Asia/Seoul 기준으로 계산한다.
  const dateStr = new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Asia/Seoul',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now); // YYYY-MM-DD
  const hourStr = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Seoul',
    hour: '2-digit',
    hour12: false,
  }).format(now);
  const hourKst = Number(hourStr);
  return {
    kstTime: now,
    dateKst: new Date(dateStr), // @db.Date (date only)
    hourKst: Number.isFinite(hourKst) ? hourKst : 0, // 0~23
  };
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { event, data, eventId } = body as { event?: unknown; data?: unknown; eventId?: unknown };

    if (!event || typeof event !== 'string') {
      return NextResponse.json({ error: 'event required' }, { status: 400 });
    }

    if (!VALID_EVENTS.includes(event as ValidEvent)) {
      return NextResponse.json({ error: 'invalid event' }, { status: 400 });
    }

    const { kstTime, dateKst, hourKst } = getKstParts();
    const ev = event as ValidEvent;

    const tx: Prisma.PrismaPromise<any>[] = [];

    // 1) 원본 이벤트 저장
    tx.push(
      prisma.nbtiEvent.create({
        data: {
          eventId: typeof eventId === 'string' ? eventId : undefined,
          event: ev,
          data: (data as any) ?? null,
          ts: kstTime,
          dateKst,
          hourKst,
        },
      })
    );

    // 2) 일별 집계 upsert(+1)
    const dailyCreateBase = { dateKst };
    const dailyUpdate: Record<string, any> = {};
    const dailyCreate: Record<string, any> = { ...dailyCreateBase };

    if (ev === 'page_view') {
      dailyUpdate.pageViews = { increment: 1 };
      dailyCreate.pageViews = 1;
    } else if (ev === 'step1_complete') {
      dailyUpdate.step1Complete = { increment: 1 };
      dailyCreate.step1Complete = 1;
    } else if (ev === 'step2_complete') {
      dailyUpdate.step2Complete = { increment: 1 };
      dailyCreate.step2Complete = 1;
    } else if (ev === 'share_click') {
      dailyUpdate.shareClick = { increment: 1 };
      dailyCreate.shareClick = 1;
    } else if (ev === 'step2_intro') {
      // 현재 admin daily에는 미포함이지만, 집계 테이블에는 남겨둠(선택)
      dailyUpdate.step2Intro = { increment: 1 };
      dailyCreate.step2Intro = 1;
    }

    tx.push(
      prisma.nbtiDailyStat.upsert({
        where: { dateKst },
        create: dailyCreate as any,
        update: dailyUpdate as any,
      })
    );

    // 3) 시간대 집계 (모든 이벤트)
    tx.push(
      prisma.nbtiHourlyStat.upsert({
        where: { dateKst_hourKst: { dateKst, hourKst } },
        create: { dateKst, hourKst, count: 1 },
        update: { count: { increment: 1 } },
      })
    );

    // 4) 유형 분포 (step 완료 이벤트만)
    if (ev === 'step1_complete' || ev === 'step2_complete') {
      const resultCode =
        typeof (data as any)?.result === 'string' && (data as any).result.trim()
          ? (data as any).result.trim()
          : 'unknown';
      const step = ev === 'step1_complete' ? 1 : 2;

      tx.push(
        prisma.nbtiTypeStat.upsert({
          where: { dateKst_step_resultCode: { dateKst, step, resultCode } },
          create: { dateKst, step, resultCode, count: 1 },
          update: { count: { increment: 1 } },
        })
      );
    }

    await prisma.$transaction(tx);

    return NextResponse.json({ ok: true });
  } catch (e: any) {
    console.error('[Track] error:', e.message);
    return NextResponse.json({ error: 'server error' }, { status: 500 });
  }
}
