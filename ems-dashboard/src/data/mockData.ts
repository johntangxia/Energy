// Mock data for EMS demo

export const systemStats = {
  totalPower: 250.6,
  activePower: -84.1,
  reactivePower: 4.6,
  apparentPower: 250.18,
  frequency: 49.98,
  soc: 76.43,
  voltage: 697.2,
  current: 120.4,
  temperature: 32.5,
  totalChargeEnergy: 159153,
  totalDischargeEnergy: 157973,
  chargeEfficiency: 99,
  todayCharge: 808.32,
  todayDischarge: 403.32,
};

export const batteryPacks = Array.from({ length: 8 }, (_, i) => ({
  id: i + 1,
  name: `电池簇 ${String(i + 1).padStart(2, '0')}`,
  voltage: 696 + Math.random() * 6,
  current: -80 + Math.random() * 10,
  soc: 70 + Math.random() * 20,
  soh: 95 + Math.random() * 5,
  temperature: 28 + Math.random() * 8,
  maxCellVoltage: 3.42 + Math.random() * 0.05,
  minCellVoltage: 3.38 + Math.random() * 0.04,
  maxTemp: 32 + Math.random() * 6,
  minTemp: 26 + Math.random() * 4,
  status: i < 6 ? 'online' : i === 6 ? 'warning' : 'offline',
}));

export const pcsUnits = Array.from({ length: 4 }, (_, i) => ({
  id: i + 1,
  name: `PCS ${String(i + 1).padStart(2, '0')}`,
  activePower: -(80 + Math.random() * 10),
  reactivePower: 1 + Math.random() * 1,
  apparentPower: 83 + Math.random() * 2,
  powerFactor: 0.99,
  voltageA: -370 + Math.random() * 5,
  voltageB: -367 + Math.random() * 5,
  voltageC: -366 + Math.random() * 5,
  currentA: -84 + Math.random() * 3,
  frequency: 49.98,
  temperature: 35 + Math.random() * 5,
  status: i < 3 ? 'online' : 'warning',
}));

export const generatePowerData = () => {
  const data: { time: string; value: number }[] = [];
  for (let h = 0; h < 24; h++) {
    for (let m = 0; m < 60; m += 15) {
      const time = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
      let val = 0;
      if (h >= 7 && h < 11) val = 100 + Math.random() * 50;
      else if (h >= 11 && h < 14) val = -200 + Math.random() * 50;
      else if (h >= 14 && h < 17) val = 80 + Math.random() * 40;
      else if (h >= 17 && h < 22) val = -250 + Math.random() * 50;
      else val = Math.random() * 20 - 10;
      data.push({ time, value: Math.round(val) });
    }
  }
  return data;
};

export const generateVoltageData = () =>
  Array.from({ length: 100 }, (_, i) => ({
    time: i,
    va: 220 + Math.sin(i * 0.1) * 5 + Math.random() * 2,
    vb: 220 + Math.sin(i * 0.1 + 2.09) * 5 + Math.random() * 2,
    vc: 220 + Math.sin(i * 0.1 + 4.19) * 5 + Math.random() * 2,
  }));

export const generateCurrentData = () =>
  Array.from({ length: 100 }, (_, i) => ({
    time: i,
    ia: -370 + Math.sin(i * 0.1) * 3 + Math.random() * 2,
    ib: -367 + Math.sin(i * 0.1 + 2.09) * 3 + Math.random() * 2,
    ic: -366 + Math.sin(i * 0.1 + 4.19) * 3 + Math.random() * 2,
  }));

export const alarmList = [
  { id: 1, time: '2026-05-28 14:23:11', device: 'BMS-01', level: 'warning', code: 'E0102', desc: '电池温度过高告警', status: 'active' },
  { id: 2, time: '2026-05-28 13:45:32', device: 'PCS-03', level: 'info', code: 'I0201', desc: 'PCS通信恢复正常', status: 'resolved' },
  { id: 3, time: '2026-05-28 12:11:05', device: 'BMS-07', level: 'error', code: 'E0305', desc: '电池簇07离线', status: 'active' },
  { id: 4, time: '2026-05-28 11:38:44', device: 'GRID', level: 'warning', code: 'E0401', desc: '电网频率偏低', status: 'resolved' },
  { id: 5, time: '2026-05-28 10:22:18', device: 'PCS-01', level: 'info', code: 'I0101', desc: '系统进入削峰模式', status: 'resolved' },
  { id: 6, time: '2026-05-28 09:15:33', device: 'BMS-02', level: 'warning', code: 'E0103', desc: '单体电压差过大', status: 'active' },
  { id: 7, time: '2026-05-28 08:44:21', device: 'METER', level: 'info', code: 'I0301', desc: '计量表数据更新', status: 'resolved' },
  { id: 8, time: '2026-05-27 22:30:10', device: 'BMS-04', level: 'warning', code: 'E0108', desc: 'SOC过低保护', status: 'resolved' },
  { id: 9, time: '2026-05-27 21:11:55', device: 'PCS-02', level: 'error', code: 'E0206', desc: 'PCS过流保护动作', status: 'resolved' },
  { id: 10, time: '2026-05-27 19:05:42', device: 'BMS-05', level: 'info', code: 'I0105', desc: '电池均衡启动', status: 'resolved' },
];

export const chargeRecords = Array.from({ length: 20 }, (_, i) => {
  const date = new Date('2026-05-28');
  date.setDate(date.getDate() - i);
  const dateStr = date.toISOString().split('T')[0];
  const isCharge = i % 2 === 0;
  return {
    id: i + 1,
    date: dateStr,
    startTime: isCharge ? '07:30:00' : '22:00:00',
    endTime: isCharge ? '11:30:00' : '05:00:00',
    type: isCharge ? '充电' : '放电',
    energy: (300 + Math.random() * 200).toFixed(2),
    peakPower: (220 + Math.random() * 30).toFixed(1),
    duration: isCharge ? '4h 00m' : '7h 00m',
    status: '完成',
  };
});

export const revenueData = {
  today: 1286.5,
  month: 38592.3,
  year: 462109.8,
  peakSaving: 0.8,
  valleyFilling: 0.35,
  daily: Array.from({ length: 30 }, (_, i) => ({
    date: `05-${String(i + 1).padStart(2, '0')}`,
    revenue: 800 + Math.random() * 800,
    cost: 300 + Math.random() * 200,
  })),
};

export const gridData = {
  loadNow: 1850.4,
  genNow: 2100.6,
  storageNow: -250.2,
  gridExchange: -250.2,
  peakLoad: 2450.3,
  valleyLoad: 980.1,
  hourly: Array.from({ length: 24 }, (_, h) => ({
    hour: `${String(h).padStart(2, '0')}:00`,
    load: 800 + (h > 8 && h < 12 ? 1200 : h > 18 && h < 22 ? 1400 : 0) + Math.random() * 200,
    gen: 500 + (h > 7 && h < 19 ? 1200 * Math.sin(((h - 7) / 12) * Math.PI) : 0),
    storage: h > 8 && h < 12 ? -200 - Math.random() * 50 : h > 22 || h < 6 ? 200 + Math.random() * 50 : 0,
  })),
};
