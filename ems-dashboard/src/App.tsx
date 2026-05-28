import { useState } from 'react';
import Header from './components/Header';
import Sidebar, { type PageKey } from './components/Sidebar';
import Overview from './pages/Overview';
import StorageOverview from './pages/StorageOverview';
import SystemDiagram from './pages/SystemDiagram';
import AlarmMonitor from './pages/AlarmMonitor';
import StorageManagement from './pages/StorageManagement';
import RealtimeMonitor from './pages/RealtimeMonitor';
import ModeControl from './pages/ModeControl';
import SystemSettings from './pages/SystemSettings';

const pageTitles: Record<string, string> = {
  overview: '运行概况',
  'storage-overview': '储能概况',
  'system-diagram': '主系统图',
  'alarm-realtime': '实时报警',
  'alarm-history': '历史报警',
  'alarm-stats': '报警统计',
  'grid-load': '电网负荷',
  'device-mgmt': '设备管理',
  'charge-records': '充放记录',
  revenue: '收益统计',
  'device-monitor': '设备监测',
  'realtime-chart': '实时波形',
  'mode-auto': '自动模式',
  'mode-peak': '削峰填谷',
  'mode-emergency': '应急供电',
  'mode-pv': '光储协同',
  'user-mgmt': '用户管理',
  'system-settings': '系统参数',
};

function PageContent({ page }: { page: PageKey }) {
  if (page === 'overview') return <Overview />;
  if (page === 'storage-overview') return <StorageOverview />;
  if (page === 'system-diagram') return <SystemDiagram />;
  if (['alarm-realtime', 'alarm-history', 'alarm-stats'].includes(page))
    return <AlarmMonitor subPage={page} />;
  if (['grid-load', 'device-mgmt', 'charge-records', 'revenue'].includes(page))
    return <StorageManagement subPage={page} />;
  if (['device-monitor', 'realtime-chart'].includes(page))
    return <RealtimeMonitor subPage={page} />;
  if (['mode-auto', 'mode-peak', 'mode-emergency', 'mode-pv'].includes(page))
    return <ModeControl subPage={page} />;
  if (['user-mgmt', 'system-settings'].includes(page))
    return <SystemSettings subPage={page} />;
  return <div style={{ padding: 24, color: 'var(--text-secondary)' }}>页面开发中...</div>;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageKey>('overview');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <Header onToggleSidebar={() => setSidebarCollapsed(v => !v)} />
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        <Sidebar
          currentPage={currentPage}
          onNavigate={setCurrentPage}
          collapsed={sidebarCollapsed}
        />
        <main style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column', background: 'var(--bg-primary)' }}>
          {/* Breadcrumb */}
          <div style={{
            padding: '6px 14px',
            borderBottom: '1px solid var(--border-color)',
            background: 'var(--bg-secondary)',
            display: 'flex', alignItems: 'center', gap: 6,
            fontSize: 12, color: 'var(--text-dim)', flexShrink: 0,
          }}>
            <span>首页</span>
            <span>›</span>
            <span style={{ color: 'var(--accent-cyan)' }}>{pageTitles[currentPage] || currentPage}</span>
            <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
              <button className="btn" style={{ fontSize: 11 }}>🖥 大屏模式</button>
              <button className="btn" style={{ fontSize: 11 }}>📥 数据导出</button>
            </div>
          </div>
          {/* Page content */}
          <div style={{ flex: 1, overflow: 'hidden' }}>
            <PageContent page={currentPage} />
          </div>
        </main>
      </div>
    </div>
  );
}
