// KOTOHOGI デジタル教材データベース（全50記事・実写8:イラスト2 リアル情景アート＆完全ふりがな版）

function realisticScene(id, skyTop, skyBot, content) {
  return `<svg viewBox="0 0 400 220" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="sky_${id}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${skyTop}"/>
        <stop offset="100%" stop-color="${skyBot}"/>
      </linearGradient>
      <radialGradient id="sun_${id}" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.9"/>
        <stop offset="45%" stop-color="#fef08a" stop-opacity="0.45"/>
        <stop offset="100%" stop-color="#fef08a" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="water_${id}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0284c7" stop-opacity="0.75"/>
        <stop offset="100%" stop-color="#0f172a" stop-opacity="0.95"/>
      </linearGradient>
      <filter id="soft_${id}" x="-10%" y="-10%" width="120%" height="120%">
        <feGaussianBlur stdDeviation="2.5"/>
      </filter>
    </defs>
    <rect width="400" height="220" fill="url(#sky_${id})"/>
    ${content}
  </svg>`;
}

// テーマごとの「実写8：イラスト2」リアル情景ビジュアル
const REALISTIC_SCENES = {
  // 1. 文法10種
  "g-01": realisticScene("g01", "#e0f2fe", "#f8fafc", `
    <rect x="0" y="140" width="400" height="80" fill="#cbd5e1"/>
    <rect x="40" y="30" width="120" height="110" fill="#94a3b8" opacity="0.35"/>
    <rect x="240" y="20" width="130" height="120" fill="#94a3b8" opacity="0.25"/>
    <!-- 明るいカフェ/ラウンジでの自己紹介 -->
    <ellipse cx="200" cy="185" rx="140" ry="35" fill="#92400e"/>
    <ellipse cx="200" cy="180" rx="138" ry="32" fill="#b45309"/>
    <circle cx="145" cy="95" r="24" fill="#fed7aa"/><path d="M122 88 Q145 62 168 88" fill="#1e293b"/>
    <path d="M105 175 Q145 122 185 175 Z" fill="#1e3a8a"/>
    <circle cx="255" cy="98" r="22" fill="#fde68a"/><path d="M234 92 Q255 68 276 92" fill="#451a03"/>
    <path d="M218 175 Q255 125 292 175 Z" fill="#d97706"/>
    <rect x="182" y="155" width="36" height="22" rx="3" fill="#fff" opacity="0.9"/>
  `),
  "g-02": realisticScene("g02", "#fef3c7", "#fffbeb", `
    <!-- 木目のテーブル上の急須・湯呑みとカメラ -->
    <rect x="0" y="135" width="400" height="85" fill="#78350f"/>
    <rect x="0" y="135" width="400" height="8" fill="#92400e"/>
    <ellipse cx="145" cy="162" rx="45" ry="12" fill="#451a03" opacity="0.4"/>
    <path d="M115 110 Q145 102 175 110 L170 158 Q145 166 120 158 Z" fill="#15803d"/>
    <ellipse cx="145" cy="110" rx="30" ry="7" fill="#22c55e"/>
    <path d="M132 95 Q138 78 132 62 M152 95 Q158 78 152 62" stroke="#fff" stroke-width="2.5" fill="none" opacity="0.7" filter="url(#soft_g02)"/>
    <!-- 一眼カメラ -->
    <ellipse cx="265" cy="164" rx="58" ry="12" fill="#451a03" opacity="0.45"/>
    <rect x="215" y="102" width="100" height="58" rx="8" fill="#1e293b"/>
    <rect x="235" y="90" width="32" height="12" rx="3" fill="#334155"/>
    <circle cx="265" cy="131" r="22" fill="#0f172a" stroke="#94a3b8" stroke-width="3"/>
    <circle cx="265" cy="131" r="14" fill="#0284c7" opacity="0.6"/>
    <circle cx="260" cy="126" r="4" fill="#fff" opacity="0.8"/>
  `),
  "g-03": realisticScene("g03", "#fed7aa", "#fef9c3", `
    <!-- 朝の光が差し込む窓辺と時計・コーヒー -->
    <circle cx="310" cy="55" r="65" fill="url(#sun_g03)"/>
    <rect x="0" y="145" width="400" height="75" fill="#9a3412"/>
    <circle cx="135" cy="95" r="44" fill="#fff" stroke="#334155" stroke-width="5"/>
    <circle cx="135" cy="95" r="38" fill="none" stroke="#cbd5e1" stroke-width="1"/>
    <line x1="135" y1="95" x2="135" y2="66" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round"/>
    <line x1="135" y1="95" x2="156" y2="95" stroke="#dc2626" stroke-width="2.5" stroke-linecap="round"/>
    <ellipse cx="265" cy="162" rx="46" ry="11" fill="#451a03" opacity="0.35"/>
    <path d="M235 122 L295 122 L288 158 Q265 164 242 158 Z" fill="#f8fafc"/>
    <ellipse cx="265" cy="122" rx="30" ry="6" fill="#451a03"/>
  `),
  "g-04": realisticScene("g04", "#0284c7", "#bae6fd", `
    <!-- 駅ホームと電車・富士遠景 -->
    <polygon points="310,48 235,145 385,145" fill="#1e3a8a" opacity="0.75"/>
    <polygon points="310,48 288,78 310,72 332,78" fill="#fff"/>
    <rect x="0" y="145" width="400" height="75" fill="#475569"/>
    <rect x="0" y="145" width="400" height="6" fill="#facc15"/>
    <rect x="20" y="78" width="235" height="66" rx="8" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/>
    <rect x="20" y="106" width="235" height="10" fill="#16a34a"/>
    <rect x="38" y="86" width="34" height="16" rx="2" fill="#38bdf8"/>
    <rect x="82" y="86" width="34" height="16" rx="2" fill="#38bdf8"/>
    <rect x="126" y="86" width="34" height="16" rx="2" fill="#38bdf8"/>
    <rect x="170" y="86" width="34" height="16" rx="2" fill="#38bdf8"/>
  `),
  "g-05": realisticScene("g05", "#fbcfe8", "#fef3c7", `
    <!-- 京都の五重塔と夕暮れの街並み -->
    <circle cx="290" cy="60" r="55" fill="url(#sun_g05)"/>
    <rect x="0" y="165" width="400" height="55" fill="#1e293b"/>
    <polygon points="185,26 142,54 228,54" fill="#451a03"/>
    <polygon points="185,54 148,80 222,80" fill="#78350f"/>
    <polygon points="185,80 152,106 218,106" fill="#451a03"/>
    <polygon points="185,106 156,132 214,132" fill="#78350f"/>
    <rect x="174" y="132" width="22" height="35" fill="#451a03"/>
    <circle cx="95" cy="125" r="38" fill="#f472b6" opacity="0.65"/>
    <circle cx="275" cy="130" r="42" fill="#fb7185" opacity="0.6"/>
  `),
  "g-06": realisticScene("g06", "#1e3a8a", "#93c5fd", `
    <!-- 朝焼けの富士山と雲海 -->
    <circle cx="310" cy="55" r="65" fill="url(#sun_g06)"/>
    <polygon points="200,35 65,180 335,180" fill="#1e293b"/>
    <polygon points="200,35 155,88 178,80 200,95 222,80 245,88" fill="#f8fafc"/>
    <ellipse cx="110" cy="175" rx="120" ry="26" fill="#f1f5f9" opacity="0.85" filter="url(#soft_g06)"/>
    <ellipse cx="290" cy="180" rx="130" ry="28" fill="#e2e8f0" opacity="0.9" filter="url(#soft_g06)"/>
  `),
  "g-07": realisticScene("g07", "#f1f5f9", "#cbd5e1", `
    <!-- 美術館・カフェでの丁寧な案内シーン -->
    <rect x="45" y="28" width="110" height="82" fill="#fff" stroke="#78350f" stroke-width="5"/>
    <circle cx="100" cy="68" r="22" fill="#ef4444" opacity="0.8"/>
    <rect x="225" y="45" width="120" height="90" rx="8" fill="#1e293b"/>
    <circle cx="285" cy="90" r="28" fill="#0284c7" stroke="#fff" stroke-width="4"/>
    <circle cx="278" cy="82" r="6" fill="#fff" opacity="0.7"/>
    <rect x="0" y="160" width="400" height="60" fill="#475569"/>
  `),
  "g-08": realisticScene("g08", "#fff7ed", "#fed7aa", `
    <!-- 握り寿司の盛り合わせ（リアル調） -->
    <rect x="0" y="140" width="400" height="80" fill="#451a03"/>
    <rect x="75" y="118" width="250" height="24" rx="4" fill="#1e293b"/>
    <ellipse cx="135" cy="106" rx="34" ry="13" fill="#fff"/>
    <path d="M102 102 Q135 84 168 102 Q135 110 102 102 Z" fill="#dc2626"/>
    <ellipse cx="215" cy="106" rx="34" ry="13" fill="#fff"/>
    <path d="M182 102 Q215 84 248 102 Q215 110 182 102 Z" fill="#f97316"/>
    <ellipse cx="285" cy="112" rx="22" ry="9" fill="#16a34a"/>
  `),
  "g-09": realisticScene("g09", "#134e4a", "#2dd4bf", `
    <!-- 竹林に囲まれた露天風呂と湯気 -->
    <rect x="35" y="0" width="10" height="160" fill="#14532d"/><rect x="65" y="0" width="8" height="160" fill="#166534"/>
    <rect x="335" y="0" width="12" height="160" fill="#14532d"/><rect x="362" y="0" width="8" height="160" fill="#166534"/>
    <ellipse cx="200" cy="160" rx="155" ry="42" fill="#ccfbf1" stroke="#78350f" stroke-width="8"/>
    <path d="M150 120 Q135 90 155 60 M200 115 Q185 80 205 50 M250 120 Q235 90 255 60" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.7" filter="url(#soft_g09)"/>
  `),
  "g-10": realisticScene("g10", "#1e1b4b", "#4338ca", `
    <!-- 合格証書と桜吹雪 -->
    <rect x="115" y="32" width="170" height="155" rx="6" fill="#fffbeb" stroke="#d97706" stroke-width="4"/>
    <circle cx="200" cy="82" r="22" fill="#f59e0b" opacity="0.25"/>
    <line x1="145" y1="75" x2="255" y2="75" stroke="#1e293b" stroke-width="4"/>
    <line x1="145" y1="102" x2="255" y2="102" stroke="#64748b" stroke-width="3"/>
    <line x1="145" y1="124" x2="225" y2="124" stroke="#64748b" stroke-width="3"/>
    <circle cx="245" cy="148" r="14" fill="#dc2626" opacity="0.8"/>
    <circle cx="75" cy="65" r="7" fill="#fbcfe8"/><circle cx="330" cy="95" r="8" fill="#f9a8d4"/><circle cx="85" cy="145" r="6" fill="#fbcfe8"/>
  `),

  // 2. 昔話10種（絵本×リアル情景）
  "s-01": realisticScene("s01", "#0f172a", "#334155", `
    <!-- かさこじぞう：雪降る里山と笠をかぶったお地蔵様 -->
    <circle cx="60" cy="35" r="3" fill="#fff"/><circle cx="140" cy="25" r="2.5" fill="#fff"/><circle cx="290" cy="40" r="3.5" fill="#fff"/><circle cx="340" cy="85" r="2.5" fill="#fff"/><circle cx="95" cy="75" r="2" fill="#fff"/>
    <path d="M0 165 Q200 145 400 165 L400 220 L0 220 Z" fill="#f1f5f9"/>
    <g transform="translate(115,68)">
      <rect x="16" y="46" width="38" height="54" rx="14" fill="#64748b"/>
      <circle cx="35" cy="30" r="18" fill="#94a3b8"/>
      <path d="M22 48 Q35 56 48 48" stroke="#dc2626" stroke-width="6" fill="none"/>
      <polygon points="35,2 0,24 70,24" fill="#d97706" stroke="#92400e" stroke-width="2"/>
    </g>
    <g transform="translate(215,68)">
      <rect x="16" y="46" width="38" height="54" rx="14" fill="#64748b"/>
      <circle cx="35" cy="30" r="18" fill="#94a3b8"/>
      <path d="M22 48 Q35 56 48 48" stroke="#dc2626" stroke-width="6" fill="none"/>
      <polygon points="35,2 0,24 70,24" fill="#d97706" stroke="#92400e" stroke-width="2"/>
    </g>
  `),
  "s-02": realisticScene("s02", "#bae6fd", "#fef9c3", `
    <!-- 桃太郎：清流を流れる大きな桃と山々 -->
    <polygon points="90,135 160,55 230,135" fill="#15803d" opacity="0.6"/>
    <polygon points="210,135 290,48 370,135" fill="#166534" opacity="0.75"/>
    <path d="M0 135 Q200 120 400 135 L400 220 L0 220 Z" fill="url(#water_s02)"/>
    <path d="M200 62 C152 62 132 118 200 165 C268 118 248 62 200 62 Z" fill="#fda4af" stroke="#e11d48" stroke-width="3"/>
    <path d="M200 62 Q184 112 200 165" stroke="#e11d48" stroke-width="2.5" fill="none"/>
  `),
  "s-03": realisticScene("s03", "#fef3c7", "#fde68a", `
    <!-- おむすびころりん：竹林と海苔付きおむすび -->
    <rect x="0" y="155" width="400" height="65" fill="#78350f"/>
    <ellipse cx="200" cy="175" rx="75" ry="18" fill="#451a03" opacity="0.5"/>
    <polygon points="200,48 130,162 270,162" fill="#ffffff" stroke="#cbd5e1" stroke-width="3"/>
    <rect x="174" y="114" width="52" height="48" rx="5" fill="#1e293b"/>
    <circle cx="95" cy="145" r="14" fill="#94a3b8"/><circle cx="305" cy="145" r="14" fill="#94a3b8"/>
  `),
  "s-04": realisticScene("s04", "#fefce8", "#fed7aa", `
    <!-- わらしべ長者：黄金色の稲穂と夕陽 -->
    <circle cx="290" cy="65" r="55" fill="url(#sun_s04)"/>
    <path d="M0 160 Q200 145 400 160 L400 220 L0 220 Z" fill="#ca8a04"/>
    <path d="M90 185 Q125 95 165 45" stroke="#eab308" stroke-width="7" fill="none" stroke-linecap="round"/>
    <ellipse cx="155" cy="58" rx="6" ry="13" transform="rotate(35 155 58)" fill="#facc15"/>
    <ellipse cx="142" cy="76" rx="6" ry="13" transform="rotate(35 142 76)" fill="#facc15"/>
    <circle cx="275" cy="125" r="34" fill="#f97316"/>
    <path d="M275 91 Q290 74 308 84 Q290 98 275 91 Z" fill="#16a34a"/>
  `),
  "s-05": realisticScene("s05", "#1e1b4b", "#4c1d95", `
    <!-- 鶴の恩返し：満月の夜空を舞う白い鶴 -->
    <circle cx="285" cy="65" r="38" fill="#fef08a" opacity="0.9"/>
    <path d="M85 135 Q155 68 255 98 Q185 128 85 135 Z" fill="#ffffff"/>
    <path d="M135 105 Q175 45 215 88" fill="#f8fafc"/>
    <polygon points="255,98 288,92 258,106" fill="#f97316"/>
    <circle cx="242" cy="95" r="3" fill="#dc2626"/>
  `),
  "s-06": realisticScene("s06", "#0369a1", "#38bdf8", `
    <!-- 浦島太郎：青い海原と亀・玉手箱 -->
    <circle cx="80" cy="50" r="50" fill="url(#sun_s06)"/>
    <path d="M0 125 Q100 110 200 125 T400 125 L400 220 L0 220 Z" fill="url(#water_s06)"/>
    <ellipse cx="200" cy="118" rx="52" ry="24" fill="#15803d"/>
    <circle cx="258" cy="108" r="14" fill="#166534"/>
    <rect x="176" y="78" width="48" height="28" rx="4" fill="#d97706" stroke="#78350f" stroke-width="2.5"/>
    <line x1="176" y1="92" x2="224" y2="92" stroke="#fef08a" stroke-width="3"/>
  `),
  "s-07": realisticScene("s07", "#e0e7ff", "#f8fafc", `
    <!-- 一休さんのとんち話：太鼓橋と立て札 -->
    <path d="M0 155 Q200 145 400 155 L400 220 L0 220 Z" fill="url(#water_s07)"/>
    <path d="M55 162 Q200 92 345 162" stroke="#78350f" stroke-width="16" fill="none"/>
    <rect x="168" y="42" width="64" height="75" rx="4" fill="#fff" stroke="#334155" stroke-width="3"/>
    <line x1="200" y1="117" x2="200" y2="155" stroke="#334155" stroke-width="5"/>
  `),
  "s-08": realisticScene("s08", "#0284c7", "#bae6fd", `
    <!-- 因幡の白うさぎ：青い波と白うさぎ -->
    <path d="M0 135 Q100 118 200 135 T400 135 L400 220 L0 220 Z" fill="url(#water_s08)"/>
    <ellipse cx="200" cy="118" rx="32" ry="26" fill="#ffffff"/>
    <ellipse cx="188" cy="76" rx="7" ry="25" fill="#ffffff"/>
    <ellipse cx="212" cy="76" rx="7" ry="25" fill="#ffffff"/>
    <circle cx="192" cy="110" r="3" fill="#ef4444"/><circle cx="208" cy="110" r="3" fill="#ef4444"/>
  `),
  "s-09": realisticScene("s09", "#fef3c7", "#fde68a", `
    <!-- ぶんぶく茶釜：囲炉裏と茶釜 -->
    <rect x="0" y="155" width="400" height="65" fill="#451a03"/>
    <ellipse cx="200" cy="122" rx="55" ry="44" fill="#334155"/>
    <rect x="172" y="72" width="56" height="12" rx="4" fill="#475569"/>
    <path d="M148 102 Q122 115 140 138" stroke="#92400e" stroke-width="8" fill="none" stroke-linecap="round"/>
    <circle cx="246" cy="108" r="18" fill="#b45309"/>
  `),
  "s-10": realisticScene("s10", "#bae6fd", "#dcfce7", `
    <!-- 三年寝太郎：大岩と豊かな清流・田園 -->
    <path d="M0 145 Q200 130 400 145 L400 220 L0 220 Z" fill="#16a34a"/>
    <ellipse cx="165" cy="132" rx="68" ry="42" fill="#475569"/>
    <path d="M235 142 Q305 145 365 195" stroke="#0ea5e9" stroke-width="16" fill="none" stroke-linecap="round"/>
  `),

  // 3. ニュース10種（報道写真風リアルビジュアル）
  "n-01": realisticScene("n01", "#f0fdf4", "#dcfce7", `
    <!-- キャッシュレス決済：スマホタッチと決済端末 -->
    <rect x="105" y="28" width="84" height="162" rx="14" fill="#0f172a"/>
    <rect x="113" y="42" width="68" height="134" rx="4" fill="#ffffff"/>
    <circle cx="147" cy="106" r="22" fill="#22c55e"/>
    <path d="M137 106 L144 114 L158 98" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M215 80 Q242 106 215 132 M232 68 Q268 106 232 144" stroke="#0284c7" stroke-width="5" fill="none" stroke-linecap="round"/>
    <rect x="275" y="76" width="52" height="60" rx="8" fill="#0284c7"/>
    <text x="301" y="114" font-size="22" font-weight="bold" fill="#fff" text-anchor="middle">¥</text>
  `),
  "n-02": realisticScene("n02", "#0284c7", "#e0f2fe", `
    <!-- 新幹線と雪化粧の富士山 -->
    <polygon points="295,32 205,152 385,152" fill="#1e3a8a"/>
    <polygon points="295,32 265,72 295,65 325,72" fill="#ffffff"/>
    <rect x="0" y="152" width="400" height="68" fill="#334155"/>
    <path d="M15 148 L245 148 Q295 148 315 128 Q275 110 225 110 L15 110 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
    <path d="M15 133 L302 133" stroke="#0284c7" stroke-width="6"/>
    <rect x="45" y="117" width="24" height="10" rx="2" fill="#38bdf8"/><rect x="85" y="117" width="24" height="10" rx="2" fill="#38bdf8"/><rect x="125" y="117" width="24" height="10" rx="2" fill="#38bdf8"/>
  `),
  "n-03": realisticScene("n03", "#fef3c7", "#fed7aa", `
    <!-- 和食と発酵食品（お椀の味噌汁と納豆） -->
    <rect x="0" y="150" width="400" height="70" fill="#78350f"/>
    <path d="M105 102 Q200 195 295 102 Z" fill="#1e293b"/>
    <ellipse cx="200" cy="102" rx="95" ry="20" fill="#d97706"/>
    <circle cx="172" cy="100" r="10" fill="#16a34a"/><circle cx="222" cy="102" r="12" fill="#fef08a"/>
    <line x1="90" y1="62" x2="310" y2="50" stroke="#451a03" stroke-width="5" stroke-linecap="round"/>
    <line x1="90" y1="72" x2="310" y2="62" stroke="#451a03" stroke-width="5" stroke-linecap="round"/>
  `),
  "n-04": realisticScene("n04", "#bae6fd", "#fdf2f8", `
    <!-- 春の満開の桜と青空 -->
    <path d="M175 220 L188 115 L218 115 L230 220 Z" fill="#451a03"/>
    <circle cx="145" cy="92" r="58" fill="#fbcfe8"/><circle cx="205" cy="72" r="68" fill="#f9a8d4"/><circle cx="268" cy="98" r="52" fill="#fbcfe8"/>
    <circle cx="180" cy="108" r="45" fill="#f472b6" opacity="0.45"/>
    <path d="M0 190 Q200 175 400 190 L400 220 L0 220 Z" fill="#4ade80"/>
  `),
  "n-05": realisticScene("n05", "#1e293b", "#475569", `
    <!-- 夜の街に明るく灯る日本のコンビニ -->
    <rect x="70" y="48" width="260" height="142" rx="6" fill="#ffffff"/>
    <rect x="70" y="48" width="260" height="30" fill="#f97316"/>
    <rect x="70" y="78" width="260" height="10" fill="#16a34a"/>
    <rect x="165" y="112" width="70" height="78" fill="#bae6fd"/>
    <rect x="92" y="112" width="55" height="52" fill="#fef08a" opacity="0.8"/>
    <rect x="253" y="112" width="55" height="52" fill="#fef08a" opacity="0.8"/>
    <rect x="0" y="190" width="400" height="30" fill="#0f172a"/>
  `),
  "n-06": realisticScene("n06", "#fed7aa", "#fef3c7", `
    <!-- 地方の古民家宿と日本庭園 -->
    <polygon points="200,34 75,112 325,112" fill="#1e293b"/>
    <rect x="102" y="112" width="196" height="86" fill="#fef3c7" stroke="#78350f" stroke-width="3"/>
    <rect x="172" y="135" width="56" height="63" fill="#92400e"/>
    <rect x="118" y="135" width="38" height="38" fill="#fde047" opacity="0.7"/>
    <rect x="244" y="135" width="38" height="38" fill="#fde047" opacity="0.7"/>
    <rect x="0" y="198" width="400" height="22" fill="#15803d"/>
  `),
  "n-07": realisticScene("n07", "#f1f5f9", "#cbd5e1", `
    <!-- 見守りロボットと温かなリビング -->
    <rect x="135" y="55" width="130" height="105" rx="24" fill="#0284c7"/>
    <rect x="150" y="72" width="100" height="65" rx="14" fill="#0f172a"/>
    <circle cx="178" cy="100" r="10" fill="#38bdf8"/><circle cx="222" cy="100" r="10" fill="#38bdf8"/>
    <path d="M184 120 Q200 132 216 120" stroke="#38bdf8" stroke-width="4" fill="none" stroke-linecap="round"/>
    <line x1="200" y1="25" x2="200" y2="55" stroke="#475569" stroke-width="5"/>
    <circle cx="200" cy="20" r="9" fill="#f59e0b"/>
  `),
  "n-08": realisticScene("n08", "#fee2e2", "#fef2f2", `
    <!-- 非常用持ち出し防災リュック -->
    <rect x="142" y="45" width="116" height="138" rx="24" fill="#dc2626"/>
    <rect x="164" y="92" width="72" height="58" rx="8" fill="#b91c1c"/>
    <path d="M200 104 L200 136 M184 120 L216 120" stroke="#ffffff" stroke-width="8" stroke-linecap="round"/>
  `),
  "n-09": realisticScene("n09", "#fae8ff", "#eff6ff", `
    <!-- 世界で人気の日本の漫画・アニメーション -->
    <rect x="95" y="42" width="100" height="136" rx="4" fill="#ffffff" stroke="#7c3aed" stroke-width="3"/>
    <rect x="205" y="42" width="100" height="136" rx="4" fill="#ffffff" stroke="#7c3aed" stroke-width="3"/>
    <circle cx="145" cy="98" r="22" fill="#f472b6"/>
    <polygon points="255,75 232,122 278,122" fill="#0284c7"/>
  `),
  "n-10": realisticScene("n10", "#0f172a", "#1e3a8a", `
    <!-- 都心のオフィスビル群と成長グラフ -->
    <rect x="65" y="65" width="62" height="125" fill="#1d4ed8"/><rect x="142" y="40" width="68" height="150" fill="#2563eb"/><rect x="225" y="55" width="68" height="135" fill="#3b82f6"/>
    <path d="M45 162 L145 118 L225 130 L345 52" stroke="#facc15" stroke-width="6" fill="none" stroke-linecap="round"/>
    <polygon points="345,52 325,54 340,70" fill="#facc15"/>
  `),

  // 4. ビジネス10種
  "b-01": realisticScene("b01", "#eff6ff", "#dbeafe", `
    <circle cx="140" cy="75" r="26" fill="#1e293b"/><path d="M98 180 L182 180 L166 112 L114 112 Z" fill="#1e3a8a"/>
    <polygon points="140,112 133,148 140,160 147,148" fill="#dc2626"/>
    <rect x="225" y="62" width="95" height="115" rx="6" fill="#fff" stroke="#2563eb" stroke-width="2.5"/>
    <line x1="242" y1="88" x2="302" y2="88" stroke="#64748b" stroke-width="4"/><line x1="242" y1="112" x2="302" y2="112" stroke="#94a3b8" stroke-width="3"/>
  `),
  "b-02": realisticScene("b02", "#fefce8", "#fef3c7", `
    <circle cx="200" cy="85" r="32" fill="#d97706"/><path d="M135 185 Q200 128 265 185 Z" fill="#b45309"/>
    <text x="200" y="92" font-size="18" font-weight="bold" fill="#fff" text-anchor="middle">敬語</text>
  `),
  "b-03": realisticScene("b03", "#e0f2fe", "#f0f9ff", `
    <rect x="90" y="52" width="220" height="120" rx="8" fill="#fff" stroke="#0284c7" stroke-width="3.5"/>
    <path d="M90 58 L200 125 L310 58" stroke="#0284c7" stroke-width="3.5" fill="none"/>
  `),
  "b-04": realisticScene("b04", "#fffbeb", "#fde68a", `
    <circle cx="200" cy="105" r="55" fill="#facc15"/><rect x="0" y="165" width="400" height="55" fill="#f59e0b"/>
  `),
  "b-05": realisticScene("b05", "#f8fafc", "#e2e8f0", `
    <rect x="70" y="52" width="125" height="75" rx="6" fill="#fff" stroke="#334155" stroke-width="2.5"/><rect x="88" y="70" width="50" height="8" fill="#0284c7"/>
    <rect x="205" y="92" width="125" height="75" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>
  `),
  "b-06": realisticScene("b06", "#ecfdf5", "#d1fae5", `
    <path d="M130 142 C130 92 270 92 270 142 L282 168 L118 168 Z" fill="#10b981"/><circle cx="200" cy="92" r="26" fill="#059669"/>
  `),
  "b-07": realisticScene("b07", "#eff6ff", "#dbeafe", `
    <circle cx="105" cy="110" r="34" fill="#3b82f6"/><circle cx="200" cy="110" r="34" fill="#2563eb"/><circle cx="295" cy="110" r="34" fill="#1d4ed8"/>
    <text x="105" y="116" font-size="16" font-weight="bold" fill="#fff" text-anchor="middle">報告</text>
    <text x="200" y="116" font-size="16" font-weight="bold" fill="#fff" text-anchor="middle">連絡</text>
    <text x="295" y="116" font-size="16" font-weight="bold" fill="#fff" text-anchor="middle">相談</text>
  `),
  "b-08": realisticScene("b08", "#f5f3ff", "#ede9fe", `
    <rect x="120" y="28" width="160" height="168" rx="4" fill="#fff" stroke="#6d28d9" stroke-width="3"/>
    <rect x="218" y="46" width="40" height="48" fill="#ddd6fe"/>
    <line x1="138" y1="60" x2="200" y2="60" stroke="#475569" stroke-width="4"/><line x1="138" y1="115" x2="258" y2="115" stroke="#94a3b8" stroke-width="3"/><line x1="138" y1="140" x2="258" y2="140" stroke="#94a3b8" stroke-width="3"/>
  `),
  "b-09": realisticScene("b09", "#fff7ed", "#ffedd5", `
    <rect x="80" y="118" width="240" height="68" rx="6" fill="#9a3412"/><circle cx="135" cy="80" r="22" fill="#fed7aa"/><circle cx="265" cy="80" r="22" fill="#fed7aa"/>
  `),
  "b-10": realisticScene("b10", "#0f172a", "#1e293b", `
    <rect x="85" y="130" width="36" height="55" fill="#38bdf8"/><rect x="142" y="98" width="36" height="87" fill="#0ea5e9"/><rect x="199" y="68" width="36" height="117" fill="#f59e0b"/><rect x="256" y="42" width="36" height="143" fill="#22c55e"/>
  `),

  // 5. 生活文化10種
  "l-01": realisticScene("l01", "#fef2f2", "#fee2e2", `
    <rect x="120" y="40" width="160" height="140" rx="14" fill="#fff" stroke="#ef4444" stroke-width="4"/>
    <path d="M200 75 L200 145 M165 110 L235 110" stroke="#ef4444" stroke-width="16" stroke-linecap="round"/>
  `),
  "l-02": realisticScene("l02", "#ccfbf1", "#99f6e4", `
    <ellipse cx="200" cy="152" rx="135" ry="38" fill="#14b8a6" stroke="#0f766e" stroke-width="5"/>
    <path d="M155 108 Q140 80 158 55 M200 102 Q185 72 202 48 M245 108 Q230 80 248 55" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>
  `),
  "l-03": realisticScene("l03", "#fff1f2", "#ffe4e6", `
    <rect x="155" y="38" width="90" height="140" rx="38" fill="#ef4444" stroke="#991b1b" stroke-width="3"/>
    <line x1="155" y1="80" x2="245" y2="80" stroke="#991b1b" stroke-width="2.5"/><line x1="155" y1="132" x2="245" y2="132" stroke="#991b1b" stroke-width="2.5"/>
  `),
  "l-04": realisticScene("l04", "#f0fdf4", "#dcfce7", `
    <rect x="92" y="68" width="60" height="108" rx="8" fill="#22c55e"/><rect x="170" y="68" width="60" height="108" rx="8" fill="#3b82f6"/><rect x="248" y="68" width="60" height="108" rx="8" fill="#f59e0b"/>
  `),
  "l-05": realisticScene("l05", "#eff6ff", "#dbeafe", `
    <rect x="105" y="55" width="190" height="114" rx="12" fill="#10b981"/><rect x="128" y="76" width="56" height="34" rx="5" fill="#fef08a"/>
    <text x="245" y="148" font-size="22" font-weight="bold" fill="#fff">IC</text>
  `),
  "l-06": realisticScene("l06", "#fef2f2", "#fee2e2", `
    <rect x="85" y="45" width="230" height="18" rx="4" fill="#dc2626"/><rect x="105" y="78" width="190" height="12" fill="#dc2626"/>
    <rect x="128" y="63" width="18" height="132" fill="#b91c1c"/><rect x="254" y="63" width="18" height="132" fill="#b91c1c"/>
  `),
  "l-07": realisticScene("l07", "#fefce8", "#fef9c3", `
    <path d="M118 118 Q200 192 282 118 Z" fill="#fff" stroke="#94a3b8" stroke-width="3"/>
    <line x1="92" y1="68" x2="308" y2="56" stroke="#78350f" stroke-width="6" stroke-linecap="round"/><line x1="92" y1="80" x2="308" y2="70" stroke="#78350f" stroke-width="6" stroke-linecap="round"/>
  `),
  "l-08": realisticScene("l08", "#f5f3ff", "#ede9fe", `
    <line x1="200" y1="195" x2="200" y2="42" stroke="#16a34a" stroke-width="7"/>
    <rect x="142" y="68" width="30" height="52" fill="#f472b6"/><rect x="225" y="92" width="30" height="52" fill="#38bdf8"/><rect x="150" y="130" width="30" height="48" fill="#facc15"/>
  `),
  "l-09": realisticScene("l09", "#fff7ed", "#ffedd5", `
    <rect x="125" y="72" width="150" height="110" rx="8" fill="#fed7aa" stroke="#ea580c" stroke-width="3.5"/>
    <line x1="200" y1="72" x2="200" y2="182" stroke="#dc2626" stroke-width="10"/><line x1="125" y1="127" x2="275" y2="127" stroke="#dc2626" stroke-width="10"/>
  `),
  "l-10": realisticScene("l10", "#f0fdf4", "#dcfce7", `
    <circle cx="200" cy="118" r="56" fill="#16a34a"/><ellipse cx="200" cy="118" rx="42" ry="32" fill="#86efac"/>
    <path d="M150 56 L250 56" stroke="#78350f" stroke-width="7"/>
  `)
};

function makeItem(id, cat, lvl, lvlEn, date, tJa, tRuby, tEn, sumJa, sumEn, bodyRuby, bodyEn, vocabList, discRuby, discEn, guideJa, guideEn) {
  return {
    id,
    category: cat,
    level: lvl,
    levelEn: lvlEn,
    date,
    illustrationSvg: REALISTIC_SCENES[id] || REALISTIC_SCENES["g-01"],
    titleJa: tJa,
    titleRuby: tRuby,
    titleEn: tEn,
    summaryJa: sumJa,
    summaryEn: sumEn,
    sections: [{ headingJa: "学習本文・ポイント", headingEn: "Lesson Text & Key Points", ruby: bodyRuby, en: bodyEn }],
    vocab: vocabList,
    discussionRuby: discRuby,
    discussionEn: discEn,
    teacherGuideJa: guideJa,
    teacherGuideEn: guideEn
  };
}

const KOTOHOGI_MATERIALS = [
  // 1. 文法テキスト（10記事）
  makeItem("g-01", "grammar", "初級", "Beginner", "Unit 01",
    "「〜は 〜です」を使って自己紹介をしよう",
    "「〜は 〜です」を<ruby>使<rt>つか</rt></ruby>って<ruby>自己紹介<rt>じこしょうかい</rt></ruby>をしよう",
    "Self-Introduction Using '~ wa ~ desu'",
    "名前・出身国・職業を丁寧に伝える一番最初の基本文型です。",
    "Learn the essential starter pattern to introduce your name, country, and occupation.",
    "【<ruby>名前<rt>なまえ</rt></ruby>・<ruby>国<rt>くに</rt></ruby>・<ruby>仕事<rt>しごと</rt></ruby>】＋ は ＋ 【<ruby>名詞<rt>めいし</rt></ruby>】＋ です。\n<ruby>例<rt>れい</rt></ruby>1：はじめまして。<ruby>私<rt>わたし</rt></ruby>はジョスリンです。\n<ruby>例<rt>れい</rt></ruby>2：アメリカから<ruby>来<rt>き</rt></ruby>ました。<ruby>大学生<rt>だいがくせい</rt></ruby>です。",
    "[Topic] + wa + [Noun] + desu.\nEx 1: Nice to meet you. I am Jocelyn.\nEx 2: I am from the USA. I am a university student.",
    [{ word: "はじめまして", meaning: "Nice to meet you" }, { word: "大学生（だいがくせい）", meaning: "University student" }, { word: "会社員（かいしゃいん）", meaning: "Office worker" }],
    ["<ruby>先生<rt>せんせい</rt></ruby>と<ruby>生徒<rt>せいと</rt></ruby>でお<ruby>互<rt>たが</rt></ruby>いに<ruby>自己紹介<rt>じこしょうかい</rt></ruby>をしてみましょう！", "あなたの<ruby>出身国<rt>しゅっしんこく</rt></ruby>と<ruby>職業<rt>しょくぎょう</rt></ruby>を<ruby>日本語<rt>にほんご</rt></ruby>で<ruby>言<rt>い</rt></ruby>ってみましょう。"],
    ["Let's introduce ourselves to each other!", "Say your home country and job in Japanese."],
    "一番最初の入門レッスンです。ゆっくり笑顔で相槌を打ちながら自己紹介を引き出しましょう。",
    "First introductory lesson. Speak warmly and slowly to help them introduce themselves."
  ),
  makeItem("g-02", "grammar", "初級", "Beginner", "Unit 02",
    "「これ・それ・あれ」で身の回りの物を指さそう",
    "「これ・それ・あれ」で<ruby>身<rt>み</rt></ruby>の<ruby>回<rt>まわ</rt></ruby>りの<ruby>物<rt>もの</rt></ruby>を<ruby>指<rt>ゆび</rt></ruby>さそう",
    "Pointing at Objects Using 'Kore, Sore, Are'",
    "話し手と聞き手の距離に応じて「これ・それ・あれ」を使い分けます。",
    "Distinguish between 'kore' (this), 'sore' (that), and 'are' (that over there).",
    "これ（<ruby>自分<rt>じぶん</rt></ruby>の<ruby>近<rt>ちか</rt></ruby>く）／ それ（<ruby>相手<rt>あいて</rt></ruby>の<ruby>近<rt>ちか</rt></ruby>く）／ あれ（<ruby>遠<rt>とお</rt></ruby>く）\n<ruby>例<rt>れい</rt></ruby>1：これは<ruby>日本<rt>にほん</rt></ruby>の<ruby>緑茶<rt>りょくちゃ</rt></ruby>です。\n<ruby>例<rt>れい</rt></ruby>2：それは<ruby>何<rt>なん</rt></ruby>ですか？ ― これは<ruby>私<rt>わたし</rt></ruby>のカメラです。",
    "Kore (near me) / Sore (near you) / Are (far away)\nEx 1: This is Japanese green tea.\nEx 2: What is that? — This is my camera.",
    [{ word: "緑茶（りょくちゃ）", meaning: "Green tea" }, { word: "時計（とけい）", meaning: "Watch / clock" }],
    ["カメラの<ruby>前<rt>まえ</rt></ruby>に<ruby>自分<rt>じぶん</rt></ruby>の<ruby>好<rt>す</rt></ruby>きな<ruby>物<rt>もの</rt></ruby>を<ruby>映<rt>うつ</rt></ruby>して「これは〜です」と<ruby>紹介<rt>しょうかい</rt></ruby>しましょう！"],
    ["Show your favorite item on camera and say 'Kore wa ~ desu'!"],
    "先生の机の上にある湯呑みや眼鏡などをカメラに見せながらクイズ形式で進めると盛り上がります。",
    "Show items on your desk to the camera and play a 'What is this?' quiz."
  ),
  makeItem("g-03", "grammar", "初級", "Beginner", "Unit 03",
    "「〜ます／〜ません」で毎日の習慣を話そう",
    "「〜ます／〜ません」で<ruby>毎日<rt>まいにち</rt></ruby>の<ruby>習慣<rt>しゅうかん</rt></ruby>を<ruby>話<rt>はな</rt></ruby>そう",
    "Talking About Daily Routines Using '~masu / ~masen'",
    "起きる時間・食べるもの・毎日の行動を肯定形と否定形で表現します。",
    "Express daily habits in both affirmative (~masu) and negative (~masen) forms.",
    "<ruby>毎朝<rt>まいあさ</rt></ruby>コーヒーを<ruby>飲<rt>の</rt></ruby>みます。（<ruby>肯定<rt>こうてい</rt></ruby>）／ お<ruby>酒<rt>さけ</rt></ruby>は<ruby>飲<rt>の</rt></ruby>みません。（<ruby>否定<rt>ひてい</rt></ruby>）\n<ruby>例<rt>れい</rt></ruby>：<ruby>私<rt>わたし</rt></ruby>は<ruby>毎日<rt>まいにち</rt></ruby>7<ruby>時<rt>じ</rt></ruby>に<ruby>起<rt>お</rt></ruby>きます。<ruby>夜<rt>よる</rt></ruby>はテレビを<ruby>見<rt>み</rt></ruby>ません。",
    "I drink coffee every morning. / I don't drink alcohol.\nEx: I wake up at 7 every day. I don't watch TV at night.",
    [{ word: "起きます（おきます）", meaning: "To wake up" }, { word: "寝ます（ねます）", meaning: "To sleep" }],
    ["<ruby>毎朝<rt>まいあさ</rt></ruby><ruby>何時<rt>なんじ</rt></ruby>に<ruby>起<rt>お</rt></ruby>きますか？<ruby>朝<rt>あさ</rt></ruby>ごはんは<ruby>何<rt>なに</rt></ruby>を<ruby>食<rt>た</rt></ruby>べますか？"],
    ["What time do you wake up every morning? What do you eat for breakfast?"],
    "先生の朝のルーティン（散歩や新聞など）も紹介してあげましょう。",
    "Share your own morning routine with the student."
  ),
  makeItem("g-04", "grammar", "初級", "Beginner", "Unit 04",
    "「〜に行きます／来ます／帰ります」で移動を伝えよう",
    "「〜に<ruby>行<rt>い</rt></ruby>きます／<ruby>来<rt>き</rt></ruby>ます／<ruby>帰<rt>かえ</rt></ruby>ります」で<ruby>移動<rt>いどう</rt></ruby>を<ruby>伝<rt>つた</rt></ruby>えよう",
    "Expressing Movement with 'Ikimasu / Kimasu / Kaerimasu'",
    "目的地や交通手段を組み合わせて、週末の予定や旅行を話します。",
    "Talk about weekend plans and travel using destinations and transportation.",
    "【<ruby>場所<rt>ばしょ</rt></ruby>】＋ へ（に）＋ <ruby>行<rt>い</rt></ruby>きます／<ruby>来<rt>き</rt></ruby>ます／<ruby>帰<rt>かえ</rt></ruby>ります。\n<ruby>例<rt>れい</rt></ruby>1：<ruby>週末<rt>しゅうまつ</rt></ruby>はスーパーへ<ruby>行<rt>い</rt></ruby>きます。\n<ruby>例<rt>れい</rt></ruby>2：<ruby>電車<rt>でんしゃ</rt></ruby>で<ruby>東京<rt>とうきょう</rt></ruby>へ<ruby>行<rt>い</rt></ruby>きます。",
    "[Place] + e (ni) + ikimasu / kimasu / kaerimasu.\nEx 1: I go to the supermarket on weekends.\nEx 2: I go to Tokyo by train.",
    [{ word: "週末（しゅうまつ）", meaning: "Weekend" }, { word: "電車（でんしゃ）", meaning: "Train" }],
    ["<ruby>今度<rt>こんど</rt></ruby>の<ruby>週末<rt>しゅうまつ</rt></ruby>はどこへ<ruby>行<rt>い</rt></ruby>きますか？<ruby>何<rt>なに</rt></ruby>で<ruby>行<rt>い</rt></ruby>きますか？"],
    ["Where are you going this weekend, and how will you get there?"],
    "日本の電車の便利さや車窓の景色についても話題を広げられます。",
    "Chat about Japanese trains and scenic routes."
  ),
  makeItem("g-05", "grammar", "初級", "Beginner", "Unit 05",
    "い形容詞・な形容詞で食べ物や街の感想を言おう",
    "い<ruby>形容詞<rt>けいようし</rt></ruby>・な<ruby>形容詞<rt>けいようし</rt></ruby>で<ruby>食<rt>た</rt></ruby>べ<ruby>物<rt>もの</rt></ruby>や<ruby>街<rt>まち</rt></ruby>の<ruby>感想<rt>かんそう</rt></ruby>を<ruby>言<rt>い</rt></ruby>おう",
    "Describing Food & Cities with Adjectives",
    "「美味しい・楽しい（い形容詞）」と「静か・便利（な形容詞）」の使い分け。",
    "Use I-adjectives and Na-adjectives to describe cities and food.",
    "い<ruby>形容詞<rt>けいようし</rt></ruby>：<ruby>美味<rt>おい</rt></ruby>しい、<ruby>高<rt>たか</rt></ruby>い、<ruby>楽<rt>たの</rt></ruby>しい\nな<ruby>形容詞<rt>けいようし</rt></ruby>：<ruby>静<rt>しず</rt></ruby>か（な）、<ruby>有名<rt>ゆうめい</rt></ruby>（な）、<ruby>便利<rt>べんり</rt></ruby>（な）\n<ruby>例<rt>れい</rt></ruby>：<ruby>京都<rt>きょうと</rt></ruby>は<ruby>静<rt>しず</rt></ruby>かで<ruby>有名<rt>ゆうめい</rt></ruby>な<ruby>街<rt>まち</rt></ruby>です。<ruby>抹茶<rt>まっちゃ</rt></ruby>はとても<ruby>美味<rt>おい</rt></ruby>しいです。",
    "I-adj: oishii, takai, tanoshii / Na-adj: shizuka (na), yuumei (na)\nEx: Kyoto is a quiet and famous city. Matcha is delicious.",
    [{ word: "便利（べんり）", meaning: "Convenient" }, { word: "静か（しずか）", meaning: "Quiet" }],
    ["あなたの<ruby>住<rt>す</rt></ruby>んでいる<ruby>街<rt>まち</rt></ruby>はどんな<ruby>街<rt>まち</rt></ruby>ですか？3つの<ruby>形容詞<rt>けいようし</rt></ruby>で<ruby>表現<rt>ひょうげん</rt></ruby>しましょう！"],
    ["Describe your hometown using three Japanese adjectives!"],
    "生徒さんの出身都市と日本の街を比べながら楽しく会話しましょう。",
    "Compare their hometown with Japanese cities."
  ),
  makeItem("g-06", "grammar", "初級", "Beginner", "Unit 06",
    "「〜たいです」で夢や日本で行きたい場所を語ろう",
    "「〜たいです」で<ruby>夢<rt>ゆめ</rt></ruby>や<ruby>日本<rt>にほん</rt></ruby>で<ruby>行<rt>い</rt></ruby>きたい<ruby>場所<rt>ばしょ</rt></ruby>を<ruby>語<rt>かた</rt></ruby>ろう",
    "Expressing Desires Using '~tai desu'",
    "「行きたい・食べたい・見たい」を使って希望や将来の夢を表現します。",
    "Express wishes and future dreams using '[Verb stem] + tai desu'.",
    "【<ruby>動詞<rt>どうし</rt></ruby>ます<ruby>形<rt>けい</rt></ruby>】＋ たいです（＝ I want to do ~）\n<ruby>例<rt>れい</rt></ruby>1：<ruby>北海道<rt>ほっかいどう</rt></ruby>で<ruby>美味<rt>おい</rt></ruby>しい<ruby>海鮮丼<rt>かいせんどん</rt></ruby>を<ruby>食<rt>た</rt></ruby>べたいです。\n<ruby>例<rt>れい</rt></ruby>2：<ruby>将来<rt>しょうらい</rt></ruby>、<ruby>日本<rt>にほん</rt></ruby>の<ruby>会社<rt>かいしゃ</rt></ruby>で<ruby>働<rt>はたら</rt></ruby>きたいです。",
    "[Verb stem] + tai desu (= I want to ~)\nEx 1: I want to eat seafood bowls in Hokkaido.\nEx 2: I want to work at a Japanese company in the future.",
    [{ word: "将来（しょうらい）", meaning: "In the future" }, { word: "働く（はたらく）", meaning: "To work" }],
    ["<ruby>日本<rt>にほん</rt></ruby>で<ruby>一番<rt>いちばん</rt></ruby><ruby>行<rt>い</rt></ruby>きたい<ruby>都道府県<rt>とどうふけん</rt></ruby>はどこですか？そこで<ruby>何<rt>なに</rt></ruby>をしたいですか？"],
    ["Which prefecture in Japan do you want to visit most, and what do you want to do there?"],
    "先生のおすすめの観光地や名物料理を教えてあげましょう！",
    "Recommend your favorite sightseeing spots and local foods!"
  ),
  makeItem("g-07", "grammar", "初級", "Beginner", "Unit 07",
    "「〜てください／〜てもいいですか」で丁寧にお願い・許可を求めよう",
    "「〜てください／〜てもいいですか」で<ruby>丁寧<rt>ていねい</rt></ruby>にお<ruby>願<rt>ねが</rt></ruby>い・<ruby>許可<rt>きょか</rt></ruby>を<ruby>求<rt>もと</rt></ruby>めよう",
    "Polite Requests & Permission ('~te kudasai / ~te mo ii desu ka')",
    "旅行や日常生活ですぐに役立つ「〜てください」と「〜てもいいですか」。",
    "Essential everyday expressions for asking requests and permission politely.",
    "お<ruby>願<rt>ねが</rt></ruby>い：すみません、もう<ruby>少<rt>すこ</rt></ruby>しゆっくり<ruby>話<rt>はな</rt></ruby>してください。\n<ruby>許可<rt>きょか</rt></ruby>：ここで<ruby>写真<rt>しゃしん</rt></ruby>を<ruby>撮<rt>と</rt></ruby>ってもいいですか？ ― はい、どうぞ。",
    "Request: Please speak a little more slowly.\nPermission: May I take a photo here? — Yes, go ahead.",
    [{ word: "ゆっくり", meaning: "Slowly" }, { word: "写真を撮る（しゃしんをとる）", meaning: "To take a photo" }],
    ["レストランや<ruby>美術館<rt>びじゅつかん</rt></ruby>でのやり<ruby>取<rt>と</rt></ruby>りを<ruby>先生<rt>せんせい</rt></ruby>とロールプレイしましょう！"],
    ["Roleplay asking permission at a restaurant or museum with your teacher!"],
    "授業中に聞き取れなかったとき気軽に「ゆっくり話してください」と言えるよう練習しましょう。",
    "Help the student feel comfortable asking you to speak slowly during lessons."
  ),
  makeItem("g-08", "grammar", "中級", "Intermediate", "Unit 08",
    "「〜たことがあります」を使って経験や趣味を話そう",
    "「〜たことがあります」を<ruby>使<rt>つか</rt></ruby>って<ruby>経験<rt>けいけん</rt></ruby>や<ruby>趣味<rt>しゅみ</rt></ruby>を<ruby>話<rt>はな</rt></ruby>そう",
    "Talking About Past Experiences ('~ta koto ga arimasu')",
    "これまでの人生で経験したことや行った場所について質問・回答します。",
    "Ask and answer about past life experiences using '[Ta-form] + koto ga arimasu'.",
    "【<ruby>動詞<rt>どうし</rt></ruby>た<ruby>形<rt>けい</rt></ruby>】＋ ことがあります（＝ I have done ~ before）\n<ruby>例<rt>れい</rt></ruby>1：<ruby>私<rt>わたし</rt></ruby>は<ruby>富士山<rt>ふじさん</rt></ruby>に<ruby>登<rt>のぼ</rt></ruby>ったことがあります。\n<ruby>例<rt>れい</rt></ruby>2：お<ruby>寿司<rt>すし</rt></ruby>を<ruby>作<rt>つく</rt></ruby>ったことがありますか？ ― はい、あります。",
    "[Verb Ta-form] + koto ga arimasu\nEx 1: I have climbed Mt. Fuji before.\nEx 2: Have you ever made sushi?",
    [{ word: "登る（のぼる）→ 登った", meaning: "To climb → climbed" }, { word: "まだありません", meaning: "Not yet" }],
    ["<ruby>生徒<rt>せいと</rt></ruby>さんから<ruby>先生<rt>せんせい</rt></ruby>へ「<ruby>先生<rt>せんせい</rt></ruby>は〜したことがありますか？」と3つ<ruby>質問<rt>しつもん</rt></ruby>してみましょう！"],
    ["Ask the teacher 3 questions using '~ta koto ga arimasu ka?'!"],
    "先生の海外旅行や仕事での珍しい経験を話してあげると会話が弾みます。",
    "Share interesting travel or career experiences to spark conversation."
  ),
  makeItem("g-09", "grammar", "中級", "Intermediate", "Unit 09",
    "「〜たほうがいいです」で健康や旅行のアドバイスをしよう",
    "「〜たほうがいいです」で<ruby>健康<rt>けんこう</rt></ruby>や<ruby>旅行<rt>りょこう</rt></ruby>のアドバイスをしよう",
    "Giving Advice Using '~ta hou ga ii desu'",
    "相手を気遣いながらおすすめの行動や注意点をアドバイスする表現です。",
    "Give friendly recommendations and health/travel advice.",
    "【<ruby>動詞<rt>どうし</rt></ruby>た<ruby>形<rt>けい</rt></ruby>】＋ ほうがいいです（＝ You should ~）\n<ruby>例<rt>れい</rt></ruby>1：<ruby>風邪<rt>かぜ</rt></ruby>のときは、<ruby>温<rt>あたた</rt></ruby>かいお<ruby>茶<rt>ちゃ</rt></ruby>を<ruby>飲<rt>の</rt></ruby>んで<ruby>早<rt>はや</rt></ruby>く<ruby>寝<rt>ね</rt></ruby>たほうがいいです。\n<ruby>例<rt>れい</rt></ruby>2：<ruby>京都<rt>きょうと</rt></ruby>へ<ruby>行<rt>い</rt></ruby>くなら、<ruby>朝早<rt>あさはや</rt></ruby>くお<ruby>寺<rt>てら</rt></ruby>へ<ruby>行<rt>い</rt></ruby>ったほうがいいですよ。",
    "[Verb Ta-form] + hou ga ii desu\nEx 1: When you have a cold, you should drink warm tea and sleep early.",
    [{ word: "温かい（あたたかい）", meaning: "Warm" }, { word: "予約する（よやくする）", meaning: "To reserve" }],
    ["あなたの<ruby>国<rt>くに</rt></ruby>へ<ruby>旅行<rt>りょこう</rt></ruby>に<ruby>行<rt>い</rt></ruby>く<ruby>友達<rt>ともだち</rt></ruby>に「〜たほうがいいですよ」とおすすめを<ruby>教<rt>おし</rt></ruby>えてください！"],
    ["Give advice using '~ta hou ga ii desu yo' to a friend visiting your country!"],
    "日本旅行のアドバイス（歩きやすい靴やICカードの準備など）を教えてあげましょう。",
    "Share practical Japan travel advice."
  ),
  makeItem("g-10", "grammar", "上級", "Advanced", "Unit 10",
    "「〜おかげで／〜せいで」で感謝や原因を豊かに表現しよう",
    "「〜おかげで／〜せいで」で<ruby>感謝<rt>かんしゃ</rt></ruby>や<ruby>原因<rt>げんいん</rt></ruby>を<ruby>豊<rt>ゆた</rt></ruby>かに<ruby>表現<rt>ひょうげん</rt></ruby>しよう",
    "Expressing Gratitude vs. Cause with '~okage de / ~sei de'",
    "良い結果への感謝（おかげで）と悪い結果の原因（せいで）を自然に使い分けます。",
    "Nuanced expressions for gratitude (~okage de) and unfavorable causes (~sei de).",
    "<ruby>良<rt>よ</rt></ruby>い<ruby>結果<rt>けっか</rt></ruby> ＝ 〜おかげで ／ <ruby>悪<rt>わる</rt></ruby>い<ruby>結果<rt>けっか</rt></ruby> ＝ 〜せいで\n<ruby>例<rt>れい</rt></ruby>1：<ruby>先生<rt>せんせい</rt></ruby>のおかげで、<ruby>日本語<rt>にほんご</rt></ruby>の<ruby>面接<rt>めんせつ</rt></ruby>に<ruby>合格<rt>ごうかく</rt></ruby>できました！\n<ruby>例<rt>れい</rt></ruby>2：<ruby>台風<rt>たいふう</rt></ruby>が<ruby>来<rt>き</rt></ruby>たせいで、<ruby>新幹線<rt>しんかんせん</rt></ruby>が<ruby>止<rt>と</rt></ruby>まってしまいました。",
    "Positive = ~okage de / Negative = ~sei de\nEx 1: Thanks to my teacher, I passed the interview!",
    [{ word: "合格する（ごうかくする）", meaning: "To pass an exam/interview" }, { word: "おかげさまで", meaning: "Thanks to you" }],
    ["「〜のおかげで<ruby>今<rt>いま</rt></ruby>の<ruby>自分<rt>じぶん</rt></ruby>がある」と<ruby>感謝<rt>かんしゃ</rt></ruby>している<ruby>人<rt>ひと</rt></ruby>や<ruby>出来事<rt>できごと</rt></ruby>について<ruby>話<rt>はな</rt></ruby>しましょう！"],
    ["Talk about someone you are grateful for using '~no okage de'!"],
    "「おかげさまで元気です」という日本人の美しい挨拶の意味も解説してあげましょう。",
    "Explain the meaning behind the classic greeting 'Okagesama de genki desu'."
  ),

  // 2. 日本の昔話（10記事）
  makeItem("s-01", "story", "初級", "Beginner", "昔話 01",
    "かさこじぞう（見返りを求めない思いやり）",
    "かさこじぞう（<ruby>見返<rt>みかえ</rt></ruby>りを<ruby>求<rt>もと</rt></ruby>めない<ruby>思<rt>おも</rt></ruby>いやり）",
    "Kasako Jizo (Selfless Kindness on New Year's Eve)",
    "雪の中で寒そうなお地蔵様に売れ残った笠をかぶせてあげる心温まる物語。",
    "A poor elderly couple places woven hats on freezing Jizo statues on New Year's Eve.",
    "むかし、<ruby>貧<rt>まず</rt></ruby>しいけれど<ruby>心<rt>こころ</rt></ruby>の<ruby>優<rt>やさ</rt></ruby>しいおじいさんとおばあさんがいました。<ruby>大晦日<rt>おおみそか</rt></ruby>の<ruby>雪<rt>ゆき</rt></ruby>の<ruby>日<rt>ひ</rt></ruby>、<ruby>売<rt>う</rt></ruby>れ<ruby>残<rt>のこ</rt></ruby>った<ruby>笠<rt>かさ</rt></ruby>を<ruby>寒<rt>さむ</rt></ruby>そうなお<ruby>地蔵様<rt>じぞうさま</rt></ruby>にかぶせてあげたところ、その<ruby>夜遅<rt>よるおそ</rt></ruby>くにお<ruby>地蔵様<rt>じぞうさま</rt></ruby>たちが<ruby>感謝<rt>かんしゃ</rt></ruby>の<ruby>印<rt>しるし</rt></ruby>としてお<ruby>米<rt>こめ</rt></ruby>やお<ruby>餅<rt>もち</rt></ruby>を<ruby>届<rt>とど</rt></ruby>けてくれました。",
    "Long ago, a poor yet kind elderly couple lived together. On a snowy New Year's Eve, the old man placed his unsold hats on cold Jizo statues, and late that night they brought rice and mochi in gratitude.",
    [{ word: "大晦日（おおみそか）", meaning: "New Year's Eve" }, { word: "お地蔵様（おじぞうさま）", meaning: "Roadside Jizo statue" }],
    ["おばあさんが<ruby>怒<rt>おこ</rt></ruby>らず<ruby>笑顔<rt>えがお</rt></ruby>で<ruby>迎<rt>むか</rt></ruby>えた<ruby>場面<rt>ばめん</rt></ruby>についてどう<ruby>感<rt>かん</rt></ruby>じましたか？", "<ruby>日本<rt>にほん</rt></ruby>の<ruby>大晦日<rt>おおみそか</rt></ruby>やお<ruby>正月<rt>しょうがつ</rt></ruby>の<ruby>過<rt>す</rt></ruby>ごし<ruby>方<rt>かた</rt></ruby>について<ruby>聞<rt>き</rt></ruby>いてみたいことはありますか？"],
    ["How did you feel about the old woman welcoming him with a smile?", "What would you like to ask about Japanese New Year traditions?"],
    "お地蔵様の意味や日本の大晦日・お正月の風習を補足してあげましょう。",
    "Explain Jizo statues and share Japanese New Year customs."
  ),
  makeItem("s-02", "story", "初級", "Beginner", "昔話 02",
    "桃太郎（仲間と協力して困難に立ち向かう物語）",
    "<ruby>桃太郎<rt>ももたろう</rt></ruby>（<ruby>仲間<rt>なかま</rt></ruby>と<ruby>協力<rt>きょうりょく</rt></ruby>して<ruby>困難<rt>こんなん</rt></ruby>に<ruby>立<rt>た</rt></ruby>ち<ruby>向<rt>む</rt></ruby>かう<ruby>物語<rt>ものがたり</rt></ruby>）",
    "Momotaro (Teamwork and Courage)",
    "桃から生まれた少年がイヌ・サル・キジと力を合わせて鬼を退治する冒険譚。",
    "Born from a giant peach, Momotaro teams up with a dog, monkey, and pheasant.",
    "<ruby>川<rt>かわ</rt></ruby>から<ruby>流<rt>なが</rt></ruby>れてきた<ruby>大<rt>おお</rt></ruby>きな<ruby>桃<rt>もも</rt></ruby>から<ruby>生<rt>う</rt></ruby>まれた<ruby>桃太郎<rt>ももたろう</rt></ruby>は、おじいさんとおばあさんに<ruby>大切<rt>たいせつ</rt></ruby>に<ruby>育<rt>そだ</rt></ruby>てられました。<ruby>成長<rt>せいちょう</rt></ruby>した<ruby>桃太郎<rt>ももたろう</rt></ruby>は、きびだんごを<ruby>分<rt>わ</rt></ruby>け<ruby>与<rt>あた</rt></ruby>えてイヌ・サル・キジを<ruby>仲間<rt>なかま</rt></ruby>にし、<ruby>力<rt>ちから</rt></ruby>を<ruby>合<rt>あ</rt></ruby>わせて<ruby>村人<rt>むらびと</rt></ruby>を<ruby>困<rt>こま</rt></ruby>らせる<ruby>鬼<rt>おに</rt></ruby>を<ruby>退治<rt>たいじ</rt></ruby>しました。",
    "Born from a giant peach, Momotaro shared millet dumplings with a dog, monkey, and pheasant, and together they defeated the ogres troubling the villagers.",
    [{ word: "力を合わせる（ちからをあわせる）", meaning: "To cooperate" }, { word: "退治する（たいじする）", meaning: "To defeat" }],
    ["<ruby>違<rt>ちが</rt></ruby>う<ruby>強<rt>つよ</rt></ruby>みを<ruby>持<rt>も</rt></ruby>つ<ruby>仲間<rt>なかま</rt></ruby>と<ruby>協力<rt>きょうりょく</rt></ruby>することの<ruby>大切<rt>たいせつ</rt></ruby>さについて<ruby>話<rt>はな</rt></ruby>し<ruby>合<rt>あ</rt></ruby>いましょう！"],
    ["Discuss the importance of teamwork among companions with different strengths!"],
    "岡山県の名産・きびだんごや桃太郎伝説についても話題を広げられます。",
    "Mention Okayama Prefecture's famous kibi-dango dumplings."
  ),
  makeItem("s-03", "story", "初級", "Beginner", "昔話 03",
    "おむすびころりん（素直な心と欲張りすぎない教訓）",
    "おむすびころりん（<ruby>素直<rt>すなお</rt></ruby>な<ruby>心<rt>こころ</rt></ruby>と<ruby>欲張<rt>よくば</rt></ruby>りすぎない<ruby>教訓<rt>きょうくん</rt></ruby>）",
    "The Rolling Rice Ball (Honesty vs. Greed)",
    "穴に落ちたおむすびをきっかけにネズミたちと歌って踊る愉快な昔話。",
    "A kind old man sings and dances with mice after dropping his rice ball down a hole.",
    "<ruby>優<rt>やさ</rt></ruby>しいおじいさんが<ruby>山<rt>やま</rt></ruby>でおむすびを<ruby>落<rt>お</rt></ruby>として<ruby>穴<rt>あな</rt></ruby>に<ruby>転<rt>ころ</rt></ruby>がり<ruby>込<rt>こ</rt></ruby>むと、<ruby>中<rt>なか</rt></ruby>からネズミたちの<ruby>楽<rt>たの</rt></ruby>しい<ruby>歌声<rt>うたごえ</rt></ruby>が<ruby>聞<rt>き</rt></ruby>こえてきました。おじいさんが<ruby>一緒<rt>いっしょ</rt></ruby>に<ruby>歌<rt>うた</rt></ruby>って<ruby>踊<rt>おど</rt></ruby>ると、ネズミたちはお<ruby>礼<rt>れ</rt></ruby>に<ruby>小判<rt>こばん</rt></ruby>をくれました。しかし、それを<ruby>真似<rt>まね</rt></ruby>した<ruby>欲張<rt>よくば</rt></ruby>りな<ruby>隣人<rt>りんじん</rt></ruby>は<ruby>失敗<rt>しっぱい</rt></ruby>してしまいます。",
    "When a kind old man dropped his rice ball down a hole, he sang and danced with cheerful mice and received gold coins, while a greedy neighbor failed.",
    [{ word: "転がる（ころがる）", meaning: "To roll" }, { word: "欲張り（よくばり）", meaning: "Greedy" }],
    ["<ruby>日本<rt>にほん</rt></ruby>のおにぎりで<ruby>好<rt>す</rt></ruby>きな<ruby>具材<rt>ぐざい</rt></ruby>は<ruby>何<rt>なん</rt></ruby>ですか？"],
    ["What is your favorite Japanese onigiri filling?"],
    "おにぎりの具材（鮭・梅干し・ツナマヨ等）について楽しくお話ししましょう。",
    "Chat about favorite rice ball fillings like salmon or pickled plum."
  ),
  makeItem("s-04", "story", "中級", "Intermediate", "昔話 04",
    "わらしべ長者（小さなご縁と助け合い）",
    "わらしべ<ruby>長者<rt>ちょうじゃ</rt></ruby>（<ruby>小<rt>ちい</rt></ruby>さなご<ruby>縁<rt>えん</rt></ruby>と<ruby>助<rt>たす</rt></ruby>け<ruby>合<rt>あ</rt></ruby>い）",
    "The Straw Millionaire (Small Connections & Mutual Help)",
    "一本の稲わらから始まり、目の前の人を助けながら大きな幸せをつかむ物語。",
    "Starting with one piece of straw, a kind man helps people along the way to fortune.",
    "<ruby>一本<rt>いっぽん</rt></ruby>の「わら」を<ruby>拾<rt>ひろ</rt></ruby>った<ruby>心優<rt>こころやさ</rt></ruby>しい<ruby>若者<rt>わかもの</rt></ruby>が、<ruby>泣<rt>な</rt></ruby>いている<ruby>子供<rt>こども</rt></ruby>にわらをあげてみかんをもらい、<ruby>喉<rt>のど</rt></ruby>が<ruby>渇<rt>かわ</rt></ruby>いた<ruby>旅人<rt>たびびと</rt></ruby>にみかんを<ruby>譲<rt>ゆず</rt></ruby>って<ruby>反物<rt>たんもの</rt></ruby>をもらい、<ruby>困<rt>こま</rt></ruby>っている<ruby>人<rt>ひと</rt></ruby>を<ruby>助<rt>たす</rt></ruby>けながら<ruby>交換<rt>こうかん</rt></ruby>を<ruby>続<rt>つづ</rt></ruby>けた<ruby>結果<rt>けっか</rt></ruby>、<ruby>最後<rt>さいご</rt></ruby>には<ruby>大<rt>おお</rt></ruby>きな<ruby>屋敷<rt>やしき</rt></ruby>の<ruby>持<rt>も</rt></ruby>ち<ruby>主<rt>ぬし</rt></ruby>になりました。",
    "Starting with a single piece of straw, a kind young man helped people through generous exchanges, eventually becoming the owner of a grand estate.",
    [{ word: "ご縁（ごえん）", meaning: "Meaningful connection" }, { word: "譲る（ゆずる）", meaning: "To hand over / offer" }],
    ["「<ruby>情<rt>なさ</rt></ruby>けは<ruby>人<rt>ひと</rt></ruby>の<ruby>為<rt>ため</rt></ruby>ならず」という<ruby>日本<rt>にほん</rt></ruby>のことわざについて<ruby>話<rt>はな</rt></ruby>し<ruby>合<rt>あ</rt></ruby>いましょう。"],
    ["Discuss the Japanese proverb 'Kindness to others eventually comes back to you'."],
    "人生や仕事における「人とのご縁の大切さ」を先生の経験も交えてお話しください。",
    "Share your life perspective on human connections and generosity."
  ),
  makeItem("s-05", "story", "中級", "Intermediate", "昔話 05",
    "鶴の恩返し（約束と信頼の意味）",
    "<ruby>鶴<rt>つる</rt></ruby>の<ruby>恩返<rt>おんがえ</rt></ruby>し（<ruby>約束<rt>やくそく</rt></ruby>と<ruby>信頼<rt>しんらい</rt></ruby>の<ruby>意味<rt>いみ</rt></ruby>）",
    "The Crane's Return of a Favor (Promises & Trust)",
    "助けた鶴が人間の姿になって恩返しに訪れる、切なくも美しい物語。",
    "A rescued crane visits an elderly couple in human form to weave cloth in gratitude.",
    "<ruby>罠<rt>わな</rt></ruby>にかかった<ruby>鶴<rt>つる</rt></ruby>を<ruby>助<rt>たす</rt></ruby>けたおじいさんの<ruby>家<rt>いえ</rt></ruby>に、<ruby>美<rt>うつく</rt></ruby>しい<ruby>娘<rt>むすめ</rt></ruby>が<ruby>訪<rt>たず</rt></ruby>ねてきて「<ruby>決<rt>けっ</rt></ruby>して<ruby>機織<rt>はたお</rt></ruby>りの<ruby>部屋<rt>へや</rt></ruby>を<ruby>覗<rt>のぞ</rt></ruby>かないでください」と<ruby>約束<rt>やくそく</rt></ruby>して<ruby>美<rt>うつく</rt></ruby>しい<ruby>布<rt>ぬの</rt></ruby>を<ruby>織<rt>お</rt></ruby>りました。しかし、<ruby>心配<rt>しんぱい</rt></ruby>になったおじいさんが<ruby>部屋<rt>へや</rt></ruby>を<ruby>覗<rt>のぞ</rt></ruby>くと、そこには<ruby>自分<rt>じぶん</rt></ruby>の<ruby>羽<rt>はね</rt></ruby>を<ruby>抜<rt>ぬ</rt></ruby>いて<ruby>布<rt>ぬの</rt></ruby>を<ruby>織<rt>お</rt></ruby>る<ruby>鶴<rt>つる</rt></ruby>の<ruby>姿<rt>すがた</rt></ruby>がありました。",
    "After an old man saved a trapped crane, a young woman wove exquisite cloth on the condition he never peek inside—until worry got the better of him.",
    [{ word: "恩返し（おんがえし）", meaning: "Returning a favor" }, { word: "覗く（のぞく）", meaning: "To peek" }],
    ["もしあなたがおじいさんの<ruby>立場<rt>たちば</rt></ruby>だったら、<ruby>部屋<rt>へや</rt></ruby>を<ruby>覗<rt>のぞ</rt></ruby>かずに<ruby>我慢<rt>がまん</rt></ruby>できましたか？"],
    ["If you were the old man, could you have resisted peeking into the room?"],
    "日本の折り紙（折り鶴）の文化についても紹介すると喜ばれます。",
    "Introduce Japanese origami paper cranes as well."
  ),
  makeItem("s-06", "story", "中級", "Intermediate", "昔話 06",
    "浦島太郎（時間の流れと玉手箱の謎）",
    "<ruby>浦島太郎<rt>うらしまたろう</rt></ruby>（<ruby>時間<rt>じかん</rt></ruby>の<ruby>流<rt>なが</rt></ruby>れと<ruby>玉手箱<rt>たまてばこ</rt></ruby>の<ruby>謎<rt>なぞ</rt></ruby>）",
    "Urashima Taro (The Passage of Time & The Mystery Box)",
    "亀を助けて竜宮城へ招かれた漁師と、不思議な玉手箱の物語。",
    "A fisherman saves a turtle, visits the undersea palace, and receives a mysterious box.",
    "いじめられていた<ruby>亀<rt>かめ</rt></ruby>を<ruby>助<rt>たす</rt></ruby>けた<ruby>漁師<rt>りょうし</rt></ruby>の<ruby>浦島太郎<rt>うらしまたろう</rt></ruby>は、お<ruby>礼<rt>れ</rt></ruby>に<ruby>海<rt>うみ</rt></ruby>の<ruby>底<rt>そこ</rt></ruby>の<ruby>竜宮城<rt>りゅうぐうじょう</rt></ruby>へ<ruby>招<rt>まね</rt></ruby>かれ<ruby>夢<rt>ゆめ</rt></ruby>のような<ruby>日々<rt>ひび</rt></ruby>を<ruby>過<rt>す</rt></ruby>ごします。<ruby>故郷<rt>こきょう</rt></ruby>へ<ruby>帰<rt>かえ</rt></ruby>る<ruby>際<rt>さい</rt></ruby>、「<ruby>絶対<rt>ぜったい</rt></ruby>に<ruby>開<rt>あ</rt></ruby>けてはいけない」と<ruby>渡<rt>わた</rt></ruby>された<ruby>玉手箱<rt>たまてばこ</rt></ruby>を<ruby>開<rt>あ</rt></ruby>けると、<ruby>白<rt>しろ</rt></ruby>い<ruby>煙<rt>けむり</rt></ruby>が<ruby>出<rt>で</rt></ruby>て<ruby>一瞬<rt>いっしゅん</rt></ruby>でおじいさんになってしまいました。",
    "After saving a turtle and visiting the Dragon Palace, Urashima Taro opened the forbidden jewel box at home and aged instantly.",
    [{ word: "故郷（こきょう）", meaning: "Hometown" }, { word: "一瞬（いっしゅん）", meaning: "In an instant" }],
    ["なぜ<ruby>乙姫様<rt>おとひめさま</rt></ruby>は「<ruby>開<rt>あ</rt></ruby>けてはいけない<ruby>箱<rt>はこ</rt></ruby>」を<ruby>浦島太郎<rt>うらしまたろう</rt></ruby>に<ruby>渡<rt>わた</rt></ruby>したと<ruby>思<rt>おも</rt></ruby>いますか？"],
    ["Why do you think Princess Otohime gave him a box he was forbidden to open?"],
    "海外の生徒さんと「なぜ箱を渡したのか？」を議論すると非常に盛り上がります。",
    "Debate why the princess gave him the forbidden box—always a lively topic!"
  ),
  makeItem("s-07", "story", "中級", "Intermediate", "昔話 07",
    "一休さんのとんち話（知恵とユーモアでピンチを乗り切る）",
    "<ruby>一休<rt>いっきゅう</rt></ruby>さんのとんち<ruby>話<rt>ばなし</rt></ruby>（<ruby>知恵<rt>ちえ</rt></ruby>とユーモアでピンチを<ruby>乗<rt>の</rt></ruby>り<ruby>切<rt>き</rt></ruby>る）",
    "Ikkyu's Wit (Solving Riddles with Humor)",
    "言葉の意味を逆手に取って大人の無理難題を鮮やかに解決する知恵の物語。",
    "Clever young monk Ikkyu solves impossible adult riddles using quick wit.",
    "<ruby>室町時代<rt>むろまちじだい</rt></ruby>の<ruby>賢<rt>かしこ</rt></ruby>いお<ruby>坊<rt>ぼう</rt></ruby>さん・<ruby>一休<rt>いっきゅう</rt></ruby>さんは、<ruby>意地悪<rt>いじわる</rt></ruby>な<ruby>大人<rt>おとな</rt></ruby>からの<ruby>無理難題<rt>むりなんだい</rt></ruby>を「とんち（<ruby>機転<rt>きてん</rt></ruby>）」で<ruby>解決<rt>かいけつ</rt></ruby>しました。「この<ruby>橋<rt>はし</rt></ruby>を<ruby>渡<rt>わた</rt></ruby>るな」と<ruby>書<rt>か</rt></ruby>かれた<ruby>立<rt>た</rt></ruby>て<ruby>札<rt>ふだ</rt></ruby>を<ruby>見<rt>み</rt></ruby>て、「<ruby>端<rt>はし</rt></ruby>ではなく<ruby>真<rt>ま</rt></ruby>ん<ruby>中<rt>なか</rt></ruby>を<ruby>歩<rt>ある</rt></ruby>けばよい」と<ruby>堂々<rt>どうどう</rt></ruby>と<ruby>渡<rt>わた</rt></ruby>った<ruby>話<rt>はなし</rt></ruby>は<ruby>有名<rt>ゆうめい</rt></ruby>です。",
    "Seeing a sign saying 'Do not cross this bridge (hashi),' clever monk Ikkyu walked down the middle saying 'I am not walking on the edge (hashi)!'",
    [{ word: "機転（きてん）", meaning: "Quick wit" }, { word: "無理難題（むりなんだい）", meaning: "Unreasonable demand" }],
    ["<ruby>日本語<rt>にほんご</rt></ruby>の「<ruby>橋<rt>はし</rt></ruby>・<ruby>端<rt>はし</rt></ruby>・<ruby>箸<rt>はし</rt></ruby>」のような<ruby>同音異義語<rt>どうおんいぎご</rt></ruby>クイズを<ruby>楽<rt>たの</rt></ruby>しみましょう！"],
    ["Enjoy Japanese homophone wordplay like 'hashi' (bridge / edge / chopsticks)!"],
    "アジア圏でもアニメで有名な一休さんの話を通じて、日本語の言葉遊びを楽しめます。",
    "Enjoy Japanese wordplay through Ikkyu-san, famous across Asia."
  ),
  makeItem("s-08", "story", "中級", "Intermediate", "昔話 08",
    "因幡の白うさぎ（嘘をつかず正直に生きることの大切さ）",
    "<ruby>因幡<rt>いなば</rt></ruby>の<ruby>白<rt>しろ</rt></ruby>うさぎ（<ruby>正直<rt>しょうじき</rt></ruby>に<ruby>生<rt>い</rt></ruby>きることの<ruby>大切<rt>たいせつ</rt></ruby>さ）",
    "The White Hare of Inaba (Honesty & Compassion)",
    "ワニザメを騙して失敗した白うさぎが、優しい神様に助けられる日本神話。",
    "A white hare learns honesty and gratitude after being healed by a kind deity.",
    "<ruby>海<rt>うみ</rt></ruby>を<ruby>渡<rt>わた</rt></ruby>るためにワニザメを<ruby>騙<rt>だま</rt></ruby>して<ruby>数<rt>かぞ</rt></ruby>えようとした<ruby>白<rt>しろ</rt></ruby>うさぎは、<ruby>最後<rt>さいご</rt></ruby>の1<ruby>匹<rt>ぴき</rt></ruby>で<ruby>嘘<rt>うそ</rt></ruby>がばれて<ruby>毛皮<rt>けがわ</rt></ruby>を<ruby>剥<rt>は</rt></ruby>がされてしまいます。そこへ<ruby>通<rt>とお</rt></ruby>りかかった<ruby>心優<rt>こころやさ</rt></ruby>しい<ruby>大国主命<rt>おおくにぬしのみこと</rt></ruby>が<ruby>真水<rt>まみず</rt></ruby>で<ruby>体<rt>からだ</rt></ruby>を<ruby>洗<rt>あら</rt></ruby>い<ruby>治<rt>なお</rt></ruby>してあげたことで、うさぎは<ruby>深<rt>ふか</rt></ruby>く<ruby>反省<rt>はんせい</rt></ruby>しました。",
    "A white hare tricked sharks to cross the sea, got caught, and was healed by a compassionate deity, learning the value of honesty.",
    [{ word: "騙す（だます）", meaning: "To trick" }, { word: "反省する（はんせいする）", meaning: "To reflect on mistakes" }],
    ["<ruby>島根県<rt>しまねけん</rt></ruby>の<ruby>出雲大社<rt>いずもたいしゃ</rt></ruby>が「<ruby>縁結<rt>えんむす</rt></ruby>びの<ruby>神様<rt>かみさま</rt></ruby>」として<ruby>有名<rt>ゆうめい</rt></ruby>なことを<ruby>知<rt>し</rt></ruby>っていますか？"],
    ["Did you know Izumo Taisha Shrine is famous as the shrine of good relationships?"],
    "日本神話や出雲大社の文化について紹介してあげましょう。",
    "Introduce Japanese mythology and Izumo Taisha Shrine."
  ),
  makeItem("s-09", "story", "上級", "Advanced", "昔話 09",
    "ぶんぶく茶釜（恩を忘れず人を楽しませるタヌキ）",
    "ぶんぶく<ruby>茶釜<rt>ちゃがま</rt></ruby>（<ruby>恩<rt>おん</rt></ruby>を<ruby>忘<rt>わす</rt></ruby>れず<ruby>人<rt>ひと</rt></ruby>を<ruby>楽<rt>たの</rt></ruby>しませるタヌキ）",
    "Bunbuku Chagama (The Grateful Teakettle Tanuki)",
    "助けてくれた男に恩返しするため、茶釜に化けて綱渡りを披露するタヌキの物語。",
    "A grateful tanuki transforms into a teakettle to perform tightrope acts for his rescuer.",
    "<ruby>罠<rt>わな</rt></ruby>から<ruby>助<rt>たす</rt></ruby>けてくれた<ruby>古道具屋<rt>ふるどうぐや</rt></ruby>の<ruby>男<rt>おとこ</rt></ruby>に<ruby>恩返<rt>おんがえ</rt></ruby>しをするため、タヌキは<ruby>茶釜<rt>ちゃがま</rt></ruby>に<ruby>化<rt>ば</rt></ruby>けて<ruby>綱渡<rt>つなわた</rt></ruby>りの<ruby>芸<rt>げい</rt></ruby>を<ruby>披露<rt>ひろう</rt></ruby>し、お<ruby>店<rt>みせ</rt></ruby>は<ruby>大繁盛<rt>だいはんじょう</rt></ruby>しました。お金が<ruby>貯<rt>た</rt></ruby>まった<ruby>男<rt>おとこ</rt></ruby>はタヌキを<ruby>自由<rt>じゆう</rt></ruby>にしてあげましたが、タヌキはその後も<ruby>男<rt>おとこ</rt></ruby>のもとで<ruby>幸<rt>しあわ</rt></ruby>せに<ruby>暮<rt>く</rt></ruby>らしました。",
    "To repay a shop owner who saved him, a tanuki turned into a teakettle and performed tightrope acts, bringing prosperity.",
    [{ word: "化ける（ばける）", meaning: "To transform" }, { word: "大繁盛（だいはんじょう）", meaning: "Booming business" }],
    ["<ruby>日本<rt>にほん</rt></ruby>の<ruby>居酒屋<rt>いざかや</rt></ruby>やお<ruby>店<rt>みせ</rt></ruby>の<ruby>前<rt>まえ</rt></ruby>にある「タヌキの<ruby>置物<rt>おきもの</rt></ruby>」を<ruby>見<rt>み</rt></ruby>たことはありますか？"],
    ["Have you seen the ceramic Tanuki statues outside Japanese shops?"],
    "信楽焼のタヌキの縁起物（八相縁起）の意味を教えてあげると喜ばれます。",
    "Explain the lucky meanings behind Shigaraki Tanuki statues."
  ),
  makeItem("s-10", "story", "上級", "Advanced", "昔話 10",
    "三年寝太郎（じっくり考え、いざという時に行動する知恵）",
    "<ruby>三年寝太郎<rt>さんねんねたろう</rt></ruby>（じっくり<ruby>考<rt>かんが</rt></ruby>え、いざという<ruby>時<rt>とき</rt></ruby>に<ruby>行動<rt>こうどう</rt></ruby>する<ruby>知恵<rt>ちえ</rt></ruby>）",
    "Three-Year Netaro (Deep Thinking & Decisive Action)",
    "3年間寝てばかり見えた若者が、水不足の村を救う大事業を成し遂げる物語。",
    "A young man who slept for three years rises to save his drought-stricken village.",
    "3<ruby>年間<rt>ねんかん</rt></ruby>ずっと<ruby>寝<rt>ね</rt></ruby>てばかりで<ruby>怠<rt>なま</rt></ruby>け<ruby>者<rt>もの</rt></ruby>だと<ruby>思<rt>おも</rt></ruby>われていた<ruby>若者<rt>わかもの</rt></ruby>「<ruby>寝太郎<rt>ねたろう</rt></ruby>」は、<ruby>実<rt>じつ</rt></ruby>は<ruby>水不足<rt>みずぶそく</rt></ruby>で<ruby>苦<rt>くる</rt></ruby>しむ<ruby>村<rt>むら</rt></ruby>を<ruby>救<rt>すく</rt></ruby>う<ruby>方法<rt>ほうほう</rt></ruby>を<ruby>寝<rt>ね</rt></ruby>ながら<ruby>真剣<rt>しんけん</rt></ruby>に<ruby>考<rt>かんが</rt></ruby>えていました。3<ruby>年後<rt>ねんご</rt></ruby>に<ruby>起<rt>お</rt></ruby>き<ruby>上<rt>あ</rt></ruby>がった<ruby>彼<rt>かれ</rt></ruby>は、<ruby>巨大<rt>きょだい</rt></ruby>な<ruby>岩<rt>いわ</rt></ruby>を<ruby>動<rt>うご</rt></ruby>かして<ruby>川<rt>かわ</rt></ruby>の<ruby>水<rt>みず</rt></ruby>を<ruby>引<rt>ひ</rt></ruby>き、<ruby>村<rt>むら</rt></ruby>の<ruby>田<rt>た</rt></ruby>んぼを<ruby>豊<rt>ゆた</rt></ruby>かに<ruby>蘇<rt>よみがえ</rt></ruby>らせました。",
    "Thought to be lazy for sleeping three years, Netaro was planning how to irrigate his drought-stricken village and succeeded.",
    [{ word: "水不足（みずぶそく）", meaning: "Water shortage" }, { word: "蘇らせる（よみがえらせる）", meaning: "To revive" }],
    ["じっくり<ruby>準備<rt>じゅんび</rt></ruby>してから<ruby>大<rt>おお</rt></ruby>きく<ruby>行動<rt>こうどう</rt></ruby>することの<ruby>大切<rt>たいせつ</rt></ruby>さについて<ruby>話<rt>はな</rt></ruby>し<ruby>合<rt>あ</rt></ruby>いましょう！"],
    ["Discuss the value of careful preparation before taking bold action!"],
    "山口県宇部市の実在の治水事業がモデルになった物語です。",
    "Based on a real historical irrigation project in Yamaguchi Prefecture."
  ),

  // 3. ニュース記事（10記事）
  makeItem("n-01", "news", "中級", "Intermediate", "2026/11/29 号",
    "日本のキャッシュレス決済が急拡大、現金派のシニア世代も変化",
    "<ruby>日本<rt>にほん</rt></ruby>のキャッシュレス<ruby>決済<rt>けっさい</rt></ruby>が<ruby>急拡大<rt>きゅうかくだい</rt></ruby>、<ruby>現金派<rt>げんきんは</rt></ruby>のシニア<ruby>世代<rt>せだい</rt></ruby>も<ruby>変化<rt>へんか</rt></ruby>",
    "Cashless Payments Surge in Japan, Even Among Seniors",
    "スマホ決済や交通系ICカードが普及する一方、災害時の停電に備え現金を持つ知恵も。",
    "Smartphone payments surge among seniors, while small cash is kept for disaster outages.",
    "<ruby>日本<rt>にほん</rt></ruby>のスーパーやコンビニでは、スマートフォンをかざして<ruby>支払<rt>しはら</rt></ruby>うキャッシュレス<ruby>決済<rt>けっさい</rt></ruby>が<ruby>当<rt>あ</rt></ruby>たり<ruby>前<rt>まえ</rt></ruby>になりました。60<ruby>代<rt>だい</rt></ruby>・70<ruby>代<rt>だい</rt></ruby>のシニア<ruby>世代<rt>せだい</rt></ruby>もポイント<ruby>還元<rt>かんげん</rt></ruby>を<ruby>楽<rt>たの</rt></ruby>しんで<ruby>利用<rt>りよう</rt></ruby>する<ruby>人<rt>ひと</rt></ruby>が<ruby>増<rt>ふ</rt></ruby>えています。<ruby>一方<rt>いっぽう</rt></ruby>で、<ruby>災害時<rt>さいがいじ</rt></ruby>の<ruby>停電<rt>ていでん</rt></ruby>に<ruby>備<rt>そな</rt></ruby>えて<ruby>少額<rt>しょうがく</rt></ruby>の<ruby>現金<rt>げんきん</rt></ruby>を<ruby>持<rt>も</rt></ruby>ち<ruby>歩<rt>ある</rt></ruby>く<ruby>知恵<rt>ちえ</rt></ruby>も<ruby>大切<rt>たいせつ</rt></ruby>にされています。",
    "Cashless payments have become commonplace in Japan, even among seniors, though carrying small cash for power outages remains valued.",
    [{ word: "急拡大（きゅうかくだい）", meaning: "Rapid surge" }, { word: "停電に備える（ていでんにそなえる）", meaning: "Prepare for power outages" }],
    ["あなたの<ruby>国<rt>くに</rt></ruby>では<ruby>現金<rt>げんきん</rt></ruby>とキャッシュレスのどちらが<ruby>主流<rt>しゅりゅう</rt></ruby>ですか？"],
    ["Which is more common in your country: cash or cashless payments?"],
    "先生の普段の支払い方法やSuicaなどのエピソードを交えて話しましょう。",
    "Share your personal experience with cashless payments or transit IC cards."
  ),
  makeItem("n-02", "news", "中級", "Intermediate", "2026/11/22 号",
    "日本の新幹線が開業60周年超、世界に誇る定時運行と「7分間の清掃」",
    "<ruby>日本<rt>にほん</rt></ruby>の<ruby>新幹線<rt>しんかんせん</rt></ruby>が<ruby>開業<rt>かいぎょう</rt></ruby>60<ruby>周年超<rt>しゅうねんちょう</rt></ruby>、<ruby>定時運行<rt>ていじうんこう</rt></ruby>と「7<ruby>分間<rt>ふんかん</rt></ruby>の<ruby>清掃<rt>せいそう</rt></ruby>」",
    "Japan's Shinkansen Celebrates Over 60 Years & 7-Minute Cleaning",
    "平均遅延1分未満の正確さと、東京駅での7分間清掃チームワークが世界で話題に。",
    "Average delay under 1 minute and 7-minute turnaround cleaning admired worldwide.",
    "<ruby>日本<rt>にほん</rt></ruby>の<ruby>新幹線<rt>しんかんせん</rt></ruby>は<ruby>年間<rt>ねんかん</rt></ruby>を<ruby>通<rt>つう</rt></ruby>じた<ruby>平均遅延時間<rt>へいきんちえんじかん</rt></ruby>が1<ruby>分未満<rt>ふんみまん</rt></ruby>という<ruby>正確<rt>せいかく</rt></ruby>さを<ruby>誇<rt>ほこ</rt></ruby>ります。また、<ruby>東京駅<rt>とうきょうえき</rt></ruby>での<ruby>折<rt>お</rt></ruby>り<ruby>返<rt>かえ</rt></ruby>し<ruby>時間<rt>じかん</rt></ruby>に<ruby>専門<rt>せんもん</rt></ruby>スタッフがわずか7<ruby>分間<rt>ふんかん</rt></ruby>で<ruby>全車両<rt>ぜんしゃりょう</rt></ruby>を<ruby>清掃<rt>せいそう</rt></ruby>する「7<ruby>分間<rt>ふんかん</rt></ruby>の<ruby>奇跡<rt>きせき</rt></ruby>」は<ruby>海外<rt>かいがい</rt></ruby>の<ruby>大学<rt>だいがく</rt></ruby>でも<ruby>研究<rt>けんきゅう</rt></ruby>されています。",
    "Japan's Shinkansen averages less than a 1-minute delay, and its 7-minute turnaround cleaning is studied globally.",
    [{ word: "定時運行（ていじうんこう）", meaning: "Punctual operation" }, { word: "駅弁（えきべん）", meaning: "Station boxed lunch" }],
    ["<ruby>新幹線<rt>しんかんせん</rt></ruby>に<ruby>乗<rt>の</rt></ruby>ったことはありますか？<ruby>車窓<rt>しゃそう</rt></ruby>からの<ruby>富士山<rt>ふじさん</rt></ruby>や<ruby>駅弁<rt>えきべん</rt></ruby>について<ruby>話<rt>はな</rt></ruby>しましょう！"],
    ["Have you ridden the Shinkansen? Talk about Mt. Fuji views and Ekiben lunches!"],
    "先生の出張や旅行での新幹線の思い出を話してあげましょう。",
    "Share your memories of Shinkansen trips and favorite station lunches."
  ),
  makeItem("n-03", "news", "初級", "Beginner", "2026/11/15 号",
    "日本の「和食」と発酵食品が世界で人気、味噌や納豆に注目",
    "<ruby>日本<rt>にほん</rt></ruby>の「<ruby>和食<rt>わしょく</rt></ruby>」と<ruby>発酵食品<rt>はっこうしょくひん</rt></ruby>が<ruby>世界<rt>せかい</rt></ruby>で<ruby>人気<rt>にんき</rt></ruby>",
    "Japanese Washoku & Fermented Foods Gain Global Popularity",
    "ユネスコ無形文化遺産の和食。健康食として味噌・醤油・納豆に熱い視線。",
    "UNESCO-recognized Washoku and fermented foods like miso and natto boom globally.",
    "ユネスコ<ruby>無形文化遺産<rt>むけいぶんかいさん</rt></ruby>に<ruby>登録<rt>とうろく</rt></ruby>されている「<ruby>和食<rt>わしょく</rt></ruby>」の<ruby>中<rt>なか</rt></ruby>でも、<ruby>味噌<rt>みそ</rt></ruby>・<ruby>醤油<rt>しょうゆ</rt></ruby>・<ruby>納豆<rt>なっとう</rt></ruby>・<ruby>甘酒<rt>あまざけ</rt></ruby>などの<ruby>発酵食品<rt>はっこうしょくひん</rt></ruby>が<ruby>健康志向<rt>けんこうしこう</rt></ruby>の<ruby>海外旅行者<rt>かいがいりょこうしゃ</rt></ruby>に<ruby>大人気<rt>だいにんき</rt></ruby>です。",
    "Japanese fermented foods such as miso, soy sauce, and natto are hugely popular among health-conscious travelers.",
    [{ word: "発酵食品（はっこうしょくひん）", meaning: "Fermented foods" }, { word: "健康志向（けんこうしこう）", meaning: "Health-conscious" }],
    ["<ruby>一番<rt>いちばん</rt></ruby><ruby>好<rt>す</rt></ruby>きな<ruby>日本食<rt>にほんしょく</rt></ruby>は<ruby>何<rt>なん</rt></ruby>ですか？<ruby>納豆<rt>なっとう</rt></ruby>や<ruby>味噌汁<rt>みそしる</rt></ruby>は<ruby>食<rt>た</rt></ruby>べたことがありますか？"],
    ["What is your favorite Japanese food? Have you tried miso soup or natto?"],
    "先生の得意な家庭料理や美味しいお味噌汁の具材について話しましょう。",
    "Share your favorite home-cooked Japanese dishes."
  ),
  makeItem("n-04", "news", "初級", "Beginner", "2026/11/08 号",
    "日本の四季を楽しむ「お花見」と「紅葉狩り」、外国人観光客にも定着",
    "<ruby>日本<rt>にほん</rt></ruby>の<ruby>四季<rt>しき</rt></ruby>を<ruby>楽<rt>たの</rt></ruby>しむ「お<ruby>花見<rt>はなみ</rt></ruby>」と「<ruby>紅葉狩<rt>もみじが</rt></ruby>り」",
    "Enjoying Japan's Four Seasons: Cherry Blossoms & Autumn Leaves",
    "春の桜と秋の紅葉。季節の移ろいを愛でる日本ならではの自然文化。",
    "Spring cherry blossoms and autumn foliage celebrate Japan's four distinct seasons.",
    "<ruby>日本<rt>にほん</rt></ruby>には<ruby>春<rt>はる</rt></ruby>・<ruby>夏<rt>なつ</rt></ruby>・<ruby>秋<rt>あき</rt></ruby>・<ruby>冬<rt>ふゆ</rt></ruby>の<ruby>美<rt>うつく</rt></ruby>しい<ruby>四季<rt>しき</rt></ruby>があり、<ruby>春<rt>はる</rt></ruby>の<ruby>桜<rt>さくら</rt></ruby>を<ruby>愛<rt>め</rt></ruby>でる「お<ruby>花見<rt>はなみ</rt></ruby>」や、<ruby>秋<rt>あき</rt></ruby>の<ruby>紅葉<rt>こうよう</rt></ruby>を<ruby>楽<rt>たの</rt></ruby>しむ「<ruby>紅葉狩<rt>もみじが</rt></ruby>り」は<ruby>日本<rt>にほん</rt></ruby>の<ruby>大切<rt>たいせつ</rt></ruby>な<ruby>文化<rt>ぶんか</rt></ruby>です。",
    "Spring Ohanami and autumn Momijigari celebrate Japan's four seasons alongside seasonal Wagashi sweets.",
    [{ word: "四季（しき）", meaning: "Four seasons" }, { word: "和菓子（わがし）", meaning: "Traditional Japanese sweets" }],
    ["<ruby>日本<rt>にほん</rt></ruby>の4つの<ruby>季節<rt>きせつ</rt></ruby>の<ruby>中<rt>なか</rt></ruby>で、どの<ruby>季節<rt>きせつ</rt></ruby>が<ruby>一番<rt>いちばん</rt></ruby><ruby>好<rt>す</rt></ruby>きですか？"],
    ["Which of Japan's four seasons do you like best?"],
    "先生のお気に入りの花見スポットや季節の行事を話しましょう。",
    "Recommend your favorite cherry blossom or autumn foliage spots."
  ),
  makeItem("n-05", "news", "中級", "Intermediate", "2026/11/01 号",
    "日本のコンビニエンスストアが進化、行政サービスから焼きたてパンまで",
    "<ruby>日本<rt>にほん</rt></ruby>のコンビニが<ruby>進化<rt>しんか</rt></ruby>、<ruby>行政<rt>ぎょうせい</rt></ruby>サービスから<ruby>焼<rt>や</rt></ruby>きたてパンまで",
    "Japanese Convenience Stores Evolve Beyond Shopping",
    "24時間営業の買い物だけでなく、住民票発行や宅配便など生活インフラに進化。",
    "Konbini serve as community infrastructure with official certificates and parcel services.",
    "<ruby>日本<rt>にほん</rt></ruby>のコンビニはお<ruby>弁当<rt>べんとう</rt></ruby>だけでなく、<ruby>住民票<rt>じゅうみんひょう</rt></ruby>の<ruby>発行<rt>はっこう</rt></ruby>や<ruby>宅配便<rt>たくはいびん</rt></ruby>など、<ruby>地域<rt>ちいき</rt></ruby>の<ruby>生活<rt>せいかつ</rt></ruby>インフラになっています。",
    "Japanese convenience stores offer bentos, official certificates, parcel shipping, and bill payments.",
    [{ word: "欠かせない（かかせない）", meaning: "Indispensable" }, { word: "宅配便（たくはいびん）", meaning: "Parcel delivery" }],
    ["<ruby>日本<rt>にほん</rt></ruby>のコンビニで<ruby>一番<rt>いちばん</rt></ruby>よく<ruby>買<rt>か</rt></ruby>う<ruby>商品<rt>しょうひん</rt></ruby>や<ruby>便利<rt>べんり</rt></ruby>だと<ruby>思<rt>おも</rt></ruby>ったサービスは<ruby>何<rt>なん</rt></ruby>ですか？"],
    ["What is your favorite item or service at Japanese convenience stores?"],
    "コンビニのスイーツやコーヒーのクオリティの高さについて盛り上がりましょう。",
    "Chat about popular konbini sweets and freshly brewed coffee."
  ),
  makeItem("n-06", "news", "中級", "Intermediate", "2026/10/25 号",
    "地方の「古民家ホテル」や「温泉街」が外国人旅行者に大注目",
    "<ruby>地方<rt>ちほう</rt></ruby>の「<ruby>古民家<rt>こみんか</rt></ruby>ホテル」や「<ruby>温泉街<rt>おんせんがい</rt></ruby>」が<ruby>大注目<rt>だいちゅうもく</rt></ruby>",
    "Traditional Kominka Hotels & Hot Spring Towns Attract Visitors",
    "築100年以上の古民家を改装した宿や、浴衣で歩ける温泉街での暮らし体験。",
    "Renovated 100-year-old houses and yukata-friendly hot spring towns gain popularity.",
    "<ruby>築<rt>ちく</rt></ruby>100<ruby>年以上<rt>ねんいじょう</rt></ruby>の<ruby>古民家<rt>こみんか</rt></ruby>を<ruby>改装<rt>かいそう</rt></ruby>した<ruby>宿<rt>やど</rt></ruby>や、<ruby>浴衣<rt>ゆかた</rt></ruby>で<ruby>歩<rt>ある</rt></ruby>ける<ruby>温泉街<rt>おんせんがい</rt></ruby>に<ruby>滞在<rt>たいざい</rt></ruby>する<ruby>旅<rt>たび</rt></ruby>が<ruby>人気<rt>にんき</rt></ruby>です。",
    "Staying in renovated 100-year-old traditional houses and hot spring towns is booming.",
    [{ word: "古民家（こみんか）", meaning: "Traditional old house" }, { word: "滞在する（たいざいする）", meaning: "To stay" }],
    ["<ruby>行<rt>い</rt></ruby>ってみたい<ruby>日本<rt>にほん</rt></ruby>の<ruby>温泉地<rt>おんせんち</rt></ruby>や<ruby>田舎<rt>いなか</rt></ruby>の<ruby>風景<rt>ふうけい</rt></ruby>はありますか？"],
    ["Which Japanese hot spring town or countryside area would you like to visit?"],
    "先生のおすすめの温泉地や日本建築の魅力についてお話しください。",
    "Share your favorite hot spring resorts and Japanese architecture."
  ),
  makeItem("n-07", "news", "上級", "Advanced", "2026/10/18 号",
    "日本の介護・医療現場で「見守りロボット」やAI技術の導入が進む",
    "<ruby>日本<rt>にほん</rt></ruby>の<ruby>介護<rt>かいご</rt></ruby>・<ruby>医療現場<rt>いりょうげんば</rt></ruby>で「<ruby>見守<rt>みまも</rt></ruby>りロボット」やAI<ruby>導入<rt>どうにゅう</rt></ruby>",
    "Care Robots and AI Technologies Expand in Japanese Healthcare",
    "少子高齢化社会を支える会話ロボットやセンサー技術と、人の温かさの融合。",
    "Companion robots and AI sensors support aging Japan alongside human warmth.",
    "<ruby>少子高齢化<rt>しょうしこうれいか</rt></ruby>が<ruby>進<rt>すす</rt></ruby>む<ruby>日本<rt>にほん</rt></ruby>では、<ruby>高齢者<rt>こうれいしゃ</rt></ruby>をサポートする<ruby>会話<rt>かいわ</rt></ruby>ロボットやAI<ruby>技術<rt>ぎじゅつ</rt></ruby>の<ruby>活用<rt>かつよう</rt></ruby>が<ruby>広<rt>ひろ</rt></ruby>がっています。",
    "Companion robots and AI monitoring sensors support Japan's aging society.",
    [{ word: "少子高齢化（しょうしこうれいか）", meaning: "Aging population" }, { word: "見守り（みまもり）", meaning: "Safety monitoring" }],
    ["AIやロボットが<ruby>人間<rt>にんげん</rt></ruby>の<ruby>生活<rt>せいかつ</rt></ruby>をサポートする<ruby>未来<rt>みらい</rt></ruby>についてどう<ruby>思<rt>おも</rt></ruby>いますか？"],
    ["What do you think about AI and robots supporting daily life?"],
    "技術革新への期待と、人間同士の対話の大切さについて議論しましょう。",
    "Discuss balancing technology with irreplaceable human connection."
  ),
  makeItem("n-08", "news", "中級", "Intermediate", "2026/10/11 号",
    "日本の「防災の知恵」と非常用持ち出し袋、学校や地域で訓練を徹底",
    "<ruby>日本<rt>にほん</rt></ruby>の「<ruby>防災<rt>ぼうさい</rt></ruby>の<ruby>知恵<rt>ちえ</rt></ruby>」と<ruby>非常用持<rt>ひじょうようも</rt></ruby>ち<ruby>出<rt>だ</rt></ruby>し<ruby>袋<rt>ぶくろ</rt></ruby>",
    "Japan's Disaster Preparedness Wisdom & Community Drills",
    "ローリングストック法や地域の防災訓練、外国人向け多言語防災アプリの普及。",
    "Rolling-stock food storage, drills, and multilingual disaster apps protect residents.",
    "<ruby>地震<rt>じしん</rt></ruby>や<ruby>台風<rt>たいふう</rt></ruby>が<ruby>多<rt>おお</rt></ruby>い<ruby>日本<rt>にほん</rt></ruby>では、<ruby>非常食<rt>ひじょうしょく</rt></ruby>を<ruby>備蓄<rt>びちく</rt></ruby>する「ローリングストック<ruby>法<rt>ほう</rt></ruby>」や<ruby>防災訓練<rt>ぼうさいくんれん</rt></ruby>が<ruby>定着<rt>ていちゃく</rt></ruby>しています。",
    "Rolling-stock food storage and community evacuation drills are routine in Japan.",
    [{ word: "備蓄する（びちくする）", meaning: "To stockpile" }, { word: "避難訓練（ひなんくんれん）", meaning: "Evacuation drill" }],
    ["<ruby>日本<rt>にほん</rt></ruby>で<ruby>地震<rt>じしん</rt></ruby>を<ruby>経験<rt>けいけん</rt></ruby>したことはありますか？<ruby>避難場所<rt>ひなんばしょ</rt></ruby>を<ruby>確認<rt>かくにん</rt></ruby>していますか？"],
    ["Have you experienced an earthquake in Japan? Do you know your evacuation site?"],
    "日本に住む留学生やご家族にとって大切な防災知識を優しく伝えてあげてください。",
    "Share practical disaster preparedness tips for residents in Japan."
  ),
  makeItem("n-09", "news", "初級", "Beginner", "2026/10/04 号",
    "日本のアニメ・漫画が世界の日本語学習のきっかけNo.1に",
    "<ruby>日本<rt>にほん</rt></ruby>のアニメ・<ruby>漫画<rt>まんが</rt></ruby>が<ruby>日本語学習<rt>にほんごがくしゅう</rt></ruby>のきっかけNo.1に",
    "Japanese Anime & Manga Ranked #1 Motivation for Learning Japanese",
    "好きな作品のセリフを日本語のまま理解したいという若者が世界中で急増。",
    "Young learners worldwide study Japanese to enjoy anime and manga in the original language.",
    "<ruby>海外<rt>かいがい</rt></ruby>で<ruby>日本語<rt>にほんご</rt></ruby>を<ruby>学<rt>まな</rt></ruby>び<ruby>始<rt>はじ</rt></ruby>めた<ruby>理由<rt>りゆう</rt></ruby>の<ruby>第<rt>だい</rt></ruby>1<ruby>位<rt>い</rt></ruby>は「アニメ・<ruby>漫画<rt>まんが</rt></ruby>・ゲームが<ruby>好<rt>す</rt></ruby>きだから」でした。",
    "Loving anime, manga, and games is the #1 reason people worldwide start studying Japanese.",
    [{ word: "きっかけ", meaning: "Motivation / trigger" }, { word: "セリフ", meaning: "Lines / dialogue" }],
    ["<ruby>一番<rt>いちばん</rt></ruby><ruby>好<rt>す</rt></ruby>きな<ruby>日本<rt>にほん</rt></ruby>のアニメや<ruby>漫画<rt>まんが</rt></ruby>は<ruby>何<rt>なん</rt></ruby>ですか？"],
    ["What is your favorite Japanese anime or manga?"],
    "生徒さんの好きな作品について質問し、アニメ言葉と日常会話の違いを教えてあげましょう。",
    "Ask about their favorite anime and explain everyday vs. anime Japanese."
  ),
  makeItem("n-10", "news", "上級", "Advanced", "2026/09/27 号",
    "日本企業で外国人材の採用が過去最多、ビジネス敬語と商習慣の理解が鍵に",
    "<ruby>日本企業<rt>にほんきぎょう</rt></ruby>で<ruby>外国人材<rt>がいこくじんざい</rt></ruby>の<ruby>採用<rt>さいよう</rt></ruby>が<ruby>過去最多<rt>かこさいた</rt></ruby>",
    "Foreign Talent Hiring Hits Record High in Japanese Companies",
    "専門スキルに加え、報連相やビジネス敬語を身につけた人材が高く評価。",
    "Candidates who master Ho-Ren-So and business keigo are highly valued in Japan.",
    "<ruby>日本<rt>にほん</rt></ruby>の<ruby>企業<rt>きぎょう</rt></ruby>で<ruby>働<rt>はたら</rt></ruby>く<ruby>外国人労働者数<rt>がいこくじんろうどうしゃすう</rt></ruby>が<ruby>過去最多<rt>かこさいた</rt></ruby>を<ruby>更新<rt>こうしん</rt></ruby>し、<ruby>報連相<rt>ほうれんそう</rt></ruby>や<ruby>丁寧<rt>ていねい</rt></ruby>なビジネス<ruby>敬語<rt>けいご</rt></ruby>が<ruby>高<rt>たか</rt></ruby>く<ruby>評価<rt>ひょうか</rt></ruby>されています。",
    "Foreign workers in Japan reached a record high, with Ho-Ren-So and keigo highly valued.",
    [{ word: "報連相（ほうれんそう）", meaning: "Report, communicate, consult" }, { word: "商習慣（しょうしゅうかん）", meaning: "Business customs" }],
    ["<ruby>日本<rt>にほん</rt></ruby>の<ruby>会社文化<rt>かいしゃぶんか</rt></ruby>（<ruby>報連相<rt>ほうれんそう</rt></ruby>・チームワーク）について<ruby>興味<rt>きょうみ</rt></ruby>や<ruby>疑問<rt>ぎもん</rt></ruby>はありますか？"],
    ["Do you have questions about Japanese corporate culture?"],
    "シニア講師の長年の会社員経験を最も活かせるテーマです！",
    "Draw on your own corporate career to share workplace insights!"
  ),

  // 4. ビジネス日本語・面接対策（10記事）
  makeItem("b-01", "business", "中級", "Intermediate", "Business 01",
    "就職面接で好印象を与える「自己PR」と「志望動機」の伝え方",
    "<ruby>就職面接<rt>しゅうしょくめんせつ</rt></ruby>で<ruby>好印象<rt>こういんしょう</rt></ruby>を<ruby>与<rt>あた</rt></ruby>える「<ruby>自己<rt>じこ</rt></ruby>PR」と「<ruby>志望動機<rt>しぼうどうき</rt></ruby>」",
    "Job Interview Mastery: Self-PR & Motivation",
    "結論ファーストで強みとエピソードを論理的に伝える日本式面接の基本。",
    "State your conclusion first and back it up with concrete experiences.",
    "<ruby>結論<rt>けつろん</rt></ruby>ファーストで<ruby>話<rt>はな</rt></ruby>すのが<ruby>日本企業<rt>にほんきぎょう</rt></ruby>の<ruby>面接<rt>めんせつ</rt></ruby>の<ruby>鉄則<rt>てっそく</rt></ruby>です。\n<ruby>例<rt>れい</rt></ruby>：「<ruby>私<rt>わたし</rt></ruby>の<ruby>強<rt>つよ</rt></ruby>みは<ruby>粘<rt>ねば</rt></ruby>り<ruby>強<rt>づよ</rt></ruby>さです。<ruby>御社<rt>おんしゃ</rt></ruby>でもこの<ruby>強<rt>つよ</rt></ruby>みを<ruby>活<rt>いか</rt></ruby>かして<ruby>貢献<rt>こうけん</rt></ruby>したいです。」",
    "State your conclusion first: 'My strength is perseverance. I would love to contribute to your company.'",
    [{ word: "御社（おんしゃ）", meaning: "Your company (spoken)" }, { word: "貢献する（こうけんする）", meaning: "To contribute" }],
    ["<ruby>先生<rt>せんせい</rt></ruby>を<ruby>面接官<rt>めんせつかん</rt></ruby>に<ruby>見立<rt>みた</rt></ruby>てて、1<ruby>分間<rt>ふんかん</rt></ruby>の<ruby>自己<rt>じこ</rt></ruby>PR<ruby>模擬面接<rt>もぎめんせつ</rt></ruby>をやってみましょう！"],
    ["Do a 1-minute mock interview with the teacher!"],
    "元管理職・元人事の視点から、話し方や結論の伝え方をフィードバックしてあげてください。",
    "Give constructive feedback on clarity and structure."
  ),
  makeItem("b-02", "business", "上級", "Advanced", "Business 02",
    "間違えやすい「尊敬語」と「謙譲語」をスッキリ使い分けよう",
    "<ruby>間違<rt>まちが</rt></ruby>えやすい「<ruby>尊敬語<rt>そんけいご</rt></ruby>」と「<ruby>謙譲語<rt>けんじょうご</rt></ruby>」の<ruby>使<rt>つか</rt></ruby>い<ruby>分<rt>わ</rt></ruby>け",
    "Mastering Honorific (Sonkeigo) vs. Humble (Kenjougo) Expressions",
    "相手の行動を高める表現と、自分の行動をへりくだる表現の整理。",
    "Elevate others' actions (Sonkeigo) and humble your own (Kenjougo).",
    "<ruby>相手<rt>あいて</rt></ruby>の<ruby>行動<rt>こうどう</rt></ruby>（<ruby>尊敬語<rt>そんけいご</rt></ruby>）：いらっしゃる・おっしゃる・ご<ruby>覧<rt>らん</rt></ruby>になる\n<ruby>自分<rt>じぶん</rt></ruby>の<ruby>行動<rt>こうどう</rt></ruby>（<ruby>謙譲語<rt>けんじょうご</rt></ruby>）：<ruby>伺<rt>うかが</rt></ruby>う・<ruby>申<rt>もう</rt></ruby>し<ruby>上<rt>あ</rt></ruby>げる・<ruby>拝見<rt>はいけん</rt></ruby>する",
    "Sonkeigo: irassharu, ossharu / Kenjougo: ukagau, moushiageru, haiken suru.",
    [{ word: "拝見する（はいけんする）", meaning: "To humbly look at" }, { word: "伺う（うかがう）", meaning: "To humbly visit/ask" }],
    ["<ruby>取引先<rt>とりひきさき</rt></ruby>との<ruby>打<rt>う</rt></ruby>ち<ruby>合<rt>あ</rt></ruby>わせを<ruby>想定<rt>そうてい</rt></ruby>して<ruby>敬語<rt>けいご</rt></ruby>ロールプレイをしましょう！"],
    ["Roleplay a client meeting using proper keigo!"],
    "実際の職場でよく使うフレーズに絞って反復練習しましょう。",
    "Focus on practical workplace keigo phrases."
  ),
  makeItem("b-03", "business", "中級", "Intermediate", "Business 03",
    "日本の職場で信頼される「ビジネスメールとクッション言葉」",
    "「ビジネスメールとクッション<ruby>言葉<rt>ことば</rt></ruby>」の<ruby>書<rt>か</rt></ruby>き<ruby>方<rt>かた</rt></ruby>",
    "Business Email Etiquette & Softening Phrases",
    "「お手数をおかけしますが」「恐れ入りますが」など印象を和らげる表現。",
    "Use softening phrases to make requests polite and professional.",
    "「お<ruby>手数<rt>てすう</rt></ruby>をおかけしますが、〜」「<ruby>恐<rt>おそ</rt></ruby>れ<ruby>入<rt>い</rt></ruby>りますが、〜」「<ruby>差<rt>さ</rt></ruby>し<ruby>支<rt>つか</rt></ruby>えなければ、〜」\nこれらを<ruby>文頭<rt>ぶんとう</rt></ruby>につけるだけで、<ruby>依頼<rt>いらい</rt></ruby>や<ruby>断<rt>ことわ</rt></ruby>りの<ruby>印象<rt>いんしょう</rt></ruby>がぐっと<ruby>柔<rt>やわ</rt></ruby>らかくなります。",
    "'Otesuu o okake shimasu ga...' / 'Osoreirimasu ga...'",
    [{ word: "お手数をおかけしますが", meaning: "Sorry to trouble you, but..." }, { word: "恐れ入りますが", meaning: "Excuse me, but..." }],
    ["<ruby>上司<rt>じょうし</rt></ruby>や<ruby>取引先<rt>とりひきさき</rt></ruby>に<ruby>日程変更<rt>にっていへんこう</rt></ruby>をお<ruby>願<rt>ねが</rt></ruby>いするメール<ruby>文面<rt>ぶんめん</rt></ruby>を<ruby>一緒<rt>いっしょ</rt></ruby>に<ruby>作<rt>つく</rt></ruby>ってみましょう！"],
    ["Draft an email asking a client to reschedule using cushion phrases!"],
    "「お疲れ様です」「よろしくお願いいたします」の自然な使い方も教えてあげてください。",
    "Review standard greetings like 'Otsukaresama desu'."
  ),
  makeItem("b-04", "business", "初級", "Beginner", "Business 04",
    "日本の職場の基本挨拶「お疲れ様です・お先に失礼します」",
    "<ruby>職場<rt>しょくば</rt></ruby>の<ruby>基本挨拶<rt>きほんあいさつ</rt></ruby>「お<ruby>疲<rt>つか</rt></ruby>れ<ruby>様<rt>さま</rt></ruby>です・お<ruby>先<rt>さき</rt></ruby>に<ruby>失礼<rt>しつれい</rt></ruby>します」",
    "Essential Japanese Workplace Greetings",
    "出社から退社まで、職場の人間関係を円滑にする挨拶の使い分け。",
    "Master daily workplace greetings from arrival to leaving the office.",
    "<ruby>朝<rt>あさ</rt></ruby>：おはようございます ／ <ruby>日中<rt>にっちゅう</rt></ruby>・<ruby>退社時<rt>たいしゃじ</rt></ruby>：お<ruby>疲<rt>つか</rt></ruby>れ<ruby>様<rt>さま</rt></ruby>です\n<ruby>自分<rt>じぶん</rt></ruby>が<ruby>先<rt>さき</rt></ruby>に<ruby>帰<rt>かえ</rt></ruby>るとき：お<ruby>先<rt>さき</rt></ruby>に<ruby>失礼<rt>しつれい</rt></ruby>いたします。",
    "Morning: Ohayou gozaimasu / Daytime: Otsukaresama desu / Leaving: Osaki ni shitsurei itashimasu.",
    [{ word: "お疲れ様です", meaning: "Thank you for your hard work" }, { word: "お先に失礼します", meaning: "Excuse me for leaving ahead of you" }],
    ["<ruby>日本<rt>にほん</rt></ruby>のオフィスでの1<ruby>日<rt>にち</rt></ruby>の<ruby>流<rt>なが</rt></ruby>れに<ruby>沿<rt>そ</rt></ruby>って<ruby>挨拶<rt>あいさつ</rt></ruby>を<ruby>声<rt>こえ</rt></ruby>に<ruby>出<rt>だ</rt></ruby>して<ruby>練習<rt>れんしゅう</rt></ruby>しましょう！"],
    ["Practice workplace greetings throughout a typical workday!"],
    "「ご苦労様です」は目上の人には使わない点も教えてあげると親切です。",
    "Note that 'Gokurousama' is not used toward superiors."
  ),
  makeItem("b-05", "business", "中級", "Intermediate", "Business 05",
    "日本式「名刺交換」と席次（上座・下座）のマナー",
    "<ruby>日本式<rt>にほんしき</rt></ruby>「<ruby>名刺交換<rt>めいしこうかん</rt></ruby>」と<ruby>席次<rt>せきじ</rt></ruby>（<ruby>上座<rt>かみざ</rt></ruby>・<ruby>下座<rt>しもざ</rt></ruby>）のマナー",
    "Japanese Business Card Exchange & Seating Etiquette",
    "両手で名刺を受け取る作法と、会議室・エレベーター・タクシーの上座ルール。",
    "Proper two-handed business card exchange and seating hierarchy.",
    "<ruby>名刺<rt>めいし</rt></ruby>は<ruby>相手<rt>あいて</rt></ruby>のロゴや<ruby>文字<rt>もじ</rt></ruby>に<ruby>指<rt>ゆび</rt></ruby>がかからないよう<ruby>両手<rt>りょうて</rt></ruby>で<ruby>持<rt>も</rt></ruby>ち、「<ruby>頂戴<rt>ちょうだい</rt></ruby>いたします」と<ruby>言<rt>い</rt></ruby>って<ruby>受<rt>う</rt></ruby>け<ruby>取<rt>と</rt></ruby>ります。<ruby>会議室<rt>かいぎしつ</rt></ruby>では<ruby>入<rt>い</rt></ruby>り<ruby>口<rt>ぐち</rt></ruby>から<ruby>一番<rt>いちばん</rt></ruby><ruby>遠<rt>とお</rt></ruby>い<ruby>席<rt>せき</rt></ruby>が「<ruby>上座<rt>かみざ</rt></ruby>」です。",
    "Hold business cards with both hands and say 'Choudai itashimasu'. The seat furthest from the door is Kamiza.",
    [{ word: "頂戴いたします", meaning: "I humbly receive this" }, { word: "上座・下座（かみざ・しもざ）", meaning: "Seat of honor / lower seat" }],
    ["オンライン<ruby>画面越<rt>がめんご</rt></ruby>しに<ruby>名刺交換<rt>めいしこうかん</rt></ruby>のセリフを<ruby>練習<rt>れんしゅう</rt></ruby>してみましょう！"],
    ["Practice the business card exchange dialogue over video!"],
    "日本企業特有のビジネスマナーとして海外の方に非常に喜ばれるテーマです。",
    "A very popular cultural topic for international business learners."
  ),
  makeItem("b-06", "business", "中級", "Intermediate", "Business 06",
    "ビジネス電話応対の基本「いつもお世話になっております」",
    "ビジネス<ruby>電話応対<rt>でんわおうたい</rt></ruby>の<ruby>基本<rt>きほん</rt></ruby>フレーズ",
    "Business Phone Etiquette in Japan",
    "電話の受け方・取り次ぎ方・折り返し連絡の伝え方をマスターします。",
    "Learn how to answer, transfer, and take messages on business calls.",
    "「お<ruby>電話<rt>でんわ</rt></ruby>ありがとうございます。<ruby>株式会社<rt>かぶしきがいしゃ</rt></ruby>〇〇の△△でございます。」\n「あいにく<ruby>席<rt>せき</rt></ruby>を<ruby>外<rt>はず</rt></ruby>しておりまして、<ruby>戻<rt>もど</rt></ruby>り<ruby>次第<rt>しだい</rt></ruby><ruby>折<rt>お</rt></ruby>り<ruby>返<rt>かえ</rt></ruby>しお<ruby>電話<rt>でんわ</rt></ruby>いたします。」",
    "'Thank you for calling Company XX.' / 'He is away from his desk at the moment.'",
    [{ word: "席を外す（せきをはずす）", meaning: "To step away from one's desk" }, { word: "折り返し（おりかえし）", meaning: "Calling back" }],
    ["<ruby>先生<rt>せんせい</rt></ruby>と<ruby>生徒<rt>せいと</rt></ruby>で<ruby>電話<rt>でんわ</rt></ruby>の<ruby>受<rt>う</rt></ruby>け<ruby>答<rt>こた</rt></ruby>えロールプレイをやってみましょう！"],
    ["Roleplay answering a business phone call together!"],
    "電話は相手の顔が見えないため、少し高めの明るい声でゆっくり話すコツを伝えましょう。",
    "Advise speaking clearly and warmly since facial expressions aren't visible."
  ),
  makeItem("b-07", "business", "中級", "Intermediate", "Business 07",
    "仕事の要「報連相（報告・連絡・相談）」のタイミングと伝え方",
    "<ruby>仕事<rt>しごと</rt></ruby>の<ruby>要<rt>かなめ</rt></ruby>「<ruby>報連相<rt>ほうれんそう</rt></ruby>（<ruby>報告<rt>ほうこく</rt></ruby>・<ruby>連絡<rt>れんらく</rt></ruby>・<ruby>相談<rt>そうだん</rt></ruby>）」",
    "The Core of Japanese Teamwork: Ho-Ren-So",
    "トラブルや遅れが出そうな時ほど早めに相談する日本企業のコミュニケーション術。",
    "Communicate early when issues arise to build trust in Japanese teams.",
    "<ruby>悪<rt>わる</rt></ruby>い<ruby>報告<rt>ほうこく</rt></ruby>ほど<ruby>早<rt>はや</rt></ruby>く<ruby>伝<rt>つた</rt></ruby>えるのが<ruby>日本<rt>にほん</rt></ruby>の<ruby>職場<rt>しょくば</rt></ruby>の<ruby>鉄則<rt>てっそく</rt></ruby>です。\n「<ruby>部長<rt>ぶちょう</rt></ruby>、〇〇の<ruby>件<rt>けん</rt></ruby>でご<ruby>相談<rt>そうだん</rt></ruby>があるのですが、<ruby>今<rt>いま</rt></ruby>5<ruby>分<rt>ふん</rt></ruby>ほどお<ruby>時間<rt>じかん</rt></ruby>よろしいでしょうか？」",
    "'Manager, I'd like to consult you about XX. Do you have 5 minutes now?'",
    [{ word: "報連相（ほうれんそう）", meaning: "Report, communicate, consult" }, { word: "お時間よろしいでしょうか", meaning: "Do you have a moment?" }],
    ["<ruby>仕事<rt>しごと</rt></ruby>でミスや<ruby>遅<rt>おく</rt></ruby>れが<ruby>発生<rt>はっせい</rt></ruby>したとき、<ruby>上司<rt>じょうし</rt></ruby>にどう<ruby>切<rt>き</rt></ruby>り<ruby>出<rt>だ</rt></ruby>すか<ruby>練習<rt>れんしゅう</rt></ruby>しましょう！"],
    ["Practice how to approach a manager when a delay or mistake happens!"],
    "シニア講師の豊富なマネジメント経験から実体験を語ってあげてください。",
    "Share real management insights from your career."
  ),
  makeItem("b-08", "business", "上級", "Advanced", "Business 08",
    "日本の就職活動「エントリーシート（ES）と履歴書」の書き方",
    "<ruby>就職活動<rt>しゅうしょくかつどう</rt></ruby>「エントリーシートと<ruby>履歴書<rt>りれきしょ</rt></ruby>」の<ruby>書<rt>か</rt></ruby>き<ruby>方<rt>かた</rt></ruby>",
    "Writing Japanese Resumes (Rirekisho) & Entry Sheets",
    "「ガクチカ（学生時代に力を入れたこと）」の構成法と書き言葉のルール。",
    "How to structure 'Gakuchika' and formal written Japanese for job applications.",
    "<ruby>書<rt>か</rt></ruby>き<ruby>言葉<rt>ことば</rt></ruby>では「〜だ・である」<ruby>調<rt>ちょう</rt></ruby>や<ruby>丁寧<rt>ていねい</rt></ruby>な<ruby>文章表現<rt>ぶんしょうひょうげん</rt></ruby>を<ruby>使<rt>つか</rt></ruby>い、<ruby>課題<rt>かだい</rt></ruby> → <ruby>工夫<rt>くふう</rt></ruby>した<ruby>行動<rt>こうどう</rt></ruby> → <ruby>成果<rt>せいか</rt></ruby>の<ruby>順<rt>じゅん</rt></ruby>で<ruby>具体的<rt>ぐたいてき</rt></ruby>に<ruby>書<rt>か</rt></ruby>きます。",
    "Structure your essay clearly: Challenge → Action Taken → Measurable Result.",
    [{ word: "履歴書（りれきしょ）", meaning: "Resume / CV" }, { word: "長所・短所（ちょうしょ・たんしょ）", meaning: "Strengths & weaknesses" }],
    ["あなたの<ruby>学生時代<rt>がくせいじだい</rt></ruby>や<ruby>前職<rt>ぜんしょく</rt></ruby>で<ruby>一番<rt>いちばん</rt></ruby><ruby>頑張<rt>がんば</rt></ruby>ったエピソードを<ruby>日本語<rt>にほんご</rt></ruby>で<ruby>話<rt>はな</rt></ruby>してみましょう！"],
    ["Share your proudest achievement from school or work in Japanese!"],
    "留学生の就活支援は需要が非常に高い分野です。自信を持たせてあげましょう。",
    "Job-hunting support is in huge demand among international students."
  ),
  makeItem("b-09", "business", "上級", "Advanced", "Business 09",
    "会議での意見発表・賛成と反対の丁寧な伝え方",
    "<ruby>会議<rt>かいぎ</rt></ruby>での<ruby>意見発表<rt>いけんはっぴょう</rt></ruby>・<ruby>賛成<rt>さんせい</rt></ruby>と<ruby>反対<rt>はんたい</rt></ruby>の<ruby>伝<rt>つた</rt></ruby>え<ruby>方<rt>かた</rt></ruby>",
    "Expressing Agreement & Polite Disagreement in Meetings",
    "相手の意見を尊重しながら自分の提案を伝えるビジネスディスカッション表現。",
    "Respect others' views while presenting counter-proposals diplomatically.",
    "<ruby>賛成<rt>さんせい</rt></ruby>：「〇〇さんのおっしゃる<ruby>通<rt>とお</rt></ruby>りだと<ruby>思<rt>おも</rt></ruby>います。」\n<ruby>別案<rt>べつあん</rt></ruby>：「<ruby>一理<rt>いちり</rt></ruby>ありますが、コストの<ruby>観点<rt>かんてん</rt></ruby>からは<ruby>別<rt>べつ</rt></ruby>の<ruby>方法<rt>ほうほう</rt></ruby>も<ruby>検討<rt>けんとう</rt></ruby>すべきだと<ruby>考<rt>かんが</rt></ruby>えます。」",
    "Agree: 'I completely agree with you.' / Counter: 'From a cost perspective, we should also consider...'",
    [{ word: "おっしゃる通り", meaning: "Just as you say" }, { word: "検討する（けんとうする）", meaning: "To consider / examine" }],
    ["「リモートワークと<ruby>出社<rt>しゅっしゃ</rt></ruby>、どちらが<ruby>良<rt>よ</rt></ruby>いか？」をテーマにミニ<ruby>討論<rt>とうろん</rt></ruby>をしましょう！"],
    ["Have a mini-debate on 'Remote work vs. Office work' in Japanese!"],
    "直接的に「違います」と言わずワンクッション置く日本式議論のコツを伝授しましょう。",
    "Teach how to disagree diplomatically without sounding blunt."
  ),
  makeItem("b-10", "business", "上級", "Advanced", "Business 10",
    "日本のビジネスニュース・経済記事を読み解くキーワード集",
    "<ruby>日本<rt>にほん</rt></ruby>の<ruby>経済<rt>けいざい</rt></ruby>ニュースを<ruby>読<rt>よ</rt></ruby>み<ruby>解<rt>と</rt></ruby>くキーワード<ruby>集<rt>しゅう</rt></ruby>",
    "Key Vocabulary for Reading Japanese Business & Economic News",
    "円安・インバウンド・少子高齢化・DXなどニュース頻出語彙をマスター。",
    "Master frequent economic terms like Yen depreciation, inbound tourism, and DX.",
    "「<ruby>円安<rt>えんやす</rt></ruby>」「インバウンド<ruby>需要<rt>じゅよう</rt></ruby>」「<ruby>人手不足<rt>ひとでぶそく</rt></ruby>」「DX（デジタルトランスフォーメーション）」などの<ruby>意味<rt>いみ</rt></ruby>と<ruby>背景<rt>はいけい</rt></ruby>を<ruby>学<rt>まな</rt></ruby>びます。",
    "Learn terms like 'Enyasu' (weak yen), 'Inbound demand', and 'Labor shortage'.",
    [{ word: "円安・円高（えんやす・えんだか）", meaning: "Weak yen / strong yen" }, { word: "人手不足（ひとでぶそく）", meaning: "Labor shortage" }],
    ["<ruby>最近<rt>さいきん</rt></ruby>の<ruby>経済<rt>けいざい</rt></ruby>ニュースで<ruby>気<rt>き</rt></ruby>になっている<ruby>話題<rt>わだい</rt></ruby>について<ruby>先生<rt>せんせい</rt></ruby>と<ruby>意見交換<rt>いけんこうかん</rt></ruby>しましょう！"],
    ["Discuss a recent economic news topic with your teacher!"],
    "元商社・メーカー・銀行出身のシニア講師の知見が最も光る上級レッスンです。",
    "An advanced lesson where senior corporate veterans shine."
  ),

  // 5. 日本の生活・マナー・文化（10記事）
  makeItem("l-01", "life", "初級", "Beginner", "Life 01",
    "日本の病院・薬局で自分の症状を正確に伝えるフレーズ集",
    "<ruby>病院<rt>びょういん</rt></ruby>・<ruby>薬局<rt>やっきょく</rt></ruby>で<ruby>自分<rt>じぶん</rt></ruby>の<ruby>症状<rt>しょうじょう</rt></ruby>を<ruby>伝<rt>つた</rt></ruby>えるフレーズ",
    "Explaining Symptoms at a Japanese Hospital or Pharmacy",
    "発熱・喉の痛み・アレルギーの有無など、いざという時に命を守る表現。",
    "Essential medical phrases for fever, sore throat, and allergies.",
    "「<ruby>昨日<rt>きのう</rt></ruby>から<ruby>喉<rt>のど</rt></ruby>が<ruby>痛<rt>いた</rt></ruby>くて、<ruby>熱<rt>ねつ</rt></ruby>があります。」「<ruby>咳<rt>せき</rt></ruby>と<ruby>鼻水<rt>はなみず</rt></ruby>が<ruby>出<rt>で</rt></ruby>ます。」「<ruby>薬<rt>くすり</rt></ruby>のアレルギーはありません。」",
    "'My throat has hurt since yesterday and I have a fever.' / 'I have no drug allergies.'",
    [{ word: "熱がある（ねつがある）", meaning: "To have a fever" }, { word: "処方箋（しょほうせん）", meaning: "Prescription" }],
    ["お<ruby>医者<rt>いしゃ</rt></ruby>さん<ruby>役<rt>やく</rt></ruby>（<ruby>先生<rt>せんせい</rt></ruby>）と<ruby>患者<rt>かんじゃ</rt></ruby>さん<ruby>役<rt>やく</rt></ruby>（<ruby>生徒<rt>せいと</rt></ruby>）で<ruby>診察<rt>しんさつ</rt></ruby>のロールプレイをしましょう！"],
    ["Roleplay a doctor's visit together!"],
    "日本在住の留学生やご家族に大変喜ばれる実践的なサバイバル日本語です。",
    "Invaluable survival Japanese for learners living in Japan."
  ),
  makeItem("l-02", "life", "初級", "Beginner", "Life 02",
    "日本の温泉・銭湯の楽しみ方と入浴マナー完全ガイド",
    "<ruby>温泉<rt>おんせん</rt></ruby>・<ruby>銭湯<rt>せんとう</rt></ruby>の<ruby>楽<rt>たの</rt></ruby>しみ<ruby>方<rt>かた</rt></ruby>と<ruby>入浴<rt>にゅうよく</rt></ruby>マナー",
    "Complete Guide to Japanese Onsen & Bathhouse Etiquette",
    "かけ湯の作法やタオルの扱いなど、初めてでも安心して温泉を楽しむルール。",
    "Basic rules like washing before soaking and keeping towels out of the bathwater.",
    "① <ruby>湯船<rt>ゆぶね</rt></ruby>に<ruby>入<rt>はい</rt></ruby>る<ruby>前<rt>まえ</rt></ruby>に<ruby>必<rt>かなら</rt></ruby>ず「かけ<ruby>湯<rt>ゆ</rt></ruby>」をして<ruby>体<rt>からだ</rt></ruby>を<ruby>洗<rt>あら</rt></ruby>う。\n② タオルはお<ruby>湯<rt>ゆ</rt></ruby>の<ruby>中<rt>なか</rt></ruby>に<ruby>入<rt>い</rt></ruby>れない。\n③ <ruby>脱衣所<rt>だついじょ</rt></ruby>に<ruby>戻<rt>もど</rt></ruby>る<ruby>前<rt>まえ</rt></ruby>に<ruby>体<rt>からだ</rt></ruby>をよく<ruby>拭<rt>ふ</rt></ruby>く。",
    "1. Wash before entering the bath. 2. Keep towels out of the water. 3. Dry off before the changing room.",
    [{ word: "湯船（ゆぶね）", meaning: "Soaking tub" }, { word: "露天風呂（ろてんぶろ）", meaning: "Open-air hot spring" }],
    ["<ruby>日本<rt>にほん</rt></ruby>の<ruby>温泉<rt>おんせん</rt></ruby>に<ruby>行<rt>い</rt></ruby>ったことはありますか？<ruby>露天風呂<rt>ろてんぶろ</rt></ruby>に<ruby>入<rt>はい</rt></ruby>ってみたいですか？"],
    ["Have you visited a Japanese onsen? Would you like to try an open-air bath?"],
    "温泉上がりのコーヒー牛乳や浴衣の着方なども教えてあげましょう。",
    "Share fun cultural details like wearing yukata and drinking milk after a bath."
  ),
  makeItem("l-03", "life", "初級", "Beginner", "Life 03",
    "日本のレストラン・居酒屋での注文と「お会計」のスマートな表現",
    "レストラン・<ruby>居酒屋<rt>いざかや</rt></ruby>での<ruby>注文<rt>ちゅうもん</rt></ruby>とお<ruby>会計<rt>かいけい</rt></ruby>",
    "Ordering & Paying Smartly at Japanese Restaurants & Izakaya",
    "「とりあえず生ビール」「お通し」「別々でお願いします」などリアルな飲食会話。",
    "Real dining phrases including ordering, 'Otoshi' appetizers, and splitting bills.",
    "「すみません、<ruby>注文<rt>ちゅうもん</rt></ruby>お<ruby>願<rt>ねが</rt></ruby>いします。」「おすすめは<ruby>何<rt>なん</rt></ruby>ですか？」「お<ruby>会計<rt>かいけい</rt></ruby>お<ruby>願<rt>ねが</rt></ruby>いします。<ruby>別々<rt>べつべつ</rt></ruby>で<ruby>払<rt>はら</rt></ruby>えますか？」",
    "'Excuse me, I'd like to order.' / 'Check please. Can we pay separately?'",
    [{ word: "お会計（おかいけい）", meaning: "The bill / check" }, { word: "割り勘（わりかん）", meaning: "Splitting the bill" }],
    ["<ruby>日本<rt>にほん</rt></ruby>の<ruby>居酒屋<rt>いざかや</rt></ruby>やラーメン<ruby>屋<rt>や</rt></ruby>で<ruby>食<rt>た</rt></ruby>べてみたいメニューは<ruby>何<rt>なん</rt></ruby>ですか？"],
    ["What dishes would you love to try at a Japanese izakaya or ramen shop?"],
    "日本の飲食店ではチップが不要であることも大切な文化情報として伝えましょう。",
    "Remind learners that tipping is not practiced in Japanese restaurants."
  ),
  makeItem("l-04", "life", "中級", "Intermediate", "Life 04",
    "日本のゴミ分別ルールとご近所付き合いのマナー",
    "ゴミ<ruby>分別<rt>ぶんべつ</rt></ruby>ルールとご<ruby>近所付<rt>きんじょづ</rt></ruby>き<ruby>合<rt>あ</rt></ruby>いのマナー",
    "Garbage Sorting Rules & Neighborhood Etiquette in Japan",
    "燃えるゴミ・資源ゴミの分別方法と、集合住宅で快適に暮らすためのマナー。",
    "Sorting burnable vs. recyclable waste and apartment living etiquette.",
    "<ruby>日本<rt>にほん</rt></ruby>の<ruby>自治体<rt>じちたい</rt></ruby>では「<ruby>燃<rt>も</rt></ruby>えるゴミ」「<ruby>燃<rt>も</rt></ruby>えないゴミ」「<ruby>資源<rt>しげん</rt></ruby>ゴミ（ペットボトル・<ruby>缶<rt>かん</rt></ruby>・<ruby>瓶<rt>びん</rt></ruby>）」の<ruby>分別<rt>ぶんべつ</rt></ruby>と、<ruby>決<rt>き</rt></ruby>められた<ruby>曜日<rt>ようび</rt></ruby>の<ruby>朝<rt>あさ</rt></ruby>に<ruby>出<rt>だ</rt></ruby>すルールがあります。",
    "Sort burnable, non-burnable, and recyclable waste according to local day schedules.",
    [{ word: "分別（ぶんべつ）", meaning: "Waste sorting" }, { word: "資源ゴミ（しげんごみ）", meaning: "Recyclables" }],
    ["あなたの<ruby>国<rt>くに</rt></ruby>と<ruby>日本<rt>にほん</rt></ruby>のゴミ<ruby>出<rt>だ</rt></ruby>しルールで<ruby>違<rt>ちが</rt></ruby>うところはどこですか？"],
    ["How do garbage rules in your country differ from Japan?"],
    "来日したばかりの外国人の方が最も戸惑いやすい生活ルールなので親切に解説しましょう。",
    "Offer practical advice on Japanese apartment and trash rules."
  ),
  makeItem("l-05", "life", "初級", "Beginner", "Life 05",
    "日本の電車・バス・ICカード（Suica/PASMO）の乗りこなし術",
    "<ruby>電車<rt>でんしゃ</rt></ruby>・バス・ICカードの<ruby>乗<rt>の</rt></ruby>りこなし<ruby>術<rt>じゅつ</rt></ruby>",
    "Mastering Japanese Trains, Buses & Transit IC Cards",
    "優先席のマナー、車内での通話制限、チャージ方法など移動の基本ガイド。",
    "Priority seats, phone etiquette on trains, and recharging IC cards.",
    "<ruby>日本<rt>にほん</rt></ruby>の<ruby>電車内<rt>でんしゃない</rt></ruby>では<ruby>携帯電話<rt>けいたいでんわ</rt></ruby>をマナーモードにし、<ruby>通話<rt>つうわ</rt></ruby>は<ruby>控<rt>ひか</rt></ruby>えるのがマナーです。また、<ruby>各駅停車<rt>かくえきていしゃ</rt></ruby>・<ruby>急行<rt>きゅうこう</rt></ruby>・<ruby>特急<rt>とっきゅう</rt></ruby>の<ruby>違<rt>ちが</rt></ruby>いも<ruby>覚<rt>おぼ</rt></ruby>えておくと<ruby>便利<rt>べんり</rt></ruby>です。",
    "Keep phones on silent mode, refrain from calls on trains, and respect priority seating.",
    [{ word: "優先席（ゆうせんせき）", meaning: "Priority seat" }, { word: "乗り換え（のりかえ）", meaning: "Train transfer" }],
    ["<ruby>日本<rt>にほん</rt></ruby>の<ruby>満員電車<rt>まんいんでんしゃ</rt></ruby>や<ruby>駅<rt>えき</rt></ruby>の<ruby>乗<rt>の</rt></ruby>り<ruby>換<rt>か</rt></ruby>えで<ruby>驚<rt>おどろ</rt></ruby>いた<ruby>経験<rt>けいけん</rt></ruby>はありますか？"],
    ["Have you ever been surprised by Japanese train stations or transfers?"],
    "駅のコインロッカーやみどりの窓口の使い方も教えてあげると喜ばれます。",
    "Share tips on station coin lockers and ticket counters."
  ),
  makeItem("l-06", "life", "中級", "Intermediate", "Life 06",
    "日本の神社とお寺の参拝マナー（二礼二拍手一礼と手水舎）",
    "<ruby>神社<rt>じんじゃ</rt></ruby>とお<ruby>寺<rt>てら</rt></ruby>の<ruby>参拝<rt>さんぱい</rt></ruby>マナー",
    "Shrine & Temple Etiquette in Japan",
    "鳥居のくぐり方、手水舎での清め方、神社とお寺の拝み方の違いを学びます。",
    "How to purify at the water pavilion and pray properly at shrines vs. temples.",
    "<ruby>鳥居<rt>とりい</rt></ruby>をくぐる<ruby>前<rt>まえ</rt></ruby>に<ruby>一礼<rt>いちれい</rt></ruby>し、<ruby>参道<rt>さんどう</rt></ruby>の<ruby>端<rt>はし</rt></ruby>を<ruby>歩<rt>ある</rt></ruby>きます。<ruby>神社<rt>じんじゃ</rt></ruby>では「<ruby>二礼二拍手一礼<rt>にれいにはくしゅいちれい</rt></ruby>」、お<ruby>寺<rt>てら</rt></ruby>では<ruby>拍手<rt>はくしゅ</rt></ruby>をせずに<ruby>静<rt>しず</rt></ruby>かに<ruby>手<rt>て</rt></ruby>を<ruby>合<rt>あ</rt></ruby>わせます。",
    "At shrines: bow twice, clap twice, bow once. At temples: bow quietly without clapping.",
    [{ word: "参拝（さんぱい）", meaning: "Visiting a shrine/temple to pray" }, { word: "おみくじ", meaning: "Written fortune slip" }],
    ["<ruby>日本<rt>にほん</rt></ruby>の<ruby>神社<rt>じんじゃ</rt></ruby>やお<ruby>寺<rt>てら</rt></ruby>でおみくじを<ruby>引<rt>ひ</rt></ruby>いたことはありますか？"],
    ["Have you ever drawn an 'Omikuji' fortune slip at a Japanese shrine?"],
    "神道（神社）と仏教（お寺）の共存という日本ならではの宗教観も興味深い話題です。",
    "Explain the harmonious coexistence of Shinto shrines and Buddhist temples."
  ),
  makeItem("l-07", "life", "中級", "Intermediate", "Life 07",
    "日本のテーブルマナーとお箸の使い方（やってはいけないタブー）",
    "<ruby>日本<rt>にほん</rt></ruby>のテーブルマナーとお<ruby>箸<rt>はし</rt></ruby>の<ruby>使<rt>つか</rt></ruby>い<ruby>方<rt>かた</rt></ruby>",
    "Japanese Table Manners & Chopstick Etiquette",
    "「いただきます・ごちそうさま」の意味と、刺し箸・渡し箸などのタブー集。",
    "Meaning of 'Itadakimasu' and chopstick taboos to avoid.",
    "<ruby>食事<rt>しょくじ</rt></ruby>の<ruby>前<rt>まえ</rt></ruby>には「いただきます」、<ruby>食後<rt>しょくご</rt></ruby>には「ごちそうさまでした」と<ruby>感謝<rt>かんしゃ</rt></ruby>を<ruby>伝<rt>つた</rt></ruby>えます。ご<ruby>飯<rt>はん</rt></ruby>にお<ruby>箸<rt>はし</rt></ruby>を<ruby>突<rt>つ</rt></ruby>き<ruby>刺<rt>さ</rt></ruby>す（<ruby>立<rt>た</rt></ruby>て<ruby>箸<rt>ばし</rt></ruby>）は<ruby>避<rt>さ</rt></ruby>けましょう。",
    "Say 'Itadakimasu' before eating and 'Gochisousama deshita' afterward. Avoid sticking chopsticks upright in rice.",
    [{ word: "いただきます", meaning: "Thank you for the meal (before eating)" }, { word: "作法（さほう）", meaning: "Etiquette / manners" }],
    ["あなたの<ruby>国<rt>くに</rt></ruby>の<ruby>食事<rt>しょくじ</rt></ruby>マナーと<ruby>日本<rt>にほん</rt></ruby>のマナーで<ruby>面白<rt>おもしろ</rt></ruby>い<ruby>違<rt>ちが</rt></ruby>いはありますか？"],
    ["What are interesting differences between table manners in your country and Japan?"],
    "お椀を持って食べる日本の習慣や、麺類をすする文化についても話しましょう。",
    "Discuss holding rice bowls and slurping noodles in Japan."
  ),
  makeItem("l-08", "life", "中級", "Intermediate", "Life 08",
    "日本の年中行事（お正月・節分・七夕・お盆・大晦日）",
    "<ruby>日本<rt>にほん</rt></ruby>の<ruby>年中行事<rt>ねんじゅうぎょうじ</rt></ruby>（お<ruby>正月<rt>しょうがつ</rt></ruby>・<ruby>節分<rt>せつぶん</rt></ruby>・<ruby>七夕<rt>たなばた</rt></ruby>・お<ruby>盆<rt>ぼん</rt></ruby>）",
    "Annual Japanese Festivals & Seasonal Events",
    "1年を通じて日本人が大切にしている季節の伝統行事と行事食。",
    "Traditional seasonal events celebrated throughout the year in Japan.",
    "1<ruby>月<rt>がつ</rt></ruby>のお<ruby>正月<rt>しょうがつ</rt></ruby>（<ruby>初詣<rt>はつもうで</rt></ruby>）、2<ruby>月<rt>がつ</rt></ruby>の<ruby>節分<rt>せつぶん</rt></ruby>（<ruby>豆<rt>まめ</rt></ruby>まき）、7<ruby>月<rt>がつ</rt></ruby>の<ruby>七夕<rt>たなばた</rt></ruby>（<ruby>短冊<rt>たんざく</rt></ruby>に<ruby>願<rt>ねが</rt></ruby>い<ruby>事<rt>ごと</rt></ruby>）、8<ruby>月<rt>がつ</rt></ruby>のお<ruby>盆<rt>ぼん</rt></ruby>など、<ruby>四季折々<rt>しきおりおり</rt></ruby>の<ruby>行事<rt>ぎょうじ</rt></ruby>があります。",
    "New Year in Jan, Setsubun in Feb, Tanabata in Jul, and Obon in Aug mark the Japanese calendar.",
    [{ word: "初詣（はつもうで）", meaning: "First shrine visit of the New Year" }, { word: "短冊（たんざく）", meaning: "Paper strip for Tanabata wishes" }],
    ["<ruby>日本<rt>にほん</rt></ruby>の<ruby>伝統行事<rt>でんとうぎょうじ</rt></ruby>の<ruby>中<rt>なか</rt></ruby>で、<ruby>一番<rt>いちばん</rt></ruby><ruby>体験<rt>たいけん</rt></ruby>してみたいものはどれですか？"],
    ["Which Japanese seasonal festival would you most like to experience?"],
    "先生のご家庭で毎年行っている行事の思い出をぜひお話しください。",
    "Share how your family celebrates seasonal events."
  ),
  makeItem("l-09", "life", "上級", "Advanced", "Life 09",
    "日本の「お中元・お歳暮・お土産」の贈り物文化",
    "<ruby>日本<rt>にほん</rt></ruby>の「お<ruby>中元<rt>ちゅうげん</rt></ruby>・お<ruby>歳暮<rt>せいぼ</rt></ruby>・お<ruby>土産<rt>みやげ</rt></ruby>」の<ruby>贈<rt>おく</rt></ruby>り<ruby>物文化<rt>ものぶんか</rt></ruby>",
    "Japanese Gift-Giving Culture: Ochugen, Oseibo & Omiyage",
    "日頃の感謝を形にする日本の贈答文化と、お土産選びの心遣い。",
    "Expressing gratitude through seasonal gifts and workplace souvenirs.",
    "<ruby>夏<rt>なつ</rt></ruby>のお<ruby>中元<rt>ちゅうげん</rt></ruby>、<ruby>冬<rt>ふゆ</rt></ruby>のお<ruby>歳暮<rt>せいぼ</rt></ruby>、そして<ruby>旅行<rt>りょこう</rt></ruby>や<ruby>帰省<rt>きせい</rt></ruby>の<ruby>後<rt>あと</rt></ruby>に<ruby>職場<rt>しょくば</rt></ruby>で<ruby>配<rt>くば</rt></ruby>る「お<ruby>土産<rt>みやげ</rt></ruby>（<ruby>個包装<rt>こほうそう</rt></ruby>のお<ruby>菓子<rt>かし</rt></ruby>）」は、<ruby>周囲<rt>しゅうい</rt></ruby>への<ruby>感謝<rt>かんしゃ</rt></ruby>と<ruby>気配<rt>きくば</rt></ruby>りを<ruby>表<rt>あらわ</rt></ruby>す<ruby>文化<rt>ぶんか</rt></ruby>です。",
    "Ochugen, Oseibo, and individually wrapped Omiyage express gratitude and thoughtfulness.",
    [{ word: "気配り（きくばり）", meaning: "Attentiveness / thoughtfulness" }, { word: "個包装（こほうそう）", meaning: "Individually wrapped" }],
    ["<ruby>日本<rt>にほん</rt></ruby>のお<ruby>土産<rt>みやげ</rt></ruby>で<ruby>買<rt>か</rt></ruby>って<ruby>喜<rt>よろこ</rt></ruby>ばれたものや、あなたの<ruby>国<rt>くに</rt></ruby>の<ruby>贈<rt>おく</rt></ruby>り<ruby>物文化<rt>ものぶんか</rt></ruby>を<ruby>教<rt>おし</rt></ruby>えてください！"],
    ["Tell me about favorite Japanese souvenirs or gift-giving customs in your country!"],
    "「つまらないものですが」という謙遜表現の本当の意味も教えてあげましょう。",
    "Explain the true polite meaning behind 'Tsumaranai mono desu ga'."
  ),
  makeItem("l-10", "life", "上級", "Advanced", "Life 10",
    "日本の伝統芸能と武道（歌舞伎・落語・茶道・相撲の楽しみ方）",
    "<ruby>日本<rt>にほん</rt></ruby>の<ruby>伝統芸能<rt>でんとうげいのう</rt></ruby>と<ruby>武道<rt>ぶどう</rt></ruby>（<ruby>歌舞伎<rt>かぶき</rt></ruby>・<ruby>落語<rt>らくご</rt></ruby>・<ruby>茶道<rt>さどう</rt></ruby>・<ruby>相撲<rt>すもう</rt></ruby>）",
    "Traditional Japanese Arts & Martial Arts: Kabuki, Rakugo, Tea & Sumo",
    "初心者でも楽しめる大相撲観戦や落語・茶道の奥深い魅力を語ります。",
    "Discover the deep charm of Grand Sumo, Rakugo storytelling, Kabuki, and Tea Ceremony.",
    "<ruby>大相撲<rt>おおずもう</rt></ruby>の<ruby>力士<rt>りきし</rt></ruby>の<ruby>礼儀作法<rt>れいぎさほう</rt></ruby>、<ruby>扇子<rt>せんす</rt></ruby>と<ruby>手<rt>て</rt></ruby>ぬぐいだけで<ruby>演<rt>えん</rt></ruby>じる<ruby>落語<rt>らくご</rt></ruby>、<ruby>一期一会<rt>いちごいちえ</rt></ruby>の<ruby>精神<rt>せいしん</rt></ruby>を<ruby>大切<rt>たいせつ</rt></ruby>にする<ruby>茶道<rt>さどう</rt></ruby>など、<ruby>日本<rt>にほん</rt></ruby>の<ruby>伝統文化<rt>でんとうぶんか</rt></ruby>は<ruby>現代<rt>げんだい</rt></ruby>にも<ruby>息<rt>いき</rt></ruby>づいています。",
    "Grand Sumo etiquette, Rakugo storytelling, and 'Ichigo-Ichie' Tea Ceremony live on today.",
    [{ word: "一期一会（いちごいちえ）", meaning: "Once-in-a-lifetime encounter" }, { word: "礼儀作法（れいぎさほう）", meaning: "Etiquette and manners" }],
    ["<ruby>相撲<rt>すもう</rt></ruby>・<ruby>茶道<rt>さどう</rt></ruby>・<ruby>歌舞伎<rt>かぶき</rt></ruby>・<ruby>武道<rt>ぶどう</rt></ruby>の<ruby>中<rt>なか</rt></ruby>で<ruby>一番<rt>いちばん</rt></ruby><ruby>興味<rt>きょうみ</rt></ruby>があるものはどれですか？"],
    ["Which traditional Japanese art or martial art interests you most?"],
    "相撲好き・茶道経験者などシニア講師の趣味や造詣を存分に発揮できるテーマです！",
    "A fantastic topic to share your personal passion for Sumo, tea ceremony, or arts!"
  )
];
