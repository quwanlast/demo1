const productionData = {
  lines: [
    { name: '产线A', plan: 3200, actual: 3150, status: 'normal' },
    { name: '产线B', plan: 2800, actual: 2750, status: 'normal' },
    { name: '产线C', plan: 2600, actual: 2400, status: 'warning' },
    { name: '产线D', plan: 2200, actual: 2180, status: 'normal' },
    { name: '产线E', plan: 1800, actual: 1462, status: 'error' },
  ],
  hours: ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'],
  trend: {
    plan: [1200, 2400, 3800, 5200, 6400, 7600, 8800, 10000, 11200, 12580],
    actual: [1150, 2300, 3650, 4950, 6100, 7200, 8350, 9450, 10600, 11942],
  },
  devices: [
    { name: '运行中', value: 42, itemStyle: { color: '#52c41a' } },
    { name: '待机', value: 8, itemStyle: { color: '#faad14' } },
    { name: '故障', value: 3, itemStyle: { color: '#f5222d' } },
    { name: '维护', value: 2, itemStyle: { color: '#1890ff' } },
  ],
  quality: {
    categories: ['产线A', '产线B', '产线C', '产线D', '产线E'],
    good: [98.5, 97.8, 96.2, 99.1, 94.5],
    bad: [1.5, 2.2, 3.8, 0.9, 5.5],
  },
  orders: {
    categories: ['WO-2026-001', 'WO-2026-002', 'WO-2026-003', 'WO-2026-004', 'WO-2026-005'],
    plan: [1500, 2000, 1800, 1200, 2500],
    finish: [1500, 1850, 1200, 900, 800],
  },
  staff: [
    { name: '一班', value: 45, itemStyle: { color: '#1890ff' } },
    { name: '二班', value: 42, itemStyle: { color: '#13c2c2' } },
    { name: '三班', value: 38, itemStyle: { color: '#722ed1' } },
    { name: '休假', value: 8, itemStyle: { color: '#bfbfbf' } },
    { name: '缺勤', value: 2, itemStyle: { color: '#f5222d' } },
  ],
  lineNodes: [
    { name: '原料入库', icon: '📦', status: 'normal' },
    { name: '切割加工', icon: '✂️', status: 'normal' },
    { name: '焊接组装', icon: '🔧', status: 'normal' },
    { name: '表面处理', icon: '🎨', status: 'warning' },
    { name: '质检包装', icon: '✅', status: 'normal' },
    { name: '成品出库', icon: '🚚', status: 'normal' },
  ],
  alarms: [
    { time: '15:42:10', level: 'critical', msg: '产线E 设备E03 温度过高停机' },
    { time: '15:38:22', level: 'major', msg: '产线C 表面处理段 涂层厚度异常' },
    { time: '15:25:05', level: 'minor', msg: '产线A 物料预警 原料A-102 库存不足' },
    { time: '15:10:18', level: 'major', msg: '产线B 切割精度偏差 > 0.05mm' },
    { time: '14:55:33', level: 'minor', msg: '空压机 压力波动 建议检查' },
    { time: '14:42:09', level: 'critical', msg: '产线D 质检站 视觉检测故障' },
    { time: '14:30:45', level: 'minor', msg: '温湿度传感器 WH-03 数据中断' },
    { time: '14:15:20', level: 'major', msg: '产线A 焊接电流不稳定' },
  ],
};

function getCurrentTime() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const h = String(now.getHours()).padStart(2, '0');
  const min = String(now.getMinutes()).padStart(2, '0');
  const s = String(now.getSeconds()).padStart(2, '0');
  const week = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'][now.getDay()];
  return `${y}-${m}-${d} ${week} ${h}:${min}:${s}`;
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomFloat(min, max, fixed = 1) {
  return (Math.random() * (max - min) + min).toFixed(fixed);
}
