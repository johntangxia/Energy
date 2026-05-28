import { useState, useEffect } from 'react';

interface HeaderProps {
  onToggleSidebar: () => void;
}

export default function Header({ onToggleSidebar }: HeaderProps) {
  const [time, setTime] = useState(new Date());
  const [alarmCount] = useState(3);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const fmt = (n: number) => String(n).padStart(2, '0');
  const timeStr = `${fmt(time.getHours())}:${fmt(time.getMinutes())}:${fmt(time.getSeconds())}`;
  const dateStr = `${time.getFullYear()}-${fmt(time.getMonth()+1)}-${fmt(time.getDate())}`;

  return (
    <header style={{
      height: 'var(--header-height)',
      background: 'linear-gradient(90deg, #04111f 0%, #061828 50%, #04111f 100%)',
      borderBottom: '1px solid var(--border-color)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 16px',
      position: 'relative',
      flexShrink: 0,
      zIndex: 100,
    }}>
      {/* Left */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <button
          onClick={onToggleSidebar}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)', fontSize: 18, padding: 4 }}
        >
          ☰
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{
            width: 28, height: 28,
            background: 'linear-gradient(135deg, #00d4ff, #0066cc)',
            borderRadius: 4,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 14, fontWeight: 'bold',
          }}>⚡</div>
          <span style={{ fontSize: 16, fontWeight: 600, color: 'var(--accent-cyan)', letterSpacing: 1 }}>
            EMS 智慧储能管理平台
          </span>
        </div>
      </div>

      {/* Center title decoration */}
      <div style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)', display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ width: 40, height: 1, background: 'linear-gradient(90deg, transparent, var(--accent-cyan))' }} />
        <span style={{ fontSize: 12, color: 'var(--text-secondary)', letterSpacing: 2 }}>储能系统实时监控</span>
        <div style={{ width: 40, height: 1, background: 'linear-gradient(90deg, var(--accent-cyan), transparent)' }} />
      </div>

      {/* Right */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span className="status-dot online" />
          <span style={{ fontSize: 11, color: 'var(--accent-green)' }}>系统运行</span>
        </div>
        <div style={{ fontSize: 12, color: 'var(--text-secondary)', textAlign: 'right' }}>
          <div style={{ color: 'var(--accent-cyan)', fontFamily: 'monospace', fontSize: 14 }}>{timeStr}</div>
          <div style={{ fontSize: 11 }}>{dateStr}</div>
        </div>
        <div style={{ position: 'relative', cursor: 'pointer' }}>
          <span style={{ fontSize: 18 }}>🔔</span>
          {alarmCount > 0 && (
            <span style={{
              position: 'absolute', top: -4, right: -6,
              background: 'var(--accent-red)',
              borderRadius: '50%', width: 16, height: 16,
              fontSize: 10, display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 'bold',
            }}>{alarmCount}</span>
          )}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--text-secondary)' }}>
          <div style={{
            width: 28, height: 28, borderRadius: '50%',
            background: 'linear-gradient(135deg, #0066aa, #004488)',
            border: '1px solid var(--accent-cyan)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 12,
          }}>A</div>
          Admin
        </div>
      </div>
    </header>
  );
}
