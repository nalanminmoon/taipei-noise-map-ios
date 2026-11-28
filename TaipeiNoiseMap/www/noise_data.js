// 臺北市噪音管制區標準與分區資料
// 依據《噪音管制法》及臺北市政府 114 年 11 月 28 日府環空字第 1143091287 號公告修正（自 114 年 12 月 8 日起實施）

// 《噪音管制標準》第 3 條附表：背景音量修正表（依官方 PDF 第 XIV 頁）
const BG_CORRECTION_TABLE = [
  { diff: "3.0", delta: 3.0 }, { diff: "3.1", delta: 2.9 }, { diff: "3.2", delta: 2.8 },
  { diff: "3.3", delta: 2.7 }, { diff: "3.4", delta: 2.7 }, { diff: "3.5", delta: 2.6 },
  { diff: "3.6", delta: 2.5 }, { diff: "3.7", delta: 2.4 }, { diff: "3.8", delta: 2.3 }, { diff: "3.9", delta: 2.3 },
  { diff: "4.0", delta: 2.2 }, { diff: "4.1", delta: 2.1 }, { diff: "4.2", delta: 2.1 },
  { diff: "4.3", delta: 2.0 }, { diff: "4.4", delta: 2.0 }, { diff: "4.5", delta: 1.9 },
  { diff: "4.6", delta: 1.8 }, { diff: "4.7", delta: 1.8 }, { diff: "4.8", delta: 1.7 }, { diff: "4.9", delta: 1.7 },
  { diff: "5.0", delta: 1.7 }, { diff: "5.1", delta: 1.6 }, { diff: "5.2", delta: 1.6 },
  { diff: "5.3", delta: 1.5 }, { diff: "5.4", delta: 1.5 }, { diff: "5.5", delta: 1.4 },
  { diff: "5.6", delta: 1.4 }, { diff: "5.7", delta: 1.4 }, { diff: "5.8", delta: 1.3 }, { diff: "5.9", delta: 1.3 },
  { diff: "6.0", delta: 1.3 }, { diff: "6.1", delta: 1.2 }, { diff: "6.2", delta: 1.2 },
  { diff: "6.3", delta: 1.2 }, { diff: "6.4", delta: 1.1 }, { diff: "6.5", delta: 1.1 },
  { diff: "6.6", delta: 1.1 }, { diff: "6.7", delta: 1.0 }, { diff: "6.8", delta: 1.0 }, { diff: "6.9", delta: 1.0 },
  { diff: "7.0", delta: 1.0 }, { diff: "7.1", delta: 0.9 }, { diff: "7.2", delta: 0.9 },
  { diff: "7.3", delta: 0.9 }, { diff: "7.4", delta: 0.9 }, { diff: "7.5", delta: 0.9 },
  { diff: "7.6", delta: 0.8 }, { diff: "7.7", delta: 0.8 }, { diff: "7.8", delta: 0.8 }, { diff: "7.9", delta: 0.8 },
  { diff: "8.0", delta: 0.7 }, { diff: "8.1", delta: 0.7 }, { diff: "8.2", delta: 0.7 },
  { diff: "8.3", delta: 0.7 }, { diff: "8.4", delta: 0.7 }, { diff: "8.5", delta: 0.7 },
  { diff: "8.6", delta: 0.6 }, { diff: "8.7", delta: 0.6 }, { diff: "8.8", delta: 0.6 }, { diff: "8.9", delta: 0.6 },
  { diff: "9.0", delta: 0.6 }, { diff: "9.1", delta: 0.6 }, { diff: "9.2", delta: 0.6 },
  { diff: "9.3", delta: 0.5 }, { diff: "9.4", delta: 0.5 }, { diff: "9.5", delta: 0.5 },
  { diff: "9.6", delta: 0.5 }, { diff: "9.7", delta: 0.5 }, { diff: "9.8", delta: 0.5 },
  { diff: "9.9", delta: 0.5 }, { diff: "10.0", delta: 0.5 }
];

const NOISE_CONTROL_LAW = {
  title: "依官方 PDF 彙整之法規依據與超標罰則",
  articles: [
    {
      article: "《噪音管制法》第 9 條第 1 項",
      summary: "噪音管制區內之工廠（場）、娛樂場所、營業場所、營建工程、擴音設施及其他經主管機關公告之場所、工程及設施，所發出之聲音不得超出噪音管制標準（102年8月5日修正發布）。"
    },
    {
      article: "《噪音管制法》第 24 條第 1 項／第 2 項",
      summary: "違反第 9 條第 1 項經限期改善，屆期仍未符合標準者，得按次或按日連續處罰，或令停工、停業或停止使用（法人或非法人場所併罰負責人）。"
    },
    {
      article: "臺北市 114.11.28 府環空字第1143091287號公告",
      summary: "自 114 年 12 月 8 日起實施（廢止 112 年舊公告）：規範第 1～4 類劃分、主要道路與運輸系統周界 30 公尺緩衝原則，及 46 家大型醫療機構周界外 50 公尺內降 5 分貝。"
    },
    {
      article: "臺北市 103.01.02 府環一字第10239469800號公告",
      summary: "依第 9 條第 1 項第 6 款公告：除工廠/營業/娛樂/營建外之空調、冷卻水塔、冷凍櫃、發電機、抽排風機、自動捲門等適用第 8 條標準（限期 30 日）；裝修工程適用第 6 條標準（限期 4 日）。"
    }
  ],
  penalties: [
    { source: "娛樂場所、營業場所", fine: "NT$ 3,000 ～ 30,000 元", deadline: "最長 30 日" },
    { source: "工廠（場）",         fine: "NT$ 6,000 ～ 60,000 元", deadline: "最長 90 日" },
    { source: "營建工程／裝修工程", fine: "NT$ 18,000 ～ 180,000 元（裝修依第5款）", deadline: "最長 4 日" },
    { source: "擴音設施",           fine: "NT$ 3,000 ～ 30,000 元", deadline: "最長 10 分鐘" },
    { source: "第 8 條公告其他設施", fine: "NT$ 3,000 ～ 30,000 元", deadline: "最長 30 日" }
  ],
  extraNote: "另依臺北市 113年9月6日府環空字第1133068507號公告（《噪音管制法》第 8 條第 4 款）：住宅及公寓大廈裝修、營建工程於平日 22:00-08:00 及假日 12:00-14:00、18:00-08:00 禁止動力機械施工；醫療機構及學校周圍 50m 全日禁放爆竹與宗教擴音，違者依第 23 條直接處 NT$ 3,000 ～ 30,000 元。"
};

const LATEST_ANNOUNCEMENT = {
  docNumber: "府環空字第1143091287號",
  announcedDate: "114年11月28日",
  effectiveDate: "114年12月8日",
  bufferRules: [
    "陸上運輸系統及主要道路周界 30 公尺以內區域原則劃定為第3類（住宅使用者為第2類）。",
    "第1類與第3類相鄰：第1類周界外推 30 公尺為第2類。",
    "第2類與第4類相鄰：第2類周界外推 30 公尺為第3類。",
    "第1類與第4類相鄰：交界處各退縮 30 公尺分別劃為第2類、第3類。",
    "大型醫療機構（診所除外）周界外 50 公尺內為特定噪音管制區，最高容許音量降低 5 分貝。"
  ]
};

// 臺北市政府環境保護局環保稽查大隊四大中隊轄區分組
const SQUAD_GROUPS = {
  1: { id: 1, name: "第一中隊", colorName: "紅框", color: "#dc2626", districts: ["中正區", "萬華區", "文山區"], center: [25.012, 121.532] },
  2: { id: 2, name: "第二中隊", colorName: "藍框", color: "#2563eb", districts: ["信義區", "大安區", "南港區"], center: [25.033, 121.576] },
  3: { id: 3, name: "第三中隊", colorName: "白框", color: "#ffffff", districts: ["內湖區", "松山區", "中山區"], center: [25.074, 121.564] },
  4: { id: 4, name: "第四中隊", colorName: "黃框", color: "#eab308", districts: ["北投區", "士林區", "大同區"], center: [25.125, 121.525] }
};

function getSquadByDistrict(districtName) {
  if (!districtName) return null;
  return Object.values(SQUAD_GROUPS).find((sq) =>
    sq.districts.some((d) => districtName.includes(d) || d.includes(districtName))
  ) || null;
}

const NOISE_STANDARDS = {
  1: {
    id: 1,
    name: "第一類噪音管制區",
    shortName: "第1類",
    color: "#afc3dd",
    bgColor: "rgba(175, 195, 221, 0.55)",
    borderColor: "#5b7a9d",
    badgeClass: "badge-class-1",
    description: "環境亟需安寧之地區，包含陽明山國家公園、風景區及保護區。",
    scope: "陽明山國家公園、保護區、風景區",
    limits: {
      entertainment: { label: "娛樂、營業場所（第5條）", day: 55, evening: 50, night: 40 },
      factory:       { label: "工廠（場）（第4條）",     day: 50, evening: 45, night: 40 },
      construction:  { label: "營建工程（第6條）",       day: 67, evening: 47, night: 47 },
      amplifier:     { label: "擴音設施（第7條）",       day: 57, evening: 47, night: 40 },
      otherFacility: { label: "公告其他場所設施（第8條）", day: 55, evening: 50, night: 35 }
    },
    lowFreqLimits: {
      entertainment: { label: "娛樂、營業場所（第5條）", day: 32, evening: 32, night: 27 },
      factory:       { label: "工廠（場）（第4條）",     day: 39, evening: 39, night: 36 },
      construction:  { label: "營建工程（第6條）",       day: 44, evening: 44, night: 39 },
      otherFacility: { label: "公告其他場所設施（第8條）", day: 32, evening: 32, night: 27 }
    },
    lmaxConstruction: { day: 100, evening: 80, night: 70 }
  },
  2: {
    id: 2,
    name: "第二類噪音管制區",
    shortName: "第2類",
    color: "#accc88",
    bgColor: "rgba(172, 204, 136, 0.55)",
    borderColor: "#6b8e3d",
    badgeClass: "badge-class-2",
    description: "供住宅使用為主且需要安寧之地區，包含第1~3種住宅區、文教區、學校及行政區。",
    scope: "第一至三種住宅區、文教區、學校用地、行政區、農業區",
    limits: {
      entertainment: { label: "娛樂、營業場所（第5條）", day: 57, evening: 52, night: 47 },
      factory:       { label: "工廠（場）（第4條）",     day: 57, evening: 52, night: 47 },
      construction:  { label: "營建工程（第6條）",       day: 67, evening: 57, night: 47 },
      amplifier:     { label: "擴音設施（第7條）",       day: 72, evening: 57, night: 47 },
      otherFacility: { label: "公告其他場所設施（第8條）", day: 57, evening: 52, night: 42 }
    },
    lowFreqLimits: {
      entertainment: { label: "娛樂、營業場所（第5條）", day: 37, evening: 32, night: 27 },
      factory:       { label: "工廠（場）（第4條）",     day: 39, evening: 39, night: 36 },
      construction:  { label: "營建工程（第6條）",       day: 44, evening: 44, night: 39 },
      otherFacility: { label: "公告其他場所設施（第8條）", day: 37, evening: 32, night: 27 }
    },
    lmaxConstruction: { day: 100, evening: 80, night: 70 }
  },
  3: {
    id: 3,
    name: "第三類噪音管制區",
    shortName: "第3類",
    color: "#feb952",
    bgColor: "rgba(254, 185, 82, 0.55)",
    borderColor: "#d97706",
    badgeClass: "badge-class-3",
    description: "以工商混合或商業使用為主之地區，包含第四種住宅區、商業區、市場及主要道路周界30公尺內。",
    scope: "第四種/四之一種住宅區、商業區、市場用地、機場外圍50m、主要道路周界30m",
    limits: {
      entertainment: { label: "娛樂、營業場所（第5條）", day: 67, evening: 57, night: 52 },
      factory:       { label: "工廠（場）（第4條）",     day: 67, evening: 57, night: 52 },
      construction:  { label: "營建工程（第6條）",       day: 72, evening: 67, night: 62 },
      amplifier:     { label: "擴音設施（第7條）",       day: 77, evening: 62, night: 52 },
      otherFacility: { label: "公告其他場所設施（第8條）", day: 67, evening: 57, night: 47 }
    },
    lowFreqLimits: {
      entertainment: { label: "娛樂、營業場所（第5條）", day: 37, evening: 37, night: 32 },
      factory:       { label: "工廠（場）（第4條）",     day: 44, evening: 44, night: 41 },
      construction:  { label: "營建工程（第6條）",       day: 46, evening: 46, night: 41 },
      otherFacility: { label: "公告其他場所設施（第8條）", day: 37, evening: 37, night: 32 }
    },
    lmaxConstruction: { day: 100, evening: 85, night: 75 }
  },
  4: {
    id: 4,
    name: "第四類噪音管制區",
    shortName: "第4類",
    color: "#fea7fe",
    bgColor: "rgba(254, 167, 254, 0.55)",
    borderColor: "#c026d3",
    badgeClass: "badge-class-4",
    description: "供工業、交通及運輸系統使用為主之地區，包含工業區、主要幹道、捷運/鐵路及機場用地。",
    scope: "工業區、主要道路用地、快速道路/高架、捷運/鐵路、機場、河川區",
    limits: {
      entertainment: { label: "娛樂、營業場所（第5條）", day: 80, evening: 70, night: 65 },
      factory:       { label: "工廠（場）（第4條）",     day: 80, evening: 70, night: 65 },
      construction:  { label: "營建工程（第6條）",       day: 80, evening: 70, night: 65 },
      amplifier:     { label: "擴音設施（第7條）",       day: 82, evening: 72, night: 62 },
      otherFacility: { label: "公告其他場所設施（第8條）", day: 80, evening: 70, night: 60 }
    },
    lowFreqLimits: {
      entertainment: { label: "娛樂、營業場所（第5條）", day: 40, evening: 40, night: 35 },
      factory:       { label: "工廠（場）（第4條）",     day: 47, evening: 47, night: 44 },
      construction:  { label: "營建工程（第6條）",       day: 49, evening: 49, night: 44 },
      otherFacility: { label: "公告其他場所設施（第8條）", day: 40, evening: 40, night: 35 }
    },
    lmaxConstruction: { day: 100, evening: 85, night: 75 }
  }
};

// 臺北市12行政區基本噪音管制概況（預設代表類區與區域特徵）
const DISTRICT_INFO = {
  "中正區": {
    defaultClass: 3,
    summary: "博愛特區與臺北車站周邊商業活動密集（第3類為主），鄰近忠孝西路、羅斯福路等主要幹道為第4類，南海/植物園住宅文教區為第2類。",
    zoneMix: "第2類（文教住宅）/ 第3類（商業行政）/ 第4類（幹道鐵路）",
    center: [25.0324, 121.5192]
  },
  "大同區": {
    defaultClass: 3,
    summary: "早期商業聚落與住商混合區（第3類為主），承德路、重慶北路、市民大道及淡水河側為第4類，部分純住宅巷弄為第2類。",
    zoneMix: "第2類（住宅）/ 第3類（商業混合）/ 第4類（主要幹道與河川區）",
    center: [25.0634, 121.5130]
  },
  "中山區": {
    defaultClass: 3,
    summary: "南京東路、中山北路與大直商業走廊為第3類，建國高架、新生高架與基隆河截彎取直交通用地為第4類，大直/朱厝崙住宅區為第2類。",
    zoneMix: "第2類（住宅）/ 第3類（商業區）/ 第4類（高架幹道與機場鄰接）",
    center: [25.0685, 121.5427]
  },
  "松山區": {
    defaultClass: 3,
    summary: "南京東路與八德路沿線為第3類商業區，松山機場用地為第4類（周邊50公尺內為第3類），民生社區與敦化住宅區為第2類。",
    zoneMix: "第2類（民生社區住宅）/ 第3類（商業與機場外圍）/ 第4類（松山機場與幹道）",
    center: [25.0598, 121.5574]
  },
  "大安區": {
    defaultClass: 2,
    summary: "全區以住宅區與臺大/師大文教區為大宗（第2類為主），忠孝東路四段、信義路、和平東路商圈為第3類，建國/新生高架及基隆路為第4類。",
    zoneMix: "第2類（住宅文教為主）/ 第3類（東區商圈）/ 第4類（高架幹道）",
    center: [25.0267, 121.5435]
  },
  "萬華區": {
    defaultClass: 3,
    summary: "西門町與龍山寺周邊為典型第3類商業及住四區，環河快速道路、中華路與萬板大橋幹道為第4類，青年公園周邊住宅為第2類。",
    zoneMix: "第2類（南萬華住宅）/ 第3類（西門商業區）/ 第4類（環快與河川區）",
    center: [25.0294, 121.4980]
  },
  "信義區": {
    defaultClass: 3,
    summary: "信義計畫區與松壽/忠孝東路為第3類商業中心，基隆路與市民大道為第4類，吳興街/四獸山保護區屬第1類，永春/莊敬住宅區為第2類。",
    zoneMix: "第1類（象山保護區）/ 第2類（住宅）/ 第3類（信義商圈）/ 第4類（基隆路）",
    center: [25.0306, 121.5720]
  },
  "士林區": {
    defaultClass: 2,
    summary: "天母、蘭雅、社子等住宅區以第2類為主；陽明山國家公園與外雙溪山區為第1類；士林夜市與中正路商業區為第3類；承德路/環快為第4類。",
    zoneMix: "第1類（陽明山保護區）/ 第2類（天母住宅）/ 第3類（士林商圈）/ 第4類（幹道）",
    center: [25.1150, 121.5500]
  },
  "北投區": {
    defaultClass: 1,
    summary: "大屯山與陽明山國家公園佔全區廣大面積（第1類）；石牌、奇岩、新北投住宅區為第2類；北投市場商業區為第3類；洲美快速道路及大業路工業區為第4類。",
    zoneMix: "第1類（陽明山國家公園為主）/ 第2類（住宅區）/ 第3類（商圈）/ 第4類（快道工業區）",
    center: [25.1550, 121.5150]
  },
  "內湖區": {
    defaultClass: 2,
    summary: "東湖、碧湖、文德住宅區及大湖保護區以第2類/第1類為主；內湖科學園區（瑞光路/堤頂大道工業與廠辦區）及國道一號為第4類；康寧/成功路商圈為第3類。",
    zoneMix: "第1類（山區保護區）/ 第2類（住宅區）/ 第3類（商圈）/ 第4類（內科工業區）",
    center: [25.0830, 121.5920]
  },
  "南港區": {
    defaultClass: 3,
    summary: "南港經貿園區與車站商圈為第3類，南港工業區、忠孝東路七段幹道及高鐵/台鐵廊帶為第4類，研究院路住宅與山坡保護區為第2類/第1類。",
    zoneMix: "第1類（南港山保護區）/ 第2類（住宅）/ 第3類（經貿商圈）/ 第4類（工業與鐵道）",
    center: [25.0380, 121.6150]
  },
  "文山區": {
    defaultClass: 2,
    summary: "景美、木柵與政大文教住宅區以第2類為主，貓空與仙跡岩山區保護區為第1類，景美夜市及興隆/木柵路商業段為第3類，國道三號與水源快道為第4類。",
    zoneMix: "第1類（貓空保護區）/ 第2類（文教住宅為主）/ 第3類（景美商圈）/ 第4類（國道快道）",
    center: [24.9885, 121.5700]
  }
};

// 代表性細部噪音管制次分區（協助地圖視覺化與滑鼠指向精準顯示）
const NOISE_SUBZONES = [
  {
    name: "陽明山國家公園及大屯山保護區",
    district: "北投區 / 士林區",
    noiseClass: 1,
    reason: "國家公園及環境亟需安寧之山林保護區",
    coords: [
      [25.198, 121.505], [25.210, 121.565], [25.165, 121.595],
      [25.135, 121.575], [25.145, 121.525], [25.165, 121.495]
    ]
  },
  {
    name: "貓空與二格山系保護區",
    district: "文山區",
    noiseClass: 1,
    reason: "山坡地保護區及風景特定區",
    coords: [
      [24.985, 121.575], [24.982, 121.612], [24.956, 121.608],
      [24.958, 121.568]
    ]
  },
  {
    name: "臺北松山機場管制區",
    district: "松山區 / 中山區",
    noiseClass: 4,
    reason: "航空站及機場用地（邊緣外50公尺為第3類）",
    coords: [
      [25.074, 121.540], [25.074, 121.564], [25.063, 121.564],
      [25.063, 121.540]
    ]
  },
  {
    name: "內湖科技園區（工業／廠辦區）",
    district: "內湖區",
    noiseClass: 4,
    reason: "都市計畫科技工業區與堤頂大道交通用地",
    coords: [
      [25.083, 121.563], [25.083, 121.582], [25.070, 121.586],
      [25.068, 121.568]
    ]
  },
  {
    name: "南港工業與經貿交通廊帶",
    district: "南港區",
    noiseClass: 4,
    reason: "工業區、忠孝東路七段及鐵路/高鐵運輸用地",
    coords: [
      [25.059, 121.592], [25.059, 121.622], [25.050, 121.622],
      [25.050, 121.592]
    ]
  },
  {
    name: "信義計畫區商業核心",
    district: "信義區",
    noiseClass: 3,
    reason: "都市計畫特定專用區及商業區",
    coords: [
      [25.041, 121.559], [25.041, 121.573], [25.030, 121.573],
      [25.030, 121.559]
    ]
  },
  {
    name: "忠孝東區商業區（復興－敦化－延吉）",
    district: "大安區",
    noiseClass: 3,
    reason: "忠孝東路四段商業區與住四混合區",
    coords: [
      [25.044, 121.541], [25.044, 121.558], [25.038, 121.558],
      [25.038, 121.541]
    ]
  },
  {
    name: "西門町與臺北車站商業區",
    district: "萬華區 / 中正區",
    noiseClass: 3,
    reason: "高度商業使用區與交通樞紐外圍商業區",
    coords: [
      [25.049, 121.503], [25.049, 121.522], [25.039, 121.522],
      [25.039, 121.503]
    ]
  }
];

// 臺北市 114 年 12 月 8 日公告列舉之其餘主要道路（補充 OSM secondary 等級未包含之公告幹道）
const OFFICIAL_SUPPLEMENT_ROADS = [
  { name: "民族東西路（公告主要道路）", noiseClass: 4, coords: [[25.0695, 121.5135], [25.0693, 121.5270], [25.0691, 121.5450]] },
  { name: "民生東西路（公告主要道路）", noiseClass: 4, coords: [[25.0578, 121.5090], [25.0580, 121.5260], [25.0582, 121.5440], [25.0585, 121.5640]] },
  { name: "南京東西路（公告主要道路）", noiseClass: 4, coords: [[25.0532, 121.5100], [25.0522, 121.5265], [25.0518, 121.5445], [25.0514, 121.5650]] },
  { name: "長安東西路（公告主要道路）", noiseClass: 4, coords: [[25.0515, 121.5110], [25.0492, 121.5260], [25.0480, 121.5435]] },
  { name: "八德路一～四段（公告主要道路）", noiseClass: 4, coords: [[25.0445, 121.5295], [25.0478, 121.5460], [25.0485, 121.5620], [25.0502, 121.5785]] },
  { name: "仁愛路一～四段（公告主要道路）", noiseClass: 4, coords: [[25.0390, 121.5190], [25.0382, 121.5355], [25.0378, 121.5520], [25.0376, 121.5635]] },
  { name: "敦化南北路（公告主要道路）", noiseClass: 4, coords: [[25.0615, 121.5490], [25.0490, 121.5490], [25.0378, 121.5490], [25.0255, 121.5492]] },
  { name: "光復南北路（公告主要道路）", noiseClass: 4, coords: [[25.0490, 121.5578], [25.0410, 121.5578], [25.0320, 121.5578], [25.0245, 121.5575]] },
  { name: "辛亥路一～七段（公告主要道路）", noiseClass: 4, coords: [[25.0215, 121.5280], [25.0205, 121.5440], [25.0130, 121.5575], [25.0010, 121.5565], [24.9885, 121.5580]] },
  { name: "興隆路一～四段（公告主要道路）", noiseClass: 4, coords: [[25.0010, 121.5410], [24.9990, 121.5540], [24.9960, 121.5640], [24.9880, 121.5680]] }
];

// 臺北市主要幹道（第4類噪音管制區道路用地；周界30公尺內相鄰區域依規定多劃為第3類）
const MAJOR_ROADS = [
  {
    name: "忠孝東西路主要幹道",
    noiseClass: 4,
    coords: [[25.0468, 121.508], [25.0462, 121.517], [25.0442, 121.533], [25.0415, 121.558], [25.0448, 121.585], [25.0545, 121.615]]
  },
  {
    name: "基隆路主要幹道",
    noiseClass: 4,
    coords: [[25.0125, 121.539], [25.0255, 121.554], [25.0410, 121.564], [25.0510, 121.575]]
  },
  {
    name: "羅斯福路主要幹道",
    noiseClass: 4,
    coords: [[25.0335, 121.518], [25.0220, 121.527], [25.0085, 121.537], [24.9915, 121.541]]
  },
  {
    name: "承德路主要幹道",
    noiseClass: 4,
    coords: [[25.0485, 121.516], [25.0680, 121.518], [25.0890, 121.522], [25.1140, 121.515]]
  }
];

// 大型醫療機構（周界外50公尺內，噪音管制標準最高容許音量降低5分貝）
const MEDICAL_FACILITIES = [
  {
    "name": "新光吳火獅紀念醫院",
    "district": "士林區",
    "lat": 25.0956,
    "lng": 121.5202,
    "baseClass": 2
  },
  {
    "name": "臺北市立聯合醫院陽明院區",
    "district": "士林區",
    "lat": 25.10516,
    "lng": 121.53205,
    "baseClass": 2
  },
  {
    "name": "臺北市立聯合醫院中興院區",
    "district": "大同區",
    "lat": 25.05132,
    "lng": 121.50919,
    "baseClass": 3
  },
  {
    "name": "臺北市立聯合醫院仁愛院區",
    "district": "大安區",
    "lat": 25.03724,
    "lng": 121.54517,
    "baseClass": 2
  },
  {
    "name": "中山醫院 台北",
    "district": "大安區",
    "lat": 25.0635,
    "lng": 121.52545,
    "baseClass": 2
  },
  {
    "name": "國泰綜合醫院",
    "district": "大安區",
    "lat": 25.0371,
    "lng": 121.5539,
    "baseClass": 2
  },
  {
    "name": "臺大癌醫中心醫院",
    "district": "大安區",
    "lat": 25.01484,
    "lng": 121.54434,
    "baseClass": 2
  },
  {
    "name": "馬偕紀念醫院",
    "district": "中山區",
    "lat": 25.0585,
    "lng": 121.5225,
    "baseClass": 3
  },
  {
    "name": "泰安醫院 台北",
    "district": "中山區",
    "lat": 25.0635,
    "lng": 121.52545,
    "baseClass": 3
  },
  {
    "name": "協和婦女醫院",
    "district": "中山區",
    "lat": 25.05039,
    "lng": 121.53395,
    "baseClass": 3
  },
  {
    "name": "臺北市立聯合醫院林森院區",
    "district": "中山區",
    "lat": 25.0635,
    "lng": 121.52545,
    "baseClass": 3
  },
  {
    "name": "臺大醫院",
    "district": "中正區",
    "lat": 25.0408,
    "lng": 121.5191,
    "baseClass": 3
  },
  {
    "name": "臺大兒童醫院",
    "district": "中正區",
    "lat": 25.04414,
    "lng": 121.51872,
    "baseClass": 3
  },
  {
    "name": "三軍總醫院汀州院區",
    "district": "中正區",
    "lat": 25.01644,
    "lng": 121.52931,
    "baseClass": 2
  },
  {
    "name": "臺北市立聯合醫院和平院區",
    "district": "中正區",
    "lat": 25.0354,
    "lng": 121.5067,
    "baseClass": 3
  },
  {
    "name": "臺北市立聯合醫院婦幼院區",
    "district": "中正區",
    "lat": 25.02914,
    "lng": 121.51946,
    "baseClass": 2
  },
  {
    "name": "德威國際牙醫口腔醫院",
    "district": "內湖區",
    "lat": 25.0802,
    "lng": 121.5754,
    "baseClass": 2
  },
  {
    "name": "中國醫藥大學附設醫院臺北分院",
    "district": "內湖區",
    "lat": 25.08212,
    "lng": 121.59074,
    "baseClass": 2
  },
  {
    "name": "三軍總醫院 內湖",
    "district": "內湖區",
    "lat": 25.0715,
    "lng": 121.5924,
    "baseClass": 2
  },
  {
    "name": "康寧醫院",
    "district": "內湖區",
    "lat": 25.07595,
    "lng": 121.60701,
    "baseClass": 2
  },
  {
    "name": "臺北市立萬芳醫院",
    "district": "文山區",
    "lat": 24.9998,
    "lng": 121.5582,
    "baseClass": 2
  },
  {
    "name": "景美醫院",
    "district": "文山區",
    "lat": 24.99118,
    "lng": 121.5398,
    "baseClass": 2
  },
  {
    "name": "臺北榮民總醫院",
    "district": "北投區",
    "lat": 25.1202,
    "lng": 121.5202,
    "baseClass": 2
  },
  {
    "name": "和信治癌中心醫院",
    "district": "北投區",
    "lat": 25.12853,
    "lng": 121.47188,
    "baseClass": 2
  },
  {
    "name": "臺北市立關渡醫院",
    "district": "北投區",
    "lat": 25.12047,
    "lng": 121.4662,
    "baseClass": 2
  },
  {
    "name": "振興醫院",
    "district": "北投區",
    "lat": 25.11645,
    "lng": 121.52219,
    "baseClass": 2
  },
  {
    "name": "三軍總醫院北投分院",
    "district": "北投區",
    "lat": 25.13915,
    "lng": 121.50979,
    "baseClass": 1
  },
  {
    "name": "臺安醫院",
    "district": "松山區",
    "lat": 25.04747,
    "lng": 121.54726,
    "baseClass": 3
  },
  {
    "name": "培靈醫院",
    "district": "松山區",
    "lat": 25.04936,
    "lng": 121.56835,
    "baseClass": 2
  },
  {
    "name": "博仁綜合醫院",
    "district": "松山區",
    "lat": 25.04995,
    "lng": 121.55744,
    "baseClass": 3
  },
  {
    "name": "三軍總醫院松山分院",
    "district": "松山區",
    "lat": 25.05439,
    "lng": 121.55763,
    "baseClass": 2
  },
  {
    "name": "臺北醫學大學附設醫院",
    "district": "信義區",
    "lat": 25.0268,
    "lng": 121.5629,
    "baseClass": 2
  },
  {
    "name": "臺北市立聯合醫院松德院區",
    "district": "信義區",
    "lat": 25.0295,
    "lng": 121.57445,
    "baseClass": 2
  },
  {
    "name": "臺北市立聯合醫院忠孝院區",
    "district": "南港區",
    "lat": 25.04656,
    "lng": 121.58623,
    "baseClass": 2
  },
  {
    "name": "萬華醫院",
    "district": "萬華區",
    "lat": 25.02403,
    "lng": 121.50974,
    "baseClass": 3
  },
  {
    "name": "西園醫院",
    "district": "萬華區",
    "lat": 25.02776,
    "lng": 121.49437,
    "baseClass": 2
  },
  {
    "name": "臺北市立聯合醫院昆明院區",
    "district": "萬華區",
    "lat": 25.04426,
    "lng": 121.50473,
    "baseClass": 3
  },
  {
    "name": "宏恩綜合醫院",
    "district": "大安區",
    "lat": 25.0375,
    "lng": 121.5512,
    "baseClass": 2
  },
  {
    "name": "秀傳醫院（臺北）",
    "district": "大安區",
    "lat": 25.0402,
    "lng": 121.5578,
    "baseClass": 3
  },
  {
    "name": "中心綜合醫院",
    "district": "大安區",
    "lat": 25.0417,
    "lng": 121.5472,
    "baseClass": 3
  },
  {
    "name": "馬偕兒童醫院",
    "district": "中山區",
    "lat": 25.0587,
    "lng": 121.5226,
    "baseClass": 3
  },
  {
    "name": "郵政醫院",
    "district": "中正區",
    "lat": 25.0289,
    "lng": 121.5159,
    "baseClass": 2
  },
  {
    "name": "臺北市北投健康管理醫院",
    "district": "北投區",
    "lat": 25.1371,
    "lng": 121.5036,
    "baseClass": 2
  },
  {
    "name": "台北長庚紀念醫院",
    "district": "松山區",
    "lat": 25.0553,
    "lng": 121.5493,
    "baseClass": 3
  },
  {
    "name": "臺大醫院北護分院",
    "district": "萬華區",
    "lat": 25.0411,
    "lng": 121.5023,
    "baseClass": 3
  },
  {
    "name": "台北仁濟院附設仁濟醫院",
    "district": "萬華區",
    "lat": 25.0369,
    "lng": 121.4981,
    "baseClass": 3
  }
];

// 內建常用臺北市地址與地標快速索引（支援離線即時搜尋與推薦）
const QUICK_ADDRESSES = [
  { label: "臺北市政府（信義區市府路1號）", lat: 25.0375, lng: 121.5637, district: "信義區", noiseClass: 3, note: "信義計畫區商業核心" },
  { label: "臺北 101（信義區信義路五段7號）", lat: 25.0339, lng: 121.5645, district: "信義區", noiseClass: 3, note: "商業區（臨信義路主要幹道）" },
  { label: "國立臺灣大學（大安區羅斯福路四段1號）", lat: 25.0173, lng: 121.5398, district: "大安區", noiseClass: 2, note: "文教／學校用地（羅斯福路側為第4類幹道）" },
  { label: "臺大醫院（中正區中山南路7號）", lat: 25.0408, lng: 121.5191, district: "中正區", noiseClass: 3, isMedical: true, note: "大型醫療機構（周界50m內標準降低5分貝）" },
  { label: "陽明山國家公園遊客中心（北投區竹子湖路1-20號）", lat: 25.1558, lng: 121.5476, district: "北投區", noiseClass: 1, note: "國家公園保護區" },
  { label: "內湖科學園區（內湖區瑞光路399號）", lat: 25.0757, lng: 121.5754, district: "內湖區", noiseClass: 4, note: "科技工業區／廠辦區" },
  { label: "西門町徒步區（萬華區漢中街）", lat: 25.0428, lng: 121.5074, district: "萬華區", noiseClass: 3, note: "商業區" },
  { label: "民生社區（松山區民生東路五段）", lat: 25.0590, lng: 121.5605, district: "松山區", noiseClass: 2, note: "純住宅社區" },
  { label: "臺北車站（中正區北平西路3號）", lat: 25.0478, lng: 121.5170, district: "中正區", noiseClass: 4, note: "交通用地與鐵路運輸系統" },
  { label: "南港軟體園區（南港區三重路19號）", lat: 25.0575, lng: 121.6122, district: "南港區", noiseClass: 3, note: "特定商業與經貿區" }
];

// 根據地址關鍵字推斷可能噪音類區（搭配座標多邊形判定使用）
function classifyAddressByKeywords(query) {
  const q = query.trim();
  const medicalKeywords = ["醫院", "榮總", "三總", "馬偕", "長庚", "國泰醫院", "萬芳醫院", "新光醫院", "北醫"];
  const isMedical = medicalKeywords.some(k => q.includes(k));

  const class1Keywords = ["陽明山", "竹子湖", "冷水坑", "擎天崗", "貓空", "指南宮", "仙跡岩", "保護區", "國家公園"];
  if (class1Keywords.some(k => q.includes(k))) {
    return { noiseClass: 1, reason: "地址位於國家公園或山坡保護區", isMedical };
  }

  const class4Facilities = ["工業區", "松山機場", "臺北車站", "轉運站", "環河快速", "洲美快速", "水源快速", "堤頂大道"];
  const matchedFacility = class4Facilities.find(f => q.includes(f));
  if (matchedFacility) {
    return {
      noiseClass: 4,
      reason: `位於「${matchedFacility}」（工業、機場或陸上運輸交通系統用地屬第4類）`,
      isMedical
    };
  }

  const class4Roads = [
    "民族東路", "民族西路", "民權東路", "民權西路", "民生東路", "民生西路",
    "南京東路", "南京西路", "長安東路", "長安西路", "八德路",
    "忠孝東路", "忠孝西路", "仁愛路", "信義路", "和平東路", "和平西路",
    "重慶南路", "重慶北路", "承德路", "中山南路", "中山北路",
    "新生南路", "新生北路", "松江路", "建國南路", "建國北路",
    "復興南路", "復興北路", "敦化南路", "敦化北路", "光復南路", "光復北路",
    "中華路", "基隆路", "羅斯福路", "辛亥路", "興隆路", "中正路", "瑞光路"
  ];
  const matchedRoad = class4Roads.find(r => q.includes(r));
  if (matchedRoad) {
    const isBuildingAddress = /\d+\s*(?:號|巷|弄|樓)/.test(q);
    if (isBuildingAddress) {
      return {
        noiseClass: 3,
        reason: `位於主要道路「${matchedRoad}」沿線門牌建物（道路周界 30 公尺內相鄰區域原則劃定為第3類；若為純住宅使用則為第2類，道路用地本體為第4類）`,
        isMedical
      };
    }
    return {
      noiseClass: 4,
      reason: `「${matchedRoad}」為公告主要道路（道路用地本體屬第4類；周界 30 公尺內門牌建物原則屬第3類）`,
      isMedical
    };
  }

  const class3Keywords = ["信義路", "南京東路", "南京西路", "松壽路", "市府路", "西門", "漢中街", "館前路", "重慶南路", "八德路", "光華", "商圈", "夜市", "商業"];
  const matchedC3 = class3Keywords.find(k => q.includes(k));
  if (matchedC3) {
    return { noiseClass: 3, reason: `位於「${matchedC3}」商業／住商混合帶`, isMedical };
  }

  return { noiseClass: null, reason: null, isMedical };
}

// 官方全區噪音管制圖（由 taipei_noise_control_map_page-18.png 對齊地理座標產出）
const OFFICIAL_MAP_OVERLAY = {
  url: "taipei_official_map_overlay.png",
  bounds: [[24.9505079, 121.4445097], [25.2201694, 121.6784481]]
};

// taipei_noise_control_map_pngs 目錄完整 48 頁官方圖冊索引
const OFFICIAL_PNG_ATLAS = [
  { page: 1,  group: "overview", title: "封面｜臺北市噪音管制區圖", subtitle: "中華民國114年11月編印", file: "taipei_noise_control_map_pngs/taipei_noise_control_map_page-01.png" },
  { page: 2,  group: "docs",     title: "內頁空白頁", subtitle: "p.02", file: "taipei_noise_control_map_pngs/taipei_noise_control_map_page-02.png" },
  { page: 3,  group: "overview", title: "目錄與圖例說明", subtitle: "全區與各區索引、圖例對照", file: "taipei_noise_control_map_pngs/taipei_noise_control_map_page-03.png" },
  { page: 4,  group: "docs",     title: "臺北市政府公告 (1/6)", subtitle: "府環空字第1143091287號", file: "taipei_noise_control_map_pngs/taipei_noise_control_map_page-04.png" },
  { page: 5,  group: "docs",     title: "臺北市政府公告 (2/6)", subtitle: "劃分原則與緩衝規定", file: "taipei_noise_control_map_pngs/taipei_noise_control_map_page-05.png" },
  { page: 6,  group: "docs",     title: "臺北市政府公告 (3/6)", subtitle: "主要道路與運輸系統", file: "taipei_noise_control_map_pngs/taipei_noise_control_map_page-06.png" },
  { page: 7,  group: "docs",     title: "臺北市政府公告 (4/6)", subtitle: "特定噪音管制區（醫療機構等）", file: "taipei_noise_control_map_pngs/taipei_noise_control_map_page-07.png" },
  { page: 8,  group: "docs",     title: "臺北市政府公告 (5/6)", subtitle: "公告事項附表", file: "taipei_noise_control_map_pngs/taipei_noise_control_map_page-08.png" },
  { page: 9,  group: "docs",     title: "臺北市政府公告 (6/6)", subtitle: "公告事項附表", file: "taipei_noise_control_map_pngs/taipei_noise_control_map_page-09.png" },
  { page: 10, group: "docs",     title: "噪音管制標準 (1/8)", subtitle: "法規與管制標準", file: "taipei_noise_control_map_pngs/taipei_noise_control_map_page-10.png" },
  { page: 11, group: "docs",     title: "噪音管制標準 (2/8)", subtitle: "工廠、娛樂、營業場所標準", file: "taipei_noise_control_map_pngs/taipei_noise_control_map_page-11.png" },
  { page: 12, group: "docs",     title: "噪音管制標準 (3/8)", subtitle: "營建工程與擴音設施標準", file: "taipei_noise_control_map_pngs/taipei_noise_control_map_page-12.png" },
  { page: 13, group: "docs",     title: "噪音管制標準 (4/8)", subtitle: "其他場所設施標準", file: "taipei_noise_control_map_pngs/taipei_noise_control_map_page-13.png" },
  { page: 14, group: "docs",     title: "噪音管制標準 (5/8)", subtitle: "低頻噪音管制標準", file: "taipei_noise_control_map_pngs/taipei_noise_control_map_page-14.png" },
  { page: 15, group: "docs",     title: "噪音管制標準 (6/8)", subtitle: "測定方法與背景音量修正", file: "taipei_noise_control_map_pngs/taipei_noise_control_map_page-15.png" },
  { page: 16, group: "docs",     title: "噪音管制標準 (7/8)", subtitle: "附表與補充規定", file: "taipei_noise_control_map_pngs/taipei_noise_control_map_page-16.png" },
  { page: 17, group: "docs",     title: "噪音管制標準 (8/8)", subtitle: "附表與補充規定", file: "taipei_noise_control_map_pngs/taipei_noise_control_map_page-17.png" },
  { page: 18, group: "overview", title: "臺北市全區噪音管制圖", subtitle: "比例尺 1:78,000（主圖來源）", file: "taipei_noise_control_map_pngs/taipei_noise_control_map_page-18.png" },
  { page: 19, group: "districts", district: "中正區", title: "中正區 1", subtitle: "1:10,000 街區管制圖（北段）", file: "taipei_noise_control_map_pngs/taipei_noise_control_map_page-19.png" },
  { page: 20, group: "districts", district: "中正區", title: "中正區 2", subtitle: "1:10,000 街區管制圖（南段）", file: "taipei_noise_control_map_pngs/taipei_noise_control_map_page-20.png" },
  { page: 21, group: "districts", district: "大同區", title: "大同區",   subtitle: "1:10,000 街區管制圖", file: "taipei_noise_control_map_pngs/taipei_noise_control_map_page-21.png" },
  { page: 22, group: "districts", district: "萬華區", title: "萬華區",   subtitle: "1:10,000 街區管制圖", file: "taipei_noise_control_map_pngs/taipei_noise_control_map_page-22.png" },
  { page: 23, group: "districts", district: "中山區", title: "中山區 1", subtitle: "1:10,000 街區管制圖（北段）", file: "taipei_noise_control_map_pngs/taipei_noise_control_map_page-23.png" },
  { page: 24, group: "districts", district: "中山區", title: "中山區 2", subtitle: "1:10,000 街區管制圖（南段）", file: "taipei_noise_control_map_pngs/taipei_noise_control_map_page-24.png" },
  { page: 25, group: "districts", district: "松山區", title: "松山區 1", subtitle: "1:10,000 街區管制圖（北段）", file: "taipei_noise_control_map_pngs/taipei_noise_control_map_page-25.png" },
  { page: 26, group: "districts", district: "松山區", title: "松山區 2", subtitle: "1:10,000 街區管制圖（南段）", file: "taipei_noise_control_map_pngs/taipei_noise_control_map_page-26.png" },
  { page: 27, group: "districts", district: "信義區", title: "信義區 1", subtitle: "1:10,000 街區管制圖（北段）", file: "taipei_noise_control_map_pngs/taipei_noise_control_map_page-27.png" },
  { page: 28, group: "districts", district: "信義區", title: "信義區 2", subtitle: "1:10,000 街區管制圖（南段）", file: "taipei_noise_control_map_pngs/taipei_noise_control_map_page-28.png" },
  { page: 29, group: "districts", district: "大安區", title: "大安區 1", subtitle: "1:10,000 街區管制圖（北段）", file: "taipei_noise_control_map_pngs/taipei_noise_control_map_page-29.png" },
  { page: 30, group: "districts", district: "大安區", title: "大安區 2", subtitle: "1:10,000 街區管制圖（南段）", file: "taipei_noise_control_map_pngs/taipei_noise_control_map_page-30.png" },
  { page: 31, group: "districts", district: "士林區", title: "士林區 1", subtitle: "1:10,000 街區管制圖 (1/5)", file: "taipei_noise_control_map_pngs/taipei_noise_control_map_page-31.png" },
  { page: 32, group: "districts", district: "士林區", title: "士林區 2", subtitle: "1:10,000 街區管制圖 (2/5)", file: "taipei_noise_control_map_pngs/taipei_noise_control_map_page-32.png" },
  { page: 33, group: "districts", district: "士林區", title: "士林區 3", subtitle: "1:10,000 街區管制圖 (3/5)", file: "taipei_noise_control_map_pngs/taipei_noise_control_map_page-33.png" },
  { page: 34, group: "districts", district: "士林區", title: "士林區 4", subtitle: "1:10,000 街區管制圖 (4/5)", file: "taipei_noise_control_map_pngs/taipei_noise_control_map_page-34.png" },
  { page: 35, group: "districts", district: "士林區", title: "士林區 5", subtitle: "1:10,000 街區管制圖 (5/5)", file: "taipei_noise_control_map_pngs/taipei_noise_control_map_page-35.png" },
  { page: 36, group: "districts", district: "北投區", title: "北投區 1", subtitle: "1:10,000 街區管制圖 (1/4)", file: "taipei_noise_control_map_pngs/taipei_noise_control_map_page-36.png" },
  { page: 37, group: "districts", district: "北投區", title: "北投區 2", subtitle: "1:10,000 街區管制圖 (2/4)", file: "taipei_noise_control_map_pngs/taipei_noise_control_map_page-37.png" },
  { page: 38, group: "districts", district: "北投區", title: "北投區 3", subtitle: "1:10,000 街區管制圖 (3/4)", file: "taipei_noise_control_map_pngs/taipei_noise_control_map_page-38.png" },
  { page: 39, group: "districts", district: "北投區", title: "北投區 4", subtitle: "1:10,000 街區管制圖 (4/4)", file: "taipei_noise_control_map_pngs/taipei_noise_control_map_page-39.png" },
  { page: 40, group: "districts", district: "內湖區", title: "內湖區 1", subtitle: "1:10,000 街區管制圖 (1/3)", file: "taipei_noise_control_map_pngs/taipei_noise_control_map_page-40.png" },
  { page: 41, group: "districts", district: "內湖區", title: "內湖區 2", subtitle: "1:10,000 街區管制圖 (2/3)", file: "taipei_noise_control_map_pngs/taipei_noise_control_map_page-41.png" },
  { page: 42, group: "districts", district: "內湖區", title: "內湖區 3", subtitle: "1:10,000 街區管制圖 (3/3)", file: "taipei_noise_control_map_pngs/taipei_noise_control_map_page-42.png" },
  { page: 43, group: "districts", district: "南港區", title: "南港區 1", subtitle: "1:10,000 街區管制圖 (1/3)", file: "taipei_noise_control_map_pngs/taipei_noise_control_map_page-43.png" },
  { page: 44, group: "districts", district: "南港區", title: "南港區 2", subtitle: "1:10,000 街區管制圖 (2/3)", file: "taipei_noise_control_map_pngs/taipei_noise_control_map_page-44.png" },
  { page: 45, group: "districts", district: "南港區", title: "南港區 3", subtitle: "1:10,000 街區管制圖 (3/3)", file: "taipei_noise_control_map_pngs/taipei_noise_control_map_page-45.png" },
  { page: 46, group: "districts", district: "文山區", title: "文山區 1", subtitle: "1:10,000 街區管制圖 (1/3)", file: "taipei_noise_control_map_pngs/taipei_noise_control_map_page-46.png" },
  { page: 47, group: "districts", district: "文山區", title: "文山區 2", subtitle: "1:10,000 街區管制圖 (2/3)", file: "taipei_noise_control_map_pngs/taipei_noise_control_map_page-47.png" },
  { page: 48, group: "districts", district: "文山區", title: "文山區 3", subtitle: "1:10,000 街區管制圖 (3/3)", file: "taipei_noise_control_map_pngs/taipei_noise_control_map_page-48.png" }
];

