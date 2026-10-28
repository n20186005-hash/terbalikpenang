/**
 * SEO helpers for topic pages: cluster labels + structured data.
 * Keeps official-source policy (government / tourism board only) and the
 * same TouristAttraction @id as the homepage so all pages share one entity.
 */
import { TOPICS } from "../data/topics";
import type { Topic, TopicGroup } from "../data/topics";

export const CLUSTER_LABELS: Record<TopicGroup, { ms: string; en: string; zh: string }> = {
  decision: { ms: "Rancang Lawatan", en: "Plan Your Visit", zh: "出行规划" },
  transport: { ms: "Cara Ke Sini", en: "Getting Here", zh: "如何抵达" },
  photo: { ms: "Panduan Foto", en: "Photo Guide", zh: "拍照攻略" },
  itinerary: { ms: "Laluan & Sekitar", en: "Itineraries & Nearby", zh: "行程与周边" },
  culture: { ms: "Latar & Sejarah", en: "Background & Culture", zh: "背景与文化" },
  audience: { ms: "Pelawat Khas", en: "Special Visitors", zh: "特殊人群" },
};

export const SITE_NAME = "Upside Down Museum Penang";

export function breadcrumbSchema(siteUrl: URL, path: string, topic: Topic, lang: "ms" | "en" | "zh") {
  const here = new URL(path, siteUrl).toString();
  const home = siteUrl.toString();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: SITE_NAME, item: home },
      { "@type": "ListItem", position: 2, name: CLUSTER_LABELS[topic.group][lang], item: home },
      { "@type": "ListItem", position: 3, name: topic[lang].h1, item: here },
    ],
  };
}

export function faqSchema(topic: Topic, lang: "ms" | "en" | "zh") {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: topic[lang].faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function webPageSchema(siteUrl: URL, path: string, topic: Topic, lang: "ms" | "en" | "zh") {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: topic[lang].metaTitle,
    description: topic[lang].metaDescription,
    url: new URL(path, siteUrl).toString(),
    about: { "@type": "TouristAttraction", name: SITE_NAME, "@id": new URL("/", siteUrl).toString() + "#attraction" },
    lastReviewed: topic.updated,
    inLanguage: lang === "zh" ? "zh-CN" : lang === "ms" ? "ms-MY" : "en-US",
  };
}

/**
 * The shared TouristAttraction entity, identical to the homepage schema so the
 * `#attraction` @id resolved by WebPage.about actually exists on the page.
 */
export function attractionSchema(siteUrl: URL) {
  const pageURL = siteUrl.toString();
  return {
    "@context": "https://schema.org",
    "@type": "TouristAttraction",
    name: SITE_NAME,
    url: pageURL,
    description:
      "Interactive upside-down illusion museum inside a traditional shophouse on Lebuh Kimberley, George Town, Penang — themed Nyonya-style rooms for creative photography.",
    image: new URL("/upside-down-museum-exterior.jpg", siteUrl).toString(),
    address: {
      "@type": "PostalAddress",
      streetAddress: "45, Lebuh Kimberley",
      addressLocality: "George Town",
      postalCode: "10100",
      addressRegion: "Pulau Pinang",
      addressCountry: "MY",
    },
    geo: { "@type": "GeoCoordinates", latitude: 5.4158046, longitude: 100.3335296 },
    telephone: "+60 4-264 2660",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "09:30",
        closes: "18:30",
      },
    ],
  };
}

/**
 * Topics grouped by cluster, preserving the canonical group order used for the
 * internal-link hub on the homepage.
 */
export const GROUP_ORDER: TopicGroup[] = ["decision", "transport", "photo", "itinerary", "culture", "audience"];

export function topicsByGroup(): Record<TopicGroup, Topic[]> {
  const out = {} as Record<TopicGroup, Topic[]>;
  for (const g of GROUP_ORDER) out[g] = [];
  for (const topic of TOPICS) out[topic.group].push(topic);
  return out;
}
