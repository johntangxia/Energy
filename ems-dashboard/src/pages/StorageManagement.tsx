import ReactECharts from 'echarts-for-react';
import { chargeRecords, revenueData, gridData, pcsUnits } from '../data/mockData';

type Props = { subPage: string };

// ── Grid Load ──
function GridLoad() {
  const option = {
    backgroundColor: 'transparent',
    grid: { top: 30, bottom: 40, left: 55, right: 20 },
    legend: { textStyle: { color: '#7ba8c4' }, top: 0, right: 0 },
    xAxis: {
      type: 'category', data: gridData.hourly.map(h => h.hour),
      axisLabel: { color: '#4a7a9b', fontSize: 10, interval: 2 },
      axisLine: { lineStyle: { color: '#1a3a5c' } },
    },
    yAxis: {
      axisLabel: { color: '#4a7a9b', fontSize: 10 },
      splitLine: { lineStyle: { color: '#1a3a5c', type: 'dashed' } },
      name: 'kW', nameTextStyle: { color: '#4a7a9b' },
    },
    series: [
      { name: '用电负荷', type: 'line', smooth: true, symbol: 'none', data: gridData.hourly.map(h => h.load.toFixed(0)), lineStyle: { color: '#ffcc00', width: 2 }, areaStyle: { color: 'rgba(255,204,0,0.1)' } },
      { name: '光伏发电', type: 'line', smooth: true, symbol: 'none', data: gridData.hourly.map(h => h.gen.toFixed(0)), lineStyle: { color: '#ff8800', width: 2 }, areaStyle: { color: 'rgba(255,136,0,0.1)' } },
      { name: '储能充放', type: 'bar', data: gridData.hourly.map(h => h.storage.toFixed(0)), itemStyle: { color: (p: any) => p.value >= 0 ? '#00ff88' : '#00d4ff' }, barWidth: '60%' },
    ],
    tooltip: { trigger: 'axis', backgroundColor: '#0d1f35', borderColor: '#1a3a5c', textStyle: { color: '#e0f0ff', fontSize: 11 } },
  };

  return (
    <div style={{ height: '100%', overflowY: 'auto', padding: 16 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginBottom: 12 }}>
        {[
          { label: '当前负荷', value: `${gridData.loadNow.toFixed(1)} kW`, color: 'var(--accent-yellow)' },
          { label: '光伏发电', value: `${gridData.genNow.toFixed(1)} kW`, color: 'var(--accent-orange)' },
          { label: '储能功率', value: `${gridData.storageNow.toFixed(1)} kW`, color: 'var(--accent-cyan)' },
          { label: '电网交互', value: `${gridData.gridExchange.toFixed(1)} kW`, color: 'var(--text-secondary)' },
        ].map(s => (
          <div key={s.label} className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 11, color: 'var(--text-dim)', marginBottom: 6 }}>{s.label}</div>
            <div style={{ fontSize: 22, fontWeight: 'bold', color: s.color }}>{s.value}</div>
          </div>
        ))}
      </div>
      <div className="card">
        <div className="card-title">24小时功率曲线</div>
        <ReactECharts option={option} style={{ height: 300 }} />
      </div>
    </div>
  );
}

// ── Device Management ──
function DeviceMgmt() {
  return (
    <div style={{ height: '100%', overflowY: 'auto', padding: 16 }}>
      <div className="card" style={{ marginBottom: 12 }}>
        <div style={{ display: 'flex', gap: 10, marginBottom: 10 }}>
          <button className="btn btn-active">PCS设备</button>
          <button className="btn">BMS设备</button>
          <button className="btn">电表设备</button>
          <button className="btn" style={{ marginLeft: 'auto' }}>+ 添加设备</button>
        </div>
        <table className="ems-table">
          <thead>
            <tr><th>设备编号</th><th>设备名称</th><th>有功功率(kW)</th><th>无功功率(kVar)</th><th>功率因数</th><th>频率(Hz)</th><th>温度(°C)</th><th>状态</th><th>操作</th></tr>
          </thead>
          <tbody>
            {pcsUnits.map(u => (
              <tr key={u.id}>
                <td style={{ fontFamily: 'monospace', color: 'var(--accent-cyan)' }}>PCS-{String(u.id).padStart(2, '0')}</td>
                <td>{u.name}</td>
                <td style={{ color: 'var(--accent-cyan)' }}>{u.activePower.toFixed(1)}</td>
                <td>{u.reactivePower.toFixed(1)}</td>
                <td style={{ color: 'var(--accent-green)' }}>{u.powerFactor}</td>
                <td>{u.frequency}</td>
                <td style={{ color: u.temperature > 40 ? 'var(--accent-yellow)' : 'var(--text-primary)' }}>{u.temperature.toFixed(1)}</td>
                <td>
                  <span className={`status-dot ${u.status}`} style={{ marginRight: 4 }} />
                  <span style={{ fontSize: 11, color: u.status === 'online' ? 'var(--accent-green)' : 'var(--accent-yellow)' }}>
                    {u.status === 'online' ? '运行中' : '告警'}
                  </span>
                </td>
                <td>
                  <button className="btn" style={{ fontSize: 11, padding: '2px 8px' }}>详情</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ── Charge Records ──
function ChargeRecords() {
  return (
    <div style={{ height: '100%', overflowY: 'auto', padding: 16 }}>
      <div className="card" style={{ marginBottom: 12 }}>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>查询范围：</span>
          <input type="date" defaultValue="2026-05-01" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', color: 'var(--text-primary)', borderRadius: 4, padding: '4px 8px', fontSize: 12 }} />
          <span style={{ color: 'var(--text-dim)' }}>至</span>
          <input type="date" defaultValue="2026-05-28" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', color: 'var(--text-primary)', borderRadius: 4, padding: '4px 8px', fontSize: 12 }} />
          <select style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', color: 'var(--text-primary)', borderRadius: 4, padding: '4px 8px', fontSize: 12 }}>
            <option>全部类型</option><option>充电</option><option>放电</option>
          </select>
          <button className="btn btn-active">查询</button>
          <button className="btn" style={{ marginLeft: 'auto' }}>导出 Excel</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginBottom: 12 }}>
        {[
          { label: '本月充电量', value: '12,456 kWh', color: 'var(--accent-green)' },
          { label: '本月放电量', value: '11,892 kWh', color: 'var(--accent-orange)' },
          { label: '充放次数', value: '28 次', color: 'var(--accent-cyan)' },
          { label: '综合效率', value: '95.5%', color: 'var(--accent-green)' },
        ].map(s => (
          <div key={s.label} className="card" style={{ textAlign: 'center', padding: '10px' }}>
            <div style={{ fontSize: 11, color: 'var(--text-dim)', marginBottom: 4 }}>{s.label}</div>
            <div style={{ fontSize: 20, fontWeight: 'bold', color: s.color }}>{s.value}</div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="card-title">充放电记录</div>
        <table className="ems-table">
          <thead>
            <tr><th>日期</th><th>开始时间</th><th>结束时间</th><th>类型</th><th>电量(kWh)</th><th>峰值功率(kW)</th><th>时长</th><th>状态</th></tr>
          </thead>
          <tbody>
            {chargeRecords.map(r => (
              <tr key={r.id}>
                <td style={{ color: 'var(--text-secondary)' }}>{r.date}</td>
                <td style={{ fontFamily: 'monospace', fontSize: 11 }}>{r.startTime}</td>
                <td style={{ fontFamily: 'monospace', fontSize: 11 }}>{r.endTime}</td>
                <td>
                  <span className={`tag ${r.type === '充电' ? 'tag-green' : 'tag-blue'}`}>{r.type}</span>
                </td>
                <td style={{ color: r.type === '充电' ? 'var(--accent-green)' : 'var(--accent-cyan)' }}>{r.energy}</td>
                <td>{r.peakPower}</td>
                <td style={{ color: 'var(--text-secondary)' }}>{r.duration}</td>
                <td><span className="tag tag-green">{r.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ── Revenue ──
function Revenue() {
  const barOption = {
    backgroundColor: 'transparent',
    grid: { top: 30, bottom: 35, left: 55, right: 20 },
    legend: { textStyle: { color: '#7ba8c4' }, top: 0 },
    xAxis: {
      type: 'category', data: revenueData.daily.map(d => d.date),
      axisLabel: { color: '#4a7a9b', fontSize: 10, interval: 4 },
      axisLine: { lineStyle: { color: '#1a3a5c' } },
    },
    yAxis: {
      axisLabel: { color: '#4a7a9b', fontSize: 10 },
      splitLine: { lineStyle: { color: '#1a3a5c', type: 'dashed' } },
      name: '元', nameTextStyle: { color: '#4a7a9b' },
    },
    series: [
      { name: '收益', type: 'bar', data: revenueData.daily.map(d => d.revenue.toFixed(0)), itemStyle: { color: '#00ff88' }, barWidth: '40%' },
      { name: '成本', type: 'bar', data: revenueData.daily.map(d => d.cost.toFixed(0)), itemStyle: { color: '#ff8800' }, barWidth: '40%' },
    ],
    tooltip: { trigger: 'axis', backgroundColor: '#0d1f35', borderColor: '#1a3a5c', textStyle: { color: '#e0f0ff', fontSize: 11 } },
  };

  return (
    <div style={{ height: '100%', overflowY: 'auto', padding: 16 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginBottom: 12 }}>
        {[
          { label: '今日收益', value: `¥${revenueData.today.toFixed(2)}`, color: 'var(--accent-green)' },
          { label: '本月累计', value: `¥${(revenueData.month / 10000).toFixed(2)}万`, color: 'var(--accent-green)' },
          { label: '年度累计', value: `¥${(revenueData.year / 10000).toFixed(1)}万`, color: 'var(--accent-cyan)' },
          { label: '峰谷价差', value: `¥${(revenueData.peakSaving - revenueData.valleyFilling).toFixed(2)}/kWh`, color: 'var(--accent-yellow)' },
        ].map(s => (
          <div key={s.label} className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 11, color: 'var(--text-dim)', marginBottom: 6 }}>{s.label}</div>
            <div style={{ fontSize: 20, fontWeight: 'bold', color: s.color }}>{s.value}</div>
          </div>
        ))}
      </div>
      <div className="card">
        <div className="card-title">5月收益趋势</div>
        <ReactECharts option={barOption} style={{ height: 280 }} />
      </div>
    </div>
  );
}

export default function StorageManagement({ subPage }: Props) {
  if (subPage === 'grid-load') return <GridLoad />;
  if (subPage === 'device-mgmt') return <DeviceMgmt />;
  if (subPage === 'charge-records') return <ChargeRecords />;
  if (subPage === 'revenue') return <Revenue />;
  return <GridLoad />;
}
