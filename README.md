# PromptPilot

PromptPilot is an open-source workspace for collecting and reusing AI prompts. It combines a searchable library, a responsive dark interface, and browser-local storage in a small static web app. The interface and starter prompts are available in English and German.

## Features

- Browse six editable starter prompts across Writing, Coding, Productivity, Creativity, and Learning.
- Search titles, prompt text, and category names. Select a category to narrow the results.
- Create and edit prompts, including moving them between categories.
- Copy the full prompt to your clipboard. A manual copy dialog is available if clipboard access is blocked.
- Delete prompts with a confirmation step.
- Press `/` outside a text field to focus search, or `Esc` to dismiss an open dialog.

## Getting started

Open [PromptPilot in English](https://hmhorasan7-netizen.github.io/promptpilot/?lang=en) or use the **EN / DE** control in the app header. The language choice is remembered in your browser. Both versions use the same library and keep your own prompt text unchanged.

Select **New prompt** to add a title, choose a category, and enter the prompt. Use **Copy** on a card to copy its contents, or use the pencil and bin icons to edit or delete it.

The library is stored in `localStorage` for this site and browser profile. PromptPilot uses no backend, accounts, analytics, or API keys. The library persists across reloads. Clearing site data removes saved changes, and other browsers and devices have their own libraries.

## Run locally

From the repository root, start a static server, for example with Python 3.

```sh
python3 -m http.server 8000
```

Open [localhost:8000](http://localhost:8000). Serving the app over localhost or HTTPS enables the browser APIs it uses. The app is built with HTML, CSS, and JavaScript and requires no installation or build step.

## Publish on GitHub Pages

GitHub Pages is available on GitHub Free for public repositories.

1. Open the repository on GitHub and go to **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select **main** and **/ (root)**, then click **Save**.
4. Once the deployment completes, open the URL displayed in the Pages settings. For this repository, the standard URL is `https://hmhorasan7-netizen.github.io/promptpilot/`.

The root contains `index.html` and `.nojekyll`. Relative asset URLs support the repository subpath used by GitHub Pages. See the [GitHub Pages publishing guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) for details.

## Project layout

| File | Purpose |
| --- | --- |
| [index.html](index.html) | Page structure, prompt cards, and dialogs |
| [styles.css](styles.css) | Dark theme and responsive layout |
| [app.js](app.js) | Starter prompts, filters, editing, storage, and clipboard |
| [i18n.js](i18n.js) | Interface translations and language preference |
| [favicon.svg](favicon.svg) | Browser tab icon |

## Contributing

Open an issue to report a bug or suggest an improvement. Pull requests are welcome. For behavior changes, include the steps you tested and the browsers you used.

## License

PromptPilot is released under the [MIT License](LICENSE).
