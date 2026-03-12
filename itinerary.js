// 旅遊基本資訊
const TRIP_INFO = {
  destination: '日本沖繩',
  startDate: '2026-05-08',
  endDate: '2026-05-11',
  currency: 'JPY',
  timezone: 'Asia/Tokyo',
  exchangeRate: 0.22 // 預設匯率
};

// 行程資料
const ITINERARY = [
  {
    day: 1,
    date: '2026-05-08',
    dayOfWeek: '四',
    spots: [
      {
        time: '12:00',
        name: '那霸機場',
        nameEn: 'Naha Airport',
        description: '抵達沖繩，準備開始旅程！',
        lat: 26.2048,
        lng: 127.6521,
        budget: 0,
        notes: '準備入境及領取行李',
        type: 'transport',
        travelMode: 'driving'
      },
      {
        time: '13:30',
        name: 'OTS 租車 (臨空豐崎營業所)',
        nameEn: 'OTS Rent-a-car Rinku Toyosaki',
        description: '辦理租車手續',
        lat: 26.1554,
        lng: 127.6546,
        budget: 0,
        notes: '記得準備護照、駕照及日文譯本',
        type: 'transport',
        travelMode: 'driving'
      },
      {
        time: '15:00',
        name: 'ANA 萬座海濱度假酒店 Check-in',
        nameEn: 'ANA InterContinental Manza Beach Resort',
        description: '辦理入住手續',
        lat: 26.5101,
        lng: 127.8596,
        budget: 0,
        notes: '確認房間與海灘設施',
        type: 'hotel',
        travelMode: 'driving'
      },
      {
        time: '16:00',
        name: '飯店海灘 / 泳池',
        nameEn: 'Hotel Beach / Pool',
        description: '享受飯店的私人海灘與游泳池',
        lat: 26.5101,
        lng: 127.8596,
        budget: 0,
        notes: '帶好泳具與防曬用品',
        type: 'attraction',
        travelMode: 'walking'
      },
      {
        time: '18:00',
        name: '飯店晚餐',
        nameEn: 'Hotel Dinner',
        description: '在飯店內享用豐盛晚餐',
        lat: 26.5101,
        lng: 127.8596,
        budget: 10000,
        notes: '提前確認餐廳預約時間',
        type: 'food',
        travelMode: 'walking'
      }
    ]
  },
  {
    day: 2,
    date: '2026-05-09',
    dayOfWeek: '五',
    spots: [
      {
        time: '09:00',
        name: '出發前往北部',
        nameEn: 'Heading North',
        description: '從飯店出發，展開北部之旅',
        lat: 26.5101,
        lng: 127.8596,
        budget: 0,
        notes: '檢查車輛狀況，準備好導航',
        type: 'transport',
        travelMode: 'driving'
      },
      {
        time: '10:30',
        name: '道の駅許田',
        nameEn: 'Michi-no-Eki Kyoda',
        description: '日本第一名的公路休息站，購買水族館優惠票',
        lat: 26.5458,
        lng: 127.9710,
        budget: 2000,
        notes: '推薦購買水族館門票與當地小吃',
        type: 'shopping',
        travelMode: 'driving'
      },
      {
        time: '11:00',
        name: '美麗海水族館',
        nameEn: 'Okinawa Churaumi Aquarium',
        description: '欣賞黑潮之海與巨大的鯨鯊',
        lat: 26.6943,
        lng: 127.8779,
        budget: 5000,
        notes: '注意海豚秀的時間',
        type: 'attraction',
        travelMode: 'driving'
      },
      {
        time: '14:00',
        name: '古宇利島',
        nameEn: 'Kouri Island',
        description: '經古宇利大橋前往美麗的心型岩',
        lat: 26.7027,
        lng: 128.0216,
        budget: 1500,
        notes: '沿途風景優美，可停車拍照',
        type: 'sightseeing',
        travelMode: 'driving'
      },
      {
        time: '17:00',
        name: '回程休息',
        nameEn: 'Return Trip',
        description: '結束北部行程，準備返回飯店',
        lat: 26.5101,
        lng: 127.8596,
        budget: 0,
        notes: '注意駕駛安全',
        type: 'transport',
        travelMode: 'driving'
      },
      {
        time: '19:00',
        name: '回飯店 / 晚餐',
        nameEn: 'Back to Hotel / Dinner',
        description: '回到飯店休息並享用晚餐',
        lat: 26.5101,
        lng: 127.8596,
        budget: 5000,
        notes: '整理今日照片',
        type: 'food',
        travelMode: 'walking'
      }
    ]
  },
  {
    day: 3,
    date: '2026-05-10',
    dayOfWeek: '六',
    spots: [
      {
        time: '10:00',
        name: '退房',
        nameEn: 'Check-out',
        description: '辦理退房手續，離開萬座海濱度假酒店',
        lat: 26.5101,
        lng: 127.8596,
        budget: 0,
        notes: '確認隨身物品是否帶齊',
        type: 'hotel',
        travelMode: 'driving'
      },
      {
        time: '11:00',
        name: 'AEON MALL 沖繩來客夢',
        nameEn: 'AEON MALL Okinawa Rycom',
        description: '沖繩最大的購物中心，享受購物樂趣',
        lat: 26.3142,
        lng: 127.7964,
        budget: 10000,
        notes: '可在此享用午餐',
        type: 'shopping',
        travelMode: 'driving'
      },
      {
        time: '14:00',
        name: '國際通飯店 Check-in',
        nameEn: 'Kokusai Dori Hotel Check-in',
        description: '前往那霸市區飯店辦理入住',
        lat: 26.2155,
        lng: 127.6852,
        budget: 0,
        notes: '先下行李，準備去還車',
        type: 'hotel',
        travelMode: 'driving'
      },
      {
        time: '15:30',
        name: 'おもろまち 還車 (DFS T Galleria)',
        nameEn: 'Car Return at Omoromachi',
        description: '前往新都心 T Galleria 還車',
        lat: 26.2227,
        lng: 127.6974,
        budget: 0,
        notes: '還車前記得加滿油',
        type: 'transport',
        travelMode: 'walking'
      },
      {
        time: '16:00',
        name: '國際通散策',
        nameEn: 'Kokusai Dori Stroll',
        description: '漫步國際通，購買紀念品與伴手禮',
        lat: 26.2155,
        lng: 127.6852,
        budget: 5000,
        notes: '體驗那霸最熱鬧的街道',
        type: 'sightseeing',
        travelMode: 'walking'
      },
      {
        time: '18:00',
        name: '國際通晚餐',
        nameEn: 'Dinner at Kokusai Dori',
        description: '品嚐道地沖繩料理或和牛燒肉',
        lat: 26.2155,
        lng: 127.6852,
        budget: 8000,
        notes: '晚餐後可繼續逛街',
        type: 'food',
        travelMode: 'walking'
      }
    ]
  },
  {
    day: 4,
    date: '2026-05-11',
    dayOfWeek: '日',
    spots: [
      {
        time: '09:00',
        name: '首里城公園',
        nameEn: 'Shuri Castle Park',
        description: '參觀琉球王國的政治與文化中心',
        lat: 26.2170,
        lng: 127.7195,
        budget: 1000,
        notes: '部分區域重建中，但仍值得一看',
        type: 'attraction',
        travelMode: 'walking'
      },
      {
        time: '11:00',
        name: '波上宮',
        nameEn: 'Naminoue Shrine',
        description: '建在懸崖上的琉球八社之首',
        lat: 26.2208,
        lng: 127.6711,
        budget: 500,
        notes: '可購買御守祈福，旁邊有波之上海灘',
        type: 'attraction',
        travelMode: 'walking'
      },
      {
        time: '13:00',
        name: '回飯店取行李',
        nameEn: 'Pick up luggage',
        description: '回到飯店拿回寄放的行李',
        lat: 26.2155,
        lng: 127.6852,
        budget: 0,
        notes: '確認前往機場的交通方式',
        type: 'hotel',
        travelMode: 'walking'
      },
      {
        time: '15:00',
        name: '那霸機場',
        nameEn: 'Naha Airport',
        description: '辦理報到手續，準備搭機返家',
        lat: 26.2048,
        lng: 127.6521,
        budget: 0,
        notes: '最後衝刺買免稅品！',
        type: 'transport',
        travelMode: 'walking'
      }
    ]
  }
];
