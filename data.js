const plants = [
  {
    id: 'tolsi', name: 'Tolsi', latin: 'Ocimum tenuiflorum', family: 'Lamiacées',
    type: 'Basilic sacré', color: 'violet', image: 'tolsi.jpg',
    tags: ['Toux', 'Fièvre', 'Stress', 'Sommeil', 'Rituels'], clinicalTopics: ['Stress','Sommeil'], aliases: 'tulsi basilic sacré krishna lakshmi tolsi vert rouge respire respiration toux sèche rhume',
    intro: 'Un basilic sacré aux épis mauves, au cœur de nombreuses traditions hindoues.',
    botany: 'Le Tolsi porte des feuilles ovales, souvent dentelées, et des fleurs violettes groupées en épis. On rencontre des formes à feuillage vert et d’autres à feuillage pourpré.',
    tradition: 'À La Réunion, la fiche rapporte l’usage traditionnel des feuilles pour la toux et la fièvre. Associé à Vishnou, le Tolsi occupe aussi une place dans les offrandes hindoues. Une légende raconte que Lakshmi demeure dans les plants disposés à l’entrée des maisons.',
    evidence: 'La fiche mentionne des observations en laboratoire sur des extraits. Ces travaux ne suffisent pas à établir une efficacité clinique contre la toux ou la fièvre.',
    research: [
      {"kind": "Chez l’humain · Essai avec placebo", "title": "Stress ressenti et sommeil", "citation": "Lopresti et al. · Frontiers in Nutrition · 2022", "url": "https://doi.org/10.3389/fnut.2022.965130", "result": "Sur huit semaines, un extrait standardisé a davantage amélioré les scores de stress et d’insomnie déclarés par les participants que le placebo.", "limit": "Le bracelet de suivi du sommeil n’a pas montré de différence significative entre les groupes pour la durée ou l’efficacité du sommeil. L’essai ne portait ni sur la toux ni sur la fièvre."}
    ],
    source: 'Le tolsi.docx · Fiche documentaire fournie',
    url: 'https://powo.science.kew.org/taxon/453130-1'
  },
  {
    id: 'citronnelle', name: 'Citronnelle', latin: 'Cymbopogon citratus', family: 'Poacées',
    type: 'Herbe citron', color: 'green', image: 'citronnelle.jpg',
    tags: ['Fièvre', 'Rhume', 'Inflammation', 'Douleurs musculaires', 'Rituels'], preclinicalTopics: ['Inflammation'], aliases: 'lemongrass verveine des indes état grippal grippe frissons aromatique moustiques',
    intro: 'Une herbe aromatique en longues touffes, au parfum de citron quand on froisse ses feuilles.',
    botany: 'Cette graminée forme des touffes denses de longues feuilles étroites. Elle fleurit rarement en culture. Plusieurs espèces proches portent aussi le nom de citronnelle.',
    tradition: 'À La Réunion, les feuilles sont citées dans les pratiques populaires liées aux états grippaux. Une enquête ethnobotanique la cite parmi les plantes associées aux massages traditionnels pour les douleurs musculaires. La fiche mentionne aussi leur emploi en Inde pour parfumer l’eau de certaines ablutions rituelles.',
    evidence: 'La fiche relève des travaux sur des extraits et des essais chez l’animal. Ils ne permettent pas de recommander la citronnelle pour traiter une fièvre ou un rhume.',
    research: [
      {"kind": "Laboratoire · Cellules de souris", "title": "Marqueurs de l’inflammation", "citation": "Francisco et al. · Journal of Ethnopharmacology · 2011", "url": "https://doi.org/10.1016/j.jep.2010.11.018", "result": "Une préparation aqueuse de feuilles a réduit la production de certaines molécules liées à l’inflammation, dont le monoxyde d’azote, dans des cellules immunitaires stimulées en laboratoire.", "limit": "L’étude n’a pas évalué si la citronnelle soulage le rhume ou la fièvre chez l’humain."}
    ],
    source: 'La citronnelle.docx · E. Claude et S. Savriama',
    traditionUrl: 'https://www.ethnopharmacologia.org/prelude2020/pdf/biblio-hm-64-minker.pdf',
    traditionReference: 'Enquête ethnobotanique sur les usages réunionnais',
    url: 'https://powo.science.kew.org/taxon/396896-1'
  },
  {
    id: 'banian', name: 'Banian', latin: 'Ficus benghalensis', family: 'Moracées',
    type: 'Figuier des pagodes', color: 'gold', image: 'banian.jpg',
    tags: ['Digestion', 'Diarrhée', 'Rituels'], preclinicalTopics: ['Digestion','Diarrhée'], aliases: 'banyan figuier d’inde des pagodes diarrhée intestin transit ventre',
    intro: 'Un figuier majestueux dont les racines aériennes se transforment en nouveaux troncs.',
    botany: 'Ses branches émettent des racines qui descendent jusqu’au sol. Une fois enracinées, certaines épaississent et soutiennent la couronne de l’arbre. Ses minuscules fleurs se développent à l’intérieur d’un réceptacle appelé sycone.',
    tradition: 'Des banians poussent près de temples à La Réunion. Dans un récit hindou, Shiva enseigne sous un banian sous la forme de Dakshinamurti. Dans un autre, Krishna enfant flotte sur une feuille de banian pendant le déluge cosmique.',
    evidence: 'La fiche rapporte des essais sur des modèles de diarrhée chez le rat. Le résultat classé dans « Digestion » correspond à cette recherche préclinique. Aucun bénéfice chez l’humain n’est établi par ces essais.',
    research: [
      {"kind": "Chez l’animal · Rat", "title": "Diarrhée provoquée expérimentalement", "citation": "Mukherjee et al. · Journal of Ethnopharmacology · 1998", "url": "https://doi.org/10.1016/S0378-8741(97)00130-X", "result": "Un extrait éthanolique des racines aériennes a réduit la fréquence des selles dans un modèle de diarrhée provoquée chez le rat.", "limit": "L’étude n’a pas évalué le traitement de la diarrhée chez l’humain."},
      {"kind": "Chez l’animal · Rat", "title": "Extrait d’écorce et accumulation de liquide", "citation": "Patil et al. · Journal of Chinese Integrative Medicine · 2012", "url": "https://doi.org/10.3736/jcim20120315", "result": "Dans une autre étude chez le rat, un extrait d’écorce a réduit la diarrhée provoquée et l’accumulation de liquide dans l’intestin.", "limit": "L’étude portait sur un extrait d’écorce dans un modèle expérimental."}
    ],
    source: 'Le Banian.docx · Fiche documentaire fournie',
    url: 'https://powo.science.kew.org/taxon/urn%3Alsid%3Aipni.org%3Anames%3A852482-1'
  },
  {
    id: 'chiendent', name: 'Chiendent', latin: 'Cynodon dactylon', family: 'Poacées',
    type: 'Herbe des Bermudes', color: 'green', image: 'chiendent.jpg',
    tags: ['Usages diurétiques', 'Rituels'], aliases: 'chiendent fil de fer pied de poule petit chiendent durvam durva doob doulvéyougam diurétique ganesh',
    intro: 'Une graminée rampante dont les épis s’ouvrent comme les doigts d’une main.',
    botany: 'Cette herbe vivace forme des tapis denses. Ses tiges rampent et s’enracinent par endroits. Les épis fins rayonnent depuis le sommet de la tige florale.',
    tradition: 'Dans un récit hindou, des sages apaisent Ganesh avec des feuilles de chiendent après son combat contre un démon de feu. À La Réunion, la plante figure parmi les offrandes à Ganesh. La fiche rapporte aussi un usage populaire à visée diurétique.',
    evidence: 'La fiche décrit des essais sur des extraits chez le rat, notamment sur la production d’urine. Ces résultats ne suffisent pas à établir un effet chez l’humain.',
    research: [
      {"kind": "Chez l’animal · Rat", "title": "Volume urinaire et sels minéraux", "citation": "Sadki et al. · Journal of Ethnopharmacology · 2010", "url": "https://doi.org/10.1016/j.jep.2010.01.048", "result": "Un extrait aqueux des rhizomes a augmenté temporairement le volume d’urine et l’élimination de sels minéraux chez le rat. Les auteurs ont aussi observé une toxicité à forte exposition.", "limit": "L’étude ne permet pas d’établir une efficacité ni une dose sûre chez l’humain."}
    ],
    source: 'Le Chiendent.docx · Fiche documentaire fournie',
    url: 'https://powo.science.kew.org/taxon/397065-1'
  },
  {
    id: 'noti', name: 'Nôti', latin: 'Vitex negundo', family: 'Lamiacées',
    type: 'Nirgundi', color: 'violet', image: 'noti.jpg',
    tags: ['Peau', 'Articulations', 'Inflammation', 'Gonflement', 'Rituels'], preclinicalTopics: ['Inflammation','Gonflement'], aliases: 'lôti notchi nirgundi douleur douleurs articulaires peau bain mourouga shiva trident',
    intro: 'Un arbuste aux folioles en éventail et aux petites fleurs souvent lilas.',
    botany: 'Ses feuilles comportent généralement trois à cinq folioles étroites. Le nom nôti peut aussi désigner Vitex trifolia dans les usages locaux. La fiche porte sur Vitex negundo.',
    tradition: 'La disposition des folioles évoque, dans certains récits, le trident de Shiva. Les feuilles et les fleurs figurent dans des offrandes à Mourouga. La fiche rapporte également des bains traditionnels liés aux problèmes de peau et aux douleurs articulaires.',
    evidence: 'La fiche cite des résultats en laboratoire sur des extraits de feuilles. Elle ne fournit pas de données cliniques établissant un bénéfice pour la peau ou les articulations.',
    research: [
      {"kind": "Chez l’animal · Rat", "title": "Gonflement et réponse à la douleur", "citation": "Dharmasiri et al. · Journal of Ethnopharmacology · 2003", "url": "https://doi.org/10.1016/S0378-8741(03)00159-4", "result": "Un extrait aqueux de feuilles fraîches a réduit le gonflement de la patte dans des modèles d’inflammation. L’effet sur la douleur est apparu dans un test et était absent dans un autre.", "limit": "Ces tests ne montrent pas si la plante soulage les douleurs articulaires chez l’humain."}
    ],
    source: 'nôti.docx',
    url: 'https://powo.science.kew.org/taxon/865894-1'
  },
  {
    id: 'lilas-inde', name: 'Lilas d’Inde', latin: 'Azadirachta indica', family: 'Méliacées',
    type: 'Neem · Margousier', color: 'green', image: 'lilas-inde.jpg',
    tags: ['Peau', 'Articulations', 'Inflammation', 'Gonflement', 'Démangeaisons', 'Rituels'], preclinicalTopics: ['Inflammation','Gonflement'], aliases: 'neem margousier vepillay vempou nim peau démangeaisons douleurs articulaires rhumatismes mariamman',
    intro: 'Le neem est un arbre aux feuilles découpées et aux petites fleurs blanches parfumées.',
    botany: 'Ses feuilles sont composées de nombreuses folioles dentelées. Les fleurs blanches poussent en panicules et les fruits ressemblent à de petites olives. Le lilas de Perse, Melia azedarach, est une autre espèce.',
    tradition: 'La fiche mentionne les démangeaisons parmi les usages populaires. Elle associe le neem à Mariamman et décrit l’emploi de ses feuilles dans des ornements de procession. Elle rapporte aussi des usages populaires à La Réunion liés aux douleurs articulaires et aux affections de la peau.',
    evidence: 'La fiche cite des essais en laboratoire et chez l’animal sur des extraits. Ces résultats ne suffisent pas à établir un bénéfice clinique. Elle signale également des précautions pour les enfants, les femmes enceintes et les femmes qui allaitent.',
    research: [
      {"kind": "Chez l’animal · Rat", "title": "Gonflement et inflammation", "citation": "Umar et al. · Pharmaceutical Biology · 2014", "url": "https://doi.org/10.3109/13880209.2014.895017", "result": "Certains extraits de feuilles ont réduit le gonflement de la patte chez le rat. Une fraction étudiée a aussi réduit certains marqueurs de l’inflammation.", "limit": "Les chercheurs ont utilisé des extraits préparés en laboratoire. L’efficacité sur les articulations ou la peau chez l’humain n’a pas été évaluée."}
    ],
    source: 'Le Lilas.docx',
    url: 'https://powo.science.kew.org/taxon/1213180-2'
  },
  {
    id: 'betel', name: 'Bétel', latin: 'Piper betle', family: 'Pipéracées',
    type: 'Feuy bétel', color: 'gold', image: 'betel.jpg',
    tags: ['Peau', 'Toux', 'Rituels'], aliases: 'feuy betel vetrillaï piper feuille coeur feuilles peau fruit toux parvati shiva',
    intro: 'Une liane aux feuilles en forme de cœur, très présente dans les plateaux d’offrandes.',
    botany: 'Le bétel est une plante grimpante à feuilles alternes. Ses feuilles cordiformes sont traversées de nervures saillantes. Le bétel marron, Piper sarmentosum, désigne une autre espèce.',
    tradition: 'Un récit attribue à Shiva et Parvati l’origine du bétel. Ses feuilles servent aussi de support à différentes offrandes. La fiche rapporte des usages populaires liés à la peau pour les feuilles et à la toux pour le fruit.',
    evidence: 'La fiche cite des essais sur des extraits, en laboratoire et chez l’animal. Elle ne fournit pas de données cliniques établissant un bénéfice pour la toux ou la peau.',
    research: [
      {"kind": "Laboratoire · Culture bactérienne", "title": "Croissance du staphylocoque doré", "citation": "Lao et al. · Acta Medica Philippina · 2023", "url": "https://doi.org/10.47895/amp.vi0.6412", "result": "Un extrait éthanolique de feuilles a freiné la croissance d’une souche de staphylocoque doré et la formation de son biofilm, une couche où les bactéries s’agrègent.", "limit": "Les tests portaient sur une culture bactérienne. Ils n’établissent pas que les feuilles traitent une infection ou soulagent la toux chez l’humain."}
    ],
    precaution: 'La feuille de bétel est distincte de la noix d’arec, que certains usages associent au bétel. Le CIRC classe la noix d’arec et la chique de bétel, même sans tabac, comme cancérogènes chez l’humain.',
    precautionSource: 'https://publications.iarc.who.int/103',
    source: 'Le Bétel.docx · L. Cataye Araye et S. Savriama',
    url: 'https://powo.science.kew.org/taxon/680605-1'
  },
  {
    id: 'ayapana', name: 'Ayapana', latin: 'Ayapana triplinervis', family: 'Astéracées',
    type: 'Yapana', color: 'violet', image: 'ayapana.jpg',
    tags: ['Digestion', 'Ballonnements', 'Inflammation', 'Gonflement'], preclinicalTopics: ['Inflammation','Gonflement'], aliases: 'yapana japana ventre indigestion flatulences ballonnements plante créole',
    intro: 'Une herbe aromatique des jardins réunionnais, aux feuilles marquées de trois nervures.',
    botany: 'Vivace rampante, elle porte des feuilles étroites, opposées et parcourues de trois nervures visibles. Ses petites fleurs rosées se regroupent au bout des tiges.',
    tradition: 'Une fiche locale documente son usage populaire à La Réunion pour les indigestions, les maux d’estomac et les flatulences.',
    evidence: 'Une étude chez la souris a exploré les effets d’une huile essentielle brésilienne sur l’inflammation et la réponse à la douleur.',
    research: [{
      kind: 'Chez l’animal · Souris', title: 'Gonflement et réponse à la douleur',
      citation: 'Barros et al. · Inflammopharmacology · 2024', url: 'https://doi.org/10.1007/s10787-024-01533-9',
      result: 'Une huile essentielle extraite de plantes du Brésil a diminué un gonflement provoqué et modifié la réponse à la douleur dans plusieurs tests chez la souris.',
      limit: 'L’essai portait sur une huile essentielle chez la souris. Il n’a pas évalué l’effet d’une tisane sur la digestion chez l’humain.'
    }],
    source: 'Documentation réunionnaise · Ayapana', referenceLabel: 'Source documentaire locale',
    url: 'https://www.aplamedom.fr/les-plantes-medicinales-de-la-reunion/ayapana/'
  },
  {
    id: 'ambaville', name: 'Ambaville', latin: 'Hubertia ambavilla', family: 'Astéracées',
    type: 'Arbuste des Hauts', color: 'green', image: 'ambaville.jpg',
    tags: ['Peau', 'Digestion'], aliases: 'ambaville bleu eczéma peau estomac tisane créole hubertia',
    intro: 'Un arbuste ramifié de La Réunion, aux petits capitules jaune pâle.',
    botany: 'Les petites feuilles garnissent un arbuste très ramifié. Les fleurs pâles sont groupées en capitules.',
    tradition: 'Les références réunionnaises rapportent des usages traditionnels liés aux affections cutanées et aux troubles digestifs.',
    evidence: 'Une étude a caractérisé les polyphénols d’un extrait aqueux et mesuré son activité antioxydante en laboratoire.',
    research: [{
      kind: 'Laboratoire · Essais chimiques', title: 'Polyphénols et activité antioxydante',
      citation: 'Chemistry & Biodiversity · 2022', url: 'https://doi.org/10.1002/cbdv.202200217',
      result: 'Les chercheurs ont identifié des polyphénols dans un extrait aqueux et observé que celui-ci neutralisait certains radicaux libres dans des essais chimiques.',
      limit: 'L’étude n’a pas mesuré d’effet sur une affection de la peau ou de l’estomac chez l’humain.'
    }],
    source: 'Documentation réunionnaise · Ambaville', referenceLabel: 'Source documentaire locale',
    url: 'https://www.aplamedom.fr/les-plantes-medicinales-de-la-reunion/ambaville/'
  },
  {
    id: 'fleur-jaune', name: 'Fleur jaune', latin: 'Hypericum lanceolatum', family: 'Hypéricacées',
    type: 'Millepertuis péi', color: 'gold', image: 'fleur-jaune.jpg',
    tags: ['Inflammation', 'Fièvre', 'Douleurs de règles'], aliases: 'bois de fleurs jaunes millepertuis péi hypericum lanceolatum fièvre chaleur inflammation',
    intro: 'Un millepertuis de La Réunion aux fleurs dorées et aux nombreuses étamines.',
    botany: 'L’arbuste porte des feuilles étroites et des fleurs jaunes à cinq pétales et aux étamines nombreuses. Deux sous-espèces sont rapportées à La Réunion.',
    tradition: 'Les enquêtes ethnobotaniques réunionnaises mentionnent la fleur jaune dans les usages populaires liés à l’inflammation et à la fièvre. La documentation locale rapporte aussi son emploi traditionnel pour les règles douloureuses.',
    evidence: 'Des chercheurs ont étudié la réponse inflammatoire et la réparation tissulaire chez de jeunes poissons-zèbres exposés à un extrait aqueux.',
    research: [{
      kind: 'Chez l’animal · Poisson-zèbre', title: 'Réponse à une blessure expérimentale',
      citation: 'Frontiers in Pharmacology · 2022', url: 'https://doi.org/10.3389/fphar.2022.832928',
      result: 'Les chercheurs ont relevé des modifications de la réponse à une blessure et de la régénération tissulaire dans certaines conditions expérimentales.',
      limit: 'L’étude n’a pas mesuré un effet sur la fièvre ou l’inflammation chez l’humain.'
    }],
    source: 'Documentation réunionnaise · Fleur jaune', referenceLabel: 'Source documentaire locale',
    traditionUrl: 'https://www.ethnopharmacologia.org/recherche-dans-prelude/?plant_id=3249',
    traditionReference: 'Enquête ethnobotanique sur les usages réunionnais',
    url: 'https://www.aplamedom.fr/les-plantes-medicinales-de-la-reunion/fleur-jaune/'
  }
];

const plantUse = {
  tolsi: {illustration:'infusion', part:'Feuilles', form:'Tisane', detail:'La fiche réunionnaise rapporte l’usage de tisanes de feuilles. L’extrait standardisé de l’essai sur le stress correspond à une préparation différente.'},
  citronnelle: {illustration:'infusion', part:'Feuilles', form:'Tisane', detail:'La fiche décrit l’usage de feuilles en tisane. L’huile essentielle est une préparation concentrée distincte.'},
  banian: {illustration:'extrait', part:'Racines aériennes et écorce', form:'Extraits étudiés', detail:'Les publications citées portent sur des extraits chez le rat. La rubrique décrit ces formes pour comprendre les études.'},
  chiendent: {illustration:'cataplasme', part:'Feuilles, plante entière ou rhizomes selon la source', form:'Tisane et cataplasme rapportés', detail:'La fiche décrit des tisanes et des cataplasmes. L’étude sur la production d’urine porte sur les rhizomes chez le rat.'},
  noti: {illustration:'bain', part:'Feuilles', form:'Bains traditionnels', detail:'La fiche réunionnaise décrit les feuilles dans des bains traditionnels. Les expérimentations chez le rat utilisaient un extrait aqueux.'},
  'lilas-inde': {illustration:'bain', part:'Feuilles', form:'Usages externes rapportés', detail:'Les bains et cataplasmes figurent dans la fiche. Elle signale des précautions chez les enfants et pendant la grossesse et l’allaitement.'},
  betel: {illustration:'bain', part:'Feuilles', form:'Bains traditionnels', detail:'La fiche rapporte l’usage des feuilles dans des bains. Conserver la distinction entre la feuille, la noix d’arec et la chique de bétel décrite dans les précautions.'},
  ayapana: {illustration:'infusion', part:'Feuilles', form:'Tisane', detail:'La documentation locale décrit la tisane dans les usages digestifs à La Réunion. L’étude citée porte sur une huile essentielle chez la souris.'},
  ambaville: {illustration:'infusion', part:'Feuilles', form:'Tisane', detail:'La documentation locale rapporte l’usage de tisanes. L’étude citée mesure l’activité d’un extrait dans des essais chimiques.'},
  'fleur-jaune': {illustration:'infusion', part:'Sommités fleuries, fleurs ou feuilles', form:'Tisane et usages externes rapportés', detail:'La documentation locale décrit plusieurs formes traditionnelles, dont la tisane. La recherche citée utilise un extrait aqueux chez le poisson-zèbre.'}
};

const reunionBotanyRecords = [
  {
    id:'aloes', image:'botanique-aloes.jpg', photoCredit:["Kevin Faccenda","https://www.inaturalist.org/observations/262170032","cc-by"], name:'Aloès', latin:'Aloe vera', family:'Asphodélacées', type:'Mazambron', color:'green', localStatus:'Exotique',
    tags:['Peau','Démangeaisons'], aliases:'mazambron aloès vrai irritations cutanées piqûres',
    intro:'Une succulente appelée mazambron à La Réunion.',
    botany:'Ses feuilles charnues et dentées forment une rosette. Les fleurs jaunes sont portées par une hampe.',
    tradition:'À La Réunion, le gel transparent de la feuille est associé aux irritations de la peau dans les usages populaires.',
    part:'Gel interne de la feuille', form:'Usage cutané rapporté', illustration:'extrait',
    review:['Synthèse publique','Gel cutané et latex','NCCIH · Aloe Vera','https://www.nccih.nih.gov/health/aloe-vera','Le NCCIH relève quelques résultats sur des gels appliqués sur certaines brûlures. Le latex oral peut provoquer des crampes et une diarrhée.','Les résultats dépendent de la préparation. Le gel et le latex sont deux matières distinctes.']
  },
  {
    id:'bois-d-arnette', image:'botanique-bois-d-arnette.jpg', photoCredit:["Jacek Pietruszewski","https://www.inaturalist.org/observations/142313374","cc-by"], name:'Bois d’Arnette', latin:'Dodonaea viscosa', family:'Sapindacées', type:'Bois de reinette', color:'green', localStatus:'Présence documentée',
    tags:['Articulations','Inflammation'], aliases:'arnette reinette entorse foulure douleurs articulaires rhumatismes',
    intro:'Un arbuste à feuilles résineuses et à fruits ailés, présent dans les Hauts.',
    botany:'Les feuilles varient de largeur selon le milieu. Les fruits secs portent des ailes qui facilitent leur dispersion.',
    tradition:'La documentation réunionnaise décrit des usages externes des feuilles dans des mélanges associés aux douleurs articulaires et aux inflammations.',
    part:'Feuilles', form:'Usage externe rapporté', illustration:'cataplasme'
  },
  {
    id:'bois-d-osto', image:'botanique-bois-d-osto.jpg', photoCredit:["Flavien Saboureau","https://www.inaturalist.org/observations/209860924","cc-by"], name:'Bois d’Osto', latin:'Antirhea borbonica', family:'Rubiacées', type:'Arbre indigène', color:'green', localStatus:'Présence documentée',
    tags:['Diarrhée','Digestion','Peau','Inflammation'], aliases:'osto ousteau diarrhee transit peau',
    intro:'Un petit arbre présent dans les forêts réunionnaises de basse et moyenne altitude.',
    botany:'Les feuilles sont souvent groupées par trois. Ses petits fruits charnus passent du vert au rouge puis au noir.',
    tradition:'Les feuilles apparaissent dans les usages populaires liés à la diarrhée et à certains troubles digestifs. La documentation décrit aussi des usages associés à l’inflammation et des emplois externes pour la peau.',
    part:'Feuilles', form:'Tisane et usages externes rapportés', illustration:'infusion'
  },
  {
    id:'bois-de-joli-coeur', image:'botanique-bois-de-joli-coeur.jpg', photoCredit:["Roland Godon","https://www.inaturalist.org/observations/143634057","cc-by"], name:'Bois de joli cœur', latin:'Pittosporum senacia', family:'Pittosporacées', type:'Bois de mangue marron', color:'gold', localStatus:'Présence documentée',
    tags:['Rhume','Peau'], aliases:'joli coeur mangue marron refroidissement acné',
    intro:'Un arbuste dont les capsules s’ouvrent sur des graines rouge vif.',
    botany:'Les fleurs claires se regroupent à l’extrémité des rameaux. Les feuilles froissées dégagent une odeur marquée.',
    tradition:'Les feuilles figurent dans des mélanges dits de refroidissement et dans des emplois externes associés à l’acné.',
    part:'Feuilles', form:'Usages traditionnels rapportés', illustration:'cataplasme'
  },
  {
    id:'calendula', image:'botanique-calendula.jpg', photoCredit:["Observation iNaturalist","https://www.inaturalist.org/observations/104893062","cc0"], name:'Calendula', latin:'Calendula officinalis', family:'Astéracées', type:'Souci officinal', color:'gold', localStatus:'Cultivé',
    tags:['Peau','Inflammation'], aliases:'souci officinal irritation cutanee coup de soleil',
    intro:'Une plante de jardin aux capitules jaunes ou orange.',
    botany:'Les capitules réunissent de nombreuses petites fleurs. Les feuilles allongées alternent sur la tige.',
    tradition:'Le souci est décrit dans la documentation réunionnaise pour des emplois externes sur la peau.',
    part:'Capitules floraux', form:'Usage cutané rapporté', illustration:'cataplasme',
    review:['Monographie · Usage traditionnel','Fleurs de souci et peau','Agence européenne des médicaments · Calendulae flos','https://www.ema.europa.eu/en/medicines/herbal/calendulae-flos','La monographie retient un usage traditionnel de préparations définies pour certaines irritations cutanées mineures.','L’évaluation repose sur l’ancienneté de l’usage et les données cliniques demeurent insuffisantes.']
  },
  {
    id:'change-ecorce', image:'botanique-change-ecorce.jpg', photoCredit:["Jacek Pietruszewski","https://www.inaturalist.org/observations/142319525","cc-by"], name:'Change-écorce', latin:'Aphloia theiformis', family:'Aphloiacées', type:'Goyave marron', color:'green', localStatus:'Indigène',
    tags:['Fièvre','Articulations','Digestion'], aliases:'change ecorce goyave marron rhumatismes',
    intro:'Un arbuste indigène à l’écorce qui se détache par plaques.',
    botany:'Ses feuilles adultes sont coriaces et dentées. Ses fleurs claires portent de nombreuses étamines.',
    tradition:'La documentation locale cite ses feuilles dans les usages populaires associés à la fièvre et à certains inconforts digestifs ou articulaires.',
    part:'Feuilles', form:'Tisane rapportée', illustration:'infusion'
  },
  {
    id:'curcuma', image:'botanique-curcuma.jpg', photoCredit:["Observation iNaturalist","https://www.inaturalist.org/observations/126922765","cc0"], name:'Curcuma', latin:'Curcuma longa', family:'Zingibéracées', type:'Safran-pays', color:'gold', localStatus:'Cultivé',
    tags:['Digestion','Ballonnements'], aliases:'safran pays safran pei rhizome curcumine pesanteur',
    intro:'Le safran-pays, reconnaissable à son rhizome orange.',
    botany:'La plante porte de grandes feuilles engainantes. Le rhizome souterrain se ramifie et possède une chair orange.',
    tradition:'Le rhizome est une épice de la cuisine réunionnaise. Il figure aussi parmi les usages traditionnels liés au confort digestif.',
    part:'Rhizome', form:'Préparations traditionnelles rapportées', illustration:'infusion',
    review:['Monographie · Usage traditionnel','Rhizome et confort digestif','Agence européenne des médicaments · Curcumae longae rhizoma','https://www.ema.europa.eu/en/medicines/herbal/curcumae-longae-rhizoma','La monographie décrit un usage traditionnel pour des gênes digestives légères, notamment les sensations de plénitude et les flatulences.','Cette conclusion concerne des préparations définies et repose sur l’usage traditionnel.']
  },
  {
    id:'geranium-bourbon', image:'botanique-geranium-bourbon.jpg', photoCredit:["Igor Balashov","https://www.inaturalist.org/observations/214827777","cc-by"], name:'Géranium Bourbon', latin:'Pelargonium × asperum', family:'Géraniacées', type:'Géranium rosat', color:'violet', localStatus:'Cultivé',
    tags:['Peau','Articulations','Gonflement'], aliases:'geranium rosat bourbon oedeme irritation cutanee rhumatismes',
    intro:'Un géranium rosat cultivé dans les Hauts de La Réunion.',
    botany:'Ses fleurs sont rose pâle et ses feuilles dégagent une odeur de rose lorsqu’on les froisse.',
    tradition:'La documentation locale mentionne la plante dans des usages associés aux irritations cutanées, aux douleurs articulaires et aux gonflements.',
    part:'Parties aériennes', form:'Usages externes rapportés', illustration:'extrait'
  },
  {
    id:'romarin', image:'botanique-romarin.jpg', photoCredit:["Observation iNaturalist","https://www.inaturalist.org/observations/106603616","cc0"], name:'Romarin', latin:'Salvia rosmarinus', family:'Lamiacées', type:'Arbrisseau aromatique', color:'green', localStatus:'Cultivé',
    tags:['Stress','Digestion','Ballonnements','Douleurs musculaires','Articulations'], aliases:'rosmarinus officinalis sezisman romarin courbatures',
    intro:'Un arbrisseau aromatique aux feuilles fines et aux fleurs bleu pâle.',
    botany:'Les feuilles persistantes sont étroites, avec un revers plus clair. Les fleurs s’insèrent près de la base des feuilles.',
    tradition:'À La Réunion, la tisane « sézisman » fait partie des usages rapportés après une frayeur. D’autres usages concernent le confort digestif et les douleurs musculaires ou articulaires.',
    part:'Feuilles', form:'Tisane et usages externes rapportés', illustration:'infusion',
    review:['Monographie · Usage traditionnel','Feuille de romarin et digestion','Agence européenne des médicaments · Rosmarini folium','https://www.ema.europa.eu/en/medicines/herbal/rosmarini-folium','La monographie examine notamment l’usage de la feuille pour certaines gênes digestives.','La conclusion s’appuie sur l’ancienneté de l’usage et concerne des préparations définies.']
  },
  {
    id:'verveine-citronnelle', image:'botanique-verveine-citronnelle.jpg', photoCredit:["Nick Butcher","https://www.inaturalist.org/observations/231383917","cc-by"], name:'Verveine citronnelle', latin:'Aloysia citrodora', family:'Verbénacées', type:'Verveine odorante', color:'violet', localStatus:'Cultivée',
    tags:['Sommeil','Stress','Digestion','Ballonnements'], aliases:'vervene verven sitronel aloysia triphylla endormissement insomnie',
    intro:'Un arbuste de jardin aux feuilles parfumées au citron.',
    botany:'Les feuilles étroites sont souvent groupées par trois. Les petites fleurs claires forment des grappes terminales.',
    tradition:'La verveine citronnelle est citée dans les tisanes du soir et dans les usages liés au confort digestif. La monographie européenne mentionne aussi le stress léger parmi les usages traditionnels.',
    part:'Feuilles', form:'Tisane rapportée', illustration:'infusion',
    review:['Monographie · Usage traditionnel','Feuilles, sommeil et digestion','Agence européenne des médicaments · Verbenae citriodorae folium','https://www.ema.europa.eu/en/medicines/herbal/verbenae-citriodorae-folium','La monographie décrit des usages traditionnels en lien avec le stress léger, le sommeil et certains troubles digestifs mineurs.','La portée de l’évaluation est limitée aux préparations décrites dans la monographie.']
  }
];

const exampleArticles = {
  aloes:['Le gel d’aloès dans les jardins créoles','L’article imaginaire propose de comparer la texture et la conservation de différents gels.'],
  'bois-d-arnette':['Feuilles résineuses du bois d’Arnette','L’article imaginaire décrit un protocole de comparaison des feuilles selon l’altitude.'],
  'bois-d-osto':['Transmission des savoirs autour du bois d’Osto','L’article imaginaire esquisse une enquête orale sur l’évolution des usages familiaux.'],
  'bois-de-joli-coeur':['Parfum des feuilles et mémoire du joli cœur','L’article imaginaire présente un protocole pour décrire les odeurs des feuilles et les noms locaux.'],
  calendula:['Observer les capitules du souci','L’article imaginaire propose une comparaison de la couleur des fleurs selon leur stade de développement.'],
  'change-ecorce':['Suivre le renouvellement de l’écorce en milieu humide','L’article imaginaire présente un suivi photographique de l’écorce au fil des saisons.'],
  curcuma:['Le safran-pays du jardin à la cuisine','L’article imaginaire décrit un projet de collecte des noms créoles et des pratiques culinaires du curcuma.'],
  'geranium-bourbon':['Cartographier les savoir-faire du géranium rosat','L’article imaginaire esquisse une enquête auprès de cultivateurs sur le vocabulaire et l’histoire locale du géranium Bourbon.'],
  romarin:['Le romarin dans les carnets de tisanes','L’article imaginaire propose d’étudier la place du romarin et du mot « sézisman » dans des carnets familiaux.'],
  'verveine-citronnelle':['Arômes et usages du soir de la verveine citronnelle','L’article imaginaire décrit une enquête sur les habitudes autour des boissons du soir.']
};

for (const [index,record] of reunionBotanyRecords.entries()) {
  const {id, part, form, illustration, review, ...plant} = record;
  const fields = ['kind','title','citation','url','result','limit'];
  const research = review ? [Object.fromEntries(fields.map((field,index)=>[field,review[index]]))] : [];
  const [title,result] = exampleArticles[id];
  research.push({
    kind:'Article fictif', title, result,
    citation:`Collectif des Cahiers botaniques · Revue fictive · 2026, n° ${index+1}`,
    limit:'Aucun résultat scientifique ne découle de cet exemple.'
  });
  plants.push({
    ...plant,id,
    traditionUrl:`https://www.aplamedom.fr/les-plantes-medicinales-de-la-reunion/${id}/`,
    traditionReference:'Documentation réunionnaise',
    evidence:review ? review[5] : 'Le lien entre cette plante et ces symptômes est tiré de la documentation des usages traditionnels.',
    research,
    usage:{part,form,illustration}
  });
}
