(() => {
  const TRANSLATIONS = {
    ru: {
      "title.index": "arrangio — библиотека оптимизации пространственных расстановок",
      "title.playground": "Playground — arrangio",
      "nav.overview": "Обзор",
      "nav.playground": "Playground",
      "nav.github": "GitHub",
      "hero.title": "Go-библиотека для расстановки объектов в 2D и 3D по вашим правилам",
      "hero.desc": "Задайте пространство, объекты, правила расстановки в YAML или Go и получите раскладку: стойки в датацентре, парты в классе, коробки на складе",
      "hero.cta": "Открыть Playground",
      "hero.copy": "Копировать",
      "hero.copied": "Скопировано",
      "hero.demoNote": "Анимация иллюстративная: позиции на шагах заданы вручную. Настоящий решатель работает в Playground.",
      "hero.hint": "Перетащите, чтобы вращать",
      "hero.pause": "Пауза",
      "hero.auto": "Авто",
      "hero.zoneLabel": "keepout",
      "hero.step1.label": "Шаг 1 из 4",
      "hero.step1.badge": "+ containment, no_collision",
      "hero.step1.caption": "8 блоков разной высоты внутри границ, без пересечений",
      "hero.step2.label": "Шаг 2 из 4",
      "hero.step2.badge": "+ zone_exclusion",
      "hero.step2.caption": "Добавили запретную зону, блоки ушли из неё",
      "hero.step3.label": "Шаг 3 из 4",
      "hero.step3.badge": "+ distance",
      "hero.step3.caption": "Пары #alpha и #beta стянуты на расстояние до 120",
      "hero.step4.label": "Шаг 4 из 4",
      "hero.step4.badge": "+ slot_groups, orientation",
      "hero.step4.caption": "Блоки встали в слоты на двух ярусах и развернулись фасадом",
      "diff.title": "Почему arrangio",
      "diff.1.t": "Много классов задач в одной модели",
      "diff.1.d": "Свободная раскладка в 2D и 3D, назначение по фиксированным слотам или их смесь в одной сцене. Единый набор правил для тегов, зон, связей и компактности — вместо отдельного упаковщика, отдельного рассадчика и самописных эвристик",
      "diff.2.t": "Высокая скорость",
      "diff.2.d": "2D-сцена из 128 объектов считается примерно за 170 мс на одном ядре. При ходе пересчитываются только затронутые ячейки 3D-сетки, а в горячем пути оценки хода нет аллокаций — решатель успевает проверить сотни тысяч вариантов в секунду. <a href=\"#speed\">См. замеры ниже</a>",
      "diff.3.t": "Чистый Go, ноль зависимостей",
      "diff.3.d": "Без cgo, C++, JVM и отдельного Python-сервиса: ядро <code>arrangio/core</code> без внешних зависимостей ставится одним <code>go get</code>, а YAML/JSON-схема в отдельном модуле <code>arrangio/schema</code>. Без переписывания собирается в WebAssembly и считает прямо в браузере, как в <a href=\"playground.html\">Playground</a>",
      "diff.4.t": "Кастомизируемость",
      "diff.4.d": "Описание сцены и оценщик ходов (<code>ScoreDirector</code>) отделены от алгоритмов поиска: можно комбинировать разные стадии (конструктивный старт, локальный поиск, LNS) или подключить свой решатель",
      "diff.code.t": "Своё правило — один метод",
      "diff.code.d": "Реализуйте <code>Evaluate</code> и подключите правило так же, как встроенные:",
      "diff.code.comment": "// тянет объекты к стене Y = 0",
      "diff.code.unary": "// опционально: без соседей",
      "bench.title": "Скорость",
      "bench.desc": "Сравнение с Google OR-Tools CP-SAT 9.15 на одинаковых 2D-сценах: запрет пересечений и попарные расстояния L1, плотность около 45%, лимит 15 с. arrangio работает в один поток, CP-SAT в стандартном режиме на 12 потоках:",
      "bench.col.n": "Объектов",
      "bench.col.ours": "arrangio, мс",
      "bench.col.l1": "L1",
      "bench.col.cpsat": "CP-SAT до того же L1, мс",
      "bench.col.speedup": "Разница",
      "bench.col.best": "Лучший L1 у CP-SAT за 15 с",
      "bench.note": "Скрипты замера: <a href=\"https://github.com/arrangio/core/tree/main/assets/scripts\" target=\"_blank\" rel=\"noreferrer\">core/assets/scripts</a>",
      "bench.chart1.title": "Время до того же качества",
      "bench.chart1.sub": "Логарифмическая шкала, меньше — быстрее",
      "bench.chart1.ratio": "Ускорение",
      "bench.legend.ours": "arrangio (1 поток)",
      "bench.legend.cpsat": "CP-SAT 9.15 (12 потоков)",
      "bench.v.16.ours": "16 мс",
      "bench.v.16.cpsat": "446 мс",
      "bench.v.32.ours": "33 мс",
      "bench.v.32.cpsat": "2,33 с",
      "bench.v.64.ours": "85 мс",
      "bench.v.64.cpsat": "5,31 с",
      "bench.v.128.ours": "169 мс",
      "bench.v.128.cpsat": "14,77 с",
      "bench.tick.1ms": "1 мс",
      "bench.tick.10ms": "10 мс",
      "bench.tick.100ms": "100 мс",
      "bench.tick.1s": "1 с",
      "bench.tick.15s": "15 с",
      "bench.chart2.title": "Конечное качество arrangio vs CP-SAT",
      "bench.chart2.sub": "Нормировано внутри каждой задачи, меньше — лучше",
      "bench.chart2.gap": "Разрыв",
      "bench.legend.oursShort": "arrangio",
      "bench.legend.cpsat15": "CP-SAT",
      "bench.gap.128": "+1,3%",
      "bench.chart2.foot": "На малых сценах за 15 с CP-SAT находит заметно более плотное решение, на N = 128 разрыв сжимается до 1,3%.",
      "bench.env": "AMD Ryzen 5 5500 · Go 1.26.8 (1 поток, медиана по 5 seed) vs OR-Tools CP-SAT 9.15.6755 (12 потоков) · лимит 15 с",
      "limits.title": "Чего arrangio не умеет",
      "limits.1": "Пока все встроенные решатели эвристические — библиотека не подходит для нахождения гарантированно наилучшей расстановки",
      "limits.2": "Повороты только ортогональные, с шагом 90°. Произвольных углов нет и не будет",
      "limits.3": "Координаты целые (<code>int64</code>)",
      "limits.4": "Физики нет: устойчивость штабеля и опору под объектом движок пока не проверяет",
      "pg.seed": "Seed",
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
      "title.index": "arrangio — spatial layout optimization library",
      "title.playground": "Playground — arrangio",
      "nav.overview": "Overview",
      "nav.playground": "Playground",
      "nav.github": "GitHub",
      "hero.title": "A Go library for laying out objects in 2D and 3D under your rules",
      "hero.desc": "Define your space, objects, and layout rules in YAML or Go and get a layout back: racks in a datacenter, desks in a classroom, boxes in a warehouse",
      "hero.cta": "Open Playground",
      "hero.copy": "Copy",
      "hero.copied": "Copied",
      "hero.demoNote": "The animation is illustrative: step positions are set by hand. The real solver runs in the Playground.",
      "hero.hint": "Drag to rotate",
      "hero.pause": "Pause",
      "hero.auto": "Auto",
      "hero.zoneLabel": "keepout",
      "hero.step1.label": "Step 1 of 4",
      "hero.step1.badge": "+ containment, no_collision",
      "hero.step1.caption": "8 blocks of different heights inside the bounds, no overlaps",
      "hero.step2.label": "Step 2 of 4",
      "hero.step2.badge": "+ zone_exclusion",
      "hero.step2.caption": "A keepout zone is added and the blocks move out of it",
      "hero.step3.label": "Step 3 of 4",
      "hero.step3.badge": "+ distance",
      "hero.step3.caption": "#alpha and #beta pairs are pulled within 120 units",
      "hero.step4.label": "Step 4 of 4",
      "hero.step4.badge": "+ slot_groups, orientation",
      "hero.step4.caption": "Blocks move into slots on two tiers and turn their front side",
      "diff.title": "Why arrangio",
      "diff.1.t": "Many layout problems in one model",
      "diff.1.d": "Free 2D and 3D placement, predefined slot assignment, or both mixed in the same scene. One rule model across tags, zones, links and compactness — instead of separate bin packers, slot solvers and ad-hoc heuristics",
      "diff.2.t": "High speed",
      "diff.2.d": "A 128-object 2D scene solves in about 170 ms on one core. Each move re-scores only neighbors in the affected cells of a 3D spatial grid with zero allocations in the move-scoring hot path, evaluating hundreds of thousands of moves per second. <a href=\"#speed\">See benchmarks below</a>",
      "diff.3.t": "Pure Go, zero dependencies",
      "diff.3.d": "No cgo, C++, JVM or separate Python service: the zero-dependency <code>arrangio/core</code> installs with one <code>go get</code>, while YAML/JSON schemas and <code>DefaultWebLimits</code> live in <code>arrangio/schema</code>. The same core compiles to WebAssembly and runs directly in the browser — just like the <a href=\"playground.html\">Playground</a>",
      "diff.4.t": "Customizability",
      "diff.4.d": "Scene modeling and move scoring (<code>ScoreDirector</code>) are decoupled from search algorithms: combine stages (constructive placers, local search, LNS) or plug in your own solver. Custom rules are plain Go functions implementing a single <code>Evaluate</code> method — no need to linearize logic into MIP or CP-SAT equations",
      "diff.code.t": "A custom rule is one method",
      "diff.code.d": "Implement <code>Evaluate</code> and register your rule the same way as the built-in ones:",
      "diff.code.comment": "// pulls objects toward the Y = 0 wall",
      "diff.code.unary": "// optional: no neighbor lookup",
      "bench.title": "Speed",
      "bench.desc": "Compared with Google OR-Tools CP-SAT 9.15 on identical 2D scenes: no overlaps and pairwise L1 distances, ~45% packing density, 15 s limit. arrangio runs on one thread, CP-SAT in its default 12-thread mode:",
      "bench.col.n": "Objects",
      "bench.col.ours": "arrangio, ms",
      "bench.col.l1": "L1",
      "bench.col.cpsat": "CP-SAT to same L1, ms",
      "bench.col.speedup": "Speedup",
      "bench.col.best": "CP-SAT best L1 in 15 s",
      "bench.note": "Benchmark scripts: <a href=\"https://github.com/arrangio/core/tree/main/assets/scripts\" target=\"_blank\" rel=\"noreferrer\">core/assets/scripts</a>.",
      "bench.chart1.title": "Time to reach equal quality",
      "bench.chart1.sub": "Log scale, lower is faster",
      "bench.chart1.ratio": "Speedup",
      "bench.legend.ours": "arrangio (1 thread)",
      "bench.legend.cpsat": "CP-SAT 9.15 (12 threads)",
      "bench.v.16.ours": "16 ms",
      "bench.v.16.cpsat": "446 ms",
      "bench.v.32.ours": "33 ms",
      "bench.v.32.cpsat": "2.33 s",
      "bench.v.64.ours": "85 ms",
      "bench.v.64.cpsat": "5.31 s",
      "bench.v.128.ours": "169 ms",
      "bench.v.128.cpsat": "14.77 s",
      "bench.tick.1ms": "1 ms",
      "bench.tick.10ms": "10 ms",
      "bench.tick.100ms": "100 ms",
      "bench.tick.1s": "1 s",
      "bench.tick.15s": "15 s",
      "bench.chart2.title": "Final quality: arrangio vs CP-SAT",
      "bench.chart2.sub": "Normalized per scene, lower is better",
      "bench.chart2.gap": "Gap",
      "bench.legend.oursShort": "arrangio",
      "bench.legend.cpsat15": "CP-SAT",
      "bench.gap.128": "+1.3%",
      "bench.chart2.foot": "On small scenes CP-SAT finds tighter layouts in 15 s; at N = 128 the gap narrows to 1.3%.",
      "bench.env": "AMD Ryzen 5 5500 · Go 1.26.8 (1 thread, median of 5 seeds) vs OR-Tools CP-SAT 9.15.6755 (12 threads) · 15 s limit",
      "limits.title": "What arrangio doesn't do",
      "limits.1": "Right now all built-in solvers are heuristic, so the library is not suited for finding a proven-optimal layout",
      "limits.2": "Rotations are orthogonal only, in 90° steps. Arbitrary angles are not supported and won't be",
      "limits.3": "Coordinates are integers (<code>int64</code>)",
      "limits.4": "No physics: stack stability and support under an object are not checked yet",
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
    // `data-i18n-html` is only for our own static strings with inline `<code>` and links
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      el.innerHTML = t(el.dataset.i18nHtml);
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
