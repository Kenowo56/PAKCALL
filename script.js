/* script.js (แก้ไขและตรวจสอบครบ)
 - แก้การเร็นเดอร์สมาชิกให้แสดง <img> จาก members.photo (fallback เป็น initials ถ้ารูปโหลดไม่สำเร็จ)
 - เพิ่มการตรวจจับ error ของรูปและ log เพื่อดีบัก
 - ปรับปรุง slider / nav / modal ให้ปลอดภัยจากกรณี element หาย
 - เพิ่มฟังก์ชัน updateMemberPhoto(id, url, alt) เพื่ออัปเดตรูปแบบ runtime
*/

document.addEventListener('DOMContentLoaded', () => 
{

  // Add this inside DOMContentLoaded (หรือต่อท้ายไฟล์ script.js หลัง DOMContentLoaded handler)
(function(){
  const navToggle = document.getElementById('nav-toggle');
  const mainNav = document.querySelector('.main-nav');
  if (!navToggle || !mainNav) return;

  function setNavOpen(open){
    if (open) {
      mainNav.classList.add('open');
      navToggle.setAttribute('aria-expanded','true');
      // optional: trap focus or set focus to first nav item
      const first = mainNav.querySelector('.nav-btn');
      if (first) first.focus();
    } else {
      mainNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded','false');
      navToggle.focus();
    }
  }

  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    setNavOpen(!expanded);
  });

  // close nav if user clicks outside (on small screens)
  document.addEventListener('click', (e) => {
    if (!mainNav.classList.contains('open')) return;
    if (e.target === navToggle || mainNav.contains(e.target)) return;
    setNavOpen(false);
  });

  // close nav on resize to desktop
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (window.innerWidth > 900) {
        // ensure nav visible in desktop layout and aria updated
        mainNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded','false');
        mainNav.style.display = ''; // inherit css
      } else {
        mainNav.style.display = ''; // allow CSS to control
      }
    }, 120);
  });
})();


  // ---------- helpers ----------
  function getInitials(name) {
    if (!name) return '';
    const parts = name.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  
  // ---------- NAV ----------
  const navBtns = Array.from(document.querySelectorAll('.nav-btn'));
  const sections = {
    home: document.getElementById('home'),
    policies: document.getElementById('policies'),
    members: document.getElementById('members')
  };

  // ensure there's an active nav initially
  if (!navBtns.some(b => b.classList.contains('active')) && navBtns[0]) {
    navBtns[0].classList.add('active');
  }

  navBtns.forEach(btn => btn.addEventListener('click', () => {
    navBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const target = btn.dataset.target;
    Object.keys(sections).forEach(k => {
      if (!sections[k]) return;
      if (k === target) sections[k].classList.remove('hidden');
      else sections[k].classList.add('hidden');
    });
    // focus first heading for accessibility (safe)
    const targetSection = sections[target];
    const heading = targetSection?.querySelector('.section-title');
    if (heading) {
      heading.setAttribute('tabindex', '-1');
      heading.focus();
    }
  }));

  // ---------- SLIDER (simple) ----------
  const slides = Array.from(document.querySelectorAll('.slide'));
  let current = 0;
  const prevBtn = document.getElementById('prev-slide');
  const nextBtn = document.getElementById('next-slide');
  const indicatorsWrap = document.querySelector('.slider-indicators');

  function showSlide(index) {
    if (!slides.length) return;
    index = ((index % slides.length) + slides.length) % slides.length;
    slides.forEach((s, i) => s.setAttribute('aria-hidden', i === index ? 'false' : 'true'));
    current = index;
    updateIndicators();
  }

  function updateIndicators() {
    if (!indicatorsWrap) return;
    indicatorsWrap.innerHTML = '';
    slides.forEach((_, i) => {
      const btn = document.createElement('button');
      btn.className = 'indicator';
      btn.type = 'button';
      btn.setAttribute('aria-label', `สไลด์ ${i + 1}`);
      btn.dataset.index = i;
      btn.setAttribute('aria-pressed', i === current ? 'true' : 'false');
      btn.addEventListener('click', () => showSlide(i));
      indicatorsWrap.appendChild(btn);
    });
  }

  if (prevBtn) prevBtn.addEventListener('click', () => showSlide(current - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => showSlide(current + 1));
  showSlide(0);

  // optional keyboard navigation when slider in focus
  const sliderEl = document.querySelector('.slider');
  if (sliderEl) {
    sliderEl.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') showSlide(current - 1);
      if (e.key === 'ArrowRight') showSlide(current + 1);
    });
  }



  
  // ---------- POLICIES data & render ----------
  const policies = 
  [
    { id:1, title:'Gemini for Education', summary:'ส่งเสริมการใช้ AI เพื่อการเรียนรู้ที่แม่นยำ ช่วยค้นคว้าข้อมูล แก้โจทย์ และสร้างสื่อการเรียนที่มีคุณภาพ ลดข้อผิดพลาดจากการใช้งานเทคโนโลยี', 
      detail: `รายละเอียดนโยบายและที่มา :
      ในยุคปัจจุบัน ปัญญาประดิษฐ์หรือ AI เข้ามามีบทบาทในการเรียน
      ทั้งด้านการทำงานและการทบทวนบทเรียน

      แต่ในหลายครั้ง มักจะมีข้อสังเกตและจุดบกพร่องในการทำงาน เช่น 
      การให้ข้อมูลที่ไม่ครอบคลุม การสร้างภาพที่ความคมชัดต่ำ หรือตัวอักษรเพี้ยน

      นโยบาย Gemini for Education จะเข้ามาเป็นส่วนหนึ่งในการแก้ไขปัญหาเหล่านี้ 
      ทำให้ทุกคนสามารถหาข้อมูลได้อย่างแม่นยำ หาคำตอบทางคณิตศาสตร์ได้อย่างถูกต้อง 
      สร้างภาพได้อย่างคมชัด และตัวอักษรถูกต้องตามหลักอักขรวิธี`
    },
    
    { id:2, title:'แนะแนวอาชีพและการเรียนต่อ', summary:'สนับสนุนการแนะแนวเส้นทางการเรียนและอาชีพ พร้อมประชาสัมพันธ์ข้อมูลการสอบและสถาบันศึกษาต่าง ๆ เพื่อช่วยให้นักเรียนตัดสินใจอนาคตได้อย่างมั่นใจ', 
      detail: `รายละเอียดนโยบายและที่มา :
      พรรคของเราเล็งเห็นถึงความสำคัญต่อการเข้าศึกษาต่อทั้งระดับมัธยมศึกษาตอนปลายและอุดมศึกษา
      เพราะทุกการตัดสินใจมีผลต่ออนาคตของตัวผู้เรียน เราจึงเล็งเห็นและอยากเป็นส่วนหนึ่ง
      ในการส่งเสริมทั้ง ด้านการประชาสัมพันธ์ การแนะแนวทาง ไม่ว่าจะเป็น
      - การสอบเข้าโรงเรียนเตรียมอุดมศึกษา 
      - โรงเรียนมหิดลวิทยานุสรณ์ 
      - โรงเรียนเตรียมวิศวกรรมศาสตร์ ไทย-เยอรมัน 
      - โรงเรียนเตรียมทหาร (จปร., นรต., นอ. และ นร.) 
      - โรงเรียนช่างฝีมือทหาร 
      - โรงเรียนดุริยางค์ทหารบก
      - วิทยาลัยนาฏศิลป์ 
      - โรงเรียนช่างสิบหมู่และสถาบัน 
      - อุดมศึกษาทั่วประเทศ
      `
     
    },
    { id:3, title:'การประชาสัมพันธ์เกี่ยวกับการ สอบ กิจกรรม กีฬา หรือสิ่งต่าง ๆ', summary:'เป็นศูนย์กลางกระจายข่าวสารด้านการสอบ กิจกรรม ค่ายวิชาการ และการแข่งขันกีฬา เพื่อให้นักเรียนทุกคนเข้าถึงข้อมูลอย่างทั่วถึง', 
      detail:`รายละเอียดนโยบายและที่มา :
      มีนักเรียนจำนวนไม่น้อยที่ไม่ได้รับข่าวสารต่าง ๆ ทั้งในโรงเรียนและนอกโรงเรียน 
      พรรคเราจึงอยากเป็นส่วนหนึ่งในการเป็นตัวกลางประชาสัมพันธ์ข้อมูลต่าง ๆ ทั้งการสอบแข่งขัน 
      (สอวน. ชีววิทยา เคมี ฟิสิกส์ คณิตศาสตร์ ดาราศาสตร์ โลกและอวกาศ และ ภาษาศาสตร์) 
      กิจกรรมค่ายส่งเสริมความรู้และทักษะการแข่งขันกีฬา เพื่อส่งเสริมทักษะของตัวผู้เรียน
      `
    },
    { id:4, title:'ส่งเสริมความกล้าแสดงออก', summary:'เปิดพื้นที่ให้นักเรียนได้แสดงความสามารถ ความคิดสร้างสรรค์ และอุดมการณ์ ผ่านกิจกรรมที่หลากหลายและเคารพความแตกต่าง', 
      detail: `รายละเอียดนโยบายและที่มา : 
      มีนักเรียนจำนวนไม่น้อยที่มีความสามารถ แต่ยังไม่มีพื้นที่ให้แสดงออกทั้งความคิดสร้างสรรค์ อุดมการ และการเป็นกระบอกเสียง 
      
      พรรคเราเล็งเห็นถึงจุดนี้และจะร่วมส่งเสริมให้มีการจัดกิจกรรมต่าง ๆ ไม่ว่าจะเป็น กิจกรรม Misster & Mis ลูกแก้ว กิจกรรมวันPride mouth และกิจกรรมอื่น ๆ ที่ส่งเสริมทักษะของตัวผู้เรียน` 
    },
    { id:5, title:'ส่งเสริมความคิดสร้างสรรค์', summary:'ผลักดันการเรียนรู้ผ่านการลงมือทำจริง ส่งเสริมทักษะการเขียน วรรณกรรม และงานสร้างสรรค์ ผ่านกิจกรรมและการประกวดต่าง ๆ', 
      detail: `รายละเอียดนโยบายและที่มา : 
      ความคิดสร้างสรรค์เป็นสิ่งที่สำคัญอย่างมากในการทำสิ่งต่าง ๆ และความคิดสร้างสรรค์นั้นล้วน แล้วแต่มาจากประสบการณ์ซึ่งจะนำไปสู่ความสามารถและทักษะในการดำรงชีวิต
      
      พรรคเราจึงเล็งเห็นจุดนี้และอยากจะเป็นส่วนหนึ่งในการส่งเสริมให้ตัวผู้เรียนนั้นจุกการกายความคิดสร้างสรรค์ 
      โดยผ่านการลงมือทำจริงไม่ว่าจะเป็นการแต่งนิยาย 
      
      มีนักเรียนในโรงเรียนจำนวนไม่น้อยที่มีความสนใจและมีความสามารถ ด้านการเขียนและการแต่งนิยาย วรรณกรรมและคำประพันธ์ เราจะร่วมมือกับส่วนงานห้องสมุดและจัดทำกิจกรรม ประกวดนิยาย` 
    },
    { id:6, title:'การเสริมสร้างสวัสดิการต่าง ๆ', summary:'พัฒนาสวัสดิการด้านสุขอนามัย ความปลอดภัย และการอำนวยความสะดวก เพื่อสร้างสภาพแวดล้อมที่ปลอดภัยและน่าอยู่สำหรับทุกคน', 
      detail: `รายละเอียดนโยบายและที่มา : 
      สวัสดิการเป็นพื้นฐานของการดำเนินชีวิต ไม่ว่าจะสังคมไหน ๆ ก็ล้วนแต่จะต้องมีสวัสดิการเพื่อส่งเสริมและอำนวยความสะดวกในการทำสิ่งต่าง ๆ 
      
      เราจึงเล็งเห็นถึงความสำคัญและจะส่งเสริมสวัสดิการพื้นฐานของนักเรียนทุกคนไม่ว่าจะเป็นด้านสุขอนามัย ที่จะมีความจัดประกวดโครงงานเครื่องหอมและผู้ที่ชนะ จะได้รับของรางวัลและจะนำผลิตภัณฑ์ไปวางจุดต่าง ๆ ในห้องน้ำ 
      
      ด้านความปลอดภัยจะมีการจัดทำ เทปกัน ลื่น พลัส+ ดำเนินการติดตามจุดต่าง ๆ ของอาคารที่ยังไม่ได้ติดเทป เพื่อทำให้ทุกคนมีความปลอดภัยในการ เดินขึ้นลงอาคารได้มากขึ้น ลดโอกาสการล้มเนื่องจากการลื่นบริเวณบันได 
      
      และด้านสวัสดิการเราจะจัดทำร่มให้ ยืม และเปิดรับบริจากร่มสภาพดีแต่ไม่ใช้แล้ว เพื่อให้ทุกคนได้หยิบยืม
      ` 
    },
    { id:7, title:'สืบสาน และต่อยอดนโยบายจากคณะกรรมการสภานักเรียน ปีการศึกษา 2568', summary:'สืบสาน และต่อยอดนโยบาย', 
      detail: `รายละเอียดนโยบายและที่มา : 
      เราจะสืบสานนโยบายต่าง ๆ คณะกรรมการสภานักเรียน ประจำปีการศึกษา 2568 ไม่ว่าจะเป็น ตลาดนัดของนักเรียน ที่จะเปิดโอกาสให้นักเรียน มาทดลองเป็นแม่ค้าพ่อค้า ฝึกฝนการบริหารจัดการธุระกิจ 
      
      และจะต่อยอดนโยบาย E-Sport ให้มีเกมที่หลากหลายมากขึ้น ไม่ว่าจะเป็น Roblox E-Football ฯลฯ
      
      สิ่งที่เราให้ความสำคัญที่สุดคือ “มุ่งเน้นการสร้างสภาพแวดล้อมที่เอื้ออำนวยในการพัฒนา” ทุกคนคือกำลังหลักที่จะไปพัฒนาชาติในอนาคต เราจึงอยากเป็นส่วนหนึ่งในการรวมมือกับทุกคน เดินไปข้างหน้า พร้อม พัฒนาไปกับทุกคน
      ` 
    },

  ];

  const policyGrid = document.getElementById('policy-grid');
  function renderPolicies() {
    if (!policyGrid) return;
    policyGrid.innerHTML = '';
    policies.forEach(p => {
      const card = document.createElement('article');
      card.className = 'policy-card anim-smooth';
      card.innerHTML = `
        <h4>${p.title}</h4>
        <p>${p.summary}</p>
        <button class="btn-read btn-open-policy" data-id="${p.id}" type="button" aria-label="อ่านต่อ ${p.title}">อ่านต่อ <span class="chev">→</span></button>
      `;
      policyGrid.appendChild(card);
    });
  }
  renderPolicies();

  // ---------- MEMBERS data ----------
  // ปรับ path ให้สัมพันธ์กับ index.html: ตามโครงที่แจ้ง images/ อยู่ถัดจาก index.html ดังนั้น "images/member01.jpg" ถูกต้อง
  let members = [
    { id:1, name:"นายเกริกวิทย์ ทรัพย์สิน", role:"ประธาน", bio:"กายแก้ว", 
      photo:"images/memer01.jpg", alt:"นายเกริกวิทย์ ถ่ายภาพโปรไฟล์" },

    { id:2, name:"นายกิตติพศ สื่อเฉย ", role:"รองประธาน", bio:"สนใจพัฒนากิจกรรมชมรมและการสื่อสาร", 
      photo:"images/member02.jpg", alt:"นายกิตติพศ สื่อเฉย" },

    { id:3, name:"นางสาวสิริลักษณ์ พิมพ์ใจใส", role:"รองประธาน", bio:"สนใจพัฒนากิจกรรมชมรมและการสื่อสาร", 
      photo:"images/member03.jpg", alt:"นางสาวสิริลักษณ์ พิมพ์ใจใส" },

    { id:4, name:"นางสาวณัฏฐนันท์ กัลยาวุฒิพงศ์ ", role:"ประชาสัมพันธ์", bio:"สนใจพัฒนากิจกรรมชมรมและการสื่อสาร", 
      photo:"images/member04.jpg", alt:"นางสาวณัฏฐนันท์ กัลยาวุฒิพงศ์ " },

    { id:5, name:"นางสาวณัฐชานันท์ ศุภศิริมงคลชัย ", role:"ประชาสัมพันธ์", bio:"สนใจพัฒนากิจกรรมชมรมและการสื่อสาร", 
      photo:"images/member05.jpg", alt:"นางสาวณัฐชานันท์ ศุภศิริมงคลชัย " },

    { id:6, name:"นางสาวณิชนันทน์ นาคทั่ง", role:"วิชาการ", bio:"สนใจพัฒนากิจกรรมชมรมและการสื่อสาร", 
      photo:"images/member06.jpg", alt:"นางสาวณิชนันทน์ นาคทั่ง" },

    { id:7, name:"นางสาวอากาเป้ นิพิฐวิทยา", role:"วิชาการ", bio:"สนใจพัฒนากิจกรรมชมรมและการสื่อสาร", 
      photo:"images/member07.jpg", alt:"นางสาวอากาเป้ นิพิฐวิทยา" },

    { id:8, name:"นายพีรพัฒน์ ปิยภาณีรัตน์", role:"ICT", bio:"สนใจพัฒนากิจกรรมชมรมและการสื่อสาร", 
      photo:"images/member08.jpg", alt:"นายพีรพัฒน์ ปิยภาณีรัตน์" },

    { id:9, name:"นางสาวณีรนุช อ่ำเงิน", role:"ICT", bio:"สนใจพัฒนากิจกรรมชมรมและการสื่อสาร", 
      photo:"images/member09.jpg", alt:"นางสาวณีรนุช อ่ำเงิน" },

    { id:10, name:"นางสาวนรีรัตน์ ลิมปสันติศิลป์", role:"กิจกรรม", bio:"สนใจพัฒนากิจกรรมชมรมและการสื่อสาร", 
      photo:"images/member10.jpg", alt:"นางสาวนรีรัตน์ ลิมปสันติศิลป์" },

    { id:11, name:"นายก้องภพ เทพหัสดิน ณ อยุธยา", role:"กิจกรรม", bio:"สนใจพัฒนากิจกรรมชมรมและการสื่อสาร", 
      photo:"images/member11.jpg", alt:"นายก้องภพ เทพหัสดิน ณ อยุธยา" },

    { id:12, name:"นายพูนเพิ่ม ศรีนิเวศน์", role:"กิจกรรม", bio:"สนใจพัฒนากิจกรรมชมรมและการสื่อสาร", 
      photo:"images/member12.jpg", alt:"นายพูนเพิ่ม ศรีนิเวศน์" },

    { id:13, name:"นางสาวปริญาพัทร แพงแก้ว", role:"กิจการนักเรียนประจำ", bio:"สนใจพัฒนากิจกรรมชมรมและการสื่อสาร", 
      photo:"images/member13.jpg", alt:"นางสาวปริญาพัทร แพงแก้ว" },

    { id:14, name:"นางสาวธันยธรณ์ ชินเวช", role:"กิจการนักเรียนประจำ", bio:"สนใจพัฒนากิจกรรมชมรมและการสื่อสาร", 
      photo:"images/member14.jpg", alt:"นางสาวธันยธรณ์ ชินเวช" },

    { id:15, name:"นางสาวจินห์จุฑา แก้วเขียวงาม", role:"สรุปงานและวัดผล", bio:"สนใจพัฒนากิจกรรมชมรมและการสื่อสาร", 
      photo:"images/member15.jpg", alt:"นางสาวจินห์จุฑา แก้วเขียวงาม" },

    { id:16, name:"นางสาวปุญญิสา กล่อมฉิม", role:"สรุปงานและวัดผล", bio:"สนใจพัฒนากิจกรรมชมรมและการสื่อสาร", 
      photo:"images/member16.jpg", alt:"นางสาวปุญญิสา กล่อมฉิม" },

    { id:17, name:"นายฟา สถิรพันธุ์", role:"อาคารและสถานที่", bio:"สนใจพัฒนากิจกรรมชมรมและการสื่อสาร", 
      photo:"images/member17.jpg", alt:"นายฟา สถิรพันธุ์" },

    { id:18, name:"นายธีรัช สายเงิน", role:"อาคารและสถานที่", bio:"สนใจพัฒนากิจกรรมชมรมและการสื่อสาร", 
      photo:"images/member18.jpg", alt:"นายธีรัช สายเงิน" },

    { id:19, name:"นางสาวจิดาภา ทองงามเพ็ง", role:"ประสานงาน", bio:"สนใจพัฒนากิจกรรมชมรมและการสื่อสาร", 
      photo:"images/member19.jpg", alt:"นางสาวจิดาภา ทองงามเพ็ง" },

    { id:20, name:"นางสาวนภา บ้านแสน", role:"ประสานงาน", bio:"สนใจพัฒนากิจกรรมชมรมและการสื่อสาร", 
      photo:"images/member20.jpg", alt:"นางสาวนภา บ้านแสน" },

    { id:21, name:"นางสาวศิรินธร เตชะผล", role:"เลขานุการ", bio:"สนใจพัฒนากิจกรรมชมรมและการสื่อสาร", 
      photo:"images/member21.jpg", alt:"นางสาวศิรินธร เตชะผล" },

    { id:22, name:"นายธิติพล อินทรแป้น", role:"บริการ", bio:"สนใจพัฒนากิจกรรมชมรมและการสื่อสาร", 
      photo:"images/member22.jpg", alt:"นายธิติพล อินทรแป้น" },

    { id:23, name:"นายพงศ์ปณต หัสชู", role:"ระเบียบวินัย", bio:"สนใจพัฒนากิจกรรมชมรมและการสื่อสาร", 
      photo:"images/member23.jpg", alt:"นายพงศ์ปณต หัสชู" },

    { id:24, name:"นางสาวณัฐนิชา สิงห์สีโว", role:"ระเบียบวินัย", bio:"สนใจพัฒนากิจกรรมชมรมและการสื่อสาร", 
      photo:"images/member24.jpg", alt:"นางสาวณัฐนิชา สิงห์สีโว" },

    { id:25, name:"นายปฤษฎี ใจเย็น", role:"เหรัญญิก", bio:"สนใจพัฒนากิจกรรมชมรมและการสื่อสาร", 
      photo:"images/member25.jpg", alt:"นายปฤษฎี ใจเย็น " },

    // ... เติมต่อจนครบ 25 คน (photo: "images/member03.jpg" ... )
  ];

  const membersGrid = document.getElementById('members-grid');

  // render members with image error handling
  function renderMembers() {
    if (!membersGrid) return;
    membersGrid.innerHTML = '';

    members.forEach(m => {
      const card = document.createElement('div');
      card.className = 'member-card anim-smooth';

      // image element (with onerror fallback)
      if (m.photo) {
        const img = document.createElement('img');
        img.className = 'member-photo-img';
        img.loading = 'lazy';
        img.alt = m.alt || m.name;
        // set handlers BEFORE src to avoid race
        img.onload = () => {
          // loaded ok (optional logging)
          // console.log('image loaded:', img.src);
        };
        img.onerror = () => {
          // replace img with initials fallback
          const fallback = document.createElement('div');
          fallback.className = 'member-photo';
          fallback.setAttribute('aria-hidden', 'true');
          fallback.textContent = getInitials(m.name);
          img.replaceWith(fallback);
          console.warn(`Image failed to load for member id=${m.id}, src=${m.photo}`);
        };
        // start loading
        img.src = m.photo;
        card.appendChild(img);
      } else {
        const fallback = document.createElement('div');
        fallback.className = 'member-photo';
        fallback.setAttribute('aria-hidden', 'true');
        fallback.textContent = getInitials(m.name);
        card.appendChild(fallback);
      }

      const nameEl = document.createElement('div'); nameEl.className = 'member-name'; nameEl.textContent = m.name;
      const roleEl = document.createElement('div'); roleEl.className = 'member-role'; roleEl.textContent = m.role;
      const btn = document.createElement('button'); btn.className = 'btn-member-more'; btn.type = 'button';
      btn.dataset.id = m.id; btn.setAttribute('aria-label', `ข้อมูลเพิ่มเติม ${m.name}`);
      btn.innerHTML = `ข้อมูลเพิ่มเติม <span class="chev">→</span>`;

      card.appendChild(nameEl);
      card.appendChild(roleEl);
      card.appendChild(btn);

      membersGrid.appendChild(card);
    });
  }
  renderMembers();

  // ---------- MODAL (with focus return) ----------
  const modal = document.getElementById('modal');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');
  const modalClose = document.getElementById('modal-close');
  const modalBackdrop = document.getElementById('modal-backdrop');
  let lastFocused = null;

  function openModal(title, bodyHtml) {
    if (!modal) return;
    lastFocused = document.activeElement;
    modalTitle.textContent = title;
    modalBody.innerHTML = bodyHtml;
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    // focus close button for keyboard users
    setTimeout(() => modalClose?.focus(), 50);
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.add('hidden');
    modalTitle.textContent = '';
    modalBody.innerHTML = '';
    document.body.style.overflow = '';
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
    lastFocused = null;
  }

  // open policy modal
  policyGrid?.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn-open-policy') || e.target.closest('.btn-read');
    if (!btn) return;
    const id = Number(btn.dataset.id);
    const p = policies.find(x => x.id === id);
    if (p) openModal(
  p.title,
  `<div class="policy-text">${p.detail}</div>`
);

  });

  // open member modal
  membersGrid?.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn-member-more');
    if (!btn) return;
    const id = Number(btn.dataset.id);
    const m = members.find(x => x.id === id);
    if (m) {
      const photoHtml = m.photo ? `<img src="${m.photo}" alt="${m.alt || m.name}" style="width:120px;height:120px;object-fit:cover;border-radius:8px;margin-bottom:8px">` : '';
      const body = `
        <div>
          ${photoHtml}
          <p><strong>${m.name}</strong></p>
          <p style="margin:.4rem 0 .8rem 0;">${m.role}</p>
          <p>${m.bio}</p>
        </div>
      `;
      openModal(`${m.name} — ${m.role}`, body);
    }
  });

  modalClose?.addEventListener('click', closeModal);
  modalBackdrop?.addEventListener('click', closeModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) closeModal();
  });

  // ---------- runtime helper: update member photo ----------
  // เรียกใน console หรือโค้ด: updateMemberPhoto(1, 'images/new01.jpg', 'alt text')
  window.updateMemberPhoto = function(id, photoUrl, altText) {
    const idx = members.findIndex(m => m.id === id);
    if (idx === -1) return false;
    members[idx].photo = photoUrl;
    if (altText) members[idx].alt = altText;
    // update DOM if card exists
    const btn = document.querySelector(`.btn-member-more[data-id="${id}"]`);
    if (!btn) return true;
    const card = btn.closest('.member-card');
    const existingImg = card.querySelector('.member-photo-img');
    if (existingImg) {
      existingImg.src = photoUrl;
      if (altText) existingImg.alt = altText;
    } else {
      const placeholder = card.querySelector('.member-photo');
      const img = document.createElement('img');
      img.className = 'member-photo-img';
      img.src = photoUrl;
      img.alt = altText || members[idx].name;
      img.loading = 'lazy';
      if (placeholder) placeholder.replaceWith(img);
      else card.insertBefore(img, card.firstChild);
    }
    return true;
  };

  // expose render for debugging
  window.__renderMembers = renderMembers;
  window.__renderPolicies = renderPolicies;
});