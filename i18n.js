(() => {
  const TRANSLATIONS = {
    ru: {
      "title.index": "arrangio — пространственная оптимизация и расстановка объектов",
      "title.playground": "Playground — arrangio",
      "nav.overview": "Обзор",
      "nav.playground": "Playground",
      "nav.github": "GitHub",
      "hero.title": "Пространственная оптимизация и расстановка объектов",
      "hero.desc": "Описываете объекты, пространство и правила — arrangio ищет раскладку без пересечений на плоскости, в объёме или по готовым местам за миллисекунды.",
      "hero.cta": "Открыть Playground",
      "hero.copy": "Копировать",
      "hero.copied": "Готово",
      "hero.status": "Пока pre-alpha — стабильной версии нет, возможны breaking changes.",
      "hero.demoTitle": "Демонстрация",
      "hero.hint": "",
      "hero.pause": "Пауза",
      "hero.auto": "Авто",
      "hero.zoneLabel": "",
      "hero.step1.label": "",
      "hero.step1.badge": "",
      "hero.step1.caption": "",
      "hero.step2.label": "",
      "hero.step2.badge": "",
      "hero.step2.caption": "",
      "hero.step3.label": "",
      "hero.step3.badge": "",
      "hero.step3.caption": "",
      "hero.step4.label": "",
      "hero.step4.badge": "",
      "hero.step4.caption": "",
      "feat.title": "Возможности",
      "feat.1.t": "2D, 3D и готовые слоты",
      "feat.1.d": "Свободная раскладка на плоскости, в 3D, по фиксированным местам или их комбинация — с боксами, воксельными формами и поворотами",
      "feat.2.t": "Готовые правила для типовых задач",
      "feat.2.d": "Запрет пересечений, зазоры, границы и запретные зоны, направление фасада, расстояния между парами и лимиты по зонам",
      "feat.3.t": "Жёсткие и мягкие ограничения",
      "feat.3.d": "Любое правило можно сделать обязательным (",
      "feat.3.d2": ") или желательным (",
      "feat.3.d3": ") с нужным весом, чтобы находить компромиссы при решении различных задач",
      "feat.4.t": "Свои правила на Go",
      "feat.4.d": "Не хватает встроенного набора — опишите своё правило одним методом",
      "feat.4.d2": "и подключите наравне с остальными",
      "feat.5.t": "Отклик за миллисекунды",
      "feat.5.d": "Типовые сцены решаются за десятки миллисекунд — подходит и для бэкенда, и для интерактивных редакторов с пересчётом на лету",
      "feat.6.t": "Go-библиотека и WebAssembly",
      "feat.6.d": "Подключается напрямую в Go-проекты или собирается в WebAssembly для браузера, как в Playground",
      "pg.seed": "Вариант",
      "pg.solve": "Решить",
      "pg.resetCam": "Сбросить вид",
      "pg.loading": "Загрузка движка…",
      "pg.ready": "Готово",
      "pg.solving": "Вычисляем…",
      "pg.allOk": "Все правила соблюдены",
      "pg.someViolated": "Часть правил нарушена",
      "pg.schemaErr": "Ошибка в описании сцены",
      "pg.wasmErr": "Ошибка загрузки движка",
      "pg.scene": "Сцена",
      "pg.shortcut": "Ctrl+Enter — решить",
      "pg.placed": "Размещено: {n} из {m}",
      "pg.legendObj": "Объект",
      "pg.legendZone": "Зона",
      "pg.legendSlot": "Слот",
      "pg.legendLink": "Связь",
      "pg.controlsHint": "ЛКМ — вращение · ПКМ / Shift — сдвиг · Колесо — масштаб",
      "pg.ms": "мс",
      "pg.tipPos": "позиция",
      "pg.tipSize": "размер",
      "pg.tipTags": "теги",
      "preset.classroom": "Рассадка в классе",
      "preset.datacenter": "ЦОД и стойки",
      "preset.warehouse": "Склад",
      "preset.pack_3d": "Обход препятствия",
      "preset.slots_3d": "Двухъярусные слоты",
      "preset.slots_floor": "Слоты на плоскости",
      "preset.zone_load": "Балансировка зон",
      "preset.separation_pack": "Отступы и выравнивание",
      "preset.graph_3d": "Топология кластера",
    },
    en: {
      "title.index": "arrangio — spatial optimization and layout engine",
      "title.playground": "Playground — arrangio",
      "nav.overview": "Overview",
      "nav.playground": "Playground",
      "nav.github": "GitHub",
      "hero.title": "Spatial optimization and layout engine",
      "hero.desc": "Describe your objects, space, and rules — arrangio finds collision-free layouts on a plane, in 3D, or across predefined slots in milliseconds.",
      "hero.cta": "Open Playground",
      "hero.copy": "Copy",
      "hero.copied": "Copied",
      "hero.status": "Pre-alpha — no stable release yet, expect breaking changes.",
      "hero.demoTitle": "Demo",
      "hero.hint": "Drag to orbit 3D",
      "hero.pause": "Pause",
      "hero.auto": "Auto",
      "hero.zoneLabel": "keepout",
      "hero.step1.label": "Step 1 of 4",
      "hero.step1.badge": "Collision-free",
      "hero.step1.caption": "Blocks of different heights pack cleanly inside the boundary",
      "hero.step2.label": "Step 2 of 4",
      "hero.step2.badge": "Obstacle avoidance",
      "hero.step2.caption": "A restricted volume appears and blocks smoothly flow around it",
      "hero.step3.label": "Step 3 of 4",
      "hero.step3.badge": "Grouped links",
      "hero.step3.caption": "Linked pairs of objects pull closer together",
      "hero.step4.label": "Step 4 of 4",
      "hero.step4.badge": "Tiers and orientation",
      "hero.step4.caption": "Objects snap into lower and upper slots with matching orientation",
      "feat.title": "Capabilities",
      "feat.1.t": "2D, 3D, and predefined slots",
      "feat.1.d": "Free layout on a plane, in 3D space, across fixed slots, or mixed in one scene — with boxes, voxel shapes, and orthogonal rotations.",
      "feat.2.t": "Built-in spatial rules",
      "feat.2.d": "No-collision, clearances, boundaries and keepout zones, facing direction, pairwise distances, and per-zone limits.",
      "feat.3.t": "Hard and soft constraints",
      "feat.3.d": "Mark any rule as mandatory (",
      "feat.3.d2": ") or weighted (",
      "feat.3.d3": ") to balance strict requirements against layout preferences.",
      "feat.4.t": "Custom rules in Go",
      "feat.4.d": "Need domain-specific logic? Implement a single",
      "feat.4.d2": "method and plug your rule in alongside the built-in ones.",
      "feat.5.t": "Millisecond solve times",
      "feat.5.d": "Typical scenes solve in tens of milliseconds — fast enough for backend services and interactive editors alike.",
      "feat.6.t": "Go library and WebAssembly",
      "feat.6.d": "Embed directly in Go applications or compile to WebAssembly to run in the browser, as in the Playground.",
      "pg.seed": "Seed",
      "pg.solve": "Solve",
      "pg.resetCam": "Reset view",
      "pg.loading": "Loading engine…",
      "pg.ready": "Ready",
      "pg.solving": "Solving…",
      "pg.allOk": "All rules satisfied",
      "pg.someViolated": "Some rules violated",
      "pg.schemaErr": "Scene definition error",
      "pg.wasmErr": "Engine failed to load",
      "pg.scene": "Scene",
      "pg.shortcut": "Ctrl+Enter to solve",
      "pg.placed": "Placed: {n} of {m}",
      "pg.legendObj": "Object",
      "pg.legendZone": "Zone",
      "pg.legendSlot": "Slot",
      "pg.legendLink": "Link",
      "pg.controlsHint": "Left-drag — orbit · Right-drag / Shift — pan · Wheel — zoom",
      "pg.ms": "ms",
      "pg.tipPos": "position",
      "pg.tipSize": "size",
      "pg.tipTags": "tags",
      "preset.classroom": "Classroom seating",
      "preset.datacenter": "Datacenter racks",
      "preset.warehouse": "Warehouse floor",
      "preset.pack_3d": "Obstacle avoidance",
      "preset.slots_3d": "Two-tier slots",
      "preset.slots_floor": "Floor slots",
      "preset.zone_load": "Zone load balancing",
      "preset.separation_pack": "Clearances & alignment",
      "preset.graph_3d": "Cluster topology",
    },
  };

  const STORAGE_KEY = "arrangio_lang";
  const listeners = new Set();

  function detectInitialLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const q = params.get("lang");
      if (q === "ru" || q === "en") return q;
    } catch (_) {}
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "ru" || saved === "en") return saved;
    } catch (_) {}
    return "ru";
  }

  let currentLang = detectInitialLang();

  function t(key, vars) {
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.ru;
    let str = dict[key];
    if (str === undefined) str = TRANSLATIONS.ru[key] || key;
    if (vars) {
      for (const [k, v] of Object.entries(vars)) {
        str = str.replace(new RegExp(`\\{${k}\\}`, "g"), String(v));
      }
    }
    return str;
  }

  function apply() {
    document.documentElement.lang = currentLang;
    const titleKey = document.body && document.body.dataset.titleKey;
    if (titleKey) {
      document.title = t(titleKey);
    }
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.langBtn === currentLang);
    });
  }

  function setLang(lang) {
    if (lang !== "ru" && lang !== "en") return;
    currentLang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {}
    apply();
    for (const fn of listeners) {
      fn(currentLang);
    }
  }

  function onChange(fn) {
    listeners.add(fn);
  }

  function bindButtons() {
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.addEventListener("click", () => setLang(btn.dataset.langBtn));
    });
    apply();
  }

  window.arrangioI18n = {
    getLang: () => currentLang,
    setLang,
    t,
    apply,
    onChange,
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindButtons);
  } else {
    bindButtons();
  }
})();
