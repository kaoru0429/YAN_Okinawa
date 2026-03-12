// 全域變數
let currentDay = 1;
let currentTime = new Date();

// 初始化
document.addEventListener('DOMContentLoaded', () => {
  initApp();
  updateTime();
  setInterval(updateTime, 60000); // 每分鐘更新時間
});

// 初始化應用
function initApp() {
  renderDayButtons();
  renderItinerary();
  updateTopBar();

  // 自動判斷當前應該在哪一天
  autoDetectCurrentDay();
}

// 渲染日期按鈕
function renderDayButtons() {
  const container = document.getElementById('day-buttons');
  container.innerHTML = '';

  ITINERARY.forEach((day) => {
    const btn = document.createElement('button');
    btn.className = 'day-btn';
    btn.textContent = `Day ${day.day}`;
    btn.onclick = () => switchDay(day.day);

    if (day.day === currentDay) {
      btn.classList.add('active');
    }

    container.appendChild(btn);
  });

  // 更新箭頭按鈕狀態
  document.getElementById('prev-day').disabled = currentDay === 1;
  document.getElementById('next-day').disabled = currentDay === ITINERARY.length;
}

// 切換日期
function switchDay(dayNumber) {
  currentDay = dayNumber;
  renderDayButtons();
  renderItinerary();
}

// 上一天/下一天
document.getElementById('prev-day').addEventListener('click', () => {
  if (currentDay > 1) switchDay(currentDay - 1);
});

document.getElementById('next-day').addEventListener('click', () => {
  if (currentDay < ITINERARY.length) switchDay(currentDay + 1);
});

// 渲染行程列表
function renderItinerary() {
  const dayData = ITINERARY.find(d => d.day === currentDay);
  if (!dayData) return;

  const container = document.getElementById('main-content');
  container.innerHTML = `
    <div class="day-title">
      <h2>${dayData.date} (${dayData.dayOfWeek})</h2>
      <p>Day ${dayData.day}</p>
    </div>
  `;

  dayData.spots.forEach((spot, index) => {
    const status = getSpotStatus(dayData, spot, index);
    const card = createSpotCard(spot, status);
    container.appendChild(card);
  });
}

// 判斷景點狀態
function getSpotStatus(dayData, spot, index) {
  const today = currentTime.toISOString().split('T')[0];

  // 如果不是今天
  if (dayData.date !== today) {
    return dayData.date < today ? 'completed' : 'upcoming';
  }

  // 如果是今天，根據時間判斷
  const [spotHour, spotMinute] = spot.time.split(':').map(Number);
  const currentHour = currentTime.getHours();
  const currentMinute = currentTime.getMinutes();

  const spotTimeInMinutes = spotHour * 60 + spotMinute;
  const currentTimeInMinutes = currentHour * 60 + currentMinute;

  if (currentTimeInMinutes < spotTimeInMinutes) {
    return 'upcoming';
  }

  // 檢查是否是當前進行中的景點
  const nextSpot = dayData.spots[index + 1];
  if (nextSpot) {
    const [nextHour, nextMinute] = nextSpot.time.split(':').map(Number);
    const nextTimeInMinutes = nextHour * 60 + nextMinute;

    if (currentTimeInMinutes < nextTimeInMinutes) {
      return 'current';
    }
  } else {
    // 最後一個景點
    return 'current';
  }

  return 'completed';
}

// 創建景點卡片
function createSpotCard(spot, status) {
  const card = document.createElement('div');
  card.className = `spot-card ${status}`;

  const statusIcon = status === 'completed' ? '✅' :
                     status === 'current' ? '🔵' : '';

  card.innerHTML = `
    <div class="spot-header">
      <div class="spot-time">${spot.time}</div>
      <div class="spot-status">${statusIcon}</div>
    </div>
    <div class="spot-name">${spot.name}</div>
    <div class="spot-description">${spot.description}</div>
    ${spot.notes ? `<div class="spot-notes">💡 ${spot.notes}</div>` : ''}
    ${spot.budget && spot.budget > 0 ? `<div class="spot-budget">💰 ¥${spot.budget.toLocaleString()}</div>` : ''}
    <div class="spot-actions">
      <button class="btn btn-navigate" onclick="navigate(${spot.lat}, ${spot.lng}, '${spot.travelMode || 'driving'}')">
        🧭 導航
      </button>
      <button class="btn btn-map" onclick="openMap(${spot.lat}, ${spot.lng})">
        📍 在地圖上看
      </button>
    </div>
  `;

  return card;
}

// 導航功能
function navigate(destLat, destLng, travelMode) {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const userLat = position.coords.latitude;
        const userLng = position.coords.longitude;
        const url = `https://www.google.com/maps/dir/?api=1&origin=${userLat},${userLng}&destination=${destLat},${destLng}&travelmode=${travelMode}`;
        window.open(url, '_blank');
      },
      () => {
        // 備案：不帶起點
        const url = `https://www.google.com/maps/dir/?api=1&destination=${destLat},${destLng}&travelmode=${travelMode}`;
        window.open(url, '_blank');
      }
    );
  } else {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${destLat},${destLng}&travelmode=${travelMode}`;
    window.open(url, '_blank');
  }
}

// 在地圖上看
function openMap(lat, lng) {
  const url = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
  window.open(url, '_blank');
}

// 更新頂部狀態列
function updateTopBar() {
  document.getElementById('location').textContent = `📍 ${TRIP_INFO.destination}`;
  document.getElementById('weather').textContent = '☀️ 23°C'; // Phase 2 會串 API
  document.getElementById('exchange').textContent = `💱 ¥1 = NT$${TRIP_INFO.exchangeRate.toFixed(2)}`;
}

// 更新時間
function updateTime() {
  currentTime = new Date();
  const timeStr = currentTime.toLocaleTimeString('zh-TW', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  });
  document.getElementById('time').textContent = `🕐 ${timeStr}`;

  // 重新渲染行程（更新高亮狀態）
  renderItinerary();
}

// 自動判斷當前日期
function autoDetectCurrentDay() {
  const today = currentTime.toISOString().split('T')[0];
  const dayData = ITINERARY.find(d => d.date === today);
  if (dayData) {
    currentDay = dayData.day;
    renderDayButtons();
    renderItinerary();
  }
}
