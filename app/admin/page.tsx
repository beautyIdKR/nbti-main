'use client';

import { useEffect, useState, useMemo } from 'react';

const DASHBOARD_KEY = 'nbti2026';

interface DailyData {
  date: string;
  pageViews: number;
  step1: number;
  step2: number;
  shares: number;
}

interface StatsData {
  daily: DailyData[];
  typeDistribution: {
    step1: Record<string, number>;
    step2: Record<string, number>;
  };
  hourly: Record<string, number>;
  totals: { pageViews: number; step1: number; step2: number; shares: number };
  period: { from: string; to: string; days: number };
}

export default function DashboardPage() {
  const [stats, setStats] = useState<StatsData | null>(null);
  const [days, setDays] = useState(7);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [customFrom, setCustomFrom] = useState('');
  const [customTo, setCustomTo] = useState('');
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  // 오늘 날짜 (KST)
  const todayStr = useMemo(() => {
    const d = new Date();
    d.setTime(d.getTime() + 9 * 60 * 60 * 1000);
    return d.toISOString().slice(0, 10);
  }, []);

  useEffect(() => {
    if (!customFrom) {
      const d = new Date();
      d.setTime(d.getTime() + 9 * 60 * 60 * 1000);
      d.setDate(d.getDate() - 6);
      setCustomFrom(d.toISOString().slice(0, 10));
    }
    if (!customTo) setCustomTo(todayStr);
  }, [todayStr]);

  const fetchStats = async (d: number) => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`/api/nbti/stats?days=${d}&key=${DASHBOARD_KEY}`);
      if (!res.ok) throw new Error(`${res.status}`);
      const data = await res.json();
      setStats(data);
    } catch (e: any) {
      // middleware에서 401을 주면 로그인 페이지로 이동
      if (String(e?.message) === '401') {
        window.location.href = '/admin/login?next=/admin';
        return;
      }
      setError('데이터를 불러올 수 없습니다.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchStats(days); }, [days]);

  const handleCustomApply = () => {
    if (!customFrom || !customTo) return;
    const from = new Date(customFrom);
    const to = new Date(customTo);
    const diff = Math.ceil((to.getTime() - from.getTime()) / (1000 * 60 * 60 * 24)) + 1;
    if (diff < 1 || diff > 90) {
      alert('1일 ~ 90일 사이로 설정해주세요.');
      return;
    }
    setDays(diff);
    setShowDatePicker(false);
  };

  const handlePreset = (d: number) => {
    setDays(d);
    setShowDatePicker(false);
    // 프리셋 선택 시 from/to도 갱신
    const to = new Date();
    to.setTime(to.getTime() + 9 * 60 * 60 * 1000);
    const from = new Date(to);
    from.setDate(from.getDate() - (d - 1));
    setCustomFrom(from.toISOString().slice(0, 10));
    setCustomTo(to.toISOString().slice(0, 10));
  };

  const maxDaily = stats ? Math.max(...stats.daily.map(d => Math.max(d.pageViews, d.step1, d.step2, d.shares, 1))) : 1;
  const maxHourly = stats ? Math.max(...Object.values(stats.hourly).map(Number), 1) : 1;

  const step1Labels: Record<string, string> = {
    P1: '우아한 뮤즈', P2: '카리스마 리더', P3: '감성 치유사',
    P4: '자유로운 탐험가', P5: '지적인 전략가', P6: '열정적 크리에이터',
  };
  const step2Labels: Record<string, string> = {
    'D-A': 'Iron (뚝심)', 'D-B': 'Balance (유연)', 'D-C': 'Glass (투명)',
  };
  const step1Colors: Record<string, string> = {
    P1: '#BF9495', P2: '#E8A87C', P3: '#85C1E2', P4: '#C3B1E1', P5: '#A8D8B9', P6: '#F4A6C1',
  };
  const step2Colors: Record<string, string> = {
    'D-A': '#5B3E3E', 'D-B': '#C18888', 'D-C': '#85C1E2',
  };

  // --- 공통 컴포넌트 ---
  const Card = ({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) => (
    <div style={{
      background: 'rgba(255,255,255,0.04)',
      borderRadius: isMobile ? '12px' : '16px',
      padding: isMobile ? '16px' : '24px',
      border: '1px solid rgba(255,255,255,0.06)',
      ...style,
    }}>
      {children}
    </div>
  );

  const SectionTitle = ({ icon, text }: { icon: string; text: string }) => (
    <h3 style={{
      fontSize: isMobile ? '14px' : '16px',
      fontWeight: '700',
      color: '#fff',
      marginBottom: isMobile ? '12px' : '18px',
    }}>{icon} {text}</h3>
  );

  // --- 바 차트 컴포넌트 ---
  const DailyChart = () => {
    const barW = isMobile ? 5 : 8;
    const barGap = isMobile ? 1 : 2;
    const chartH = isMobile ? 120 : 200;
    const minColW = isMobile ? 32 : 56;

    return (
      <Card style={{ marginBottom: isMobile ? '12px' : '20px' }}>
        <SectionTitle icon="📈" text="일별 추이" />
        <div style={{ display: 'flex', gap: isMobile ? '8px' : '16px', marginBottom: isMobile ? '10px' : '14px', flexWrap: 'wrap' }}>
          {[
            { label: '접속', color: '#64B5F6' },
            { label: 'Step1', color: '#F8787C' },
            { label: 'Step2', color: '#C18888' },
            { label: '공유', color: '#81C784' },
          ].map((l, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: isMobile ? '10px' : '12px', color: '#aaa' }}>
              <div style={{ width: isMobile ? '8px' : '10px', height: isMobile ? '8px' : '10px', borderRadius: '2px', background: l.color }} />
              {l.label}
            </div>
          ))}
        </div>
        <div style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch' as any }}>
          <div style={{
            display: 'flex',
            alignItems: 'flex-end',
            gap: isMobile ? '2px' : '4px',
            minWidth: Math.max(stats!.daily.length * minColW, 280),
            height: `${chartH}px`,
          }}>
            {stats!.daily.map((d, i) => (
              <div key={i} style={{ flex: 1, minWidth: `${minColW}px`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px' }}>
                <div style={{
                  display: 'flex',
                  gap: `${barGap}px`,
                  alignItems: 'flex-end',
                  height: `${chartH - 20}px`,
                  width: '100%',
                  justifyContent: 'center',
                }}>
                  {[
                    { v: d.pageViews, c: '#64B5F6' },
                    { v: d.step1, c: '#F8787C' },
                    { v: d.step2, c: '#C18888' },
                    { v: d.shares, c: '#81C784' },
                  ].map((bar, bi) => (
                    <div key={bi} style={{
                      width: `${barW}px`,
                      height: `${Math.max((bar.v / maxDaily) * (chartH - 30), 2)}px`,
                      background: bar.c,
                      borderRadius: '2px 2px 0 0',
                      opacity: 0.85,
                    }} title={`${bar.v}`} />
                  ))}
                </div>
                <span style={{ fontSize: isMobile ? '8px' : '10px', color: '#666', whiteSpace: 'nowrap' }}>
                  {d.date.slice(5)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Card>
    );
  };

  const HourlyChart = () => (
    <Card style={{ marginBottom: isMobile ? '12px' : '20px' }}>
      <SectionTitle icon="🕐" text="시간대별 활동" />
      <div style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch' as any }}>
        <div style={{
          display: 'flex',
          alignItems: 'flex-end',
          gap: '2px',
          height: isMobile ? '70px' : '100px',
          minWidth: '300px',
        }}>
          {Array.from({ length: 24 }, (_, h) => {
            const v = Number(stats!.hourly[h] || 0);
            const barH = isMobile ? 50 : 75;
            return (
              <div key={h} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px' }}>
                <div style={{
                  width: '100%',
                  maxWidth: isMobile ? '12px' : '20px',
                  height: `${Math.max((v / maxHourly) * barH, 2)}px`,
                  background: 'linear-gradient(180deg, #F8787C, #C18888)',
                  borderRadius: '2px 2px 0 0',
                  opacity: v > 0 ? 0.85 : 0.15,
                }} title={`${h}시: ${v}건`} />
                {(isMobile ? h % 4 === 0 : h % 2 === 0) && (
                  <span style={{ fontSize: isMobile ? '7px' : '9px', color: '#666' }}>{h}</span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </Card>
  );

  const TypeDistribution = ({ title, icon, dist, labels, colors, total }: {
    title: string; icon: string;
    dist: Record<string, number>;
    labels: Record<string, string>;
    colors: Record<string, string>;
    total: number;
  }) => (
    <Card style={{ marginBottom: isMobile ? '12px' : '20px' }}>
      <SectionTitle icon={icon} text={title} />
      {Object.keys(dist).length === 0 ? (
        <p style={{ color: '#666', fontSize: '12px' }}>데이터 없음</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: isMobile ? '6px' : '10px' }}>
          {Object.entries(dist).sort((a, b) => b[1] - a[1]).map(([key, count]) => {
            const pct = Math.round((count / (total || 1)) * 100);
            return (
              <div key={key}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '3px' }}>
                  <span style={{ fontSize: isMobile ? '11px' : '13px', color: '#ccc' }}>{key} {labels[key] || ''}</span>
                  <span style={{ fontSize: isMobile ? '11px' : '13px', color: '#aaa' }}>{count}명 ({pct}%)</span>
                </div>
                <div style={{ height: isMobile ? '5px' : '8px', background: 'rgba(255,255,255,0.06)', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ width: `${pct}%`, height: '100%', background: colors[key] || '#F8787C', borderRadius: '4px', transition: 'width 0.5s' }} />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </Card>
  );

  const DailyTable = () => (
    <Card>
      <SectionTitle icon="📋" text="일별 상세" />
      <div style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch' as any }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: isMobile ? '11px' : '13px', minWidth: '320px' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
              {['날짜', '접속', 'Step1', 'Step2', '공유', 'CVR'].map(h => (
                <th key={h} style={{ padding: isMobile ? '7px 4px' : '10px 8px', textAlign: 'right', color: '#888', fontWeight: '600' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[...stats!.daily].reverse().map((d, i) => {
              const cvr = d.pageViews > 0 ? Math.round((d.step1 / d.pageViews) * 100) : 0;
              return (
                <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                  <td style={{ padding: isMobile ? '7px 4px' : '10px 8px', textAlign: 'right', color: '#ccc', whiteSpace: 'nowrap' }}>{d.date.slice(5)}</td>
                  <td style={{ padding: isMobile ? '7px 4px' : '10px 8px', textAlign: 'right', color: '#64B5F6' }}>{d.pageViews}</td>
                  <td style={{ padding: isMobile ? '7px 4px' : '10px 8px', textAlign: 'right', color: '#F8787C' }}>{d.step1}</td>
                  <td style={{ padding: isMobile ? '7px 4px' : '10px 8px', textAlign: 'right', color: '#C18888' }}>{d.step2}</td>
                  <td style={{ padding: isMobile ? '7px 4px' : '10px 8px', textAlign: 'right', color: '#81C784' }}>{d.shares}</td>
                  <td style={{ padding: isMobile ? '7px 4px' : '10px 8px', textAlign: 'right', color: '#aaa' }}>{cvr}%</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Card>
  );

  return (
    <>
      <style>{`
        @import url('https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css');
        *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
        html { height: 100%; overflow: auto; }
        body { min-height: 100%; overflow: auto; background: #1a1a2e; -webkit-overflow-scrolling: touch; }
        input[type="date"] {
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.15);
          border-radius: 8px;
          color: #e0e0e0;
          padding: 8px 10px;
          font-size: 13px;
          font-family: inherit;
          outline: none;
          -webkit-appearance: none;
        }
        input[type="date"]:focus { border-color: #F8787C; }
        input[type="date"]::-webkit-calendar-picker-indicator { filter: invert(0.7); }
      `}</style>

      <div style={{
        background: '#1a1a2e',
        color: '#e0e0e0',
        fontFamily: "'Pretendard', -apple-system, sans-serif",
        paddingBottom: '60px',
      }}>
        {/* 헤더 */}
        <div style={{
          padding: isMobile ? '12px 16px' : '16px 32px',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          position: 'sticky',
          top: 0,
          background: '#1a1a2e',
          zIndex: 10,
          flexWrap: 'wrap',
          gap: '8px',
        }}>
          <div>
            <h1 style={{ fontSize: isMobile ? '17px' : '22px', fontWeight: '800', color: '#fff' }}>
              📊 NBTI Dashboard
            </h1>
            {stats && (
              <p style={{ fontSize: isMobile ? '10px' : '12px', color: '#888', marginTop: '2px' }}>
                {stats.period.from} ~ {stats.period.to} ({stats.period.days}일)
              </p>
            )}
          </div>
          <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap', alignItems: 'center' }}>
            {[7, 14, 30].map(d => (
              <button
                key={d}
                onClick={() => handlePreset(d)}
                style={{
                  padding: isMobile ? '6px 12px' : '8px 16px',
                  borderRadius: '8px',
                  border: 'none',
                  background: days === d && !showDatePicker ? '#F8787C' : 'rgba(255,255,255,0.06)',
                  color: days === d && !showDatePicker ? '#fff' : '#aaa',
                  fontSize: isMobile ? '12px' : '13px',
                  fontWeight: '700',
                  cursor: 'pointer',
                }}
              >
                {d}일
              </button>
            ))}
            <button
              onClick={() => setShowDatePicker(!showDatePicker)}
              style={{
                padding: isMobile ? '6px 12px' : '8px 16px',
                borderRadius: '8px',
                border: 'none',
                background: showDatePicker ? '#F8787C' : 'rgba(255,255,255,0.06)',
                color: showDatePicker ? '#fff' : '#aaa',
                fontSize: isMobile ? '12px' : '13px',
                fontWeight: '700',
                cursor: 'pointer',
              }}
            >
              📅 기간
            </button>
            <button
              onClick={async () => {
                await fetch('/api/admin/logout', { method: 'POST' }).catch(() => {});
                window.location.href = '/admin/login';
              }}
              style={{
                padding: isMobile ? '6px 12px' : '8px 16px',
                borderRadius: '8px',
                border: 'none',
                background: 'rgba(255,255,255,0.06)',
                color: '#aaa',
                fontSize: isMobile ? '12px' : '13px',
                fontWeight: '700',
                cursor: 'pointer',
              }}
            >
              로그아웃
            </button>
          </div>
        </div>

        {/* 기간 선택 패널 */}
        {showDatePicker && (
          <div style={{
            padding: isMobile ? '12px 16px' : '16px 32px',
            background: 'rgba(255,255,255,0.03)',
            borderBottom: '1px solid rgba(255,255,255,0.06)',
            display: 'flex',
            alignItems: 'center',
            gap: isMobile ? '8px' : '12px',
            flexWrap: 'wrap',
          }}>
            <input
              type="date"
              value={customFrom}
              max={todayStr}
              onChange={e => setCustomFrom(e.target.value)}
              style={{ flex: isMobile ? '1 1 120px' : 'none', width: isMobile ? undefined : '150px' }}
            />
            <span style={{ color: '#888', fontSize: '13px' }}>~</span>
            <input
              type="date"
              value={customTo}
              max={todayStr}
              onChange={e => setCustomTo(e.target.value)}
              style={{ flex: isMobile ? '1 1 120px' : 'none', width: isMobile ? undefined : '150px' }}
            />
            <button
              onClick={handleCustomApply}
              style={{
                padding: '8px 20px',
                borderRadius: '8px',
                border: 'none',
                background: '#F8787C',
                color: '#fff',
                fontSize: '13px',
                fontWeight: '700',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
              }}
            >
              적용
            </button>
          </div>
        )}

        {loading ? (
          <div style={{ textAlign: 'center', padding: '80px 16px', color: '#888' }}>로딩 중...</div>
        ) : error ? (
          <div style={{ textAlign: 'center', padding: '80px 16px', color: '#F8787C' }}>{error}</div>
        ) : stats ? (
          <div style={{
            padding: isMobile ? '12px' : '24px 32px',
            maxWidth: '1200px',
            margin: '0 auto',
          }}>
            {/* 총계 카드 */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: isMobile ? '1fr 1fr' : 'repeat(4, 1fr)',
              gap: isMobile ? '8px' : '14px',
              marginBottom: isMobile ? '12px' : '20px',
            }}>
              {[
                { label: '페이지 접속', value: stats.totals.pageViews, color: '#64B5F6', icon: '👁️' },
                { label: 'Step1 완료', value: stats.totals.step1, color: '#F8787C', icon: '✋' },
                { label: 'Step2 완료', value: stats.totals.step2, color: '#C18888', icon: '🧠' },
                { label: '공유 클릭', value: stats.totals.shares, color: '#81C784', icon: '📤' },
              ].map((item, i) => (
                <Card key={i} style={{ marginBottom: 0, padding: isMobile ? '14px' : '20px' }}>
                  <div style={{ fontSize: isMobile ? '18px' : '24px', marginBottom: isMobile ? '4px' : '8px' }}>{item.icon}</div>
                  <div style={{ fontSize: isMobile ? '22px' : '32px', fontWeight: '900', color: item.color }}>{item.value.toLocaleString()}</div>
                  <div style={{ fontSize: isMobile ? '11px' : '13px', color: '#888', marginTop: '2px' }}>{item.label}</div>
                </Card>
              ))}
            </div>

            {/* PC: 차트 2열 / 모바일: 1열 */}
            {isMobile ? (
              <>
                <DailyChart />
                <HourlyChart />
              </>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px', marginBottom: '20px' }}>
                <DailyChart />
                <HourlyChart />
              </div>
            )}

            {/* PC: 유형 분포 2열 / 모바일: 1열 */}
            {isMobile ? (
              <>
                <TypeDistribution
                  title="Step1 유형" icon="✋"
                  dist={stats.typeDistribution.step1}
                  labels={step1Labels} colors={step1Colors}
                  total={stats.totals.step1}
                />
                <TypeDistribution
                  title="Step2 유형" icon="🧠"
                  dist={stats.typeDistribution.step2}
                  labels={step2Labels} colors={step2Colors}
                  total={stats.totals.step2}
                />
              </>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
                <TypeDistribution
                  title="Step1 유형" icon="✋"
                  dist={stats.typeDistribution.step1}
                  labels={step1Labels} colors={step1Colors}
                  total={stats.totals.step1}
                />
                <TypeDistribution
                  title="Step2 유형" icon="🧠"
                  dist={stats.typeDistribution.step2}
                  labels={step2Labels} colors={step2Colors}
                  total={stats.totals.step2}
                />
              </div>
            )}

            <DailyTable />
          </div>
        ) : null}
      </div>
    </>
  );
}
