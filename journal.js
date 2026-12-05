const journalWithSamples = document.documentElement?.dataset?.journalSamples === 'true';
const journalKey = journalWithSamples ? 'tradiplant-journal-preview-v1' : 'tradiplant-journal-v1';
const journalMoods = [
  ['Difficile','M7 16c2.6-3 7.4-3 10 0'],
  ['Bof','M8 15c2-1.6 6-1.6 8 0'],
  ['Mitigé','M8 15h8'],
  ['Bien','M8 14c2 2.4 6 2.4 8 0'],
  ['Très bien','M7 13c.7 4.2 9.3 4.2 10 0']
];
const journalFeelings = [
  ['calme','Calme','leaf'],['energie','En forme','sun'],['repose','Reposé','moon'],
  ['fatigue','Fatigué','frequency'],['stress','Stressé','wind'],['douleur','Inconfort','body']
];
const journalFields = {
  sleep:{unit:'h',max:24,factor:60,step:.25,quick:.5,label:'Sommeil',icon:'moon'},
  water:{unit:'mL',max:20000,factor:1,step:1,quick:250,label:'Eau bue',icon:'drop'}
};
let journalDay;
let journalPeriod = journalWithSamples ? 90 : 7;
const journalEntries = new Map();

function journalDateKey(date = new Date()) {
  const pad = value => String(value).padStart(2,'0');
  return `${date.getFullYear()}-${pad(date.getMonth()+1)}-${pad(date.getDate())}`;
}
function journalDate(key) {
  return new Date(key+'T12:00:00');
}
function journalOffset(key,amount) {
  const date = journalDate(key);
  date.setDate(date.getDate()+amount);
  return journalDateKey(date);
}
function journalDateLabel(key,options = {weekday:'short',day:'numeric',month:'short'}) {
  return new Intl.DateTimeFormat('fr-FR',options).format(journalDate(key));
}
function journalDateValid(key) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(key)) return false;
  const date = journalDate(key);
  return Number.isFinite(date.getTime()) && journalDateKey(date) === key && key <= journalDateKey();
}
function emptyJournalEntry() {
  return {mood:null,feelings:[],sleep:null,water:null,note:''};
}
function cleanJournalEntry(value) {
  const entry = emptyJournalEntry();
  if (!value || typeof value !== 'object') return entry;
  if (Number.isInteger(value.mood) && journalMoods[value.mood]) entry.mood = value.mood;
  if (Array.isArray(value.feelings)) {
    entry.feelings = journalFeelings.filter(([key]) => value.feelings.includes(key)).map(([key])=>key);
  }
  for (const [key,field] of Object.entries(journalFields)) {
    if (Number.isInteger(value[key]) && value[key]>=0 && value[key]<=field.max*field.factor) entry[key]=value[key];
  }
  if (typeof value.note === 'string') entry.note = value.note.slice(0,600);
  return entry;
}
function journalEntryHasData(entry) {
  return entry.mood !== null || entry.feelings.length || entry.sleep !== null || entry.water !== null || Boolean(entry.note.trim());
}
function seedJournalSamples() {
  const today = journalDateKey();
  const sampleNotes = [
    'Promenade en fin de journée. Le changement d’air m’a fait du bien.',
    'Journée chargée. J’ai pris un moment au calme après le déjeuner.',
    'J’ai gardé une gourde à portée de main pendant le travail.',
    'Réveil plus tôt que prévu. Soirée tranquille à la maison.',
    'Déjeuner dehors et un peu de temps pour lire.',
    'Ce matin, j’ai pris le temps de marcher avant de commencer la journée.'
  ];
  for (let offset=0;offset<90;offset++) {
    const mood = [3,3,2,4,3,1,2,0,4,3][offset%10];
    const sleep = 360+15*((offset*7+Math.floor(offset/7))%12);
    const water = 750+250*((offset*5+Math.floor(offset/4))%6);
    const feelings = mood>=3 ? ['calme',sleep>=450?'repose':'energie'] : mood<=1 ? ['fatigue','stress'] : ['fatigue'];
    const note = offset%3===0 ? sampleNotes[Math.floor(offset/3)%sampleNotes.length] : '';
    journalEntries.set(journalOffset(today,-offset),{mood,sleep,water,feelings,note});
  }
}

let loadedJournal = false;
try {
  const raw = localStorage.getItem(journalKey);
  const stored = JSON.parse(raw || '{}');
  for (const [key,value] of Object.entries(stored || {})) {
    if (!journalDateValid(key)) continue;
    const entry = cleanJournalEntry(value);
    if (journalEntryHasData(entry)) journalEntries.set(key,entry);
  }
  loadedJournal = Boolean(raw);
} catch {}
if (journalWithSamples && !loadedJournal) seedJournalSamples();

function updateJournalEntry(day,entry) {
  if (journalEntryHasData(entry)) journalEntries.set(day,entry);
  else journalEntries.delete(day);
  try {
    localStorage.setItem(journalKey,JSON.stringify(Object.fromEntries(journalEntries)));
    return true;
  } catch {return false;}
}
function journalValue(key,value) {
  if (value === null) return '—';
  if (key === 'water') return `${new Intl.NumberFormat('fr-FR').format(Math.round(value))} mL`;
  const total = Math.round(value);
  const hours = Math.floor(total/60);
  const minutes = total%60;
  return minutes ? `${hours} h ${String(minutes).padStart(2,'0')}` : `${hours} h`;
}
function journalAverage(entries,key) {
  const values = entries.map(entry => entry?.[key]).filter(value => typeof value === 'number');
  return values.length ? values.reduce((sum,value)=>sum+value,0)/values.length : null;
}

function journalMoodIcon(path) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9 9.5h.01M15 9.5h.01${path}"/></svg>`;
}
function renderJournalMetric(key,field) {
  return `<div class="journal-metric"><h3>${icon(field.icon)}${field.label}</h3>
    <div class="journal-metric-input"><button class="icon-button journal-adjust" type="button" data-journal-metric="${key}" data-adjust="-1" aria-label="Diminuer · ${field.label}">${icon('minus')}</button>
      <label><span class="journal-sr">${field.label} en ${field.unit}</span><input id="journal-${key}" type="number" min="0" max="${field.max}" step="${field.step}" placeholder="—" inputmode="decimal"><span aria-hidden="true">${field.unit}</span></label>
      <button class="icon-button journal-adjust" type="button" data-journal-metric="${key}" data-adjust="1" aria-label="Ajouter ${key==='sleep'?'30 minutes de sommeil':'250 mL d’eau'}">${icon('plus')}</button></div>
  </div>`;
}

function journalSuggestion(day) {
  const entry = journalEntries.get(day);
  if (!entry) return ['journal','Commence par une humeur','Choisis le visage qui correspond à ta journée. Une seule réponse suffit pour commencer.'];
  const recent = Array.from({length:7},(_,index)=>journalEntries.get(journalOffset(day,-index-1)));
  const waterDays = recent.filter(item=>typeof item?.water==='number');
  if (entry.water !== null && waterDays.length >= 3 && journalAverage(waterDays,'water')-entry.water >= 250) {
    return ['drop','Pense à boire régulièrement','Tu as noté moins d’eau que d’habitude. Si ta saisie est à jour, garde une gourde à portée de main ou prévois un verre d’eau au prochain repas.'];
  }
  if (entry.mood === 0 || entry.mood === 1 || entry.feelings.includes('stress')) {
    return ['heart','Accorde-toi une pause','Si tu peux, prends quelques minutes pour t’éloigner de ce que tu fais et choisir une activité qui te détend.'];
  }
  const sleepDays = recent.filter(item=>typeof item?.sleep==='number');
  if (entry.feelings.includes('fatigue') ||
      (entry.sleep !== null && sleepDays.length >= 3 && journalAverage(sleepDays,'sleep')-entry.sleep >= 60)) {
    return ['moon','Prévois un moment calme ce soir','Choisis une heure de coucher qui te convient et prévois une activité calme avant de te mettre au lit.'];
  }
  if (entry.mood >= 3) {
    return ['sun','Refais une activité qui t’a plu','Repense à un moment agréable de ta journée et réserve-lui un créneau dans les prochains jours.'];
  }
  return ['drop','Garde de l’eau à portée de main','Pose une gourde ou un verre à un endroit visible pour penser à boire de l’eau au fil de la journée.'];
}

function journalChart(groups,daysPerBar) {
  const fields = Object.entries(journalFields);
  const rows = groups.map(days=>{
    const entries = days.map(day=>journalEntries.get(day));
    return Object.fromEntries(fields.map(([key])=>[key,journalAverage(entries,key)]));
  });
  if (!rows.some(row=>fields.some(([key])=>row[key]!==null))) return '<p class="journal-chart-empty">Les valeurs saisies apparaîtront ici.</p>';
  const scales = Object.fromEntries(fields.map(([key])=>{
    const step = key==='sleep'?60:250;
    const peak = Math.max(step,...rows.map(row=>row[key] || 0));
    return [key,Math.ceil(peak/step)*step];
  }));
  return `<div class="journal-combined-chart">
    <div class="journal-chart-legend">${fields.map(([key,field])=>`<div data-series="${key}">${icon(field.icon)}<span><strong>${field.label}</strong><small>0 à ${journalValue(key,scales[key])}</small></span></div>`).join('')}</div>
    <div class="journal-chart" role="group" aria-label="Évolution du sommeil et de l’eau bue" style="--journal-columns:${groups.length}">${groups.map((group,index)=>{
      const last=group.at(-1);
      const label=journalDateLabel(last,daysPerBar===1?{weekday:'short'}:{day:'2-digit',month:'2-digit'});
      const dateRange=group.length===1?journalDateLabel(last):`${journalDateLabel(group[0])} au ${journalDateLabel(last)}`;
      const values=fields.map(([key,field])=>`${field.label} ${rows[index][key]===null?'non renseigné':journalValue(key,rows[index][key])}`).join(' · ');
      const accessible=`${dateRange} · ${values}`;
      const action=daysPerBar===1?`data-journal-day="${last}"`:`data-journal-slice="${accessible}" aria-pressed="false"`;
      return `<button class="journal-chart-column" type="button" ${action} aria-label="${accessible}" title="${accessible}">
        <span class="journal-bar-track" aria-hidden="true">${fields.map(([key])=>{
          const value=rows[index][key];
          return value===null?'':`<span class="journal-bar" data-series="${key}" style="--bar-size:${Math.max(2,value/scales[key]*100)}%"></span>`;
        }).join('')}</span><small>${label}</small>
      </button>`;
    }).join('')}</div>
    <p class="journal-chart-readout" role="status"></p>
    <p class="journal-chart-note">${daysPerBar===1?'Deux mesures par jour.':`Moyennes par groupes de ${daysPerBar} jours saisis.`} Chaque mesure a sa propre échelle.</p>
  </div>`;
}

function renderJournalStats(chart) {
  const today = journalDateKey();
  const days = Array.from({length:journalPeriod},(_,index)=>journalOffset(today,index-journalPeriod+1));
  const entries = days.map(day => journalEntries.get(day));
  const filled = entries.filter(Boolean).length;
  const daysPerBar = {7:1,30:6,90:15}[journalPeriod];
  const groups = Array.from({length:journalPeriod/daysPerBar},(_,index)=>days.slice(index*daysPerBar,(index+1)*daysPerBar));
  const recent = [...journalEntries.keys()].sort().reverse().slice(0,3);
  const [symbol,suggestionTitle,suggestionText] = journalSuggestion(journalDay || today);
  chart.innerHTML = `<aside class="journal-suggestion" aria-labelledby="journal-suggestion-heading">
    <span class="journal-suggestion-icon">${icon(symbol)}</span><div>
      <h2 id="journal-suggestion-heading">Suggestion du journal</h2><strong>${suggestionTitle}</strong><p>${suggestionText}</p>
    </div></aside><div class="journal-stats-head"><h2>Tendances</h2><div class="journal-tabs" aria-label="Période">
    ${[7,30,90].map(period=>`<button type="button" data-journal-period="${period}" aria-pressed="${period===journalPeriod}">${period} j</button>`).join('')}</div></div>
    <dl class="journal-averages">
      <div><dt>Sommeil moyen</dt><dd>${journalValue('sleep',journalAverage(entries,'sleep'))}</dd></div>
      <div><dt>Eau moyenne</dt><dd>${journalValue('water',journalAverage(entries,'water'))}</dd></div>
      <div><dt>Jours notés</dt><dd>${filled} <small>/ ${journalPeriod}</small></dd></div>
    </dl>
    ${journalChart(groups,daysPerBar)}
    ${recent.length?`<div class="journal-recent"><h3>Dernières entrées</h3>${recent.map(day=>{
      const entry=journalEntries.get(day);
      return `<button type="button" data-journal-day="${day}"><span>${journalDateLabel(day)}</span><small>${entry.mood===null?'Ouvrir':journalMoods[entry.mood][0]}</small>${icon('arrow')}</button>`;
    }).join('')}</div>`:''}`;
}

function renderJournal(focusDate = false) {
  const today = journalDateKey();
  if (!journalDay || !journalDateValid(journalDay)) journalDay = today;
  const entry = {...(journalEntries.get(journalDay) || emptyJournalEntry())};
  main.innerHTML = `<div class="heading"><div><h1>Mon journal<span class="brand-dot">.</span></h1><p>Un instant pour noter comment tu te sens.</p></div></div>
    <div class="journal-layout" id="journal-layout">
      <section class="journal-entry" aria-label="Ma journée">
        <div class="journal-day"><button class="icon-button" type="button" data-journal-offset="-1" aria-label="Jour précédent">${icon('back')}</button>
          <label class="journal-day-picker"><span>${journalDay===today?'Aujourd’hui':journalDateLabel(journalDay)}</span>
            <input id="journal-date" type="date" max="${today}" aria-label="Choisir une date"></label>
          <button class="icon-button" type="button" data-journal-offset="1" aria-label="Jour suivant" ${journalDay===today?'disabled':''}>${icon('arrow')}</button></div>
        <fieldset class="journal-section"><legend>Comment tu te sens ?</legend><div class="journal-moods">
          ${journalMoods.map(([name,path],index)=>`<button class="journal-mood" type="button" data-journal-mood="${index}" aria-pressed="${entry.mood===index}">${journalMoodIcon(path)}<span>${name}</span></button>`).join('')}</div></fieldset>
        <fieldset class="journal-section"><legend>Ressentis</legend><div class="journal-feelings">
          ${journalFeelings.map(([key,name,symbol])=>`<label><input type="checkbox" data-journal-feeling="${key}" ${entry.feelings.includes(key)?'checked':''}>${icon(symbol)}<span>${name}</span></label>`).join('')}</div></fieldset>
        <div class="journal-metrics">${Object.entries(journalFields).map(([key,field])=>renderJournalMetric(key,field)).join('')}</div>
        <label class="journal-note" for="journal-note">Note du jour</label><textarea id="journal-note" rows="3" maxlength="600" placeholder="Un mot sur ta journée…"></textarea>
        <p class="journal-save" role="status">${icon('shield')}<span>Journal privé sur cet appareil</span></p>
      </section>
      <section class="journal-stats" aria-label="Statistiques du journal"></section>
    </div>`;
  const layout = main.querySelector('#journal-layout');
  const date = layout.querySelector('#journal-date');
  const chart = layout.querySelector('.journal-stats');
  const note = layout.querySelector('#journal-note');
  const saved = layout.querySelector('.journal-save span');
  date.value = journalDay;
  note.value = entry.note;
  for (const [key,field] of Object.entries(journalFields)) {
    layout.querySelector('#journal-'+key).value = entry[key] === null ? '' : entry[key]/field.factor;
  }
  function save(repaint = true) {
    const success = updateJournalEntry(journalDay,entry);
    saved.textContent = success ? 'Enregistré sur cet appareil' : 'Stockage indisponible. La note reste ouverte dans cette session.';
    if (repaint) renderJournalStats(chart);
  }
  function chooseDay(day) {
    if (!journalDateValid(day)) return;
    journalDay = day;
    renderJournal(true);
  }
  date.addEventListener('change',()=>chooseDay(date.value));
  note.addEventListener('input',()=>{entry.note=note.value.slice(0,600);save(entry.mood===null && !entry.feelings.length && entry.sleep===null && entry.water===null);});
  layout.addEventListener('input',event=>{
    const element = event.target;
    if (element.dataset.journalFeeling) {
      const key = element.dataset.journalFeeling;
      entry.feelings = element.checked ? [...new Set([...entry.feelings,key])] : entry.feelings.filter(item=>item!==key);
      save();
      return;
    }
    const key = element.id === 'journal-sleep' ? 'sleep' : element.id === 'journal-water' ? 'water' : '';
    if (!key || element.validity?.badInput) return;
    const field = journalFields[key];
    if (element.value === '') entry[key]=null;
    else if (Number.isFinite(element.valueAsNumber) && element.valueAsNumber>=0 && element.valueAsNumber<=field.max) {
      entry[key]=Math.round(element.valueAsNumber*field.factor);
    } else return;
    save();
  });
  layout.addEventListener('click',event=>{
    const button=event.target.closest('button');
    if (!button || button.disabled) return;
    const data=button.dataset;
    if (data.journalOffset) chooseDay(journalOffset(journalDay,Number(data.journalOffset)));
    if (data.journalDay) chooseDay(data.journalDay);
    if (data.journalMood !== undefined) {
      const mood=Number(data.journalMood);
      entry.mood=entry.mood===mood?null:mood;
      layout.querySelectorAll('[data-journal-mood]').forEach(item=>item.setAttribute('aria-pressed',String(Number(item.dataset.journalMood)===entry.mood)));
      save();
    }
    if (data.journalMetric) {
      const key=data.journalMetric;
      const field=journalFields[key];
      const current=(entry[key] || 0)/field.factor;
      const next=Math.min(field.max,Math.max(0,current+Number(data.adjust)*field.quick));
      entry[key]=Math.round(next*field.factor);
      layout.querySelector('#journal-'+key).value=next;
      save();
    }
    if (data.journalSlice) {
      chart.querySelector('.journal-chart-readout').textContent = data.journalSlice;
      chart.querySelectorAll('[data-journal-slice]').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
    }
    if (data.journalPeriod) {
      journalPeriod=Number(data.journalPeriod);
      renderJournalStats(chart);
      chart.querySelector(`[data-journal-period="${journalPeriod}"]`).focus({preventScroll:true});
    }
  });
  renderJournalStats(chart);
  if (focusDate) {
    date.focus({preventScroll:true});
    date.scrollIntoView?.({block:"nearest"});
  }
}
