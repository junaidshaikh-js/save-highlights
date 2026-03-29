# Highlight Saver

A Chrome extension that lets you save text highlights from any webpage and get an AI-generated summary of all your saved highlights.

## Features

- **Save highlights** — Select text on any page and click the popup button to save it.
- **View highlights** — Open the extension popup to see a scrollable list of all saved highlights with their source page.
- **Delete highlights** — Remove any highlight from the list with a single click.
- **AI Summary** — Click "Summarize" to get a concise AI-generated summary of all your saved highlights via OpenAI.

## How It Works

### Saving a Highlight

1. Select any text on a webpage.
2. A **"Save Highlight"** button appears near the selection.
3. Click it — the text, page URL, and page title are saved to Chrome's local storage.

### Viewing & Managing Highlights

1. Click the **Highlight Saver icon** in the Chrome toolbar.
2. The popup lists all saved highlights, each showing the text and the source page link.
3. Click **✕** on any item to delete it.

### AI Summary

1. With highlights saved, click the **Summarize** button in the popup header.
2. The extension sends all highlight texts to the OpenAI API (`gpt-4o-mini`).
3. A 2–3 sentence summary appears below the header.

## File Structure

```
highlight-saver/
├── manifest.json   # Extension configuration (Manifest V3)
├── content.js      # Injected into every page; detects selection, shows save button
├── content.css     # Styles for the inline save button
├── popup.html      # Toolbar popup UI
├── popup.css       # Styles for the popup
└── popup.js        # Popup logic: render highlights, delete, summarize via OpenAI
```

## Installation

1. Clone or download this repository.
2. Open Chrome and go to `chrome://extensions`.
3. Enable **Developer mode** (toggle in the top-right corner).
4. Click **Load unpacked** and select the `highlight-saver` folder.
5. Pin the extension from the puzzle-piece icon in the toolbar.
6. Add your OPENAI_API_KEY in `popup.js` file.
