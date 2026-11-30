/* Motor dos exercícios de cálculo.
   Uma questão tem versões (V1 = a original da lista; V2 e V3 = mesmos moldes, outros dados) e itens (a, b, c...).
   Cada item de cálculo é uma cadeia de etapas:
     f     escolher a fórmula e ligar cada variável a um dado (ou a um resultado anterior)
     tz    ler P(0<Z<z) na tabela Z do professor
     tzinv achar na tabela Z o valor de z de uma área
     tt    ler o valor de t na tabela t-Student (linha gl, coluna alfa)
     esc   escolher um valor entre opções (ex.: z de 90/95/99% do slide)
   O site faz a conta com as escolhas do aluno, certas ou erradas. Só depois da alternativa ele corrige. */
(function () {
  const F = window.FORMULAS;
  const M = {};

  /* ---------- números em pt-BR ---------- */
  const sep = s => s.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  function fmt(v, casas, milhar) {
    if (typeof v !== 'number' || !isFinite(v)) return String(v);
    let s;
    if (casas == null) { // automático: até 4 casas, sem zeros à direita
      const a = Math.abs(v);
      s = a !== 0 && a < 0.001 ? v.toPrecision(3) : (Math.round(v * 1e4) / 1e4).toString();
      if (/e/.test(s)) s = v.toFixed(8).replace(/0+$/, '');
    } else s = v.toFixed(casas);
    if (/^-0(\.0+)?$/.test(s)) s = s.slice(1);
    let [i, d] = s.split('.');
    if (milhar !== false && Math.abs(v) >= 1000) i = (i[0] === '-' ? '-' : '') + sep(i.replace('-', ''));
    return d ? i + ',' + d : i;
  }
  M.fmt = fmt;
  const tex = (v, casas, paren) => {
    if (Array.isArray(v) && v.length === 2 && !Array.isArray(v[0])) return '[' + tex(v[0], casas) + ';\\ ' + tex(v[1], casas) + ']';
    if (Array.isArray(v)) { const a = [].concat(...v.map(x => Array.isArray(x) ? x : [x])); return '\\{' + (a.length > 6 ? a.slice(0, 3).map(x => tex(x, casas)).join(';\\,') + ';\\,\\dots' : a.map(x => tex(x, casas)).join(';\\,')) + '\\}'; }
    if (typeof v === 'string') return '\\text{' + v.replace(/_0/g, '₀') + '}';
    const s = fmt(v, casas).replace(/,/g, '{,}').replace(/\./g, '{.}');
    return v < 0 && paren ? '(' + s + ')' : s;
  };
  M.texP = v => tex(v, null, true);
  M.tex = tex;
  const N = v => Array.isArray(v) ? (v.length > 6 ? `\\{${tex(v[0])},\\dots\\}` : `\\{${v.map(x => tex(x)).join(';\\,')}\\}`) : tex(v);

  /* formatos de resposta */
  const FMT = {
    p4: v => fmt(v, 4), p8: v => fmt(v, 8), n0: v => fmt(v, 0), n1: v => fmt(v, 1), n2: v => fmt(v, 2), n3: v => fmt(v, 3), n4: v => fmt(v, 4),
    pct2: v => fmt(v * 100, 2) + '%', pct1: v => fmt(v * 100, 1) + '%', pp2: v => fmt(v, 2) + '%',
    ic2: v => '[' + fmt(v[0], 2) + '; ' + fmt(v[1], 2) + ']', ic3: v => '[' + fmt(v[0], 3) + '; ' + fmt(v[1], 3) + ']', ic4: v => '[' + fmt(v[0], 4) + '; ' + fmt(v[1], 4) + ']',
    icp: v => '[' + fmt(v[0] * 100, 2) + '%; ' + fmt(v[1] * 100, 2) + '%]',
    int: v => fmt(v, 0), z: v => fmt(v, Math.abs(Math.round(v * 100) - v * 100) < 1e-6 ? 2 : 3), txt: v => String(v).replace(/_0/g, '₀'),
  };
  M.FMT = FMT;
  function fmtFim(fim, vals) {
    const ks = [].concat(fim.k), fs = [].concat(fim.fmt || 'p4'), lab = [].concat(fim.lab || []);
    return ks.map((k, i) => {
      const v = vals[k];
      if (v == null || (typeof v === 'number' && !isFinite(v)) || (Array.isArray(v) && v.some(x => !isFinite(x)))) return '—';
      const s = (FMT[fs[i] || fs[0]] || FMT.p4)(v);
      return (lab[i] ? lab[i] + ' = ' : '') + s;
    }).join(' · ');
  }
  M.fmtFim = fmtFim;
  const numDe = s => { const m = String(s).replace(/\./g, '').match(/-?\d+(,\d+)?/); return m ? parseFloat(m[0].replace(',', '.')) : NaN; };

  /* ---------- tabelas ---------- */
  const zCell = z => { if (!isFinite(z)) return [NaN, NaN]; let a = Math.round(Math.abs(z) * 100); if (a > 399) a = 399; return [Math.floor(a / 10), a % 10]; };
  const zArea = ([r, c]) => { const v = (window.ZTAB[r] || [])[c]; return v == null ? NaN : v; };
  M.zCell = zCell;
  function zInvCells(alvo) { // células mais próximas da área-alvo (empate → as duas)
    let best = Infinity, cells = [];
    for (let r = 0; r < 40; r++) for (let c = 0; c < 10; c++) {
      const d = Math.abs(window.ZTAB[r][c] - alvo);
      if (d < best - 1e-9) { best = d; cells = [[r, c]]; } else if (Math.abs(d - best) <= 1e-9) cells.push([r, c]);
    }
    return cells;
  }
  M.zInvCells = zInvCells;
  const zDe = ([r, c]) => +(r / 10 + c / 100).toFixed(2);
  function zInvValor(cell, alvo) { // empate entre vizinhas: o professor usa o ponto médio (1,645; 2,575)
    const cs = zInvCells(alvo);
    if (cs.length === 2 && cs.some(x => x[0] === cell[0] && x[1] === cell[1])) return +((zDe(cs[0]) + zDe(cs[1])) / 2).toFixed(3);
    return zDe(cell);
  }
  const tVal = (gl, col) => gl >= 1 && gl <= 29 ? window.TTAB[gl - 1][col] : NaN;

  /* ---------- cadeia ---------- */
  function resolve(vals, id) { return typeof id === 'number' ? id : vals[id]; }
  function escolhaCerta(et, vals) {
    if (et.t === 'f') return { op: et.ok, map: Object.assign({}, et.map) };
    if (et.t === 'tz') return { cell: zCell(resolve(vals, et.de)) };
    if (et.t === 'tzinv') return { cell: zInvCells(resolve(vals, et.de))[0] };
    if (et.t === 'tt') return { gl: et.gl, col: et.col };
    if (et.t === 'esc') return { idx: et.ok };
  }
  function passo(et, ch, vals) {
    if (et.t === 'f') {
      const fo = F[ch.op], v = {};
      for (const [k] of fo.vars) { const id = ch.map[k]; if (id == null) return null; v[k] = resolve(vals, id); }
      let r = fo.f(v);
      const arred = x => typeof x === 'number' && et.casas != null ? +x.toFixed(et.casas) : x;
      if (typeof r === 'number') r = arred(r); else if (Array.isArray(r)) r = r.map(arred);
      return { r, v, fo };
    }
    if (et.t === 'tz') { const z = resolve(vals, et.de); return { r: zArea(ch.cell), z }; }
    if (et.t === 'tzinv') { const a = resolve(vals, et.de); return { r: zInvValor(ch.cell, a), a }; }
    if (et.t === 'tt') return { r: tVal(ch.gl, ch.col) };
    if (et.t === 'esc') return { r: et.ops[ch.idx].v };
  }
  function rodar(item, P, escolhas) {
    const vals = Object.assign({}, P), log = [];
    for (let i = 0; i < item.etapas.length; i++) {
      const et = item.etapas[i];
      const ch = (escolhas && escolhas[i]) || escolhaCerta(et, vals);
      const p = passo(et, ch, vals);
      if (!p) return { vals, log, incompleto: i };
      if (et.t === 'f' && p.r && typeof p.r === 'object' && !Array.isArray(p.r)) Object.assign(vals, p.r); // várias saídas
      else vals[et.out] = p.r;
      log.push(Object.assign({ et, ch }, p));
    }
    return { vals, log, final: fmtFim(item.fim, vals) };
  }
  M.rodar = rodar;
  M.escolhaCerta = escolhaCerta;

  /* ---------- alternativas ---------- */
  function variantes(item, P) {
    const certo = rodar(item, P), out = [];
    const base = certo.log.map(l => l.ch);
    item.etapas.forEach((et, i) => {
      const tenta = ch => { const e = base.slice(); e[i] = ch; for (let j = i + 1; j < e.length; j++) e[j] = undefined; out.push(rodar(item, P, e).final); };
      if (et.t === 'f') {
        const mapa = Object.assign({}, et.alt || {}, et.map);
        for (const op of et.ops) if (op !== et.ok && F[op].vars.every(([k]) => mapa[k] != null)) tenta({ op, map: mapa });
        const ks = F[et.ok].vars.map(v => v[0]);
        for (let a = 0; a < ks.length; a++) for (let b = a + 1; b < ks.length; b++) {
          const va = resolve(certo.vals, et.map[ks[a]]), vb = resolve(certo.vals, et.map[ks[b]]);
          if (typeof va === 'number' && typeof vb === 'number' && va !== vb) { const m = Object.assign({}, et.map); m[ks[a]] = et.map[ks[b]]; m[ks[b]] = et.map[ks[a]]; tenta({ op: et.ok, map: m }); }
        }
      } else if (et.t === 'tt') {
        [[et.gl, et.col + 1], [et.gl, et.col - 1], [et.gl + 1, et.col]].forEach(([g, c]) => { if (c >= 0 && c < 6 && g <= 29) tenta({ gl: g, col: c }); });
      } else if (et.t === 'esc') {
        et.ops.forEach((o, k) => { if (k !== et.ok) tenta({ idx: k }); });
      } else if (et.t === 'tz') {
        const c = base[i].cell; if (c[1] < 9) tenta({ cell: [c[0], c[1] + 1] }); // leitura na coluna vizinha
      }
    });
    (item.extra || []).forEach(x => out.push(x));
    return { certo, out };
  }
  function alternativas(item, P) {
    const { certo, out } = variantes(item, P), C = certo.final, set = [C];
    const ok = s => { if (!s || set.includes(s) || /NaN|—|Infinity|undefined/.test(s)) return false; if (!item.prob) return true; const x = numDe(s) / (/%/.test(s) ? 100 : 1); return x >= 0 && x <= 1.00001; };
    for (const s of out) { if (set.length >= 4) break; if (ok(s)) set.push(s); }
    // completa com erros de arredondamento/escala se faltar
    const fims = [].concat(item.fim.k), v0 = certo.vals[fims[0]];
    const extras = [];
    if (typeof v0 === 'number') [0.9, 1.1, 0.5, 1.5, 0.8, 1.25].forEach(f => { const vv = Object.assign({}, certo.vals); vv[fims[0]] = v0 * f; extras.push(fmtFim(item.fim, vv)); });
    if (Array.isArray(v0)) [0.5, 1.5, 2].forEach(f => { const c = (v0[0] + v0[1]) / 2, e = (v0[1] - v0[0]) / 2 * f; const vv = Object.assign({}, certo.vals); vv[fims[0]] = [c - e, c + e]; extras.push(fmtFim(item.fim, vv)); });
    // conclusões em texto: a oposta também vira alternativa (sozinha e com o número trocado)
    const PAR = [[F.REJ, F.NREJ], ['É distribuição de probabilidade', 'Não é distribuição de probabilidade'], ['Suficiente', 'Insuficiente'], ['Diferem', 'Não diferem'],
      ['Compatível (dentro do IC)', 'Incompatível (fora do IC)'], ['Há diferença (0 fora do IC)', 'Sem evidência de diferença (0 no IC)']];
    const vira = x => { for (const [a, b] of PAR) { if (x === a) return b; if (x === b) return a; } return x; };
    const temTxt = fims.some(k => typeof certo.vals[k] === 'string');
    if (temTxt) {
      const base = extras.length ? extras.slice() : [];
      const vv = Object.assign({}, certo.vals); fims.forEach(k => { if (typeof vv[k] === 'string') vv[k] = vira(vv[k]); }); extras.unshift(fmtFim(item.fim, vv));
      if (typeof v0 === 'number') [0.9, 1.1].forEach(f => { const w = Object.assign({}, vv); w[fims[0]] = v0 * f; extras.push(fmtFim(item.fim, w)); });
    }
    for (const s of extras) { if (set.length >= 4) break; if (ok(s)) set.push(s); }
    return { certo, alts: ordenar(set) };
  }
  function ordenar(set) {
    const nums = set.map(numDe);
    if (nums.every(x => isFinite(x))) return set.slice().sort((a, b) => numDe(a) - numDe(b) || (a < b ? -1 : 1));
    return set.slice().sort();
  }
  M.alternativas = alternativas;
  M.ordenar = ordenar;

  /* ---------- texto do enunciado ---------- */
  function preencher(txt, P) {
    return txt.replace(/\{(\w+)(%|!)?\}/g, (m, k, suf) => {
      const v = P[k]; if (v == null) return m;
      if (Array.isArray(v)) return v.map(x => fmt(x, null, false)).join(', ');
      if (suf === '%') return fmt(v * 100) + '%';
      if (suf === '!') return fmt(v, null, false);
      return typeof v === 'number' ? fmt(v) : v;
    });
  }
  M.preencher = preencher;

  /* ---------- registro de questões ---------- */
  M.QS = [];
  M.TIPOS = {};
  window.Q = q => { M.QS.push(q); return q; };
  window.FORMULA = (id, def) => { F[id] = def; };
  M.montarItem = (q, it, vi) => {
    const P = Object.assign({}, q.versoes ? q.versoes[vi] : {}, it.versoes ? it.versoes[vi] : {});
    const b = M.TIPOS[it.tipo];
    if (!b) throw new Error('tipo desconhecido: ' + it.tipo + ' em ' + q.id);
    const spec = b(P, it);
    return { P, spec };
  };
  window.MOTOR = M;
})();
