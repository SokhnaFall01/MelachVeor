/* =========================================================
   MELACH VE'OR — Contenus du site
   Ce fichier centralise tous les contenus éditoriaux :
   pour ajouter un livre, un verset ou une sélection,
   il suffit de compléter les listes ci-dessous.
   ========================================================= */

window.MV = window.MV || {};

/* ---------- Réglages généraux ---------- */
MV.SITE = {
  nom: "MELACH VE’OR",
  signature: "Des lectures pour nourrir la pensée, fortifier la foi et éclairer le monde.",
  // Adresse de réception du formulaire de contact.
  emailContact: "melachveor@gmail.com",
  // Service d'envoi du formulaire (FormSubmit) : les messages arrivent directement dans la boîte Gmail.
  // Laisser vide pour ouvrir la messagerie du visiteur à la place.
  formulaireEndpoint: "https://formsubmit.co/ajax/melachveor@gmail.com",
  // Version test : affiche un bandeau « contenus provisoires ». Passer à false pour la mise en ligne officielle.
  versionTest: true
};

/* ---------- Thématiques ---------- */
MV.THEMES = [
  {
    id: "chretiens",
    nom: "Livres chrétiens",
    court: "Chrétiens",
    icone: "flamme",
    description: "Pour approfondir la foi, la prière et la vie intérieure.",
    longue: "Foi, Bible, témoignages, théologie, méditation et développement spirituel : des lectures pour enraciner sa foi et la vivre avec profondeur."
  },
  {
    id: "romans",
    nom: "Romans & littérature",
    court: "Romans",
    icone: "livre",
    description: "Des récits qui élargissent le cœur et le regard.",
    longue: "Romans contemporains, grands classiques, biographies et récits inspirants : la fiction comme chemin vers la vérité de l’humain."
  },
  {
    id: "politique",
    nom: "Politique",
    court: "Politique",
    icone: "colonnes",
    description: "Pour penser la cité, les institutions et notre pouvoir d’agir.",
    longue: "Histoire politique, géopolitique, démocratie, citoyenneté et actualité : comprendre les forces qui façonnent nos sociétés."
  },
  {
    id: "culture",
    nom: "Culture",
    court: "Culture",
    icone: "palette",
    description: "Pour élargir son regard sur les idées, les images et les arts.",
    longue: "Philosophie, art, histoire et découvertes culturelles : des ouvrages pour nourrir la curiosité et affiner le regard."
  },
  {
    id: "societe",
    nom: "Société",
    court: "Société",
    icone: "personnes",
    description: "Pour mieux comprendre les liens qui nous relient et nous transforment.",
    longue: "Psychologie, éducation, relations humaines et questions sociales : des clés pour mieux vivre ensemble."
  }
];

/* ---------- Entrées « selon votre envie » ---------- */
MV.ENVIES = [
  { id: "mediter",    nom: "Méditer",    icone: "lune",     description: "Des lectures lentes, pour faire silence et laisser résonner une parole." },
  { id: "comprendre", nom: "Comprendre", icone: "loupe",    description: "Des livres clairs pour saisir une idée, une époque ou une question." },
  { id: "debattre",   nom: "Débattre",   icone: "bulles",   description: "Des ouvrages qui bousculent et nourrissent la discussion." },
  { id: "decouvrir",  nom: "Découvrir",  icone: "boussole", description: "Pour ouvrir une porte vers un univers que l’on connaît peu." },
  { id: "evader",     nom: "S’évader",   icone: "plume",    description: "Des histoires qui emportent loin, et ramènent un peu changé." }
];

/* ---------- Livres ----------
   appreciation : note éditoriale de 1 à 5
   niveau : « Accessible », « Intermédiaire » ou « Exigeant »
   image : (facultatif) photo du livre, ex. "assets/img/livres/cache-toi.jpg"
           — sans image, une couverture aux couleurs de la thématique s'affiche.
   liens : (à terme) liens vers les librairies, ex.
     [{ nom: "Ma librairie", url: "https://..." }]
*/
MV.LIVRES = [
  {
    id: "cache-toi",
    titre: "Cache-toi",
    auteur: "Flarin Kanto",
    theme: "chretiens",
    envies: ["mediter"],
    appreciation: 5,
    libelle: "Pour les saisons cachées",
    niveau: "Accessible",
    une: true,
    resume: "Et si le fait que Dieu te cache n’était pas un rejet, un retard ou un oubli, mais plutôt une étape indispensable à ta préparation ?",
    presentation: [
      "À travers l’histoire du prophète Élie, l’auteur nous fait découvrir une dimension profonde de la pédagogie divine : Dieu travaille d’abord en nous avant de travailler par nous. Avant de nous exposer à la visibilité, il nous conduit parfois dans des saisons de retrait, de solitude et de formation, non pour nous diminuer, mais pour nous façonner.",
      "Ce livre nous enseigne que les saisons cachées ont un but : apprendre à dépendre totalement de Dieu, reconnaître sa voix, développer l’obéissance, cultiver la prière, gérer la gloire, grandir dans le contentement et la générosité, comprendre les temps et les lieux de préparation, et surtout apprendre à attendre le moment choisi par Dieu.",
      "À travers 12 raisons pour lesquelles Dieu nous cache avant de nous exposer, l’auteur nous rappelle une vérité essentielle : Dieu n’est pas un gaspilleur, mais un investisseur. Chaque saison a une leçon, chaque lieu a une fonction et chaque promesse nécessite une préparation.",
      "Ne méprise donc pas le torrent de Kerith, car ce qui ressemble aujourd’hui à une saison d’invisibilité peut être le laboratoire de ta prochaine dimension."
    ],
    pourquoi: "Si tu traverses une saison où tout semble silencieux, où les portes tardent à s’ouvrir et où Dieu semble te mettre à l’écart, ce livre est certainement une lecture qui pourrait transformer ta perception de cette saison. Avant de te rendre visible aux yeux des hommes, Dieu veut d’abord te rendre solide dans le secret. Apprends à te laisser former avant de chercher à être exposé !",
    citation: "Cache-toi : parce que les saisons cachées préparent souvent les grandes manifestations."
  },
  {
    id: "l-autorite-spirituelle",
    titre: "L’Autorité spirituelle",
    auteur: "Watchman Nee",
    theme: "chretiens",
    envies: ["mediter", "debattre"],
    appreciation: 5,
    libelle: "Lecture qui bouscule",
    niveau: "Intermédiaire",
    resume: "Et si la vraie autorité commençait par savoir s’incliner ?",
    presentation: [
      "Nous évoluons tous les jours au milieu d’influences multiples : pressions sociales, décisions politiques, dynamiques de groupe ou convictions spirituelles. Face à ces forces, beaucoup cherchent à s’imposer ou, au contraire, se sentent écrasés.",
      "Dans L’Autorité spirituelle, Watchman Nee bouscule nos réflexes habituels. En s’appuyant sur la parole de Jésus aux disciples (« Je vous ai donné le pouvoir de marcher sur les serpents et les scorpions… »), il rappelle que le croyant reçoit une autorité déléguée. Mais il met aussitôt en garde : mal comprise ou mal exercée, même une bonne chose peut devenir destructrice.",
      "Ce livre captivant explore une question décisive : comment exercer une autorité juste, équilibrée et féconde quand on n’a pas d’abord appris à reconnaître et respecter l’autorité ?"
    ],
    pourquoi: "Une lecture directe, parfois dérangeante, indispensable pour quiconque s’interroge sur le pouvoir, l’obéissance et la maturité spirituelle."
  },
  {
    id: "le-vrai-serviteur-de-dieu",
    titre: "Le vrai serviteur de Dieu",
    auteur: "Watchman Nee",
    theme: "chretiens",
    envies: ["mediter"],
    appreciation: 5,
    libelle: "À méditer",
    niveau: "Accessible",
    resume: "Servir Dieu, est-ce vraiment une affaire de micro et de visibilité ?",
    presentation: [
      "Pendant longtemps, beaucoup imaginent que servir Dieu consiste surtout à prêcher, chanter, animer ou tenir un rôle visible. Ces engagements sont précieux, mais réduire le service à ce qui se voit passerait à côté de l’essentiel.",
      "Dans Le vrai serviteur de Dieu, Watchman Nee ramène la question à son fondement : qu’est-ce qu’un véritable serviteur aux yeux de Dieu ? Loin de la recherche de reconnaissance ou de prestige, il montre que le vrai service naît d’une vie alignée sur la volonté de Dieu, souvent dans l’obéissance discrète et la transformation intérieure."
    ],
    pourquoi: "Un livre profond et éclairant pour toute personne qui désire servir sincèrement, mais qui s’interroge sur la bonne posture et les vraies motivations."
  },
  {
    id: "harriet-tubman",
    titre: "Harriet Tubman",
    auteur: "",
    theme: "romans",
    envies: ["evader", "decouvrir"],
    appreciation: 5,
    libelle: "Récit bouleversant",
    niveau: "Accessible",
    une: true,
    resume: "Comment une seule femme, née dans l’esclavage et sans aucune ressource, a-t-elle pu défier tout un système et libérer des dizaines de vies ?",
    presentation: [
      "On connaît parfois le nom d’Harriet Tubman, surnommée « la Moïse de son peuple », mais on mesure rarement l’ampleur réelle de son courage et de son génie stratégique.",
      "Après avoir fui l’esclavage au péril de sa vie, elle refuse de savourer seule sa liberté. Elle retourne à plusieurs reprises en territoire ennemi pour guider d’autres captifs vers le Nord via le célèbre Underground Railroad (le chemin de fer clandestin), sans jamais perdre un seul passager.",
      "Plonger dans l’histoire d’Harriet Tubman, c’est découvrir un récit haletant de résilience, de foi et de détermination absolue."
    ],
    pourquoi: "Une lecture bouleversante qui rappelle jusqu’où une conviction profonde peut mener un être humain face à l’injustice."
  },
  {
    id: "inventeurs-et-savants-noirs",
    titre: "Inventeurs et savants noirs",
    auteur: "Yves Antoine",
    theme: "culture",
    envies: ["decouvrir", "comprendre"],
    appreciation: 5,
    libelle: "Regard renouvelé",
    niveau: "Accessible",
    une: true,
    resume: "Et si les grands noms de la science et de l’invention que vous croisez au quotidien avaient des visages oubliés ?",
    presentation: [
      "On associe trop souvent les grandes réussites noires à la musique, au sport ou à la scène, comme si l’histoire des sciences et des techniques s’était écrite ailleurs.",
      "Dans Inventeurs et savants noirs, Yves Antoine lève le voile sur des trajectoires méconnues, parfois freinées par les préjugés ou le manque de reconnaissance, mais marquantes par leur ingéniosité. À travers des portraits vivants et accessibles, le livre invite à reconsidérer l’histoire des savoirs et à découvrir des figures qui ont contribué à façonner notre monde moderne."
    ],
    pourquoi: "Une lecture stimulante et nécessaire pour élargir ses repères culturels, nourrir sa curiosité et questionner ce que l’on croit savoir de l’histoire des inventions."
  },
  {
    id: "parfois-on-gagne-parfois-on-apprend",
    titre: "Parfois on gagne, parfois on apprend",
    auteur: "John C. Maxwell",
    theme: "societe",
    envies: ["comprendre", "mediter"],
    appreciation: 5,
    libelle: "Lecture qui relève",
    niveau: "Accessible",
    une: true,
    resume: "Et si vos pires échecs étaient vos meilleurs professeurs ?",
    presentation: [
      "Nous vivons dans une culture où tout le monde met en avant ses réussites et cache soigneusement ses faux pas. Parler ouvertement de ses échecs semble souvent impensable, tant la peur de tomber nous paralyse.",
      "Dans Parfois on gagne, parfois on apprend, John C. Maxwell propose un changement de perspective radical : un échec n’est jamais une impasse tant qu’il devient une leçon. À travers des exemples concrets et des principes accessibles, il montre comment transformer chaque revers en tremplin de maturité, d’humilité et de progression durable."
    ],
    pourquoi: "Un livre inspirant et déculpabilisant pour tous ceux qui veulent oser davantage, rebondir plus vite et ne plus laisser la peur de perdre dicter leurs choix."
  }
];

/* ---------- Sélections éditoriales ---------- */
MV.SELECTIONS = [
  {
    id: "grandir-dans-le-secret",
    titre: "Grandir dans le secret",
    citation: "« Ton Père, qui voit dans le secret, te le rendra. » — Matthieu 6:6",
    texte: "Trois lectures pour celles et ceux qui veulent servir avec justesse : se laisser former avant d’être exposé, comprendre l’autorité, et retrouver le sens du vrai service.",
    livres: ["cache-toi", "le-vrai-serviteur-de-dieu", "l-autorite-spirituelle"],
    une: true
  },
  {
    id: "des-vies-qui-eclairent",
    titre: "Des vies qui éclairent",
    citation: "« Vous êtes la lumière du monde. » — Matthieu 5:14",
    texte: "Des parcours qui ont refusé la fatalité : une femme qui a libéré des dizaines de vies, des inventeurs oubliés, et une invitation à faire de chaque échec une leçon.",
    livres: ["harriet-tubman", "inventeurs-et-savants-noirs", "parfois-on-gagne-parfois-on-apprend"]
  }
];

/* ---------- Podcasts ----------
   Pour ajouter un épisode :
   { titre, invite, livre (id d'un livre, facultatif), date: "2027-02-15",
     description, lien: "https://..." (Spotify, YouTube, Deezer…) }
*/
MV.PODCASTS = [];

/* ---------- Versets (Louis Segond 1910) ---------- */
MV.VERSETS = [
  { ref: "Matthieu 5:13-14", texte: "Vous êtes le sel de la terre. […] Vous êtes la lumière du monde. Une ville située sur une montagne ne peut être cachée.", reflexion: "Le verset fondateur de MELACH VE’OR : une vocation à donner du goût et de la clarté là où nous sommes." },
  { ref: "Psaume 46:11", texte: "Arrêtez, et sachez que je suis Dieu.", reflexion: "Un rappel doux pour ralentir et accueillir le silence." },
  { ref: "Psaume 119:105", texte: "Ta parole est une lampe à mes pieds, et une lumière sur mon sentier.", reflexion: "Une lumière suffisante pour le pas suivant, même quand le chemin entier reste dans l’ombre." },
  { ref: "Jean 8:12", texte: "Je suis la lumière du monde ; celui qui me suit ne marchera pas dans les ténèbres, mais il aura la lumière de la vie.", reflexion: "La lumière n’est pas d’abord une idée, mais une présence que l’on suit." },
  { ref: "Proverbes 4:7", texte: "Voici le commencement de la sagesse : acquiers la sagesse, et avec tout ce que tu possèdes acquiers l’intelligence.", reflexion: "Chercher à comprendre est déjà un acte de sagesse." },
  { ref: "Philippiens 4:8", texte: "Que tout ce qui est vrai, tout ce qui est honorable, tout ce qui est juste, tout ce qui est pur, tout ce qui est aimable, tout ce qui mérite l’approbation, ce qui est vertueux et digne de louange, soit l’objet de vos pensées.", reflexion: "Une belle boussole pour choisir ce qui nourrit nos pensées… et nos lectures." },
  { ref: "Romains 12:2", texte: "Ne vous conformez pas au siècle présent, mais soyez transformés par le renouvellement de l’intelligence.", reflexion: "La foi n’éteint pas la pensée : elle la renouvelle." },
  { ref: "Ésaïe 40:31", texte: "Mais ceux qui se confient en l’Éternel renouvellent leur force. Ils prennent le vol comme les aigles ; ils courent, et ne se lassent point, ils marchent, et ne se fatiguent point.", reflexion: "Une promesse pour les jours où l’élan manque." },
  { ref: "Psaume 23:1", texte: "L’Éternel est mon berger : je ne manquerai de rien.", reflexion: "Quelques mots simples qui portent une paix immense." },
  { ref: "Colossiens 4:6", texte: "Que votre parole soit toujours accompagnée de grâce, assaisonnée de sel, afin que vous sachiez comment il faut répondre à chacun.", reflexion: "Le sel, encore : une parole qui a du goût et de la douceur, même dans le débat." },
  { ref: "Jacques 1:5", texte: "Si quelqu’un d’entre vous manque de sagesse, qu’il la demande à Dieu, qui donne à tous simplement et sans reproche, et elle lui sera donnée.", reflexion: "La sagesse se reçoit autant qu’elle se cherche." },
  { ref: "Michée 6:8", texte: "On t’a fait connaître, ô homme, ce qui est bien ; et ce que l’Éternel demande de toi, c’est que tu pratiques la justice, que tu aimes la miséricorde, et que tu marches humblement avec ton Dieu.", reflexion: "Justice, miséricorde, humilité : trois mots pour toute une vie." },
  { ref: "Ecclésiaste 3:1", texte: "Il y a un temps pour tout, un temps pour toute chose sous les cieux.", reflexion: "Il y a aussi un temps pour lire, et pour laisser une lecture mûrir." },
  { ref: "Matthieu 5:16", texte: "Que votre lumière luise ainsi devant les hommes, afin qu’ils voient vos bonnes œuvres, et qu’ils glorifient votre Père qui est dans les cieux.", reflexion: "Une lumière qui ne se garde pas pour soi, mais se partage." }
];
