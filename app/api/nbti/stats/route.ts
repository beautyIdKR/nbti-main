import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

/**
 * NBTI 대시보드 통계 API
 * 
 * GET /api/nbti/stats?days=7&key=nbti2026
 * 
 * 반환: {
 *   daily: [{ date, pageViews, step1, step2, shares }],
 *   typeDistribution: { step1: { P1: n, ... }, step2: { D_A: n, ... } },
 *   hourly: { 0: n, 1: n, ... 23: n },
 *   totals: { pageViews, step1, step2, shares }
 * }
 */

const DATA_DIR = path.join(process.cwd(), 'data');
const DASHBOARD_KEY = process.env.NBTI_DASHBOARD_KEY || 'nbti2026';

function readEvents(filePath: string): any[] {
  try {
    if (fs.existsSync(filePath)) {
      return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    }
  } catch {}
  return [];
}

export async function GET(req: NextRequest) {
  // 간단한 접근 제어
  const key = req.nextUrl.searchParams.get('key');
  if (key !== DASHBOARD_KEY) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
  }

  const daysParam = parseInt(req.nextUrl.searchParams.get('days') || '7');
  const days = Math.min(Math.max(daysParam, 1), 90);

  // 날짜 목록 생성 (최근 N일)
  const dates: string[] = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date();
    d.setTime(d.getTime() + 9 * 60 * 60 * 1000); // KST
    d.setDate(d.getDate() - i);
    dates.push(d.toISOString().slice(0, 10));
  }

  const daily: any[] = [];
  const typeDistStep1: Record<string, number> = {};
  const typeDistStep2: Record<string, number> = {};
  const hourly: Record<number, number> = {};
  for (let h = 0; h < 24; h++) hourly[h] = 0;

  let totalPageViews = 0, totalStep1 = 0, totalStep2 = 0, totalShares = 0;

  for (const date of dates) {
    const filePath = path.join(DATA_DIR, `nbti_events_${date}.json`);
    const events = readEvents(filePath);

    let pv = 0, s1 = 0, s2 = 0, sh = 0;

    for (const ev of events) {
      if (ev.event === 'page_view') { pv++; }
      else if (ev.event === 'step1_complete') {
        s1++;
        const r = ev.data?.result || 'unknown';
        typeDistStep1[r] = (typeDistStep1[r] || 0) + 1;
      }
      else if (ev.event === 'step2_complete') {
        s2++;
        const r = ev.data?.result || 'unknown';
        typeDistStep2[r] = (typeDistStep2[r] || 0) + 1;
      }
      else if (ev.event === 'share_click') { sh++; }

      // 시간대 집계 (모든 이벤트)
      if (typeof ev.hour === 'number') {
        hourly[ev.hour] = (hourly[ev.hour] || 0) + 1;
      }
    }

    daily.push({ date, pageViews: pv, step1: s1, step2: s2, shares: sh });
    totalPageViews += pv;
    totalStep1 += s1;
    totalStep2 += s2;
    totalShares += sh;
  }

  return NextResponse.json({
    daily,
    typeDistribution: {
      step1: typeDistStep1,
      step2: typeDistStep2,
    },
    hourly,
    totals: {
      pageViews: totalPageViews,
      step1: totalStep1,
      step2: totalStep2,
      shares: totalShares,
    },
    period: { from: dates[0], to: dates[dates.length - 1], days },
  });
}
