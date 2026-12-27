// The browser hands its functions only to JavaScript, so this file passes them on to eternal.wasm: call a function, read or set a
// value, listen to an event. What is called and why is decided in Blood, in page/. The same file runs the program on other cores.
const here = globalThis.document?.currentScript.src
const things = [null, globalThis], free = [], ears = [], names = {}
let exports, all, given = []

const memory = (Kind, at, n) => new Kind(exports.memory.buffer, at >>> 0, n)
const text = (at, n) => new TextDecoder().decode(memory(Uint8Array, at, n))
// Names are part of the program and never move, so each one is read once.
const name = (at, n) => names[at * 64 + n] ??= text(at, n)
const take = () => given.splice(0)
const drop = id => { things[id] = null; free.push(id) }
function keep(thing) {
  if (thing == null) return 0
  const id = free.pop() ?? things.length
  things[id] = thing
  return id
}
// Things have no number, and what is missing is not a number either.
const number = x => x == null || typeof x === 'object' || typeof x === 'function' ? NaN : +x
// An error of the browser must not end the program: it gets an empty answer.
function careful(job, otherwise) {
  try { return job() } catch (error) {
    given = []
    console.warn(error)
    return otherwise
  }
}
const hear = id => ears[id] ??= event => {
  const thing = keep(event)
  exports.eternal_hear(id, thing, ...all)
  if (thing) drop(thing)
}

const env = {
  // Arguments for the next call
  web_numbers: (at, n) => { given.push(...memory(Float64Array, at, n)) },
  web_each: (at, n) => { given.push(...memory(Uint32Array, at, n)) },
  web_flag: x => { given.push(!!x) },
  web_text: (at, n) => { given.push(text(at, n)) },
  web_thing: id => { given.push(things[id]) },
  web_floats: (at, n, copy) => { const x = memory(Float32Array, at, n); given.push(copy ? x.slice() : x) },
  web_bytes: (at, n, copy) => { const x = memory(Uint8Array, at, n); given.push(copy ? x.slice() : x) },
  web_ints: (at, n) => { given.push(memory(Uint32Array, at, n)) },
  web_hear: id => { given.push(hear(id)) },
  web_call: (of, at, n) => careful(() => { things[of][name(at, n)](...take()) }),
  // These answer with a number
  web_count: (of, at, n) => careful(() => number(things[of][name(at, n)](...take())), NaN),
  web_get: (of, at, n) => careful(() => number(things[of][name(at, n)]), NaN),
  // and these with a thing
  web_ask: (of, at, n) => careful(() => keep(things[of][name(at, n)](...take())), 0),
  web_look: (of, at, n) => careful(() => keep(things[of][name(at, n)]), 0),
  web_make: (of, at, n) => careful(() => keep(new things[of][name(at, n)](...take())), 0),
  web_set: (of, at, n) => careful(() => { things[of][name(at, n)] = take()[0] }),
  web_read: (of, at, n) => { memory(Uint8Array, at, n).set(things[of].subarray(0, n)) },
  web_drop: drop,
}

function start(module) {
  things[2] = module
  things[3] = here
  exports = new WebAssembly.Instance(module, { env }).exports
  exports.__wasm_call_ctors?.()
  // The page owns the memory of the program: a list of arrays, each with the size of its items.
  all = []
  for (let i = 0, size; (size = exports.eternal_size(i)); i++) {
    const n = exports.eternal_bytes(i), at = exports.blood_alloc(n, 16)
    memory(Uint8Array, at, n).fill(0)
    all.push(at, n / size)
  }
  exports.eternal_hear(here ? 0 : 1, 0, ...all)
}
if (here) WebAssembly.compileStreaming(fetch('eternal.wasm')).then(start).catch(() => { document.body.dataset.failed = 1 })
else onmessage = event => start(event.data)
