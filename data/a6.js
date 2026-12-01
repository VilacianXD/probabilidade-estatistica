/* Aula 6 · Lista de Distribuições Contínuas (Listas_Prob_Est (4).pdf; gabarito impresso em branco) e exemplos do slide. */
(function () {
  const LC = 'Distribuições contínuas', A = 'a6';
  const C = (rot, txt, vs) => ({ rot, txt, tipo: 'conceito', versoes: vs.map(([enun, alts]) => ({ enun, alts })) });
  const N = (std, x) => Object.assign({ tipo: 'normal', std }, x);

  const z1 = [
    { a: 1.2, b: -0.68, c1: -0.46, c2: 2.21, d: -0.6, e: 0.62, f1: 0.18, f2: 0.26, g1: -0.95, g2: -0.41, h: 1.51, i: -0.5 },
    { a: 0.85, b: -1.37, c1: -1.12, c2: 0.73, d: -1.05, e: 1.96, f1: 0.44, f2: 1.08, g1: -2.03, g2: -0.67, h: 1.96, i: -1.2 },
    { a: 2.05, b: -0.33, c1: -2.4, c2: 1.15, d: -0.27, e: 0.9, f1: 1.3, f2: 2.12, g1: -1.5, g2: -0.25, h: 2.58, i: -0.84 },
  ];
  Q({ id: 'co1', aula: A, secao: 'normal', lista: LC, num: 1, enun: 'Determine a área limitada pela curva normal (Z normal padrão) em cada caso:', versoes: z1,
    chips: { a: 'z = #', b: 'z = #', c1: 'z = #', c2: 'z = #', d: 'z = #', e: 'z = #', f1: 'z = #', f2: 'z = #', g1: 'z = #', g2: 'z = #', h: 'z = #', i: 'z = #' },
    itens: [
      Object.assign({ rot: 'a', txt: '$0 \\le Z \\le {a}$' }, N('z', { hi: 'a', zero: true })),
      Object.assign({ rot: 'b', txt: '${b} \\le Z \\le 0$' }, N('z', { lo: 'b', zero: true })),
      Object.assign({ rot: 'c', txt: '${c1} \\le Z \\le {c2}$' }, N('z', { lo: 'c1', hi: 'c2' })),
      Object.assign({ rot: 'd', txt: '$Z \\le {d}$' }, N('z', { hi: 'd' })),
      Object.assign({ rot: 'e', txt: '$Z > {e}$' }, N('z', { lo: 'e' })),
      Object.assign({ rot: 'f', txt: '${f1} \\le Z \\le {f2}$' }, N('z', { lo: 'f1', hi: 'f2' })),
      Object.assign({ rot: 'g', txt: '${g1} \\le Z \\le {g2}$' }, N('z', { lo: 'g1', hi: 'g2' })),
      Object.assign({ rot: 'h', txt: '$Z < -{h}$ ou $Z > {h}$' }, N('z', { lo: 'h', fora: true })),
      Object.assign({ rot: 'i', txt: '$Z > {i}$' }, N('z', { lo: 'i' })),
    ] });
  Q({ id: 'co2', aula: A, secao: 'normal', lista: LC, num: 2, enun: 'A durabilidade de um pneu é normal com média {mu} km e desvio padrão {s} km.',
    versoes: [{ mu: 60000, s: 10000, x: 75000, a: 50000, b: 70000 }, { mu: 45000, s: 8000, x: 55000, a: 40000, b: 50000 }, { mu: 80000, s: 12000, x: 98000, a: 74000, b: 92000 }],
    chips: { mu: '# km', s: '# km', x: '# km', a: '# km', b: '# km' },
    itens: [
      Object.assign({ rot: 'a', txt: 'Qual a probabilidade de um pneu durar mais de {x} km?' }, N('x', { lo: 'x' })),
      Object.assign({ rot: 'b', txt: 'Qual a probabilidade de durar entre {a} km e {b} km?' }, N('x', { lo: 'a', hi: 'b' })),
    ] });
  Q({ id: 'co3', aula: A, secao: 'normal', lista: LC, num: 3, enun: 'Z é normal reduzida. Calcule z de modo que:',
    versoes: [{ pa: 0.25, pb: 0.1, pc: 0.25, z0: 0.5, pd: 0.4 }, { pa: 0.3, pb: 0.05, pc: 0.2, z0: 0.3, pd: 0.6 }, { pa: 0.15, pb: 0.9, pc: 0.3, z0: 0.2, pd: 0.8 }],
    chips: { pa: '#', pb: '#', pc: '#', z0: '#', pd: '#' },
    itens: [
      { rot: 'a', txt: '$P(Z < z) = {pa}$', tipo: 'zinv', modo: 'menor', p: 'pa' },
      { rot: 'b', txt: '$P(Z < z) = {pb}$', tipo: 'zinv', modo: 'menor', p: 'pb' },
      { rot: 'c', txt: '$P({z0} < Z < z) = {pc}$', tipo: 'zinv', modo: 'apos', p: 'pc', a: 'z0' },
      { rot: 'd', txt: '$P(-z < Z < z) = {pd}$', tipo: 'zinv', modo: 'central', p: 'pd' },
    ] });
  Q({ id: 'co4', aula: A, secao: 'normal', lista: LC, num: 4, enun: 'A concentração sérica de tiroxina em cães machos sadios é normal com média {mu} mcg/100ml e desvio padrão {s} mcg/100ml. Determine a probabilidade de a concentração ser:',
    versoes: [{ mu: 2.04, s: 0.78, x1: 2.81, x2: 1.8, a: 1.01, b: 2.5 }, { mu: 2.5, s: 0.6, x1: 3.1, x2: 2.2, a: 1.7, b: 2.9 }, { mu: 1.8, s: 0.5, x1: 2.6, x2: 1.5, a: 1.2, b: 2.3 }],
    chips: { mu: '#', s: '#', x1: '#', x2: '#', a: '#', b: '#' },
    itens: [
      Object.assign({ rot: 'a', txt: 'inferior a {x1};' }, N('x', { hi: 'x1' })),
      Object.assign({ rot: 'b', txt: 'superior a {x2};' }, N('x', { lo: 'x2' })),
      Object.assign({ rot: 'c', txt: 'entre {a} e {b}.' }, N('x', { lo: 'a', hi: 'b' })),
    ] });
  Q({ id: 'co5', aula: A, secao: 'normal', lista: LC, num: 5, enun: 'X, o valor mensal das vendas de um produto, é normal com média \\${mu} e desvio padrão \\${s}. Avalie as afirmações:',
    versoes: [{ mu: 550, s: 50, x1: 600, a: 450, b: 550, x3: 458 }, { mu: 400, s: 40, x1: 480, a: 360, b: 400, x3: 366 }, { mu: 800, s: 100, x1: 900, a: 600, b: 800, x3: 716 }],
    chips: { mu: 'US\\$ #', s: 'US\\$ #', x1: 'US\\$ #', a: 'US\\$ #', b: 'US\\$ #', x3: 'US\\$ #' },
    itens: [
      Object.assign({ rot: '1', txt: '"A probabilidade de as vendas superarem \\${x1} é 5,3%." Calcule essa probabilidade.' }, N('x', { lo: 'x1' })),
      Object.assign({ rot: '2', txt: '"O intervalo ({a} – {b}) contém 68,3% dos valores." Calcule a probabilidade desse intervalo.' }, N('x', { lo: 'a', hi: 'b' })),
      Object.assign({ rot: '3', txt: '"Em 20% dos casos as vendas são inferiores a \\${x3}." Calcule $P(X < {x3})$.' }, N('x', { hi: 'x3' })),
      C('4 e 5', 'E as duas afirmações teóricas?', [
        ['"4. A normal é plenamente especificada pela média" e "5. A distribuição é contínua e simétrica em relação a 550 e a moda divide a área em duas metades iguais":', [['A 4 é falsa (precisa também da variância) e a 5 é verdadeira (moda = mediana = média = 550).', true, 'A normal tem dois parâmetros; na normal, moda, mediana e média coincidem.'], ['As duas são verdadeiras, pois a normal só depende da média.', false, 'A normal precisa de µ e σ².'], ['As duas são falsas, pois a normal não é simétrica em torno da média.', false, 'A 5 descreve corretamente a simetria.'], ['A 4 é verdadeira e a 5 é falsa, porque a moda difere da média.', false, 'É o contrário.']]],
        ['Sobre a normal de média 400 e desvio 40:', [['É simétrica em torno de 400, e média, moda e mediana valem 400.', true, 'Propriedade da normal.'], ['A moda é maior que a média, pois a curva é assimétrica à direita.', false, 'Na normal coincidem.'], ['Fica definida só pela média; o desvio padrão não altera a curva.', false, 'Precisa de σ.'], ['A área à direita de 400 é 0,6, porque a curva é simétrica em 400.', false, 'É 0,5.']]],
        ['Para a normal de média 800 e desvio 100:', [['P(X > 800) = 0,5 e os pontos de inflexão estão em 700 e 900.', true, 'Simetria e inflexão a σ da média.'], ['P(X > 800) = 0,68, e a inflexão está em 700 e 900.', false, 'É 0,5.'], ['A inflexão está em 600 e 1000, e P(X > 800) = 0,5.', false, 'Está a 1σ.'], ['A curva é assimétrica à direita, e a moda é menor que 800.', false, 'É simétrica.']]],
      ]),
    ] });
  Q({ id: 'co6', aula: A, secao: 'normal', lista: LC, num: 6, enun: 'A demanda semanal de uma firma é normal com média {mu} unidades e variância {v} unidades². Avalie as afirmações:',
    versoes: [{ mu: 60, v: 196, x2: 88, c: 80, d: 40, x5: 100 }, { mu: 50, v: 100, x2: 72, c: 65, d: 35, x5: 80 }, { mu: 120, v: 400, x2: 160, c: 150, d: 90, x5: 180 }],
    chips: { mu: '#', v: '# (variância)', x2: '#', c: '#', d: '#', x5: '#' },
    itens: [
      Object.assign({ rot: '2', txt: '"A chance de vender mais de {x2} unidades é maior do que 5%." Calcule essa chance.' }, N('x', { lo: 'x2', var: 'v' })),
      Object.assign({ rot: '4', txt: '"A chance de as vendas diferirem da média em mais de 20 unidades é de aproximadamente 15%." Calcule (limite {c}).' }, N('x', { lo: 'c', fora: true, var: 'v' })),
      Object.assign({ rot: '5', txt: '"A chance de vender mais de {x5} unidades é aproximadamente 3%." Calcule.' }, N('x', { lo: 'x5', var: 'v' })),
      C('1 e 3', 'E as afirmações 1 e 3?', [
        ['"1. A chance de vender mais de 116 unidades é desprezível" e "3. A chance de vender mais de 80 é igual à de vender menos de 40":', [['As duas são verdadeiras: 116 está a 4σ da média, e 80 e 40 são simétricos em torno de 60.', true, 'z = 4 dá área praticamente 0,5; ±1,43 dão caudas iguais.'], ['Só a 1 é verdadeira; a 3 é falsa porque 80 e 40 não são simétricos.', false, 'A 3 vale pela simetria.'], ['Só a 3 é verdadeira; a 1 é falsa porque 116 está a 2σ da média.', false, 'A 1 também: z = 4.'], ['As duas são falsas, pois nenhuma das probabilidades é tão pequena.', false, 'As duas valem.']]],
        ['Com média 50 e variância 100: "vender mais de 65 é tão provável quanto vender menos de 35":', [['Verdadeiro, por simetria (z = ±1,5).', true, 'Mesma distância da média.'], ['Falso, porque 65 e 35 não são simétricos em torno da média.', false, 'São simétricos.'], ['Só se a variância fosse 1, caso em que z seria ±15.', false, 'Não.'], ['Não dá para saber sem consultar a tabela da distribuição normal.', false, 'Dá.']]],
        ['Com média 120 e variância 400: "vender mais de 200 é desprezível":', [['Verdadeiro: 200 está a 4σ (σ = 20) da média.', true, 'z = 4.'], ['Falso: é cerca de 16%, pois 200 está a 1σ da média.', false, 'Isso seria z = 1.'], ['Falso: σ = 400, então 200 está a 0,2σ da média.', false, '400 é a variância.'], ['Não dá para saber sem consultar a tabela da distribuição normal.', false, 'Dá.']]],
      ]),
    ] });
  Q({ id: 'co7', aula: A, secao: 'normal', lista: LC, num: 7, enun: 'O diâmetro de uma rosca é normal com média {mu} polegadas e desvio padrão {s} polegadas. Determine a porcentagem de roscas com diâmetro:',
    versoes: [{ mu: 0.614, s: 0.0025, a: 0.61, b: 0.618, x2: 0.617, x3: 0.608 }, { mu: 0.5, s: 0.004, a: 0.494, b: 0.506, x2: 0.507, x3: 0.49 }, { mu: 0.75, s: 0.003, a: 0.746, b: 0.755, x2: 0.756, x3: 0.744 }],
    chips: { mu: '# pol', s: '# pol', a: '#', b: '#', x2: '#', x3: '#' },
    itens: [
      Object.assign({ rot: '1', txt: 'entre {a} e {b};' }, N('x', { lo: 'a', hi: 'b', fmt: 'pct2' })),
      Object.assign({ rot: '2', txt: 'maior do que {x2};' }, N('x', { lo: 'x2', fmt: 'pct2' })),
      Object.assign({ rot: '3', txt: 'menor do que {x3}.' }, N('x', { hi: 'x3', fmt: 'pct2' })),
    ] });

  /* ---------- exemplos do slide ---------- */
  Q({ id: 'a6x1', aula: A, secao: 'normal', titulo: 'Exemplo do slide · altura da turma',
    enun: 'A altura de uma classe é normal com média {mu} cm e variância {v} cm². Qual a probabilidade de encontrar alunos com altura entre {a} e {b} cm?',
    versoes: [{ mu: 175, v: 225, a: 165, b: 187 }, { mu: 168, v: 144, a: 160, b: 180 }, { mu: 172, v: 100, a: 165, b: 190 }], chips: { mu: '# cm', v: '# cm²', a: '# cm', b: '# cm' },
    itens: [Object.assign({ rot: '', nota: 'Resposta do slide para a versão original: 53,67%.' }, N('x', { lo: 'a', hi: 'b', var: 'v' }))] });
  Q({ id: 'a6x2', aula: A, secao: 'outras', titulo: 'Exemplo do slide · ponto ao acaso',
    enun: 'Um ponto é escolhido ao acaso no segmento [{a}, {b}]. Qual a probabilidade de estar entre {c} e {d}?',
    versoes: [{ a: 0, b: 2, c: 1, d: 1.5 }, { a: 0, b: 10, c: 2, d: 5 }, { a: 1, b: 5, c: 1.5, d: 4 }], chips: { a: '#', b: '#', c: '#', d: '#' },
    itens: [{ rot: '', tipo: 'cadeia', prob: true, py: '(d-c)/(b-a)', tol: 1e-6, etapas: [['f', 'Escolha a fórmula', ['unif', 'exp_le', 'classica'], 'unif', { c: 'c', d: 'd', a: 'a', b: 'b' }, 'P', 'P', { alt: { a: 'd', o: 'b' } }]], fim: { k: 'P', fmt: 'p4' } }] });
  Q({ id: 'a6x3', aula: A, secao: 'outras', titulo: 'Exemplo do slide · vazamento no tubo',
    enun: 'Tubos de {L} m são pressionados até o primeiro vazamento; a distância X até uma das extremidades é uniforme em [0, {L}]. Qual a probabilidade de o vazamento estar a no máximo {m} m de uma das extremidades?',
    versoes: [{ L: 6, m: 1, z: 0 }, { L: 8, m: 1.5, z: 0 }, { L: 10, m: 2, z: 0 }].map(v => Object.assign(v, { m2: 2 * v.m })), chips: { L: '# m', m: '# m', m2: '# m (as duas pontas)', z: '#' },
    itens: [{ rot: '', tipo: 'cadeia', prob: true, py: '2*m/L', tol: 1e-6, etapas: [['f', 'Some os dois trechos de comprimento m nas pontas', ['unif', 'classica'], 'unif', { c: 'z', d: 'm2', a: 'z', b: 'L' }, 'P', 'P', { alt: { a: 'm', o: 'L' } }]], fim: { k: 'P', fmt: 'p4' } }] });
  Q({ id: 'a6x4', aula: A, secao: 'outras', titulo: 'Exemplos do slide · exponencial',
    enun: 'O tempo X (horas ou minutos) até o evento segue uma exponencial com λ = {l}.',
    versoes: [{ l: 0.2, x1: 10, x2: 2, x3: 8 }, { l: 0.5, x1: 3, x2: 1, x3: 4 }, { l: 0.1, x1: 15, x2: 5, x3: 20 }], chips: { l: 'λ = #', x1: '#', x2: '#', x3: '#' },
    itens: [
      { rot: 'a', txt: 'Probabilidade de durar mais de {x1}.', tipo: 'cadeia', prob: true, py: 'exp(-l*x1)', tol: 1e-4, etapas: [['f', 'Escolha a fórmula', ['exp_gt', 'exp_le', 'exp_media'], 'exp_gt', { l: 'l', x: 'x1' }, 'P', 'P']], fim: { k: 'P', fmt: 'p4' }, nota: 'Slide, versão original: 13,5%.' },
      { rot: 'b', txt: 'Probabilidade de o próximo cliente chegar em até {x2}.', tipo: 'cadeia', prob: true, py: '1-exp(-l*x2)', tol: 1e-4, etapas: [['f', 'Escolha a fórmula', ['exp_gt', 'exp_le', 'exp_media'], 'exp_le', { l: 'l', x: 'x2' }, 'P', 'P']], fim: { k: 'P', fmt: 'p4' }, nota: 'Slide, versão original: 0,3297.' },
      { rot: 'c', txt: 'Probabilidade de o próximo cliente demorar mais que {x3}.', tipo: 'cadeia', prob: true, py: 'exp(-l*x3)', tol: 1e-4, etapas: [['f', 'Escolha a fórmula', ['exp_gt', 'exp_le', 'exp_media'], 'exp_gt', { l: 'l', x: 'x3' }, 'P', 'P']], fim: { k: 'P', fmt: 'p4' }, nota: 'Slide, versão original: 0,2019.' },
    ] });
  Q({ id: 'a6c1', aula: A, secao: 'outras', titulo: 'Exercício do slide · tipo de amostragem',
    itens: [C('', '', [
      ['Um shopping, a partir do décimo cliente, escolhe um a cada 5 que entram para saber a opinião. A amostragem é:', [['Sistemática, escolhendo uma família a cada k do cadastro', true, 'Um início e um intervalo fixo numa fila.'], ['Estratificada, sorteando famílias dentro de cada bairro', false, 'Não há estratos.'], ['Por conglomerados, sorteando grupos inteiros de sujeitos', false, 'Não se sorteiam grupos inteiros.'], ['Aleatória simples, sorteando os sujeitos da população toda', false, 'Não há sorteio de todos.']]],
      ['Sorteiam-se quarteirões de um bairro e estudam-se todas as famílias dos quarteirões sorteados. A amostragem é:', [['Por conglomerados, sorteando grupos inteiros de sujeitos', true, 'Grupos inteiros sorteados.'], ['Sistemática, escolhendo uma família a cada k do cadastro', false, 'Não há intervalo fixo.'], ['Estratificada, sorteando famílias dentro de cada bairro', false, 'Estratos teriam amostra dentro de cada um.'], ['De conveniência, com as famílias mais acessíveis aos pesquisadores', false, 'Há sorteio.']]],
      ['Uma população de 600 sujeitos (325 mulheres e 275 homens) é dividida por sexo e sorteia-se dentro de cada grupo na mesma proporção. A amostragem é:', [['Estratificada proporcional', true, 'Estratos representados pelo seu peso.'], ['Aleatória simples, sorteando os sujeitos da população toda', false, 'Há divisão em estratos.'], ['Sistemática, escolhendo uma família a cada k do cadastro', false, 'Não há intervalo.'], ['Por conglomerados, sorteando grupos inteiros de sujeitos', false, 'Não se pegam grupos inteiros.']]],
    ])] });
})();
