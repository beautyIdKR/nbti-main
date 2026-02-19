// app/api/proxy/health/route.ts
import { NextResponse } from 'next/server';
import net from 'net';

// ✅ 내부망(예: 192.168.x.x) AI 서버 접근을 위해 Edge 런타임이 아닌 Node 런타임 고정
export const runtime = 'nodejs';

// ⚠️ 사설 인증서 무시 (개발/내부망 환경용)
process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

// AI 서버 주소 (환경변수 또는 직접 지정)
const AI_SERVER_BASE = process.env.AI_SERVER_URL || 'https://192.168.0.245:8443';

const AI_HOST = '192.168.0.245';
const AI_PORT = 8443;

function tcpProbe(host: string, port: number, timeoutMs = 1500): Promise<{ ok: boolean; error?: string }> {
  return new Promise((resolve) => {
    const socket = new net.Socket();
    let done = false;

    const finish = (ok: boolean, error?: string) => {
      if (done) return;
      done = true;
      try { socket.destroy(); } catch {}
      resolve({ ok, error });
    };

    socket.setTimeout(timeoutMs);
    socket.once('connect', () => finish(true));
    socket.once('timeout', () => finish(false, 'timeout'));
    socket.once('error', (e: any) => finish(false, e?.message || String(e)));
    socket.connect(port, host);
  });
}

export async function GET() {
  try {
    const proc = {
      node: process.version,
      execPath: process.execPath,
      pid: process.pid,
      ppid: process.ppid,
      cwd: process.cwd(),
      platform: process.platform,
      arch: process.arch,
      tls_reject_unauthorized: process.env.NODE_TLS_REJECT_UNAUTHORIZED,
      // ✅ 민감정보 제외: "어디서 dev 서버가 실행됐는지"만 추적하기 위한 힌트
      env_hint: {
        TERM_PROGRAM: process.env.TERM_PROGRAM || null,
        TERM: process.env.TERM || null,
        SHELL: process.env.SHELL || null,
        VSCODE_CWD: process.env.VSCODE_CWD || null,
        VSCODE_IPC_HOOK_CLI: process.env.VSCODE_IPC_HOOK_CLI ? 'set' : null,
        CURSOR_TRACE_ID: process.env.CURSOR_TRACE_ID ? 'set' : null,
      },
    };

    const tcp = await tcpProbe(AI_HOST, AI_PORT);

    const start = Date.now();
    // AI 서버는 "/"가 404여도 "접속 가능"으로 판단 가능
    let httpStatus: number | null = null;
    let fetchOk = false;
    let fetchError: string | null = null;
    let fetchCause: string | null = null;
    try {
      const res = await fetch(`${AI_SERVER_BASE}/`, { method: 'GET' });
      httpStatus = res.status;
      fetchOk = true;
    } catch (e: any) {
      fetchError = e?.message || String(e);
      fetchCause = e?.cause?.message || null;
    }
    const elapsed = Date.now() - start;

    return NextResponse.json({
      status: fetchOk ? 'success' : 'error',
      ai_server_base: AI_SERVER_BASE,
      ai_host: AI_HOST,
      ai_port: AI_PORT,
      tcp_ok: tcp.ok,
      tcp_error: tcp.error || null,
      fetch_ok: fetchOk,
      fetch_error: fetchError,
      fetch_cause: fetchCause,
      http_status: httpStatus,
      elapsed_ms: elapsed,
      proc,
      note: 'AI 서버가 404를 반환해도 “접속 가능”으로 간주합니다. tcp_ok=false이면 네트워크/라우팅 문제입니다.',
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        status: 'error',
        ai_server_base: AI_SERVER_BASE,
        message: error.message,
        cause: error.cause?.message || null,
        hint: 'tcp_ok=false이면 네트워크/VPN/방화벽/라우팅 문제 가능성이 큽니다. tcp_ok=true인데 fetch가 실패하면 인증서/HTTP 레이어를 의심하세요.',
      },
      { status: 500 }
    );
  }
}


