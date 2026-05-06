function renderLineNodes() {
  const container = document.getElementById('lineVisual');
  container.innerHTML = '';
  productionData.lineNodes.forEach((node, index) => {
    const el = document.createElement('div');
    el.className = `line-node ${node.status}`;
    el.innerHTML = `
      <div class="node-icon">${node.icon}</div>
      <div class="node-name">${node.name}</div>
      <div class="node-status ${node.status}">${getStatusText(node.status)}</div>
    `;
    container.appendChild(el);
  });
}

function getStatusText(status) {
  const map = { normal: '正常运行', warning: '异常预警', error: '故障停机' };
  return map[status] || status;
}

function renderAlarms() {
  const container = document.getElementById('alarmList');
  container.innerHTML = '';
  productionData.alarms.forEach(alarm => {
    const el = document.createElement('div');
    el.className = 'alarm-item';
    el.innerHTML = `
      <span class="alarm-time">${alarm.time}</span>
      <span class="alarm-level ${alarm.level}">${getLevelText(alarm.level)}</span>
      <span class="alarm-msg">${alarm.msg}</span>
    `;
    container.appendChild(el);
  });
}

function getLevelText(level) {
  const map = { critical: '紧急', major: '重要', minor: '一般' };
  return map[level] || level;
}

function updateTime() {
  document.getElementById('currentTime').textContent = getCurrentTime();
}

function updateKPIs() {
  const totalActual = productionData.lines.reduce((sum, l) => sum + l.actual, 0);
  const totalPlan = productionData.lines.reduce((sum, l) => sum + l.plan, 0);
  const rate = ((totalActual / totalPlan) * 100).toFixed(1);

  document.getElementById('kpiPlan').textContent = totalPlan.toLocaleString();
  document.getElementById('kpiActual').textContent = totalActual.toLocaleString();
  document.getElementById('kpiRate').textContent = rate + '%';
  document.getElementById('centerOutput').textContent = totalActual.toLocaleString();

  const oee = randomFloat(82, 92, 1);
  document.getElementById('centerOee').textContent = oee + '%';

  const goodRate = randomFloat(96, 99, 1);
  document.getElementById('centerGoodRate').textContent = goodRate + '%';
}

function simulateData() {
  // 随机微调实际产量
  productionData.lines.forEach(line => {
    if (line.status !== 'error') {
      const delta = randomInt(-5, 8);
      line.actual = Math.max(0, Math.min(line.plan, line.actual + delta));
    }
  });

  // 更新最后一个小时的实际产量
  const lastIdx = productionData.trend.actual.length - 1;
  const totalActual = productionData.lines.reduce((sum, l) => sum + l.actual, 0);
  productionData.trend.actual[lastIdx] = totalActual;

  // 刷新图表
  if (chartInstances.trend) {
    chartInstances.trend.setOption({
      series: [{ data: productionData.trend.plan }, { data: productionData.trend.actual }],
    });
  }
  if (chartInstances.lines) {
    chartInstances.lines.setOption({
      series: [
        { data: productionData.lines.map(l => l.plan) },
        { data: productionData.lines.map(l => l.actual) },
      ],
    });
  }

  updateKPIs();
}

function addRandomAlarm() {
  const msgs = [
    { level: 'minor', msg: '产线A 温度传感器 读数波动' },
    { level: 'major', msg: '产线B 切割刀片磨损 建议更换' },
    { level: 'minor', msg: '产线C 传送带速度 轻微偏差' },
    { level: 'critical', msg: '产线D 主电机 电流过载' },
    { level: 'minor', msg: '仓库W2 货架RFID 扫描失败' },
    { level: 'major', msg: '产线E 气压不足 影响夹具动作' },
  ];
  const item = msgs[randomInt(0, msgs.length - 1)];
  const now = new Date();
  const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;

  productionData.alarms.unshift({ time: timeStr, level: item.level, msg: item.msg });
  if (productionData.alarms.length > 12) productionData.alarms.pop();
  renderAlarms();
}

// 初始化
document.addEventListener('DOMContentLoaded', () => {
  initAllCharts();
  renderLineNodes();
  renderAlarms();
  updateTime();
  updateKPIs();

  // 定时刷新
  setInterval(updateTime, 1000);
  setInterval(simulateData, 3000);
  setInterval(addRandomAlarm, 8000);
});

// 窗口大小变化时重绘图表
window.addEventListener('resize', resizeAllCharts);
