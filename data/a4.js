/* Aula 4 · Lista de Variável Aleatória (Listas_V.A.pdf). O gabarito impresso está em branco: as respostas foram calculadas e conferidas por _tools/verificar.py. */
(function () {
  const LV = 'Variável aleatória', A = 'a4';
  const C = (rot, txt, vs) => ({ rot, txt, tipo: 'conceito', versoes: vs.map(([enun, alts]) => ({ enun, alts })) });
  const sum = a => a.reduce((s, x) => s + x, 0);
  FORMULA('eh_dist', { nome: 'Confere as duas condições', tex: 'p(x_i)\\ge0\\ \\text{e}\\ \\sum p(x_i)=1', vars: [['p', 'p(x_i)', 'probabilidades']],
    f: v => v.p.every(x => x >= 0) && Math.abs(sum(v.p) - 1) < 1e-9 ? 'É distribuição de probabilidade' : 'Não é distribuição de probabilidade', sub: (v, N) => `\\sum p(x_i)=${N(sum(v.p))}`, res: '\\text{conclusão}' });
  FORMULA('kx', { nome: 'Probabilidade P(X = x) = kx', tex: 'P(X=x)=k\\,x', vars: [['k', 'k', ''], ['x', 'x', '']], f: v => v.k * v.x, sub: (v, N) => `${N(v.k)}\\times ${N(v.x)}`, res: 'P' });
  FORMULA('p_quad', { nome: 'Resolve a·p² + b·p = 1', tex: 'p=\\dfrac{-b+\\sqrt{b^2+4a}}{2a}', vars: [['a', 'a', 'nº de termos p²'], ['b', 'b', 'nº de termos p']], f: v => (-v.b + Math.sqrt(v.b * v.b + 4 * v.a)) / (2 * v.a), sub: (v, N) => `\\dfrac{-${N(v.b)}+\\sqrt{${N(v.b)}^2+4\\times ${N(v.a)}}}{2\\times ${N(v.a)}}`, res: 'p' });
  FORMULA('p_lin', { nome: 'Ignora os quadrados: b·p = 1', tex: 'p=\\dfrac{1}{a+b}', vars: [['a', 'a', ''], ['b', 'b', '']], f: v => 1 / (v.a + v.b), sub: (v, N) => `\\dfrac{1}{${N(v.a)}+${N(v.b)}}`, res: 'p' });
  [['e_p_p2', 'p + p²', 'p+p^2', p => p + p * p], ['e_2p2', '2p²', '2p^2', p => 2 * p * p], ['e_p2_2p', 'p² + 2p', 'p^2+2p', p => p * p + 2 * p], ['e_2p2_p', '2p² + p', '2p^2+p', p => 2 * p * p + p], ['e_2p', '2p', '2p', p => 2 * p]]
    .forEach(([id, nome, t, fn]) => FORMULA(id, { nome: 'Soma das probabilidades: ' + nome, tex: 'P=' + t, vars: [['p', 'p', '']], f: v => fn(v.p), sub: (v, N) => t.replace(/p/g, '(' + N(v.p) + ')'), res: 'P' }));
  FORMULA('lucro', { nome: 'Esperança da função L(X), termo a termo', tex: 'E[L]=\\sum 3(20+2{,}5x_i+0{,}6x_i^3)\\,p(x_i)', vars: [['x', 'x_i', ''], ['p', 'p(x_i)', '']], f: v => sum(v.x.map((x, i) => 3 * (20 + 2.5 * x + 0.6 * x ** 3) * v.p[i])), sub: (v, N) => `\\sum 3(20+2{,}5x_i+0{,}6x_i^3)p(x_i)`, res: 'E[L]' });
  FORMULA('lucro_med', { nome: 'Aplica L na média de X', tex: 'E[L]=3(20+2{,}5E(X)+0{,}6E(X)^3)', vars: [['x', 'x_i', ''], ['p', 'p(x_i)', '']], f: v => { const e = sum(v.x.map((x, i) => x * v.p[i])); return 3 * (20 + 2.5 * e + 0.6 * e ** 3); }, sub: () => '3(20+2{,}5E(X)+0{,}6E(X)^3)', res: 'E[L]' });
  FORMULA('e2_de_v', { nome: 'E(X²) a partir da variância', tex: 'E(X^2)=V(X)+[E(X)]^2', vars: [['v', 'V(X)', ''], ['e', 'E(X)', '']], f: v => v.v + v.e * v.e, sub: (v, N) => `${N(v.v)}+${N(v.e)}^2`, res: 'E(X^2)' });
  FORMULA('prod3', { nome: 'Produto de três fatores', tex: 'a\\cdot b\\cdot c', vars: [['a', 'a', ''], ['b', 'b', ''], ['c', 'c', '']], f: v => v.a * v.b * v.c, sub: (v, N) => `${N(v.a)}\\times ${N(v.b)}\\times ${N(v.c)}`, res: '' });
  const tabela = (lx, lp) => (P, M) => `<table class="dados"><tbody><tr><th>${lx}</th>${P.x.map(v => `<td>${M.fmt(v)}</td>`).join('')}</tr><tr><th>${lp}</th>${P.p.map(v => `<td>${M.fmt(v)}</td>`).join('')}</tr></tbody></table>`;

  Q({ id: 'va1', aula: A, secao: 'distribuicao', lista: LV, num: 1, enun: 'Verifique se a tabela descreve uma distribuição de probabilidade:', tabela: tabela('x', 'P(x)'),
    versoes: [{ x: [0, 1, 2, 3], p: [0.2, 0.5, 0.4, 0.3] }, { x: [0, 1, 2, 3], p: [0.1, 0.4, 0.3, 0.2] }, { x: [1, 2, 3, 4], p: [0.3, 0.3, 0.3, 0.2] }], chips: { p: 'as probabilidades P(x)' },
    itens: [{ rot: '', tipo: 'cadeia', py: '[sum(p), "É distribuição de probabilidade" if abs(sum(p)-1)<1e-9 and min(p)>=0 else "Não é distribuição de probabilidade"]', etapas: [['f', 'Some as probabilidades', ['soma_p', 'media_media'], 'soma_p', { p: 'p' }, 's', '\sum p', { alt: { x: 'p' } }], ['f', 'Confira as condições', ['eh_dist'], 'eh_dist', { p: 'p' }, 'c', '']], fim: { k: ['s', 'c'], fmt: ['n2', 'txt'], lab: ['Σ P(x)'] } }] });
  Q({ id: 'va2', aula: A, secao: 'distribuicao', lista: LV, num: 2,
    enun: 'Em um teste de confiabilidade com 7 usuários, X é o número de usuários que apresentam falha. A distribuição é $P(X = x) = kx$ para x = {x}.',
    versoes: [{ x: [1, 3, 5, 7], x5: 5 }, { x: [2, 4, 6, 8], x5: 6 }, { x: [1, 2, 3, 4, 5], x5: 4 }], chips: { x: 'os valores de x', x5: 'x = #' },
    itens: [
      { rot: '1', txt: 'Calcule o valor de k.', tipo: 'cadeia', py: '1/sum(x)', tol: 1e-4, etapas: [['f', 'Use Σ P(x) = 1', ['k_lin', 'k_conta'], 'k_lin', { x: 'x' }, 'k', 'k']], fim: { k: 'k', fmt: 'n4', lab: ['k'] } },
      { rot: '2', txt: 'Calcule $P(X = {x5})$.', tipo: 'cadeia', py: 'x5/sum(x)', tol: 1e-4, etapas: [['f', 'Use Σ P(x) = 1', ['k_lin', 'k_conta'], 'k_lin', { x: 'x' }, 'k', 'k'], ['f', 'Calcule a probabilidade', ['kx', 'direta'], 'kx', { k: 'k', x: 'x5' }, 'P', 'P', { alt: { a: 'k' } }]], fim: { k: 'P', fmt: 'p4' } },
    ] });
  Q({ id: 'va3', aula: A, secao: 'distribuicao', lista: LV, num: 3, enun: 'Lançam-se 2 dados. Seja X a soma das faces. Determine a distribuição de probabilidades de X.',
    versoes: [{ o: 36, s: 7, a: 6 }, { o: 36, s: 9, a: 4 }, { o: 36, s: 5, a: 4 }], chips: { o: '# resultados', a: '# pares com soma {s}' },
    itens: [
      { rot: 'P(X = s)', txt: 'Na distribuição, qual é $P(X = {s})$?', tipo: 'cadeia', prob: true, py: 'a/o', tol: 1e-4, etapas: [['f', 'Aplique a definição clássica', ['classica', 'complemento'], 'classica', { a: 'a', o: 'o' }, 'P', 'P']], fim: { k: 'P', fmt: 'p4' } },
      C('forma', '', [
        ['Sobre a distribuição da soma de dois dados:', [['X vai de 2 a 12; P(X = 7) = 6/36 é a maior; a distribuição é simétrica em torno de 7.', true, 'Há 6 pares com soma 7; as probabilidades crescem até 7 e depois caem.'], ['Todos os valores de 2 a 12 têm probabilidade 1/11, pois são onze resultados possíveis.', false, 'Os pares não se distribuem igualmente.'], ['X vai de 1 a 12, e P(X = 7) = 6/36 é a maior.', false, 'A menor soma é 2.'], ['P(X = 12) = 2/36, e a distribuição é simétrica em torno de 7.', false, 'Só (6, 6): 1/36.']]],
        ['P(X = 2) e P(X = 12) valem:', [['1/36 cada.', true, 'Só (1,1) e só (6,6).'], ['2/36 cada.', false, 'Há um par só para cada.'], ['1/11 cada.', false, 'Não são equiprováveis.'], ['0.', false, 'São possíveis.']]],
        ['A soma das probabilidades de X = 2 até X = 12 é:', [['1', true, 'Toda distribuição de probabilidade soma 1.'], ['36', false, 'Isso é o número de pares.'], ['11', false, 'Número de valores.'], ['6/36', false, 'Isso é P(X = 7).']]],
      ]),
    ] });
  Q({ id: 'va4', aula: A, secao: 'distribuicao', lista: LV, num: 4, enun: 'Dada a tabela (x = 0, 1, 2, 3, 4, 5): P(X = x) = {lin}.',
    versoes: [{ lin: '0, p², p², p, p, p²', a: 3, b: 2, ok2: 'e_p_p2', ok3: 'e_2p2', ok4: 'e_p2_2p' }, { lin: '0, p, p², p², p, p²', a: 3, b: 2, ok2: 'e_p_p2', ok3: 'e_p_p2', ok4: 'e_2p2_p' }, { lin: 'p², 0, p, p², p, p²', a: 3, b: 2, ok2: 'e_p_p2', ok3: 'e_p_p2', ok4: 'e_p2_2p' }],
    chips: { a: '# termos com p²', b: '# termos com p' },
    itens: [
      { rot: '1', txt: 'Ache p.', tipo: 'cadeia', py: '(-b+sqrt(b*b+4*a))/(2*a)', tol: 1e-4, etapas: [['f', 'Use Σ P(x) = 1', ['p_quad', 'p_lin'], 'p_quad', { a: 'a', b: 'b' }, 'p', 'p']], fim: { k: 'p', fmt: 'n4', lab: ['p'] } },
      { rot: '2', txt: 'Calcule $P(X \\ge 4)$.', tipo: 'cadeia', py: 'linsum(lin, [4, 5])', tol: 1e-4, etapas: [['f', 'Use Σ P(x) = 1', ['p_quad', 'p_lin'], 'p_quad', { a: 'a', b: 'b' }, 'p', 'p'], ['f', 'Some as probabilidades de x = 4 e x = 5', ['e_p_p2', 'e_2p2', 'e_p2_2p', 'e_2p2_p', 'e_2p'], P => P.ok2, { p: 'p' }, 'P', 'P']], fim: { k: 'P', fmt: 'p4' } },
      { rot: '2b', txt: 'Calcule $P(X < 3)$.', tipo: 'cadeia', py: 'linsum(lin, [0, 1, 2])', tol: 1e-4, etapas: [['f', 'Use Σ P(x) = 1', ['p_quad', 'p_lin'], 'p_quad', { a: 'a', b: 'b' }, 'p', 'p'], ['f', 'Some as probabilidades de x = 0, 1 e 2', ['e_p_p2', 'e_2p2', 'e_p2_2p', 'e_2p2_p', 'e_2p'], P => P.ok3, { p: 'p' }, 'P', 'P']], fim: { k: 'P', fmt: 'p4' } },
      { rot: '3', txt: 'Calcule $P(|X - 3| < 2)$, isto é, $P(2 \\le X \\le 4)$.', tipo: 'cadeia', py: 'linsum(lin, [2, 3, 4])', tol: 1e-4, etapas: [['f', 'Use Σ P(x) = 1', ['p_quad', 'p_lin'], 'p_quad', { a: 'a', b: 'b' }, 'p', 'p'], ['f', 'Some as probabilidades de x = 2, 3 e 4', ['e_p_p2', 'e_2p2', 'e_p2_2p', 'e_2p2_p', 'e_2p'], P => P.ok4, { p: 'p' }, 'P', 'P']], fim: { k: 'P', fmt: 'p4' } },
    ] });
  Q({ id: 'va5', aula: A, secao: 'distribuicao', lista: LV, num: 5, enun: '$P(x) = {f}$, com x = {x}. Isso determina uma função de distribuição de probabilidade?',
    versoes: [{ f: 'x/3', x: [0, 1, 2], p: [0, 1 / 3, 2 / 3] }, { f: 'x/6', x: [1, 2, 3], p: [1 / 6, 2 / 6, 3 / 6] }, { f: 'x/5', x: [0, 1, 2, 3], p: [0, 0.2, 0.4, 0.6] }], chips: { p: 'os valores P(x)' },
    itens: [{ rot: '', tipo: 'cadeia', py: '[sum(p), "É distribuição de probabilidade" if abs(sum(p)-1)<1e-9 and min(p)>=0 else "Não é distribuição de probabilidade"]', etapas: [['f', 'Some as probabilidades', ['soma_p', 'media_media'], 'soma_p', { p: 'p' }, 's', '\sum p', { alt: { x: 'p' } }], ['f', 'Confira as condições', ['eh_dist'], 'eh_dist', { p: 'p' }, 'c', '']], fim: { k: ['s', 'c'], fmt: ['n2', 'txt'], lab: ['Σ P(x)'] } }] });
  Q({ id: 'va6', aula: A, secao: 'esperanca', lista: LV, num: 6, enun: 'Seja Y o número de servidores que apresentam falhas por dia. A distribuição de Y é:', tabela: tabela('y', 'P(Y = y)'),
    versoes: [{ x: [1, 2, 3, 4, 5], p: [0.1, 0.1, 0.3, 0.3, 0.2] }, { x: [0, 1, 2, 3, 4], p: [0.2, 0.3, 0.25, 0.15, 0.1] }, { x: [1, 2, 3, 4, 5], p: [0.25, 0.2, 0.2, 0.2, 0.15] }], chips: { x: 'os valores y', p: 'as probabilidades' },
    itens: [
      C('1', 'Estabeleça a função de distribuição acumulada.', [
        ['F(y) nos pontos 1, 2, 3, 4, 5 vale:', [['0,1; 0,2; 0,5; 0,8; 1,0', true, 'Some as probabilidades até cada valor.'], ['0,1; 0,1; 0,3; 0,3; 0,2', false, 'Essas são as probabilidades pontuais.'], ['0,2; 0,5; 0,8; 1,0; 1,0', false, 'Deslocado de uma posição.'], ['0,1; 0,2; 0,3; 0,4; 0,5', false, 'Não acumula as probabilidades certas.']]],
        ['F(y) nos pontos 0, 1, 2, 3, 4 vale:', [['0,2; 0,5; 0,75; 0,9; 1,0', true, 'Acumulando.'], ['0,2; 0,3; 0,25; 0,15; 0,1', false, 'Pontuais.'], ['0,5; 0,75; 0,9; 1,0; 1,0', false, 'Deslocado.'], ['0,2; 0,4; 0,6; 0,8; 1,0', false, 'Não.']]],
        ['F(y) nos pontos 1, 2, 3, 4, 5 vale:', [['0,25; 0,45; 0,65; 0,85; 1,0', true, 'Acumulando.'], ['0,25; 0,2; 0,2; 0,2; 0,15', false, 'Pontuais.'], ['0,2; 0,4; 0,6; 0,8; 1,0', false, 'Não.'], ['0,45; 0,65; 0,85; 1,0; 1,0', false, 'Deslocado.']]],
      ]),
      { rot: '2 · E(Y)', tipo: 'cadeia', py: 'sum(a*b for a,b in zip(x,p))', tol: 1e-4, etapas: [['f', 'Calcule a esperança', ['esper', 'media_media', 'esper2'], 'esper', { x: 'x', p: 'p' }, 'E', 'E(Y)']], fim: { k: 'E', fmt: 'n2', lab: ['E(Y)'] } },
      { rot: '2 · V(Y)', tipo: 'cadeia', py: 'sum(a*a*b for a,b in zip(x,p))-sum(a*b for a,b in zip(x,p))**2', tol: 1e-4, etapas: [
        ['f', 'Calcule E(Y)', ['esper', 'media_media'], 'esper', { x: 'x', p: 'p' }, 'E', 'E(Y)'],
        ['f', 'Calcule E(Y²)', ['esper2', 'esper'], 'esper2', { x: 'x', p: 'p' }, 'E2', 'E(Y^2)'],
        ['f', 'Calcule a variância', ['var_va', 'var_va_err'], 'var_va', { e2: 'E2', e: 'E' }, 'V', 'V(Y)'],
      ], fim: { k: 'V', fmt: 'n2', lab: ['V(Y)'] } },
    ] });
  const vf7 = [{ v: [10, 12, 13, 25], F: [0.2, 0.5, 0.9, 1], a: 12, b: 20, c: 18 }, { v: [5, 8, 10, 15], F: [0.1, 0.4, 0.8, 1], a: 8, b: 12, c: 9 }, { v: [2, 4, 7, 9], F: [0.3, 0.6, 0.85, 1], a: 4, b: 8, c: 5 }];
  Q({ id: 'va7', aula: A, secao: 'distribuicao', lista: LV, num: 7,
    enun: 'A v.a. X tem FDA: F(x) = 0 se x < {v0}; {F0} se {v0} ≤ x < {v1}; {F1} se {v1} ≤ x < {v2}; {F2} se {v2} ≤ x < {v3}; 1 se x ≥ {v3}.',
    versoes: vf7.map(o => ({ v0: o.v[0], v1: o.v[1], v2: o.v[2], v3: o.v[3], F0: o.F[0], F1: o.F[1], F2: o.F[2], F3: 1, a: o.a, b: o.b, c: o.c })),
    chips: { F0: '# (degrau em {v0})', F1: '# (degrau em {v1})', F2: '# (degrau em {v2})', F3: '1 (a partir de {v3})' },
    itens: [
      C('1', 'Determine a função de probabilidade de X.', [
        ['As probabilidades nos pontos 10, 12, 13 e 25 são:', [['0,2; 0,3; 0,4; 0,1', true, 'Cada salto da FDA é a probabilidade do ponto.'], ['0,2; 0,5; 0,9; 1', false, 'Esses são os valores de F (acumulados).'], ['0,25 cada', false, 'Não são iguais.'], ['0,2; 0,3; 0,4; 0,2', false, 'O último salto é 1 − 0,9 = 0,1.']]],
        ['As probabilidades nos pontos 5, 8, 10 e 15 são:', [['0,1; 0,3; 0,4; 0,2', true, 'Saltos da FDA.'], ['0,1; 0,4; 0,8; 1', false, 'Acumulados.'], ['0,25 cada', false, 'Não.'], ['0,1; 0,3; 0,4; 0,1', false, 'O último salto é 0,2.']]],
        ['As probabilidades nos pontos 2, 4, 7 e 9 são:', [['0,3; 0,3; 0,25; 0,15', true, 'Saltos da FDA.'], ['0,3; 0,6; 0,85; 1', false, 'Acumulados.'], ['0,25 cada', false, 'Não.'], ['0,3; 0,3; 0,25; 0,25', false, 'O último salto é 0,15.']]],
      ]),
      { rot: '2', txt: 'Calcule $P(X \\le {a})$.', tipo: 'cadeia', py: 'F1', tol: 1e-6, etapas: [['f', 'Escolha a fórmula', ['fda_val', 'fda_cauda', 'fda_dif'], 'fda_val', { fa: 'F1' }, 'P', 'P', { alt: { fb: 'F1' } }]], fim: { k: 'P', fmt: 'n2' } },
      { rot: '3', txt: 'Calcule $P(X < {a})$.', tipo: 'cadeia', py: 'F0', tol: 1e-6, etapas: [['f', 'Escolha a fórmula (atenção ao degrau)', ['fda_val', 'fda_cauda', 'fda_dif'], 'fda_val', { fa: 'F0' }, 'P', 'P', { alt: { fb: 'F1' } }]], fim: { k: 'P', fmt: 'n2' } },
      { rot: '4', txt: 'Calcule $P({a} \\le X \\le {b})$.', tipo: 'cadeia', py: 'F2-F0', tol: 1e-6, etapas: [['f', 'Escolha a fórmula', ['fda_dif', 'fda_val', 'fda_cauda'], 'fda_dif', { fb: 'F2', fa: 'F0' }, 'P', 'P', { alt: { fa: 'F0' } }]], fim: { k: 'P', fmt: 'n2' } },
      { rot: '5', txt: 'Calcule $P(X > {c})$.', tipo: 'cadeia', py: '1-F2', tol: 1e-6, etapas: [['f', 'Escolha a fórmula', ['fda_cauda', 'fda_val', 'fda_dif'], 'fda_cauda', { fa: 'F2' }, 'P', 'P', { alt: { fb: 'F3' } }]], fim: { k: 'P', fmt: 'n2' } },
    ] });
  Q({ id: 'va8', aula: A, secao: 'esperanca', lista: LV, num: 8,
    enun: 'O lucro mensal de uma empresa é L = 3C, com C = 20 + 2,5X + 0,6X³, em que X (peças produzidas) tem a distribuição abaixo. Calcule o lucro médio da empresa.', tabela: tabela('X', 'P(X = x)'),
    versoes: [{ x: [10, 11, 12, 13, 14, 15], p: [0.1, 0.15, 0.35, 0.25, 0.1, 0.05] }, { x: [10, 11, 12, 13, 14, 15], p: [0.05, 0.2, 0.3, 0.25, 0.15, 0.05] }, { x: [8, 9, 10, 11, 12, 13], p: [0.1, 0.2, 0.3, 0.2, 0.15, 0.05] }],
    chips: { x: 'os valores de X', p: 'as probabilidades' },
    itens: [{ rot: '', tipo: 'cadeia', py: 'sum(3*(20+2.5*a+0.6*a**3)*b for a,b in zip(x,p))', tol: 0.01, etapas: [['f', 'Escolha como calcular E[L]', ['lucro', 'lucro_med'], 'lucro', { x: 'x', p: 'p' }, 'E', 'E[L]']], fim: { k: 'E', fmt: 'n2', lab: ['E(L)'] }, nota: 'Por ser L uma função não linear de X (tem X³), E[L] não é L calculado em E(X).' }] });
  Q({ id: 'va9', aula: A, secao: 'esperanca', lista: LV, num: 9, enun: 'A probabilidade de uma pessoa ganhar um prêmio de \\${g} é {p}. Qual a esperança de ganho?',
    versoes: [{ g: 10, p: 0.2, x: [10, 0], pp: [0.2, 0.8] }, { g: 50, p: 0.1, x: [50, 0], pp: [0.1, 0.9] }, { g: 25, p: 0.4, x: [25, 0], pp: [0.4, 0.6] }], chips: { x: 'ganhos possíveis', pp: 'probabilidades' },
    itens: [{ rot: '', tipo: 'cadeia', py: 'sum(a*b for a,b in zip(x,pp))', tol: 1e-6, etapas: [['f', 'Calcule a esperança', ['esper', 'media_media'], 'esper', { x: 'x', p: 'pp' }, 'E', 'E']], fim: { k: 'E', fmt: 'n2', lab: ['E'] } }] });
  Q({ id: 'va10', aula: A, secao: 'esperanca', lista: LV, num: 10, enun: 'Um empresário pode ter lucro de \\${l} com probabilidade {pl}, ou prejuízo de \\${q} com probabilidade {pq}. Determine a esperança de lucro.',
    versoes: [{ l: 300000, pl: 0.6, q: 100000, pq: 0.4 }, { l: 120000, pl: 0.45, q: 80000, pq: 0.55 }, { l: 500000, pl: 0.3, q: 150000, pq: 0.7 }].map(v => Object.assign(v, { x: [v.l, -v.q], pp: [v.pl, v.pq] })),
    chips: { x: 'resultados (lucro e −prejuízo)', pp: 'probabilidades' },
    itens: [{ rot: '', tipo: 'cadeia', py: 'l*pl-q*pq', tol: 1e-6, etapas: [['f', 'Calcule a esperança', ['esper', 'media_media'], 'esper', { x: 'x', p: 'pp' }, 'E', 'E']], fim: { k: 'E', fmt: 'n2', lab: ['E'] } }] });
  const t11 = [{ x: [2, 3, 4, 5, 6, 7], p: [0.1, 0.1, 0.3, 0.2, 0.2, 0.1] }, { x: [2, 3, 4, 5, 6, 7], p: [0.05, 0.15, 0.25, 0.25, 0.2, 0.1] }, { x: [2, 3, 4, 5, 6, 7], p: [0.15, 0.2, 0.25, 0.2, 0.1, 0.1] }];
  t11.forEach(v => { v.g = v.x.map(t => t < 6 ? 0.5 * (6 - t) : 0); });
  Q({ id: 'va11', aula: A, secao: 'esperanca', lista: LV, num: 11, enun: 'O tempo T (min) para um operário processar uma peça tem a distribuição abaixo. Se o tempo for inferior a 6 minutos, ele ganha R$ 0,50 por minuto poupado (G = ganho por peça).', tabela: tabela('t', 'P(t)'),
    versoes: t11, chips: { x: 'os valores t', p: 'as probabilidades', g: 'valores de G = 0,5(6 − t)' },
    itens: [
      C('a', 'Estabeleça a função de distribuição acumulada de T.', [
        ['F(t) em t = 2, 3, 4, 5, 6, 7:', [['0,1; 0,2; 0,5; 0,7; 0,9; 1', true, 'Acumulando.'], ['0,1; 0,1; 0,3; 0,2; 0,2; 0,1', false, 'Pontuais.'], ['0,2; 0,5; 0,7; 0,9; 1; 1', false, 'Deslocado.'], ['0,1; 0,2; 0,3; 0,4; 0,5; 0,6', false, 'Não.']]],
        ['F(t) em t = 2, 3, 4, 5, 6, 7:', [['0,05; 0,2; 0,45; 0,7; 0,9; 1', true, 'Acumulando.'], ['0,05; 0,15; 0,25; 0,25; 0,2; 0,1', false, 'Pontuais.'], ['0,2; 0,45; 0,7; 0,9; 1; 1', false, 'Deslocado.'], ['0,05; 0,2; 0,4; 0,6; 0,8; 1', false, 'Não.']]],
        ['F(t) em t = 2, 3, 4, 5, 6, 7:', [['0,15; 0,35; 0,6; 0,8; 0,9; 1', true, 'Acumulando.'], ['0,15; 0,2; 0,25; 0,2; 0,1; 0,1', false, 'Pontuais.'], ['0,35; 0,6; 0,8; 0,9; 1; 1', false, 'Deslocado.'], ['0,15; 0,3; 0,45; 0,6; 0,75; 1', false, 'Não.']]],
      ]),
      { rot: 'b', txt: 'Calcule o tempo médio de processamento.', tipo: 'cadeia', py: 'sum(a*b for a,b in zip(x,p))', tol: 1e-6, etapas: [['f', 'Calcule E(T)', ['esper', 'media_media'], 'esper', { x: 'x', p: 'p' }, 'E', 'E(T)']], fim: { k: 'E', fmt: 'n2', lab: ['E(T)'] } },
      C('c', 'Qual a distribuição de G?', [
        ['G vale 2; 1,5; 1; 0,5 e 0 com probabilidades:', [['0,1; 0,1; 0,3; 0,2 e 0,3', true, 'G = 0 para t = 6 e t = 7: 0,2 + 0,1.'], ['0,1; 0,1; 0,3; 0,2 e 0,2', false, 'Faltou somar t = 7 em G = 0.'], ['0,2 cada', false, 'Não.'], ['0,1; 0,2; 0,5; 0,7 e 1', false, 'Esses são acumulados.']]],
        ['G vale 2; 1,5; 1; 0,5 e 0 com probabilidades:', [['0,05; 0,15; 0,25; 0,25 e 0,3', true, 'G = 0 junta t = 6 e 7.'], ['0,05; 0,15; 0,25; 0,25 e 0,2', false, 'Faltou t = 7.'], ['0,2 cada', false, 'Não.'], ['Acumulados de T', false, 'Não.']]],
        ['G vale 2; 1,5; 1; 0,5 e 0 com probabilidades:', [['0,15; 0,2; 0,25; 0,2 e 0,2', true, 'G = 0 junta t = 6 e 7.'], ['0,15; 0,2; 0,25; 0,2 e 0,1', false, 'Faltou t = 7.'], ['0,2 cada', false, 'Não.'], ['Acumulados de T', false, 'Não.']]],
      ]),
      { rot: 'd · E(G)', tipo: 'cadeia', py: 'sum(a*b for a,b in zip(g,p))', tol: 1e-6, etapas: [['f', 'Calcule E(G)', ['esp_g', 'esper'], 'esp_g', { g: 'g', p: 'p' }, 'E', 'E(G)', { alt: { x: 'x' } }]], fim: { k: 'E', fmt: 'n4', lab: ['E(G)'] } },
      { rot: 'd · V(G)', tipo: 'cadeia', py: 'sum(a*a*b for a,b in zip(g,p))-sum(a*b for a,b in zip(g,p))**2', tol: 1e-6, etapas: [
        ['f', 'Calcule E(G)', ['esper', 'media_media'], 'esper', { x: 'g', p: 'p' }, 'E', 'E(G)'],
        ['f', 'Calcule E(G²)', ['esper2', 'esper'], 'esper2', { x: 'g', p: 'p' }, 'E2', 'E(G^2)'],
        ['f', 'Calcule a variância', ['var_va', 'var_va_err'], 'var_va', { e2: 'E2', e: 'E' }, 'V', 'V(G)'],
      ], fim: { k: 'V', fmt: 'n4', lab: ['V(G)'] } },
    ] });
  Q({ id: 'va12', aula: A, secao: 'esperanca', lista: LV, num: 12, enun: 'Com base na distribuição de T da questão anterior, determine:', tabela: tabela('t', 'P(t)'),
    versoes: t11.map(v => ({ x: v.x, p: v.p })), chips: { x: 'os valores t', p: 'as probabilidades' },
    itens: [
      { rot: 'a', txt: '$E(T^2)$', tipo: 'cadeia', py: 'sum(a*a*b for a,b in zip(x,p))', tol: 1e-6, etapas: [['f', 'Calcule E(T²)', ['esper2', 'esper'], 'esper2', { x: 'x', p: 'p' }, 'E2', 'E(T^2)']], fim: { k: 'E2', fmt: 'n2', lab: ['E(T²)'] } },
      { rot: 'b', txt: '$E[(T - E(T))^2]$', tipo: 'cadeia', py: 'sum(a*a*b for a,b in zip(x,p))-sum(a*b for a,b in zip(x,p))**2', tol: 1e-6, etapas: [
        ['f', 'Calcule E(T)', ['esper', 'media_media'], 'esper', { x: 'x', p: 'p' }, 'E', 'E(T)'],
        ['f', 'Calcule E(T²)', ['esper2', 'esper'], 'esper2', { x: 'x', p: 'p' }, 'E2', 'E(T^2)'],
        ['f', 'Use a forma prática da variância', ['var_va', 'var_va_err'], 'var_va', { e2: 'E2', e: 'E' }, 'V', 'V(T)'],
      ], fim: { k: 'V', fmt: 'n2' } },
    ] });
  Q({ id: 'va13', aula: A, secao: 'esperanca', lista: LV, num: 13,
    enun: 'Um vendedor visita, num dia, um ou dois clientes, com probabilidades {p1} e {p2}. Cada contato resulta na venda de um equipamento de \\${v} com probabilidade {pv}, ou nenhuma venda. Y é o valor total de vendas diárias. Calcule a venda média diária.',
    versoes: [{ p1: 1 / 3, p2: 2 / 3, v: 50000, pv: 0.1 }, { p1: 0.5, p2: 0.5, v: 40000, pv: 0.2 }, { p1: 0.25, p2: 0.75, v: 30000, pv: 0.15 }].map(o => Object.assign(o, { nc: [1, 2], pc: [o.p1, o.p2] })),
    chips: { nc: 'clientes por dia (1 ou 2)', pc: 'probabilidades das visitas', v: 'US\\$ #', pv: '#' },
    itens: [{ rot: '', tipo: 'cadeia', py: '(p1+2*p2)*pv*v', tol: 0.01, etapas: [
      ['f', 'Número médio de clientes visitados', ['esper', 'media_media'], 'esper', { x: 'nc', p: 'pc' }, 'En', 'E(N)'],
      ['f', 'Venda média: E(N) × probabilidade de venda × valor', ['prod3', 'esper'], 'prod3', { a: 'En', b: 'pv', c: 'v' }, 'E', 'E(Y)'],
    ], fim: { k: 'E', fmt: 'n2', lab: ['E(Y)'] }, nota: 'Pela distribuição de Y (0; 50.000; 100.000 com 0,84; 0,1533; 0,0067 na versão original) chega-se ao mesmo valor.' }] });

  Q({ id: 'a4x1', aula: A, secao: 'esperanca', titulo: 'Exemplos do slide · propriedades',
    enun: 'Sabe-se que $E(X)$ = {e} e $V(X)$ = {v}.',
    versoes: [{ e: 5, v: 2, a: 3, b: 10 }, { e: 4, v: 3, a: 2, b: 5 }, { e: 7, v: 1.5, a: 4, b: -3 }], chips: { e: 'E(X) = #', v: 'V(X) = #', a: 'a = #', b: 'b = #' },
    itens: [
      { rot: 'E(X²)', txt: 'Qual é $E(X^2)$?', tipo: 'cadeia', py: 'v+e*e', tol: 1e-6, etapas: [['f', 'Isole E(X²) em V = E(X²) − E(X)²', ['e2_de_v', 'var_va', 'var_lin'], 'e2_de_v', { v: 'v', e: 'e' }, 'R', 'E(X^2)', { alt: { e2: 'v', a: 'e' } }]], fim: { k: 'R', fmt: 'n2' } },
      { rot: 'V(aX+b)', txt: 'Qual é $V({a}X + {b})$?', tipo: 'cadeia', py: 'a*a*v', tol: 1e-6, etapas: [['f', 'Propriedade da variância', ['var_lin', 'var_lin_err'], 'var_lin', { a: 'a', v: 'v' }, 'R', 'V', { alt: { b: 'b' } }]], fim: { k: 'R', fmt: 'n2' } },
      { rot: 'E(aX+b)', txt: 'Qual é $E({a}X + {b})$?', tipo: 'cadeia', py: 'a*e+b', tol: 1e-6, etapas: [['f', 'Propriedade da esperança', ['esp_lin', 'var_lin'], 'esp_lin', { a: 'a', e: 'e', b: 'b' }, 'R', 'E', { alt: { v: 'e' } }]], fim: { k: 'R', fmt: 'n2' } },
    ] });
})();
