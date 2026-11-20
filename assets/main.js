(() => {
  const doc = document.documentElement;
  doc.classList.add('js');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  /* ---------- Loader (home, first visit per session) ---------- */
  const loader = $('.loader');
  const startHero = () => {
    const hero = $('.hero');
    if (hero) hero.classList.add('is-in');
    $$('.hero .split, .phero .split, .phero [data-reveal], .phero .line-draw, .ohero .split, .ohero [data-reveal], .ohero .route').forEach(el => el.classList.add('is-in'));
  };
  if (loader) {
    let seen = false;
    try { seen = sessionStorage.getItem('sowa-loaded') === '1'; } catch (e) {}
    if (seen || reduce) {
      loader.remove();
      requestAnimationFrame(startHero);
    } else {
      try { sessionStorage.setItem('sowa-loaded', '1'); } catch (e) {}
      window.addEventListener('load', () => {
        setTimeout(() => {
          loader.classList.add('is-done');
          setTimeout(startHero, 450);
          setTimeout(() => loader.remove(), 1300);
        }, 1500);
      });
      // safety
      setTimeout(() => { if (document.body.contains(loader)) { loader.classList.add('is-done'); startHero(); } }, 4500);
    }
  } else {
    requestAnimationFrame(startHero);
  }

  /* ---------- Page transition curtain ---------- */
  const curtain = $('.curtain');
  if (curtain) {
    let fromNav = false;
    try { fromNav = sessionStorage.getItem('sowa-nav') === '1'; sessionStorage.removeItem('sowa-nav'); } catch (e) {}
    if (fromNav && !reduce) {
      curtain.classList.add('is-leaving');
      requestAnimationFrame(() => requestAnimationFrame(() => {
        curtain.classList.remove('is-leaving');
        curtain.classList.add('is-out');
      }));
    }
    document.addEventListener('click', e => {
      const a = e.target.closest('a');
      if (!a || reduce) return;
      const href = a.getAttribute('href');
      if (!href || href.startsWith('#') || a.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || /\.(pdf|jpe?g|png)$/i.test(url.pathname)) return;
      if (url.pathname === location.pathname && url.hash) return;
      e.preventDefault();
      try { sessionStorage.setItem('sowa-nav', '1'); } catch (e) {}
      curtain.classList.remove('is-out');
      curtain.classList.add('is-in');
      setTimeout(() => { location.href = url.href; }, 560);
    });
    window.addEventListener('pageshow', ev => { if (ev.persisted) curtain.classList.remove('is-in'); });
  }

  /* ---------- Split text ---------- */
  $$('.split').forEach(el => {
    const base = parseFloat(el.dataset.delay || 0);
    const step = parseFloat(el.dataset.step || 0.06);
    let i = 0;
    const walk = node => {
      [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          [...n.textContent].forEach(c => {
            if (c.trim() === '') { frag.appendChild(document.createTextNode(c)); return; }
            const s = document.createElement('span');
            s.className = 'ch';
            s.textContent = c;
            s.style.transitionDelay = (base + i++ * step).toFixed(2) + 's';
            frag.appendChild(s);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
      });
    };
    walk(el);
  });

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.classList.add('is-in');
        io.unobserve(en.target);
        if (en.target.hasAttribute('data-count')) countUp(en.target);
      }
    });
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.05 });
  $$('[data-reveal],[data-mask],.split:not(.hero .split),.sanpo,.tl-item,.highlight,[data-count],.line-draw,[data-io]').forEach(el => io.observe(el));

  // stagger children
  $$('[data-stagger]').forEach(group => {
    const step = parseFloat(group.dataset.stagger) || 0.1;
    [...group.children].forEach((c, i) => {
      if (!c.hasAttribute('data-reveal')) c.setAttribute('data-reveal', '');
      c.style.setProperty('--d', (i * step).toFixed(2) + 's');
      io.observe(c);
    });
  });

  /* ---------- Count up ---------- */
  function countUp(el) {
    const target = parseFloat(el.dataset.count);
    if (reduce) { el.textContent = target; return; }
    const dur = 1800; const t0 = performance.now();
    const tick = now => {
      const p = Math.min(1, (now - t0) / dur);
      const e = 1 - Math.pow(1 - p, 4);
      el.textContent = Math.round(target * e);
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /* ---------- Header / progress / parallax ---------- */
  const header = $('.header');
  const progress = $('.progress');
  const totop = $('.totop');
  const ring = totop && $('circle', totop);
  const parallax = $$('[data-parallax]');
  const tlBars = $$('.timeline');
  let lastY = 0; let ticking = false;
  const onScroll = () => {
    const y = window.scrollY;
    const h = document.documentElement.scrollHeight - innerHeight;
    const p = h > 0 ? y / h : 0;
    if (header) {
      header.classList.toggle('is-scrolled', y > 40);
      header.classList.toggle('is-hidden', y > 600 && y > lastY && !document.body.classList.contains('menu-open'));
    }
    if (progress) progress.style.transform = `scaleX(${p})`;
    if (totop) { totop.classList.toggle('is-show', y > 600); if (ring) ring.style.strokeDashoffset = 163 - 163 * p; }
    if (!reduce) {
      parallax.forEach(el => {
        const r = el.parentElement.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) return;
        const speed = parseFloat(el.dataset.parallax) || 0.15;
        const off = (r.top + r.height / 2 - innerHeight / 2) * -speed;
        el.style.transform = `translate3d(0, ${off.toFixed(1)}px, 0)`;
      });
    }
    tlBars.forEach(tl => {
      const bar = $('.timeline__bar', tl); if (!bar) return;
      const r = tl.getBoundingClientRect();
      const prog = Math.min(1, Math.max(0, (innerHeight * 0.65 - r.top) / r.height));
      bar.style.height = (prog * (r.height - 16)) + 'px';
    });
    lastY = y; ticking = false;
  };
  window.addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();
  if (totop) totop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));

  /* ---------- Mobile menu ---------- */
  const burger = $('.burger');
  if (burger) {
    burger.addEventListener('click', () => {
      const open = document.body.classList.toggle('menu-open');
      burger.setAttribute('aria-expanded', open);
      $$('.drawer ul a').forEach((a, i) => { a.style.transitionDelay = open ? (0.25 + i * 0.04) + 's' : '0s'; });
    });
    $$('.drawer a').forEach(a => a.addEventListener('click', () => document.body.classList.remove('menu-open')));
  }

  /* ---------- Tabs ---------- */
  $$('[data-tabs]').forEach(tabs => {
    const btns = $$('.tabs__btn', tabs);
    const ink = $('.tabs__ink', tabs);
    const panels = btns.map(b => document.getElementById(b.getAttribute('aria-controls')));
    const select = (i, focus) => {
      btns.forEach((b, j) => { b.setAttribute('aria-selected', i === j); b.tabIndex = i === j ? 0 : -1; panels[j].hidden = i !== j; });
      if (ink) { ink.style.left = btns[i].offsetLeft + 'px'; ink.style.width = btns[i].offsetWidth + 'px'; }
      if (focus) btns[i].focus();
    };
    btns.forEach((b, i) => {
      b.addEventListener('click', () => select(i));
      b.addEventListener('keydown', e => {
        if (e.key === 'ArrowRight') select((i + 1) % btns.length, true);
        if (e.key === 'ArrowLeft') select((i - 1 + btns.length) % btns.length, true);
      });
    });
    const hashIdx = panels.findIndex(p => '#' + p.id === location.hash);
    select(hashIdx >= 0 ? hashIdx : 0);
    window.addEventListener('resize', () => select(btns.findIndex(b => b.getAttribute('aria-selected') === 'true')));
  });

  /* ---------- Lightbox ---------- */
  const lb = document.createElement('div');
  lb.className = 'lightbox'; lb.innerHTML = '<img alt="">';
  document.body.appendChild(lb);
  $$('[data-lightbox]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    $('img', lb).src = a.href;
    lb.classList.add('is-open');
  }));
  lb.addEventListener('click', () => lb.classList.remove('is-open'));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { lb.classList.remove('is-open'); document.body.classList.remove('menu-open'); } });

  /* ---------- Cursor ---------- */
  if (!reduce && matchMedia('(hover: hover) and (min-width: 901px)').matches) {
    const c = document.createElement('div'); c.className = 'cursor'; document.body.appendChild(c);
    let x = 0, y = 0, cx = 0, cy = 0;
    window.addEventListener('mousemove', e => { x = e.clientX; y = e.clientY; c.classList.add('is-active'); });
    document.addEventListener('mouseleave', () => c.classList.remove('is-active'));
    const loop = () => { cx += (x - cx) * 0.18; cy += (y - cy) * 0.18; c.style.transform = `translate(${cx}px, ${cy}px)`; requestAnimationFrame(loop); };
    loop();
    document.addEventListener('mouseover', e => c.classList.toggle('is-hover', !!e.target.closest('a,button,summary')));
  }

  /* ---------- Magnetic buttons ---------- */
  if (!reduce && matchMedia('(hover: hover)').matches) {
    $$('.btn, .lcard__arrow').forEach(b => {
      b.addEventListener('mousemove', e => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.12}px, ${(e.clientY - r.top - r.height / 2) * 0.2}px)`;
      });
      b.addEventListener('mouseleave', () => { b.style.transform = ''; });
    });
  }
})();
