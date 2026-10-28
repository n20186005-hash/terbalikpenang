/**
 * Shared UI strings for the site header, footer, navigation and language
 * switcher. Kept separate so topic pages reuse the exact same trilingual
 * copy as the homepage without duplicating the literals.
 * The language switcher in BaseLayout reads data-ms / data-en / data-zh
 * attributes, so every visible string here must carry all three.
 */

export const ADDRESS =
  "45, Lebuh Kimberley, George Town, 10100 George Town, Pulau Pinang, Malaysia";
export const MAP_URL = "https://maps.app.goo.gl/gk7T76pQTtcqWbXBA";
export const CALL_URL = "tel:+6042642660";

export const MAP_EMBED =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6863.09126941932!2d100.33095467685541!3d5.4158099350396585!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x304ac3915052f02d%3A0x900a2ffb9751a750!2sUpside%20Down%20Museum!5e1!3m2!1szh-CN!2smy!4v1786953660255!5m2!1szh-CN!2smy";

export const ui = {
  // Navigation (links resolve to the homepage sections)
  nav_pengalaman: { ms: "Pengalaman", en: "Experience", zh: "景点概览" },
  nav_rancang: { ms: "Rancang", en: "Plan", zh: "出行规划" },
  nav_sekitar: { ms: "Sekitar", en: "Nearby", zh: "周边推荐" },
  nav_soalan: { ms: "Soalan", en: "FAQ", zh: "常见问题" },
  nav_aria: { ms: "Navigasi utama", en: "Main navigation", zh: "主导航" },
  header_pin_aria: { ms: "Lihat alamat di Google Maps", en: "View address on Google Maps", zh: "在 Google Maps 查看地址" },
  header_pin_text: { ms: "45 Lebuh Kimberley", en: "45 Lebuh Kimberley", zh: "45 金伯利街" },
  header_aria_brand: { ms: "Muzium Terbalik · Laman utama", en: "Upside Down Museum · Home", zh: "颠倒博物馆 · 首页" },
  logo_alt: { ms: "Logo rumah kedai biru terbalik Muzium Terbalik", en: "Upside Down Museum blue inverted shophouse logo", zh: "倒立蓝色店屋颠倒博物馆标志" },
  brand_small: { ms: "Muzium · Pulau Pinang", en: "Museum · Penang", zh: "Museum · 槟城" },
  lang_switch_ms: { ms: "MS", en: "MS", zh: "马来" },
  lang_switch_en: { ms: "EN", en: "EN", zh: "英文" },
  lang_switch_zh: { ms: "中", en: "中", zh: "中文" },
  switcher_aria: { ms: "Penukar bahasa", en: "Language switcher", zh: "语言切换器" },
  // Footer
  footer_nonprofit: { ms: "Laman web ini adalah projek panduan maklumat pelawat bebas dan bukan untung. Tiada pertalian dengan mana-mana agensi kerajaan atau organisasi rasmi.", en: "This website is an independent, non-profit visitor information guide project. It is not affiliated with any government agency or official organization.", zh: "本网站为一个独立的非营利游客信息指南项目，与任何政府机构或官方组织均无隶属关系。" },
  footer_sources_prefix: { ms: "Rujukan perancangan: ", en: "Planning references: ", zh: "行程参考：" },
  footer_sources_sep1: { ms: "、", en: ", ", zh: "、" },
  footer_sources_sep2: { ms: " dan ", en: " and ", zh: "与" },
  footer_sources_suffix: { ms: ". Tidak mengandungi sebarang cadangan komersial.", en: ". No commercial recommendations are included.", zh: "公开资料，不包含任何商业性推荐。" },
  footer_sources_org1: { ms: "Penang Global Tourism", en: "Penang Global Tourism", zh: "Penang Global Tourism" },
  footer_sources_org2: { ms: "Google Maps", en: "Google Maps", zh: "Google Maps" },
  footer_sources_org3: { ms: "Operator muzium", en: "Museum operator", zh: "博物馆运营方" },
  footer_legal_heading: { ms: "Maklumat undang-undang", en: "Legal", zh: "法律信息" },
  footer_legal_privacy: { ms: "Dasar Privasi", en: "Privacy Policy", zh: "隐私政策" },
  footer_legal_terms: { ms: "Terma Perkhidatan", en: "Terms of Service", zh: "服务条款" },
  footer_legal_cookies: { ms: "Tetapan Cookie", en: "Cookie Settings", zh: "Cookie 设置" },
  footer_copyright: { ms: "© 2026 Upside Down Museum Guide. Hak cipta terpelihara.", en: "© 2026 Upside Down Museum Guide. All rights reserved.", zh: "© 2026 Upside Down Museum Guide。保留所有权利。" },
  footer_image_heading: { ms: "Pernyataan hak cipta gambar", en: "Image copyright notice", zh: "图片产权声明" },
  footer_image_note: { ms: "Gambar disampaikan sebagai aset laman. Hak cipta kekal milik pemilik masing-masing; tiada lesen baharu didakwa.", en: "Images are served as site assets. Copyright remains with the respective owners; no new licence is asserted.", zh: "图片作为网站资源提供，版权归各自所有者；本站不新增授权声明。" },
  footer_to_top: { ms: "Kembali ke laman utama ↑", en: "Back to homepage ↑", zh: "返回首页 ↑" },
  footer_back_home: { ms: "Kembali ke laman utama", en: "Back to homepage", zh: "返回首页" },
  // Footer source links (proper organisation name stays as-is across languages)
  footer_src_pgt: { ms: "Penang Global Tourism", en: "Penang Global Tourism", zh: "Penang Global Tourism" },
  footer_src_map: { ms: "Peta pelancongan 2026", en: "2026 tourism map", zh: "2026 旅游地图" },
  footer_src_operator: { ms: "Halaman operator dipaut oleh PGT", en: "Operator page linked by PGT", zh: "PGT 链接的运营方页面" },
  source_snapshot: { ms: "Disemak 19 Oktober 2026: Google Maps 4.2/5 daripada 5,860 ulasan pihak ketiga. Waktu 09:30–18:30, kemasukan terakhir 17:45 menurut Penang Global Tourism. Semak perubahan dengan operator.", en: "Checked 19 October 2026: Google Maps 4.2/5 from 5,860 third-party reviews. Hours 09:30–18:30, last admission 17:45 according to Penang Global Tourism. Check changes with the operator.", zh: "2026年10月19日核对：Google地图4.2/5分、5,860条第三方评价。槟城旅游局列示09:30–18:30开放、17:45最晚入场。请向运营方确认变动。" },
};
