import ReactECharts from 'echarts-for-react';
import { alarmList } from '../data/mockData';

type Props = { subPage: string };

function LevelTag({ level }: { level: string }) {
  const map: Record<string, { label: string; cls: string }> = {
    error: { label: '严重', cls: 'tag-red' },
    warning: { label: '告警', cls: 'tag-yellow' },
    info: { label: '通知', cls: 'tag-blue' },
  };
  const { label, cls } = map[level] || { label: level, cls: 'tag-blue' };
  return <span className={`tag ${cls}`}>{label}</span>;
}

function RealtimeAlarm() {
  const active = alarmList.filter(a => a.status === 'active');
  return (
    <div style={{ height: '100%', overflow: 'auto', padding: 16 }}>
      <div className="card" style={{ marginBottom: 12 }}>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
          <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>告警统计：</span>
          {[
            { label: '严重', count: active.filter(a => a.level === 'error').length, color: 'var(--accent-red)' },
            { label: '告警', count: active.filter(a => a.level === 'warning').length, color: 'var(--accent-yellow)' },
            { label: '通知', count: active.filter(a => a.level === 'info').length, color: 'var(--accent-cyan)' },
          ].map(s => (
            <div key={s.label} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontSize: 22, fontWeight: 'bold', color: s.color }}>{s.count}</span>
              <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{s.label}</span>
            </div>
          ))}
          <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
            <button className="btn btn-active">全部确认</button>
            <button className="btn">导出记录</button>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-title">实时报警列表</div>
        {active.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-dim)' }}>
            <div style={{ fontSize: 32, marginBottom: 8 }}>✅</div>
            <div>当前无未处理告警</div>
          </div>
        ) : (
          <table className="ems-table">
            <thead>
              <tr>
                <th>时间</th><th>设备</th><th>告警码</th><th>告警描述</th><th>级别</th><th>状态</th><th>操作</th>
              </tr>
            </thead>
            <tbody>
              {active.map(a => (
                <tr key={a.id}>
                  <td style={{ color: 'var(--text-secondary)', fontSize: 11 }}>{a.time}</td>
                  <td><span style={{ color: 'var(--accent-cyan)' }}>{a.device}</span></td>
                  <td style={{ fontFamily: 'monospace', fontSize: 11 }}>{a.code}</td>
                  <td>{a.desc}</td>
                  <td><LevelTag level={a.level} /></td>
                  <td><span className="tag tag-red">未处理</span></td>
                  <td>
                    <button className="btn" style={{ fontSize: 11, padding: '3px 8px' }}>确认</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Blinking alert banner */}
      {active.some(a => a.level === 'error') && (
        <div style={{
          position: 'fixed', bottom: 20, right: 20,
          background: 'rgba(255,68,68,0.15)', border: '1px solid var(--accent-red)',
          borderRadius: 6, padding: '12px 16px', maxWidth: 300,
          animation: 'pulse 1s infinite',
        }}>
          <div style={{ color: 'var(--accent-red)', fontWeight: 'bold', marginBottom: 4 }}>⚠ 严重告警</div>
          {active.filter(a => a.level === 'error').map(a => (
            <div key={a.id} style={{ fontSize: 12, color: 'var(--text-primary)' }}>{a.device}: {a.desc}</div>
          ))}
        </div>
      )}
    </div>
  );
}

function HistoryAlarm() {
  return (
    <div style={{ height: '100%', overflow: 'auto', padding: 16 }}>
      <div className="card" style={{ marginBottom: 12 }}>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>时间范围：</span>
          <input type="date" defaultValue="2026-05-01" style={{
            background: 'var(--bg-secondary)', border: '1px solid var(--border-color)',
            color: 'var(--text-primary)', borderRadius: 4, padding: '4px 8px', fontSize: 12,
          }} />
          <span style={{ color: 'var(--text-dim)' }}>至</span>
          <input type="date" defaultValue="2026-05-28" style={{
            background: 'var(--bg-secondary)', border: '1px solid var(--border-color)',
            color: 'var(--text-primary)', borderRadius: 4, padding: '4px 8px', fontSize: 12,
          }} />
          <select style={{
            background: 'var(--bg-secondary)', border: '1px solid var(--border-color)',
            color: 'var(--text-primary)', borderRadius: 4, padding: '4px 8px', fontSize: 12,
          }}>
            <option>全部级别</option>
            <option>严重</option>
            <option>告警</option>
            <option>通知</option>
          </select>
          <button className="btn btn-active">查询</button>
          <button className="btn" style={{ marginLeft: 'auto' }}>导出 Excel</button>
        </div>
      </div>
      <div className="card">
        <div className="card-title">历史报警记录（共 {alarmList.length} 条）</div>
        <table className="ems-table">
          <thead>
            <tr><th>时间</th><th>设备</th><th>告警码</th><th>告警描述</th><th>级别</th><th>状态</th><th>处理时间</th></tr>
          </thead>
          <tbody>
            {alarmList.map(a => (
              <tr key={a.id}>
                <td style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{a.time}</td>
                <td><span style={{ color: 'var(--accent-cyan)' }}>{a.device}</span></td>
                <td style={{ fontFamily: 'monospace', fontSize: 11 }}>{a.code}</td>
                <td>{a.desc}</td>
                <td><LevelTag level={a.level} /></td>
                <td>
                  <span className={`tag ${a.status === 'active' ? 'tag-red' : 'tag-green'}`}>
                    {a.status === 'active' ? '未处理' : '已处理'}
                  </span>
                </td>
                <td style={{ fontSize: 11, color: 'var(--text-dim)' }}>
                  {a.status === 'resolved' ? a.time.replace(/\d\d:\d\d:\d\d$/, '处理完毕') : '-'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function AlarmStats() {
  const levelChart = {
    backgroundColor: 'transparent',
    legend: { textStyle: { color: '#7ba8c4' }, bottom: 0 },
    series: [{
      type: 'pie', radius: ['40%', '70%'], center: ['50%', '45%'],
      data: [
        { value: 2, name: '严重', itemStyle: { color: '#ff4444' } },
        { value: 5, name: '告警', itemStyle: { color: '#ffcc00' } },
        { value: 3, name: '通知', itemStyle: { color: '#00d4ff' } },
      ],
      label: { color: '#e0f0ff', fontSize: 11 },
      labelLine: { lineStyle: { color: '#1a3a5c' } },
    }],
    tooltip: { backgroundColor: '#0d1f35', borderColor: '#1a3a5c', textStyle: { color: '#e0f0ff' } },
  };

  const trendChart = {
    backgroundColor: 'transparent',
    grid: { top: 20, bottom: 30, left: 40, right: 10 },
    xAxis: {
      type: 'category',
      data: ['5/22', '5/23', '5/24', '5/25', '5/26', '5/27', '5/28'],
      axisLabel: { color: '#4a7a9b', fontSize: 11 },
      axisLine: { lineStyle: { color: '#1a3a5c' } },
    },
    yAxis: {
      axisLabel: { color: '#4a7a9b', fontSize: 11 },
      splitLine: { lineStyle: { color: '#1a3a5c', type: 'dashed' } },
    },
    series: [
      { name: '严重', type: 'bar', stack: 'a', data: [1, 0, 2, 0, 1, 0, 2], itemStyle: { color: '#ff4444' } },
      { name: '告警', type: 'bar', stack: 'a', data: [2, 3, 1, 4, 2, 3, 5], itemStyle: { color: '#ffcc00' } },
      { name: '通知', type: 'bar', stack: 'a', data: [1, 2, 1, 2, 1, 1, 3], itemStyle: { color: '#00d4ff' } },
    ],
    legend: { textStyle: { color: '#7ba8c4' }, top: 0 },
    tooltip: { backgroundColor: '#0d1f35', borderColor: '#1a3a5c', textStyle: { color: '#e0f0ff' } },
  };

  return (
    <div style={{ height: '100%', overflow: 'auto', padding: 16 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 12, marginBottom: 12 }}>
        <div className="card">
          <div className="card-title">告警级别分布</div>
          <ReactECharts option={levelChart} style={{ height: 220 }} />
        </div>
        <div className="card">
          <div className="card-title">近7日告警趋势</div>
          <ReactECharts option={trendChart} style={{ height: 220 }} />
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
        {[
          { label: '本月总告警', value: 47, color: 'var(--accent-cyan)' },
          { label: '严重告警', value: 8, color: 'var(--accent-red)' },
          { label: '平均处理时长', value: '12 min', color: 'var(--accent-yellow)' },
          { label: '处理率', value: '96.8%', color: 'var(--accent-green)' },
        ].map(s => (
          <div key={s.label} className="card" style={{ textAlign: 'center', padding: '16px 12px' }}>
            <div style={{ fontSize: 28, fontWeight: 'bold', color: s.color }}>{s.value}</div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4 }}>{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function AlarmMonitor({ subPage }: Props) {
  if (subPage === 'alarm-history') return <HistoryAlarm />;
  if (subPage === 'alarm-stats') return <AlarmStats />;
  return <RealtimeAlarm />;
}
