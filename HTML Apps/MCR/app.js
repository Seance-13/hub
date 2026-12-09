'use strict';

// Printed worksheet content only. No handwritten annotations are used.
const patterns = [
  {
    id: 'fortune', name: 'Fortune Teller Mode',
    description: 'Predicting that the worst possible outcomes will happen in the future. Also called “catastrophizing.”',
    example: '“I think I failed my presentation at work today. I just know I’m going to get fired soon. What if I can’t ever find a job like this again?!”',
    thought: 'I haven’t dated anyone in so long. I’ll probably never find a partner.',
    reframe: 'If I want to date someone, I can put myself out there. I’ll keep trying.',
    prompt: 'Focus on what you know in the present moment.',
    icon: '<path d="M8 20h8M9 17h6l1 3H8l1-3Z"/><circle cx="12" cy="9" r="7"/><path d="m8 6 1-1M21 2v4m-2-2h4M2 13v4m-2-2h4"/>'
  },
  {
    id: 'mind', name: 'Mind Reader Mode',
    description: 'Guessing what other people are thinking, while feeling really sure those guesses are right.',
    example: '“Meeting new people at that party was awkward. I bet everyone was judging me. I can’t believe they’re all so stuck up.”',
    thought: 'She didn’t laugh at my joke. She must hate my sense of humor.',
    reframe: 'Maybe she didn’t like that joke or she’s heard it before. Maybe she just has a different sense of humor from mine.',
    prompt: 'Get more flexible by brainstorming “maybes.”',
    icon: '<path d="M9 21v-4H6v-4H3l3-5a7 7 0 1 1 13 4v9H9Z"/><path d="M10 7c0-3 4-3 4 0 3-2 5 2 2 3 0 3-4 4-5 1-3 0-3-3-1-4Z"/>'
  },
  {
    id: 'all', name: 'All-or-Nothing Mode',
    description: 'Seeing things only in extremes, with no room for gray. Also called “black and white thinking.”',
    example: '“Everyone else is so active on the weekends. Sure, I’ll walk the dog, but that doesn’t count. I guess I’m just lazy.”',
    thought: 'My coworker got written up at work. He must be a really bad person.',
    reframe: 'Maybe he was just having a bad day. Maybe people make mistakes. Maybe management was being unfair.',
    prompt: 'Get more flexible by brainstorming “maybes.”',
    icon: '<rect x="2" y="4" width="20" height="14" rx="2"/><path d="M12 18v4m-4 0h8M12 4v14"/><circle cx="7" cy="10" r="2"/><path d="M16 9h3m-3 4h3"/>'
  },
  {
    id: 'fault', name: 'All My Fault Mode',
    description: 'Feeling sure that something is all your fault, even when that’s not really true.',
    example: '“I missed my friend’s text when he was upset. If I had answered, I could have talked him through it. It’s my fault he’s feeling down.”',
    thought: 'I was polite, but he was so mad when I said no. Maybe I should have been nicer.',
    reframe: 'His feelings are his responsibility. Being polite but firm is totally okay.',
    prompt: 'Ask: what would you say if your best friend said this?',
    icon: '<path d="M12 21s-9-5.5-9-12a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.5-9 12-9 12Z"/><path d="m12 8-2 4h4l-2 4"/>'
  },
  {
    id: 'should', name: 'I Should / I Must Mode',
    description: 'Rigid rules about how you’re always supposed to behave, with no room for mistakes.',
    example: '“I can’t believe I dropped that pass. I should always give 100 percent. There’s no excuse, I should be better than that.”',
    thought: 'To be a good friend, I always have to be available. I can’t miss anything.',
    reframe: 'Everybody misses things sometimes. That doesn’t mean you’re a bad friend, just human!',
    prompt: 'Ask: what would you say if your best friend said this?',
    icon: '<rect x="5" y="4" width="15" height="18" rx="2"/><path d="M9 4V2h7v2M9 9h7m-7 4h7m-7 4h4M2 7v12"/>'
  },
  {
    id: 'positive', name: 'Ignoring the Positive Mode',
    description: 'When good, bad, and neutral things happen, but only the bad things seem to matter.',
    example: '“Things have been going well with my new girlfriend, but she canceled our date for tomorrow. She doesn’t care about me.”',
    thought: 'It doesn’t matter that I was chosen for the new project. I’m not the team lead.',
    reframe: 'I wasn’t chosen for the team lead — AND — I was chosen to be on the project and it was competitive.',
    prompt: 'Balance the positives and negatives with “and.”',
    icon: '<circle cx="12" cy="12" r="7"/><path d="M12 2V0m0 24v-2M2 12H0m24 0h-2M5 5 3 3m18 18-2-2M5 19l-2 2M21 3l-2 2M9 12h6m-3-3v6"/>'
  }
];

const grid = document.querySelector('#pattern-grid');
const patternSelect = document.querySelector('#pattern');
const exampleBox = document.querySelector('#selected-example');
const form = document.querySelector('#worksheet');
const status = document.querySelector('#save-status');
const fields = ['pattern', 'thought', 'perspective', 'balanced'];
const storageKey = 'mcr-worksheet-v1';
let savedSnapshot = null;

patterns.forEach((pattern, index) => {
  const card = document.createElement('article');
  card.className = 'pattern-card';
  // All template content is static, authored data — never user writing or storage.
  card.innerHTML = `<div class="card-top"><span class="pattern-icon" aria-hidden="true"><svg viewBox="0 0 24 24">${pattern.icon}</svg></span><span class="card-number">0${index + 1}</span></div>
    <h3>${pattern.name}</h3><p class="pattern-description">${pattern.description}</p><p class="card-example">${pattern.example}</p>
    <div class="reframe-content"><h4>A different perspective</h4><p><strong>A thought:</strong> ${pattern.thought}</p><blockquote>${pattern.reframe}</blockquote><p>${pattern.prompt}</p></div>`;
  grid.append(card);
  patternSelect.add(new Option(pattern.name, pattern.id));
});

function updateExample() {
  const pattern = patterns.find(item => item.id === patternSelect.value);
  exampleBox.replaceChildren();
  exampleBox.hidden = !pattern;
  if (!pattern) return;
  const title = document.createElement('strong');
  title.textContent = 'A worksheet example';
  const before = document.createElement('p');
  before.textContent = `Thought: ${pattern.thought}`;
  const after = document.createElement('p');
  after.textContent = `Reframe: ${pattern.reframe}`;
  const prompt = document.createElement('p');
  prompt.textContent = pattern.prompt;
  exampleBox.append(title, before, after, prompt);
}

function getWriting() {
  return Object.fromEntries(fields.map(name => [name, document.getElementById(name).value]));
}

function updateDirtyStatus() {
  const current = JSON.stringify(getWriting());
  status.textContent = savedSnapshot === current ? 'Saved in this browser only.' : savedSnapshot ? 'Unsaved changes. Save to update your browser copy.' : 'Not saved. Only in this tab.';
}

patternSelect.addEventListener('change', updateExample);
form.addEventListener('input', updateDirtyStatus);
form.addEventListener('change', updateDirtyStatus);
form.addEventListener('submit', event => {
  event.preventDefault();
  try {
    const writing = JSON.stringify(getWriting());
    localStorage.setItem(storageKey, writing);
    savedSnapshot = writing;
    status.textContent = 'Saved in this browser only. Shared device? Clear when finished.';
  } catch {
    status.textContent = 'Browser saving is unavailable. Download a copy to keep your writing.';
  }
});

try {
  const stored = localStorage.getItem(storageKey);
  if (stored) {
    const writing = JSON.parse(stored);
    if (!writing || typeof writing !== 'object' || Array.isArray(writing)) throw new Error('Invalid worksheet');
    for (const name of fields) {
      if (typeof writing[name] === 'string') document.getElementById(name).value = writing[name];
    }
    updateExample();
    savedSnapshot = JSON.stringify(getWriting());
    status.textContent = 'Restored your saved worksheet from this browser.';
  }
} catch {
  status.textContent = 'Could not load a browser copy. You can still write and download.';
}

const clearDialog = document.querySelector('#clear-dialog');
document.querySelector('#clear-button').addEventListener('click', () => clearDialog.showModal());
document.querySelector('#cancel-clear').addEventListener('click', () => clearDialog.close());
document.querySelector('#confirm-clear').addEventListener('click', () => {
  // If deletion fails, keep the current text so it isn't mistaken for a successful erasure.
  try {
    localStorage.removeItem(storageKey);
  } catch {
    status.textContent = 'Could not delete browser storage. Remove this site’s data in browser settings to erase any saved copy.';
    clearDialog.close();
    return;
  }
  form.reset();
  savedSnapshot = null;
  updateExample();
  status.textContent = 'Worksheet cleared. No saved copy remains in this browser.';
  clearDialog.close();
  patternSelect.focus();
});

document.querySelector('#download-button').addEventListener('click', () => {
  const writing = getWriting();
  const pattern = patterns.find(item => item.id === writing.pattern);
  const text = `MCR — My reframing worksheet\n\nThinking pattern: ${pattern ? pattern.name : 'Not selected'}\n\nMy thought\n${writing.thought}\n\nAnother perspective\n${writing.perspective}\n\nA balanced thought\n${writing.balanced}\n\nAn educational tool, not a substitute for therapy.\n`;
  const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `MCR-worksheet-${new Date().toISOString().slice(0, 10)}.txt`;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  status.textContent = 'Download requested. Your file contains your personal writing; store it somewhere private.';
});

// Print the selected subject. The optional worksheet is included only if opened.
window.addEventListener('beforeprint', () => {
  form.querySelectorAll('textarea').forEach(field => {
    if (!field.getClientRects().length) return;
    field.dataset.previousHeight = field.style.height;
    field.style.height = `${field.scrollHeight + 4}px`;
  });
});
window.addEventListener('afterprint', () => {
  form.querySelectorAll('textarea').forEach(field => {
    if (!Object.hasOwn(field.dataset, 'previousHeight')) return;
    field.style.height = field.dataset.previousHeight;
    delete field.dataset.previousHeight;
  });
});
document.querySelector('#print-button').addEventListener('click', () => window.print());

// Accessible subject tabs: arrows, Home/End, direct links, and browser history.
const subjectTabs = [...document.querySelectorAll('[role="tab"]')];
const subjectPanels = [...document.querySelectorAll('[role="tabpanel"]')];
function selectSubject(tab, { focus = false, updateHash = true } = {}) {
  subjectTabs.forEach(item => {
    const selected = item === tab;
    item.setAttribute('aria-selected', String(selected));
    item.tabIndex = selected ? 0 : -1;
  });
  subjectPanels.forEach(panel => { panel.hidden = panel.id !== tab.getAttribute('aria-controls'); });
  if (focus) tab.focus();
  if (updateHash) {
    try { history.replaceState(null, '', `#${tab.getAttribute('aria-controls')}`); } catch { /* Tabs still work if history is restricted. */ }
  }
}
function subjectFromHash() {
  const hash = location.hash;
  const tab = subjectTabs.find(item => `#${item.getAttribute('aria-controls')}` === hash) || subjectTabs[0];
  selectSubject(tab, { updateHash: false });
  if (hash === '#practice' || hash === '#optional-practice') document.querySelector('#optional-practice').open = true;
}
subjectTabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectSubject(tab));
  tab.addEventListener('keydown', event => {
    let next;
    if (event.key === 'ArrowRight') next = (index + 1) % subjectTabs.length;
    if (event.key === 'ArrowLeft') next = (index - 1 + subjectTabs.length) % subjectTabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = subjectTabs.length - 1;
    if (next === undefined) return;
    event.preventDefault();
    selectSubject(subjectTabs[next], { focus: true });
  });
});
window.addEventListener('hashchange', subjectFromHash);
subjectFromHash();
document.querySelector('.subject-tabs').hidden = false;

// A self-paced illustration, not an assessment or a timed prediction of an urge.
const wavePrompts = {
  trigger: ['Trigger · Acknowledge it.', '“I’m noticing that I’m having an urge.”'],
  rise: ['Rise · Notice what is here.', 'Observe your thoughts and feelings without trying to change or suppress them.'],
  peak: ['Peak · An urge is not a “must.”', 'You can feel the urge and choose not to act. Reach out for support if you need it.'],
  fall: ['Fall · Notice the shift.', 'See whether the intensity is changing. There is no deadline, and you can keep using your coping skills.']
};
const waveButtons = document.querySelectorAll('.wave-stage');
const waveGuidance = document.querySelector('#wave-guidance');
waveButtons.forEach(button => {
  button.addEventListener('click', () => {
    const stage = button.dataset.stage;
    waveButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    document.querySelectorAll('[data-wave-stage]').forEach(point => {
      point.classList.toggle('is-current', point.dataset.waveStage === stage);
    });
    const heading = document.createElement('strong');
    heading.textContent = wavePrompts[stage][0];
    waveGuidance.replaceChildren(heading, document.createTextNode(` ${wavePrompts[stage][1]}`));
  });
});
