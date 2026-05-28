import { useState } from 'react';

export type PageKey =
  | 'overview' | 'storage-overview' | 'system-diagram'
  | 'alarm-realtime' | 'alarm-history' | 'alarm-stats'
  | 'grid-load' | 'device-mgmt' | 'charge-records' | 'revenue'
  | 'device-monitor' | 'realtime-chart'
  | 'mode-auto' | 'mode-peak' | 'mode-emergency' | 'mode-pv'
  | 'user-mgmt' | 'system-settings';

interface MenuItem {
  key: string;
  label: string;
  icon: string;
  children?: { key: PageKey; label: string }[];
  page?: PageKey;
}

const menuItems: MenuItem[] = [
  { key: 'overview', label: '运行概况', icon: '📊', page: 'overview' },
  { key: 'storage', label: '储能概况', icon: '🔋', page: 'storage-overview' },
  { key: 'diagram', label: '主系统图', icon: '🗂️', page: 'system-diagram' },
  {
    key: 'alarm', label: '报警监控', icon: '🚨',
    children: [
      { key: 'alarm-realtime', label: '实时报警' },
      { key: 'alarm-history', label: '历史报警' },
      { key: 'alarm-stats', label: '报警统计' },
    ],
  },
  {
    key: 'storage-mgmt', label: '储能管理', icon: '⚡',
    children: [
      { key: 'grid-load', label: '电网负荷' },
      { key: 'device-mgmt', label: '设备管理' },
      { key: 'charge-records', label: '充放记录' },
      { key: 'revenue', label: '收益统计' },
    ],
  },
  {
    key: 'monitor', label: '实时监测', icon: '📈',
    children: [
      { key: 'device-monitor', label: '设备监测' },
      { key: 'realtime-chart', label: '实时波形' },
    ],
  },
  {
    key: 'mode', label: '模式控制', icon: '🎛️',
    children: [
      { key: 'mode-auto', label: '自动模式' },
      { key: 'mode-peak', label: '削峰填谷' },
      { key: 'mode-emergency', label: '应急供电' },
      { key: 'mode-pv', label: '光储协同' },
    ],
  },
  {
    key: 'settings', label: '系统设置', icon: '⚙️',
    children: [
      { key: 'user-mgmt', label: '用户管理' },
      { key: 'system-settings', label: '系统参数' },
    ],
  },
];

interface Props {
  currentPage: PageKey;
  onNavigate: (page: PageKey) => void;
  collapsed: boolean;
}

export default function Sidebar({ currentPage, onNavigate, collapsed }: Props) {
  const [expanded, setExpanded] = useState<string[]>(['alarm', 'monitor']);

  const toggleExpand = (key: string) => {
    setExpanded(prev =>
      prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]
    );
  };

  const isActive = (item: MenuItem) => {
    if (item.page) return currentPage === item.page;
    return item.children?.some(c => c.key === currentPage);
  };

  return (
    <div style={{
      width: collapsed ? 48 : 'var(--sidebar-width)',
      background: 'linear-gradient(180deg, #061828 0%, #040f1d 100%)',
      borderRight: '1px solid var(--border-color)',
      display: 'flex',
      flexDirection: 'column',
      transition: 'width 0.25s ease',
      overflow: 'hidden',
      flexShrink: 0,
    }}>
      {/* Station info */}
      {!collapsed && (
        <div style={{
          padding: '12px 14px',
          borderBottom: '1px solid var(--border-color)',
          background: 'rgba(0,212,255,0.04)',
        }}>
          <div style={{ fontSize: 11, color: 'var(--text-dim)', marginBottom: 4 }}>当前站点</div>
          <div style={{ fontSize: 13, color: 'var(--accent-cyan)', fontWeight: 600 }}>东区储能电站-01</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 4 }}>
            <span className="status-dot online" />
            <span style={{ fontSize: 11, color: 'var(--accent-green)' }}>在线运行</span>
          </div>
        </div>
      )}

      {/* Menu */}
      <nav style={{ flex: 1, overflowY: 'auto', padding: '8px 0' }}>
        {menuItems.map(item => (
          <div key={item.key}>
            {/* Parent item */}
            <div
              onClick={() => {
                if (item.page) {
                  onNavigate(item.page);
                } else {
                  toggleExpand(item.key);
                }
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: collapsed ? 0 : 8,
                padding: collapsed ? '10px 0' : '10px 14px',
                cursor: 'pointer',
                justifyContent: collapsed ? 'center' : 'flex-start',
                background: isActive(item) && item.page ? 'rgba(0,212,255,0.1)' : 'transparent',
                borderLeft: isActive(item) && item.page ? '2px solid var(--accent-cyan)' : '2px solid transparent',
                transition: 'all 0.15s',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(0,212,255,0.06)'; }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.background =
                  isActive(item) && item.page ? 'rgba(0,212,255,0.1)' : 'transparent';
              }}
            >
              <span style={{ fontSize: 15, flexShrink: 0 }}>{item.icon}</span>
              {!collapsed && (
                <>
                  <span style={{
                    flex: 1, fontSize: 13,
                    color: isActive(item) ? 'var(--accent-cyan)' : 'var(--text-secondary)',
                  }}>{item.label}</span>
                  {item.children && (
                    <span style={{ fontSize: 10, color: 'var(--text-dim)', transition: 'transform 0.2s', transform: expanded.includes(item.key) ? 'rotate(90deg)' : 'none' }}>▶</span>
                  )}
                </>
              )}
            </div>

            {/* Children */}
            {!collapsed && item.children && expanded.includes(item.key) && (
              <div style={{ background: 'rgba(0,0,0,0.2)' }}>
                {item.children.map(child => (
                  <div
                    key={child.key}
                    onClick={() => onNavigate(child.key)}
                    style={{
                      padding: '8px 14px 8px 36px',
                      cursor: 'pointer',
                      fontSize: 12,
                      color: currentPage === child.key ? 'var(--accent-cyan)' : 'var(--text-dim)',
                      background: currentPage === child.key ? 'rgba(0,212,255,0.08)' : 'transparent',
                      borderLeft: currentPage === child.key ? '2px solid var(--accent-cyan)' : '2px solid transparent',
                      transition: 'all 0.15s',
                      display: 'flex', alignItems: 'center', gap: 6,
                    }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'var(--text-primary)'; }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLElement).style.color =
                        currentPage === child.key ? 'var(--accent-cyan)' : 'var(--text-dim)';
                    }}
                  >
                    <span style={{ width: 4, height: 4, borderRadius: '50%', background: currentPage === child.key ? 'var(--accent-cyan)' : 'var(--text-dim)', flexShrink: 0 }} />
                    {child.label}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>

      {/* Footer */}
      {!collapsed && (
        <div style={{ padding: '10px 14px', borderTop: '1px solid var(--border-color)', fontSize: 11, color: 'var(--text-dim)' }}>
          v2.1.0 · 2026-05-28
        </div>
      )}
    </div>
  );
}
