type Props = { subPage: string };

const users = [
  { id: 1, name: '管理员', account: 'admin', role: '超级管理员', lastLogin: '2026-05-28 09:15', status: 'online' },
  { id: 2, name: '张工', account: 'zhang_eng', role: '运维工程师', lastLogin: '2026-05-28 08:30', status: 'online' },
  { id: 3, name: '李经理', account: 'li_mgr', role: '站长', lastLogin: '2026-05-27 18:22', status: 'offline' },
  { id: 4, name: '王操作员', account: 'wang_op', role: '操作员', lastLogin: '2026-05-26 14:05', status: 'offline' },
];

function UserMgmt() {
  return (
    <div style={{ height: '100%', overflowY: 'auto', padding: 16 }}>
      <div className="card" style={{ marginBottom: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="card-title" style={{ margin: 0 }}>用户列表</div>
          <button className="btn btn-active">+ 新增用户</button>
        </div>
      </div>
      <div className="card">
        <table className="ems-table">
          <thead>
            <tr><th>ID</th><th>姓名</th><th>账号</th><th>角色</th><th>最后登录</th><th>状态</th><th>操作</th></tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id}>
                <td style={{ color: 'var(--text-dim)' }}>{u.id}</td>
                <td style={{ fontWeight: 'bold' }}>{u.name}</td>
                <td style={{ fontFamily: 'monospace', color: 'var(--accent-cyan)' }}>{u.account}</td>
                <td><span className="tag tag-blue">{u.role}</span></td>
                <td style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{u.lastLogin}</td>
                <td>
                  <span className={`status-dot ${u.status}`} style={{ marginRight: 4 }} />
                  <span style={{ fontSize: 11, color: u.status === 'online' ? 'var(--accent-green)' : 'var(--text-dim)' }}>
                    {u.status === 'online' ? '在线' : '离线'}
                  </span>
                </td>
                <td style={{ display: 'flex', gap: 6 }}>
                  <button className="btn" style={{ fontSize: 11, padding: '2px 8px' }}>编辑</button>
                  <button className="btn" style={{ fontSize: 11, padding: '2px 8px', color: 'var(--accent-red)', borderColor: 'var(--accent-red)' }}>删除</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function SysSettings() {
  return (
    <div style={{ height: '100%', overflowY: 'auto', padding: 16 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <div className="card">
          <div className="card-title">通信参数</div>
          {[
            { label: 'MQTT服务器', value: '192.168.1.100:1883' },
            { label: 'Modbus RTU 波特率', value: '9600 bps' },
            { label: 'Modbus TCP 端口', value: '502' },
            { label: '数据上传间隔', value: '5 秒' },
            { label: '离线超时时间', value: '30 秒' },
          ].map(s => (
            <div key={s.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid rgba(26,58,92,0.4)', fontSize: 12 }}>
              <span style={{ color: 'var(--text-secondary)' }}>{s.label}</span>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <span style={{ color: 'var(--accent-cyan)', fontFamily: 'monospace' }}>{s.value}</span>
                <button className="btn" style={{ fontSize: 10, padding: '2px 6px' }}>修改</button>
              </div>
            </div>
          ))}
        </div>
        <div className="card">
          <div className="card-title">保护参数</div>
          {[
            { label: '过压保护阈值', value: '760 V' },
            { label: '欠压保护阈值', value: '640 V' },
            { label: '过流保护阈值', value: '150 A' },
            { label: '过温保护阈值', value: '55 °C' },
            { label: 'SOC上限', value: '95%' },
            { label: 'SOC下限', value: '15%' },
          ].map(s => (
            <div key={s.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid rgba(26,58,92,0.4)', fontSize: 12 }}>
              <span style={{ color: 'var(--text-secondary)' }}>{s.label}</span>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <span style={{ color: 'var(--accent-yellow)', fontFamily: 'monospace' }}>{s.value}</span>
                <button className="btn" style={{ fontSize: 10, padding: '2px 6px' }}>修改</button>
              </div>
            </div>
          ))}
        </div>
        <div className="card">
          <div className="card-title">系统信息</div>
          {[
            { label: '软件版本', value: 'EMS v2.1.0' },
            { label: '固件版本', value: 'FW v1.4.2' },
            { label: '序列号', value: 'SN2026-EMS-001' },
            { label: '安装日期', value: '2025-08-15' },
            { label: '上次维护', value: '2026-03-20' },
          ].map(s => (
            <div key={s.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid rgba(26,58,92,0.4)', fontSize: 12 }}>
              <span style={{ color: 'var(--text-secondary)' }}>{s.label}</span>
              <span style={{ color: 'var(--text-primary)', fontFamily: 'monospace' }}>{s.value}</span>
            </div>
          ))}
        </div>
        <div className="card">
          <div className="card-title">数据管理</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 8 }}>
            {[
              { label: '导出历史数据', icon: '📥', color: 'var(--accent-cyan)' },
              { label: '数据备份', icon: '💾', color: 'var(--accent-green)' },
              { label: '清除缓存', icon: '🗑️', color: 'var(--accent-yellow)' },
              { label: '恢复出厂设置', icon: '⚠️', color: 'var(--accent-red)' },
            ].map(s => (
              <button key={s.label} className="btn" style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 12px', color: s.color, borderColor: s.color }}>
                <span>{s.icon}</span>{s.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SystemSettings({ subPage }: Props) {
  if (subPage === 'user-mgmt') return <UserMgmt />;
  return <SysSettings />;
}
