(() => {
  /* Zero-dependency WebGL 3D architectural viewport with 2D HUD overlay.
     Schema coords: X = width, Y = depth (floor), Z = height (up).
     Mapped to GL coords: (x, z, y) so Y_gl is vertical up. */

  function vec3Sub(a, b) {
    return [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  }
  function vec3Cross(a, b) {
    return [
      a[1] * b[2] - a[2] * b[1],
      a[2] * b[0] - a[0] * b[2],
      a[0] * b[1] - a[1] * b[0],
    ];
  }
  function vec3Dot(a, b) {
    return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  }
  function vec3Norm(a) {
    const l = Math.hypot(a[0], a[1], a[2]) || 1;
    return [a[0] / l, a[1] / l, a[2] / l];
  }

  function mat4Mul(a, b) {
    const out = new Float32Array(16);
    for (let c = 0; c < 4; c++) {
      for (let r = 0; r < 4; r++) {
        out[c * 4 + r] =
          a[0 * 4 + r] * b[c * 4 + 0] +
          a[1 * 4 + r] * b[c * 4 + 1] +
          a[2 * 4 + r] * b[c * 4 + 2] +
          a[3 * 4 + r] * b[c * 4 + 3];
      }
    }
    return out;
  }

  function mat4Perspective(fovRad, aspect, near, far) {
    const f = 1 / Math.tan(fovRad / 2);
    const nf = 1 / (near - far);
    const out = new Float32Array(16);
    out[0] = f / aspect;
    out[5] = f;
    out[10] = (far + near) * nf;
    out[11] = -1;
    out[14] = 2 * far * near * nf;
    return out;
  }

  function mat4LookAt(eye, target, up) {
    const zAxis = vec3Norm(vec3Sub(eye, target));
    const xAxis = vec3Norm(vec3Cross(up, zAxis));
    const yAxis = vec3Cross(zAxis, xAxis);
    const out = new Float32Array(16);
    out[0] = xAxis[0]; out[4] = xAxis[1]; out[8]  = xAxis[2]; out[12] = -vec3Dot(xAxis, eye);
    out[1] = yAxis[0]; out[5] = yAxis[1]; out[9]  = yAxis[2]; out[13] = -vec3Dot(yAxis, eye);
    out[2] = zAxis[0]; out[6] = zAxis[1]; out[10] = zAxis[2]; out[14] = -vec3Dot(zAxis, eye);
    out[3] = 0;        out[7] = 0;        out[11] = 0;        out[15] = 1;
    return out;
  }

  function mat4Invert(m) {
    const inv = new Float32Array(16);
    inv[0] = m[5]*m[10]*m[15] - m[5]*m[11]*m[14] - m[9]*m[6]*m[15] + m[9]*m[7]*m[14] + m[13]*m[6]*m[11] - m[13]*m[7]*m[10];
    inv[4] = -m[4]*m[10]*m[15] + m[4]*m[11]*m[14] + m[8]*m[6]*m[15] - m[8]*m[7]*m[14] - m[12]*m[6]*m[11] + m[12]*m[7]*m[10];
    inv[8] = m[4]*m[9]*m[15] - m[4]*m[11]*m[13] - m[8]*m[5]*m[15] + m[8]*m[7]*m[13] + m[12]*m[5]*m[11] - m[12]*m[7]*m[9];
    inv[12] = -m[4]*m[9]*m[14] + m[4]*m[10]*m[13] + m[8]*m[5]*m[14] - m[8]*m[6]*m[13] - m[12]*m[5]*m[10] + m[12]*m[6]*m[9];
    inv[1] = -m[1]*m[10]*m[15] + m[1]*m[11]*m[14] + m[9]*m[2]*m[15] - m[9]*m[3]*m[14] - m[13]*m[2]*m[11] + m[13]*m[3]*m[10];
    inv[5] = m[0]*m[10]*m[15] - m[0]*m[11]*m[14] - m[8]*m[2]*m[15] + m[8]*m[3]*m[14] + m[12]*m[2]*m[11] - m[12]*m[3]*m[10];
    inv[9] = -m[0]*m[9]*m[15] + m[0]*m[11]*m[13] + m[8]*m[1]*m[15] - m[8]*m[3]*m[13] - m[12]*m[1]*m[11] + m[12]*m[3]*m[9];
    inv[13] = m[0]*m[9]*m[14] - m[0]*m[10]*m[13] - m[8]*m[1]*m[14] + m[8]*m[2]*m[13] + m[12]*m[1]*m[10] - m[12]*m[2]*m[9];
    inv[2] = m[1]*m[6]*m[15] - m[1]*m[7]*m[14] - m[5]*m[2]*m[15] + m[5]*m[3]*m[14] + m[13]*m[2]*m[7] - m[13]*m[3]*m[6];
    inv[6] = -m[0]*m[6]*m[15] + m[0]*m[7]*m[14] + m[4]*m[2]*m[15] - m[4]*m[3]*m[14] - m[12]*m[2]*m[7] + m[12]*m[3]*m[6];
    inv[10] = m[0]*m[5]*m[15] - m[0]*m[7]*m[13] - m[4]*m[1]*m[15] + m[4]*m[3]*m[13] + m[12]*m[1]*m[7] - m[12]*m[3]*m[5];
    inv[14] = -m[0]*m[5]*m[14] + m[0]*m[6]*m[13] + m[4]*m[1]*m[14] - m[4]*m[2]*m[13] - m[12]*m[1]*m[6] + m[12]*m[2]*m[5];
    inv[3] = -m[1]*m[6]*m[11] + m[1]*m[7]*m[10] + m[5]*m[2]*m[11] - m[5]*m[3]*m[10] - m[9]*m[2]*m[7] + m[9]*m[3]*m[6];
    inv[7] = m[0]*m[6]*m[11] - m[0]*m[7]*m[10] - m[4]*m[2]*m[11] + m[4]*m[3]*m[10] + m[8]*m[2]*m[7] - m[8]*m[3]*m[6];
    inv[11] = -m[0]*m[5]*m[11] + m[0]*m[7]*m[9] + m[4]*m[1]*m[11] - m[4]*m[3]*m[9] - m[8]*m[1]*m[7] + m[8]*m[3]*m[5];
    inv[15] = m[0]*m[5]*m[10] - m[0]*m[6]*m[9] - m[4]*m[1]*m[10] + m[4]*m[2]*m[9] + m[8]*m[1]*m[6] - m[8]*m[2]*m[5];
    let det = m[0]*inv[0] + m[1]*inv[4] + m[2]*inv[8] + m[3]*inv[12];
    if (Math.abs(det) < 1e-12) return null;
    det = 1 / det;
    for (let i = 0; i < 16; i++) inv[i] *= det;
    return inv;
  }

  function transformVec4(m, x, y, z, w) {
    return [
      m[0]*x + m[4]*y + m[8]*z + m[12]*w,
      m[1]*x + m[5]*y + m[9]*z + m[13]*w,
      m[2]*x + m[6]*y + m[10]*z + m[14]*w,
      m[3]*x + m[7]*y + m[11]*z + m[15]*w,
    ];
  }

  function compileShader(gl, type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      console.error("shader error:", gl.getShaderInfoLog(sh));
      return null;
    }
    return sh;
  }

  function createProgram(gl, vsSrc, fsSrc) {
    const vs = compileShader(gl, gl.VERTEX_SHADER, vsSrc);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSrc);
    if (!vs || !fs) return null;
    const p = gl.createProgram();
    gl.attachShader(p, vs);
    gl.attachShader(p, fs);
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
      console.error("link error:", gl.getProgramInfoLog(p));
      return null;
    }
    return p;
  }

  const TRI_VS = `
    attribute vec3 aPos;
    attribute vec3 aNormal;
    attribute vec4 aColor;
    uniform mat4 uVP;
    varying vec3 vNormal;
    varying vec4 vColor;
    void main() {
      gl_Position = uVP * vec4(aPos, 1.0);
      vNormal = aNormal;
      vColor = aColor;
    }
  `;

  const TRI_FS = `
    precision mediump float;
    varying vec3 vNormal;
    varying vec4 vColor;
    uniform vec3 uLightDir;
    uniform float uUnlit;
    void main() {
      vec3 n = normalize(vNormal);
      float diff = max(dot(n, uLightDir), 0.0);
      float hemi = 0.5 + 0.5 * n.y;
      float light = mix(0.48 + 0.34 * diff + 0.22 * hemi, 1.0, uUnlit);
      gl_FragColor = vec4(clamp(vColor.rgb * light, 0.0, 1.0), vColor.a);
    }
  `;

  const LINE_VS = `
    attribute vec3 aPos;
    attribute vec4 aColor;
    uniform mat4 uVP;
    varying vec4 vColor;
    void main() {
      gl_Position = uVP * vec4(aPos, 1.0);
      vColor = aColor;
    }
  `;

  const LINE_FS = `
    precision mediump float;
    varying vec4 vColor;
    void main() {
      gl_FragColor = vColor;
    }
  `;

  function rayIntersectAABB(orig, dir, minB, maxB) {
    let tmin = -Infinity;
    let tmax = Infinity;
    for (let i = 0; i < 3; i++) {
      if (Math.abs(dir[i]) < 1e-8) {
        if (orig[i] < minB[i] || orig[i] > maxB[i]) return null;
      } else {
        let t1 = (minB[i] - orig[i]) / dir[i];
        let t2 = (maxB[i] - orig[i]) / dir[i];
        if (t1 > t2) { const tmp = t1; t1 = t2; t2 = tmp; }
        tmin = Math.max(tmin, t1);
        tmax = Math.min(tmax, t2);
        if (tmin > tmax) return null;
      }
    }
    if (tmax < 0) return null;
    return tmin >= 0 ? tmin : tmax;
  }

  function hexToRgb(hex) {
    const clean = hex.replace("#", "");
    const n = parseInt(clean, 16);
    return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
  }

  function createViewport3D(container, opts = {}) {
    const glCanvas = document.createElement("canvas");
    glCanvas.className = "vp-gl";
    const hudCanvas = document.createElement("canvas");
    hudCanvas.className = "vp-hud";
    container.insertBefore(hudCanvas, container.firstChild);
    container.insertBefore(glCanvas, container.firstChild);

    const gl = glCanvas.getContext("webgl", { antialias: true, alpha: false });
    const hud = hudCanvas.getContext("2d");

    const triProg = gl ? createProgram(gl, TRI_VS, TRI_FS) : null;
    const lineProg = gl ? createProgram(gl, LINE_VS, LINE_FS) : null;

    const triLocs = triProg ? {
      aPos: gl.getAttribLocation(triProg, "aPos"),
      aNormal: gl.getAttribLocation(triProg, "aNormal"),
      aColor: gl.getAttribLocation(triProg, "aColor"),
      uVP: gl.getUniformLocation(triProg, "uVP"),
      uLightDir: gl.getUniformLocation(triProg, "uLightDir"),
      uUnlit: gl.getUniformLocation(triProg, "uUnlit"),
    } : null;

    const lineLocs = lineProg ? {
      aPos: gl.getAttribLocation(lineProg, "aPos"),
      aColor: gl.getAttribLocation(lineProg, "aColor"),
      uVP: gl.getUniformLocation(lineProg, "uVP"),
    } : null;

    const triBuf = gl ? gl.createBuffer() : null;
    const lineBuf = gl ? gl.createBuffer() : null;

    let scene = null;
    let width = 600;
    let height = 380;
    let viewMode = "3d";

    const DEFAULT_3D = { yaw: -0.66, pitch: 0.57 };
    const DEFAULT_2D = { yaw: 0.0, pitch: 1.564 };

    let cam = {
      yaw: DEFAULT_3D.yaw,
      pitch: DEFAULT_3D.pitch,
      dist: 760,
      target: [240, 20, 150],
    };
    let camAnim = null;
    let baseFitDist = 760;
    let lastVP = null;
    let lastInvVP = null;
    let hoveredId = null;

    let dragMode = null; // "orbit" | "pan"
    let lastPtr = { x: 0, y: 0 };

    function getWorld() {
      if (scene && scene.world) return scene.world;
      return { minX: 0, minY: 0, minZ: 0, maxX: 480, maxY: 300, maxZ: 60 };
    }

    function computeFit(mode) {
      const w = getWorld();
      const dx = Math.max(10, w.maxX - w.minX);
      const dy = Math.max(10, w.maxY - w.minY);
      const dz = Math.max(10, w.maxZ - w.minZ);
      const target = [w.minX + dx / 2, w.minZ + dz * 0.36, w.minY + dy / 2];
      const radius = Math.hypot(dx, dy, dz) * 0.52;
      const fov = 36 * (Math.PI / 180);
      const aspect = Math.max(0.4, width / Math.max(1, height));
      const padFactor = mode === "2d" ? 1.24 : 1.18;
      let dist = (radius / Math.sin(fov / 2)) * padFactor;
      if (aspect < 1.15) dist *= 1.15 / aspect;
      if (mode === "2d") {
        // Fit floor XY tightly for top-down view.
        const distV = (dy * 0.58) / Math.tan(fov / 2);
        const distH = (dx * 0.58) / (Math.tan(fov / 2) * aspect);
        dist = Math.max(distV, distH) * 1.16;
      }
      baseFitDist = dist;
      return {
        target,
        dist,
        yaw: mode === "2d" ? DEFAULT_2D.yaw : DEFAULT_3D.yaw,
        pitch: mode === "2d" ? DEFAULT_2D.pitch : DEFAULT_3D.pitch,
      };
    }

    function resetCamera(animate = true) {
      const goal = computeFit(viewMode);
      if (!animate) {
        cam = { ...goal };
        camAnim = null;
        render();
        return;
      }
      camAnim = {
        start: performance.now(),
        dur: 380,
        from: { yaw: cam.yaw, pitch: cam.pitch, dist: cam.dist, target: [...cam.target] },
        to: goal,
      };
      requestRenderLoop();
    }

    function setViewMode(mode, animate = true) {
      if (mode !== "3d" && mode !== "2d") return;
      viewMode = mode;
      resetCamera(animate);
    }

    function setScene(nextScene, { fit = false } = {}) {
      scene = nextScene;
      if (fit) {
        const goal = computeFit(viewMode);
        cam = { ...goal };
        camAnim = null;
      }
      render();
    }

    function resize() {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      glCanvas.width = Math.floor(width * dpr);
      glCanvas.height = Math.floor(height * dpr);
      hudCanvas.width = Math.floor(width * dpr);
      hudCanvas.height = Math.floor(height * dpr);
      hud.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (gl) {
        gl.viewport(0, 0, glCanvas.width, glCanvas.height);
      }
      render();
    }

    // Geometry builders (schema x,y,z -> GL x,z,y).
    function pushQuad(arr, p0, p1, p2, p3, n, col) {
      const push = (p) => arr.push(p[0], p[1], p[2], n[0], n[1], n[2], col[0], col[1], col[2], col[3]);
      push(p0); push(p1); push(p2);
      push(p0); push(p2); push(p3);
    }

    function pushBoxTris(arr, x0, y0, z0, x1, y1, z1, rgb, alpha) {
      // GL coords: gx = x, gy = z (up), gz = y
      const p000 = [x0, z0, y0];
      const p100 = [x1, z0, y0];
      const p101 = [x1, z0, y1];
      const p001 = [x0, z0, y1];
      const p010 = [x0, z1, y0];
      const p110 = [x1, z1, y0];
      const p111 = [x1, z1, y1];
      const p011 = [x0, z1, y1];
      const c = [rgb[0], rgb[1], rgb[2], alpha];
      pushQuad(arr, p010, p110, p111, p011, [0, 1, 0], c);  // top (+Z)
      pushQuad(arr, p001, p101, p100, p000, [0, -1, 0], c); // bottom (-Z)
      pushQuad(arr, p001, p101, p111, p011, [0, 0, 1], c);  // +Y
      pushQuad(arr, p100, p000, p010, p110, [0, 0, -1], c); // -Y
      pushQuad(arr, p101, p100, p110, p111, [1, 0, 0], c);  // +X
      pushQuad(arr, p000, p001, p011, p010, [-1, 0, 0], c); // -X
    }

    function pushLine(arr, a, b, rgba) {
      arr.push(a[0], a[1], a[2], rgba[0], rgba[1], rgba[2], rgba[3]);
      arr.push(b[0], b[1], b[2], rgba[0], rgba[1], rgba[2], rgba[3]);
    }

    function pushBoxEdges(arr, x0, y0, z0, x1, y1, z1, rgba) {
      const p000 = [x0, z0, y0];
      const p100 = [x1, z0, y0];
      const p101 = [x1, z0, y1];
      const p001 = [x0, z0, y1];
      const p010 = [x0, z1, y0];
      const p110 = [x1, z1, y0];
      const p111 = [x1, z1, y1];
      const p011 = [x0, z1, y1];
      pushLine(arr, p000, p100, rgba); pushLine(arr, p100, p101, rgba);
      pushLine(arr, p101, p001, rgba); pushLine(arr, p001, p000, rgba);
      pushLine(arr, p010, p110, rgba); pushLine(arr, p110, p111, rgba);
      pushLine(arr, p111, p011, rgba); pushLine(arr, p011, p010, rgba);
      pushLine(arr, p000, p010, rgba); pushLine(arr, p100, p110, rgba);
      pushLine(arr, p101, p111, rgba); pushLine(arr, p001, p011, rgba);
    }

    function drawTris(data, unlit) {
      if (!data.length) return;
      gl.useProgram(triProg);
      gl.uniformMatrix4fv(triLocs.uVP, false, lastVP);
      gl.uniform3f(triLocs.uLightDir, -0.45, 0.82, 0.35);
      gl.uniform1f(triLocs.uUnlit, unlit);
      gl.bindBuffer(gl.ARRAY_BUFFER, triBuf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.DYNAMIC_DRAW);
      const stride = 10 * 4;
      gl.enableVertexAttribArray(triLocs.aPos);
      gl.vertexAttribPointer(triLocs.aPos, 3, gl.FLOAT, false, stride, 0);
      gl.enableVertexAttribArray(triLocs.aNormal);
      gl.vertexAttribPointer(triLocs.aNormal, 3, gl.FLOAT, false, stride, 3 * 4);
      gl.enableVertexAttribArray(triLocs.aColor);
      gl.vertexAttribPointer(triLocs.aColor, 4, gl.FLOAT, false, stride, 6 * 4);
      gl.drawArrays(gl.TRIANGLES, 0, data.length / 10);
    }

    function drawLines(data) {
      if (!data.length) return;
      gl.useProgram(lineProg);
      gl.uniformMatrix4fv(lineLocs.uVP, false, lastVP);
      gl.bindBuffer(gl.ARRAY_BUFFER, lineBuf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.DYNAMIC_DRAW);
      const stride = 7 * 4;
      gl.enableVertexAttribArray(lineLocs.aPos);
      gl.vertexAttribPointer(lineLocs.aPos, 3, gl.FLOAT, false, stride, 0);
      gl.enableVertexAttribArray(lineLocs.aColor);
      gl.vertexAttribPointer(lineLocs.aColor, 4, gl.FLOAT, false, stride, 3 * 4);
      gl.drawArrays(gl.LINES, 0, data.length / 7);
    }

    function project(gx, gy, gz) {
      if (!lastVP) return null;
      const v = transformVec4(lastVP, gx, gy, gz, 1);
      if (v[3] <= 0.001) return null;
      const nx = v[0] / v[3];
      const ny = v[1] / v[3];
      return {
        x: (nx * 0.5 + 0.5) * width,
        y: (1 - (ny * 0.5 + 0.5)) * height,
      };
    }

    function render() {
      if (!gl || !triProg || !lineProg) {
        renderFallback2D();
        return;
      }

      const aspect = Math.max(0.4, width / Math.max(1, height));
      const fov = 36 * (Math.PI / 180);
      const cosP = Math.cos(cam.pitch);
      const eye = [
        cam.target[0] + cam.dist * cosP * Math.sin(cam.yaw),
        cam.target[1] + cam.dist * Math.sin(cam.pitch),
        cam.target[2] + cam.dist * cosP * Math.cos(cam.yaw),
      ];
      // Prevent colinear up vector in top-down mode.
      const up = [0, 1, 0];
      const view = mat4LookAt(eye, cam.target, up);
      const near = Math.max(1, cam.dist * 0.05);
      const far = Math.max(4000, cam.dist * 8);
      const proj = mat4Perspective(fov, aspect, near, far);
      lastVP = mat4Mul(proj, view);
      lastInvVP = mat4Invert(lastVP);

      gl.clearColor(0.973, 0.980, 0.992, 1.0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.DEPTH_TEST);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

      const w = getWorld();
      const ww = Math.max(1, w.maxX - w.minX);
      const wh = Math.max(1, w.maxY - w.minY);
      const wz = Math.max(10, w.maxZ - w.minZ);
      const floorY = w.minZ;

      const unlitTris = [];
      const litTris = [];
      const gridLines = [];
      const edgeLines = [];
      const shadowTris = [];
      const zoneTris = [];
      const zoneLines = [];

      // Floor sheet.
      pushQuad(
        unlitTris,
        [w.minX, floorY, w.minY],
        [w.maxX, floorY, w.minY],
        [w.maxX, floorY, w.maxY],
        [w.minX, floorY, w.maxY],
        [0, 1, 0],
        [0.941, 0.953, 0.973, 1.0]
      );

      // Grid lines.
      const step = ww > 800 ? 100 : ww > 280 ? 25 : 10;
      const major = step * 4;
      const gy = floorY + 0.12;
      for (let x = Math.ceil(w.minX / step) * step; x <= w.maxX; x += step) {
        const isMaj = Math.abs(x % major) < 0.01;
        const c = isMaj ? [0.71, 0.76, 0.83, 1.0] : [0.84, 0.87, 0.91, 1.0];
        pushLine(gridLines, [x, gy, w.minY], [x, gy, w.maxY], c);
      }
      for (let y = Math.ceil(w.minY / step) * step; y <= w.maxY; y += step) {
        const isMaj = Math.abs(y % major) < 0.01;
        const c = isMaj ? [0.71, 0.76, 0.83, 1.0] : [0.84, 0.87, 0.91, 1.0];
        pushLine(gridLines, [w.minX, gy, y], [w.maxX, gy, y], c);
      }

      // World bounding frame + subtle Z vertical corners.
      const frameCol = [0.56, 0.62, 0.70, 1.0];
      pushLine(gridLines, [w.minX, gy, w.minY], [w.maxX, gy, w.minY], frameCol);
      pushLine(gridLines, [w.maxX, gy, w.minY], [w.maxX, gy, w.maxY], frameCol);
      pushLine(gridLines, [w.maxX, gy, w.maxY], [w.minX, gy, w.maxY], frameCol);
      pushLine(gridLines, [w.minX, gy, w.maxY], [w.minX, gy, w.minY], frameCol);

      const tickCol = [0.68, 0.73, 0.80, 0.72];
      pushLine(gridLines, [w.minX, floorY, w.minY], [w.minX, w.maxZ, w.minY], tickCol);
      pushLine(gridLines, [w.maxX, floorY, w.minY], [w.maxX, w.maxZ, w.minY], tickCol);
      pushLine(gridLines, [w.minX, floorY, w.maxY], [w.minX, w.maxZ, w.maxY], tickCol);
      pushLine(gridLines, [w.maxX, floorY, w.maxY], [w.maxX, w.maxZ, w.maxY], tickCol);
      pushLine(gridLines, [w.minX, w.maxZ, w.minY], [w.maxX, w.maxZ, w.minY], [0.72, 0.77, 0.84, 0.4]);
      pushLine(gridLines, [w.minX, w.maxZ, w.minY], [w.minX, w.maxZ, w.maxY], [0.72, 0.77, 0.84, 0.4]);
      pushLine(gridLines, [w.maxX, w.maxZ, w.minY], [w.maxX, w.maxZ, w.maxY], [0.72, 0.77, 0.84, 0.4]);
      pushLine(gridLines, [w.minX, w.maxZ, w.maxY], [w.maxX, w.maxZ, w.maxY], [0.72, 0.77, 0.84, 0.4]);

      // Axis accent lines near origin corner.
      const axLen = Math.min(ww, wh) * 0.16;
      pushLine(gridLines, [w.minX, floorY + 0.35, w.minY], [w.minX + axLen, floorY + 0.35, w.minY], [0.85, 0.35, 0.1, 0.9]);
      pushLine(gridLines, [w.minX, floorY + 0.35, w.minY], [w.minX, floorY + 0.35, w.minY + axLen], [0.22, 0.52, 0.78, 0.9]);
      pushLine(gridLines, [w.minX, floorY + 0.35, w.minY], [w.minX, floorY + Math.min(wz, axLen), w.minY], [0.28, 0.62, 0.35, 0.9]);

      // Slot pads (including elevated tiers with support posts).
      const slotAlpha = scene && scene.slotAlpha !== undefined ? scene.slotAlpha : 1;
      if (scene && scene.slots && slotAlpha > 0.02) {
        const padCol = [0.82, 0.85, 0.90];
        const postCol = [0.56, 0.62, 0.70, 0.75 * slotAlpha];
        const slotEdgeCol = [0.42, 0.48, 0.56, 0.9 * slotAlpha];
        for (const s of scene.slots) {
          const sx = s.x;
          const sy = s.y;
          const sz = s.z || 0;
          const sw = s.dx || 56;
          const sd = s.dy || 48;
          const th = 2.4;
          pushBoxTris(litTris, sx - 2, sy - 2, sz - th + 0.6, sx + sw + 2, sy + sd + 2, sz + 0.6, padCol, 0.92 * slotAlpha);
          pushBoxEdges(edgeLines, sx - 2, sy - 2, sz - th + 0.6, sx + sw + 2, sy + sd + 2, sz + 0.6, slotEdgeCol);
          if (sz > 2) {
            // Thin vertical support legs to floor for elevated 3D slots.
            pushLine(gridLines, [sx, floorY, sy], [sx, sz - th + 0.6, sy], postCol);
            pushLine(gridLines, [sx + sw, floorY, sy], [sx + sw, sz - th + 0.6, sy], postCol);
            pushLine(gridLines, [sx, floorY, sy + sd], [sx, sz - th + 0.6, sy + sd], postCol);
            pushLine(gridLines, [sx + sw, floorY, sy + sd], [sx + sw, sz - th + 0.6, sy + sd], postCol);
          }
        }
      }

      // Objects (3D shaded boxes + contact shadows + edges + optional facing pin).
      if (scene && scene.entities) {
        for (const e of scene.entities) {
          if (e.placed === false) continue;
          const rgb = hexToRgb(e.color || "#ff8018");
          const isHover = hoveredId === e.id;
          const x0 = e.x;
          const y0 = e.y;
          const z0 = e.z || 0;
          const x1 = x0 + e.dx;
          const y1 = y0 + e.dy;
          const z1 = z0 + e.dz;

          // Contact shadow on floor.
          const shAlpha = z0 > 1 ? 0.10 : 0.15;
          const shPad = z0 > 1 ? 2.5 : 1.5;
          pushQuad(
            shadowTris,
            [x0 + shPad, floorY + 0.25, y0 + shPad],
            [x1 + shPad, floorY + 0.25, y0 + shPad],
            [x1 + shPad, floorY + 0.25, y1 + shPad],
            [x0 + shPad, floorY + 0.25, y1 + shPad],
            [0, 1, 0],
            [0.18, 0.15, 0.11, shAlpha]
          );

          pushBoxTris(litTris, x0, y0, z0, x1, y1, z1, rgb, 1.0);
          pushBoxEdges(
            edgeLines,
            x0, y0, z0, x1, y1, z1,
            isHover ? [0.06, 0.06, 0.07, 1.0] : [0.16, 0.14, 0.12, 0.62]
          );

          // Optional orientation indicator pin (white nub protruding on front edge).
          if (e.facingAlpha && e.facingAlpha > 0.05 && e.ang !== undefined) {
            const cx = x0 + e.dx / 2;
            const cy = y0 + e.dy / 2;
            const r = Math.min(e.dx, e.dy) * 0.48;
            const px = cx + Math.cos(e.ang) * (r + 5);
            const py = cy + Math.sin(e.ang) * (r + 5);
            const pz = z0 + e.dz * 0.65;
            const ps = 3.2;
            pushBoxTris(litTris, px - ps, py - ps, pz - ps, px + ps, py + ps, pz + ps, [0.99, 0.98, 0.95], e.facingAlpha);
            pushBoxEdges(edgeLines, px - ps, py - ps, pz - ps, px + ps, py + ps, pz + ps, [0.22, 0.2, 0.18, 0.85 * e.facingAlpha]);
          }
        }
      }

      // 3D Connection links (subtle elevated arcs; dashed crimson for repulsion).
      const edgeAlpha = scene && scene.edgeAlpha !== undefined ? scene.edgeAlpha : 1;
      if (scene && scene.edges && edgeAlpha > 0.02) {
        const attractCol = [0.80, 0.36, 0.04, 0.90 * edgeAlpha];
        const repelCol = [0.78, 0.18, 0.20, 0.78 * edgeAlpha];
        for (const ed of scene.edges) {
          const a = ed.a;
          const b = ed.b;
          const isRepel = ed.kind === "repel";
          const lcol = isRepel ? repelCol : attractCol;
          const ax = a.x + a.dx / 2, ay = a.y + a.dy / 2, az = (a.z || 0) + a.dz + 2;
          const bx = b.x + b.dx / 2, by = b.y + b.dy / 2, bz = (b.z || 0) + b.dz + 2;
          const segs = isRepel ? 14 : 10;
          const arch = Math.min(28, Math.hypot(bx - ax, by - ay) * 0.11 + (isRepel ? 12 : 8));
          for (let i = 0; i < segs; i++) {
            if (isRepel && i % 2 === 1) continue;
            const t0 = i / segs;
            const t1 = (i + 1) / segs;
            const lift0 = Math.sin(t0 * Math.PI) * arch;
            const lift1 = Math.sin(t1 * Math.PI) * arch;
            const p0 = [ax + (bx - ax) * t0, az + (bz - az) * t0 + lift0, ay + (by - ay) * t0];
            const p1 = [ax + (bx - ax) * t1, az + (bz - az) * t1 + lift1, ay + (by - ay) * t1];
            pushLine(edgeLines, p0, p1, lcol);
          }
        }
      }

      // Translucent 3D zones (drawn last without depth write).
      const zoneAlphaScale = scene && scene.zoneAlpha !== undefined ? scene.zoneAlpha : 1;
      if (scene && scene.zones && zoneAlphaScale > 0.02) {
        for (const z of scene.zones) {
          const isCluster = z.kind === "cluster";
          const rgb = isCluster ? [0.22, 0.46, 0.72] : [0.78, 0.22, 0.17];
          const aFill = (isCluster ? 0.09 : 0.14) * zoneAlphaScale;
          const aLine = (isCluster ? 0.55 : 0.72) * zoneAlphaScale;
          pushBoxTris(zoneTris, z.x, z.y, z.z || 0, z.x + z.dx, z.y + z.dy, (z.z || 0) + z.dz, rgb, aFill);
          pushBoxEdges(zoneLines, z.x, z.y, z.z || 0, z.x + z.dx, z.y + z.dy, (z.z || 0) + z.dz, [rgb[0], rgb[1], rgb[2], aLine]);
        }
      }

      drawTris(unlitTris, 1.0);
      drawLines(gridLines);
      gl.depthMask(false);
      drawTris(shadowTris, 1.0);
      gl.depthMask(true);

      drawTris(litTris, 0.0);
      drawLines(edgeLines);

      if (zoneTris.length || zoneLines.length) {
        gl.depthMask(false);
        drawTris(zoneTris, 1.0);
        drawLines(zoneLines);
        gl.depthMask(true);
      }

      // Crisp 2D HUD overlay labels.
      hud.clearRect(0, 0, width, height);

      // Axis labels.
      hud.font = "600 10.5px monospace";
      hud.textAlign = "center";
      hud.textBaseline = "middle";
      const axX = project(w.minX + axLen + 10, floorY + 1, w.minY);
      const axY = project(w.minX, floorY + 1, w.minY + axLen + 10);
      const axZ = project(w.minX, floorY + Math.min(wz, axLen) + 10, w.minY);
      if (axX) { hud.fillStyle = "#b84312"; hud.fillText("X", axX.x, axX.y); }
      if (axY) { hud.fillStyle = "#2b679c"; hud.fillText("Y", axY.x, axY.y); }
      if (axZ) { hud.fillStyle = "#2e7539"; hud.fillText("Z", axZ.x, axZ.y); }

      // Zone labels.
      if (scene && scene.zones && zoneAlphaScale > 0.15) {
        hud.save();
        hud.globalAlpha = zoneAlphaScale;
        hud.font = "600 10.5px sans-serif";
        for (const z of scene.zones) {
          if (!z.label) continue;
          const pt = project(z.x + z.dx / 2, (z.z || 0) + z.dz + 5, z.y + z.dy / 2);
          if (!pt) continue;
          hud.fillStyle = z.kind === "cluster" ? "#234a73" : "#8c241c";
          hud.fillText(z.label, pt.x, pt.y);
        }
        hud.restore();
      }

      // Entity #id labels (or subtle name for static landmarks) on top faces.
      if (scene && scene.entities) {
        for (const e of scene.entities) {
          if (e.placed === false) continue;
          const pt = project(e.x + e.dx / 2, (e.z || 0) + e.dz + 2.5, e.y + e.dy / 2);
          if (!pt) continue;
          if (pt.x < -30 || pt.x > width + 30 || pt.y < -20 || pt.y > height + 20) continue;
          if (e.isStatic) {
            hud.font = "600 10px sans-serif";
            hud.fillStyle = "rgba(51, 65, 85, 0.92)";
            hud.strokeStyle = "rgba(255, 255, 255, 0.85)";
            hud.lineWidth = 2.8;
            const label = e.staticLabel || e.itemName || "";
            if (label) {
              hud.strokeText(label, pt.x, pt.y);
              hud.fillText(label, pt.x, pt.y);
            }
          } else {
            hud.font = "700 10px monospace";
            hud.fillStyle = "rgba(255, 255, 255, 0.92)";
            hud.strokeStyle = "rgba(20, 18, 15, 0.55)";
            hud.lineWidth = 2.6;
            const label = `#${e.id}`;
            hud.strokeText(label, pt.x, pt.y);
            hud.fillText(label, pt.x, pt.y);
          }
        }
      }
    }

    function renderFallback2D() {
      hud.clearRect(0, 0, width, height);
      hud.fillStyle = "#faf8f3";
      hud.fillRect(0, 0, width, height);
      hud.fillStyle = "#4b4e53";
      hud.font = "13px sans-serif";
      hud.textAlign = "center";
      hud.fillText("WebGL unavailable", width / 2, height / 2);
    }

    let animRAF = null;
    function requestRenderLoop() {
      if (animRAF) return;
      const tick = (now) => {
        animRAF = null;
        if (!camAnim) return;
        const raw = Math.min(1, (now - camAnim.start) / camAnim.dur);
        const t = raw < 0.5 ? 4 * raw * raw * raw : 1 - Math.pow(-2 * raw + 2, 3) / 2;
        cam.yaw = camAnim.from.yaw + (camAnim.to.yaw - camAnim.from.yaw) * t;
        cam.pitch = camAnim.from.pitch + (camAnim.to.pitch - camAnim.from.pitch) * t;
        cam.dist = camAnim.from.dist + (camAnim.to.dist - camAnim.from.dist) * t;
        cam.target = [
          camAnim.from.target[0] + (camAnim.to.target[0] - camAnim.from.target[0]) * t,
          camAnim.from.target[1] + (camAnim.to.target[1] - camAnim.from.target[1]) * t,
          camAnim.from.target[2] + (camAnim.to.target[2] - camAnim.from.target[2]) * t,
        ];
        render();
        if (raw < 1) {
          animRAF = requestAnimationFrame(tick);
        } else {
          camAnim = null;
        }
      };
      animRAF = requestAnimationFrame(tick);
    }

    function pickEntity(clientX, clientY) {
      if (!lastInvVP || !scene || !scene.entities) return null;
      const rect = glCanvas.getBoundingClientRect();
      const sx = clientX - rect.left;
      const sy = clientY - rect.top;
      const nx = (sx / width) * 2 - 1;
      const ny = 1 - (sy / height) * 2;
      const pNear = transformVec4(lastInvVP, nx, ny, -1, 1);
      const pFar = transformVec4(lastInvVP, nx, ny, 1, 1);
      if (Math.abs(pNear[3]) < 1e-8 || Math.abs(pFar[3]) < 1e-8) return null;
      const o = [pNear[0] / pNear[3], pNear[1] / pNear[3], pNear[2] / pNear[3]];
      const f = [pFar[0] / pFar[3], pFar[1] / pFar[3], pFar[2] / pFar[3]];
      const d = vec3Norm(vec3Sub(f, o));

      let best = null;
      let bestT = Infinity;
      for (const e of scene.entities) {
        if (e.placed === false) continue;
        const hit = rayIntersectAABB(
          o, d,
          [e.x, e.z || 0, e.y],
          [e.x + e.dx, (e.z || 0) + e.dz, e.y + e.dy]
        );
        if (hit !== null && hit < bestT) {
          bestT = hit;
          best = e;
        }
      }
      return best ? { entity: best, sx, sy } : null;
    }

    // pointer and touch interaction
    function applyOrbit(dx, dy) {
      cam.yaw -= dx * 0.008;
      cam.pitch = Math.max(0.12, Math.min(1.564, cam.pitch + dy * 0.007));
      if (viewMode === "2d" && Math.hypot(dx, dy) > 1.5) {
        viewMode = "3d";
        if (opts.onModeChange) opts.onModeChange("3d");
      }
    }

    function applyPan(dx, dy) {
      const panScale = cam.dist * 0.0014;
      const rightX = Math.cos(cam.yaw);
      const rightZ = -Math.sin(cam.yaw);
      const fwdX = -Math.sin(cam.yaw);
      const fwdZ = -Math.cos(cam.yaw);
      cam.target[0] -= (dx * rightX - dy * fwdX) * panScale;
      cam.target[2] -= (dx * rightZ - dy * fwdZ) * panScale;
    }

    function applyZoom(factor) {
      cam.dist = Math.max(baseFitDist * 0.22, Math.min(baseFitDist * 3.5, cam.dist * factor));
    }

    glCanvas.addEventListener("contextmenu", (e) => e.preventDefault());

    glCanvas.addEventListener("mousedown", (e) => {
      camAnim = null;
      if (e.button === 2 || e.button === 1 || e.shiftKey) {
        dragMode = "pan";
      } else {
        dragMode = "orbit";
      }
      lastPtr = { x: e.clientX, y: e.clientY };
    });

    window.addEventListener("mousemove", (e) => {
      if (dragMode) {
        const dx = e.clientX - lastPtr.x;
        const dy = e.clientY - lastPtr.y;
        lastPtr = { x: e.clientX, y: e.clientY };
        if (dragMode === "orbit") {
          applyOrbit(dx, dy);
        } else if (dragMode === "pan") {
          applyPan(dx, dy);
        }
        render();
        return;
      }

      if (!opts.onHover) return;
      const rect = glCanvas.getBoundingClientRect();
      if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) {
        if (hoveredId !== null) {
          hoveredId = null;
          render();
          opts.onHover(null, 0, 0);
        }
        return;
      }
      const picked = pickEntity(e.clientX, e.clientY);
      const nextId = picked ? picked.entity.id : null;
      if (nextId !== hoveredId) {
        hoveredId = nextId;
        render();
      }
      if (picked) {
        opts.onHover(picked.entity, picked.sx, picked.sy);
      } else {
        opts.onHover(null, 0, 0);
      }
    });

    window.addEventListener("mouseup", () => {
      dragMode = null;
    });

    glCanvas.addEventListener(
      "wheel",
      (e) => {
        e.preventDefault();
        camAnim = null;
        const factor = e.deltaY < 0 ? 0.9 : 1.11;
        applyZoom(factor);
        render();
      },
      { passive: false }
    );

    let touchState = null;

    glCanvas.addEventListener(
      "touchstart",
      (e) => {
        if (e.touches.length === 1) {
          const t = e.touches[0];
          camAnim = null;
          touchState = {
            count: 1,
            mode: opts.allowPageScroll ? "pending" : "orbit",
            x: t.clientX,
            y: t.clientY,
            startX: t.clientX,
            startY: t.clientY,
            startTime: performance.now(),
            moved: false,
          };
          if (!opts.allowPageScroll) {
            e.preventDefault();
          }
        } else if (e.touches.length === 2) {
          e.preventDefault();
          camAnim = null;
          const t0 = e.touches[0];
          const t1 = e.touches[1];
          touchState = {
            count: 2,
            mx: (t0.clientX + t1.clientX) * 0.5,
            my: (t0.clientY + t1.clientY) * 0.5,
            dist: Math.hypot(t1.clientX - t0.clientX, t1.clientY - t0.clientY),
            moved: true,
          };
        }
      },
      { passive: false }
    );

    glCanvas.addEventListener(
      "touchmove",
      (e) => {
        if (!touchState) return;
        if (e.touches.length === 1 && touchState.count === 1) {
          const t = e.touches[0];
          const dx = t.clientX - touchState.x;
          const dy = t.clientY - touchState.y;
          const totalX = t.clientX - touchState.startX;
          const totalY = t.clientY - touchState.startY;
          const total = Math.hypot(totalX, totalY);
          touchState.x = t.clientX;
          touchState.y = t.clientY;
          if (total > 6) {
            touchState.moved = true;
          }
          if (touchState.mode === "pending" && total > 5) {
            touchState.mode = Math.abs(totalX) >= Math.abs(totalY) ? "orbit" : "scroll";
          }
          if (touchState.mode === "scroll") {
            return;
          }
          if (touchState.mode === "orbit") {
            e.preventDefault();
            applyOrbit(dx, dy);
            render();
          }
        } else if (e.touches.length === 2) {
          e.preventDefault();
          const t0 = e.touches[0];
          const t1 = e.touches[1];
          const mx = (t0.clientX + t1.clientX) * 0.5;
          const my = (t0.clientY + t1.clientY) * 0.5;
          const dist = Math.hypot(t1.clientX - t0.clientX, t1.clientY - t0.clientY);
          if (touchState.count === 2) {
            applyPan(mx - touchState.mx, my - touchState.my);
            if (touchState.dist > 1 && dist > 1) {
              applyZoom(touchState.dist / dist);
            }
            render();
          }
          touchState = {
            count: 2,
            mx,
            my,
            dist,
            moved: true,
          };
        }
      },
      { passive: false }
    );

    glCanvas.addEventListener("touchend", (e) => {
      if (!touchState) return;
      if (e.touches.length === 1) {
        const t = e.touches[0];
        touchState = {
          count: 1,
          mode: opts.allowPageScroll ? "pending" : "orbit",
          x: t.clientX,
          y: t.clientY,
          startX: t.clientX,
          startY: t.clientY,
          startTime: performance.now(),
          moved: true,
        };
        return;
      }
      if (e.touches.length === 0) {
        if (
          touchState.count === 1 &&
          !touchState.moved &&
          performance.now() - touchState.startTime < 300 &&
          opts.onHover
        ) {
          const picked = pickEntity(touchState.startX, touchState.startY);
          const nextId = picked ? picked.entity.id : null;
          if (nextId !== hoveredId) {
            hoveredId = nextId;
            render();
          }
          if (picked) {
            opts.onHover(picked.entity, picked.sx, picked.sy);
          } else {
            opts.onHover(null, 0, 0);
          }
        }
        touchState = null;
      }
    });

    glCanvas.addEventListener("touchcancel", () => {
      touchState = null;
    });

    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(() => resize());
      ro.observe(container);
    }
    window.addEventListener("resize", resize);
    resize();

    return {
      setScene,
      setViewMode,
      resetCamera,
      resize,
      getViewMode: () => viewMode,
    };
  }

  window.createViewport3D = createViewport3D;
})();
