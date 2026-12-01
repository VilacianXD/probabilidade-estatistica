/* Aula 10 · Lista de Teste de Hipóteses (Listas_Prob_Est (8).pdf), questão 10 da Lista de IC e exemplos do slide. */
(function () {
  const LT = 'Teste de hipóteses', LI = 'Intervalo de confiança', A = 'a10';
  const C = (rot, txt, vs) => ({ rot, txt, tipo: 'conceito', versoes: vs.map(([enun, alts]) => ({ enun, alts })) });

  /* ---------- conceitos ---------- */
  Q({ id: 'th1', aula: A, secao: 'conceitos', lista: LT, num: 1,
    itens: [
      C('a', 'Identifique o parâmetro que está sendo testado.', [
        ['A equipe de vendas atinge uma média de R$ 8 mil em vendas por semana. O vice-presidente propôs um programa de remuneração com novos incentivos e espera concluir que ele aumenta a média de vendas por vendedor. O parâmetro testado é:', [['A média µ de vendas semanais por vendedor.', true, 'O interesse é a média das vendas.'], ['A proporção de vendedores que vendem mais de R$ 8 mil.', false, 'O enunciado fala de média, não de proporção.'], ['A média amostral do período experimental.', false, 'A média amostral é a estatística, não o parâmetro.'], ['O desvio padrão das vendas.', false, 'Não é o foco do teste.']]],
        ['Um provedor afirma que 95% das chamadas de suporte são resolvidas no primeiro contato. Um cliente desconfia que a taxa é menor. O parâmetro testado é:', [['A proporção p de chamadas resolvidas no primeiro contato.', true, 'Cada chamada é resolvida ou não: o parâmetro é uma proporção.'], ['O tempo médio das chamadas de suporte registradas pelo provedor.', false, 'Não é o que está em discussão.'], ['A proporção amostral $\\hat p$ de chamadas resolvidas na amostra.', false, '$\\hat p$ é a estatística.'], ['O número de chamadas de suporte observadas na amostra.', false, 'Não é parâmetro de interesse.']]],
        ['Um fabricante garante que o tempo médio de carga da bateria é de 90 minutos; uma revista suspeita que é maior. O parâmetro é:', [['O tempo médio µ de carga de todas as baterias.', true, 'Média populacional.'], ['O tempo de carga de uma única bateria escolhida ao acaso.', false, 'É uma observação.'], ['A média das 20 baterias testadas, que é uma estatística.', false, 'É a estatística.'], ['A proporção de baterias com defeito na produção.', false, 'Não é o caso.']]],
      ]),
      C('b', 'Defina as hipóteses $H_0$ e $H_1$.', [
        ['No caso do programa de remuneração (média atual R$ 8 mil), as hipóteses são:', [['$H_0:\\mu=8$ contra $H_1:\\mu>8$', true, 'Quer-se mostrar aumento: unilateral à direita. É o gabarito da lista.'], ['$H_0:\\mu>8$ contra $H_1:\\mu=8$', false, 'A igualdade fica sempre em $H_0$.'], ['$H_0:\\mu=8$ contra $H_1:\\mu\\ne8$', false, 'O interesse é só em aumento.'], ['$H_0:\\bar X=8$ contra $H_1:\\bar X>8$', false, 'Hipóteses são sobre o parâmetro, não sobre a média amostral.']]],
        ['Provedor com 95% de resolução no primeiro contato; o cliente suspeita que é menos:', [['$H_0:p=0{,}95$ contra $H_1:p<0{,}95$', true, 'Unilateral à esquerda.'], ['$H_0:p<0{,}95$ contra $H_1:p=0{,}95$', false, 'A igualdade fica em $H_0$.'], ['$H_0:p=0{,}95$ contra $H_1:p>0{,}95$', false, 'A suspeita é de valor menor.'], ['$H_0:\\hat p=0{,}95$ contra $H_1:\\hat p<0{,}95$', false, 'Use o parâmetro p.']]],
        ['Bateria com média garantida de 90 min; a revista suspeita que é maior:', [['$H_0:\\mu=90$ contra $H_1:\\mu>90$', true, 'Unilateral à direita.'], ['$H_0:\\mu=90$ contra $H_1:\\mu<90$', false, 'A suspeita é de tempo maior.'], ['$H_0:\\mu\\ne90$ contra $H_1:\\mu=90$', false, 'Invertidas.'], ['$H_0:\\mu>90$ contra $H_1:\\mu\\le90$', false, 'A igualdade fica em $H_0$ e $H_1$ é o que se quer mostrar.']]],
      ]),
      C('c', 'Defina os erros tipo I e II no contexto.', [
        ['No programa de remuneração, o erro tipo I é:', [['Concluir que o programa aumentou a média de vendas quando, na verdade, não aumentou.', true, 'Erro tipo I: rejeitar $H_0$ verdadeira.'], ['Concluir que o programa não aumentou a média quando, na verdade, aumentou.', false, 'Esse é o erro tipo II.'], ['Aumentar a média de vendas ao longo dos meses de teste.', false, 'Isso não é erro de decisão.'], ['Usar uma amostra pequena demais para detectar o efeito do programa.', false, 'Não é a definição.']]],
        ['No caso do provedor, o erro tipo II é:', [['Não concluir que a taxa é menor que 95% quando ela de fato é menor.', true, 'Erro tipo II: não rejeitar $H_0$ falsa.'], ['Concluir que a taxa é menor que 95% quando ela, na verdade, é de 95%.', false, 'Esse é o erro tipo I.'], ['Rejeitar $H_0$ quando ela é verdadeira e a taxa é de 95%.', false, 'Isso é tipo I.'], ['Errar o cálculo de $\\hat p$ ao contar as chamadas resolvidas.', false, 'Não é o conceito.']]],
        ['Se diminuirmos α de 5% para 1% sem mudar o tamanho da amostra:', [['O erro tipo I fica menos provável e o tipo II, mais provável.', true, 'Não dá para controlar os dois ao mesmo tempo.'], ['Os dois erros ficam menos prováveis ao mesmo tempo, sem custo.', false, 'Só aumentando n.'], ['O poder do teste aumenta, porque a região crítica fica menor.', false, 'O poder diminui.'], ['Nada muda, pois o tamanho da amostra continua o mesmo.', false, 'Muda o valor crítico.']]],
      ]),
    ] });

  Q({ id: 'a10c1', aula: A, secao: 'conceitos', titulo: 'Conceito · p-valor e decisão',
    itens: [C('', '', [
      ['Num teste com α = 5%, o p-valor foi 0,0017. A decisão e a força da evidência são:', [['Rejeita $H_0$; evidência muito forte (p-valor < 0,01).', true, 'p-valor ≤ α leva a rejeitar; abaixo de 0,01 é evidência muito forte.'], ['Não rejeita $H_0$, porque 0,0017 é pequeno e fica abaixo de 5%.', false, 'Pequeno p-valor é motivo para rejeitar.'], ['Rejeita $H_0$; evidência insuficiente, pois o teste é bilateral.', false, 'É evidência forte.'], ['Aceita $H_0$ como verdadeira, porque o p-valor é baixo.', false, 'Nunca se "prova" $H_0$.']]],
      ['p-valor = 0,08 com α = 5%:', [['Não rejeita $H_0$: evidência insuficiente contra ela.', true, '0,08 > 0,05.'], ['Rejeita $H_0$, pois o p-valor é menor que 10%.', false, 'Só se p-valor ≤ α.'], ['Prova que $H_0$ é verdadeira, pois o p-valor é alto.', false, 'Não rejeitar não é provar.'], ['O teste é inválido, pois o p-valor ficou acima de 0,05.', false, 'É válido; só não rejeita.']]],
      ['O p-valor é a probabilidade de:', [['Obter um resultado tão ou mais extremo que o observado, supondo $H_0$ verdadeira.', true, 'Definição do slide.'], ['$H_0$ ser verdadeira, dado o resultado observado na amostra.', false, 'Interpretação errada comum.'], ['Cometer erro tipo II, ao não rejeitar uma $H_0$ falsa.', false, 'Isso é β.'], ['A amostra ter sido mal coletada, por viés de seleção.', false, 'Não.']]],
    ])] });
  Q({ id: 'a10c2', aula: A, secao: 'conceitos', titulo: 'Conceito · qual teste usar',
    itens: [C('', '', [
      ['População normal, σ desconhecido, n = 9. Para testar a média, usa-se:', [['Teste t com 8 graus de liberdade.', true, 'σ desconhecido e amostra pequena.'], ['Teste z, usando o desvio amostral s no lugar de σ.', false, 'Só com n > 30.'], ['Teste qui-quadrado de aderência, com 8 graus de liberdade.', false, 'É para frequências.'], ['Teste z para uma proporção, com a amostra de 9 itens.', false, 'A variável é numérica.']]],
      ['Para verificar se o tipo de fabricante e a fidelidade à marca são associados, numa tabela 3×2:', [['Qui-quadrado de independência com (3−1)(2−1) = 2 gl.', true, 'Duas variáveis categóricas.'], ['Teste t para duas médias independentes, com 3 + 2 − 2 gl.', false, 'Não há médias.'], ['Qui-quadrado de aderência com 5 gl, pelas 6 categorias.', false, 'Aderência é para uma variável e um modelo.'], ['Teste z para uma proporção, comparando a fidelidade geral.', false, 'São várias categorias.']]],
      ['Para verificar se um dado é honesto a partir de 60 lançamentos:', [['Qui-quadrado de aderência com 5 gl, pelas 6 categorias.', true, '6 faces, modelo uniforme: gl = 6 − 1.'], ['Teste t para uma média, com 59 graus de liberdade.', false, 'Não é média de variável contínua.'], ['Qui-quadrado de independência, com tabela de contingência 2×3.', false, 'Há uma variável só.'], ['ANOVA de um fator, com seis grupos de lançamentos.', false, 'Não há grupos para comparar médias.']]],
    ])] });

  /* ---------- média ---------- */
  Q({ id: 'th2', aula: A, secao: 'media', lista: LT, num: 2,
    enun: 'A duração em horas de trabalho de 5 tratores foi {d} horas. Sabe-se que a duração dos tratores dessa marca é normal com desvio padrão de {s} horas. Ao nível de {alfa%} testar:',
    versoes: [{ d: [9420, 8200, 9810, 9290, 7030], s: 55, mu: 8700, n: 5, alfa: 0.03 }, { d: [6150, 5980, 6320, 6040, 6260], s: 120, mu: 6000, n: 5, alfa: 0.03 }, { d: [4120, 3980, 4050, 3890, 4010], s: 80, mu: 4080, n: 5, alfa: 0.03 }],
    chips: { d: 'as 5 durações', s: '# h', mu: '# h', n: '# tratores', alfa: '#p' },
    itens: [
      { rot: 'a', txt: '$H_0:\\mu = {mu}$ contra $H_1:\\mu \\ne {mu}$', tipo: 'th_media', crit: 'z', tail: 'bi', d: 'd' },
      { rot: 'b', txt: '$H_0:\\mu = {mu}$ contra $H_1:\\mu > {mu}$', tipo: 'th_media', crit: 'z', tail: 'dir', d: 'd' },
      { rot: 'c', txt: '$H_0:\\mu = {mu}$ contra $H_1:\\mu < {mu}$', tipo: 'th_media', crit: 'z', tail: 'esq', d: 'd' },
    ] });
  Q({ id: 'th3', aula: A, secao: 'media', lista: LT, num: 3,
    enun: 'Uma empresa de tecnologia afirma que o tempo médio de processamento de determinada operação em seu sistema é de {mu} milissegundos. Sabe-se que o tempo de processamento segue uma distribuição Normal com desvio padrão de {s} milissegundos. Em uma amostra de {n} execuções da operação, observou-se tempo médio de {x} milissegundos. Faça o teste (a suspeita é de que o tempo seja maior) e compare os resultados.',
    versoes: [{ mu: 60, s: 10, n: 36, x: 63, a1: 0.01, a5: 0.05 }, { mu: 120, s: 18, n: 49, x: 125, a1: 0.01, a5: 0.05 }, { mu: 45, s: 6, n: 64, x: 46.4, a1: 0.01, a5: 0.05 }],
    chips: { mu: '# ms', s: '# ms', n: '# execuções', x: '# ms', a1: '#p', a5: '#p' },
    itens: [
      { rot: 'a', txt: 'Ao nível de significância de {a1%}.', tipo: 'th_media', crit: 'z', tail: 'dir', alfa: 'a1', nota: 'O gabarito da lista (z = 1,8; não rejeita a 1% e rejeita a 5%) corresponde ao teste unilateral à direita.' },
      { rot: 'b', txt: 'Ao nível de significância de {a5%}.', tipo: 'th_media', crit: 'z', tail: 'dir', alfa: 'a5' },
    ] });
  Q({ id: 'th4', aula: A, secao: 'media', lista: LT, num: 4,
    enun: 'Estudos anteriores indicam que o tempo médio de resposta de um sistema utilizado por uma organização é de {mu} segundos, com desvio padrão de {s} segundo. Após uma atualização do sistema, foram avaliadas {n} requisições, encontrando-se tempo médio de resposta de {x} segundos. Ao nível de {alfa%}, podemos afirmar que a atualização proporcionou uma redução no tempo médio de resposta?',
    versoes: [{ mu: 4.5, s: 0.5, n: 49, x: 4.3, alfa: 0.05 }, { mu: 3.2, s: 0.6, n: 64, x: 3.05, alfa: 0.05 }, { mu: 2.8, s: 0.4, n: 36, x: 2.7, alfa: 0.05 }],
    chips: { mu: '# s', s: '# s', n: '# requisições', x: '# s', alfa: '#p' },
    itens: [{ rot: '', tipo: 'th_media', crit: 'z', tail: 'esq' }] });
  Q({ id: 'th5', aula: A, secao: 'media', lista: LT, num: 5,
    enun: 'Uma empresa de tecnologia está preocupada com o tempo de indisponibilidade de seus sistemas, cuja média tem sido da ordem de {mu} horas por ano. Foi implantado um programa de manutenção preventiva. Após a implantação, uma amostra aleatória de {n} sistemas teve tempo médio de indisponibilidade de {x} horas, com desvio padrão de {s} horas. Você diria, ao nível de {alfa%}, que há evidência de melhoria? (Suponha normalidade.)',
    versoes: [{ mu: 60, n: 9, x: 50, s: 10, alfa: 0.05 }, { mu: 48, n: 16, x: 44, s: 8, alfa: 0.05 }, { mu: 72, n: 12, x: 66, s: 9, alfa: 0.05 }],
    chips: { mu: '# h', n: '# sistemas', x: '# h', s: '# h', alfa: '#p' },
    itens: [{ rot: '', tipo: 'th_media', crit: 't', tail: 'esq' }] });
  Q({ id: 'th6', aula: A, secao: 'media', lista: LT, num: 6,
    enun: 'Uma fábrica de automóveis anunciou que seus carros consomem em média {mu} litros de combustível por cada 100 km rodados. Uma revista analisa uma amostra de {n} automóveis dessa marca, obtendo {x} litros por 100 km como consumo médio e {s} litro por 100 km de desvio padrão. O que a revista pode concluir sobre o anúncio ao nível de significância de {alfa%}? Considere a população normal.',
    versoes: [{ mu: 11, n: 25, x: 11.3, s: 0.8, alfa: 0.1 }, { mu: 8.5, n: 16, x: 8.9, s: 0.9, alfa: 0.1 }, { mu: 12, n: 20, x: 11.8, s: 0.6, alfa: 0.1 }],
    chips: { mu: '# L', n: '# carros', x: '# L', s: '# L', alfa: '#p' },
    itens: [{ rot: '', tipo: 'th_media', crit: 't', tail: 'bi' }] });
  const d7 = [[8, 10, 9, 11, 8, 12, 16, 9, 11, 12], [7, 9, 6, 8, 10, 9, 7, 11, 8, 9], [5, 7, 6, 9, 8, 6, 10, 7, 8, 9]];
  const sq = d => { const m = d.reduce((a, b) => a + b, 0) / d.length; return +d.reduce((a, b) => a + (b - m) ** 2, 0).toFixed(4); };
  Q({ id: 'th7', aula: A, secao: 'media', lista: LT, num: 7,
    enun: 'A porcentagem anual média da receita municipal empregada em saneamento básico em pequenos municípios de um Estado tem sido {mu}% (admita um modelo Normal). O governo ofereceu incentivos e, para verificar a eficácia, sorteou 10 cidades e observou as porcentagens investidas no último ano: {d}, sendo $\\sum(x_i-\\bar X)^2$ = {sq}. Os dados trazem evidência de melhoria, ao nível de {alfa%}? Caso altere a média, dê um intervalo de confiança para a nova média.',
    versoes: d7.map((d, i) => ({ d, sq: sq(d), mu: [8, 7, 6][i], n: 10, alfa: 0.05, conf: 0.95 })),
    chips: { d: 'as 10 porcentagens', sq: '#', mu: '#%', n: '# cidades', alfa: '#p', conf: '#p' },
    itens: [
      { rot: 'teste', tipo: 'th_media', crit: 't', tail: 'dir', d: 'd', sq: 'sq' },
      { rot: 'IC', tipo: 'cadeia', py: '[[mean(d)-tdist.ppf(0.975,9)*sqrt(sq/9)/sqrt(10), mean(d)+tdist.ppf(0.975,9)*sqrt(sq/9)/sqrt(10)]]', tol: 0.01, etapas: [
        ['f', 'Calcule a média da amostra', ['media', 'mediana'], 'media', { d: 'd' }, 'xb', '\\bar X'],
        ['f', 'Calcule o desvio padrão amostral', ['dp_sq', 'dp_sq_n'], 'dp_sq', { sq: 'sq', n: 'n' }, 'sd', 'S'],
        ['tt', 'Leia o t crítico para 95% com 9 graus de liberdade', 9, 2, 'c', 't_{\\alpha/2}'],
        ['f', 'Monte o intervalo', ['ic_media', 'ic_media_sr', 'ic_media_sn'], 'ic_media', { x: 'xb', c: 'c', s: 'sd', n: 'n' }, 'IC', 'IC'],
      ], fim: { k: 'IC', fmt: 'ic2' }, nota: 'O gabarito da lista traz [8,88%; 12,32%], com arredondamentos intermediários.' },
    ] });
  Q({ id: 'th12', aula: A, secao: 'media', lista: LT, num: 12,
    enun: 'A média nacional dos preços de venda de casas novas destinadas a uma única família é R$ {mu}. Uma amostra de {n} vendas realizadas no sul do país teve média R$ {x} e desvio padrão R$ {s} (saída do software: Z = {zs}, p-valor = {pv}). Faça um teste para determinar se a média do sul é menor que a média nacional, ao nível de {alfa%}.',
    versoes: [{ mu: 181900, n: 40, x: 166400, s: 33500, zs: '−2,93', pv: '0,0017', alfa: 0.01 }, { mu: 245000, n: 50, x: 236000, s: 28000, zs: '−2,27', pv: '0,0116', alfa: 0.01 }, { mu: 152000, n: 36, x: 141500, s: 24000, zs: '−2,63', pv: '0,0043', alfa: 0.01 }],
    chips: { mu: 'R\\$ #', n: '# vendas', x: 'R\\$ #', s: 'R\\$ #', alfa: '#p' },
    itens: [{ rot: '', tipo: 'th_media', crit: 'z', tail: 'esq' }] });

  Q({ id: 'a10x1', aula: A, secao: 'media', titulo: 'Exemplo 13 do slide · semana de trabalho',
    enun: 'Foi divulgado que a duração média da semana de trabalho é de {mu} horas. Uma amostra de {n} trabalhadores produziu média de {x} horas. Considere normalidade com σ = {s} horas. Com α = {alfa}, a duração média se modificou?',
    versoes: [{ mu: 39.2, n: 112, x: 38.5, s: 4.8, alfa: 0.05 }, { mu: 40, n: 100, x: 41.1, s: 5, alfa: 0.05 }, { mu: 44, n: 81, x: 43.2, s: 4.5, alfa: 0.05 }],
    chips: { mu: '# h', n: '# trabalhadores', x: '# h', s: '# h', alfa: '#' },
    itens: [{ rot: '', tipo: 'th_media', crit: 'z', tail: 'bi' }] });
  Q({ id: 'a10x2', aula: A, secao: 'media', titulo: 'Exemplo 14 do slide · carros usados',
    enun: 'O preço médio dos carros usados nos EUA é {mu} dólares. Uma revendedora revisou {n} vendas recentes: preço médio {x} dólares e desvio padrão {s} dólares. Com α = {alfa} e normalidade, o preço médio da revendedora difere da média dos EUA?',
    versoes: [{ mu: 10192, n: 25, x: 9750, s: 1400, alfa: 0.05 }, { mu: 15400, n: 16, x: 16350, s: 1600, alfa: 0.05 }, { mu: 8800, n: 20, x: 8450, s: 900, alfa: 0.05 }],
    chips: { mu: 'US\\$ #', n: '# vendas', x: 'US\\$ #', s: 'US\\$ #', alfa: '#' },
    itens: [{ rot: '', tipo: 'th_media', crit: 't', tail: 'bi' }] });
  Q({ id: 'a10x3', aula: A, secao: 'media', titulo: 'Exemplo 15 do slide · manutenção de escavadeiras',
    enun: 'O custo médio de manutenção de uma escavadeira é de {mu} unidades monetárias. Para verificar se aumentou, analisou-se uma amostra de {n} equipamentos: custo médio de {x} e desvio padrão de {s}. Qual a decisão ao nível de {alfa%}?',
    versoes: [{ mu: 200, n: 35, x: 240, s: 80, alfa: 0.05 }, { mu: 150, n: 40, x: 162, s: 45, alfa: 0.05 }, { mu: 320, n: 50, x: 331, s: 60, alfa: 0.05 }],
    chips: { mu: '#', n: '# equipamentos', x: '#', s: '#', alfa: '#p' },
    itens: [{ rot: '', tipo: 'th_media', crit: 'z', tail: 'dir' }] });

  /* ---------- proporção ---------- */
  Q({ id: 'th8', aula: A, secao: 'prop', lista: LT, num: 8,
    enun: 'Em 2005, uma pesquisa numa estância turística constatou que somente {p0%} dos visitantes estavam satisfeitos com a infraestrutura. Em 2010, a prefeitura entrevistou {n} turistas, dos quais {x} disseram estar satisfeitos. Houve alteração? Use nível de significância de {alfa%}.',
    versoes: [{ p0: 0.4, n: 58, x: 32, alfa: 0.1 }, { p0: 0.5, n: 80, x: 49, alfa: 0.1 }, { p0: 0.3, n: 70, x: 15, alfa: 0.1 }],
    chips: { p0: '#p', n: '# turistas', x: '# satisfeitos', alfa: '#p' },
    itens: [{ rot: '', tipo: 'th_prop', tail: 'bi', x: 'x', nota: 'O gabarito traz z = 2,33 (com p̂ arredondado para 0,55); com p̂ = 32/58 = 0,5517 sai 2,36. A conclusão é a mesma.' }] });
  Q({ id: 'th9', aula: A, secao: 'prop', lista: LT, num: 9,
    enun: 'Um consumidor acusou o fabricante dizendo que mais de {p0%} das unidades fabricadas apresentam defeito. Ele usou uma amostra de {n} peças, das quais {ph%} apresentaram defeito. Mostre como o fabricante poderia refutar a acusação com um teste ao nível de {alfa%}.',
    versoes: [{ p0: 0.2, n: 50, ph: 0.27, alfa: 0.05 }, { p0: 0.1, n: 80, ph: 0.14, alfa: 0.05 }, { p0: 0.15, n: 60, ph: 0.2, alfa: 0.05 }],
    chips: { p0: '#p', n: '# peças', ph: '#p', alfa: '#p' },
    itens: [{ rot: '', tipo: 'th_prop', tail: 'dir' }] });
  Q({ id: 'th10', aula: A, secao: 'prop', lista: LT, num: 10,
    enun: 'Uma fornecedora de sistemas garante que exatamente {p0%} das operações em sua plataforma são processadas corretamente. Uma amostra de {n} operações revelou que {e} delas apresentavam erros de processamento ({x} corretas). Teste a afirmativa da empresa.',
    versoes: [{ p0: 0.9, n: 200, e: 25, x: 175, a5: 0.05, a1: 0.01 }, { p0: 0.95, n: 300, e: 24, x: 276, a5: 0.05, a1: 0.01 }, { p0: 0.85, n: 160, e: 31, x: 129, a5: 0.05, a1: 0.01 }],
    chips: { p0: '#p', n: '# operações', e: '# com erro', x: '# corretas', a5: '#p', a1: '#p' },
    itens: [
      { rot: '5%', tipo: 'th_prop', tail: 'bi', x: 'x', alfa: 'a5', nota: 'O gabarito da lista traz z = −0,94; com 175 corretas em 200 o valor é −1,18. A conclusão (não rejeitar) é a mesma.' },
      { rot: '1%', tipo: 'th_prop', tail: 'bi', x: 'x', alfa: 'a1' },
    ] });
  Q({ id: 'th11', aula: A, secao: 'prop', lista: LT, num: 11,
    enun: 'A experiência mostra que são reprovados {p0%} dos alunos num tipo de exame. Se, de uma turma de {n} alunos, forem reprovados apenas {x}, podemos concluir, num teste unilateral ao nível de {alfa%}, que os alunos dessa turma são melhores?',
    versoes: [{ p0: 0.2, n: 100, x: 13, alfa: 0.05 }, { p0: 0.25, n: 120, x: 21, alfa: 0.05 }, { p0: 0.15, n: 150, x: 18, alfa: 0.05 }],
    chips: { p0: '#p', n: '# alunos', x: '# reprovados', alfa: '#p' },
    itens: [{ rot: '', tipo: 'th_prop', tail: 'esq', x: 'x' }] });
  Q({ id: 'ic10', aula: A, secao: 'prop', lista: LI, num: 10,
    enun: 'Uma empresa considera satisfatório um sistema de autenticação quando pelo menos {p0%} das tentativas legítimas de acesso são concluídas com sucesso. Em um teste com {n} tentativas legítimas, {ph%} resultaram em autenticação bem-sucedida. É possível concluir que o sistema atende ao padrão mínimo? Formule as hipóteses e teste com nível de significância de {alfa%}.',
    versoes: [{ p0: 0.8, n: 6503, ph: 0.84, alfa: 0.05 }, { p0: 0.9, n: 1200, ph: 0.91, alfa: 0.05 }, { p0: 0.75, n: 400, ph: 0.79, alfa: 0.05 }],
    chips: { p0: '#p', n: '# tentativas', ph: '#p', alfa: '#p' },
    itens: [{ rot: '', tipo: 'th_prop', tail: 'dir' }] });
  Q({ id: 'a10x4', aula: A, secao: 'prop', titulo: 'Exemplo 16 do slide · participação de mercado',
    enun: 'A fábrica A afirma que {p0%} dos consumidores compram carros produzidos por ela. Uma concorrente entrevista {n} proprietários e encontra {x} com carro da fábrica A. Ao nível α = {alfa%}, qual a conclusão?',
    versoes: [{ p0: 0.6, n: 300, x: 198, alfa: 0.06 }, { p0: 0.35, n: 250, x: 70, alfa: 0.06 }, { p0: 0.5, n: 400, x: 221, alfa: 0.06 }],
    chips: { p0: '#p', n: '# proprietários', x: '#', alfa: '#p' },
    itens: [{ rot: '', tipo: 'th_prop', tail: 'bi', x: 'x' }] });

  /* ---------- duas médias ---------- */
  Q({ id: 'a10x5', aula: A, secao: 'duas', titulo: 'Exemplo 17 do slide · duração dos jogos',
    enun: 'Uma amostra de {n1} jogos de 2002 teve duração média de {x1} min e uma de {n2} jogos de 2003, {x2} min. O desvio padrão histórico é de {s1} min nos dois anos. Teste, a {alfa%}, se as medidas de 2003 reduziram a duração média.',
    versoes: [{ n1: 60, x1: 172, n2: 50, x2: 166, s1: 12, s2: 12, alfa: 0.05 }, { n1: 45, x1: 158, n2: 40, x2: 155, s1: 10, s2: 10, alfa: 0.05 }, { n1: 80, x1: 181, n2: 70, x2: 176, s1: 14, s2: 14, alfa: 0.05 }],
    chips: { n1: '# (2002)', x1: '# min', n2: '# (2003)', x2: '# min', s1: '# min (σ₁)', s2: '# min (σ₂)', alfa: '#p' },
    itens: [{ rot: '', tipo: 'th_dmed', tail: 'dir' }] });
  Q({ id: 'a10x6', aula: A, secao: 'duas', titulo: 'Exemplo 20 do slide · filtros de ar',
    enun: 'Eficiência de filtragem: Winston, n = {n1}, média {x1}, desvio {s1}; Barrington, n = {n2}, média {x2}, desvio {s2}. Ao nível de {alfa%}, os dois sistemas têm a mesma filtragem média?',
    versoes: [{ n1: 180, x1: 85.7, s1: 2.8, n2: 240, x2: 80.6, s2: 9.7, alfa: 0.05 }, { n1: 120, x1: 72.4, s1: 5.1, n2: 150, x2: 73.6, s2: 6.3, alfa: 0.05 }, { n1: 200, x1: 64.2, s1: 7.5, n2: 160, x2: 62.1, s2: 8.8, alfa: 0.05 }],
    chips: { n1: '# (W)', x1: '#', s1: '#', n2: '# (B)', x2: '#', s2: '#', alfa: '#p' },
    itens: [{ rot: '', tipo: 'th_dmed', tail: 'bi' }] });

  /* ---------- qui-quadrado ---------- */
  const qAder = [[11, 7, 9, 15, 12, 16], [14, 6, 10, 8, 11, 11], [5, 9, 12, 16, 8, 10]];
  Q({ id: 'a10x7', aula: A, secao: 'qui', titulo: 'Exemplo 22 do slide · o dado está viciado?',
    enun: 'Um jogador registrou as faces de 60 lançamentos de um dado: frequências observadas {O} (faces 1 a 6). Usando α = 5% (valor crítico $q_{(0{,}05;\\,5)} = 11{,}07$), teste se o dado é honesto.',
    versoes: qAder.map(O => ({ O, n: 60, p: [1 / 6, 1 / 6, 1 / 6, 1 / 6, 1 / 6, 1 / 6], qc: 11.07 })),
    chips: { O: 'observadas (6 faces)', n: '# lançamentos', p: 'p = 1/6 em cada face', qc: '#' },
    itens: [{ rot: '', tipo: 'cadeia', py: '[sum((o-n/6)**2/(n/6) for o in O), REJ if sum((o-n/6)**2/(n/6) for o in O) >= qc else NREJ]', tol: 0.006, etapas: [
      ['f', 'Calcule as frequências esperadas', ['esp_ader', 'media_media'], 'esp_ader', { n: 'n', p: 'p' }, 'E', 'E_i', { alt: { x: 'O' } }],
      ['f', 'Calcule a estatística qui-quadrado', ['qui', 'qui_err'], 'qui', { o: 'O', e: 'E' }, 'Q', 'Q^2', { casas: 2 }],
      ['f', 'Compare com o valor crítico', ['rej_q', 'rej_f'], 'rej_q', { q: 'Q', c: 'qc' }, 'dec', '', { alt: { f: 'Q' } }],
    ], fim: { k: ['Q', 'dec'], fmt: ['n2', 'txt'], lab: ['Q²'] } }] });
  const tabs = [[[125, 140], [55, 105], [68, 107]], [[110, 150], [70, 90], [60, 120]], [[90, 110], [80, 70], [50, 100]]];
  Q({ id: 'a10x8', aula: A, secao: 'qui', titulo: 'Exemplo 23 do slide · fidelidade à marca',
    enun: 'Compradores de carros novos responderam se a marca era a mesma do carro anterior. Nacional: {a1} mesma marca e {a2} diferente; Europeu: {b1} e {b2}; Asiático: {c1} e {c2}. Teste a independência entre fabricante e fidelidade com α = 0,05 (valor crítico $q_{(0{,}05;\\,2)} = 5{,}99$).',
    versoes: tabs.map(t => ({ t, O: [].concat(...t), a1: t[0][0], a2: t[0][1], b1: t[1][0], b2: t[1][1], c1: t[2][0], c2: t[2][1], qc: 5.99 })),
    chips: { t: 'tabela 3×2 observada', O: 'observadas (6 caselas)', qc: '#' },
    itens: [{ rot: '', tipo: 'cadeia', py: '[float(__import__("scipy.stats",fromlist=["x"]).chi2_contingency(np.array(t),correction=False)[0]), REJ if __import__("scipy.stats",fromlist=["x"]).chi2_contingency(np.array(t),correction=False)[0] >= qc else NREJ]', tol: 0.006, etapas: [
      ['f', 'Calcule as frequências esperadas de cada casela', ['esp_indep'], 'esp_indep', { t: 't' }, 'E', 'e_{ij}'],
      ['f', 'Calcule a estatística qui-quadrado', ['qui', 'qui_err'], 'qui', { o: 'O', e: 'E' }, 'Q', 'Q^2', { casas: 2 }],
      ['f', 'Compare com o valor crítico', ['rej_q', 'rej_f'], 'rej_q', { q: 'Q', c: 'qc' }, 'dec', '', { alt: { f: 'Q' } }],
    ], fim: { k: ['Q', 'dec'], fmt: ['n2', 'txt'], lab: ['Q²'] } }] });
})();
