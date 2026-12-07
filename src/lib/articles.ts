export type Article = {
  slug: string;
  date: string;
  title: string;
  excerpt: string;
  intro: string;
  sections: { heading: string; paragraphs: string[] }[];
  cta: { title: string; text: string };
};

export const ARTICLES: Article[] = [
  {
    slug: "skincare-minimalista",
    date: "12 MAI 2026",
    title: "Skincare minimalista: menos é mais.",
    excerpt:
      "Por que uma rotina enxuta e bem desenhada entrega resultados mais bonitos do que prateleiras inteiras.",
    intro:
      "Durante anos, a promessa da beleza foi medida em quantidade: mais etapas, mais frascos, mais ativos combinados em camadas sucessivas. A pele, no entanto, nunca respondeu a essa lógica. Ela responde à constância, à tolerância e à precisão. O skincare minimalista não é uma tendência estética — é uma conclusão clínica. Uma rotina curta, coerente e bem indicada costuma entregar uma pele mais saudável, luminosa e estável do que qualquer prateleira repleta de lançamentos.",
    sections: [
      {
        heading: "O excesso também agride",
        paragraphs: [
          "A pele possui uma barreira natural formada por lipídios, proteínas e um microbioma delicado. Essa estrutura protege contra agentes externos e mantém a hidratação. Quando aplicamos muitos produtos ao mesmo tempo — especialmente ácidos, retinoides e esfoliantes em sobreposição — essa barreira se fragiliza. O resultado aparece em forma de vermelhidão, ardor, descamação, sensibilidade e, paradoxalmente, mais oleosidade e mais acne.",
          "No consultório, é frequente receber pacientes com a pele reativa justamente por excesso de cuidado. São pessoas disciplinadas, informadas, que investiram em bons produtos, mas que combinaram ativos incompatíveis ou usaram concentrações acima do que a pele tolerava. Nesses casos, o primeiro tratamento costuma ser a retirada: simplificar, acalmar e reconstruir.",
        ],
      },
      {
        heading: "Os pilares de uma rotina essencial",
        paragraphs: [
          "Uma rotina minimalista bem desenhada se apoia, em geral, em quatro gestos. O primeiro é a limpeza suave, capaz de remover impurezas sem retirar a oleosidade natural. O segundo é um ativo de tratamento escolhido para a sua necessidade principal — seja controle de manchas, prevenção do envelhecimento ou equilíbrio da acne. O terceiro é a hidratação, que sustenta a barreira e potencializa a tolerância ao ativo. O quarto, inegociável, é a fotoproteção diária.",
          "Pela manhã, limpeza, um antioxidante quando indicado, hidratante e protetor solar costumam ser suficientes. À noite, limpeza, o ativo principal e hidratação. Não há glamour em uma rotina assim — mas há resultado. E é exatamente essa repetição silenciosa, dia após dia, que constrói uma pele com textura uniforme e brilho próprio.",
        ],
      },
      {
        heading: "Menos produtos, mais critério",
        paragraphs: [
          "Minimalismo não significa usar qualquer coisa, e sim usar o que é certo. A escolha de um retinoide, por exemplo, depende do fototipo, da sensibilidade, da presença de melasma, da estação do ano e até da rotina de exposição solar de cada paciente. A concentração ideal de vitamina C varia. O tipo de filtro solar mais adequado para uma pele oleosa é diferente daquele indicado para uma pele madura e seca.",
          "Por isso, a curadoria é tão importante quanto o produto. Uma fórmula excelente, aplicada na pele errada ou no momento errado, pode não entregar nada — ou pior, causar irritação. Já uma fórmula simples, indicada com precisão, pode transformar a qualidade da pele em poucas semanas.",
        ],
      },
      {
        heading: "O tempo da pele",
        paragraphs: [
          "Outro princípio do skincare minimalista é respeitar o tempo biológico. A renovação celular da epiderme leva, em média, de quatro a seis semanas, e esse ciclo se torna mais lento com a idade. Trocar de produto a cada quinze dias impede que qualquer ativo demonstre seu efeito real. A ansiedade por resultados rápidos é, muitas vezes, a maior inimiga de uma pele bonita.",
          "Recomendamos que cada ajuste na rotina seja avaliado por pelo menos dois ou três meses antes de qualquer conclusão. Fotografias com a mesma iluminação e no mesmo horário ajudam a perceber mudanças sutis — a uniformidade do tom, a redução dos poros, a suavidade das linhas finas — que no espelho do dia a dia passariam despercebidas.",
        ],
      },
      {
        heading: "Onde o consultório complementa a rotina",
        paragraphs: [
          "Uma rotina domiciliar enxuta não exclui os tratamentos em consultório; ela os potencializa. Protocolos de bioestimulação, tecnologias de luz, peelings médicos e procedimentos de hidratação profunda trabalham em camadas e com intensidades que nenhum cosmético alcança. A rotina em casa mantém, protege e prolonga esses resultados.",
          "A combinação ideal é sempre individual. Há pacientes que precisam de mais intervenção no consultório e menos produtos em casa; outros se beneficiam de uma rotina domiciliar mais estruturada e de procedimentos pontuais. O que define o caminho é a avaliação — e não o último lançamento da vitrine.",
        ],
      },
      {
        heading: "Elegância também é saber parar",
        paragraphs: [
          "Existe uma sofisticação particular em uma rotina curta. Ela traduz confiança: a certeza de que cada gesto tem uma razão de existir. Assim como no guarda-roupa, poucas peças excelentes e bem escolhidas valem mais do que muitas opções sem coerência. A pele bem cuidada não precisa de excesso para se revelar — precisa de constância, proteção e um olhar profissional atento.",
          "No Atelier Bombini, acreditamos que a melhor rotina é aquela que você consegue sustentar com prazer, sem esforço e sem dúvidas. Desenhamos cada protocolo de home care a partir do diagnóstico clínico, considerando estilo de vida, tolerância e objetivos reais. O resultado é uma pele saudável, natural e verdadeiramente sua.",
        ],
      },
    ],
    cta: {
      title: "Sua rotina, desenhada para a sua pele.",
      text: "Agende uma avaliação com a Dra. Amanda Bombini e receba um protocolo de skincare essencial, criado sob medida para as necessidades da sua pele.",
    },
  },
  {
    slug: "bioestimuladores-de-colageno",
    date: "28 ABR 2026",
    title: "Bioestimuladores de colágeno: o que saber.",
    excerpt:
      "Ciência, tempo e naturalidade — como devolver firmeza sem alterar a identidade do rosto.",
    intro:
      "Entre todos os recursos da medicina estética contemporânea, poucos traduzem tão bem a ideia de rejuvenescimento natural quanto os bioestimuladores de colágeno. Em vez de preencher ou modificar volumes de forma imediata, eles estimulam o próprio organismo a produzir colágeno novo. O efeito é gradual, progressivo e discreto: a pele recupera firmeza, espessura e qualidade, sem que o rosto perca a sua identidade.",
    sections: [
      {
        heading: "Por que perdemos colágeno",
        paragraphs: [
          "O colágeno é a principal proteína estrutural da pele. Ele confere sustentação, elasticidade e densidade. A partir dos vinte e cinco anos, aproximadamente, sua produção começa a diminuir de forma contínua — estima-se uma perda em torno de um por cento ao ano. Fatores como exposição solar, tabagismo, estresse, privação de sono, alimentação inflamatória e alterações hormonais, especialmente na menopausa, aceleram esse processo.",
          "Os sinais aparecem de maneira sutil: a pele fica mais fina, as linhas se aprofundam, o contorno do rosto perde definição e surge aquela sensação de cansaço que nenhuma noite de sono parece resolver. No corpo, a perda de colágeno se manifesta em flacidez, textura irregular e perda de tônus em regiões como braços, abdômen, glúteos e parte interna das coxas.",
        ],
      },
      {
        heading: "Como os bioestimuladores atuam",
        paragraphs: [
          "Os bioestimuladores são substâncias biocompatíveis e reabsorvíveis aplicadas em planos específicos da pele. As mais utilizadas são o ácido poli-L-láctico, a hidroxiapatita de cálcio e a policaprolactona. Cada uma possui características próprias de duração, consistência e indicação, mas todas compartilham o mesmo princípio: provocar uma resposta controlada dos fibroblastos, as células responsáveis pela produção de colágeno.",
          "Ao longo das semanas seguintes à aplicação, a pele inicia um processo de reorganização. Novas fibras de colágeno são formadas, a derme ganha espessura e a sustentação melhora. O resultado começa a ser percebido entre trinta e sessenta dias e continua evoluindo por vários meses, podendo durar de dezoito meses a dois anos, conforme o produto e o organismo de cada paciente.",
        ],
      },
      {
        heading: "Naturalidade como princípio",
        paragraphs: [
          "A grande vantagem dos bioestimuladores é justamente o que, para alguns, parece uma limitação: eles não entregam um resultado instantâneo. Essa progressão lenta é o que garante a naturalidade. Ninguém percebe uma mudança abrupta; as pessoas notam apenas que você parece descansada, com a pele mais viçosa e o rosto mais firme. É o tipo de resultado que não se explica — apenas se percebe.",
          "Por não alterar volumes de maneira artificial, os bioestimuladores respeitam os traços originais e preservam a expressão. Eles não criam um novo rosto; devolvem ao rosto a qualidade estrutural que o tempo foi retirando. Para um público que valoriza discrição e elegância, essa é uma diferença essencial.",
        ],
      },
      {
        heading: "Quem pode se beneficiar",
        paragraphs: [
          "As indicações são amplas. Pacientes a partir dos trinta anos costumam utilizar os bioestimuladores de forma preventiva, preservando a qualidade da pele antes que a flacidez se instale. Entre quarenta e sessenta anos, eles se tornam aliados importantes no tratamento da perda de sustentação facial e corporal. Homens também se beneficiam muito, especialmente na definição do contorno mandibular e na melhora da textura da pele.",
          "Existem, porém, contraindicações e situações em que o procedimento deve ser adiado, como gestação, amamentação, infecções ativas na região, algumas doenças autoimunes e uso de determinadas medicações. Por isso, a avaliação médica criteriosa é indispensável antes de qualquer indicação.",
        ],
      },
      {
        heading: "O papel da técnica e do planejamento",
        paragraphs: [
          "O mesmo produto pode gerar resultados muito diferentes dependendo de quem o aplica. A escolha da substância, a diluição, o plano de aplicação, o vetor de tração e a quantidade de sessões fazem parte de um raciocínio médico que considera anatomia, qualidade de pele, idade, histórico e expectativas. Não existe protocolo pronto: existe planejamento.",
          "Com frequência, os bioestimuladores são combinados com outras abordagens, como ultrassom microfocado, radiofrequência, toxina botulínica ou skincare médico. Essa associação permite tratar diferentes camadas — músculo, sustentação profunda, derme e superfície — e alcançar um resultado mais harmônico e duradouro.",
        ],
      },
      {
        heading: "Cuidados e expectativas",
        paragraphs: [
          "O procedimento é realizado em consultório, com anestesia local e boa tolerância. Pode haver leve inchaço, sensibilidade ou pequenos hematomas nos primeiros dias, que desaparecem espontaneamente. Algumas substâncias exigem massagens orientadas no período pós-aplicação. Proteção solar, hidratação e hábitos saudáveis ajudam a potencializar a resposta do organismo.",
          "Mais do que um tratamento isolado, os bioestimuladores fazem parte de uma estratégia de longo prazo para envelhecer bem. Eles representam uma escolha consciente: investir na saúde da pele, com resultados que evoluem com você, sem pressa e sem excessos.",
        ],
      },
    ],
    cta: {
      title: "Firmeza que respeita a sua identidade.",
      text: "Agende uma avaliação com a Dra. Amanda Bombini para entender se os bioestimuladores de colágeno são indicados para você e como integrá-los a um plano personalizado.",
    },
  },
  {
    slug: "avaliacao-personalizada",
    date: "15 ABR 2026",
    title: "A importância de uma avaliação personalizada.",
    excerpt:
      "Antes da tecnologia, o olhar. O ponto de partida de todo protocolo bem-sucedido.",
    intro:
      "Na medicina estética, o resultado começa muito antes do primeiro procedimento. Ele começa na consulta — no tempo dedicado a ouvir, observar e compreender quem está diante de nós. Uma avaliação personalizada não é uma formalidade burocrática nem um momento comercial. É o ato médico mais importante de todo o processo, porque é nele que se decide o que deve ser feito, o que pode esperar e, muitas vezes, o que não deve ser feito.",
    sections: [
      {
        heading: "Cada rosto conta uma história",
        paragraphs: [
          "Dois pacientes com a mesma idade e a mesma queixa raramente precisam do mesmo tratamento. A estrutura óssea, a espessura da pele, o fototipo, a expressão facial, os hábitos, o histórico de procedimentos anteriores e até a forma como cada pessoa se vê no espelho influenciam a indicação. O que rejuvenesce um rosto pode descaracterizar outro.",
          "Por isso, desconfiamos de protocolos padronizados e de pacotes prontos. A beleza natural depende de proporção, equilíbrio e coerência com a identidade de cada pessoa. Ela não cabe em uma tabela de procedimentos. Precisa ser desenhada individualmente, a partir de um olhar atento e de critério médico.",
        ],
      },
      {
        heading: "O que acontece em uma avaliação completa",
        paragraphs: [
          "Uma avaliação personalizada começa com uma conversa. Queremos entender o que incomoda, desde quando, o que você espera e o que considera um bom resultado. Investigamos histórico de saúde, uso de medicações, alergias, rotina de cuidados, exposição solar, qualidade do sono e estilo de vida. Esses fatores interferem diretamente na resposta da pele e na segurança dos tratamentos.",
          "Em seguida, realizamos o exame clínico: análise da pele em diferentes iluminações, avaliação da dinâmica muscular, da sustentação, dos volumes e das proporções faciais ou corporais. Registros fotográficos padronizados permitem documentar o ponto de partida e acompanhar a evolução de forma objetiva ao longo do tempo.",
        ],
      },
      {
        heading: "Diagnóstico antes da tecnologia",
        paragraphs: [
          "Vivemos um momento extraordinário em termos de recursos estéticos. Ultrassom microfocado, radiofrequência, lasers, bioestimuladores, toxina botulínica e preenchedores oferecem possibilidades que há poucos anos não existiam. Mas nenhuma tecnologia, por mais avançada que seja, substitui um diagnóstico preciso. Um equipamento é uma ferramenta; quem define como, quando e se ele deve ser usado é o médico.",
          "Muitos resultados insatisfatórios na estética não acontecem por falha do produto ou do aparelho, e sim por indicação inadequada. Tratar flacidez com volume, por exemplo, pode deixar o rosto pesado. Tratar manchas sem identificar a sua causa pode piorá-las. A avaliação existe para evitar esse tipo de erro.",
        ],
      },
      {
        heading: "Expectativas realistas, resultados elegantes",
        paragraphs: [
          "Parte essencial da consulta é alinhar expectativas. É nosso papel explicar o que cada tratamento pode e não pode oferecer, quanto tempo leva para o resultado aparecer, quantas sessões são necessárias e quais são os cuidados envolvidos. A transparência gera confiança — e a confiança é a base de qualquer relação médica duradoura.",
          "Também é na avaliação que, eventualmente, recomendamos não fazer algo. Há pedidos que não trariam benefício, que poderiam comprometer a naturalidade ou que simplesmente não são o melhor momento. Dizer não, quando necessário, é uma forma de cuidado e de respeito à sua imagem.",
        ],
      },
      {
        heading: "Um plano, não um procedimento",
        paragraphs: [
          "Ao final da avaliação, o paciente recebe um plano de tratamento. Ele organiza as prioridades, define a sequência ideal das intervenções, combina consultório e home care e estabelece um cronograma realista. Esse planejamento permite resultados progressivos e harmônicos, evitando excessos e garantindo que cada etapa prepare a próxima.",
          "O plano também é vivo. Revisitamos as escolhas a cada retorno, observando como a pele respondeu e ajustando o que for preciso. Envelhecer bem é um processo contínuo, e o acompanhamento próximo é o que transforma bons tratamentos em resultados realmente bonitos.",
        ],
      },
      {
        heading: "O tempo como forma de respeito",
        paragraphs: [
          "No Atelier Bombini, as consultas são realizadas com hora marcada e sem pressa. Esse tempo não é um luxo supérfluo; é uma condição para fazer medicina com qualidade. É ele que permite escutar com atenção, examinar com cuidado e explicar com clareza. É também o que garante privacidade, discrição e uma experiência acolhedora do início ao fim.",
          "Acreditamos que o paciente não escolhe primeiro um procedimento, e sim uma médica, uma filosofia e uma relação de confiança. A avaliação personalizada é o momento em que essa relação começa — e o ponto de partida de todo protocolo bem-sucedido.",
        ],
      },
    ],
    cta: {
      title: "Comece pela avaliação.",
      text: "Agende sua consulta com a Dra. Amanda Bombini e receba um plano de cuidado desenhado exclusivamente para você, com tempo, privacidade e critério médico.",
    },
  },
];

export function getArticle(slug: string) {
  return ARTICLES.find((a) => a.slug === slug);
}
