/**
 * Topic registry for the 36-programmatic-SEO expansion of terbalikpenang.com.
 * Each topic is a unique URL (/<slug>) covering an independent search intent.
 * Content is trilingual (ms default / en / zh) to match the homepage i18n.
 * Facts follow the same "verify with operator" policy as the homepage:
 * ticket prices / exact timings are flagged, never invented.
 */

export type Lang = "ms" | "en" | "zh";
export type TopicGroup = "decision" | "transport" | "photo" | "itinerary" | "culture" | "audience";

export interface TopicBlock {
  heading: string;
  body: string;
}
export interface TopicFaq {
  q: string;
  a: string;
}
export interface TopicContent {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  blocks: TopicBlock[];
  faqs: TopicFaq[];
}
export interface Topic {
  slug: string;
  group: TopicGroup;
  updated: string;
  ms: TopicContent;
  en: TopicContent;
  zh: TopicContent;
}

export const TOPICS: Topic[] = [
  /* ============================ MODULE A · DECISION ============================ */
  {
    slug: "ticket-price",
    group: "decision",
    updated: "2026-10-19",
    ms: {
      metaTitle: "Harga Tiket Muzium Terbalik Penang 2026",
      metaDescription: "Panduan harga tiket Muzium Terbalik Penang: dewasa, kanak-kanak, MyKad. Sahkan kadar semasa dengan operator.",
      h1: "Harga Tiket Muzium Terbalik",
      lead: "Harga tiket adalah perkara paling kerap ditanya — dan paling kerap berubah. Halaman ini mengumpulkan julat yang perlu anda tahu sebelum sampai.",
      blocks: [
        { heading: "Kategori tiket", body: "Muzium biasanya membezakan tiket dewasa, kanak-kanak dan pemegang MyKad (kad pengenalan Malaysia). Tanya operator tentang had umur kanak-kanak dan dokumen yang diperlukan." },
        { heading: "Sahkan sebelum datang", body: "Panduan ini tidak menyenaraikan angka harga tetap kerana kadar berubah. Semak terus dengan operator atau kaunter rasmi pada tarikh lawatan anda." },
        { heading: "Elak platform pihak ketiga", body: "Pakej pelancongan pihak ketiga tidak semestinya tiket masuk muzium. Membeli terus di kaunter lebih selamat dan lebih jelas." },
      ],
      faqs: [
        { q: "Berapakah harga tiket Muzium Terbalik Penang?", a: "Harga tidak disahkan dalam panduan ini. Hubungi operator untuk kadar dewasa, kanak-kanak dan pemegang MyKad pada tarikh lawatan." },
        { q: "Adakah ada diskaun MyKad?", a: "Tanya operator tentang kelayakan MyKad, dokumen dan diskaun. Jangan andaikan tanpa pengesahan rasmi." },
        { q: "Perlu tempahan lebih awal?", a: "Biasanya tidak perlu, tetapi pada cuti sekolah atau hujung minggu sibuk, tiba awal mengelakkan barisan panjang." },
      ],
    },
    en: {
      metaTitle: "Upside Down Museum Penang Ticket Price 2026",
      metaDescription: "Upside Down Museum Penang ticket price guide: adult, child and MyKad categories. Confirm current rates with the operator.",
      h1: "Upside Down Museum Ticket Price",
      lead: "Ticket price is the single most-searched question — and the one that changes most often. This page gathers the categories you need to know before you arrive.",
      blocks: [
        { heading: "Ticket categories", body: "The museum usually separates adult, child and MyKad (Malaysian ID) tickets. Ask the operator about the child age limit and required documents." },
        { heading: "Confirm before you come", body: "This guide does not list fixed prices because rates change. Check directly with the operator or the official counter on your visit date." },
        { heading: "Avoid third-party bundles", body: "Third-party tour packages are not necessarily museum admission. Buying at the counter is safer and clearer." },
      ],
      faqs: [
        { q: "What is the Upside Down Museum Penang ticket price?", a: "Prices are not verified in this guide. Contact the operator for adult, child and MyKad rates on your visit date." },
        { q: "Is there a MyKad discount?", a: "Ask the operator about MyKad eligibility, documents and discounts. Do not assume without official confirmation." },
        { q: "Do I need to book in advance?", a: "Usually not, but during school holidays or busy weekends, arriving early avoids long queues." },
      ],
    },
    zh: {
      metaTitle: "槟城颠倒博物馆门票价格 2026",
      metaDescription: "槟城颠倒博物馆门票价格指南：成人、儿童与 MyKad 类别。请以运营方公布的最新票价为准。",
      h1: "颠倒博物馆门票价格",
      lead: "门票价格是被搜索最多、也最容易变动的问题。本页整理你出发前必须知道的价格分类。",
      blocks: [
        { heading: "票种分类", body: "博物馆通常区分成人票、儿童票与 MyKad（马来西亚身份证）票。请向运营方确认儿童年龄限制与所需证件。" },
        { heading: "出发前先确认", body: "本指南不列出固定价格，因为票价会变动。请于到访当天直接向运营方或官方柜台确认。" },
        { heading: "避开第三方套餐", body: "第三方旅游套餐不等同博物馆入场票。在柜台直接购票更稳妥、更清楚。" },
      ],
      faqs: [
        { q: "槟城颠倒博物馆门票多少钱？", a: "本指南未核实具体价格。请于到访当天联系运营方确认成人、儿童与 MyKad 票价。" },
        { q: "有 MyKad 优惠吗？", a: "请向运营方询问 MyKad 资格、证件与优惠，切勿未经官方确认便假设。" },
        { q: "需要提前预约吗？", a: "通常不需要，但学校假期或周末拥挤时段，早到可避免排长队。" },
      ],
    },
  },
  {
    slug: "opening-hours",
    group: "decision",
    updated: "2026-10-19",
    ms: {
      metaTitle: "Waktu Operasi Muzium Terbalik Penang",
      metaDescription: "Waktu buka Muzium Terbalik Penang 09:30–18:30, kemasukan terakhir 17:45. Tip elak orang ramai.",
      h1: "Waktu Operasi & Masa Terbaik",
      lead: "Muzium ini dibuka setiap hari, tetapi masa kemasukan terakhir lebih awal daripada waktu tutup — perkara yang ramai pelawat terlepas pandang.",
      blocks: [
        { heading: "Waktu asas", body: "Menurut Penang Global Tourism, waktu operasi ialah 09:30–18:30 dengan kemasukan terakhir pada 17:45. Sahkan perubahan musim atau cuti dengan operator." },
        { heading: "Masa paling sunyi", body: "Hari bekerja dan waktu pembukaan 09:30 memberi latar paling bersih untuk foto tanpa orang lalu-lalang." },
        { heading: "Rancang 60 minit", body: "Sediakan sekurang-kurangnya sejam untuk melawat semua ruang dan bergambar dengan tenang." },
      ],
      faqs: [
        { q: "Pukul berapakah Muzium Terbalik tutup?", a: "Waktu operasi 09:30–18:30, kemasukan terakhir 17:45 mengikut Penang Global Tourism. Sahkan dengan operator." },
        { q: "Buka pada hari cuti umum?", a: "Muzium biasanya dibuka setiap hari, tetapi waktu cuti mungkin berbeza. Semak dengan operator sebelum pergi." },
        { q: "Bila masa paling kurang orang?", a: "Hari bekerja atau sejurus selepas pembukaan 09:30 adalah waktu paling tenang untuk bergambar." },
      ],
    },
    en: {
      metaTitle: "Upside Down Museum Penang Opening Hours",
      metaDescription: "Upside Down Museum Penang hours 09:30–18:30, last admission 17:45. Tips to avoid crowds.",
      h1: "Opening Hours & Best Time",
      lead: "The museum opens daily, but the last admission is earlier than closing time — a detail many visitors miss.",
      blocks: [
        { heading: "Base hours", body: "According to Penang Global Tourism, hours are 09:30–18:30 with last admission at 17:45. Confirm seasonal or holiday changes with the operator." },
        { heading: "Quietest window", body: "Weekdays and the 09:30 opening give the cleanest backgrounds for photos without passers-by." },
        { heading: "Plan for 60 minutes", body: "Allow at least an hour to see all rooms and take photos at a relaxed pace." },
      ],
      faqs: [
        { q: "What time does the Upside Down Museum close?", a: "Hours are 09:30–18:30 with last admission at 17:45 per Penang Global Tourism. Confirm with the operator." },
        { q: "Open on public holidays?", a: "It usually opens daily, but holiday hours may differ. Check with the operator before going." },
        { q: "When is it least crowded?", a: "Weekdays or right after the 09:30 opening are the calmest windows for photos." },
      ],
    },
    zh: {
      metaTitle: "槟城颠倒博物馆开放时间",
      metaDescription: "槟城颠倒博物馆开放时间 09:30–18:30，最晚入场 17:45。避开人潮的小提示。",
      h1: "开放时间与最佳时段",
      lead: "博物馆每日开放，但最晚入场比关门时间更早——这是许多游客忽略的细节。",
      blocks: [
        { heading: "基本时段", body: "据槟城旅游局，开放时间为 09:30–18:30，最晚入场 17:45。请向运营方确认季节或假日的变动。" },
        { heading: "最安静的时段", body: "工作日与上午 09:30 刚开门时，背景最干净，没有路人干扰拍照。" },
        { heading: "预留一小时", body: "建议至少安排一小时，从容逛完所有房间并拍照。" },
      ],
      faqs: [
        { q: "颠倒博物馆几点关门？", a: "据槟城旅游局，开放 09:30–18:30，最晚入场 17:45。请向运营方确认。" },
        { q: "公共假期开放吗？", a: "通常每日开放，但假日时段可能不同，出发前请向运营方确认。" },
        { q: "什么时候人最少？", a: "工作日或上午 09:30 刚开门，是最适合拍照的安静时段。" },
      ],
    },
  },
  {
    slug: "buy-tickets",
    group: "decision",
    updated: "2026-10-19",
    ms: {
      metaTitle: "Cara Beli Tiket Muzium Terbalik (Online vs Kaunter)",
      metaDescription: "Panduan membeli tiket Muzium Terbalik Penang: online berbanding kaunter, dan mengapa elak platform pihak ketiga.",
      h1: "Cara Beli Tiket",
      lead: "Sama ada membeli secara online atau di kaunter, keputusan bergantung kepada gaya perjalanan anda. Halaman ini membandingkannya secara jujur.",
      blocks: [
        { heading: "Kaunter terus", body: "Membeli di kaunter rasmi memberi kepastian harga dan kemasukan serta-merta. Tiada yuran platform pihak ketiga." },
        { heading: "Online rasmi", body: "Jika operator menawarkan saluran online rasmi, anda boleh menyemak jadual lebih awal. Pastikan ia laman rasmi, bukan agregator." },
        { heading: "Tanda amaran", body: "Laman OTA pihak ketiga (Klook, Trip.com dan seumpamanya) tidak disyorkan; mereka mungkin menambah harga atau menjual pakej berbeza." },
      ],
      faqs: [
        { q: "Bolehkah beli tiket online?", a: "Jika operator ada saluran online rasmi, ya. Sahkan ia laman rasmi dan bukan platform agregator pihak ketiga." },
        { q: "Adakah lebih murah online?", a: "Tidak semestinya. Kaunter rasmi selalunya paling jelas. Bandingkan sebelum membayar." },
        { q: "Kenapa elak platform pihak ketiga?", a: "Agregator mungkin mengenakan tambahan atau menjual pakej berbeza daripada tiket masuk muzium." },
      ],
    },
    en: {
      metaTitle: "How to Buy Upside Down Museum Tickets (Online vs Counter)",
      metaDescription: "Upside Down Museum Penang ticket buying guide: online vs counter, and why avoid third-party platforms.",
      h1: "How to Buy Tickets",
      lead: "Whether to buy online or at the counter depends on your travel style. This page compares them honestly.",
      blocks: [
        { heading: "At the counter", body: "Buying at the official counter gives price certainty and immediate entry, with no third-party platform fee." },
        { heading: "Official online", body: "If the operator offers an official online channel, you can check schedules earlier. Make sure it is the official site, not an aggregator." },
        { heading: "Red flag", body: "Third-party OTA platforms (Klook, Trip.com and the like) are not recommended; they may add fees or sell different packages." },
      ],
      faqs: [
        { q: "Can I buy tickets online?", a: "If the operator has an official online channel, yes. Confirm it is the official site and not a third-party aggregator." },
        { q: "Is online cheaper?", a: "Not necessarily. The official counter is usually the clearest. Compare before paying." },
        { q: "Why avoid third-party platforms?", a: "Aggregators may add fees or sell packages different from museum admission." },
      ],
    },
    zh: {
      metaTitle: "如何购买颠倒博物馆门票（线上 vs 柜台）",
      metaDescription: "槟城颠倒博物馆购票指南：线上与柜台比较，以及为何应避开第三方平台。",
      h1: "如何购买门票",
      lead: "在线购票还是柜台购票，取决于你的旅行方式。本页诚实比较两者。",
      blocks: [
        { heading: "柜台直接买", body: "在官方柜台购票价格确定、即时入场，且没有第三方平台费用。" },
        { heading: "官方线上", body: "若运营方提供官方线上渠道，可提前查看时段。请确认是官方网站，而非聚合平台。" },
        { heading: "警示信号", body: "不建议使用第三方 OTA 平台（Klook、Trip.com 等）；它们可能加价或售卖与入场票不同的套餐。" },
      ],
      faqs: [
        { q: "可以线上购票吗？", a: "若运营方有官方线上渠道即可。请确认是官方网站，而非第三方聚合平台。" },
        { q: "线上更便宜吗？", a: "未必。官方柜台通常最清楚。付款前请比较。" },
        { q: "为何避开第三方平台？", a: "聚合平台可能加收费用，或售卖与博物馆入场票不同的套餐。" },
      ],
    },
  },
  {
    slug: "whats-inside",
    group: "decision",
    updated: "2026-10-19",
    ms: {
      metaTitle: "Apa di Dalam Muzium Terbalik Penang?",
      metaDescription: "Panduan jujur isi Muzium Terbalik Penang: bilangan ruang tematik, masa lawatan dan apa yang membuatkan ilusi berfungsi.",
      h1: "Apa yang Ada di Dalam?",
      lead: "Sebelum membayar, ramai yang tertanya apa sebenarnya di dalam sebuah 'muzium terbalik'. Berikut gambaran jujur tanpa hype.",
      blocks: [
        { heading: "Ruang tematik", body: "Muzium menyusun semula ruang tamu, dapur, ruang makan dan adegan jalanan George Town ke dalam set songsang. Kira-kira enam ruang tematik dinamakan biasanya dipamerkan." },
        { heading: "Rahsia ilusi", body: "Tipu muslihatnya bukan hanya perabot di siling, tetapi sudut kamera dan pose yang betul. Kakitangan biasanya memberi tunjuk ajar." },
        { heading: "Masa lawatan", body: "Pelawat biasanya meluangkan 45–60 minit. Ruang kecil, jadi kumpulan besar mungkin perlu bergilir." },
      ],
      faqs: [
        { q: "Berapa banyak bilik di Muzium Terbalik?", a: "Kira-kira enam ruang tematik dengan set songsang. Bilangan tepat sahkan dengan operator." },
        { q: "Bolehkah saya menyentuh set?", a: "Ikut peraturan operator tentang sentuhan dan penggunaan set. Keselamatan diutamakan." },
        { q: "Sesuai untuk kanak-kanak?", a: "Terokai halaman 'Dengan Kanak-kanak' untuk panduan umur dan keselamatan." },
      ],
    },
    en: {
      metaTitle: "What's Inside Upside Down Museum Penang?",
      metaDescription: "Honest walkthrough of Upside Down Museum Penang: themed rooms, visit length and how the illusion works.",
      h1: "What's Inside?",
      lead: "Before paying, many wonder what is actually inside an 'upside-down museum'. Here is an honest picture without hype.",
      blocks: [
        { heading: "Themed rooms", body: "The museum rearranges living rooms, kitchens, dining spaces and George Town street scenes into inverted sets. Roughly six themed rooms are usually on display." },
        { heading: "The illusion trick", body: "The trick is not just furniture on the ceiling but the right camera angle and pose. Staff usually offer guidance." },
        { heading: "Visit length", body: "Visitors usually spend 45–60 minutes. Spaces are compact, so large groups may take turns." },
      ],
      faqs: [
        { q: "How many rooms are in the Upside Down Museum?", a: "Roughly six themed rooms with inverted sets. Confirm the exact count with the operator." },
        { q: "Can I touch the sets?", a: "Follow the operator's rules on touching and set use. Safety comes first." },
        { q: "Is it suitable for children?", a: "See the 'With Kids' page for age and safety guidance." },
      ],
    },
    zh: {
      metaTitle: "槟城颠倒博物馆里面有什么？",
      metaDescription: "槟城颠倒博物馆诚实导览：主题房间、参观时长与错觉如何产生。",
      h1: "里面有什么？",
      lead: "付钱之前，许多人好奇『颠倒博物馆』里面究竟是什么。以下是不加炒作的如实描绘。",
      blocks: [
        { heading: "主题房间", body: "博物馆把客厅、厨房、餐厅与乔治市街景重新布置成倒置场景。通常展示约六个主题空间。" },
        { heading: "错觉的诀窍", body: "诀窍不只是挂在天花板的家具，而是正确的镜头角度与摆位。工作人员通常会给予指导。" },
        { heading: "参观时长", body: "游客通常花费 45–60 分钟。空间紧凑，大团体可能需要轮流。" },
      ],
      faqs: [
        { q: "颠倒博物馆有几间房？", a: "约六个倒置场景主题房间。确切数量请向运营方确认。" },
        { q: "可以触摸布景吗？", a: "请遵守运营方关于触摸与布景使用的规定。安全第一。" },
        { q: "适合带小朋友吗？", a: "请参阅『亲子同游』页了解年龄与安全指引。" },
      ],
    },
  },
  {
    slug: "is-it-worth-it",
    group: "decision",
    updated: "2026-10-19",
    ms: {
      metaTitle: "Berbaloi Ke Muzium Terbalik Penang?",
      metaDescription: "Ulasan jujur 2026: kebaikan, kelemahan dan kumpulan yang sesuai untuk Muzium Terbalik Penang.",
      h1: "Berbaloi Ke?",
      lead: "Dengan rating 4.2/5 daripada 5,866 ulasan Google Maps, ramai yang bertanya sama ada ia berbaloi. Berikut penilaian neutral.",
      blocks: [
        { heading: "Yang disukai", body: "Pengalaman fotografi interaktif yang ringkas, lokasi di tengah warisan George Town, dan sesuai untuk keluarga atau kumpulan kawan." },
        { heading: "Kelemahan", body: "Ruang agak kecil, jadi pada waktu sibuk mungkin sesak. Ia juga lebih tentang bergambar daripada pameran mendalam." },
        { heading: "Kumpulan sesuai", body: "Pelancong yang mahukan kenangan visual cepat, keluarga dengan anak, dan sesiapa yang sudah berjalan di sekitar George Town." },
      ],
      faqs: [
        { q: "Adakah Muzium Terbalik berbaloi?", a: "Bagi pelawat yang mahukan pengalaman bergambar interaktif dan lokasi warisan, ya. Jika anda cari muzium tradisional mendalam, mungkin tidak." },
        { q: "Berapa lama masa diperlukan?", a: "Kira-kira 45–60 minit sudah mencukupi untuk semua ruang." },
        { q: "Lebih baik dari muzium 3D lain?", a: "Ia berbeza dalam tumpuan; lihat halaman 'Berbanding Tarikan Lain' untuk perbandingan." },
      ],
    },
    en: {
      metaTitle: "Is Upside Down Museum Penang Worth It?",
      metaDescription: "Honest 2026 review: pros, cons and who it suits at Upside Down Museum Penang.",
      h1: "Is It Worth It?",
      lead: "With a 4.2/5 from 5,866 Google Maps reviews, many ask whether it is worth it. Here is a neutral verdict.",
      blocks: [
        { heading: "What people like", body: "A compact interactive photo experience, a spot inside George Town heritage, and it suits families or friend groups." },
        { heading: "The downsides", body: "Spaces are fairly small, so it can get crowded at peak times. It is also more about photos than deep exhibits." },
        { heading: "Who it suits", body: "Travellers wanting a quick visual memory, families with kids, and anyone already walking around George Town." },
      ],
      faqs: [
        { q: "Is the Upside Down Museum worth it?", a: "For visitors wanting an interactive photo experience and a heritage location, yes. If you seek a traditional in-depth museum, maybe not." },
        { q: "How long do I need?", a: "About 45–60 minutes covers all rooms comfortably." },
        { q: "Better than other 3D museums?", a: "It differs in focus; see the 'vs Other Attractions' page for a comparison." },
      ],
    },
    zh: {
      metaTitle: "槟城颠倒博物馆值得去吗？",
      metaDescription: "2026 诚实评测：槟城颠倒博物馆的优点、缺点与适合人群。",
      h1: "值得去吗？",
      lead: "在 Google 地图获得 4.2/5、共 5,866 条评价，许多人好奇是否值得。以下给出中立判断。",
      blocks: [
        { heading: "受欢迎之处", body: "紧凑的互动拍照体验、位于乔治市世遗核心的位置，适合家庭或朋友结伴。" },
        { heading: "不足之处", body: "空间偏小，高峰时段可能拥挤；且更偏重拍照而非深度展陈。" },
        { heading: "适合人群", body: "想要快速视觉回忆的旅客、带孩子的家庭，以及本就在乔治市散步的人。" },
      ],
      faqs: [
        { q: "颠倒博物馆值得去吗？", a: "若你想要互动拍照体验与世遗地段，值得。若想找传统深度博物馆，或许不然。" },
        { q: "需要多久？", a: "约 45–60 分钟即可从容逛完所有房间。" },
        { q: "比其他 3D 博物馆更好吗？", a: "侧重点不同；请参阅『与其他景点比较』页做对比。" },
      ],
    },
  },
  {
    slug: "vs-other-attractions",
    group: "decision",
    updated: "2026-10-19",
    ms: {
      metaTitle: "Muzium Terbalik vs Tarikan Lain di Penang",
      metaDescription: "Perbandingan Muzium Terbalik Penang dengan muzium interaktif lain: harga, masa dan kumpulan sasaran.",
      h1: "Berbanding Tarikan Lain",
      lead: "Penang mempunyai beberapa tarikan bergambar interaktif. Halaman ini membantu anda memilih mengikut gaya perjalanan.",
      blocks: [
        { heading: "Fokus berbeza", body: "Muzium Terbalik menumpu pada ilusi ruang songsang. Tarikan lain mungkin menumpu pada seni 3D, sejarah atau pemandangan." },
        { heading: "Masa & harga", body: "Ia biasanya lebih pendek (45–60 minit) dan padat. Bandingkan dengan tarikan yang lebih besar jika anda ada seharian." },
        { heading: "Lokasi", body: "Lokasinya di teras warisan George Town, mudah digabungkan dengan jalan kaki seni jalanan dan makanan." },
      ],
      faqs: [
        { q: "Muzium Terbalik atau muzium 3D?", a: "Pilih Terbalik jika anda mahukan ilusi ruang songsang; pilih 3D jika lebih suka lukisan lantai interaktif." },
        { q: "Bolehkah lawat beberapa tarikan sehari?", a: "Ya, lokasinya berdekatan. Lihat halaman 'Seharian di Penang'." },
        { q: "Yang manakah paling mesra bajet?", a: "Bandingkan kadar rasmi setiap tarikan; elak pakej pihak ketiga yang mungkin lebih mahal." },
      ],
    },
    en: {
      metaTitle: "Upside Down Museum vs Other Penang Attractions",
      metaDescription: "Upside Down Museum Penang compared with other interactive attractions: price, time and audience.",
      h1: "Vs Other Attractions",
      lead: "Penang has several interactive photo attractions. This page helps you choose by travel style.",
      blocks: [
        { heading: "Different focus", body: "The Upside Down Museum focuses on inverted-space illusion. Others may focus on 3D art, history or views." },
        { heading: "Time & price", body: "It is usually shorter (45–60 minutes) and compact. Compare with larger attractions if you have a full day." },
        { heading: "Location", body: "It sits in George Town's heritage core, easy to combine with street art walks and food." },
      ],
      faqs: [
        { q: "Upside Down or 3D museum?", a: "Pick Upside Down for inverted-space illusion; pick 3D for interactive floor paintings." },
        { q: "Can I visit several attractions a day?", a: "Yes, they are close together. See the 'Full Day in Penang' page." },
        { q: "Which is most budget-friendly?", a: "Compare each attraction's official rate; avoid third-party bundles that may cost more." },
      ],
    },
    zh: {
      metaTitle: "颠倒博物馆 vs 槟城其他景点",
      metaDescription: "槟城颠倒博物馆与其他互动景点比较：价格、时长与受众。",
      h1: "与其他景点比较",
      lead: "槟城有几处互动拍照景点。本页按旅行风格帮你选择。",
      blocks: [
        { heading: "重点不同", body: "颠倒博物馆主打空间倒置错觉；其他景点可能侧重 3D 艺术、历史或景观。" },
        { heading: "时长与价格", body: "它通常更短（45–60 分钟）且紧凑。若有一整天，可与其他大型景点比较。" },
        { heading: "位置", body: "位于乔治市世遗核心，易于结合街头艺术散步与美食。" },
      ],
      faqs: [
        { q: "选颠倒博物馆还是 3D 博物馆？", a: "想要空间倒置错觉选颠倒；喜欢互动地面彩绘选 3D。" },
        { q: "一天能逛多个景点吗？", a: "可以，彼此邻近。请参阅『槟城一日游』页。" },
        { q: "哪个最划算？", a: "比较各景点官方票价；避开可能更贵的第三方套餐。" },
      ],
    },
  },
  {
    slug: "faqs",
    group: "decision",
    updated: "2026-10-19",
    ms: {
      metaTitle: "Soalan Lazim Muzium Terbalik Penang",
      metaDescription: "Jawapan kepada soalan lazim: tiket, waktu, foto, kanak-kanak, hujan dan akses Muzium Terbalik Penang.",
      h1: "Soalan Lazim",
      lead: "Kumpulan jawapan ringkas untuk perkara yang paling kerap ditanya sebelum anda pergi.",
      blocks: [
        { heading: "Tiket & waktu", body: "Harga dan waktu kemasukan berubah; sahkan dengan operator. Waktu operasi 09:30–18:30, kemasukan terakhir 17:45." },
        { heading: "Foto & kanak-kanak", body: "Fotografi interaktif dibenarkan ikut peraturan operator. Untuk kanak-kanak, baca halaman 'Dengan Kanak-kanak'." },
        { heading: "Akses & cuaca", body: "Muzium adalah tertutup — sesuai walaupun hujan. Lihat halaman 'Cara Ke Sini' untuk pengangkutan." },
      ],
      faqs: [
        { q: "Berapa lama masa diperlukan?", a: "Kira-kira 1 jam untuk semua ruang dan gambar." },
        { q: "Bolehkah bergambar di dalam?", a: "Ya, fotografi interaktif dibenarkan ikut peraturan operator." },
        { q: "Bagaimana jika hujan?", a: "Muzium tertutup, sesuai dalam apa jua cuaca." },
      ],
    },
    en: {
      metaTitle: "Upside Down Museum Penang FAQs",
      metaDescription: "Answers to common questions: tickets, hours, photos, kids, rain and access at Upside Down Museum Penang.",
      h1: "Frequently Asked Questions",
      lead: "A collection of short answers to the things people ask most before they go.",
      blocks: [
        { heading: "Tickets & hours", body: "Prices and admission times change; confirm with the operator. Hours are 09:30–18:30, last admission 17:45." },
        { heading: "Photos & kids", body: "Interactive photography is allowed per operator rules. For children, read the 'With Kids' page." },
        { heading: "Access & weather", body: "The museum is indoors — fine in any weather. See 'Getting Here' for transport." },
      ],
      faqs: [
        { q: "How long do I need?", a: "About 1 hour for all rooms and photos." },
        { q: "Can I take photos inside?", a: "Yes, interactive photography is allowed per operator rules." },
        { q: "What if it rains?", a: "The museum is indoors, suitable in any weather." },
      ],
    },
    zh: {
      metaTitle: "槟城颠倒博物馆常见问题",
      metaDescription: "常见问题解答：门票、时间、拍照、儿童、雨天与交通——槟城颠倒博物馆。",
      h1: "常见问题",
      lead: "出发前大家最关心的问题，这里给出简短答案。",
      blocks: [
        { heading: "门票与时间", body: "价格与入场时段会变动，请向运营方确认。开放 09:30–18:30，最晚入场 17:45。" },
        { heading: "拍照与儿童", body: "互动拍照依运营方规定允许。儿童部分请阅读『亲子同游』页。" },
        { heading: "交通与天气", body: "博物馆为室内，任何天气都适合。交通见『如何抵达』页。" },
      ],
      faqs: [
        { q: "需要多久？", a: "约 1 小时可逛完所有房间并拍照。" },
        { q: "馆内可以拍照吗？", a: "可以，互动拍照依运营方规定允许。" },
        { q: "下雨怎么办？", a: "博物馆为室内，任何天气都适合。" },
      ],
    },
  },
  {
    slug: "address-map",
    group: "decision",
    updated: "2026-10-19",
    ms: {
      metaTitle: "Alamat & Peta Muzium Terbalik Penang",
      metaDescription: "Alamat penuh 45 Lebuh Kimberley, George Town, waktu, telefon dan peta Google Maps Muzium Terbalik Penang.",
      h1: "Alamat & Peta",
      lead: "Cari rumah kedai biru di Lebuh Kimberley — titik mula yang betul untuk hari anda yang terbalik.",
      blocks: [
        { heading: "Alamat penuh", body: "45, Lebuh Kimberley, George Town, 10100 George Town, Pulau Pinang, Malaysia. Cari 'Upside Down Museum Penang' dalam Google Maps." },
        { heading: "Hubungi", body: "Telefon: +60 4-264 2660. Untuk tiket dan waktu, hubungi operator terus." },
        { heading: "Koordinat", body: "Titik rujukan: lebih kurang 5.4158° N, 100.3335° E (Plus Code C88M+8C). Gunakan peta untuk navigasi tepat." },
      ],
      faqs: [
        { q: "Di manakah Muzium Terbalik Penang?", a: "Di 45 Lebuh Kimberley, George Town, dalam teras warisan Pulau Pinang." },
        { q: "Apakah kod pos?", a: "10100 George Town, Pulau Pinang." },
        { q: "Bagaimanakah mendapatkan arah?", a: "Gunakan butang peta ke Google Maps; sebut alamat penuh kepada pemandu e-hailing." },
      ],
    },
    en: {
      metaTitle: "Upside Down Museum Penang Address & Map",
      metaDescription: "Full address 45 Lebuh Kimberley, George Town, hours, phone and Google Maps for Upside Down Museum Penang.",
      h1: "Address & Map",
      lead: "Find the blue shophouse on Lebuh Kimberley — the right starting point for your flipped day.",
      blocks: [
        { heading: "Full address", body: "45, Lebuh Kimberley, George Town, 10100 George Town, Pulau Pinang, Malaysia. Search 'Upside Down Museum Penang' on Google Maps." },
        { heading: "Contact", body: "Phone: +60 4-264 2660. For tickets and hours, contact the operator directly." },
        { heading: "Coordinates", body: "Reference point: about 5.4158° N, 100.3335° E (Plus Code C88M+8C). Use the map for precise navigation." },
      ],
      faqs: [
        { q: "Where is the Upside Down Museum Penang?", a: "At 45 Lebuh Kimberley, George Town, inside Penang's heritage core." },
        { q: "What is the postcode?", a: "10100 George Town, Pulau Pinang." },
        { q: "How do I get directions?", a: "Use the map button to Google Maps; give the full address to your e-hailing driver." },
      ],
    },
    zh: {
      metaTitle: "槟城颠倒博物馆地址与地图",
      metaDescription: "槟城颠倒博物馆完整地址 45 Lebuh Kimberley、乔治市、开放时间、电话与 Google 地图。",
      h1: "地址与地图",
      lead: "找到金伯利街的蓝色店屋——这是你颠倒一天的正确起点。",
      blocks: [
        { heading: "完整地址", body: "马来西亚槟城乔治市金伯利街 45 号，邮编 10100。在 Google 地图搜索『Upside Down Museum Penang』。" },
        { heading: "联系方式", body: "电话：+60 4-264 2660。门票与时间请直接联系运营方。" },
        { heading: "坐标", body: "参考点：约北纬 5.4158°、东经 100.3335°（Plus Code C88M+8C）。用地图做精确导航。" },
      ],
      faqs: [
        { q: "槟城颠倒博物馆在哪里？", a: "位于槟城世遗核心区乔治市金伯利街 45 号。" },
        { q: "邮政编码是多少？", a: "乔治市 10100，槟城。" },
        { q: "如何获取路线？", a: "使用地图按钮打开 Google 地图；把完整地址报给网约车司机。" },
      ],
    },
  },

  /* ============================ MODULE B · TRANSPORT ============================ */
  {
    slug: "how-to-get-there",
    group: "transport",
    updated: "2026-10-19",
    ms: {
      metaTitle: "Cara Ke Muzium Terbalik Penang",
      metaDescription: "Panduan pengangkutan ke Muzium Terbalik: dari George Town, Komtar, jeti dan e-hailing. Jarak berjalan kaki.",
      h1: "Cara Ke Sini",
      lead: "Muzium ini terletak di teras warisan, jadi ia mudah dihubungkan dengan bas, e-hailing atau berjalan kaki dari mercu tanda berdekatan.",
      blocks: [
        { heading: "Dari teras warisan", body: "Jika anda sudah di sekitar Armenian Street, Komtar atau seni jalanan, masukkan muzium ke dalam laluan jalan kaki anda." },
        { heading: "E-hailing & teksi", body: "Cari 'Upside Down Museum Penang' dan minta pemandu berhenti di hadapan rumah kedai biru." },
        { heading: "Bas Rapid Penang", body: "Naik bas ke arah George Town atau Komtar, kemudian sambung berjalan kaki jarak dekat. Semak aplikasi rasmi untuk jadual." },
      ],
      faqs: [
        { q: "Berapa jauh dari Komtar?", a: "Kira-kira 10–15 minit berjalan kaki dari Komtar ke Lebuh Kimberley." },
        { q: "Bolehkah berjalan kaki dari jeti?", a: "Ya, jeti utama George Town berjarak berjalan kaki singkat melalui kawasan warisan." },
        { q: "Bas mana yang berhampiran?", a: "Laluan Rapid Penang ke George Town/Komtar; turun dan jalan kaki ke Lebuh Kimberley." },
      ],
    },
    en: {
      metaTitle: "How to Get to Upside Down Museum Penang",
      metaDescription: "Transport guide to Upside Down Museum: from George Town, Komtar, jetties and e-hailing. Walking distances.",
      h1: "How to Get Here",
      lead: "The museum sits in the heritage core, so it connects easily by bus, e-hailing or on foot from nearby landmarks.",
      blocks: [
        { heading: "From the heritage quarter", body: "If you are already around Armenian Street, Komtar or the street art, fold the museum into your walking route." },
        { heading: "E-hailing & taxi", body: "Search 'Upside Down Museum Penang' and ask the driver to stop right in front of the blue shophouse." },
        { heading: "Rapid Penang buses", body: "Take a bus toward George Town or Komtar, then continue on a short walk. Check the official app for schedules." },
      ],
      faqs: [
        { q: "How far is it from Komtar?", a: "About a 10–15 minute walk from Komtar to Lebuh Kimberley." },
        { q: "Can I walk from the jetty?", a: "Yes, George Town's main jetties are a short heritage walk away." },
        { q: "Which bus goes nearby?", a: "Rapid Penang routes to George Town/Komtar; alight and walk to Lebuh Kimberley." },
      ],
    },
    zh: {
      metaTitle: "如何前往槟城颠倒博物馆",
      metaDescription: "槟城颠倒博物馆交通指南：从乔治市、光大大厦、码头与网约车。步行距离。",
      h1: "如何抵达",
      lead: "博物馆位于世遗核心区，因此从附近地标搭巴士、网约车或步行都很方便。",
      blocks: [
        { heading: "从世遗区出发", body: "若你本就在亚美尼亚街、光大大厦或街头艺术区，可把博物馆并入步行路线。" },
        { heading: "网约车与计程车", body: "搜索『Upside Down Museum Penang』，让司机停在蓝色店屋正门口。" },
        { heading: "快捷通巴士", body: "搭乘前往乔治市或光大大厦的 Rapid Penang 路线，下车后短步到达。请查官方 App 班次。" },
      ],
      faqs: [
        { q: "离光大大厦多远？", a: "从光大大厦步行到金伯利街约 10–15 分钟。" },
        { q: "能从码头步行吗？", a: "可以，乔治市主要码头步行穿过世遗区即到。" },
        { q: "哪路巴士经过？", a: "Rapid Penang 往乔治市/光大的路线；下车步行至金伯利街。" },
      ],
    },
  },
  {
    slug: "parking",
    group: "transport",
    updated: "2026-10-19",
    ms: {
      metaTitle: "Tempat Letak Kereta Muzium Terbalik Penang",
      metaDescription: "Panduan parking: tempat letak kereta awam berhampiran Komtar dan berjalan kaki ke Lebuh Kimberley.",
      h1: "Tempat Letak Kereta",
      lead: "Letak kereta di teras warisan George Town sangat terhad. Halaman ini memberi pilihan praktikal.",
      blocks: [
        { heading: "Had tepi jalan", body: "Parkir tepi jalan di teras warisan sangat sukar dan dihadkan masa. Jangan harap tempat di hadapan muzium." },
        { heading: "Komtar berdekatan", body: "Gunakan tempat letak kereta awam atau bertingkat berhampiran Komtar, kemudian berjalan kaki atau e-hailing jarak pendek." },
        { heading: "Tip", body: "Jika memandu, parkir jauh sedikit dan jalan kaki melalui lorong warisan — lebih tenang dan lebih mudah." },
      ],
      faqs: [
        { q: "Ada parking di hadapan muzium?", a: "Tidak dijamin. Parkir tepi jalan terhad; lebih baik gunakan parkir awam berhampiran Komtar." },
        { q: "Berapa lama berjalan dari Komtar?", a: "Kira-kira 10–15 minit berjalan kaki." },
        { q: "Adakah e-hailing lebih mudah?", a: "Ya, turun betul-betul di hadapan rumah kedai biru menjimatkan masa." },
      ],
    },
    en: {
      metaTitle: "Upside Down Museum Penang Parking Guide",
      metaDescription: "Parking guide: public carparks near Komtar and a short walk to Lebuh Kimberley.",
      h1: "Parking",
      lead: "On-street parking in George Town's heritage core is very limited. This page gives practical options.",
      blocks: [
        { heading: "On-street limits", body: "On-street parking in the heritage core is scarce and time-limited. Do not expect a spot in front of the museum." },
        { heading: "Near Komtar", body: "Use public or multi-storey carparks near Komtar, then walk or take a short e-hailing ride." },
        { heading: "Tip", body: "If driving, park a bit further and walk through the heritage lanes — calmer and easier." },
      ],
      faqs: [
        { q: "Is there parking in front of the museum?", a: "Not guaranteed. On-street parking is limited; better use public carparks near Komtar." },
        { q: "How far is the walk from Komtar?", a: "About a 10–15 minute walk." },
        { q: "Is e-hailing easier?", a: "Yes, being dropped right in front of the blue shophouse saves time." },
      ],
    },
    zh: {
      metaTitle: "槟城颠倒博物馆停车指南",
      metaDescription: "停车指南：光大大厦周边公共停车场，步行至金伯利街。",
      h1: "停车",
      lead: "乔治市世遗核心区路边车位非常有限。本页提供实用选择。",
      blocks: [
        { heading: "路边限制", body: "世遗区路边车位稀缺且有时间限制。别指望能停到博物馆门口。" },
        { heading: "光大大厦周边", body: "使用光大大厦附近公共或多层停车场，再步行或短程网约车到达。" },
        { heading: "小贴士", body: "若自驾，停远一点、穿过世遗巷弄步行——更安静也更轻松。" },
      ],
      faqs: [
        { q: "博物馆门口有停车吗？", a: "不能保证。路边车位有限，建议用光大大厦周边公共停车场。" },
        { q: "从光大步行多远？", a: "步行约 10–15 分钟。" },
        { q: "网约车更方便吗？", a: "是的，直接停在蓝色店屋门口最省时。" },
      ],
    },
  },
  {
    slug: "from-airport",
    group: "transport",
    updated: "2026-10-19",
    ms: {
      metaTitle: "Dari Lapangan Terbang ke Muzium Terbalik Penang",
      metaDescription: "Pengangkutan dari Lapangan Terbang Antarabangsa Pulau Pinang (PEN) ke muzium: teksi, Grab dan masa.",
      h1: "Dari Lapangan Terbang",
      lead: "Dari lapangan terbang ke George Town, pintu ke pintu adalah paling mudah dengan e-hailing atau teksi.",
      blocks: [
        { heading: "Jarak & masa", body: "Lapangan Terbang Antarabangsa Pulau Pinang (PEN) ke Lebuh Kimberley mengambil masa lebih kurang 30–45 minit bergantung trafik." },
        { heading: "E-hailing & teksi", body: "Grab atau teksi meter terus ke alamat penuh adalah pilihan paling terus dan selesa dengan beg." },
        { heading: "Bas & transit", body: "Bas lapangan terbang ke George Town wujud, tetapi memerlukan pertukaran ke bas tempatan atau e-hailing jarak pendek." },
      ],
      faqs: [
        { q: "Berapa lama dari lapangan terbang?", a: "Lebih kurang 30–45 minit dengan kereta, bergantung trafik bandar." },
        { q: "Berapakah tambang Grab?", a: "Tambang berubah; semak dalam aplikasi Grab pada hari perjalanan." },
        { q: "Adakah bas terus?", a: "Bas lapangan terbang ke George Town wujud, tetapi perlu sambungan ke muzium." },
      ],
    },
    en: {
      metaTitle: "Penang Airport to Upside Down Museum",
      metaDescription: "Transport from Penang International Airport (PEN) to the museum: taxi, Grab and travel time.",
      h1: "From the Airport",
      lead: "From the airport to George Town, door-to-door is easiest by e-hailing or taxi.",
      blocks: [
        { heading: "Distance & time", body: "Penang International Airport (PEN) to Lebuh Kimberley takes roughly 30–45 minutes depending on traffic." },
        { heading: "E-hailing & taxi", body: "A Grab or metered taxi straight to the full address is the most direct and comfortable option with luggage." },
        { heading: "Bus & transit", body: "Airport buses to George Town exist, but require a transfer to a local bus or short e-hailing ride." },
      ],
      faqs: [
        { q: "How long from the airport?", a: "Roughly 30–45 minutes by car, depending on city traffic." },
        { q: "What is the Grab fare?", a: "Fares vary; check the Grab app on your travel day." },
        { q: "Is there a direct bus?", a: "Airport buses to George Town exist, but need a connection to the museum." },
      ],
    },
    zh: {
      metaTitle: "从槟城机场到颠倒博物馆",
      metaDescription: "从槟城国际机场（PEN）到博物馆的交通：计程车、Grab 与车程。",
      h1: "从机场出发",
      lead: "从机场到乔治市，门到门最方便的方式是网约车或计程车。",
      blocks: [
        { heading: "距离与时长", body: "槟城国际机场（PEN）到金伯利街车程约 30–45 分钟，视交通状况而定。" },
        { heading: "网约车与计程车", body: "直接打车到完整地址，是带行李最直截了当又舒适的选择。" },
        { heading: "巴士与换乘", body: "机场有往乔治市的巴士，但需转乘当地巴士或短程网约车。" },
      ],
      faqs: [
        { q: "从机场要多久？", a: "车程约 30–45 分钟，视市区交通而定。" },
        { q: "Grab 车费多少？", a: "费用会变动，请于出行当天在 Grab App 查看。" },
        { q: "有直达巴士吗？", a: "机场有往乔治市的巴士，但需转乘才能到博物馆。" },
      ],
    },
  },
  {
    slug: "public-transport",
    group: "transport",
    updated: "2026-10-19",
    ms: {
      metaTitle: "Pengangkutan Awam ke Muzium Terbalik Penang",
      metaDescription: "Bas Rapid Penang ke muzium: laluan, tambang dan cara sampai dari stesen bas George Town.",
      h1: "Pengangkutan Awam",
      lead: "Jika anda bergantung pada bas, Rapid Penang menghubungkan lapangan terbang dan George Town ke teras warisan.",
      blocks: [
        { heading: "Rapid Penang", body: "Laluan Rapid Penang menuju George Town dan Komtar. Dari situ, sambung berjalan kaki atau e-hailing jarak pendek." },
        { heading: "Tambang & aplikasi", body: "Gunakan aplikasi rasmi Rapid Penang untuk tambang, laluan dan jadual terkini. CAT adalah percuma di teras bandar." },
        { heading: "Dari stesen bas", body: "Turun di George Town/Komtar, kemudian jalan kaki singkat ke Lebuh Kimberley melalui lorong warisan." },
      ],
      faqs: [
        { q: "Bas mana ke muzium?", a: "Laluan Rapid Penang ke George Town/Komtar; jalan kaki ke Lebuh Kimberley." },
        { q: "Berapakah tambang bas?", a: "Tambang berbeza mengikut laluan; semak aplikasi rasmi Rapid Penang." },
        { q: "Adakah CAT percuma?", a: "Ya, perkhidmatan CAT percuma meliputi teras bandar George Town." },
      ],
    },
    en: {
      metaTitle: "Public Transport to Upside Down Museum Penang",
      metaDescription: "Rapid Penang buses to the museum: routes, fares and reaching it from George Town bus hub.",
      h1: "Public Transport",
      lead: "If you rely on buses, Rapid Penang connects the airport and George Town to the heritage core.",
      blocks: [
        { heading: "Rapid Penang", body: "Rapid Penang routes head to George Town and Komtar. From there, walk or take a short e-hailing ride." },
        { heading: "Fares & app", body: "Use the official Rapid Penang app for fares, routes and the latest schedule. The CAT is free in the city core." },
        { heading: "From the bus hub", body: "Alight at George Town/Komtar, then a short heritage-lane walk to Lebuh Kimberley." },
      ],
      faqs: [
        { q: "Which bus goes to the museum?", a: "Rapid Penang routes to George Town/Komtar; walk to Lebuh Kimberley." },
        { q: "What is the bus fare?", a: "Fares vary by route; check the official Rapid Penang app." },
        { q: "Is the CAT free?", a: "Yes, the CAT service is free across George Town's city core." },
      ],
    },
    zh: {
      metaTitle: "前往槟城颠倒博物馆的公共运输",
      metaDescription: "前往博物馆的 Rapid Penang 巴士：路线、票价与从乔治市巴士枢纽到达。",
      h1: "公共运输",
      lead: "若你依赖巴士，Rapid Penang 把机场与乔治市连接到世遗核心区。",
      blocks: [
        { heading: "快捷通巴士", body: "Rapid Penang 路线前往乔治市与光大大厦，从此步行或短程网约车到达。" },
        { heading: "票价与 App", body: "请使用官方 Rapid Penang App 查询票价、路线与最新班次。CAT 在市中心免费。" },
        { heading: "从巴士枢纽", body: "在乔治市/光大下车，穿过世遗巷弄短步即达金伯利街。" },
      ],
      faqs: [
        { q: "哪路巴士到博物馆？", a: "Rapid Penang 往乔治市/光大的路线；步行至金伯利街。" },
        { q: "巴士票价多少？", a: "按路线不同，请查官方 Rapid Penang App。" },
        { q: "CAT 免费吗？", a: "是的，CAT 服务在乔治市中心免费。" },
      ],
    },
  },
  {
    slug: "walking-distance",
    group: "transport",
    updated: "2026-10-19",
    ms: {
      metaTitle: "Jarak Berjalan ke Muzium Terbalik Penang",
      metaDescription: "Jarak berjalan kaki dari Komtar, jeti dan mural Armenian Street ke Muzium Terbalik di Lebuh Kimberley.",
      h1: "Jarak Berjalan Kaki",
      lead: "Salah satu kelebihan terbesar muzium ini: ia berada di tengah laluan warisan yang boleh dilalui berjalan kaki.",
      blocks: [
        { heading: "Dari Komtar", body: "Kira-kira 10–15 minit berjalan kaki melalui lorong warisan dan kedai kedai." },
        { heading: "Dari jeti & mural", body: "Jeti utama dan Armenian Street berjarak berjalan kaki singkat; mudah digabungkan dalam satu hari." },
        { heading: "Petua laluan", body: "Berjalan dari tempat turun e-hailing ke pintu masuk mengurangkan masa di luar rumah jika hujan." },
      ],
      faqs: [
        { q: "Bolehkah berjalan dari Armenian Street?", a: "Ya, ia dalam jarak berjalan kaki melalui kawasan mural George Town." },
        { q: "Berapa lama dari jeti?", a: "Lebih kurang 15–20 minit berjalan kaki bergantung laluan." },
        { q: "Selamat berjalan pada waktu malam?", a: "Teras warisan biasanya sibuk dan terang; ikut jalan utama yang dihidupkan." },
      ],
    },
    en: {
      metaTitle: "Walking Distance to Upside Down Museum Penang",
      metaDescription: "Walking distance from Komtar, jetties and Armenian Street murals to the museum on Lebuh Kimberley.",
      h1: "Walking Distance",
      lead: "One of the museum's biggest advantages: it sits in the middle of a walkable heritage route.",
      blocks: [
        { heading: "From Komtar", body: "About a 10–15 minute walk through heritage lanes and shophouses." },
        { heading: "From jetties & murals", body: "The main jetty and Armenian Street are a short walk away; easy to combine in one day." },
        { heading: "Route tip", body: "Walking from your e-hailing drop-off to the entrance reduces time outdoors if it rains." },
      ],
      faqs: [
        { q: "Can I walk from Armenian Street?", a: "Yes, it is within walking distance through George Town's mural area." },
        { q: "How long from the jetty?", a: "About 15–20 minutes on foot depending on the route." },
        { q: "Safe to walk at night?", a: "The heritage core is usually busy and lit; stick to main lit streets." },
      ],
    },
    zh: {
      metaTitle: "步行到槟城颠倒博物馆的距离",
      metaDescription: "从光大大厦、码头与亚美尼亚街壁画步行到金伯利街博物馆的距离。",
      h1: "步行距离",
      lead: "这座博物馆最大的优势之一：它位于可步行的世遗路线中央。",
      blocks: [
        { heading: "从光大出发", body: "穿过世遗巷弄与店屋，步行约 10–15 分钟。" },
        { heading: "从码头与壁画", body: "主要码头与亚美尼亚街步行可达，易于安排在一天内。" },
        { heading: "路线提示", a: "若下雨，从网约车下车点走到入口可减少在户外的时间。" },
      ],
      faqs: [
        { q: "能从亚美尼亚街步行吗？", a: "可以，穿过乔治市壁画区步行即达。" },
        { q: "从码头走多久？", a: "步行约 15–20 分钟，视路线而定。" },
        { q: "夜间步行安全吗？", a: "世遗核心区通常热闹且明亮；请走有灯光的主街。" },
      ],
    },
  },

  /* ============================ MODULE C · PHOTO ============================ */
  {
    slug: "photo-guide",
    group: "photo",
    updated: "2026-10-19",
    ms: {
      metaTitle: "Panduan Foto Muzium Terbalik Penang",
      metaDescription: "Tips bergambar: sudut, pose dan masa terbaik untuk foto terbalik yang meyakinkan di muzium.",
      h1: "Panduan Foto",
      lead: "Foto adalah sebab utama orang datang. Halaman ini berkongsi cara mendapatkan ilusi yang betul.",
      blocks: [
        { heading: "Cari sudut", body: "Rahsia bukan perabot di siling, tetapi sudut kamera. Cuba beberapa posisi sebelum mengambil gambar utama." },
        { heading: "Pose yang betul", body: "Selari dengan lantai songsang — berbaring atau menjangkau ke arah perabot 'jatuh' membuatkan ilusi lebih nyata." },
        { heading: "Masa terbaik", body: "Hari bekerja atau 09:30 pembukaan memberi latar bersih tanpa orang lalu-lalang." },
      ],
      faqs: [
        { q: "Kenapa foto saya tidak nampak terbalik?", a: "Sudut kamera dan pose penting. Ikut tunjuk ajar kakitangan atau peraturan set." },
        { q: "Bolehkah guna tripod?", a: "Tanya operator tentang peralatan dibenarkan; ruang kecil mungkin hadkan tripod." },
        { q: "Bilakah cahaya paling baik?", a: "Pagi hari bekerja biasanya lebih tenang dan latar lebih bersih." },
      ],
    },
    en: {
      metaTitle: "Upside Down Museum Penang Photo Guide",
      metaDescription: "Photo tips: angles, poses and the best time for convincing upside-down shots at the museum.",
      h1: "Photo Guide",
      lead: "Photos are the main reason people come. This page shares how to get the illusion right.",
      blocks: [
        { heading: "Find the angle", body: "The trick is not the ceiling furniture but the camera angle. Try a few positions before your main shot." },
        { heading: "The right pose", body: "Align with the inverted floor — lying down or reaching toward the 'falling' furniture makes the illusion more convincing." },
        { heading: "Best time", body: "Weekdays or the 09:30 opening give a clean background without passers-by." },
      ],
      faqs: [
        { q: "Why doesn't my photo look upside down?", a: "Camera angle and pose matter. Follow staff guidance and set rules." },
        { q: "Can I use a tripod?", a: "Ask the operator about allowed equipment; compact spaces may limit tripods." },
        { q: "When is light best?", a: "Weekday mornings are usually calmer with cleaner backgrounds." },
      ],
    },
    zh: {
      metaTitle: "槟城颠倒博物馆拍照指南",
      metaDescription: "拍照技巧：角度、姿势与拍出逼真颠倒照的最佳时间。",
      h1: "拍照指南",
      lead: "拍照是人们前来的主因。本页分享如何把错觉拍对。",
      blocks: [
        { heading: "找对角度", body: "诀窍不在天花板的家具，而在镜头角度。正式开拍前多试几个位置。" },
        { heading: "正确姿势", body: "与倒置的『地面』对齐——躺下或伸手朝向『掉落』的家具，错觉更逼真。" },
        { heading: "最佳时间", body: "工作日或上午 09:30 开门时，背景干净没有路人。" },
      ],
      faqs: [
        { q: "为什么我的照片看起来不颠倒？", a: "镜头角度与姿势很关键。请遵循工作人员指引与布景规则。" },
        { q: "可以用三脚架吗？", a: "请向运营方询问允许的设备；空间小可能限制三脚架。" },
        { q: "什么时候光线最好？", a: "工作日上午通常更安静、背景更干净。" },
      ],
    },
  },
  {
    slug: "real-photos",
    group: "photo",
    updated: "2026-10-19",
    ms: {
      metaTitle: "Panduan foto dan ulasan Muzium Terbalik Penang",
      metaDescription: "Bandingkan foto jalan dengan foto dalaman dan semak ulasan pelawat di Google Maps.",
      h1: "Foto dan ulasan pelawat",
      lead: "Foto di halaman ini menunjukkan Lebuh Kimberley. Untuk melihat bilik pameran, buka pin muzium dan pilih foto pelawat terkini.",
      blocks: [
        { heading: "Mencari foto dalaman", body: "Pilih foto yang menunjukkan perabot dan lantai sekali. Bandingkan dua tarikh untuk melihat perubahan set." },
        { heading: "Rating pihak ketiga", body: "Google Maps menunjukkan kira-kira 4.2/5 daripada 5,866 ulasan pihak ketiga (disemak 19 Okt 2026). Ini bukan skor rasmi muzium." },
        { heading: "Jangan percaya mata", body: "Imej di dalam muzium adalah ilusi; foto sebenar membantu anda merancang pose lebih baik." },
      ],
      faqs: [
        { q: "Berapakah rating Muzium Terbalik?", a: "Kira-kira 4.2/5 daripada 5,866 ulasan Google Maps pihak ketiga (19 Okt 2026)." },
        { q: "Adakah ulasan di sini asli?", a: "Kami tidak menulis ulasan palsu; kami hanya merujuk ringkasan pihak ketiga." },
        { q: "Bolehkah saya menggunakan foto pelawat?", a: "Minta izin jurugambar kecuali lesen membenarkannya. Lesen foto jalan tidak meliputi foto pelawat." },
      ],
    },
    en: {
      metaTitle: "Upside Down Museum Penang photo and review guide",
      metaDescription: "Find visitor photos of the exhibits and compare them with the street view and Google Maps reviews.",
      h1: "Finding visitor photos and reviews",
      lead: "The photo on this page shows Lebuh Kimberley. Open the museum pin and choose recent visitor photos to see the rooms.",
      blocks: [
        { heading: "Finding interior shots", body: "Look for a frame showing both floor and furniture. Compare photos from different dates to spot changes to the sets." },
        { heading: "Third-party rating", body: "Google Maps shows about 4.2/5 from 5,866 third-party reviews (checked 19 Oct 2026). This is not an official museum score." },
        { heading: "Don't trust first sight", body: "Museum images are illusions; real photos help you plan poses better." },
      ],
      faqs: [
        { q: "What is the Upside Down Museum rating?", a: "About 4.2/5 from 5,866 third-party Google Maps reviews (19 Oct 2026)." },
        { q: "Are the reviews here genuine?", a: "We do not write fake reviews; we only reference a third-party summary." },
        { q: "Can I reuse a visitor photo?", a: "Ask the photographer unless the licence permits reuse. Our street photo licence does not cover visitor photos." },
      ],
    },
    zh: {
      metaTitle: "槟城颠倒博物馆游客照片与评价指南",
      metaDescription: "查看金伯利街街景，了解怎样在 Google 地图查找展厅实拍与游客评价。",
      h1: "怎样看游客照片与评价",
      lead: "本页配图为金伯利街街景。想看展厅实拍，请打开馆方地图点位，查看游客最近上传的照片。",
      blocks: [
        { heading: "怎样挑选室内实拍", body: "先找地板和家具同时入镜的照片，再对照不同日期的画面，看看布景有何变化。" },
        { heading: "第三方评分", body: "Google 地图显示约 4.2/5、共 5,866 条第三方评价（2026 年 10 月 19 日核对）。这不是博物馆官方分数。" },
        { heading: "别信第一眼", body: "馆内影像都是错觉；真实照片能帮你更好地规划摆位。" },
      ],
      faqs: [
        { q: "颠倒博物馆评分多少？", a: "约 4.2/5，来自 5,866 条 Google 地图第三方评价（2026-10-19）。" },
        { q: "这里的评价真实吗？", a: "我们不写假评价，仅引用第三方摘要。" },
        { q: "可以转载游客照片吗？", a: "除非许可允许，请先征得摄影者同意。本站街景照片的许可不适用于游客上传的图片。" },
      ],
    },
  },
  {
    slug: "instagram-spots",
    group: "photo",
    updated: "2026-10-19",
    ms: {
      metaTitle: "Tempat Instagram Muzium Terbalik Penang",
      metaDescription: "5–8 sudut paling dikongsi di muzium: bilik tamu, dapur dan adegan jalanan George Town songsang.",
      h1: "Tempat 'Instagram'",
      lead: "Mahukan foto yang paling dikongsi? Berikut sudut paling popular untuk tangkapan skrin telefon anda.",
      blocks: [
        { heading: "Ruang tamu songsang", body: "Sofa dan meja di siling mencipta ilusi duduk di 'siling' — salah satu sudut paling popular." },
        { heading: "Dapur gaya Nyonya", body: "Dapur dengan perkakas songsang memberi latar warna tempatan yang unik untuk foto." },
        { heading: "Adegan jalanan", body: "Adegan bertema jalanan George Town membolehkan pose seperti berjalan di dinding." },
      ],
      faqs: [
        { q: "Sudut mana paling popular?", a: "Ruang tamu dan dapur songsang sering dikongsi; cuba semua ruang untuk variasi." },
        { q: "Bolehkah ambil banyak gambar?", a: "Ya, bergambar adalah tujuan utama; ambil masa anda." },
        { q: "Adakah bayaran tambahan untuk kamera?", a: "Tanya operator tentang peraturan fotografi dan peralatan." },
      ],
    },
    en: {
      metaTitle: "Upside Down Museum Penang Instagram Spots",
      metaDescription: "5–8 most-shared angles: inverted living room, kitchen and George Town street scenes.",
      h1: "Instagram Spots",
      lead: "Want the most shared shots? Here are the most popular angles for your phone screenshots.",
      blocks: [
        { heading: "Inverted living room", body: "Sofa and table on the ceiling create the illusion of sitting on the 'ceiling' — a top spot." },
        { heading: "Nyonya-style kitchen", body: "A kitchen with inverted appliances gives a unique local-colour backdrop." },
        { heading: "Street scene", body: "George Town street-themed sets let you pose as if walking on a wall." },
      ],
      faqs: [
        { q: "Which angle is most popular?", a: "The inverted living room and kitchen are often shared; try all rooms for variety." },
        { q: "Can I take many photos?", a: "Yes, photography is the main purpose; take your time." },
        { q: "Extra camera fee?", a: "Ask the operator about photography and equipment rules." },
      ],
    },
    zh: {
      metaTitle: "槟城颠倒博物馆 IG 打卡点",
      metaDescription: "5–8 个最常被分享的角度：倒置客厅、厨房与乔治市街景。",
      h1: "IG 打卡点",
      lead: "想要最常被分享的照片？以下是最受欢迎的角度。",
      blocks: [
        { heading: "倒置客厅", body: "沙发与桌子挂在天花板，营造『坐在天花板上』的错觉——热门打卡点。" },
        { heading: "娘惹风厨房", body: "器具倒置的厨房，提供独特的在地色彩背景。" },
        { heading: "街景场景", body: "乔治市街景主题布景，让你摆出像在墙上行走的姿势。" },
      ],
      faqs: [
        { q: "哪个角度最受欢迎？", a: "倒置客厅与厨房常被分享；所有房间都试试更有变化。" },
        { q: "可以拍很多照片吗？", a: "可以，拍照是主要目的，请慢慢来。" },
        { q: "相机要额外收费吗？", a: "请向运营方询问拍照与设备规定。" },
      ],
    },
  },
  {
    slug: "photography-outfit",
    group: "photo",
    updated: "2026-10-19",
    ms: {
      metaTitle: "Pakaian & Persediaan Foto Muzium Terbalik",
      metaDescription: "Apa hendak dipakai dan dibawa untuk foto terbalik yang lebih baik: pakaian selesa dan storan telefon.",
      h1: "Pakaian & Persediaan",
      lead: "Persediaan kecil membuatkan foto lebih baik. Berikut saranan praktikal sebelum anda pergi.",
      blocks: [
        { heading: "Pakaian", body: "Pakai pakaian selesa yang membolehkan anda berbaring atau menjangkau. Warna cerah menonjol pada latar songsang." },
        { heading: "Peranti", body: "Kosongkan ruang storan telefon dan pastikan bateri cukup. Sesetengah ruang gelap — naikkan kecerahan skrin." },
        { heading: "Masa", body: "Datang awal untuk mengelak barisan dan mendapat latar bersih." },
      ],
      faqs: [
        { q: "Patutkah memakai kasut istimewa?", a: "Tidak perlu; kasut selesa sudah memadai kerana anda mungkin berbaring." },
        { q: "Adakah saya perlu bawa kamera?", a: "Telefon sudah mencukupi; tanya operator jika kamera besar dibenarkan." },
        { q: "Bagaimanakah mengelak gambar kabur?", a: "Gunakan cahaya semula jadi dan pegang telefon stabil; minta bantuan rakan." },
      ],
    },
    en: {
      metaTitle: "What to Wear & Bring for Upside Down Photos",
      metaDescription: "What to wear and bring for better upside-down photos: comfy clothes and phone storage.",
      h1: "Outfit & Prep",
      lead: "Small preparation makes photos better. Here are practical tips before you go.",
      blocks: [
        { heading: "Clothing", body: "Wear comfortable clothes that let you lie down or reach. Bright colours pop against inverted backdrops." },
        { heading: "Devices", body: "Free up phone storage and ensure enough battery. Some rooms are dim — raise screen brightness." },
        { heading: "Timing", body: "Arrive early to avoid queues and get clean backgrounds." },
      ],
      faqs: [
        { q: "Should I wear special shoes?", a: "No; comfortable shoes are enough since you may lie down." },
        { q: "Do I need to bring a camera?", a: "A phone is enough; ask the operator if large cameras are allowed." },
        { q: "How do I avoid blurry shots?", a: "Use natural light and hold steady; ask a friend to help." },
      ],
    },
    zh: {
      metaTitle: "颠倒博物馆拍照穿搭与准备",
      metaDescription: "为拍出更好的颠倒照，该穿什么、带什么：舒适衣物与手机空间。",
      h1: "穿搭与准备",
      lead: "一点准备让照片更好。以下是出发前的实用建议。",
      blocks: [
        { heading: "服装", body: "穿方便躺下或伸展的舒适衣物。亮色在倒置背景中更突出。" },
        { heading: "设备", body: "清空手机存储并备足电量。部分房间偏暗——提高屏幕亮度。" },
        { heading: "时间", body: "早到以避免排队并拍到干净背景。" },
      ],
      faqs: [
        { q: "需要穿特殊鞋子吗？", a: "不需要；舒适鞋子即可，因为你可能会躺下。" },
        { q: "需要带相机吗？", a: "手机就够；大型相机是否允许请询问运营方。" },
        { q: "如何避免照片模糊？", a: "利用自然光并握稳；请朋友帮忙。" },
      ],
    },
  },
  {
    slug: "review-2026",
    group: "photo",
    updated: "2026-10-19",
    ms: {
      metaTitle: "Ulasan Muzium Terbalik Penang 2026",
      metaDescription: "Ulasan jujur 2026 berdasarkan rating Google Maps 4.2/5 daripada 5,866 ulasan pihak ketiga.",
      h1: "Ulasan 2026",
      lead: "Bukan ulasan ditulis sendiri, tetapi ringkasan jujur daripada rating pihak ketiga dan tema ulasan pelawat.",
      blocks: [
        { heading: "Apa yang dipuji", body: "Pelawat sering menyebut keseronokan bergambar, lokasi warisan dan kakitangan yang membantu." },
        { heading: "Apa yang dikeluh", body: "Ruangan kecil dan masa menunggu pada hujung minggu disebut berulang kali." },
        { heading: "Nilai keseluruhan", body: "Rating 4.2/5 (19 Okt 2026) mencerminkan pengalaman ringkas yang menggembirakan untuk kebanyakan pelawat." },
      ],
      faqs: [
        { q: "Adakah ulasan ini ditulis oleh anda?", a: "Tidak. Kami hanya merujuk ringkasan rating pihak ketiga secara jujur." },
        { q: "Apakah aduan biasa?", a: "Ruang kecil dan barisan hujung minggu adalah aduan kerap." },
        { q: "Patutkah saya percaya rating?", a: "Rating adalah agregat pihai ketiga; baca ulasan individu di Google Maps untuk konteks." },
      ],
    },
    en: {
      metaTitle: "Upside Down Museum Penang Review 2026",
      metaDescription: "Honest 2026 review based on Google Maps 4.2/5 from 5,866 third-party reviews.",
      h1: "2026 Review",
      lead: "Not self-written reviews, but an honest summary of third-party ratings and visitor review themes.",
      blocks: [
        { heading: "What is praised", body: "Visitors often mention the fun of taking photos, the heritage location and helpful staff." },
        { heading: "What is criticised", body: "Small spaces and weekend wait times are repeated complaints." },
        { heading: "Overall value", body: "A 4.2/5 (19 Oct 2026) reflects a light, cheerful experience for most visitors." },
      ],
      faqs: [
        { q: "Did you write these reviews?", a: "No. We only honestly reference a third-party rating summary." },
        { q: "What are common complaints?", a: "Small spaces and weekend queues are frequent." },
        { q: "Should I trust the rating?", a: "The rating is a third-party aggregate; read individual Google Maps reviews for context." },
      ],
    },
    zh: {
      metaTitle: "槟城颠倒博物馆 2026 评测",
      metaDescription: "基于 Google 地图 4.2/5、5,866 条第三方评价的诚实 2026 评测。",
      h1: "2026 评测",
      lead: "并非自行撰写的评价，而是对第三方评分与游客评价主题所做的诚实摘要。",
      blocks: [
        { heading: "受称赞之处", body: "游客常提到拍照的乐趣、世遗地段与热心的员工。" },
        { heading: "被抱怨之处", body: "空间小与周末等待时间频繁被提及。" },
        { heading: "整体价值", body: "4.2/5（2026-10-19）反映对多数游客而言轻松愉快的体验。" },
      ],
      faqs: [
        { q: "这些评价是你们写的吗？", a: "不是。我们仅诚实引用第三方评分摘要。" },
        { q: "常见抱怨是什么？", a: "空间小与周末排队最常见。" },
        { q: "应该相信评分吗？", a: "评分是第三方汇总；请到 Google 地图阅读个别评价了解背景。" },
      ],
    },
  },
  {
    slug: "photo-rules",
    group: "photo",
    updated: "2026-10-19",
    ms: {
      metaTitle: "Peraturan Foto Muzium Terbalik Penang",
      metaDescription: "Bolehkah bergambar? Peraturan, peralatan dan penggunaan set di dalam Muzium Terbalik Penang.",
      h1: "Peraturan Foto",
      lead: "Fotografi interaktif adalah inti pengalaman, tetapi setiap set mempunyai peraturan. Berikut ringkasannya.",
      blocks: [
        { heading: "Fotografi dibenarkan", body: "Penang Global Tourism menerangkan pengalaman fotografi interaktif dalam ruang terbalik. Ikut peraturan operator." },
        { heading: "Peralatan", body: "Telefon biasanya dibenarkan. Tanya operator tentang tripod, dron atau kamera besar." },
        { heading: "Guna set dengan baik", body: "Jangan alih perabot atau hiasan. Keselamatan dan keutuhan set diutamakan." },
      ],
      faqs: [
        { q: "Bolehkah saya bergambar?", a: "Ya, ikut peraturan operator tentang fotografi dan penggunaan set." },
        { q: "Adakah bayaran kamera?", a: "Tanya operator; ringkasan ini tidak mengesahkan yuran." },
        { q: "Bolehkah saya sentuh set?", a: "Ikut peraturan; jangan alih perabot demi keselamatan." },
      ],
    },
    en: {
      metaTitle: "Upside Down Museum Penang Photo Rules",
      metaDescription: "Can you take photos? Rules, equipment and set use inside Upside Down Museum Penang.",
      h1: "Photo Rules",
      lead: "Interactive photography is the core experience, but every set has rules. Here is the summary.",
      blocks: [
        { heading: "Photography allowed", body: "Penang Global Tourism describes interactive photography in upside-down rooms. Follow operator rules." },
        { heading: "Equipment", body: "Phones are usually allowed. Ask the operator about tripods, drones or large cameras." },
        { heading: "Use sets well", body: "Do not move furniture or props. Safety and set integrity come first." },
      ],
      faqs: [
        { q: "Can I take photos?", a: "Yes, follow the operator's rules on photography and set use." },
        { q: "Is there a camera fee?", a: "Ask the operator; this summary does not verify fees." },
        { q: "Can I touch the sets?", a: "Follow rules; do not move furniture for safety." },
      ],
    },
    zh: {
      metaTitle: "槟城颠倒博物馆拍照规定",
      metaDescription: "可以拍照吗？槟城颠倒博物馆内的规定、设备与布景使用。",
      h1: "拍照规定",
      lead: "互动拍照是核心体验，但每个布景都有规则。以下为摘要。",
      blocks: [
        { heading: "允许拍照", body: "槟城旅游局介绍颠倒房间的互动摄影体验。请遵守运营方规定。" },
        { heading: "设备", body: "手机通常允许。关于三脚架、无人机或大型相机，请询问运营方。" },
        { heading: "善用布景", body: "请勿移动家具或道具。安全与布景完整优先。" },
      ],
      faqs: [
        { q: "可以拍照吗？", a: "可以，请遵守运营方关于拍照与布景使用的规定。" },
        { q: "有相机费吗？", a: "请询问运营方；本摘要不核实费用。" },
        { q: "可以触摸布景吗？", a: "请遵守规定；为安全起见请勿移动家具。" },
      ],
    },
  },

  /* ============================ MODULE D · ITINERARY ============================ */
  {
    slug: "kimberley-food",
    group: "itinerary",
    updated: "2026-10-19",
    ms: {
      metaTitle: "Makanan Lebuh Kimberley Berdekatan Muzium Terbalik",
      metaDescription: "Panduan makanan jalanan di Lebuh Kimberley: Char Kway Teow, Assam Laksa, Nasi Kandar dan pasar malam.",
      h1: "Makan di Kimberley",
      lead: "Keluar dari muzium, pusing sedikit — Lebuh Kimberley sendiri adalah tapak makanan jalanan terkenal Pulau Pinang.",
      blocks: [
        { heading: "Apa hendak dicuba", body: "Char Kway Teow, Assam Laksa dan Nasi Kandar adalah klasik Pulau Pinang; gerai paling ramai biasanya paling sedap." },
        { heading: "Pasar malam", body: "Lebuh Kimberley mempunyai barisan gerai makanan malam; lawatan petang menggabungkan muzium dan makanan dengan sempurna." },
        { heading: "Tip", body: "Tiada cadangan komersial — kami hanya namakan jenis hidangan dan lokasi umum." },
      ],
      faqs: [
        { q: "Di manakah makan selepas muzium?", a: "Berjalan keluar dan terokai gerai di sekitar Lebuh Kimberley." },
        { q: "Adakah mahal?", a: "Makanan jalanan biasanya mesra bajet; tanya harga sebelum memesan." },
        { q: "Buka waktu malam?", a: "Ya, barisan gerai malam Lebuh Kimberley aktif, terutama petang." },
      ],
    },
    en: {
      metaTitle: "Lebuh Kimberley Food Near Upside Down Museum",
      metaDescription: "Lebuh Kimberley street food guide: Char Kway Teow, Assam Laksa, Nasi Kandar and the night market.",
      h1: "Eating on Kimberley",
      lead: "Step out of the museum, turn a corner — Lebuh Kimberley itself is a famous Penang street-food strip.",
      blocks: [
        { heading: "What to try", body: "Char Kway Teow, Assam Laksa and Nasi Kandar are Penang classics; the busiest stalls are usually the tastiest." },
        { heading: "Night market", body: "Lebuh Kimberley has a row of evening food stalls; an afternoon visit pairs the museum with food perfectly." },
        { heading: "Tip", body: "No commercial recommendations — we only name dish types and general locations." },
      ],
      faqs: [
        { q: "Where to eat after the museum?", a: "Walk out and explore stalls around Lebuh Kimberley." },
        { q: "Is it expensive?", a: "Street food is usually budget-friendly; ask prices before ordering." },
        { q: "Open in the evening?", a: "Yes, Lebuh Kimberley's evening stalls are active, especially late afternoon." },
      ],
    },
    zh: {
      metaTitle: "颠倒博物馆附近的金伯利街美食",
      metaDescription: "金伯利街街头美食指南：炒粿条、亚参叻沙、扁担饭与夜市。",
      h1: "金伯利街觅食",
      lead: "从博物馆出来转个弯——金伯利街本身就是槟城著名的街头美食街。",
      blocks: [
        { heading: "推荐尝什么", body: "炒粿条、亚参叻沙与扁担饭是槟城经典；人最多的摊位通常最好吃。" },
        { heading: "夜市", body: "金伯利街有一排傍晚食摊；下午来访可把博物馆与美食完美结合。" },
        { heading: "提示", body: "无商业推荐——我们仅列出菜色类型与大致位置。" },
      ],
      faqs: [
        { q: "博物馆后去哪吃？", a: "走出去探索金伯利街周边的大排档。" },
        { q: "贵吗？", a: "街头美食通常平价；点餐前先问价。" },
        { q: "晚上营业吗？", a: "是的，金伯利街傍晚食摊活跃，尤其傍晚时分。" },
      ],
    },
  },
  {
    slug: "half-day",
    group: "itinerary",
    updated: "2026-10-19",
    ms: {
      metaTitle: "Separuh Hari di Penang dengan Muzium Terbalik",
      metaDescription: "Panduan separuh hari: muzium + jalan kaki warisan George Town + makanan Kimberley.",
      h1: "Separuh Hari",
      lead: "Hanya ada separuh hari? Susunan masa ini memadatkan muzium, seni jalanan dan makanan.",
      blocks: [
        { heading: "09:30–10:30", body: "Mula dengan muzium semasa pembukaan untuk latar bersih." },
        { heading: "10:30–12:00", body: "Jalan kaki ke mural Armenian Street dan Khoo Kongsi melalui lorong warisan." },
        { heading: "12:00–13:00", body: "Makan tengah hari di gerai Lebuh Kimberley sebelum matahari puncak." },
      ],
      faqs: [
        { q: "Cukupkah separuh hari?", a: "Ya, muzium hanya perlukan ~1 jam; selebihnya untuk warisan dan makanan." },
        { q: "Bolehkah tanpa kereta?", a: "Boleh sepenuhnya berjalan kaki atau e-hailing jarak pendek." },
        { q: "Bila masa terbaik mulakan?", a: "09:30 pembukaan mengelak orang ramai di muzium." },
      ],
    },
    en: {
      metaTitle: "Half-Day Penang Itinerary with Upside Down Museum",
      metaDescription: "Half-day plan: museum + George Town heritage walk + Kimberley food.",
      h1: "Half Day",
      lead: "Only have half a day? This timing packs the museum, street art and food.",
      blocks: [
        { heading: "09:30–10:30", body: "Start at the museum at opening for clean backgrounds." },
        { heading: "10:30–12:00", body: "Walk to Armenian Street murals and Khoo Kongsi through heritage lanes." },
        { heading: "12:00–13:00", body: "Lunch at Lebuh Kimberley stalls before peak sun." },
      ],
      faqs: [
        { q: "Is half a day enough?", a: "Yes, the museum needs ~1 hour; the rest for heritage and food." },
        { q: "Possible without a car?", a: "Yes, fully walkable or short e-hailing." },
        { q: "Best time to start?", a: "The 09:30 opening avoids museum crowds." },
      ],
    },
    zh: {
      metaTitle: "含颠倒博物馆的槟城半日游行程",
      metaDescription: "半日行程：博物馆＋乔治市世遗散步＋金伯利街美食。",
      h1: "半日游",
      lead: "只有半天？这个时间安排把博物馆、街头艺术与美食都塞进去。",
      blocks: [
        { heading: "09:30–10:30", body: "开门即到博物馆，背景最干净。" },
        { heading: "10:30–12:00", body: "穿过世遗巷弄步行到亚美尼亚街壁画与邱公司。" },
        { heading: "12:00–13:00", body: "在正午烈日前，于金伯利街摊位午餐。" },
      ],
      faqs: [
        { q: "半天够吗？", a: "够，博物馆只需约 1 小时，其余留给世遗与美食。" },
        { q: "不开车可以吗？", a: "可以，全程步行或短程网约车。" },
        { q: "最好几点出发？", a: "09:30 开门可避开博物馆人潮。" },
      ],
    },
  },
  {
    slug: "full-day",
    group: "itinerary",
    updated: "2026-10-19",
    ms: {
      metaTitle: "Seharian di Penang dengan Muzium Terbalik",
      metaDescription: "Panduan seharian: muzium, mural, makanan, menara Komtar dan Blue Mansion.",
      h1: "Seharian",
      lead: "Mahukan hari penuh di George Town? Susunan ini menghubungkan muzium dengan mercu tanda utama.",
      blocks: [
        { heading: "Pagi", body: "Muzium pada 09:30, kemudian mural Armenian Street dan Khoo Kongsi." },
        { heading: "Tengah hari", body: "Makanan Lebuh Kimberley, diikuti menara pemerhati Komtar untuk panorama bandar." },
        { heading: "Petang", body: "Blue Mansion (Cheong Fatt Tze) dan seni jalanan sebelum matahari terbenam." },
      ],
      faqs: [
        { q: "Bolehkah seharian tanpa kereta?", a: "Ya, kebanyakan mercu tanda dalam jarak berjalan kaki atau e-hailing pendek." },
        { q: "Berapakah masa keseluruhan?", a: "Kira-kira 6–8 jam dengan santai." },
        { q: "Adakah sesuai untuk warga emas?", a: "Ya, laluan rata; lihat halaman 'Kebolehcapaian'." },
      ],
    },
    en: {
      metaTitle: "Full-Day Penang Itinerary with Upside Down Museum",
      metaDescription: "Full-day plan: museum, murals, food, Komtar tower and Blue Mansion.",
      h1: "Full Day",
      lead: "Want a full George Town day? This plan links the museum with the main landmarks.",
      blocks: [
        { heading: "Morning", body: "Museum at 09:30, then Armenian Street murals and Khoo Kongsi." },
        { heading: "Midday", body: "Lebuh Kimberley food, then Komtar observation tower for a city panorama." },
        { heading: "Afternoon", body: "Blue Mansion (Cheong Fatt Tze) and street art before sunset." },
      ],
      faqs: [
        { q: "Can I do a full day without a car?", a: "Yes, most landmarks are walkable or a short e-hailing ride." },
        { q: "How long total?", a: "About 6–8 hours at a relaxed pace." },
        { q: "Suitable for seniors?", a: "Yes, flat routes; see the 'Accessibility' page." },
      ],
    },
    zh: {
      metaTitle: "含颠倒博物馆的槟城一日游行程",
      metaDescription: "一日行程：博物馆、壁画、美食、光大大厦观景台与蓝屋。",
      h1: "一日游",
      lead: "想在乔治市待一整天？本行程把博物馆与主要地标串联起来。",
      blocks: [
        { heading: "上午", body: "09:30 到博物馆，接着亚美尼亚街壁画与邱公司。" },
        { heading: "中午", body: "金伯利街美食，再到光大大厦观景台俯瞰全城。" },
        { heading: "下午", body: "蓝屋（张弼士故居）与街头艺术，赶在日落前。" },
      ],
      faqs: [
        { q: "不开车能一日游吗？", a: "可以，多数地标步行可达或短程网约车。" },
        { q: "总共多久？", a: "轻松节奏约 6–8 小时。" },
        { q: "适合长者吗？", a: "适合，路线平坦；请参阅『无障碍』页。" },
      ],
    },
  },
  {
    slug: "nearby-things",
    group: "itinerary",
    updated: "2026-10-19",
    ms: {
      metaTitle: "Tempat Menarik Berdekatan Muzium Terbalik Penang",
      metaDescription: "Perkara untuk dilakukan dalam berjalan kaki 10 minit: mural, Khoo Kongsi, Komtar dan Blue Mansion.",
      h1: "Tempat Berdekatan",
      lead: "Muzium ini berada di teras warisan — segala yang ikonik berada dalam jarak berjalan kaki singkat.",
      blocks: [
        { heading: "Seni jalanan", body: "Mural Armenian Street dan seni jalanan George Town berjarak berjalan kaki melalui lorong warisan." },
        { heading: "Mercu tanda budaya", body: "Khoo Kongsi, menara Komtar dan Blue Mansion (Cheong Fatt Tze) mudah dihubungkan." },
        { heading: "Cara merancang", body: "Gunakan muzium sebagai titik tengah dan lintasi warisan dengan berjalan kaki." },
      ],
      faqs: [
        { q: "Apa berdekatan dalam 10 minit?", a: "Mural, Khoo Kongsi dan kawasan warisan berjalan kaki singkat." },
        { q: "Bolehkah jalan kaki semua?", a: "Ya, kebanyakan dalam teras warisan berjarak berjalan kaki." },
        { q: "Di manakah Blue Mansion?", a: "Kira-kira 15–20 minit berjalan kaki dari Lebuh Kimberley." },
      ],
    },
    en: {
      metaTitle: "Things to Do Near Upside Down Museum Penang",
      metaDescription: "Within a 10-minute walk: murals, Khoo Kongsi, Komtar and Blue Mansion.",
      h1: "Nearby Things",
      lead: "The museum sits in the heritage core — everything iconic is a short walk away.",
      blocks: [
        { heading: "Street art", body: "Armenian Street murals and George Town street art are a heritage-lane walk away." },
        { heading: "Cultural landmarks", body: "Khoo Kongsi, Komtar Tower and the Blue Mansion (Cheong Fatt Tze) are easy to link." },
        { heading: "How to plan", body: "Use the museum as a midpoint and cross the heritage zone on foot." },
      ],
      faqs: [
        { q: "What is within 10 minutes?", a: "Murals, Khoo Kongsi and the heritage area are a short walk." },
        { q: "Can I walk everywhere?", a: "Yes, most of the heritage core is walkable." },
        { q: "Where is the Blue Mansion?", a: "About a 15–20 minute walk from Lebuh Kimberley." },
      ],
    },
    zh: {
      metaTitle: "颠倒博物馆周边好玩的地方",
      metaDescription: "步行 10 分钟内：壁画、邱公司、光大大厦与蓝屋。",
      h1: "周边景点",
      lead: "博物馆位于世遗核心区——所有标志性景点都步行不远。",
      blocks: [
        { heading: "街头艺术", body: "亚美尼亚街壁画与乔治市街头艺术，穿过世遗巷弄步行即达。" },
        { heading: "文化地标", body: "邱公司、光大大厦观景台与蓝屋（张弼士故居）易于串联。" },
        { heading: "如何规划", body: "把博物馆当作中点，步行穿越世遗区。" },
      ],
      faqs: [
        { q: "10 分钟内有什么？", a: "壁画、邱公司与世遗区步行可达。" },
        { q: "可以全程步行吗？", a: "可以，世遗核心区多可步行。" },
        { q: "蓝屋在哪里？", a: "距金伯利街步行约 15–20 分钟。" },
      ],
    },
  },
  {
    slug: "chowrasta-market",
    group: "itinerary",
    updated: "2026-10-19",
    ms: {
      metaTitle: "Pasar Chowrasta & Campbell Berdekatan Muzium Terbalik",
      metaDescription: "Pasar tradisional dan jalan malam berhampiran: Pasar Chowrasta, Campbell Street dan budaya warisan.",
      h1: "Chowrasta & Campbell",
      lead: "Dua blok pasar tradisional dan jalan membeli-belah bersejarah berada berhampiran muzium — mudah digabungkan.",
      blocks: [
        { heading: "Pasar Chowrasta", body: "Pasar tradisional dengan makanan, rempah dan kraftangan tempatan; pengalaman budaya warisan tulen." },
        { heading: "Campbell Street", body: "Jalan membeli-belah bersejarah dengan kedai emas dan arkitektur warisan." },
        { heading: "Cara ke sana", body: "Berjalan kaki singkat dari Lebuh Kimberley melalui teras warisan." },
      ],
      faqs: [
        { q: "Berapakah jauh dari muzium?", a: "Kira-kira 10–15 minit berjalan kaki." },
        { q: "Buka waktu pagi?", a: "Ya, pasar tradisional biasanya aktif pada waktu pagi." },
        { q: "Bolehkah beli cenderamata?", a: "Ya, kraftangan tempatan dijual; tiada cadangan kedai tertentu." },
      ],
    },
    en: {
      metaTitle: "Chowrasta & Campbell Market Near Upside Down Museum",
      metaDescription: "Nearby traditional market and historic shopping street: Chowrasta Market, Campbell Street.",
      h1: "Chowrasta & Campbell",
      lead: "Two blocks of traditional market and historic shopping street sit near the museum — easy to combine.",
      blocks: [
        { heading: "Chowrasta Market", body: "A traditional market with local food, spices and crafts; an authentic heritage-culture experience." },
        { heading: "Campbell Street", body: "A historic shopping street with gold shops and heritage architecture." },
        { heading: "Getting there", body: "A short walk from Lebuh Kimberley through the heritage core." },
      ],
      faqs: [
        { q: "How far from the museum?", a: "About a 10–15 minute walk." },
        { q: "Open in the morning?", a: "Yes, traditional markets are usually active in the morning." },
        { q: "Can I buy souvenirs?", a: "Yes, local crafts are sold; no specific shop recommendations." },
      ],
    },
    zh: {
      metaTitle: "颠倒博物馆附近的柴路头巴刹与椰脚街",
      metaDescription: "周边传统市场与历史购物街：柴路头巴刹、椰脚街。",
      h1: "柴路头与椰脚街",
      lead: "两片传统市场与历史购物街区就在博物馆附近——易于安排在一起。",
      blocks: [
        { heading: "柴路头巴刹", body: "传统市场，有在地食物、香料与手工艺品，是纯正的世遗文化体验。" },
        { heading: "椰脚街", body: "历史购物街，有金店与世遗建筑。" },
        { heading: "如何到达", body: "从金伯利街穿过世遗核心区步行即达。" },
      ],
      faqs: [
        { q: "离博物馆多远？", a: "步行约 10–15 分钟。" },
        { q: "上午营业吗？", a: "营业，传统市场通常上午最热闹。" },
        { q: "可以买纪念品吗？", a: "可以，有在地手工艺；无特定店铺推荐。" },
      ],
    },
  },
  {
    slug: "street-art-combo",
    group: "itinerary",
    updated: "2026-10-19",
    ms: {
      metaTitle: "Seni Jalanan + Muzium Terbalik Penang",
      metaDescription: "Gabungan mural Armenian Street dan muzium: laluan bergambar terbalik dan seni jalanan George Town.",
      h1: "Seni Jalanan + Muzium",
      lead: "George Town terkenal dengan mural; gabungkan dengan muzium untuk hari bergambar yang lengkap.",
      blocks: [
        { heading: "Mural Armenian Street", body: "Karya Ernest Zacharevic dan mural lain berjarak berjalan kaki dari muzium." },
        { heading: "Seni jalanan", body: "Peta seni jalanan percuma CAT meliputi teras bandar — mudah dirancang tanpa kereta." },
        { heading: "Susunan", body: "Muzium pada pembukaan, kemudian mural sebelum matahari puncak." },
      ],
      faqs: [
        { q: "Bolehkah lawat mural dan muzium sehari?", a: "Ya, kedua-duanya dalam teras warisan berjalan kaki." },
        { q: "Di manakah mural paling terkenal?", a: "Armenian Street adalah pusat seni jalanan George Town." },
        { q: "Adakah peta seni jalanan?", a: "Ya, laluan CAT percuma meliputi teras bandar." },
      ],
    },
    en: {
      metaTitle: "Street Art + Upside Down Museum Penang",
      metaDescription: "Combine Armenian Street murals and the museum: upside-down and George Town street-art photo route.",
      h1: "Street Art + Museum",
      lead: "George Town is famous for murals; pair them with the museum for a complete photo day.",
      blocks: [
        { heading: "Armenian Street murals", body: "Ernest Zacharevic's works and other murals are a walk from the museum." },
        { heading: "Street art", body: "The free CAT route covers the city core — easy to plan without a car." },
        { heading: "Sequence", body: "Museum at opening, then murals before peak sun." },
      ],
      faqs: [
        { q: "Can I see murals and the museum in a day?", a: "Yes, both are in the walkable heritage core." },
        { q: "Where are the most famous murals?", a: "Armenian Street is the centre of George Town street art." },
        { q: "Is there a street-art map?", a: "Yes, the free CAT route covers the city core." },
      ],
    },
    zh: {
      metaTitle: "街头艺术＋槟城颠倒博物馆",
      metaDescription: "结合亚美尼亚街壁画与博物馆：颠倒与乔治市街头艺术拍照路线。",
      h1: "街头艺术＋博物馆",
      lead: "乔治市以壁画闻名；把它们与博物馆搭配，成就完整拍照日。",
      blocks: [
        { heading: "亚美尼亚街壁画", body: "Ernest Zacharevic 的作品与其他壁画，从博物馆步行可达。" },
        { heading: "街头艺术", body: "免费的 CAT 路线覆盖市中心——不开车也易规划。" },
        { heading: "顺序", body: "先开门到博物馆，再在烈日前提早看壁画。" },
      ],
      faqs: [
        { q: "一天能看壁画和博物馆吗？", a: "可以，两者都在可步行的世遗核心区。" },
        { q: "最著名的壁画在哪？", a: "亚美尼亚街是乔治市街头艺术中心。" },
        { q: "有街头艺术地图吗？", a: "有，免费 CAT 路线覆盖市中心。" },
      ],
    },
  },

  /* ============================ MODULE E · CULTURE ============================ */
  {
    slug: "what-is-upside-down-museum",
    group: "culture",
    updated: "2026-10-19",
    ms: {
      metaTitle: "Apa Itu Muzium Terbalik?",
      metaDescription: "Konsep muzium terbalik: asal, ilusi ruang songsang dan mengapa ia popular sebagai pengalaman fotografi.",
      h1: "Apa Itu Muzium Terbalik?",
      lead: "Sebelum melawat, fahami konsep: muzium terbalik ialah ruang di mana perabot dan adegan dipasang songsang.",
      blocks: [
        { heading: "Konsep", body: "Ia adalah bentuk seni ilusi di mana bilik disusun semula supaya lantai seolah di siling — mengelirukan otak tentang graviti." },
        { heading: "Asal", body: "Format muzium terbalik muncul sebagai tarikan fotografi interaktif di beberapa bandar Asia; Penang mempunyai salah satunya." },
        { heading: "Nilai pendidikan", body: "Ia mengajar persepsi dan perspektif dengan cara yang ringan dan mesra keluarga." },
      ],
      faqs: [
        { q: "Mengapakah semuanya songsang?", a: "Untuk mencipta ilusi visual di mana graviti seolah terbalik — tujuannya bergambar." },
        { q: "Adakah ia muzium sejarah?", a: "Tidak; ia lebih tentang ilusi interaktif daripada pameran sejarah." },
        { q: "Bolehkah kanak-kanak belajar?", a: "Ya, secara tidak langsung tentang persepsi; lihat halaman 'Dengan Kanak-kanak'." },
      ],
    },
    en: {
      metaTitle: "What Is an Upside Down Museum?",
      metaDescription: "The upside-down museum concept: origin, inverted-space illusion and why it is a photo experience.",
      h1: "What Is an Upside Down Museum?",
      lead: "Before visiting, understand the concept: an upside-down museum is a space where furniture and scenes are mounted inverted.",
      blocks: [
        { heading: "The concept", body: "It is an illusion art form where rooms are rearranged so the floor seems to be the ceiling — confusing the brain about gravity." },
        { heading: "Origin", body: "The upside-down museum format emerged as an interactive photo attraction in several Asian cities; Penang has one of them." },
        { heading: "Educational value", body: "It teaches perception and perspective in a light, family-friendly way." },
      ],
      faqs: [
        { q: "Why is everything inverted?", a: "To create a visual illusion where gravity seems flipped — the point is photography." },
        { q: "Is it a history museum?", a: "No; it is more about interactive illusion than historical exhibits." },
        { q: "Can children learn?", a: "Yes, indirectly about perception; see the 'With Kids' page." },
      ],
    },
    zh: {
      metaTitle: "什么是颠倒博物馆？",
      metaDescription: "颠倒博物馆的概念：起源、空间倒置错觉，以及它为何是拍照体验。",
      h1: "什么是颠倒博物馆？",
      lead: "参观之前，先理解概念：颠倒博物馆是把家具与场景倒置布置的空间。",
      blocks: [
        { heading: "概念", body: "它是一种错觉艺术形式，把房间重新布置，让地面看似天花板——混淆大脑对重力的判断。" },
        { heading: "起源", body: "颠倒博物馆形态作为互动拍照景点在数个亚洲城市出现；槟城便是其中之一。" },
        { heading: "教育价值", body: "它以轻松、亲子友好的方式传达感知与视角。" },
      ],
      faqs: [
        { q: "为什么全都颠倒？", a: "为了制造重力仿佛翻转的视觉错觉——重点就是拍照。" },
        { q: "它是历史博物馆吗？", a: "不是；它更侧重互动错觉而非历史展陈。" },
        { q: "儿童能学到吗？", a: "能，间接学到感知；请参阅『亲子同游』页。" },
      ],
    },
  },
  {
    slug: "george-town-unesco",
    group: "culture",
    updated: "2026-10-19",
    ms: {
      metaTitle: "George Town UNESCO & Muzium Terbalik",
      metaDescription: "Latar Warisan Dunia UNESCO George Town: mengapa muzium berada di teras warisan Pulau Pinang.",
      h1: "George Town UNESCO",
      lead: "Muzium ini terletak di George Town — Tapak Warisan Dunia UNESCO sejak 2008. Berikut konteksnya.",
      blocks: [
        { heading: "Status UNESCO", body: "George Town dan Melaka bersama diiktiraf sebagai Tapak Warisan Dunia UNESCO pada 2008 kerana warisan peranakan dan kolonial." },
        { heading: "Teras warisan", body: "Muzium berada di Lebuh Kimberley dalam teras warisan — mudah digabungkan dengan mercu tanda lain." },
        { heading: "Maklumat rasmi", body: "Rujuk sumber rasmi seperti George Town World Heritage Incorporated (GTWHI) untuk butiran pemuliharaan." },
      ],
      faqs: [
        { q: "Bilakah George Town jadi UNESCO?", a: "2008, bersama Melaka." },
        { q: "Adakah muzium di zon teras?", a: "Ya, di Lebuh Kimberley dalam teras warisan." },
        { q: "Di manakah maklumat rasmi?", a: "GTWHI dan laman pelancongan rasmi Pulau Pinang." },
      ],
    },
    en: {
      metaTitle: "George Town UNESCO & Upside Down Museum",
      metaDescription: "George Town UNESCO World Heritage context: why the museum sits in Penang's heritage core.",
      h1: "George Town UNESCO",
      lead: "The museum sits in George Town — a UNESCO World Heritage Site since 2008. Here is the context.",
      blocks: [
        { heading: "UNESCO status", body: "George Town and Melaka were jointly inscribed as a UNESCO World Heritage Site in 2008 for their Peranakan and colonial heritage." },
        { heading: "Heritage core", body: "The museum is on Lebuh Kimberley in the heritage core — easy to combine with other landmarks." },
        { heading: "Official info", body: "Refer to official sources like George Town World Heritage Incorporated (GTWHI) for conservation details." },
      ],
      faqs: [
        { q: "When did George Town become UNESCO?", a: "2008, together with Melaka." },
        { q: "Is the museum in the core zone?", a: "Yes, on Lebuh Kimberley in the heritage core." },
        { q: "Where is official info?", a: "GTWHI and Penang's official tourism sites." },
      ],
    },
    zh: {
      metaTitle: "乔治市 UNESCO 与颠倒博物馆",
      metaDescription: "乔治市联合国教科文组织世界遗产背景：博物馆为何位于槟城世遗核心。",
      h1: "乔治市 UNESCO",
      lead: "博物馆位于乔治市——自 2008 年起的联合国教科文组织世界遗产。以下是背景。",
      blocks: [
        { heading: "UNESCO 地位", body: "乔治市与马六甲于 2008 年因娘惹与殖民遗产共同列入世界遗产名录。" },
        { heading: "世遗核心", body: "博物馆位于世遗核心区的金伯利街，易于与其他地标串联。" },
        { heading: "官方信息", body: "保育细节请参考乔治市世界遗产机构（GTWHI）等官方来源。" },
      ],
      faqs: [
        { q: "乔治市何时列入 UNESCO？", a: "2008 年，与马六甲一同。" },
        { q: "博物馆在核心区吗？", a: "是的，位于世遗核心区的金伯利街。" },
        { q: "官方信息在哪？", a: "GTWHI 与槟城官方旅游网站。" },
      ],
    },
  },
  {
    slug: "lebuh-kimberley-history",
    group: "culture",
    updated: "2026-10-19",
    ms: {
      metaTitle: "Sejarah Lebuh Kimberley Penang",
      metaDescription: "Lebuh Kimberley: asal usul jalan warisan, penempatan Cina awal dan budaya makanan Pulau Pinang.",
      h1: "Sejarah Lebuh Kimberley",
      lead: "Muzium berada di Lebuh Kimberley — jalan dengan lapisan sejarah Pulau Pinang. Berikut ringkasannya.",
      blocks: [
        { heading: "Nama jalan", body: "Dinamakan sempena Lord Kimberley, jalan ini merupakan sebahagian dari grid warisan George Town." },
        { heading: "Penempatan awal", body: "Kawasan ini berkembang dengan penempatan Cina dan perdagangan awal; hari ini kekal sebagai tapak makanan jalanan." },
        { heading: "Budaya", body: "Lebuh Kimberley mencerminkan warisan peranakan Pulau Pinang — tema yang muncul dalam set muzium." },
      ],
      faqs: [
        { q: "Siapakah Lord Kimberley?", a: "Ahli politik British abad ke-19; jalan dinamakan sempenanya." },
        { q: "Berapakah lama sejarah jalan ini?", a: "Ia sebahagian grid warisan George Town abad ke-19." },
        { q: "Adakah ia zon warisan?", a: "Ya, dalam teras warisan UNESCO George Town." },
      ],
    },
    en: {
      metaTitle: "Lebuh Kimberley Penang History",
      metaDescription: "Lebuh Kimberley: heritage street origin, early Chinese settlement and Penang food culture.",
      h1: "Lebuh Kimberley History",
      lead: "The museum sits on Lebuh Kimberley — a street with layers of Penang history. Here is the summary.",
      blocks: [
        { heading: "Street name", body: "Named after Lord Kimberley, the street is part of George Town's heritage grid." },
        { heading: "Early settlement", body: "The area grew with early Chinese settlement and trade; today it remains a street-food site." },
        { heading: "Culture", body: "Lebuh Kimberley reflects Penang's Peranakan heritage — a theme echoed in the museum sets." },
      ],
      faqs: [
        { q: "Who was Lord Kimberley?", a: "A 19th-century British politician; the street is named after him." },
        { q: "How old is this street?", a: "It is part of George Town's 19th-century heritage grid." },
        { q: "Is it a heritage zone?", a: "Yes, within George Town's UNESCO heritage core." },
      ],
    },
    zh: {
      metaTitle: "槟城金伯利街历史",
      metaDescription: "金伯利街：世遗街巷起源、早期华人聚落与槟城饮食文化。",
      h1: "金伯利街历史",
      lead: "博物馆位于金伯利街——一条叠满槟城历史的街道。以下为摘要。",
      blocks: [
        { heading: "街名", body: "以金伯利勋爵命名，是乔治市世遗网格的一部分。" },
        { heading: "早期聚落", body: "此区随早期华人聚落与贸易发展；如今仍是街头美食所在。" },
        { heading: "文化", body: "金伯利街反映槟城的娘惹遗产——这一主题也出现在博物馆布景中。" },
      ],
      faqs: [
        { q: "金伯利勋爵是谁？", a: "19 世纪英国政治家，街道以他命名。" },
        { q: "这条街多老？", a: "是乔治市 19 世纪世遗网格的一部分。" },
        { q: "是世遗区吗？", a: "是的，位于乔治市 UNESCO 世遗核心区。" },
      ],
    },
  },
  {
    slug: "rumah-terbalik-name",
    group: "culture",
    updated: "2026-10-19",
    ms: {
      metaTitle: "Nama 'Rumah Terbalik' & 'Muzium Terbalik'",
      metaDescription: "Makna nama tempatan: rumah terbalik, muzium terbalik dan variasi carian dalam bahasa Melayu.",
      h1: "'Rumah Terbalik' & Nama",
      lead: "Pelawat mencari dengan pelbagai nama. Halaman ini menjelaskan istilah tempatan.",
      blocks: [
        { heading: "Istilah", body: "'Muzium Terbalik' dan 'Rumah Terbalik' merujuk kepada konsep yang sama dalam bahasa Melayu." },
        { heading: "Carian", body: "Frasa seperti 'muzium terbalik penang' dan 'rumah terbalik penang' membawa ke lokasi yang sama." },
        { heading: "Pengesanan", body: "Gunakan nama penuh 'Upside Down Museum Penang' dalam Google Maps untuk navigasi tepat." },
      ],
      faqs: [
        { q: "Adakah 'rumah terbalik' sama dengan muzium ini?", a: "Ya, dalam bahasa Melayu, kedua-dua istilah merujuk konsep yang sama." },
        { q: "Apakah nama rasminya?", a: "Upside Down Museum Penang." },
        { q: "Bagaimanakah cari dalam Maps?", a: "Cari nama penuh rasmi untuk arah tepat." },
      ],
    },
    en: {
      metaTitle: "'Rumah Terbalik' & 'Muzium Terbalik' Name",
      metaDescription: "Local name meaning: rumah terbalik, muzium terbalik and Malay search variations.",
      h1: "'Rumah Terbalik' & Name",
      lead: "Visitors search with various names. This page clarifies the local terms.",
      blocks: [
        { heading: "Terms", body: "'Muzium Terbalik' and 'Rumah Terbalik' refer to the same concept in Malay." },
        { heading: "Search", body: "Phrases like 'muzium terbalik penang' and 'rumah terbalik penang' point to the same place." },
        { heading: "Detection", body: "Use the full name 'Upside Down Museum Penang' in Google Maps for precise navigation." },
      ],
      faqs: [
        { q: "Does 'rumah terbalik' mean this museum?", a: "Yes, in Malay both terms refer to the same concept." },
        { q: "What is the official name?", a: "Upside Down Museum Penang." },
        { q: "How to search in Maps?", a: "Search the full official name for accurate directions." },
      ],
    },
    zh: {
      metaTitle: "『Rumah Terbalik』与『Muzium Terbalik』名称",
      metaDescription: "本地名称含义：rumah terbalik、muzium terbalik 与马来文搜索变体。",
      h1: "『颠倒屋』与名称",
      lead: "游客用各种名称搜索。本页厘清本地用语。",
      blocks: [
        { heading: "术语", body: "『Muzium Terbalik』与『Rumah Terbalik』在马来文中指同一概念。" },
        { heading: "搜索", body: "如『muzium terbalik penang』『rumah terbalik penang』都指向同一地点。" },
        { heading: "辨识", body: "在 Google 地图使用完整官方名称『Upside Down Museum Penang』以精确导航。" },
      ],
      faqs: [
        { q: "『rumah terbalik』就是指这家博物馆吗？", a: "是的，马来文中两词指同一概念。" },
        { q: "官方名称是什么？", a: "Upside Down Museum Penang。" },
        { q: "地图里怎么搜？", a: "搜完整官方名称以获得准确路线。" },
      ],
    },
  },
  {
    slug: "penang-family-attractions",
    group: "culture",
    updated: "2026-10-19",
    ms: {
      metaTitle: "Tarikan Keluarga di Pulau Pinang",
      metaDescription: "Gambaran umum tarikan mesra keluarga di Pulau Pinang: muzium, pantai dan budaya warisan.",
      h1: "Tarikan Keluarga",
      lead: "Merancang dengan anak? Halaman ini mengkontekskan muzium dalam pilihan mesra keluarga Pulau Pinang.",
      blocks: [
        { heading: "Mengapa sesuai", body: "Muzium terbalik adalah pengalaman dalaman yang sejuk, padat dan mesra kanak-kanak — baik untuk hari hujan." },
        { heading: "Alternatif", body: "Pantai, taman dan tapak warisan lain menawarkan variasi jika anda ada seharian." },
        { heading: "Rancang", body: "Gabungkan muzium dengan makanan Kimberley untuk separuh hari keluarga." },
      ],
      faqs: [
        { q: "Adakah muzium ini mesra keluarga?", a: "Ya, dalaman, padat dan sesuai kanak-kanak; lihat 'Dengan Kanak-kanak'." },
        { q: "Apa lagi untuk keluarga?", a: "Pantai dan taman warisan berdekatan; rujuk sumber pelancongan rasmi." },
        { q: "Berapakah masa yang dicadangkan?", a: "Kira-kira 1 jam di muzium ditambah makanan." },
      ],
    },
    en: {
      metaTitle: "Penang Family Attractions Overview",
      metaDescription: "Overview of family-friendly Penang attractions: museum, beaches and heritage culture.",
      h1: "Family Attractions",
      lead: "Planning with kids? This page contexts the museum within Penang's family-friendly options.",
      blocks: [
        { heading: "Why it fits", body: "The upside-down museum is a cool, compact, child-friendly indoor experience — good for rainy days." },
        { heading: "Alternatives", body: "Beaches, parks and other heritage sites offer variety if you have a full day." },
        { heading: "Plan", body: "Pair the museum with Kimberley food for a family half-day." },
      ],
      faqs: [
        { q: "Is this museum family-friendly?", a: "Yes, indoor, compact and child-friendly; see 'With Kids'." },
        { q: "What else for families?", a: "Nearby beaches and heritage parks; refer to official tourism sources." },
        { q: "How long recommended?", a: "About 1 hour at the museum plus food." },
      ],
    },
    zh: {
      metaTitle: "槟城亲子景点总览",
      metaDescription: "槟城亲子友好景点总览：博物馆、海滩与世遗文化。",
      h1: "亲子景点",
      lead: "带孩子规划？本页把博物馆放进槟城亲子选项中做背景说明。",
      blocks: [
        { heading: "为何合适", body: "颠倒博物馆是凉爽、紧凑、亲子友好的室内体验——适合雨天。" },
        { heading: "其他选择", body: "海滩、公园与其他世遗景点，若有一整天可丰富变化。" },
        { heading: "规划", body: "将博物馆与金伯利街美食搭配，组成亲子半日游。" },
      ],
      faqs: [
        { q: "这家博物馆亲子友好吗？", a: "是的，室内、紧凑且适合儿童；请参阅『亲子同游』。" },
        { q: "亲子还有什么？", a: "附近海滩与世遗公园；请参考官方旅游来源。" },
        { q: "建议多久？", a: "博物馆约 1 小时加美食。" },
      ],
    },
  },

  /* ============================ MODULE F · AUDIENCE ============================ */
  {
    slug: "with-kids",
    group: "audience",
    updated: "2026-10-19",
    ms: {
      metaTitle: "Muzium Terbalik dengan Kanak-kanak",
      metaDescription: "Panduan keluarga: umur sesuai, keselamatan dan tips bergambar dengan anak di muzium.",
      h1: "Dengan Kanak-kanak",
      lead: "Sesuai untuk keluarga? Halaman ini memberi panduan umur dan keselamatan secara jujur.",
      blocks: [
        { heading: "Umur sesuai", body: "Kanak-kanak yang boleh berpose biasanya menikmatinya. Tanya operator tentang had umur dan peraturan." },
        { heading: "Keselamatan", body: "Ruang kecil; iringi kanak-kanak semasa bergerak atau bergambar. Jangan benarkan memanjat perabot." },
        { heading: "Tips", body: "Bawa sedikit snek dan rancang 1 jam. Kakitangan sering membantu pose kreatif." },
      ],
      faqs: [
        { q: "Umur berapa sesuai?", a: "Tanya operator; panduan ini tidak menjamin kesesuaian semua umur." },
        { q: "Adakah selamat?", a: "Ya dengan pengiringan; ruang kecil dan perabot songsang perlu berhati-hati." },
        { q: "Berapakah masa dicadangkan?", a: "Kira-kira 1 jam dengan kanak-kanak." },
      ],
    },
    en: {
      metaTitle: "Upside Down Museum Penang with Kids",
      metaDescription: "Family guide: suitable age, safety and photo tips with children at the museum.",
      h1: "With Kids",
      lead: "Family-friendly? This page gives honest age and safety guidance.",
      blocks: [
        { heading: "Suitable age", body: "Children who can pose usually enjoy it. Ask the operator about age limits and rules." },
        { heading: "Safety", body: "Spaces are small; accompany children while moving or posing. Do not let them climb furniture." },
        { heading: "Tips", body: "Bring a small snack and plan for 1 hour. Staff often help with creative poses." },
      ],
      faqs: [
        { q: "What age is suitable?", a: "Ask the operator; this guide does not guarantee suitability for every age." },
        { q: "Is it safe?", a: "Yes with supervision; small spaces and inverted furniture need care." },
        { q: "How long recommended?", a: "About 1 hour with children." },
      ],
    },
    zh: {
      metaTitle: "带小孩游槟城颠倒博物馆",
      metaDescription: "亲子指南：适合年龄、安全与带儿童拍照的小提示。",
      h1: "亲子同游",
      lead: "亲子友好吗？本页提供诚实的年龄与安全指引。",
      blocks: [
        { heading: "适合年龄", body: "能摆姿势的儿童通常都喜欢。请向运营方询问年龄限制与规定。" },
        { heading: "安全", body: "空间小；走动或拍照时请陪同儿童。勿让他们攀爬家具。" },
        { heading: "提示", body: "带点小零食，规划 1 小时。工作人员常会协助创意摆位。" },
      ],
      faqs: [
        { q: "几岁适合？", a: "请询问运营方；本指南不保证适合所有年龄。" },
        { q: "安全吗？", a: "有陪同即安全；空间小、家具颠倒需留意。" },
        { q: "建议多久？", a: "带儿童约 1 小时。" },
      ],
    },
  },
  {
    slug: "accessibility",
    group: "audience",
    updated: "2026-10-19",
    ms: {
      metaTitle: "Kebolehcapaian Muzium Terbalik Penang",
      metaDescription: "Akses kerusi roda, kereta sorong dan kemudahan: tanya operator tentang keupayaan set.",
      h1: "Kebolehcapaian",
      lead: "Pengunjung berkerusi roda atau kereta sorong? Halaman ini memberi panduan am tanpa mengandaikan.",
      blocks: [
        { heading: "Akses", body: "Sebagai bangunan warisan, akses mungkin terhad. Tanya operator tentang ram, pintu dan ruang gerak." },
        { heading: "Kereta sorong", body: "Ruang padat; kereta sorong mungkin sukar di lorong sempit. Tanya operator sebelum datang." },
        { heading: "Tandas", body: "Tanya operator tentang kemudahan tandas yang sesuai." },
      ],
      faqs: [
        { q: "Bolehkah kerusi roda masuk?", a: "Tanya operator; bangunan warisan mungkin mempunyai had akses." },
        { q: "Adakah tandas?", a: "Sahkan dengan operator tentang kemudahan tandas." },
        { q: "Bagaimanakah elak kesulitan?", a: "Datang pada waktu kurang sibuk dan tanya operator lebih awal." },
      ],
    },
    en: {
      metaTitle: "Upside Down Museum Penang Accessibility",
      metaDescription: "Wheelchair, stroller and facility access: ask the operator about set accessibility.",
      h1: "Accessibility",
      lead: "Wheelchair or stroller visitors? This page gives general guidance without assuming.",
      blocks: [
        { heading: "Access", body: "As a heritage building, access may be limited. Ask the operator about ramps, doors and moving space." },
        { heading: "Strollers", body: "Spaces are compact; strollers may be hard in narrow lanes. Ask the operator before coming." },
        { heading: "Toilets", body: "Ask the operator about suitable toilet facilities." },
      ],
      faqs: [
        { q: "Can wheelchairs enter?", a: "Ask the operator; heritage buildings may have access limits." },
        { q: "Are there toilets?", a: "Confirm toilet facilities with the operator." },
        { q: "How to avoid difficulty?", a: "Come at less busy times and ask the operator in advance." },
      ],
    },
    zh: {
      metaTitle: "槟城颠倒博物馆无障碍设施",
      metaDescription: "轮椅、婴儿车与设施通行：请向运营方询问布景可达性。",
      h1: "无障碍",
      lead: "轮椅或婴儿车游客？本页在不臆测的前提下给出一般指引。",
      blocks: [
        { heading: "通行", body: "作为世遗建筑，通行可能受限。请向运营方询问坡道、门与活动空间。" },
        { heading: "婴儿车", body: "空间紧凑；狭窄通道可能不利于婴儿车。出发前请询问运营方。" },
        { heading: "厕所", body: "请向运营方确认合适的厕所设施。" },
      ],
      faqs: [
        { q: "轮椅可以进吗？", a: "请询问运营方；世遗建筑可能有限制。" },
        { q: "有厕所吗？", a: "请向运营方确认厕所设施。" },
        { q: "如何避免不便？", a: "选择较不拥挤的时段，并提前询问运营方。" },
      ],
    },
  },
  {
    slug: "rainy-day",
    group: "audience",
    updated: "2026-10-19",
    ms: {
      metaTitle: "Muzium Terbalik pada Hari Hujan",
      metaDescription: "Rancangan dalaman untuk hari hujan di George Town: muzium tertutup, masa dan laluan singkat.",
      h1: "Hari Hujan",
      lead: "Hujan di George Town? Muzium ini adalah tempat tertutup yang sesuai dalam apa jua cuaca.",
      blocks: [
        { heading: "Tertutup", body: "Muzium adalah dalaman — sesuai walaupun hujan lebat atau panas tengah hari." },
        { heading: "Rancang laluan", body: "Susun laluan berjalan kaki pendek dari tempat turun e-hailing ke pintu masuk untuk mengelak basah." },
        { heading: "Gabungkan", body: "Pasangan dengan makanan Kimberley yang berbumbung untuk separuh hari lengkap." },
      ],
      faqs: [
        { q: "Bolehkah pergi hujan?", a: "Ya, muzium tertutup dan sesuai dalam apa jua cuaca." },
        { q: "Bagaimanakah elak basah?", a: "Turun betul-betul di hadapan pintu masuk muzium." },
        { q: "Adakah musim hujan di Penang?", a: "Penang mempunyai musim hujan; semak ramalan rasmi sebelum pergi." },
      ],
    },
    en: {
      metaTitle: "Upside Down Museum Penang on a Rainy Day",
      metaDescription: "Indoor plan for rainy days in George Town: covered museum, timing and short routes.",
      h1: "Rainy Day",
      lead: "Rain in George Town? This museum is an indoor spot fine in any weather.",
      blocks: [
        { heading: "Indoor", body: "The museum is indoors — good even in heavy rain or midday heat." },
        { heading: "Plan the route", body: "Arrange a short walk from your e-hailing drop-off to the entrance to avoid getting wet." },
        { heading: "Combine", body: "Pair with covered Kimberley food for a complete half-day." },
      ],
      faqs: [
        { q: "Can I go in the rain?", a: "Yes, the museum is indoor and fine in any weather." },
        { q: "How to avoid getting wet?", a: "Be dropped right at the museum entrance." },
        { q: "Is there a rainy season in Penang?", a: "Penang has a rainy season; check the official forecast before going." },
      ],
    },
    zh: {
      metaTitle: "雨天游槟城颠倒博物馆",
      metaDescription: "乔治市雨天的室内方案：有遮盖的博物馆、时段与短路线。",
      h1: "雨天",
      lead: "乔治市下雨？这座博物馆是室内景点，任何天气都适合。",
      blocks: [
        { heading: "室内", body: "博物馆为室内——即便大雨或正午炎热都适合。" },
        { heading: "规划路线", body: "安排从网约车下车点到入口的短步，避免淋湿。" },
        { heading: "搭配", body: "与有遮盖的金伯利街美食搭配，组成完整半日游。" },
      ],
      faqs: [
        { q: "下雨能去吗？", a: "可以，博物馆为室内，任何天气都适合。" },
        { q: "如何避免淋湿？", a: "直接停在博物馆入口下车。" },
        { q: "槟城有雨季吗？", a: "槟城有雨季；出发前请查官方预报。" },
      ],
    },
  },
  {
    slug: "best-time",
    group: "audience",
    updated: "2026-10-19",
    ms: {
      metaTitle: "Masa Terbaik ke Muzium Terbalik Penang",
      metaDescription: "Masa terbaik: elak orang ramai, cuaca dan musim cuti sekolah di George Town.",
      h1: "Masa Terbaik",
      lead: "Bilakah masa paling baik? Gabungan cuaca, orang ramai dan cahaya menentukan pengalaman.",
      blocks: [
        { heading: "Waktu harian", body: "09:30 pembukaan memberi latar bersih; petang mungkin lebih ramai pelancong." },
        { heading: "Hari dalam minggu", body: "Hari bekerja lebih tenang daripada hujung minggu dan cuti sekolah." },
        { heading: "Cuaca", body: "Kerana dalaman, cuaca kurang menjadi masalah — tetapi hujan lebat di luar perlu dirancang." },
      ],
      faqs: [
        { q: "Bilakah paling kurang orang?", a: "Hari bekerja atau 09:30 pembukaan." },
        { q: "Adakah musim cuti sibuk?", a: "Ya, cuti sekolah Malaysia dan cuti umum lebih sesak." },
        { q: "Bulan manakah terbaik?", a: "Sepanjang tahun sesuai; dalaman membuatkannya stabil." },
      ],
    },
    en: {
      metaTitle: "Best Time to Visit Upside Down Museum Penang",
      metaDescription: "Best time: avoid crowds, weather and school-holiday season in George Town.",
      h1: "Best Time",
      lead: "When is best? A mix of weather, crowds and light decides the experience.",
      blocks: [
        { heading: "Time of day", body: "The 09:30 opening gives a clean background; afternoons may draw more tourists." },
        { heading: "Day of week", body: "Weekdays are calmer than weekends and school holidays." },
        { heading: "Weather", body: "Being indoor, weather is less of an issue — but heavy outdoor rain needs planning." },
      ],
      faqs: [
        { q: "When is it least crowded?", a: "Weekdays or the 09:30 opening." },
        { q: "Is holiday season busy?", a: "Yes, Malaysian school holidays and public holidays are busier." },
        { q: "Which month is best?", a: "Any time works; being indoor keeps it stable." },
      ],
    },
    zh: {
      metaTitle: "游览槟城颠倒博物馆的最佳时间",
      metaDescription: "最佳时间：避开人潮、天气与乔治市的学校假期季。",
      h1: "最佳时间",
      lead: "什么时候最好？天气、人潮与光线的组合决定体验。",
      blocks: [
        { heading: "一天之中", body: "09:30 开门背景最干净；下午游客可能更多。" },
        { heading: "一周之中", body: "工作日比周末与学校假期更安静。" },
        { heading: "天气", body: "室内为主，天气影响不大——但户外大雨需规划。" },
      ],
      faqs: [
        { q: "什么时候人最少？", a: "工作日或 09:30 开门时。" },
        { q: "假期季拥挤吗？", a: "拥挤，马来西亚学校假期与公共假期人更多。" },
        { q: "哪个月最好？", a: "全年都行；室内让体验稳定。" },
      ],
    },
  },
  {
    slug: "couples-solo",
    group: "audience",
    updated: "2026-10-19",
    ms: {
      metaTitle: "Muzium Terbalik untuk Pasangan & Solo",
      metaDescription: "Tips untuk pasangan dan pelancong solo: pose, masa tenang dan gabungan warisan.",
      h1: "Pasangan & Solo",
      lead: "Sama ada dengan pasangan atau solo, muzium ini memberi pengalaman bergambar yang menyeronokkan.",
      blocks: [
        { heading: "Pasangan", body: "Pose berpasangan dalam ruang songsang menghasilkan gambar kreatif dan lucu untuk kenangan." },
        { heading: "Solo", body: "Pelancong solo boleh menggunakan jam tangan sendiri dan mencuba setiap sudut tanpa tergesa-gesa." },
        { heading: "Gabungkan", body: "Sambung dengan seni jalanan atau makanan Kimberley untuk separuh hari." },
      ],
      faqs: [
        { q: "Sesuai untuk temu janji?", a: "Ya, pengalaman bergambar yang ringan dan menyeronokkan." },
        { q: "Selamat untuk solo?", a: "Ya, teras warisan George Town biasanya sibuk dan selamat." },
        { q: "Berapakah masa yang dicadangkan?", a: "Kira-kira 1 jam; lebih jika bergambar banyak." },
      ],
    },
    en: {
      metaTitle: "Upside Down Museum for Couples & Solo",
      metaDescription: "Tips for couples and solo travellers: poses, calm timing and heritage pairing.",
      h1: "Couples & Solo",
      lead: "Whether with a partner or solo, the museum gives a fun photo experience.",
      blocks: [
        { heading: "Couples", body: "Paired poses in inverted rooms make creative, funny memories." },
        { heading: "Solo", body: "Solo travellers can take their time and try every angle without rushing." },
        { heading: "Combine", body: "Follow with street art or Kimberley food for a half-day." },
      ],
      faqs: [
        { q: "Good for a date?", a: "Yes, a light and fun photo experience." },
        { q: "Safe for solo?", a: "Yes, George Town's heritage core is usually busy and safe." },
        { q: "How long recommended?", a: "About 1 hour; more if you photograph a lot." },
      ],
    },
    zh: {
      metaTitle: "情侣与单人游槟城颠倒博物馆",
      metaDescription: "情侣与独自旅行者的提示：姿势、安静时段与世遗搭配。",
      h1: "情侣与单人",
      lead: "无论与伴侣或独自一人，博物馆都带来有趣的拍照体验。",
      blocks: [
        { heading: "情侣", body: "在颠倒房间里的双人姿势能留下创意又搞笑的回忆。" },
        { heading: "单人", body: "独自旅行者可从容尝试每个角度，不慌不忙。" },
        { heading: "搭配", body: "接着看街头艺术或金伯利街美食，凑成半日游。" },
      ],
      faqs: [
        { q: "适合约会吗？", a: "适合，轻松又好玩的拍照体验。" },
        { q: "单人安全吗？", a: "安全，乔治市世遗核心区通常热闹且安全。" },
        { q: "建议多久？", a: "约 1 小时；若大量拍照则更久。" },
      ],
    },
  },
  {
    slug: "groups-school",
    group: "audience",
    updated: "2026-10-19",
    ms: {
      metaTitle: "Kumpulan & Lawatan Sekolah ke Muzium Terbalik",
      metaDescription: "Panduan kumpulan: tempahan, ruang padat dan kesesuaian lawatan sekolah.",
      h1: "Kumpulan & Sekolah",
      lead: "Datang berkumpulan atau lawatan sekolah? Halaman ini memberi panduan am.",
      blocks: [
        { heading: "Tempahan", body: "Kumpulan besar mungkin perlu tempahan awal atau pengurusan masa. Tanya operator terus." },
        { heading: "Ruang padat", body: "Ruang kecil; kumpulan besar mungkin perlu bergilir untuk keselesaan semua." },
        { heading: "Sekolah", body: "Nilai pendidikan tentang persepsi wujud, tetapi sahkan kesesuaian dengan operator." },
      ],
      faqs: [
        { q: "Perlu tempahan untuk kumpulan?", a: "Tanya operator; kumpulan besar mungkin perlu aturan khas." },
        { q: "Adakah sesuai sekolah?", a: "Mungkin; sahkan dengan operator tentang umur dan pengawasan." },
        { q: "Berapakah diskaun kumpulan?", a: "Tanya operator; panduan ini tidak mengesahkan diskaun." },
      ],
    },
    en: {
      metaTitle: "Groups & School Trips to Upside Down Museum",
      metaDescription: "Group guide: booking, compact space and school-visit suitability.",
      h1: "Groups & School",
      lead: "Coming in a group or school trip? This page gives general guidance.",
      blocks: [
        { heading: "Booking", body: "Large groups may need early booking or time management. Ask the operator directly." },
        { heading: "Compact space", body: "Spaces are small; large groups may need to take turns for everyone's comfort." },
        { heading: "School", body: "Educational value about perception exists, but confirm suitability with the operator." },
      ],
      faqs: [
        { q: "Need booking for groups?", a: "Ask the operator; large groups may need special arrangement." },
        { q: "Suitable for schools?", a: "Possibly; confirm age and supervision with the operator." },
        { q: "What is the group discount?", a: "Ask the operator; this guide does not verify discounts." },
      ],
    },
    zh: {
      metaTitle: "团体与学校参观槟城颠倒博物馆",
      metaDescription: "团体指南：预约、紧凑空间与学校参观的适宜性。",
      h1: "团体与学校",
      lead: "团体或学校参观？本页给出一般指引。",
      blocks: [
        { heading: "预约", body: "大团体可能需要提前预约或时间管理。请直接询问运营方。" },
        { heading: "空间紧凑", body: "空间小；大团体可能需要轮流，以顾及所有人舒适。" },
        { heading: "学校", body: "关于感知有教育价值，但请向运营方确认适宜性。" },
      ],
      faqs: [
        { q: "团体需要预约吗？", a: "请询问运营方；大团体可能需要特别安排。" },
        { q: "适合学校吗？", a: "可能；请向运营方确认年龄与监护。" },
        { q: "团体优惠多少？", a: "请询问运营方；本指南不核实优惠。" },
      ],
    },
  },
];

export const TOPIC_SLUGS: string[] = TOPICS.map((t) => t.slug);
