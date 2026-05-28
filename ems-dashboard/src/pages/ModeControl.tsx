import { useState } from 'react';

type Props = { subPage: string };

const days = ['日', '一', '二', '三', '四', '五', '六'];

function PeakValleyCalendar() {
  const [activeStrategy, setActiveStrategy] = useState<Record<number, string>>({
    13: '策略2', 14: '策略2', 15: '策略2',
    16: '策略1', 17: '策略1', 18: '策略1', 19: '策略1', 20: '策略1', 21: '策略2',
    22: '策略2', 23: '策略1', 24: '策略1', 25: '策略1', 26: '策略1', 27: '策略1', 28: '策略2',
    29: '策略1', 30: '策略1', 31: '策略1',
  });

  const firstDay = 5; // May 2026 starts on Friday
  const daysInMonth = 31;

  return (
    <div style={{ height: '100%', overflowY: 'auto', padding: 16 }}>
      <div style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
        <div className="card" style={{ padding: '10px 14px', minWidth: 120 }}>
          <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 6 }}>策略概览</div>
          {['削峰填谷', '需量控制', '防逆流', '负载跟踪', '需求侧响应', '自定义'].map(s => (
            <div key={s} style={{
              padding: '6px 10px', marginBottom: 4, borderRadius: 4, cursor: 'pointer', fontSize: 12,
              background: s === '削峰填谷' ? 'var(--accent-cyan-dim)' : 'transparent',
              border: `1px solid ${s === '削峰填谷' ? 'var(--accent-cyan)' : 'transparent'}`,
              color: s === '削峰填谷' ? 'var(--accent-cyan)' : 'var(--text-secondary)',
            }}>{s}</div>
          ))}
        </div>

        <div style={{ flex: 1 }}>
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>设备：</span>
                <select style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', color: 'var(--text-primary)', borderRadius: 4, padding: '4px 10px', fontSize: 12 }}>
                  <option>东区储能-01</option>
                </select>
                <button className="btn btn-active" style={{ fontSize: 12 }}>高阶模式</button>
                <button className="btn" style={{ fontSize: 12 }}>手动模式</button>
                <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>控制状态：<span style={{ color: 'var(--accent-cyan)' }}>本地模式</span></span>
              </div>
              <button className="btn btn-active" style={{ background: 'linear-gradient(135deg, #00d4ff22, #00d4ff44)', fontSize: 12 }}>确认下发</button>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>策略状态：</span>
                <div style={{
                  width: 36, height: 20, borderRadius: 10,
                  background: 'linear-gradient(90deg, #00d4ff, #0088cc)',
                  position: 'relative', cursor: 'pointer',
                }}>
                  <div style={{ position: 'absolute', right: 2, top: 2, width: 16, height: 16, borderRadius: '50%', background: 'white' }} />
                </div>
                <span style={{ fontSize: 12, color: 'var(--accent-cyan)' }}>启用</span>
              </div>
              <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>2026-05</span>
              <div style={{ display: 'flex', gap: 8 }}>
                <button className="btn" style={{ fontSize: 11 }}>批量编辑</button>
                <button className="btn" style={{ fontSize: 11 }}>策略管理</button>
              </div>
            </div>

            {/* Calendar grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4 }}>
              {days.map(d => (
                <div key={d} style={{ textAlign: 'center', fontSize: 12, color: 'var(--text-secondary)', padding: '4px 0' }}>星期{d}</div>
              ))}
              {Array.from({ length: firstDay }, (_, i) => <div key={`e${i}`} />)}
              {Array.from({ length: daysInMonth }, (_, i) => {
                const day = i + 1;
                const strategy = activeStrategy[day];
                const isToday = day === 28;
                return (
                  <div key={day} style={{
                    border: `1px solid ${isToday ? 'var(--accent-cyan)' : 'var(--border-color)'}`,
                    borderRadius: 4, padding: '6px 4px', textAlign: 'center', cursor: 'pointer',
                    background: isToday ? 'var(--accent-cyan-dim)' : 'var(--bg-secondary)',
                    minHeight: 50,
                  }}>
                    <div style={{ fontSize: 12, color: isToday ? 'var(--accent-cyan)' : 'var(--text-secondary)', marginBottom: 4 }}>{day}</div>
                    <select
                      value={strategy || ''}
                      onChange={e => setActiveStrategy(prev => ({ ...prev, [day]: e.target.value }))}
                      style={{
                        background: strategy ? 'rgba(0,212,255,0.1)' : 'var(--bg-card)',
                        border: `1px solid ${strategy ? 'var(--accent-cyan)' : 'var(--border-color)'}`,
                        color: strategy ? 'var(--accent-cyan)' : 'var(--text-dim)',
                        borderRadius: 3, fontSize: 10, width: '100%', padding: '2px 0',
                      }}
                    >
                      <option value="">请选择</option>
                      <option value="策略1">策略1</option>
                      <option value="策略2">策略2</option>
                      <option value="策略3">策略3</option>
                    </select>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AutoMode() {
  const [enabled, setEnabled] = useState(true);
  return (
    <div style={{ height: '100%', overflowY: 'auto', padding: 16 }}>
      <div className="card" style={{ marginBottom: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div className="card-title" style={{ margin: 0, marginBottom: 6 }}>自动模式控制</div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>系统根据策略自动进行充放电控制，无需人工干预</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 12, color: enabled ? 'var(--accent-green)' : 'var(--text-dim)' }}>{enabled ? '已启用' : '已禁用'}</span>
            <div onClick={() => setEnabled(!enabled)} style={{
              width: 48, height: 24, borderRadius: 12,
              background: enabled ? 'linear-gradient(90deg, #00d4ff, #0088cc)' : '#1a3a5c',
              position: 'relative', cursor: 'pointer', transition: 'background 0.3s',
            }}>
              <div style={{
                position: 'absolute', top: 3, width: 18, height: 18, borderRadius: '50%', background: 'white',
                transition: 'left 0.3s', left: enabled ? 27 : 3,
              }} />
            </div>
          </div>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
        {[
          { label: '充电下限 SOC', value: '20%', unit: '%', desc: '低于此值停止放电' },
          { label: '放电上限 SOC', value: '95%', unit: '%', desc: '高于此值停止充电' },
          { label: '最大充电功率', value: '250', unit: 'kW', desc: '充电最大功率限制' },
          { label: '最大放电功率', value: '250', unit: 'kW', desc: '放电最大功率限制' },
          { label: '负载需求响应', value: '150', unit: 'kW', desc: '触发响应的负载阈值' },
          { label: '响应超时时间', value: '5', unit: 'min', desc: '调度响应超时时限' },
        ].map(s => (
          <div key={s.label} className="card">
            <div style={{ fontSize: 11, color: 'var(--text-dim)', marginBottom: 6 }}>{s.label}</div>
            <div style={{ fontSize: 24, fontWeight: 'bold', color: 'var(--accent-cyan)', marginBottom: 4 }}>
              {s.value}<span style={{ fontSize: 12, color: 'var(--text-secondary)', marginLeft: 4 }}>{s.unit}</span>
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-dim)' }}>{s.desc}</div>
            <button className="btn" style={{ marginTop: 8, fontSize: 11, width: '100%' }}>修改参数</button>
          </div>
        ))}
      </div>
    </div>
  );
}

function EmergencyMode() {
  const [active, setActive] = useState(false);
  return (
    <div style={{ height: '100%', overflowY: 'auto', padding: 16 }}>
      <div className="card" style={{ marginBottom: 12, borderColor: active ? 'var(--accent-red)' : 'var(--border-color)', background: active ? 'rgba(255,68,68,0.05)' : 'var(--bg-card)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: 14, fontWeight: 'bold', color: active ? 'var(--accent-red)' : 'var(--text-primary)', marginBottom: 6 }}>
              ⚠ 应急供电模式
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
              断网后系统离网运行，保证关键负荷供电。预计可供电时长：<span style={{ color: 'var(--accent-cyan)' }}>3.2 小时</span>
            </div>
          </div>
          <button
            onClick={() => setActive(!active)}
            className="btn"
            style={{
              fontSize: 13, padding: '8px 20px',
              borderColor: active ? 'var(--accent-red)' : 'var(--accent-cyan)',
              color: active ? 'var(--accent-red)' : 'var(--accent-cyan)',
              background: active ? 'rgba(255,68,68,0.1)' : 'var(--accent-cyan-dim)',
            }}
          >
            {active ? '停止应急模式' : '启动应急模式'}
          </button>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12 }}>
        <div className="card">
          <div className="card-title">关键负荷清单</div>
          {['照明系统', '消防设备', '服务器机房', '电梯系统', '安防监控'].map((l, i) => (
            <div key={l} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '7px 0', borderBottom: '1px solid rgba(26,58,92,0.4)', fontSize: 12 }}>
              <span style={{ color: 'var(--text-secondary)' }}>{l}</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ color: 'var(--accent-cyan)' }}>{[15, 5, 80, 12, 8][i]} kW</span>
                <span className={`tag ${i < 4 ? 'tag-green' : 'tag-blue'}`}>优先{i + 1}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="card">
          <div className="card-title">应急参数</div>
          {[
            { label: '当前SOC', value: '76.4%' },
            { label: '可用电量', value: '764 kWh' },
            { label: '关键负荷总功率', value: '120 kW' },
            { label: '预计供电时长', value: '3.2 h' },
            { label: '离网切换时间', value: '< 20 ms' },
            { label: '最后测试时间', value: '2026-05-20 14:30' },
          ].map(s => (
            <div key={s.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '7px 0', borderBottom: '1px solid rgba(26,58,92,0.4)', fontSize: 12 }}>
              <span style={{ color: 'var(--text-dim)' }}>{s.label}</span>
              <span style={{ color: 'var(--text-primary)' }}>{s.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PVMode() {
  return (
    <div style={{ height: '100%', overflowY: 'auto', padding: 16 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
        <div className="card">
          <div className="card-title">光储协同策略</div>
          {[
            { label: '当前策略', value: '削峰填谷+光储协同', color: 'var(--accent-cyan)' },
            { label: '光伏出力', value: '2100 kW', color: 'var(--accent-orange)' },
            { label: '储能功率', value: '-250 kW (充电)', color: 'var(--accent-green)' },
            { label: '余量存储', value: '450 kW → 储能', color: 'var(--accent-cyan)' },
          ].map(s => (
            <div key={s.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid rgba(26,58,92,0.4)', fontSize: 12 }}>
              <span style={{ color: 'var(--text-secondary)' }}>{s.label}</span>
              <span style={{ color: s.color, fontWeight: 'bold' }}>{s.value}</span>
            </div>
          ))}
        </div>
        <div className="card">
          <div className="card-title">防逆流参数</div>
          {[
            { label: '防逆流状态', value: '已启用', color: 'var(--accent-green)' },
            { label: '最大反送功率', value: '50 kW', color: 'var(--accent-yellow)' },
            { label: '当前电网交互', value: '-250 kW', color: 'var(--accent-cyan)' },
            { label: '逆流告警阈值', value: '10 kW', color: 'var(--accent-yellow)' },
          ].map(s => (
            <div key={s.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid rgba(26,58,92,0.4)', fontSize: 12 }}>
              <span style={{ color: 'var(--text-secondary)' }}>{s.label}</span>
              <span style={{ color: s.color, fontWeight: 'bold' }}>{s.value}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="card-title">光储功率协同示意</div>
        <svg width="100%" viewBox="0 0 700 140" style={{ display: 'block', marginTop: 8 }}>
          <defs>
            <linearGradient id="pvGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ff8800" stopOpacity={0.6} />
              <stop offset="100%" stopColor="#ff8800" stopOpacity={0.05} />
            </linearGradient>
            <linearGradient id="storGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00d4ff" stopOpacity={0.4} />
              <stop offset="100%" stopColor="#00d4ff" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          {/* Grid */}
          {[0, 25, 50, 75, 100].map(y => (
            <line key={y} x1={50} y1={20 + y} x2={680} y2={20 + y} stroke="#1a3a5c" strokeWidth={0.5} strokeDasharray="4 4" />
          ))}
          {/* PV curve */}
          <path d="M50,115 C100,110 150,60 200,30 C250,10 300,5 350,8 C400,10 450,20 500,50 C550,80 600,110 650,115" fill="url(#pvGrad)" stroke="#ff8800" strokeWidth={2} />
          {/* Storage charging curve */}
          <path d="M50,115 C100,115 150,108 200,100 C250,90 300,85 350,87 C400,88 450,95 500,105 C550,112 600,115 650,115" fill="url(#storGrad)" stroke="#00d4ff" strokeWidth={2} />
          {/* Labels */}
          <text x={60} y={35} fill="#ff8800" fontSize={11}>光伏发电</text>
          <text x={60} y={105} fill="#00d4ff" fontSize={11}>储能充电</text>
          {/* Y-axis */}
          <line x1={50} y1={15} x2={50} y2={120} stroke="#1a3a5c" strokeWidth={1} />
          {/* X-axis */}
          <line x1={50} y1={115} x2={685} y2={115} stroke="#1a3a5c" strokeWidth={1} />
          {['06:00', '09:00', '12:00', '15:00', '18:00'].map((t, i) => (
            <text key={t} x={150 + i * 115} y={130} textAnchor="middle" fill="#4a7a9b" fontSize={10}>{t}</text>
          ))}
        </svg>
      </div>
    </div>
  );
}

export default function ModeControl({ subPage }: Props) {
  if (subPage === 'mode-peak') return <PeakValleyCalendar />;
  if (subPage === 'mode-emergency') return <EmergencyMode />;
  if (subPage === 'mode-pv') return <PVMode />;
  return <AutoMode />;
}
