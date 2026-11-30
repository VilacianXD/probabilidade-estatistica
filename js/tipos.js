/* Construtores das cadeias de etapas por família de questão.
   Cada construtor recebe P (valores da versão) e o (opções do item) e devolve {etapas, fim, prob?}.
   O mesmo "tipo" é resolvido de forma independente em _tools/verificar.py. */
(function () {
  const M = window.MOTOR, F = window.FORMULAS, T = M.TIPOS;
  const f = (pede, ops, ok, map, out, rot, x = {}) => Object.assign({ t: 'f', pede, ops, ok, map, out, rot }, x);
  const r2 = v => +v.toFixed(2);
  const TC = a => window.TCOLS.findIndex(c => Math.abs(c - a) < 1e-9);

  /* ---------- conceito ---------- */
  T.conceito = P => ({ conceito: true, enun: P.enun, alts: P.alts, vf: P.vf });

  /* ---------- cadeia escrita à mão ---------- */
  // etapas: ['f', pede, ops, ok, map, out, rot, {casas, alt}] | ['tz', pede, de, out, rot] | ['tzinv', pede, de, out, rot]
  //         | ['tt', pede, gl, col, out, rot] | ['esc', pede, [[v, tex]...], ok, out, rot]
  T.cadeia = (P, o) => ({
    prob: o.prob, extra: o.extra ? o.extra(P) : null,
    etapas: o.etapas.map(e => {
      const g = x => typeof x === 'function' ? x(P) : x;
      if (e[0] === 'f') return f(e[1], e[2], g(e[3]), g(e[4]), e[5], e[6], e[7] || {});
      if (e[0] === 'tz') return { t: 'tz', pede: e[1], de: e[2], out: e[3], rot: e[4] };
      if (e[0] === 'tzinv') return { t: 'tzinv', pede: e[1], de: e[2], out: e[3], rot: e[4] };
      if (e[0] === 'tt') return { t: 'tt', pede: e[1], gl: g(e[2]), col: g(e[3]), out: e[4], rot: e[5] };
      if (e[0] === 'esc') return { t: 'esc', pede: e[1], ops: e[2].map(([v, t]) => ({ v, tex: t })), ok: g(e[3]), out: e[4], rot: e[5] };
    }),
    fim: o.fim,
  });

  /* ---------- normal: X, média amostral, proporção amostral ou Z direto ---------- */
  // o.std: 'z' | 'x' | 'media' | 'prop'; o.lo / o.hi: chaves dos limites (ou ausentes); o.fora: P(Z<-c ou Z>c)
  T.normal = (P, o) => {
    const et = [], k = n => o[n] || n;
    let s = k('s');
    if (o.var) { et.push(f('O enunciado dá a variância: obtenha o desvio padrão', ['raiz', 'cv', 'direta'], 'raiz', { v: o.var }, 'sig', '\\sigma', { alt: { a: o.var, s: o.var, m: k('mu') } })); s = 'sig'; }
    const sv = o.var ? Math.sqrt(P[o.var]) : P[s];
    const lim = [o.lo, o.hi].filter(Boolean), zs = [];
    lim.forEach((b, i) => {
      const nome = lim.length > 1 ? (i ? 'superior' : 'inferior') : '';
      let z;
      if (o.std === 'z') { zs.push(P[b]); return; }
      const out = 'z' + (i + 1), rot = lim.length > 1 ? 'z_' + (i + 1) : 'z';
      if (o.std === 'x') {
        z = r2((P[b] - P[k('mu')]) / sv);
        et.push(f(`Padronize o limite ${nome}`.trim(), o.ops || ['zx', 'zmed', 'zprop'], 'zx', { x: b, mu: k('mu'), s }, out, rot, { casas: 2, alt: Object.assign({ n: o.n || k('n'), ph: b, p: k('mu') }, o.alt) }));
      } else if (o.std === 'media') {
        z = r2((P[b] - P[k('mu')]) / (sv / Math.sqrt(P[k('n')])));
        et.push(f(`Padronize o limite ${nome} da média amostral`.replace('  ', ' '), ['zmed', 'zmed_n', 'zx'], 'zmed', { x: b, mu: k('mu'), s, n: k('n') }, out, rot, { casas: 2 }));
      } else if (o.std === 'prop') {
        z = r2((P[b] - P[k('p')]) / Math.sqrt(P[k('p')] * (1 - P[k('p')]) / P[k('n')]));
        et.push(f(`Padronize o limite ${nome} da proporção amostral`.replace('  ', ' '), ['zprop', 'zprop_ph', 'zprop_sr'], 'zprop', { ph: b, p: k('p'), n: k('n') }, out, rot, { casas: 2 }));
      }
      zs.push(z);
    });
    lim.forEach((b, i) => {
      const de = o.std === 'z' ? b : 'z' + (i + 1);
      et.push({ t: 'tz', pede: `Leia na tabela a área de 0 até $|${lim.length > 1 ? 'z_' + (i + 1) : 'z'}|$`, de, out: 'A' + (i + 1), rot: lim.length > 1 ? 'A_' + (i + 1) : 'A' });
    });
    let ok, map, alt;
    if (o.zero) { ok = 'direta'; map = { a: 'A1' }; alt = { a1: 'A1', a2: 'A1' }; }
    else if (o.fora) { ok = 'duascaudas'; map = { a: 'A1' }; alt = { a1: 'A1', a2: 'A1' }; }
    else if (lim.length === 2) {
      const [a, b] = zs;
      ok = (a < 0 && b > 0) || a === 0 || b === 0 ? 'soma' : 'dif';
      map = { a1: 'A1', a2: 'A2' }; alt = { a: 'A2' };
    } else {
      const z = zs[0], acima = !!o.lo;
      ok = (acima ? z > 0 : z < 0) ? 'meiamenos' : (z === 0 ? 'direta' : 'meiamais');
      map = { a: 'A1' }; alt = { a1: 'A1', a2: 'A1' };
    }
    et.push(f('Combine as áreas para chegar à probabilidade pedida', ['soma', 'dif', 'meiamenos', 'meiamais', 'duascaudas'], ok, map, 'P', 'P', { alt }));
    return { etapas: et, fim: { k: 'P', fmt: o.fmt || 'p4' }, prob: true };
  };

  /* ---------- z a partir de uma probabilidade ---------- */
  // o.modo: 'menor' P(Z<z)=p | 'central' P(-z<Z<z)=p | 'apos' P(a<Z<z)=p (a = chave o.a)
  T.zinv = (P, o) => {
    const p = P[o.p || 'p'], et = [];
    let alvo;
    if (o.modo === 'apos') {
      et.push({ t: 'tz', pede: 'Leia a área de 0 até o limite conhecido', de: o.a, out: 'A0', rot: 'A_0' });
      et.push(f('Qual área, de 0 até z, você precisa procurar?', ['alvo_soma', 'alvo_meio', 'alvo_cauda', 'alvo_metade'], 'alvo_soma', { p: o.p || 'p', a0: 'A0' }, 'A', 'A'));
    } else {
      const ok = o.modo === 'central' ? 'alvo_metade' : (p < 0.5 ? 'alvo_cauda' : 'alvo_meio');
      et.push(f('Qual área, de 0 até z, você precisa procurar?', ['alvo_meio', 'alvo_cauda', 'alvo_metade'], ok, { p: o.p || 'p' }, 'A', 'A'));
    }
    et.push({ t: 'tzinv', pede: 'Ache na tabela a área mais próxima e leia o z', de: 'A', out: 'zt', rot: 'z_{tab}' });
    const neg = o.modo === 'menor' && p < 0.5;
    et.push(f('O z fica à esquerda ou à direita do zero?', ['neg', 'pos'], neg ? 'neg' : 'pos', { z: 'zt' }, 'z', 'z'));
    return { etapas: et, fim: { k: 'z', fmt: 'z' } };
  };

  /* ---------- discretas ---------- */
  T.binom = (P, o) => ({ prob: true, etapas: [f(o.pede || 'Escolha a fórmula binomial que responde à pergunta', o.ops || ['bin_eq', 'bin_le', 'bin_ge', 'pot'], o.f, { n: o.n || 'n', p: o.p || 'p', k: o.k || 'k' }, 'P', 'P', { alt: { n: o.n || 'n', p: o.p || 'p' } })], fim: { k: 'P', fmt: o.fmt || 'p4' } });
  T.poisson = (P, o) => {
    const et = []; let l = o.l || 'l';
    if (o.taxa) { et.push(f('Ajuste a média ao tamanho do intervalo', ['poi_lambda', 'bin_media'], 'poi_lambda', { a: o.taxa, t: o.t }, 'lam', '\\lambda', { alt: { n: o.taxa, p: o.t } })); l = 'lam'; }
    et.push(f(o.pede || 'Escolha a fórmula de Poisson que responde à pergunta', ['poi_eq', 'poi_lt', 'poi_le', 'poi_gt', 'poi_ge'], o.f, { l, x: o.x || 'x' }, 'P', 'P'));
    return { prob: true, etapas: et, fim: { k: 'P', fmt: o.fmt || 'p4' } };
  };
  T.geo = (P, o) => ({ prob: true, etapas: [f(o.pede || 'Escolha a fórmula que responde à pergunta', ['geo_eq', 'geo_k', 'geo_le', 'bin_eq'], o.f, { p: o.p || 'p', k: o.k || 'k' }, 'P', 'P', { alt: { n: o.k || 'k', p: o.p || 'p', k: o.um || o.k || 'k' } })], fim: { k: 'P', fmt: o.fmt || 'p4' } });

  /* ---------- descritiva ---------- */
  T.descr = (P, o) => {
    const d = o.d || 'd', et = [];
    const fam = { media: ['media', 'mediana', 'moda', 'amplitude'], mediana: ['mediana', 'media', 'moda', 'amplitude'], moda: ['moda', 'mediana', 'media', 'amplitude'], amplitude: ['amplitude', 'media', 'mediana', 'moda'], var_a: ['var_a', 'var_p', 'dp_a'], dp_a: ['dp_a', 'dp_p', 'var_a'] };
    if (o.med === 'cv') {
      et.push(f('Calcule a média', fam.media, 'media', { d }, 'm', '\\bar x'));
      et.push(f('Calcule o desvio padrão', fam.dp_a, 'dp_a', { d }, 'sd', 's'));
      et.push(f('Calcule o coeficiente de variação', ['cv', 'cv_inv'], 'cv', { s: 'sd', m: 'm' }, 'cv', 'CV'));
      return { etapas: et, fim: { k: 'cv', fmt: 'pp2' } };
    }
    et.push(f(o.pede || 'Escolha a medida pedida', fam[o.med], o.med, { d }, 'r', 'r'));
    return { etapas: et, fim: { k: 'r', fmt: o.fmt || 'n2' } };
  };

  /* ---------- intervalo de confiança para a média ---------- */
  const ZC = [[1.282, '1{,}282'], [1.645, '1{,}645'], [1.96, '1{,}960'], [2.33, '2{,}33'], [2.575, '2{,}575']];
  const zcIdx = conf => ({ 0.8: 0, 0.9: 1, 0.95: 2, 0.98: 3, 0.99: 4 })[conf];
  function critico(P, o, et) {
    const conf = P[o.conf || 'conf'];
    if (o.crit === 't') {
      const gl = P[o.n || 'n'] - 1;
      et.push({ t: 'tt', pede: `Leia o t crítico: ${gl} graus de liberdade (n − 1) e α/2 na coluna unilateral`, gl, col: TC(+((1 - conf) / 2).toFixed(4)), out: 'c', rot: 't_{\\alpha/2}' });
    } else if (zcIdx(+conf.toFixed(2)) != null && !o.tabela) {
      et.push({ t: 'esc', pede: 'Escolha o z crítico do nível de confiança (tabela do slide)', ops: ZC.map(([v, t]) => ({ v, tex: t })), ok: zcIdx(+conf.toFixed(2)), out: 'c', rot: 'z_{\\alpha/2}' });
    } else {
      et.push(f('Que área, de 0 até o z crítico, corresponde ao nível de confiança?', ['alvo_ic', 'alvo_uni', 'alvo_conf'], 'alvo_ic', { nc: o.conf || 'conf' }, 'Ac', 'A', { alt: { al: o.conf || 'conf' } }));
      et.push({ t: 'tzinv', pede: 'Ache na tabela o z dessa área', de: 'Ac', out: 'c', rot: 'z_{\\alpha/2}' });
    }
  }
  T.ic_media = (P, o) => {
    const et = []; let s = o.s || 's';
    if (o.var) { et.push(f('O enunciado dá a variância amostral: obtenha o desvio padrão', ['raiz', 'direta'], 'raiz', { v: o.var }, 'sd', 's', { alt: { a: o.var } })); s = 'sd'; }
    critico(P, o, et);
    et.push(f('Monte o intervalo', ['ic_media', 'ic_media_sr', 'ic_media_sn'], 'ic_media', { x: o.x || 'x', c: 'c', s, n: o.n || 'n' }, 'IC', 'IC'));
    if (o.ref) { et.push(f('O valor de referência é compatível com o intervalo?', ['rej_ic'], 'rej_ic', { m: o.ref, ic: 'IC' }, 'conc', '')); return { etapas: et, fim: { k: ['IC', 'conc'], fmt: [o.fmt || 'ic2', 'txt'] } }; }
    return { etapas: et, fim: { k: 'IC', fmt: o.fmt || 'ic2' } };
  };
  T.ic_prop = (P, o) => {
    const et = []; let ph = o.ph || 'ph';
    if (o.x) { et.push(f('Calcule a proporção amostral', ['phat', 'classica'], 'phat', { x: o.x, n: o.n || 'n' }, 'phc', '\\hat p', { alt: { a: o.n || 'n', o: o.x } })); ph = 'phc'; }
    critico(P, o, et);
    et.push(f('Monte o intervalo', ['ic_prop', 'ic_prop_sr'], 'ic_prop', { ph, c: 'c', n: o.n || 'n' }, 'IC', 'IC'));
    return { etapas: et, fim: { k: 'IC', fmt: o.fmt || 'icp' } };
  };
  T.ic_dprop = (P, o) => {
    const et = [];
    et.push(f('Proporção amostral do grupo 1', ['phat'], 'phat', { x: 'x1', n: 'n1' }, 'p1', '\\hat p_1'));
    et.push(f('Proporção amostral do grupo 2', ['phat'], 'phat', { x: 'x2', n: 'n2' }, 'p2', '\\hat p_2'));
    critico(P, o, et);
    et.push(f('Monte o intervalo da diferença', ['ic_dprop', 'ic_prop'], 'ic_dprop', { p1: 'p1', p2: 'p2', c: 'c', n1: 'n1', n2: 'n2' }, 'IC', 'IC', { alt: { ph: 'p1', n: 'n1' } }));
    et.push(f('O zero está dentro do intervalo?', ['ic_zero'], 'ic_zero', { ic: 'IC' }, 'conc', ''));
    return { etapas: et, fim: { k: ['IC', 'conc'], fmt: ['ic4', 'txt'] } };
  };
  T.ic_dmed = (P, o) => {
    const et = []; critico(P, o, et);
    et.push(f('Monte o intervalo da diferença', ['ic_dmed', 'ic_media'], 'ic_dmed', { x1: 'x1', x2: 'x2', c: 'c', s1: 's1', s2: 's2', n1: 'n1', n2: 'n2' }, 'IC', 'IC', { alt: { x: 'x1', s: 's1', n: 'n1' } }));
    return { etapas: et, fim: { k: 'IC', fmt: o.fmt || 'ic2' } };
  };
  T.n_amostra = (P, o) => {
    const et = []; critico(P, o, et);
    if (o.prop) et.push(f('Calcule o tamanho de amostra', ['n_prop', 'n_media'], 'n_prop', { c: 'c', p: o.p || 'p', e: o.e || 'e' }, 'nn', 'n', { alt: { s: o.p || 'p' } }));
    else et.push(f('Calcule o tamanho de amostra', ['n_media', 'n_media_sq', 'n_prop'], 'n_media', { c: 'c', s: o.s || 's', e: o.e || 'e' }, 'nn', 'n', { alt: { p: o.s || 's' } }));
    if (o.atual) { et.push(f('A amostra que já existe basta?', ['n_ok'], 'n_ok', { na: o.atual, nn: 'nn' }, 'conc', '')); return { etapas: et, fim: { k: ['nn', 'conc'], fmt: ['int', 'txt'], lab: ['n'] } }; }
    return { etapas: et, fim: { k: 'nn', fmt: 'int', lab: ['n'] } };
  };

  /* ---------- testes de hipóteses ---------- */
  function criticoTeste(P, o, et) {
    const a = P[o.alfa || 'alfa'];
    if (o.crit === 't') {
      const gl = P[o.n || 'n'] - 1;
      et.push({ t: 'tt', pede: `Leia o t crítico: ${gl} graus de liberdade e a coluna do α do teste`, gl, col: TC(o.tail === 'bi' ? +(a / 2).toFixed(4) : a), out: 'c', rot: 't_c' });
    } else {
      et.push(f('Que área, de 0 até o z crítico, você procura?', ['alvo_conf', 'alvo_uni'], o.tail === 'bi' ? 'alvo_conf' : 'alvo_uni', { al: o.alfa || 'alfa' }, 'Ac', 'A'));
      et.push({ t: 'tzinv', pede: 'Ache na tabela o z crítico', de: 'Ac', out: 'c', rot: 'z_c' });
    }
  }
  const regra = tail => ({ bi: 'rej_bi', dir: 'rej_dir', esq: 'rej_esq' })[tail];
  T.th_media = (P, o) => {
    const et = []; let x = o.x || 'x', s = o.s || 's';
    if (o.d) { et.push(f('Calcule a média da amostra', ['media', 'mediana'], 'media', { d: o.d }, 'xb', '\\bar X')); x = 'xb'; }
    if (o.sq) { et.push(f('Calcule o desvio padrão amostral a partir da soma de quadrados', ['dp_sq', 'dp_sq_n'], 'dp_sq', { sq: o.sq, n: o.n || 'n' }, 'sd', 'S')); s = 'sd'; }
    const est = o.crit === 't' ? 't0' : 'z0';
    et.push(f('Calcule a estatística de teste', [est, 'zmed_n', 'zx'], est, { x, mu: o.mu || 'mu', s, n: o.n || 'n' }, 'z0', o.crit === 't' ? 'T_0' : 'Z_0', { casas: 2 }));
    criticoTeste(P, o, et);
    et.push(f('Aplique a regra de decisão do teste', ['rej_bi', 'rej_dir', 'rej_esq'], regra(o.tail), { z: 'z0', c: 'c' }, 'dec', ''));
    return { etapas: et, fim: { k: ['z0', 'dec'], fmt: ['n2', 'txt'], lab: [o.crit === 't' ? 'T₀' : 'Z₀'] } };
  };
  T.th_prop = (P, o) => {
    const et = []; let ph = o.ph || 'ph';
    if (o.x) { et.push(f('Calcule a proporção amostral', ['phat', 'classica'], 'phat', { x: o.x, n: o.n || 'n' }, 'phc', '\\hat p', { alt: { a: o.n || 'n', o: o.x } })); ph = 'phc'; }
    et.push(f('Calcule a estatística de teste', ['z0p', 'z0p_ph', 'zprop_sr'], 'z0p', { ph, p: o.p0 || 'p0', n: o.n || 'n' }, 'z0', 'Z_0', { casas: 2 }));
    criticoTeste(P, o, et);
    et.push(f('Aplique a regra de decisão do teste', ['rej_bi', 'rej_dir', 'rej_esq'], regra(o.tail), { z: 'z0', c: 'c' }, 'dec', ''));
    return { etapas: et, fim: { k: ['z0', 'dec'], fmt: ['n2', 'txt'], lab: ['Z₀'] } };
  };
  T.th_dmed = (P, o) => {
    const et = [];
    et.push(f('Calcule a estatística de teste', ['z0dif', 'zmed'], 'z0dif', { x1: 'x1', x2: 'x2', s1: 's1', s2: 's2', n1: 'n1', n2: 'n2' }, 'z0', 'Z_0', { casas: 2, alt: { x: 'x1', mu: 'x2', s: 's1', n: 'n1' } }));
    criticoTeste(P, o, et);
    et.push(f('Aplique a regra de decisão do teste', ['rej_bi', 'rej_dir', 'rej_esq'], regra(o.tail), { z: 'z0', c: 'c' }, 'dec', ''));
    return { etapas: et, fim: { k: ['z0', 'dec'], fmt: ['n2', 'txt'], lab: ['Z₀'] } };
  };

  /* ---------- regressão ---------- */
  // o.dados: [chaveX, chaveY] ou somas nas chaves sx sy sxy sxx syy n; o.pede: 'reta' | 'r' | 'pred' | 'r2' | 'b1'
  T.reg = (P, o) => {
    const et = [], c = o.casas || 4;
    if (o.dados) et.push(f('Ligue cada coluna da tabela ao seu papel (X explica, Y responde)', ['somas'], 'somas', { x: o.dados[0], y: o.dados[1] }, '', ''));
    const S = { n: 'n', sxy: 'sxy', sx: 'sx', sy: 'sy', sxx: 'sxx', syy: 'syy' };
    const precisaReta = ['reta', 'pred', 'b1'].includes(o.pede);
    if (precisaReta) {
      et.push(f('Calcule a inclinação', ['b1', 'b1_err', 'r'], 'b1', S, 'b1', 'b_1', { casas: c, alt: S }));
      if (o.pede !== 'b1') et.push(f('Calcule o intercepto', ['b0', 'b0_err'], 'b0', { sy: 'sy', sx: 'sx', n: 'n', b1: 'b1' }, 'b0', 'b_0', { casas: c }));
      if (o.pede === 'pred') et.push(f('Faça a predição', ['yhat', 'xhat'], 'yhat', { b0: 'b0', b1: 'b1', x: o.x || 'xs' }, 'yh', '\\hat y'));
    } else {
      et.push(f('Calcule o coeficiente de correlação', ['r', 'b1'], 'r', S, 'r', 'r', { casas: c, alt: S }));
      if (o.pede === 'r2') et.push(f('Calcule o coeficiente de determinação', ['r2', 'raiz_r2'], 'r2', { r: 'r' }, 'R2', 'R^2'));
    }
    const fims = { reta: { k: ['b0', 'b1'], fmt: [o.fmt || 'n2', o.fmt1 || o.fmt || 'n2'], lab: ['b₀', 'b₁'] }, b1: { k: 'b1', fmt: o.fmt || 'n4', lab: ['b₁'] }, pred: { k: 'yh', fmt: o.fmt || 'n2', lab: ['ŷ'] }, r: { k: 'r', fmt: o.fmt || 'n4', lab: ['r'] }, r2: { k: 'R2', fmt: o.fmt || 'n2', lab: ['R²'] } };
    return { etapas: et, fim: fims[o.pede] };
  };
  // ANOVA da regressão: SQTotal e SQRes (ou SQReg) dados, n, F crítico dado
  T.anova_reg = (P, o) => {
    const et = [];
    if (o.falta === 'sqreg') et.push(f('Complete a soma de quadrados da regressão', ['sqreg', 'sqres'], 'sqreg', { t: 'sqt', a: 'sqres' }, 'sqreg', 'SQ_{Reg}'));
    else et.push(f('Complete a soma de quadrados do resíduo', ['sqres', 'sqreg'], 'sqres', { t: 'sqt', a: 'sqreg' }, 'sqres', 'SQ_{Res}'));
    et.push(f('Calcule a estatística F', ['fsq', 'fsq_n1', 'fcalc'], 'fsq', { a: 'sqreg', b: 'sqres', n: 'n' }, 'F', 'F', { casas: 2, alt: { a: 'sqreg', b: 'sqres' } }));
    if (o.r2) { et.push(f('Calcule o coeficiente de determinação', ['r2_sq', 'fcalc'], 'r2_sq', { a: 'sqreg', b: 'sqt' }, 'R2', 'R^2', { alt: { a: 'sqreg', b: 'sqt' } })); }
    et.push(f('Compare com o F tabelado do enunciado', ['rej_f', 'rej_q'], 'rej_f', { f: 'F', c: 'fc' }, 'dec', '', { alt: { q: 'F', c: 'fc' } }));
    return { etapas: et, fim: { k: o.r2 ? ['F', 'R2', 'dec'] : ['F', 'dec'], fmt: o.r2 ? ['n2', 'n2', 'txt'] : ['n2', 'txt'], lab: o.r2 ? ['F', 'R²'] : ['F'] } };
  };

  /* fórmulas auxiliares usadas pelos tipos */
  F.dp_sq = { nome: 'Desvio padrão a partir da soma de quadrados', tex: 'S=\\sqrt{\\dfrac{\\sum(x_i-\\bar X)^2}{n-1}}', vars: [['sq', '\\sum(x_i-\\bar X)^2', ''], ['n', 'n', '']], f: v => Math.sqrt(v.sq / (v.n - 1)), sub: (v, N) => `\\sqrt{\\dfrac{${N(v.sq)}}{${N(v.n)}-1}}`, res: 'S' };
  F.dp_sq_n = { nome: 'Desvio a partir da soma de quadrados, dividindo por n', tex: 'S=\\sqrt{\\dfrac{\\sum(x_i-\\bar X)^2}{n}}', vars: [['sq', '\\sum(x_i-\\bar X)^2', ''], ['n', 'n', '']], f: v => Math.sqrt(v.sq / v.n), sub: (v, N) => `\\sqrt{\\dfrac{${N(v.sq)}}{${N(v.n)}}}`, res: 'S' };
  F.alvo_ic = { nome: 'Área de 0 até o z crítico pelo nível de confiança', tex: 'A=\\dfrac{1-\\alpha}{2}', vars: [['nc', '1-\\alpha', 'nível de confiança']], f: v => v.nc / 2, sub: (v, N) => `\\dfrac{${N(v.nc)}}{2}`, res: 'A' };
})();
