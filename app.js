import { labels, language, translatePage } from './i18n.js';

const storageKey = 'promptpilot.library.v1';
const categories = {
  writing: { label: labels.categories.writing, icon: 'pen' },
  code: { label: labels.categories.code, icon: 'code' },
  work: { label: labels.categories.work, icon: 'layers' },
  creative: { label: labels.categories.creative, icon: 'spark' },
  learn: { label: labels.categories.learn, icon: 'book' },
};

const starterPrompts = [
  {
    id: 'starter-1', title: 'Texte klarer formulieren', category: 'writing',
    body: 'Überarbeite den folgenden Text für [Zielgruppe]. Formuliere kurz, klar und aktiv. Bewahre die Kernaussage und den Ton. Zeige anschließend die drei wichtigsten Änderungen.\n\nText: [Text einfügen]',
  },
  {
    id: 'starter-2', title: 'Code-Review', category: 'code',
    body: 'Prüfe den folgenden Code auf Fehler, Randfälle und Verständlichkeit. Ordne die Befunde nach Auswirkungen und erkläre jeweils eine mögliche Korrektur.\n\nSprache: [Sprache]\nCode: [Code einfügen]',
  },
  {
    id: 'starter-3', title: 'Meeting zusammenfassen', category: 'work',
    body: 'Fasse die folgenden Meeting-Notizen zusammen. Gliedere sie in Entscheidungen, nächste Schritte und offene Fragen. Nenne Verantwortliche und Termine, soweit sie in den Notizen stehen.\n\nNotizen: [Notizen einfügen]',
  },
  {
    id: 'starter-4', title: 'Ideen entwickeln', category: 'creative',
    body: 'Entwickle zehn unterschiedliche Ideen zum Thema [Thema] für [Zielgruppe]. Erkläre jede Idee in einem Satz. Wähle anschließend drei Ansätze mit besonders unterschiedlichen Stärken aus.',
  },
  {
    id: 'starter-5', title: 'Ein Thema einfach erklären', category: 'learn',
    body: 'Erkläre mir [Thema] so, dass ich ohne Vorwissen folgen kann. Beginne mit einem Beispiel aus dem Alltag. Stelle mir am Ende drei kurze Verständnisfragen.',
  },
  {
    id: 'starter-6', title: 'Eine E-Mail entwerfen', category: 'writing',
    body: 'Entwirf eine E-Mail an [Empfänger] mit dem Ziel [Ziel]. Verwende einen freundlichen, professionellen Ton und eine klare Bitte. Schlage zwei passende Betreffzeilen vor.',
  },
];

const englishStarters = {
  "starter-1": {
    "title": "Make writing clearer",
    "body": "Revise the following text for [audience]. Make the writing concise and clear, and use an active voice. Preserve the main point and tone. Then highlight the three most important changes.\n\nText: [paste text]"
  },
  "starter-2": {
    "title": "Code review",
    "body": "Review the code below for bugs, edge cases, and readability. Order your findings by impact and explain a possible fix for each one.\n\nLanguage: [language]\nCode: [paste code]"
  },
  "starter-3": {
    "title": "Summarize a meeting",
    "body": "Summarize the following meeting notes. Group them into decisions, next steps, and open questions. Include owners and deadlines where the notes specify them.\n\nNotes: [paste notes]"
  },
  "starter-4": {
    "title": "Generate ideas",
    "body": "Come up with ten different ideas about [topic] for [audience]. Explain each idea in one sentence. Then select three approaches with different strengths."
  },
  "starter-5": {
    "title": "Explain a topic simply",
    "body": "Explain [topic] so I can follow without prior knowledge. Start with an everyday example. End with three short questions to check my understanding."
  },
  "starter-6": {
    "title": "Draft an email",
    "body": "Draft an email to [recipient] with the goal of [goal]. Use a friendly, professional tone and make the request clear. Suggest two subject lines."
  }
};
const starterById = new Map(starterPrompts.map((prompt) => [prompt.id, prompt]));

function localizePrompt(prompt) {
  if (language !== 'en') return prompt;
  const original = starterById.get(prompt.id);
  if (original?.title === prompt.title && original.body === prompt.body) {
    return { ...prompt, ...englishStarters[prompt.id] };
  }
  return prompt;
}

const icons = {
  pilot: '<path d="m22 2-7 20-4-9-9-4 20-7ZM22 2 11 13"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  pen: '<path d="m12 19 7-7 3-10-10 3-7 7 7 7ZM2 22l7-7"/><circle cx="13.5" cy="10.5" r="2"/>',
  code: '<path d="m8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5"/>',
  spark: '<path d="M12 2c0 6 4 10 10 10-6 0-10 4-10 10 0-6-4-10-10-10 6 0 10-4 10-10Z"/>',
  book: '<path d="M12 7C9 4 6 4 3 5v14c3-1 6-1 9 2 3-3 6-3 9-2V5c-3-1-6-1-9 2Zm0 0v14"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  search: '<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.6 4.6"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  edit: '<path d="m15 5 4 4M4 20l4.5-.8L20 7.5 16.5 4 5 15.5 4 20Z"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5m4-5v5"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  github: '<path d="M9 19c-4 1-4-2-6-2m12 5v-3.9c0-1 .1-1.4-.5-2 3.2-.4 6.5-1.6 6.5-7.2 0-1.5-.5-2.7-1.5-3.7.2-.4.7-1.8-.1-3.7 0 0-1.2-.4-3.9 1.5a13 13 0 0 0-7 0C5.8 1.1 4.6 1.5 4.6 1.5c-.8 1.9-.3 3.3-.1 3.7A5.3 5.3 0 0 0 3 8.9c0 5.6 3.3 6.8 6.5 7.2-.5.5-.5 1.2-.5 2V22"/>',
};

const element = (id) => document.getElementById(id);
const search = element('search');
const grid = element('prompts');
const editor = element('editor');
const editorForm = element('editor-form');
const deleteDialog = element('delete-dialog');
const copyDialog = element('copy-dialog');
const newPrompt = element('new-prompt');
const categoryField = element('prompt-category');
const nav = new Map();
let selectedCategory = 'all';
let editingId = null;
let deletingId = null;
let toastTimer;
let prompts = starterPrompts;

function readLibrary() {
  const stored = localStorage.getItem(storageKey);
  if (stored === null) return starterPrompts;

  const records = JSON.parse(stored);
  const ids = new Set();
  if (!Array.isArray(records)) throw new Error('Invalid prompt library');

  for (const item of records) {
    if (!item || typeof item.id !== 'string' || ids.has(item.id)
        || typeof item.title !== 'string' || typeof item.body !== 'string'
        || !Object.hasOwn(categories, item.category)) {
      throw new Error('Invalid prompt record');
    }
    ids.add(item.id);
  }
  return records;
}

function loadLibrary() {
  try {
    prompts = readLibrary();
  } catch {
    announce(labels.libraryError);
  }
}

function changeLibrary(change, errorElement) {
  try {
    const next = change(readLibrary());
    localStorage.setItem(storageKey, JSON.stringify(next));
    prompts = next;
    return true;
  } catch {
    showError(errorElement, labels.saveError);
    return false;
  }
}

function putIcon(node, name) {
  node.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
}

function fillIcons(root) {
  for (const node of root.querySelectorAll('[data-icon]')) putIcon(node, node.dataset.icon);
}

function addCategoryButton(key, label, icon) {
  const button = document.createElement('button');
  button.className = 'nav-button';
  button.type = 'button';

  const graphic = document.createElement('span');
  putIcon(graphic, icon);
  const count = document.createElement('span');
  count.className = 'nav-count';
  count.setAttribute('aria-hidden', 'true');
  button.append(graphic, label, count);
  button.addEventListener('click', () => {
    selectedCategory = key;
    render();
  });

  element(key === 'all' ? 'all-category' : 'categories').append(button);
  nav.set(key, { button, count });
}

function render() {
  const terms = search.value.toLocaleLowerCase(language).trim().split(/\s+/).filter(Boolean);
  const label = selectedCategory === 'all' ? labels.allPrompts : categories[selectedCategory].label;
  element('breadcrumb').textContent = label;
  element('collection-title').textContent = label;

  const counts = new Map([['all', prompts.length]]);
  const visible = [];
  for (const storedPrompt of prompts) {
    const prompt = localizePrompt(storedPrompt);
    counts.set(prompt.category, (counts.get(prompt.category) ?? 0) + 1);
    if (selectedCategory !== 'all' && selectedCategory !== prompt.category) continue;
    const text = `${prompt.title} ${prompt.body} ${categories[prompt.category].label}`.toLocaleLowerCase(language);
    if (terms.every((term) => text.includes(term))) visible.push(prompt);
  }

  for (const [key, { button, count }] of nav) {
    if (key === selectedCategory) button.setAttribute('aria-current', 'true');
    else button.removeAttribute('aria-current');
    count.textContent = counts.get(key) ?? 0;
  }

  const fragment = document.createDocumentFragment();
  for (const prompt of visible) fragment.append(makeCard(prompt));
  grid.replaceChildren(fragment);
  element('count').textContent = visible.length;
  element('count').setAttribute('aria-label', `${visible.length} ${visible.length === 1 ? 'Prompt' : 'Prompts'}`);
  element('empty').hidden = visible.length > 0;
  if (!visible.length) renderEmpty(terms.length > 0);
}

function renderEmpty(isSearching) {
  if (isSearching) {
    element('empty-title').textContent = labels.noResults;
    element('empty-description').textContent = labels.trySearch;
    element('empty-action').textContent = labels.resetSearch;
  } else {
    element('empty-title').textContent = labels.emptyLibrary;
    element('empty-description').textContent = labels.firstPrompt;
    element('empty-action').textContent = labels.newPrompt;
  }
}

function makeCard(prompt) {
  const card = element('prompt-template').content.firstElementChild.cloneNode(true);
  const category = categories[prompt.category];
  card.dataset.category = prompt.category;
  card.dataset.id = prompt.id;
  card.querySelector('h3').textContent = prompt.title;
  card.querySelector('.excerpt').textContent = prompt.body;
  card.querySelector('.tag').textContent = category.label;
  putIcon(card.querySelector('.category-icon'), category.icon);
  fillIcons(card);

  for (const [action, label] of Object.entries(labels.actions)) {
    const button = card.querySelector(`[data-action="${action}"]`);
    button.setAttribute('aria-label', `${label} – ${prompt.title}`);
    if (button.hasAttribute('title')) button.title = label;
  }
  return card;
}

function announce(message) {
  clearTimeout(toastTimer);
  element('toast').textContent = message;
  toastTimer = setTimeout(() => { element('toast').textContent = ''; }, 3200);
}

function showError(node, message = '') {
  node.textContent = message;
  node.hidden = !message;
}

function openEditor(prompt) {
  editingId = prompt?.id ?? null;
  editorForm.reset();
  showError(element('editor-error'));
  element('editor-title').textContent = prompt ? labels.editPrompt : labels.newPrompt;
  element('prompt-title').value = prompt?.title ?? '';
  categoryField.value = prompt?.category ?? (selectedCategory === 'all' ? 'writing' : selectedCategory);
  element('prompt-body').value = prompt?.body ?? '';
  editor.showModal();
}

function openDeleteDialog(prompt) {
  deletingId = prompt.id;
  element('delete-description').textContent = labels.deleteDescription(prompt.title);
  showError(element('delete-error'));
  deleteDialog.showModal();
}

async function copyPrompt(prompt) {
  try {
    await navigator.clipboard.writeText(prompt.body);
    announce(labels.copied);
  } catch {
    const field = element('manual-copy');
    field.value = prompt.body;
    copyDialog.showModal();
    field.focus();
    field.select();
  }
}

translatePage();
fillIcons(document);
addCategoryButton('all', labels.allPrompts, 'grid');
for (const [key, { label, icon }] of Object.entries(categories)) {
  addCategoryButton(key, label, icon);
  categoryField.add(new Option(label, key));
}

newPrompt.addEventListener('click', () => openEditor());
search.addEventListener('input', render);
element('empty-action').addEventListener('click', () => {
  if (!search.value.trim()) {
    openEditor();
    return;
  }

  search.value = '';
  render();
  search.focus();
});

for (const button of document.querySelectorAll('[data-close]')) {
  button.addEventListener('click', () => button.closest('dialog').close());
}

grid.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-action]');
  if (!button) return;
  const storedPrompt = prompts.find(({ id }) => id === button.closest('.card').dataset.id);
  if (!storedPrompt) return;
  const prompt = localizePrompt(storedPrompt);

  if (button.dataset.action === 'copy') copyPrompt(prompt);
  if (button.dataset.action === 'edit') openEditor(prompt);
  if (button.dataset.action === 'delete') openDeleteDialog(prompt);
});

editorForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const form = new FormData(editorForm);
  const title = form.get('title').trim();
  const body = form.get('body');
  const category = form.get('category');
  const error = element('editor-error');
  if (!title || !body.trim() || !Object.hasOwn(categories, category)) {
    showError(error, labels.validationError);
    (!title ? element('prompt-title') : !body.trim() ? element('prompt-body') : categoryField).focus();
    return;
  }

  const record = { id: editingId ?? crypto.randomUUID(), title, body, category };
  const replaceOrAdd = (records) => {
    if (!editingId) return [record, ...records];
    if (!records.some(({ id }) => id === editingId)) throw new Error('Prompt was removed');
    return records.map((current) => {
      if (current.id !== editingId) return current;
      const displayed = localizePrompt(current);
      if (displayed.title === title && displayed.body === body) return { ...current, category };
      return record;
    });
  };

  if (!changeLibrary(replaceOrAdd, error)) return;
  editor.close();
  search.value = '';
  if (!editingId || selectedCategory !== 'all') selectedCategory = category;
  render();
  const savedCard = Array.from(grid.children).find((card) => card.dataset.id === record.id);
  (savedCard?.querySelector('[data-action="edit"]') ?? newPrompt).focus();
  announce(editingId ? labels.saved : labels.created);
});

element('confirm-delete').addEventListener('click', () => {
  if (!changeLibrary((records) => records.filter(({ id }) => id !== deletingId), element('delete-error'))) return;
  deleteDialog.close();
  render();
  (grid.querySelector('[data-action="delete"]') ?? element('empty-action')).focus();
  announce(labels.deleted);
});

document.addEventListener('keydown', (event) => {
  if (event.key !== '/' || event.altKey || event.ctrlKey || event.metaKey || event.defaultPrevented
      || event.target.closest('input, textarea, select, [contenteditable]')
      || document.querySelector('dialog[open]')) return;
  event.preventDefault();
  search.focus();
});

window.addEventListener('storage', (event) => {
  if (event.key === storageKey || event.key === null) {
    loadLibrary();
    render();
  }
});

loadLibrary();
render();
