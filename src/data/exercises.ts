import type { Exercise, ExerciseId } from '../types';

/**
 * Catálogo dos 18 exercícios terapêuticos da tabela "Guia Clínico de Exercícios por Sintoma".
 * Os vídeos demonstrativos serão associados futuramente através do campo `video`.
 */
export const EXERCISES: Exercise[] = [
  {
    id: 'contracoes-isometricas-adutores',
    name: 'Contração Isométrica Suave dos Adutores',
    tableName: 'Contração isométrica adutores',
    category: 'Força Suave',
    durationMinutes: 4,
    suggestedReps: '6 a 8 repetições (manter 5 segundos)',
    suggestedSets: '2 a 3 séries',
    difficultyLevel: 'Muito Suave',
    suitableTrimesters: [1, 2, 3],
    objective: 'Promover estabilidade simétrica da parte anterior da bacia (sínfise púbica) através da ativação suave da face interna das coxas, pavimento pélvico e abdómen profundo.',
    benefits: [
      'Melhora o suporte muscular à volta do anel pélvico para gestos como virar na cama, levantar-se ou caminhar.',
      'Trabalha a musculatura de forma simétrica sem criar forças de cisalhamento na sínfise púbica.',
      'Facilita a co-ativação suave do pavimento pélvico e do transverso do abdómen na expiração.'
    ],
    targetAreas: ['Adutores da anca (face interna das coxas)', 'Pavimento pélvico', 'Transverso do abdómen', 'Sínfise púbica'],
    startingPosition: 'Sentada numa cadeira firme e estável, com os pés apoiados no chão à largura da anca, coluna alinhada e uma almofada dobrada ou bola macia pequena entre os joelhos.',
    shortDescription: 'Aperto simétrico e suave de uma almofada entre os joelhos para estabilizar a parte anterior da bacia.',
    detailedInstructions: [
      'Sente-se apoiada sobre os ossos das nádegas, mantendo a bacia neutra e os pés paralelos no chão.',
      'Inspire suavemente pelo nariz, deixando a barriga e a base das costelas relaxar.',
      'Ao expirar devagar pela boca, aperte ligeiramente os joelhos contra a almofada ou bola com força suave (20% a 30% da força máxima).',
      'Se for confortável, associe uma ligeira ativação do pavimento pélvico (fechar e elevar suavemente o períneo).',
      'Mantenha a pressão suave durante 5 segundos sem suster a respiração.',
      'Relaxe completamente as pernas e o pavimento pélvico ao inspirar, descansando 5 a 10 segundos entre repetições.'
    ],
    breathingFocus: 'Inspire pelo nariz em repouso; expire lentamente pela boca durante a contração suave; volte a inspirar ao relaxar.',
    commonErrors: [
      'Apertar com demasiada força, sobrecarregando a sínfise púbica.',
      'Suster a respiração ou fazer força para baixo contra o pavimento pélvico.',
      'Tensionar os ombros ou arquear excessivamente a zona lombar.',
      'Não relaxar totalmente os músculos entre repetições.'
    ],
    executionTips: [
      'A intensidade deve ser sempre submáxima e totalmente indolor.',
      'Deve sentir firmeza suave na parte interna das coxas, nunca pontada no osso púbico.'
    ],
    safetyCaution: 'Pare imediatamente se sentir dor aguda, pontada ou estalido doloroso na sínfise púbica ou na virilha.',
    specificContraindications: [
      'Dor aguda, estalido doloroso ou sensação de bloqueio na sínfise púbica durante o aperto.',
      'Dor intensa após esforço assimétrico antes de avaliação por fisioterapeuta.'
    ],
    clinicalUncertaintyNote: 'O aperto resistido de adutores também é usado clinicamente como teste provocativo da sínfise púbica; em quadros inflamatórios muito agudos, mesmo um aperto ligeiro pode irritar os sintomas e deve ser ajustado pela fisioterapeuta.',
    adaptations: [
      'Deitada de lado com os joelhos ligeiramente fletidos e uma almofada firme entre joelhos e tornozelos.',
      'Reduzir a contração para 3 segundos com pressão mínima.',
      'Se o aperto provocar dor púbica, realizar apenas ativação isolada suave do pavimento pélvico sem compressão entre os joelhos.'
    ],
    illustrationKey: 'pelvic_floor',
    video: { status: 'pending' },
    references: [
      { source: 'POGP UK — Pregnancy-related Pelvic Girdle Pain', url: 'https://thepogp.co.uk/patient_information/pregnancy_and_early_postnatal/pregnancy_related_pelvic_girdle_pain.aspx' },
      { source: 'Vleeming A et al. (2008) — European guidelines for pelvic girdle pain (PubMed)', url: 'https://pubmed.ncbi.nlm.nih.gov/18259783/' },
      { source: 'RCOG — Pelvic girdle pain and pregnancy', url: 'https://www.rcog.org.uk/for-the-public/browse-our-patient-information/pelvic-girdle-pain-and-pregnancy/' }
    ]
  },
  {
    id: 'ponte-bilateral',
    name: 'Ponte Bilateral Adaptada na Gravidez',
    tableName: 'Ponte bilateral',
    category: 'Força Suave',
    durationMinutes: 3,
    suggestedReps: '8 a 10 repetições lentas',
    suggestedSets: '1 a 2 séries',
    difficultyLevel: 'Moderado',
    suitableTrimesters: [1, 2, 3],
    objective: 'Fortalecer de forma simétrica os glúteos e a cadeia posterior para estabilizar as articulações da bacia e aliviar a sobrecarga lombar e púbica.',
    benefits: [
      'Fortalece os glúteos, essenciais para estabilizar as articulações sacroilíacas e a sínfise púbica.',
      'Promove controlo lombopélvico simétrico na gestão da dor lombar e dor na cintura pélvica.'
    ],
    targetAreas: ['Glúteo máximo e médio', 'Isquiotibiais (parte posterior da coxa)', 'Extensores lombares', 'Pavimento pélvico'],
    startingPosition: 'Deitada de barriga para cima num tapete firme apenas em períodos curtos e se estiver confortável, com os joelhos dobrados, pés paralelos à largura da anca e cabeça apoiada numa almofada baixa. Para deitar e levantar, role sempre primeiro para o lado.',
    shortDescription: 'Elevação lenta e simétrica da bacia para ativar os glúteos e dar estabilidade à zona lombar e pélvica.',
    detailedInstructions: [
      'Deite-se primeiro de lado e role suavemente para cima, fletindo os joelhos e apoiando os pés à largura da anca.',
      'Inspire pelo nariz preparando o corpo em posição relaxada.',
      'Ao expirar pela boca, ative suavemente o pavimento pélvico e os glúteos, encostando ligeiramente a zona lombar ao tapete.',
      'Eleve a bacia de forma lenta até formar uma linha confortável entre joelhos, anca e ombros, sem arquear as costas.',
      'Faça uma breve pausa de 1 a 3 segundos mantendo os joelhos alinhados e a respiração fluida.',
      'Inspire enquanto desce vértebra a vértebra; no final, role de lado antes de se sentar.'
    ],
    breathingFocus: 'Inspire antes de subir; expire suavemente durante a elevação da bacia; inspire na descida controlada.',
    commonErrors: [
      'Subir demasiado a bacia, provocando arqueamento excessivo da zona lombar.',
      'Deixar os joelhos abrir para fora durante a subida.',
      'Permanecer deitada de barriga para cima durante vários minutos seguidos após o 1.º trimestre.',
      'Suster a respiração durante o esforço.'
    ],
    executionTips: [
      'Realize em blocos muito curtos (1 a 2 minutos) e passe para posição lateral entre séries.',
      'Entre e saia sempre do tapete rolando de lado.'
    ],
    safetyCaution: 'EVITAR se sentir pernas pesadas ou inchadas, formigueiro, tonturas, náuseas ou falta de ar ao deitar de costas (risco de compressão da veia cava inferior).',
    specificContraindications: [
      'Pernas pesadas e inchadas, formigueiro, tonturas, sensação de desmaio ou náuseas ao deitar de barriga para cima.',
      'Dor aguda lombar, ciática ou púbica durante a elevação.'
    ],
    clinicalUncertaintyNote: 'A evidência sobre exercício em decúbito dorsal na gravidez é de certeza baixa (Mottola et al., 2019), havendo redução transitória do retorno venoso em parte das grávidas; a ACOG e a CSEP/SOGC recomendam evitar posição supina prolongada após o 1.º trimestre e suspender ao menor mal-estar.',
    adaptations: [
      'Apoiar a parte superior das costas numa cunha ou almofadas (~30° de inclinação) para reduzir a pressão sobre a veia cava.',
      'Substituir por extensão suave da anca de pé apoiada numa cadeira ou encostada à parede se não tolerar deitar de costas.'
    ],
    illustrationKey: 'glute_bridge',
    video: { status: 'pending' },
    references: [
      { source: 'ACOG Committee Opinion No. 804 (2020) (PubMed)', url: 'https://pubmed.ncbi.nlm.nih.gov/32217980/' },
      { source: 'Mottola MF et al. (2019) — Supine exercise systematic review (PubMed)', url: 'https://pubmed.ncbi.nlm.nih.gov/30337353/' },
      { source: 'Liddle SD, Pennick V (2015) — Cochrane Back & Pelvic Pain', url: 'https://pubmed.ncbi.nlm.nih.gov/26422811/' }
    ]
  },
  {
    id: 'cat-cow',
    name: 'Mobilização da Coluna em Quatro Apoios (Cat-Cow)',
    tableName: '4 apoios / Cat-cow',
    category: 'Mobilidade',
    durationMinutes: 4,
    suggestedReps: '8 a 10 ciclos lentos',
    suggestedSets: '1 a 2 séries',
    difficultyLevel: 'Muito Suave',
    suitableTrimesters: [1, 2, 3],
    objective: 'Mobilizar suavemente a coluna torácica e lombar e a bacia numa posição de descarga que retira o peso do útero das costas, da sínfise púbica e do pavimento pélvico.',
    benefits: [
      'Reduz a rigidez e o desconforto lombar, dorsal e costal.',
      'Retira temporariamente a carga gravítica do pavimento pélvico, aliviando a sensação de peso vaginal e o desconforto perineal.',
      'Permite mobilização simétrica e segura sem compressão da veia cava.'
    ],
    targetAreas: ['Coluna torácica e lombar', 'Músculos intercostais e paravertebrais', 'Transverso do abdómen', 'Pavimento pélvico'],
    startingPosition: 'Em quatro apoios sobre um tapete confortável, mãos por baixo dos ombros e joelhos à largura da anca diretamente sob as ancas, com a coluna neutra e olhar dirigido para o chão.',
    shortDescription: 'Ondulação suave da coluna em quatro apoios para descomprimir a lombar, abrir as costelas e aliviar pressão pélvica.',
    detailedInstructions: [
      'Distribua o peso de forma equilibrada entre mãos e joelhos, sem deixar a barriga cair para o chão.',
      'Ao expirar pela boca, enrole devagar a bacia para dentro e arredonde a parte média e superior das costas para o teto, soltando o pescoço.',
      'Mantenha o arredondamento confortável durante 2 a 3 segundos, sentindo as costelas e as costas abrir.',
      'Ao inspirar pelo nariz, regresse lentamente à posição neutra ou a uma abertura muito ligeira do peito, sem afundar a zona lombar.',
      'Repita de forma fluida e sincronizada com a respiração, sem dor.'
    ],
    breathingFocus: 'Expire lentamente ao arredondar as costas para cima; inspire pelo nariz ao regressar à posição neutra.',
    commonErrors: [
      'Deixar a barriga e a zona lombar afundarem em hiperextensão na fase de retorno.',
      'Fazer movimentos rápidos ou bruscos sem controlo respiratório.',
      'Afastar demasiado os joelhos quando existe dor na sínfise púbica.'
    ],
    executionTips: [
      'Privilegie o movimento na parte média das costas e regresse apenas até à posição neutra.',
      'Use uma manta dobrada sob os joelhos para maior conforto.'
    ],
    safetyCaution: 'Se sentir dor aguda logo abaixo das costelas (especialmente do lado direito) com cefaleia, visão turva ou inchaço súbito, pare e procure avaliação médica urgente.',
    specificContraindications: [
      'Dor nos punhos ou síndrome do túnel cárpico sem adaptação de apoio.',
      'Dor aguda na sínfise púbica, dor irradiada pela perna ou azia intensa na posição inclinada.'
    ],
    adaptations: [
      'Apoiar os antebraços numa bola de pilates, cadeira firme ou cama para poupar os punhos e reduzir refluxo.',
      'Usar punhos fechados ou apoio em blocos sob as mãos.',
      'Executar de pé com as mãos apoiadas numa mesa ou bancada no 3.º trimestre.'
    ],
    illustrationKey: 'cat_camel',
    video: { status: 'pending' },
    references: [
      { source: 'POGP UK — Fit for Pregnancy', url: 'https://thepogp.co.uk/patient_information/pregnancy_and_early_postnatal/fit_for_pregnancy.aspx' },
      { source: 'NHS UK — Back pain in pregnancy', url: 'https://www.nhs.uk/pregnancy/related-conditions/common-symptoms/back-pain/' },
      { source: 'Davenport MH et al. (2019) — Exercise for lumbopelvic pain in pregnancy (PubMed)', url: 'https://pubmed.ncbi.nlm.nih.gov/30337344/' }
    ]
  },
  {
    id: 'basculacao-pelvica',
    name: 'Basculação Pélvica (Bola de Pilates ou Parede)',
    tableName: 'Basculação pélvica (bola ou parede)',
    category: 'Mobilidade',
    durationMinutes: 4,
    suggestedReps: '10 a 12 basculações lentas',
    suggestedSets: '1 a 2 séries',
    difficultyLevel: 'Muito Suave',
    suitableTrimesters: [1, 2, 3],
    objective: 'Mobilizar suavemente a bacia e a região lombar inferior em posição vertical segura, promovendo alívio de tensão lombar, consciência postural e descarga suave.',
    benefits: [
      'Ajuda a reduzir a dor lombar e a rigidez na parte inferior das costas.',
      'Mobiliza a bacia de forma simétrica sem criar torção na sínfise púbica.',
      'Na bola, distribui suavemente o apoio perineal e ajuda a aliviar desconforto pélvico ligeiro.'
    ],
    targetAreas: ['Articulações lombossagradas e pélvicas', 'Transverso do abdómen', 'Extensores lombares inferiores', 'Pavimento pélvico'],
    startingPosition: 'Sentada no centro de uma bola de pilates anti-rebentamento (ancas ao nível ou ligeiramente acima dos joelhos) com pés firmes no chão, ou de pé encostada a uma parede lisa com os pés 15 a 20 cm à frente e joelhos ligeiramente destrancados.',
    shortDescription: 'Movimento curto e rítmico de enrolar e alinhar a bacia na bola de pilates ou encostada à parede.',
    detailedInstructions: [
      'Adote a posição sentada na bola ou encostada à parede, mantendo a coluna alongada e os ombros soltos.',
      'Inspire suavemente pelo nariz sentindo o peito e as costelas relaxados.',
      'Ao expirar pela boca, enrole suavemente a bacia para trás, encostando a lombar à parede ou rolando ligeiramente a bola para a frente.',
      'Mantenha durante 2 a 3 segundos, sentindo uma ligeira ativação do abdómen inferior e alongamento suave da lombar.',
      'Ao inspirar pelo nariz, regresse devagar à posição neutra sem forçar o arqueamento da lombar.',
      'Repita de forma calma, mantendo a parte superior do tronco estável.'
    ],
    breathingFocus: 'Expire lentamente ao bascular a bacia para trás; inspire pelo nariz ao regressar à posição neutra.',
    commonErrors: [
      'Mexer demasiado os ombros e o tronco superior em vez de isolar o movimento na bacia.',
      'Forçar um arqueamento exagerado da lombar no regresso.',
      'Usar uma bola demasiado baixa ou esvaziada, deixando os joelhos acima das ancas.',
      'Afastar demasiado os joelhos quando existe dor na sínfise púbica.'
    ],
    executionTips: [
      'Comece com movimentos pequenos e lentos sobre piso antiderrapante.',
      'Em caso de sensação de peso vaginal marcada, prefira blocos curtos ou alterne com posições em 4 apoios.'
    ],
    safetyCaution: 'Evite a bola de pilates se sentir tonturas ou desequilíbrio; opte pela parede ou cadeira firme.',
    specificContraindications: [
      'Tonturas, desequilíbrio marcado ou piso escorregadio ao usar a bola.',
      'Dor aguda na sínfise púbica, dor irradiada para a perna ou agravamento da sensação de peso vaginal.'
    ],
    clinicalUncertaintyNote: 'A evidência de ensaios clínicos apoia a basculação pélvica para dor lombar na gravidez (Suputtitada et al., 2002); para sensação de peso vaginal/dor perineal, o uso baseia-se em princípios biomecânicos e consenso de fisioterapia pélvica, exigindo avaliação se os sintomas persistirem.',
    adaptations: [
      'Sentada numa cadeira firme caso não disponha de bola ou sinta insegurança de equilíbrio.',
      'Encostada à parede quando houver maior sensibilidade na sínfise púbica.',
      'Deitada de lado com almofada entre os joelhos se a posição vertical agravar o peso vaginal.'
    ],
    illustrationKey: 'pilates_ball',
    video: { status: 'pending' },
    references: [
      { source: 'Suputtitada A et al. (2002) — Sitting pelvic tilt exercise in pregnancy (PubMed)', url: 'https://pubmed.ncbi.nlm.nih.gov/12188409/' },
      { source: 'Yan CF / Chang YS et al. (2013/2014) — Stability ball in pregnancy (PubMed)', url: 'https://pubmed.ncbi.nlm.nih.gov/23759131/' },
      { source: 'NHS UK — Back pain in pregnancy', url: 'https://www.nhs.uk/pregnancy/related-conditions/common-symptoms/back-pain/' }
    ]
  },
  {
    id: 'mobilizacao-pelvica-4-apoios',
    name: 'Mobilização Pélvica Controlada em 4 Apoios',
    tableName: 'Mobilização pélvica em 4 apoios',
    category: 'Mobilidade',
    durationMinutes: 4,
    suggestedReps: '6 a 10 repetições lentas',
    suggestedSets: '1 a 2 séries',
    difficultyLevel: 'Suave',
    suitableTrimesters: [1, 2, 3],
    objective: 'Promover mobilidade pélvica e lombossagrada localizada em posição de descarga, aliviando a rigidez articular com movimentos pequenos e simétricos.',
    benefits: [
      'Descarrega o peso da barriga das articulações sacroilíacas e da sínfise púbica.',
      'Alivia a rigidez na transição lombopélvica e melhora o controlo motor da bacia sem impacto.'
    ],
    targetAreas: ['Articulações sacroilíacas e sínfise púbica', 'Transverso do abdómen e multífidos', 'Ancas e pavimento pélvico'],
    startingPosition: 'Em quatro apoios sobre tapete confortável, mãos sob os ombros e joelhos paralelos sob as ancas (à largura da anca). Coluna neutra e pescoço alinhado.',
    shortDescription: 'Pequenas basculações e oscilações controladas da bacia em quatro apoios, mantendo os ombros estáveis.',
    detailedInstructions: [
      'Estabilize os ombros e a parte superior das costas, mantendo o olhar entre as mãos.',
      'Ao expirar, enrole apenas a bacia para dentro aproximando ligeiramente o osso púbico do umbigo; ao inspirar, regresse ao neutro (5 repetições).',
      'Depois, mantendo a coluna neutra e joelhos paralelos, inspire enquanto recua a bacia alguns centímetros em direção aos calcanhares.',
      'Expire ao regressar suavemente à posição inicial sobre mãos e joelhos (5 repetições).',
      'Se não tiver sensibilidade púbica, pode concluir com 3 círculos muito pequenos e lentos para cada lado.'
    ],
    breathingFocus: 'Expire ao bascular para dentro e ao voltar à frente; inspire ao regressar ao neutro ou ao recuar suavemente a bacia.',
    commonErrors: [
      'Deixar a zona lombar afundar ao regressar à frente.',
      'Abrir demasiado os joelhos ou fazer oscilações laterais amplas quando há dor na sínfise púbica.',
      'Mexer os ombros e o pescoço em vez de focar o movimento na bacia.'
    ],
    executionTips: [
      'Privilegie amplitudes pequenas, lentas e simétricas.',
      'Com dor na sínfise púbica, mantenha os joelhos paralelos e evite círculos amplos.'
    ],
    safetyCaution: 'Interrompa se surgir dor aguda na sínfise púbica, dor ciática a irradiar pela perna ou tonturas.',
    specificContraindications: [
      'Dor nos punhos sem apoio adaptado em antebraços.',
      'Dor aguda na sínfise púbica ou irradiação nervosa para os membros inferiores.'
    ],
    clinicalUncertaintyNote: 'A resposta na dor da cintura pélvica varia conforme o padrão (anterior vs. posterior); oscilações ou círculos assimétricos podem irritar casos de instabilidade púbica e devem ser mantidos em amplitude mínima ou omitidos.',
    adaptations: [
      'Apoiar os antebraços numa bola de pilates, sofá ou cadeira firme para proteger os punhos e reduzir refluxo.',
      'Colocar uma almofada dobrada sob os joelhos.',
      'Executar apenas a basculação pélvica isolada sem recuar nem fazer círculos em dias de maior sensibilidade.'
    ],
    illustrationKey: 'cat_camel',
    video: { status: 'pending' },
    references: [
      { source: 'POGP UK — Pregnancy-related Pelvic Girdle Pain', url: 'https://thepogp.co.uk/patient_information/pregnancy_and_early_postnatal/pregnancy_related_pelvic_girdle_pain.aspx' },
      { source: 'Liddle SD, Pennick V (2015) — Cochrane Back & Pelvic Pain', url: 'https://pubmed.ncbi.nlm.nih.gov/26422811/' },
      { source: 'Davenport MH et al. (2019) — Br J Sports Med', url: 'https://pubmed.ncbi.nlm.nih.gov/30337344/' }
    ]
  },
  {
    id: 'alongamento-piriforme-adaptado',
    name: 'Alongamento Adaptado do Piriforme (Sentado em "Figura 4")',
    tableName: 'Alongamento do piriforme adaptado',
    category: 'Mobilidade',
    durationMinutes: 4,
    suggestedReps: 'Manter 20 a 30 segundos por lado',
    suggestedSets: '2 séries por lado',
    difficultyLevel: 'Suave',
    suitableTrimesters: [1, 2, 3],
    objective: 'Aliviar a tensão muscular profunda da nádega (músculo piriforme e rotadores da anca) em posição sentada segura, reduzindo o desconforto lombar e sintomas ciáticos de origem muscular.',
    benefits: [
      'Diminui a tensão dos rotadores profundos da anca sobrecarregados pela postura da gravidez.',
      'Pode aliviar dor glútea profunda e desconforto tipo ciática junto ao nervo ciático.',
      'A adaptação sentada evita deitar de costas e permite dosear a intensidade com precisão.'
    ],
    targetAreas: ['Músculo piriforme', 'Rotadores externos profundos da anca', 'Glúteo máximo e médio'],
    startingPosition: 'Sentada na metade anterior de uma cadeira firme e estável (sem rodas), com os dois pés bem apoiados no chão, coluna direita e ombros relaxados.',
    shortDescription: 'Alongamento profundo suave da nádega realizado sentada numa cadeira, sem comprimir a barriga nem deitar de costas.',
    detailedInstructions: [
      'Sente-se direita na cadeira com o peso distribuído pelas duas nádegas.',
      'Eleve uma perna e apoie o tornozelo sobre a coxa oposta logo acima do joelho, formando um "4" (mantenha o pé de cima ligeiramente fletido).',
      'Deixe o joelho da perna cruzada relaxar suavemente para o lado, sem o empurrar com a mão.',
      'Se não sentir alongamento na nádega, incline o tronco muito ligeiramente para a frente a partir das ancas mantendo as costas direitas e espaço para a barriga.',
      'Pare ao sentir estiramento suave na nádega e mantenha 20 a 30 segundos respirando calmamente.',
      'Desfaça devagar a posição e repita do outro lado.'
    ],
    breathingFocus: 'Respiração lenta e contínua (inspire pelo nariz e expire longamente pela boca), relaxando a nádega em cada expiração.',
    commonErrors: [
      'Curvar a zona lombar para avançar mais em vez de manter as costas direitas.',
      'Empurrar o joelho elevado para baixo com a mão ou fazer balanços.',
      'Insistir no alongamento quando surge choque, formigueiro ou dor a descer pela perna.'
    ],
    executionTips: [
      'Procure apenas um estiramento muscular suave (3 a 4 em 10), nunca dor articular ou neural.',
      'Na gravidez, a maior laxidão ligamentar exige alongamentos suaves e sem forçar.'
    ],
    safetyCaution: 'Pare imediatamente se surgir dor na sínfise púbica, choque elétrico ou formigueiro a descer pela perna. Perda de força na perna, dormência na zona genital/nádegas ou alteração súbita da bexiga/intestino exigem urgência médica.',
    specificContraindications: [
      'Dor aguda na sínfise púbica ou virilha (posição assimétrica de abertura da anca).',
      'Reprodução ou agravamento de dor elétrica, formigueiro ou dormência irradiada pela perna.'
    ],
    clinicalUncertaintyNote: 'A dor tipo ciática na gravidez resulta frequentemente de dor sacroilíaca (PGP) ou irritação lombar e não apenas do piriforme; há pouca evidência de ensaios isolados na gravidez, pelo que se agravar sintomas deve ser substituído por avaliação fisioterapêutica.',
    adaptations: [
      'Apoiar o tornozelo num banco baixo à frente em vez de cruzar sobre o joelho no 3.º trimestre ou em casos de rigidez marcada.',
      'Se houver dor simultânea na sínfise púbica, substituir por libertação suave glútea contra a parede ou mobilização simétrica em 4 apoios.'
    ],
    illustrationKey: 'chest_stretch',
    video: { status: 'pending' },
    references: [
      { source: 'Hicks BL et al. — Piriformis Syndrome (StatPearls / PubMed)', url: 'https://pubmed.ncbi.nlm.nih.gov/28846222/' },
      { source: 'NHS UK — Back pain in pregnancy', url: 'https://www.nhs.uk/pregnancy/related-conditions/common-symptoms/back-pain/' },
      { source: 'RCOG — Pelvic girdle pain and pregnancy', url: 'https://www.rcog.org.uk/for-the-public/browse-our-patient-information/pelvic-girdle-pain-and-pregnancy/' }
    ]
  },
  {
    id: 'circulos-na-bola',
    name: 'Círculos Pélvicos Sentada na Bola de Pilates',
    tableName: 'Círculos na bola',
    category: 'Mobilidade',
    durationMinutes: 4,
    suggestedReps: '8 a 10 círculos lentos para cada lado',
    suggestedSets: '1 a 2 séries',
    difficultyLevel: 'Muito Suave',
    suitableTrimesters: [1, 2, 3],
    objective: 'Promover a mobilidade rítmica e suave da coluna lombar e da bacia na bola suíça, reduzindo a rigidez lombar e a tensão na região glútea.',
    benefits: [
      'Ajuda a aliviar a dor lombar relacionada com a gravidez e a sua interferência nas tarefas diárias.',
      'Estimula a ativação postural suave dos estabilizadores profundos do tronco sem impacto articular.',
      'Contribui para relaxar a musculatura lombar e glútea através de movimento fluido.'
    ],
    targetAreas: ['Coluna lombar e articulações sacroilíacas', 'Transverso do abdómen e multífidos', 'Glúteos e pavimento pélvico'],
    startingPosition: 'Sentada no centro de uma bola de pilates anti-rebentamento sobre piso antiderrapante (junto a uma parede ou cadeira se precisar de apoio), pés bem assentes e ancas ao nível ou ligeiramente acima dos joelhos.',
    shortDescription: 'Círculos lentos e fluidos com a bacia sentada na bola de pilates para aliviar tensão lombar e soltar a zona glútea.',
    detailedInstructions: [
      'Encontre uma posição equilibrada na bola com o peso distribuído pelos dois ossos das nádegas e mãos apoiadas nas coxas ou cintura.',
      'Mantendo os ombros e o peito estáveis, inicie um movimento lento desenhando pequenos círculos na bola com a bacia.',
      'Desloque a bacia suavemente para a frente, para um lado, para trás (arredondando ligeiramente a lombar) e para o outro lado.',
      'Mantenha a amplitude confortável e totalmente livre de dor ou irradiação para a perna.',
      'Complete 8 a 10 voltas lentas, pare no centro e inverta o sentido.'
    ],
    breathingFocus: 'Respiração calma e contínua pelo nariz e boca; pode inspirar em metade do círculo e expirar na outra metade sem suster o ar.',
    commonErrors: [
      'Usar uma bola demasiado baixa ou pouco cheia, deixando os joelhos acima das ancas.',
      'Fazer círculos demasiado amplos, rápidos ou com ressaltos.',
      'Mexer os ombros e o peito em vez de mobilizar suavemente a bacia.'
    ],
    executionTips: [
      'Use calçado ou meias antiderrapantes em chão liso e tenha um ponto de apoio próximo.',
      'Comece com círculos pequenos e aumente apenas se for totalmente confortável.'
    ],
    safetyCaution: 'Pare de imediato se surgir dor irradiada pela perna, formigueiro, dormência ou fraqueza muscular. Perda de sensibilidade na zona genital ou controlo da bexiga/intestino requer urgência médica.',
    specificContraindications: [
      'Agravamento de dor ciática irradiada, formigueiro ou perda de força na perna.',
      'Tonturas acentuadas, desequilíbrio ou dor intensa na sínfise púbica.'
    ],
    clinicalUncertaintyNote: 'Ensaios clínicos (Yan et al., 2014; Cochrane 2015) suportam programas com bola suíça na dor lombar gestacional, mas há pouca evidência isolada específica para radiculopatia ciática verdadeira; a resposta deve ser avaliada individualmente.',
    adaptations: [
      'Limitar o movimento a basculação anterior/posterior se houver sensibilidade púbica ou instabilidade.',
      'Apoiar as mãos numa cadeira firme à frente ou encostar suavemente as costas à parede.',
      'Substituir por mobilização em 4 apoios se ficar sentada agravar a dor ciática.'
    ],
    illustrationKey: 'pilates_ball',
    video: { status: 'pending' },
    references: [
      { source: 'Yan CF et al. (2014) — Stability ball exercise programme in pregnancy (PubMed)', url: 'https://pubmed.ncbi.nlm.nih.gov/23759131/' },
      { source: 'Liddle SD, Pennick V (2015) — Cochrane Back & Pelvic Pain', url: 'https://pubmed.ncbi.nlm.nih.gov/26422811/' },
      { source: 'POGP UK — Fit for Pregnancy', url: 'https://thepogp.co.uk/Resources/121/fit_for_pregnancy' }
    ]
  },
  {
    id: 'respiracao-costal-lateral',
    name: 'Respiração Costal Lateral (Expansão Torácica)',
    tableName: 'Respiração costal lateral',
    category: 'Respiração',
    durationMinutes: 3,
    suggestedReps: '5 a 8 ciclos respiratórios lentos',
    suggestedSets: '1 a 2 séries',
    difficultyLevel: 'Muito Suave',
    suitableTrimesters: [1, 2, 3],
    objective: 'Facilitar a expansão lateral suave das costelas inferiores para otimizar a mecânica respiratória perante a subida do diafragma e aliviar a rigidez costal.',
    benefits: [
      'Acompanha a adaptação fisiológica da caixa torácica na gravidez para preservar o conforto respiratório.',
      'Reduz a respiração alta e tensa nos ombros e pescoço, aliviando a tensão dos músculos intercostais.',
      'Favorece a coordenação funcional entre o diafragma e o pavimento pélvico.'
    ],
    targetAreas: ['Diafragma respiratório', 'Músculos intercostais', 'Articulações costovertebrais inferiores', 'Transverso do abdómen'],
    startingPosition: 'Sentada confortavelmente numa cadeira com apoio lombar e pés no chão, coluna alongada, ombros descontraídos e palmas das mãos pousadas suavemente nas laterais das costelas inferiores.',
    shortDescription: 'Respiração nasal calma direcionada para a abertura lateral das costelas inferiores, sem elevar os ombros.',
    detailedInstructions: [
      'Solte o ar suavemente para descontrair os ombros, o maxilar e a barriga.',
      'Inspire devagar pelo nariz durante 3 a 4 segundos, imaginando que o ar preenche a zona sob as suas mãos e abre as costelas inferiores para os lados.',
      'Confirme que os ombros e a parte superior do peito permanecem relaxados e não sobem.',
      'Expire calmamente pela boca ou nariz durante 4 a 6 segundos, deixando as costelas recolher suavemente para dentro.',
      'Faça uma breve pausa confortável antes do ciclo seguinte, sem forçar o volume de ar.'
    ],
    breathingFocus: 'Inspiração nasal lenta (3 a 4 s) com abertura lateral das costelas; expiração calma e prolongada (4 a 6 s).',
    commonErrors: [
      'Elevar os ombros e o peito em vez de expandir as costelas inferiores lateralmente.',
      'Respirar demasiado depressa ou fundo em excesso, provocando tonturas (hiperventilação).',
      'Encolher a barriga com rigidez ou fazer força para baixo contra o pavimento pélvico.'
    ],
    executionTips: [
      'Use roupa e sutiã confortáveis que não apertem a base das costelas.',
      'Faça pausas breves entre séries se sentir qualquer leveza na cabeça.'
    ],
    safetyCaution: 'Dor persistente ou intensa logo abaixo das costelas direitas (sobretudo após as 20 semanas ou com dor de cabeça forte, visão turva, náuseas ou inchaço súbito) exige avaliação médica urgente para despiste de pré-eclâmpsia.',
    specificContraindications: [
      'Dor sob as costelas direitas ou dor torácica aguda/opressiva de causa não esclarecida.',
      'Falta de ar súbita, palpitações intensas ou crise asmática não controlada.'
    ],
    clinicalUncertaintyNote: 'Embora a mecânica da expansão costal lateral na gravidez esteja bem documentada (LoMauro & Aliverti, 2015), não existem ensaios clínicos randomizados isolados para a dor costal gestacional; o uso assenta em fisiologia respiratória e prática clínica.',
    adaptations: [
      'Deitada sobre o lado esquerdo com almofadas entre os joelhos e sob a barriga para expandir sobretudo o lado superior das costelas.',
      'Colocar um lenço suave à volta das costelas inferiores como guia tátil se os ombros cansarem.',
      'Sentada na bola de pilates com a coluna erguida para criar mais espaço entre a barriga e as costelas.'
    ],
    illustrationKey: 'breathing',
    video: { status: 'pending' },
    references: [
      { source: 'LoMauro A, Aliverti A (2015) — Respiratory physiology of pregnancy (PubMed)', url: 'https://pubmed.ncbi.nlm.nih.gov/27066123/' },
      { source: 'Talasz H et al. (2011) — Diaphragm and pelvic floor movement (PubMed)', url: 'https://pubmed.ncbi.nlm.nih.gov/20809211/' },
      { source: 'RCOG — Physical activity and pregnancy', url: 'https://www.rcog.org.uk/for-the-public/browse-all-patient-information-leaflets/physical-activity-and-pregnancy/' }
    ]
  },
  {
    id: 'rotacao-toracica-sentada',
    name: 'Rotação Torácica Sentada',
    tableName: 'Rotação torácica sentada',
    category: 'Mobilidade',
    durationMinutes: 3,
    suggestedReps: '6 a 8 rotações lentas para cada lado',
    suggestedSets: '1 a 2 séries',
    difficultyLevel: 'Muito Suave',
    suitableTrimesters: [1, 2, 3],
    objective: 'Restaurar a mobilidade suave em rotação da coluna dorsal e das articulações costais, mantendo a bacia imóvel e protegida.',
    benefits: [
      'Alivia a rigidez da parte média das costas e dos músculos intercostais causada pelas alterações posturais da gravidez.',
      'Mobiliza a caixa torácica sem deitar de costas nem comprimir o abdómen.',
      'Reduz compensações na zona lombar ao rodar o tronco nas tarefas diárias.'
    ],
    targetAreas: ['Coluna torácica e articulações costovertebrais', 'Rotadores torácicos e multífidos', 'Músculos intercostais e cintura escapular'],
    startingPosition: 'Sentada numa cadeira firme com os pés apoiados no chão à largura das ancas, peso simétrico nas nádegas, coluna alongada e mãos cruzadas suavemente sobre os ombros opostos.',
    shortDescription: 'Rotação lenta e controlada da parte superior das costas mantendo os joelhos e a bacia apontados para a frente.',
    detailedInstructions: [
      'Inspire suavemente no centro, alongando ligeiramente o topo da cabeça para cima.',
      'Ao expirar devagar, rode suavemente o peito e os ombros para um lado, acompanhando com o olhar de forma natural.',
      'Mantenha os joelhos e a bacia parados e alinhados para a frente, concentrando o movimento no meio das costas.',
      'Pare assim que sentir uma mobilização confortável, sem forçar o final do movimento nem comprimir a barriga.',
      'Inspire para voltar ao centro e repita para o lado contrário.'
    ],
    breathingFocus: 'Inspire no centro para alongar a coluna; expire suavemente durante a rotação; inspire ao regressar ao centro.',
    commonErrors: [
      'Rodar a bacia e deslocar os joelhos juntamente com o tronco.',
      'Puxar pelas costas da cadeira para forçar a rotação.',
      'Deixar a coluna encolher ou curvar para a frente durante a rotação.'
    ],
    executionTips: [
      'Mantenha amplitude pequena a moderada e evite movimentos bruscos devido à maior laxidão ligamentar da gravidez.'
    ],
    safetyCaution: 'Não utilize este exercício para dor intensa ou súbita sob as costelas direitas (despiste urgente de pré-eclâmpsia) nem force se houver dor ou abaulamento na linha média abdominal.',
    specificContraindications: [
      'Dor costal/torácica aguda ou suspeita de pré-eclâmpsia ou causa cardiorrespiratória.',
      'Dor aguda nas costelas, na sínfise púbica ou na linha média abdominal (diástase sintomática).'
    ],
    clinicalUncertaintyNote: 'A indicação baseia-se em princípios biomecânicos e guias clínicos de fisioterapia obstétrica (POGP/NHS), sem ensaios clínicos randomizados isolados para dor dorsal gestacional.',
    adaptations: [
      'Deitada de lado com joelhos fletidos e almofada entre os joelhos, abrindo o braço de cima em arco ("livro aberto").',
      'Manter as mãos na cintura ou braços relaxados se houver desconforto nos ombros.',
      'Colocar uma almofada firme entre os joelhos para estabilizar a bacia caso exista dor pélvica.'
    ],
    illustrationKey: 'chest_stretch',
    video: { status: 'pending' },
    references: [
      { source: 'POGP UK — Fit for Pregnancy', url: 'https://thepogp.co.uk/Resources/121/fit_for_pregnancy' },
      { source: 'NHS UK — Exercising in pregnancy', url: 'https://www.nhs.uk/pregnancy/keeping-well/exercise/' },
      { source: 'ACOG Committee Opinion No. 804 (2020) (PubMed)', url: 'https://pubmed.ncbi.nlm.nih.gov/32217980/' }
    ]
  },
  {
    id: 'alongamento-lateral-tronco',
    name: 'Alongamento Lateral do Tronco Sentada',
    tableName: 'Alongamento lateral do tronco',
    category: 'Mobilidade',
    durationMinutes: 3,
    suggestedReps: '3 a 5 inclinações por lado (10 a 15 s)',
    suggestedSets: '1 a 2 séries',
    difficultyLevel: 'Muito Suave',
    suitableTrimesters: [1, 2, 3],
    objective: 'Alongar suavemente os músculos laterais do tronco e abrir os espaços intercostais para criar espaço entre a bacia e as costelas inferiores.',
    benefits: [
      'Ajuda a aliviar a sensação de aperto entre as costelas inferiores e o útero em crescimento.',
      'Complementa a expansão costal respiratória e reduz a rigidez lateral das costas.'
    ],
    targetAreas: ['Músculos intercostais', 'Grande dorsal', 'Quadrado lombar', 'Oblíquos abdominais'],
    startingPosition: 'Sentada numa cadeira firme ou bola estável com os pés apoiados no chão, nádegas bem assentes e uma mão apoiada no assento ou na coxa para estabilidade.',
    shortDescription: 'Inclinação lateral suave do tronco sentada para abrir as costelas e aliviar a sensação de aperto costal.',
    detailedInstructions: [
      'Com a coluna erguida, inspire e eleve lentamente um braço para cima (ou coloque a mão atrás da cabeça ou no ombro).',
      'Mantendo as duas nádegas apoiadas no assento, expire suavemente e incline o tronco ligeiramente para o lado oposto em arco longo.',
      'Pare ao sentir um alongamento agradável nas costelas laterais, sem dobrar nem comprimir o outro lado.',
      'Mantenha por 2 a 3 respirações calmas, enviando o ar suavemente para as costelas abertas.',
      'Inspire para voltar ao centro, baixe o braço e repita do outro lado.'
    ],
    breathingFocus: 'Inspire para crescer; expire ao inclinar; faça 2 a 3 respirações calmas direcionadas para a lateral das costelas abertas.',
    commonErrors: [
      'Levantar a nádega do lado que está a alongar.',
      'Rodar o tronco para a frente ou subir o ombro em direção à orelha.',
      'Inclinar em excesso até comprimir o lado contrário da barriga.'
    ],
    executionTips: [
      'Procure sensação de espaço e alongamento ligeiro, nunca estiramento máximo.'
    ],
    safetyCaution: 'Procure avaliação médica urgente se tiver dor persistente logo abaixo das costelas direitas, sobretudo após as 20 semanas ou com dor de cabeça, visão turva ou inchaço súbito.',
    specificContraindications: [
      'Dor sob as costelas direitas sugestiva de pré-eclâmpsia/síndrome HELLP.',
      'Dor aguda no ombro ao elevar o braço (usar mão no ombro/cintura), tonturas ou dor aguda no ligamento redondo.'
    ],
    clinicalUncertaintyNote: 'Não existem ensaios clínicos randomizados isolados sobre alongamento lateral para dor costal gestacional; a recomendação assenta em prática clínica de fisioterapia obstétrica e biomecânica torácica.',
    adaptations: [
      'Colocar a mão no próprio ombro ou nas costelas em vez de esticar o braço acima da cabeça.',
      'Apoiar o antebraço lateralmente numa mesa estável para reduzir carga postural no 3.º trimestre.'
    ],
    illustrationKey: 'chest_stretch',
    video: { status: 'pending' },
    references: [
      { source: 'POGP UK — Fit for Pregnancy', url: 'https://thepogp.co.uk/Resources/121/fit_for_pregnancy' },
      { source: 'LoMauro A, Aliverti A (2015) — Respiratory physiology of pregnancy (PubMed)', url: 'https://pubmed.ncbi.nlm.nih.gov/27066123/' },
      { source: 'NHS UK — Exercising in pregnancy', url: 'https://www.nhs.uk/pregnancy/keeping-well/exercise/' }
    ]
  },
  {
    id: 'ball-shoulder-stretch',
    name: 'Alongamento de Ombros e Coluna Torácica com Bola (Ball Shoulder Stretch)',
    tableName: 'Ball shoulder stretch',
    category: 'Mobilidade',
    durationMinutes: 3,
    suggestedReps: '2 a 3 repetições (manter 15 a 30 s)',
    suggestedSets: '1 série',
    difficultyLevel: 'Suave',
    suitableTrimesters: [1, 2, 3],
    objective: 'Promover a extensão suave da coluna torácica e alongar os músculos anteriores do ombro e laterais das costas, contrariando a postura encurvada da gravidez.',
    benefits: [
      'Alivia o enrolamento anterior dos ombros e a rigidez dorsal associada ao aumento do peso mamário.',
      'Cria espaço na zona anterior do tórax, facilitando uma respiração mais livre sem comprimir a barriga.'
    ],
    targetAreas: ['Peitoral maior e menor', 'Grande dorsal', 'Coluna torácica e cintura escapular', 'Músculos intercostais'],
    startingPosition: 'Ajoelhada sobre um tapete ou almofada macia com os joelhos afastados para acomodar a barriga, com uma bola de pilates anti-rebentamento à frente e as mãos ou antebraços apoiados sobre a bola.',
    shortDescription: 'Extensão suave da parte superior das costas com os braços apoiados na bola de pilates para abrir o peito e aliviar rigidez dorsal.',
    detailedInstructions: [
      'Apoie as mãos ou os antebraços no topo da bola com a coluna longa e as ancas alinhadas sobre os joelhos.',
      'Inspire suavemente para preparar o movimento.',
      'Ao expirar, role lentamente a bola para a frente e deixe o peito e as axilas descerem de forma confortável em direção ao tapete.',
      'Mantenha a cabeça alinhada entre os braços e evite arquear em excesso a parte baixa das costas.',
      'Sustente durante 3 a 5 respirações calmas e role a bola devagar de volta até regressar à posição inicial.'
    ],
    breathingFocus: 'Inspire antes de rolar; expire suavemente ao baixar o peito; respire de forma profunda para as costelas durante a pausa.',
    commonErrors: [
      'Deixar a zona lombar afundar em excesso em vez de focar a abertura no meio das costas e peito.',
      'Forçar os ombros para baixo até sentir pinçamento na articulação.',
      'Baixar demasiado a cabeça quando existe azia/refluxo ou tonturas.'
    ],
    executionTips: [
      'Use superfície antiderrapante e levante-se devagar no final para evitar tonturas posturais.'
    ],
    safetyCaution: 'Evite baixar a cabeça abaixo do nível da bacia se tiver azia marcada ou tonturas; em dor costal direita intensa, procure avaliação médica antes de exercitar.',
    specificContraindications: [
      'Refluxo gastroesofágico acentuado ou tonturas na inclinação anterior baixa.',
      'Dor aguda ou instabilidade no ombro, dor intensa nos joelhos ou dor púbica ao afastar os joelhos.'
    ],
    clinicalUncertaintyNote: 'Amplamente utilizado na prática clínica obstétrica (POGP/NHS), embora não existam ensaios clínicos randomizados isolados especificamente para este alongamento na gravidez.',
    adaptations: [
      'Versão em pé com mãos apoiadas numa bancada, mesa firme ou parede para evitar baixar a cabeça e poupar os joelhos.',
      'Apoiar os antebraços na bola com os cotovelos dobrados para reduzir tensão nos ombros e punhos.',
      'Usar o assento de uma cadeira estável ou sofá em vez da bola se preferir maior estabilidade.'
    ],
    illustrationKey: 'pilates_ball',
    video: { status: 'pending' },
    references: [
      { source: 'POGP UK — Fit for Pregnancy', url: 'https://thepogp.co.uk/Resources/121/fit_for_pregnancy' },
      { source: 'CSEP / SOGC (2019) — Canadian Guideline for Physical Activity throughout Pregnancy', url: 'https://csepguidelines.ca/guidelines/pregnancy/' },
      { source: 'RCOG — Physical activity and pregnancy', url: 'https://www.rcog.org.uk/for-the-public/browse-all-patient-information-leaflets/physical-activity-and-pregnancy/' }
    ]
  },
  {
    id: '4-apoios-almofadas-respiracao',
    name: '4 Apoios com Almofadas no Tronco e Respiração',
    tableName: '4 apoios com almofadas no tronco e respiração',
    category: 'Respiração',
    durationMinutes: 4,
    suggestedReps: '8 a 12 ciclos respiratórios lentos',
    suggestedSets: '1 a 2 períodos de descanso',
    difficultyLevel: 'Muito Suave',
    suitableTrimesters: [1, 2, 3],
    objective: 'Retirar o peso do útero da veia cava inferior e do pavimento pélvico em posição inclinada suportada, promovendo retorno venoso e relaxamento perineal através da respiração.',
    benefits: [
      'Alivia a compressão da veia cava inferior comparativamente ao decúbito dorsal, reduzindo tonturas e favorecendo a circulação.',
      'Inverte a carga gravitacional sobre o períneo, aliviando a sensação de peso vaginal e o desconforto perineal.',
      'Facilita a coordenação respiratória diafragma-pavimento pélvico em descarga.'
    ],
    targetAreas: ['Diafragma e caixa torácica', 'Pavimento pélvico e períneo em descarga', 'Coluna lombar em repouso postural'],
    startingPosition: 'Ajoelhada sobre um tapete macio com os joelhos afastados para dar espaço livre à barriga, inclinando o peito, os antebraços e a cabeça (virada para o lado) sobre uma pilha firme de almofadas ou uma bola apoiada no sofá, sem comprimir a barriga.',
    shortDescription: 'Posição de repouso e descarga em quatro apoios apoiada em almofadas com respiração diafragmática calma.',
    detailedInstructions: [
      'Ajuste a altura das almofadas até o peito e os braços ficarem totalmente apoiados sem esforço nos ombros ou punhos.',
      'Confirme que a barriga fica livre e solta entre os joelhos, sem pressão contra as coxas ou almofadas.',
      'Inspire lenta e suavemente pelo nariz, expandindo as costelas para os lados e deixando o pavimento pélvico amolecer por completo.',
      'Expire devagar pela boca, soltando qualquer tensão dos ombros, maxilar, glúteos e períneo.',
      'Permaneça durante 8 a 12 ciclos respiratórios calmos e levante-se devagar passando primeiro por sentada.'
    ],
    breathingFocus: 'Inspiração nasal calma (3 a 4 s) com relaxamento consciente do pavimento pélvico; expiração longa pela boca (4 a 6 s).',
    commonErrors: [
      'Usar almofadas demasiado baixas quando existe azia/refluxo ou tonturas.',
      'Comprimir a barriga por não afastar o suficiente os joelhos.',
      'Fazer força para empurrar para baixo na inspiração em vez de apenas relaxar.',
      'Levantar-se depressa no final da sessão.'
    ],
    executionTips: [
      'Excelente pausa de descanso a meio ou no fim do dia antes de a sensação de peso pélvico aumentar.',
      'Ao terminar, sente-se alguns segundos antes de ficar de pé.'
    ],
    safetyCaution: 'Pressão pélvica acompanhada de contrações regulares, perda de líquido, hemorragia, inchaço súbito numa perna ou tontura persistente exige avaliação médica imediata.',
    specificContraindications: [
      'Refluxo gastroesofágico intenso com tronco baixo (usar apoio alto no sofá ou cama).',
      'Dor aguda nos joelhos ou dor na sínfise púbica ao afastar os joelhos.'
    ],
    clinicalUncertaintyNote: 'Na incontinência urinária, a evidência forte (Cochrane, Woodley et al., 2020) apoia o treino estruturado do pavimento pélvico; esta posição é um complemento de descarga e controlo da pressão intra-abdominal e não substitui avaliação especializada se o peso pélvico persistir.',
    adaptations: [
      'Deitada sobre o lado esquerdo com almofada entre joelhos e tornozelos e sob a barriga (posição de eleição para descomprimir a veia cava).',
      'Apoiar os antebraços e o peito sobre o assento do sofá ou cama para manter o peito mais alto em caso de azia.',
      'Sentada ligeiramente inclinada para a frente com os antebraços apoiados numa mesa com almofadas se não puder ajoelhar-se.'
    ],
    illustrationKey: 'cat_camel',
    video: { status: 'pending' },
    references: [
      { source: 'StatPearls / NCBI — Supine Hypotensive Syndrome', url: 'https://www.ncbi.nlm.nih.gov/books/NBK430759/' },
      { source: 'Woodley SJ et al. (2020) — Cochrane Pelvic Floor Muscle Training', url: 'https://pubmed.ncbi.nlm.nih.gov/32378735/' },
      { source: 'POGP UK — Fit for Pregnancy', url: 'https://thepogp.co.uk/Resources/121/fit_for_pregnancy' }
    ]
  },
  {
    id: 'flexao-plantar-dorsiflexao-sentada',
    name: 'Flexão Plantar e Dorsiflexão Sentada (Bomba Tibiotársica)',
    tableName: 'Flexão plantar e dorsiflexão sentada',
    category: 'Postura',
    durationMinutes: 3,
    suggestedReps: '20 a 30 repetições ritmadas',
    suggestedSets: '1 a 2 séries',
    difficultyLevel: 'Muito Suave',
    suitableTrimesters: [1, 2, 3],
    objective: 'Ativar a bomba muscular da barriga da perna para impulsionar o retorno venoso e aliviar pernas pesadas, inchaço fisiológico e estase circulatória em posição segura.',
    benefits: [
      'Aumenta a velocidade do fluxo venoso nos membros inferiores, ajudando a aliviar pernas pesadas e inchaço fisiológico.',
      'Reduz a estase sanguínea em períodos prolongados sentada e ajuda a prevenir cãibras nos gémeos.',
      'Mantém a circulação ativa em posição sentada segura quando há tonturas ou náuseas ao deitar de costas.'
    ],
    targetAreas: ['Gémeos (gastrocnémio e sóleo)', 'Tibial anterior', 'Articulação do tornozelo', 'Sistema venoso dos membros inferiores'],
    startingPosition: 'Sentada numa cadeira estável com apoio lombar e pernas descruzadas, com os pés livres ou as pernas ligeiramente apoiadas numa almofada/banco baixo sem comprimir a parte de trás dos joelhos.',
    shortDescription: 'Movimento alternado dos pés para cima e para baixo sentada para estimular a circulação e aliviar pernas pesadas.',
    detailedInstructions: [
      'Sente-se direita e apoiada, com as pernas descruzadas e os ombros relaxados.',
      'Puxe a ponta dos pés para cima em direção às canelas, sentindo um alongamento suave na parte de trás das pernas.',
      'Mantenha durante 1 a 2 segundos sem forçar até causar cãibra.',
      'De seguida, estique suavemente a ponta dos pés para a frente e para baixo, como se carregasse num pedal.',
      'Alterne os dois movimentos de forma fluida e controlada.'
    ],
    breathingFocus: 'Respiração calma e contínua durante todo o exercício, sem nunca suster o ar.',
    commonErrors: [
      'Fazer movimentos demasiado curtos e apressados sem amplitude confortável.',
      'Cruzar as pernas ou apoiar o rebordo rígido da cadeira diretamente atrás dos joelhos.',
      'Esticar demasiado o pé com tensão excessiva, desencadeando cãibra nos gémeos.'
    ],
    executionTips: [
      'Repita várias vezes ao dia após estar sentada ou antes de se levantar.',
      'Se tem tonturas ao deitar de costas, evite o decúbito dorsal e use este exercício como complemento sentado.'
    ],
    safetyCaution: 'Inchaço súbito numa só perna com dor, calor ou vermelhidão (suspeita de trombose) ou inchaço súbito do rosto e mãos com dor de cabeça/visão turva (pré-eclâmpsia) requerem urgência médica.',
    specificContraindications: [
      'Suspeita de trombose venosa profunda (inchaço unilateral, dor na barriga da perna, vermelhidão ou calor local).',
      'Sinais de pré-eclâmpsia ou formigueiro progressivo com perda de força.'
    ],
    clinicalUncertaintyNote: 'A revisão Cochrane (Smyth et al., 2015) refere evidência limitada de ensaios isolados na redução objetiva do volume do edema gestacional, mas estudos hemodinâmicos comprovam aumento do retorno venoso e o NHS/POGP recomendam-no como autocuidado seguro.',
    adaptations: [
      'Realizar semi-reclinada com as pernas apoiadas em almofadas e joelhos ligeiramente dobrados.',
      'Manter os calcanhares no chão e alternar elevar as pontas dos pés e depois os calcanhares.',
      'Fazer deitada sobre o lado esquerdo com almofada entre os joelhos.'
    ],
    illustrationKey: 'walking',
    video: { status: 'pending' },
    references: [
      { source: 'NHS UK — Swollen ankles, feet and fingers in pregnancy', url: 'https://www.nhs.uk/pregnancy/related-conditions/common-symptoms/swollen-ankles-feet-and-fingers/' },
      { source: 'Smyth RMD et al. (2015) — Cochrane Varicose veins & leg oedema (PubMed)', url: 'https://pubmed.ncbi.nlm.nih.gov/26477632/' },
      { source: 'PubMed (2022) — Calf muscle exercise and lower extremity venous hemodynamics', url: 'https://pubmed.ncbi.nlm.nih.gov/35348406/' }
    ]
  },
  {
    id: 'circulos-tornozelos-sentada',
    name: 'Círculos com os Tornozelos Sentada',
    tableName: 'Círculos com os tornozelos sentada',
    category: 'Postura',
    durationMinutes: 3,
    suggestedReps: '8 a 10 círculos em cada sentido, por pé',
    suggestedSets: '1 a 2 séries',
    difficultyLevel: 'Muito Suave',
    suitableTrimesters: [1, 2, 3],
    objective: 'Mobilizar o tornozelo em todas as direções para ativar a musculatura da perna e do pé, estimulando o retorno venoso e aliviando a rigidez e o peso nas pernas.',
    benefits: [
      'Estimula o fluxo sanguíneo venoso dos membros inferiores face ao repouso.',
      'Ajuda a aliviar pernas pesadas, rigidez nos tornozelos e formigueiros ligeiros por estase circulatória.',
      'Permite mobilização segura sentada quando existem tonturas ou náuseas ao deitar de costas.'
    ],
    targetAreas: ['Gémeos e sóleo', 'Tibial anterior e fibulares', 'Articulações do tornozelo e pé'],
    startingPosition: 'Sentada numa cadeira firme com costas apoiadas, pernas descruzadas e um pé ligeiramente elevado ou a barriga da perna apoiada num banco baixo deixando o calcanhar livre.',
    shortDescription: 'Rotações amplas e suaves com os tornozelos sentada para ativar a circulação e diminuir o inchaço nos pés.',
    detailedInstructions: [
      'Com as costas bem apoiadas, mantenha a coxa e o joelho estáveis.',
      'Desenhe círculos amplos, lentos e suaves com a ponta do pé no sentido dos ponteiros do relógio, movendo apenas o tornozelo.',
      'Complete 8 a 10 círculos contínuos sem pressa.',
      'Inverta o sentido e desenhe 8 a 10 círculos no sentido contrário.',
      'Apoie o pé suavemente no chão e repita com o outro tornozelo.'
    ],
    breathingFocus: 'Respiração livre, lenta e contínua; evite suster a respiração ao levantar o pé.',
    commonErrors: [
      'Rodar a perna inteira a partir da anca em vez de isolar o tornozelo.',
      'Fazer círculos rápidos e irregulares ou arquear a zona lombar para segurar a perna no ar.'
    ],
    executionTips: [
      'Combine frequentemente com a flexão plantar e dorsiflexão sentada sem meias apertadas.'
    ],
    safetyCaution: 'Pare e procure avaliação médica urgente perante inchaço apenas numa perna com dor/calor, ou sinais de pré-eclâmpsia.',
    specificContraindications: [
      'Suspeita de trombose venosa profunda unilateral ou sinais de pré-eclâmpsia.',
      'Entorse recente, dor articular aguda no tornozelo ou formigueiro persistente que não alivia.'
    ],
    clinicalUncertaintyNote: 'Tal como na bomba tibiotársica, o uso assenta na fisiologia venosa e consenso obstétrico (NHS/POGP), com ensaios clínicos específicos na gravidez ainda limitados para redução isolada de edema.',
    adaptations: [
      'Apoiar a barriga da perna num banco baixo ou almofada para evitar fadiga da coxa ou desconforto pélvico.',
      'Executar um pé de cada vez para manter estabilidade pélvica ou realizar deitada sobre o lado esquerdo.'
    ],
    illustrationKey: 'walking',
    video: { status: 'pending' },
    references: [
      { source: 'NHS UK — Swollen ankles, feet and fingers in pregnancy', url: 'https://www.nhs.uk/pregnancy/related-conditions/common-symptoms/swollen-ankles-feet-and-fingers/' },
      { source: 'POGP UK — Fit for Pregnancy', url: 'https://thepogp.co.uk/Resources/121/fit_for_pregnancy' },
      { source: 'PubMed (2022) — Calf muscle exercise and lower extremity venous hemodynamics', url: 'https://pubmed.ncbi.nlm.nih.gov/35348406/' }
    ]
  },
  {
    id: 'caminhada-ligeira',
    name: 'Caminhada Ligeira (Marcha Suave)',
    tableName: 'Caminhada ligeira',
    category: 'Postura',
    durationMinutes: 15,
    suggestedReps: '10 a 20 min a passo conversacional',
    suggestedSets: '1 sessão (ou blocos de 5 a 10 min)',
    difficultyLevel: 'Suave',
    suitableTrimesters: [1, 2, 3],
    objective: 'Promover atividade aeróbia segura de baixo impacto que ativa a bomba muscular das pernas em posição vertical para melhorar a circulação e o bem-estar materno.',
    benefits: [
      'Melhora o retorno venoso das pernas através da contração rítmica da musculatura inferior, aliviando pernas pesadas e inchaço ligeiro.',
      'É uma das atividades mais seguras recomendadas por ACOG, SOGC/CSEP e RCOG em gravidezes sem contraindicações.',
      'Permite manter-se ativa sem recurso ao decúbito dorsal.'
    ],
    targetAreas: ['Gémeos e sóleo', 'Quadricípites, isquiotibiais e glúteos', 'Sistema cardiorrespiratório', 'Pavimento pélvico em carga'],
    startingPosition: 'De pé sobre piso plano, regular e seguro, com calçado confortável e estável, cabeça erguida, ombros descontraídos e bacia neutra.',
    shortDescription: 'Caminhada em terreno plano a ritmo conversacional para ativar o retorno venoso e a circulação geral.',
    detailedInstructions: [
      'Comece a caminhar a ritmo muito calmo nos primeiros 2 a 3 minutos para adaptação gradual.',
      'Mantenha uma passada natural e curta, evitando passadas demasiado largas.',
      'Deixe os braços balançarem suavemente ao lado do corpo.',
      'Regule a intensidade pelo teste da conversa: deve conseguir falar frases completas sem ficar ofegante.',
      'Observe os sinais do corpo (peso vaginal, dor pélvica ou tonturas) e abrande nos últimos 2 minutos antes de parar.'
    ],
    breathingFocus: 'Respiração rítmica e fluida adequada ao passo; reduza o ritmo se não conseguir falar confortavelmente.',
    commonErrors: [
      'Começar demasiado depressa ou parar bruscamente sem abrandar.',
      'Dar passadas muito largas ou caminhar em pisos irregulares/escorregadios.',
      'Insistir na caminhada mesmo sentindo peso vaginal ou dor perineal/púbica.'
    ],
    executionTips: [
      'Prefira trajetos planos, em horas frescas e com locais de descanso e hidratação disponível.'
    ],
    safetyCaution: 'EVITAR ou interromper se existir sensação de peso vaginal ou dor perineal e a marcha agravar esses sintomas. Pare de imediato perante hemorragia, perda de líquido, contrações regulares, tonturas ou dor no peito.',
    specificContraindications: [
      'Sensação de peso vaginal ou dor perineal quando a caminhada agrava o desconforto.',
      'Sinais de alarme obstétricos (hemorragia, perda de líquido, contrações regulares, tonturas, dor torácica ou dor/inchaço súbito numa perna).'
    ],
    clinicalUncertaintyNote: 'A tolerância à caminhada em grávidas com sensação de peso vaginal varia muito de caso para caso e não há duração universal segura definida; a decisão deve ser guiada pelos sintomas e avaliada por fisioterapeuta pélvica se o peso aumentar.',
    adaptations: [
      'Fracionar em 2 ou 3 caminhadas curtas de 5 a 10 minutos em piso plano em vez de uma sessão contínua.',
      'Substituir por exercícios circulatórios sentada/deitada de lado ou exercício em água se houver peso vaginal ou dor perineal.'
    ],
    illustrationKey: 'walking',
    video: { status: 'pending' },
    references: [
      { source: 'ACOG Committee Opinion No. 804 (2020)', url: 'https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2020/04/physical-activity-and-exercise-during-pregnancy-and-the-postpartum-period' },
      { source: 'SOGC / CSEP (2019) — Canadian Guideline for Physical Activity throughout Pregnancy (PubMed)', url: 'https://pubmed.ncbi.nlm.nih.gov/30337460/' },
      { source: 'RCOG — Physical activity and pregnancy', url: 'https://www.rcog.org.uk/for-the-public/browse-all-patient-information-leaflets/physical-activity-and-pregnancy/' }
    ]
  },
  {
    id: 'respiracao-diafragmatica-relaxamento-perineal',
    name: 'Respiração Diafragmática com Relaxamento Perineal',
    tableName: 'Respiração diafragmatica com relaxamento perineal',
    category: 'Respiração',
    durationMinutes: 4,
    suggestedReps: '6 a 10 ciclos respiratórios lentos',
    suggestedSets: '1 a 2 séries',
    difficultyLevel: 'Muito Suave',
    suitableTrimesters: [1, 2, 3],
    objective: 'Coordenar a descida natural do diafragma na inspiração com o alongamento e relaxamento suave do pavimento pélvico, melhorando a gestão da pressão intra-abdominal e reduzindo tensão perineal.',
    benefits: [
      'Promove o relaxamento fisiológico sincronizado do pavimento pélvico, sendo primeira linha em dor perineal e hipertonia.',
      'Reduz picos de pressão para baixo sobre a bexiga e órgãos pélvicos ao substituir padrões de respiração tensa.',
      'Aumenta a consciência de relaxamento perineal e acalma a tensão muscular defensiva.'
    ],
    targetAreas: ['Diafragma torácico', 'Pavimento pélvico (elevador do ânus e períneo)', 'Músculos intercostais inferiores', 'Transverso do abdómen'],
    startingPosition: 'Deitada sobre o lado esquerdo com almofada entre os joelhos e sob a barriga, ou sentada confortavelmente numa cadeira com costas apoiadas, coxas soltas e uma mão sobre a lateral da barriga/costelas.',
    shortDescription: 'Respiração nasal lenta acompanhada da libertação consciente do pavimento pélvico na inspiração, sem empurrar.',
    detailedInstructions: [
      'Solte os ombros, o maxilar, os glúteos e as coxas antes de começar.',
      'Inspire lenta e suavemente pelo nariz durante 3 a 4 segundos, sentindo as costelas inferiores abrir e a barriga expandir de forma tranquila.',
      'Enquanto inspira, imagine o pavimento pélvico a amolecer, abrir-se e relaxar suavemente — sem nunca fazer força nem empurrar para baixo.',
      'Expire devagar pela boca durante 4 a 6 segundos, deixando a barriga e as costelas regressarem ao centro e o períneo voltar suavemente ao repouso.',
      'Faça uma breve pausa confortável antes de repetir.'
    ],
    breathingFocus: 'Inspiração nasal calma com expansão das costelas inferiores e relaxamento perineal; expiração longa e suave pela boca.',
    commonErrors: [
      'Empurrar para baixo como se fosse evacuar (aumenta a pressão sobre o pavimento pélvico e prolapso).',
      'Respirar rápido no topo do peito subindo os ombros.',
      'Manter os glúteos ou coxas apertados durante o exercício.'
    ],
    executionTips: [
      'Pratique diariamente num ambiente calmo, especialmente em momentos de desconforto perineal, peso vaginal ou antes de dormir.',
      'A partir das 20 semanas, prefira deitada de lado ou sentada em vez de barriga para cima.'
    ],
    safetyCaution: 'Interrompa se sentir tonturas por respirar demasiado fundo/depressa. Sensação de peso vaginal acompanhada de contrações rítmicas, hemorragia ou perda de líquido requer avaliação obstétrica urgente.',
    specificContraindications: [
      'Tonturas ou sensação de falta de ar por hiperventilação.',
      'Sinais de alarme obstétricos acompanhados de pressão pélvica.'
    ],
    clinicalUncertaintyNote: 'Embora seja fundamental para relaxamento e controlo de pressão, a respiração diafragmática isolada não costuma ser suficiente para tratar incontinência de esforço por fraqueza muscular ou prolapso sintomático, devendo integrar avaliação por fisioterapeuta pélvica.',
    adaptations: [
      'Deitada de lado com almofadas para descarga gravitacional imediata.',
      'Posição em 4 apoios apoiada em almofadas se existir sensação de peso vaginal marcada.',
      'Sentada sobre almofada macia ou bola para perceção tátil suave (evitar se a pressão local causar dor perineal).'
    ],
    illustrationKey: 'breathing',
    video: { status: 'pending' },
    references: [
      { source: 'Talasz H et al. (2011) — Dynamic MRI of diaphragm and pelvic floor (PubMed)', url: 'https://pubmed.ncbi.nlm.nih.gov/20809211/' },
      { source: 'Faubion SS et al. (2012) — Nonrelaxing pelvic floor dysfunction (PubMed)', url: 'https://pubmed.ncbi.nlm.nih.gov/22305030/' },
      { source: 'POGP UK — Pelvic Floor Muscle Exercises', url: 'https://thepogp.co.uk/Resources/120/pelvic_floor_muscle_exercises_(for_women)' }
    ]
  },
  {
    id: 'contracoes-pavimento-pelvico-kegel',
    name: 'Contrações Lentas do Pavimento Pélvico (Kegel)',
    tableName: 'Contrações do pavimento pélvico (Kegel)',
    category: 'Pavimento Pélvico',
    durationMinutes: 4,
    suggestedReps: '8 a 10 contrações lentas (manter 3 a 8 s + descanso igual)',
    suggestedSets: '1 série (1 a 2 vezes por dia)',
    difficultyLevel: 'Suave',
    suitableTrimesters: [1, 2, 3],
    objective: 'Fortalecer a resistência e a capacidade de sustentação do pavimento pélvico para apoiar a bexiga e o controlo urinário, exclusivamente na ausência de hipertonia.',
    benefits: [
      'Reduz o risco e ajuda no controlo da incontinência urinária na gravidez e no pós-parto quando há fraqueza sem hipertonia (Cochrane 2020).',
      'Melhora a perceção tanto da contração como do relaxamento completo da musculatura pélvica.'
    ],
    targetAreas: ['Elevador do ânus', 'Esfíncter uretral e anal externo', 'Fibras lentas do pavimento pélvico'],
    startingPosition: 'Sentada confortavelmente numa cadeira com pés apoiados e joelhos ligeiramente afastados, ou deitada de lado com almofada entre os joelhos, mantendo glúteos, coxas e barriga relaxados.',
    shortDescription: 'Contrações lentas e mantidas para dentro e para cima seguidas de relaxamento completo — apenas se não houver hipertonia.',
    detailedInstructions: [
      'Inspire suavemente pelo nariz sentindo o pavimento pélvico totalmente solto.',
      'Ao expirar, aperte e eleve suavemente para dentro e para cima os músculos à volta do ânus e da vagina/uretra (como para segurar gases e urina suavemente).',
      'Mantenha a contração durante 3 a 5 segundos inicialmente (progredindo conforme conforto), continuando a respirar normalmente.',
      'Solte e relaxe completa e conscientemente o pavimento pélvico até sentir os músculos descerem por completo.',
      'Descanse pelo menos o mesmo tempo da contração (4 a 8 segundos) antes da repetição seguinte.'
    ],
    breathingFocus: 'Inspire para relaxar; comece a contração ao expirar e continue a respirar normalmente durante a sustentação.',
    commonErrors: [
      'Empurrar para baixo em vez de elevar para dentro e para cima.',
      'Prender a respiração ou contrair fortemente glúteos, coxas e abdómen.',
      'Não relaxar completamente entre repetições.',
      'Praticar repetidamente na casa de banho a cortar o jato de urina.'
    ],
    executionTips: [
      'A qualidade da contração e o relaxamento pleno entre repetições são mais importantes do que a força ou o número.',
      'Recomenda-se validação inicial por fisioterapeuta de saúde pélvica.'
    ],
    safetyCaution: 'EVITAR se houver hipertonia do pavimento pélvico (músculos excessivamente tensos ou não relaxantes). Pare se sentir dor perineal ou dificuldade em relaxar.',
    specificContraindications: [
      'Hipertonia do pavimento pélvico (tensão basal excessiva / dor pélvica ou perineal).',
      'Dificuldade em iniciar a micção, esvaziamento incompleto da bexiga ou incapacidade de sentir o relaxamento após contrair.'
    ],
    clinicalUncertaintyNote: 'A incontinência urinária pode coexistir com hipertonia do pavimento pélvico (músculos rígidos e fatigados que falham no encerramento uretral); sem avaliação por fisioterapeuta pélvica não é possível distinguir fraqueza isolada de hipertonia.',
    adaptations: [
      'Iniciar deitada de lado (posição sem gravidade) para facilitar a perceção do movimento.',
      'Reduzir o tempo de sustentação para 2 a 3 segundos com descanso prolongado.',
      'Em caso de dor ou suspeita de hipertonia, substituir integralmente pela respiração diafragmática com relaxamento perineal.'
    ],
    illustrationKey: 'pelvic_floor',
    video: { status: 'pending' },
    references: [
      { source: 'Woodley SJ et al. (2020) — Cochrane Pelvic Floor Muscle Training (PubMed)', url: 'https://pubmed.ncbi.nlm.nih.gov/32378735/' },
      { source: 'NICE Guideline NG210 — Pelvic floor dysfunction', url: 'https://www.nice.org.uk/guidance/ng210' },
      { source: 'Faubion SS et al. (2012) — Nonrelaxing pelvic floor dysfunction (PubMed)', url: 'https://pubmed.ncbi.nlm.nih.gov/22305030/' }
    ]
  },
  {
    id: 'contracoes-rapidas-pavimento-pelvico',
    name: 'Contrações Rápidas do Pavimento Pélvico',
    tableName: 'Contrações rápidas',
    category: 'Pavimento Pélvico',
    durationMinutes: 2,
    suggestedReps: '5 a 10 contrações rápidas (1 s + 2 s de relaxamento)',
    suggestedSets: '1 série',
    difficultyLevel: 'Suave',
    suitableTrimesters: [1, 2, 3],
    objective: 'Treinar a rapidez de resposta e o encerramento imediato da uretra perante aumentos súbitos de pressão abdominal (tosse, espirro ou riso), quando não existe hipertonia.',
    benefits: [
      'Recruta fibras musculares rápidas para apoiar o controlo da incontinência urinária de esforço sem hipertonia.',
      'Prepara o reflexo funcional de pré-contração antes de tossir ou espirrar ("The Knack").'
    ],
    targetAreas: ['Fibras rápidas do pavimento pélvico', 'Esfíncter uretral e elevador do ânus'],
    startingPosition: 'Sentada confortavelmente com as costas apoiadas e pés no chão, ou deitada de lado com almofada entre os joelhos, mantendo glúteos, coxas e abdómen descontraídos.',
    shortDescription: 'Contrações curtas de ~1 segundo seguidas de relaxamento imediato para incontinência de esforço sem hipertonia.',
    detailedInstructions: [
      'Inspire suavemente e garanta que o pavimento pélvico está totalmente relaxado antes de iniciar.',
      'Sem prender a respiração, aperte e eleve rapidamente os músculos do pavimento pélvico durante cerca de 1 segundo.',
      'Solte e relaxe imediatamente por completo logo após cada contração rápida.',
      'Faça uma pausa de 1 a 2 segundos com o músculo totalmente relaxado antes da repetição seguinte.',
      'Pare se notar fadiga ou dificuldade em relaxar completamente entre repetições.'
    ],
    breathingFocus: 'Respiração leve e contínua ao longo da série (pode expirar suavemente durante a contração rápida), sem nunca prender o ar.',
    commonErrors: [
      'Encadear contrações seguidas sem deixar o músculo relaxar totalmente entre cada uma.',
      'Empurrar o períneo para baixo em vez de elevar para dentro.',
      'Contrair os glúteos, coxas ou pescoço em bloco.'
    ],
    executionTips: [
      'Pratique apenas depois de dominar a contração e sobretudo o relaxamento pleno do pavimento pélvico.'
    ],
    safetyCaution: 'EVITAR se houver hipertonia do pavimento pélvico ou se não conseguir sentir claramente o relaxamento completo logo após cada contração rápida.',
    specificContraindications: [
      'Hipertonia do pavimento pélvico, dor perineal ou espasmo muscular pélvico.',
      'Incapacidade de relaxar totalmente o períneo nos 1 a 2 segundos entre repetições.'
    ],
    clinicalUncertaintyNote: 'Os grandes ensaios na gravidez avaliam programas combinados de treino pélvico; o uso específico das contrações rápidas baseia-se na fisiologia das fibras tipo II, guidelines POGP/NICE e estudos da manobra de pré-contração, devendo excluir-se hipertonia antes de praticar.',
    adaptations: [
      'Treinar apenas 1 contração rápida pontual imediatamente antes de tossir ou espirrar, relaxando por completo a seguir.',
      'Fazer séries mais curtas (5 repetições) com 2 a 3 segundos de pausa relaxada entre cada contração.',
      'Substituir por respiração diafragmática com relaxamento perineal caso exista suspeita de hipertonia ou dor.'
    ],
    illustrationKey: 'pelvic_floor',
    video: { status: 'pending' },
    references: [
      { source: 'POGP UK — Pelvic Floor Muscle Exercises', url: 'https://thepogp.co.uk/Resources/120/pelvic_floor_muscle_exercises_(for_women)' },
      { source: 'NICE Guideline NG210 — Pelvic floor dysfunction', url: 'https://www.nice.org.uk/guidance/ng210' },
      { source: 'Miller JM et al. (1998) — Pelvic muscle precontraction for cough-related urine loss (PubMed)', url: 'https://pubmed.ncbi.nlm.nih.gov/9670874/' }
    ]
  }
];

export const EXERCISES_BY_ID: Record<ExerciseId, Exercise> = Object.fromEntries(
  EXERCISES.map(exercise => [exercise.id, exercise])
) as Record<ExerciseId, Exercise>;

export function getExerciseById(id: string): Exercise | undefined {
  return EXERCISES.find(exercise => exercise.id === id);
}

export const SAFETY_DISCLAIMER_TEXT =
  'Este protótipo não substitui aconselhamento profissional. Pára e contacta a tua equipa de saúde se tiveres dor intensa, perdas de sangue ou líquido, contrações regulares, tonturas ou falta de ar.';
