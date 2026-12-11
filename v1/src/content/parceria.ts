/*
  Texto da página /parceria (BRAGA SYSTEMS × EBEN Creative Studio).
  Fonte: copy/pagina-parceria-v0.1-PARA-LEITURA.md (pasta da sessão Parceria BRAGA-EBEN), aprovado pela Geovana
  (relato do Gustavo, 09/12/2026). Mudança de texto volta para o Gustavo; o que fala da EBEN, a Geovana revisa.
  Sem preço, comissão ou exclusividade na página (regras da parceria).
  Cópia do arquivo do site da BRAGA, com o link da outra agência trocado (aqui é a BRAGA). Se o texto mudar lá, mude aqui também.
*/

export const parceria = {
  seo: {
    titulo: "Marca, site e conteúdo, juntos | BRAGA SYSTEMS × EBEN",
    descricao:
      "A BRAGA SYSTEMS constrói seu site, painel e aplicativo. A EBEN cuida da sua marca, dos seus vídeos e das suas redes. Duas agências que se indicam e trabalham alinhadas.",
  },
  /**
   * WhatsApp da EBEN: número público do site dela (v1/src/content/site.ts, contact.whatsapp.number).
   * A mensagem é proposta: o Gustavo aprova antes de ir ao ar.
   */
  ebenWhatsapp: {
    numero: "5561994541957",
    mensagem: "Oii, EBEN! Vim pela página da parceria com a BRAGA SYSTEMS e quero entender como funciona.",
  },
  /** WhatsApp da BRAGA SYSTEMS (número oficial dela; a mensagem é proposta). */
  bragaWhatsapp: {
    numero: "5561995752594",
    mensagem: "Olá, BRAGA SYSTEMS! Vim pela página da parceria com a EBEN e quero entender como funciona.",
  },
  /** O outro site: abre em nova aba. */
  outraAgencia: { texto: "Conheça a BRAGA SYSTEMS", href: "https://bragasystemsofc.com.br/?utm_source=eben-creative-studio&utm_medium=parceria" },
  hero: {
    rotulo: "BRAGA SYSTEMS × EBEN Creative Studio",
    titulo: "Marca, site e conteúdo: da ideia ao feed.",
    sub: "A BRAGA SYSTEMS constrói seu site, painel e aplicativo. A EBEN cuida da sua marca, dos seus vídeos e das suas redes. Nós nos indicamos e trabalhamos alinhadas para a sua presença digital fazer sentido do começo ao fim.",
    botao: "Falar no WhatsApp",
    micro: "Resposta em até 2 horas, de segunda a sábado, das 8h às 18h · Sem compromisso",
    pessoas: [
      { nome: "Geovana Silva", funcao: "CEO da EBEN Creative Studio", alt: "Geovana Silva sorrindo, com a mão na cintura, em um estúdio de fundo vermelho" },
      { nome: "Gustavo Braga", funcao: "Fundador da BRAGA SYSTEMS", alt: "Gustavo Braga, de blazer preto, olhando para a câmera" },
    ],
  },
  abertura: {
    paragrafos: [
      "Quem vende um serviço de valor costuma montar a presença digital em pedaços. Um fornecedor faz o logo, outro o site, outro posta nas redes.",
      "Cada peça fica boa sozinha. Juntas, nem sempre parecem da mesma empresa. E quem acaba coordenando tudo é você, tomando tempo do que você faz de melhor.",
    ],
    fecho: "Nós trabalhamos juntos para isso não ser problema seu.",
  },
  dor: {
    titulo: "Você reconhece alguma dessas?",
    itens: [
      "Seu perfil não parece o seu site.",
      "O logo que você tem não conversa com nada do que você publica.",
      "Você explicou o seu negócio três vezes, para três pessoas diferentes.",
      "Posta, some, volta, e o conteúdo não segue um fio.",
      "O site está no ar, mas ninguém combinou com as redes o que ele promete.",
      "Você já recebeu material genérico, que serviria para qualquer empresa.",
    ],
  },
  solucao: {
    rotulo: "O método",
    titulo: "Marca, depois site, depois conteúdo.",
    lead: "Cada agência cuida da sua parte, na ordem que faz sentido:",
    passos: [
      { quem: "EBEN", titulo: "A marca nasce primeiro.", texto: "A EBEN define identidade visual (logo, paleta, tipografia e manual de uso)." },
      { quem: "BRAGA", titulo: "O site e o painel vêm depois.", texto: "A BRAGA constrói no visual e na voz da marca, sem refazer o que já foi decidido." },
      { quem: "EBEN", titulo: "O conteúdo dá vida.", texto: "A EBEN cuida das redes e dos vídeos, e o que o site promete aparece no que você publica." },
    ],
    // Da copy aprovada: "Nós nos indicamos de verdade, e cada uma só indica a outra." Sem o trecho final,
    // porque exclusividade não aparece na página (regra da parceria). Gustavo confirma.
    fecho: "Nós nos indicamos de verdade. Por isso, quando você contrata uma, o trabalho das duas segue alinhado e você não precisa repetir tudo.",
  },
  beneficios: {
    titulo: "Benefícios",
    itens: [
      "Você explica seu negócio uma vez, e as duas partem da mesma base.",
      "Logo, site e redes com a mesma cara, sem remendo.",
      "Menos reunião, menos mensagem repetida, menos coordenação por sua conta.",
      "Cada serviço com especialista: site com quem faz site, conteúdo com quem faz conteúdo.",
      "Você contrata só o que precisa. Pode começar por uma agência e chamar a outra quando fizer sentido.",
      "Nada vai ao ar sem a sua aprovação, nas duas casas.",
    ],
  },
  prova: {
    titulo: "Prova social",
    eben: {
      rotulo: "Da EBEN, casos autorizados",
      casos: [
        { nome: "Sued Silva", papel: "cantora gospel", texto: "de 1 milhão para 1,2 milhão de seguidores no Instagram em 1 ano de gestão da EBEN." },
        { nome: "Juliana Arantes", papel: "consultora de negócios", texto: "507 mil visualizações e mais de 10 mil interações em 3 meses de gestão estratégica de conteúdo." },
      ],
    },
    braga: {
      rotulo: "Da BRAGA",
      intro: "A própria EBEN é cliente da BRAGA.",
      citacao: "O resultado ficou muito alinhado com o que eu buscava.",
      autor: "Geovana Silva, CEO da EBEN",
    },
  },
  funciona: {
    rotulo: "Como funciona",
    titulo: "O que cada uma entrega",
    metades: {
      braga: {
        nome: "BRAGA SYSTEMS",
        resumo: "Site, painel e aplicativo",
        servicos: [
          { nome: "Site completo" },
          { nome: "Painel de gestão" },
          { nome: "Aplicativo sob medida" },
          { nome: "Extras", texto: "SEO, medição e e-mails." },
          { nome: "Plano Contínuo", texto: "Pode contratar para manter tudo em dia." },
        ],
      },
      eben: {
        nome: "EBEN Creative Studio",
        resumo: "Marca, vídeos e redes",
        servicos: [
          { nome: "Identidade visual", texto: "Logo, paleta, tipografia e manual de uso." },
          { nome: "Social Media", texto: "Gestão das redes e planejamento de conteúdo." },
          { nome: "Videomaker", texto: "Produção e edição de vídeo." },
          { nome: "Storymaker", texto: "Bastidores em tempo real e eventos." },
        ],
      },
      dica: "Passe o mouse (ou toque) em uma das metades para ver os serviços.",
    },
    comecaTitulo: "Como começa",
    comeca: [
      "Você chama no WhatsApp da agência que preferir.",
      "Entendemos sua marca, seu público e seu objetivo.",
      "Você recebe uma proposta por escrito antes de qualquer contrato.",
      "Começamos. Se você precisar da outra agência, nós fazemos a ponte.",
    ],
    custa: { titulo: "Quanto custa", texto: "Cada agência apresenta o próprio orçamento, sob medida. A EBEN faz uma consultoria gratuita do seu perfil." },
    seguir: { titulo: "O que custa seguir como está", texto: "Você gasta seu tempo coordenando agências diferentes, e a sua marca aparece em peças que não contam a mesma história." },
  },
  objecoes: {
    titulo: "Objeções comuns",
    itens: [
      { pergunta: "Mas eu já tenho logo.", resposta: "Então comece pelo site ou pelo conteúdo. A BRAGA constrói com o que você tem, e a EBEN trabalha em cima da sua marca atual." },
      { pergunta: "Mas eu só preciso de site.", resposta: "Sem problema. A BRAGA atende sozinha, e você só chama a EBEN se quiser." },
      { pergunta: "Mas contratar duas agências complica.", resposta: "Complica quando elas não se falam. Nós nos falamos, e você não precisa repetir tudo." },
      { pergunta: "Mas e se eu não gostar?", resposta: "Nada vai ao ar sem a sua aprovação. Na BRAGA, se você não gostar do layout, refazemos uma vez sem custo." },
      { pergunta: "Mas vocês prometem resultado?", resposta: "Não. Prometemos método, clareza e entrega alinhada. Resultado depende do seu mercado e do tempo." },
    ],
  },
  garantia: {
    titulo: "O que nós garantimos",
    sub: "Sem promessa de resultado.",
    itens: [
      "Proposta por escrito antes de qualquer contrato.",
      "Escopo fechado antes de começar.",
      "Nada publicado sem a sua aprovação.",
      "Atendimento direto, sem atendente no meio.",
      "Na EBEN, contrato com condições por escrito (duração mínima de 3 meses). Na BRAGA, 30 dias de correção de erros sem custo após a entrega do aplicativo.",
    ],
    escassez: ["A EBEN acompanha um número limitado de perfis ao mesmo tempo.", "A BRAGA tem vagas de fundador para painel e aplicativo."],
  },
  faq: {
    titulo: "Perguntas frequentes",
    itens: [
      { pergunta: "Preciso contratar as duas?", resposta: "Não. Você contrata só o que precisa." },
      { pergunta: "Quem eu procuro primeiro?", resposta: "Quem resolve a sua necessidade mais urgente. A outra entra quando você quiser." },
      { pergunta: "Quanto tempo leva?", resposta: "Depende do serviço. Site: de 7 a 20 dias úteis, conforme o plano. EBEN: primeira entrega de conteúdo entre 3 dias e 1 semana após fechar." },
      { pergunta: "Atendem fora do DF?", resposta: "A BRAGA e a EBEN atendem presencialmente no DF e entorno, e online em qualquer lugar do mundo." },
      { pergunta: "Como pago?", resposta: "Cada agência combina na proposta. Pix e cartão." },
      { pergunta: "Tem suporte depois?", resposta: "Sim. A BRAGA tem o Plano Contínuo, e a EBEN acompanha durante o projeto." },
      { pergunta: "Dá para ver trabalhos de vocês?", resposta: "Sim: ebencreative.com.br e bragasystemsofc.com.br." },
      { pergunta: "As duas cobram juntas?", resposta: "Não. Cada agência cobra o próprio serviço." },
    ],
  },
  final: {
    titulo: "Uma presença digital com cara de você.",
    texto: "Conte seu negócio uma vez. Nós cuidamos do resto, cada uma na sua especialidade.",
    botoes: {
      braga: "Falar com a BRAGA",
      eben: "Falar com a EBEN",
    },
    ps: "Você não precisa decidir tudo agora. Uma conversa no WhatsApp já mostra por onde começar, sem compromisso.",
  },
} as const;
