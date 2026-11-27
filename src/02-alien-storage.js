/* ============ 2. PERSISTÊNCIA (por origem; localStorage com try/catch) ============ */
const KEY = C.storageKey + ':' + location.host;
const load = () => { try { return C.persist ? localStorage.getItem(KEY) : null; } catch (_) { return null; } };
const save = t => { try { if (C.persist) localStorage.setItem(KEY, t); } catch (_) {} };
