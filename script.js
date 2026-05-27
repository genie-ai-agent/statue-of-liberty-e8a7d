// Render symbol cards
const symGrid = document.getElementById("sym-grid");
if (symGrid && typeof SYMBOLS !== "undefined") {
  symGrid.innerHTML = SYMBOLS.map(s => `
    <div class="sym-card">
      <div class="icon">${s.icon}</div>
      <h3>${s.title}</h3>
      <p>${s.body}</p>
    </div>
  `).join("");
}

// Render facts
const factsGrid = document.getElementById("facts-grid");
if (factsGrid && typeof FACTS !== "undefined") {
  factsGrid.innerHTML = FACTS.map(f => `
    <div class="fact">
      <div class="num">${f.num}</div>
      <div class="label">${f.label}</div>
    </div>
  `).join("");
}

// Render timeline
const tl = document.getElementById("timeline");
if (tl && typeof TIMELINE !== "undefined") {
  tl.innerHTML = TIMELINE.map(t => `
    <li class="t-item">
      <div class="t-year">${t.year}</div>
      <h3 class="t-title">${t.title}</h3>
      <p class="t-body">${t.body}</p>
    </li>
  `).join("");

  // Reveal on scroll
  const items = tl.querySelectorAll(".t-item");
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  items.forEach(i => io.observe(i));
}
