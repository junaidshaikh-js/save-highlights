const list = document.getElementById("highlights-list");
const emptyState = document.getElementById("empty-state");

function render(highlights) {
  list.innerHTML = "";

  if (!highlights || highlights.length === 0) {
    emptyState.classList.remove('hidden')
    return;
  }

  emptyState.classList.add('hidden')

  highlights.forEach((h) => {
    const li = document.createElement("li");
    li.className = "highlight-item";

    const text = document.createElement("p");
    text.className = "highlight-text";
    text.textContent = h.text;

    const meta = document.createElement("div");
    meta.className = "highlight-meta";

    const source = document.createElement("a");
    source.className = "highlight-source";
    source.href = h.url;
    source.title = h.url;
    source.textContent = h.title || h.url;
    source.target = "_blank";
    source.rel = "noopener noreferrer";

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.title = "Delete highlight";
    deleteBtn.textContent = "✕";
    deleteBtn.addEventListener("click", () => deleteHighlight(h.id));

    meta.appendChild(source);
    meta.appendChild(deleteBtn);

    li.appendChild(text);
    li.appendChild(meta);
    list.appendChild(li);
  });
}

function deleteHighlight(id) {
  chrome.storage.local.get({ highlights: [] }, (data) => {
    const updated = data.highlights.filter((h) => h.id !== id);
    chrome.storage.local.set({ highlights: updated }, () => render(updated));
  });
}

// Initial load
chrome.storage.local.get({ highlights: [] }, (data) => {
  render(data.highlights);
});

const OPENAI_API_KEY = "";

const summarizeBtn = document.getElementById("summarize-btn");
const summaryBox = document.getElementById("summary-box");
const summaryText = document.getElementById("summary-text");

summarizeBtn.addEventListener("click", () => {
  chrome.storage.local.get({ highlights: [] }, async (data) => {
    const highlights = data.highlights;

    if (!highlights.length) {
      showSummary("No highlights to summarize.", false);
      return;
    }

    summarizeBtn.disabled = true;
    showSummary("Summarizing…", false);

    const combined = highlights.map((h, i) => `${i + 1}. "${h.text}"`).join("\n");

    try {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [
            {
              role: "system",
              content: "Summarize the following highlights in 2-3 concise sentences.",
            },
            { role: "user", content: combined },
          ],
          max_tokens: 150,
        }),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err?.error?.message || `API error ${res.status}`);
      }

      const json = await res.json();
      const summary = json.choices?.[0]?.message?.content?.trim();
      showSummary(summary || "No summary returned.", false);
    } catch (err) {
      showSummary(`Error: ${err.message}`, true);
    } finally {
      summarizeBtn.disabled = false;
    }
  });
});

function showSummary(text, isError) {
  summaryText.textContent = text;
  summaryText.className = isError ? "error" : "";
  summaryBox.classList.remove("hidden");
}