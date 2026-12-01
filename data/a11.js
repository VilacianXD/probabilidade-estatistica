/* Aulas 11 e 12 · Lista de Regressão (Listas_Prob_Est.pdf) e exemplos de ANOVA/Tukey do slide. */
(function () {
  const LR = 'Regressão', A = 'a11';
  const C = (rot, txt, vs) => ({ rot, txt, tipo: 'conceito', versoes: vs.map(([enun, alts]) => ({ enun, alts })) });
  // ruído determinístico para as versões V2 e V3
  const rnd = s => () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
  const pert = (a, seed, amp, casas = 0) => { const r = rnd(seed); return a.map(v => +(v + (r() - 0.5) * 2 * amp).toFixed(casas)); };
  const soma = a => a.reduce((s, v) => s + v, 0);
  const aov = (x, y) => { // somas de quadrados da regressão (para montar a ANOVA das versões novas)
    const n = x.length, sx = soma(x), sy = soma(y), sxy = soma(x.map((v, i) => v * y[i])), sxx = soma(x.map(v => v * v)), syy = soma(y.map(v => v * v));
    const b1 = (n * sxy - sx * sy) / (n * sxx - sx * sx), sqt = syy - sy * sy / n, sqreg = b1 * (sxy - sx * sy / n);
    return { sqt: +sqt.toFixed(3), sqreg: +sqreg.toFixed(3), sqres: +(sqt - sqreg).toFixed(3), sx, sy, sxy: +sxy.toFixed(4), sxx: +sxx.toFixed(4), syy: +syy.toFixed(4), n };
  };
  const tab = (rx, ry) => (P, M) => `<table class="dados"><tbody><tr><th>${rx}</th>${P.x.map(v => `<td>${M.fmt(v)}</td>`).join('')}</tr><tr><th>${ry}</th>${P.y.map(v => `<td>${M.fmt(v)}</td>`).join('')}</tr></tbody></table>`;
  const CR = (enun, corr, pq) => [enun, [['Correlação', corr, corr ? pq : 'Não há uma variável resposta a prever; o interesse é a associação.'], ['Regressão', !corr, !corr ? pq : 'Aqui o objetivo é medir associação, não obter uma equação de previsão.']]];
  const rho = (gl, xk = 'x', yk = 'y') => [
    ['f', 'Ligue cada coluna ao seu papel', ['somas'], 'somas', { x: xk, y: yk }, '', ''],
    ['f', 'Calcule o coeficiente de correlação', ['r', 'b1'], 'r', { n: 'n', sxy: 'sxy', sx: 'sx', sy: 'sy', sxx: 'sxx', syy: 'syy' }, 'r', 'r', { casas: 4 }],
    ['f', 'Calcule a estatística do teste para ρ', ['trho', 'r2'], 'trho', { r: 'r', n: 'n' }, 'T', 'T', { casas: 2 }],
    ['tt', `Leia o t crítico: n − 2 = ${gl} graus de liberdade, α/2 = 0,025`, gl, 2, 'c', 't_c'],
    ['f', 'Aplique a regra de decisão (bilateral)', ['rej_bi', 'rej_dir', 'rej_esq'], 'rej_bi', { z: 'T', c: 'c' }, 'dec', ''],
  ];
  const fimRho = { k: ['T', 'dec'], fmt: ['n2', 'txt'], lab: ['T'] };
  const pyRho = '[trho(x,y)[0], trho(x,y)[1]]';

  /* ---------- Q1: correlação ou regressão ---------- */
  Q({ id: 'rg1', aula: A, secao: 'regressao', lista: LR, num: 1,
    enun: 'Para cada situação de pesquisa, indique se o apropriado é uma análise de correlação ou uma análise de regressão.',
    itens: [
      C('a', '', [CR('A quantidade procurada da carne de gado depende do preço da carne de porco?', true, 'Pergunta-se se há relação entre as duas; é o gabarito da lista.'), CR('O consumo de café está associado ao número de horas de sono?', true, 'Interesse em associação.'), CR('As notas de matemática e de física dos alunos variam juntas?', true, 'Associação entre duas variáveis.')]),
      C('b', '', [CR('Estimar o tempo necessário para realizar certa tarefa usando o tempo de treinamento do executor.', false, 'Estimar uma variável a partir de outra pede uma equação.'), CR('Estimar o consumo de energia de um servidor a partir do número de requisições.', false, 'Previsão: regressão.'), CR('Estimar o custo de um projeto a partir do número de pontos de função.', false, 'Previsão: regressão.')]),
      C('c', '', [CR('O preço de uma reforma depende dos valores dos artigos usados no acabamento?', true, 'Gabarito: correlação (associação).'), CR('A velocidade da internet está relacionada ao horário do dia?', true, 'Associação.'), CR('O número de commits está relacionado ao número de bugs?', true, 'Associação.')]),
      C('d', '', [CR('Estime o número de milhas que um pneu radial possa rodar antes de ser substituído.', false, 'Estimar: regressão.'), CR('Estime o tempo de vida de uma bateria pelo número de ciclos de carga.', false, 'Estimar: regressão.'), CR('Estime o tempo de resposta de um site pelo tamanho da página.', false, 'Estimar: regressão.')]),
      C('e', '', [CR('Prever quanto tempo uma pessoa levará para completar uma tarefa com base no número de semanas de treinamento.', false, 'Prever: regressão.'), CR('Prever a nota final pelo número de horas de estudo.', false, 'Prever: regressão.'), CR('Prever as vendas do mês pelo gasto com anúncios.', false, 'Prever: regressão.')]),
      C('f', '', [CR('Decidir se o número de semanas de treinamento é uma variável importante para avaliar o tempo necessário para realizar uma tarefa.', false, 'Gabarito: regressão (testar se X influencia Y, $H_0:\\beta_1=0$).'), CR('Decidir se o gasto com anúncios influencia as vendas.', false, 'Testa-se $\\beta_1$ na regressão.'), CR('Decidir se a idade do equipamento influencia o custo de manutenção.', false, 'Testa-se $\\beta_1$ na regressão.')]),
      C('g', '', [CR('Verificar se existe dependência entre os salários mensais recebidos por executivos homens e mulheres.', true, 'Gabarito: correlação.'), CR('Verificar se as temperaturas de duas cidades vizinhas variam juntas.', true, 'Associação.'), CR('Verificar se as notas de duas provas estão associadas.', true, 'Associação.')]),
    ] });

  /* ---------- Q2 ---------- */
  Q({ id: 'rg2', aula: A, secao: 'regressao', lista: LR, num: 2,
    enun: 'Uma cadeia de supermercados financiou um estudo dos gastos com mercadoria para famílias de 4 pessoas, com renda líquida entre R$ {lo} e R$ {hi}. Obteve-se $\\hat y = {b0} + {b1}x$, em que y = despesa anual estimada com mercadorias e x = renda líquida anual.',
    versoes: [{ lo: 8000, hi: 20000, b0: -200, b1: 0.10, xs: 15000 }, { lo: 10000, hi: 30000, b0: -350, b1: 0.12, xs: 18000 }, { lo: 6000, hi: 16000, b0: -150, b1: 0.09, xs: 12000 }],
    chips: { b0: '#', b1: '#', xs: 'R\\$ #', lo: 'R\\$ #', hi: 'R\\$ #' },
    itens: [
      { rot: 'a', txt: 'Estime a despesa de uma família de quatro com renda de R$ {xs}.', tipo: 'cadeia', py: 'b0+b1*xs', tol: 0.01, etapas: [['f', 'Faça a predição', ['yhat', 'xhat'], 'yhat', { b0: 'b0', b1: 'b1', x: 'xs' }, 'yh', '\\hat y']], fim: { k: 'yh', fmt: 'n2', lab: ['ŷ'] } },
      C('b', 'Um vice-presidente estranhou que a equação sugere que uma família com R$ 2.000 de renda não gaste nada. Qual a explicação?', [
        ['Por que a equação "prevê" gasto zero para renda de R$ 2.000?', [['R$ 2.000 está fora da faixa de renda usada no ajuste (8.000 a 20.000); não se deve extrapolar a reta.', true, 'É o gabarito: a reta só vale na faixa de x observada.'], ['Porque famílias com renda baixa realmente não compram mercadorias e o gasto cai a zero.', false, 'A conclusão vem de extrapolação, não de dado.'], ['Porque o intercepto é sempre o gasto mínimo observado no ajuste.', false, '$b_0$ só tem interpretação se x = 0 estiver na faixa.'], ['Porque o R² é baixo e a reta passa longe dos pontos da amostra.', false, 'O problema é a extrapolação.']]],
        ['Na versão com renda de 10.000 a 30.000, prever o gasto para renda de 50.000 é:', [['Arriscado: 50.000 está fora da faixa usada para ajustar a reta.', true, 'Extrapolação.'], ['Seguro, porque a reta continua e vale para qualquer renda.', false, 'A relação pode mudar fora da faixa.'], ['Impossível de calcular, pois a equação só aceita rendas observadas.', false, 'Calcula-se, mas não se confia.'], ['Obrigatório usar só o intercepto, sem a inclinação da reta.', false, 'Não resolve.']]],
        ['O intercepto $b_0$ = −150 desta versão:', [['Não tem interpretação prática, pois x = 0 está fora da faixa observada.', true, 'Regra do slide sobre $\\beta_0$.'], ['É o gasto de uma família sem renda, estimado pela reta.', false, 'Seria extrapolação.'], ['Mostra que a equação está errada, pois gasto não pode ser negativo.', false, 'A equação pode ser boa na faixa observada.'], ['É o gasto médio de todas as famílias da amostra.', false, 'Não.']]],
      ]),
      C('c', 'Por que a equação não poderia ser usada para estimar despesas de famílias de cinco pessoas, ou com renda fora da faixa estudada?', [
        ['A equação não serve para famílias de cinco pessoas porque:', [['O modelo foi ajustado só com famílias de 4 pessoas.', true, 'Gabarito: a população estudada era de famílias de 4.'], ['A reta só vale para rendas pares, em valores inteiros de salário.', false, 'Sem sentido.'], ['Famílias de 5 têm renda menor, então o gasto cai.', false, 'Não é o motivo.'], ['O coeficiente b₁ fica negativo quando a família aumenta.', false, 'Não.']]],
        ['E para famílias com renda de 20 a 35 salários mínimos?', [['Fica fora da faixa de renda usada no ajuste.', true, 'Gabarito: renda líquida entre R$ 8.000 e R$ 20.000.'], ['Pode usar, porque a reta é infinita e vale em qualquer faixa.', false, 'Extrapolação.'], ['Basta trocar o sinal de b₀ para ajustar a reta à nova faixa.', false, 'Não.'], ['Só se R² = 1, isto é, se o ajuste for perfeito.', false, 'Não resolve a extrapolação.']]],
        ['Usar o modelo para outra cidade, cujos preços são diferentes, é:', [['Inadequado sem novo ajuste: a população é outra.', true, 'O modelo vale para a população estudada.'], ['Adequado, pois a renda é a mesma variável nas duas cidades.', false, 'A relação pode ser outra.'], ['Obrigatório, já que a reta vale para qualquer população.', false, 'Não.'], ['Indiferente, pois a reta não depende dos preços locais.', false, 'Não.']]],
      ]),
    ] });

  /* ---------- Q3: idade × custo ---------- */
  const x3 = [[1, 5, 8, 7, 2, 9, 4, 3, 6], [2, 6, 9, 4, 1, 7, 3, 8, 5], [3, 1, 6, 8, 2, 10, 5, 7, 4]];
  const y3 = [[8, 24, 32, 29, 13, 37, 20, 18, 26], [11, 23, 35, 18, 7, 28, 15, 30, 21], [14, 9, 25, 31, 10, 40, 21, 29, 17]];
  Q({ id: 'rg3', aula: A, secao: 'regressao', lista: LR, num: 3,
    enun: 'O custo mensal de manutenção de determinado tipo de automóvel está sendo analisado em função da idade do veículo. Nove automóveis tiveram o custo averiguado:',
    tabela: tab('Idade (anos)', 'Custo mensal (US$)'),
    versoes: [0, 1, 2].map(i => ({ x: x3[i], y: y3[i] })),
    chips: { x: 'coluna Idade', y: 'coluna Custo' },
    itens: [
      { rot: 'a', txt: 'Calcule o coeficiente de correlação.', tipo: 'reg', dados: ['x', 'y'], pede: 'r', fmt: 'n2' },
      { rot: 'b', txt: 'Ajuste a reta de regressão pelo método de mínimos quadrados.', tipo: 'reg', dados: ['x', 'y'], pede: 'reta' },
      C('β₁', 'Como você interpretaria o coeficiente β₁?', [
        ['Com $\\hat y = 6{,}25 + 3{,}35x$:', [['A cada ano a mais de idade, o custo médio mensal aumenta 3,35 dólares.', true, 'É a interpretação do gabarito.'], ['O custo de um carro novo é 3,35 dólares por mês, no início.', false, 'Isso seria o intercepto (e ainda seria extrapolação).'], ['3,35% dos carros têm custo alto de manutenção por ano.', false, 'b₁ não é proporção.'], ['O custo cresce 6,25 dólares por ano de idade do carro.', false, '6,25 é o intercepto.']]],
        ['Se a reta fosse $\\hat y = 4{,}1 + 3{,}2x$, o 3,2 indicaria:', [['Acréscimo médio de 3,2 dólares no custo mensal por ano de idade.', true, 'Inclinação.'], ['Custo médio mensal de todos os carros da amostra.', false, 'Não.'], ['Correlação de 3,2 entre custo e idade dos carros.', false, 'r está entre −1 e 1.'], ['Idade média dos carros da amostra, em anos.', false, 'Não.']]],
        ['Uma inclinação negativa indicaria que:', [['O custo médio diminui quando a idade aumenta.', true, 'Sinal de b₁.'], ['Não há relação linear entre o custo e a idade.', false, 'Isso seria b₁ ≈ 0.'], ['O modelo está errado e deve ser refeito com outra variável.', false, 'Não necessariamente.'], ['O R² é negativo, indicando um ajuste muito ruim.', false, 'R² nunca é negativo.']]],
      ]),
    ] });

  /* ---------- Q4: altura × peso ---------- */
  const x4 = [[1.72, 1.63, 1.57, 1.65, 1.68], [1.80, 1.70, 1.66, 1.75, 1.62], [1.55, 1.60, 1.68, 1.62, 1.71]];
  const y4 = [[59.87, 48.98, 46.26, 52.16, 58.05], [72.4, 63.1, 60.8, 68.2, 57.5], [47.2, 50.9, 57.6, 52.3, 60.1]];
  Q({ id: 'rg4', aula: A, secao: 'regressao', lista: LR, num: 4,
    enun: 'Foram coletados dados de altura (metros) e peso (quilogramas) de nadadoras:', tabela: tab('Altura', 'Peso'),
    versoes: [0, 1, 2].map(i => ({ x: x4[i], y: y4[i], xs: [1.60, 1.68, 1.65][i] })),
    chips: { x: 'coluna Altura', y: 'coluna Peso', xs: '# m' },
    itens: [
      C('b', 'O que o diagrama de dispersão (altura como variável independente) indica?', [
        ['Pelos dados, o diagrama mostra:', [['Relação linear positiva: quanto maior a altura, maior o peso.', true, 'Gabarito.'], ['Relação linear negativa: quanto maior a altura, menor o peso.', false, 'Os pontos sobem.'], ['Nenhuma relação entre a altura e o peso dos indivíduos.', false, 'Há tendência clara.'], ['Relação linear positiva apenas para alturas acima de 1,70 m.', false, 'Não.']]],
        ['Nesta versão, o diagrama mostra:', [['Relação linear positiva.', true, 'Os pontos sobem juntos.'], ['Relação linear negativa entre as duas variáveis.', false, 'Não.'], ['Pontos sem padrão algum, espalhados pelo diagrama.', false, 'Há padrão.'], ['Uma reta horizontal, sem inclinação aparente.', false, 'Não.']]],
        ['Ao trocar os eixos (peso na horizontal), o r:', [['Não muda.', true, 'r não depende de qual variável é X.'], ['Muda de sinal.', false, 'Não.'], ['Vira 1/r.', false, 'Não.'], ['Vira r².', false, 'Não.']]],
      ]),
      { rot: 'c', txt: 'Calcule o coeficiente de correlação linear.', tipo: 'reg', dados: ['x', 'y'], pede: 'r', fmt: 'n2' },
      { rot: 'd', txt: 'Desenvolva a equação de regressão estimada (b₀ e b₁).', tipo: 'reg', dados: ['x', 'y'], pede: 'reta' },
      { rot: 'e', txt: 'Se a altura de uma nadadora for {xs} m, qual seria seu peso estimado?', tipo: 'reg', dados: ['x', 'y'], pede: 'pred', nota: 'O gabarito (48,10 kg) usa b₀ e b₁ arredondados a duas casas.' },
    ] });

  /* ---------- Q5: renda × filhos ---------- */
  const x5 = [[12, 43, 15, 34, 23, 27, 17, 14], [10, 38, 18, 30, 25, 33, 12, 20], [15, 40, 11, 28, 22, 35, 19, 13]];
  const y5 = [[3, 0, 2, 0, 1, 0, 1, 2], [3, 0, 2, 1, 1, 0, 3, 2], [2, 0, 3, 1, 1, 0, 2, 3]];
  Q({ id: 'rg5', aula: A, secao: 'regressao', lista: LR, num: 5,
    enun: 'Para verificar se existe relação entre a renda familiar (em salários mínimos) e o número de filhos, foi coletada uma amostra de 8 famílias:', tabela: tab('Renda', 'Filhos'),
    versoes: [0, 1, 2].map(i => { const a = aov(x5[i], y5[i]); return { x: x5[i], y: y5[i], sqres: i ? +a.sqres.toFixed(2) : 2.33, sqt: i ? +a.sqt.toFixed(2) : 8.88, n: 8, fc: 5.99 }; }),
    chips: { x: 'coluna Renda', y: 'coluna Filhos', sqres: 'SQ Res = #', sqt: 'SQ Total = #', n: '# famílias', fc: 'F(0,05; 1; 6) = #' },
    itens: [
      { rot: 'a', txt: 'Calcule o coeficiente de correlação.', tipo: 'reg', dados: ['x', 'y'], pede: 'r', fmt: 'n2' },
      { rot: 'b', txt: 'Calcule a reta de mínimos quadrados.', tipo: 'reg', dados: ['x', 'y'], pede: 'reta' },
      { rot: 'ANOVA', txt: 'A renda influi no número de filhos? Complete a ANOVA (SQ Resíduo e SQ Total dados) e use 5%.', tipo: 'anova_reg', falta: 'sqreg' },
    ] });

  /* ---------- Q6: experiência × vendas ---------- */
  const x6 = [[1, 3, 10, 4, 13, 8, 10, 4, 11, 6], [2, 5, 9, 3, 12, 7, 11, 6, 8, 4], [1, 4, 8, 6, 14, 9, 12, 3, 10, 5]];
  const y6 = [[80, 97, 123, 102, 136, 111, 119, 92, 117, 103], [86, 99, 118, 90, 131, 108, 126, 104, 113, 94], [78, 95, 112, 106, 142, 118, 129, 88, 121, 99]];
  Q({ id: 'rg6', aula: A, secao: 'regressao', lista: LR, num: 6,
    enun: 'Um gerente de vendas coletou dados sobre as vendas anuais (milhares de dólares) e os anos de experiência profissional de 10 vendedores:', tabela: tab('Anos de experiência', 'Vendas anuais'),
    versoes: [0, 1, 2].map(i => { const a = aov(x6[i], y6[i]); return { x: x6[i], y: y6[i], sqreg: i ? Math.round(a.sqreg) : 2272, sqt: i ? Math.round(a.sqt) : 2442, n: 10, fc: 5.32, xs: 9 }; }),
    chips: { x: 'coluna Experiência', y: 'coluna Vendas', sqreg: 'SQ Reg = #', sqt: 'SQ Total = #', n: '# vendedores', fc: 'F(0,05; 1; 8) = #', xs: '# anos' },
    itens: [
      { rot: 'b', txt: 'Calcule o coeficiente de correlação linear.', tipo: 'reg', dados: ['x', 'y'], pede: 'r', fmt: 'n2' },
      { rot: 'c', txt: 'Desenvolva a equação de regressão para prever as vendas pelos anos de experiência.', tipo: 'reg', dados: ['x', 'y'], pede: 'reta' },
      C('d', 'Interprete os coeficientes estimados b₀ e b₁.', [
        ['Com $\\hat y=80+4x$:', [['Cada ano a mais de experiência aumenta, em média, 4 mil dólares nas vendas anuais; 80 seria a venda de quem tem 0 anos, com cautela.', true, 'b₁ é o acréscimo por unidade de x; b₀ só vale se x = 0 estiver perto da faixa.'], ['Cada vendedor vende 80 mil a mais por ano, independentemente da experiência.', false, 'Isso confunde b₀.'], ['As vendas crescem 4% ao ano para cada vendedor, em termos relativos.', false, 'b₁ está nas unidades de y.'], ['A experiência explica 80% da variação das vendas anuais.', false, 'Isso seria R².']]],
        ['O sinal positivo de b₁ indica:', [['Mais experiência, mais vendas em média.', true, 'Relação positiva.'], ['Menos experiência, mais vendas em média, na amostra observada.', false, 'Seria negativo.'], ['Nenhuma relação entre a experiência e as vendas anuais.', false, 'Não.'], ['Relação perfeita, com todos os pontos sobre a reta.', false, 'Isso depende de r.']]],
        ['O intercepto deve ser interpretado com cuidado porque:', [['Ninguém na amostra tem 0 anos de experiência; seria extrapolação.', true, 'Regra do slide.'], ['É sempre negativo quando a inclinação é positiva.', false, 'Não.'], ['Não tem unidade de medida e por isso não se interpreta.', false, 'Tem a unidade de y.'], ['Depende de r², que precisa ser maior que 0,5 para valer.', false, 'Não.']]],
      ]),
      { rot: 'e', txt: 'Preveja as vendas anuais de um vendedor com {xs} anos de experiência.', tipo: 'reg', dados: ['x', 'y'], pede: 'pred' },
      { rot: 'f', txt: 'Calcule o coeficiente de determinação.', tipo: 'reg', dados: ['x', 'y'], pede: 'r2' },
      { rot: 'g', txt: 'Complete a ANOVA (SQ Regressão e SQ Total dados) e teste β₁ a 5%.', tipo: 'anova_reg', falta: 'sqres' },
    ] });

  /* ---------- Q7: volume × custo ---------- */
  const x7 = [[400, 700, 550, 600, 450, 750], [300, 650, 500, 550, 400, 700], [450, 800, 600, 700, 500, 850]];
  const y7 = [[4000, 6400, 5400, 5900, 5000, 7000], [3300, 5900, 4800, 5100, 4100, 6400], [4600, 7500, 5900, 6800, 5100, 7900]];
  Q({ id: 'rg7', aula: A, secao: 'regressao', lista: LR, num: 7,
    enun: 'Considere a amostra de volumes de produção e custos totais de uma operação de manufatura:', tabela: tab('Volume (unidades)', 'Custo total (US$)'),
    versoes: [0, 1, 2].map(i => ({ x: x7[i], y: y7[i], xs: [500, 450, 650][i] })),
    chips: { x: 'coluna Volume', y: 'coluna Custo', xs: '# unidades' },
    itens: [
      { rot: 'a', txt: 'Desenvolva a equação de regressão para prever o custo total.', tipo: 'reg', dados: ['x', 'y'], pede: 'reta' },
      { rot: 'b', txt: 'Qual é o custo variável por unidade produzida (b₁)?', tipo: 'reg', dados: ['x', 'y'], pede: 'b1', fmt: 'n2' },
      { rot: 'c', txt: 'Calcule o coeficiente de determinação.', tipo: 'reg', dados: ['x', 'y'], pede: 'r2' },
      { rot: 'd', txt: 'Estime o custo total para {xs} unidades.', tipo: 'reg', dados: ['x', 'y'], pede: 'pred' },
    ] });

  /* ---------- Q8: suposições ---------- */
  Q({ id: 'rg8', aula: A, secao: 'regressao', lista: LR, num: 8,
    itens: [C('', '', [
      ['Quais são as suposições básicas do modelo de regressão?', [['Relação linear entre y e x; erro com média zero; variância constante; erros não correlacionados; erro normal.', true, 'É a lista do slide e do gabarito.'], ['Y e X normais e independentes entre si; a amostra deve ter mais de 30 pares.', false, 'Se fossem independentes não haveria regressão.'], ['R² maior que 0,9, b₀ positivo e nenhum ponto afastado da reta ajustada.', false, 'Não são suposições.'], ['Amostra maior que 30, σ conhecido e dados medidos em escala contínua.', false, 'Isso é de outros testes.']]],
      ['Um gráfico de resíduos em forma de funil indica violação de qual suposição?', [['Variância constante dos erros.', true, 'O funil mostra variância crescendo.'], ['Linearidade da relação entre as variáveis.', false, 'Seria uma curva.'], ['Média zero dos erros em cada valor de x.', false, 'Não.'], ['Tamanho da amostra, que seria pequeno demais.', false, 'Não.']]],
      ['Resíduos em forma de curva (parábola) contra x indicam:', [['Não linearidade: talvez falte um termo quadrático.', true, 'Padrão IV do slide.'], ['Variância constante dos erros, que estaria satisfeita.', false, 'Não.'], ['Normalidade perfeita dos erros em torno da reta.', false, 'Não.'], ['Que o modelo está ótimo e não precisa de mudanças.', false, 'Não.']]],
    ])] });

  /* ---------- Q9: receita × propaganda ---------- */
  const y9 = [[96, 90, 95, 92, 95, 94, 94, 94], [88, 82, 86, 84, 89, 87, 85, 86], [102, 95, 100, 97, 101, 99, 98, 100]];
  const x9 = [[5, 2, 4, 2.5, 3, 3.5, 2.5, 3], [4, 1.5, 3, 2, 4.5, 3.5, 2.5, 3], [5, 2, 3.5, 2.5, 4.5, 3.5, 3, 4]];
  Q({ id: 'rg9', aula: A, secao: 'regressao', lista: LR, num: 9,
    enun: 'O proprietário de um cinema quer estimar a receita bruta semanal (milhares de dólares) em função dos gastos com propaganda de televisão (milhares de dólares), com dados de oito semanas:', tabela: tab('Propaganda (TV)', 'Receita semanal'),
    versoes: [0, 1, 2].map(i => ({ x: x9[i], y: y9[i] })),
    chips: { x: 'coluna Propaganda', y: 'coluna Receita' },
    itens: [
      { rot: 'b', txt: 'Verifique numericamente se existe relação linear (coeficiente de correlação).', tipo: 'reg', dados: ['x', 'y'], pede: 'r', fmt: 'n2' },
      { rot: 'c', txt: 'Desenvolva a equação para prever a receita pela propaganda.', tipo: 'reg', dados: ['x', 'y'], pede: 'reta', fmt: 'n3' },
      { rot: 'e', txt: 'Calcule o R² para avaliar a previsão.', tipo: 'reg', dados: ['x', 'y'], pede: 'r2' },
    ] });

  /* ---------- Q10: somatórios dados ---------- */
  const base10 = [[30, 45, 55, 60, 70, 75, 80, 90, 85, 105], [62, 75, 70, 74, 92, 75, 82, 95, 81, 88]];
  const mk10 = i => { if (!i) return { n: 10, sx: 695, sy: 635, sxy: 48050, sxx: 53025, syy: 44025, sqres: 452.779, sqt: 3702.5, fc: 5.318, xs: 95 };
    const x = pert(base10[0], 11 * i, 6), y = pert(base10[1], 17 * i, 5), a = aov(x, y); return { n: 10, sx: a.sx, sy: a.sy, sxy: a.sxy, sxx: a.sxx, syy: a.syy, sqres: a.sqres, sqt: a.sqt, sqreg: a.sqreg, fc: 5.318, xs: 95 }; };
  Q({ id: 'rg10', aula: A, secao: 'regressao', lista: LR, num: 10,
    enun: 'Horas de estudo (x) e pontuação total no curso (y) de dez estudantes: $\\sum x$ = {sx}, $\\sum y$ = {sy}, $\\sum xy$ = {sxy}, $\\sum x^2$ = {sxx}, $\\sum y^2$ = {syy}. ANOVA: SQ Resíduo = {sqres}, SQ Total = {sqt}.',
    versoes: [0, 1, 2].map(mk10).map(v => Object.assign(v, { sqreg: +(v.sqt - v.sqres).toFixed(3) })),
    chips: { n: '# estudantes', sx: 'Σx = #', sy: 'Σy = #', sxy: 'Σxy = #', sxx: 'Σx² = #', syy: 'Σy² = #', sqres: 'SQ Res = #', sqt: 'SQ Total = #', fc: 'F crítico = #', xs: '# horas' },
    itens: [
      { rot: 'a', txt: 'Desenvolva a equação de regressão estimada.', tipo: 'reg', pede: 'reta', fmt: 'n3', fmt1: 'n4' },
      { rot: 'c', txt: 'Calcule o coeficiente de determinação (pela ANOVA).', tipo: 'cadeia', py: '(sqt-sqres)/sqt', etapas: [
        ['f', 'Complete a SQ da regressão', ['sqreg', 'sqres'], 'sqreg', { t: 'sqt', a: 'sqres' }, 'sr', 'SQ_{Reg}'],
        ['f', 'Calcule R²', ['r2_sq', 'fcalc'], 'r2_sq', { a: 'sr', b: 'sqt' }, 'R2', 'R^2', { alt: { b: 'sqres' } }],
      ], fim: { k: 'R2', fmt: 'n2', lab: ['R²'] } },
      { rot: 'e', txt: 'Teste a significância de β₁ com α = 0,05 (F crítico dado).', tipo: 'anova_reg', falta: 'sqreg' },
      { rot: 'g', txt: 'Estime a pontuação de um aluno que estudou {xs} horas.', tipo: 'reg', pede: 'pred', nota: 'O gabarito (84,70) usa b₁ arredondado para 0,83.' },
    ] });

  /* ---------- Q11: quilometragem × preço ---------- */
  const x11 = [40, 30, 30, 25, 50, 60, 65, 10, 15, 20, 55, 40, 35, 30], y11 = [1000, 1500, 1200, 1800, 800, 1000, 500, 3000, 2500, 2000, 800, 1500, 2000, 2000];
  Q({ id: 'rg11', aula: A, secao: 'regressao', lista: LR, num: 11,
    enun: 'Para estudar a relação entre a quilometragem de um carro usado (mil km) e o preço de venda (dezenas de euros), foram coletados os dados de 14 carros:', tabela: tab('Km (mil)', 'Preço'),
    versoes: [0, 1, 2].map(i => ({ x: i ? pert(x11, 5 * i, 4) : x11, y: i ? pert(y11, 9 * i, 150, 0).map(v => Math.round(v / 10) * 10) : y11 })),
    chips: { x: 'coluna Km', y: 'coluna Preço' },
    itens: [{ rot: '', txt: 'Ajuste a reta de regressão pelo método de mínimos quadrados.', tipo: 'reg', dados: ['x', 'y'], pede: 'reta' }] });

  /* ---------- Q12: somatórios ---------- */
  Q({ id: 'rg12', aula: A, secao: 'regressao', lista: LR, num: 12,
    enun: 'Um analista registrou a distância (X, km) e o tempo de entrega (Y, horas) de 9 carregamentos: $\\sum x_i$ = {sx}, $\\sum y_i$ = {sy}, $\\sum x_i^2$ = {sxx}, $\\sum y_i^2$ = {syy} e $\\sum x_iy_i$ = {sxy}. Determine, por regressão linear simples, o tempo de entrega para {xs} km.',
    versoes: [{ n: 9, sx: 6405, sy: 23.5, sxx: 5628705, syy: 74.75, sxy: 20295, xs: 1050 }, { n: 9, sx: 5400, sy: 20.7, sxx: 3510000, syy: 51.29, sxy: 13230, xs: 800 }, { n: 9, sx: 7200, sy: 27.9, sxx: 6120000, syy: 92.61, sxy: 23580, xs: 900 }],
    chips: { n: '# carregamentos', sx: 'Σx = #', sy: 'Σy = #', sxx: 'Σx² = #', syy: 'Σy² = #', sxy: 'Σxy = #', xs: '# km' },
    itens: [{ rot: '', tipo: 'reg', pede: 'pred', casas: 6, fmt: 'n2', nota: 'O gabarito escreve ŷ = 0,2626 + 0,0033x (b₁ arredondado antes de calcular b₀); o tempo fica em torno de 3,7 h nos dois caminhos.' }] });

  /* ---------- Q13: idade × expectativa ---------- */
  const x13 = [20, 25, 60, 30, 50, 35, 40, 45, 70, 55, 65], y13 = [51, 50, 9, 45, 23, 44, 28, 27, 10, 18, 8];
  Q({ id: 'rg13', aula: A, secao: 'regressao', lista: LR, num: 13,
    enun: 'Idade da pessoa (X, anos) e sua expectativa de vida (Y, anos) numa comunidade:', tabela: tab('Idade', 'Expectativa'),
    versoes: [0, 1, 2].map(i => ({ x: x13, y: i ? pert(y13, 13 * i, 3) : y13, xs: [52, 48, 58][i], n: 11 })),
    chips: { x: 'coluna Idade', y: 'coluna Expectativa', xs: '# anos' },
    itens: [
      { rot: 'b', txt: 'Calcule o coeficiente de correlação.', tipo: 'reg', dados: ['x', 'y'], pede: 'r' },
      { rot: 'c', txt: 'Ajuste a reta de mínimos quadrados.', tipo: 'reg', dados: ['x', 'y'], pede: 'reta' },
      { rot: 'd', txt: 'Estime a expectativa de vida de uma pessoa com {xs} anos.', tipo: 'reg', dados: ['x', 'y'], pede: 'pred' },
      C('d2', 'E de uma pessoa com 85 anos?', [
        ['Estimar a expectativa de vida aos 85 anos com essa reta é:', [['Inadequado: 85 está fora da faixa de idades observadas (20 a 70).', true, 'Gabarito: não é possível calcular por extrapolação.'], ['Possível: basta substituir x = 85 na equação da reta.', false, 'Daria até valor negativo; é extrapolação.'], ['Igual à de 70 anos, pois a reta fica constante depois da faixa.', false, 'Sem base.'], ['Zero, por definição, pois ninguém vive além da faixa de idade.', false, 'Não.']]],
        ['A reta dá expectativa negativa para idades altas. Isso mostra que:', [['A relação linear só vale na faixa observada.', true, 'Extrapolação.'], ['O cálculo de b₁ está errado e precisa ser refeito.', false, 'Não necessariamente.'], ['A correlação é positiva entre idade e expectativa de vida.', false, 'É negativa.'], ['R² é baixo, e o modelo explica pouco da variação dos dados.', false, 'Não tem relação.']]],
        ['Para prever aos 18 anos (fora da faixa 20–70), o certo é:', [['Tratar com cautela: é extrapolação, ainda que pequena.', true, 'Regra do slide.'], ['Usar o intercepto, que dá a expectativa aos 18 anos sem erro.', false, 'Não.'], ['Dizer que a pessoa não existe no modelo, pois ele não prevê essa idade.', false, 'Não.'], ['Usar o coeficiente r no lugar de b₁ para a inclinação da reta.', false, 'Não.']]],
      ]),
      { rot: 'e', txt: 'É possível afirmar que a idade influencia a expectativa de vida? Use 5% (teste t para ρ, com a tabela t).', tipo: 'cadeia', py: pyRho, tol: 0.02, etapas: rho(9), fim: fimRho },
    ] });

  /* ---------- Q14: área × produção ---------- */
  const x14 = [64, 82, 85, 62, 50, 109, 78], y14 = [59, 65, 76, 74, 68, 98, 85];
  Q({ id: 'rg14', aula: A, secao: 'regressao', lista: LR, num: 14,
    enun: 'Produção anual de feijão (Y, mil toneladas) e área plantada (X, hectares) de 7 estabelecimentos do município W:', tabela: tab('Área plantada', 'Produção'),
    versoes: [0, 1, 2].map(i => ({ x: x14, y: i ? pert(y14, 21 * i, 6) : y14 })),
    chips: { x: 'coluna Área', y: 'coluna Produção' },
    itens: [
      { rot: 'reta', txt: 'Calcule os parâmetros da função linear entre produção (Y) e área (X).', tipo: 'reg', dados: ['x', 'y'], pede: 'reta', fmt: 'n2', fmt1: 'n3' },
      { rot: 'teste', txt: 'A área plantada influencia a produção? Use 5% (teste t para ρ).', tipo: 'cadeia', py: pyRho, tol: 0.02, etapas: rho(5), fim: fimRho, nota: 'Equivale ao F da ANOVA do gabarito: T² = F (5,874) e não se rejeita H₀.' },
    ] });

  /* ---------- Q15: horas de trabalho × média ---------- */
  const x15 = [10, 20, 40, 35, 0, 15], y15 = [3.8, 3.44, 2.5, 2.81, 4, 3.62];
  Q({ id: 'rg15', aula: A, secao: 'regressao', lista: LR, num: 15,
    enun: 'Horas de trabalho por semana (HTS, X) e média das classificações (MCD, Y) de seis estudantes:', tabela: tab('HTS (X)', 'MCD (Y)'),
    versoes: [0, 1, 2].map(i => ({ x: x15, y: i ? pert(y15, 31 * i, 0.15, 2) : y15, a: 25, b: 20 })),
    chips: { x: 'coluna HTS', y: 'coluna MCD', a: '# horas', b: '# horas' },
    itens: [
      { rot: 'a', txt: 'Calcule o coeficiente de correlação.', tipo: 'reg', dados: ['x', 'y'], pede: 'r' },
      { rot: 'b', txt: 'Determine a reta de mínimos quadrados.', tipo: 'reg', dados: ['x', 'y'], pede: 'reta', fmt: 'n4' },
      { rot: 'c', txt: 'As horas de trabalho influenciam a média? Use 5% (teste t para ρ).', tipo: 'cadeia', py: pyRho, tol: 0.05, etapas: rho(4), fim: fimRho },
      { rot: 'd', txt: 'Estime a média de um aluno que trabalha {a} horas semanais.', tipo: 'reg', dados: ['x', 'y'], pede: 'pred', x: 'a' },
      { rot: 'd2', txt: 'E de um aluno que trabalha {b} horas semanais?', tipo: 'reg', dados: ['x', 'y'], pede: 'pred', x: 'b' },
    ] });

  /* ---------- ANOVA e Tukey (slide) ---------- */
  Q({ id: 'av1', aula: A, secao: 'anova', titulo: 'Exemplo do slide · notas das três fábricas',
    enun: 'Seis empregados de cada fábrica (A, B e C) fizeram um exame de qualidade. A ANOVA deu $SQ_{Trat}$ = {sqa} e $SQ_{Res}$ = {sqr}, com k = {k} tratamentos e n = {n} observações. Use $F_{0{,}05}(2;15)$ = {fc}.',
    versoes: [{ sqa: 516, sqr: 430, k: 3, n: 18, fc: 3.68 }, { sqa: 210, sqr: 480, k: 3, n: 18, fc: 3.68 }, { sqa: 388, sqr: 350, k: 3, n: 18, fc: 3.68 }],
    chips: { sqa: 'SQ Trat = #', sqr: 'SQ Res = #', k: '# fábricas', n: '# empregados', fc: '#' },
    itens: [{ rot: '', txt: 'As médias das notas são iguais nas três fábricas?', tipo: 'cadeia', py: '[(sqa/(k-1))/(sqr/(n-k)), REJ if round((sqa/(k-1))/(sqr/(n-k)),2) > fc else NREJ]', tol: 0.01, etapas: [
      ['f', 'Calcule a estatística F', ['anova_f', 'anova_f_err', 'fcalc'], 'anova_f', { a: 'sqa', b: 'sqr', k: 'k', n: 'n' }, 'F', 'F', { casas: 2, alt: { a: 'sqa', b: 'sqr' } }],
      ['f', 'Compare com o F tabelado', ['rej_f', 'rej_q'], 'rej_f', { f: 'F', c: 'fc' }, 'dec', '', { alt: { q: 'F' } }],
    ], fim: { k: ['F', 'dec'], fmt: ['n2', 'txt'], lab: ['F'] } }] });
  Q({ id: 'av2', aula: A, secao: 'anova', titulo: 'Exemplo do slide · Tukey nas fábricas',
    enun: 'Na ANOVA das fábricas, $QM_{Res}$ = {qm}, com r = {r} empregados por fábrica e $q(3;15;0{,}05)$ = {q}. As médias amostrais são A = {ma}, B = {mb} e C = {mc}.',
    versoes: [{ qm: 28.67, r: 6, q: 3.67, ma: 79, mb: 74, mc: 66 }, { qm: 32.4, r: 6, q: 3.67, ma: 81, mb: 70, mc: 75 }, { qm: 18.9, r: 6, q: 3.67, ma: 64, mb: 71, mc: 68 }],
    chips: { qm: 'QM Res = #', r: '# por fábrica', q: 'q = #', ma: '# (A)', mb: '# (B)', mc: '# (C)' },
    itens: [
      { rot: 'Δ', txt: 'Calcule a diferença mínima significativa.', tipo: 'cadeia', py: 'q*sqrt(qm/r)', tol: 0.01, etapas: [['f', 'Calcule Δ', ['tukey', 'tukey_err'], 'tukey', { q: 'q', qm: 'qm', r: 'r' }, 'D', '\\Delta']], fim: { k: 'D', fmt: 'n2', lab: ['Δ'] } },
      { rot: 'A×C', txt: 'As fábricas A e C diferem?', tipo: 'cadeia', py: '[abs(ma-mc), "Diferem" if abs(ma-mc) > q*sqrt(qm/r) else "Não diferem"]', tol: 0.01, etapas: [
        ['f', 'Calcule Δ', ['tukey', 'tukey_err'], 'tukey', { q: 'q', qm: 'qm', r: 'r' }, 'D', '\\Delta'],
        ['f', 'Diferença entre as médias de A e C', ['absdif'], 'absdif', { a: 'ma', b: 'mc' }, 'd', '|\\bar y_A-\\bar y_C|'],
        ['f', 'Compare com Δ', ['rej_tk'], 'rej_tk', { d: 'd', c: 'D' }, 'dec', ''],
      ], fim: { k: ['d', 'dec'], fmt: ['n2', 'txt'], lab: ['|diferença|'] } },
      { rot: 'B×C', txt: 'As fábricas B e C diferem?', tipo: 'cadeia', py: '[abs(mb-mc), "Diferem" if abs(mb-mc) > q*sqrt(qm/r) else "Não diferem"]', tol: 0.01, etapas: [
        ['f', 'Calcule Δ', ['tukey', 'tukey_err'], 'tukey', { q: 'q', qm: 'qm', r: 'r' }, 'D', '\\Delta'],
        ['f', 'Diferença entre as médias de B e C', ['absdif'], 'absdif', { a: 'mb', b: 'mc' }, 'd', '|\\bar y_B-\\bar y_C|'],
        ['f', 'Compare com Δ', ['rej_tk'], 'rej_tk', { d: 'd', c: 'D' }, 'dec', ''],
      ], fim: { k: ['d', 'dec'], fmt: ['n2', 'txt'], lab: ['|diferença|'] } },
    ] });
  Q({ id: 'av3', aula: A, secao: 'anova', titulo: 'Exercício 26 do slide · consumo de três motores',
    enun: 'Consumo de energia de três motores (5, 5 e 4 medições, n = {n}). A tabela da ANOVA tem $SQ_{Trat}$ = {sqa} e $SQ_{Total}$ = {sqt}. Complete a tabela e conclua com $F_{0{,}05}(2;11)$ = {fc}.',
    versoes: [{ sqa: 0.31, sqt: 1.13, k: 3, n: 14, fc: 3.98 }, { sqa: 0.62, sqt: 1.20, k: 3, n: 14, fc: 3.98 }, { sqa: 0.18, sqt: 0.95, k: 3, n: 14, fc: 3.98 }],
    chips: { sqa: 'SQ Trat = #', sqt: 'SQ Total = #', k: '# motores', n: '# medições', fc: '#' },
    itens: [{ rot: '', tipo: 'cadeia', py: '[((sqa/(k-1))/((sqt-sqa)/(n-k))), REJ if round((sqa/(k-1))/((sqt-sqa)/(n-k)),2) > fc else NREJ]', tol: 0.01, etapas: [
      ['f', 'Complete a SQ do resíduo', ['sqres', 'sqreg'], 'sqres', { t: 'sqt', a: 'sqa' }, 'sqr', 'SQ_{Res}'],
      ['f', 'Calcule a estatística F', ['anova_f', 'anova_f_err'], 'anova_f', { a: 'sqa', b: 'sqr', k: 'k', n: 'n' }, 'F', 'F', { casas: 2 }],
      ['f', 'Compare com o F tabelado', ['rej_f', 'rej_q'], 'rej_f', { f: 'F', c: 'fc' }, 'dec', '', { alt: { q: 'F' } }],
    ], fim: { k: ['F', 'dec'], fmt: ['n2', 'txt'], lab: ['F'] } }] });
  Q({ id: 'av4', aula: A, secao: 'anova', titulo: 'Conceito · ANOVA e Tukey',
    itens: [C('', '', [
      ['Na ANOVA de um fator, a hipótese alternativa é:', [['Pelo menos uma das médias é diferente.', true, 'Não é "todas diferentes".'], ['Todas as médias são diferentes entre si, duas a duas.', false, 'Basta uma.'], ['As variâncias dos grupos são diferentes entre si.', false, 'A igualdade de variâncias é suposição.'], ['A média geral de todos os grupos é igual a zero.', false, 'Não.']]],
      ['O teste F rejeitou $H_0$. O passo seguinte do slide é:', [['Aplicar Tukey para ver quais pares de médias diferem.', true, 'Comparações múltiplas.'], ['Concluir que todas as médias diferem entre si, sem mais testes.', false, 'F não diz quais.'], ['Refazer a ANOVA com um α maior, até o teste passar.', false, 'Não.'], ['Calcular o r de Pearson entre os grupos e a resposta.', false, 'Não é o caso.']]],
      ['É possível que F seja significativo e o Tukey não encontre diferença entre nenhum par?', [['Sim, os testes são de certa forma independentes.', true, 'Está no slide.'], ['Não, é impossível: se F é significativo, algum par sempre difere.', false, 'Pode acontecer.'], ['Só se k = 2, isto é, com apenas dois grupos.', false, 'Não.'], ['Só quando as populações não são normais.', false, 'Não.']]],
    ])] });
})();
