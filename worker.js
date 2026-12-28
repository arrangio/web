/* Web Worker hosting the real Go WASM build of arrangio/schema + runner */
importScripts("wasm/wasm_exec.js");

const go = new Go();
let ready = false;

async function initWasm() {
  try {
    const wasmUrl = "wasm/arrangio.wasm?v=2";
    let result;
    if (WebAssembly.instantiateStreaming) {
      try {
        result = await WebAssembly.instantiateStreaming(fetch(wasmUrl), go.importObject);
      } catch (_) {
        const resp = await fetch(wasmUrl);
        const bytes = await resp.arrayBuffer();
        result = await WebAssembly.instantiate(bytes, go.importObject);
      }
    } else {
      const resp = await fetch(wasmUrl);
      const bytes = await resp.arrayBuffer();
      result = await WebAssembly.instantiate(bytes, go.importObject);
    }
    go.run(result.instance);
    // Wait briefly until main() sets arrangioReady.
    for (let i = 0; i < 200 && !self.arrangioReady; i++) {
      await new Promise((r) => setTimeout(r, 10));
    }
    if (!self.arrangioReady) {
      throw new Error("arrangio wasm runtime did not initialize");
    }
    ready = true;
    self.postMessage({ type: "ready" });
  } catch (err) {
    self.postMessage({ type: "init_error", error: String(err) });
  }
}

self.onmessage = (event) => {
  const msg = event.data;
  if (!msg || msg.type !== "solve") return;
  if (!ready) {
    self.postMessage({ type: "result", id: msg.id, ok: false, error: "WASM ещё загружается" });
    return;
  }
  try {
    const raw = self.arrangioSolveYAML(msg.yaml);
    const parsed = JSON.parse(raw);
    self.postMessage({ type: "result", id: msg.id, ...parsed });
  } catch (err) {
    self.postMessage({ type: "result", id: msg.id, ok: false, error: String(err) });
  }
};

initWasm();
