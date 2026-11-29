// AudioWorklet de la plataforma: instancia nucleo.wasm (el núcleo C++) y procesa bloques de 128 muestras.
// Mensajes que recibe:  {tipo:"compilar", bytes:Uint8Array} · {tipo:"param", i, v} · {tipo:"reiniciar"} · {tipo:"activo", v}
//                       · {tipo:"ganancia", v} (ganancia de la salida, p. ej. el nivel común de los ejemplos de un video)
// Fundidos sin clic (curaduría de los videos, 28-11-2026: 45 de 56 lecciones cortaban los ejemplos en seco): al encender, la
// salida sube con una rampa de coseno alzado de 5 ms; al apagar, el programa sigue sonando y baja en 15 ms antes de callar;
// un programa nuevo que llega mientras suena otro espera a que el anterior baje (15 ms) y entra con su propia rampa. Las
// rampas se cuentan en muestras, dentro del bloque. pruebas/sonoro.test.ts ejecuta este archivo en Node y lo comprueba.
// Mensajes que envía:   {tipo:"listo"} · {tipo:"compilado", ok} · {tipo:"datos", canales:[Float32Array…]} cada 1024 muestras
// (canal 0 = salida izquierda; luego una por cada «ver»). AudioWorkletGlobalScope no tiene TextEncoder: el hilo principal
// manda el programa ya codificado en UTF-8.
const VENTANA = 2048, CADA = 1024;
const T_SUBE = 0.005, T_BAJA = 0.015;  // s

class ProcesadorOnda extends AudioWorkletProcessor {
  constructor(opciones) {
    super();
    this.listo = false;
    this.activo = false;
    this.cola = [];
    this.anillos = [];
    this.pos = 0;
    this.desde = 0;
    this.sondas = 0;
    this.nivel = 0;        // posición en la rampa: 0 = callado, 1 = sonando (la ganancia es el coseno alzado de esta fase)
    this.objetivo = 0;     // hacia dónde va la rampa
    this.ganancia = 1;
    this.pendiente = [];   // mensajes que esperan a que el programa anterior termine de bajar
    const vacio = () => 0;
    WebAssembly.instantiate(opciones.processorOptions.wasm, { wasi_snapshot_preview1: { fd_close: vacio, fd_seek: vacio, fd_write: vacio } }).then(({ instance }) => {
      this.ex = instance.exports;
      this.ex._initialize();
      this.h = this.ex.ad_crear(sampleRate);
      this.listo = true;
      this.port.postMessage({ tipo: "listo" });
      for (const m of this.cola) this.recibir(m);
      this.cola = [];
    });
    this.port.onmessage = (e) => (this.listo ? this.recibir(e.data) : this.cola.push(e.data));
  }

  /** Un programa nuevo (compilar con reiniciar) mientras el anterior todavía suena: primero baja el anterior. */
  recibir(m) {
    if (this.pendiente.length || (m.tipo === "compilar" && m.reiniciar && this.nivel > 0)) {
      this.pendiente.push(m);
      this.objetivo = 0;
      return;
    }
    this.mensaje(m);
  }

  mensaje(m) {
    const ex = this.ex;
    if (m.tipo === "compilar") {
      const p = ex.ad_reservar(m.bytes.length + 1);
      const mem = new Uint8Array(ex.memory.buffer, p, m.bytes.length + 1);
      mem.set(m.bytes);
      mem[m.bytes.length] = 0;
      const ok = ex.ad_compilar(this.h, p, m.bytes.length) === 1;
      ex.ad_liberar(p);
      if (ok && m.valores) for (const [i, v] of m.valores) ex.ad_fijar_param(this.h, i, v);
      if (ok && m.reiniciar) ex.ad_reiniciar(this.h);
      this.sondas = ok ? ex.ad_num_sondas(this.h) : 0;
      this.anillos = Array.from({ length: 1 + this.sondas }, () => new Float32Array(VENTANA));
      this.pos = 0;
      this.desde = 0;
      this.port.postMessage({ tipo: "compilado", ok });
    } else if (m.tipo === "param") ex.ad_fijar_param(this.h, m.i, m.v);
    else if (m.tipo === "reiniciar") ex.ad_reiniciar(this.h);
    else if (m.tipo === "activo") { this.objetivo = m.v ? 1 : 0; if (m.v) this.activo = true; }
    else if (m.tipo === "ganancia") this.ganancia = m.v;
  }

  process(_entradas, salidas) {
    const out = salidas[0];
    const n = out[0].length;
    // el programa anterior terminó de bajar: entran los mensajes que esperaban (el programa nuevo sube con su rampa)
    if (this.pendiente.length && this.nivel <= 0) {
      const lista = this.pendiente;
      this.pendiente = [];
      for (const m of lista) this.mensaje(m);
    }
    if (!this.listo || !this.activo) {
      for (const c of out) c.fill(0);
      return true;
    }
    const ex = this.ex;
    ex.ad_procesar(this.h, n);
    const mem = ex.memory.buffer;  // se vuelve a leer: la memoria puede crecer
    const L = new Float32Array(mem, ex.ad_salida(this.h, 0), n);
    const R = new Float32Array(mem, ex.ad_salida(this.h, 1), n);
    // rampa de coseno alzado, muestra a muestra: sube en T_SUBE y baja en T_BAJA
    const dSube = 1 / (T_SUBE * sampleRate), dBaja = 1 / (T_BAJA * sampleRate);
    for (let j = 0; j < n; j++) {
      if (this.nivel < this.objetivo) this.nivel = Math.min(this.objetivo, this.nivel + dSube);
      else if (this.nivel > this.objetivo) this.nivel = Math.max(this.objetivo, this.nivel - dBaja);
      const g = this.ganancia * 0.5 * (1 - Math.cos(Math.PI * this.nivel));
      out[0][j] = L[j] * g;
      if (out[1]) out[1][j] = R[j] * g;
    }
    if (this.nivel <= 0 && this.objetivo <= 0) this.activo = false;  // terminó de bajar: calla
    // anillos para el osciloscopio y el espectro
    const fuentes = [L];
    for (let k = 0; k < this.sondas; k++) fuentes.push(new Float32Array(mem, ex.ad_sonda(this.h, k), n));
    for (let k = 0; k < fuentes.length; k++) {
      const a = this.anillos[k], f = fuentes[k];
      for (let j = 0; j < n; j++) a[(this.pos + j) % VENTANA] = f[j];
    }
    this.pos = (this.pos + n) % VENTANA;
    this.desde += n;
    if (this.desde >= CADA) {
      this.desde = 0;
      const canales = this.anillos.map((a) => {
        const c = new Float32Array(VENTANA);
        c.set(a.subarray(this.pos));
        c.set(a.subarray(0, this.pos), VENTANA - this.pos);
        return c;
      });
      this.port.postMessage({ tipo: "datos", canales }, canales.map((c) => c.buffer));
    }
    return true;
  }
}

registerProcessor("onda", ProcesadorOnda);
