import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render(path = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${path}`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("renders expanded Discovery PICO content without changing other service pages", async () => {
  const html = await (await render("/services/discovery-pico")).text();
  for (const id of ["details", "pico-technology", "pico-concerns", "pico-modes", "pico-suitability", "pico-assessment", "pico-dark-spots", "pico-melasma", "pico-face", "pico-stretch-marks"]) {
    assert.ok(html.includes(`id="${id}"`), id);
  }
  assert.match(html, /PicoBoost Technology/);
  assert.match(html, /VarioPulse Technology/);
  assert.match(html, /ไม่ได้ยืนยันว่าเครื่องของคลินิกรองรับทุกคุณสมบัติ/);
  assert.match(html, /discovery-pico-derm-hero\.webp/);
  assert.match(html, /หลังทำ Discovery PICO ต้องพักฟื้นหรือไม่/);
  assert.doesNotMatch(await (await render("/services/oligio")).text(), /pico-technology/);
});

test("renders Quanta YAG article, legacy anchors, pricing and updated FAQ", async () => {
  const html = await (await render("/services/yag-hair-removal")).text();
  for (const id of ["details", "yag-technology", "yag-mechanism", "yag-areas", "yag-suitability", "yag-cycle", "yag-why-wonder", "yag-face", "yag-underarm", "yag-arms-legs", "yag-body", "yag-bikini-brazilian"]) {
    assert.ok(html.includes(`id="${id}"`), id);
  }
  for (const text of ["Selective Photothermolysis", "Anagen Phase", "Catagen Phase", "Telogen Phase", "Zimmer Cryo 6", "2,990 บาท", "12 ครั้ง / ปี", "ทำ Quanta YAG Laser แล้วขนจะหายถาวรหรือไม่?"]) assert.ok(html.includes(text), text);
  assert.doesNotMatch(html, /Long-pulsed Nd 1064/);
  assert.doesNotMatch(await (await render("/services/discovery-pico")).text(), /id="yag-technology"/);
});

test("server-renders the Wonder Clinic review experience", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>The Wonder Clinic \| เทคโนโลยีมาตรฐานสากล ดูแลโดยแพทย์<\/title>/i);
  assert.match(html, /REAL REVIEW LIBRARY/);
  assert.match(html, /รวมรีวิวจริง/);
  assert.match(html, /Discovery Pico/);
  assert.match(html, /เทคโนโลยีจากผู้ผลิตชั้นนำ/);
  assert.match(html, /แผนที่ The Wonder Clinic สาขาลาดพร้าว/);
  assert.match(html, /maps\.google\.com\/maps/);
  assert.doesNotMatch(html, /RESULTS &amp; REVIEWS/);
  assert.doesNotMatch(html, /MOCKUP CASE|BEFORE · MOCKUP|AFTER · MOCKUP/);
});

test("server-renders every primary sitemap page", async () => {
  const routes = [
    ["/services", "เทคโนโลยีมาตรฐานสากล"],
    ["/promotions", "CURRENT HIGHLIGHTS"],
    ["/reviews", "ประสบการณ์จริง"],
    ["/articles", "WONDER JOURNAL"],
    ["/about", "ABOUT THE WONDER CLINIC"],
    ["/contact", "CONTACT &amp; BOOKING"],
    ["/services/injectables", "เลือกอ่านตามโปรแกรม"],
  ];

  for (const [path, content] of routes) {
    const response = await render(path);
    assert.equal(response.status, 200, path);
    assert.match(await response.text(), new RegExp(content), path);
  }
});

test("uses the approved WebP hero image on every primary page", async () => {
  const heroImages = {
    services: "/media/pages/services-hero.webp",
    promotions: "/media/pages/promotions-hero.webp",
    reviews: "/media/pages/reviews-hero.webp",
    articles: "/media/pages/articles-hero.webp",
    about: "/media/samples/hero-beauty-reference-v3.webp",
    contact: "/media/clinic/wonder-clinic-exterior.webp",
  };
  await Promise.all(Object.values(heroImages).map((image) => access(new URL(`../public${image}`, import.meta.url))));

  for (const [name, image] of Object.entries(heroImages)) {
    const source = await readFile(new URL(`../app/${name}/page.tsx`, import.meta.url), "utf8");
    assert.match(source, new RegExp(image.replaceAll("/", "\\/").replace(".", "\\.")));
  }

  const aboutSource = await readFile(new URL("../app/about/page.tsx", import.meta.url), "utf8");
  await access(new URL("../public/media/clinic/wonder-clinic-exterior.webp", import.meta.url));
  assert.match(aboutSource, /\/media\/clinic\/wonder-clinic-exterior\.webp/);
});

test("server-renders every detailed service page with FAQ and booking actions", async () => {
  const routes = [
    ["/services/discovery-pico", "Discovery PICO", "review-031"],
    ["/services/yag-hair-removal", "Quanta YAG Laser", "review-037"],
    ["/services/oligio", "Oligio", "review-017"],
    ["/services/ultraformer-iii", "Ultraformer III", "review-022"],
    ["/services/ultherapy", "Ultherapy", "review-003"],
    ["/services/injectables/botox", "Botox / Botulinum Toxin", "review-067"],
    ["/services/injectables/filler", "Filler", "review-029"],
    ["/services/injectables/skin-booster", "Skin Booster", "review-004"],
    ["/services/injectables/biostimulator", "Biostimulator", "review-004"],
  ];

  for (const [path, content, reviewAsset] of routes) {
    const response = await render(path);
    assert.equal(response.status, 200, path);
    const html = await response.text();
    assert.match(html, new RegExp(content), path);
    assert.match(html, /FAQPage/, path);
    assert.match(html, /Messenger/, path);
    assert.match(html, /ผลลัพธ์แตกต่างกัน/, path);
    assert.doesNotMatch(html, /ภาพผลิตภัณฑ์จาก/, path);
    assert.match(html, new RegExp(reviewAsset), `${path} review mapping`);
  }

  const picoHtml = await (await render("/services/discovery-pico")).text();
  assert.match(picoHtml, /id="pico-face"/);
  assert.match(picoHtml, /id="pico-melasma"/);
  assert.match(picoHtml, /id="pico-dark-spots"/);
  assert.match(picoHtml, /id="pico-stretch-marks"/);
  const yagHtml = await (await render("/services/yag-hair-removal")).text();
  assert.match(yagHtml, /id="yag-face"/);
  assert.match(yagHtml, /id="yag-underarm"/);
  assert.match(yagHtml, /id="yag-arms-legs"/);
  assert.match(yagHtml, /id="yag-body"/);
  assert.match(yagHtml, /id="yag-bikini-brazilian"/);
});

test("keeps official manufacturer WebP equipment imagery available", async () => {
  const equipment = ["discovery-pico", "cryo-6", "quanta-light-evo", "oligio", "ultraformer-iii", "ultherapy"];
  await Promise.all(equipment.map((name) => access(new URL(`../public/media/equipment/${name}-official.webp`, import.meta.url))));
});

test("keeps the complete review library and responsive gallery wired into the site", async () => {
  const [page, gallery, reviewData, css, layout, navigation] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/ReviewGallery.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/review-data.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/navigation.ts", import.meta.url), "utf8"),
  ]);

  assert.match(page, /reviewGalleryItems/);
  assert.match(page, /home-hero-copy/);
  assert.match(page, /hero-beauty-reference-v4\.png/);
  await access(new URL("../public/media/samples/hero-beauty-reference-v4.png", import.meta.url));
  assert.match(page, /home-service-showcase/);
  assert.match(page, /home-service-tile/);
  assert.match(page, /href=\{service.href\}/);
  assert.match(page, /href="\/services">ดูโปรแกรมทั้งหมด/);
  assert.doesNotMatch(page, /className="services section"|4 โปรแกรมหลัก/);
  assert.match(page, /program-item/);
  assert.match(page, /\/services#facial-contouring/);
  assert.match(page, /รู้จัก YAG Hair Removal/);
  assert.match(page, /ผลลัพธ์ขึ้นอยู่กับสภาพผิว/);
  assert.match(page, /เปิดเส้นทางใน Google Maps/);
  assert.match(page, /loading="lazy"/);
  assert.doesNotMatch(page, /RESULTS &amp; REVIEWS/);
  assert.match(gallery, /role="dialog"/);
  assert.match(gallery, /Escape/);
  assert.match(gallery, /aria-pressed/);
  assert.match(gallery, /ยกกระชับและปรับรูปหน้า/);
  assert.match(gallery, /PAGE_SIZE = 16/);
  assert.match(gallery, /review-load-more/);
  assert.match(gallery, /Pico ทั้งหมด/);
  assert.match(gallery, /รอยดำ \/ รอยสิว/);
  assert.match(gallery, /กำจัดขนทั้งหมด/);
  assert.match(gallery, /หนวดเครา/);
  assert.match(gallery, /review-subfilters/);
  assert.match(css, /review-gallery/);
  assert.match(css, /grid-template-columns:repeat\(4,1fr\)/);
  assert.match(css, /scroll-snap-type:x mandatory/);
  assert.match(css, /object-fit:contain/);
  assert.match(css, /object-position:center 20%/);
  assert.match(css, /calc\(100vw - 56px\)/);
  assert.match(css, /\.feature-yag \.button \{ position:relative; z-index:2; \}/);
  assert.match(css, /desktop-nav-dropdown/);
  assert.match(css, /service-review-card/);
  assert.match(css, /mobile-nav-group/);
  assert.match(layout, /Noto_Sans_Thai/);
  assert.doesNotMatch(navigation, /โปรโมชั่นประจำเดือน/);
  assert.doesNotMatch(navigation, /รีวิว Discovery Pico/);
  assert.match(navigation, /pico-melasma/);
  assert.match(navigation, /yag-bikini-brazilian/);
  assert.match(navigation, /\/services\/injectables\/botox/);
  assert.match(navigation, /\/services\/injectables\/filler/);
  assert.match(navigation, /\/services\/injectables\/skin-booster/);
  assert.match(navigation, /\/services\/injectables\/biostimulator/);
  assert.match(navigation, /การเตรียมตัวก่อนทำ/);
  assert.doesNotMatch(navigation, /เรื่องราวของ Wonder Clinic/);
  assert.doesNotMatch(navigation, /จองคิวออนไลน์/);

  const reviewSources = [...reviewData.matchAll(/src: "([^"]+)"/g)].map((match) => match[1]);
  assert.equal(reviewSources.length, 186);
  assert.ok(reviewSources.every((src) => src.endsWith(".webp")));
  assert.match(reviewData, /group: "pico"/);
  assert.match(reviewData, /group: "hair-removal"/);
  assert.match(reviewData, /group: "facial-contouring"/);
  assert.match(reviewData, /group: "injectables"/);
  await Promise.all(reviewSources.map((src) => access(new URL(`../public${src}`, import.meta.url))));
});
