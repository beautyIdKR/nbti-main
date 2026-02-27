import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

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

const DASHBOARD_KEY = process.env.NBTI_DASHBOARD_KEY || 'nbti2026';
export const runtime = 'nodejs';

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

  const fromStr = dates[0];
  const toStr = dates[dates.length - 1];
  const fromDate = new Date(fromStr);
  const toDate = new Date(toStr);

  // 1) daily (없으면 0으로 채움)
  const dailyRows = await prisma.nbtiDailyStat.findMany({
    where: { dateKst: { gte: fromDate, lte: toDate } },
    orderBy: { dateKst: 'asc' },
  });

  const dailyMap = new Map<string, typeof dailyRows[number]>();
  for (const r of dailyRows) {
    const key = r.dateKst.toISOString().slice(0, 10);
    dailyMap.set(key, r);
  }

  const daily: any[] = [];
  let totalPageViews = 0, totalStep1 = 0, totalStep2 = 0, totalShares = 0;

  for (const date of dates) {
    const r = dailyMap.get(date);
    const pv = r?.pageViews ?? 0;
    const s1 = r?.step1Complete ?? 0;
    const s2 = r?.step2Complete ?? 0;
    const sh = r?.shareClick ?? 0;

    daily.push({ date, pageViews: pv, step1: s1, step2: s2, shares: sh });
    totalPageViews += pv;
    totalStep1 += s1;
    totalStep2 += s2;
    totalShares += sh;
  }

  // 2) type distribution (기간 합산)
  const typeRows = await prisma.nbtiTypeStat.findMany({
    where: { dateKst: { gte: fromDate, lte: toDate } },
  });

  const typeDistStep1: Record<string, number> = {};
  const typeDistStep2: Record<string, number> = {};
  for (const r of typeRows) {
    const target = r.step === 1 ? typeDistStep1 : typeDistStep2;
    target[r.resultCode] = (target[r.resultCode] || 0) + r.count;
  }

  // 3) hourly (기간 합산) - 기존 로직과 동일하게 "모든 이벤트" 기준
  const hourlyRows = await prisma.nbtiHourlyStat.findMany({
    where: { dateKst: { gte: fromDate, lte: toDate } },
  });

  const hourly: Record<number, number> = {};
  for (let h = 0; h < 24; h++) hourly[h] = 0;
  for (const r of hourlyRows) {
    const h = Number(r.hourKst);
    if (!Number.isFinite(h)) continue;
    hourly[h] = (hourly[h] || 0) + r.count;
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
    period: { from: fromStr, to: toStr, days },
  });
}
