import ReactECharts from 'echarts-for-react';
import { batteryPacks, systemStats, generatePowerData } from '../data/mockData';

function BatteryCard({ pack }: { pack: typeof batteryPacks[0] }) {
  const socColor = pack.soc > 60 ? '#00ff88' : pack.soc > 30 ? '#ffcc00' : '#ff4444';
  return (
    <div className="card" style={{
      borderColor: pack.status === 'warning' ? '#ffcc00' : pack.status === 'offline' ? '#ff4444' : 'var(--border-color)',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{pack.name}</span>
        <span className={`status-dot ${pack.status}`} />
      </div>
      {/* SOC bar */}
      <div className="progress-bar" style={{ marginBottom: 6 }}>
        <div className="progress-fill" style={{ width: `${pack.soc}%`, background: `linear-gradient(90deg, ${socColor}99, ${socColor})` }} />
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginBottom: 6 }}>
        <span style={{ color: socColor, fontWeight: 'bold' }}>SOC {pack.soc.toFixed(1)}%</span>
        <span style={{ color: 'var(--text-dim)' }}>SOH {pack.soh.toFixed(1)}%</span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4, fontSize: 11 }}>
        <div><span style={{ color: 'var(--text-dim)' }}>电压 </span><span style={{ color: 'var(--accent-cyan)' }}>{pack.voltage.toFixed(1)}V</span></div>
        <div><span style={{ color: 'var(--text-dim)' }}>电流 </span><span style={{ color: 'var(--accent-cyan)' }}>{pack.current.toFixed(1)}A</span></div>
        <div><span style={{ color: 'var(--text-dim)' }}>最高温 </span><span style={{ color: pack.maxTemp > 35 ? 'var(--accent-yellow)' : 'var(--text-primary)' }}>{pack.maxTemp.toFixed(1)}°C</span></div>
        <div><span style={{ color: 'var(--text-dim)' }}>最低温 </span><span style={{ color: 'var(--text-primary)' }}>{pack.minTemp.toFixed(1)}°C</span></div>
      </div>
    </div>
  );
}

export default function StorageOverview() {
  const powerData = generatePowerData();

  const acTableData = [
    { phase: 'A', active: systemStats.activePower / 3, reactive: systemStats.reactivePower / 3, apparent: systemStats.apparentPower / 3, pf: 0.99, current: -370.5, voltage: 0 },
    { phase: 'B', active: systemStats.activePower / 3, reactive: systemStats.reactivePower / 3, apparent: systemStats.apparentPower / 3, pf: 0.99, current: -367.5, voltage: 0 },
    { phase: 'C', active: systemStats.activePower / 3, reactive: systemStats.reactivePower / 3, apparent: systemStats.apparentPower / 3, pf: 0.99, current: -366.5, voltage: 0 },
  ];

  const powerChartOption = {
    backgroundColor: 'transparent',
    grid: { top: 20, bottom: 30, left: 55, right: 10 },
    xAxis: {
      type: 'category',
      data: powerData.filter((_, i) => i % 2 === 0).map(d => d.time),
      axisLine: { lineStyle: { color: '#1a3a5c' } },
      axisLabel: { color: '#4a7a9b', fontSize: 10, interval: 7 },
    },
    yAxis: {
      type: 'value',
      name: 'kW',
      nameTextStyle: { color: '#4a7a9b', fontSize: 10 },
      axisLabel: { color: '#4a7a9b', fontSize: 10 },
      splitLine: { lineStyle: { color: '#1a3a5c', type: 'dashed' } },
    },
    series: [{
      data: powerData.filter((_, i) => i % 2 === 0).map(d => d.value),
      type: 'line', smooth: true, symbol: 'none',
      lineStyle: { color: '#00d4ff', width: 2 },
      areaStyle: {
        color: { type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: 'rgba(0,212,255,0.35)' }, { offset: 1, color: 'rgba(0,212,255,0.02)' }] },
      },
    }],
    tooltip: { trigger: 'axis', backgroundColor: '#0d1f35', borderColor: '#1a3a5c', textStyle: { color: '#e0f0ff', fontSize: 11 } },
  };

  const tempChart = {
    backgroundColor: 'transparent',
    grid: { top: 15, bottom: 25, left: 45, right: 10 },
    xAxis: {
      type: 'category',
      data: batteryPacks.map(p => p.name.replace('电池簇 ', 'B')),
      axisLabel: { color: '#4a7a9b', fontSize: 10 },
      axisLine: { lineStyle: { color: '#1a3a5c' } },
    },
    yAxis: {
      axisLabel: { color: '#4a7a9b', fontSize: 10 },
      splitLine: { lineStyle: { color: '#1a3a5c', type: 'dashed' } },
    },
    series: [
      { name: '最高温', type: 'bar', data: batteryPacks.map(p => p.maxTemp.toFixed(1)), itemStyle: { color: '#ff8800' }, barWidth: '30%' },
      { name: '最低温', type: 'bar', data: batteryPacks.map(p => p.minTemp.toFixed(1)), itemStyle: { color: '#00d4ff' }, barWidth: '30%' },
    ],
    legend: { textStyle: { color: '#7ba8c4' }, top: 0, right: 0, itemWidth: 12 },
    tooltip: { backgroundColor: '#0d1f35', borderColor: '#1a3a5c', textStyle: { color: '#e0f0ff', fontSize: 11 } },
  };

  return (
    <div style={{ height: '100%', overflowY: 'auto', padding: 12 }}>
      {/* Key metrics row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 8, marginBottom: 10 }}>
        {[
          { label: '总有功功率', value: `${systemStats.activePower.toFixed(1)}`, unit: 'kW', color: 'var(--accent-cyan)' },
          { label: '总无功功率', value: `${systemStats.reactivePower.toFixed(1)}`, unit: 'kVar', color: 'var(--text-secondary)' },
          { label: '总视在功率', value: `${systemStats.apparentPower.toFixed(1)}`, unit: 'kVA', color: 'var(--accent-cyan)' },
          { label: '系统频率', value: `${systemStats.frequency}`, unit: 'Hz', color: 'var(--accent-green)' },
          { label: '总充电量', value: `${(systemStats.totalChargeEnergy / 1000).toFixed(0)}`, unit: 'MWh', color: 'var(--accent-green)' },
          { label: '总放电量', value: `${(systemStats.totalDischargeEnergy / 1000).toFixed(0)}`, unit: 'MWh', color: 'var(--accent-orange)' },
        ].map(s => (
          <div key={s.label} className="card" style={{ textAlign: 'center', padding: '10px 8px' }}>
            <div style={{ fontSize: 11, color: 'var(--text-dim)' }}>{s.label}</div>
            <div style={{ fontSize: 20, fontWeight: 'bold', color: s.color, marginTop: 4 }}>
              {s.value}<span style={{ fontSize: 11, color: 'var(--text-secondary)', marginLeft: 2 }}>{s.unit}</span>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 10, marginBottom: 10 }}>
        {/* Power curve */}
        <div className="card">
          <div className="card-title">功率曲线</div>
          <ReactECharts option={powerChartOption} style={{ height: 180 }} />
        </div>
        {/* Temperature chart */}
        <div className="card">
          <div className="card-title">电池温度</div>
          <ReactECharts option={tempChart} style={{ height: 180 }} />
        </div>
      </div>

      {/* AC table */}
      <div className="card" style={{ marginBottom: 10 }}>
        <div style={{ display: 'flex', gap: 16, marginBottom: 10 }}>
          <button className="btn btn-active" style={{ fontSize: 12 }}>交流信息</button>
          <button className="btn" style={{ fontSize: 12 }}>电池信息</button>
          <button className="btn" style={{ fontSize: 12 }}>PCS信息</button>
        </div>
        <table className="ems-table">
          <thead>
            <tr>
              <th>相位</th><th>有功 (kW)</th><th>无功 (kVar)</th><th>视在 (kVA)</th><th>功率因数</th><th>电流 (A)</th><th>电压 (V)</th>
            </tr>
          </thead>
          <tbody>
            {acTableData.map(row => (
              <tr key={row.phase}>
                <td style={{ color: 'var(--accent-cyan)', fontWeight: 'bold' }}>{row.phase}</td>
                <td style={{ color: 'var(--accent-cyan)' }}>{row.active.toFixed(1)}</td>
                <td>{row.reactive.toFixed(1)}</td>
                <td>{row.apparent.toFixed(1)}</td>
                <td style={{ color: 'var(--accent-green)' }}>{row.pf}</td>
                <td style={{ color: 'var(--accent-yellow)' }}>{row.current.toFixed(1)}</td>
                <td>220</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Battery pack cards */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <div className="card-title" style={{ margin: 0 }}>电池簇状态（{batteryPacks.length} 组）</div>
          <div style={{ display: 'flex', gap: 12, fontSize: 11 }}>
            <span><span className="status-dot online" style={{ display: 'inline-block' }} /> 在线 {batteryPacks.filter(p => p.status === 'online').length}</span>
            <span><span className="status-dot warning" style={{ display: 'inline-block' }} /> 告警 {batteryPacks.filter(p => p.status === 'warning').length}</span>
            <span><span className="status-dot offline" style={{ display: 'inline-block' }} /> 离线 {batteryPacks.filter(p => p.status === 'offline').length}</span>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
          {batteryPacks.map(pack => <BatteryCard key={pack.id} pack={pack} />)}
        </div>
      </div>
    </div>
  );
}
