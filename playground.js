(() => {
  const i18n = window.arrangioI18n;
  const presetsEl = document.getElementById("pg-presets");
  const seedEl = document.getElementById("pg-seed");
  const runBtn = document.getElementById("pg-run");
  const resetViewBtn = document.getElementById("pg-reset-view");
  const editorEl = document.getElementById("pg-editor");
  const errorEl = document.getElementById("pg-error");
  const statusPillEl = document.getElementById("pg-status-pill");
  const placedBadgeEl = document.getElementById("pg-placed-badge");
  const canvasWell = document.getElementById("pg-canvas-well");
  const tooltipEl = document.getElementById("pg-tooltip");
  const modeBtns = Array.from(document.querySelectorAll("[data-pg-mode]"));

  const PRESETS = [
    {
      id: "pack_3d",
      nameKey: "preset.pack_3d",
      yaml: `world:
  min: [0, 0, 0]
  max: [480, 320, 90]

zones:
  - { name: keepout, anchor: [185, 105, 0], size: [110, 105, 80], tags: [keepout] }

items:
  tall_unit:
    size: [54, 48, 72]
    domain: { min: [15, 15, 0], max: [465, 305, 0] }
    tags: [beta]
  mid_unit:
    size: [68, 44, 48]
    domain: { min: [15, 15, 0], max: [465, 305, 0] }
    tags: [alpha]
  low_unit:
    size: [46, 46, 24]
    domain: { min: [15, 15, 0], max: [465, 305, 0] }
    tags: [core]

entities:
  - { id: 1, item: tall_unit, count: 3 }
  - { id: 4, item: mid_unit, count: 3 }
  - { id: 7, item: low_unit, count: 4 }

defaults:
  hard_weight: 10
  soft_weight: 1

rules:
  - { type: containment, target: "*", min: [15, 15, 0], max: [465, 305, 90] }
  - { type: no_collision, target: "*", obstacle: "*" }
  - { type: zone_exclusion, target: "*", zone: "#keepout" }
  - { type: bbox, target: "*", axes: xy, mode: area_xy, max_limit: 95000, soft: true, weight: 0.001 }

pipeline:
  - { type: extreme_points, seed: 7, allow_infeasible: true }
  - type: local_search
    seed: 7
    max_iterations: 12000
    time_budget_ms: 1000
    enable_lns: true
`,
    },
    {
      id: "slots_3d",
      nameKey: "preset.slots_3d",
      yaml: `world:
  min: [0, 0, 0]
  max: [520, 320, 110]

slot_groups:
  rack:
    - { anchor: [45, 45, 0], tags: [lower] }
    - { anchor: [165, 45, 0], tags: [lower] }
    - { anchor: [285, 45, 0], tags: [lower] }
    - { anchor: [405, 45, 0], tags: [lower] }
    - { anchor: [45, 200, 56], tags: [upper] }
    - { anchor: [165, 200, 56], tags: [upper] }
    - { anchor: [285, 200, 56], tags: [upper] }
    - { anchor: [405, 200, 56], tags: [upper] }

zones:
  - { name: aisle, anchor: [40, 120, 0], size: [440, 52, 95], tags: [keepout] }

items:
  alpha_box:
    size: [58, 52, 34]
    domain: { slots: rack }
    tags: [alpha]
  beta_box:
    size: [58, 52, 42]
    domain: { slots: rack }
    tags: [beta]
  core_box:
    size: [58, 52, 26]
    domain: { slots: rack }
    tags: [core]

entities:
  - { id: 1, item: alpha_box, count: 2 }
  - { id: 3, item: beta_box, count: 2 }
  - { id: 5, item: core_box, count: 2 }

defaults:
  hard_weight: 10
  soft_weight: 1

rules:
  - { type: unplaced, target: "*" }
  - { type: distance, from: "#alpha", to: "#beta", max_dist: 170, metric: l1, soft: true, weight: 1 }

pipeline:
  - { type: slot_greedy, seed: 7, allow_infeasible: true }
  - type: local_search
    seed: 7
    max_iterations: 6000
    time_budget_ms: 800
    enable_lns: true
`,
    },
    {
      id: "slots_floor",
      nameKey: "preset.slots_floor",
      yaml: `world:
  min: [0, 0, 0]
  max: [520, 320, 50]

slot_groups:
  bays:
    - { anchor: [40, 40, 0], tags: [north] }
    - { anchor: [160, 40, 0], tags: [north] }
    - { anchor: [280, 40, 0], tags: [north] }
    - { anchor: [400, 40, 0], tags: [north] }
    - { anchor: [40, 210, 0], tags: [south] }
    - { anchor: [160, 210, 0], tags: [south] }
    - { anchor: [280, 210, 0], tags: [south] }
    - { anchor: [400, 210, 0], tags: [south] }

zones:
  - { name: aisle, anchor: [40, 125, 0], size: [420, 55, 50], tags: [keepout] }

items:
  alpha_unit:
    size: [56, 48, 28]
    domain: { slots: bays }
  beta_unit:
    size: [56, 48, 36]
    domain: { slots: bays }
  aux_unit:
    size: [56, 48, 22]
    domain: { slots: bays }

entities:
  - { id: 1, item: alpha_unit, tags: [alpha] }
  - { id: 2, item: alpha_unit, tags: [alpha] }
  - { id: 3, item: beta_unit, tags: [beta] }
  - { id: 4, item: beta_unit, tags: [beta] }
  - { id: 5, item: aux_unit, tags: [core] }
  - { id: 6, item: aux_unit, tags: [core] }

defaults:
  hard_weight: 10
  soft_weight: 1

rules:
  - { type: unplaced, target: "*" }
  - { type: distance, from: "#alpha", to: "#beta", max_dist: 140, metric: l1, soft: true, weight: 1 }

pipeline:
  - { type: slot_greedy, seed: 7, allow_infeasible: true }
  - type: local_search
    seed: 7
    max_iterations: 6000
    time_budget_ms: 800
    enable_lns: true
`,
    },
    {
      id: "zone_load",
      nameKey: "preset.zone_load",
      yaml: `world:
  min: [0, 0, 0]
  max: [520, 300, 56]

zones:
  - { name: zone_left, anchor: [20, 20, 0], size: [220, 260, 48], tags: [cluster] }
  - { name: zone_right, anchor: [280, 20, 0], size: [220, 260, 48], tags: [cluster] }

slot_groups:
  racks:
    - { anchor: [45, 50, 0], tags: [left] }
    - { anchor: [140, 50, 0], tags: [left] }
    - { anchor: [45, 180, 0], tags: [left] }
    - { anchor: [140, 180, 0], tags: [left] }
    - { anchor: [305, 50, 0], tags: [right] }
    - { anchor: [400, 50, 0], tags: [right] }
    - { anchor: [305, 180, 0], tags: [right] }
    - { anchor: [400, 180, 0], tags: [right] }

items:
  node:
    size: [60, 52, 32]
    props: [1.0]
    domain: { slots: racks }
    tags: [alpha]

entities:
  - { id: 1, item: node, count: 6 }

defaults:
  hard_weight: 10
  soft_weight: 1

rules:
  - { type: unplaced, target: "*" }
  - type: zone_load
    target: "*"
    zone: "#cluster"
    min_count: 2
    max_count: 3

pipeline:
  - { type: slot_greedy, seed: 7, allow_infeasible: true }
  - type: local_search
    seed: 7
    max_iterations: 6000
    time_budget_ms: 800
`,
    },
    {
      id: "separation_pack",
      nameKey: "preset.separation_pack",
      yaml: `world:
  min: [0, 0, 0]
  max: [460, 300, 60]

items:
  panel:
    size: [60, 44, 38]
    domain: { min: [20, 20, 0], max: [440, 280, 0] }
    tags: [beta]
  module:
    size: [48, 48, 24]
    domain: { min: [20, 20, 0], max: [440, 280, 0] }
    tags: [alpha]

entities:
  - { id: 1, item: panel, count: 4 }
  - { id: 5, item: module, count: 4 }

defaults:
  hard_weight: 10
  soft_weight: 1

rules:
  - { type: containment, target: "*", min: [20, 20, 0], max: [440, 280, 60] }
  - { type: no_collision, target: "*", obstacle: "*" }
  - { type: separation, target: "*", obstacle: "*", min_distance: 16 }
  - { type: alignment, target: "*", axis: y, radius: 90, soft: true, weight: 0.5 }

pipeline:
  - { type: extreme_points, seed: 7, allow_infeasible: true }
  - type: local_search
    seed: 7
    max_iterations: 12000
    time_budget_ms: 1000
    enable_lns: true
`,
    },
    {
      id: "graph_3d",
      nameKey: "preset.graph_3d",
      yaml: `world:
  min: [0, 0, 0]
  max: [560, 380, 100]

zones:
  - { name: shaft, anchor: [245, 155, 0], size: [70, 70, 95], tags: [keepout] }

items:
  core_hub:
    size: [48, 48, 78]
    domain: { min: [15, 15, 0], max: [545, 365, 0] }
    tags: [core_hub]
  router_a:
    size: [44, 44, 54]
    domain: { min: [15, 15, 0], max: [545, 365, 0] }
    tags: [router_a]
  router_b:
    size: [44, 44, 54]
    domain: { min: [15, 15, 0], max: [545, 365, 0] }
    tags: [router_b]
  leaf_a:
    size: [36, 36, 32]
    domain: { min: [15, 15, 0], max: [545, 365, 0] }
    tags: [leaf_a]
  leaf_b:
    size: [36, 36, 32]
    domain: { min: [15, 15, 0], max: [545, 365, 0] }
    tags: [leaf_b]

entities:
  - { id: 1, item: core_hub, count: 2 }
  - { id: 3, item: router_a, count: 2 }
  - { id: 5, item: router_b, count: 2 }
  - { id: 7, item: leaf_a, count: 5 }
  - { id: 12, item: leaf_b, count: 5 }

defaults:
  hard_weight: 10
  soft_weight: 1

rules:
  - { type: containment, target: "*", min: [15, 15, 0], max: [545, 365, 100] }
  - { type: no_collision, target: "*", obstacle: "*" }
  - { type: zone_exclusion, target: "*", zone: "#keepout" }
  - { type: separation, target: "*", obstacle: "*", min_distance: 10 }
  - { type: distance, from: "id:1", to: "id:2", min_dist: 240, metric: l2 }
  - { type: distance, from: "#router_a", to: "id:1", max_dist: 120, metric: l2, soft: true, weight: 2.5 }
  - { type: distance, from: "#router_b", to: "id:2", max_dist: 120, metric: l2, soft: true, weight: 2.5 }
  - { type: distance, from: "#router_a", to: "#router_b", max_dist: 195, metric: l2, soft: true, weight: 1.5 }
  - { type: distance, from: "#leaf_a", to: "#router_a", max_dist: 105, metric: l2, soft: true, weight: 1.8 }
  - { type: distance, from: "#leaf_b", to: "#router_b", max_dist: 105, metric: l2, soft: true, weight: 1.8 }
  - { type: distance, from: "id:7", to: "id:12", max_dist: 175, metric: l2, soft: true, weight: 2.0 }
  - { type: distance, from: "id:8", to: "id:13", max_dist: 175, metric: l2, soft: true, weight: 2.0 }

pipeline:
  - { type: extreme_points, seed: 7, allow_infeasible: true }
  - type: local_search
    seed: 7
    max_iterations: 16000
    time_budget_ms: 900
    enable_lns: true
`,
    },
    {
      id: "classroom",
      nameKey: "preset.classroom",
      yaml: `world:
  min: [0, 0, 0]
  max: [560, 430, 85]

zones:
  - { name: front_row, anchor: [35, 100, 0], size: [490, 80, 50], tags: [cluster] }

slot_groups:
  desks:
    - { anchor: [50, 115, 0], tags: [front] }
    - { anchor: [102, 115, 0], tags: [front] }
    - { anchor: [228, 115, 0], tags: [front] }
    - { anchor: [280, 115, 0], tags: [front] }
    - { anchor: [406, 115, 0], tags: [front] }
    - { anchor: [458, 115, 0], tags: [front] }
    - { anchor: [50, 215, 0], tags: [mid] }
    - { anchor: [102, 215, 0], tags: [mid] }
    - { anchor: [228, 215, 0], tags: [mid] }
    - { anchor: [280, 215, 0], tags: [mid] }
    - { anchor: [406, 215, 0], tags: [mid] }
    - { anchor: [458, 215, 0], tags: [mid] }
    - { anchor: [50, 315, 0], tags: [back] }
    - { anchor: [102, 315, 0], tags: [back] }
    - { anchor: [228, 315, 0], tags: [back] }
    - { anchor: [280, 315, 0], tags: [back] }
    - { anchor: [406, 315, 0], tags: [back] }
    - { anchor: [458, 315, 0], tags: [back] }

items:
  board:
    size: [280, 10, 42]
    static: true
  teacher_desk:
    size: [76, 40, 28]
    static: true
    tags: [teacher]
  student_seat:
    size: [44, 40, 32]
    domain: { slots: desks }

entities:
  - { id: 101, item: board, anchor: [140, 12, 26] }
  - { id: 102, item: teacher_desk, anchor: [42, 38, 0] }
  - { id: 1, item: student_seat, count: 4, tags: [glasses] }
  - { id: 5, item: student_seat, count: 3, tags: [talkative] }
  - { id: 8, item: student_seat, count: 2, tags: [pair_math] }
  - { id: 10, item: student_seat, count: 2, tags: [pair_bio] }
  - { id: 12, item: student_seat, count: 2, tags: [pair_art] }
  - { id: 14, item: student_seat, count: 3, tags: [student] }

defaults:
  hard_weight: 10
  soft_weight: 1

rules:
  - { type: unplaced, target: "*" }
  - { type: containment, target: "#glasses", min: [0, 100, 0], max: [560, 185, 60] }
  - { type: distance, from: "#talkative", to: "#talkative", min_dist: 190, metric: l2 }
  - { type: distance, from: "id:5", to: "#teacher", max_dist: 210, metric: l2 }
  - { type: distance, from: "#pair_math", to: "#pair_math", max_dist: 60, metric: l1, soft: true, weight: 4 }
  - { type: distance, from: "#pair_bio", to: "#pair_bio", max_dist: 60, metric: l1, soft: true, weight: 4 }
  - { type: distance, from: "#pair_art", to: "#pair_art", max_dist: 60, metric: l1, soft: true, weight: 4 }

pipeline:
  - { type: slot_greedy, seed: 7, allow_infeasible: true }
  - type: local_search
    seed: 7
    max_iterations: 10000
    time_budget_ms: 800
    enable_lns: true
`,
    },
    {
      id: "datacenter",
      nameKey: "preset.datacenter",
      yaml: `world:
  min: [0, 0, 0]
  max: [600, 360, 115]

zones:
  - { name: zone_a, anchor: [65, 35, 0], size: [145, 290, 98], tags: [cluster, cooling] }
  - { name: zone_b, anchor: [228, 35, 0], size: [145, 290, 98], tags: [cluster, cooling] }
  - { name: zone_c, anchor: [391, 35, 0], size: [145, 290, 98], tags: [cluster, cooling] }

slot_groups:
  bays:
    - { anchor: [78, 72, 0], tags: [za] }
    - { anchor: [144, 72, 0], tags: [za] }
    - { anchor: [78, 224, 0], tags: [za] }
    - { anchor: [144, 224, 0], tags: [za] }
    - { anchor: [241, 72, 0], tags: [zb] }
    - { anchor: [307, 72, 0], tags: [zb] }
    - { anchor: [241, 224, 0], tags: [zb] }
    - { anchor: [307, 224, 0], tags: [zb] }
    - { anchor: [404, 72, 0], tags: [zc] }
    - { anchor: [470, 72, 0], tags: [zc] }
    - { anchor: [404, 224, 0], tags: [zc] }
    - { anchor: [470, 224, 0], tags: [zc] }

items:
  crac_cooler:
    size: [30, 96, 90]
    static: true
  gpu_rack:
    size: [50, 56, 86]
    props: [9.0]
    domain: { slots: bays }
    tags: [gpu]
  storage_rack:
    size: [50, 56, 74]
    props: [4.5]
    domain: { slots: bays }
    tags: [storage]
  spine_rack:
    size: [50, 56, 66]
    props: [3.0]
    domain: { slots: bays }
    tags: [spine]
  db_rack:
    size: [50, 56, 78]
    props: [5.0]
    domain: { slots: bays }

entities:
  - { id: 101, item: crac_cooler, anchor: [12, 132, 0] }
  - { id: 102, item: crac_cooler, anchor: [558, 132, 0] }
  - { id: 1, item: gpu_rack, count: 3 }
  - { id: 4, item: storage_rack, count: 3 }
  - { id: 7, item: spine_rack, count: 2 }
  - { id: 9, item: db_rack, tags: [db_primary] }
  - { id: 10, item: db_rack, tags: [db_replica] }

defaults:
  hard_weight: 10
  soft_weight: 1

rules:
  - { type: unplaced, target: "*" }
  - { type: zone_load, target: "*", zone: "#cooling", prop_index: 0, max_prop: 21.0 }
  - { type: distance, from: "#db_primary", to: "#db_replica", min_dist: 200, metric: l1 }
  - { type: distance, from: "#gpu", to: "#spine", max_dist: 175, metric: l1, soft: true, weight: 2.0 }
  - { type: distance, from: "#gpu", to: "#storage", max_dist: 120, metric: l1, soft: true, weight: 1.5 }

pipeline:
  - { type: slot_greedy, seed: 7, allow_infeasible: true }
  - type: local_search
    seed: 7
    max_iterations: 10000
    time_budget_ms: 800
    enable_lns: true
`,
    },
    {
      id: "warehouse",
      nameKey: "preset.warehouse",
      yaml: `world:
  min: [0, 0, 0]
  max: [560, 380, 100]

zones:
  - { name: forklift_aisle, anchor: [245, 22, 0], size: [70, 285, 88], tags: [keepout] }

items:
  shipping_dock:
    size: [160, 14, 50]
    static: true
    tags: [dock]
  pillar:
    size: [26, 26, 96]
    static: true
  pack_table:
    size: [54, 36, 28]
    domain: { min: [15, 24, 0], max: [545, 365, 0] }
    tags: [packing]
  fast_rack:
    size: [62, 42, 74]
    domain: { min: [15, 24, 0], max: [545, 365, 0] }
    tags: [fast_sku]
  bulk_pallet:
    size: [52, 48, 46]
    domain: { min: [15, 24, 0], max: [545, 365, 0] }
    tags: [bulk]

entities:
  - { id: 101, item: shipping_dock, anchor: [200, 4, 0] }
  - { id: 102, item: pillar, anchor: [165, 190, 0] }
  - { id: 103, item: pillar, anchor: [365, 190, 0] }
  - { id: 1, item: pack_table, count: 4 }
  - { id: 5, item: fast_rack, count: 4 }
  - { id: 9, item: bulk_pallet, count: 4 }

defaults:
  hard_weight: 10
  soft_weight: 1

rules:
  - { type: containment, target: "*", min: [15, 24, 0], max: [545, 365, 100] }
  - { type: no_collision, target: "*", obstacle: "*" }
  - { type: zone_exclusion, target: "*", zone: "#keepout" }
  - { type: separation, target: "#packing", obstacle: "*", min_distance: 14 }
  - { type: distance, from: "#packing", to: "#dock", max_dist: 130, metric: l1, soft: true, weight: 2.5 }
  - { type: distance, from: "#fast_sku", to: "#packing", max_dist: 150, metric: l1, soft: true, weight: 1.5 }

pipeline:
  - { type: extreme_points, seed: 7, allow_infeasible: true }
  - type: local_search
    seed: 7
    max_iterations: 16000
    time_budget_ms: 900
    enable_lns: true
`,
    },
  ];

  const COLORS = {
    alpha: "#ff8018",
    gpu: "#ff8018",
    packing: "#ff8018",
    glasses: "#ff8018",
    router_a: "#ff8018",
    beta: "#3b7bc4",
    storage: "#3b7bc4",
    fast_sku: "#3b7bc4",
    pair_math: "#3b7bc4",
    leaf_a: "#3b7bc4",
    pair_bio: "#2b8a6e",
    leaf_b: "#2b8a6e",
    spine: "#2b8a6e",
    router_b: "#2b8a6e",
    pair_art: "#d4941a",
    bulk: "#d4941a",
    talkative: "#c93b3b",
    db_primary: "#c93b3b",
    db_replica: "#c93b3b",
    core_hub: "#c93b3b",
    core: "#5a6270",
    student: "#5a6270",
  };
  const FALLBACK_COLORS = ["#ff8018", "#3b7bc4", "#2b8a6e", "#5a6270"];

  function getColor(tags, id, isStatic, itemName) {
    if (isStatic) {
      if (itemName === "board" || itemName === "chalkboard") return "#374151";
      return "#64748b";
    }
    for (const t of tags || []) {
      if (COLORS[t]) return COLORS[t];
    }
    return FALLBACK_COLORS[id % FALLBACK_COLORS.length];
  }

  const PRESET_ORDER = [
    ["classroom", "datacenter", "warehouse"],
    ["pack_3d", "slots_3d", "slots_floor", "zone_load", "separation_pack", "graph_3d"],
  ];
  let activePresetId = "classroom";

  function renderPresetButtons() {
    if (!presetsEl) return;
    presetsEl.innerHTML = "";
    PRESET_ORDER.forEach((group, gIdx) => {
      if (gIdx > 0) {
        const sep = document.createElement("span");
        sep.className = "pg-preset-sep";
        sep.setAttribute("aria-hidden", "true");
        presetsEl.appendChild(sep);
      }
      group.forEach((id) => {
        const p = PRESETS.find((x) => x.id === id);
        if (!p) return;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "pg-preset-btn" + (p.id === activePresetId ? " active" : "");
        btn.setAttribute("role", "tab");
        btn.setAttribute("aria-selected", String(p.id === activePresetId));
        btn.textContent = i18n.t(p.nameKey);
        btn.addEventListener("click", () => {
          if (activePresetId === p.id) return;
          activePresetId = p.id;
          renderPresetButtons();
          editorEl.value = applySeed(p.yaml, seedEl.value);
          solveCurrent();
        });
        presetsEl.appendChild(btn);
      });
    });
  }

  renderPresetButtons();
  editorEl.value = (PRESETS.find((x) => x.id === activePresetId) || PRESETS[0]).yaml;

  let wasmReady = false;
  let reqSeq = 0;
  let lastStatusState = { key: "pg.loading", kind: "", ms: null };
  let lastPlaced = { n: 0, m: 0 };
  let lastResult = null; // { doc, solution }

  function syncModeButtons(mode) {
    modeBtns.forEach((b) => b.classList.toggle("active", b.dataset.pgMode === mode));
  }

  const vp = window.createViewport3D(canvasWell, {
    onModeChange: syncModeButtons,
    onHover: (ent, sx, sy) => {
      if (!ent) {
        tooltipEl.style.display = "none";
        return;
      }
      const rect = canvasWell.getBoundingClientRect();
      tooltipEl.style.display = "block";
      tooltipEl.style.left = Math.min(rect.width - 185, sx + 14) + "px";
      tooltipEl.style.top = Math.max(8, sy - 10) + "px";
      const propsLine = ent.props && ent.props.length > 0
        ? `\nprops: [${ent.props.join(", ")}]`
        : "";
      tooltipEl.textContent =
        `#${ent.id} (${ent.itemName})\n` +
        `${i18n.t("pg.tipPos")}: [${ent.x}, ${ent.y}, ${ent.z}]\n` +
        `${i18n.t("pg.tipSize")}: [${ent.dx}, ${ent.dy}, ${ent.dz}]\n` +
        `${i18n.t("pg.tipTags")}: ${(ent.tags || []).join(", ") || "-"}` +
        propsLine;
    },
  });

  modeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const m = btn.dataset.pgMode;
      syncModeButtons(m);
      vp.setViewMode(m, true);
    });
  });

  function renderStatus() {
    let text = i18n.t(lastStatusState.key);
    if (lastStatusState.ms !== null) {
      text += ` · ${lastStatusState.ms} ${i18n.t("pg.ms")}`;
    }
    statusPillEl.textContent = text;
    statusPillEl.className = "pg-status-text" + (lastStatusState.kind ? " " + lastStatusState.kind : "");
    placedBadgeEl.textContent = i18n.t("pg.placed", lastPlaced);
  }

  function setStatus(key, kind, ms = null) {
    lastStatusState = { key, kind, ms };
    renderStatus();
  }

  function showError(msg) {
    if (!msg) {
      errorEl.textContent = "";
      errorEl.classList.remove("visible");
      return;
    }
    errorEl.textContent = msg;
    errorEl.classList.add("visible");
  }

  function applySeed(yamlText, seedVal) {
    if (seedVal === "" || Number.isNaN(Number(seedVal))) return yamlText;
    const n = Math.trunc(Number(seedVal));
    return yamlText.replace(/\b(seed\s*:\s*)-?\d+/g, `$1${n}`);
  }

  const worker = new Worker("worker.js?v=2");

  function solveCurrent() {
    if (!wasmReady) return;
    showError("");
    const yaml = applySeed(editorEl.value, seedEl.value);
    if (yaml !== editorEl.value) {
      editorEl.value = yaml;
    }
    const id = ++reqSeq;
    runBtn.disabled = true;
    setStatus("pg.solving", "");
    worker.postMessage({ type: "solve", id, yaml });
  }

  worker.onmessage = (event) => {
    const msg = event.data;
    if (msg.type === "ready") {
      wasmReady = true;
      runBtn.disabled = false;
      setStatus("pg.ready", "");
      solveCurrent();
      return;
    }
    if (msg.type === "init_error") {
      setStatus("pg.wasmErr", "err");
      showError(msg.error || "WebAssembly initialization failed");
      return;
    }
    if (msg.type === "result") {
      if (msg.id !== reqSeq) return;
      runBtn.disabled = false;
      if (!msg.ok) {
        setStatus("pg.schemaErr", "err");
        showError(msg.error || "Unknown error");
        return;
      }
      showError("");
      const ms = Math.max(1, Math.round(msg.solution.duration_ms));
      if (msg.solution.feasible) {
        setStatus("pg.allOk", "ok", ms);
      } else {
        setStatus("pg.someViolated", "warn", ms);
      }
      lastResult = { doc: msg.doc, solution: msg.solution };
      applyScene(msg.doc, msg.solution, true);
    }
  };

  function expandEntitiesMeta(doc) {
    const items = doc.items || {};
    const out = new Map();
    let nextID = 1;
    const used = new Set();

    for (const spec of doc.entities || []) {
      const count = spec.count && spec.count > 0 ? spec.count : 1;
      const item = items[spec.item] || { size: [20, 20, 20], tags: [] };
      const tags = [spec.item, ...(item.tags || []), ...(spec.tags || [])];
      for (let j = 0; j < count; j++) {
        let id;
        if (spec.id) {
          id = spec.id + j;
        } else {
          while (used.has(nextID)) nextID++;
          id = nextID++;
        }
        used.add(id);
        out.set(id, {
          id,
          itemName: spec.item,
          size: item.size || [20, 20, 20],
          tags,
          isStatic: Boolean(item.static),
          props: item.props || [],
        });
      }
    }
    return out;
  }

  function selectorMatches(sel, ent) {
    if (!sel || sel === "*") return true;
    if (sel.startsWith("id:")) {
      const id = Number(sel.slice(3));
      return !Number.isNaN(id) && ent.id === id;
    }
    const tag = sel.startsWith("#") ? sel.slice(1) : sel;
    return (ent.tags || []).includes(tag) || ent.itemName === tag;
  }

  function slotPadSize(doc, groupName) {
    for (const item of Object.values(doc.items || {})) {
      if (item.domain && item.domain.slots === groupName && item.size) {
        return { dx: item.size[0], dy: item.size[1] };
      }
    }
    return { dx: 56, dy: 48 };
  }

  function applyScene(doc, solution, fit) {
    const metaMap = expandEntitiesMeta(doc);
    const entities = (solution.entities || []).map((pe) => {
      const m = metaMap.get(pe.id) || { id: pe.id, itemName: "?", size: [24, 24, 24], tags: [], isStatic: false, props: [] };
      return {
        id: pe.id,
        itemName: m.itemName,
        x: pe.anchor[0],
        y: pe.anchor[1],
        z: pe.anchor[2],
        dx: m.size[0],
        dy: m.size[1],
        dz: m.size[2],
        tags: m.tags,
        isStatic: m.isStatic,
        props: m.props,
        color: getColor(m.tags, pe.id, m.isStatic, m.itemName),
        placed: pe.placed,
      };
    });

    const placedCount = entities.filter((e) => e.placed).length;
    lastPlaced = { n: placedCount, m: entities.length };
    renderStatus();

    const w = doc.world
      ? {
          minX: doc.world.min[0],
          minY: doc.world.min[1],
          minZ: doc.world.min[2],
          maxX: doc.world.max[0],
          maxY: doc.world.max[1],
          maxZ: doc.world.max[2],
        }
      : { minX: 0, minY: 0, minZ: 0, maxX: 500, maxY: 320, maxZ: 80 };

    const zones = (doc.zones || []).map((z) => ({
      x: z.anchor[0],
      y: z.anchor[1],
      z: z.anchor[2],
      dx: z.size[0],
      dy: z.size[1],
      dz: z.size[2],
      label: z.name || "",
      kind: (z.tags || []).includes("cluster") ? "cluster" : "keepout",
    }));

    const slots = [];
    for (const [groupName, list] of Object.entries(doc.slot_groups || {})) {
      const pad = slotPadSize(doc, groupName);
      for (const s of list) {
        slots.push({
          x: s.anchor[0],
          y: s.anchor[1],
          z: s.anchor[2],
          dx: pad.dx,
          dy: pad.dy,
        });
      }
    }

    const edges = [];
    const seenPairs = new Set();
    for (const r of doc.rules || []) {
      if (r.type !== "distance") continue;
      const kind = r.min_dist && !r.max_dist ? "repel" : "attract";
      const fromEnts = entities.filter((e) => e.placed && selectorMatches(r.from, e));
      const toEnts = entities.filter((e) => e.placed && selectorMatches(r.to, e));
      for (const a of fromEnts) {
        for (const t of toEnts) {
          if (a.id === t.id) continue;
          const lo = Math.min(a.id, t.id);
          const hi = Math.max(a.id, t.id);
          const key = `${lo}:${hi}:${kind}`;
          if (seenPairs.has(key)) continue;
          seenPairs.add(key);
          edges.push({ a, b: t, kind });
        }
      }
    }

    vp.setScene({ world: w, entities, zones, slots, edges }, { fit });
  }

  runBtn.addEventListener("click", solveCurrent);
  resetViewBtn.addEventListener("click", () => vp.resetCamera(true));

  editorEl.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      solveCurrent();
    }
  });

  i18n.onChange(() => {
    renderPresetButtons();
    renderStatus();
    if (lastResult) {
      applyScene(lastResult.doc, lastResult.solution, false);
    }
  });

  renderStatus();
})();
