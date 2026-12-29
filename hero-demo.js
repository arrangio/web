(() => {
  const container = document.getElementById("hero-viewport");
  if (!container || !window.createViewport3D) return;

  const i18n = window.arrangioI18n;
  const yamlEl = document.getElementById("hero-yaml-code");
  const stepLabelEl = document.getElementById("hero-step-label");
  const yamlBadgeEl = document.getElementById("hero-yaml-badge");
  const stepCaptionEl = document.getElementById("hero-step-caption");
  const toggleBtn = document.getElementById("hero-toggle-play");
  const stepBtns = Array.from(document.querySelectorAll(".step-btn[data-step]"));
  const modeBtns = Array.from(document.querySelectorAll("[data-hero-mode]"));

  const WORLD = { minX: 0, minY: 0, minZ: 0, maxX: 480, maxY: 300, maxZ: 96 };
  const TRANSITION_MS = 980;
  const HOLD_MS = 3500;

  // Same 8 genuinely 3D objects morph across every step.
  const entities = [
    { id: 1, tag: "alpha", dx: 54, dy: 42, dz: 38, color: "#ff8018" },
    { id: 2, tag: "alpha", dx: 54, dy: 42, dz: 26, color: "#ff8018" },
    { id: 3, tag: "beta",  dx: 50, dy: 42, dz: 48, color: "#4b82b8" },
    { id: 4, tag: "beta",  dx: 50, dy: 42, dz: 32, color: "#4b82b8" },
    { id: 5, tag: "core",  dx: 58, dy: 44, dz: 24, color: "#5a6069" },
    { id: 6, tag: "core",  dx: 58, dy: 44, dz: 42, color: "#5a6069" },
    { id: 7, tag: "alpha", dx: 48, dy: 40, dz: 30, color: "#ff8018" },
    { id: 8, tag: "beta",  dx: 48, dy: 40, dz: 44, color: "#4b82b8" },
  ];

  const forbiddenZone = {
    x: 186, y: 100, z: 0,
    dx: 108, dy: 100, dz: 72,
    kind: "keepout",
  };

  const graphEdges = [
    [0, 2],
    [1, 3],
    [6, 7],
    [0, 6],
    [2, 7],
  ];

  // Two-tier 3D slots: rear row elevated at z=42, front row on floor at z=0.
  const slotDefs = [
    { x: 48,  y: 44,  z: 42, dx: 58, dy: 44 },
    { x: 146, y: 44,  z: 42, dx: 58, dy: 44 },
    { x: 274, y: 44,  z: 42, dx: 58, dy: 44 },
    { x: 372, y: 44,  z: 42, dx: 58, dy: 44 },
    { x: 48,  y: 212, z: 0,  dx: 58, dy: 44 },
    { x: 146, y: 212, z: 0,  dx: 58, dy: 44 },
    { x: 274, y: 212, z: 0,  dx: 58, dy: 44 },
    { x: 372, y: 212, z: 0,  dx: 58, dy: 44 },
  ];

  const steps = [
    {
      key: "step1",
      showZone: 0,
      showEdges: 0,
      showSlots: 0,
      showFacing: 0,
      poses: [
        { x: 128, y: 92,  z: 0, ang: 0 },
        { x: 194, y: 92,  z: 0, ang: 0 },
        { x: 258, y: 92,  z: 0, ang: 0 },
        { x: 318, y: 92,  z: 0, ang: 0 },
        { x: 118, y: 148, z: 0, ang: 0 },
        { x: 190, y: 148, z: 0, ang: 0 },
        { x: 264, y: 148, z: 0, ang: 0 },
        { x: 322, y: 148, z: 0, ang: 0 },
      ],
      yaml: [
        { text: "world: { min: [0, 0, 0], max: [480, 300, 96] }" },
        { text: "" },
        { text: "items:" },
        { text: "  block: { size: [54, 42, 38] }" },
        { text: "" },
        { text: "rules:" },
        { text: "  - { type: containment, target: '*', min: [20, 20, 0], max: [460, 280, 96] }", isNew: true },
        { text: "  - { type: no_collision, target: '*', obstacle: '*' }", isNew: true },
      ],
    },
    {
      key: "step2",
      showZone: 1,
      showEdges: 0,
      showSlots: 0,
      showFacing: 0,
      poses: [
        { x: 64,  y: 50,  z: 0, ang: 0 },
        { x: 118, y: 118, z: 0, ang: 0 },
        { x: 364, y: 50,  z: 0, ang: 0 },
        { x: 312, y: 118, z: 0, ang: 0 },
        { x: 62,  y: 204, z: 0, ang: 0 },
        { x: 356, y: 204, z: 0, ang: 0 },
        { x: 138, y: 220, z: 0, ang: 0 },
        { x: 294, y: 220, z: 0, ang: 0 },
      ],
      yaml: [
        { text: "world: { min: [0, 0, 0], max: [480, 300, 96] }" },
        { text: "" },
        { text: "zones:", isNew: true },
        { text: "  - { name: keepout, anchor: [186, 100, 0], size: [108, 100, 72] }", isNew: true },
        { text: "" },
        { text: "rules:" },
        { text: "  - { type: containment, target: '*', min: [20, 20, 0], max: [460, 280, 96] }" },
        { text: "  - { type: no_collision, target: '*', obstacle: '*' }" },
        { text: "  - { type: zone_exclusion, target: '*', zone: '#keepout' }", isNew: true },
      ],
    },
    {
      key: "step3",
      showZone: 1,
      showEdges: 1,
      showSlots: 0,
      showFacing: 0,
      poses: [
        { x: 170, y: 42,  z: 0, ang: 0 },
        { x: 108, y: 126, z: 0, ang: 0 },
        { x: 256, y: 42,  z: 0, ang: 0 },
        { x: 318, y: 126, z: 0, ang: 0 },
        { x: 48,  y: 52,  z: 0, ang: 0 },
        { x: 372, y: 52,  z: 0, ang: 0 },
        { x: 174, y: 218, z: 0, ang: 0 },
        { x: 258, y: 218, z: 0, ang: 0 },
      ],
      yaml: [
        { text: "zones:" },
        { text: "  - { name: keepout, anchor: [186, 100, 0], size: [108, 100, 72] }" },
        { text: "" },
        { text: "rules:" },
        { text: "  - { type: no_collision, target: '*', obstacle: '*' }" },
        { text: "  - { type: zone_exclusion, target: '*', zone: '#keepout' }" },
        { text: "  - type: distance", isNew: true },
        { text: "    from: '#alpha', to: '#beta', max_dist: 120, metric: l2", isNew: true },
      ],
    },
    {
      key: "step4",
      showZone: 1,
      showEdges: 1,
      showSlots: 1,
      showFacing: 1,
      poses: [
        { x: 148, y: 45,  z: 42, ang: Math.PI / 2 },
        { x: 50,  y: 45,  z: 42, ang: Math.PI / 2 },
        { x: 278, y: 45,  z: 42, ang: Math.PI / 2 },
        { x: 376, y: 45,  z: 42, ang: Math.PI / 2 },
        { x: 48,  y: 212, z: 0,  ang: -Math.PI / 2 },
        { x: 372, y: 212, z: 0,  ang: -Math.PI / 2 },
        { x: 151, y: 214, z: 0,  ang: -Math.PI / 2 },
        { x: 279, y: 214, z: 0,  ang: -Math.PI / 2 },
      ],
      yaml: [
        { text: "slot_groups:", isNew: true },
        { text: "  upper: [ { anchor: [48,44,42] }, { anchor: [146,44,42] }, ... ]", isNew: true },
        { text: "  lower: [ { anchor: [48,212,0] }, { anchor: [146,212,0] }, ... ]", isNew: true },
        { text: "" },
        { text: "rules:" },
        { text: "  - { type: no_collision, target: '*', obstacle: '*' }" },
        { text: "  - { type: distance, from: '#alpha', to: '#beta', max_dist: 120 }" },
        { text: "  - { type: orientation, target: '*', marker: front, target_vector: [0,1,0] }", isNew: true },
      ],
    },
  ];

  function escapeHtml(str) {
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function highlightYAML(line) {
    let out = escapeHtml(line);
    out = out.replace(/(#[a-zA-Z0-9_-]+)/g, '<span class="tok-tag">$1</span>');
    out = out.replace(/('[^']*')/g, '<span class="tok-str">$1</span>');
    out = out.replace(/\b([a-z_]+):/g, '<span class="tok-key">$1</span>:');
    out = out.replace(/\b(\d+)\b/g, '<span class="tok-num">$1</span>');
    return out;
  }

  function syncModeButtons(mode) {
    modeBtns.forEach((b) => b.classList.toggle("active", b.dataset.heroMode === mode));
  }

  const vp = window.createViewport3D(container, {
    onModeChange: syncModeButtons,
    allowPageScroll: true,
  });

  modeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const m = btn.dataset.heroMode;
      syncModeButtons(m);
      vp.setViewMode(m, true);
    });
  });

  let fromStep = 0;
  let targetStep = 0;
  let transitionStart = performance.now();
  let lastSwitchTime = performance.now();
  let playing = true;
  let firstFrame = true;

  function renderUI(stepIdx) {
    const s = steps[stepIdx];
    stepLabelEl.textContent = i18n.t(`hero.${s.key}.label`);
    yamlBadgeEl.textContent = i18n.t(`hero.${s.key}.badge`);
    stepCaptionEl.textContent = i18n.t(`hero.${s.key}.caption`);
    toggleBtn.textContent = playing ? i18n.t("hero.pause") : i18n.t("hero.auto");

    yamlEl.innerHTML = s.yaml
      .map((line, i) => {
        const cls = line.isNew ? "code-line is-new" : "code-line";
        return `<div class="${cls}"><span class="code-ln">${i + 1}</span><span>${highlightYAML(line.text)}</span></div>`;
      })
      .join("");

    stepBtns.forEach((btn, idx) => btn.classList.toggle("active", idx === stepIdx));
  }

  function goToStep(idx, userInitiated) {
    if (idx === targetStep && userInitiated) {
      playing = false;
      renderUI(targetStep);
      return;
    }
    fromStep = targetStep;
    targetStep = idx;
    transitionStart = performance.now();
    lastSwitchTime = performance.now();
    if (userInitiated) playing = false;
    renderUI(idx);
  }

  stepBtns.forEach((btn) => {
    btn.addEventListener("click", () => goToStep(Number(btn.dataset.step), true));
  });

  toggleBtn.addEventListener("click", () => {
    playing = !playing;
    if (playing) lastSwitchTime = performance.now();
    toggleBtn.textContent = playing ? i18n.t("hero.pause") : i18n.t("hero.auto");
  });

  i18n.onChange(() => renderUI(targetStep));

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function tick(now) {
    if (playing && now - lastSwitchTime >= HOLD_MS + TRANSITION_MS) {
      goToStep((targetStep + 1) % steps.length, false);
    }

    const rawT = Math.min(1, Math.max(0, (now - transitionStart) / TRANSITION_MS));
    const t = easeInOutCubic(rawT);
    const a = steps[fromStep];
    const b = steps[targetStep];

    const faceAlpha = lerp(a.showFacing, b.showFacing, t);
    const posedEntities = entities.map((e, i) => ({
      ...e,
      x: lerp(a.poses[i].x, b.poses[i].x, t),
      y: lerp(a.poses[i].y, b.poses[i].y, t),
      z: lerp(a.poses[i].z, b.poses[i].z, t),
      ang: lerp(a.poses[i].ang, b.poses[i].ang, t),
      facingAlpha: faceAlpha,
      placed: true,
    }));

    const edges = graphEdges.map(([i, j]) => ({ a: posedEntities[i], b: posedEntities[j] }));

    vp.setScene(
      {
        world: WORLD,
        entities: posedEntities,
        zones: [{ ...forbiddenZone, label: i18n.t("hero.zoneLabel") }],
        slots: slotDefs,
        edges,
        zoneAlpha: lerp(a.showZone, b.showZone, t),
        edgeAlpha: lerp(a.showEdges, b.showEdges, t),
        slotAlpha: lerp(a.showSlots, b.showSlots, t),
      },
      { fit: firstFrame }
    );
    firstFrame = false;

    requestAnimationFrame(tick);
  }

  renderUI(0);
  requestAnimationFrame(tick);
})();
