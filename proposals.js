const atlasLayouts = [
  {id:'direct',name:'Accès direct',description:'Choisis un symptôme courant en un geste.'},
  {id:'silhouette',name:'Carte 2D',description:'Les zones s’affichent par bandes. Touche une zone pour choisir un symptôme.'},
  {id:'guided',name:'Par familles',description:'Choisis une famille, puis précise ce que tu ressens.'}
];
const symptomFamilies = [
  {name:'Respiration',icon:'wind',topics:['Toux','Rhume']},
  {name:'Ventre',icon:'leaf',topics:['Digestion','Usages diurétiques']},
  {name:'Muscles et peau',icon:'body',topics:['Douleurs musculaires','Articulations','Peau']},
  {name:'État général',icon:'sun',topics:['Fièvre','Inflammation']}
];
const anatomyZones = [
  {name:'Tête et gorge',start:15,end:44,topics:['Rhume']},
  {name:'Poitrine',start:44,end:58,topics:['Toux']},
  {name:'Ventre et bras',start:58,end:73,topics:['Digestion','Douleurs musculaires','Peau']},
  {name:'Jambes',start:73,end:94,topics:['Articulations']},
  {name:'Corps entier',topics:['Fièvre','Inflammation']}
];
let layoutChoice = 'direct';
let zoneChoice = 0;
let familyChoice = null;

function proposalLinks(names) {
  return `<div class="proposal-topics">${names.map(name => {
    const topic = topics.find(item => item[0] === name);
    return `<a class="proposal-topic" href="${topicURL(name)}">${icon(topic[1])}<span>${name}<small>${plantCount(name)}</small></span>${icon('arrow')}</a>`;
  }).join('')}</div>`;
}

function renderProposalExample() {
  const preview = main.querySelector('.proposal-example');
  if (layoutChoice === 'direct') {
    preview.innerHTML = `<a class="proposal-topic" href="#explorer">${icon('search')}<span>Rechercher un symptôme</span>${icon('arrow')}</a>
      ${proposalLinks(['Fièvre','Inflammation','Douleurs musculaires','Digestion','Toux','Peau','Articulations','Rhume'])}`;
    return;
  }
  if (layoutChoice === 'silhouette') {
    const zone = anatomyZones[zoneChoice];
    preview.innerHTML = `<div class="proposal-map"><div class="proposal-body">
      <img src="./atlas-personnage.png" alt="Personnage de face">
      <div class="proposal-body-zones">${anatomyZones.filter(item => item.start).map((item,index) =>
        `<button class="proposal-band" type="button" data-proposal-zone="${index}" aria-label="${item.name}" aria-pressed="${index===zoneChoice}" style="top:${item.start}%;height:${item.end-item.start}%"></button>`).join('')}</div></div>
      <div class="proposal-zone-list" aria-label="Zones du corps">${anatomyZones.map((item,index) =>
        `<button type="button" class="chip" data-proposal-zone="${index}" aria-pressed="${index===zoneChoice}">${item.name}</button>`).join('')}</div></div>
      <h2 class="proposal-selected">${zone.name}</h2>${proposalLinks(zone.topics)}`;
    return;
  }
  if (familyChoice === null) {
    preview.innerHTML = `<h2 class="proposal-selected">Quelle famille de symptômes ?</h2><div class="proposal-topics">
      ${symptomFamilies.map((family,index) => `<button type="button" class="proposal-topic" data-proposal-family="${index}">${icon(family.icon)}<span>${family.name}</span>${icon('arrow')}</button>`).join('')}</div>`;
    return;
  }
  const family = symptomFamilies[familyChoice];
  preview.innerHTML = `<button type="button" class="plain proposal-family-back" data-proposal-family="-1">${icon('back')} Toutes les familles</button>
    <h2 class="proposal-selected">${family.name}</h2>${proposalLinks(family.topics)}`;
}

function renderProposals() {
  const selected = atlasLayouts.find(layout => layout.id === layoutChoice);
  main.innerHTML = `<div class="heading"><div><h1>Explorer le corps<span class="brand-dot">.</span></h1><p>Compare trois parcours pour accéder aux fiches.</p></div></div>
    <div class="proposal-tabs" aria-label="Variantes de navigation">${atlasLayouts.map(layout =>
      `<button class="chip" type="button" data-proposal-layout="${layout.id}" aria-pressed="${layout.id===layoutChoice}">${layout.name}</button>`).join('')}</div>
    <p class="proposal-description">${selected.description}</p>
    <section class="proposal-example" aria-label="Aperçu interactif"></section>
    <a class="proposal-current" href="#corps/3d">Voir la carte 3D actuelle ${icon('arrow')}</a>`;
  renderProposalExample();
}

function handleProposalChoice(button) {
  if (button.dataset.proposalLayout) {
    layoutChoice = button.dataset.proposalLayout;
    renderProposals();
    main.querySelector(`[data-proposal-layout="${layoutChoice}"]`).focus({preventScroll:true});
    return true;
  }
  if (button.dataset.proposalZone !== undefined) {
    zoneChoice = Number(button.dataset.proposalZone);
    renderProposalExample();
    main.querySelector(`.proposal-zone-list [data-proposal-zone="${zoneChoice}"]`).focus({preventScroll:true});
    return true;
  }
  if (button.dataset.proposalFamily !== undefined) {
    const family = Number(button.dataset.proposalFamily);
    familyChoice = family < 0 ? null : family;
    renderProposalExample();
    main.querySelector(familyChoice === null ? '[data-proposal-family]' : '.proposal-family-back').focus({preventScroll:true});
    return true;
  }
  return false;
}
