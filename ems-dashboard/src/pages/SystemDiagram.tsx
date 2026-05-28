import { useEffect, useRef, useState } from 'react';

function useAnimTick(interval = 80) {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setTick(n => (n + 1) % 1000), interval);
    return () => clearInterval(t);
  }, [interval]);
  return tick;
}

interface NodeBox {
  x: number; y: number; w: number; h: number;
  label: string; sublabel: string; icon: string;
  color: string; status: string;
}

function NodeBox({ x, y, w, h, label, sublabel, icon, color, status }: NodeBox) {
  return (
    <g>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={8}
        fill="#0d1f35" stroke={color} strokeWidth={1.5}
        filter="url(#glow)" />
      <rect x={x - w / 2} y={y - h / 2} width={w} height={3} rx={2}
        fill={color} opacity={0.8} />
      <text x={x} y={y - 12} textAnchor="middle" fontSize={22}>{icon}</text>
      <text x={x} y={y + 6} textAnchor="middle" fill="#e0f0ff" fontSize={12} fontWeight="600">{label}</text>
      <text x={x} y={y + 20} textAnchor="middle" fill={color} fontSize={10}>{sublabel}</text>
      <circle cx={x + w / 2 - 10} cy={y - h / 2 + 10} r={4}
        fill={status === 'online' ? '#00ff88' : status === 'warning' ? '#ffcc00' : '#ff4444'}
        opacity={0.9} />
    </g>
  );
}

export default function SystemDiagram() {
  const tick = useAnimTick(60);
  const offset = -(tick * 1.5) % 24;
  const svgRef = useRef<SVGSVGElement>(null);

  const FlowPath = ({ d, active, reverse, color = '#00d4ff' }: {
    d: string; active: boolean; reverse?: boolean; color?: string;
  }) => {
    if (!active) return <path d={d} fill="none" stroke="#1a3a5c" strokeWidth={2} />;
    const so = reverse ? -offset : offset;
    return (
      <g>
        <path d={d} fill="none" stroke="#1a3a5c" strokeWidth={2} />
        <path d={d} fill="none" stroke={color} strokeWidth={2.5} opacity={0.7}
          strokeDasharray="10 5" strokeDashoffset={so} />
      </g>
    );
  };

  return (
    <div style={{ height: '100%', overflow: 'auto', padding: 16 }}>
      <div className="card" style={{ height: 'calc(100% - 0px)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <div className="card-title" style={{ margin: 0 }}>主系统拓扑图</div>
          <div style={{ display: 'flex', gap: 16, fontSize: 11, color: 'var(--text-secondary)' }}>
            <span>🔵 正常运行</span>
            <span>🟡 告警</span>
            <span>🔴 故障</span>
            <span style={{ color: 'var(--accent-cyan)' }}>→ 能量流向</span>
          </div>
        </div>

        <svg ref={svgRef} width="100%" viewBox="0 0 900 500" style={{ display: 'block' }}>
          <defs>
            <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
            <filter id="glowGreen">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
            <radialGradient id="bgGrad" cx="50%" cy="50%" r="60%">
              <stop offset="0%" stopColor="#0a1628" />
              <stop offset="100%" stopColor="#050d1a" />
            </radialGradient>
          </defs>

          <rect width={900} height={500} fill="url(#bgGrad)" />

          {/* Grid lines */}
          {[100, 200, 300, 400].map(y => (
            <line key={y} x1={0} y1={y} x2={900} y2={y} stroke="#0d1f35" strokeWidth={1} />
          ))}
          {[150, 300, 450, 600, 750].map(x => (
            <line key={x} x1={x} y1={0} x2={x} y2={500} stroke="#0d1f35" strokeWidth={1} />
          ))}

          {/* Flow lines */}
          {/* Grid → Transformer */}
          <FlowPath d="M 130 250 L 240 250" active color="#7ba8c4" />
          {/* Transformer → PCS */}
          <FlowPath d="M 320 250 L 400 250" active color="#00d4ff" />
          {/* PCS → BMS/Battery cluster */}
          <FlowPath d="M 480 220 L 530 180 L 580 160" active color="#00d4ff" />
          <FlowPath d="M 480 250 L 580 250" active color="#00d4ff" />
          <FlowPath d="M 480 280 L 530 320 L 580 340" active color="#00d4ff" />
          {/* Load line */}
          <FlowPath d="M 400 210 L 400 150 L 760 150" active color="#ffcc00" reverse />
          {/* PV line */}
          <FlowPath d="M 760 380 L 400 380 L 400 290" active color="#ff8800" reverse />

          {/* Battery to EMS */}
          <FlowPath d="M 760 250 L 840 250" active color="#00ff88" />

          {/* Nodes */}
          <NodeBox x={80} y={250} w={90} h={70} label="电网" sublabel="-250 kW" icon="🏭" color="#7ba8c4" status="online" />
          <NodeBox x={280} y={250} w={90} h={70} label="变压器" sublabel="500 kVA" icon="🔌" color="#00d4ff" status="online" />
          <NodeBox x={440} y={250} w={90} h={70} label="PCS" sublabel="250 kW" icon="⚡" color="#00d4ff" status="online" />

          {/* Battery clusters */}
          {[160, 250, 340].map((y, i) => (
            <NodeBox key={i} x={630} y={y} w={80} h={58}
              label={`电池簇${String(i + 1).padStart(2, '0')}`}
              sublabel={`SOC ${[76, 74, 71][i]}%`}
              icon="🔋" color={i === 1 ? '#ffcc00' : '#00ff88'}
              status={i === 1 ? 'warning' : 'online'} />
          ))}

          <NodeBox x={800} y={250} w={80} h={58} label="EMS控制器" sublabel="运行中" icon="🖥️" color="#00d4ff" status="online" />
          <NodeBox x={800} y={150} w={80} h={58} label="用电负荷" sublabel="1850 kW" icon="🏢" color="#ffcc00" status="online" />
          <NodeBox x={800} y={380} w={80} h={58} label="光伏系统" sublabel="2100 kW" icon="☀️" color="#ff8800" status="online" />

          {/* Meters */}
          <g transform="translate(355, 250)">
            <circle cx={0} cy={0} r={12} fill="#061828" stroke="#00d4ff" strokeWidth={1} />
            <text x={0} y={4} textAnchor="middle" fill="#00d4ff" fontSize={10}>M</text>
          </g>

          {/* Power labels on flow */}
          <rect x={140} y={238} width={60} height={18} rx={3} fill="rgba(13,31,53,0.9)" />
          <text x={170} y={251} textAnchor="middle" fill="#7ba8c4" fontSize={10}>250 kW →</text>

          <rect x={405} y={138} width={65} height={18} rx={3} fill="rgba(13,31,53,0.9)" />
          <text x={437} y={151} textAnchor="middle" fill="#ffcc00" fontSize={10}>负荷 1850kW</text>

          <rect x={545} y={368} width={65} height={18} rx={3} fill="rgba(13,31,53,0.9)" />
          <text x={577} y={381} textAnchor="middle" fill="#ff8800" fontSize={10}>光伏 2100kW</text>

          {/* Legend */}
          <g transform="translate(20, 460)">
            {[
              { color: '#00d4ff', label: '储能功率' },
              { color: '#ffcc00', label: '负荷功率' },
              { color: '#ff8800', label: '光伏功率' },
              { color: '#7ba8c4', label: '电网交互' },
            ].map((l, i) => (
              <g key={i} transform={`translate(${i * 150}, 0)`}>
                <line x1={0} y1={6} x2={24} y2={6} stroke={l.color} strokeWidth={2.5} strokeDasharray="8 4" />
                <text x={30} y={10} fill="#7ba8c4" fontSize={11}>{l.label}</text>
              </g>
            ))}
          </g>
        </svg>

        {/* Bottom stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 8, marginTop: 12 }}>
          {[
            { label: '系统总容量', value: '1000 kWh', color: 'var(--accent-cyan)' },
            { label: '可用容量', value: '764 kWh', color: 'var(--accent-green)' },
            { label: '当前功率', value: '-250 kW', color: 'var(--accent-cyan)' },
            { label: '光伏发电', value: '2100 kW', color: 'var(--accent-orange)' },
            { label: '用电负荷', value: '1850 kW', color: 'var(--accent-yellow)' },
            { label: '电网交互', value: '-250 kW', color: 'var(--text-secondary)' },
          ].map(s => (
            <div key={s.label} className="card" style={{ padding: '10px 12px', textAlign: 'center' }}>
              <div style={{ fontSize: 11, color: 'var(--text-dim)', marginBottom: 4 }}>{s.label}</div>
              <div style={{ fontSize: 16, fontWeight: 'bold', color: s.color }}>{s.value}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
