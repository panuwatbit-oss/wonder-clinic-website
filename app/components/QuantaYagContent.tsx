import { yagContent as content } from "../services/yag-content-data";
import { PicoIcon } from "./DiscoveryPicoContent";

const areaIds = ["yag-underarm", "yag-face", "yag-arms-legs", "yag-body", "yag-bikini-brazilian"];

export function QuantaYagContent() {
  return <div className="pico-content yag-content">
    <section className="page-section pico-reading pico-intro" id="details">
      <div className="pico-intro-heading">
        <p className="eyebrow">QUANTA YAG LASER · ITALY</p>
        <h2>เพื่อผิวเรียบเนียน<br /><em>ลดปัญหาขนกวนใจ</em></h2>
        <p>{content.intro[1]}</p>
        <div className="pico-benefits"><span><PicoIcon name="target" />Nd:YAG 1064 nm</span><span><PicoIcon name="skin" />ลมเย็น Cryo 6</span><span><PicoIcon name="shield" />ประเมินก่อนทำ</span></div>
      </div>
      <div className="pico-intro-copy">{content.intro.slice(2).map(p => <p key={p}>{p}</p>)}</div>
      <nav className="pico-jump-links" aria-label="เนื้อหา Quanta YAG Laser">
        <a href="#yag-technology">เทคโนโลยี</a><a href="#yag-mechanism">หลักการทำงาน</a><a href="#yag-areas">บริเวณที่ทำได้</a><a href="#yag-suitability">เหมาะกับใคร</a><a href="#yag-cycle">วงจรเส้นขน</a><a href="#yag-why-wonder">ทำไมเลือก Wonder</a>
      </nav>
      <div className="pico-definition">
        <div className="pico-definition-heading"><span className="pico-icon-badge"><PicoIcon name="pulse" /></span><p className="eyebrow">LONG-PULSED ND:YAG</p><h2>Quanta YAG Laser<br />คืออะไร?</h2></div>
        <div>{content.about.map(p => <p key={p}>{p}</p>)}</div>
      </div>
    </section>

    <section className="page-section pico-technology" id="yag-technology">
      <p className="eyebrow">TECHNOLOGY & COMFORT</p><h2>เทคโนโลยีเลเซอร์<br /><em>พร้อมระบบลมเย็น</em></h2>
      <div className="pico-detail-grid">{content.technology.map((item, index) => <article key={item.title}>
        <div className="pico-card-top"><span className="pico-icon-badge"><PicoIcon name={(["pulse", "target", "sliders", "skin"] as const)[index]} /></span><span className="pico-number">0{index + 1}</span></div>
        <h3>{item.title}</h3><p>{item.paragraphs[0]}</p>
        <details className="pico-read-more"><summary>รายละเอียดเทคโนโลยี <span aria-hidden="true">＋</span></summary><div>
          {item.paragraphs.slice(1).map(p => <p key={p}>{p}</p>)}
          <ul>{item.points.map(p => <li key={p}>{p}</li>)}</ul>
        </div></details>
        {"note" in item && item.note && <p className="pico-note">{item.note}</p>}
      </article>)}</div>
      <p className="pico-source">ข้อมูลเครื่องจาก <a href="https://www.quantasystem.com/laser/light-series/" target="_blank" rel="noreferrer">Quanta System ↗</a> และ <a href="https://zimmer-aesthetics.de/en/products/cryo-6/" target="_blank" rel="noreferrer">Zimmer Cryo 6 ↗</a></p>
    </section>

    <section className="page-section" id="yag-mechanism">
      <p className="eyebrow">HOW IT WORKS</p><h2>Quanta YAG Laser<br /><em>ช่วยลดปัญหาขนได้อย่างไร?</em></h2>
      {content.mechanism.intro.map(p => <p className="pico-section-lead" key={p}>{p}</p>)}
      <div className="pico-detail-grid yag-step-grid">{content.mechanism.items.map((item, index) => <article key={item.title}>
        <span className="pico-number">0{index + 1}</span><h3>{item.title.replace(/^ขั้นตอนที่ \d+:\s*/, "")}</h3>
        {item.paragraphs.map(p => <p key={p}>{p}</p>)}
      </article>)}</div>
    </section>

    <section className="page-section" id="yag-areas">
      <p className="eyebrow">TREATMENT AREAS</p><h2>วางแผนกำจัดขน<br /><em>ได้หลายบริเวณ</em></h2>
      {content.areas.intro.map(p => <p className="pico-section-lead" key={p}>{p}</p>)}
      <div className="pico-detail-grid pico-concern-grid">{content.areas.items.map((item, index) => {
        const [title, english] = item.title.split(" (");
        return <article key={item.title} id={areaIds[index]}>
          <div className="pico-concern-title"><span className="pico-icon-badge"><PicoIcon name={index === 4 ? "shield" : "target"} /></span><div><h3>{title}</h3><span className="pico-english">{english?.replace(/\)$/, "")}</span></div></div>
          <p>{item.paragraphs[0]}</p>
          {item.paragraphs.length > 1 && <details className="pico-read-more"><summary>แนวทางการดูแล <span aria-hidden="true">＋</span></summary><div>{item.paragraphs.slice(1).map(p => <p key={p}>{p}</p>)}</div></details>}
        </article>;
      })}</div>
    </section>

    <section className="page-section pico-reading pico-suitability" id="yag-suitability">
      <p className="eyebrow">WHO IT MAY SUIT</p><h2>Quanta YAG Laser<br /><em>เหมาะกับใคร?</em></h2>
      <p>{content.suitable.intro}</p><ul>{content.suitable.points.map(p => <li key={p}>{p}</li>)}</ul>
      <p className="pico-note">{content.suitable.note}</p>
    </section>

    <section className="page-section" id="yag-cycle">
      <p className="eyebrow">THE HAIR GROWTH CYCLE</p><h2>ทำไมการกำจัดขน<br /><em>ต้องทำหลายครั้ง?</em></h2>
      {content.cycle.intro.map(p => <p className="pico-section-lead" key={p}>{p}</p>)}
      <div className="pico-detail-grid yag-cycle-grid">{content.cycle.items.map((item, index) => <article key={item.title}>
        <span className="pico-number">0{index + 1}</span><h3>{item.title.split(" — ")[0]}</h3><h4>{item.title.split(" — ")[1]}</h4>{item.paragraphs.map(p => <p key={p}>{p}</p>)}
      </article>)}</div>
      <div className="yag-cycle-notes">{content.cycle.notes.map(p => <p key={p}>{p}</p>)}</div>
    </section>

    <section className="page-section pico-reading pico-suitability" id="yag-benefits">
      <p className="eyebrow">WHY LASER HAIR REDUCTION</p><h2>ข้อดีของการกำจัดขน<br /><em>ด้วย Quanta YAG Laser</em></h2>
      <ul>{content.benefits.map(p => <li key={p}>{p}</li>)}</ul>
      <p className="pico-note">เป้าหมายคือการลดเส้นขนในระยะยาว ไม่ใช่การรับประกันว่าขนจะหายไปทั้งหมด ผลลัพธ์และจำนวนครั้งแตกต่างกันในแต่ละบุคคล</p>
    </section>

    <section className="page-section" id="yag-why-wonder">
      <p className="eyebrow">THE WONDER APPROACH</p><h2>ทำไมต้องเลือก Quanta YAG Laser<br /><em>ที่ The Wonder Clinic?</em></h2>
      <div className="pico-detail-grid">{content.why.map((item, index) => <article key={item.title}>
        <div className="pico-card-top"><span className="pico-icon-badge"><PicoIcon name={(["pulse", "skin", "shield", "layers"] as const)[index]} /></span></div><h3>{item.title}</h3><p>{item.text}</p>
      </article>)}</div>
      <a className="button yag-booking-link" href="/contact">สอบถามและนัดประเมินผิวกับเส้นขน <span aria-hidden="true">↗</span></a>
    </section>
  </div>;
}
