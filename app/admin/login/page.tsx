'use client';

import { useMemo, useState } from 'react';

export default function AdminLoginPage() {
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const nextPath = useMemo(() => {
    if (typeof window === 'undefined') return '/admin';
    const sp = new URLSearchParams(window.location.search);
    return sp.get('next') || '/admin';
  }, []);

  const initialError = useMemo(() => {
    if (typeof window === 'undefined') return '';
    const sp = new URLSearchParams(window.location.search);
    return sp.get('error') || '';
  }, []);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        if (res.status === 500) {
          setError('관리자 비밀번호(NBTI_ADMIN_PASSWORD)가 설정되지 않았습니다.');
          return;
        }
        setError('비밀번호가 올바르지 않습니다.');
        return;
      }
      window.location.href = nextPath;
    } catch {
      setError('로그인에 실패했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100dvh', background: '#0f1220', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
      <form onSubmit={onSubmit} style={{ width: '100%', maxWidth: 420, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 16, padding: 20 }}>
        <h1 style={{ fontSize: 18, fontWeight: 800, margin: 0, marginBottom: 8 }}>NBTI Admin Login</h1>
        <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', marginTop: 0, marginBottom: 16 }}>
          비밀번호를 입력하면 대시보드에 접근할 수 있습니다.
        </p>

        <label style={{ display: 'block', fontSize: 12, color: 'rgba(255,255,255,0.8)', marginBottom: 6 }}>
          Password
        </label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter password"
          autoFocus
          style={{
            width: '100%',
            padding: '12px 12px',
            borderRadius: 10,
            border: '1px solid rgba(255,255,255,0.14)',
            background: 'rgba(255,255,255,0.06)',
            color: '#fff',
            outline: 'none',
            fontSize: 14,
          }}
        />

        {initialError === 'not_configured' && !error ? (
          <div style={{ marginTop: 10, color: '#ff7b7b', fontSize: 12 }}>
            관리자 비밀번호(`NBTI_ADMIN_PASSWORD`)가 설정되지 않았습니다.
          </div>
        ) : null}
        {error ? <div style={{ marginTop: 10, color: '#ff7b7b', fontSize: 12 }}>{error}</div> : null}

        <button
          type="submit"
          disabled={loading || !password}
          style={{
            width: '100%',
            marginTop: 14,
            padding: '12px 12px',
            borderRadius: 10,
            border: 'none',
            background: loading || !password ? 'rgba(255,255,255,0.18)' : '#F8787C',
            color: '#111',
            fontWeight: 800,
            cursor: loading || !password ? 'not-allowed' : 'pointer',
          }}
        >
          {loading ? '로그인 중...' : '로그인'}
        </button>
      </form>
    </div>
  );
}

