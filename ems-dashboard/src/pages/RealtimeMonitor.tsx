import { useState, useEffect } from 'react';
import ReactECharts from 'echarts-for-react';
import { batteryPacks, pcsUnits } from '../data/mockData';

type Props = { subPage: string };

function useRealtimeData(length = 60) {
  const [data, setData] = useState(() => ({
    va: Array.from({ length }, () => 220 + Math.random() * 4 - 2),
    vb: Array.from({ length }, () => 220 + Math.random() * 4 - 2),
    vc: Array.from({ length }, () => 220 + Math.random() * 4 - 2),
    ia: Array.from({ length }, () => -84 + Math.random() * 2 - 1),
    ib: Array.from({ length }, () => -82 + Math.random() * 2 - 1),
    ic: Array.from({ length }, () => -83 + Math.random() * 2 - 1),
    power: Array.from({ length }, () => -250 + Math.random() * 10 - 5),
    freq: Array.from({ length }, () => 49.98 + Math.random() * 0.04 - 0.02),
  }));

  useEffect(() => {
    const t = setInterval(() => {
      setData(prev => {
        const push = (arr: number[], next: number) => [...arr.slice(1), next];
        return {
          va: push(prev.va, 220 + Math.sin(Date.now() / 200) * 3 + Math.random() * 1),
          vb: push(prev.vb, 220 + Math.sin(Date.now() / 200 + 2.09) * 3 + Math.random() * 1),
          vc: push(prev.vc, 220 + Math.sin(Date.now() / 200 + 4.19) * 3 + Math.random() * 1),
          ia: push(prev.ia, -84 + Math.sin(Date.now() / 200 + Math.PI) * 2 + Math.random() * 0.5),
          ib: push(prev.ib, -82 + Math.sin(Date.now() / 200 + Math.PI + 2.09) * 2 + Math.random() * 0.5),
          ic: push(prev.ic, -83 + Math.sin(Date.now() / 200 + Math.PI + 4.19) * 2 + Math.random() * 0.5),
          power: push(prev.power, -250 + Math.sin(Date.now() / 1000) * 15 + Math.random() * 5),
          freq: push(prev.freq, 49.98 + Math.random() * 0.04 - 0.02),
        };
      });
    }, 500);
    return () => clearInterval(t);
  }, []);

  return data;
}

function RealtimeChart() {
  const data = useRealtimeData(80);
  const xAxis = Array.from({ length: 80 }, (_, i) => i);

  const mkOpt = (series: { name: string; data: number[]; color: string }[], yName = '') => ({
    backgroundColor: 'transparent',
    animation: false,
    grid: { top: 25, bottom: 25, left: 50, right: 10 },
    xAxis: { type: 'category', data: xAxis, axisLabel: { show: false }, axisLine: { lineStyle: { color: '#1a3a5c' } }, splitLine: { show: false } },
    yAxis: { axisLabel: { color: '#4a7a9b', fontSize: 10 }, splitLine: { lineStyle: { color: '#1a3a5c', type: 'dashed' } }, name: yName, nameTextStyle: { color: '#4a7a9b' } },
    legend: { textStyle: { color: '#7ba8c4', fontSize: 10 }, top: 0, right: 0, itemWidth: 12 },
    series: series.map(s => ({
      name: s.name, type: 'line', smooth: false, symbol: 'none',
      data: s.data.map(v => v.toFixed(2)),
      lineStyle: { color: s.color, width: 1.5 },
    })),
    tooltip: { trigger: 'axis', backgroundColor: '#0d1f35', borderColor: '#1a3a5c', textStyle: { color: '#e0f0ff', fontSize: 11 } },
  });

  return (
    <div style={{ height: '100%', overflowY: 'auto', padding: 12 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, marginBottom: 10 }}>
        {[
          { label: 'A相电压', value: `${data.va[data.va.length - 1].toFixed(2)} V`, color: 'var(--accent-red)' },
          { label: 'B相电压', value: `${data.vb[data.vb.length - 1].toFixed(2)} V`, color: 'var(--accent-yellow)' },
          { label: 'C相电压', value: `${data.vc[data.vc.length - 1].toFixed(2)} V`, color: 'var(--accent-green)' },
          { label: '系统频率', value: `${data.freq[data.freq.length - 1].toFixed(3)} Hz`, color: 'var(--accent-cyan)' },
        ].map(s => (
          <div key={s.label} className="card" style={{ textAlign: 'center', padding: '8px' }}>
            <div style={{ fontSize: 11, color: 'var(--text-dim)' }}>{s.label}</div>
            <div style={{ fontSize: 18, fontWeight: 'bold', color: s.color, marginTop: 4 }}>{s.value}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 10 }}>
        <div className="card">
          <div className="card-title">三相电压实时波形 (V)</div>
          <ReactECharts
            option={mkOpt([
              { name: 'Ua', data: data.va, color: '#ff6666' },
              { name: 'Ub', data: data.vb, color: '#ffcc00' },
              { name: 'Uc', data: data.vc, color: '#00ff88' },
            ], 'V')}
            style={{ height: 160 }}
          />
        </div>
        <div className="card">
          <div className="card-title">三相电流实时波形 (A)</div>
          <ReactECharts
            option={mkOpt([
              { name: 'Ia', data: data.ia, color: '#ff6666' },
              { name: 'Ib', data: data.ib, color: '#ffcc00' },
              { name: 'Ic', data: data.ic, color: '#00ff88' },
            ], 'A')}
            style={{ height: 160 }}
          />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <div className="card">
          <div className="card-title">有功功率实时波形 (kW)</div>
          <ReactECharts
            option={mkOpt([{ name: '有功功率', data: data.power, color: '#00d4ff' }], 'kW')}
            style={{ height: 140 }}
          />
        </div>
        <div className="card">
          <div className="card-title">频率实时波形 (Hz)</div>
          <ReactECharts
            option={mkOpt([{ name: '频率', data: data.freq, color: '#ff8800' }], 'Hz')}
            style={{ height: 140 }}
          />
        </div>
      </div>
    </div>
  );
}

function DeviceMonitor() {
  return (
    <div style={{ height: '100%', overflowY: 'auto', padding: 12 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginBottom: 10 }}>
        {pcsUnits.map(u => (
          <div key={u.id} className="card" style={{ borderColor: u.status === 'warning' ? 'var(--accent-yellow)' : 'var(--border-color)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
              <span style={{ fontSize: 13, fontWeight: 'bold', color: 'var(--accent-cyan)' }}>{u.name}</span>
              <span className={`status-dot ${u.status}`} />
            </div>
            {[
              { label: '有功功率', value: `${u.activePower.toFixed(1)} kW` },
              { label: '无功功率', value: `${u.reactivePower.toFixed(2)} kVar` },
              { label: '功率因数', value: `${u.powerFactor}` },
              { label: '频率', value: `${u.frequency} Hz` },
              { label: '温度', value: `${u.temperature.toFixed(1)} °C` },
            ].map(item => (
              <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5, fontSize: 12 }}>
                <span style={{ color: 'var(--text-dim)' }}>{item.label}</span>
                <span style={{ color: 'var(--text-primary)' }}>{item.value}</span>
              </div>
            ))}
            <div className="progress-bar" style={{ marginTop: 8 }}>
              <div className="progress-fill" style={{
                width: `${Math.abs(u.activePower) / 100 * 100}%`,
                background: 'linear-gradient(90deg, #00d4ff88, #00d4ff)',
              }} />
            </div>
            <div style={{ fontSize: 10, color: 'var(--text-dim)', marginTop: 3 }}>
              负载率 {(Math.abs(u.activePower) / 100).toFixed(0)}%
            </div>
          </div>
        ))}
      </div>

      {/* Battery detail */}
      <div className="card">
        <div className="card-title">电池簇详细参数</div>
        <table className="ems-table">
          <thead>
            <tr><th>簇号</th><th>电压(V)</th><th>电流(A)</th><th>SOC(%)</th><th>SOH(%)</th><th>最高温(°C)</th><th>最低温(°C)</th><th>最高单体电压(V)</th><th>最低单体电压(V)</th><th>状态</th></tr>
          </thead>
          <tbody>
            {batteryPacks.map(p => (
              <tr key={p.id}>
                <td style={{ color: 'var(--accent-cyan)' }}>{p.name}</td>
                <td>{p.voltage.toFixed(1)}</td>
                <td>{p.current.toFixed(1)}</td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <div className="progress-bar" style={{ width: 50 }}>
                      <div className="progress-fill" style={{ width: `${p.soc}%`, background: p.soc > 50 ? '#00ff88' : '#ffcc00' }} />
                    </div>
                    <span>{p.soc.toFixed(1)}</span>
                  </div>
                </td>
                <td style={{ color: 'var(--accent-green)' }}>{p.soh.toFixed(1)}</td>
                <td style={{ color: p.maxTemp > 35 ? 'var(--accent-yellow)' : 'var(--text-primary)' }}>{p.maxTemp.toFixed(1)}</td>
                <td>{p.minTemp.toFixed(1)}</td>
                <td style={{ color: 'var(--accent-cyan)' }}>{p.maxCellVoltage.toFixed(3)}</td>
                <td>{p.minCellVoltage.toFixed(3)}</td>
                <td>
                  <span className={`status-dot ${p.status}`} style={{ marginRight: 4 }} />
                  <span style={{ fontSize: 11, color: p.status === 'online' ? 'var(--accent-green)' : p.status === 'warning' ? 'var(--accent-yellow)' : 'var(--text-dim)' }}>
                    {p.status === 'online' ? '正常' : p.status === 'warning' ? '告警' : '离线'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function RealtimeMonitor({ subPage }: Props) {
  if (subPage === 'realtime-chart') return <RealtimeChart />;
  return <DeviceMonitor />;
}
