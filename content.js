(() => {
  let popup = null;

  document.addEventListener("mouseup", (e) => {
    // Don't trigger if click is inside our own popup
    if (popup && popup.contains(e.target)) return;

    removePopup();

    const selection = window.getSelection();
    const text = selection ? selection.toString().trim() : "";

    if (!text) return;

    const range = selection.getRangeAt(0);
    const rect = range.getBoundingClientRect();

    showPopup(text, rect);
  });

  document.addEventListener("mousedown", (e) => {
    if (popup && !popup.contains(e.target)) {
      removePopup();
    }
  });

  function showPopup(text, rect) {
    popup = document.createElement("div");
    popup.id = "hs-popup";

    const btn = document.createElement("button");
    btn.id = "hs-save-btn";
    btn.textContent = "Save Highlight";

    btn.addEventListener("click", () => {
      saveHighlight(text);
      removePopup();
    });

    popup.appendChild(btn);
    document.body.appendChild(popup);

    // Position popup above the selection
    const scrollX = window.scrollX;
    const scrollY = window.scrollY;
    const popupWidth = 140;

    let left = rect.left + scrollX + rect.width / 2 - popupWidth / 2;
    let top = rect.top + scrollY - 40;

    // Clamp within viewport
    left = Math.max(scrollX + 4, Math.min(left, scrollX + window.innerWidth - popupWidth - 4));
    if (top < scrollY + 4) {
      top = rect.bottom + scrollY + 6;
    }

    popup.style.left = `${left}px`;
    popup.style.top = `${top}px`;
  }

  function removePopup() {
    if (popup) {
      popup.remove();
      popup = null;
    }
  }

  function saveHighlight(text) {
    const highlight = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      text,
      url: location.href,
      title: document.title || location.hostname,
      savedAt: new Date().toISOString(),
    };

    chrome.storage.local.get({ highlights: [] }, (data) => {
      const updated = [highlight, ...data.highlights];
      chrome.storage.local.set({ highlights: updated });
    });
  }
})();
