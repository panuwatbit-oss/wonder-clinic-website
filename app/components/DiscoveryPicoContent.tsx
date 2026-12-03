import type { ReactNode } from "react";

const technologies = [
  {
    title: "Picosecond Laser Technology",
    subtitle: "พลังงานเลเซอร์ช่วงเวลาสั้นระดับพิโควินาที",
    paragraphs: [
      "หัวใจสำคัญของ Discovery PICO คือการใช้พลังงานเลเซอร์ที่มีระยะเวลาการปล่อยพลังงานสั้นมากในระดับ Picosecond",
      "พลังงานดังกล่าวทำให้เกิด Photoacoustic Effect ซึ่งเน้นการสร้างแรงกระแทกเชิงกลต่อเม็ดสีที่เป็นเป้าหมาย ช่วยให้อนุภาคเม็ดสีแตกตัวเป็นชิ้นส่วนเล็กลง โดยลดการพึ่งพาผลทางความร้อนเมื่อเทียบกับกลไกการรักษาบางรูปแบบ",
    ],
    points: ["ใช้พลังงานเลเซอร์ในช่วงเวลาสั้นระดับ Picosecond", "เน้นการจัดการเม็ดสีด้วยกลไก Photoacoustic", "สามารถเลือกความยาวคลื่นให้เหมาะกับเม็ดสีแต่ละประเภท", "รองรับการดูแลปัญหาสีผิวไม่สม่ำเสมอและจุดด่างดำบางชนิด"],
  },
  {
    title: "PicoBoost Technology",
    subtitle: "เทคโนโลยีเพิ่มกำลังสูงสุดของพลังงาน",
    paragraphs: [
      "PicoBoost เป็นเทคโนโลยีเฉพาะของ Quanta System ที่ออกแบบมาเพื่อเพิ่ม Peak Power หรือกำลังสูงสุดของพลังงานเลเซอร์ โดยรุ่นที่รองรับสามารถทำ Peak Power ได้สูงสุดถึง 1.8 Gigawatt",
      "เทคโนโลยีนี้ช่วยเพิ่มศักยภาพในการส่งพลังงานช่วงเวลาสั้น เพื่อจัดการเม็ดสีที่เป็นเป้าหมายตามการตั้งค่าของแพทย์",
    ],
    points: ["เพิ่มกำลังสูงสุดของพลังงานเลเซอร์", "สนับสนุนการเกิด Photoacoustic Effect", "เพิ่มทางเลือกในการออกแบบการรักษาปัญหาเม็ดสี"],
  },
  {
    title: "VarioPulse Technology",
    subtitle: "ปรับรูปแบบพลังงานให้เหมาะกับปัญหาผิว",
    paragraphs: [
      "VarioPulse เป็นเทคโนโลยีที่ช่วยให้สามารถเลือกรูปแบบการปล่อย Picosecond Pulse ได้หลากหลาย โดยมี 3 รูปแบบตามเทคโนโลยีของรุ่นที่รองรับ",
      "ช่วยให้แพทย์สามารถปรับรูปแบบพลังงานให้สอดคล้องกับลักษณะปัญหาผิวและเป้าหมายการรักษา ไม่จำเป็นต้องใช้การตั้งค่ารูปแบบเดียวกับทุกคน",
    ],
    points: [],
  },
  {
    title: "Fractional Laser",
    subtitle: "เทคโนโลยีสำหรับฟื้นฟูพื้นผิว",
    paragraphs: [
      "หนึ่งในจุดเด่นที่น่าสนใจสำหรับผู้ที่มีปัญหาหลุมสิว คือระบบหัวเลเซอร์ Fractional",
      "หัวเลเซอร์จะส่งพลังงานลงบนผิวในรูปแบบจุดเล็ก ๆ โดยเว้นพื้นที่ผิวระหว่างจุดพลังงานไว้ กระบวนการนี้ช่วยกระตุ้นการตอบสนองในการซ่อมแซมผิวและการปรับโครงสร้างคอลลาเจน",
      "ผลลัพธ์ขึ้นอยู่กับชนิดและความลึกของหลุมสิว รวมถึงการตอบสนองของผิวแต่ละบุคคล",
    ],
    points: ["หลุมสิวบางประเภท", "รอยแผลเป็นบางชนิด", "ผิวที่มีพื้นผิวไม่เรียบเนียน", "ผิวที่ต้องการการฟื้นฟูโครงสร้างผิว"],
  },
];

const concerns = [
  {
    id: "pico-melasma", title: "ฝ้า", english: "Melasma",
    paragraphs: [
      "ฝ้าเป็นปัญหาเม็ดสีที่เกี่ยวข้องกับการทำงานของเซลล์สร้างเม็ดสีเมลานิน มักพบเป็นปื้นสีน้ำตาลหรือสีเทาอมน้ำตาลบริเวณโหนกแก้ม หน้าผาก และเหนือริมฝีปาก",
      "Discovery PICO สามารถนำมาใช้เป็นหนึ่งในทางเลือกสำหรับการดูแลปัญหาเม็ดสีบางประเภท โดยแพทย์จะพิจารณาชนิดและระดับความรุนแรงของฝ้าก่อนเลือกแนวทางการรักษา",
      "การรักษาฝ้าจำเป็นต้องวางแผนอย่างระมัดระวัง เนื่องจากฝ้ามีโอกาสกลับมาเป็นซ้ำ และการใช้เลเซอร์ที่ไม่เหมาะสมอาจกระตุ้นให้เกิดรอยคล้ำหรือฝ้าเข้มขึ้นได้",
    ],
  },
  {
    id: "pico-dark-spots", title: "กระและจุดด่างดำ", english: "Freckles & Dark Spots",
    paragraphs: [
      "กระและจุดด่างดำเกิดจากการสะสมของเม็ดสีเมลานินในผิว ซึ่งอาจมีสาเหตุมาจากพันธุกรรม แสงแดด และความเปลี่ยนแปลงของผิวตามวัย",
      "พลังงานเลเซอร์สามารถมุ่งเป้าไปยังเม็ดสีบางประเภท ช่วยให้อนุภาคเม็ดสีแตกตัวและเข้าสู่กระบวนการกำจัดตามธรรมชาติของร่างกาย",
      "Discovery PICO จึงเป็นอีกหนึ่งทางเลือกในการดูแลกระและจุดด่างดำบางชนิด โดยต้องจำแนกลักษณะรอยโรคให้ถูกต้องก่อนรักษา",
    ],
  },
  {
    id: "pico-acne-pigmentation", title: "รอยดำจากสิว", english: "Post-Inflammatory Hyperpigmentation",
    paragraphs: [
      "หลังจากสิวเกิดการอักเสบ อาจทิ้งรอยดำหรือรอยสีน้ำตาลไว้บนผิว ซึ่งเกิดจากการสร้างเม็ดสีเมลานินที่เพิ่มขึ้นในบริเวณที่เคยอักเสบ",
      "Discovery PICO สามารถใช้พลังงานเลเซอร์เพื่อดูแลเม็ดสีส่วนเกินในรอยดำบางประเภท ช่วยให้สีผิวบริเวณดังกล่าวค่อย ๆ ดูสม่ำเสมอขึ้นตามการตอบสนองต่อการรักษา",
      "อาจเหมาะสำหรับผู้ที่มีปัญหารอยดำหลังสิวและต้องการดูแลสีผิวให้ดูเรียบเนียนสม่ำเสมอมากขึ้น โดยแพทย์ต้องประเมินความเหมาะสมก่อน",
    ],
  },
  {
    id: "pico-acne-marks", title: "รอยแดงและรอยสิว", english: "Acne Marks",
    paragraphs: [
      "หลังสิวหาย ผิวอาจยังคงมีร่องรอยจากการอักเสบ ทั้งรอยดำและรอยแดง ซึ่งเกิดจากกลไกที่แตกต่างกัน",
      "Discovery PICO มีบทบาทเด่นในการดูแลปัญหาเม็ดสีและรอยดำหลังสิว ส่วนรอยแดงที่เกิดจากเส้นเลือดหรือการอักเสบอาจต้องใช้เทคโนโลยีหรือแนวทางการรักษาอื่นร่วมด้วย",
      "การประเมินชนิดของรอยสิวจึงเป็นขั้นตอนสำคัญ เพื่อเลือกวิธีดูแลให้เหมาะสมกับปัญหาจริง",
    ],
  },
  {
    id: "pico-acne-scars", title: "หลุมสิว", english: "Acne Scars",
    paragraphs: [
      "หลุมสิวเกิดจากการอักเสบของสิวที่ส่งผลต่อโครงสร้างผิวและคอลลาเจนใต้ผิว ทำให้ผิวเกิดรอยบุ๋มและพื้นผิวไม่เรียบเนียน",
      "Discovery PICO สามารถใช้หัวเลเซอร์ Fractional เพื่อสร้างจุดพลังงานขนาดเล็กบนผิว กระตุ้นกระบวนการซ่อมแซมและปรับโครงสร้างคอลลาเจนตามธรรมชาติ จึงอาจช่วยให้พื้นผิวบริเวณหลุมสิวบางประเภทดูเรียบเนียนขึ้นเมื่อเข้ารับการรักษาอย่างต่อเนื่องตามแผนที่แพทย์ประเมิน",
      "ทั้งนี้ หลุมสิวมีหลายชนิด เช่น Ice Pick, Boxcar และ Rolling Scar ซึ่งตอบสนองต่อการรักษาแตกต่างกัน บางกรณีอาจต้องใช้เทคนิคอื่นร่วมด้วยเพื่อให้เหมาะสมกับลักษณะของหลุมสิว",
    ],
  },
  {
    id: "pico-uneven-tone", title: "ผิวหมองคล้ำและสีผิวไม่สม่ำเสมอ", english: "Uneven Skin Tone",
    paragraphs: [
      "การสะสมของเม็ดสีและร่องรอยจากการอักเสบอาจทำให้ผิวดูหมองคล้ำหรือมีสีผิวไม่สม่ำเสมอ",
      "การใช้ Discovery PICO ในรูปแบบที่เหมาะสมสามารถช่วยดูแลปัญหาเม็ดสีบางประเภท เพื่อให้สีผิวดูสม่ำเสมอและผิวโดยรวมดูสดใสขึ้น",
    ],
  },
];

type PicoIconName = "pulse" | "spark" | "sliders" | "layers" | "target" | "shield" | "skin" | "check";

export function PicoIcon({ name }: { name: PicoIconName }) {
  const paths: Record<PicoIconName, ReactNode> = {
    pulse: <><path d="M3 12h4l3-7 4 14 3-7h4" /><path d="M5 4h2M17 20h2" /></>,
    spark: <><path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5Z" /><path d="M20 3v4M18 5h4" /></>,
    sliders: <><path d="M5 3v18M12 3v18M19 3v18" /><path d="M2 8h6M9 16h6M16 7h6" /></>,
    layers: <><path d="m3 8 9-5 9 5-9 5ZM3 12l9 5 9-5M3 16l9 5 9-5" /></>,
    target: <><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="4" /><path d="M12 2v4M12 18v4M2 12h4M18 12h4" /></>,
    shield: <><path d="m12 3 8 3v6c0 4-5 8-8 9-3-1-8-5-8-9V6Z" /><path d="m8 12 3 3 5-6" /></>,
    skin: <><path d="M3 8c3-4 6 4 9 0s6 4 9 0M3 16c3-4 6 4 9 0s6 4 9 0" /><circle cx="7" cy="12" r=".7" /><circle cx="16" cy="12" r=".7" /></>,
    check: <path d="m5 12 4 4L19 6" />,
  };
  return <svg className="pico-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

export function DiscoveryPicoContent() {
  return <div className="pico-content">
    <section className="page-section pico-reading pico-intro" id="details">
      <div className="pico-intro-heading">
      <p className="eyebrow">DISCOVERY PICO LASER</p>
      <h2>เทคโนโลยีจากอิตาลี<br /><em>เพื่อดูแลสีผิวและพื้นผิว</em></h2>
      <div className="pico-benefits"><span><PicoIcon name="target" />ดูแลเม็ดสี</span><span><PicoIcon name="layers" />ฟื้นฟูพื้นผิว</span><span><PicoIcon name="shield" />ประเมินโดยแพทย์</span></div>
      </div>
      <div className="pico-intro-copy">
      <p>ปัญหาผิวหน้าอย่างฝ้า กระ จุดด่างดำ รอยสิว และหลุมสิว เป็นปัญหาที่ส่งผลต่อความเรียบเนียนและความสม่ำเสมอของผิว หลายคนพยายามดูแลผิวด้วยผลิตภัณฑ์บำรุงผิวหลากหลายชนิด แต่ปัญหาบางประเภทอาจต้องอาศัยเทคโนโลยีทางการแพทย์เข้ามาช่วยดูแลเพิ่มเติม</p>
      <p>Discovery PICO เป็นเทคโนโลยี Picosecond Laser จาก Quanta System ประเทศอิตาลี ที่ออกแบบมาเพื่อการรักษาปัญหาเม็ดสีและการปรับสภาพผิว โดยใช้พลังงานเลเซอร์ที่มีช่วงเวลาการปล่อยพลังงานสั้นระดับ Picosecond ร่วมกับเทคโนโลยีและหัวเลเซอร์หลายรูปแบบ</p>
      <p>จุดเด่นของ Discovery PICO คือความสามารถในการเลือกใช้พลังงานและรูปแบบการรักษาให้เหมาะกับปัญหาผิวที่แตกต่างกัน ตั้งแต่ปัญหาเม็ดสีสะสม ฝ้า กระ จุดด่างดำ รอยดำจากสิว ไปจนถึงการฟื้นฟูผิวด้วยเทคโนโลยี Fractional Laser สำหรับปัญหาหลุมสิวบางประเภท</p>
      <p>ที่ The Wonder Clinic เราให้ความสำคัญกับการประเมินสภาพผิวและเลือกแนวทางการรักษาให้เหมาะสมกับแต่ละบุคคล เพื่อดูแลผิวอย่างครอบคลุมทั้งเรื่องสีผิวและพื้นผิว</p>
      </div>
      <nav className="pico-jump-links" aria-label="เนื้อหา Discovery PICO">
        <a href="#pico-technology">เทคโนโลยี</a><a href="#pico-concerns">ปัญหาผิวที่ดูแล</a><a href="#pico-modes">โหมดการรักษา</a><a href="#pico-suitability">เหมาะกับใคร</a><a href="#pico-assessment">การประเมินผิว</a>
      </nav>
      <div className="pico-definition">
      <div className="pico-definition-heading"><span className="pico-icon-badge"><PicoIcon name="pulse" /></span><p className="eyebrow">THE SCIENCE OF PICO</p><h2>Discovery PICO<br />คืออะไร?</h2></div>
      <div>
      <p>Discovery PICO เป็นเครื่องเลเซอร์ทางการแพทย์ประเภท Picosecond Nd:YAG Laser จากบริษัท Quanta System S.p.A. ประเทศอิตาลี</p>
      <p>เทคโนโลยี Picosecond คือการปล่อยพลังงานเลเซอร์ในช่วงเวลาสั้นระดับหนึ่งในล้านล้านวินาที ทำให้เกิดปรากฏการณ์ที่เรียกว่า Photoacoustic Effect หรือแรงกระแทกเชิงกลจากพลังงานเลเซอร์ ซึ่งช่วยทำให้อนุภาคเม็ดสีที่เป็นเป้าหมายแตกตัวเป็นชิ้นส่วนขนาดเล็กลง เพื่อให้ร่างกายค่อย ๆ กำจัดออกตามกระบวนการธรรมชาติ</p>
      <p>นอกจากการดูแลปัญหาเม็ดสีแล้ว Discovery PICO ยังมีระบบหัวเลเซอร์ Fractional ที่สามารถสร้างจุดพลังงานขนาดเล็กลงบนผิว เพื่อกระตุ้นกระบวนการซ่อมแซมผิวและการปรับโครงสร้างคอลลาเจน จึงสามารถนำมาใช้ดูแลปัญหาพื้นผิว เช่น หลุมสิวและรอยแผลเป็นบางประเภทได้</p>
      <p>กล่าวได้ว่า Discovery PICO ไม่ได้มุ่งเน้นเพียงการดูแลรอยดำ แต่ยังมีเทคโนโลยีสำหรับการปรับสภาพและฟื้นฟูคุณภาพผิวในหลายมิติ</p>
      </div></div>
    </section>

    <section className="page-section pico-technology" id="pico-technology">
      <p className="eyebrow">TECHNOLOGY</p><h2>เทคโนโลยีเด่นของ Discovery PICO<br /><em>ที่ช่วยดูแลผิว</em></h2>
      <p className="pico-note">ข้อมูลเทคโนโลยีของ Discovery PICO Series อุปกรณ์ โหมด และกำลังสูงสุดขึ้นอยู่กับรุ่นที่ติดตั้ง ไม่ได้ยืนยันว่าเครื่องของคลินิกรองรับทุกคุณสมบัติ กรุณาสอบถามรุ่นและหัวเลเซอร์ที่ใช้ก่อนรับบริการ</p>
      <div className="pico-detail-grid">{technologies.map((item, index) => <article key={item.title}>
        <div className="pico-card-top"><span className="pico-icon-badge"><PicoIcon name={(["pulse", "spark", "sliders", "layers"] as const)[index]} /></span><span className="pico-number">0{index + 1}</span></div><h3>{item.title}</h3><h4>{item.subtitle}</h4>
        <p>{item.paragraphs[0]}</p>
        <details className="pico-read-more"><summary>รายละเอียดเทคโนโลยี <span aria-hidden="true">＋</span></summary><div>
          {item.paragraphs.slice(1).map(p => <p key={p}>{p}</p>)}
          {item.points.length > 0 && <ul>{item.points.map(p => <li key={p}>{p}</li>)}</ul>}
        </div></details>
      </article>)}</div>
      <p className="pico-source">ข้อมูลเทคโนโลยีอ้างอิงจาก <a href="https://www.quantasystem.com/laser/discovery-pico-series/" target="_blank" rel="noreferrer">Quanta System — Discovery PICO Series ↗</a></p>
    </section>

    <section className="page-section" id="pico-concerns">
      <p className="eyebrow">SKIN CONCERNS</p><h2>Discovery PICO ช่วยดูแล<br /><em>ปัญหาผิวอะไรได้บ้าง?</em></h2>
      <p className="pico-section-lead">เลือกอ่านปัญหาผิวที่คุณสนใจ เพื่อทำความเข้าใจแนวทางการดูแลก่อนปรึกษาแพทย์</p>
      <div className="pico-detail-grid pico-concern-grid">{concerns.map((item, index) => <article id={item.id} key={item.id}>
        <div className="pico-concern-title"><span className="pico-icon-badge"><PicoIcon name={(["target", "spark", "target", "skin", "layers", "spark"] as const)[index]} /></span><div><h3>{item.title}</h3><span className="pico-english">{item.english}</span></div></div>
        <p>{item.paragraphs[0]}</p>
        <details className="pico-read-more"><summary>แนวทางการดูแล <span aria-hidden="true">＋</span></summary><div>{item.paragraphs.slice(1).map(p => <p key={p}>{p}</p>)}</div></details>
      </article>)}</div>
    </section>

    <section className="page-section pico-reading" id="pico-modes">
      <p className="eyebrow">TREATMENT MODES</p><h2>โหมดและรูปแบบการรักษา<br /><em>ของ Discovery PICO</em></h2>
      <p>Discovery PICO มีรูปแบบการปล่อยพลังงานและระบบหัวเลเซอร์ที่หลากหลาย โดยอุปกรณ์และโหมดที่ใช้งานได้ขึ้นอยู่กับรุ่นของเครื่องที่ติดตั้ง</p>
      <div className="pico-mode-grid"><article><PicoIcon name="target" /><h3>Picosecond Mode</h3><p>ใช้พลังงานช่วงเวลาสั้นระดับ Picosecond เน้นการเกิด Photoacoustic Effect เพื่อดูแลเม็ดสีที่เป็นเป้าหมาย</p></article>
      <article><PicoIcon name="layers" /><h3>Fractional Mode</h3><p>ใช้หัวเลเซอร์ Fractional เพื่อสร้างจุดพลังงานขนาดเล็กบนผิว กระตุ้นกระบวนการฟื้นฟูและปรับโครงสร้างผิว เหมาะกับการดูแลปัญหาพื้นผิวและหลุมสิวบางประเภท</p></article></div>
      <h3>การเลือกความยาวคลื่น</h3><p>Discovery PICO Series มีความยาวคลื่นให้เลือกตามรุ่น เช่น</p>
      <ul className="pico-wavelengths"><li><strong>1064</strong> nm</li><li><strong>532</strong> nm</li><li><strong>694</strong> nm <small>เฉพาะรุ่น Plus</small></li></ul>
      <p>แต่ละความยาวคลื่นมีคุณสมบัติในการดูดซับเม็ดสีและการลงสู่ชั้นผิวแตกต่างกัน แพทย์จึงต้องเลือกให้เหมาะกับชนิดของเม็ดสีและสภาพผิว ทั้งนี้ 694 nm เป็นแหล่งกำเนิด Ruby ในรุ่น Plus ไม่ใช่การระบุว่าเครื่องทุกรุ่นมีความยาวคลื่นนี้</p>
    </section>

    <section className="page-section pico-reading pico-suitability" id="pico-suitability">
      <p className="eyebrow">WHO IT MAY SUIT</p><h2>Discovery PICO เหมาะกับใคร?</h2>
      <p>Discovery PICO อาจเหมาะสำหรับผู้ที่มีปัญหาผิวดังต่อไปนี้</p>
      <ul><li>ผู้ที่มีฝ้าหรือกระบางประเภท</li><li>ผู้ที่มีจุดด่างดำจากแสงแดด</li><li>ผู้ที่มีรอยดำหลังการอักเสบของสิว</li><li>ผู้ที่มีสีผิวไม่สม่ำเสมอ</li><li>ผู้ที่มีปัญหาผิวหมองคล้ำจากเม็ดสีสะสม</li><li>ผู้ที่มีหลุมสิวและพื้นผิวไม่เรียบเนียนบางประเภท</li><li>ผู้ที่ต้องการดูแลคุณภาพผิวและฟื้นฟูพื้นผิวด้วยเทคโนโลยีเลเซอร์</li></ul>
      <p className="pico-note">อย่างไรก็ตาม ไม่ใช่ทุกปัญหาผิวจะเหมาะกับการรักษาด้วย Discovery PICO โดยเฉพาะผู้ที่มีฝ้า ผิวไวต่อการระคายเคือง หรือมีแนวโน้มเกิดรอยดำหลังการอักเสบ ควรได้รับการประเมินจากแพทย์ก่อนเข้ารับบริการ</p>
      <p id="pico-face">บริเวณใบหน้า เช่น แก้มและหน้าผาก ควรประเมินชนิดของรอยและสภาพผิวเป็นรายบุคคล</p>
      <p id="pico-stretch-marks">สำหรับรอยแตกลายหรือบริเวณอื่นนอกใบหน้า กรุณาปรึกษาแพทย์เพื่อประเมินแนวทางที่เหมาะสมก่อนรับบริการ</p>
    </section>

    <section className="page-section pico-reading" id="pico-assessment">
      <p className="eyebrow">PERSONALIZED ASSESSMENT</p><h2>ทำไมต้องประเมินผิว<br /><em>ก่อนทำ Discovery PICO?</em></h2>
      <p>แม้ Discovery PICO จะมีเทคโนโลยีที่รองรับการดูแลปัญหาผิวได้หลากหลาย แต่ปัญหาผิวแต่ละชนิดมีสาเหตุและกลไกที่แตกต่างกัน การรักษาฝ้าไม่เหมือนกับการรักษากระ การดูแลรอยดำจากสิวก็แตกต่างจากการฟื้นฟูหลุมสิว</p>
      <p>แพทย์จึงจำเป็นต้องประเมินทั้งชนิดของปัญหาผิว ความลึกของเม็ดสี สภาพผิว และประวัติการรักษา เพื่อเลือกความยาวคลื่น รูปแบบพลังงาน และหัวเลเซอร์ที่เหมาะสม</p>
      <p>ที่ The Wonder Clinic เราให้ความสำคัญกับการประเมินและวางแผนการดูแลเฉพาะบุคคล เพื่อให้การใช้เทคโนโลยี Discovery PICO สอดคล้องกับปัญหาผิวและเป้าหมายของผู้รับบริการ</p>
      <h3>เริ่มต้นดูแลผิวให้ตรงจุด ด้วย Discovery PICO ที่ The Wonder Clinic</h3>
      <p>เพราะผิวที่ดูดีไม่ได้หมายถึงเพียงการลดเลือนจุดด่างดำ แต่ยังรวมถึงความเรียบเนียนของพื้นผิว สีผิวที่สม่ำเสมอ และการดูแลปัญหาผิวอย่างเหมาะสม</p>
      <p>Discovery PICO เป็นอีกหนึ่งเทคโนโลยีที่ช่วยเพิ่มทางเลือกในการดูแลทั้งปัญหาเม็ดสีและการฟื้นฟูพื้นผิว โดยเริ่มต้นจากการประเมินสภาพผิวและวางแผนการรักษาโดยแพทย์</p>
      <a className="button" href="/contact">สอบถามข้อมูลและนัดประเมินผิว <span aria-hidden="true">↗</span></a>
    </section>
  </div>;
}
