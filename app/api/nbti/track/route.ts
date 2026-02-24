import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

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
 * 저장: /data/nbti_events_YYYY-MM-DD.json (일별 파일)
 */

const DATA_DIR = path.join(process.cwd(), 'data');

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function getTodayFile(): string {
  const now = new Date();
  const kst = new Date(now.getTime() + 9 * 60 * 60 * 1000);
  const dateStr = kst.toISOString().slice(0, 10); // YYYY-MM-DD
  return path.join(DATA_DIR, `nbti_events_${dateStr}.json`);
}

function readEvents(filePath: string): any[] {
  try {
    if (fs.existsSync(filePath)) {
      const raw = fs.readFileSync(filePath, 'utf-8');
      return JSON.parse(raw);
    }
  } catch {
    // 파일 손상 시 빈 배열
  }
  return [];
}

function writeEvents(filePath: string, events: any[]) {
  fs.writeFileSync(filePath, JSON.stringify(events), 'utf-8');
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { event, data } = body;

    if (!event || typeof event !== 'string') {
      return NextResponse.json({ error: 'event required' }, { status: 400 });
    }

    const validEvents = [
      'page_view', 'step1_complete', 'step2_complete',
      'share_click', 'step2_intro',
    ];
    if (!validEvents.includes(event)) {
      return NextResponse.json({ error: 'invalid event' }, { status: 400 });
    }

    ensureDataDir();
    const filePath = getTodayFile();
    const events = readEvents(filePath);

    const now = new Date();
    const kstTime = new Date(now.getTime() + 9 * 60 * 60 * 1000);

    events.push({
      event,
      data: data || null,
      timestamp: kstTime.toISOString(),
      hour: kstTime.getUTCHours(), // KST 시간 (0~23)
    });

    writeEvents(filePath, events);

    return NextResponse.json({ ok: true });
  } catch (e: any) {
    console.error('[Track] error:', e.message);
    return NextResponse.json({ error: 'server error' }, { status: 500 });
  }
}
