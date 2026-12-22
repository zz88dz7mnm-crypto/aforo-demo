/**
 * Menu renderer.
 *
 * Reads window.DEFAULT_MENU_DATA (assets/menu-data.js) and builds the home
 * page cards and every menu page.
 *
 * It first asks /api/menu (the database the admin panel edits). If that is not
 * available (static hosting, file://), it falls back to the flat file.
 */
(function () {
  const CHANNEL_NAME = "menu-updates";

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function fallback() {
    return clone(window.DEFAULT_MENU_DATA || {});
  }

  async function getData() {
    try {
      const response = await fetch("/api/menu", { cache: "no-store" });
      if (!response.ok) throw new Error("bad-status");
      return await response.json();
    } catch (error) {
      return fallback();
    }
  }

  function escapeHtml(text) {
    return String(text).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  const ARROW =
    '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6" /></svg>';

  function renderCards(grid, cards) {
    grid.innerHTML = "";
    cards.forEach((card, index) => {
      const link = el(
        "a",
        `section-card${card.image ? " section-card--photo" : ""}${
          card.soldOut ? " section-card--sold-out" : ""
        }`
      );
      link.href = card.soldOut ? "#" : card.href;
      if (card.soldOut) {
        link.setAttribute("aria-disabled", "true");
        link.addEventListener("click", (event) => event.preventDefault());
      }

      if (card.image) {
        const image = el("img");
        image.src = card.image;
        image.alt = "";
        image.loading = "lazy";
        link.appendChild(image);
        if (card.imagePosition) link.style.setProperty("--image-position", card.imagePosition);
      }

      link.appendChild(el("span", "section-card__index", String(index + 1).padStart(2, "0")));

      const body = el("div", "section-card__body");
      body.appendChild(el("span", "", card.label));
      if (card.caption) body.appendChild(el("small", "", card.caption));
      link.appendChild(body);

      if (card.soldOut) {
        link.appendChild(el("em", "sold-out-badge", "Agotado"));
      } else {
        const arrow = el("span", "section-card__arrow");
        arrow.innerHTML = ARROW;
        link.appendChild(arrow);
      }

      grid.appendChild(link);
    });
  }

  function renderItem(item, categorySoldOut) {
    const soldOut = Boolean(item.soldOut || categorySoldOut);
    const row = el("div", `item${soldOut ? " item--sold-out" : ""}`);

    const line = el("div", "item__line");
    line.appendChild(el("span", "item__name", item.name));
    const price = soldOut ? "Agotado" : item.price || "";
    if (price) {
      line.appendChild(el("span", "item__dots"));
      line.appendChild(el("span", "item__price", price));
    }
    row.appendChild(line);

    if (item.description) row.appendChild(el("span", "item__desc", item.description));
    return row;
  }

  function renderCategory(category) {
    const article = el("article", `category${category.soldOut ? " category--sold-out" : ""}`);

    if (category.title || category.description) {
      const head = el("div", "category__head");
      if (category.title) head.appendChild(el("h3", "", category.title));
      if (category.description) head.appendChild(el("p", "", category.description));
      if (category.soldOut) head.appendChild(el("em", "sold-out-badge", "Agotado"));
      article.appendChild(head);
    }

    const itemsWrap = el("div", "items");
    (category.items || []).forEach((item) => {
      itemsWrap.appendChild(renderItem(item, category.soldOut));
    });
    article.appendChild(itemsWrap);
    return article;
  }

  function renderMenuPage(section, page) {
    const heading = section.querySelector(".section-heading");
    section.innerHTML = "";

    if (heading) {
      const eyebrow = heading.querySelector("p");
      const title = heading.querySelector("h2");
      if (eyebrow && page.eyebrow) eyebrow.textContent = page.eyebrow;
      if (title && page.title) title.textContent = page.title;
      section.appendChild(heading);
    }

    if (page.soldOut) {
      section.appendChild(
        el("p", "menu-note", "Esta sección está agotada por el momento.")
      );
      return;
    }

    if (page.note) {
      const note = el("p", "menu-note");
      // Notes allow <strong> for emphasis; everything else is shown as text.
      note.innerHTML = escapeHtml(page.note).replace(/&lt;(\/?)strong&gt;/g, "<$1strong>");
      section.appendChild(note);
    }

    (page.groups || []).forEach((group) => {
      if (group.label) section.appendChild(el("p", "menu-group", group.label));
      (group.categories || []).forEach((category) => {
        section.appendChild(renderCategory(category));
      });
    });
  }

  function currentFile() {
    const file = window.location.pathname.split("/").pop();
    return !file ? "index.html" : file;
  }

  async function render() {
    const data = await getData();
    const file = currentFile();

    if (file === "index.html") {
      const grid = document.querySelector("#menu .section-picker__grid");
      if (grid && data.cards) renderCards(grid, data.cards);
      return;
    }

    if (file === "drinks.html") {
      const grid = document.querySelector("#drinks .section-picker__grid");
      if (grid && data.beverageCards) renderCards(grid, data.beverageCards);
      return;
    }

    const page = data.pages && data.pages[file];
    const section = document.querySelector(".menu-section");
    if (page && section) renderMenuPage(section, page);
  }

  window.MenuApp = { CHANNEL_NAME, getData, render };

  render();

  if ("BroadcastChannel" in window) {
    new BroadcastChannel(CHANNEL_NAME).addEventListener("message", render);
  }
})();
