/* ============================================================
   PRELOADER
   ============================================================ */
window.addEventListener('load', () => {
  const pre = document.getElementById('preloader');
  const pct = document.getElementById('prePct');
  if (!pre || !pct) return;
  let n = 0;
  const t = setInterval(() => {
    n += Math.floor(Math.random()*18)+6;
    if(n >= 100){ n = 100; clearInterval(t); }
    pct.textContent = 'Loading Stackly — ' + n + '%';
  }, 140);
  setTimeout(() => { pre.classList.add('done'); document.body.style.cursor=''; }, 1900);
});

/* ============================================================
   CUSTOM CURSOR
   ============================================================ */
const dot = document.getElementById('cursorDot');
const ring = document.getElementById('cursorRing');
let mx=0,my=0, rx=0, ry=0;

if (dot && ring) {
  window.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.transform = `translate(${mx}px,${my}px) translate(-50%,-50%)`;
  });
  
  function animRing(){
    rx += (mx-rx)*0.18; ry += (my-ry)*0.18;
    ring.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`;
    requestAnimationFrame(animRing);
  }
  animRing();
  
  // Attach hover state to interactive elements
  function attachCursorHover() {
    document.querySelectorAll('a, button, input, select, textarea, .g-card, .mentor-card, .course-card, .faq-q').forEach(el => {
      // Avoid duplicate event listeners
      if (el.dataset.cursorHoverAttached) return;
      el.dataset.cursorHoverAttached = "true";
      
      el.addEventListener('mouseenter', () => ring.classList.add('hover'));
      el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
    });
  }
  attachCursorHover();
  
  // Re-run periodically to capture dynamically injected elements
  const cursorInterval = setInterval(attachCursorHover, 1000);
}

/* ============================================================
   BACKGROUND BLOBS FOLLOW MOUSE (parallax)
   ============================================================ */
const blobs = [document.getElementById('blob1'), document.getElementById('blob2'), document.getElementById('blob3')];
if (blobs.some(b => b)) {
  window.addEventListener('mousemove', e=>{
    const cx = (e.clientX/window.innerWidth-0.5);
    const cy = (e.clientY/window.innerHeight-0.5);
    blobs.forEach((b,i)=>{
      if (!b) return;
      const depth = (i+1)*22;
      b.style.transform = `translate(${cx*depth}px,${cy*depth}px)`;
    });
  });
}

/* ============================================================
   NAV SCROLL STATE + BACK TO TOP
   ============================================================ */
const header = document.getElementById('siteHeader');
const toTop = document.getElementById('toTop');
if (header) {
  window.addEventListener('scroll', ()=>{
    header.classList.toggle('scrolled', window.scrollY>40);
    if (toTop) toTop.classList.toggle('show', window.scrollY>700);
  });
}
if (toTop) {
  toTop.addEventListener('click', ()=>window.scrollTo({top:0,behavior:'smooth'}));
}

/* ============================================================
   MOBILE BURGER MENU (Toggles Open/Close)
   ============================================================ */
const burger = document.getElementById('burger');
const navLinks = document.querySelector('.nav-links');
if (burger && navLinks) {
  burger.addEventListener('click', function(e) {
    e.stopPropagation();
    navLinks.classList.toggle('mobile-active');
    burger.classList.toggle('active');
    document.body.classList.toggle('menu-open');
  });

  // Close menu when clicking any link
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('mobile-active');
      burger.classList.remove('active');
      document.body.classList.remove('menu-open');
    });
  });
}

/* ============================================================
   SCROLL REVEAL INTERSECTION OBSERVER
   ============================================================ */
const io = new IntersectionObserver((entries)=>{
  entries.forEach(en=>{
    if(en.isIntersecting){
      en.target.classList.add('in');
      if(en.target.classList.contains('road-step')){
        const fill = document.getElementById('roadFill');
        if(fill) fill.style.strokeDashoffset = 0;
      }
    }
  });
},{threshold:0.15});

// Re-observe function to run on dynamically generated elements
function observeRevealElements() {
  document.querySelectorAll('.reveal, .reveal-scale, .road-step').forEach(el => {
    if (el.dataset.observed) return;
    el.dataset.observed = "true";
    io.observe(el);
  });
}
observeRevealElements();
// Check for new elements every second
setInterval(observeRevealElements, 1000);

/* ============================================================
   COUNTERS INTERSECTION OBSERVER
   ============================================================ */
const counters = document.querySelectorAll('[data-count]');
if (counters.length > 0) {
  const cio = new IntersectionObserver(entries=>{
    entries.forEach(en=>{
      if(en.isIntersecting){
        const el = en.target;
        const target = parseFloat(el.dataset.count);
        const decimals = parseInt(el.dataset.decimal||0);
        let cur = 0;
        const step = target/60;
        const tick = ()=>{
          cur += step;
          if(cur >= target){ el.textContent = target.toFixed(decimals).toLocaleString(); return; }
          el.textContent = cur.toFixed(decimals);
          requestAnimationFrame(tick);
        };
        tick();
        cio.unobserve(el);
      }
    });
  },{threshold:0.5});
  counters.forEach(c=>cio.observe(c));
}
