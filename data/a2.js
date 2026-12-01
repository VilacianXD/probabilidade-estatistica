/* Aula 2 · Lista de Estatística Descritiva (questões 8 a 11) e exercícios do slide de medidas descritivas. */
(function () {
  const LD = 'Estatística descritiva', A = 'a2';
  const C = (rot, txt, vs) => ({ rot, txt, tipo: 'conceito', versoes: vs.map(([enun, alts]) => ({ enun, alts })) });
  // percentil pelo método do slide (L = k·n/100; inteiro → média de x_L e x_{L+1}; senão arredonda L para cima)
  const ord = a => a.slice().sort((x, y) => x - y);
  const pct = (d, k) => { const s = ord(d), L = k * s.length / 100; return Number.isInteger(+L.toFixed(9)) ? (s[L - 1] + s[L]) / 2 : s[Math.ceil(L) - 1]; };
  FORMULA('percentil', { nome: 'Percentil pelo método do slide', tex: 'L=\\tfrac{k}{100}n;\\ L\\in\\mathbb Z\\Rightarrow P_k=\\tfrac{x_L+x_{L+1}}{2};\\ \\text{senão } P_k=x_{\\lceil L\\rceil}', vars: [['d', 'x_i', 'os dados'], ['k', 'k', 'ordem do percentil']],
    f: v => pct(v.d, v.k), sub: (v, N) => { const L = v.k * v.d.length / 100; return `L=\\tfrac{${N(v.k)}}{100}\\times ${v.d.length}=${N(L)}`; }, res: 'P_k' });
  FORMULA('percentil_baixo', { nome: 'Percentil arredondando L para baixo', tex: 'P_k=x_{\\lfloor L\\rfloor}', vars: [['d', 'x_i', ''], ['k', 'k', '']],
    f: v => { const s = ord(v.d), L = Math.max(1, Math.floor(v.k * s.length / 100)); return s[L - 1]; }, sub: (v, N) => `x_{\\lfloor ${N(v.k * v.d.length / 100)}\\rfloor}`, res: 'P_k' });
  FORMULA('percentil_semordem', { nome: 'Percentil sem ordenar os dados', tex: 'P_k=x_{\\lceil L\\rceil}\\ (\\text{na ordem original})', vars: [['d', 'x_i', ''], ['k', 'k', '']],
    f: v => v.d[Math.max(0, Math.ceil(v.k * v.d.length / 100) - 1)], sub: (v, N) => `x_{\\lceil ${N(v.k * v.d.length / 100)}\\rceil}`, res: 'P_k' });

  Q({ id: 'de8', aula: A, secao: 'centro', lista: LD, num: 8,
    enun: 'Um novo medicamento para cicatrização está sendo testado e mede-se o tempo (em dias) de completo fechamento de cortes. Uma amostra de 12 cobaias forneceu: {d}. Calcule média, moda e mediana.',
    versoes: [{ d: [15, 17, 16, 18, 14, 17, 16, 12, 14, 18, 15, 17] }, { d: [21, 19, 22, 20, 19, 23, 18, 19, 24, 20, 22, 21] }, { d: [9, 11, 10, 12, 8, 11, 13, 10, 11, 9, 12, 14] }],
    chips: { d: 'os 12 tempos' },
    itens: [
      { rot: 'média', tipo: 'descr', med: 'media', fmt: 'n2' },
      { rot: 'moda', tipo: 'descr', med: 'moda', fmt: 'txt' },
      { rot: 'mediana', tipo: 'descr', med: 'mediana', fmt: 'n1' },
    ] });

  const comp = [[9.3, 9.4, 9.6, 10, 10.2, 10.3, 11, 9.6, 8.9, 11.2], [8.7, 9.1, 9.9, 10.4, 9.5, 10.8, 11.3, 9.2, 8.8, 10.1], [12.1, 11.4, 12.8, 13.2, 11.9, 12.5, 13.6, 12.2, 11.1, 12.9]];
  const alt = [[37, 35, 35, 39, 38, 37, 39, 39, 38, 40], [34, 36, 38, 40, 35, 39, 41, 36, 33, 38], [45, 43, 46, 47, 44, 46, 48, 45, 42, 46]];
  Q({ id: 'de9', aula: A, secao: 'dispersao', lista: LD, num: 9,
    enun: 'Comprimento (m) e altura (cm) de 10 tartarugas machos de uma espécie: comprimentos {c}; alturas {h}. Calcule o coeficiente de variação de cada variável e discuta qual apresenta maior variabilidade.',
    versoes: [0, 1, 2].map(i => ({ c: comp[i], h: alt[i] })), chips: { c: 'os 10 comprimentos', h: 'as 10 alturas' },
    itens: [
      { rot: 'CV comprimento', tipo: 'descr', med: 'cv', d: 'c' },
      { rot: 'CV altura', tipo: 'descr', med: 'cv', d: 'h' },
      C('discussão', 'Por que não podemos comparar diretamente os desvios padrão neste caso?', [
        ['A comparação correta da variabilidade é feita pelo CV porque:', [['As variáveis têm unidades (m e cm) e médias diferentes; o CV é relativo e sem unidade.', true, 'O desvio padrão carrega a unidade e a escala da variável.'], ['O desvio padrão só serve para amostras grandes e com a mesma unidade.', false, 'Não é esse o motivo.'], ['O CV é sempre menor que o desvio padrão, qualquer que seja a média.', false, 'Não necessariamente.'], ['Porque as duas variáveis têm a mesma média e a mesma unidade.', false, 'As médias são bem diferentes.']]],
        ['Com CV do comprimento maior que o da altura, conclui-se que:', [['O comprimento é relativamente mais variável.', true, 'Maior CV, maior dispersão relativa.'], ['A altura é mais variável porque seus números são maiores.', false, 'O tamanho dos números não importa.'], ['Não dá para comparar.', false, 'O CV permite.'], ['As duas variam igualmente.', false, 'Os CVs diferem.']]],
        ['Um CV de 5% indica, pela classificação do slide:', [['Variabilidade baixa (abaixo de 10%).', true, 'Faixas: <10% baixa; 10–20% média; 20–30% alta; ≥30% muito alta.'], ['Variabilidade alta, acima de 30%, pela classificação.', false, 'Alta é de 20% a 30%.'], ['Variabilidade média, entre 10% e 30%, pela classificação.', false, 'Média é de 10% a 20%.'], ['Dados heterogêneos, com muita dispersão em torno da média.', false, 'CV baixo indica homogeneidade.']]],
      ]),
    ] });

  Q({ id: 'de10', aula: A, secao: 'dispersao', lista: LD, num: 10,
    enun: 'Um grupo experimental de 20 pintos recebeu ração com milho de alto teor de lisina e um grupo controle de 20 pintos recebeu milho comum. Ganhos de peso (g) após 21 dias: Controle: média {m1}, mediana {md1}, desvio padrão {s1}, Q1 {q11}, Q3 {q31}. Experimental: média {m2}, mediana {md2}, desvio padrão {s2}, Q1 {q12}, Q3 {q32}.',
    versoes: [{ m1: 366.3, md1: 358.0, s1: 50.8052, q11: 333.0, q31: 401.25, m2: 402.95, md2: 406.5, s2: 42.7286, q12: 379.25, q32: 429.25 },
      { m1: 341.6, md1: 338.0, s1: 47.2, q11: 309.5, q31: 372.0, m2: 389.4, md2: 391.0, s2: 39.8, q12: 362.0, q32: 415.5 },
      { m1: 372.8, md1: 370.5, s1: 38.6, q11: 348.0, q31: 398.25, m2: 410.2, md2: 412.0, s2: 51.3, q12: 377.5, q32: 445.0 }],
    chips: { m1: '# (média C)', s1: '# (DP C)', m2: '# (média E)', s2: '# (DP E)', q11: '#', q31: '#', q12: '#', q32: '#' },
    itens: [
      C('a', 'Cite e classifique as duas variáveis em estudo.', [
        ['As variáveis são:', [['Grupo (qualitativa nominal) e ganho de peso (quantitativa contínua).', true, 'Grupo é categoria; ganho de peso é medida.'], ['Grupo (quantitativa discreta) e ganho de peso (qualitativa ordinal), conforme a escala.', false, 'Invertido.'], ['Ganho de peso (quantitativa discreta) e quantidade de lisina (quantitativa contínua).', false, 'Peso é medida contínua; o fator é o grupo.'], ['Só o ganho de peso, já que o grupo é apenas um rótulo do estudo.', false, 'São duas variáveis.']]],
        ['O número de pintos em cada grupo é uma variável:', [['Quantitativa discreta (mas aqui é fixo, 20, e não é variável de estudo).', true, 'Contagens são discretas.'], ['Quantitativa contínua, pois pode assumir qualquer valor num intervalo.', false, 'Contagem é discreta.'], ['Qualitativa nominal, pois só identifica o grupo de cada pinto.', false, 'É numérica.'], ['Qualitativa ordinal, pois os grupos seguem uma ordem natural.', false, 'É numérica.']]],
        ['O tipo de milho (alto teor de lisina ou comum) é:', [['Qualitativa nominal.', true, 'Duas categorias sem ordem.'], ['Quantitativa contínua.', false, 'É categoria.'], ['Qualitativa ordinal, pois os grupos seguem uma ordem natural.', false, 'Não há ordem natural.'], ['Discreta.', false, 'Não é contagem.']]],
      ]),
      { rot: 'b · CV controle', txt: 'Calcule o coeficiente de variação do grupo controle.', tipo: 'cadeia', py: 's1/m1*100', tol: 0.01, etapas: [['f', 'Calcule o CV', ['cv', 'cv_inv'], 'cv', { s: 's1', m: 'm1' }, 'cv', 'CV']], fim: { k: 'cv', fmt: 'pp2' } },
      { rot: 'b · CV experimental', txt: 'Calcule o coeficiente de variação do grupo experimental.', tipo: 'cadeia', py: 's2/m2*100', tol: 0.01, etapas: [['f', 'Calcule o CV', ['cv', 'cv_inv'], 'cv', { s: 's2', m: 'm2' }, 'cv', 'CV']], fim: { k: 'cv', fmt: 'pp2' } },
      C('c', 'Compare o ganho de peso nos dois grupos.', [
        ['Qual parágrafo está de acordo com os dados?', [['O grupo experimental ganhou mais peso (média e mediana maiores) e com menor dispersão (DP e CV menores) que o controle.', true, 'Média 402,95 × 366,3; DP 42,7 × 50,8.'], ['O controle ganhou mais peso (média e mediana maiores) que o experimental.', false, 'As medidas de centro do experimental são maiores.'], ['Os grupos são iguais em média, mediana e dispersão.', false, 'Diferem em centro e dispersão.'], ['O experimental tem maior dispersão (DP e CV maiores) que o controle.', false, 'Nesta versão o DP é menor.']]],
        ['Nesta versão:', [['O experimental ganhou mais peso e com menor dispersão.', true, 'Média 389,4 × 341,6; DP 39,8 × 47,2.'], ['O controle ganhou mais peso (média e mediana maiores) que o experimental.', false, 'Não.'], ['O experimental tem maior DP e maior CV que o controle.', false, '39,8 < 47,2.'], ['Não há diferença de centro entre os dois grupos.', false, 'Há.']]],
        ['Nesta versão:', [['O experimental ganhou mais peso, mas com maior dispersão.', true, 'Média 410,2 × 372,8; DP 51,3 × 38,6.'], ['O experimental ganhou menos peso, mas com maior dispersão.', false, 'Não.'], ['O experimental tem menor dispersão e ganhou menos peso.', false, '51,3 > 38,6.'], ['Os grupos são idênticos, com mesma média e mesma dispersão.', false, 'Não.']]],
      ]),
    ] });

  Q({ id: 'de11', aula: A, secao: 'dispersao', lista: LD, num: 11,
    enun: 'Tempo (meses) entre remissão e recidiva de 48 pacientes. Mulheres: mín {mnM}, Q1 {q1M}, Q2 {q2M}, média {mM}, Q3 {q3M}, máx {mxM}. Homens: mín {mnH}, Q1 {q1H}, Q2 {q2H}, média {mH}, Q3 {q3H}, máx {mxH}.',
    versoes: [{ mnM: 2, q1M: 7, q2M: 11.5, mM: 11.17, q3M: 15, mxM: 19, mnH: 3, q1H: 12, q2H: 15.5, mH: 15.38, q3H: 20.25, mxH: 25 },
      { mnM: 1, q1M: 6, q2M: 9, mM: 9.6, q3M: 13.5, mxM: 21, mnH: 4, q1H: 10, q2H: 14, mH: 14.2, q3H: 18, mxH: 26 },
      { mnM: 3, q1M: 8.5, q2M: 12, mM: 12.4, q3M: 16.5, mxM: 22, mnH: 2, q1H: 11, q2H: 13, mH: 14.1, q3H: 19.5, mxH: 28 }],
    chips: { q1M: '# (Q1 M)', q3M: '# (Q3 M)', q1H: '# (Q1 H)', q3H: '# (Q3 H)', mnM: '#', mxM: '#', mnH: '#', mxH: '#' },
    itens: [
      C('a', 'A distribuição é simétrica para ambos os grupos?', [
        ['Pelos quartis:', [['Aproximadamente simétrica nos dois: a mediana fica perto do meio da caixa e da média.', true, 'M: Q2−Q1 = 4,5 e Q3−Q2 = 3,5; H: 3,5 e 4,75; médias quase iguais às medianas.'], ['Fortemente assimétrica nos dois, com a mediana colada em um dos quartis.', false, 'Média e mediana estão muito próximas.'], ['Simétrica só nos homens e assimétrica nas mulheres.', false, 'As duas são aproximadamente simétricas.'], ['Não há como saber sem os dados individuais de cada paciente.', false, 'Os quartis permitem avaliar.']]],
        ['Nesta versão, para as mulheres (Q1 = 6, Q2 = 9, Q3 = 13,5):', [['Assimetria positiva: a mediana está mais perto de Q1.', true, 'Q2−Q1 = 3 < Q3−Q2 = 4,5; e média > mediana.'], ['Assimetria negativa: a mediana está mais perto de Q3.', false, 'Seria mediana perto de Q3.'], ['Perfeitamente simétrica: a mediana está no meio da caixa.', false, 'As distâncias diferem.'], ['Impossível dizer sem calcular o coeficiente de assimetria.', false, 'Os quartis permitem.']]],
        ['Nesta versão, para os homens (Q1 = 11, Q2 = 13, Q3 = 19,5):', [['Assimetria positiva: a mediana está perto de Q1.', true, 'Q2−Q1 = 2 e Q3−Q2 = 6,5.'], ['Assimetria negativa: a mediana está mais perto de Q3.', false, 'Não.'], ['Simétrica: a mediana divide a caixa em duas partes iguais.', false, 'As distâncias são bem diferentes.'], ['Bimodal: o boxplot mostra duas modas bem separadas.', false, 'O boxplot não mostra isso.']]],
      ]),
      { rot: 'c · AIQ mulheres', txt: 'Calcule a amplitude interquartílica das mulheres.', tipo: 'cadeia', py: 'q3M-q1M', tol: 0.01, etapas: [['f', 'Calcule a AIQ', ['aiq', 'amp2', 'lim_sup'], 'aiq', { q3: 'q3M', q1: 'q1M' }, 'r', 'AIQ', { alt: { mx: 'mxM', mn: 'mnM' } }]], fim: { k: 'r', fmt: 'n2' } },
      { rot: 'c · AIQ homens', txt: 'Calcule a amplitude interquartílica dos homens.', tipo: 'cadeia', py: 'q3H-q1H', tol: 0.01, etapas: [['f', 'Calcule a AIQ', ['aiq', 'amp2', 'lim_sup'], 'aiq', { q3: 'q3H', q1: 'q1H' }, 'r', 'AIQ', { alt: { mx: 'mxH', mn: 'mnH' } }]], fim: { k: 'r', fmt: 'n2' } },
      C('d', 'Compare os sexos quanto ao tempo entre remissão e recidiva.', [
        ['Pelo boxplot:', [['Os homens levam mais tempo até a recaída (mediana 15,5 × 11,5) e têm variabilidade um pouco maior.', true, 'Caixa e mediana dos homens estão mais altas.'], ['As mulheres levam mais tempo até a recaída que os homens.', false, 'Mediana menor.'], ['Não há diferença entre homens e mulheres no tempo até a recaída.', false, 'As caixas estão em alturas diferentes.'], ['Os homens têm menor variabilidade e levam menos tempo até a recaída.', false, 'AIQ 8,25 × 8; amplitude 22 × 17.']]],
        ['Nesta versão:', [['Os homens levam mais tempo até a recaída (mediana 14 × 9).', true, 'Mediana maior.'], ['As mulheres levam mais tempo até a recaída que os homens.', false, 'Não.'], ['São iguais nas medianas e na variabilidade, em qualquer versão.', false, 'Não.'], ['Impossível comparar os dois grupos só pelo boxplot.', false, 'É possível.']]],
        ['Nesta versão:', [['Os homens têm mediana um pouco maior (13 × 12) e maior dispersão.', true, 'AIQ 8,5 × 8; amplitude 26 × 19.'], ['As mulheres têm maior dispersão e mediana um pouco maior.', false, 'Não.'], ['As medianas são iguais e a dispersão também.', false, 'Não.'], ['Os homens levam menos tempo, com menor dispersão que as mulheres.', false, 'Não.']]],
      ]),
    ] });

  /* ---------- exercícios do slide ---------- */
  Q({ id: 'a2x1', aula: A, secao: 'centro', titulo: 'Exercício do slide · mediana das velocidades',
    enun: 'Velocidades (km/h) de 7 veículos registradas por um radar numa via de 60 km/h: {d}. Determine a mediana.',
    versoes: [{ d: [42, 58, 45, 30, 62, 45, 48] }, { d: [55, 61, 48, 52, 70, 39, 57] }, { d: [33, 47, 52, 41, 60, 44, 38] }], chips: { d: 'as 7 velocidades' },
    itens: [{ rot: '', tipo: 'descr', med: 'mediana', fmt: 'n1' }] });
  Q({ id: 'a2x2', aula: A, secao: 'centro', titulo: 'Exemplo do slide · média ponderada',
    enun: 'Patologias graves por apartamento (20 unidades): valores {x} com frequências {fq}. Calcule o índice médio.',
    versoes: [{ x: [0, 1, 2, 3, 4, 5], fq: [6, 8, 4, 1, 0, 1] }, { x: [0, 1, 2, 3, 4, 5], fq: [4, 7, 5, 2, 1, 1] }, { x: [0, 1, 2, 3, 4, 5], fq: [9, 6, 3, 1, 1, 0] }],
    chips: { x: 'valores xᵢ', fq: 'frequências fᵢ' },
    itens: [{ rot: '', tipo: 'cadeia', py: 'sum(a*b for a,b in zip(x,fq))/sum(fq)', tol: 0.01, etapas: [['f', 'Escolha a média adequada', ['media_pond', 'media_media'], 'media_pond', { x: 'x', f: 'fq' }, 'm', '\\bar X']], fim: { k: 'm', fmt: 'n2' } }] });
  const qd = [[4, 1, 8, 0, 11, 10, 7, 8, 6, 2, 9, 12], [10, 15, 18, 13, 19, 25, 27, 16, 15, 21, 22, 29, 14, 18, 20, 24], [1, 1, 2, 5, 10, 12, 13, 13, 15, 15, 17, 18, 18, 20, 25, 27, 29, 30, 32, 40, 45]];
  Q({ id: 'a2x3', aula: A, secao: 'centro', titulo: 'Exemplo e exercícios do slide · quartis',
    enun: 'Determine os quartis do conjunto: {d}.',
    versoes: qd.map(d => ({ d, k1: 25, k2: 50, k3: 75 })), chips: { d: 'os dados', k1: 'k = #', k2: 'k = #', k3: 'k = #' },
    itens: ['Q1', 'Q2', 'Q3'].map((r, i) => ({ rot: r, tipo: 'cadeia', py: `pct(d, ${[25, 50, 75][i]})`, tol: 0.01, etapas: [['f', `Calcule ${r} pelo método do slide`, ['percentil', 'percentil_baixo', 'percentil_semordem'], 'percentil', { d: 'd', k: 'k' + (i + 1) }, 'q', r]], fim: { k: 'q', fmt: 'n2' } })) });
  Q({ id: 'a2x4', aula: A, secao: 'dispersao', titulo: 'Exemplo do slide · variância',
    enun: 'Calcule a variância (amostral) dos dados: {d}.',
    versoes: [{ d: [3, 6, 5, 7, 9] }, { d: [2, 8, 5, 4, 6] }, { d: [10, 14, 12, 9, 15] }], chips: { d: 'os 5 valores' },
    itens: [{ rot: '', tipo: 'descr', med: 'var_a', fmt: 'n2' }] });
  Q({ id: 'a2x5', aula: A, secao: 'dispersao', titulo: 'Exemplo do slide · CV de três sistemas',
    enun: 'Tempo de resposta (ms): Sistema A média {ma} e DP {sa}; Sistema B média {mb} e DP {sb}; Sistema C média {mc} e DP {sc}. Qual o CV do sistema A?',
    versoes: [{ ma: 5.23, sa: 3.88, mb: 32, sb: 11.4, mc: 57, sc: 16.56 }, { ma: 8.4, sa: 2.1, mb: 25, sb: 9.5, mc: 40, sc: 6.2 }, { ma: 12.6, sa: 5.3, mb: 30, sb: 4.4, mc: 51, sc: 12.9 }],
    chips: { ma: '# (média A)', sa: '# (DP A)', mb: '#', sb: '#', mc: '#', sc: '#' },
    itens: [{ rot: '', tipo: 'cadeia', py: 'sa/ma*100', tol: 0.01, etapas: [['f', 'Calcule o CV do sistema A', ['cv', 'cv_inv'], 'cv', { s: 'sa', m: 'ma' }, 'cv', 'CV']], fim: { k: 'cv', fmt: 'pp2' } }] });
  Q({ id: 'a2x6', aula: A, secao: 'dispersao', titulo: 'Exercício do slide · outliers no boxplot',
    enun: 'Absorção de água (%) do fornecedor A: Q1 = {q1} e Q3 = {q3}. Acima de que valor uma observação é outlier?',
    versoes: [{ q1: 2.01, q3: 2.275 }, { q1: 2.37, q3: 2.51 }, { q1: 1.05, q3: 1.615 }], chips: { q1: 'Q1 = #', q3: 'Q3 = #' },
    itens: [{ rot: '', tipo: 'cadeia', py: 'q3+1.5*(q3-q1)', tol: 0.001, etapas: [['f', 'Escolha o limite certo', ['lim_sup', 'lim_inf', 'aiq'], 'lim_sup', { q3: 'q3', q1: 'q1' }, 'ls', 'LS']], fim: { k: 'ls', fmt: 'n4' } }] });
  Q({ id: 'a2c1', aula: A, secao: 'dispersao', titulo: 'Conceito · média, mediana e assimetria',
    itens: [C('', '', [
      ['Num conjunto com um valor muito maior que os demais (3, 5, 7, 8, 8, 9, 10, 12, 35), qual medida representa melhor o centro?', [['A mediana (8).', true, 'Ela resiste ao valor discrepante; a média sobe para 10,8.'], ['A média (10,8).', false, 'É puxada pelo 35.'], ['A amplitude.', false, 'Não é medida de centro.'], ['O desvio padrão.', false, 'Não é medida de centro.']]],
      ['No boxplot, a mediana está bem perto de Q1. A distribuição é:', [['Assimétrica positiva (cauda à direita).', true, 'Regra do slide.'], ['Assimétrica negativa (cauda à esquerda).', false, 'Seria perto de Q3.'], ['Simétrica em torno da mediana, sem caudas.', false, 'Seria no meio da caixa.'], ['Platicúrtica.', false, 'Isso é sobre achatamento.']]],
      ['Uma curtose K = 0,31 classifica a distribuição como:', [['Platicúrtica (achatada), pois K > 0,263.', true, 'Regra do slide.'], ['Leptocúrtica (afilada), pois K < 0,263.', false, 'Seria K < 0,263.'], ['Mesocúrtica (como a normal), pois K = 0,263.', false, 'Seria K = 0,263.'], ['Simétrica em torno da mediana, sem caudas.', false, 'Curtose não mede simetria.']]],
    ])] });
})();
