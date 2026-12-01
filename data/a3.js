/* Aula 3 · Probabilidade. A aula não tem lista: exercícios tirados dos slides (com as respostas dadas lá), em 3 versões. */
(function () {
  const A = 'a3';
  const C = (rot, txt, vs) => ({ rot, txt, tipo: 'conceito', versoes: vs.map(([enun, alts]) => ({ enun, alts })) });
  const cl = (pede = 'Aplique a definição clássica') => [['f', pede, ['classica', 'complemento', 'cond'], 'classica', { a: 'a', o: 'o' }, 'P', 'P', { alt: { ab: 'a', b: 'o' } }]];
  const P4 = { k: 'P', fmt: 'p4' };

  Q({ id: 'p3x1', aula: A, secao: 'basico', titulo: 'Exercício do slide · soma de dois dados',
    enun: 'No lançamento de dois dados, há {o} resultados possíveis. Qual a probabilidade de a soma ser igual a {s}? (Há {a} pares com essa soma.)',
    versoes: [{ o: 36, s: 8, a: 5 }, { o: 36, s: 6, a: 5 }, { o: 36, s: 10, a: 3 }], chips: { o: '# resultados', s: 'soma #', a: '# pares' },
    itens: [{ rot: '', tipo: 'cadeia', prob: true, py: 'a/o', tol: 1e-4, etapas: cl(), fim: P4, nota: 'O slide arredonda para 14%.' }] });
  Q({ id: 'p3x2', aula: A, secao: 'basico', titulo: 'Exercício do slide · baralho',
    enun: 'Um baralho comum tem {o} cartas em 4 naipes de 13. Extraindo uma carta, qual a probabilidade de se obter:',
    versoes: [{ o: 52, a1: 1, a2: 12, a3: 13, t1: 'o rei de copas', t2: 'um 5, um 6 ou um 7', t3: 'uma carta de ouros' }, { o: 52, a1: 4, a2: 12, a3: 26, t1: 'um ás', t2: 'uma figura (J, Q ou K)', t3: 'uma carta vermelha' }, { o: 52, a1: 2, a2: 8, a3: 13, t1: 'um rei preto', t2: 'um 2 ou um 3', t3: 'uma carta de espadas' }],
    chips: { o: '# cartas', a1: '#', a2: '#', a3: '#' },
    itens: [1, 2, 3].map(i => ({ rot: 'abc'[i - 1], txt: `{t${i}}?`, tipo: 'cadeia', prob: true, py: `a${i}/o`, tol: 1e-4,
      etapas: [['f', 'Aplique a definição clássica', ['classica', 'complemento', 'cond'], 'classica', { a: 'a' + i, o: 'o' }, 'P', 'P', { alt: { ab: 'a' + i, b: 'o' } }]], fim: P4 })) });
  Q({ id: 'p3x3', aula: A, secao: 'basico', titulo: 'Exercício do slide · união de eventos',
    enun: '$P(A)$ = {pa}, $P(B)$ = {pb}.',
    versoes: [{ pa: 0.2, pb: 0.3, pab: 0.1 }, { pa: 0.45, pb: 0.25, pab: 0.15 }, { pa: 0.35, pb: 0.4, pab: 0.2 }], chips: { pa: 'P(A) = #', pb: 'P(B) = #', pab: 'P(A∩B) = #' },
    itens: [
      { rot: 'a', txt: 'Se A e B são mutuamente exclusivos, calcule $P(A\\cup B)$.', tipo: 'cadeia', prob: true, py: 'pa+pb', tol: 1e-4, etapas: [['f', 'Escolha a regra', ['uniao_excl', 'uniao', 'indep'], 'uniao_excl', { a: 'pa', b: 'pb' }, 'P', 'P', { alt: { ab: 'pab' } }]], fim: P4 },
      { rot: 'b', txt: 'Supondo agora $P(A\\cap B)$ = {pab}, calcule $P(A\\cup B)$.', tipo: 'cadeia', prob: true, py: 'pa+pb-pab', tol: 1e-4, etapas: [['f', 'Escolha a regra', ['uniao', 'uniao_excl', 'indep'], 'uniao', { a: 'pa', b: 'pb', ab: 'pab' }, 'P', 'P']], fim: P4 },
    ] });
  Q({ id: 'p3x4', aula: A, secao: 'basico', titulo: 'Exercício do slide · todas as moedas com cara',
    enun: 'Qual a probabilidade de, no lançamento de {n} moedas, obtermos cara em todas? (Cada moeda dá cara com probabilidade {p}.)',
    versoes: [{ n: 4, p: 0.5 }, { n: 5, p: 0.5 }, { n: 3, p: 0.5 }], chips: { n: '# moedas', p: '#' },
    itens: [{ rot: '', tipo: 'cadeia', prob: true, py: 'p**n', tol: 1e-5, etapas: [['f', 'Escolha a fórmula', ['pot', 'bin_media', 'indep'], 'pot', { p: 'p', n: 'n' }, 'P', 'P', { alt: { a: 'p', b: 'p' } }]], fim: P4 }] });
  Q({ id: 'p3x5', aula: A, secao: 'basico', titulo: 'Exercício do slide · evento num espaço amostral',
    enun: '$\\Omega$ = {10, 20, 30, 40, 50, 60, 70, 80, 90, 100}. Seja A = {a é divisível por {d}}. Há {a} elementos em A e {o} em $\\Omega$. Calcule $P(A)$.',
    versoes: [{ d: 3, a: 3, o: 10 }, { d: 4, a: 5, o: 10 }, { d: 6, a: 3, o: 10 }], chips: { a: '# em A', o: '# em Ω', d: '#' },
    itens: [{ rot: '', tipo: 'cadeia', prob: true, py: 'a/o', tol: 1e-4, etapas: cl(), fim: P4 }] });

  /* ---------- condicional, produto, Bayes ---------- */
  Q({ id: 'p3x6', aula: A, secao: 'condicional', titulo: 'Exercício do slide · Henrique e Janaína',
    enun: 'A probabilidade de Henrique gostar de um filme é {ph}; a de Janaína gostar é {pj}. A probabilidade de Henrique gostar e Janaína não gostar é {phnj}. Qual a probabilidade de Henrique gostar dado que Janaína não gostou?',
    versoes: [{ ph: 0.7, pj: 0.6, phnj: 0.28 }, { ph: 0.5, pj: 0.7, phnj: 0.12 }, { ph: 0.8, pj: 0.55, phnj: 0.36 }], chips: { ph: '#', pj: '#', phnj: '#' },
    itens: [{ rot: '', tipo: 'cadeia', prob: true, py: 'phnj/(1-pj)', tol: 1e-4, etapas: [
      ['f', 'Probabilidade de Janaína não gostar', ['complemento', 'direta'], 'complemento', { a: 'pj' }, 'pjc', 'P(J^c)'],
      ['f', 'Probabilidade condicional', ['cond', 'produto', 'bayes'], 'cond', { ab: 'phnj', b: 'pjc' }, 'P', 'P', { alt: { a: 'phnj', ba: 'pjc' } }],
    ], fim: P4, nota: 'Resposta do slide para a versão original: 0,7.' }] });
  Q({ id: 'p3x7', aula: A, secao: 'condicional', titulo: 'Exercício do slide · tentativas de acesso',
    enun: 'Um sistema registrou {t} tentativas de acesso: {n} de dispositivos não reconhecidos, {s} suspeitas e {ns} simultaneamente das duas formas. Sabendo que a tentativa veio de dispositivo não reconhecido, qual a probabilidade de ter sido suspeita?',
    versoes: [{ t: 100, n: 40, s: 20, ns: 10 }, { t: 200, n: 50, s: 30, ns: 18 }, { t: 150, n: 60, s: 25, ns: 15 }], chips: { t: '#', n: '#', s: '#', ns: '#' },
    itens: [{ rot: '', tipo: 'cadeia', prob: true, py: 'ns/n', tol: 1e-4, etapas: [['f', 'Probabilidade condicional (espaço reduzido)', ['cond', 'classica', 'indep'], 'cond', { ab: 'ns', b: 'n' }, 'P', 'P', { alt: { a: 'ns', o: 't' } }]], fim: P4 }] });
  Q({ id: 'p3x8', aula: A, secao: 'condicional', titulo: 'Exercício do slide · júri',
    enun: 'Um júri tem {a} pessoas só com ensino médio e {b} com educação superior. Selecionando dois ao acaso (sem reposição), qual a probabilidade de nenhum ter educação superior?',
    versoes: [{ a: 15, b: 9, t: 24, a1: 14, t1: 23 }, { a: 12, b: 8, t: 20, a1: 11, t1: 19 }, { a: 18, b: 6, t: 24, a1: 17, t1: 23 }], chips: { a: '#', b: '#', t: '# no total', a1: '# restantes (1º saiu)', t1: '# restantes' },
    itens: [{ rot: '', tipo: 'cadeia', prob: true, py: '(a/t)*((a-1)/(t-1))', tol: 1e-4, etapas: [
      ['f', 'Probabilidade do 1º ser só ensino médio', ['classica'], 'classica', { a: 'a', o: 't' }, 'p1', 'P(A_1)'],
      ['f', 'Probabilidade do 2º, dado o 1º', ['classica'], 'classica', { a: 'a1', o: 't1' }, 'p2', 'P(A_2|A_1)'],
      ['f', 'Regra do produto', ['produto', 'uniao_excl', 'indep'], 'produto', { a: 'p1', ba: 'p2' }, 'P', 'P', { alt: { b: 'p2' } }],
    ], fim: P4, nota: 'Resposta do slide para a versão original: 0,38.' }] });
  Q({ id: 'p3x9', aula: A, secao: 'condicional', titulo: 'Exercício do slide · diagnóstico e cura',
    enun: 'A probabilidade de uma doença rara ser diagnosticada corretamente é {pd}; diagnosticada corretamente, a probabilidade de cura é {pc}. Qual a probabilidade de a pessoa ser diagnosticada corretamente e curada?',
    versoes: [{ pd: 0.45, pc: 0.6 }, { pd: 0.7, pc: 0.8 }, { pd: 0.55, pc: 0.4 }], chips: { pd: '#', pc: '#' },
    itens: [{ rot: '', tipo: 'cadeia', prob: true, py: 'pd*pc', tol: 1e-4, etapas: [['f', 'Escolha a regra', ['produto', 'uniao_excl', 'cond'], 'produto', { a: 'pd', ba: 'pc' }, 'P', 'P', { alt: { a: 'pd', b: 'pc', ab: 'pd' } }]], fim: P4 }] });
  Q({ id: 'p3x10', aula: A, secao: 'condicional', titulo: 'Exercício do slide · teste de emissão (Bayes)',
    enun: '{pa%} dos automóveis emitem gases em excesso. Dos que emitem, {pr%} são reprovados no teste; dos que não emitem, {pf%} também são reprovados. Qual a probabilidade de um carro reprovado emitir gases em excesso?',
    versoes: [{ pa: 0.25, pr: 0.99, pf: 0.17 }, { pa: 0.1, pr: 0.95, pf: 0.08 }, { pa: 0.3, pr: 0.9, pf: 0.2 }], chips: { pa: '#p', pr: '#p', pf: '#p' },
    itens: [{ rot: '', tipo: 'cadeia', prob: true, py: 'pa*pr/(pa*pr+(1-pa)*pf)', tol: 1e-4, etapas: [
      ['f', 'Probabilidade total de ser reprovado', ['total2', 'produto'], 'total2', { a: 'pa', ba: 'pr', bac: 'pf' }, 'pb', 'P(R)'],
      ['f', 'Teorema de Bayes', ['bayes', 'cond', 'produto'], 'bayes', { a: 'pa', ba: 'pr', b: 'pb' }, 'P', 'P', { alt: { ab: 'pr' } }],
    ], fim: P4, nota: 'Resposta do slide para a versão original: 0,66.' }] });
  Q({ id: 'p3x11', aula: A, secao: 'condicional', titulo: 'Exercício do slide · linhas de produção (Bayes)',
    enun: 'As linhas I, II e III respondem por {pA%}, {pB%} e {pC%} da produção. As porcentagens de latas lacradas inadequadamente são {qA%}, {qB%} e {qC%}, respectivamente. Uma lata com lacre ruim foi encontrada: qual a probabilidade de ter vindo da linha I?',
    versoes: [{ p: [0.5, 0.3, 0.2], q: [0.004, 0.006, 0.012] }, { p: [0.4, 0.35, 0.25], q: [0.01, 0.02, 0.015] }, { p: [0.6, 0.25, 0.15], q: [0.005, 0.008, 0.02] }].map(v => Object.assign(v, { p1: v.p[0], q1: v.q[0], pA: v.p[0], pB: v.p[1], pC: v.p[2], qA: v.q[0], qB: v.q[1], qC: v.q[2] })),
    chips: { p: 'participações P(Aᵢ)', q: 'defeitos P(B|Aᵢ)', p1: 'P(linha I) = #', q1: 'P(B | linha I) = #' },
    itens: [{ rot: '', tipo: 'cadeia', prob: true, py: 'p1*q1/sum(a*b for a,b in zip(p,q))', tol: 1e-4, etapas: [
      ['f', 'Probabilidade total de lacre ruim', ['total3', 'esper'], 'total3', { p: 'p', q: 'q' }, 'pb', 'P(B)', { alt: { x: 'p', p: 'q' } }],
      ['f', 'Teorema de Bayes', ['bayes', 'cond'], 'bayes', { a: 'p1', ba: 'q1', b: 'pb' }, 'P', 'P', { alt: { ab: 'q1' } }],
    ], fim: P4, nota: 'Resposta do slide para a versão original: 0,32.' }] });
  Q({ id: 'p3x12', aula: A, secao: 'condicional', titulo: 'Exercício do slide · peças sem reposição',
    enun: 'De {t} peças, {d} são defeituosas e as demais perfeitas. Inspecionam-se duas, uma após a outra, sem reposição. Qual a probabilidade de as duas primeiras serem defeituosas?',
    versoes: [{ t: 20, d: 12, d1: 11, t1: 19 }, { t: 15, d: 5, d1: 4, t1: 14 }, { t: 25, d: 10, d1: 9, t1: 24 }], chips: { t: '# peças', d: '# defeituosas', d1: '# defeituosas restantes', t1: '# restantes' },
    itens: [{ rot: '', tipo: 'cadeia', prob: true, py: '(d/t)*((d-1)/(t-1))', tol: 1e-4, etapas: [
      ['f', '1ª defeituosa', ['classica'], 'classica', { a: 'd', o: 't' }, 'p1', 'P(D_1)'],
      ['f', '2ª defeituosa, dado que a 1ª foi', ['classica'], 'classica', { a: 'd1', o: 't1' }, 'p2', 'P(D_2|D_1)'],
      ['f', 'Regra do produto', ['produto', 'indep', 'uniao_excl'], 'produto', { a: 'p1', ba: 'p2' }, 'P', 'P', { alt: { b: 'p2' } }],
    ], fim: P4 }] });
  Q({ id: 'p3x13', aula: A, secao: 'condicional', titulo: 'Exemplo do slide · com reposição (independência)',
    enun: 'Numa caixa com {t} peças, {d} são defeituosas. Retiram-se 2, uma após a outra, com reposição. Qual a probabilidade de ambas serem boas? (P(boa) = {pb})',
    versoes: [{ t: 10, d: 4, pb: 0.6 }, { t: 20, d: 5, pb: 0.75 }, { t: 12, d: 3, pb: 0.75 }], chips: { t: '#', d: '#', pb: 'P(boa) = #' },
    itens: [{ rot: '', tipo: 'cadeia', prob: true, py: 'pb*pb', tol: 1e-4, etapas: [['f', 'Eventos independentes', ['indep', 'uniao_excl', 'complemento'], 'indep', { a: 'pb', b: 'pb' }, 'P', 'P']], fim: P4 }] });
  Q({ id: 'p3c1', aula: A, secao: 'basico', titulo: 'Conceito · eventos',
    itens: [C('', '', [
      ['No lançamento de um dado, A = {2, 4, 6} e B = {1, 3, 5}. A e B são:', [['Mutuamente exclusivos (A ∩ B = ∅).', true, 'Não têm resultado em comum.'], ['Independentes, pois nenhum deles influencia o outro.', false, 'Se A ocorre, B não pode ocorrer: são dependentes.'], ['Iguais, pois cobrem o mesmo espaço amostral.', false, 'Não.'], ['Complementares e independentes ao mesmo tempo, pois A ∪ B = Ω.', false, 'São complementares, mas não independentes.']]],
      ['Lançar uma moeda três vezes e anotar o número de caras. O espaço amostral é:', [['Ω = {0, 1, 2, 3}', true, 'O que se registra é o número de caras.'], ['Ω = {kkk, kkc, ...} com 8 sequências', false, 'Isso seria se anotássemos a sequência.'], ['Ω = {cara, coroa}', false, 'São três lançamentos.'], ['Ω = {1, 2, 3}', false, 'Falta o zero.']]],
      ['"Sair um número maior que 7 no lançamento de um dado" é um evento:', [['Impossível.', true, 'Nenhum ponto de Ω o satisfaz.'], ['Certo.', false, 'Certo seria "menor que 7".'], ['Simples.', false, 'Não tem ponto nenhum.'], ['Complementar.', false, 'Não.']]],
    ])] });
  Q({ id: 'p3c2', aula: A, secao: 'condicional', titulo: 'Conceito · independência',
    itens: [C('', '', [
      ['P(A) = 0,4, P(B) = 0,5 e P(A ∩ B) = 0,2. A e B são:', [['Independentes, porque 0,4 × 0,5 = 0,2.', true, 'Definição: $P(A\\cap B)=P(A)P(B)$.'], ['Mutuamente exclusivos, pois não podem ocorrer juntos.', false, 'A interseção não é vazia.'], ['Dependentes, porque P(A ∩ B) ≠ 0.', false, 'O produto confere.'], ['Complementares, porque P(A) + P(B) = 0,9.', false, 'Não somam 1.']]],
      ['Retirar duas peças sem reposição torna os eventos "1ª boa" e "2ª boa":', [['Dependentes: a 1ª retirada muda a composição da caixa.', true, 'Por isso se usa $P(B|A)$.'], ['Independentes, pois a 1ª retirada não altera a caixa.', false, 'Só com reposição.'], ['Mutuamente exclusivos, pois não podem ocorrer juntos.', false, 'Podem ocorrer juntos.'], ['Impossíveis, pois as duas peças não podem ser boas juntas.', false, 'Não.']]],
      ['Independência dois a dois de A, B e C garante independência dos três?', [['Não: é preciso também $P(A\\cap B\\cap C)=P(A)P(B)P(C)$.', true, 'Está no slide (exemplos com Ω = {1, 2, 3, 4}).'], ['Sim, sempre: três eventos independentes dois a dois são independentes.', false, 'O slide mostra contraexemplo.'], ['Só se forem mutuamente exclusivos entre si.', false, 'Não.'], ['Só para eventos complementares dois a dois.', false, 'Não.']]],
    ])] });
})();
