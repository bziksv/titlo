/**
 * Импорт юридических документов из ODT (папка политики-titlo-word) → HTML-страницы.
 * Запуск: node scripts/import-legal-odt.mjs
 *
 * На macOS использует textutil; на Linux — python3 + zip/xml (без таблиц).
 */
import { execSync, spawnSync } from "child_process";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import * as cheerio from "cheerio";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const ODT_DIR = path.join(ROOT, "политики-titlo-word");
const OUT_TS = path.join(ROOT, "lib/content/legal-pdf.generated.ts");

const SUBDOMAIN_SCOPE =
  " и всех остальных поддоменов *.titlo.ru в рамках основного доменного имени";

const DOCS = [
  {
    file: "politics-titlo.odt",
    slug: "privacy-policy",
    title: "Политика обработки персональных данных",
    metaTitle: "Политика обработки персональных данных",
    version: "30.11.2026",
  },
  {
    file: "cookies-titlo.odt",
    slug: "cookies-policy",
    title: "Политика использования cookie-файлов",
    metaTitle: "Политика использования cookie-файлов",
  },
  {
    file: "rules-recommendation-titlo.odt",
    slug: "recommendation-rules",
    title: "Правила применения рекомендательных технологий",
    metaTitle: "Правила применения рекомендательных технологий",
  },
];

function escapeTs(str) {
  return str.replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$/g, "\\$");
}

function hasTextutil() {
  try {
    execSync("textutil -help", { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
}

function odtToHtmlTextutil(odtPath) {
  return execSync(`textutil -convert html -stdout ${JSON.stringify(odtPath)}`, {
    encoding: "utf8",
    maxBuffer: 20 * 1024 * 1024,
  });
}

/** Fallback: python extracts paragraphs (без таблиц). */
function odtToHtmlPython(odtPath) {
  const py = `
import zipfile, xml.etree.ElementTree as ET, html, sys
path = sys.argv[1]
NS = {'text': 'urn:oasis:names:tc:opendocument:xmlns:text:1.0'}
with zipfile.ZipFile(path) as z:
    root = ET.fromstring(z.read('content.xml'))
out = []
for el in root.iter():
    tag = el.tag.split('}')[-1]
    if tag == 'h':
        level = el.get('{urn:oasis:names:tc:opendocument:xmlns:text:1.0}outline-level', '1')
        t = html.escape(''.join(el.itertext()).strip())
        if t: out.append(f'<h{level}>{t}</h{level}>')
    elif tag == 'p':
        t = html.escape(''.join(el.itertext()).strip())
        if t: out.append(f'<p>{t}</p>')
print(''.join(out))
`;
  const res = spawnSync("python3", ["-c", py, odtPath], { encoding: "utf8", maxBuffer: 20 * 1024 * 1024 });
  if (res.status !== 0) throw new Error(res.stderr || "python odt parse failed");
  return `<html><body>${res.stdout}</body></html>`;
}

function normalizeBodyHtml(rawHtml) {
  const $ = cheerio.load(rawHtml);
  $("script, style, meta, title, link").remove();

  $("body span").each(function stripSpan() {
    const $span = $(this);
    $span.replaceWith($span.html() ?? "");
  });

  $("body")
    .find("p")
    .each(function mapParagraph() {
      const $p = $(this);
      const cls = $p.attr("class") ?? "";
      const text = $p.text().trim();
      const htmlInner = ($p.html() ?? "").replace(/<span[^>]*>/gi, "").replace(/<\/span>/gi, "");
      const hasBold = $p.find("b, strong").length > 0 || /<b>|<strong>/i.test(htmlInner);
      const isShortHeading =
        hasBold && text.length < 120 && /^\d+(\.\d+)*\.?\s+\S/.test(text);

      if (!text) {
        $p.remove();
        return;
      }

      if (cls === "p1") {
        $p.replaceWith(`<h1>${htmlInner}</h1>`);
        return;
      }
      if (/версия/i.test(text)) {
        $p.replaceWith(`<p class="legal-doc-version">${htmlInner}</p>`);
        return;
      }
      if ((cls === "p2" || cls === "p3" || cls === "p5") && isShortHeading) {
        $p.replaceWith(`<h2>${htmlInner}</h2>`);
        return;
      }
      if (cls === "p2" && hasBold && text.length < 80) {
        $p.replaceWith(`<h2>${htmlInner}</h2>`);
        return;
      }

      $p.removeAttr("class").removeAttr("style");
    });

  $("li").each(function cleanLi() {
    const $li = $(this);
    $li.removeAttr("class").removeAttr("style");
  });

  $("table").each(function cleanTable() {
    const $table = $(this);
    $table.removeAttr("class").removeAttr("cellspacing").removeAttr("cellpadding");
    $table.addClass("legal-doc-table");
    $table.find("td, th").removeAttr("class").removeAttr("style").removeAttr("valign");
    $table.find("p").each(function flattenCellP() {
      const $p = $(this);
      $p.replaceWith($p.html() ?? "");
    });
  });

  $("a").each(function fixLinks() {
    const $a = $(this);
    $a.removeAttr("class");
    const href = $a.attr("href");
    if (href && !href.startsWith("mailto:") && !href.startsWith("http")) {
      $a.attr("href", `https://${href.replace(/^\/+/, "")}`);
    }
  });

  let html = $("body").html()?.trim() ?? "";
  html = html.replace(/<span[^>]*>(.*?)<\/span>/gi, "$1");
  html = html.replace(/\s+/g, " ").replace(/>\s+</g, "><").trim();
  return applyWebsiteScope(html);
}

function titloLinkPattern() {
  return String.raw`(?:<a[^>]*href="https:\/\/titlo\.ru\/?"[^>]*>(?:<span[^>]*>)?https:\/\/titlo\.ru\/?(?:<\/span>)?<\/a>|https:\/\/titlo\.ru\/?)`;
}

function applyWebsiteScope(html) {
  if (html.includes("*.titlo.ru в рамках основного доменного имени")) {
    return html;
  }

  const link = titloLinkPattern();
  let out = html;

  out = out.replace(new RegExp(`(нашего веб-сайта:\\s*${link})(\\s*\\.)`, "gi"), `$1${SUBDOMAIN_SCOPE}$2`);
  out = out.replace(
    new RegExp(`(интернет-сайте ИП\\s*\\(\\s*${link}\\s*\\))(\\s*\\.)`, "gi"),
    `$1${SUBDOMAIN_SCOPE}$2`,
  );
  out = out.replace(
    new RegExp(`(владельцем сайта\\s+${link})(\\s*(?:\\(|\\.|«))`, "gi"),
    `$1${SUBDOMAIN_SCOPE}$2`,
  );

  return out;
}

/** Правки списка сторонних сервисов в rules-recommendation-titlo.odt */
function patchRecommendationRules(html) {
  let out = html;

  // unpkg / cdnjs / YouTube больше не используем (библиотеки и ролики self-host).
  out = out.replace(
    /<li><a href="https:\/\/unpkg\.com\/">https:\/\/unpkg\.com\/<\/a>[^<]*<\/li>/gi,
    "",
  );
  out = out.replace(
    /<li><a href="https:\/\/cdnjs\.cloudflare\.com\/">https:\/\/cdnjs\.cloudflare\.com\/<\/a>[^<]*<\/li>/gi,
    "",
  );
  out = out.replace(
    /<li><a href="https:\/\/img\.youtube\.com\/">https:\/\/img\.youtube\.com\/<\/a>\s*[-—]\s*CDN Youtube\.<\/li>/gi,
    "",
  );

  out = out.replace(
    /<li><a href="https:\/\/www\.googletagmanager\.com\/">https:\/\/www\.googletagmanager\.com\/<\/a>\s*[-—]\s*Google Tag Manager \(GTM\)\.<\/li>/gi,
    "",
  );

  const thirdPartyExtras = [
    '<li><a href="https://mc.yandex.ru/">https://mc.yandex.ru/</a> — сервис Яндекс Метрики; используется на сайте titlo.ru и в личном кабинете cabinet.titlo.ru для сбора и анализа статистики посещений, действий пользователей и достижения целей.</li>',
    '<li><a href="https://mc.yandex.com/">https://mc.yandex.com/</a> — международный домен сервиса Яндекс Метрики (зеркало mc.yandex.ru); используется для тех же целей сбора и анализа статистики посещений.</li>',
    '<li><a href="https://top-fwz1.mail.ru/">https://top-fwz1.mail.ru/</a> — сервис Top.Mail.Ru (пиксель VK Рекламы); используется на сайте titlo.ru и в личном кабинете cabinet.titlo.ru для сбора и анализа статистики посещений, действий пользователей и достижения рекламных целей.</li>',
  ].join("");

  if (!out.includes("https://mc.yandex.ru/")) {
    // Вставить метрики после маркера списка сторонних сервисов / первого <ul> с https.
    out = out.replace(
      /(<ul>\s*<li><a href="https:\/\/)(?!mc\.yandex)/i,
      `<ul>${thirdPartyExtras}<li><a href="https://`,
    );
    if (!out.includes("https://mc.yandex.ru/")) {
      out = out.replace(/(<\/ul>\s*<p>\s*9\.)/i, `${thirdPartyExtras}$1`);
    }
  }

  if (!out.includes("https://top-fwz1.mail.ru/") && out.includes("https://mc.yandex.com/")) {
    out = out.replace(
      /(<li><a href="https:\/\/mc\.yandex\.com\/">https:\/\/mc\.yandex\.com\/<\/a>[^<]*<\/li>)/gi,
      `$1<li><a href="https://top-fwz1.mail.ru/">https://top-fwz1.mail.ru/</a> — сервис Top.Mail.Ru (пиксель VK Рекламы); используется на сайте titlo.ru и в личном кабинете cabinet.titlo.ru для сбора и анализа статистики посещений, действий пользователей и достижения рекламных целей.</li>`,
    );
  }

  return out;
}

/**
 * Трансграничная передача ПДн не ведётся (без уведомления РКН) —
 * убираем термин и «разрешительные» п. 2.5.5–2.5.6 из politics-titlo.odt.
 */
function patchPrivacyPolicy(html) {
  let out = html;

  out = out.replace(
    /<tr><td><b>Трансграничная передача персональных данных<\/b><\/td><td>\s*Передача персональных данных на территорию иностранного государства[^<]*<\/td><\/tr>/gi,
    "",
  );

  out = out.replace(
    /<p>2\.5\.5\.\s*В случае необходимости осуществления трансграничной передачи персональных данных[\s\S]*?<\/p>/gi,
    "<p>2.5.5. ИП не осуществляет трансграничную передачу персональных данных. Обработка персональных данных субъектов ПДн, в том числе хранение, осуществляется с использованием баз данных, находящихся на территории Российской Федерации.</p>",
  );

  out = out.replace(
    /<p>2\.5\.6\.\s*Трансграничная передача персональных данных[\s\S]*?<\/p>\s*<p>&nbsp;\s*&nbsp;\s*• наличия согласия[\s\S]*?<\/p>\s*<p>&nbsp;\s*&nbsp;\s*• исполнения договора[\s\S]*?<\/p>\s*<p>&nbsp;\s*&nbsp;\s*• в иных случаях[\s\S]*?<\/p>/gi,
    "",
  );

  // На случай иной разметки маркеров после textutil
  out = out.replace(/<p>2\.5\.6\.\s*Трансграничная передача персональных данных[\s\S]*?<\/p>/gi, "");
  out = out.replace(
    /<p>&nbsp;\s*&nbsp;\s*• наличия согласия в письменной форме субъекта персональных данных;<\/p>\s*<p>&nbsp;\s*&nbsp;\s*• исполнения договора, стороной которого является субъект персональных данных;<\/p>\s*<p>&nbsp;\s*&nbsp;\s*• в иных случаях, установленных законодательством РФ\.<\/p>/gi,
    "",
  );

  out = out.replace(
    /Версия от 21\.04\.2026 г/gi,
    "Версия от 30.11.2026 г",
  );

  return out;
}

function convertOdt(odtPath, slug) {
  const raw = hasTextutil() ? odtToHtmlTextutil(odtPath) : odtToHtmlPython(odtPath);
  let html = normalizeBodyHtml(raw);
  if (slug === "recommendation-rules") {
    html = patchRecommendationRules(html);
  }
  if (slug === "privacy-policy") {
    html = patchPrivacyPolicy(html);
  }
  return html;
}

function main() {
  if (!fs.existsSync(ODT_DIR)) {
    throw new Error(`Missing folder: ${ODT_DIR}`);
  }

  const docs = [];
  for (const spec of DOCS) {
    const odtPath = path.join(ODT_DIR, spec.file);
    if (!fs.existsSync(odtPath)) {
      throw new Error(`Missing ODT: ${odtPath}`);
    }
    console.log(`Converting ${spec.file}…`);
    const bodyHtml = convertOdt(odtPath, spec.slug);
    docs.push({ ...spec, bodyHtml });
    console.log(`  ${spec.slug}: ${bodyHtml.length} chars`);
  }

  const entries = docs
    .map((d) => {
      const versionLine = d.version ? `\n    version: ${JSON.stringify(d.version)},` : "";
      return `  {
    slug: ${JSON.stringify(d.slug)},
    title: ${JSON.stringify(d.title)},
    metaTitle: ${JSON.stringify(d.metaTitle)},${versionLine}
    bodyHtml: \`${escapeTs(d.bodyHtml)}\`,
  }`;
    })
    .join(",\n");

  const ts = `/** AUTO-GENERATED by scripts/import-legal-odt.mjs — do not edit by hand */
export type LegalPdfDocContent = {
  slug: string;
  title: string;
  metaTitle: string;
  version?: string;
  bodyHtml: string;
};

export const LEGAL_PDF_DOC_CONTENT: LegalPdfDocContent[] = [
${entries}
];
`;

  fs.writeFileSync(OUT_TS, ts);
  console.log(`Wrote ${OUT_TS}`);
}

main();
