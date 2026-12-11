// Plays a captured #launch screen of the real app: messages arrive in order, the ask is answered, then it loops.
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const articles = [...document.querySelectorAll('article')];
  const find = (test) => articles.find((a) => test(a.textContent));
  const list = articles[0].parentElement;
  const rowOf = (el) => { let n = el; while (n.parentElement && n.parentElement !== list) n = n.parentElement; return n; };
  for (const el of [...list.querySelectorAll('*')]) {
    if (el.children.length === 0 && el.textContent.trim() === 'New messages') rowOf(el).remove();
  }
  const rows = {
    ask: rowOf(find((t) => t.includes('Friday'))),
    on: rowOf(find((t) => t.includes('On it'))),
    cards: rowOf(find((t) => t.includes('Pricing cards'))),
    asked: rowOf(find((t) => t.includes('Needs you'))),
    reply: rowOf(find((t) => t.includes('tests pass') && !t.includes('Needs you'))),
    check: rowOf(find((t) => t.includes('nothing to fix'))),
    live: rowOf(find((t) => t.includes('Live on'))),
  };
  // A shared page's card shows the page itself, small and live, in place of the app's file icon.
  const plan = (name, price, lifted) => `<div style="flex:1;border-radius:7px;padding:9px 8px;background:${lifted ? '#1d2b28' : '#202020'};box-shadow:0 0 0 1px ${lifted ? 'rgb(45 212 191/.45)' : 'rgb(255 255 255/.07)'};transform:translateY(${lifted ? '-6px' : '0'})"><div style="font-size:8px;color:#a3a3a3">${name}</div><div style="margin-top:3px;font-size:15px;font-weight:600;color:#ededeb">${price}</div>${'<div style="margin-top:5px;height:3px;border-radius:2px;background:rgb(255 255 255/.12)"></div>'.repeat(3)}<div style="margin-top:8px;height:13px;border-radius:4px;background:${lifted ? '#2dd4bf' : 'rgb(255 255 255/.1)'}"></div></div>`;
  const pricingPage = (withHeading) => `<div style="padding:${withHeading ? '14px 16px 16px' : '20px 16px 14px'};background:#151515;font-family:inherit">${withHeading ? '<div style="text-align:center;font-size:13px;font-weight:600;color:#ededeb">Simple pricing</div><div style="margin:3px auto 14px;width:46%;height:3px;border-radius:2px;background:rgb(255 255 255/.12)"></div>' : ''}<div style="display:flex;gap:8px;align-items:flex-start">${plan('Starter', '$0')}${plan('Team', '$24', true)}${plan('Scale', '$79')}</div></div>`;
  for (const card of document.querySelectorAll('[data-slot="artifact-card"]')) {
    const title = card.textContent;
    const live = title.includes('Pricing page');
    const icon = card.firstElementChild;
    const thumb = document.createElement('span');
    thumb.style.cssText = 'display:block;overflow:hidden;border-radius:8px;box-shadow:0 0 0 1px rgb(255 255 255/.06)';
    const bar = live ? '<div style="display:flex;align-items:center;gap:6px;padding:5px 8px;background:#1b1b1b;font-size:9px;color:#8a8a8a"><span style="width:6px;height:6px;border-radius:50%;background:#34d399"></span>acme.com/pricing<span style="margin-left:auto;color:#34d399">Live</span></div>' : '';
    thumb.innerHTML = bar + pricingPage(live);
    icon.replaceWith(thumb);
    card.style.cssText = 'display:grid;gap:8px;max-width:340px;padding:8px 8px 10px;align-items:stretch';
    card.lastElementChild.style.paddingInline = '4px';
  }
  const order = ['ask', 'on', 'cards', 'asked', 'reply', 'check', 'live'];
  for (const key of order) list.appendChild(rows[key]);
  // the ask's row is answered in the capture; the scene shows it open first, from the moment before the answer
  const answered = rows.asked;
  const holder = document.createElement('div');
  holder.innerHTML = OPEN_ASK;
  const openAsk = answered.matches('article') ? holder.firstElementChild : (() => { const row = answered.cloneNode(true); row.querySelector('article').replaceWith(holder.firstElementChild); return row; })();
  const swap = (from, to) => { if (from.isConnected) from.replaceWith(to); rows.asked = to; };
  const scroller = (() => { let n = list; while (n && n !== document.body) { const s = getComputedStyle(n).overflowY; if (s === 'auto' || s === 'scroll') return n; n = n.parentElement; } return document.scrollingElement; })();
  const toBottom = () => scroller.scrollTo({ top: scroller.scrollHeight, behavior: still ? 'auto' : 'smooth' });
  if (still) { toBottom(); return; }
  rows.asked = answered;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const show = (row) => { row.style.display = ''; row.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.2,.7,.2,1)' }); toBottom(); };
  (async function loop() {
    for (;;) {
      list.style.opacity = '1';
      swap(answered, openAsk);
      const opening = ['ask', 'on', 'cards'];
      for (const key of order) rows[key].style.display = opening.includes(key) ? '' : 'none';
      list.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 500 });
      toBottom();
      await wait(1600); show(rows.asked);
      await wait(2200);
      const button = [...openAsk.querySelectorAll('button')].find((b) => b.textContent.trim() === 'Ship it');
      button.animate([{ transform: 'scale(1)' }, { transform: 'scale(.94)' }, { transform: 'scale(1)' }], { duration: 260 });
      button.style.background = 'var(--cf-link)'; button.style.color = '#06201d';
      await wait(420);
      button.style.background = ''; button.style.color = '';
      answered.style.display = '';
      swap(openAsk, answered);
      answered.animate([{ opacity: .4 }, { opacity: 1 }], { duration: 300 });
      await wait(350); show(rows.reply);
      await wait(1800); show(rows.check);
      await wait(1600); show(rows.live);
      await wait(5200);
      await list.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: 'forwards' }).finished;
      list.getAnimations().forEach((a) => a.cancel());
    }
  })();
})();
