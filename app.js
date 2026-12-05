const paths = {
  leaf: '<path d="M20 4c-8-1-15 3-15 10a5 5 0 0 0 5 5c7 0 11-7 10-15Z"/><path d="M4 21 15 10"/>',
  home: '<path d="m3 10 9-7 9 7v10H3Z"/><path d="M9 20v-6h6v6"/>',
  search: '<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/>',
  heart: '<path d="M20.5 5.8a4.8 4.8 0 0 0-6.8 0L12 7.5l-1.7-1.7a4.8 4.8 0 0 0-6.8 6.8l1.7 1.7L12 21l6.8-6.7 1.7-1.7a4.8 4.8 0 0 0 0-6.8Z"/>',
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  back: '<path d="M20 12H5m6-6-6 6 6 6"/>',
  wind: '<path d="M3 8h13a2 2 0 1 0-2-2m-11 6h16a2 2 0 1 1-2 2M3 16h8a2 2 0 1 1-2 2"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
  drop: '<path d="M12 3c3 4 6 7.5 6 11a6 6 0 0 1-12 0c0-3.5 3-7 6-11Z"/>',
  moon: '<path d="M20.4 15.7A9 9 0 0 1 8.3 3.6a9 9 0 1 0 12.1 12.1Z"/>',
  user: '<circle cx="12" cy="8" r="3.3"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/>',
  journal: '<rect x="5" y="3" width="15" height="18" rx="2"/><path d="M5 7H3m2 5H3m2 5H3m6-8h7m-7 4h7"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="16" rx="3"/><path d="M7.5 3v4m9-4v4M4 10h16m-12 5h2m4 0h2"/>',
  pin: '<path d="M19 10c0 5-7 10-7 10s-7-5-7-10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  infusion: '<path d="M4 9h13v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4Zm13 1h2a2 2 0 1 1 0 4h-2M3 22h16M8 3v3m5-4v4"/>',
  bain: '<path d="M3 12h18a7 7 0 0 1-7 7h-4a7 7 0 0 1-7-7Zm4 9h10M7 7c2-2 3-2 5 0s3 2 5 0"/>',
  cataplasme: '<rect x="4" y="5" width="16" height="14" rx="3"/><path d="M7 9h10m-10 3h10m-10 3h10"/>',
  extrait: '<path d="M9 3h6m-5 0v7l-5 8a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-8V3M8 15h8"/>',
  measure: '<path d="M5 8h14l2 12H3ZM12 8V5m-2 0a2 2 0 1 1 4 0M9 15h6"/>',
  frequency: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  shield: '<path d="M12 3 4 6v5c0 5 3 8 8 10 5-2 8-5 8-10V6Z"/><path d="M12 8v4m0 4v.1"/>',
  body: '<circle cx="12" cy="4" r="2"/><path d="M4 8l5 2h6l5-2m-8 2v5m-3 6 3-6 3 6"/>',
  compare: '<path d="M3 5h7v14H3zm11 0h7v14h-7z"/>',
  sparkle: '<path d="M12 2c0 6 4 10 10 10-6 0-10 4-10 10 0-6-4-10-10-10 6 0 10-4 10-10Z"/>'
};
const icon = (name) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.sparkle}</svg>`;
const main = document.querySelector('main');
const nav = document.querySelector('nav');
let historyBackPending = false;
const appHistory = window.history;
const theme = window.tradiTheme;
const themeOptions = [['system','Système'],['light','Clair'],['dark','Sombre']];
function updateThemeControls() {
  const button = document.querySelector('[data-theme-toggle]');
  button.innerHTML = icon(theme.dark ? 'sun' : 'moon');
  button.setAttribute('aria-label',theme.dark ? 'Activer le thème clair' : 'Activer le thème sombre');
  document.querySelectorAll('[data-theme-choice]').forEach(option => {
    option.setAttribute('aria-pressed',String(option.dataset.themeChoice === theme.choice));
  });
}
theme.subscribe(updateThemeControls);
const toast = document.querySelector('.toast');
const about = document.querySelector('#about');
let atlasController;
const compareDialog = document.querySelector('#compare');
const medicalNote = () => `<aside class="medical-note">${icon('shield')}<div><strong>Tradi'Plant ne remplace pas un médecin.</strong><p>L’application présente des usages documentés et des recherches. Pour un symptôme ou une question de traitement, consultez un professionnel de santé.</p></div></aside>`;
const topics = [
  ['Fièvre', 'sun', 'temperature|fievre|fievreux|fievreuse|frissons'],
  ['Inflammation', 'sparkle', 'inflammation|inflammations|enfle|enflee|gonflement|oedeme'],
  ['Douleurs musculaires', 'body', 'douleur musculaire|douleurs musculaires|muscle|muscles|courbature|courbatures'],
  ['Rhume', 'drop', 'rhume|nez bouche|nez qui coule|enrhumement'],
  ['Toux', 'wind', 'toux|tousse|tousser|quinte'],
  ['Digestion', 'leaf', 'digestion|indigestion|diarrhee|mal au ventre|mal de ventre|maux de ventre|estomac|ballonnement|ballonnements'],
  ['Articulations', 'body', 'articulation|articulations|douleurs articulaires|douleur articulaire|rhumatisme|rhumatismes'],
  ['Peau', 'drop', 'peau|demangeaison|demangeaisons|irritation cutanee|eczema'],
  ['Diarrhée', 'leaf', 'diarrhee|selles liquides'],
  ['Ballonnements', 'leaf', 'ballonnement|ballonnements|flatulence|flatulences|gaz'],
  ['Démangeaisons', 'drop', 'demangeaison|demangeaisons|prurit|ca gratte'],
  ['Gonflement', 'sparkle', 'gonflement|gonfle|enfle|oedeme'],
  ['Douleurs de règles', 'body', 'douleurs de regles|regles douloureuses|douleur menstruelle|crampes menstruelles|dysmenorrhee'],
  ['Stress', 'wind', 'stress|stresse|stressee'],
  ['Sommeil', 'moon', 'sommeil|insomnie|dormir|je dors mal'],
  ['Usages diurétiques', 'drop', 'diuretique|diuretiques'],
  ['Rituels', 'sparkle', 'rituel|rituels|offrande|offrandes']
];
const tabs = [['accueil','home','Accueil'], ['explorer','search','Explorer'], ['corps','body','Symptômes'], ['journal','journal','Journal'], ['actualites','calendar','Actualités'], ['favoris','heart','Favoris']];
const normalize = (value) => value.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
let favorites = new Set();
try {
  const saved = JSON.parse(localStorage.getItem('flora-favorites') || '[]');
  if (Array.isArray(saved)) favorites = new Set(saved.filter(id => plants.some(plant => plant.id === id)));
} catch {}
let query = '';
let filter = '';
let toastTimeout;
const plantURL = (plant) => '#plante/' + plant.id;
const evidenceLabel = (plant, selected = []) => {
  const categories = selected.filter(topic => plant.tags.includes(topic));
  if (categories.length && categories.every(topic => plant.clinicalTopics?.includes(topic))) return 'Étude chez l’humain';
  const preclinical = categories.length ? categories.every(topic => plant.preclinicalTopics?.includes(topic)) : plant.id === 'banian';
  return preclinical ? 'Recherche préclinique' : 'Usage traditionnel documenté';
};
function findTopics(value) {
  const clean = normalize(value);
  if (!clean) return [];
  return topics.filter(([name,,words]) => [normalize(name), ...words.split('|')].some(pattern =>
    (' '+clean+' ').includes(' '+pattern+' ') || clean.length>=3 && pattern.startsWith(clean)));
}
const topicURL = (topic) => '#explorer/' + encodeURIComponent(topic);
const favoriteButton = (plant, position = '') => {
  const active = favorites.has(plant.id);
  return `<button class="icon-button ${position}" data-favorite="${plant.id}" aria-pressed="${active}" aria-label="${active ? 'Retirer des favoris' : 'Ajouter aux favoris'} · ${plant.name}">${icon('heart')}</button>`;
};
function plantPhoto(plant,alt='',lazy=false) {
  return `<img src="./${plant.image}" alt="${alt}" ${lazy?'loading="lazy"':''}>`;
}

const card = (plant, contextual = []) => `<article class="card">
  <a href="${plantURL(plant)}"><div class="thumb">${plantPhoto(plant,'',true)}</div>
    <div class="card-copy"><span class="label ${plant.color}">${plant.type}</span><h3>${plant.name}</h3><em>${plant.latin}</em>
    ${contextual.length ? `<span class="result-context">${evidenceLabel(plant,contextual)}</span>` : ''}</div>
  </a>${favoriteButton(plant, 'favorite')}</article>`;
const grid = (items, contextual = []) => `<div class="cards">${items.map(plant => card(plant, contextual)).join('')}</div>`;
const empty = (symbol, title, description, action) => `<div class="empty">${icon(symbol)}<h2>${title}</h2><p>${description}</p>${action}</div>`;

function renderHome() {
  const plant = plants[0];
  main.innerHTML = `<div class="heading home-title"><div><div class="eyebrow">LA RÉUNION</div><h1><span class="home-greeting"></span></h1><p>Découvrez les plantes et les traditions qui les entourent.</p></div></div>
  <div class="hero-grid"><article class="hero"><img src="./tolsi-hero.jpg" alt=""><div class="hero-copy"><div class="eyebrow">PLANTE À LA UNE</div><h2>Le Tolsi</h2><p>${plant.intro}</p><a class="cta" href="${plantURL(plant)}">Ouvrir la fiche ${icon('arrow')}</a></div></article>
  <a class="portal" href="#corps"><div class="portal-copy"><h2>Explorer les symptômes</h2><span class="portal-action">Accès direct ${icon('arrow')}</span></div><div class="portal-visual" aria-hidden="true"><img src="./atlas-personnage.png" alt=""></div></a></div>
  <section><div class="section-title"><h2>Les plantes</h2><a href="#explorer">Tout explorer ↗</a></div>${grid(plants)}</section>
  ${medicalNote()}`;
  main.querySelector('.home-greeting').textContent = profile.name === defaultProfileName ? 'Bonjour' : `Bonjour ${profile.name.split(/\s+/)[0]}`;
}

function renderResults() {
  const terms = normalize(query).split(' ').filter(Boolean);
  const suggested = findTopics(query);
  const related = suggested.map(([name]) => name);
  const matches = plants.filter(plant => {
    if (filter && !plant.tags.includes(filter)) return false;
    const indexed = normalize([plant.name,plant.latin,plant.type,plant.family,plant.aliases,...plant.tags].join(' '));
    return terms.every(term => indexed.includes(term)) || related.some(topic => plant.tags.includes(topic));
  });
  const selected = (filter ? [filter] : related).filter(topic => topic !== 'Rituels');
  document.querySelector('#result-count').textContent = matches.length === 1 ? '1 plante trouvée' : `${matches.length} plantes trouvées`;
  document.querySelector('#results').innerHTML = matches.length ? grid(matches,selected) :
    empty('search','Aucun résultat','Essaie le nom de la plante ou un mot comme « courbatures ».','<button class="cta" data-reset>Afficher toutes les plantes</button>');
  document.querySelector('.clear').hidden = !query && !filter;
}

function renderSearch() {
  main.innerHTML = `<div class="heading"><div><h1>Explorer<span class="brand-dot">.</span></h1><p>Recherche une plante, un symptôme ou un usage traditionnel.</p></div></div>
  <div class="search-box">${icon('search')}<input id="query" type="search" enterkeyhint="search" autocomplete="off" placeholder="Ex. courbatures, fièvre, ayapana…" aria-label="Nom de plante, symptôme ou tradition"><button class="clear" data-clear aria-label="Effacer la recherche" hidden>×</button></div>
  <p class="results-title" id="result-count" role="status"></p><div id="results"></div>
  ${medicalNote()}`;
  const input = document.querySelector('#query');
  input.value = query;
  input.addEventListener('input', () => {
    query = input.value;
    if (filter && query.trim()) {
      filter = '';
      appHistory?.replaceState(appHistory.state,'','#explorer');
      renderedHash = location.hash;
    }
    renderResults();
  });
  renderResults();
}

function plantCount(topic) {
  const count = plants.filter(plant => plant.tags.includes(topic)).length;
  return `${count} fiche${count === 1 ? '' : 's'}`;
}

function showRegion(id,reveal = true,requestedTopic) {
  const region = bodyRegions.find(item => item.id === id);
  const topic = region.topics.includes(requestedTopic) ? requestedTopic : region.topics[0];
  const panel = main.querySelector('.atlas-content');
  panel.hidden = !reveal;
  panel.style.setProperty('--zone-color',region.color);
  panel.innerHTML = `<div class="atlas-result-heading"><span class="example-icon">${icon(region.effect)}</span>
    <div><h2>${topic}</h2><p>${region.label}</p></div></div>
    <p class="atlas-result-description">${region.detail}</p>
    <a class="atlas-result-link" href="${topicURL(topic)}"><span>Voir les plantes</span><small>${plantCount(topic)}</small>${icon('arrow')}</a>`;
  const figure = main.querySelector('.atlas-figure');
  figure.dataset.activeRegion = region.id;
  figure.dataset.activeTopic = topic;
  for (const item of bodyRegions.filter(candidate => candidate.rail)) {
    const label = figure.querySelector(`[data-atlas-label="${item.id}"]`);
    const primary = item.topics[0];
    const displayed = item === region ? topic : primary;
    label.dataset.regionTopic = displayed;
    label.setAttribute('aria-label',`${displayed} · ${item.label}`);
    label.querySelector('.atlas-label-copy strong').textContent = displayed === primary ? item.short || primary : displayed;
  }
  if (atlasController) atlasController.update();
  else positionAtlasLabels(figure,item => item.screen);
  main.querySelectorAll('[data-region]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.region === id && (!button.dataset.regionTopic || button.dataset.regionTopic === topic)));
  });
}

let symptomQuery = '';

function renderAtlasTopics() {
  const groups = [
    ['Autres symptômes localisés',bodyRegions.filter(region => region.rail).flatMap(region => region.topics.slice(1).map(topic => [region,topic]))],
    ['Symptômes généraux',bodyRegions.filter(region => !region.point).map(region => [region,region.topics[0]])]
  ];
  return groups.map(([heading,items]) => `<section class="atlas-topic-group"><h2>${heading}</h2>
    <div class="atlas-examples">${items.map(([region,topic]) => `<button class="example" type="button" style="--example-color:${region.color}" data-region="${region.id}" data-region-topic="${topic}" aria-pressed="false"><span class="example-icon">${icon(region.effect)}</span><span>${topic}</span></button>`).join('')}</div>
  </section>`).join('');
}

function renderSymptomDirectory() {
  main.innerHTML = `<div class="heading"><div><h1>Symptômes<span class="brand-dot">.</span></h1><p>Touche un cartouche sur la carte ou recherche un symptôme.</p></div></div>
    <form class="search-box symptom-directory-search" id="symptom-directory-search" role="search">
      ${icon('search')}<input id="symptom-directory-query" type="search" placeholder="Ex. courbatures, fièvre…" aria-label="Rechercher un symptôme" autocomplete="off"><button type="submit" aria-label="Lancer la recherche">${icon('arrow')}</button>
    </form>
    <div class="symptom-directory-grid"><div class="symptom-directory-model">
      ${renderAtlasStage()}
      <section class="atlas-content" aria-live="polite" hidden></section>
    </div><section class="symptom-directory-results" aria-label="Thèmes de symptômes"></section></div>
    ${medicalNote()}`;
  const form = main.querySelector('#symptom-directory-search');
  const input = form.querySelector('input');
  const results = main.querySelector('.symptom-directory-results');
  input.value = symptomQuery;
  function update() {
    symptomQuery = input.value;
    const found = findTopics(symptomQuery).map(([name]) => name);
    const typed = Boolean(normalize(symptomQuery));
    if (!typed) {
      results.innerHTML = renderAtlasTopics();
      const figure = main.querySelector('.atlas-figure');
      const selected = figure.dataset.activeRegion;
      if (selected) showRegion(selected,!main.querySelector('.atlas-content').hidden,figure.dataset.activeTopic);
      return;
    }
    results.innerHTML = found.length ? `<h2>Thèmes correspondants</h2>${proposalLinks(found)}`
      : '<p class="symptom-directory-empty" role="status">Aucun thème trouvé. Lance la recherche pour consulter les fiches.</p>';
  }
  input.addEventListener('input',update);
  form.addEventListener('submit',event => {
    event.preventDefault();
    openScreen('#explorer',symptomQuery.trim());
  });
  update();
  mountAtlas(false);
}

function renderAtlas() {
  main.innerHTML = `<div class="heading"><div><h1>Carte du corps<span class="brand-dot">.</span></h1><p>Touche une étiquette pour explorer un symptôme. Glisse sur le personnage pour le tourner.</p></div></div>
  <div class="atlas-grid">
    ${renderAtlasStage()}
    <div class="atlas-panel">
      ${renderAtlasTopics()}
      <section class="atlas-content" aria-live="polite"></section>${medicalNote()}</div>
  </div>`;
  mountAtlas(true);
}

function renderAtlasStage() {
  return `<section class="atlas-stage" aria-label="Personnage interactif">
      <div class="atlas-scene">
        <div class="atlas-figure" tabindex="0" role="group" aria-label="Modèle 3D. Utilise les flèches du clavier pour le tourner." aria-keyshortcuts="ArrowLeft ArrowRight Home">
          <img src="./atlas-personnage.png" alt="Personnage en tenue colorée en posture d’équilibre, vu de face">
          <canvas aria-hidden="true"></canvas>
          <svg class="atlas-line" viewBox="0 0 100 100" aria-hidden="true">
            ${bodyRegions.filter(region => region.rail).map(region => `<polyline data-atlas-link="${region.id}" style="--zone-color:${region.color}" vector-effect="non-scaling-stroke"></polyline>`).join('')}
          </svg>
          ${bodyRegions.filter(region => region.rail).map(region => `<button type="button" class="atlas-label" data-atlas-label="${region.id}" data-region="${region.id}" data-side="${region.rail[0]}" style="--zone-color:${region.color};--rail-y:${region.rail[1]}%" aria-label="${region.topics[0]} · ${region.label}" aria-pressed="false"><span class="atlas-label-icon">${icon(region.effect)}</span><span class="atlas-label-copy"><strong>${region.short || region.topics[0]}</strong><small>${region.mapLabel || region.label}</small></span></button>`).join('')}
        </div>
      </div>
      <p class="atlas-status" role="status"></p>
    </section>`;
}

function mountAtlas(reveal) {
  showRegion('thorax',reveal);
  atlasController = createBodyAtlas(main.querySelector('.atlas-stage'));
}

function openCompare() {
  const saved = plants.filter(plant => favorites.has(plant.id));
  if (saved.length < 2) return;
  compareDialog.innerHTML = `<div class="dialog-head"><h2 id="compare-title">Comparer mes plantes</h2><button class="icon-button" data-close aria-label="Fermer">×</button></div>
    <div class="compare-grid">${saved.map(plant => `<article class="compare-card">
      ${plantPhoto(plant)}<h3><a href="${plantURL(plant)}" data-close>${plant.name}</a></h3><em>${plant.latin}</em>
      <div class="compare-topics">${plant.tags.filter(tag => tag !== 'Rituels').join(' · ')}</div>
      <strong>${evidenceLabel(plant)}</strong><p>${plant.evidence}</p>
    </article>`).join('')}</div>`;
  compareDialog.showModal();
}

function renderFavorites() {
  const saved = plants.filter(plant => favorites.has(plant.id));
  main.innerHTML = `<div class="heading"><div><h1>Mes favoris<span class="brand-dot">.</span></h1><p>Retrouvez les plantes que vous avez mises de côté.</p></div></div>
  ${saved.length > 1 ? `<button class="cta compare-button" data-compare>${icon('compare')} Comparer mes plantes</button>` : ''}
  ${saved.length ? grid(saved) : empty('heart', 'Votre carnet est vide', 'Touchez le cœur d’une fiche pour la retrouver ici.', '<a class="cta" href="#explorer">Explorer les plantes</a>')}`;
}

const profileKey = 'tradiplant-profile-v1';
const defaultProfileName = 'Visiteur';
let profile = {name:defaultProfileName,photo:''};
try {
  const saved = JSON.parse(localStorage.getItem(profileKey) || 'null');
  if (saved && typeof saved.name === 'string' && typeof saved.photo === 'string') {
    profile = {name:saved.name.trim().slice(0,40) || defaultProfileName,photo:/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(saved.photo) ? saved.photo : ''};
  }
} catch {}

function paintAvatar(element,photo,name) {
  if (photo) {
    element.innerHTML = `<img src="${photo}" alt="">`;
    return;
  }
  const words = (name.trim() || defaultProfileName).split(/\s+/);
  const initials = words.length > 1 ? [words[0],words.at(-1)] : words;
  element.textContent = initials.map(word => Array.from(word)[0]).join('').toLocaleUpperCase('fr');
}

function profilePhoto(file) {
  if (!file.type.startsWith('image/') || file.size > 18*1024*1024) {
    return Promise.reject(new Error('Sélectionne une image de moins de 18 Mo.'));
  }
  return new Promise((resolve,reject) => {
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      URL.revokeObjectURL(url);
      try {
        const size = Math.min(image.naturalWidth,image.naturalHeight);
        const canvas = document.createElement('canvas');
        canvas.width = canvas.height = 320;
        canvas.getContext('2d').drawImage(image,(image.naturalWidth-size)/2,(image.naturalHeight-size)/2,size,size,0,0,320,320);
        resolve(canvas.toDataURL('image/jpeg',.88));
      } catch (error) {reject(error);}
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Impossible d’ouvrir cette image. Essaie une photo JPEG ou PNG.'));
    };
    image.src = url;
  });
}

function renderProfile() {
  main.innerHTML = `<div class="heading"><div><h1>Mon profil<span class="brand-dot">.</span></h1><p>Personnalise ton herbier sur cet appareil.</p></div></div>
    <form class="profile-form" id="profile-form">
      <div class="profile-row"><span class="profile-avatar"></span><div>
        <strong class="profile-identity"></strong><label class="profile-photo-label" for="profile-photo">Choisir une photo</label>
        <input id="profile-photo" type="file" accept="image/*">
        <button type="button" class="plain" id="profile-remove">Retirer la photo</button>
      </div></div>
      <label class="profile-name" for="profile-name">Nom affiché</label>
      <input id="profile-name" type="text" autocomplete="nickname" maxlength="40" placeholder="Ton prénom ou pseudo">
      <button class="cta" id="profile-save" type="submit">Enregistrer mon profil</button>
      <p class="profile-status" role="status"></p>
    </form>
    <section class="profile-appearance" aria-labelledby="profile-theme-title">
      <h2 id="profile-theme-title">Apparence</h2>
      <div class="theme-options" aria-label="Choisir un thème">${themeOptions.map(([mode,label]) =>
        `<button type="button" class="chip" data-theme-choice="${mode}" aria-pressed="${theme.choice===mode}">${label}</button>`).join('')}</div>
    </section>
    <a class="profile-favorites" href="#favoris">${icon('heart')}<span>Mes favoris<small>${favorites.size} plante${favorites.size === 1 ? '' : 's'} enregistrée${favorites.size === 1 ? '' : 's'}</small></span>${icon('arrow')}</a>`;
  const form = main.querySelector('#profile-form');
  const avatar = form.querySelector('.profile-avatar');
  const fileInput = form.querySelector('#profile-photo');
  const name = form.querySelector('#profile-name');
  const remove = form.querySelector('#profile-remove');
  const save = form.querySelector('#profile-save');
  const status = form.querySelector('.profile-status');
  let photo = profile.photo;
  let photoRequest = 0;
  name.value = profile.name;
  function preview() {
    paintAvatar(avatar,photo,name.value);
    form.querySelector('.profile-identity').textContent = name.value.trim() || defaultProfileName;
    remove.hidden = !photo;
  }
  preview();
  name.addEventListener('input',preview);
  remove.addEventListener('click',() => {
    photoRequest++;
    photo = '';
    fileInput.value = '';
    save.disabled = false;
    status.textContent = '';
    preview();
  });
  fileInput.addEventListener('change',async () => {
    const file = fileInput.files?.[0];
    if (!file) return;
    const request = ++photoRequest;
    save.disabled = true;
    status.textContent = '';
    try {
      const resized = await profilePhoto(file);
      if (request !== photoRequest) return;
      photo = resized;
      preview();
    } catch (error) {
      if (request === photoRequest) status.textContent = error.message || 'Impossible d’ouvrir cette image.';
    } finally {
      if (request === photoRequest) save.disabled = false;
    }
  });
  form.addEventListener('submit',event => {
    event.preventDefault();
    if (save.disabled) return;
    const next = {name:name.value.trim() || defaultProfileName,photo};
    try {
      localStorage.setItem(profileKey,JSON.stringify(next));
      profile = next;
      paintAvatar(document.querySelector('.profile-link'),profile.photo,profile.name);
      preview();
      status.textContent = 'Profil enregistré sur cet appareil.';
    } catch {
      status.textContent = 'Le stockage local est indisponible. Le profil n’a pas été enregistré.';
    }
  });
}

function renderResearch(studies) {
  return `<ul class="research-list">${studies.map(study => `<li class="research-study">
    <span class="research-kind">${study.kind}</span>
    <h2>${study.title}</h2>
    <p>${study.result}</p>
    <p class="research-limit">${study.url?"<strong>Limite de l’étude</strong> ":""}${study.limit}</p>
    ${study.url?`<a class="research-link" href="${study.url}" target="_blank" rel="noopener" aria-label="Lire l’étude de ${study.citation}">${study.citation} <span aria-hidden="true">↗</span></a>`:`<p class="research-citation">${study.citation}</p>`}
  </li>`).join('')}</ul>`;
}

const usageImages = {
  infusion:'usage-infusion.jpg', bain:'usage-bain.jpg', cataplasme:'usage-cataplasme.jpg', extrait:'usage-extrait.jpg'
};

function renderPlantUse(plant) {
  const usage = plantUse[plant.id] || plant.usage;
  return `<details class="plant-usage" open><summary>Mode d’utilisation</summary>
    <div class="plant-usage-card">
      <div class="plant-usage-visual">
        <img src="${usageImages[usage.illustration]}" alt="" loading="lazy">
        <span class="plant-usage-symbol">${icon(usage.illustration)}</span>
      </div>
      <div class="plant-usage-copy"><span class="plant-usage-kicker">Forme documentée</span>
        <h2>${usage.form}</h2>
        <p class="plant-usage-part">${icon('leaf')}<span>${usage.part}</span></p>
      </div>
    </div>
    ${usage.detail?`<p class="plant-usage-detail">${usage.detail}</p>`: ''}
  </details>`;
}

const plantPhotoLicenses = {
  'cc0':['CC0','https://creativecommons.org/publicdomain/zero/1.0/'],
  'cc-by':['CC BY 4.0','https://creativecommons.org/licenses/by/4.0/'],
  'cc-by-sa':['CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/']
};

function renderPhotoCredits() {
  const panel = document.querySelector('#photo-credits');
  if (!panel) return;
  panel.innerHTML = plants.filter(plant=>plant.photoCredit).map(plant=>{
    const [author,source,license] = plant.photoCredit;
    const [label,terms] = plantPhotoLicenses[license];
    return `<li><strong>${plant.name}</strong> · <a href="${source}" target="_blank" rel="noopener">${author}</a> · <a href="${terms}" target="_blank" rel="noopener">${label}</a></li>`;
  }).join('');
}

function renderDetail(plant) {
  main.innerHTML = `<article class="detail"><figure class="detail-photo">${plantPhoto(plant,(plant.photoCredit?'Photographie botanique · ':'Illustration botanique · ')+plant.name)}</figure>
  <div class="detail-copy"><div class="detail-head"><span class="label ${plant.color}">${plant.type}</span>${favoriteButton(plant)}</div>
  <h1>${plant.name}</h1><em>${plant.latin} · ${plant.family}</em><p class="intro">${plant.intro}</p>
  <details open><summary>Botanique</summary><p>${plant.botany}</p></details>
  <details open><summary>Usages et traditions</summary><p>${plant.tradition}</p>${plant.traditionUrl ? `<p><a href="${plant.traditionUrl}" target="_blank" rel="noopener">${plant.traditionReference} ↗</a></p>` : ''}</details>
  ${renderPlantUse(plant)}
  <details open><summary>État des connaissances</summary>${plant.research.some(study=>study.url)?'':`<p>${plant.evidence}</p>`}${plant.research.length?renderResearch(plant.research):''}</details>
  ${plant.precaution ? `<details open><summary>Précautions</summary><p>${plant.precaution}</p><p><a href="${plant.precautionSource}" target="_blank" rel="noopener">Monographie du CIRC ↗</a></p></details>` : ''}
  ${renderPlantMap(plant)}
  ${medicalNote()}</div></article>`;
}

function route(moveFocus = true) {
  renderedHash = location.hash;
  atlasController?.dispose();
  atlasController = undefined;
  const hash = location.hash.slice(1) || document.body?.dataset.startPage || 'accueil';
  const [page, value] = hash.split('/');
  const plant = page === 'plante' && plants.find(item => item.id === value);
  const active = page === 'profil' ? '' : page === 'corps' || page === 'propositions' ? 'corps' : plant ? 'explorer' : tabs.some(([key]) => key === page) ? page : 'accueil';
  nav.innerHTML = tabs.map(([key, symbol, label]) => `<a href="#${key}" class="nav-link" ${key === active ? 'aria-current="page"' : ''}>${icon(symbol)}<span class="nav-label">${label}</span></a>`).join('');
  if (page === 'explorer') {
    filter = topics.find(([name]) => encodeURIComponent(name) === value)?.[0] || '';
    renderSearch();
  } else if (page === 'propositions') {
    renderProposals();
  } else if (page === 'corps') {
    query = '';
    if (value === '3d') renderAtlas();
    else renderSymptomDirectory();
  } else if (plant) {
    renderDetail(plant);
  } else if (page === 'journal') {
    renderJournal();
  } else if (page === 'actualites') {
    renderNews(value);
  } else if (page === 'favoris') {
    renderFavorites();
  } else if (page === 'profil') {
    renderProfile();
  } else {
    renderHome();
  }
  document.querySelector('.profile-link').setAttribute('aria-current',page === 'profil' ? 'page' : 'false');
  document.title = page==='actualites' ? "Actualités · Tradi'Plant" : plant ? `${plant.name} · Tradi'Plant` : "Tradi'Plant — L’herbier vivant";
  const preview = document.getElementById?.('preview-scroll');
  if (preview) preview.scrollTop = 0;
  window.scrollTo(0, 0);
  if (moveFocus) main.focus({preventScroll: true});
}

function canGoBack() {
  const screen = location.hash.slice(1) || document.body?.dataset.startPage || 'accueil';
  return !historyBackPending && (screen !== 'accueil' || appHistory?.state?.tradiDepth > 0);
}

function goBack() {
  const openDialog = [compareDialog,about].find(dialog => dialog.open);
  if (openDialog) {openDialog.close(); return;}
  if (!canGoBack()) return;
  if (appHistory?.state?.tradiDepth > 0) {
    historyBackPending = true;
    appHistory.back();
    return;
  }
  if (appHistory) {
    appHistory.replaceState({tradiDepth:0},'', location.hash === '#corps/3d' || !location.hash && document.body?.dataset.startPage === 'corps/3d' ? '#corps' : '#accueil');
    route();
  } else {
    location.hash = '#accueil';
  }
}

function openScreen(hash,nextQuery = '') {
  if (!appHistory || hash === location.hash) return false;
  const preview = document.getElementById?.('preview-scroll');
  const scroll = preview?.scrollTop ?? window.scrollY ?? 0;
  const depth = appHistory.state?.tradiDepth || 0;
  appHistory.replaceState({tradiDepth:depth,query,scroll},'');
  if (hash.startsWith('#explorer')) query = nextQuery;
  appHistory.pushState({tradiDepth:depth+1,query,scroll:0},'',hash);
  route();
  return true;
}

let edgeSwipe;
document.addEventListener('touchstart',event => {
  edgeSwipe = undefined;
  if (event.touches.length !== 1 || !canGoBack() || event.target.closest('dialog,.atlas-figure,.compare-grid,input')) return;
  const touch = event.touches[0];
  const frame = document.getElementById?.('preview-scroll');
  const left = frame?.getBoundingClientRect().left || 0;
  const offset = touch.clientX-left;
  if (offset < 12 || offset > 35) return;
  edgeSwipe = {id:touch.identifier,x:touch.clientX,y:touch.clientY};
},{passive:true});
document.addEventListener('touchmove',event => {
  if (!edgeSwipe) return;
  const touch = event.touches[0];
  if (event.touches.length !== 1 || touch.identifier !== edgeSwipe.id ||
      Math.abs(touch.clientY-edgeSwipe.y)>34 || touch.clientX-edgeSwipe.x < -12) edgeSwipe = undefined;
},{passive:true});
document.addEventListener('touchcancel',() => {edgeSwipe = undefined;},{passive:true});
document.addEventListener('touchend',event => {
  if (!edgeSwipe) return;
  const start = edgeSwipe;
  edgeSwipe = undefined;
  const touch = [...event.changedTouches].find(item => item.identifier === start.id);
  if (!touch || touch.clientX-start.x < 65 || Math.abs(touch.clientY-start.y)>34) return;
  if (event.cancelable) event.preventDefault();
  goBack();
},{passive:false});

document.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  const link = event.target.closest('a');
  if (link && 'close' in link.dataset) link.closest('dialog').close();
  const href = link?.getAttribute('href');
  if (href?.startsWith('#') && !event.ctrlKey && !event.metaKey && !event.altKey && !event.shiftKey) {
    if (openScreen(href) || href === location.hash) event.preventDefault();
    if (href === '#explorer' && href === renderedHash && query) {
      query = '';
      renderSearch();
    }
    return;
  }
  if (!button) return;
  if (handleProposalChoice(button)) return;
  if ('themeToggle' in button.dataset) {theme.set(theme.dark ? 'light' : 'dark'); return;}
  if (button.dataset.themeChoice) {theme.set(button.dataset.themeChoice); return;}
  if (button.dataset.region) {
    showRegion(button.dataset.region,true,button.dataset.regionTopic);
    main.querySelector('.atlas-content').scrollIntoView?.({block:'nearest'});
    return;
  }
  if ('compare' in button.dataset) openCompare();
  if (button.dataset.favorite) {
    const plant = plants.find(item => item.id === button.dataset.favorite);
    const added = !favorites.has(plant.id);
    if (added) favorites.add(plant.id); else favorites.delete(plant.id);
    try { localStorage.setItem('flora-favorites', JSON.stringify([...favorites])); } catch {}
    toast.textContent = added ? `${plant.name} · ajouté aux favoris` : `${plant.name} · retiré des favoris`;
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => { toast.textContent = ''; }, 2200);
    if (location.hash === '#favoris') {
      renderFavorites();
      (main.querySelector('[data-favorite], .empty a') || main).focus({preventScroll: true});
    } else {
      button.setAttribute('aria-pressed', String(added));
      button.setAttribute('aria-label', `${added ? 'Retirer des favoris' : 'Ajouter aux favoris'} · ${plant.name}`);
    }
  }
  if ('clear' in button.dataset || 'reset' in button.dataset) {
    query = '';
    const input = document.querySelector('#query');
    input.value = '';
    if (filter) {
      appHistory?.replaceState(appHistory.state, '', '#explorer');
      renderedHash = location.hash;
      filter = '';
    }
    renderResults();
    input.focus();
  }
  if ('about' in button.dataset) about.showModal();
  if ('close' in button.dataset) button.closest('dialog').close();
});
for (const dialog of [about, compareDialog]) {
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
}
document.querySelectorAll('[data-icon]').forEach(el => { el.innerHTML = icon(el.dataset.icon); });
let renderedHash;
function handleHistory() {
  historyBackPending = false;
  if (location.hash === renderedHash) return;
  const state = appHistory?.state;
  query = state?.query || '';
  route();
  const preview = document.getElementById?.('preview-scroll');
  if (state?.scroll) {
    if (preview) preview.scrollTop = state.scroll;
    else window.scrollTo(0,state.scroll);
  }
}
window.addEventListener('popstate',handleHistory);
window.addEventListener('hashchange',handleHistory);
paintAvatar(document.querySelector('.profile-link'),profile.photo,profile.name);
renderPhotoCredits();
route(false);
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}
