import "server-only";
import fs from "node:fs";
import path from "node:path";
import type { PortableTextProps } from "next-sanity";
import { sanityFetch } from "./sanity/client";

// Контент, который редактируется в админке Sanity (/studio).
// Пока в Sanity пусто или он не подключён — отдаём встроенные данные ниже.

export type Logo = { src: string; width: number; height: number } | null;

export type CaseStudy = {
  id: string;
  company: string;
  meta?: string;
  problem: string;
  solution: string;
  results: { value: string; label: string }[];
  isExample: boolean;
};

export type ClientLogo = { id: string; name: string; logo: Logo; url?: string };
export type Partner = { id: string; name: string; logo: Logo; description: string; url?: string };
export type Integration = {
  id: string;
  name: string;
  category: string;
  logo: Logo;
  description: string;
  logoHeight: number;
};

export type PostSummary = {
  slug: string;
  title: string;
  excerpt?: string;
  publishedAt?: string;
  cover: (Logo & { alt?: string }) | null;
};
export type Post = PostSummary & { body: PortableTextProps["value"] };

const LOGO = `{ "src": asset->url, "width": asset->metadata.dimensions.width, "height": asset->metadata.dimensions.height }`;

// ---------- встроенные данные ----------

export function localLogo(file: string): Logo {
  const full = path.join(process.cwd(), "public", "partners", file);
  if (!fs.existsSync(full)) return null;
  const head = fs.readFileSync(full).subarray(16, 24); // размеры из заголовка PNG
  return { src: `/partners/${file}`, width: head.readUInt32BE(0), height: head.readUInt32BE(4) };
}

const FALLBACK_CASES: CaseStudy[] = [
  {
    id: "example-1",
    company: "Экспедиторская компания",
    meta: "Москва · 6 логистов · 60+ заявок в день",
    problem: "Логисты не успевали обзвонить базу, часть заявок уходила конкурентам ещё до того, как находилась машина.",
    solution: "Подключили агента поиска на базу из 1 200 перевозчиков и ATI.SU, задали коридоры ставок по ключевым направлениям.",
    results: [
      { value: "3 ч → 40 мин", label: "среднее время поиска машины" },
      { value: "+35%", label: "закрытых заявок без найма" },
    ],
    isExample: true,
  },
  {
    id: "example-2",
    company: "Производство стройматериалов",
    meta: "Центральный ФО · 2 склада · регулярные рейсы",
    problem: "Клиенты звонили с вопросом «где груз?», а о срывах выгрузки узнавали постфактум.",
    solution: "Запустили контроль перевозки с тремя звонками на рейс и входящую линию для получателей.",
    results: [
      { value: "−70%", label: "звонков «где груз?» логистам" },
      { value: "за 2–3 ч", label: "до выгрузки видно риск срыва" },
    ],
    isExample: true,
  },
  {
    id: "example-3",
    company: "Транспортная компания",
    meta: "Юг России · собственный парк 40 машин",
    problem: "Ночью и в выходные обращения водителей и клиентов терялись, утро начиналось с разбора пропущенных.",
    solution: "Подключили входящую линию 24/7 с передачей карточек обращений в Битрикс24.",
    results: [
      { value: "0", label: "потерянных обращений" },
      { value: "18%", label: "обращений приходят вне рабочего времени" },
    ],
    isExample: true,
  },
];

function fallbackPartners(): Partner[] {
  return [
    {
      id: "beeline",
      name: "билайн",
      logo: localLogo("beeline.png"),
      description: "Работаем в партнёрстве с билайном — одним из крупнейших операторов связи в России.",
    },
  ];
}

function fallbackIntegrations(): Integration[] {
  return [
    {
      id: "ati",
      name: "ATI.SU",
      category: "Биржа грузоперевозок",
      logo: localLogo("ati.png"),
      description: "Берёт заявки и контакты перевозчиков с биржи — агент звонит не только по вашей базе.",
      logoHeight: 54,
    },
    {
      id: "bitrix24",
      name: "Битрикс24",
      category: "CRM",
      logo: localLogo("bitrix24.png"),
      description: "Создаёт и обновляет карточку перевозчика: итоги звонков, ставки, записи разговоров.",
      logoHeight: 36,
    },
    {
      id: "1c",
      name: "1С",
      category: "Учётная система",
      logo: localLogo("1c.png"),
      description: "Передаёт заявки, рейсы, согласованные ставки и статусы доставки.",
      logoHeight: 64,
    },
  ];
}

// ---------- запросы ----------

export async function getCases(): Promise<CaseStudy[]> {
  const data = await sanityFetch<Omit<CaseStudy, "isExample">[]>(
    `*[_type == "caseStudy"] | order(order asc, _createdAt asc) {
      "id": _id, company, meta, problem, solution, "results": coalesce(results[]{ value, label }, [])
    }`,
    {},
    ["caseStudy"],
  );
  return data?.length ? data.map((c) => ({ ...c, isExample: false })) : FALLBACK_CASES;
}

export async function getClientLogos(): Promise<ClientLogo[]> {
  const data = await sanityFetch<ClientLogo[]>(
    `*[_type == "clientLogo" && defined(logo.asset)] | order(order asc, _createdAt asc) {
      "id": _id, name, url, "logo": logo${LOGO}
    }`,
    {},
    ["clientLogo"],
  );
  return data ?? [];
}

export async function getPartners(): Promise<Partner[]> {
  const data = await sanityFetch<Partner[]>(
    `*[_type == "partner"] | order(order asc, _createdAt asc) {
      "id": _id, name, description, url, "logo": logo${LOGO}
    }`,
    {},
    ["partner"],
  );
  return data?.length ? data : fallbackPartners();
}

export async function getIntegrations(): Promise<Integration[]> {
  const data = await sanityFetch<Integration[]>(
    `*[_type == "integration"] | order(order asc, _createdAt asc) {
      "id": _id, name, category, description, "logoHeight": coalesce(logoHeight, 40), "logo": logo${LOGO}
    }`,
    {},
    ["integration"],
  );
  return data?.length ? data : fallbackIntegrations();
}

const POST_SUMMARY = `"slug": slug.current, title, excerpt, publishedAt,
  "cover": cover{ alt, "src": asset->url, "width": asset->metadata.dimensions.width, "height": asset->metadata.dimensions.height }`;

export async function getPosts(): Promise<PostSummary[]> {
  const data = await sanityFetch<PostSummary[]>(
    `*[_type == "post" && defined(slug.current)] | order(publishedAt desc) { ${POST_SUMMARY} }`,
    {},
    ["post"],
  );
  return data ?? [];
}

export async function getPost(slug: string): Promise<Post | null> {
  return sanityFetch<Post>(
    `*[_type == "post" && slug.current == $slug][0] {
      ${POST_SUMMARY},
      "body": body[]{ ..., _type == "image" => { ..., "asset": asset->{ url, "width": metadata.dimensions.width, "height": metadata.dimensions.height } } }
    }`,
    { slug },
    ["post"],
  );
}
