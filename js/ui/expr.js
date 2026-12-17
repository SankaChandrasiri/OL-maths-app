/* A small, safe reader for the formulas in Science lessons and practicals, so the app never runs
   text as code (no eval / new Function; the Content-Security-Policy forbids both).
   OL.expr(src, names) → function(...values). It understands numbers, the named variables,
   v.key (when "v" is a name), + − × ÷ ** %, comparisons, && || !, ( ), a ? b : c, and
   Math.PI, Math.E and the usual Math functions. Anything else throws when the formula is read. */
var OL = window.OL = window.OL || {};
(function () {
  const FN = { sin: Math.sin, cos: Math.cos, tan: Math.tan, asin: Math.asin, acos: Math.acos, atan: Math.atan, atan2: Math.atan2, sqrt: Math.sqrt, cbrt: Math.cbrt, exp: Math.exp, log: Math.log, log10: Math.log10,
    pow: Math.pow, abs: Math.abs, min: Math.min, max: Math.max, round: Math.round, floor: Math.floor, ceil: Math.ceil, sign: Math.sign, hypot: Math.hypot, trunc: Math.trunc };
  const CONST = { PI: Math.PI, E: Math.E, LN2: Math.LN2, LN10: Math.LN10, SQRT2: Math.SQRT2 };
  function lex(s) {
    const out = [], re = /\s*(?:(\d+\.?\d*(?:e[+-]?\d+)?|\.\d+(?:e[+-]?\d+)?)|([A-Za-z_$][\w$]*)|(\*\*|<=|>=|===|!==|==|!=|&&|\|\||[-+*/%(),.?:<>!\[\]]))/gy;
    let m, i = 0;
    while (i < s.length) {
      re.lastIndex = i; m = re.exec(s);
      if (!m) { if (/^\s*$/.test(s.slice(i))) break; throw new Error('bad formula: ' + s); }
      i = re.lastIndex;
      out.push(m[1] !== undefined ? { t: 'n', v: parseFloat(m[1]) } : m[2] !== undefined ? { t: 'id', v: m[2] } : { t: 'op', v: m[3] });
    }
    return out;
  }
  const BIN = { '||': 1, '&&': 2, '==': 3, '!=': 3, '===': 3, '!==': 3, '<': 4, '>': 4, '<=': 4, '>=': 4, '+': 5, '-': 5, '*': 6, '/': 6, '%': 6, '**': 8 };
  function compile(src, names) {
    const tk = lex(String(src).replace(/;\s*$/, '')); let p = 0;
    const peek = () => tk[p], take = v => { const t = tk[p]; if (!t || (v && t.v !== v)) throw new Error('bad formula: ' + src); p++; return t; };
    const isOp = v => tk[p] && tk[p].t === 'op' && tk[p].v === v;
    function primary() {
      const t = take();
      if (t.t === 'n') return () => t.v;
      if (t.t === 'op' && t.v === '(') { const e = expr(0); take(')'); return post(e); }
      if (t.t === 'op' && t.v === '[') { const items = []; if (!isOp(']')) { do { items.push(expr(0)); } while (isOp(',') && take(',')); } take(']'); return post(a => items.map(g => g(a))); }
      if (t.t === 'op' && (t.v === '-' || t.v === '+' || t.v === '!')) { const e = unary(); return t.v === '-' ? a => -e(a) : t.v === '!' ? a => !e(a) : a => +e(a); }
      if (t.t === 'id') {
        if (t.v === 'Math') { take('.'); const k = take().v;
          if (k in CONST) return () => CONST[k];
          if (!(k in FN)) throw new Error('bad formula: ' + src);
          take('('); const args = []; if (!isOp(')')) { do { args.push(expr(0)); } while (isOp(',') && take(',')); } take(')');
          const f = FN[k]; return post(a => f(...args.map(g => g(a)))); }
        if (t.v === 'true' || t.v === 'false') { const b = t.v === 'true'; return () => b; }
        const ix = names.indexOf(t.v); if (ix < 0) throw new Error('unknown name in formula: ' + t.v);
        if (isOp('.')) { take('.'); const k = take().v; return a => { const o = a[ix]; return o == null ? undefined : Object.prototype.hasOwnProperty.call(o, k) ? o[k] : undefined; }; }
        return a => a[ix];
      }
      throw new Error('bad formula: ' + src);
    }
    /* list[index] (a plain list of numbers only, read by whole-number position) */
    function post(e) { while (isOp('[')) { take('['); const ix = expr(0); take(']'); const base = e; e = a => { const L = base(a), k = Math.trunc(ix(a)); return Array.isArray(L) && k >= 0 && k < L.length ? L[k] : undefined; }; } return e; }
    function unary() { return primary(); }
    function expr(min) {
      let left = unary();
      for (;;) {
        const t = peek(); if (!t || t.t !== 'op') break;
        if (t.v === '?' && min <= 0) { take('?'); const a = expr(0); take(':'); const b = expr(0); const c = left; left = x => (c(x) ? a(x) : b(x)); continue; }
        const pr = BIN[t.v]; if (!pr || pr < min) break;
        take(); const right = expr(t.v === '**' ? pr : pr + 1), l = left, o = t.v;
        left = x => { const A = l(x), B = right(x); switch (o) {
          case '+': return A + B; case '-': return A - B; case '*': return A * B; case '/': return A / B; case '%': return A % B; case '**': return A ** B;
          case '<': return A < B; case '>': return A > B; case '<=': return A <= B; case '>=': return A >= B;
          case '==': case '===': return A === B; case '!=': case '!==': return A !== B; case '&&': return A && B; default: return A || B; } };
      }
      return left;
    }
    const body = expr(0); if (p !== tk.length) throw new Error('bad formula: ' + src);
    return (...args) => body(args);
  }
  const cache = new Map();
  OL.expr = (src, names) => { const k = names.join(',') + '|' + src; if (!cache.has(k)) cache.set(k, compile(src, names)); return cache.get(k); };
})();
