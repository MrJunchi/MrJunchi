(function () {
  "use strict";

  const CATEGORIES = [
    { id: "all", label: "すべて" },
    { id: "character", label: "キャラクター" },
    { id: "costume", label: "衣装" },
    { id: "accessory", label: "小物・アクセサリー" },
    { id: "world", label: "ワールド・背景" },
    { id: "system", label: "ギミック・システム" }
  ];

  const state = {
    category: "all",
    query: "",
    sort: "updated_desc"
  };

  const grid = document.getElementById("modelGrid");
  const emptyState = document.getElementById("emptyState");
  const resultCount = document.getElementById("resultCount");
  const searchInput = document.getElementById("searchInput");
  const sortSelect = document.getElementById("sortSelect");
  const categoryFilters = document.getElementById("categoryFilters");

  const modalOverlay = document.getElementById("modalOverlay");
  const modalClose = document.getElementById("modalClose");
  const modalThumb = document.getElementById("modalThumb");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalMeta = document.getElementById("modalMeta");
  const modalDesc = document.getElementById("modalDesc");
  const modalTags = document.getElementById("modalTags");
  const modalBoxLink = document.getElementById("modalBoxLink");

  function categoryLabel(id) {
    const found = CATEGORIES.find((c) => c.id === id);
    return found ? found.label : id;
  }

  function renderCategoryChips() {
    categoryFilters.innerHTML = "";
    CATEGORIES.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip" + (state.category === cat.id ? " active" : "");
      btn.textContent = cat.label;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(state.category === cat.id));
      btn.addEventListener("click", () => {
        state.category = cat.id;
        renderCategoryChips();
        renderGrid();
      });
      categoryFilters.appendChild(btn);
    });
  }

  function getFilteredModels() {
    let list = MODELS.slice();

    if (state.category !== "all") {
      list = list.filter((m) => m.category === state.category);
    }

    if (state.query.trim()) {
      const q = state.query.trim().toLowerCase();
      list = list.filter((m) => {
        const haystack = [m.name, ...(m.tags || []), m.author, m.format]
          .join(" ")
          .toLowerCase();
        return haystack.includes(q);
      });
    }

    switch (state.sort) {
      case "updated_asc":
        list.sort((a, b) => a.updatedAt.localeCompare(b.updatedAt));
        break;
      case "name_asc":
        list.sort((a, b) => a.name.localeCompare(b.name, "ja"));
        break;
      case "size_desc":
        list.sort((a, b) => b.fileSizeMB - a.fileSizeMB);
        break;
      case "size_asc":
        list.sort((a, b) => a.fileSizeMB - b.fileSizeMB);
        break;
      case "updated_desc":
      default:
        list.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
        break;
    }

    return list;
  }

  function formatSize(mb) {
    if (mb >= 1024) return (mb / 1024).toFixed(1) + " GB";
    return mb + " MB";
  }

  function createCard(model) {
    const card = document.createElement("article");
    card.className = "card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", model.name + " の詳細を見る");

    const thumb = document.createElement("div");
    thumb.className = "card-thumb";
    thumb.style.background = `var(--${model.thumbnail || "grad-1"})`;
    thumb.textContent = model.name;
    if (model.featured) {
      const badge = document.createElement("span");
      badge.className = "featured-badge";
      badge.textContent = "注目";
      thumb.appendChild(badge);
    }

    const body = document.createElement("div");
    body.className = "card-body";

    const catBadge = document.createElement("span");
    catBadge.className = "badge";
    catBadge.textContent = categoryLabel(model.category);

    const title = document.createElement("h3");
    title.className = "card-title";
    title.textContent = model.name;

    const meta = document.createElement("p");
    meta.className = "card-meta";
    meta.textContent = `${model.format} ・ ${formatSize(model.fileSizeMB)} ・ 更新日 ${model.updatedAt}`;

    const tags = document.createElement("div");
    tags.className = "card-tags";
    (model.tags || []).forEach((t) => {
      const tag = document.createElement("span");
      tag.className = "tag";
      tag.textContent = t;
      tags.appendChild(tag);
    });

    body.append(catBadge, title, meta, tags);
    card.append(thumb, body);

    const open = () => openModal(model);
    card.addEventListener("click", open);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });

    return card;
  }

  function renderGrid() {
    const list = getFilteredModels();
    grid.innerHTML = "";
    list.forEach((model) => grid.appendChild(createCard(model)));

    emptyState.hidden = list.length !== 0;
    resultCount.textContent = `${list.length} 件のモデル`;
  }

  function openModal(model) {
    modalThumb.style.background = `var(--${model.thumbnail || "grad-1"})`;
    modalCategory.textContent = categoryLabel(model.category);
    modalTitle.textContent = model.name;
    modalMeta.textContent = `${model.format} ・ ${formatSize(model.fileSizeMB)} ・ 担当: ${model.author} ・ 更新日 ${model.updatedAt}`;
    modalDesc.textContent = model.description;

    modalTags.innerHTML = "";
    (model.tags || []).forEach((t) => {
      const tag = document.createElement("span");
      tag.className = "tag";
      tag.textContent = t;
      modalTags.appendChild(tag);
    });

    modalBoxLink.href = model.boxUrl || "#";

    modalOverlay.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modalOverlay.hidden = true;
    document.body.style.overflow = "";
  }

  modalClose.addEventListener("click", closeModal);
  modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modalOverlay.hidden) closeModal();
  });

  searchInput.addEventListener("input", (e) => {
    state.query = e.target.value;
    renderGrid();
  });

  sortSelect.addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderGrid();
  });

  renderCategoryChips();
  renderGrid();
})();
