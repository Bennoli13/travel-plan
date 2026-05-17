// ---------- Translation dictionary ----------
const translations = {
  en: {
    "html.lang": "en",

    // Document
    "doc.title": "Bali Trip — August 2026",

    // Hero
    "hero.eyebrow": "Travel Plan · 2026",
    "hero.title.prefix": "Six days in",
    "hero.title.place": "Bali",
    "hero.subtitle": "Sacred temples, terraced rice fields, cliff-top sunsets, and slow days by the pool.",
    "hero.dates.label": "Dates",
    "hero.dates.value": "Aug 10 – 15, 2026",
    "hero.travelers.label": "Travelers",
    "hero.travelers.value": "Ben + 1",
    "hero.base.label": "Base",
    "hero.base.value": "Kuta",
    "hero.scroll": "Scroll ↓",

    // Nav
    "nav.brand": "Bali 2026",
    "nav.flights": "Flights",
    "nav.itinerary": "Itinerary",
    "nav.hotels": "Hotels",
    "nav.costs": "Costs",

    // Flights section
    "flights.eyebrow": "Getting there",
    "flights.title": "Flights",
    "flight.partner.label": "Sean · Direct",
    "flight.ben.label": "Ben · via Makassar",
    "flight.total": "Total",
    "flight.estimate.badge": "Booked",
    "flight.partner.leg1.date": "Mon · Aug 10, 2026",
    "flight.partner.leg1.route": "Taipei → Bali",
    "flight.partner.leg2.date": "Sat · Aug 15, 2026",
    "flight.partner.leg2.route": "Bali → Taipei",
    "flight.ben.leg1.date": "Thu · Aug 6, 2026",
    "flight.ben.leg2.date": "Mon · Aug 10, 2026",
    "flight.ben.leg3.date": "Sat · Aug 15, 2026",

    // Itinerary section
    "itinerary.eyebrow": "Day by day",
    "itinerary.title": "Itinerary",

    // Day 1
    "day1.number": "Day 1",
    "day1.date": "Mon · Aug 10 · Arrival",
    "day1.intro": "Land in the afternoon, settle in at the hotel, then keep it low-key around Kuta.",
    "day1.suggestion.title": "Suggestions nearby",
    "day1.s1": "Sunset stroll along Kuta Beach — surfers, beach offerings, and the famous sky",
    "day1.s2": "Beachwalk Shopping Center — open-air rooftop dining facing the ocean",
    "day1.s3": "60-minute Balinese massage or foot reflexology on Jl. Pantai Kuta",
    "day1.s4": "Sundowner at Soiree rooftop bar (in-house at Four Points)",
    "day1.s5": "Pick up a local SIM and snacks at Pepito Market (inside Beachwalk)",

    // Day 2
    "day2.number": "Day 2",
    "day2.date": "Tue · Aug 11 · Ubud area",
    "day2.note": "Full-day tour via Klook",

    // Day 2 places
    "p.monkey.tag": "Sanctuary",
    "p.monkey.name": "Sacred Monkey Forest Sanctuary",
    "p.monkey.desc": "Mossy jungle temple complex where long-tailed macaques roam ancient banyan roots and stone shrines.",

    "p.tegallalang.tag": "Landscape",
    "p.tegallalang.name": "Tegallalang Rice Terraces",
    "p.tegallalang.desc": "Cascading emerald paddies carved into a steep Ubud valley, threaded with bamboo swings and golden-hour viewpoints.",

    "p.warung.tag": "Lunch",
    "p.warung.name": "Warung D'Yoni",
    "p.warung.desc": "Plant-forward Balinese-Mediterranean cooking in a candle-lit garden — grilled fish, smoothie bowls, and slow Ubud evenings.",

    "p.tirta.tag": "Water Temple",
    "p.tirta.name": "Pura Tirta Empul",
    "p.tirta.desc": "Sacred spring temple where pilgrims wade beneath cool stone spouts in a centuries-old Hindu purification ritual.",

    "p.tegenungan.tag": "Waterfall",
    "p.tegenungan.name": "Tegenungan Waterfall",
    "p.tegenungan.desc": "Wide jungle cascade tumbling into a swimmable pool — dramatic in the late-morning light.",

    // Day 3
    "day3.number": "Day 3",
    "day3.date": "Wed · Aug 12 · Uluwatu peninsula",
    "day3.note": "Beaches + sunset Kecak dance",

    "p.melasti.tag": "Beach",
    "p.melasti.name": "Melasti Beach",
    "p.melasti.desc": "Limestone cliffs frame a white-sand cove on Bukit's southern tip, with calm turquoise water and beachside warungs.",

    "p.padang.tag": "Beach",
    "p.padang.name": "Padang Padang Beach",
    "p.padang.desc": "Tucked-away surf cove reached through a cleft in the cliffs — immortalised in Eat Pray Love.",

    "p.uluwatu.tag": "Cliff Temple",
    "p.uluwatu.name": "Uluwatu Temple",
    "p.uluwatu.desc": "Sea temple perched 70 metres above the Indian Ocean; macaques patrol the walls and the sunset sets the rock on fire.",

    "p.kecak.tag": "Performance",
    "p.kecak.name": "Uluwatu Kecak Fire Dance",
    "p.kecak.desc": "Nightly open-air performance — chanting men and a fire-leaping Ramayana hero, staged against an Indian Ocean sunset.",

    // Day 4
    "day4.number": "Day 4",
    "day4.date": "Thu · Aug 13 · Western & central Bali",
    "day4.note": "Hotel change — checkout in morning, pick up luggage after Taman Ayun",

    "p.tanahlot.tag": "Sea Temple",
    "p.tanahlot.name": "Tanah Lot",
    "p.tanahlot.desc": "Offshore pagoda temple stranded on a sea-sprayed rock, accessible by foot at low tide and famous at dusk.",

    "p.jatiluwih.tag": "UNESCO",
    "p.jatiluwih.name": "Jatiluwih Rice Terraces",
    "p.jatiluwih.desc": "UNESCO-listed paddies sweeping toward Mount Batukaru — quieter and wider than Tegallalang.",

    "p.ulundanu.tag": "Lake View Lunch",
    "p.ulundanu.name": "Restaurant Ulun Danu Beratan",
    "p.ulundanu.desc": "Lakeside restaurant overlooking the floating temple, surrounded by mountain warungs and Balinese coffee.",

    "p.tamanayun.tag": "Royal Temple",
    "p.tamanayun.name": "Taman Ayun Temple",
    "p.tamanayun.desc": "Royal Mengwi water temple framed by lotus moats and tiered meru pagodas — a serene UNESCO stop.",

    // Day 5
    "day5.number": "Day 5",
    "day5.date": "Fri · Aug 14 · Slow day",
    "day5.intro": "Enjoy the new hotel's pool and beachfront. If you want to venture out, plenty within walking distance.",
    "day5.suggestion.title": "Options for the day",
    "day5.s1": "Morning at the Sheraton infinity pool, brunch at Daily Social",
    "day5.s2": "Walk straight into Beachwalk Shopping Center for shopping and a leisurely lunch",
    "day5.s3": "Half-day at Waterbom Bali (5-minute drive) if anyone has energy left",
    "day5.s4": "Sunset cocktails at &More by Sheraton oceanfront lounge",
    "day5.s5": "Wind down with a couples massage at Shine Spa, then seafood at Jimbaran Bay",

    // Day 6
    "day6.number": "Day 6",
    "day6.date": "Sat · Aug 15 · Going home",
    "day6.intro": "Checkout and fly back to Taipei (15:55 → 21:20).",

    // Hotels section
    "hotels.eyebrow": "Where we sleep",
    "hotels.title": "Hotels",

    "hotel1.label": "Hotel 1 · Aug 10 – 13",
    "hotel1.name": "Four Points by Sheraton Bali, Kuta",
    "hotel1.area": "Legian-Kuta · ~14 min walk to Kuta Beach",
    "hotel1.checkin": "Check in",
    "hotel1.checkout": "Check out",
    "hotel1.checkin.date": "Aug 10",
    "hotel1.checkout.date": "Aug 13",
    "hotel1.nights": "3 nights",
    "hotel1.cost": "NT$ 6,386",
    "hotel1.facilities.title": "Famous for",
    "hotel1.f1": "Rooftop pool with 270° Legian-Kuta views",
    "hotel1.f2": "Soiree rooftop restaurant & swim-up bar",
    "hotel1.f3": "Gamelan Spa — massages & facials",
    "hotel1.f4": "Fitness center, hot tub, second outdoor pool",
    "hotel1.f5": "Spacious kids club & family programming",

    "hotel2.label": "Hotel 2 · Aug 13 – 15",
    "hotel2.name": "Sheraton Bali Kuta Resort",
    "hotel2.area": "Beachfront on Kuta Beach · attached to Beachwalk Mall",
    "hotel2.checkin": "Check in",
    "hotel2.checkout": "Check out",
    "hotel2.checkin.date": "Aug 13",
    "hotel2.checkout.date": "Aug 15",
    "hotel2.nights": "2 nights",
    "hotel2.cost": "NT$ 8,125",
    "hotel2.facilities.title": "Famous for",
    "hotel2.f1": "Infinity pool overlooking Kuta Beach",
    "hotel2.f2": "Bene Italian Kitchen rooftop restaurant",
    "hotel2.f3": "&More by Sheraton oceanfront lounge (live music)",
    "hotel2.f4": "Shine Spa for treatments & massages",
    "hotel2.f5": "Private balconies with Indian Ocean views",

    // Costs section
    "costs.eyebrow": "Budget",
    "costs.title": "Estimated costs",
    "costs.disclaimer": "All costs below are estimates. Hotel rates per person, flight costs as booked.",
    "costs.flights.title": "Flights",
    "costs.partner.label": "Sean · Taipei ↔ Bali (direct)",
    "costs.ben.tpe_upg": "Ben · Taipei → Makassar",
    "costs.ben.upg_dps": "Ben · Makassar → Bali",
    "costs.ben.dps_tpe": "Ben · Bali → Taipei",
    "costs.flights.total": "Flight subtotal",
    "costs.hotels.title": "Hotels",
    "costs.hotel1.label": "Four Points by Sheraton Bali, Kuta · 3 nights",
    "costs.hotel2.label": "Sheraton Bali Kuta Resort · 2 nights",
    "costs.hotels.total": "Hotel subtotal",
    "costs.tours.title": "Tours",
    "costs.klook.day2": "Klook · Day 2 Ubud full-day tour",
    "costs.klook.day3": "Klook · Day 3 Uluwatu & Kecak tour",
    "costs.tours.total": "Tours subtotal",
    "costs.grand.total": "Estimated total",
    "costs.note": "Transport, meals, and entrance fees not yet included.",

    // Footer
    "footer.text": "Bali 2026 · Photos via Wikimedia Commons (CC / public domain)",

    // Language toggle
    "lang.label": "Language",
    "lang.en": "EN",
    "lang.zh": "中文",
  },

  zh: {
    "html.lang": "zh-TW",

    "doc.title": "峇里島之旅 — 2026年8月",

    "hero.eyebrow": "旅行計畫 · 2026",
    "hero.title.prefix": "六天的",
    "hero.title.place": "峇里島",
    "hero.subtitle": "古老寺廟、層層梯田、懸崖落日，再加上幾段悠閒的泳池時光。",
    "hero.dates.label": "日期",
    "hero.dates.value": "2026年8月10日 – 15日",
    "hero.travelers.label": "旅人",
    "hero.travelers.value": "Ben + 1人",
    "hero.base.label": "住宿區",
    "hero.base.value": "庫塔 Kuta",
    "hero.scroll": "向下捲動 ↓",

    "nav.brand": "峇里島 2026",
    "nav.flights": "航班",
    "nav.itinerary": "行程",
    "nav.hotels": "住宿",
    "nav.costs": "費用",

    "flights.eyebrow": "啟程",
    "flights.title": "航班資訊",
    "flight.partner.label": "Sean · 直飛",
    "flight.ben.label": "Ben · 經望加錫",
    "flight.total": "總計",
    "flight.estimate.badge": "已訂",
    "flight.partner.leg1.date": "週一 · 2026年8月10日",
    "flight.partner.leg1.route": "台北 → 峇里島",
    "flight.partner.leg2.date": "週六 · 2026年8月15日",
    "flight.partner.leg2.route": "峇里島 → 台北",
    "flight.ben.leg1.date": "週四 · 2026年8月6日",
    "flight.ben.leg2.date": "週一 · 2026年8月10日",
    "flight.ben.leg3.date": "週六 · 2026年8月15日",

    "itinerary.eyebrow": "每日行程",
    "itinerary.title": "行程安排",

    "day1.number": "第一天",
    "day1.date": "週一 · 8月10日 · 抵達",
    "day1.intro": "下午抵達，回飯店稍作休息，傍晚輕鬆地在庫塔周邊走走。",
    "day1.suggestion.title": "周邊推薦",
    "day1.s1": "沿著庫塔海灘散步看夕陽——浪人、海邊祭品與著名的天空",
    "day1.s2": "Beachwalk 購物中心——面海頂樓餐廳",
    "day1.s3": "在 Jl. Pantai Kuta 享受60分鐘峇里式按摩或足底按摩",
    "day1.s4": "在 Soiree 屋頂酒吧喝杯日落雞尾酒(就在 Four Points 內)",
    "day1.s5": "在 Beachwalk 內的 Pepito Market 購買當地 SIM 卡與零食",

    "day2.number": "第二天",
    "day2.date": "週二 · 8月11日 · 烏布地區",
    "day2.note": "Klook 一日遊行程",

    "p.monkey.tag": "保護區",
    "p.monkey.name": "聖猴森林保護區",
    "p.monkey.desc": "烏布的叢林神廟群,長尾獼猴在百年榕樹根與石神龕間自由穿梭。",

    "p.tegallalang.tag": "景觀",
    "p.tegallalang.name": "德格拉朗梯田",
    "p.tegallalang.desc": "層層翠綠稻田刻於烏布山谷,有竹製鞦韆與絕佳的黃昏拍照點。",

    "p.warung.tag": "午餐",
    "p.warung.name": "Warung D'Yoni",
    "p.warung.desc": "蔬食為主的峇里地中海料理,在燭光花園中享用烤魚、果昔碗與烏布慢時光。",

    "p.tirta.tag": "聖泉廟",
    "p.tirta.name": "聖泉寺 Pura Tirta Empul",
    "p.tirta.desc": "聖泉神廟,信徒在冰涼石製出水口下進行已延續數世紀的印度教淨身儀式。",

    "p.tegenungan.tag": "瀑布",
    "p.tegenungan.name": "德格農岸瀑布",
    "p.tegenungan.desc": "寬闊的叢林瀑布傾瀉入可游泳的水潭——上午光線最為壯觀。",

    "day3.number": "第三天",
    "day3.date": "週三 · 8月12日 · 烏魯瓦圖半島",
    "day3.note": "海灘 + 日落凱卡克火舞",

    "p.melasti.tag": "海灘",
    "p.melasti.name": "美樂斯緹海灘",
    "p.melasti.desc": "石灰岩懸崖環繞的白沙灣,水色平靜湛藍,海邊有當地小餐館。",

    "p.padang.tag": "海灘",
    "p.padang.name": "巴東巴東海灘",
    "p.padang.desc": "穿過岩縫才能抵達的隱密衝浪灣,因電影《享受吧!一個人的旅行》而聞名。",

    "p.uluwatu.tag": "懸崖寺廟",
    "p.uluwatu.name": "烏魯瓦圖斷崖神廟",
    "p.uluwatu.desc": "懸崖海廟,離印度洋海面70公尺;獼猴守衛圍牆,日落時整座岩壁燃燒成金。",

    "p.kecak.tag": "表演",
    "p.kecak.name": "烏魯瓦圖凱卡克火舞",
    "p.kecak.desc": "夜間露天表演——男聲合唱與火中躍動的羅摩衍那英雄,搭配印度洋日落。",

    "day4.number": "第四天",
    "day4.date": "週四 · 8月13日 · 西部與中部峇里",
    "day4.note": "換飯店——上午退房,參觀完塔曼阿勇後再回程取行李",

    "p.tanahlot.tag": "海邊寺廟",
    "p.tanahlot.name": "海神廟 Tanah Lot",
    "p.tanahlot.desc": "孤立於海浪拍岸礁石上的廟宇,退潮時可步行抵達,黃昏剪影最為著名。",

    "p.jatiluwih.tag": "聯合國世界遺產",
    "p.jatiluwih.name": "加蒂魯維梯田",
    "p.jatiluwih.desc": "聯合國列名的梯田,綿延至巴杜卡魯火山——比德格拉朗更寬闊也更寧靜。",

    "p.ulundanu.tag": "湖景午餐",
    "p.ulundanu.name": "布拉坦水神廟餐廳",
    "p.ulundanu.desc": "湖畔餐廳俯瞰著名的水上寺廟,周圍有山區小館與峇里咖啡香。",

    "p.tamanayun.tag": "皇家寺廟",
    "p.tamanayun.name": "塔曼阿勇皇家寺廟",
    "p.tamanayun.desc": "孟威皇家水神廟,蓮花護城河與層疊的 meru 塔——寧靜的世界遺產景點。",

    "day5.number": "第五天",
    "day5.date": "週五 · 8月14日 · 悠閒日",
    "day5.intro": "享受新飯店的泳池與海灘景觀。想出門走走的話,步行距離內也有許多選擇。",
    "day5.suggestion.title": "當日選項",
    "day5.s1": "上午在喜來登無邊際泳池放鬆,Daily Social 享用早午餐",
    "day5.s2": "直接步行至 Beachwalk 購物中心逛街與悠閒午餐",
    "day5.s3": "還有體力的話,可以去 Waterbom Bali 玩半天(車程5分鐘)",
    "day5.s4": "在 &More by Sheraton 海濱酒廊享用日落雞尾酒",
    "day5.s5": "在 Shine Spa 享受情侶按摩,接著到金巴蘭灣品嚐海鮮晚餐",

    "day6.number": "第六天",
    "day6.date": "週六 · 8月15日 · 返家",
    "day6.intro": "退房後搭機回台北(15:55 → 21:20)。",

    "hotels.eyebrow": "下榻飯店",
    "hotels.title": "住宿",

    "hotel1.label": "飯店 1 · 8月10日 – 13日",
    "hotel1.name": "峇里島庫塔福朋喜來登酒店",
    "hotel1.area": "Legian-Kuta 區 · 步行約14分鐘至庫塔海灘",
    "hotel1.checkin": "入住",
    "hotel1.checkout": "退房",
    "hotel1.checkin.date": "8月10日",
    "hotel1.checkout.date": "8月13日",
    "hotel1.nights": "3晚",
    "hotel1.cost": "NT$ 6,386",
    "hotel1.facilities.title": "知名設施",
    "hotel1.f1": "頂樓泳池,270度 Legian-Kuta 全景",
    "hotel1.f2": "Soiree 屋頂餐廳與池畔酒吧",
    "hotel1.f3": "Gamelan Spa——按摩與臉部護理",
    "hotel1.f4": "健身房、按摩浴缸、第二座戶外泳池",
    "hotel1.f5": "寬敞兒童俱樂部與親子活動",

    "hotel2.label": "飯店 2 · 8月13日 – 15日",
    "hotel2.name": "峇里島庫塔喜來登度假酒店",
    "hotel2.area": "庫塔海灘正對面 · 直通 Beachwalk 購物中心",
    "hotel2.checkin": "入住",
    "hotel2.checkout": "退房",
    "hotel2.checkin.date": "8月13日",
    "hotel2.checkout.date": "8月15日",
    "hotel2.nights": "2晚",
    "hotel2.cost": "NT$ 8,125",
    "hotel2.facilities.title": "知名設施",
    "hotel2.f1": "面庫塔海灘的無邊際泳池",
    "hotel2.f2": "Bene Italian Kitchen 屋頂義式餐廳",
    "hotel2.f3": "&More by Sheraton 海濱酒廊(現場音樂)",
    "hotel2.f4": "Shine Spa 各式療程與按摩",
    "hotel2.f5": "面印度洋的私人陽台",

    "costs.eyebrow": "預算",
    "costs.title": "費用預估",
    "costs.disclaimer": "以下所有費用皆為預估。飯店為每人金額,航班為實際預訂價。",
    "costs.flights.title": "航班",
    "costs.partner.label": "Sean · 台北 ↔ 峇里島(直飛)",
    "costs.ben.tpe_upg": "Ben · 台北 → 望加錫",
    "costs.ben.upg_dps": "Ben · 望加錫 → 峇里島",
    "costs.ben.dps_tpe": "Ben · 峇里島 → 台北",
    "costs.flights.total": "航班小計",
    "costs.hotels.title": "住宿",
    "costs.hotel1.label": "峇里島庫塔福朋喜來登酒店 · 3晚",
    "costs.hotel2.label": "峇里島庫塔喜來登度假酒店 · 2晚",
    "costs.hotels.total": "住宿小計",
    "costs.tours.title": "行程",
    "costs.klook.day2": "Klook · 第二天烏布一日遊",
    "costs.klook.day3": "Klook · 第三天烏魯瓦圖與凱卡克火舞",
    "costs.tours.total": "行程小計",
    "costs.grand.total": "預估總計",
    "costs.note": "尚未包含:交通、餐飲與門票費用。",

    "footer.text": "峇里島 2026 · 圖片來源:Wikimedia Commons(CC / 公有領域)",

    "lang.label": "語言",
    "lang.en": "EN",
    "lang.zh": "中文",
  },
};

// ---------- Apply translations ----------
function applyLang(lang) {
  const dict = translations[lang];
  if (!dict) return;
  document.documentElement.lang = dict["html.lang"];
  document.title = dict["doc.title"];

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) el.textContent = dict[key];
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const key = el.getAttribute("data-i18n-aria");
    if (dict[key] !== undefined) el.setAttribute("aria-label", dict[key]);
  });

  document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.getAttribute("data-lang-btn") === lang);
  });

  try {
    localStorage.setItem("baliPlanLang", lang);
  } catch (e) {
    // localStorage unavailable — ignore
  }
}

// ---------- Init ----------
document.addEventListener("DOMContentLoaded", () => {
  let saved = "en";
  try {
    saved = localStorage.getItem("baliPlanLang") || "en";
  } catch (e) {
    // ignore
  }
  applyLang(saved);

  document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLang(btn.getAttribute("data-lang-btn"));
    });
  });
});
