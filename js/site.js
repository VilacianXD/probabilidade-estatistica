/* Comportamento geral: fórmulas do texto, entradas por seção, sumário ativo, curva normal interativa, abas da inicial. */
(function () {
  const reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const M = window.MOTOR;

  /* fórmulas do texto ($...$ e $$...$$) */
  if (window.renderMathInElement) document.querySelectorAll('.texto, .titulo-aula, .intro, .como').forEach(e => window.renderMathInElement(e, {
    delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }], throwOnError: false, output: 'html',
  }));

  /* KaTeX quebra "0,05" em "0" "," "05"; junta de volta para leitores e inspetores verem um número só */
  const junta = raiz => raiz.querySelectorAll('.katex-html .mord').forEach(e => {
    if (!e.isConnected || e.children.length || !/^\d[\d/]*$/.test(e.textContent)) return;
    const v = e.previousElementSibling, u = v && v.previousElementSibling;
    if (v && u && v.textContent === ',' && /^[\d.]+$/.test(u.textContent)) { u.textContent += ',' + e.textContent; v.remove(); e.remove(); }
  });
  window.PE_JUNTA = junta;
  document.querySelectorAll('.texto, .titulo-aula, .intro, .como').forEach(junta);

  /* entradas: título, depois texto, depois figura, escalonados. O conteúdo é visível sem script;
     a animação dispara um pouco antes de a parte entrar na tela, para não piscar. */
  const alvos = [];
  document.querySelectorAll('.texto section').forEach(s => [...s.children].forEach((c, i) => { c.classList.add('revela'); c.style.animationDelay = Math.min(i, 5) * 75 + 'ms'; alvos.push(c); }));
  document.querySelectorAll('.revela').forEach(e => alvos.includes(e) || alvos.push(e));
  if ('IntersectionObserver' in window && !reduz) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('anima'); io.unobserve(e.target); } }), { rootMargin: '0px 0px 12% 0px' });
    alvos.forEach(a => io.observe(a));
  }

  /* sumário: recolhido no celular */
  const det = document.querySelector('.sumario details');
  if (det) { const mq = window.matchMedia('(min-width: 861px)'); const aj = () => { det.open = mq.matches; }; aj(); mq.addEventListener('change', aj); }

  /* sumário: marca a seção atual */
  const links = [...document.querySelectorAll('.sumario a')];
  if (links.length && 'IntersectionObserver' in window) {
    const io2 = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) links.forEach(a => a.classList.toggle('atual', a.getAttribute('href') === '#' + e.target.id));
    }), { rootMargin: '-30% 0px -60% 0px' });
    links.forEach(a => { const s = document.querySelector(a.getAttribute('href')); if (s) io2.observe(s); });
  }

  /* curva normal interativa: arraste z e veja a área e a célula da tabela do professor */
  document.querySelectorAll('[data-vivo=z]').forEach(box => {
    const W = 800, H = 300, x0 = 40, x1 = 760, base = 250, esc = 210;
    const X = z => x0 + (z + 4) / 8 * (x1 - x0), Z = x => (x - x0) / (x1 - x0) * 8 - 4;
    const phi = z => Math.exp(-z * z / 2);
    let z = 1.0, modo = 'entre0';
    const modos = { entre0: 'P(0 < Z < z)', menor: 'P(Z < z)', maior: 'P(Z > z)', central: 'P(−z < Z < z)' };
    box.innerHTML = `<h3>${box.dataset.titulo || 'Arraste z e leia a tabela'}</h3><p>${box.dataset.texto || 'A área azul é a probabilidade. O número vem da tabela do professor, que dá a área de 0 até z.'}</p>
      <div class="modos" role="group" aria-label="Qual probabilidade">${Object.keys(modos).map(k => `<button type="button" data-m="${k}" aria-pressed="${k === modo}">${modos[k]}</button>`).join('')}</div>
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Curva normal padrão com a área sombreada"><path class="area" fill="#e6dbc7" opacity=".9"/><path class="curva" fill="none" stroke="#e6dbc7" stroke-width="3"/><line class="eixo" x1="${x0}" x2="${x1}" y1="${base}" y2="${base}" stroke="#e6dbc7" stroke-width="2"/><g class="ticks"></g><line class="mz" y1="20" y2="${base}" stroke="#e6dbc7" stroke-width="3"/><text class="tz" y="16" fill="#e6dbc7" font-size="20" font-weight="600" text-anchor="middle"></text></svg>
      <label class="vh" for="zr-${box.id || 'v'}">Valor de z</label><input id="zr-${box.id || 'v'}" type="range" min="-3.5" max="3.5" step="0.01" value="1">
      <div class="leitura" aria-live="polite"></div>`;
    const svg = box.querySelector('svg'), rng = box.querySelector('input'), lei = box.querySelector('.leitura');
    let d = ''; for (let i = 0; i <= 160; i++) { const zz = -4 + i / 20; d += (i ? 'L' : 'M') + X(zz).toFixed(1) + ' ' + (base - esc * phi(zz)).toFixed(1); }
    box.querySelector('.curva').setAttribute('d', d);
    box.querySelector('.ticks').innerHTML = [-3, -2, -1, 0, 1, 2, 3].map(t => `<text x="${X(t)}" y="${base + 26}" fill="#e6dbc7" font-size="16" text-anchor="middle">${t}</text>`).join('');
    const faixa = (a, b) => { let p = `M${X(a).toFixed(1)} ${base}`; for (let zz = a; zz <= b + 1e-9; zz += 0.02) p += `L${X(zz).toFixed(1)} ${(base - esc * phi(zz)).toFixed(1)}`; return p + `L${X(b).toFixed(1)} ${base}Z`; };
    function draw() {
      const za = Math.abs(z), cell = M.zCell(za), A = window.ZTAB[cell[0]][cell[1]];
      let p, area, conta;
      if (modo === 'entre0') { area = z >= 0 ? faixa(0, z) : faixa(z, 0); p = A; conta = `área da tabela = ${M.fmt(A, 4)}`; }
      if (modo === 'menor') { area = faixa(-4, z); p = z >= 0 ? 0.5 + A : 0.5 - A; conta = `${z >= 0 ? '0,5 + ' : '0,5 − '}${M.fmt(A, 4)}`; }
      if (modo === 'maior') { area = faixa(z, 4); p = z >= 0 ? 0.5 - A : 0.5 + A; conta = `${z >= 0 ? '0,5 − ' : '0,5 + '}${M.fmt(A, 4)}`; }
      if (modo === 'central') { area = faixa(-za, za); p = 2 * A; conta = `2 × ${M.fmt(A, 4)}`; }
      box.querySelector('.area').setAttribute('d', area);
      const mx = X(z); box.querySelector('.mz').setAttribute('x1', mx); box.querySelector('.mz').setAttribute('x2', mx);
      const t = box.querySelector('.tz'); t.setAttribute('x', Math.min(Math.max(mx, 60), 740)); t.textContent = 'z = ' + M.fmt(z, 2);
      lei.innerHTML = `<span>Linha <strong>${M.fmt(cell[0] / 10, 1)}</strong></span><span>Coluna <strong>${M.fmt(cell[1] / 100, 2)}</strong></span><span>Tabela <strong>${M.fmt(A, 4)}</strong></span><span>${modos[modo]} = ${conta} <strong>${M.fmt(p, 4)}</strong></span>`;
      rng.value = z;
    }
    rng.addEventListener('input', () => { z = +rng.value; draw(); });
    box.querySelectorAll('[data-m]').forEach(b => b.addEventListener('click', () => { modo = b.dataset.m; box.querySelectorAll('[data-m]').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); }));
    let arr = false;
    const mover = e => { const r = svg.getBoundingClientRect(); z = Math.max(-3.5, Math.min(3.5, Math.round(Z((e.clientX - r.left) / r.width * W) * 100) / 100)); draw(); };
    svg.addEventListener('pointerdown', e => { arr = true; svg.setPointerCapture(e.pointerId); mover(e); });
    svg.addEventListener('pointermove', e => { if (arr) mover(e); });
    svg.addEventListener('pointerup', () => { arr = false; });
    draw();
  });

  /* inicial: abas dos bimestres e progresso */
  const dias = document.querySelectorAll('.dia');
  dias.forEach(b => b.addEventListener('click', () => {
    dias.forEach(x => x.setAttribute('aria-selected', x === b));
    document.querySelectorAll('.faixas').forEach(f => { f.hidden = f.id !== b.getAttribute('aria-controls'); });
  }));
  if (location.hash === '#bim2' || location.hash === '#bim1') { const b = document.querySelector(`.dia[data-bim="${location.hash.slice(4)}"]`); if (b) b.click(); }
  window.addEventListener('hashchange', () => { const b = document.querySelector(`.dia[data-bim="${location.hash.slice(4)}"]`); if (b) b.click(); });
  if (M && document.querySelector('[data-prog]')) {
    let prog = {}; try { prog = JSON.parse(localStorage.getItem('pe.progresso.v2') || '{}'); } catch (e) { }
    document.querySelectorAll('[data-prog]').forEach(s => {
      const qs = M.QS.filter(q => q.aula === s.dataset.prog);
      if (!qs.length) return;
      let tot = 0, ok = 0;
      qs.forEach(q => { const nv = q.versoes ? q.versoes.length : 3; for (let v = 0; v < nv; v++) q.itens.forEach(it => { tot++; if (prog[q.id + '|' + v + '|' + (it.rot || '')] === 'ok') ok++; }); });
      s.textContent = `${qs.length} questões · ${ok} de ${tot} itens certos`;
    });
  }
})();
