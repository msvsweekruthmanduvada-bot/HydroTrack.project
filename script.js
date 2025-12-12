const STORAGE_KEY = "lifelog_entries_v1";

let entries = loadEntries();
let activeFilter = { text: "", tag: "", category: "" };

// DOM elements
const form = document.getElementById("entryForm");
const titleInput = document.getElementById("title");
const dateInput = document.getElementById("date");
const contentInput = document.getElementById("content");
const tagsInput = document.getElementById("tags");
const categoryInput = document.getElementById("category");
const moodSelect = document.getElementById("mood");
const entriesEl = document.getElementById("entries");
const searchInput = document.getElementById("search");
const statsEl = document.getElementById("stats");

renderEntries();
updateStats();

form.addEventListener("submit", saveEntry);
document.getElementById("clearBtn").addEventListener("click", () => form.reset());
searchInput.addEventListener("input", () => {
  activeFilter.text = searchInput.value.toLowerCase();
  renderEntries();
});

// Load saved entries
function loadEntries() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

// Save entry
function saveEntry(e) {
  e.preventDefault();

  const entry = {
    id: Date.now(),
    title: titleInput.value,
    date: dateInput.value,
    content: contentInput.value,
    tags: tagsInput.value.split(",").map(t => t.trim()).filter(Boolean),
    category: categoryInput.value,
    mood: moodSelect.value,
  };

  entries.unshift(entry);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));

  renderEntries();
  updateStats();
  form.reset();
}

// Render list
function renderEntries() {
  entriesEl.innerHTML = "";

  const filtered = entries.filter(e => {
    return (
      e.title.toLowerCase().includes(activeFilter.text) ||
      e.content.toLowerCase().includes(activeFilter.text)
    );
  });

  filtered.forEach(e => {
    const div = document.createElement("div");
    div.className = "entry";

    div.innerHTML = `
      <h3>${e.title || "(No Title)"}</h3>
      <div>${new Date(e.date).toDateString()} • ${e.category} • ${e.mood}</div>
      <p>${e.content}</p>
      <div class="tags">${e.tags.map(t => <span class="tag">#${t}</span>).join("")}</div>
    `;

    entriesEl.appendChild(div);
  });
}

// Stats
function updateStats() {
  statsEl.textContent = ${entries.length} total entries;
}