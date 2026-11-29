const preferenceKey = 'promptpilot.language';

function readLanguage() {
  const requested = new URLSearchParams(location.search).get('lang');
  if (requested === 'de' || requested === 'en') {
    try {
      localStorage.setItem(preferenceKey, requested);
    } catch {
      // The URL still controls the language when storage is unavailable.
    }
    return requested;
  }

  try {
    return localStorage.getItem(preferenceKey) === 'en' ? 'en' : 'de';
  } catch {
    return 'de';
  }
}

const messages = {
  de: {
    categories: { writing: 'Schreiben', code: 'Programmieren', work: 'Produktivität', creative: 'Kreativität', learn: 'Lernen' },
    allPrompts: 'Alle Prompts',
    noResults: 'Keine Treffer',
    trySearch: 'Versuche es mit einem anderen Suchbegriff.',
    resetSearch: 'Suche zurücksetzen',
    emptyLibrary: 'Noch keine Prompts',
    firstPrompt: 'Lege deinen ersten Prompt für diese Ansicht an.',
    newPrompt: 'Neuer Prompt',
    editPrompt: 'Prompt bearbeiten',
    actions: { copy: 'Kopieren', edit: 'Bearbeiten', delete: 'Löschen' },
    deleteDescription: (title) => `„${title}“ wird aus deiner Bibliothek entfernt.`,
    copied: 'Prompt kopiert.',
    saved: 'Änderungen gespeichert.',
    created: 'Prompt erstellt.',
    deleted: 'Prompt gelöscht.',
    libraryError: 'Auf die gespeicherte Bibliothek konnte nicht zugegriffen werden.',
    saveError: 'Änderung konnte nicht gespeichert werden. Prüfe den Browserspeicher und versuche es erneut.',
    validationError: 'Gib einen Titel und einen Prompt-Text ein und wähle eine Kategorie.',
  },
  en: {
    categories: { writing: 'Writing', code: 'Coding', work: 'Productivity', creative: 'Creativity', learn: 'Learning' },
    allPrompts: 'All prompts',
    noResults: 'No results',
    trySearch: 'Try a different search term.',
    resetSearch: 'Clear search',
    emptyLibrary: 'No prompts yet',
    firstPrompt: 'Create your first prompt for this view.',
    newPrompt: 'New prompt',
    editPrompt: 'Edit prompt',
    actions: { copy: 'Copy', edit: 'Edit', delete: 'Delete' },
    deleteDescription: (title) => `“${title}” will be removed from your library.`,
    copied: 'Prompt copied.',
    saved: 'Changes saved.',
    created: 'Prompt created.',
    deleted: 'Prompt deleted.',
    libraryError: 'The saved library could not be accessed.',
    saveError: 'Could not save your change. Check your browser storage and try again.',
    validationError: 'Enter a title and prompt text, then choose a category.',
  },
};

export const language = readLanguage();
export const labels = messages[language];

export function translatePage() {
  document.documentElement.lang = language;
  const toggle = document.getElementById('language-switch');
  const nextLanguage = language === 'en' ? 'de' : 'en';
  const params = new URLSearchParams(location.search);
  params.set('lang', nextLanguage);
  toggle.href = `?${params}`;
  toggle.hreflang = nextLanguage;
  toggle.lang = nextLanguage;
  toggle.textContent = nextLanguage.toUpperCase();
  toggle.title = nextLanguage === 'en' ? 'Switch to English' : 'Auf Deutsch wechseln';
  toggle.setAttribute('aria-label', toggle.title);

  if (language !== 'en') return;

  const template = document.getElementById('prompt-template').content;
  for (const root of [document, template]) {
    for (const node of root.querySelectorAll('[data-en]')) {
      const attribute = node.dataset.enAttribute;
      if (!attribute) {
        node.textContent = node.dataset.en;
        continue;
      }
      for (const name of attribute.split(' ')) node.setAttribute(name, node.dataset.en);
    }
  }
}
