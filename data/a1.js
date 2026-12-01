/* Aula 1 · Lista de Estatística Descritiva (Lista_Descritiva.pdf), questões 1 a 7, e exemplos do slide. */
(function () {
  const LD = 'Estatística descritiva', A = 'a1';
  const C = (rot, txt, vs) => ({ rot, txt, tipo: 'conceito', versoes: vs.map(([enun, alts]) => ({ enun, alts })) });
  const TIPOS = ['Qualitativa nominal', 'Qualitativa ordinal', 'Quantitativa discreta', 'Quantitativa contínua'];
  const PQ = ['Categorias sem ordem natural.', 'Categorias com uma ordem natural.', 'Valores obtidos por contagem.', 'Valores obtidos por medida, qualquer valor num intervalo.'];
  const CL = (desc, certo, extra) => [desc, TIPOS.map((t, i) => [t, i === certo, (i === certo ? (extra || PQ[i]) : PQ[i])])];
  const PA = (desc, pop, amo, err1, err2) => [desc, [[`População: ${pop}; amostra: ${amo}.`, true, 'A população é o conjunto todo que se quer conhecer; a amostra é a parte observada.'], [`População: ${amo}; amostra: ${pop}.`, false, 'Invertido: a amostra é a parte observada.'], [err1, false, 'Confunde a população com o que foi medido.'], [err2, false, 'A amostra é a parte efetivamente observada.']]];

  Q({ id: 'de1', aula: A, secao: 'conceitos', lista: LD, num: 1,
    itens: [C('', '', [
      ['As fases principais do método estatístico são:', [['Coleta dos dados, amostragem, apresentação tabular e gráfica, definição dos problemas, análise e interpretação dos dados.', false, 'A definição do problema vem primeiro, e faltam apuração e análise.'], ['Amostragem, apresentação tabular, apuração dos dados, interpretação, planejamento e definição final do problema.', false, 'Ordem errada: o planejamento vem antes.'], ['Definição do problema, planejamento, coleta dos dados, apuração, apresentação dos dados, análise e interpretação dos dados.', true, 'É a sequência do slide (gabarito: letra c).']]],
      ['Qual fase vem logo depois da coleta dos dados?', [['Apuração (contagem das frequências).', true, 'Coleta → apuração → apresentação → análise.'], ['Definição do problema, a primeira fase.', false, 'É a primeira fase.'], ['Planejamento da coleta de dados.', false, 'Vem antes da coleta.'], ['Análise e interpretação dos dados.', false, 'É a última.']]],
      ['Decidir se o estudo será censo ou amostragem faz parte de qual fase?', [['Planejamento da coleta de dados.', true, 'O slide lista essa decisão no planejamento.'], ['Apuração.', false, 'Apuração é contagem.'], ['Apresentação.', false, 'Tabelas e gráficos.'], ['Coleta.', false, 'A coleta executa o que foi planejado.']]],
    ])] });

  Q({ id: 'de2', aula: A, secao: 'conceitos', lista: LD, num: 2, enun: 'Indique a população em estudo e a amostra escolhida.',
    itens: [
      C('a', '', [PA('Para determinar o gasto médio das famílias em férias em Cuiabá, foram selecionadas 62 famílias que chegavam ao aeroporto de Cuiabá e foi perguntado quanto pretendiam gastar.', 'famílias em férias em Cuiabá que chegam pelo aeroporto', 'as 62 famílias entrevistadas', 'População: o gasto médio; amostra: 62 reais.', 'População: o aeroporto; amostra: Cuiabá.'),
        PA('Para avaliar a satisfação dos 5.000 usuários de uma plataforma, 300 foram sorteados para responder a um questionário.', 'os 5.000 usuários da plataforma', 'os 300 usuários sorteados', 'População: a satisfação; amostra: o questionário.', 'População: 300; amostra: 5.000.'),
        PA('Para estudar erros de um sistema, foram selecionados 500 registros de operações de uma semana.', 'todas as operações realizadas no sistema', 'os 500 registros selecionados', 'População: os erros; amostra: a semana.', 'População: o sistema; amostra: um erro.')]),
      C('b', '', [PA('Para estudar o número de membros do agregado familiar numa cidade, efetuou-se um inquérito ao qual responderam 50 famílias.', 'as famílias da cidade', 'as 50 famílias que responderam', 'População: o número de membros; amostra: o inquérito.', 'População: 50 famílias; amostra: a cidade.'),
        PA('Para estimar o tempo médio de resposta, foram selecionadas 200 requisições dentre todas as processadas num dia.', 'todas as requisições processadas no dia', 'as 200 requisições selecionadas', 'População: o tempo médio; amostra: 200 segundos.', 'População: o servidor; amostra: um dia.'),
        PA('Para estudar a renda dos moradores de um bairro, entrevistaram-se 120 domicílios.', 'os domicílios do bairro', 'os 120 domicílios entrevistados', 'População: a renda; amostra: o bairro.', 'População: 120; amostra: a cidade.')]),
      C('c', '', [PA('Para determinar os salários anuais de engenheiros recém-formados em Cuiabá, foram considerados 150 jovens engenheiros e seus salários contabilizados.', 'engenheiros recém-formados em Cuiabá', 'os 150 jovens engenheiros', 'População: os salários; amostra: Cuiabá.', 'População: 150 engenheiros; amostra: os salários.'),
        PA('Para conhecer a nota média dos alunos de SI no ENADE, analisaram-se 80 provas.', 'os alunos de SI que fizeram o ENADE', 'as 80 provas analisadas', 'População: a nota média; amostra: o ENADE.', 'População: 80 provas; amostra: SI.'),
        PA('Para medir a vida útil de lâmpadas de um lote, 40 lâmpadas foram testadas até queimar.', 'as lâmpadas do lote', 'as 40 lâmpadas testadas', 'População: a vida útil; amostra: o teste.', 'População: 40 lâmpadas; amostra: o lote.')]),
    ] });

  Q({ id: 'de3', aula: A, secao: 'conceitos', lista: LD, num: 3, enun: 'Classifique cada variável em qualitativa (nominal/ordinal) ou quantitativa (discreta/contínua).',
    itens: [
      C('a', '', [CL('Curso a que pertencem os alunos regularmente matriculados na UFMT no último semestre.', 0), CL('Sistema operacional usado no computador do aluno.', 0), CL('Linguagem de programação preferida de cada desenvolvedor.', 0)]),
      C('b', '', [CL('Intenção de voto de um eleitor à presidência (nomes dos candidatos ou "indeciso").', 0), CL('Navegador usado para acessar o sistema.', 0), CL('Estado (UF) de origem dos usuários.', 0)]),
      C('c', '', [CL('Número de filhos por família em diferentes países.', 3, 'O gabarito da lista classifica como contínua, "considerando que geralmente esses índices são por média" (por país, o valor é uma média). Por família, seria discreta.'), CL('Número médio de acessos por usuário em cada país.', 3, 'É uma média: pode assumir valores fracionários.'), CL('Taxa média de filhos por mulher em cada estado.', 3, 'Índice médio: contínua.')]),
      C('d', '', [CL('Renda, em reais, dos funcionários de uma empresa.', 3), CL('Tempo de resposta de uma requisição, em segundos.', 3), CL('Peso dos funcionários do setor de marketing.', 3)]),
      C('e', '', [CL('Número de disciplinas cursadas por alunos de graduação em Engenharia.', 2), CL('Número de registros armazenados num banco de dados.', 2), CL('Número de requisições processadas por minuto num servidor.', 2)]),
      C('f', '', [CL('Classificação da redação em "excelente", "ótima", "boa", "regular" e "insuficiente".', 1), CL('Avaliação do usuário: "aprovado", "regular" ou "insatisfeito".', 1), CL('Porte da empresa: pequena, média ou grande.', 1)]),
      C('g', '', [CL('Temperatura medida em graus Celsius.', 3), CL('Consumo de memória de um processo, em MB.', 3), CL('Distância percorrida por um entregador, em km.', 3)]),
      C('h', '', [CL('Nível de instrução medido pelo número de anos completos na escola.', 2), CL('Número de anos de experiência completos de um programador.', 2), CL('Número de chamados abertos por dia.', 2)]),
      C('i', '', [CL('Velocidade de automóveis numa rodovia, declarada "legal" ou "em excesso".', 1, 'A velocidade foi transformada em categorias com ordem; o gabarito da lista classifica como qualitativa ordinal.'), CL('Tempo de resposta classificado como "rápido", "aceitável" ou "lento".', 1, 'Categorias ordenadas.'), CL('Nota da prova convertida em "insuficiente", "suficiente" ou "ótimo".', 1, 'Categorias ordenadas.')]),
    ] });

  Q({ id: 'de4', aula: A, secao: 'conceitos', lista: LD, num: 4, enun: 'Classifique as variáveis em qualitativas ou quantitativas (contínuas ou discretas).',
    itens: [
      C('a', '', [CL('Universo: alunos de uma faculdade / Variável: cor dos cabelos.', 0), CL('Universo: servidores de uma empresa / Variável: fabricante.', 0), CL('Universo: clientes / Variável: forma de pagamento.', 0)]),
      C('b', '', [CL('Universo: casais residentes em uma cidade / Variável: número de filhos.', 2), CL('Universo: sistemas / Variável: número de falhas no mês.', 2), CL('Universo: turmas / Variável: número de alunos.', 2)]),
      C('c', '', [CL('Universo: as jogadas de um dado / Variável: o ponto obtido em cada jogada.', 2), CL('Universo: lançamentos de duas moedas / Variável: número de caras.', 2), CL('Universo: partidas / Variável: gols marcados.', 2)]),
    ] });

  /* ---------- tabelas ---------- */
  const v5 = [{ n: 200, f: 66, web: 83, desk: 79, mob: 38, wok: 51, dok: 70, mok: 13 }, { n: 240, f: 72, web: 110, desk: 90, mob: 40, wok: 82, dok: 78, mok: 8 }, { n: 180, f: 54, web: 70, desk: 75, mob: 35, wok: 52, dok: 63, mok: 11 }];
  v5.forEach(v => { v.mf = v.mob - v.mok; v.wf = v.web - v.wok; v.df = v.desk - v.dok; });
  Q({ id: 'de5', aula: A, secao: 'tabelas', lista: LD, num: 5,
    enun: 'Foram analisados {n} sistemas de uma organização; {f} apresentaram pelo menos uma falha crítica. Sistemas Web: {web}; Desktop: {desk}; Mobile: {mob}. Dos sistemas que não apresentaram falhas críticas, {wok} eram Web, {dok} eram Desktop e {mok} eram Mobile.',
    versoes: v5, chips: { n: '# sistemas', f: '# com falha', web: '# Web', desk: '# Desktop', mob: '# Mobile', wok: '# Web sem falha', dok: '# Desktop sem falha', mok: '# Mobile sem falha' },
    itens: [
      { rot: 'a', txt: 'Na tabela cruzada, quantos sistemas Mobile apresentaram falha crítica?', tipo: 'cadeia', py: 'mob-mok', tol: 0.01, etapas: [['f', 'Complete a casela', ['sub2', 'frel'], 'sub2', { t: 'mob', a: 'mok' }, 'x', 'x', { alt: { f: 'mok', n: 'mob' } }]], fim: { k: 'x', fmt: 'int' } },
      { rot: 'b', txt: 'Que porcentagem dos sistemas Mobile apresentou falha crítica?', tipo: 'cadeia', py: '(mob-mok)/mob*100', tol: 0.01, etapas: [
        ['f', 'Quantos Mobile tiveram falha?', ['sub2'], 'sub2', { t: 'mob', a: 'mok' }, 'x', 'x'],
        ['f', 'Porcentagem dentro do grupo Mobile', ['frel', 'classica'], 'frel', { f: 'x', n: 'mob' }, 'pc', '\\%', { alt: { f: 'x', n: 'f' } }],
      ], fim: { k: 'pc', fmt: 'pp2' } },
      C('comparar', 'Utilizando a tabela, compare os grupos.', [
        ['Qual grupo tem a maior proporção de sistemas com falha crítica?', [['Mobile: 25 de 38 (65,8%).', true, 'Web: 32/83 = 38,6%; Desktop: 9/79 = 11,4%; Mobile: 65,8%.'], ['Web, porque tem mais falhas em número absoluto.', false, 'Para comparar grupos de tamanhos diferentes use porcentagens dentro de cada grupo.'], ['Desktop, que tem poucos sistemas.', false, 'Desktop tem só 11,4%.'], ['São todos iguais.', false, 'Diferem bastante.']]],
        ['Nesta versão, qual grupo tem a maior proporção de falhas?', [['Mobile: 32 de 40 (80%).', true, 'Web: 28/110 = 25,5%; Desktop: 12/90 = 13,3%.'], ['Web: 28 falhas, o maior número absoluto.', false, 'Número absoluto engana.'], ['Desktop, que tem poucos sistemas.', false, 'Só 13,3%.'], ['Não dá para saber sem o total de cada grupo.', false, 'Dá, com porcentagens por grupo.']]],
        ['Nesta versão, qual grupo tem a maior proporção de falhas?', [['Mobile: 24 de 35 (68,6%).', true, 'Web: 18/70 = 25,7%; Desktop: 12/75 = 16%.'], ['Web: 18 falhas.', false, 'Compare porcentagens.'], ['Desktop, que tem poucos sistemas.', false, '16%.'], ['Todos iguais, porque as falhas são parecidas.', false, 'Não.']]],
      ]),
      C('gráfico', 'Que gráfico facilita a visualização das diferenças entre os grupos?', [
        ['O gráfico mais adequado é:', [['Colunas agrupadas (ou empilhadas em 100%) com a porcentagem de falha por tipo de sistema.', true, 'Compara categorias de duas variáveis qualitativas.'], ['Gráfico de linhas ligando os três tipos de sistema ao longo do tempo.', false, 'Linhas são para séries no tempo.'], ['Histograma da quantidade de falhas, com classes de mesma amplitude.', false, 'Histograma é para variável quantitativa em classes.'], ['Cartograma, com a falha pintada sobre o mapa do país.', false, 'Não há dimensão geográfica.']]],
        ['Por que não usar um gráfico de setores único com os três tipos?', [['Ele mostraria só a participação de cada tipo no total, não a falha dentro de cada tipo.', true, 'O interesse é cruzar as duas variáveis.'], ['Porque gráficos de setores só aceitam duas categorias por vez.', false, 'Aceitam.'], ['Porque os dados são contínuos e o setor só serve para discretos.', false, 'São categóricos.'], ['Porque as normas do IBGE proíbem esse tipo de gráfico em relatórios.', false, 'Não.']]],
        ['No eixo vertical das colunas agrupadas deve ir:', [['A porcentagem de sistemas com e sem falha dentro de cada tipo.', true, 'Permite comparar grupos de tamanhos diferentes.'], ['O tempo de funcionamento de cada sistema até a primeira falha.', false, 'Não há tempo.'], ['A média das falhas registradas por sistema em cada mês.', false, 'Não.'], ['O nome dos sistemas, em ordem alfabética, com os valores absolutos.', false, 'Categorias vão no eixo horizontal.']]],
      ]),
    ] });

  Q({ id: 'de6', aula: A, secao: 'tabelas', lista: LD, num: 6,
    enun: 'Dos 88 usuários cadastrados, 36 utilizaram o sistema regularmente e, desses, 34 eram novos e os demais antigos. 15 cancelaram o cadastro, nenhum deles antigo. 16 deixaram de utilizar a plataforma, sendo apenas um antigo. 19 usuários novos abandonaram a plataforma, enquanto apenas 2 antigos fizeram o mesmo (dados fictícios).',
    itens: [
      C('a', 'Faça uma tabela que resuma a situação.', [
        ['Na tabela situação × tipo de usuário, quantos usuários novos existem?', [['83', true, '34 + 15 + 15 + 19 = 83 novos; 2 + 0 + 1 + 2 = 5 antigos.'], ['78', false, 'Faltou somar algum grupo.'], ['88', false, '88 é o total.'], ['5', false, '5 são os antigos.']]],
        ['Quantos usuários novos deixaram de utilizar a plataforma?', [['15', true, '16 deixaram de utilizar, 1 antigo: 15 novos.'], ['16', false, '16 é o total da linha.'], ['19', false, '19 abandonaram.'], ['1', false, '1 é o antigo.']]],
        ['Quantos usuários antigos existem no total?', [['5', true, '2 regulares + 0 cancelaram + 1 deixou + 2 abandonaram.'], ['2', false, 'Só os regulares.'], ['83', false, 'Esses são os novos.'], ['36', false, 'Total de regulares.']]],
      ]),
      C('b', 'Qual gráfico seria adequado?', [
        ['Para mostrar a situação final por tipo de usuário:', [['Colunas (ou barras) agrupadas: situação × novo/antigo.', true, 'Duas variáveis qualitativas cruzadas.'], ['Histograma da situação final dos usuários, em classes.', false, 'Não há variável contínua em classes.'], ['Gráfico de linhas ligando novos e antigos ao longo da situação.', false, 'Não há tempo.'], ['Boxplot da situação final de cada grupo de usuários.', false, 'Boxplot é para variável quantitativa.']]],
        ['Um gráfico de setores para a situação de todos os 88 usuários mostraria:', [['A participação de cada situação no total.', true, 'Setores mostram partes de um todo.'], ['A diferença entre novos e antigos, dentro de cada situação.', false, 'Não separa os tipos.'], ['A evolução de cada situação ao longo do tempo de uso.', false, 'Não.'], ['A média de uso de cada situação, em horas por semana.', false, 'Não.']]],
        ['O que deve acompanhar o gráfico, segundo o slide?', [['Título, escalas com unidades, legenda e fonte.', true, 'Elementos de um gráfico.'], ['Só o título, pois o resto é opcional em qualquer gráfico.', false, 'Falta o resto.'], ['Linhas de grade obrigatórias e um fundo colorido para destacar.', false, 'Não está no slide.'], ['Cores diferentes em cada coluna, para chamar a atenção do leitor.', false, 'Não é exigência.']]],
      ]),
      C('c', 'Que resultados são relevantes na tabela?', [
        ['Qual leitura é correta?', [['Quase todos os usuários são novos (83 de 88), e são eles que concentram cancelamentos e abandonos.', true, 'Os antigos são só 5 e nenhum cancelou.'], ['Os antigos cancelam mais, porque são mais exigentes com o serviço.', false, 'Nenhum antigo cancelou.'], ['A maioria usa regularmente e quase não cancela nem abandona.', false, '36 de 88 é menos da metade.'], ['Novos e antigos se comportam igual, pois as barras têm formato parecido.', false, 'Os grupos são muito diferentes em tamanho e comportamento.']]],
        ['Proporção de novos que usam regularmente:', [['34/83 ≈ 41%.', true, 'Divida pelo total de novos.'], ['34/88 ≈ 39%.', false, 'O denominador é o grupo dos novos.'], ['36/88.', false, 'Isso mistura os grupos.'], ['34/36.', false, 'Isso é a parte dos regulares que é nova.']]],
        ['Por que comparar porcentagens e não números absolutos aqui?', [['Porque os grupos têm tamanhos muito diferentes (83 e 5).', true, 'Comparação justa entre grupos.'], ['Porque as normas do IBGE exigem porcentagens em qualquer gráfico.', false, 'Não.'], ['Porque os dados são fictícios e números absolutos não podem ser usados.', false, 'Não muda o raciocínio.'], ['Porque não há total de usuários nos dados para calcular as contagens.', false, 'Há total.']]],
      ]),
    ] });

  const notas = c => [].concat(...c.map(([v, k]) => Array(k).fill(v)));
  const d7 = [notas([[2, 6], [3, 7], [4, 7], [5, 6], [6, 7], [7, 9], [8, 8]]), notas([[1, 4], [3, 8], [4, 9], [5, 7], [6, 8], [7, 8], [9, 6]]), notas([[2, 5], [3, 6], [4, 10], [5, 9], [6, 6], [7, 7], [8, 7]])];
  Q({ id: 'de7', aula: A, secao: 'tabelas', lista: LD, num: 7,
    enun: 'As notas obtidas por 50 alunos de uma classe foram: {d}. Complete a tabela de distribuição de frequência (classes 0|–2, 2|–4, 4|–6, 6|–8, 8|–10) e responda:',
    versoes: d7.map(d => ({ d, c: 6 })), chips: { d: 'as 50 notas', c: 'nota #' },
    itens: [
      { rot: 'a', txt: 'Qual a amplitude da distribuição de notas?', tipo: 'descr', med: 'amplitude', fmt: 'n0' },
      { rot: 'b', txt: 'Qual a nota média (a partir dos dados brutos)?', tipo: 'descr', med: 'media', fmt: 'n2' },
      { rot: 'c', txt: 'Qual seria a moda?', tipo: 'descr', med: 'moda', fmt: 'txt' },
      { rot: 'd', txt: 'Qual a porcentagem de alunos com nota maior que {c}?', tipo: 'cadeia', py: 'sum(1 for x in d if x > c)/len(d)*100', tol: 0.01, etapas: [['f', 'Escolha a contagem certa', ['pct_maior', 'pct_maiorig'], 'pct_maior', { d: 'd', c: 'c' }, 'pc', '\\%']], fim: { k: 'pc', fmt: 'pp2' } },
      C('tabela', 'Na tabela de classes, qual a frequência absoluta da classe 6 |– 8?', [
        ['Classe 6 |– 8 (inclui 6, exclui 8):', [['16 (sete notas 6 e nove notas 7)', true, '|– fecha à esquerda e abre à direita.'], ['24 (notas 6, 7 e 8)', false, 'O 8 fica na classe seguinte.'], ['9', false, 'Só as notas 7.'], ['17', false, 'Isso são as notas maiores que 6.']]],
        ['Classe 6 |– 8 nesta versão:', [['16 (oito notas 6 e oito notas 7)', true, 'Inclui 6 e 7.'], ['8', false, 'Faltou uma das notas.'], ['22', false, 'O 9 não entra.'], ['14', false, 'Conte de novo.']]],
        ['Classe 6 |– 8 nesta versão:', [['13 (seis notas 6 e sete notas 7)', true, 'Inclui 6 e 7.'], ['20', false, 'O 8 fica de fora.'], ['7', false, 'Só as notas 7.'], ['14', false, 'Isso são as notas maiores que 6.']]],
      ]),
    ] });

  Q({ id: 'a1x1', aula: A, secao: 'tabelas', titulo: 'Exemplo do slide · classes para 25 tempos de resposta',
    enun: 'Foram registrados os tempos de resposta (ms) de {n} requisições, com menor valor {mn} e maior valor {mx}. Como n ≤ 25, adota-se K = {k} classes.',
    versoes: [{ n: 25, mn: 80, mx: 155, k: 5 }, { n: 20, mn: 120, mx: 220, k: 5 }, { n: 24, mn: 35, mx: 95, k: 5 }],
    chips: { n: '# requisições', mn: '# ms', mx: '# ms', k: 'K = #' },
    itens: [{ rot: '', txt: 'Qual a amplitude de cada classe?', tipo: 'cadeia', py: '(mx-mn)/k', tol: 0.01, etapas: [
      ['f', 'Amplitude total', ['amp2', 'sub2'], 'amp2', { mx: 'mx', mn: 'mn' }, 'A', 'A', { alt: { t: 'mx', a: 'k' } }],
      ['f', 'Amplitude de classe', ['amp_classe', 'qm'], 'amp_classe', { a: 'A', k: 'k' }, 'h', 'h', { alt: { sq: 'A', gl: 'n' } }],
    ], fim: { k: 'h', fmt: 'n2', lab: ['h'] } }] });
  Q({ id: 'a1x2', aula: A, secao: 'tabelas', titulo: 'Exemplo do slide · frequência relativa',
    enun: 'Numa turma de {n} alunos, {f} têm olhos castanhos.',
    versoes: [{ n: 20, f: 10 }, { n: 40, f: 14 }, { n: 25, f: 7 }], chips: { n: '# alunos', f: '# castanhos' },
    itens: [{ rot: '', txt: 'Qual a frequência relativa, em %, de olhos castanhos?', tipo: 'cadeia', py: 'f/n*100', tol: 0.01, etapas: [['f', 'Calcule a frequência relativa', ['frel', 'classica', 'sub2'], 'frel', { f: 'f', n: 'n' }, 'fr', 'fr'], ], fim: { k: 'fr', fmt: 'pp2' } }] });
})();
