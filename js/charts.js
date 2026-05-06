const chartInstances = {};

function initTrendChart() {
  const chart = echarts.init(document.getElementById('chartTrend'));
  chartInstances.trend = chart;

  const option = {
    tooltip: {
      trigger: 'axis',
      backgroundColor: '#ffffff',
      borderColor: '#e8e8e8',
      borderWidth: 1,
      textStyle: { color: '#262626', fontSize: 12 },
      extraCssText: 'box-shadow: 0 2px 8px rgba(0,0,0,0.08);',
    },
    legend: {
      data: ['计划产量', '实际产量'],
      textStyle: { color: '#595959', fontSize: 11 },
      top: 0,
      right: 0,
      itemWidth: 14,
      itemHeight: 6,
    },
    grid: { left: '2%', right: '3%', bottom: '5%', top: '18%', containLabel: true },
    xAxis: {
      type: 'category',
      data: productionData.hours,
      axisLine: { lineStyle: { color: '#e8e8e8' } },
      axisLabel: { color: '#8c8c8c', fontSize: 10 },
      axisTick: { show: false },
    },
    yAxis: {
      type: 'value',
      splitLine: { lineStyle: { color: '#f0f0f0' } },
      axisLabel: { color: '#8c8c8c', fontSize: 10 },
    },
    series: [
      {
        name: '计划产量',
        type: 'line',
        data: productionData.trend.plan,
        smooth: true,
        symbol: 'none',
        lineStyle: { color: '#1890ff', width: 2, type: 'dashed' },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(24, 144, 255, 0.15)' },
            { offset: 1, color: 'rgba(24, 144, 255, 0)' },
          ]),
        },
      },
      {
        name: '实际产量',
        type: 'line',
        data: productionData.trend.actual,
        smooth: true,
        symbol: 'circle',
        symbolSize: 6,
        lineStyle: { color: '#52c41a', width: 2 },
        itemStyle: { color: '#52c41a' },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(82, 196, 26, 0.2)' },
            { offset: 1, color: 'rgba(82, 196, 26, 0)' },
          ]),
        },
      },
    ],
  };
  chart.setOption(option);
}

function initDeviceChart() {
  const chart = echarts.init(document.getElementById('chartDevice'));
  chartInstances.device = chart;

  const option = {
    tooltip: {
      trigger: 'item',
      backgroundColor: '#ffffff',
      borderColor: '#e8e8e8',
      borderWidth: 1,
      textStyle: { color: '#262626', fontSize: 12 },
      extraCssText: 'box-shadow: 0 2px 8px rgba(0,0,0,0.08);',
      formatter: '{b}: {c}台 ({d}%)',
    },
    legend: {
      orient: 'vertical',
      right: '2%',
      top: 'center',
      textStyle: { color: '#595959', fontSize: 11 },
      itemWidth: 10,
      itemHeight: 10,
    },
    series: [
      {
        type: 'pie',
        radius: ['45%', '70%'],
        center: ['35%', '50%'],
        avoidLabelOverlap: false,
        label: { show: false },
        labelLine: { show: false },
        data: productionData.devices,
      },
    ],
  };
  chart.setOption(option);
}

function initQualityChart() {
  const chart = echarts.init(document.getElementById('chartQuality'));
  chartInstances.quality = chart;

  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      backgroundColor: '#ffffff',
      borderColor: '#e8e8e8',
      borderWidth: 1,
      textStyle: { color: '#262626', fontSize: 12 },
      extraCssText: 'box-shadow: 0 2px 8px rgba(0,0,0,0.08);',
    },
    legend: {
      data: ['良品率', '不良率'],
      textStyle: { color: '#595959', fontSize: 11 },
      top: 0,
      right: 0,
      itemWidth: 14,
      itemHeight: 6,
    },
    grid: { left: '2%', right: '3%', bottom: '5%', top: '18%', containLabel: true },
    xAxis: {
      type: 'category',
      data: productionData.quality.categories,
      axisLine: { lineStyle: { color: '#e8e8e8' } },
      axisLabel: { color: '#8c8c8c', fontSize: 10 },
      axisTick: { show: false },
    },
    yAxis: {
      type: 'value',
      max: 100,
      splitLine: { lineStyle: { color: '#f0f0f0' } },
      axisLabel: { color: '#8c8c8c', fontSize: 10, formatter: '{value}%' },
    },
    series: [
      {
        name: '良品率',
        type: 'bar',
        stack: 'total',
        data: productionData.quality.good,
        itemStyle: { color: '#52c41a', borderRadius: [3, 3, 0, 0] },
        barWidth: '40%',
      },
      {
        name: '不良率',
        type: 'bar',
        stack: 'total',
        data: productionData.quality.bad,
        itemStyle: { color: '#f5222d', borderRadius: [3, 3, 0, 0] },
        barWidth: '40%',
      },
    ],
  };
  chart.setOption(option);
}

function initLinesChart() {
  const chart = echarts.init(document.getElementById('chartLines'));
  chartInstances.lines = chart;

  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      backgroundColor: '#ffffff',
      borderColor: '#e8e8e8',
      borderWidth: 1,
      textStyle: { color: '#262626', fontSize: 12 },
      extraCssText: 'box-shadow: 0 2px 8px rgba(0,0,0,0.08);',
    },
    legend: {
      data: ['计划', '实际'],
      textStyle: { color: '#595959', fontSize: 11 },
      top: 0,
      right: 0,
      itemWidth: 14,
      itemHeight: 6,
    },
    grid: { left: '2%', right: '3%', bottom: '5%', top: '15%', containLabel: true },
    xAxis: {
      type: 'category',
      data: productionData.lines.map(l => l.name),
      axisLine: { lineStyle: { color: '#e8e8e8' } },
      axisLabel: { color: '#8c8c8c', fontSize: 10 },
      axisTick: { show: false },
    },
    yAxis: {
      type: 'value',
      splitLine: { lineStyle: { color: '#f0f0f0' } },
      axisLabel: { color: '#8c8c8c', fontSize: 10 },
    },
    series: [
      {
        name: '计划',
        type: 'bar',
        data: productionData.lines.map(l => l.plan),
        itemStyle: { color: 'rgba(24, 144, 255, 0.5)', borderRadius: [3, 3, 0, 0] },
        barWidth: '30%',
      },
      {
        name: '实际',
        type: 'bar',
        data: productionData.lines.map(l => l.actual),
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: '#52c41a' },
            { offset: 1, color: 'rgba(82, 196, 26, 0.5)' },
          ]),
          borderRadius: [3, 3, 0, 0],
        },
        barWidth: '30%',
      },
    ],
  };
  chart.setOption(option);
}

function initOrdersChart() {
  const chart = echarts.init(document.getElementById('chartOrders'));
  chartInstances.orders = chart;

  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      backgroundColor: '#ffffff',
      borderColor: '#e8e8e8',
      borderWidth: 1,
      textStyle: { color: '#262626', fontSize: 12 },
      extraCssText: 'box-shadow: 0 2px 8px rgba(0,0,0,0.08);',
    },
    legend: {
      data: ['计划数量', '完成数量'],
      textStyle: { color: '#595959', fontSize: 11 },
      top: 0,
      right: 0,
      itemWidth: 14,
      itemHeight: 6,
    },
    grid: { left: '2%', right: '5%', bottom: '5%', top: '18%', containLabel: true },
    xAxis: {
      type: 'value',
      splitLine: { lineStyle: { color: '#f0f0f0' } },
      axisLabel: { color: '#8c8c8c', fontSize: 10 },
    },
    yAxis: {
      type: 'category',
      data: productionData.orders.categories,
      axisLine: { lineStyle: { color: '#e8e8e8' } },
      axisLabel: { color: '#8c8c8c', fontSize: 10 },
      axisTick: { show: false },
    },
    series: [
      {
        name: '计划数量',
        type: 'bar',
        data: productionData.orders.plan,
        itemStyle: { color: 'rgba(24, 144, 255, 0.35)', borderRadius: [0, 3, 3, 0] },
        barWidth: '35%',
      },
      {
        name: '完成数量',
        type: 'bar',
        data: productionData.orders.finish,
        itemStyle: {
          color: new echarts.graphic.LinearGradient(1, 0, 0, 0, [
            { offset: 0, color: '#13c2c2' },
            { offset: 1, color: 'rgba(19, 194, 194, 0.4)' },
          ]),
          borderRadius: [0, 3, 3, 0],
        },
        barWidth: '35%',
      },
    ],
  };
  chart.setOption(option);
}

function initStaffChart() {
  const chart = echarts.init(document.getElementById('chartStaff'));
  chartInstances.staff = chart;

  const option = {
    tooltip: {
      trigger: 'item',
      backgroundColor: '#ffffff',
      borderColor: '#e8e8e8',
      borderWidth: 1,
      textStyle: { color: '#262626', fontSize: 12 },
      extraCssText: 'box-shadow: 0 2px 8px rgba(0,0,0,0.08);',
      formatter: '{b}: {c}人 ({d}%)',
    },
    legend: {
      orient: 'vertical',
      right: '2%',
      top: 'center',
      textStyle: { color: '#595959', fontSize: 11 },
      itemWidth: 10,
      itemHeight: 10,
    },
    series: [
      {
        type: 'pie',
        radius: ['40%', '65%'],
        center: ['35%', '50%'],
        roseType: 'radius',
        label: { show: false },
        labelLine: { show: false },
        data: productionData.staff,
      },
    ],
  };
  chart.setOption(option);
}

function initAllCharts() {
  initTrendChart();
  initDeviceChart();
  initQualityChart();
  initLinesChart();
  initOrdersChart();
  initStaffChart();
}

function resizeAllCharts() {
  Object.values(chartInstances).forEach(chart => chart && chart.resize());
}
