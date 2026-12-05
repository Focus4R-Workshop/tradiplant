// Selected examples from Kew Plants of the World Online and the local plant documentation.
const reunionMap = ['La Réunion',55.53,-21.12,'Introduite'];
const reunionCultivated = ['La Réunion',55.53,-21.12,'Culture locale documentée'];
const plantRanges = {
  tolsi: [
    ['La Réunion',55.53,-21.12,'Usage local documenté'],
    ['Inde, Pakistan, Népal, Bangladesh et Sri Lanka',79,22,'Aire d’origine'],
    ['Myanmar, Thaïlande, Laos, Cambodge et Vietnam',102,17,'Aire d’origine'],
    ['Sud de la Chine et Taïwan',114,25,'Aire d’origine'],
    ['Indonésie et Philippines',123,3,'Aire d’origine'],
    ['Nouvelle-Guinée, Îles Salomon et Vanuatu',155,-12,'Aire d’origine'],
    ['Gabon',11,-1,'Introduit'],['Kenya',38,0,'Introduit'],
    ['Malawi et Zambie',31,-14,'Introduit'],
    ['Cuba et République dominicaine',-76,20,'Introduit'],
    ['Colombie et Venezuela',-70,7,'Introduit']
  ],
  citronnelle: [
    reunionMap,['Sud de l’Inde et Sri Lanka',78,11,'Aire d’origine'],
    ['Cambodge, Laos, Thaïlande et Vietnam',106,11,'Introduite'],
    ['Madagascar et Comores',46,-16,'Introduite'],['Brésil et Colombie',-62,-4,'Introduite'],['Cuba et République dominicaine',-76,20,'Introduite']
  ],
  banian: [
    ['La Réunion et Maurice',56.5,-20.7,'Introduite'],
    ['Inde, Pakistan, Bangladesh, Népal et Sri Lanka',79,22,'Aire d’origine'],
    ['Laos et Vietnam',105,16,'Introduite'],['Floride',-82,28,'Introduite'],['Jamaïque',-77,18,'Introduite']
  ],
  chiendent: [
    ['Afrique et Méditerranée',20,13,'Aire d’origine'],
    ['La Réunion, Maurice et Rodrigues',57,-20,'Indigène'],
    ['Asie tempérée et subtropicale',99,25,'Aire d’origine'],
    ['Australie',134,-26,'Aire d’origine'],['États-Unis et Mexique',-98,34,'Introduit'],['Brésil et Argentine',-57,-21,'Introduit']
  ],
  noti: [
    ['Du Népal au sud de la Chine',96,24,'Aire d’origine'],
    ['Taïwan et nord du Vietnam',114,22,'Aire d’origine'],
    ['Philippines',122,13,'Introduit'],['Java et Sumatra',104,-5,'Introduit'],['Floride et Texas',-87,28,'Introduit']
  ],
  'lilas-inde': [
    ['Assam (Inde) et Bangladesh',92,25,'Aire d’origine'],
    ['Myanmar, Thaïlande, Laos, Cambodge et Vietnam',102,17,'Aire d’origine'],
    ['La Réunion et Maurice',56.5,-20.7,'Introduit'],
    ['Pakistan',70,29,'Introduit'],['Sri Lanka',80.7,7.6,'Introduit'],
    ['Sénégal et Ghana',-9,12,'Introduit'],['Kenya et Tanzanie',36,-4,'Introduit'],
    ['Cuba',-79.5,22,'Introduit'],['Équateur',-79,-1,'Introduit']
  ],
  betel: [
    ['La Réunion et Maurice',56.5,-20.7,'Introduit'],
    ['Indochine et Asie du Sud-Est insulaire',109,8,'Aire d’origine'],
    ['Inde et Sri Lanka',79,15,'Introduit'],['Madagascar et Comores',47,-14,'Introduit'],['Fidji et Vanuatu',171,-17,'Introduit']
  ],
  ayapana: [
    ['La Réunion et Maurice',56.5,-20.7,'Introduite'],
    ['Équateur, nord du Brésil et Guyane',-66,1,'Aire d’origine'],
    ['Inde et Bangladesh',89,24,'Introduite'],['Philippines et Vietnam',114,14,'Introduite']
  ],
  ambaville: [['La Réunion',55.53,-21.12,'Endémique']],
  'fleur-jaune': [['La Réunion',55.53,-21.12,'Indigène'],['Grande Comore',43.34,-11.68,'Indigène']],
  aloes: [
    ['Nord d’Oman, monts Hajar',57,23,'Aire d’origine'],['La Réunion et Maurice',56.5,-20.7,'Introduite'],
    ['Espagne et Maroc',-5,34,'Introduite'],['Inde et Sri Lanka',78,14,'Introduite'],
    ['Mexique et Caraïbes',-91,20,'Introduite']
  ],
  'bois-d-arnette': [
    ['La Réunion, Maurice et Madagascar',51,-20,'Indigène'],
    ['Kenya et Tanzanie',36,-3,'Aire d’origine'],['Inde et Sri Lanka',78,14,'Aire d’origine'],
    ['Australie',135,-25,'Aire d’origine'],['Mexique et Colombie',-87,12,'Aire d’origine'],
    ['Brésil et Argentine',-56,-17,'Aire d’origine']
  ],
  'bois-d-osto': [
    ['La Réunion et Maurice',56.5,-20.7,'Indigène'],['Madagascar',47,-18,'Indigène']
  ],
  'bois-de-joli-coeur': [
    ['La Réunion et Maurice',56.5,-20.7,'Indigène'],['Seychelles',55,-4,'Indigène'],['Hawaï',-155,20,'Introduit']
  ],
  calendula: [
    ['Espagne',-4,40,'Aire d’origine'],reunionCultivated,
    ['France et Royaume-Uni',0,48,'Introduite'],['Italie et Grèce',18,40,'Introduite'],
    ['Maurice',57.56,-20.28,'Introduite'],['Californie',-120,36,'Introduite'],['Chili et Argentine',-66,-33,'Introduite']
  ],
  'change-ecorce': [
    ['La Réunion et Maurice',56.5,-20.7,'Indigène'],['Madagascar et Comores',46,-15,'Indigène'],
    ['Kenya, Tanzanie et Mozambique',36,-7,'Aire d’origine'],['Afrique du Sud et Eswatini',30,-27,'Aire d’origine']
  ],
  curcuma: [
    ['Sud-ouest de l’Inde',76,12,'Origine cultivée'],['La Réunion et Maurice',56.5,-20.7,'Introduit'],
    ['Sri Lanka',80.7,7.6,'Introduit'],['Asie du Sud-Est',108,11,'Introduit'],
    ['Côte d’Ivoire et Guinée-Bissau',-11,8,'Introduit'],['Cuba et République dominicaine',-76,20,'Introduit']
  ],
  'geranium-bourbon': [reunionCultivated],
  romarin: [
    ['Bassin méditerranéen occidental',2,39,'Aire d’origine'],['Bassin méditerranéen oriental',24,36,'Aire d’origine'],
    reunionCultivated,['Allemagne et Royaume-Uni',3,51,'Introduit'],['Mexique et Texas',-100,27,'Introduit']
  ],
  'verveine-citronnelle': [
    ['Sud de la Bolivie et nord-ouest de l’Argentine',-65,-24,'Aire d’origine'],
    reunionCultivated,['France et Espagne',0,44,'Introduite'],['Chili central et sud du Brésil',-57,-31,'Introduite'],
    ['Mexique et Cuba',-90,21,'Introduite']
  ]
};

const plantMapRelief = './plant-map-relief.jpg';

function renderPlantMap(plant) {
  const regions = plantRanges[plant.id];
  if (!regions?.length) return '';
  const statusGroups = [
    ['plant-map-native','Aire d’origine',['Aire d’origine','Indigène','Endémique']],
    ['plant-map-native','Origine cultivée',['Origine cultivée']],
    ['plant-map-introduced','Exemples de présence après introduction',['Introduit','Introduite']],
    ['plant-map-local','Usage documenté à La Réunion',['Usage local documenté']],
    ['plant-map-local','Culture locale documentée',['Culture locale documentée']]
  ];
  const markerClasses = Object.fromEntries(statusGroups.flatMap(([className,,statuses])=>statuses.map(status=>[status,className])));
  const legend = statusGroups.filter(([,,statuses])=>regions.some(([, , , status])=>statuses.includes(status)));
  return `<section class="plant-map" aria-label="Répartition géographique">
    <div class="plant-map-head"><h2>Où pousse-t-elle ?</h2><span>Repères de présence</span></div>
    <div class="plant-map-view">
      <svg class="plant-map-svg" role="img" aria-labelledby="plant-map-title plant-map-description" viewBox="-180 -90 360 180">
        <title id="plant-map-title">Carte du monde</title>
        <desc id="plant-map-description">${regions.map(([name,,,status])=>`${name} · ${status}`).join('. ')}</desc>
        <image class="plant-map-relief" href="${plantMapRelief}" x="-180" y="-90" width="360" height="180" preserveAspectRatio="none"/>
        <g class="plant-map-pins">
          ${regions.map(([name,x,y,status])=>`<g class="${markerClasses[status] || ''}"><title>${name} · ${status}</title><circle class="plant-map-ring" cx="${x}" cy="${-y}" r="8.75"/><circle class="plant-map-pin" cx="${x}" cy="${-y}" r="3.7"/></g>`).join('')}
        </g>
      </svg>
    </div>
    <div class="plant-map-legend">${legend.map(([className,label])=>`<span class="${className}">${label}</span>`).join('')}</div>
    ${plant.id==='geranium-bourbon'?'<p class="plant-map-context">Hybride horticole cultivé à La Réunion.</p>':''}
  </section>`;
}
