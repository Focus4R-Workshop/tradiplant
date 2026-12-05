const newsEvents = [
  {
    id:'foret', category:'Sortie', title:'Sur les sentiers des plantes lontan',
    date:'2027-03-13', hours:'9 h à 11 h 30', place:'Plaine-des-Palmistes',
    image:'./sre-foret.jpg', alt:'Un petit groupe sur un sentier bordé de fougères arborescentes.',
    intro:'Une balade guidée pour observer les plantes et découvrir les récits qui leur sont associés.',
    program:['Observer les espèces rencontrées le long du sentier.', 'Échanger sur les noms créoles et les usages transmis à La Réunion.', 'Dessiner une plante dans un carnet d’observation.']
  },
  {
    id:'herbier', category:'Atelier', title:'Créer son carnet d’herbier',
    date:'2027-04-10', hours:'14 h à 16 h', place:'Saint-Paul',
    image:'./sre-herbier.jpg', alt:'Des feuilles séchées et des carnets ouverts sur une table de travail.',
    intro:'Un atelier pour apprendre à dessiner, décrire et classer des plantes dans un carnet.',
    program:['Observer les détails d’une feuille et les reproduire au crayon.', 'Créer une fiche avec le nom, le lieu et la date d’observation.', 'Composer une planche à partir de spécimens préparés.']
  },
  {
    id:'rencontre', category:'Rencontre', title:'Plantes, mémoires et transmission',
    date:'2027-05-22', hours:'17 h à 18 h 30', place:'Saint-Denis',
    image:'./sre-rencontre.jpg', alt:'Un public écoute une intervenante dans une salle lumineuse.',
    intro:'Une rencontre consacrée à la transmission des savoirs botaniques dans les familles réunionnaises.',
    program:['Écouter des récits sur la place des plantes dans la vie quotidienne.', 'Découvrir comment documenter un témoignage oral.', 'Échanger avec le public autour de ses souvenirs.']
  }
];
const newsFilters = ['Tout', 'Sortie', 'Atelier', 'Rencontre'];
let newsFilter = 'Tout';
const newsRegistrationKey = 'tradiplant-news-registrations-v1';
const newsRegistrations = new Set();
try {
  const saved = JSON.parse(localStorage.getItem(newsRegistrationKey) || '[]');
  if (Array.isArray(saved)) {
    newsEvents.forEach(event=>{if (saved.includes(event.id)) newsRegistrations.add(event.id);});
  }
} catch {}

const eventDate = new Intl.DateTimeFormat('fr-FR',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
const formattedEventDate = event => eventDate.format(new Date(event.date+'T12:00:00Z'));

function newsCard(event, featured) {
  return `<a class="news-card${featured?' news-card-featured':''}" href="#actualites/${event.id}">
    <div class="news-photo"><img src="${event.image}" alt="" ${featured?'':'loading="lazy"'}><span class="news-category">${event.category}</span></div>
    <div class="news-copy">
      <time datetime="${event.date}">${formattedEventDate(event)}</time>
      <h2>${event.title}</h2>
      ${featured?`<p>${event.intro}</p>`:''}
      <div class="news-card-foot"><span>${icon('pin')}${event.place}</span>${icon('arrow')}</div>
    </div>
  </a>`;
}

function renderNews(id) {
  const event = newsEvents.find(item=>item.id===id);
  if (event) {
    const isRegistered = newsRegistrations.has(event.id);
    main.innerHTML = `<article class="news-detail">
      <a class="news-back" href="#actualites">${icon('back')}Toutes les actualités</a>
      <div class="news-photo"><img src="${event.image}" alt="${event.alt}"><span class="news-category">${event.category}</span></div>
      <div class="news-copy">
        <div class="news-fiction">Événement fictif · Illustration générée</div>
        <h1>${event.title}</h1>
        <div class="news-detail-meta"><span>${icon('calendar')}<time datetime="${event.date}">${formattedEventDate(event)}</time></span><span>${icon('frequency')}${event.hours}</span><span>${icon('pin')}${event.place}</span></div>
        <p>${event.intro}</p>
        <h2>Au programme</h2>
        <ul>${event.program.map(item=>`<li>${item}</li>`).join('')}</ul>
        <button class="cta news-register" type="button" data-news-register>${isRegistered?'Annuler mon inscription':'S’inscrire'}</button>
        <p class="news-registration-status" role="status"></p>
      </div>
    </article>`;
    const button = main.querySelector('[data-news-register]');
    const status = main.querySelector('.news-registration-status');
    button.addEventListener('click',()=>{
      const registered = newsRegistrations.has(event.id);
      const next = new Set(newsRegistrations);
      if (registered) next.delete(event.id);
      else next.add(event.id);
      try {
        localStorage.setItem(newsRegistrationKey,JSON.stringify([...next]));
      } catch {
        status.textContent = 'Stockage indisponible. Réessaie depuis un navigateur qui autorise le stockage local.';
        return;
      }
      if (registered) newsRegistrations.delete(event.id);
      else newsRegistrations.add(event.id);
      button.textContent = registered ? 'S’inscrire' : 'Annuler mon inscription';
      status.textContent = '';
    });
    return;
  }
  main.innerHTML = `<div class="heading"><div><h1>Actualités<span class="brand-dot">.</span></h1><p>Société Réunionnaise d’Ethnopharmacologie</p></div></div>
    <div class="news-filters" role="group" aria-label="Types d’événements">
      ${newsFilters.map(filter=>`<button type="button" class="chip" data-news-filter="${filter}" aria-pressed="${newsFilter===filter}">${filter}</button>`).join('')}
    </div>
    <div class="news-grid" aria-live="polite"></div>`;
  const grid = main.querySelector('.news-grid');
  const filters = main.querySelector('.news-filters');
  function update() {
    const events = newsFilter==='Tout' ? newsEvents : newsEvents.filter(event=>event.category===newsFilter);
    grid.innerHTML = events.map((event,index)=>newsCard(event,newsFilter==='Tout'&&index===0)).join('');
  }
  filters.addEventListener('click',event=>{
    const button = event.target.closest('[data-news-filter]');
    if (!button) return;
    newsFilter = button.dataset.newsFilter;
    filters.querySelectorAll('[data-news-filter]').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
    update();
  });
  update();
}
