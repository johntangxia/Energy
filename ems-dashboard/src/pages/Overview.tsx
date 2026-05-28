import { useEffect, useState } from 'react';
import ReactECharts from 'echarts-for-react';
import { systemStats, generatePowerData, alarmList } from '../data/mockData';

function StatCard({ label, value, unit, trend, color = 'var(--accent-cyan)' }: {
  label: string; value: string | number; unit: string; trend?: number; color?: string;
}) {
  return (
    <div className="card" style={{ textAlign: 'center', padding: '12px 8px' }}>
      <div style={{ fontSize: 11, color: 'var(--text-dim)', marginBottom: 6 }}>{label}</div>
      <div style={{ fontSize: 22, fontWeight: 'bold', color, lineHeight: 1.1 }}>
        {value}<span style={{ fontSize: 12, color: 'var(--text-secondary)', marginLeft: 3 }}>{unit}</span>
      </div>
      {trend !== undefined && (
        <div style={{ fontSize: 11, marginTop: 4, color: trend >= 0 ? 'var(--accent-green)' : 'var(--accent-red)' }}>
          {trend >= 0 ? '▲' : '▼'} {Math.abs(trend)}%
        </div>
      )}
    </div>
  );
}


function PowerFlowSVG() {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setTick(n => n + 1), 100);
    return () => clearInterval(t);
  }, []);

  const offset = -(tick * 2) % 30;

  const BoxNode = ({ x, y, label, sublabel, icon, color = '#00d4ff' }: {
    x: number; y: number; label: string; sublabel: string; icon: string; color?: string;
  }) => (
    <g>
      <rect x={x - 44} y={y - 26} width={88} height={52} rx={6}
        fill="#0d1f35" stroke={color} strokeWidth={1.5} />
      <text x={x} y={y - 8} textAnchor="middle" fill={color} fontSize={18}>{icon}</text>
      <text x={x} y={y + 8} textAnchor="middle" fill="#e0f0ff" fontSize={11}>{label}</text>
      <text x={x} y={y + 20} textAnchor="middle" fill="#7ba8c4" fontSize={10}>{sublabel}</text>
    </g>
  );

  const FlowLine = ({ x1, y1, x2, y2, active, reverse }: {
    x1: number; y1: number; x2: number; y2: number; active: boolean; reverse?: boolean;
  }) => {
    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.sqrt(dx * dx + dy * dy);
    return (
      <g>
        <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#1a3a5c" strokeWidth={2} />
        {active && (
          <line x1={x1} y1={y1} x2={x2} y2={y2}
            stroke="#00d4ff" strokeWidth={2.5} opacity={0.8}
            strokeDasharray="8 5"
            strokeDashoffset={reverse ? offset : -offset}
            style={{ transition: 'none' }}
          />
        )}
        {active && (
          <>
            <circle r={4} fill="#00d4ff" opacity={0.9}>
              <animateMotion dur={`${len / 80}s`} repeatCount="indefinite"
                path={reverse ? `M${x2},${y2} L${x1},${y1}` : `M${x1},${y1} L${x2},${y2}`} />
            </circle>
          </>
        )}
      </g>
    );
  };

  return (
    <svg width="100%" viewBox="0 0 620 220" style={{ display: 'block' }}>
      {/* Grid */}
      <BoxNode x={80} y={110} label="电网" sublabel="-250 kW" icon="🏭" color="#7ba8c4" />
      {/* PCS */}
      <BoxNode x={220} y={110} label="PCS" sublabel="250 kVA" icon="⚡" />
      {/* Battery */}
      <BoxNode x={360} y={110} label="储能系统" sublabel="SOC: 76%" icon="🔋" color="#00ff88" />
      {/* Load */}
      <BoxNode x={500} y={60} label="用电负荷" sublabel="1850 kW" icon="🏢" color="#ffcc00" />
      {/* PV */}
      <BoxNode x={500} y={160} label="光伏系统" sublabel="2100 kW" icon="☀️" color="#ff8800" />

      {/* Lines */}
      <FlowLine x1={124} y1={110} x2={176} y2={110} active />
      <FlowLine x1={264} y1={110} x2={316} y2={110} active />
      <FlowLine x1={456} y1={80} x2={456} y2={100} active />
      <line x1={404} y1={80} x2={456} y2={80} stroke="#1a3a5c" strokeWidth={2} />
      <line x1={404} y1={110} x2={404} y2={80} stroke="#1a3a5c" strokeWidth={2} />
      <FlowLine x1={456} y1={120} x2={456} y2={140} active reverse />
      <line x1={404} y1={140} x2={456} y2={140} stroke="#1a3a5c" strokeWidth={2} />
      <line x1={404} y1={110} x2={404} y2={140} stroke="#1a3a5c" strokeWidth={2} />

      {/* Power labels */}
      <text x={150} y={105} textAnchor="middle" fill="#00d4ff" fontSize={10}>↔ 250kW</text>
      <text x={290} y={105} textAnchor="middle" fill="#00d4ff" fontSize={10}>充 200kW</text>
    </svg>
  );
}

export default function Overview() {
  const powerData = generatePowerData();

  const powerChartOption = {
    backgroundColor: 'transparent',
    grid: { top: 20, bottom: 30, left: 50, right: 10 },
    xAxis: {
      type: 'category',
      data: powerData.filter((_, i) => i % 4 === 0).map(d => d.time),
      axisLine: { lineStyle: { color: '#1a3a5c' } },
      axisLabel: { color: '#4a7a9b', fontSize: 10, interval: 5 },
      splitLine: { show: false },
    },
    yAxis: {
      type: 'value',
      axisLine: { show: false },
      axisLabel: { color: '#4a7a9b', fontSize: 10 },
      splitLine: { lineStyle: { color: '#1a3a5c', type: 'dashed' } },
    },
    series: [{
      data: powerData.filter((_, i) => i % 4 === 0).map(d => d.value),
      type: 'line',
      smooth: true,
      symbol: 'none',
      lineStyle: { color: '#00d4ff', width: 2 },
      areaStyle: {
        color: {
          type: 'linear', x: 0, y: 0, x2: 0, y2: 1,
          colorStops: [
            { offset: 0, color: 'rgba(0,212,255,0.4)' },
            { offset: 1, color: 'rgba(0,212,255,0.02)' },
          ],
        },
      },
      markLine: {
        silent: true,
        lineStyle: { color: '#1a3a5c', type: 'dashed' },
        data: [{ yAxis: 0 }],
      },
    }],
    tooltip: {
      trigger: 'axis',
      backgroundColor: '#0d1f35',
      borderColor: '#1a3a5c',
      textStyle: { color: '#e0f0ff', fontSize: 12 },
    },
  };

  const socDonut = {
    backgroundColor: 'transparent',
    series: [{
      type: 'pie', radius: ['65%', '85%'], center: ['50%', '50%'],
      data: [
        { value: systemStats.soc, name: '已充', itemStyle: { color: '#00d4ff' } },
        { value: 100 - systemStats.soc, name: '空余', itemStyle: { color: '#1a3a5c' } },
      ],
      label: {
        show: true, position: 'center',
        formatter: `{a|${systemStats.soc}%}\n{b|SOC}`,
        rich: {
          a: { color: '#00d4ff', fontSize: 18, fontWeight: 'bold', lineHeight: 24 },
          b: { color: '#7ba8c4', fontSize: 11, lineHeight: 16 },
        },
      },
      labelLine: { show: false },
    }],
  };

  return (
    <div style={{ height: '100%', overflowY: 'auto', padding: 12 }}>
      {/* Top stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: 8, marginBottom: 10 }}>
        <StatCard label="系统功率" value={systemStats.activePower.toFixed(1)} unit="kW" color="var(--accent-cyan)" />
        <StatCard label="电压" value="697.2" unit="V" color="var(--accent-cyan)" />
        <StatCard label="电流" value="120.4" unit="A" color="var(--accent-cyan)" />
        <StatCard label="频率" value="49.98" unit="Hz" color="var(--accent-green)" />
        <StatCard label="PCS温度" value="35.2" unit="°C" color="var(--accent-yellow)" />
        <StatCard label="电池温度" value="31.5" unit="°C" color="var(--accent-yellow)" />
        <StatCard label="今日充电" value={systemStats.todayCharge.toFixed(0)} unit="kWh" trend={5.2} color="var(--accent-green)" />
        <StatCard label="今日放电" value={systemStats.todayDischarge.toFixed(0)} unit="kWh" trend={-2.1} color="var(--accent-orange)" />
      </div>

      {/* Main grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1.2fr 1fr', gap: 10, marginBottom: 10 }}>
        {/* Power flow */}
        <div className="card">
          <div className="card-title">系统功率流向</div>
          <PowerFlowSVG />
        </div>

        {/* SOC + key metrics */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div className="card" style={{ flex: 1 }}>
            <div className="card-title">电池荷电状态 (SOC)</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ flex: 1 }}>
                <ReactECharts option={socDonut} style={{ height: 110 }} />
              </div>
              <div style={{ fontSize: 12 }}>
                <div style={{ marginBottom: 8 }}>
                  <div style={{ color: 'var(--text-dim)', fontSize: 11 }}>总充电量</div>
                  <div style={{ color: 'var(--accent-cyan)' }}>{(systemStats.totalChargeEnergy / 1000).toFixed(0)} MWh</div>
                </div>
                <div style={{ marginBottom: 8 }}>
                  <div style={{ color: 'var(--text-dim)', fontSize: 11 }}>总放电量</div>
                  <div style={{ color: 'var(--accent-orange)' }}>{(systemStats.totalDischargeEnergy / 1000).toFixed(0)} MWh</div>
                </div>
                <div>
                  <div style={{ color: 'var(--text-dim)', fontSize: 11 }}>充放效率</div>
                  <div style={{ color: 'var(--accent-green)' }}>{systemStats.chargeEfficiency}%</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right status panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div className="card">
            <div className="card-title">设备状态</div>
            {[
              { label: '运行状态', status: 'online', text: '正常运行' },
              { label: '并网状态', status: 'online', text: '已并网' },
              { label: 'PCS通信', status: 'online', text: '正常' },
              { label: 'BMS通信', status: 'warning', text: '轻微告警' },
              { label: '远程控制', status: 'online', text: '已启用' },
              { label: '系统故障', status: 'offline', text: '无故障' },
            ].map(item => (
              <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 7 }}>
                <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{item.label}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <span className={`status-dot ${item.status}`} />
                  <span style={{ fontSize: 11, color: item.status === 'warning' ? 'var(--accent-yellow)' : item.status === 'online' ? 'var(--accent-green)' : 'var(--text-dim)' }}>{item.text}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom row: power curve + alarms */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1.5fr', gap: 10 }}>
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <div className="card-title" style={{ margin: 0 }}>今日功率曲线 (kW)</div>
            <div style={{ display: 'flex', gap: 6 }}>
              <button className="btn btn-active" style={{ fontSize: 11 }}>今日</button>
              <button className="btn" style={{ fontSize: 11 }}>昨日</button>
              <button className="btn" style={{ fontSize: 11 }}>本周</button>
            </div>
          </div>
          <ReactECharts option={powerChartOption} style={{ height: 160 }} />
        </div>

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <div className="card-title" style={{ margin: 0 }}>实时告警</div>
            <span className="tag tag-red">{alarmList.filter(a => a.status === 'active').length} 条未处理</span>
          </div>
          <div style={{ overflowY: 'auto', maxHeight: 160 }}>
            {alarmList.slice(0, 6).map(alarm => (
              <div key={alarm.id} style={{
                display: 'flex', alignItems: 'center', gap: 8,
                padding: '5px 0', borderBottom: '1px solid rgba(26,58,92,0.4)', fontSize: 12,
              }}>
                <span className={`status-dot ${alarm.level === 'error' ? 'error' : alarm.level === 'warning' ? 'warning' : 'online'}`} />
                <span style={{ color: 'var(--text-secondary)', fontSize: 11, flexShrink: 0 }}>{alarm.time.slice(11)}</span>
                <span style={{ color: 'var(--accent-cyan)', fontSize: 11, flexShrink: 0 }}>[{alarm.device}]</span>
                <span style={{ color: alarm.status === 'active' ? 'var(--text-primary)' : 'var(--text-dim)', flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {alarm.desc}
                </span>
                <span className={`tag ${alarm.status === 'active' ? 'tag-red' : 'tag-green'}`}>{alarm.status === 'active' ? '未处理' : '已处理'}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
