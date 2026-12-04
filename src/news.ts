import { photos, type Lang } from "./content";

export type NewsContentBlock =
  | string
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] };

export type NewsArticle = {
  id: string;
  featured?: boolean;
  category?: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  date: string;
  dateTime: string;
  readTime: string;
  content: NewsContentBlock[];
  /** Lié à un événement ou pièce jointe (ex. lien d'inscription externe). */
  link?: { url: string; label: string };
  /** Fichier PDF téléchargeable de l'article, s'il existe. */
  pdf?: string;
  downloadLabel?: string;
};

export const newsArticles: Record<Lang, NewsArticle[]> = {
  fr: [
    {
      id: "cigarette-packaging-africa-report-2026",
      featured: true,
      category: "Santé publique en Afrique",
      title:
        "Conditionnement des cigarettes en Afrique : un nouveau rapport met en lumière les progrès et les défis de la lutte antitabac",
      summary:
        "InRED Africa a contribué à une initiative panafricaine majeure pour renforcer les politiques de conditionnement des produits du tabac. Découvrez le Rapport sur le conditionnement des cigarettes en Afrique - 2026 : Suivi des progrès en matière d’avertissements sanitaires et de conditionnement neutre dans la région africaine de l’OMS, une première édition qui analyse les progrès réalisés et les défis persistants dans 46 pays de la Région africaine de l’OMS.",
      image: "/cigarette-packaging-africa-report-2026-cover.jpeg",
      imageAlt: "Couverture du Rapport sur le conditionnement des cigarettes en Afrique - 2026",
      date: "4 décembre 2026",
      dateTime: "2026-12-04",
      readTime: "7 min de lecture",
      downloadLabel: "Télécharger le rapport",
      pdf: "/cigarette-packaging-africa-report-2026.pdf",
      link: {
        url: "news?article=cigarette-packaging-africa-press-review-2026",
        label: "Revue de presse",
      },
      content: [
        "InRED Africa a contribué à une initiative panafricaine visant à renforcer les politiques de santé publique et à accélérer l’adoption de mesures efficaces de conditionnement des produits du tabac.",
        "Le conditionnement des produits du tabac constitue bien plus qu’un simple support commercial. Il représente également un important vecteur de communication et de promotion pour l’industrie du tabac. Face à cet enjeu de santé publique, le Rapport sur le conditionnement des cigarettes en Afrique - 2026 : Suivi des progrès en matière d’avertissements sanitaires et de conditionnement neutre dans la région africaine de l’OMS dresse un état des lieux des réglementations relatives aux avertissements sanitaires et aux emballages neutres dans 46 pays de la Région africaine de l’Organisation mondiale de la Santé (OMS).",
        "Cette première édition constitue un outil de référence pour les décideurs publics, les organisations de la société civile, les chercheurs et les acteurs de la lutte antitabac. Elle vise à rendre les progrès des pays plus visibles, à identifier les insuffisances réglementaires et à encourager une accélération des réformes en matière de lutte contre le tabagisme.",
        { type: "heading", text: "Des progrès encourageants, mais des disparités importantes" },
        "S’appuyant sur les données du Cigarette Package Health Warnings: International Status Report 2025 de la Société canadienne du cancer (Canadian Cancer Society), le rapport établit un classement régional des pays selon la superficie moyenne des avertissements sanitaires figurant sur les faces avant et arrière des paquets de cigarettes.",
        "Les résultats révèlent des avancées significatives dans certains pays, mais également d’importantes disparités à l’échelle régionale.",
        "La Gambie et l’Île Maurice occupent les premières places du classement, avec des avertissements sanitaires couvrant en moyenne 90 % des principales surfaces d’affichage des paquets. Le Tchad suit avec 80 %, tandis que l’Éthiopie atteint 78 %.",
        "Au total, dix pays disposent d’avertissements sanitaires couvrant au moins 65 % des principales surfaces d’affichage. À l’autre extrémité, douze pays présentent une couverture comprise entre 5 % et 30 %, tandis que seize pays étaient recensés dans la base de données 2025 comme ne disposant pas d’exigences effectives en matière d’avertissements sanitaires.",
        "Le rapport souligne également que seize pays avaient introduit des avertissements sanitaires illustrés en 2025.",
        "En matière de conditionnement neutre, l’Île Maurice a été le pays pionnier de la Région africaine de l’OMS. La Côte d’Ivoire a également franchi cette étape en août 2026, tandis que d’autres pays, notamment le Gabon, le Burkina Faso, les Seychelles et le Togo, connaissent différentes phases d’évolution réglementaire ou d’avancement de cette mesure.",
        "Ces expériences démontrent que des politiques ambitieuses de conditionnement des produits du tabac sont réalisables dans les contextes africains.",
        {
          type: "heading",
          text: "Le conditionnement neutre et les avertissements sanitaires : des instruments essentiels de santé publique",
        },
        "Le conditionnement des cigarettes constitue un élément stratégique de la lutte antitabac. Les avertissements sanitaires illustrés permettent de communiquer de manière visible et accessible sur les conséquences sanitaires du tabagisme. Les emballages neutres, quant à eux, limitent l’utilisation des emballages comme supports publicitaires et réduisent l’attrait promotionnel des produits du tabac.",
        "Ces mesures s’inscrivent dans les recommandations de la Convention-cadre de l’OMS pour la lutte antitabac (CCLAT), notamment ses articles 11 et 13, relatifs respectivement au conditionnement et à l’étiquetage des produits du tabac, ainsi qu’à l’interdiction de la publicité en faveur du tabac, de la promotion et du parrainage.",
        "Le rapport rappelle que l’adoption de textes réglementaires ne suffit pas. Leur mise en œuvre effective, le contrôle de leur application et leur actualisation régulière sont indispensables pour garantir les bénéfices attendus en matière de santé publique.",
        { type: "heading", text: "Des obstacles persistants à surmonter" },
        "Malgré les progrès enregistrés, plusieurs défis continuent de freiner le renforcement des politiques de conditionnement en Afrique.",
        "Le rapport identifie notamment les retards dans l’application des réglementations après leur adoption, les interférences de l’industrie du tabac dans les processus décisionnels, les capacités institutionnelles et techniques limitées ainsi que l’insuffisance des mécanismes de suivi et de redevabilité.",
        "Le cas du Bénin illustre notamment le décalage qui peut exister entre les engagements réglementaires et leur mise en œuvre effective. Malgré l’adoption, en 2021, de dispositions prévoyant des avertissements sanitaires illustrés couvrant 90 % des surfaces des paquets, des retards de mise en application persistent.",
        "Le rapport insiste ainsi sur la nécessité de protéger les politiques publiques contre les interférences de l’industrie du tabac, conformément à l’article 5.3 de la CCLAT.",
        {
          type: "heading",
          text: "Une contribution collective à la production et à la diffusion des connaissances en Afrique",
        },
        "La réalisation de ce rapport repose sur une collaboration entre plusieurs institutions engagées dans la recherche, la promotion de la santé publique et le plaidoyer pour des politiques efficaces de lutte antitabac.",
        {
          type: "list",
          items: [
            "Corporate Accountability and Public Participation Africa (CAPPA)",
            "Inclusion, Resilience & Empowerment for Development in Africa (InRED Africa)",
            "Canadian Cancer Society (Société canadienne du cancer)",
            "South African Medical Research Council (SAMRC)",
            "Africa Centre for Tobacco Industry Monitoring and Policy Research, University of Pretoria (ATIM-UP)",
          ],
        },
        "Le South African Medical Research Council a assuré le leadership scientifique et la coordination générale de cette initiative.",
        "Dans le cadre de cette collaboration, InRED Africa a notamment contribué à la traduction française du rapport, favorisant ainsi l’accessibilité de ses résultats et recommandations auprès des décideurs, organisations de la société civile, professionnels de santé et autres parties prenantes francophones du continent.",
        "Cette contribution s’inscrit dans la mission de l’organisation : promouvoir un développement inclusif, renforcer les capacités des communautés et soutenir la transformation des connaissances et des données probantes en actions concrètes, en dialogue politique et en plaidoyer stratégique.",
        { type: "heading", text: "Un outil de référence pour accélérer l’action publique" },
        "Au-delà de son classement régional, le Rapport sur le conditionnement des cigarettes en Afrique - 2026 entend devenir un véritable instrument de suivi, de comparaison et de redevabilité.",
        "Ses recommandations invitent les gouvernements africains à renforcer la couverture des avertissements sanitaires illustrés, à privilégier une couverture d’au moins 65 % des principales surfaces d’affichage, à renouveler régulièrement les visuels sanitaires, à progresser vers l’adoption des emballages neutres et à renforcer les mécanismes de contrôle et d’application des réglementations.",
        "Le rapport encourage également les organisations de la société civile, les chercheurs et les médias à utiliser ses résultats dans le cadre du dialogue politique, des échanges parlementaires, des campagnes de sensibilisation et des actions de plaidoyer.",
        "À travers ses prochaines éditions, cette publication entend suivre l’évolution des politiques nationales, valoriser les avancées et attirer l’attention sur les retards persistants.",
        "Pour InRED Africa, cette initiative illustre l’importance de la collaboration panafricaine, du partage des connaissances et de la mobilisation collective pour faire progresser les politiques publiques fondées sur les données probantes.",
        "La protection de la santé des populations africaines exige des engagements politiques traduits en actions concrètes, des réglementations effectivement appliquées et une mobilisation durable de toutes les parties prenantes.",
      ],
    },
    {
      id: "cigarette-packaging-africa-press-review-2026",
      featured: true,
      category: "Revue de presse",
      title:
        "Revue de presse | Un nouveau rapport africain appelle à renforcer les avertissements sanitaires sur les cigarettes",
      summary:
        "Le communiqué de presse du Rapport 2026 révèle de fortes disparités dans 46 pays : en 2025, 28 pays avaient des avertissements couvrant au plus 30 % des paquets et 16 n’avaient aucune exigence effective recensée. Il appelle les gouvernements à renforcer les avertissements illustrés et à progresser vers l’emballage neutre.",
      image: "/cigarette-packaging-press-2026.jpeg",
      imageAlt:
        "Illustration d’un paquet de cigarettes présenté dans le cadre d’un article sur les avertissements sanitaires et l’emballage neutre",
      date: "4 décembre 2026",
      dateTime: "2026-12-04",
      readTime: "3 min de lecture",
      downloadLabel: "Télécharger le communiqué de presse",
      pdf: "/communique-presse-conditionnement-cigarettes-2026-fr.pdf",
      content: [
        "Le communiqué de presse accompagnant la publication du Rapport sur le conditionnement des cigarettes en Afrique - 2026 met en lumière d’importantes lacunes dans les politiques d’avertissement sanitaire et appelle à une action urgente des gouvernements.",
        {
          type: "heading",
          text: "Les principaux constats de l’évaluation de 2025",
        },
        {
          type: "list",
          items: [
            "La Gambie et l’Île Maurice arrivent en tête avec des avertissements couvrant en moyenne 90 % des faces avant et arrière des paquets, suivies du Tchad (80 %) et de l’Éthiopie (78 %).",
            "Seuls 10 des 46 pays évalués disposent d’avertissements couvrant au moins 65 % des paquets.",
            "Douze pays présentent une couverture comprise entre 5 % et 30 %, tandis que 16 pays n’avaient aucune exigence effective recensée.",
            "Seuls 16 pays avaient mis en œuvre des avertissements sanitaires illustrés. L’Île Maurice était le seul pays recensé comme ayant adopté l’emballage neutre.",
          ],
        },
        {
          type: "heading",
          text: "Un appel à accélérer les politiques de prévention",
        },
        "Le rapport invite les pays à dépasser les exigences minimales de la Convention-cadre de l’OMS pour la lutte antitabac et à viser une couverture régionale d’au moins 65 %. Il recommande également d’introduire et de renouveler régulièrement les avertissements illustrés, de progresser vers l’emballage neutre et de renforcer le suivi et l’application des politiques.",
        "Le communiqué souligne enfin que les interférences de l’industrie du tabac, les retards de mise en œuvre et le manque de capacités de contrôle demeurent des obstacles importants à la protection de la santé publique.",
      ],
    },
    {
      id: "webinaire-conditionnement-cigarettes",
      category: "Webinaire",
      title:
        "Webinaire | Lancement de la première édition du rapport sur le conditionnement des cigarettes en Afrique",
      summary:
        "InRED Africa co-anime le webinaire de lancement du rapport de la Région africaine de l’OMS sur le conditionnement des cigarettes. Vendredi 4 décembre 2026, sur Zoom, avec interprétation en français, en anglais et en portugais.",
      image: "/webinaire-rapport-cigarettes.jpg",
      imageAlt:
        "Affiche du webinaire « The State of Cigarette Packaging in Africa » : intervenants, date du 4 décembre 2026 et QR code d’inscription",
      date: "26 novembre 2026",
      dateTime: "2026-11-26",
      readTime: "3 min de lecture",
      content: [
        "Le rapport de la Région africaine de l’OMS sur le conditionnement des cigarettes présente un état des lieux des politiques relatives au conditionnement des cigarettes et aux avertissements sanitaires dans la Région africaine de l’OMS.",
        "Ce webinaire mettra en lumière les progrès réalisés à l’échelle régionale, les lacunes persistantes ainsi que les possibilités de renforcer la réglementation en matière de conditionnement des produits du tabac, notamment à travers l’adoption du paquet neutre. Les échanges s’appuieront également sur les expériences et les enseignements tirés de différents pays.",
        "Les participants examineront par ailleurs comment ce rapport peut contribuer au plaidoyer, à l’action politique, à la recherche et au renforcement de la collaboration régionale.",
        "Rendez-vous vendredi 4 décembre 2026 à 13h GMT | 15h SAST | 14h CAT | 8h EST, sur Zoom. L’interprétation sera disponible en anglais, en français et en portugais.",
        "Intervenants : Ms Bintou Camara Bityeki (Campaign for Tobacco-Free Kids – CTFK), Mr Rob Cunningham (Canadian Cancer Society – CCS), Mr Leonce Sessou (Inclusion, Resilience & Empowerment for Development in Africa – InRED Africa), Prof Catherine Egbe (South African Medical Research Council – SAMRC), Prof Lekan Ayo-Yusuf (Africa Centre for Tobacco Industry Monitoring and Policy Research, Université de Pretoria – ATIM) et Mr Bode Oluwafemi (Corporate Accountability and Public Participation Africa – CAPPA).",
        "Modératrices : Ms Ouleymatou Diop (Global Alliance for Tobacco Control – GATC) et Ms Cecilia Lubanga (Kenya Tobacco Control & Health Promotion Alliance – KETCA).",
      ],
      link: {
        url: "https://bit.ly/4ARyQA6",
        label: "S’inscrire au webinaire",
      },
    },
    {
      id: "education-inclusive",
      title: "L’éducation inclusive, un levier d’autonomie",
      summary:
        "Comment l’éducation, la formation et la valorisation des talents peuvent renforcer le pouvoir d’agir de chacun.",
      image: photos.education,
      imageAlt: "Une salle de classe consacrée à l’apprentissage",
      date: "24 novembre 2026",
      dateTime: "2026-11-24",
      readTime: "4 min de lecture",
      content: [
        "L’accès à une éducation inclusive et de qualité est essentiel pour permettre à chacun de développer ses capacités et de participer pleinement à la vie de sa communauté.",
        "La formation professionnelle, le renforcement des compétences et l’entrepreneuriat ouvrent des perspectives concrètes. La créativité, les arts et le patrimoine culturel contribuent eux aussi à l’autonomie et au développement humain.",
        "InRED Africa place l’éducation et l’autonomisation au cœur de son engagement pour des communautés fortes, capables d’agir sur leur avenir.",
      ],
    },
    {
      id: "sante-communautes",
      title: "Santé et bien-être : agir au plus près des communautés",
      summary:
        "La prévention, l’accès aux soins et les pratiques d’hygiène sont des piliers d’un développement durable.",
      image: photos.health,
      imageAlt: "Un professionnel de santé accompagne une communauté",
      date: "24 novembre 2026",
      dateTime: "2026-11-24",
      readTime: "3 min de lecture",
      content: [
        "La santé des communautés repose à la fois sur la prévention, l’accès à des soins de qualité et la diffusion de bonnes pratiques d’hygiène et de bien-être.",
        "La lutte contre les épidémies et les maladies non transmissibles demande une mobilisation durable et des réponses adaptées aux réalités locales.",
        "Promouvoir la santé et les droits humains contribue à protéger la dignité de chaque personne et à renforcer la résilience collective.",
      ],
    },
    {
      id: "environnement-climat",
      title: "Environnement et climat : renforcer la résilience locale",
      summary:
        "Des communautés mieux préparées peuvent protéger leurs ressources et faire face aux risques environnementaux.",
      image: photos.environment,
      imageAlt: "Une forêt, ressource naturelle à préserver",
      date: "24 novembre 2026",
      dateTime: "2026-11-24",
      readTime: "5 min de lecture",
      content: [
        "La protection de l’environnement et la résilience climatique sont étroitement liées aux conditions de vie et aux ressources des communautés.",
        "L’assainissement, la gestion des risques environnementaux et l’accès aux énergies renouvelables et propres font partie des leviers d’action pour un avenir durable.",
        "La participation des populations est déterminante pour concevoir et faire vivre des solutions adaptées aux contextes locaux.",
      ],
    },
    {
      id: "innovation-numerique",
      title: "L’innovation numérique au service du développement",
      summary:
        "Adapter les technologies aux besoins locaux peut faciliter l’accès à l’information et améliorer les conditions de vie.",
      image: photos.technology,
      imageAlt: "Des personnes utilisent des outils numériques",
      date: "24 novembre 2026",
      dateTime: "2026-11-24",
      readTime: "4 min de lecture",
      content: [
        "Les technologies de l’information et de la communication peuvent contribuer à répondre à des besoins concrets lorsqu’elles sont accessibles et adaptées aux usages locaux.",
        "Le transfert, l’appropriation et l’utilisation des technologies sont des étapes importantes pour que l’innovation bénéficie durablement aux communautés.",
        "La transformation numérique est un levier complémentaire de l’éducation, de l’inclusion et du renforcement des capacités.",
      ],
    },
  ],
  en: [
    {
      id: "cigarette-packaging-africa-report-2026",
      featured: true,
      category: "Public Health in Africa",
      title:
        "Cigarette Packaging in Africa: New Report Highlights Progress and Challenges in Strengthening Tobacco Control",
      summary:
        "InRED Africa has contributed to a major pan-African initiative to strengthen tobacco packaging policies. Discover the Cigarette Packaging in Africa Report 2026: Tracking Progress on Health Warnings and Plain Packaging across the WHO African Region, a first edition examining progress and persistent challenges across 46 countries of the WHO African Region.",
      image: "/cigarette-packaging-africa-report-2026-cover.jpeg",
      imageAlt: "Cover of the Cigarette Packaging in Africa Report 2026",
      date: "December 4, 2026",
      dateTime: "2026-12-04",
      readTime: "7 min read",
      downloadLabel: "Download the report",
      pdf: "/cigarette-packaging-africa-report-2026.pdf",
      link: {
        url: "news?article=cigarette-packaging-africa-press-review-2026",
        label: "Press coverage",
      },
      content: [
        "InRED Africa has contributed to a pan-African initiative aimed at strengthening public health policies and accelerating the adoption of effective tobacco packaging regulations.",
        "Tobacco packaging is more than just a commercial product container. It is also a powerful communication and promotional tool for the tobacco industry. Against this public health concern, the Cigarette Packaging in Africa Report 2026: Tracking Progress on Health Warnings and Plain Packaging across the WHO African Region provides a comprehensive assessment of cigarette health warning requirements and plain packaging policies across 46 countries of the World Health Organization (WHO) African Region.",
        "This first edition serves as an important resource for policymakers, civil society organisations, researchers and tobacco control advocates. It seeks to make national progress more visible, identify regulatory gaps and encourage faster action to strengthen tobacco control policies across the continent.",
        { type: "heading", text: "Encouraging progress, but significant regional gaps remain" },
        "Drawing on the Canadian Cancer Society’s Cigarette Package Health Warnings: International Status Report 2025, the report establishes a regional ranking of countries based on the average percentage of the front and back principal display areas of cigarette packages covered by health warnings.",
        "The findings reveal significant progress in some countries, alongside substantial disparities across the Region.",
        "The Gambia and Mauritius jointly lead the regional ranking, with health warnings covering an average of 90% of the principal display areas of cigarette packages. Chad follows with 80%, while Ethiopia records 78%.",
        "Overall, ten countries have health warnings covering at least 65% of the principal display areas. At the other end of the spectrum, twelve countries have warning coverage ranging from 5% to 30%, while sixteen countries were recorded in the 2025 dataset as having no effective health warning requirements.",
        "The report also shows that sixteen countries had implemented pictorial health warnings by 2025.",
        "Regarding plain packaging, Mauritius was the first country in the WHO African Region to implement the measure. Côte d’Ivoire subsequently introduced plain packaging in August 2026, while other countries, including Gabon, Burkina Faso, Seychelles and Togo, are at different stages of regulatory development or implementation.",
        "These developments demonstrate that ambitious tobacco packaging policies are achievable in African settings.",
        {
          type: "heading",
          text: "Plain packaging and health warnings: essential public health measures",
        },
        "Cigarette packaging is a strategic component of tobacco control. Pictorial health warnings provide clear and accessible information about the health consequences of tobacco use. Plain or standardised packaging, on the other hand, restricts the use of packaging as a promotional tool and reduces the marketing appeal of tobacco products.",
        "These measures are consistent with the recommendations of the WHO Framework Convention on Tobacco Control (WHO FCTC), particularly Articles 11 and 13, which address tobacco product packaging and labelling, and tobacco advertising, promotion and sponsorship, respectively.",
        "The report emphasises that adopting legislation is not enough. Effective implementation, compliance monitoring and regular updates of health warnings are essential to achieving the intended public health benefits.",
        { type: "heading", text: "Persistent barriers to stronger tobacco packaging policies" },
        "Despite progress in several countries, important challenges continue to hinder the adoption and effective implementation of stronger tobacco packaging regulations across Africa.",
        "The report identifies several key barriers, including delays between the adoption of legislation and its implementation, tobacco industry interference in policymaking, limited institutional and technical capacity, and inadequate monitoring and accountability mechanisms.",
        "Benin provides an illustration of the gap that can emerge between regulatory commitments and actual implementation. Although regulations requiring pictorial health warnings covering 90% of cigarette package surfaces were adopted in 2021, implementation delays have persisted.",
        "The report therefore highlights the importance of protecting public health policymaking from tobacco industry interference, in line with Article 5.3 of the WHO FCTC.",
        {
          type: "heading",
          text: "A collective contribution to knowledge generation and dissemination across Africa",
        },
        "The report is the outcome of collaboration among institutions committed to research, public health promotion and evidence-informed tobacco control advocacy.",
        {
          type: "list",
          items: [
            "Corporate Accountability and Public Participation Africa (CAPPA)",
            "Inclusion, Resilience & Empowerment for Development in Africa (InRED Africa)",
            "Canadian Cancer Society (CCS)",
            "South African Medical Research Council (SAMRC)",
            "Africa Centre for Tobacco Industry Monitoring and Policy Research at the University of Pretoria (ATIM-UP)",
          ],
        },
        "The South African Medical Research Council provided overall research leadership, scientific oversight and coordination for the initiative.",
        "As part of this collaboration, InRED Africa contributed to the French translation of the report, helping make its findings and recommendations more accessible to French-speaking policymakers, civil society organisations, health professionals and other stakeholders across the continent.",
        "This contribution reflects the organisation’s broader mission to advance inclusive development, strengthen community empowerment and support the translation of knowledge and evidence into meaningful action, policy dialogue and strategic advocacy.",
        { type: "heading", text: "A practical tool to accelerate policy action" },
        "Beyond its regional rankings, the Cigarette Packaging in Africa Report 2026 is intended to become a practical instrument for monitoring, benchmarking and accountability.",
        "Its recommendations call on African governments to strengthen pictorial health warning coverage, aim for at least 65% coverage of the principal display areas, regularly rotate warning images, advance plain packaging policies, and improve regulatory monitoring and enforcement.",
        "The report also encourages civil society organisations, researchers and the media to use its findings in policy dialogue, parliamentary engagement, media advocacy and public awareness campaigns.",
        "Through successive editions, the publication aims to track changes in national policies, recognise progress and draw attention to persistent implementation gaps.",
        "For InRED Africa, this initiative demonstrates the importance of pan-African collaboration, knowledge sharing and collective action in advancing evidence-informed public policies.",
        "Protecting the health of African populations requires political commitments translated into concrete action, effectively enforced regulations and sustained engagement from all stakeholders.",
      ],
    },
    {
      id: "cigarette-packaging-africa-press-review-2026",
      featured: true,
      category: "Press coverage",
      title: "Press coverage | New African report calls for stronger cigarette health warnings",
      summary:
        "The press statement accompanying the 2026 report reveals major gaps across 46 countries: in 2025, 28 had warnings covering no more than 30% of cigarette packs, while 16 had no effective requirements recorded. It urges governments to strengthen pictorial warnings and advance plain packaging.",
      image: "/cigarette-packaging-press-2026.jpeg",
      imageAlt:
        "Illustration of a cigarette pack featured in an article about health warnings and plain packaging",
      date: "December 4, 2026",
      dateTime: "2026-12-04",
      readTime: "3 min read",
      downloadLabel: "Download the press statement",
      pdf: "/press-statement-cigarette-packaging-2026-en.pdf",
      content: [
        "The press statement accompanying the launch of the Cigarette Packaging in Africa Report 2026 highlights major gaps in health warning policies and calls for urgent government action.",
        {
          type: "heading",
          text: "Key findings from the 2025 assessment",
        },
        {
          type: "list",
          items: [
            "The Gambia and Mauritius lead with warnings covering an average of 90% of the front and back of cigarette packs, followed by Chad (80%) and Ethiopia (78%).",
            "Only 10 of the 46 countries assessed have warnings covering at least 65% of cigarette packs.",
            "Twelve countries have warning coverage between 5% and 30%, while 16 had no effective requirements recorded.",
            "Only 16 countries had implemented pictorial health warnings. Mauritius was the only country recorded as having implemented plain packaging.",
          ],
        },
        {
          type: "heading",
          text: "A call to accelerate prevention policies",
        },
        "The report urges countries to move beyond the minimum requirements of the WHO Framework Convention on Tobacco Control and work towards a regional benchmark of at least 65% coverage. It also recommends introducing and regularly rotating pictorial warnings, advancing plain packaging, and strengthening policy monitoring and enforcement.",
        "The statement further identifies tobacco industry interference, implementation delays and limited enforcement capacity as significant barriers to protecting public health.",
      ],
    },
    {
      id: "webinaire-conditionnement-cigarettes",
      category: "Webinar",
      title: "Webinar | Launch of the first edition of the report on cigarette packaging in Africa",
      summary:
        "InRED Africa co-hosts the webinar launching the WHO African Region report on cigarette packaging. Friday, December 4, 2026, on Zoom, with interpretation in English, French and Portuguese.",
      image: "/webinaire-rapport-cigarettes.jpg",
      imageAlt:
        "Poster for the “The State of Cigarette Packaging in Africa” webinar: speakers, December 4, 2026 date and registration QR code",
      date: "November 26, 2026",
      dateTime: "2026-11-26",
      readTime: "3 min read",
      content: [
        "The WHO African Region report on cigarette packaging presents an overview of policies related to cigarette packaging and health warnings across the WHO African Region.",
        "This webinar will highlight progress made at regional level, persistent gaps, and opportunities to strengthen tobacco product packaging regulation, notably through the adoption of plain packaging. Discussions will also draw on experiences and lessons learned from different countries.",
        "Participants will also examine how this report can contribute to advocacy, policy action, research and the strengthening of regional collaboration.",
        "Join us on Friday, December 4, 2026 at 1pm GMT | 3pm SAST | 2pm CAT | 8am EST, on Zoom. Interpretation will be available in English, French and Portuguese.",
        "Speakers: Ms Bintou Camara Bityeki (Campaign for Tobacco-Free Kids – CTFK), Mr Rob Cunningham (Canadian Cancer Society – CCS), Mr Leonce Sessou (Inclusion, Resilience & Empowerment for Development in Africa – InRED Africa), Prof Catherine Egbe (South African Medical Research Council – SAMRC), Prof Lekan Ayo-Yusuf (Africa Centre for Tobacco Industry Monitoring and Policy Research, University of Pretoria – ATIM) and Mr Bode Oluwafemi (Corporate Accountability and Public Participation Africa – CAPPA).",
        "Moderators: Ms Ouleymatou Diop (Global Alliance for Tobacco Control – GATC) and Ms Cecilia Lubanga (Kenya Tobacco Control & Health Promotion Alliance – KETCA).",
      ],
      link: {
        url: "https://bit.ly/4ARyQA6",
        label: "Register for the webinar",
      },
    },
    {
      id: "education-inclusive",
      title: "Inclusive education as a path to empowerment",
      summary:
        "How education, training and the value of talent can strengthen everyone’s ability to shape their future.",
      image: photos.education,
      imageAlt: "A classroom dedicated to learning",
      date: "November 24, 2026",
      dateTime: "2026-11-24",
      readTime: "4 min read",
      content: [
        "Access to inclusive, quality education is essential to help everyone develop their abilities and participate fully in community life.",
        "Vocational training, capacity building and entrepreneurship create practical opportunities. Creativity, the arts and cultural heritage also contribute to autonomy and human development.",
        "InRED Africa places education and empowerment at the heart of its commitment to strong communities that can shape their own future.",
      ],
    },
    {
      id: "sante-communautes",
      title: "Health and well-being: working alongside communities",
      summary:
        "Prevention, access to care and good hygiene practices are pillars of sustainable development.",
      image: photos.health,
      imageAlt: "A health professional supporting a community",
      date: "November 24, 2026",
      dateTime: "2026-11-24",
      readTime: "3 min read",
      content: [
        "Community health depends on prevention, access to quality care and the sharing of good hygiene and well-being practices.",
        "Addressing epidemics and non-communicable diseases calls for sustained engagement and responses adapted to local realities.",
        "Promoting health and human rights helps protect every person’s dignity and strengthen collective resilience.",
      ],
    },
    {
      id: "environnement-climat",
      title: "Environment and climate: strengthening local resilience",
      summary:
        "Well-prepared communities can protect their resources and respond to environmental risks.",
      image: photos.environment,
      imageAlt: "A forest and natural resource to protect",
      date: "November 24, 2026",
      dateTime: "2026-11-24",
      readTime: "5 min read",
      content: [
        "Environmental protection and climate resilience are closely connected to community livelihoods and resources.",
        "Sanitation, environmental risk management and access to clean, renewable energy are important pathways toward a sustainable future.",
        "Community participation is essential to designing and sustaining solutions adapted to local contexts.",
      ],
    },
    {
      id: "innovation-numerique",
      title: "Digital innovation in support of development",
      summary:
        "Adapting technology to local needs can expand access to information and improve living conditions.",
      image: photos.technology,
      imageAlt: "People using digital tools",
      date: "November 24, 2026",
      dateTime: "2026-11-24",
      readTime: "4 min read",
      content: [
        "Information and communication technologies can help address practical needs when they are accessible and adapted to local use.",
        "Technology transfer, ownership and adoption are important steps in ensuring innovation benefits communities over time.",
        "Digital transformation is a complementary lever for education, inclusion and capacity building.",
      ],
    },
  ],
};
