/* Aula 5 · Lista de Distribuições Discretas (Listas_Prob_Est (5).pdf), com gabarito. */
(function () {
  const LB = 'Distribuições discretas', A = 'a5';
  const C = (rot, txt, vs) => ({ rot, txt, tipo: 'conceito', versoes: vs.map(([enun, alts]) => ({ enun, alts })) });
  FORMULA('somak', { nome: 'Contar os dias até a data', tex: 'k=a+b', vars: [['a', 'a', ''], ['b', 'b', '']], f: v => v.a + v.b, sub: (v, N) => `${N(v.a)}+${N(v.b)}`, res: 'k' });

  Q({ id: 'bi1', aula: A, secao: 'binomial', lista: LB, num: 1, enun: 'Lançam-se {n} dados perfeitos. Considerando como "sucesso" o aparecimento da face 6 (probabilidade 1/6), ache as probabilidades de:',
    versoes: [{ n: 4, p: 1 / 6, k: 2 }, { n: 5, p: 1 / 6, k: 2 }, { n: 4, p: 1 / 6, k: 1 }], chips: { n: '# dados', p: '1/6 (face 6)', k: '# sucessos' },
    itens: [
      { rot: '1', txt: 'ocorrerem {k} sucessos;', tipo: 'binom', f: 'bin_eq' },
      { rot: '2', txt: 'ocorrerem pelo menos {k} sucessos;', tipo: 'binom', f: 'bin_ge' },
      { rot: '3', txt: 'ocorrerem no máximo {k} sucessos.', tipo: 'binom', f: 'bin_le' },
    ] });
  Q({ id: 'bi2', aula: A, secao: 'binomial', lista: LB, num: 2, enun: 'Uma prova tem {n} questões de múltipla escolha com {m} alternativas cada, só uma correta. Respondendo ao acaso, qual a probabilidade de acertar exatamente as {n} questões?',
    versoes: [{ n: 10, m: 4, p: 0.25 }, { n: 8, m: 5, p: 0.2 }, { n: 6, m: 4, p: 0.25 }], chips: { n: '# questões', m: '# alternativas', p: '#' },
    itens: [{ rot: '', tipo: 'binom', f: 'pot', k: 'n', fmt: 'p8' }] });
  Q({ id: 'bi3', aula: A, secao: 'binomial', lista: LB, num: 3, enun: 'Certa distribuição binomial tem média {e} e variância {v}. Determine n e p.',
    versoes: [{ e: 12, v: 8 }, { e: 8, v: 6 }, { e: 15, v: 10 }], chips: { e: 'média = #', v: 'variância = #' },
    itens: [
      { rot: 'p', tipo: 'cadeia', py: '1-v/e', tol: 1e-6, etapas: [['f', 'Divida a variância pela média: 1 − p = V/E', ['bin_p', 'bin_q'], 'bin_p', { e: 'e', v: 'v' }, 'p', 'p']], fim: { k: 'p', fmt: 'n4', lab: ['p'] } },
      { rot: 'n', tipo: 'cadeia', py: 'e/(1-v/e)', tol: 1e-6, etapas: [['f', 'Ache p', ['bin_p', 'bin_q'], 'bin_p', { e: 'e', v: 'v' }, 'p', 'p'], ['f', 'Ache n pela média', ['bin_n', 'bin_media'], 'bin_n', { e: 'e', p: 'p' }, 'n', 'n', { alt: { n: 'e' } }]], fim: { k: 'n', fmt: 'n0', lab: ['n'] } },
    ] });
  Q({ id: 'bi4', aula: A, secao: 'binomial', lista: LB, num: 4, enun: 'Lançam-se duas moedas {n} vezes. Considerando como sucesso o aparecimento de duas faces iguais (probabilidade {p}), ache:',
    versoes: [{ n: 72, p: 0.5 }, { n: 50, p: 0.5 }, { n: 98, p: 0.5 }], chips: { n: '# lançamentos', p: '#' },
    itens: [
      { rot: 'média', tipo: 'cadeia', py: 'n*p', tol: 1e-6, etapas: [['f', 'Escolha a fórmula', ['bin_media', 'bin_var', 'bin_dp'], 'bin_media', { n: 'n', p: 'p' }, 'r', 'E']], fim: { k: 'r', fmt: 'n2' } },
      { rot: 'variância', tipo: 'cadeia', py: 'n*p*(1-p)', tol: 1e-6, etapas: [['f', 'Escolha a fórmula', ['bin_media', 'bin_var', 'bin_dp'], 'bin_var', { n: 'n', p: 'p' }, 'r', 'V']], fim: { k: 'r', fmt: 'n2' } },
      { rot: 'desvio', tipo: 'cadeia', py: 'sqrt(n*p*(1-p))', tol: 1e-4, etapas: [['f', 'Escolha a fórmula', ['bin_media', 'bin_var', 'bin_dp'], 'bin_dp', { n: 'n', p: 'p' }, 'r', 'DP']], fim: { k: 'r', fmt: 'n3' }, nota: 'O gabarito escreve 3√2 ≈ 4,243 para a versão original.' },
    ] });
  Q({ id: 'bi5', aula: A, secao: 'binomial', lista: LB, num: 5, enun: 'A probabilidade de uma empresa sonegar impostos é {p%}. Inspecionadas {n} empresas, qual a probabilidade de:',
    versoes: [{ p: 0.25, n: 5, k1: 1, k2: 2 }, { p: 0.3, n: 6, k1: 1, k2: 2 }, { p: 0.15, n: 8, k1: 1, k2: 2 }], chips: { p: '#p', n: '# empresas', k1: '#', k2: '#' },
    itens: [
      { rot: 'a', txt: 'exatamente {k1} ter sonegado?', tipo: 'binom', f: 'bin_eq', k: 'k1' },
      { rot: 'b', txt: 'no mínimo {k2} terem sonegado?', tipo: 'binom', f: 'bin_ge', k: 'k2' },
    ] });
  Q({ id: 'bi6', aula: A, secao: 'binomial', lista: LB, num: 6, enun: 'A probabilidade de acidente de trabalho com um funcionário é {p%}. Qual a probabilidade de, no máximo, {k} entre {n} funcionários selecionados terem sofrido acidente?',
    versoes: [{ p: 0.1, k: 4, n: 6 }, { p: 0.15, k: 2, n: 8 }, { p: 0.2, k: 3, n: 7 }], chips: { p: '#p', k: '#', n: '# funcionários' },
    itens: [{ rot: '', tipo: 'binom', f: 'bin_le' }] });
  Q({ id: 'bi7', aula: A, secao: 'binomial', lista: LB, num: 7, enun: 'Numa empresa, {p%} dos funcionários com formação superior são do grupo "sênior".',
    versoes: [{ p: 0.2, n: 4, k: 3, n2: 500 }, { p: 0.3, n: 5, k: 3, n2: 400 }, { p: 0.15, n: 6, k: 2, n2: 800 }], chips: { p: '#p', n: '# funcionários', k: '#', n2: '# funcionários' },
    itens: [
      { rot: '1', txt: 'Selecionados {n} ao acaso, qual a probabilidade de, no máximo, {k} serem sêniores?', tipo: 'binom', f: 'bin_le' },
      { rot: '2', txt: 'Selecionados {n2}, qual o número médio esperado de sêniores?', tipo: 'cadeia', py: 'n2*p', tol: 1e-6, etapas: [['f', 'Escolha a fórmula', ['bin_media', 'bin_var', 'bin_dp'], 'bin_media', { n: 'n2', p: 'p' }, 'r', 'E']], fim: { k: 'r', fmt: 'n0' } },
    ] });
  Q({ id: 'bi8', aula: A, secao: 'geometrica', lista: LB, num: 8, enun: 'Um dado honesto é lançado até aparecer a face {f} pela primeira vez (probabilidade 1/6). Qual a probabilidade de obtê-la no {k}º lançamento?',
    versoes: [{ f: 1, p: 1 / 6, k: 3 }, { f: 6, p: 1 / 6, k: 4 }, { f: 2, p: 1 / 6, k: 2 }], chips: { p: '1/6', k: '#º lançamento' },
    itens: [{ rot: '', tipo: 'geo', f: 'geo_eq' }] });
  Q({ id: 'bi9', aula: A, secao: 'geometrica', lista: LB, num: 9, enun: 'A probabilidade de encontrar aberto o sinal de trânsito numa esquina é {p}. Qual a probabilidade de ser necessário passar {k} vezes para encontrá-lo aberto pela primeira vez?',
    versoes: [{ p: 0.2, k: 5 }, { p: 0.3, k: 4 }, { p: 0.25, k: 3 }], chips: { p: '#', k: '# vezes' },
    itens: [{ rot: '', tipo: 'geo', f: 'geo_eq', fmt: 'p4' }] });
  Q({ id: 'bi10', aula: A, secao: 'geometrica', lista: LB, num: 10, enun: 'A probabilidade de tormenta num dia de verão (dezembro e janeiro) é {p}, com independência entre os dias. Qual a probabilidade de a primeira tormenta da estação ocorrer no dia {d} de janeiro?',
    versoes: [{ p: 0.1, d: 3, dez: 31 }, { p: 0.05, d: 10, dez: 31 }, { p: 0.08, d: 1, dez: 31 }], chips: { p: '#', d: 'dia # de janeiro', dez: '# dias de dezembro' },
    itens: [{ rot: '', tipo: 'cadeia', prob: true, py: 'p*(1-p)**(dez+d-1)', tol: 1e-6, etapas: [
      ['f', 'Em que tentativa (dia da estação) cai a data?', ['somak', 'sub2'], 'somak', { a: 'dez', b: 'd' }, 'k', 'k', { alt: { t: 'dez', a: 'd' } }],
      ['f', 'Probabilidade do primeiro sucesso nesse dia', ['geo_eq', 'geo_k', 'geo_le'], 'geo_eq', { p: 'p', k: 'k' }, 'P', 'P'],
    ], fim: { k: 'P', fmt: 'p4' } }] });
  Q({ id: 'bi11', aula: A, secao: 'poisson', lista: LB, num: 11, enun: 'Para a distribuição de Poisson, encontre $P(x;\\lambda)$:',
    versoes: [{ x1: 2, l1: 1, x2: 3, l2: 0.5, x3: 2, l3: 0.7 }, { x1: 1, l1: 2, x2: 2, l2: 0.4, x3: 3, l3: 1.5 }, { x1: 3, l1: 1, x2: 1, l2: 0.3, x3: 2, l3: 1.2 }],
    chips: { x1: 'x = #', l1: 'λ = #', x2: 'x = #', l2: 'λ = #', x3: 'x = #', l3: 'λ = #' },
    itens: [1, 2, 3].map(i => ({ rot: String(i), txt: `$P({x${i}};\\, {l${i}})$`, tipo: 'poisson', f: 'poi_eq', l: 'l' + i, x: 'x' + i })) });
  Q({ id: 'bi12', aula: A, secao: 'poisson', lista: LB, num: 12, enun: 'Um departamento de conserto recebe em média {l} chamadas por hora. Qual a probabilidade de que menos de {x} chamadas sejam recebidas numa hora?',
    versoes: [{ l: 5, x: 3 }, { l: 3, x: 2 }, { l: 4, x: 3 }], chips: { l: '# por hora', x: '#' },
    itens: [{ rot: '', tipo: 'poisson', f: 'poi_lt' }] });
  Q({ id: 'bi13', aula: A, secao: 'poisson', lista: LB, num: 13, enun: 'Petroleiros chegam a uma refinaria segundo uma Poisson com λ = {l} por dia. As instalações atendem no máximo {x} por dia; o excesso vai para outro porto.',
    versoes: [{ l: 2, x: 3 }, { l: 3, x: 4 }, { l: 1.5, x: 2 }], chips: { l: 'λ = #', x: '# por dia' },
    itens: [
      { rot: '1', txt: 'Qual a probabilidade de enviar petroleiros para outro porto num dia?', tipo: 'poisson', f: 'poi_gt' },
      { rot: '2', txt: 'De quanto devem ser aumentadas as instalações para atender todos os navios em pelo menos 95% dos dias?', tipo: 'cadeia', py: '[c for c in range(50) if poisson.cdf(c, l) >= 0.95][0] - x', tol: 0, etapas: [
        ['f', 'Menor capacidade c com P(X ≤ c) ≥ 0,95', ['poi_cap'], 'poi_cap', { l: 'l' }, 'c', 'c'],
        ['f', 'Quanto falta em relação à capacidade atual', ['sub2', 'somak'], 'sub2', { t: 'c', a: 'x' }, 'au', '\\Delta', { alt: { a: 'c', b: 'x' } }],
      ], fim: { k: 'au', fmt: 'n0' } },
      C('3', 'Qual o número médio de petroleiros que chegam por dia?', [
        ['Com λ = 2:', [['2, porque na Poisson E(X) = λ.', true, 'Média = variância = λ.'], ['3, a capacidade.', false, 'A capacidade não é a média.'], ['√2.', false, 'Isso seria o desvio padrão.'], ['0,1429.', false, 'Essa é a probabilidade do item 1.']]],
        ['Com λ = 3:', [['3', true, 'E(X) = λ.'], ['4', false, 'É a capacidade.'], ['9', false, 'Não.'], ['√3', false, 'Desvio padrão.']]],
        ['Com λ = 1,5:', [['1,5', true, 'E(X) = λ.'], ['2', false, 'É a capacidade.'], ['2,25', false, 'Não.'], ['√1,5', false, 'Desvio padrão.']]],
      ]),
    ] });

  Q({ id: 'a5x1', aula: A, secao: 'poisson', titulo: 'Exemplo do slide · chamadas em duas horas',
    enun: 'Em média há {a} chamadas por hora num telefone. Calcule a probabilidade de receber no máximo {x} chamadas em {t} horas.',
    versoes: [{ a: 2, x: 3, t: 2 }, { a: 1.5, x: 2, t: 2 }, { a: 3, x: 4, t: 1.5 }], chips: { a: '# por hora', x: '#', t: '# horas' },
    itens: [{ rot: '', tipo: 'poisson', f: 'poi_le', taxa: 'a', t: 't' }] });
  Q({ id: 'a5x2', aula: A, secao: 'poisson', titulo: 'Exercício do slide · falhas num quadrimestre',
    enun: 'A taxa média de falhas críticas de um servidor é {a} por mês (processo de Poisson). Qual a probabilidade de exatamente {x} falhas em {t} meses?',
    versoes: [{ a: 0.5, x: 2, t: 4 }, { a: 0.8, x: 3, t: 3 }, { a: 0.25, x: 1, t: 6 }], chips: { a: '# por mês', x: '#', t: '# meses' },
    itens: [{ rot: '', tipo: 'poisson', f: 'poi_eq', taxa: 'a', t: 't' }] });
  Q({ id: 'a5x3', aula: A, secao: 'binomial', titulo: 'Exercício do slide · estacas com dano',
    enun: '{p%} das estacas cravadas sofrem dano que exige reparo. Num bloco com {n} estacas, qual a probabilidade de exatamente {k} precisarem de reparo?',
    versoes: [{ p: 0.02, n: 20, k: 3 }, { p: 0.05, n: 15, k: 2 }, { p: 0.03, n: 25, k: 1 }], chips: { p: '#p', n: '# estacas', k: '#' },
    itens: [{ rot: '', tipo: 'binom', f: 'bin_eq' }] });
  Q({ id: 'a5x4', aula: A, secao: 'geometrica', titulo: 'Exercício do slide · requisições até a falha',
    enun: 'A probabilidade de uma requisição falhar é {p%} a cada tentativa, de forma independente. Qual a probabilidade de as {k1} primeiras terem sucesso e a falha acontecer exatamente na {k}ª?',
    versoes: [{ p: 0.1, k: 5, k1: 4 }, { p: 0.05, k: 3, k1: 2 }, { p: 0.2, k: 4, k1: 3 }], chips: { p: '#p', k: '#ª requisição', k1: '#' },
    itens: [{ rot: '', tipo: 'geo', f: 'geo_eq', um: 'k1' }] });
  Q({ id: 'a5c1', aula: A, secao: 'poisson', titulo: 'Conceito · qual modelo?',
    itens: [C('', '', [
      ['Número de falhas de um computador num dia de operação:', [['Poisson, contando lançamentos por intervalo', true, 'Contagem de eventos num intervalo, sem número de tentativas definido.'], ['Binomial, contando os lançamentos bem-sucedidos', false, 'Não há n ensaios fixos.'], ['Geométrica, com p = 0,98 de sucesso em cada geração', false, 'Não se espera o primeiro sucesso.'], ['Normal', false, 'É contagem discreta.']]],
      ['Número de geradores em operação entre 5, cada um com probabilidade 0,98:', [['Binomial com n = 5 e p = 0,98', true, 'n ensaios independentes com a mesma p.'], ['Poisson com λ = 5 e k variando de 0 a 5', false, 'Há n fixo.'], ['Geométrica, com p = 0,98 de sucesso em cada geração', false, 'Não é até o primeiro sucesso.'], ['Uniforme discreta, de 0 a 5 geradores', false, 'As probabilidades não são iguais.']]],
      ['Número de tentativas até o primeiro lançamento bem-sucedido de uma nave:', [['Geométrica, com p = 0,98 de sucesso em cada geração', true, 'Conta até o primeiro sucesso.'], ['Binomial, contando os lançamentos bem-sucedidos', false, 'Não há n fixo.'], ['Poisson, contando lançamentos por intervalo', false, 'Não é contagem num intervalo.'], ['Bernoulli, com um único lançamento', false, 'Bernoulli é uma tentativa só.']]],
    ])] });
})();
