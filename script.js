/* ======================================================
   Consumer Care Society — interactions & motion
   GSAP + ScrollTrigger + CustomEase + Lenis
   ====================================================== */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const html = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const hasGsap = !!window.gsap;

  /* ---------- content ---------- */
  const WORK = [
    { n: 'About us', title: 'Consumer Care Society', desc: 'A <b>voluntary, non-profit</b> consumer society in Bengaluru since 1994. We stand up for consumer <b>rights</b>, educate consumers and help them get redressal.', k1: 'Since', v1: '1994', k2: 'Type', v2: 'Voluntary, non-profit' },
    { n: 'Consumer education & awareness', title: 'Consumer education & awareness', desc: 'Talks, workshops and community sessions in schools, colleges and neighbourhoods, so every consumer knows their rights and how to use them.', k1: 'Focus', v1: 'Know your rights', k2: 'Where', v2: 'Schools, colleges, communities' },
    { n: 'Consumer advocacy', title: 'Consumer advocacy', desc: 'A <b>Consumer Advocacy Group (CAG) of TRAI</b> for telecom consumers, and <b>associated with BIS to promote standards and take part in standard formation</b>.', k1: 'With', v1: 'TRAI · BIS', k2: 'Focus', v2: 'Telecom & standards' },
    { n: 'Consumer redressal', title: 'Consumer redressal', desc: 'When a seller or service provider will not fix a problem, we help you seek redressal through the right consumer commission, step by step.', k1: 'Focus', v1: 'Redressal', k2: 'Where', v2: 'Consumer commissions' },
  ];
  const TEAM = [
    { n: 'WhatsApp', title: 'Message us on WhatsApp', desc: 'The quickest way to reach the society. Tap again to open a chat.', k1: 'Phone', v1: '063649 28222', k2: 'Hours', v2: 'Reply on WhatsApp', href: 'https://wa.me/916364928222' },
    { n: 'Instagram', title: 'Follow @ccsbng', desc: 'Updates, awareness posts and notices from the society. Tap again to open Instagram.', k1: 'Instagram', v1: '@ccsbng', k2: 'Email', v2: 'ccsbng@gmail.com', href: 'https://instagram.com/ccsbng' },
    { n: 'Our office', title: 'BSK 2nd Stage', desc: 'Our office is in Banashankari (BSK) 2nd Stage, Bengaluru. Tap again to open the map.', k1: 'Office', v1: 'BSK 2nd Stage', k2: 'Phone', v2: '063649 28222', href: 'https://www.google.com/maps/search/?api=1&query=Banashankari+2nd+Stage%2C+Bengaluru' },
  ];
  const LEFT = ['Consumer rights', 'Consumer redressal', 'Consumer commissions', 'Know your rights', 'Complaint guidance', 'Awareness programs', 'Overcharging', 'Defective goods', 'Warranty refusals', 'Misleading ads', 'Short weights', 'MRP violations', 'Hidden charges', 'Refund disputes', 'Online shopping', 'Product labelling', 'Food adulteration', 'Bank charges', 'Insurance claims', 'Service quality', 'Fair trade', 'Smart consumer', 'Satisfied consumer', 'Est. 1994'];
  const RIGHT = ['TRAI', 'Consumer Advocacy Group', 'Telecom consultations', 'Mobile tariffs', 'Call drops', 'Telecom billing', 'Broadband speed', 'Spam calls', 'Number portability', 'Data packs', 'DTH channels', 'Roaming charges', 'BIS', 'Standard formation', 'Indian Standards', 'ISI mark', 'Hallmarking', 'Product safety', 'Quality marks', 'Appliance safety'];

  /* ---------- bracket links ---------- */
  $$('[data-brackets]').forEach((el) => {
    const t = el.textContent.trim();
    el.innerHTML = `<span class="bm">[</span><span class="bl">${t}</span><span class="bm">]</span>`;
  });

  /* ---------- wipe lines ---------- */
  const prepWipe = (root) => $$('.wl', root).map((line) => {
    const c = document.createElement('span');
    c.className = 'wl-c';
    while (line.firstChild) c.appendChild(line.firstChild);
    const m = document.createElement('span');
    m.className = 'wl-m';
    line.append(c, m);
    return { line, content: c, mask: m };
  });

  /* ---------- hero reel ---------- */
  const fillList = (ul, data, group) => {
    ul.innerHTML = data.map((d, i) => `<li class="hero__item" data-g="${group}" data-i="${i}"><span>[${String(i + 1).padStart(2, '0')}]</span><span>${d.n}</span></li>`).join('');
  };
  fillList($('[data-list="work"]'), WORK, 'work');
  fillList($('[data-list="team"]'), TEAM, 'team');
  const ALL = [...WORK.map((d, i) => ({ ...d, g: 'work', i })), ...TEAM.map((d, i) => ({ ...d, g: 'team', i }))];
  let cur = 0, progress = 0, last = performance.now(), reelPaused = false;
  const DUR = 6000;
  const titleEl = $('.hero__title'), descEl = $('.hero__desc');
  const setText = (el, txt, animate) => {
    if (!animate || !hasGsap || reduce) { el.innerHTML = `<span class="t">${txt}</span>`; return; }
    const old = el.querySelector('.t');
    const n = document.createElement('span'); n.className = 't'; n.innerHTML = txt;
    if (old) gsap.to(old, { yPercent: -110, duration: 0.45, ease: 'power3.in', onComplete: () => old.remove() });
    gsap.set(n, { yPercent: 110 });
    el.appendChild(n);
    gsap.to(n, { yPercent: 0, duration: 0.8, delay: 0.3, ease: 'power3.out' });
    if (old) gsap.set(n, { position: 'absolute' }), gsap.delayedCall(0.46, () => gsap.set(n, { position: 'relative' }));
  };
  const show = (idx, animate = true) => {
    cur = (idx + ALL.length) % ALL.length; progress = 0;
    const d = ALL[cur];
    $$('.hero__item').forEach((li) => { li.classList.toggle('selected', li.dataset.g === d.g && +li.dataset.i === d.i); li.style.setProperty('--p', 0); });
    setText(titleEl, d.title, animate);
    setText(descEl, d.desc, animate);
    $('.k1').textContent = d.k1; $('.v1').textContent = d.v1;
    $('.k2').textContent = d.k2; $('.v2').textContent = d.v2;
  };
  titleEl.style.position = 'relative'; descEl.style.position = 'relative';
  show(0, false);
  $$('.hero__item').forEach((li) => li.addEventListener('click', () => {
    const idx = ALL.findIndex((d) => d.g === li.dataset.g && d.i === +li.dataset.i);
    if (idx === cur && ALL[idx].href) { window.open(ALL[idx].href, '_blank', 'noopener'); return; }
    show(idx);
  }));
  $('.hero__nav .prev').addEventListener('click', () => show(cur - 1));
  $('.hero__nav .next').addEventListener('click', () => show(cur + 1));
  const tick = (now) => {
    const dt = now - last; last = now;
    if (!reelPaused && !html.classList.contains('intro-running')) {
      progress += dt / DUR;
      const sel = $('.hero__item.selected');
      if (sel) sel.style.setProperty('--p', Math.min(progress, 1));
      if (progress >= 1) show(cur + 1);
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);

  /* ---------- hero video ---------- */
  const heroVideo = $('.hero__video video');
  const noVideo = () => $('.hero').classList.add('no-video');
  if (heroVideo) {
    const srcs = $$('source', heroVideo);
    srcs[srcs.length - 1].addEventListener('error', noVideo);
    heroVideo.addEventListener('error', noVideo);
    heroVideo.play?.().catch(() => {});
    setTimeout(() => { if (heroVideo.readyState < 2) noVideo(); }, 4000);
    heroVideo.addEventListener('playing', () => $('.hero').classList.remove('no-video'));
  }

  /* ---------- instagram screen ---------- */
  // Newest first. To add a post, paste its code (the part after /p/ in the link) at the top.
  // Photos only (reels are left out). To add one, paste its code (the part after /p/ in the link)
  // and its shape: 1 = square, 0.8 = portrait, 1.91 = wide.
  const PHOTOS = [['DgPMWJxI4p4', 1.778], ['DgPLhgWoRPV', 1], ['DdiYeZFIiqo', 1], ['CEYQAe5JJAj', 0.8], ['CEYP86wJnMR', 0.83],
    ['ByZvG4GBBX1', 1], ['ByXlCqohK6B', 0.8], ['BsfI59oBWqE', 1.91], ['BsfIlGRBjB9', 1.91]];
  const track = $('.insta__track');
  track.innerHTML = PHOTOS.map(([code, ar], i) => {
    const url = `https://www.instagram.com/p/${code}/`;
    return `<a class="insta__item" style="aspect-ratio:${ar}" href="${url}" target="_blank" rel="noopener" data-cursor="Open"><span class="ig-card"><b>[${String(i + 1).padStart(2, '0')}]</b><span>View on Instagram</span></span><iframe src="${url}embed/" title="Instagram photo ${i + 1}" loading="lazy" scrolling="no" tabindex="-1"></iframe></a>`;
  }).join('');
  const stepTrack = (d) => { const it = $('.insta__item', track); track.scrollBy({ left: d * ((it ? it.offsetWidth : 300) + 10), behavior: 'smooth' }); };
  $('.insta__nav .ip').addEventListener('click', () => stepTrack(-1));
  $('.insta__nav .in').addEventListener('click', () => stepTrack(1));

  /* ---------- menu ---------- */
  const menu = $('.menu');
  const openMenu = (o) => { menu.classList.toggle('open', o); menu.setAttribute('aria-hidden', String(!o)); o ? lenis?.stop() : lenis?.start(); };
  $('.menu-toggle').addEventListener('click', () => openMenu(true));
  $('.menu__close').addEventListener('click', () => openMenu(false));

  /* ---------- cursor ---------- */
  const cursor = $('#cursor');
  if (finePointer && !reduce) {
    document.body.classList.add('has-cursor');
    const ct = $('.cursor-text', cursor);
    let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my;
    addEventListener('mousemove', (e) => { mx = e.clientX; my = e.clientY; cursor.classList.add('on'); });
    document.addEventListener('mouseleave', () => cursor.classList.remove('on'));
    addEventListener('mousedown', () => cursor.classList.add('is-pressed'));
    addEventListener('mouseup', () => cursor.classList.remove('is-pressed'));
    const loop = () => { cx += (mx - cx) * 0.22; cy += (my - cy) * 0.22; cursor.style.transform = `translate(${cx - 14}px, ${cy - 14}px)`; requestAnimationFrame(loop); };
    loop();
    const setLabel = (txt) => {
      if (!txt) { ct.classList.remove('rev'); return; }
      ct.innerHTML = [...txt.toUpperCase()].map((c) => `<span class="cc"><span>${c === ' ' ? '&nbsp;' : c}</span></span>`).join('');
      requestAnimationFrame(() => ct.classList.add('rev'));
    };
    document.addEventListener('mouseover', (e) => {
      const t = e.target.closest('a, button, .hero__item');
      cursor.classList.toggle('is-interactive', !!t);
      setLabel(t?.dataset.cursor || (t?.classList.contains('hero__item') ? 'View' : ''));
    });
  }

  /* ---------- smooth scroll ---------- */
  let lenis = null;
  if (window.Lenis && !reduce) {
    lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    if (hasGsap && window.ScrollTrigger) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
  }

  if (!hasGsap || !window.ScrollTrigger) { html.classList.remove('intro-pending'); fallbackLayout(); return; }

  // Fallback timeout: if GSAP takes too long, show basic layout
  setTimeout(() => {
    if (html.classList.contains('intro-pending')) {
      html.classList.remove('intro-pending');
      fallbackLayout();
    }
  }, 5000);
  gsap.registerPlugin(ScrollTrigger, CustomEase);
  const easeFill = CustomEase.create('fill', '0.85, 0, 0.15, 1');
  const easeReveal = CustomEase.create('reveal', '0.19, 1, 0.22, 1');

  /* ======================================================
     PINNED STAGE — hero → about → office bearers → footer
     ====================================================== */
  const stage = $('.stage');
  const hero = $('.hero'), about = $('.about'), team = $('.team'), footer = $('.footer');
  const paraBlocks = $$('.about .pb'), paraContents = $$('.about .pc');
  const links = $('.about__links'), linksFill = $('.about__fill'), aboutEnd = $('.about__end');
  const aboutWipe = prepWipe($('.about__heading'));
  const teamWipe = prepWipe($('.team__heading'));
  const teamBottom = [$('.team__grid'), $('.team__since')];
  const teamFades = $$('.team .fade');
  const vw = () => innerWidth;

  gsap.set(about, { yPercent: 100, y: 2 });
  gsap.set(team, { xPercent: 100 });
  gsap.set(footer, { yPercent: 120, autoAlpha: 0 });
  gsap.set(paraContents, { y: '50vh' });
  gsap.set(links, { y: '50vh' });
  gsap.set(aboutEnd, { autoAlpha: 0, y: 30 });
  gsap.set(linksFill, { scaleX: 0, transformOrigin: 'left center' });
  gsap.set([...aboutWipe, ...teamWipe].map((w) => w.content), { autoAlpha: 0 });
  gsap.set([...aboutWipe, ...teamWipe].map((w) => w.mask), { scaleX: 0, transformOrigin: 'right center' });
  gsap.set(teamBottom, { x: () => vw() });
  gsap.set(teamFades, { opacity: 0 });

  const insta = $('.insta');
  const instaLines = $$('.insta__big .il > span');
  const instaItems = $$('.insta__item');
  const instaSide = [$('.insta__side'), $('.insta__bar')];
  gsap.set(insta, { yPercent: 100, autoAlpha: 0 });
  gsap.set(instaLines, { yPercent: 105 });
  gsap.set(instaItems, { x: () => vw() * 0.6, autoAlpha: 0 });
  gsap.set(instaSide, { autoAlpha: 0, y: 20 });

  const footMap = $('.footer__map-inner');
  const footLines = $$('.footer__heading .fl > span');
  const footMeta = $$('.footer .fr, .footer__nav a, .footer__links > *');
  gsap.set(footMap, { scale: 2, yPercent: -68 });
  gsap.set(footLines, { yPercent: 105, autoAlpha: 0 });
  gsap.set(footMeta, { x: 24, autoAlpha: 0 });

  const wipeIn = (items, dFill, dRev, stagger) => {
    const tl = gsap.timeline();
    tl.to(items.map((i) => i.mask), { scaleX: 1, transformOrigin: 'right center', duration: dFill, stagger, ease: easeFill })
      .set(items.map((i) => i.content), { autoAlpha: 1 }, '+=0.05')
      .to(items.map((i) => i.mask), { scaleX: 0, transformOrigin: 'left center', duration: dRev, stagger, ease: easeReveal }, '<');
    return tl;
  };

  const master = gsap.timeline({ defaults: { ease: 'none' } });
  master.addLabel('hero', 0)
    // about slides up over the hero
    .to(about, { yPercent: 0, y: 0, duration: 1 })
    .to(paraContents, { y: 0, duration: 0.7, stagger: 0.09, ease: 'power3.out' }, 0.5)
    .to(links, { y: 0, duration: 0.62, ease: 'power3.out' }, '-=0.65')
    .add(wipeIn(aboutWipe, 0.8, 0.8, 0.1))
    .to(aboutEnd, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power1.out' }, '-=0.8')
    .addLabel('about')
    .to({}, { duration: 0.6 })
    // horizontal: about content flies left, office bearers slides in from the right
    .addLabel('horizontal')
    .to(linksFill, { scaleX: 1, transformOrigin: 'left center', duration: 2.8, ease: 'power2.inOut' }, 'horizontal')
    .to(aboutWipe.map((w) => w.line), { x: '-200vw', duration: 4, stagger: { amount: 0.4 }, ease: 'power1.inOut' }, 'horizontal')
    .to(paraBlocks, { x: '-150vw', duration: 1.8, stagger: { amount: 0.2 }, ease: 'power2.in' }, 'horizontal')
    .to(links, { x: '-150vw', duration: 1.6, ease: 'power2.in' }, 'horizontal')
    .to(aboutEnd, { x: '-150vw', duration: 1.7, ease: 'power2.in' }, 'horizontal')
    .to(team, { xPercent: 0, duration: 3.08 }, 'horizontal+=1.5')
    // office bearers reveal
    .addLabel('teamReveal')
    .add(wipeIn(teamWipe, 0.55, 0.45, 0.05), 'teamReveal')
    .to(teamBottom, { x: 0, duration: 2.2, stagger: 0.15, ease: 'power2.out' }, 'teamReveal')
    .to(teamFades, { opacity: 1, duration: 1.5, stagger: 0.15, ease: 'power2.inOut' }, 'teamReveal')
    .addLabel('team')
    .to({}, { duration: 0.8 })
    // instagram rises
    .addLabel('instaIn')
    .set(insta, { autoAlpha: 1 }, 'instaIn')
    .to(insta, { yPercent: 0, duration: 2.6, ease: 'power2.out' }, 'instaIn')
    .to(instaLines, { yPercent: 0, duration: 1, stagger: 0.15, ease: 'power3.out' }, 'instaIn+=1.2')
    .to(instaItems, { x: 0, autoAlpha: 1, duration: 1.4, stagger: 0.08, ease: 'power3.out' }, 'instaIn+=1.3')
    .to(instaSide, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power2.out' }, 'instaIn+=1.6')
    .addLabel('insta')
    .to({}, { duration: 0.8 })
    // footer rises
    .addLabel('footerIn')
    .set(footer, { autoAlpha: 1 }, 'footerIn')
    .to(footer, { yPercent: 0, duration: 3.2, ease: 'power2.out' }, 'footerIn')
    .to('.logo', { autoAlpha: 0, duration: 0.15, ease: 'power2.out' }, 'footerIn+=0.7')
    .to(footMap, { scale: 1, yPercent: 0, duration: 2.6, ease: 'power1.inOut' }, 'footerIn+=0.2')
    .to(footLines, { yPercent: 0, autoAlpha: 1, duration: 1, stagger: 0.18, ease: 'power1.inOut' }, 'footerIn+=1.2')
    .to(footMeta, { x: 0, autoAlpha: 1, duration: 0.8, stagger: 0.06, ease: 'power1.inOut' }, 'footerIn+=1.6')
    .addLabel('contact');

  const st = ScrollTrigger.create({
    trigger: stage,
    start: 'top top',
    end: () => '+=' + innerHeight * 15,
    pin: true,
    scrub: 1.2,
    animation: master,
    invalidateOnRefresh: true,
    onUpdate: () => {
      // pause off-screen lava lamps for performance
      const ay = gsap.getProperty(about, 'yPercent');
      const tx = gsap.getProperty(team, 'xPercent');
      const fy = gsap.getProperty(footer, 'yPercent');
      hero.classList.toggle('paused', ay < 0.5 || fy < 0.5);
      reelPaused = ay < 0.5;
      if (heroVideo) { if (ay < 0.5 || fy < 0.5) heroVideo.pause(); else if (heroVideo.paused) heroVideo.play().catch(() => {}); }
      about.classList.toggle('paused', ay > 99.5 || tx < 0.5);
      const iy = gsap.getProperty(insta, 'yPercent');
      team.classList.toggle('paused', tx > 99.5 || iy < 0.5);
      insta.classList.toggle('paused', iy > 99.5 || fy < 0.5);
    },
  });

  // nav links jump to a point on the pinned timeline
  const LABELS = ['hero', 'about', 'team', 'contact', 'insta'];
  const goTo = (n) => {
    const lbl = LABELS[n] || 'hero';
    const p = master.labels[lbl] / master.duration();
    const y = st.start + (st.end - st.start) * p;
    lenis ? lenis.scrollTo(y, { duration: 1.6 }) : scrollTo({ top: y, behavior: 'smooth' });
  };
  $$('[data-goto]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); openMenu(false); goTo(+a.dataset.goto); }));
  const HASHES = { '#work': 0, '#top': 0, '#about': 1, '#team': 2, '#contact': 3, '#instagram': 4 };
  const jumpToHash = () => { if (location.hash in HASHES) goTo(HASHES[location.hash]); };
  if (location.hash in HASHES) { try { sessionStorage.setItem('ccs-intro-seen', '1'); } catch (e) {} }
  addEventListener('load', () => setTimeout(jumpToHash, 300));

  /* ======================================================
     INTRO — lava lamp, scrolling lists, mint wipe, cut-through zoom
     ====================================================== */
  const loader = $('.loader');
  let seen = false;
  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || innerWidth < 768;
  seen = location.hash in HASHES || isMobile; // skip intro on mobile or when opening a section link
  if (seen || reduce) { html.classList.remove('intro-pending'); loader.remove(); return; }

  html.classList.remove('intro-pending');
  html.classList.add('intro-running');
  lenis?.stop();
  scrollTo(0, 0);

  const leftEl = $('.loader__list--left'), rightEl = $('.loader__list--right');
  const fmt = (n) => `[${String(n).padStart(2, '0')}]`;
  leftEl.innerHTML = LEFT.map((t, i) => `<div class="li"><b>${fmt(LEFT.length - i)}</b><span>${t}</span></div>`).join('');
  rightEl.innerHTML = RIGHT.map((t, i) => `<div class="li"><span>${t}</span><b>${fmt(RIGHT.length - i)}</b></div>`).join('');
  const heading = $('.loader__heading');
  // A different consumer-rights or scam-safety tip on every visit.
  const TIPS = [["Never share your OTP", "with anyone, not even", "someone who says", "they're from your bank."], ["Banks never ask", "for your PIN, CVV", "or password by call,", "SMS or email."], ["There is no such", "thing as a", "“digital arrest”.", "Hang up and call 1930."], ["You scan a QR code", "to pay money,", "never to receive it."], ["Won a prize you", "never entered for?", "If you must pay to", "claim it, it's a scam."], ["Don't tap links in", "unknown messages about", "refunds, KYC updates", "or unpaid bills."], ["Always ask for a bill.", "It's your proof,", "and your right", "as a consumer."], ["No one may sell", "above the MRP", "printed on the pack."], ["Look for the ISI mark", "or BIS hallmark", "before you buy", "appliances or gold."], ["Tired of spam calls?", "Register for DND", "by calling or", "texting 1909."], ["Faulty product or", "poor service? You have", "the right to redressal.", "Call 1915 for help."], ["You have the right", "to be informed,", "to choose, and", "to be heard."]];
  let tipIdx = Math.floor(Math.random() * TIPS.length);
  try {
    const lastTip = +localStorage.getItem('ccs-last-tip');
    if (tipIdx === lastTip) tipIdx = (tipIdx + 1) % TIPS.length;
    localStorage.setItem('ccs-last-tip', tipIdx);
  } catch (e) {}
  heading.innerHTML = TIPS[tipIdx].map((l) => `<span class="wl">${l}</span>`).join('');
  const introWipe = prepWipe(heading);
  const proceed = $('.loader__proceed');
  const canvas = $('.loader__cut');
  const loaderBlobs = $$('.loader .blob, .loader .d-container');
  const blobsBox = $('.loader .blobs');

  CustomEase.create('travel', 'M0,0 C0.42,0 0.3,1 1,1');
  CustomEase.create('wfill', 'M0,0 C0.76,0 0.24,1 1,1');
  CustomEase.create('wrev', 'M0,0 C0.16,1 0.3,1 1,1');
  CustomEase.create('zoom', 'M0,0 C0.55,0 0.75,0.35 1,1');

  // cut-screen: pink sheet with the heading punched out, then zoom through a letter
  const cut = (() => {
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(devicePixelRatio || 1, 2);
    let W, H, lines = [], focal = { x: 0, y: 0 }, scale = 1;
    const measure = () => {
      W = innerWidth; H = innerHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      const cs = getComputedStyle(heading);
      lines = introWipe.map((w) => {
        const r = w.content.getBoundingClientRect();
        return { r, html: w.content };
      });
      return cs;
    };
    const drawText = (cs) => {
      ctx.save();
      ctx.globalCompositeOperation = 'destination-out';
      ctx.textBaseline = 'alphabetic';
      lines.forEach(({ r, html: el }) => {
        let x = r.left;
        const base = r.top + r.height * 0.8;
        // walk text and italic runs so the cut matches the DOM
        el.childNodes.forEach((node) => {
          const italic = node.nodeType === 1;
          const txt = (node.textContent || '').toUpperCase();
          ctx.font = italic ? `italic 300 ${cs.fontSize} ${getComputedStyle(node).fontFamily}` : `900 ${cs.fontSize} ${cs.fontFamily}`;
          if ('letterSpacing' in ctx) ctx.letterSpacing = cs.letterSpacing;
          ctx.fillText(txt, x, base);
          x += ctx.measureText(txt).width;
        });
      });
      ctx.restore();
    };
    let cs;
    const render = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.translate(focal.x, focal.y); ctx.scale(scale, scale); ctx.translate(-focal.x, -focal.y);
      ctx.fillStyle = '#1f45ff';
      const pad = 10;
      ctx.fillRect(-pad, -pad, W + pad * 2, H + pad * 2);
      drawText(cs);
    };
    const findFocal = () => {
      // find a transparent pixel (inside a letter) nearest the heading centre
      const hb = heading.getBoundingClientRect();
      const cx = hb.left + hb.width / 2, cy = hb.top + hb.height / 2;
      const img = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      const alpha = (x, y) => img[((Math.round(y * dpr) * canvas.width) + Math.round(x * dpr)) * 4 + 3];
      for (let rad = 0; rad < 300; rad += 2) {
        for (let a = 0; a < Math.PI * 2; a += 0.2) {
          const x = cx + Math.cos(a) * rad, y = cy + Math.sin(a) * rad;
          if (x < 0 || y < 0 || x >= W || y >= H) continue;
          // require a small solid-transparent neighbourhood
          if (alpha(x, y) === 0 && alpha(x + 1, y) === 0 && alpha(x - 1, y) === 0 && alpha(x, y + 1) === 0 && alpha(x, y - 1) === 0) return { x, y };
        }
      }
      return { x: cx, y: cy };
    };
    return {
      sync() { cs = measure(); scale = 1; focal = { x: W / 2, y: H / 2 }; render(); focal = findFocal(); render(); },
      setScale(s) { scale = s; render(); },
    };
  })();

  const tl = gsap.timeline();
  const requiresTap = false;
  const H = innerHeight;
  gsap.set([leftEl, rightEl], { y: H + 24 });
  const endY = (el) => -(el.offsetHeight - H * 0.55);

  tl.to(leftEl, { y: endY(leftEl), duration: 3.4, ease: 'travel' }, 0.2)
    .to(rightEl, { y: endY(rightEl), duration: 3.4, ease: 'travel' }, 0.25)
    .to($$('.li', leftEl), { opacity: 1, duration: 0.3, stagger: 0.024 }, 0.25)
    .to($$('.li', rightEl), { opacity: 1, duration: 0.3, stagger: 0.024 }, 0.32);

  // heading: mint wipe in, then reveal
  gsap.set(introWipe.map((w) => w.content), { autoAlpha: 0 });
  const fillEnd = 0.75 + 0.46 + 0.065 * (introWipe.length - 1);
  tl.to(introWipe.map((w) => w.mask), { scaleX: 1, transformOrigin: 'right center', duration: 0.46, stagger: 0.065, ease: 'wfill' }, 0.75)
    .set(introWipe.map((w) => w.content), { autoAlpha: 1 }, fillEnd + 0.05)
    .to(introWipe.map((w) => w.mask), { scaleX: 0, transformOrigin: 'left center', duration: 0.4, stagger: 0.065, ease: 'wrev' }, fillEnd + 0.05);
  const headingEnd = fillEnd + 0.05 + 0.4 + 0.065 * (introWipe.length - 1);

  const exit = requiresTap ? gsap.timeline({ paused: true }) : tl;
  const at = (t) => (requiresTap ? Math.max(0, t - 2.95) : t);

  tl.to([leftEl, rightEl], { autoAlpha: 0, duration: 0.95, ease: 'power2.out' }, requiresTap ? headingEnd + 0.4 : 2.65);
  exit.to(loaderBlobs, { autoAlpha: 0, duration: 0.62, ease: 'power2.inOut' }, at(2.95))
    .to(blobsBox, { '--vig': 0, duration: 0.62, ease: 'power2.inOut' }, at(2.95))
    .call(() => cut.sync(), null, at(3.6))
    .to(canvas, { opacity: 1, duration: 0.2 }, at(3.6))
    .set(heading, { autoAlpha: 0 }, at(3.8))
    .set(blobsBox, { autoAlpha: 0 }, at(3.8))
    .set([leftEl, rightEl, proceed], { autoAlpha: 0 }, at(3.8))
    .to({ p: 0 }, {
      p: 1, duration: 0.9, ease: 'zoom',
      onUpdate() { cut.setScale((innerWidth < 768 ? 800 : 1200) ** this.targets()[0].p); },
    }, at(4.15))
    .to(canvas, { opacity: 0, duration: 0.4, ease: 'power2.inOut' }, at(4.8))
    .call(finish, null, at(5.2));

  if (requiresTap) {
    tl.call(() => proceed.classList.add('show'), null, headingEnd + 0.4);
    const go = () => { proceed.classList.remove('show'); exit.play(); };
    proceed.addEventListener('click', go, { once: true });
  }

  // click / tap / key skips the intro; a failsafe always releases the page
  let done = false;
  const skip = () => { if (done) return; tl.progress(1); exit.progress(1); finish(); };
  loader.addEventListener('click', skip);
  addEventListener('keydown', skip, { once: true });
  setTimeout(skip, 9000);
  function finish() {
    if (done) return; done = true;
    try { sessionStorage.setItem('ccs-intro-seen', '1'); } catch (e) {}
    html.classList.remove('intro-running');
    tl.kill(); exit.kill();
    loader.remove();
    lenis?.start();
    ScrollTrigger.refresh();
    last = performance.now();
  }

  function fallbackLayout() {
    // no GSAP: stack the sections normally
    const s = document.querySelector('.stage');
    if (s) {
      s.style.display = 'block'; s.style.height = 'auto';
      // Ensure sections are visible
      $$('.stage > section, .stage > footer').forEach(el => {
        el.style.position = 'relative';
        el.style.height = 'auto';
        el.style.minHeight = '100vh';
      });
    }
  }
})();
