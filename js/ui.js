/* Interface dos exercícios: monta os cartões nas áreas .pratica[data-secao] da página. */
(function () {
  const M = window.MOTOR, F = window.FORMULAS;
  const CHAVE = 'pe.progresso.v2';
  const tpl = document.createElement('template');
  const K = (t, disp) => {
    let h; try { h = window.katex.renderToString(t, { throwOnError: false, displayMode: !!disp, output: 'html' }); } catch (e) { return t; }
    if (!/\{,\}|,/.test(t)) return h;
    tpl.innerHTML = h; // junta "0" "," "05" num número só
    tpl.content.querySelectorAll('.katex-html .mord').forEach(e => {
      if (!e.isConnected || e.children.length || !/^\d[\d/]*$/.test(e.textContent)) return;
      const v = e.previousElementSibling, w = v && v.previousElementSibling;
      if (v && w && v.textContent === ',' && /^[\d.]+$/.test(w.textContent)) { w.textContent += ',' + e.textContent; v.remove(); e.remove(); }
    });
    return tpl.innerHTML;
  };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const embaralha = a => { const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const reduz = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // texto com $...$ vira KaTeX
  const rico = s => esc(String(s).replace(/\\\$/g, '\u0001').replace(/(R|US)\$/g, '$1\u0001')).replace(/\$([^$]+)\$/g, (m, t) => K(t.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'))).replace(/\u0001/g, '$');

  /* ---------- progresso ---------- */
  let PROG = {};
  try { PROG = JSON.parse(localStorage.getItem(CHAVE) || '{}'); } catch (e) { PROG = {}; }
  const salvar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(PROG)); } catch (e) { } };
  const pk = (q, vi, it) => q.id + '|' + vi + '|' + it;
  function estadoVersao(q, vi) {
    const r = q.itens.map(it => PROG[pk(q, vi, it.rot || '')]);
    if (r.some(x => x === 'erro')) return 'erro';
    if (r.every(x => x === 'ok')) return 'ok';
    return r.some(Boolean) ? 'parcial' : '';
  }
  window.PE_PROGRESSO = () => PROG;

  /* ---------- arrastar (mouse e toque) ---------- */
  let arrasto = null;
  document.addEventListener('pointermove', e => {
    if (!arrasto) return;
    const dx = e.clientX - arrasto.x0, dy = e.clientY - arrasto.y0;
    if (!arrasto.vivo && Math.hypot(dx, dy) > 6) {
      arrasto.vivo = true;
      arrasto.fantasma = arrasto.chip.cloneNode(true);
      arrasto.fantasma.classList.add('fantasma');
      document.body.appendChild(arrasto.fantasma);
    }
    if (arrasto.vivo) {
      arrasto.fantasma.style.transform = `translate(${e.clientX + 8}px, ${e.clientY + 8}px)`;
      const alvo = document.elementFromPoint(e.clientX, e.clientY);
      document.querySelectorAll('.slot.sobre').forEach(s => s.classList.remove('sobre'));
      const s = alvo && alvo.closest('.slot'); if (s) s.classList.add('sobre');
    }
  });
  document.addEventListener('pointerup', e => {
    if (!arrasto) return;
    const a = arrasto; arrasto = null;
    if (a.vivo) {
      a.fantasma.remove();
      document.querySelectorAll('.slot.sobre').forEach(s => s.classList.remove('sobre'));
      const alvo = document.elementFromPoint(e.clientX, e.clientY);
      const s = alvo && alvo.closest('.slot');
      if (s && s.closest('.ex') === a.chip.closest('.ex')) s.dispatchEvent(new CustomEvent('solta', { detail: a.chip.dataset.id }));
      a.chip.dataset.arrastou = '1';
    }
  });
  document.addEventListener('pointercancel', () => { if (arrasto && arrasto.fantasma) arrasto.fantasma.remove(); arrasto = null; });

  /* ---------- cartão de questão ---------- */
  function cartao(q) {
    const art = el('article', 'ex'); art.id = 'ex-' + q.id;
    const st = { vi: 0, ii: 0, itens: {} };
    const titulo = q.lista ? `${q.lista} · questão ${q.num}` : (q.titulo || 'Exercício');
    art.innerHTML = `<header class="ex-cab"><h4>${esc(titulo)}</h4><div class="vers" role="group" aria-label="Versões"></div></header><div class="ex-corpo"></div>`;
    const vers = art.querySelector('.vers'), corpo = art.querySelector('.ex-corpo');
    const nv = q.versoes ? q.versoes.length : (q.itens[0].versoes ? q.itens[0].versoes.length : 1);
    for (let i = 0; i < nv; i++) {
      const b = el('button', 'vbtn', 'V' + (i + 1)); b.type = 'button';
      b.setAttribute('aria-label', 'Versão ' + (i + 1) + (i === 0 ? ' (original da lista)' : ''));
      b.onclick = () => { st.vi = i; st.ii = 0; st.itens = {}; desenhar(); };
      vers.appendChild(b);
    }
    function marcar() {
      [...vers.children].forEach((b, i) => { b.setAttribute('aria-pressed', i === st.vi); b.dataset.estado = estadoVersao(q, i); });
      art.querySelectorAll('.itab').forEach((b, i) => { b.dataset.estado = PROG[pk(q, st.vi, q.itens[i].rot || '')] || ''; });
    }
    function desenhar() {
      corpo.innerHTML = '';
      const P0 = Object.assign({}, q.versoes ? q.versoes[st.vi] : {});
      if (q.enun) { const en = el('div', 'ex-enun', rico(M.preencher(q.enun, P0))); en.setAttribute('data-ui', ''); corpo.appendChild(en); }
      if (q.tabela) corpo.appendChild(el('div', 'ex-tab', q.tabela(P0, M)));
      if (q.itens.length > 1) {
        const tabs = el('div', 'itabs'); tabs.setAttribute('role', 'tablist');
        q.itens.forEach((it, i) => {
          const b = el('button', 'itab', esc(it.rot || String(i + 1)) + '.'); b.type = 'button'; b.setAttribute('role', 'tab');
          b.setAttribute('aria-selected', i === st.ii); b.setAttribute('aria-label', 'Item ' + (it.rot || i + 1));
          b.onclick = () => { st.ii = i; desenhar(); };
          tabs.appendChild(b);
        });
        corpo.appendChild(tabs);
      }
      const it = q.itens[st.ii];
      const chave = st.vi + '|' + st.ii;
      const { P, spec } = M.montarItem(q, it, st.vi);
      if (spec.conceito) corpo.appendChild(conceito(q, it, P, spec, st, marcar));
      else corpo.appendChild(calculo(q, it, P, spec, st.itens[chave] || (st.itens[chave] = { esc: [], fase: 'montando' }), st, marcar));
      marcar();
    }
    art._desenhar = desenhar;
    desenhar();
    return art;
  }

  /* ---------- questão de conceito ---------- */
  function conceito(q, it, P, spec, st, marcar) {
    const box = el('div', 'conc'); box.setAttribute('data-ui', '');
    const txt = M.preencher(it.txt || '', P) + (spec.enun ? (it.txt ? ' ' : '') + spec.enun : '');
    if (txt.trim()) box.appendChild(el('p', 'conc-enun', rico(txt)));
    const lista = el('div', 'alts'); lista.setAttribute('role', 'group'); lista.setAttribute('aria-label', 'Alternativas');
    const alts = embaralha(spec.alts.map(a => Array.isArray(a) ? { t: a[0], ok: a[1], pq: a[2] } : a));
    const fb = el('div', 'fb'); fb.setAttribute('aria-live', 'polite');
    alts.forEach((a, i) => {
      const b = el('button', 'alt', `<span class="letra">${'ABCDEFG'[i]}</span><span class="atx">${rico(a.t)}</span>`); b.type = 'button';
      b.onclick = () => {
        if (box.dataset.feito) return;
        box.dataset.feito = '1';
        const certo = a.ok;
        PROG[pk(q, st.vi, it.rot || '')] = certo ? 'ok' : 'erro'; salvar(); marcar();
        lista.querySelectorAll('.alt').forEach((bb, j) => {
          bb.disabled = true;
          if (alts[j].ok) bb.classList.add('certa'); else if (j === i) bb.classList.add('errada');
          if (alts[j].pq) bb.appendChild(el('span', 'pq', rico(alts[j].pq)));
        });
        fb.className = 'fb ' + (certo ? 'fb-ok' : 'fb-erro');
        fb.innerHTML = `<strong>${certo ? 'Certo.' : 'Ainda não.'}</strong> ${certo ? 'Leia o porquê de cada alternativa.' : 'A alternativa certa está marcada; cada uma traz o porquê.'}`;
        fb.appendChild(refazer(box));
      };
      lista.appendChild(b);
    });
    box.appendChild(lista); box.appendChild(fb);
    return box;
  }
  function refazer(box) {
    const b = el('button', 'btn-sec', 'Fazer de novo'); b.type = 'button';
    b.onclick = () => { const art = box.closest('.ex'); const ii = art._desenhar; ii && ii(); };
    return b;
  }

  /* ---------- questão de cálculo ---------- */
  function calculo(q, it, P, spec, S, st, marcar) {
    const ws = el('div', 'ws');
    const colD = el('div', 'ws-dados'), colE = el('div', 'ws-etapas'), colC = el('div', 'ws-conta'), colF = el('div', 'ws-fb');
    [colD, colE, colC, colF].forEach(c => c.setAttribute('data-ui', ''));
    ws.append(colD, colE, colC, colF);
    let selecionado = null; // chip escolhido por toque/clique

    // valores e rótulos dos dados
    const dados = Object.keys(q.chips || {}).map(k => ({ id: k, v: P[k], txt: M.preencher(q.chips[k].replace(/#p/g, '{' + k + '%}').replace(/#/g, '{' + k + '}'), P) }));
    (it.chips ? Object.keys(it.chips) : []).forEach(k => dados.push({ id: k, v: P[k], txt: M.preencher(it.chips[k].replace(/#p/g, '{' + k + '%}').replace(/#/g, '{' + k + '}'), P) }));

    // roda só com as escolhas do aluno (sem completar com as certas)
    function rodarAluno() {
      const vals = Object.assign({}, P), log = [];
      for (let i = 0; i < spec.etapas.length; i++) {
        const ch = S.esc[i]; if (!ch || ch.parcial) return { vals, log, ate: i };
        const r = M.rodar({ etapas: spec.etapas.slice(0, i + 1), fim: spec.fim }, P, S.esc.slice(0, i + 1));
        if (r.incompleto != null) return { vals, log, ate: i };
        Object.assign(vals, r.vals); log.push(r.log[i]);
      }
      return { vals, log, ate: spec.etapas.length, final: M.fmtFim(spec.fim, vals) };
    }

    function render() {
      const A = rodarAluno();
      /* coluna dos dados */
      colD.innerHTML = '';
      if (it.txt) colD.appendChild(el('p', 'item-txt', `<strong>${esc(it.rot ? it.rot + '.' : '')}</strong> ${rico(M.preencher(it.txt, P))}`));
      colD.appendChild(el('h5', 'ws-tit', 'Dados do enunciado'));
      const cx = el('div', 'chips');
      const chipsRes = A.log.filter(l => l.et.out && l.et.rot).map(l => ({ id: l.et.out, v: l.r, txt: null, tex: l.et.rot + '=' + M.tex(l.r, l.et.t === 'tz' ? 4 : l.et.casas), res: true }));
      if (A.log.some(l => l.et.t === 'f' && l.r && typeof l.r === 'object' && !Array.isArray(l.r))) {
        const l = A.log.find(l => l.et.t === 'f' && l.r && typeof l.r === 'object' && !Array.isArray(l.r));
        const nomes = { sx: '\\sum x', sy: '\\sum y', sxy: '\\sum xy', sxx: '\\sum x^2', syy: '\\sum y^2', n: 'n' };
        Object.keys(l.r).forEach(k => chipsRes.push({ id: k, v: l.r[k], tex: nomes[k] + '=' + M.tex(l.r[k]), res: true }));
      }
      [...dados, ...chipsRes].forEach(d => {
        const b = el('button', 'chip' + (d.res ? ' res' : ''), d.tex ? K(d.tex) : rico(d.txt)); b.type = 'button';
        b.dataset.id = d.id; b.setAttribute('aria-pressed', selecionado === d.id);
        if (S.fase !== 'montando') b.disabled = true;
        b.addEventListener('pointerdown', e => { if (b.disabled || e.button > 0) return; arrasto = { chip: b, x0: e.clientX, y0: e.clientY, vivo: false }; });
        b.addEventListener('click', () => {
          if (b.dataset.arrastou) { delete b.dataset.arrastou; return; }
          selecionado = selecionado === d.id ? null : d.id; render();
        });
        cx.appendChild(b);
      });
      colD.appendChild(cx);
      if (S.fase === 'montando') colD.appendChild(el('p', 'dica', selecionado ? 'Agora toque na variável que recebe esse dado.' : 'Arraste um dado até a variável, ou toque no dado e depois na variável.'));

      /* coluna das etapas */
      colE.innerHTML = '';
      colE.appendChild(el('h5', 'ws-tit', 'Monte a resolução'));
      const ol = el('ol', 'etapas');
      spec.etapas.forEach((et, i) => {
        const li = el('li', 'etapa');
        const feita = i < A.ate, ativa = i === A.ate && S.fase === 'montando';
        li.dataset.estado = feita ? 'feita' : ativa ? 'ativa' : 'futura';
        const cab = el('button', 'etapa-cab', `<span>${rico(et.pede)}</span>`); cab.type = 'button';
        if (feita && S.fase !== 'feito') { cab.title = 'Refazer a partir desta etapa'; cab.onclick = () => { S.esc = S.esc.slice(0, i); selecionado = null; render(); }; }
        else cab.disabled = !ativa;
        if (feita) cab.appendChild(el('span', 'etapa-res', resumo(A.log[i])));
        li.appendChild(cab);
        if (ativa) li.appendChild(corpoEtapa(et, i, A));
        ol.appendChild(li);
      });
      colE.appendChild(ol);

      /* coluna da conta */
      colC.innerHTML = ''; colF.innerHTML = '';
      colC.appendChild(el('h5', 'ws-tit', 'A conta'));
      const conta = el('div', 'conta');
      if (!A.log.length) conta.appendChild(el('p', 'vazio', 'A conta se monta aqui, etapa por etapa, com os valores que você escolher.'));
      A.log.forEach((l, i) => { const ln = el('div', 'linha', linhaConta(l)); if (i === A.log.length - 1 && S.novo) { ln.classList.add('entra'); S.novo = false; } conta.appendChild(ln); });
      // esqueleto das etapas que faltam: mostra a forma da conta antes de ela existir
      spec.etapas.slice(A.log.length).forEach((et, k) => {
        const nome = et.rot || (et.t === 'f' && et.out === 'dec' ? '\\text{decisão}' : et.t === 'f' && et.out === 'conc' ? '\\text{conclusão}' : '');
        const ln = el('div', 'linha pend' + (k === 0 && S.fase === 'montando' ? ' proxima' : ''), (nome ? K(nome + '=\\,?') : '') + `<span class="pend-txt">${rico(et.pede)}</span>`);
        conta.appendChild(ln);
      });
      colC.appendChild(conta);
      if (A.ate === spec.etapas.length) {
        if (S.fase === 'montando') { S.fase = 'escolher'; S.meu = A.final; }
        const r = el('div', 'resultado' + (S.fase === 'escolher' && !S.anim ? ' surge' : ''), `<span>Resultado da sua montagem</span><strong>${esc(S.meu)}</strong>`);
        S.anim = true;
        colC.appendChild(r);
        colC.appendChild(alternativas(A));
      }
    }

    function resumo(l) {
      if (l.et.t === 'f') { const fo = F[l.ch.op]; return K(fo.res ? fo.res : '') + (l.et.out && typeof l.r !== 'object' ? ' ' + K('=' + M.tex(l.r, l.et.casas)) : ''); }
      if (l.et.t === 'tz') return K(l.et.rot + '=' + M.tex(l.r, 4));
      return K((l.et.rot || '') + '=' + M.tex(l.r));
    }
    function linhaConta(l) {
      if (l.et.t === 'f') {
        const fo = l.fo; const N = v => Array.isArray(v) ? '' : M.tex(v);
        let res;
        if (l.r && typeof l.r === 'object' && !Array.isArray(l.r)) return K(fo.sub(l.v, M.texP), true);
        res = Array.isArray(l.r) ? M.tex(l.r, 2) : M.tex(l.r, l.et.casas);
        const lhs = l.et.rot || fo.res;
        return K(`${lhs}=${fo.sub(l.v, M.texP)}=${res}`, true);
      }
      if (l.et.t === 'tz') return K(`${l.et.rot}=P(0<Z<${M.tex(+Math.abs(l.z).toFixed(2), 2)})=${M.tex(l.r, 4)}`, true);
      if (l.et.t === 'tzinv') return K(`\\text{área }${M.tex(l.a, 4)}\\Rightarrow ${l.et.rot}=${M.tex(l.r)}`, true);
      if (l.et.t === 'tt') return K(`t(\\text{gl}=${l.ch.gl};\\ \\alpha=${M.tex(window.TCOLS[l.ch.col])})=${M.tex(l.r, 3)}`, true);
      if (l.et.t === 'esc') return K(`${l.et.rot}=${M.tex(l.r)}`, true);
    }

    function corpoEtapa(et, i, A) {
      const box = el('div', 'etapa-corpo');
      if (et.t === 'f') {
        const atual = S.esc[i] && S.esc[i].parcial ? S.esc[i] : null;
        const grade = el('div', 'formulas');
        S.ord = S.ord || {};
        if (!S.ord[i]) S.ord[i] = embaralha(et.ops); // nova ordem a cada vez que a questão é montada
        S.ord[i].forEach(op => {
          const fo = F[op];
          const sel = atual && atual.op === op;
          const card = el('div', 'fcard' + (sel ? ' sel' : ''));
          const b = el('button', 'fbtn', `<span class="ftex">${K(fo.tex, false)}</span>`); b.type = 'button';
          b.dataset.op = op; // o nome da fórmula não aparece (sem dica); fica só no painel (i) e na correção
          b.setAttribute('aria-pressed', !!sel);
          b.onclick = () => { S.esc[i] = { parcial: true, op, map: {} }; S.esc.length = i + 1; render(); };
          card.appendChild(b);
          if (sel) {
            const slots = el('div', 'slots');
            fo.vars.forEach(([k, t, d]) => {
              const id = atual.map[k];
              const dado = id != null ? rotuloDe(id, A) : '';
              const s = el('button', 'slot' + (id != null ? ' cheio' : ''), `<span class="vn">${K(t)}</span><span class="vv">${id != null ? dado : '?'}</span>`); s.type = 'button';
              s.setAttribute('aria-label', 'Variável ' + (d || k) + (id != null ? ', preenchida' : ', vazia'));
              const pr = id => { atual.map[k] = id; selecionado = null; confere(); };
              s.addEventListener('solta', e => pr(e.detail));
              s.onclick = () => { if (selecionado) pr(selecionado); else if (id != null) { delete atual.map[k]; render(); } };
              slots.appendChild(s);
            });
            card.appendChild(slots);
            const vazio = slots.querySelector('.slot:not(.cheio)'); if (vazio && !reduz) vazio.classList.add('pulsa');
          }
          grade.appendChild(card);
        });
        box.appendChild(grade);
        function confere() {
          const fo = F[S.esc[i].op];
          if (fo.vars.every(([k]) => S.esc[i].map[k] != null)) { S.esc[i] = { op: S.esc[i].op, map: Object.assign({}, S.esc[i].map) }; S.novo = true; }
          render();
        }
      } else if (et.t === 'tz' || et.t === 'tzinv') {
        const v = A.vals[et.de];
        box.appendChild(el('p', 'tdica', et.t === 'tz' ? `Procure ${K('|' + (et.rot || 'z').replace('A', 'z') + '|=' + M.tex(+Math.abs(v).toFixed(2)))} : a linha dá a 1ª decimal e a coluna, a 2ª.` : `Procure a área mais próxima de ${K(M.tex(v, 4))} e leia o z (linha + coluna).`));
        box.appendChild(tabelaZ(cell => { S.esc[i] = { cell }; S.novo = true; render(); }));
      } else if (et.t === 'tt') {
        box.appendChild(tabelaT((gl, col) => { S.esc[i] = { gl, col }; S.novo = true; render(); }));
      } else if (et.t === 'esc') {
        const g = el('div', 'escs');
        et.ops.forEach((o, k) => { const b = el('button', 'escb', K(o.tex)); b.type = 'button'; b.onclick = () => { S.esc[i] = { idx: k }; S.novo = true; render(); }; g.appendChild(b); });
        box.appendChild(g);
      }
      return box;
    }
    function rotuloDe(id, A) {
      const d = dados.find(x => x.id === id); if (d) return rico(d.txt);
      const v = A.vals[id]; return K(M.tex(v));
    }

    function alternativas(A) {
      const wrap = el('div', 'altbox');
      if (!S.alts) {
        const { certo, alts } = M.alternativas(spec, P);
        let lista = alts.slice();
        if (!lista.includes(S.meu) && S.meu && !/—/.test(S.meu)) { // o resultado do aluno sempre aparece entre as alternativas
          const tira = lista.filter(x => x !== certo.final); lista.splice(lista.indexOf(tira[tira.length - 1]), 1, S.meu); lista = M.ordenar(lista);
        }
        S.alts = embaralha(lista); S.certo = certo;
      }
      wrap.appendChild(el('h5', 'ws-tit', 'Escolha a alternativa'));
      const g = el('div', 'alts'); g.setAttribute('role', 'group'); g.setAttribute('aria-label', 'Alternativas');
      S.alts.forEach((a, i) => {
        const b = el('button', 'alt', `<span class="letra">${'ABCDE'[i]}</span><span class="atx">${esc(a)}</span>`); b.type = 'button';
        if (S.fase === 'feito') { b.disabled = true; if (a === S.certo.final) b.classList.add('certa'); else if (a === S.escolhida) b.classList.add('errada'); }
        b.onclick = () => { if (S.fase !== 'escolher') return; S.escolhida = a; S.fase = 'feito'; PROG[pk(q, st.vi, it.rot || '')] = a === S.certo.final ? 'ok' : 'erro'; salvar(); marcar(); render(); };
        g.appendChild(b);
      });
      wrap.appendChild(g);
      if (S.fase === 'feito') colF.appendChild(correcao(A));
      return wrap;
    }

    function correcao(A) {
      const ok = S.escolhida === S.certo.final;
      const box = el('div', 'fb ' + (ok ? 'fb-ok' : 'fb-erro')); box.setAttribute('aria-live', 'polite');
      box.innerHTML = `<strong>${ok ? 'Certo.' : 'Ainda não.'}</strong> A resposta é <strong>${esc(S.certo.final)}</strong>.`;
      const dv = divergencias(A);
      if (dv.length) { const ul = el('ul', 'diverg'); dv.forEach(t => ul.appendChild(el('li', null, t))); box.appendChild(el('p', 'fb-sub', ok ? 'Você acertou a alternativa, mas a montagem teve diferenças:' : 'Onde a sua montagem divergiu:')); box.appendChild(ul); }
      else if (!ok) box.appendChild(el('p', 'fb-sub', 'Sua montagem estava certa; a alternativa marcada é que não bate com o resultado dela.'));
      box.appendChild(el('p', 'fb-sub', 'Resolução correta:'));
      const res = el('div', 'conta conta-certa');
      S.certo.log.forEach(l => res.appendChild(el('div', 'linha', linhaConta(l))));
      box.appendChild(res);
      if (it.nota) box.appendChild(el('p', 'nota', rico(M.preencher(it.nota, P))));
      const b = el('button', 'btn-sec', 'Fazer de novo'); b.type = 'button';
      b.onclick = () => { S.esc = []; S.ord = {}; S.fase = 'montando'; S.alts = null; S.anim = false; S.escolhida = null; selecionado = null; render(); };
      box.appendChild(b);
      return box;
    }

    function divergencias(A) {
      const out = []; const valsC = S.certo.vals;
      spec.etapas.forEach((et, i) => {
        const l = A.log[i], c = S.certo.log[i]; if (!l || !c) return;
        const n = `Etapa ${i + 1}: `;
        if (et.t === 'f') {
          if (l.ch.op !== c.ch.op) out.push(n + `você usou «${esc(F[l.ch.op].nome)}»; a fórmula certa é «${esc(F[c.ch.op].nome)}» (${K(F[c.ch.op].tex)}).`);
          else F[c.ch.op].vars.forEach(([k, t]) => {
            const idA = l.ch.map[k], idC = c.ch.map[k];
            const va = l.v[k], vc = c.v[k];
            // dado trocado: outro chip com outro valor (mesmo chip vindo de uma etapa errada não conta aqui)
            if (idA !== idC && JSON.stringify(va) !== JSON.stringify(vc)) {
              const dA = dados.find(d => d.id === idA), dC = dados.find(d => d.id === idC);
              out.push(n + `em ${K(t)} você colocou ${dA ? rico(dA.txt) : K(M.tex(va))}; o certo é ${dC ? rico(dC.txt) : K(M.tex(vc)) + ' (resultado de uma etapa anterior)'}.`);
            }
          });
        } else if (et.t === 'tz') {
          const cel = M.zCell(l.z);
          if (cel[0] !== l.ch.cell[0] || cel[1] !== l.ch.cell[1]) out.push(n + `na tabela você leu a linha ${M.fmt(l.ch.cell[0] / 10, 1)} e a coluna ${M.fmt(l.ch.cell[1] / 100, 2)} (${M.fmt(l.r, 4)}); para |z| = ${M.fmt(Math.abs(l.z), 2)} a área é ${M.fmt(window.ZTAB[cel[0]][cel[1]], 4)}.`);
        } else if (et.t === 'tzinv') {
          const cs = M.zInvCells(l.a);
          if (!cs.some(x => x[0] === l.ch.cell[0] && x[1] === l.ch.cell[1])) out.push(n + `a área mais próxima de ${M.fmt(l.a, 4)} está em z = ${cs.map(x => M.fmt(x[0] / 10 + x[1] / 100, 2)).join(' e ')}${cs.length > 1 ? ' (empate: o professor usa o meio, ' + M.fmt((cs[0][0] / 10 + cs[0][1] / 100 + cs[1][0] / 10 + cs[1][1] / 100) / 2, 3) + ')' : ''}; você leu ${M.fmt(l.ch.cell[0] / 10 + l.ch.cell[1] / 100, 2)}.`);
        } else if (et.t === 'tt') {
          if (l.ch.gl !== et.gl || l.ch.col !== et.col) out.push(n + `você leu gl = ${l.ch.gl} na coluna α = ${M.fmt(window.TCOLS[l.ch.col], 3)} (unilateral); o certo é gl = ${et.gl} na coluna α = ${M.fmt(window.TCOLS[et.col], 3)} (t = ${M.fmt(window.TTAB[et.gl - 1][et.col], 3)}).`);
        } else if (et.t === 'esc') {
          if (l.ch.idx !== et.ok) out.push(n + `você escolheu ${K(et.ops[l.ch.idx].tex)}; o valor certo é ${K(et.ops[et.ok].tex)}.`);
        }
      });
      return out;
    }

    render();
    return ws;
  }

  /* ---------- tabelas clicáveis ---------- */
  function tabelaZ(onPick) {
    const wrap = el('div', 'tabz-wrap'); wrap.tabIndex = -1;
    let h = '<table class="tabz"><caption>Tabela do professor: P(0 &lt; Z &lt; z)</caption><thead><tr><th scope="col">z</th>';
    for (let c = 0; c < 10; c++) h += `<th scope="col">${M.fmt(c / 100, 2)}</th>`;
    h += '</tr></thead><tbody>';
    for (let r = 0; r < 40; r++) {
      h += `<tr><th scope="row">${M.fmt(r / 10, 1)}</th>`;
      for (let c = 0; c < 10; c++) h += `<td><button type="button" data-r="${r}" data-c="${c}" aria-label="z ${M.fmt(r / 10 + c / 100, 2)}: ${M.fmt(window.ZTAB[r][c], 4)}">${M.fmt(window.ZTAB[r][c], 4).slice(1)}</button></td>`;
      h += '</tr>';
    }
    wrap.innerHTML = h + '</tbody></table>';
    wrap.addEventListener('click', e => { const b = e.target.closest('button[data-r]'); if (b) onPick([+b.dataset.r, +b.dataset.c]); });
    wrap.addEventListener('pointerover', e => { const b = e.target.closest('button[data-r]'); wrap.querySelectorAll('.cruz').forEach(x => x.classList.remove('cruz')); if (!b) return; const tr = b.closest('tr'); tr.classList.add('cruz'); wrap.querySelectorAll(`thead th:nth-child(${+b.dataset.c + 2})`).forEach(x => x.classList.add('cruz')); });
    return wrap;
  }
  function tabelaT(onPick) {
    const wrap = el('div', 'tabz-wrap tabt-wrap');
    let h = '<table class="tabz tabt"><caption>Tabela t-Student do professor</caption><thead><tr><th scope="col" rowspan="2">gl</th>';
    window.TCOLS.forEach(a => h += `<th scope="col">${M.fmt(a, a < 0.01 ? 3 : 2)}<small>unilateral</small></th>`);
    h += '</tr><tr>';
    window.TCOLS.forEach(a => h += `<th scope="col">${M.fmt(2 * a, 2)}<small>bilateral</small></th>`);
    h += '</tr></thead><tbody>';
    window.TTAB.forEach((row, g) => { h += `<tr><th scope="row">${g + 1}</th>` + row.map((v, c) => `<td><button type="button" data-g="${g + 1}" data-c="${c}" aria-label="gl ${g + 1}, alfa ${M.fmt(window.TCOLS[c], 3)}: ${M.fmt(v, 3)}">${M.fmt(v, 3)}</button></td>`).join('') + '</tr>'; });
    wrap.innerHTML = h + '</tbody></table>';
    wrap.addEventListener('click', e => { const b = e.target.closest('button[data-g]'); if (b) onPick(+b.dataset.g, +b.dataset.c); });
    return wrap;
  }

  /* ---------- painel (i): todas as fórmulas, com nome ---------- */
  let painel = null;
  function abrirPainel(origem) {
    if (!painel) {
      painel = el('dialog', 'painel');
      painel.setAttribute('aria-labelledby', 'painel-tit');
      let h = '<div class="painel-cab"><h3 id="painel-tit">Fórmulas da matéria</h3><button type="button" class="painel-x" aria-label="Fechar">×</button></div>' +
        '<input type="search" class="painel-busca" placeholder="Buscar pelo nome (ex.: variância)" aria-label="Buscar fórmula pelo nome"><div class="painel-corpo">';
      (window.REFERENCIA || []).forEach(g => {
        h += `<section class="painel-g"><h4>${esc(g.aula)}</h4>` + g.f.map(([nome, t]) => `<div class="painel-f"><span class="painel-n">${esc(nome)}</span><span class="painel-t">${K(t)}</span></div>`).join('') + '</section>';
      });
      painel.innerHTML = h + '</div>';
      document.body.appendChild(painel);
      painel.querySelector('.painel-x').onclick = () => painel.close();
      painel.addEventListener('click', e => { if (e.target === painel) painel.close(); }); // clique fora
      const busca = painel.querySelector('.painel-busca');
      busca.addEventListener('input', () => {
        const q = busca.value.trim().toLowerCase();
        painel.querySelectorAll('.painel-f').forEach(f => { f.hidden = !!q && !f.querySelector('.painel-n').textContent.toLowerCase().includes(q); });
        painel.querySelectorAll('.painel-g').forEach(g => { g.hidden = ![...g.querySelectorAll('.painel-f')].some(f => !f.hidden); });
      });
    }
    painel._origem = origem;
    painel.showModal();
  }

  /* ---------- montagem na página ---------- */
  function montar() {
    const aula = document.body.dataset.aula;
    document.querySelectorAll('.pratica[data-secao]').forEach(sec => {
      const alvo = sec.querySelector('.pratica-lista') || sec;
      const qs = M.QS.filter(q => q.aula === aula && q.secao === sec.dataset.secao);
      qs.forEach(q => { try { alvo.appendChild(cartao(q)); } catch (e) { console.error('Questão ' + q.id, e); } });
      const n = sec.querySelector('[data-conta]'); if (n) n.textContent = qs.length;
      const ib = el('button', 'info-btn', '<span class="info-i" aria-hidden="true">i</span><span>Consultar fórmulas</span>'); ib.type = 'button';
      ib.setAttribute('aria-label', 'Consultar todas as fórmulas, com nome'); ib.onclick = () => abrirPainel(ib);
      const sub = sec.querySelector('.sub'); if (sub) sub.after(ib); else sec.prepend(ib);
    });
  }
  window.PE_MONTAR = montar;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', montar); else montar();
})();
