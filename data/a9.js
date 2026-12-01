/* Aula 9 · Lista de Distribuição Amostral (Listas_Prob_Est (7).pdf) e Lista de Intervalo de Confiança (Listas_Prob_Est (7) (1).pdf).
   V1 = dados da lista; V2 e V3 = mesmos moldes com outros dados. */
(function () {
  const LA = 'Distribuição amostral', LI = 'Intervalo de confiança';
  const A = 'a9';
  // conceito: cada versão é [enunciado, [[alternativa, certa?, porquê], ...]]
  const C = (rot, txt, vs) => ({ rot, txt, tipo: 'conceito', versoes: vs.map(([enun, alts]) => ({ enun, alts })) });
  const VM = (enun) => [enun, [['Valor médio (µ)', null, ''], ['Proporção (p)', null, '']]];
  const media = (enun) => { const v = VM(enun); v[1][0][1] = true; v[1][0][2] = 'Cada elemento fornece um número; o parâmetro é a média desses números.'; v[1][1][2] = 'Proporção seria se cada elemento só tivesse ou não a característica.'; return v; };
  const prop = (enun) => { const v = VM(enun); v[1][1][1] = true; v[1][1][2] = 'Cada elemento tem ou não tem a característica; o parâmetro é a fração dos que têm.'; v[1][0][2] = 'Não há uma medida numérica por elemento para tirar média.'; return v; };

  /* ================= Distribuição amostral ================= */
  Q({ id: 'am1', aula: A, secao: 'conceitos', lista: LA, num: 1,
    enun: 'Para cada uma das situações a seguir identifique o parâmetro e diga se o parâmetro de interesse é um valor médio ou uma proporção.',
    itens: [
      C('a', '', [media('Em uma pesquisa realizada em 100 projetos de desenvolvimento de software, registrou-se o número de horas extras trabalhadas por semana pela equipe de desenvolvimento.'),
        media('Em 80 lojas virtuais, registrou-se o tempo médio, em segundos, de carregamento da página inicial.'),
        media('Em 120 chamados de suporte, anotou-se o número de minutos até o primeiro atendimento.')]),
      C('b', '', [prop('Em uma auditoria realizada em 100 sistemas corporativos, verificou-se se cada sistema cumpre ou não os requisitos mínimos da LGPD e políticas de segurança da informação.'),
        prop('Em 150 servidores, verificou-se se cada um estava ou não com o antivírus atualizado.'),
        prop('Em 90 aplicativos, verificou-se se cada um oferece ou não autenticação em dois fatores.')]),
      C('c', '', [media('Em uma investigação sobre custos de TI, perguntou-se a 100 empresas qual a percentagem do orçamento total de tecnologia destinada ao licenciamento de softwares e serviços em nuvem (SaaS/IaaS).'),
        media('Perguntou-se a 60 empresas qual a percentagem da equipe de TI que trabalha remotamente.'),
        media('Perguntou-se a 75 escolas qual a percentagem das aulas que usa algum recurso digital.')]),
      C('d', '', [prop('Em um estudo sobre garantia de qualidade, investigaram-se 50 projetos de software para determinar a percentagem de suítes de testes automatizados que atingiram a cobertura de código exigida nos requisitos do projeto.'),
        prop('Investigaram-se 70 entregas de software para determinar a percentagem que foi entregue no prazo.'),
        prop('Investigaram-se 40 bancos de dados para determinar a percentagem que tinha cópia de segurança diária.')]),
    ],
  });

  Q({ id: 'am2', aula: A, secao: 'media', lista: LA, num: 2,
    enun: 'Uma amostra de tamanho $n = {n}$ requisições é extraída do log de acessos de um microsserviço cujo tempo médio de resposta (latência) é de {mu} ms e o desvio-padrão é de {s} ms. Calcule a probabilidade de que a latência média amostral:',
    versoes: [{ n: 18, mu: 15, s: 2.5, a: 14.5, b: 16, c: 16.1 }, { n: 25, mu: 20, s: 4, a: 19, b: 21.5, c: 21.2 }, { n: 16, mu: 12, s: 2, a: 11.2, b: 12.6, c: 12.9 }],
    chips: { n: '# requisições', mu: '# ms', s: '# ms', a: '# ms', b: '# ms', c: '# ms' },
    itens: [
      { rot: 'a', txt: 'esteja entre {a} e {b} ms.', tipo: 'normal', std: 'media', lo: 'a', hi: 'b', nota: 'O gabarito da lista traz 0,7569; com z arredondado a duas casas e a tabela do professor, chega-se a 0,7577.' },
      { rot: 'b', txt: 'seja maior que {c} ms.', tipo: 'normal', std: 'media', lo: 'c' },
    ],
  });

  const enunQ3 = 'Sabe-se que {p%} das aplicações web de um ecossistema corporativo atendem integralmente aos requisitos de segurança da LGPD. Uma equipe de auditoria de TI seleciona aleatoriamente {n} aplicações para verificação. Qual é a probabilidade de que a amostra indique:';
  const vQ3 = [{ p: 0.54, n: 138, a: 0.55, b: 0.40, c: 0.45 }, { p: 0.60, n: 150, a: 0.63, b: 0.50, c: 0.55 }, { p: 0.48, n: 120, a: 0.50, b: 0.38, c: 0.42 }];
  Q({ id: 'am3', aula: A, secao: 'prop', lista: LA, num: 3, enun: enunQ3, versoes: vQ3,
    chips: { p: '#p', n: '# aplicações', a: '#p', b: '#p', c: '#p' },
    itens: [
      { rot: 'a', txt: 'mais do que {a%} das aplicações em conformidade?', tipo: 'normal', std: 'prop', lo: 'a', nota: 'O gabarito da lista traz 0,4067 aqui e 0,4052 na questão 7, que tem os mesmos números. Com a tabela do professor (z = 0,24) o valor é 0,4052.' },
      { rot: 'b', txt: 'menos do que {b%} das aplicações em conformidade?', tipo: 'normal', std: 'prop', hi: 'b' },
      { rot: 'c', txt: 'entre {c%} e {a%} das aplicações em conformidade?', tipo: 'normal', std: 'prop', lo: 'c', hi: 'a' },
    ],
  });

  Q({ id: 'am4', aula: A, secao: 'prop', lista: LA, num: 4,
    enun: 'Em uma determinada região, sabe-se que a proporção de pontes que necessitam de manutenção corretiva imediata é $E(\\hat p)$ = {mu} (ou seja, {mu%}), com desvio-padrão $\\sigma(\\hat p)$ = {s}. Um engenheiro afirma que, em qualquer grupo aleatório de {n} pontes inspecionadas, a proporção das que necessitam de manutenção corretiva será superior a {x%}. Qual a probabilidade de ele estar correto?',
    versoes: [{ mu: 0.10, s: 0.02, n: 40, x: 0.09 }, { mu: 0.15, s: 0.03, n: 50, x: 0.12 }, { mu: 0.20, s: 0.025, n: 60, x: 0.17 }],
    chips: { mu: '#', s: '#', n: '# pontes', x: '#p' },
    itens: [{ rot: '', tipo: 'normal', std: 'x', lo: 'x', nota: 'O desvio-padrão da proporção amostral já foi dado: não é preciso (nem se deve) dividir de novo por √n.' }],
  });

  Q({ id: 'am5', aula: A, secao: 'media', lista: LA, num: 5,
    enun: 'O tempo médio necessário para a concretagem de pilares em obras de edifícios é de {mu} minutos, com desvio-padrão de {s} minutos. Foi selecionada uma amostra aleatória de {n} operações de concretagem.',
    versoes: [{ mu: 115, s: 25, n: 100, a: 110, b: 113, c: 117 }, { mu: 90, s: 20, n: 64, a: 86, b: 88, c: 92 }, { mu: 240, s: 30, n: 81, a: 235, b: 237, c: 243 }],
    chips: { mu: '# min', s: '# min', n: '# operações', a: '# min', b: '# min', c: '# min' },
    itens: [
      { rot: 'a', txt: 'Qual a probabilidade da média amostral do tempo de concretagem ser superior a {a} minutos?', tipo: 'normal', std: 'media', lo: 'a' },
      { rot: 'b', txt: 'Qual a probabilidade da média amostral do tempo de concretagem estar no intervalo entre {b} e {c} minutos?', tipo: 'normal', std: 'media', lo: 'b', hi: 'c' },
    ],
  });

  Q({ id: 'am6', aula: A, secao: 'prop', lista: LA, num: 6,
    enun: 'De acordo com os serviços do IRS, {p%} das declarações de impostos dão lugar a reembolsos para os contribuintes. Recolheu-se uma amostra aleatória de {n} declarações. Qual a probabilidade de que a proporção amostral de declarações com direito a reembolso seja superior a {x%}?',
    versoes: [{ p: 0.75, n: 100, x: 0.80 }, { p: 0.60, n: 150, x: 0.65 }, { p: 0.70, n: 200, x: 0.74 }],
    chips: { p: '#p', n: '# declarações', x: '#p' },
    itens: [{ rot: '', tipo: 'normal', std: 'prop', lo: 'x' }],
  });

  Q({ id: 'am7', aula: A, secao: 'prop', lista: LA, num: 7,
    enun: 'Sabe-se que em uma eleição escolar, o candidato A possui {p%} dos votos dos estudantes. Se uma pesquisa eleitoral realizada pelos seus concorrentes deseja apresentar números diferentes do que o candidato A realmente tem, qual é a probabilidade de que em uma amostra aleatória de {n} estudantes, o candidato A apareça com:',
    versoes: [{ p: 0.54, n: 138, a: 0.55, b: 0.40, c: 0.45 }, { p: 0.45, n: 160, a: 0.48, b: 0.36, c: 0.40 }, { p: 0.52, n: 100, a: 0.55, b: 0.40, c: 0.47 }],
    chips: { p: '#p', n: '# estudantes', a: '#p', b: '#p', c: '#p' },
    itens: [
      { rot: 'a', txt: 'mais do que {a%} dos votos?', tipo: 'normal', std: 'prop', lo: 'a' },
      { rot: 'b', txt: 'menos do que {b%} dos votos?', tipo: 'normal', std: 'prop', hi: 'b' },
      { rot: 'c', txt: 'entre {c%} e {a%} dos votos?', tipo: 'normal', std: 'prop', lo: 'c', hi: 'a' },
    ],
  });

  Q({ id: 'am8', aula: A, secao: 'prop', lista: LA, num: 8,
    enun: 'A proporção de uma população é {p}. Uma amostra aleatória simples de tamanho {n} será tomada e a proporção amostral será usada para estimar a proporção da população. Qual é a probabilidade da proporção amostral estar entre ±{d} da proporção populacional?',
    versoes: [{ p: 0.40, n: 200, d: 0.03, lo: 0.37, hi: 0.43 }, { p: 0.30, n: 250, d: 0.04, lo: 0.26, hi: 0.34 }, { p: 0.55, n: 300, d: 0.05, lo: 0.50, hi: 0.60 }],
    chips: { p: '#', n: '#', d: '#', lo: '# (p − d)', hi: '# (p + d)' },
    itens: [{ rot: '', tipo: 'normal', std: 'prop', lo: 'lo', hi: 'hi', fmt: 'pct2' }],
  });

  /* extras dos exemplos do slide */
  Q({ id: 'a9x1', aula: A, secao: 'media', titulo: 'Exemplo 2 do slide · cheques por hora',
    enun: 'Sabe-se por experiência que o número de cheques gravados por hora pelos operadores de terminal do Serviço de Tesouraria de certo Banco tem distribuição aproximadamente normal com média {mu} e desvio padrão de {s} unidades. Se $\\bar X$ é a média de uma amostra de {n} horas de observação desse processo, calcule $P({a} < \\bar X < {b})$.',
    versoes: [{ mu: 100, s: 20, n: 16, a: 90, b: 110 }, { mu: 80, s: 12, n: 9, a: 75, b: 86 }, { mu: 150, s: 30, n: 25, a: 141, b: 156 }],
    chips: { mu: '#', s: '#', n: '# horas', a: '#', b: '#' },
    itens: [{ rot: '', tipo: 'normal', std: 'media', lo: 'a', hi: 'b' }],
  });
  Q({ id: 'a9x2', aula: A, secao: 'prop', titulo: 'Exemplo 3 do slide · primeira compra',
    enun: 'O presidente de uma firma acredita que {p%} das encomendas feitas à firma são provenientes de clientes que compram pela primeira vez. Uma amostra aleatória simples de {n} pedidos será usada. Supondo que ele esteja correto, qual é a probabilidade de a proporção amostral $\\hat p$ estar entre {a} e {b}?',
    versoes: [{ p: 0.30, n: 100, a: 0.20, b: 0.45 }, { p: 0.40, n: 150, a: 0.35, b: 0.50 }, { p: 0.25, n: 120, a: 0.20, b: 0.30 }],
    chips: { p: '#p', n: '# pedidos', a: '#', b: '#' },
    itens: [{ rot: '', tipo: 'normal', std: 'prop', lo: 'a', hi: 'b' }],
  });
  Q({ id: 'a9x3', aula: A, secao: 'media', titulo: 'Exemplo 4 do slide · diferença entre duas médias',
    enun: 'Os alunos do Cursinho A tiraram nota média na prova de matemática do vestibular de {m1} com desvio padrão de {s1}, e os alunos do Cursinho B tiraram nota média de {m2} com desvio padrão de {s2}. Selecionam-se {n1} alunos do Cursinho A e {n2} do Cursinho B. Qual a probabilidade de que a diferença entre as notas médias, $\\bar X_A-\\bar X_B$, seja maior que {d}?',
    versoes: [{ m1: 5.5, s1: 2.1, m2: 4.8, s2: 2.0, n1: 35, n2: 37, d: 2 }, { m1: 6.2, s1: 1.8, m2: 5.6, s2: 1.5, n1: 40, n2: 36, d: 1.2 }, { m1: 7.0, s1: 2.4, m2: 6.1, s2: 2.2, n1: 50, n2: 45, d: 1.5 }],
    chips: { m1: '#', s1: '#', m2: '#', s2: '#', n1: '# alunos', n2: '# alunos', d: '#' },
    itens: [{ rot: '', tipo: 'cadeia', prob: true, py: 'norm.sf((d-(m1-m2))/sqrt(s1**2/n1+s2**2/n2))', etapas: [
      ['f', 'Padronize a diferença', ['zdifmed', 'zmed'], 'zdifmed', { d: 'd', m1: 'm1', m2: 'm2', s1: 's1', s2: 's2', n1: 'n1', n2: 'n2' }, 'z1', 'z', { casas: 2, alt: { x: 'd', mu: 'm1', s: 's1', n: 'n1' } }],
      ['tz', 'Leia na tabela a área de 0 até |z|', 'z1', 'A1', 'A'],
      ['f', 'Combine para chegar à probabilidade', ['meiamenos', 'meiamais', 'direta'], 'meiamenos', { a: 'A1' }, 'P', 'P'],
    ], fim: { k: 'P', fmt: 'p4' } }],
  });

  /* ================= Intervalo de confiança ================= */
  const dadosQ1 = [[2, 3, 3, 4, 3, 2, 1, 2, 3, 2, 3, 4, 5, 4, 2, 4, 5, 5, 1, 2], [1, 2, 2, 3, 2, 4, 2, 1, 2, 3, 2, 5, 2, 3, 1, 2, 4, 2, 3, 2], [3, 4, 4, 5, 4, 3, 2, 4, 6, 4, 3, 5, 4, 2, 5, 4, 3, 6, 4, 3]];
  Q({ id: 'ic1', aula: A, secao: 'conceitos', lista: LI, num: 1,
    enun: 'Foram sorteadas 20 construtoras de médio porte em uma determinada cidade e observado o número de obras residenciais em andamento em cada uma delas. Os resultados foram: {d}. Obtenha as estimativas correspondentes aos estimadores $\\hat\\mu_1$ = mediana amostral, $\\hat\\mu_2$ = moda amostral e $\\hat\\mu_3=\\bar X$.',
    versoes: dadosQ1.map(d => ({ d })),
    chips: { d: 'as 20 observações' },
    itens: [
      { rot: 'µ₁', tipo: 'descr', med: 'mediana', pede: 'Escolha o estimador da mediana', fmt: 'n1' },
      { rot: 'µ₂', tipo: 'descr', med: 'moda', pede: 'Escolha o estimador da moda', fmt: 'txt' },
      { rot: 'µ₃', tipo: 'descr', med: 'media', pede: 'Escolha o estimador da média', fmt: 'n2' },
      C('vantagem', 'Tendo em vista estimar o número médio de obras, qual a vantagem de cada estimador?', [
        ['Qual afirmação compara corretamente os três estimadores?', [
          ['A média amostral usa todas as observações e é não viesada e eficiente; a mediana resiste a valores extremos; a moda só indica o valor mais frequente.', true, 'É o que os slides dizem: $\\bar X$ tem as boas propriedades; a mediana é a alternativa quando há valores discrepantes.'],
          ['A moda é sempre o melhor estimador de qualquer parâmetro, pois é o valor que mais aparece na amostra.', false, 'A moda despreza a maior parte da informação e pode nem ser única.'],
          ['A mediana é sempre viesada e por isso não pode ser usada em nenhum estudo de estimação.', false, 'A mediana pode ser usada; ela é útil justamente quando há valores extremos.'],
          ['Os três sempre dão o mesmo valor numa amostra, então tanto faz qual estimador se usa.', false, 'Só coincidem em distribuições simétricas; em geral diferem.']]],
        ['Com valores muito discrepantes na amostra (uma construtora com 40 obras), qual estimador do centro fica menos afetado?', [
          ['A mediana', true, 'Ela depende só da posição central e resiste a valores atípicos.'],
          ['A média', false, 'A média é muito sensível a valores extremos.'],
          ['A soma das observações', false, 'Não é estimador do centro e seria a mais afetada.'],
          ['Nenhum: todos mudam igualmente', false, 'A mediana praticamente não muda.']]],
        ['Por que a média amostral costuma ser o estimador preferido de $\\mu$?', [
          ['Porque é não viesada e tem a menor variância entre os estimadores usuais.', true, 'Não viesada: $E(\\bar X)=\\mu$; eficiente: $V(\\bar X)=\\sigma^2/n$ é pequena.'],
          ['Porque é sempre um número inteiro e fácil de calcular.', false, 'A média pode ser fracionária.'],
          ['Porque ignora os valores extremos da amostra e é sempre robusta.', false, 'É a mediana que resiste a extremos; a média é sensível a eles.'],
          ['Porque é o valor mais frequente da amostra e é o mais simples.', false, 'Esse é a moda.']]],
      ]),
    ],
  });

  Q({ id: 'ic2', aula: A, secao: 'conceitos', lista: LI, num: 2,
    enun: 'Interprete e comente as afirmações a seguir, considerando aplicações da Estatística em Sistemas de Informação.',
    itens: [
      C('a', '', [
        ['“Com 95% de confiança, o tempo médio de resposta de um sistema de informação está entre 1,8 e 2,2 segundos.” A interpretação correta é:', [
          ['Se repetíssemos a amostragem muitas vezes, 95% dos intervalos construídos assim conteriam o verdadeiro tempo médio; este é um desses intervalos.', true, 'A confiança é do método (antes da amostra), como no slide "Escolha do nível de confiança".'],
          ['95% das requisições levam entre 1,8 e 2,2 segundos; o intervalo descreve os dados individuais.', false, 'O intervalo é para a média, não para requisições individuais.'],
          ['Há 95% de probabilidade de a média amostral estar entre 1,8 e 2,2 segundos, pois o intervalo é centrado nela.', false, 'A média amostral já é conhecida (é o centro, 2,0 s); o intervalo é sobre a média da população.'],
          ['O tempo médio verdadeiro é exatamente 2,0 segundos, o centro do intervalo, com 95% de certeza.', false, '2,0 é a estimativa pontual, não o valor verdadeiro.']]],
        ['“Com 90% de confiança, a proporção de usuários satisfeitos está entre 62% e 70%.” O que isso quer dizer?', [
          ['O procedimento acerta em 90% das amostras; acreditamos que a proporção da população está nesse intervalo.', true, 'Interpretação frequentista do nível de confiança.'],
          ['90% dos usuários estão entre 62% e 70% satisfeitos, segundo o intervalo calculado nesta amostra.', false, 'Satisfação aqui é sim/não por usuário; o intervalo é para a proporção.'],
          ['A proporção amostral tem 90% de chance de estar no intervalo, que é centrado nela mesma.', false, 'A proporção amostral é o centro (66%); não há incerteza sobre ela.'],
          ['Um intervalo de 99% seria mais estreito, porque dá mais certeza ao resultado.', false, 'Mais confiança, mesmo n: intervalo mais largo.']]],
        ['Um relatório diz: “IC de 95% para o tempo médio de backup: [40; 52] minutos”. Qual frase está errada?', [
          ['A probabilidade de µ estar entre 40 e 52 é exatamente 0,95, depois de calculado o intervalo.', true, 'Depois da amostra, o intervalo contém ou não µ; os 95% são do método.'],
          ['A estimativa pontual é 46 minutos, o centro do intervalo [40; 52].', false, 'O centro do intervalo é a estimativa pontual: está certa.'],
          ['A margem de erro é 6 minutos, metade da largura do intervalo.', false, 'Metade da amplitude: (52 − 40)/2 = 6. Está certa.'],
          ['Com mais backups na amostra, o intervalo tende a ficar mais estreito.', false, 'O erro padrão cai com √n. Está certa.']]],
      ]),
      C('b', '', [
        ['“Quanto maior for o tamanho da amostra de requisições a um sistema, maior será a probabilidade de a média amostral do tempo de resposta estar próxima da verdadeira média populacional.” Essa afirmação é:', [
          ['Correta: o erro padrão $\\sigma/\\sqrt n$ diminui quando n aumenta (consistência).', true, 'É a propriedade do slide: com n maior, $\\bar X$ se concentra em torno de µ.'],
          ['Errada: o tamanho da amostra não muda a precisão da média amostral.', false, 'Muda: $V(\\bar X)=\\sigma^2/n$.'],
          ['Correta, porque com n grande a média amostral fica sempre igual à média populacional.', false, 'Fica mais próxima, não igual.'],
          ['Errada: a afirmação só vale se a população for normal.', false, 'Pelo TCL vale mesmo sem normalidade.']]],
        ['Dobrar o tamanho da amostra faz o erro padrão da média:', [
          ['Ser dividido por √2 (cair cerca de 29%).', true, '$\\sigma/\\sqrt{2n}=\\frac{1}{\\sqrt2}\\cdot\\sigma/\\sqrt n$.'],
          ['Cair pela metade, pois o erro é inversamente proporcional a n.', false, 'Para cair pela metade seria preciso quadruplicar n.'],
          ['Dobrar, pois o erro cresce com o tamanho da amostra.', false, 'O erro padrão diminui com n.'],
          ['Ficar igual, pois só o desvio padrão influencia o erro.', false, 'Ele depende de n.']]],
        ['Por que o TCL é importante para os intervalos com amostras grandes?', [
          ['Porque garante que $\\bar X$ é aproximadamente normal mesmo quando a população não é.', true, 'Assim podemos usar z com n > 30.'],
          ['Porque torna a população normal quando a amostra é grande.', false, 'Quem fica normal é a distribuição de $\\bar X$, não a população.'],
          ['Porque dispensa conhecer qualquer desvio padrão, populacional ou amostral.', false, 'Ainda é preciso σ ou s.'],
          ['Porque faz o intervalo ter sempre 95% de confiança, qualquer que seja n.', false, 'O nível é escolhido por quem faz a análise.']]],
      ]),
    ],
  });

  Q({ id: 'ic3', aula: A, secao: 'ic-media', lista: LI, num: 3,
    enun: 'Uma equipe de desenvolvimento deseja estimar o custo adicional médio, em milhares de reais, decorrente de mudanças nos requisitos de projetos de software. Uma amostra aleatória de {n} projetos apresentou custo adicional médio de R$ {x} mil. Admita que o desvio padrão populacional desses custos seja de R$ {s} mil e que a população tenha distribuição normal.',
    versoes: [{ n: 10, x: 27.6, s: 12, conf: 0.95 }, { n: 12, x: 31.5, s: 9, conf: 0.95 }, { n: 15, x: 18.4, s: 6.5, conf: 0.95 }],
    chips: { n: '# projetos', x: 'R$ # mil', s: 'R$ # mil', conf: '#p' },
    itens: [
      { rot: 'a', txt: 'Calcule o intervalo de confiança de {conf%} para o custo adicional médio de todos os projetos de software da empresa.', tipo: 'ic_media', crit: 'z' },
      C('b', 'Explique à gerência da empresa, em termos simples, o significado do intervalo obtido no item (a).', [
        ['Qual explicação para a gerência está correta?', [
          ['Usando um método que acerta em 95% das amostras, estimamos que o custo adicional médio de todos os projetos está entre R$ 20,16 mil e R$ 35,04 mil.', true, 'Fala da média de todos os projetos e da confiança do método.'],
          ['95% dos projetos terão custo adicional entre R$ 20,16 mil e R$ 35,04 mil, segundo a amostra analisada.', false, 'O intervalo é para a média, não para projetos individuais.'],
          ['O custo adicional médio de todos os projetos é exatamente R$ 27,60 mil, o centro do intervalo.', false, 'Esse é só a estimativa pontual.'],
          ['Há 5% de chance de o custo de um projeto passar de R$ 35,04 mil, o limite superior do intervalo.', false, 'O intervalo não fala de projetos individuais.']]],
        ['Na versão com 12 projetos, o intervalo foi cerca de [26,41; 36,59]. A gerência pergunta se pode garantir um custo médio abaixo de R$ 40 mil. A resposta adequada é:', [
          ['Com 95% de confiança, sim: todo o intervalo está abaixo de R$ 40 mil.', true, 'O limite superior do intervalo é menor que 40.'],
          ['Sim, com certeza absoluta, pois todo o intervalo está abaixo de R$ 40 mil.', false, 'Intervalo de confiança não dá certeza.'],
          ['Não, porque algum projeto individual pode custar mais de R$ 40 mil.', false, 'A pergunta é sobre a média.'],
          ['Não dá para dizer nada sem conhecer a mediana dos custos dos projetos.', false, 'O intervalo para a média responde à pergunta.']]],
        ['O que acontece com o intervalo se a gerência pedir 99% de confiança com os mesmos 15 projetos?', [
          ['Fica mais largo: z passa de 1,960 para 2,575.', true, 'Mais confiança com o mesmo n custa precisão.'],
          ['Fica mais estreito, porque z passa de 1,960 para 1,645.', false, 'É o contrário.'],
          ['Não muda, pois a amostra é a mesma e só a confiança varia.', false, 'O valor crítico muda.'],
          ['O centro do intervalo muda, pois z entra na estimativa pontual.', false, 'O centro continua sendo $\\bar X$.']]],
      ]),
    ],
  });

  Q({ id: 'ic4', aula: A, secao: 'ic-media', lista: LI, num: 4,
    enun: 'Uma empresa de tecnologia estima que a taxa média de falhas em testes de software seja de {ref}%. Em uma amostra aleatória de {n} módulos de software, observou-se uma taxa média de falhas de {x}%, com desvio padrão de {s} pontos percentuais. Utilize um intervalo de confiança de {conf%} para verificar se os dados amostrais são compatíveis com a taxa média de referência de {ref}%. Admita que as taxas de falhas possam ser tratadas como uma variável com distribuição aproximadamente normal.',
    versoes: [{ ref: 8, n: 16, x: 9.5, s: 2.56, conf: 0.99 }, { ref: 5, n: 20, x: 6.4, s: 2.2, conf: 0.99 }, { ref: 12, n: 25, x: 10.9, s: 3.1, conf: 0.99 }],
    chips: { ref: '#%', n: '# módulos', x: '#%', s: '# p.p.', conf: '#p' },
    itens: [{ rot: '', tipo: 'ic_media', crit: 't', ref: 'ref' }],
  });

  Q({ id: 'ic5', aula: A, secao: 'ic-media', lista: LI, num: 5,
    enun: 'Uma empresa de desenvolvimento de sistemas deseja reduzir o tempo necessário para concluir projetos de software. Estudos anteriores indicam que esse tempo segue aproximadamente uma distribuição normal. Foram analisados os {n} últimos projetos concluídos, obtendo-se tempo médio de conclusão de {x} meses e variância amostral de {v} meses².',
    versoes: [{ n: 20, x: 3.3, v: 9.06, conf: 0.9, sg: 2, e: 0.5 }, { n: 15, x: 4.8, v: 6.25, conf: 0.9, sg: 2.2, e: 0.6 }, { n: 25, x: 6.1, v: 12.96, conf: 0.9, sg: 3, e: 0.8 }],
    chips: { n: '# projetos', x: '# meses', v: '# meses²', conf: '#p', sg: '# meses (σ)', e: '# mês' },
    itens: [
      { rot: 'a', txt: 'Estime o tempo médio de conclusão dos projetos com um intervalo de confiança de {conf%}.', tipo: 'ic_media', crit: 't', var: 'v' },
      { rot: 'b', txt: 'Se o desvio padrão populacional fosse conhecido e igual a {sg} meses, como seria o intervalo de confiança de {conf%} para o tempo médio de conclusão?', tipo: 'ic_media', crit: 'z', s: 'sg' },
      { rot: 'c', txt: 'Considerando a situação do item (b), determine se o tamanho da amostra é suficiente para estimar o tempo médio de conclusão com margem de erro máxima de {e} mês, mantendo o nível de confiança de {conf%}.', tipo: 'n_amostra', s: 'sg', e: 'e', atual: 'n' },
    ],
  });

  Q({ id: 'ic6', aula: A, secao: 'ic-media', lista: LI, num: 6,
    enun: 'Uma empresa de tecnologia deseja compreender como seus analistas de sistemas distribuem o tempo de trabalho ao longo do dia. Em uma amostra aleatória de {n} analistas, verificou-se que o tempo médio diário dedicado a atividades administrativas foi de {x} horas, com desvio padrão amostral de {s} hora. Supondo distribuição aproximadamente normal, construa um intervalo de confiança de {conf%} para o tempo médio diário dedicado a essas atividades.',
    versoes: [{ n: 20, x: 2.4, s: 1.3, conf: 0.95 }, { n: 12, x: 1.8, s: 0.9, conf: 0.95 }, { n: 26, x: 3.1, s: 1.6, conf: 0.95 }],
    chips: { n: '# analistas', x: '# h', s: '# h', conf: '#p' },
    itens: [{ rot: '', tipo: 'ic_media', crit: 't' }],
  });

  Q({ id: 'ic7', aula: A, secao: 'ic-media', lista: LI, num: 7,
    enun: 'Uma equipe de infraestrutura de TI está avaliando o tempo médio de resposta de um servidor após o envio de uma requisição. Uma amostra aleatória de {n} requisições apresentou tempo médio de resposta de {x} milissegundos, com desvio padrão amostral de {s} milissegundos.',
    versoes: [{ n: 40, x: 195, s: 30, conf: 0.95, e: 10 }, { n: 50, x: 240, s: 45, conf: 0.95, e: 12 }, { n: 36, x: 160, s: 24, conf: 0.95, e: 6 }],
    chips: { n: '# requisições', x: '# ms', s: '# ms', conf: '#p', e: '# ms' },
    itens: [
      { rot: 'a', txt: 'Construa um intervalo de confiança de {conf%} para o tempo médio de resposta do servidor.', tipo: 'ic_media', crit: 'z' },
      { rot: 'b', txt: 'A amostra utilizada seria suficiente para estimar o tempo médio de resposta com margem de erro máxima de {e} milissegundos, considerando o mesmo nível de confiança e utilizando o desvio padrão amostral como estimativa do desvio padrão populacional?', tipo: 'n_amostra', e: 'e', atual: 'n' },
    ],
  });

  Q({ id: 'ic8', aula: A, secao: 'ic-media', lista: LI, num: 8,
    enun: 'Uma empresa de tecnologia deseja estimar o número médio de chamados de suporte técnico recebidos por dia em suas unidades de atendimento. Com base em dados históricos, considera-se conhecido o desvio padrão populacional, igual a {s} chamados. Uma amostra aleatória de {n} dias apresentou média de {x} chamados por dia.',
    versoes: [{ s: 8.35, n: 49, x: 43, conf: 0.9, conf2: 0.95, al: 0.05 }, { s: 6.4, n: 64, x: 37, conf: 0.9, conf2: 0.95, al: 0.05 }, { s: 10.5, n: 36, x: 58, conf: 0.9, conf2: 0.95, al: 0.05 }],
    chips: { s: '# chamados', n: '# dias', x: '# chamados', conf: '#p', al: '#p (significância)' },
    itens: [
      { rot: 'a', txt: 'Construa um intervalo de confiança de {conf%} para o número médio diário de chamados de suporte.', tipo: 'ic_media', crit: 'z' },
      { rot: 'b', txt: 'Considerando um nível de significância de {al%}, construa um novo intervalo de confiança para a média populacional.', tipo: 'ic_media', crit: 'z', conf: 'conf2' },
      C('c', 'Compare os dois intervalos e comente o efeito do nível de confiança sobre sua amplitude.', [
        ['O intervalo de 95% comparado ao de 90%:', [['É mais largo, porque z passa de 1,645 para 1,960.', true, 'Mais confiança com o mesmo n aumenta a margem de erro.'], ['É mais estreito, porque é mais confiável e usa o mesmo erro.', false, 'É o contrário: confiança custa precisão.'], ['Tem o mesmo tamanho, só muda o centro do intervalo.', false, 'O centro é o mesmo ($\\bar X$); muda a margem.'], ['Não pode ser calculado com σ conhecido, só com t de Student.', false, 'Pode: usa z.']]],
        ['Para ter mais confiança sem perder precisão, o caminho é:', [['Aumentar o tamanho da amostra.', true, 'A margem $z\\sigma/\\sqrt n$ cai com n.'], ['Diminuir o nível de significância.', false, 'Isso aumenta a confiança e alarga o intervalo.'], ['Trocar z por t.', false, 't só alarga mais.'], ['Usar a mediana.', false, 'Não resolve.']]],
        ['Se passarmos de 95% para 99% de confiança, a margem de erro é multiplicada por aproximadamente:', [['2,575 / 1,960 ≈ 1,31', true, 'A margem é proporcional ao z crítico.'], ['99 / 95 ≈ 1,04, a razão entre os níveis de confiança', false, 'A proporção é entre os valores de z, não entre as confianças.'], ['2, porque o nível de confiança dobra', false, 'Não há razão para dobrar.'], ['0,76, a razão inversa 1,960 / 2,575', false, 'Isso seria um intervalo mais estreito.']]],
      ]),
    ],
  });

  Q({ id: 'ic9', aula: A, secao: 'ic-dif', lista: LI, num: 9,
    enun: 'Uma empresa de desenvolvimento de software deseja comparar o interesse de potenciais clientes em contratar seus serviços nos estados X e Y. No estado X, entre {n1} pessoas entrevistadas, {x1} demonstraram intenção de contratar a empresa. No estado Y, entre {n2} entrevistados, {x2} demonstraram interesse. Com nível de significância de 5%, construa um intervalo de confiança para a diferença entre as proporções populacionais e avalie se há evidências de diferença.',
    versoes: [{ n1: 210, x1: 63, n2: 180, x2: 42, conf: 0.95 }, { n1: 250, x1: 90, n2: 200, x2: 50, conf: 0.95 }, { n1: 160, x1: 40, n2: 150, x2: 33, conf: 0.95 }],
    chips: { n1: '# (X)', x1: '# (X)', n2: '# (Y)', x2: '# (Y)', conf: '#p' },
    itens: [{ rot: '', tipo: 'ic_dprop' }],
  });

  Q({ id: 'ic11', aula: A, secao: 'ic-prop', lista: LI, num: 11,
    enun: 'Uma equipe de segurança da informação deseja estimar a proporção de computadores de uma grande organização que necessitam de atualização imediata de seus sistemas operacionais. Em uma amostra aleatória de {n} computadores, verificou-se que {x} apresentavam essa necessidade. Construa um intervalo de confiança de {conf%} para essa proporção.',
    versoes: [{ n: 100, x: 12, conf: 0.95 }, { n: 150, x: 27, conf: 0.95 }, { n: 200, x: 30, conf: 0.95 }],
    chips: { n: '# computadores', x: '#', conf: '#p' },
    itens: [{ rot: '', tipo: 'ic_prop', x: 'x', nota: 'O gabarito da lista arredonda para [6%; 18%].' }],
  });

  Q({ id: 'ic12', aula: A, secao: 'ic-prop', lista: LI, num: 12,
    enun: 'Durante uma auditoria de qualidade de um sistema de informação, foram analisados {n} registros de uma base de dados. Desses, {x} apresentaram inconsistências que exigiam correção.',
    versoes: [{ n: 1234, x: 20, conf: 0.95, conf2: 0.99, e: 0.005 }, { n: 1500, x: 45, conf: 0.95, conf2: 0.99, e: 0.006 }, { n: 980, x: 49, conf: 0.95, conf2: 0.99, e: 0.01 }],
    chips: { n: '# registros', x: '#', conf: '#p', conf2: '#p', e: '#' },
    itens: [
      { rot: 'a', txt: 'Com base nos dados amostrais, construa um intervalo de confiança de {conf%} para a proporção de registros com inconsistências.', tipo: 'ic_prop', x: 'x',
        nota: 'O gabarito da lista traz [1,22%; 2,78%], que corresponde a p̂ = 0,02; com 20 de 1.234, p̂ = 0,0162. Seguimos o enunciado.' },
      { rot: 'b', txt: 'Utilizando os dados da amostra como estudo piloto, determine o tamanho de amostra necessário com nível de confiança de {conf2%} e margem de erro máxima de {e}.', tipo: 'cadeia', py: 'ceil(norm.ppf(0.995)**2*(x/n)*(1-x/n)/e**2)', tol: ['rel', 0.01], etapas: [
        ['f', 'Proporção do estudo piloto', ['phat', 'classica'], 'phat', { x: 'x', n: 'n' }, 'pp', 'p^*', { alt: { a: 'n', o: 'x' } }],
        ['esc', 'Escolha o z crítico de 99%', [[1.645, '1{,}645'], [1.96, '1{,}960'], [2.575, '2{,}575']], 2, 'c', 'z_{\\alpha/2}'],
        ['f', 'Calcule o tamanho de amostra', ['n_prop', 'n_media'], 'n_prop', { c: 'c', p: 'pp', e: 'e' }, 'nn', 'n', { alt: { s: 'pp' } }],
      ], fim: { k: 'nn', fmt: 'int', lab: ['n'] }, nota: 'O gabarito (n ≥ 5.199) usa p* = 0,02.' },
    ],
  });

  Q({ id: 'ic13', aula: A, secao: 'ic-prop', lista: LI, num: 13,
    enun: 'Uma pesquisa realizada com {n} usuários de um sistema de comércio eletrônico mostrou que {ph%} preferem realizar compras por meio de aplicativos para dispositivos móveis, em vez de utilizar o site da empresa. A margem de erro informada para a pesquisa é de {me} pontos percentuais. Construa um intervalo de confiança de {conf%} para a proporção de usuários da população que preferem aplicativos.',
    versoes: [{ n: 250, ph: 0.51, me: 5.2, conf: 0.9 }, { n: 400, ph: 0.62, me: 4.0, conf: 0.9 }, { n: 300, ph: 0.45, me: 4.7, conf: 0.9 }],
    chips: { n: '# usuários', ph: '#p', me: '# p.p.', conf: '#p' },
    itens: [{ rot: '', tipo: 'ic_prop', nota: 'Com n e p̂, a margem de 90% sai igual à informada: 1,645·√(p̂(1−p̂)/n).' },
      C('interpretação', 'Interprete o resultado no contexto da pesquisa.', [
        ['Com o IC de 90% de [45,8%; 56,2%], o que se pode dizer?', [['Não dá para afirmar que a maioria prefere aplicativos: o intervalo inclui valores abaixo de 50%.', true, 'O limite inferior (45,8%) está abaixo de 50%.'], ['A maioria prefere aplicativos, porque a estimativa pontual de 51% é maior que 50%.', false, '51% é só a estimativa pontual; a margem cobre valores abaixo de 50%.'], ['Exatamente 51% da população prefere aplicativos, com 90% de confiança.', false, 'É só a estimativa.'], ['O intervalo prova que menos da metade da população prefere aplicativos.', false, 'O intervalo também inclui valores acima de 50%.']]],
        ['Na versão com 62% e n = 400 (IC de 90% ≈ [58%; 66%]):', [['Há evidência de que a maioria prefere aplicativos: todo o intervalo está acima de 50%.', true, 'O limite inferior passa de 50%.'], ['Não dá para concluir nada, pois a amostra é pequena demais.', false, 'O intervalo inteiro está acima de 50%.'], ['A preferência da população é exatamente 62%, a estimativa pontual.', false, 'É a estimativa pontual.'], ['A margem de erro mostra que a pesquisa é inválida e deve ser refeita.', false, 'A margem é normal para n = 400.']]],
        ['Na versão com 45% e n = 300 (IC de 90% ≈ [40,3%; 49,7%]):', [['Há evidência de que menos da metade prefere aplicativos.', true, 'Todo o intervalo fica abaixo de 50%.'], ['A maioria prefere aplicativos, pois o centro do intervalo é 45%.', false, 'Nenhum valor do intervalo passa de 50%.'], ['O resultado é inconclusivo, pois o intervalo inclui o valor 50%.', false, 'O intervalo não inclui 50%.'], ['Precisaria de 100% de confiança para qualquer conclusão sobre a população.', false, 'Isso daria um intervalo de 0 a 100%.']]],
      ])],
  });

  Q({ id: 'a9x4', aula: A, secao: 'ic-media', titulo: 'Exemplo 8 do slide · confiança fora da tabelinha',
    enun: 'Uma empresa de pesquisa mercadológica analisou uma amostra aleatória de {n} clientes e encontrou um gasto médio de US\$ {x} e desvio padrão de US\$ {s}. Construa um intervalo de {conf%} de confiança para a média populacional.',
    versoes: [{ n: 100, x: 250, s: 32, conf: 0.86 }, { n: 64, x: 180, s: 24, conf: 0.88 }, { n: 81, x: 320, s: 45, conf: 0.92 }],
    chips: { n: '# clientes', x: 'US\$ #', s: 'US\$ #', conf: '#p' },
    itens: [{ rot: '', tipo: 'ic_media', crit: 'z', tabela: true }],
  });
  Q({ id: 'a9x5', aula: A, secao: 'ic-dif', titulo: 'Exemplo 12 do slide · erros em dois escritórios',
    enun: 'Uma firma de declarações do imposto de renda compara dois escritórios: no I, {x1} declarações com erro em {n1}; no II, {x2} em {n2}. Construa um intervalo com {conf%} de confiança para a diferença entre as proporções. O que podemos concluir?',
    versoes: [{ n1: 250, x1: 35, n2: 300, x2: 27, conf: 0.9 }, { n1: 200, x1: 30, n2: 220, x2: 22, conf: 0.9 }, { n1: 300, x1: 36, n2: 280, x2: 31, conf: 0.9 }],
    chips: { n1: '# (I)', x1: '# (I)', n2: '# (II)', x2: '# (II)', conf: '#p' },
    itens: [{ rot: '', tipo: 'ic_dprop' }],
  });
  Q({ id: 'a9x6', aula: A, secao: 'ic-dif', titulo: 'Exemplo 10 do slide · idade dos clientes de duas lojas',
    enun: 'Com base em estudos anteriores, os desvios padrão das idades dos clientes das lojas do centro e da periferia são {s1} e {s2} anos. Amostras: centro, {n1} clientes com média {x1} anos; periferia, {n2} clientes com média {x2} anos. Construa o intervalo de {conf%} para a diferença entre as idades médias.',
    versoes: [{ s1: 9, s2: 10, n1: 36, n2: 49, x1: 40, x2: 35, conf: 0.95 }, { s1: 8, s2: 12, n1: 40, n2: 50, x1: 38, x2: 33, conf: 0.95 }, { s1: 7, s2: 9, n1: 45, n2: 36, x1: 29, x2: 31, conf: 0.95 }],
    chips: { s1: '# anos', s2: '# anos', n1: '#', n2: '#', x1: '# anos', x2: '# anos', conf: '#p' },
    itens: [{ rot: '', tipo: 'ic_dmed' }],
  });

  Q({ id: 'a9x7', aula: A, secao: 'tamanho', titulo: 'Tamanho da amostra · média e proporção',
    enun: 'Uma equipe quer planejar duas pesquisas com {conf%} de confiança.',
    versoes: [{ conf: 0.95, s: 12, e: 2, p: 0.5, e2: 0.04 }, { conf: 0.9, s: 20, e: 3, p: 0.3, e2: 0.05 }, { conf: 0.99, s: 8, e: 1.5, p: 0.5, e2: 0.03 }],
    chips: { conf: '#p', s: 'σ = #', e: 'E = #', p: 'p* = #', e2: 'E = #' },
    itens: [
      { rot: 'média', txt: 'Para estimar uma média com σ = {s} (estudos anteriores) e margem de erro de {e}, qual o tamanho de amostra?', tipo: 'n_amostra', s: 's', e: 'e' },
      { rot: 'proporção', txt: 'Para estimar uma proporção com p* = {p} e margem de erro de {e2}, qual o tamanho de amostra?', tipo: 'n_amostra', prop: true, p: 'p', e: 'e2' },
      C('p* = 0,5', 'Por que usar p* = 0,5 quando não se tem ideia da proporção?', [
        ['Usar p* = 0,5 no cálculo do tamanho de amostra:', [['Dá o maior n possível, pois p(1 − p) é máximo em 0,5: é a escolha mais segura.', true, 'Está no slide de tamanho de amostra.'], ['Dá o menor n possível, pois p(1 − p) é mínimo em 0,5.', false, 'É o contrário.'], ['Só vale para populações finitas e de tamanho conhecido.', false, 'Não.'], ['Elimina a margem de erro, pois torna o intervalo exato.', false, 'Não.']]],
        ['Se um estudo piloto indicar p* = 0,3, o n necessário comparado ao de p* = 0,5:', [['Diminui, porque 0,3 × 0,7 = 0,21 < 0,25.', true, 'p(1 − p) menor, n menor.'], ['Aumenta, porque 0,3 é menor que 0,5.', false, 'Não.'], ['Fica igual, pois p* não entra na fórmula de n.', false, 'Muda com p(1 − p).'], ['Vira zero, pois p*(1 − p*) é pequeno.', false, 'Não.']]],
        ['Para reduzir a margem de erro pela metade, mantendo a confiança, n precisa ser multiplicado por:', [['4', true, 'n é proporcional a 1/E².'], ['2', false, 'Seria para reduzir E por √2.'], ['0,5', false, 'Não.'], ['8', false, 'Não.']]],
      ]),
    ] });

  /* conceitos da aula */
  Q({ id: 'a9c1', aula: A, secao: 'conceitos', titulo: 'Conceito · parâmetro, estatística, estimativa',
    itens: [C('', '', [
      ['Numa amostra de 500 empresas fiscalizadas, 100 sonegaram ICMS. O número 0,2 é:', [['Uma estimativa (valor do estimador $\\hat p$ nesta amostra).', true, 'Estimativa é o valor assumido pelo estimador numa amostra particular.'], ['O parâmetro p, a proporção de todas as empresas do país.', false, 'O parâmetro é da população e continua desconhecido.'], ['O nível de confiança do intervalo, escolhido pelo pesquisador.', false, 'Não há intervalo aqui.'], ['O erro padrão da proporção, calculado nesta amostra.', false, 'O erro padrão seria $\\sqrt{0{,}2\\cdot0{,}8/500}$.']]],
      ['Qual destes é um parâmetro?', [['A proporção de todos os eleitores do estado favoráveis ao candidato.', true, 'Descreve a população inteira.'], ['A proporção de favoráveis entre os 1.000 entrevistados, calculada na amostra.', false, 'Isso é uma estatística.'], ['A média de 16 tempos medidos, calculada na amostra.', false, 'Estatística da amostra.'], ['O desvio padrão amostral s, calculado com os dados coletados.', false, 'Estatística.']]],
      ['A fórmula $\\bar X=\\frac{1}{n}\\sum X_i$, antes de a amostra ser coletada, é:', [['Um estimador (uma variável aleatória).', true, 'Antes da amostra, $\\bar X$ é uma função das observações e varia de amostra para amostra.'], ['Uma estimativa, pois já é um número calculado.', false, 'Estimativa é o número depois da amostra.'], ['Um parâmetro, pois descreve toda a população.', false, 'Parâmetro é µ.'], ['Uma constante conhecida, pois a fórmula não muda.', false, 'Varia com a amostra.']]],
    ])] });
  Q({ id: 'a9c2', aula: A, secao: 'conceitos', titulo: 'Conceito · propriedades dos estimadores',
    itens: [C('', '', [
      ['O rifle A acerta, em média, o centro do alvo, mas os tiros ficam espalhados. Na linguagem dos estimadores, ele é:', [['Não viesado, mas pouco eficiente.', true, 'Média no alvo = sem viés; espalhado = variância grande.'], ['Viesado e eficiente, pois erra sempre para o mesmo lado.', false, 'Se acerta o centro em média, não tem viés.'], ['Consistente por definição, pois acerta em média.', false, 'Consistência fala de n crescendo.'], ['Viesado e pouco eficiente, pois erra sempre para o mesmo lado.', false, 'Ele não tem viés.']]],
      ['Por que se divide por n − 1 na variância amostral?', [['Para que $s^2$ seja um estimador não viesado de $\\sigma^2$.', true, 'Com n o estimador subestima $\\sigma^2$ em média.'], ['Para que a variância fique menor e o desvio padrão também.', false, 'Dividir por n − 1 deixa a variância maior.'], ['Porque a primeira observação da amostra é descartada no cálculo.', false, 'Todas as observações entram.'], ['Só por convenção, sem efeito nenhum sobre a estimativa.', false, 'Tem efeito: tira o viés.']]],
      ['Um estimador é consistente quando, à medida que n cresce:', [['Sua média tende ao parâmetro e sua variância tende a zero.', true, 'É a definição do slide.'], ['Ele passa a ser viesado para qualquer parâmetro estimado.', false, 'Não.'], ['Sua variância aumenta e o estimador fica mais disperso.', false, 'Diminui.'], ['Ele fica igual à mediana da população, qualquer que seja o parâmetro.', false, 'Não tem relação.']]],
    ])] });
  Q({ id: 'a9c3', aula: A, secao: 'ic-media', titulo: 'Conceito · z ou t?',
    itens: [C('', '', [
      ['População normal, σ desconhecido, n = 12. Para o intervalo da média usamos:', [['t com 11 graus de liberdade e o desvio amostral s.', true, 'σ desconhecido e amostra pequena: t com n − 1 gl.'], ['z com s no lugar de σ, pois a amostra tem 12 observações.', false, 'Isso só para n > 30.'], ['z com σ = 1, o valor padrão da normal.', false, 'Não há razão para supor σ = 1.'], ['t com 12 graus de liberdade e o desvio amostral s.', false, 'São n − 1 = 11.']]],
      ['σ conhecido (dados históricos), n = 15, população normal. O valor crítico vem de:', [['z, porque σ é conhecido.', true, 'Com σ conhecido usamos a normal padrão.'], ['t com 14 gl, pois n = 15 e σ foi estimado.', false, 't é para σ desconhecido.'], ['t com 15 gl, igual ao tamanho da amostra.', false, 't não se aplica aqui.'], ['Qui-quadrado, pois a população é normal.', false, 'Não é para média.']]],
      ['n = 40, σ desconhecido, população não necessariamente normal. O intervalo usa:', [['z com o desvio amostral s (amostra grande, pelo TCL).', true, 'É o caso "amostras grandes" do slide.'], ['t com 39 gl obrigatoriamente, mesmo com amostra grande.', false, 'O slide usa z para n > 30.'], ['Não é possível fazer o intervalo sem a normalidade da população.', false, 'O TCL permite.'], ['z com σ = s², pela variância amostral.', false, 's² é a variância.']]],
    ])] });
})();
