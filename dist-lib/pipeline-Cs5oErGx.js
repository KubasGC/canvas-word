import { a as $e } from "./index-DEq3oXQF.js";
import { c as Ct, g as Lr, a as hc, $ as dc, b as ja, r as Hf, d as Gf, i as Zf, e as Ua, s as pc } from "./measureHost-DanvPHwe.js";
import { _ as gc, f as nt } from "./__vite-browser-external-BYRIRx8p.js";
import { aa as za, ab as xc, ac as qa, ad as $a, T as yc, ae as Wa, af as mc, ag as bc, I as wc, v as vc, ap as Ha, aj as aa, ak as Ga, al as Za, ah as _c, aZ as Sc, J as Ec, am as Ac, ar as Pc, as as Tc, at as Rc, ai as Cc, au as Oc, aq as Fc, av as Ic, a as kc, aw as Bc, an as Or, aP as Xf, ao as Mc, q as Lc, s as Dc, a9 as Nc, k as jc, t as Uc, a$ as Vf, p as zc, l as qc, H as $c, o as Wc, C as Hc } from "./paintStyle-BQ5I26jn.js";
import { r as Gc } from "./shapeGeometry-CaTxNWBH.js";
import { g as Kf } from "./blockRegistry-CGgu7-f7.js";
import { a as Zc, z as Xc } from "./browser-ODPzT3Lm.js";
import { h as Fr, a as Je, o as Dr, r as Nr, b as Vc, c as Kc, s as xa, d as Yf, p as Yc, P as Jc, e as ot, T as Jf, f as Xt, g as Qc, S as eu, i as Qf, j as tu, t as ru } from "./styleProps-B-6QhbXe.js";
import { E as nu } from "./equationLayout-CVRW6qSo.js";
import { e as T, X as _t, a as el, W as Ht, t as tl } from "./xmlWrite-LLOo-d4g.js";
import { a as iu } from "./stylesheet-DbPFofiY.js";
import { createLayoutEngine as au } from "./engine-Bc1NToOb.js";
import { p as ou } from "./recalcToc-Bc_RamWm.js";
var yr = { exports: {} }, Xa;
function ya() {
  if (Xa) return yr.exports;
  Xa = 1;
  var e = typeof Reflect == "object" ? Reflect : null, t = e && typeof e.apply == "function" ? e.apply : function(F, N, S) {
    return Function.prototype.apply.call(F, N, S);
  }, n;
  e && typeof e.ownKeys == "function" ? n = e.ownKeys : Object.getOwnPropertySymbols ? n = function(F) {
    return Object.getOwnPropertyNames(F).concat(Object.getOwnPropertySymbols(F));
  } : n = function(F) {
    return Object.getOwnPropertyNames(F);
  };
  function r(E) {
    console && console.warn && console.warn(E);
  }
  var i = Number.isNaN || function(F) {
    return F !== F;
  };
  function a() {
    a.init.call(this);
  }
  yr.exports = a, yr.exports.once = w, a.EventEmitter = a, a.prototype._events = void 0, a.prototype._eventsCount = 0, a.prototype._maxListeners = void 0;
  var o = 10;
  function s(E) {
    if (typeof E != "function")
      throw new TypeError('The "listener" argument must be of type Function. Received type ' + typeof E);
  }
  Object.defineProperty(a, "defaultMaxListeners", {
    enumerable: !0,
    get: function() {
      return o;
    },
    set: function(E) {
      if (typeof E != "number" || E < 0 || i(E))
        throw new RangeError('The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received ' + E + ".");
      o = E;
    }
  }), a.init = function() {
    (this._events === void 0 || this._events === Object.getPrototypeOf(this)._events) && (this._events = /* @__PURE__ */ Object.create(null), this._eventsCount = 0), this._maxListeners = this._maxListeners || void 0;
  }, a.prototype.setMaxListeners = function(F) {
    if (typeof F != "number" || F < 0 || i(F))
      throw new RangeError('The value of "n" is out of range. It must be a non-negative number. Received ' + F + ".");
    return this._maxListeners = F, this;
  };
  function f(E) {
    return E._maxListeners === void 0 ? a.defaultMaxListeners : E._maxListeners;
  }
  a.prototype.getMaxListeners = function() {
    return f(this);
  }, a.prototype.emit = function(F) {
    for (var N = [], S = 1; S < arguments.length; S++) N.push(arguments[S]);
    var $ = F === "error", H = this._events;
    if (H !== void 0)
      $ = $ && H.error === void 0;
    else if (!$)
      return !1;
    if ($) {
      var ie;
      if (N.length > 0 && (ie = N[0]), ie instanceof Error)
        throw ie;
      var be = new Error("Unhandled error." + (ie ? " (" + ie.message + ")" : ""));
      throw be.context = ie, be;
    }
    var l = H[F];
    if (l === void 0)
      return !1;
    if (typeof l == "function")
      t(l, this, N);
    else
      for (var _ = l.length, j = P(l, _), S = 0; S < _; ++S)
        t(j[S], this, N);
    return !0;
  };
  function h(E, F, N, S) {
    var $, H, ie;
    if (s(N), H = E._events, H === void 0 ? (H = E._events = /* @__PURE__ */ Object.create(null), E._eventsCount = 0) : (H.newListener !== void 0 && (E.emit(
      "newListener",
      F,
      N.listener ? N.listener : N
    ), H = E._events), ie = H[F]), ie === void 0)
      ie = H[F] = N, ++E._eventsCount;
    else if (typeof ie == "function" ? ie = H[F] = S ? [N, ie] : [ie, N] : S ? ie.unshift(N) : ie.push(N), $ = f(E), $ > 0 && ie.length > $ && !ie.warned) {
      ie.warned = !0;
      var be = new Error("Possible EventEmitter memory leak detected. " + ie.length + " " + String(F) + " listeners added. Use emitter.setMaxListeners() to increase limit");
      be.name = "MaxListenersExceededWarning", be.emitter = E, be.type = F, be.count = ie.length, r(be);
    }
    return E;
  }
  a.prototype.addListener = function(F, N) {
    return h(this, F, N, !1);
  }, a.prototype.on = a.prototype.addListener, a.prototype.prependListener = function(F, N) {
    return h(this, F, N, !0);
  };
  function p() {
    if (!this.fired)
      return this.target.removeListener(this.type, this.wrapFn), this.fired = !0, arguments.length === 0 ? this.listener.call(this.target) : this.listener.apply(this.target, arguments);
  }
  function d(E, F, N) {
    var S = { fired: !1, wrapFn: void 0, target: E, type: F, listener: N }, $ = p.bind(S);
    return $.listener = N, S.wrapFn = $, $;
  }
  a.prototype.once = function(F, N) {
    return s(N), this.on(F, d(this, F, N)), this;
  }, a.prototype.prependOnceListener = function(F, N) {
    return s(N), this.prependListener(F, d(this, F, N)), this;
  }, a.prototype.removeListener = function(F, N) {
    var S, $, H, ie, be;
    if (s(N), $ = this._events, $ === void 0)
      return this;
    if (S = $[F], S === void 0)
      return this;
    if (S === N || S.listener === N)
      --this._eventsCount === 0 ? this._events = /* @__PURE__ */ Object.create(null) : (delete $[F], $.removeListener && this.emit("removeListener", F, S.listener || N));
    else if (typeof S != "function") {
      for (H = -1, ie = S.length - 1; ie >= 0; ie--)
        if (S[ie] === N || S[ie].listener === N) {
          be = S[ie].listener, H = ie;
          break;
        }
      if (H < 0)
        return this;
      H === 0 ? S.shift() : q(S, H), S.length === 1 && ($[F] = S[0]), $.removeListener !== void 0 && this.emit("removeListener", F, be || N);
    }
    return this;
  }, a.prototype.off = a.prototype.removeListener, a.prototype.removeAllListeners = function(F) {
    var N, S, $;
    if (S = this._events, S === void 0)
      return this;
    if (S.removeListener === void 0)
      return arguments.length === 0 ? (this._events = /* @__PURE__ */ Object.create(null), this._eventsCount = 0) : S[F] !== void 0 && (--this._eventsCount === 0 ? this._events = /* @__PURE__ */ Object.create(null) : delete S[F]), this;
    if (arguments.length === 0) {
      var H = Object.keys(S), ie;
      for ($ = 0; $ < H.length; ++$)
        ie = H[$], ie !== "removeListener" && this.removeAllListeners(ie);
      return this.removeAllListeners("removeListener"), this._events = /* @__PURE__ */ Object.create(null), this._eventsCount = 0, this;
    }
    if (N = S[F], typeof N == "function")
      this.removeListener(F, N);
    else if (N !== void 0)
      for ($ = N.length - 1; $ >= 0; $--)
        this.removeListener(F, N[$]);
    return this;
  };
  function b(E, F, N) {
    var S = E._events;
    if (S === void 0)
      return [];
    var $ = S[F];
    return $ === void 0 ? [] : typeof $ == "function" ? N ? [$.listener || $] : [$] : N ? D($) : P($, $.length);
  }
  a.prototype.listeners = function(F) {
    return b(this, F, !0);
  }, a.prototype.rawListeners = function(F) {
    return b(this, F, !1);
  }, a.listenerCount = function(E, F) {
    return typeof E.listenerCount == "function" ? E.listenerCount(F) : L.call(E, F);
  }, a.prototype.listenerCount = L;
  function L(E) {
    var F = this._events;
    if (F !== void 0) {
      var N = F[E];
      if (typeof N == "function")
        return 1;
      if (N !== void 0)
        return N.length;
    }
    return 0;
  }
  a.prototype.eventNames = function() {
    return this._eventsCount > 0 ? n(this._events) : [];
  };
  function P(E, F) {
    for (var N = new Array(F), S = 0; S < F; ++S)
      N[S] = E[S];
    return N;
  }
  function q(E, F) {
    for (; F + 1 < E.length; F++)
      E[F] = E[F + 1];
    E.pop();
  }
  function D(E) {
    for (var F = new Array(E.length), N = 0; N < F.length; ++N)
      F[N] = E[N].listener || E[N];
    return F;
  }
  function w(E, F) {
    return new Promise(function(N, S) {
      function $(ie) {
        E.removeListener(F, H), S(ie);
      }
      function H() {
        typeof E.removeListener == "function" && E.removeListener("error", $), N([].slice.call(arguments));
      }
      y(E, F, H, { once: !0 }), F !== "error" && x(E, $, { once: !0 });
    });
  }
  function x(E, F, N) {
    typeof E.on == "function" && y(E, "error", F, N);
  }
  function y(E, F, N, S) {
    if (typeof E.on == "function")
      S.once ? E.once(F, N) : E.on(F, N);
    else if (typeof E.addEventListener == "function")
      E.addEventListener(F, function $(H) {
        S.once && E.removeEventListener(F, $), N(H);
      });
    else
      throw new TypeError('The "emitter" argument must be of type EventEmitter. Received type ' + typeof E);
  }
  return yr.exports;
}
var mr = { exports: {} }, Va;
function Gt() {
  return Va || (Va = 1, typeof Object.create == "function" ? mr.exports = function(t, n) {
    n && (t.super_ = n, t.prototype = Object.create(n.prototype, {
      constructor: {
        value: t,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }
    }));
  } : mr.exports = function(t, n) {
    if (n) {
      t.super_ = n;
      var r = function() {
      };
      r.prototype = n.prototype, t.prototype = new r(), t.prototype.constructor = t;
    }
  }), mr.exports;
}
function su(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var rl = { exports: {} }, rt = rl.exports = {}, yt, mt;
function oa() {
  throw new Error("setTimeout has not been defined");
}
function sa() {
  throw new Error("clearTimeout has not been defined");
}
(function() {
  try {
    typeof setTimeout == "function" ? yt = setTimeout : yt = oa;
  } catch {
    yt = oa;
  }
  try {
    typeof clearTimeout == "function" ? mt = clearTimeout : mt = sa;
  } catch {
    mt = sa;
  }
})();
function nl(e) {
  if (yt === setTimeout)
    return setTimeout(e, 0);
  if ((yt === oa || !yt) && setTimeout)
    return yt = setTimeout, setTimeout(e, 0);
  try {
    return yt(e, 0);
  } catch {
    try {
      return yt.call(null, e, 0);
    } catch {
      return yt.call(this, e, 0);
    }
  }
}
function fu(e) {
  if (mt === clearTimeout)
    return clearTimeout(e);
  if ((mt === sa || !mt) && clearTimeout)
    return mt = clearTimeout, clearTimeout(e);
  try {
    return mt(e);
  } catch {
    try {
      return mt.call(null, e);
    } catch {
      return mt.call(this, e);
    }
  }
}
var Tt = [], tr = !1, zt, Sr = -1;
function lu() {
  !tr || !zt || (tr = !1, zt.length ? Tt = zt.concat(Tt) : Sr = -1, Tt.length && il());
}
function il() {
  if (!tr) {
    var e = nl(lu);
    tr = !0;
    for (var t = Tt.length; t; ) {
      for (zt = Tt, Tt = []; ++Sr < t; )
        zt && zt[Sr].run();
      Sr = -1, t = Tt.length;
    }
    zt = null, tr = !1, fu(e);
  }
}
rt.nextTick = function(e) {
  var t = new Array(arguments.length - 1);
  if (arguments.length > 1)
    for (var n = 1; n < arguments.length; n++)
      t[n - 1] = arguments[n];
  Tt.push(new al(e, t)), Tt.length === 1 && !tr && nl(il);
};
function al(e, t) {
  this.fun = e, this.array = t;
}
al.prototype.run = function() {
  this.fun.apply(null, this.array);
};
rt.title = "browser";
rt.browser = !0;
rt.env = {};
rt.argv = [];
rt.version = "";
rt.versions = {};
function Ot() {
}
rt.on = Ot;
rt.addListener = Ot;
rt.once = Ot;
rt.off = Ot;
rt.removeListener = Ot;
rt.removeAllListeners = Ot;
rt.emit = Ot;
rt.prependListener = Ot;
rt.prependOnceListener = Ot;
rt.listeners = function(e) {
  return [];
};
rt.binding = function(e) {
  throw new Error("process.binding is not supported");
};
rt.cwd = function() {
  return "/";
};
rt.chdir = function(e) {
  throw new Error("process.chdir is not supported");
};
rt.umask = function() {
  return 0;
};
var cu = rl.exports;
const Ne = /* @__PURE__ */ su(cu);
var Kr, Ka;
function ol() {
  return Ka || (Ka = 1, Kr = ya().EventEmitter), Kr;
}
var Yr = {}, Ya;
function $t() {
  return Ya || (Ya = 1, (function(e) {
    Object.defineProperties(e, { __esModule: { value: !0 }, [Symbol.toStringTag]: { value: "Module" } });
    var t = {}, n = {};
    n.byteLength = p, n.toByteArray = b, n.fromByteArray = q;
    for (var r = [], i = [], a = typeof Uint8Array < "u" ? Uint8Array : Array, o = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", s = 0, f = o.length; s < f; ++s)
      r[s] = o[s], i[o.charCodeAt(s)] = s;
    i[45] = 62, i[95] = 63;
    function h(x) {
      var y = x.length;
      if (y % 4 > 0)
        throw new Error("Invalid string. Length must be a multiple of 4");
      var E = x.indexOf("=");
      E === -1 && (E = y);
      var F = E === y ? 0 : 4 - E % 4;
      return [E, F];
    }
    function p(x) {
      var y = h(x), E = y[0], F = y[1];
      return (E + F) * 3 / 4 - F;
    }
    function d(x, y, E) {
      return (y + E) * 3 / 4 - E;
    }
    function b(x) {
      var y, E = h(x), F = E[0], N = E[1], S = new a(d(x, F, N)), $ = 0, H = N > 0 ? F - 4 : F, ie;
      for (ie = 0; ie < H; ie += 4)
        y = i[x.charCodeAt(ie)] << 18 | i[x.charCodeAt(ie + 1)] << 12 | i[x.charCodeAt(ie + 2)] << 6 | i[x.charCodeAt(ie + 3)], S[$++] = y >> 16 & 255, S[$++] = y >> 8 & 255, S[$++] = y & 255;
      return N === 2 && (y = i[x.charCodeAt(ie)] << 2 | i[x.charCodeAt(ie + 1)] >> 4, S[$++] = y & 255), N === 1 && (y = i[x.charCodeAt(ie)] << 10 | i[x.charCodeAt(ie + 1)] << 4 | i[x.charCodeAt(ie + 2)] >> 2, S[$++] = y >> 8 & 255, S[$++] = y & 255), S;
    }
    function L(x) {
      return r[x >> 18 & 63] + r[x >> 12 & 63] + r[x >> 6 & 63] + r[x & 63];
    }
    function P(x, y, E) {
      for (var F, N = [], S = y; S < E; S += 3)
        F = (x[S] << 16 & 16711680) + (x[S + 1] << 8 & 65280) + (x[S + 2] & 255), N.push(L(F));
      return N.join("");
    }
    function q(x) {
      for (var y, E = x.length, F = E % 3, N = [], S = 16383, $ = 0, H = E - F; $ < H; $ += S)
        N.push(P(x, $, $ + S > H ? H : $ + S));
      return F === 1 ? (y = x[E - 1], N.push(
        r[y >> 2] + r[y << 4 & 63] + "=="
      )) : F === 2 && (y = (x[E - 2] << 8) + x[E - 1], N.push(
        r[y >> 10] + r[y >> 4 & 63] + r[y << 2 & 63] + "="
      )), N.join("");
    }
    var D = {};
    /*! ieee754. BSD-3-Clause License. Feross Aboukhadijeh <https://feross.org/opensource> */
    D.read = function(x, y, E, F, N) {
      var S, $, H = N * 8 - F - 1, ie = (1 << H) - 1, be = ie >> 1, l = -7, _ = E ? N - 1 : 0, j = E ? -1 : 1, M = x[y + _];
      for (_ += j, S = M & (1 << -l) - 1, M >>= -l, l += H; l > 0; S = S * 256 + x[y + _], _ += j, l -= 8)
        ;
      for ($ = S & (1 << -l) - 1, S >>= -l, l += F; l > 0; $ = $ * 256 + x[y + _], _ += j, l -= 8)
        ;
      if (S === 0)
        S = 1 - be;
      else {
        if (S === ie)
          return $ ? NaN : (M ? -1 : 1) * (1 / 0);
        $ = $ + Math.pow(2, F), S = S - be;
      }
      return (M ? -1 : 1) * $ * Math.pow(2, S - F);
    }, D.write = function(x, y, E, F, N, S) {
      var $, H, ie, be = S * 8 - N - 1, l = (1 << be) - 1, _ = l >> 1, j = N === 23 ? Math.pow(2, -24) - Math.pow(2, -77) : 0, M = F ? 0 : S - 1, ce = F ? 1 : -1, re = y < 0 || y === 0 && 1 / y < 0 ? 1 : 0;
      for (y = Math.abs(y), isNaN(y) || y === 1 / 0 ? (H = isNaN(y) ? 1 : 0, $ = l) : ($ = Math.floor(Math.log(y) / Math.LN2), y * (ie = Math.pow(2, -$)) < 1 && ($--, ie *= 2), $ + _ >= 1 ? y += j / ie : y += j * Math.pow(2, 1 - _), y * ie >= 2 && ($++, ie /= 2), $ + _ >= l ? (H = 0, $ = l) : $ + _ >= 1 ? (H = (y * ie - 1) * Math.pow(2, N), $ = $ + _) : (H = y * Math.pow(2, _ - 1) * Math.pow(2, N), $ = 0)); N >= 8; x[E + M] = H & 255, M += ce, H /= 256, N -= 8)
        ;
      for ($ = $ << N | H, be += N; be > 0; x[E + M] = $ & 255, M += ce, $ /= 256, be -= 8)
        ;
      x[E + M - ce] |= re * 128;
    };
    /*!
     * The buffer module from node.js, for the browser.
     *
     * @author   Feross Aboukhadijeh <https://feross.org>
     * @license  MIT
     */
    (function(x) {
      const y = n, E = D, F = typeof Symbol == "function" && typeof Symbol.for == "function" ? Symbol.for("nodejs.util.inspect.custom") : null;
      x.Buffer = l, x.SlowBuffer = Q, x.INSPECT_MAX_BYTES = 50;
      const N = 2147483647;
      x.kMaxLength = N;
      const { Uint8Array: S, ArrayBuffer: $, SharedArrayBuffer: H } = globalThis;
      l.TYPED_ARRAY_SUPPORT = ie(), !l.TYPED_ARRAY_SUPPORT && typeof console < "u" && typeof console.error == "function" && console.error(
        "This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support."
      );
      function ie() {
        try {
          const v = new S(1), c = { foo: function() {
            return 42;
          } };
          return Object.setPrototypeOf(c, S.prototype), Object.setPrototypeOf(v, c), v.foo() === 42;
        } catch {
          return !1;
        }
      }
      Object.defineProperty(l.prototype, "parent", {
        enumerable: !0,
        get: function() {
          if (l.isBuffer(this))
            return this.buffer;
        }
      }), Object.defineProperty(l.prototype, "offset", {
        enumerable: !0,
        get: function() {
          if (l.isBuffer(this))
            return this.byteOffset;
        }
      });
      function be(v) {
        if (v > N)
          throw new RangeError('The value "' + v + '" is invalid for option "size"');
        const c = new S(v);
        return Object.setPrototypeOf(c, l.prototype), c;
      }
      function l(v, c, g) {
        if (typeof v == "number") {
          if (typeof c == "string")
            throw new TypeError(
              'The "string" argument must be of type string. Received type number'
            );
          return ce(v);
        }
        return _(v, c, g);
      }
      l.poolSize = 8192;
      function _(v, c, g) {
        if (typeof v == "string")
          return re(v, c);
        if ($.isView(v))
          return J(v);
        if (v == null)
          throw new TypeError(
            "The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof v
          );
        if (C(v, $) || v && C(v.buffer, $) || typeof H < "u" && (C(v, H) || v && C(v.buffer, H)))
          return ue(v, c, g);
        if (typeof v == "number")
          throw new TypeError(
            'The "value" argument must not be of type number. Received type number'
          );
        const U = v.valueOf && v.valueOf();
        if (U != null && U !== v)
          return l.from(U, c, g);
        const V = Se(v);
        if (V) return V;
        if (typeof Symbol < "u" && Symbol.toPrimitive != null && typeof v[Symbol.toPrimitive] == "function")
          return l.from(v[Symbol.toPrimitive]("string"), c, g);
        throw new TypeError(
          "The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof v
        );
      }
      l.from = function(v, c, g) {
        return _(v, c, g);
      }, Object.setPrototypeOf(l.prototype, S.prototype), Object.setPrototypeOf(l, S);
      function j(v) {
        if (typeof v != "number")
          throw new TypeError('"size" argument must be of type number');
        if (v < 0)
          throw new RangeError('The value "' + v + '" is invalid for option "size"');
      }
      function M(v, c, g) {
        return j(v), v <= 0 ? be(v) : c !== void 0 ? typeof g == "string" ? be(v).fill(c, g) : be(v).fill(c) : be(v);
      }
      l.alloc = function(v, c, g) {
        return M(v, c, g);
      };
      function ce(v) {
        return j(v), be(v < 0 ? 0 : X(v) | 0);
      }
      l.allocUnsafe = function(v) {
        return ce(v);
      }, l.allocUnsafeSlow = function(v) {
        return ce(v);
      };
      function re(v, c) {
        if ((typeof c != "string" || c === "") && (c = "utf8"), !l.isEncoding(c))
          throw new TypeError("Unknown encoding: " + c);
        const g = G(v, c) | 0;
        let U = be(g);
        const V = U.write(v, c);
        return V !== g && (U = U.slice(0, V)), U;
      }
      function ae(v) {
        const c = v.length < 0 ? 0 : X(v.length) | 0, g = be(c);
        for (let U = 0; U < c; U += 1)
          g[U] = v[U] & 255;
        return g;
      }
      function J(v) {
        if (C(v, S)) {
          const c = new S(v);
          return ue(c.buffer, c.byteOffset, c.byteLength);
        }
        return ae(v);
      }
      function ue(v, c, g) {
        if (c < 0 || v.byteLength < c)
          throw new RangeError('"offset" is outside of buffer bounds');
        if (v.byteLength < c + (g || 0))
          throw new RangeError('"length" is outside of buffer bounds');
        let U;
        return c === void 0 && g === void 0 ? U = new S(v) : g === void 0 ? U = new S(v, c) : U = new S(v, c, g), Object.setPrototypeOf(U, l.prototype), U;
      }
      function Se(v) {
        if (l.isBuffer(v)) {
          const c = X(v.length) | 0, g = be(c);
          return g.length === 0 || v.copy(g, 0, 0, c), g;
        }
        if (v.length !== void 0)
          return typeof v.length != "number" || Y(v.length) ? be(0) : ae(v);
        if (v.type === "Buffer" && Array.isArray(v.data))
          return ae(v.data);
      }
      function X(v) {
        if (v >= N)
          throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x" + N.toString(16) + " bytes");
        return v | 0;
      }
      function Q(v) {
        return +v != v && (v = 0), l.alloc(+v);
      }
      l.isBuffer = function(c) {
        return c != null && c._isBuffer === !0 && c !== l.prototype;
      }, l.compare = function(c, g) {
        if (C(c, S) && (c = l.from(c, c.offset, c.byteLength)), C(g, S) && (g = l.from(g, g.offset, g.byteLength)), !l.isBuffer(c) || !l.isBuffer(g))
          throw new TypeError(
            'The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array'
          );
        if (c === g) return 0;
        let U = c.length, V = g.length;
        for (let se = 0, me = Math.min(U, V); se < me; ++se)
          if (c[se] !== g[se]) {
            U = c[se], V = g[se];
            break;
          }
        return U < V ? -1 : V < U ? 1 : 0;
      }, l.isEncoding = function(c) {
        switch (String(c).toLowerCase()) {
          case "hex":
          case "utf8":
          case "utf-8":
          case "ascii":
          case "latin1":
          case "binary":
          case "base64":
          case "ucs2":
          case "ucs-2":
          case "utf16le":
          case "utf-16le":
            return !0;
          default:
            return !1;
        }
      }, l.concat = function(c, g) {
        if (!Array.isArray(c))
          throw new TypeError('"list" argument must be an Array of Buffers');
        if (c.length === 0)
          return l.alloc(0);
        let U;
        if (g === void 0)
          for (g = 0, U = 0; U < c.length; ++U)
            g += c[U].length;
        const V = l.allocUnsafe(g);
        let se = 0;
        for (U = 0; U < c.length; ++U) {
          let me = c[U];
          if (C(me, S))
            se + me.length > V.length ? (l.isBuffer(me) || (me = l.from(me)), me.copy(V, se)) : S.prototype.set.call(
              V,
              me,
              se
            );
          else if (l.isBuffer(me))
            me.copy(V, se);
          else
            throw new TypeError('"list" argument must be an Array of Buffers');
          se += me.length;
        }
        return V;
      };
      function G(v, c) {
        if (l.isBuffer(v))
          return v.length;
        if ($.isView(v) || C(v, $))
          return v.byteLength;
        if (typeof v != "string")
          throw new TypeError(
            'The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type ' + typeof v
          );
        const g = v.length, U = arguments.length > 2 && arguments[2] === !0;
        if (!U && g === 0) return 0;
        let V = !1;
        for (; ; )
          switch (c) {
            case "ascii":
            case "latin1":
            case "binary":
              return g;
            case "utf8":
            case "utf-8":
              return we(v).length;
            case "ucs2":
            case "ucs-2":
            case "utf16le":
            case "utf-16le":
              return g * 2;
            case "hex":
              return g >>> 1;
            case "base64":
              return de(v).length;
            default:
              if (V)
                return U ? -1 : we(v).length;
              c = ("" + c).toLowerCase(), V = !0;
          }
      }
      l.byteLength = G;
      function K(v, c, g) {
        let U = !1;
        if ((c === void 0 || c < 0) && (c = 0), c > this.length || ((g === void 0 || g > this.length) && (g = this.length), g <= 0) || (g >>>= 0, c >>>= 0, g <= c))
          return "";
        for (v || (v = "utf8"); ; )
          switch (v) {
            case "hex":
              return Qe(this, c, g);
            case "utf8":
            case "utf-8":
              return Me(this, c, g);
            case "ascii":
              return Ie(this, c, g);
            case "latin1":
            case "binary":
              return ge(this, c, g);
            case "base64":
              return _e(this, c, g);
            case "ucs2":
            case "ucs-2":
            case "utf16le":
            case "utf-16le":
              return Ze(this, c, g);
            default:
              if (U) throw new TypeError("Unknown encoding: " + v);
              v = (v + "").toLowerCase(), U = !0;
          }
      }
      l.prototype._isBuffer = !0;
      function O(v, c, g) {
        const U = v[c];
        v[c] = v[g], v[g] = U;
      }
      l.prototype.swap16 = function() {
        const c = this.length;
        if (c % 2 !== 0)
          throw new RangeError("Buffer size must be a multiple of 16-bits");
        for (let g = 0; g < c; g += 2)
          O(this, g, g + 1);
        return this;
      }, l.prototype.swap32 = function() {
        const c = this.length;
        if (c % 4 !== 0)
          throw new RangeError("Buffer size must be a multiple of 32-bits");
        for (let g = 0; g < c; g += 4)
          O(this, g, g + 3), O(this, g + 1, g + 2);
        return this;
      }, l.prototype.swap64 = function() {
        const c = this.length;
        if (c % 8 !== 0)
          throw new RangeError("Buffer size must be a multiple of 64-bits");
        for (let g = 0; g < c; g += 8)
          O(this, g, g + 7), O(this, g + 1, g + 6), O(this, g + 2, g + 5), O(this, g + 3, g + 4);
        return this;
      }, l.prototype.toString = function() {
        const c = this.length;
        return c === 0 ? "" : arguments.length === 0 ? Me(this, 0, c) : K.apply(this, arguments);
      }, l.prototype.toLocaleString = l.prototype.toString, l.prototype.equals = function(c) {
        if (!l.isBuffer(c)) throw new TypeError("Argument must be a Buffer");
        return this === c ? !0 : l.compare(this, c) === 0;
      }, l.prototype.inspect = function() {
        let c = "";
        const g = x.INSPECT_MAX_BYTES;
        return c = this.toString("hex", 0, g).replace(/(.{2})/g, "$1 ").trim(), this.length > g && (c += " ... "), "<Buffer " + c + ">";
      }, F && (l.prototype[F] = l.prototype.inspect), l.prototype.compare = function(c, g, U, V, se) {
        if (C(c, S) && (c = l.from(c, c.offset, c.byteLength)), !l.isBuffer(c))
          throw new TypeError(
            'The "target" argument must be one of type Buffer or Uint8Array. Received type ' + typeof c
          );
        if (g === void 0 && (g = 0), U === void 0 && (U = c ? c.length : 0), V === void 0 && (V = 0), se === void 0 && (se = this.length), g < 0 || U > c.length || V < 0 || se > this.length)
          throw new RangeError("out of range index");
        if (V >= se && g >= U)
          return 0;
        if (V >= se)
          return -1;
        if (g >= U)
          return 1;
        if (g >>>= 0, U >>>= 0, V >>>= 0, se >>>= 0, this === c) return 0;
        let me = se - V, Ue = U - g;
        const Ye = Math.min(me, Ue), Ke = this.slice(V, se), qe = c.slice(g, U);
        for (let He = 0; He < Ye; ++He)
          if (Ke[He] !== qe[He]) {
            me = Ke[He], Ue = qe[He];
            break;
          }
        return me < Ue ? -1 : Ue < me ? 1 : 0;
      };
      function z(v, c, g, U, V) {
        if (v.length === 0) return -1;
        if (typeof g == "string" ? (U = g, g = 0) : g > 2147483647 ? g = 2147483647 : g < -2147483648 && (g = -2147483648), g = +g, Y(g) && (g = V ? 0 : v.length - 1), g < 0 && (g = v.length + g), g >= v.length) {
          if (V) return -1;
          g = v.length - 1;
        } else if (g < 0)
          if (V) g = 0;
          else return -1;
        if (typeof c == "string" && (c = l.from(c, U)), l.isBuffer(c))
          return c.length === 0 ? -1 : Z(v, c, g, U, V);
        if (typeof c == "number")
          return c = c & 255, typeof S.prototype.indexOf == "function" ? V ? S.prototype.indexOf.call(v, c, g) : S.prototype.lastIndexOf.call(v, c, g) : Z(v, [c], g, U, V);
        throw new TypeError("val must be string, number or Buffer");
      }
      function Z(v, c, g, U, V) {
        let se = 1, me = v.length, Ue = c.length;
        if (U !== void 0 && (U = String(U).toLowerCase(), U === "ucs2" || U === "ucs-2" || U === "utf16le" || U === "utf-16le")) {
          if (v.length < 2 || c.length < 2)
            return -1;
          se = 2, me /= 2, Ue /= 2, g /= 2;
        }
        function Ye(qe, He) {
          return se === 1 ? qe[He] : qe.readUInt16BE(He * se);
        }
        let Ke;
        if (V) {
          let qe = -1;
          for (Ke = g; Ke < me; Ke++)
            if (Ye(v, Ke) === Ye(c, qe === -1 ? 0 : Ke - qe)) {
              if (qe === -1 && (qe = Ke), Ke - qe + 1 === Ue) return qe * se;
            } else
              qe !== -1 && (Ke -= Ke - qe), qe = -1;
        } else
          for (g + Ue > me && (g = me - Ue), Ke = g; Ke >= 0; Ke--) {
            let qe = !0;
            for (let He = 0; He < Ue; He++)
              if (Ye(v, Ke + He) !== Ye(c, He)) {
                qe = !1;
                break;
              }
            if (qe) return Ke;
          }
        return -1;
      }
      l.prototype.includes = function(c, g, U) {
        return this.indexOf(c, g, U) !== -1;
      }, l.prototype.indexOf = function(c, g, U) {
        return z(this, c, g, U, !0);
      }, l.prototype.lastIndexOf = function(c, g, U) {
        return z(this, c, g, U, !1);
      };
      function ne(v, c, g, U) {
        g = Number(g) || 0;
        const V = v.length - g;
        U ? (U = Number(U), U > V && (U = V)) : U = V;
        const se = c.length;
        U > se / 2 && (U = se / 2);
        let me;
        for (me = 0; me < U; ++me) {
          const Ue = parseInt(c.substr(me * 2, 2), 16);
          if (Y(Ue)) return me;
          v[g + me] = Ue;
        }
        return me;
      }
      function fe(v, c, g, U) {
        return pe(we(c, v.length - g), v, g, U);
      }
      function k(v, c, g, U) {
        return pe(Le(c), v, g, U);
      }
      function B(v, c, g, U) {
        return pe(de(c), v, g, U);
      }
      function le(v, c, g, U) {
        return pe(u(c, v.length - g), v, g, U);
      }
      l.prototype.write = function(c, g, U, V) {
        if (g === void 0)
          V = "utf8", U = this.length, g = 0;
        else if (U === void 0 && typeof g == "string")
          V = g, U = this.length, g = 0;
        else if (isFinite(g))
          g = g >>> 0, isFinite(U) ? (U = U >>> 0, V === void 0 && (V = "utf8")) : (V = U, U = void 0);
        else
          throw new Error(
            "Buffer.write(string, encoding, offset[, length]) is no longer supported"
          );
        const se = this.length - g;
        if ((U === void 0 || U > se) && (U = se), c.length > 0 && (U < 0 || g < 0) || g > this.length)
          throw new RangeError("Attempt to write outside buffer bounds");
        V || (V = "utf8");
        let me = !1;
        for (; ; )
          switch (V) {
            case "hex":
              return ne(this, c, g, U);
            case "utf8":
            case "utf-8":
              return fe(this, c, g, U);
            case "ascii":
            case "latin1":
            case "binary":
              return k(this, c, g, U);
            case "base64":
              return B(this, c, g, U);
            case "ucs2":
            case "ucs-2":
            case "utf16le":
            case "utf-16le":
              return le(this, c, g, U);
            default:
              if (me) throw new TypeError("Unknown encoding: " + V);
              V = ("" + V).toLowerCase(), me = !0;
          }
      }, l.prototype.toJSON = function() {
        return {
          type: "Buffer",
          data: Array.prototype.slice.call(this._arr || this, 0)
        };
      };
      function _e(v, c, g) {
        return c === 0 && g === v.length ? y.fromByteArray(v) : y.fromByteArray(v.slice(c, g));
      }
      function Me(v, c, g) {
        g = Math.min(v.length, g);
        const U = [];
        let V = c;
        for (; V < g; ) {
          const se = v[V];
          let me = null, Ue = se > 239 ? 4 : se > 223 ? 3 : se > 191 ? 2 : 1;
          if (V + Ue <= g) {
            let Ye, Ke, qe, He;
            switch (Ue) {
              case 1:
                se < 128 && (me = se);
                break;
              case 2:
                Ye = v[V + 1], (Ye & 192) === 128 && (He = (se & 31) << 6 | Ye & 63, He > 127 && (me = He));
                break;
              case 3:
                Ye = v[V + 1], Ke = v[V + 2], (Ye & 192) === 128 && (Ke & 192) === 128 && (He = (se & 15) << 12 | (Ye & 63) << 6 | Ke & 63, He > 2047 && (He < 55296 || He > 57343) && (me = He));
                break;
              case 4:
                Ye = v[V + 1], Ke = v[V + 2], qe = v[V + 3], (Ye & 192) === 128 && (Ke & 192) === 128 && (qe & 192) === 128 && (He = (se & 15) << 18 | (Ye & 63) << 12 | (Ke & 63) << 6 | qe & 63, He > 65535 && He < 1114112 && (me = He));
            }
          }
          me === null ? (me = 65533, Ue = 1) : me > 65535 && (me -= 65536, U.push(me >>> 10 & 1023 | 55296), me = 56320 | me & 1023), U.push(me), V += Ue;
        }
        return Oe(U);
      }
      const Te = 4096;
      function Oe(v) {
        const c = v.length;
        if (c <= Te)
          return String.fromCharCode.apply(String, v);
        let g = "", U = 0;
        for (; U < c; )
          g += String.fromCharCode.apply(
            String,
            v.slice(U, U += Te)
          );
        return g;
      }
      function Ie(v, c, g) {
        let U = "";
        g = Math.min(v.length, g);
        for (let V = c; V < g; ++V)
          U += String.fromCharCode(v[V] & 127);
        return U;
      }
      function ge(v, c, g) {
        let U = "";
        g = Math.min(v.length, g);
        for (let V = c; V < g; ++V)
          U += String.fromCharCode(v[V]);
        return U;
      }
      function Qe(v, c, g) {
        const U = v.length;
        (!c || c < 0) && (c = 0), (!g || g < 0 || g > U) && (g = U);
        let V = "";
        for (let se = c; se < g; ++se)
          V += he[v[se]];
        return V;
      }
      function Ze(v, c, g) {
        const U = v.slice(c, g);
        let V = "";
        for (let se = 0; se < U.length - 1; se += 2)
          V += String.fromCharCode(U[se] + U[se + 1] * 256);
        return V;
      }
      l.prototype.slice = function(c, g) {
        const U = this.length;
        c = ~~c, g = g === void 0 ? U : ~~g, c < 0 ? (c += U, c < 0 && (c = 0)) : c > U && (c = U), g < 0 ? (g += U, g < 0 && (g = 0)) : g > U && (g = U), g < c && (g = c);
        const V = this.subarray(c, g);
        return Object.setPrototypeOf(V, l.prototype), V;
      };
      function ze(v, c, g) {
        if (v % 1 !== 0 || v < 0) throw new RangeError("offset is not uint");
        if (v + c > g) throw new RangeError("Trying to access beyond buffer length");
      }
      l.prototype.readUintLE = l.prototype.readUIntLE = function(c, g, U) {
        c = c >>> 0, g = g >>> 0, U || ze(c, g, this.length);
        let V = this[c], se = 1, me = 0;
        for (; ++me < g && (se *= 256); )
          V += this[c + me] * se;
        return V;
      }, l.prototype.readUintBE = l.prototype.readUIntBE = function(c, g, U) {
        c = c >>> 0, g = g >>> 0, U || ze(c, g, this.length);
        let V = this[c + --g], se = 1;
        for (; g > 0 && (se *= 256); )
          V += this[c + --g] * se;
        return V;
      }, l.prototype.readUint8 = l.prototype.readUInt8 = function(c, g) {
        return c = c >>> 0, g || ze(c, 1, this.length), this[c];
      }, l.prototype.readUint16LE = l.prototype.readUInt16LE = function(c, g) {
        return c = c >>> 0, g || ze(c, 2, this.length), this[c] | this[c + 1] << 8;
      }, l.prototype.readUint16BE = l.prototype.readUInt16BE = function(c, g) {
        return c = c >>> 0, g || ze(c, 2, this.length), this[c] << 8 | this[c + 1];
      }, l.prototype.readUint32LE = l.prototype.readUInt32LE = function(c, g) {
        return c = c >>> 0, g || ze(c, 4, this.length), (this[c] | this[c + 1] << 8 | this[c + 2] << 16) + this[c + 3] * 16777216;
      }, l.prototype.readUint32BE = l.prototype.readUInt32BE = function(c, g) {
        return c = c >>> 0, g || ze(c, 4, this.length), this[c] * 16777216 + (this[c + 1] << 16 | this[c + 2] << 8 | this[c + 3]);
      }, l.prototype.readBigUInt64LE = Fe(function(c) {
        c = c >>> 0, Ae(c, "offset");
        const g = this[c], U = this[c + 7];
        (g === void 0 || U === void 0) && ee(c, this.length - 8);
        const V = g + this[++c] * 2 ** 8 + this[++c] * 2 ** 16 + this[++c] * 2 ** 24, se = this[++c] + this[++c] * 2 ** 8 + this[++c] * 2 ** 16 + U * 2 ** 24;
        return BigInt(V) + (BigInt(se) << BigInt(32));
      }), l.prototype.readBigUInt64BE = Fe(function(c) {
        c = c >>> 0, Ae(c, "offset");
        const g = this[c], U = this[c + 7];
        (g === void 0 || U === void 0) && ee(c, this.length - 8);
        const V = g * 2 ** 24 + this[++c] * 2 ** 16 + this[++c] * 2 ** 8 + this[++c], se = this[++c] * 2 ** 24 + this[++c] * 2 ** 16 + this[++c] * 2 ** 8 + U;
        return (BigInt(V) << BigInt(32)) + BigInt(se);
      }), l.prototype.readIntLE = function(c, g, U) {
        c = c >>> 0, g = g >>> 0, U || ze(c, g, this.length);
        let V = this[c], se = 1, me = 0;
        for (; ++me < g && (se *= 256); )
          V += this[c + me] * se;
        return se *= 128, V >= se && (V -= Math.pow(2, 8 * g)), V;
      }, l.prototype.readIntBE = function(c, g, U) {
        c = c >>> 0, g = g >>> 0, U || ze(c, g, this.length);
        let V = g, se = 1, me = this[c + --V];
        for (; V > 0 && (se *= 256); )
          me += this[c + --V] * se;
        return se *= 128, me >= se && (me -= Math.pow(2, 8 * g)), me;
      }, l.prototype.readInt8 = function(c, g) {
        return c = c >>> 0, g || ze(c, 1, this.length), this[c] & 128 ? (255 - this[c] + 1) * -1 : this[c];
      }, l.prototype.readInt16LE = function(c, g) {
        c = c >>> 0, g || ze(c, 2, this.length);
        const U = this[c] | this[c + 1] << 8;
        return U & 32768 ? U | 4294901760 : U;
      }, l.prototype.readInt16BE = function(c, g) {
        c = c >>> 0, g || ze(c, 2, this.length);
        const U = this[c + 1] | this[c] << 8;
        return U & 32768 ? U | 4294901760 : U;
      }, l.prototype.readInt32LE = function(c, g) {
        return c = c >>> 0, g || ze(c, 4, this.length), this[c] | this[c + 1] << 8 | this[c + 2] << 16 | this[c + 3] << 24;
      }, l.prototype.readInt32BE = function(c, g) {
        return c = c >>> 0, g || ze(c, 4, this.length), this[c] << 24 | this[c + 1] << 16 | this[c + 2] << 8 | this[c + 3];
      }, l.prototype.readBigInt64LE = Fe(function(c) {
        c = c >>> 0, Ae(c, "offset");
        const g = this[c], U = this[c + 7];
        (g === void 0 || U === void 0) && ee(c, this.length - 8);
        const V = this[c + 4] + this[c + 5] * 2 ** 8 + this[c + 6] * 2 ** 16 + (U << 24);
        return (BigInt(V) << BigInt(32)) + BigInt(g + this[++c] * 2 ** 8 + this[++c] * 2 ** 16 + this[++c] * 2 ** 24);
      }), l.prototype.readBigInt64BE = Fe(function(c) {
        c = c >>> 0, Ae(c, "offset");
        const g = this[c], U = this[c + 7];
        (g === void 0 || U === void 0) && ee(c, this.length - 8);
        const V = (g << 24) + // Overflow
        this[++c] * 2 ** 16 + this[++c] * 2 ** 8 + this[++c];
        return (BigInt(V) << BigInt(32)) + BigInt(this[++c] * 2 ** 24 + this[++c] * 2 ** 16 + this[++c] * 2 ** 8 + U);
      }), l.prototype.readFloatLE = function(c, g) {
        return c = c >>> 0, g || ze(c, 4, this.length), E.read(this, c, !0, 23, 4);
      }, l.prototype.readFloatBE = function(c, g) {
        return c = c >>> 0, g || ze(c, 4, this.length), E.read(this, c, !1, 23, 4);
      }, l.prototype.readDoubleLE = function(c, g) {
        return c = c >>> 0, g || ze(c, 8, this.length), E.read(this, c, !0, 52, 8);
      }, l.prototype.readDoubleBE = function(c, g) {
        return c = c >>> 0, g || ze(c, 8, this.length), E.read(this, c, !1, 52, 8);
      };
      function We(v, c, g, U, V, se) {
        if (!l.isBuffer(v)) throw new TypeError('"buffer" argument must be a Buffer instance');
        if (c > V || c < se) throw new RangeError('"value" argument is out of bounds');
        if (g + U > v.length) throw new RangeError("Index out of range");
      }
      l.prototype.writeUintLE = l.prototype.writeUIntLE = function(c, g, U, V) {
        if (c = +c, g = g >>> 0, U = U >>> 0, !V) {
          const Ue = Math.pow(2, 8 * U) - 1;
          We(this, c, g, U, Ue, 0);
        }
        let se = 1, me = 0;
        for (this[g] = c & 255; ++me < U && (se *= 256); )
          this[g + me] = c / se & 255;
        return g + U;
      }, l.prototype.writeUintBE = l.prototype.writeUIntBE = function(c, g, U, V) {
        if (c = +c, g = g >>> 0, U = U >>> 0, !V) {
          const Ue = Math.pow(2, 8 * U) - 1;
          We(this, c, g, U, Ue, 0);
        }
        let se = U - 1, me = 1;
        for (this[g + se] = c & 255; --se >= 0 && (me *= 256); )
          this[g + se] = c / me & 255;
        return g + U;
      }, l.prototype.writeUint8 = l.prototype.writeUInt8 = function(c, g, U) {
        return c = +c, g = g >>> 0, U || We(this, c, g, 1, 255, 0), this[g] = c & 255, g + 1;
      }, l.prototype.writeUint16LE = l.prototype.writeUInt16LE = function(c, g, U) {
        return c = +c, g = g >>> 0, U || We(this, c, g, 2, 65535, 0), this[g] = c & 255, this[g + 1] = c >>> 8, g + 2;
      }, l.prototype.writeUint16BE = l.prototype.writeUInt16BE = function(c, g, U) {
        return c = +c, g = g >>> 0, U || We(this, c, g, 2, 65535, 0), this[g] = c >>> 8, this[g + 1] = c & 255, g + 2;
      }, l.prototype.writeUint32LE = l.prototype.writeUInt32LE = function(c, g, U) {
        return c = +c, g = g >>> 0, U || We(this, c, g, 4, 4294967295, 0), this[g + 3] = c >>> 24, this[g + 2] = c >>> 16, this[g + 1] = c >>> 8, this[g] = c & 255, g + 4;
      }, l.prototype.writeUint32BE = l.prototype.writeUInt32BE = function(c, g, U) {
        return c = +c, g = g >>> 0, U || We(this, c, g, 4, 4294967295, 0), this[g] = c >>> 24, this[g + 1] = c >>> 16, this[g + 2] = c >>> 8, this[g + 3] = c & 255, g + 4;
      };
      function te(v, c, g, U, V) {
        ve(c, U, V, v, g, 7);
        let se = Number(c & BigInt(4294967295));
        v[g++] = se, se = se >> 8, v[g++] = se, se = se >> 8, v[g++] = se, se = se >> 8, v[g++] = se;
        let me = Number(c >> BigInt(32) & BigInt(4294967295));
        return v[g++] = me, me = me >> 8, v[g++] = me, me = me >> 8, v[g++] = me, me = me >> 8, v[g++] = me, g;
      }
      function oe(v, c, g, U, V) {
        ve(c, U, V, v, g, 7);
        let se = Number(c & BigInt(4294967295));
        v[g + 7] = se, se = se >> 8, v[g + 6] = se, se = se >> 8, v[g + 5] = se, se = se >> 8, v[g + 4] = se;
        let me = Number(c >> BigInt(32) & BigInt(4294967295));
        return v[g + 3] = me, me = me >> 8, v[g + 2] = me, me = me >> 8, v[g + 1] = me, me = me >> 8, v[g] = me, g + 8;
      }
      l.prototype.writeBigUInt64LE = Fe(function(c, g = 0) {
        return te(this, c, g, BigInt(0), BigInt("0xffffffffffffffff"));
      }), l.prototype.writeBigUInt64BE = Fe(function(c, g = 0) {
        return oe(this, c, g, BigInt(0), BigInt("0xffffffffffffffff"));
      }), l.prototype.writeIntLE = function(c, g, U, V) {
        if (c = +c, g = g >>> 0, !V) {
          const Ye = Math.pow(2, 8 * U - 1);
          We(this, c, g, U, Ye - 1, -Ye);
        }
        let se = 0, me = 1, Ue = 0;
        for (this[g] = c & 255; ++se < U && (me *= 256); )
          c < 0 && Ue === 0 && this[g + se - 1] !== 0 && (Ue = 1), this[g + se] = (c / me >> 0) - Ue & 255;
        return g + U;
      }, l.prototype.writeIntBE = function(c, g, U, V) {
        if (c = +c, g = g >>> 0, !V) {
          const Ye = Math.pow(2, 8 * U - 1);
          We(this, c, g, U, Ye - 1, -Ye);
        }
        let se = U - 1, me = 1, Ue = 0;
        for (this[g + se] = c & 255; --se >= 0 && (me *= 256); )
          c < 0 && Ue === 0 && this[g + se + 1] !== 0 && (Ue = 1), this[g + se] = (c / me >> 0) - Ue & 255;
        return g + U;
      }, l.prototype.writeInt8 = function(c, g, U) {
        return c = +c, g = g >>> 0, U || We(this, c, g, 1, 127, -128), c < 0 && (c = 255 + c + 1), this[g] = c & 255, g + 1;
      }, l.prototype.writeInt16LE = function(c, g, U) {
        return c = +c, g = g >>> 0, U || We(this, c, g, 2, 32767, -32768), this[g] = c & 255, this[g + 1] = c >>> 8, g + 2;
      }, l.prototype.writeInt16BE = function(c, g, U) {
        return c = +c, g = g >>> 0, U || We(this, c, g, 2, 32767, -32768), this[g] = c >>> 8, this[g + 1] = c & 255, g + 2;
      }, l.prototype.writeInt32LE = function(c, g, U) {
        return c = +c, g = g >>> 0, U || We(this, c, g, 4, 2147483647, -2147483648), this[g] = c & 255, this[g + 1] = c >>> 8, this[g + 2] = c >>> 16, this[g + 3] = c >>> 24, g + 4;
      }, l.prototype.writeInt32BE = function(c, g, U) {
        return c = +c, g = g >>> 0, U || We(this, c, g, 4, 2147483647, -2147483648), c < 0 && (c = 4294967295 + c + 1), this[g] = c >>> 24, this[g + 1] = c >>> 16, this[g + 2] = c >>> 8, this[g + 3] = c & 255, g + 4;
      }, l.prototype.writeBigInt64LE = Fe(function(c, g = 0) {
        return te(this, c, g, -BigInt("0x8000000000000000"), BigInt("0x7fffffffffffffff"));
      }), l.prototype.writeBigInt64BE = Fe(function(c, g = 0) {
        return oe(this, c, g, -BigInt("0x8000000000000000"), BigInt("0x7fffffffffffffff"));
      });
      function Ee(v, c, g, U, V, se) {
        if (g + U > v.length) throw new RangeError("Index out of range");
        if (g < 0) throw new RangeError("Index out of range");
      }
      function Re(v, c, g, U, V) {
        return c = +c, g = g >>> 0, V || Ee(v, c, g, 4), E.write(v, c, g, U, 23, 4), g + 4;
      }
      l.prototype.writeFloatLE = function(c, g, U) {
        return Re(this, c, g, !0, U);
      }, l.prototype.writeFloatBE = function(c, g, U) {
        return Re(this, c, g, !1, U);
      };
      function Pe(v, c, g, U, V) {
        return c = +c, g = g >>> 0, V || Ee(v, c, g, 8), E.write(v, c, g, U, 52, 8), g + 8;
      }
      l.prototype.writeDoubleLE = function(c, g, U) {
        return Pe(this, c, g, !0, U);
      }, l.prototype.writeDoubleBE = function(c, g, U) {
        return Pe(this, c, g, !1, U);
      }, l.prototype.copy = function(c, g, U, V) {
        if (!l.isBuffer(c)) throw new TypeError("argument should be a Buffer");
        if (U || (U = 0), !V && V !== 0 && (V = this.length), g >= c.length && (g = c.length), g || (g = 0), V > 0 && V < U && (V = U), V === U || c.length === 0 || this.length === 0) return 0;
        if (g < 0)
          throw new RangeError("targetStart out of bounds");
        if (U < 0 || U >= this.length) throw new RangeError("Index out of range");
        if (V < 0) throw new RangeError("sourceEnd out of bounds");
        V > this.length && (V = this.length), c.length - g < V - U && (V = c.length - g + U);
        const se = V - U;
        return this === c && typeof S.prototype.copyWithin == "function" ? this.copyWithin(g, U, V) : S.prototype.set.call(
          c,
          this.subarray(U, V),
          g
        ), se;
      }, l.prototype.fill = function(c, g, U, V) {
        if (typeof c == "string") {
          if (typeof g == "string" ? (V = g, g = 0, U = this.length) : typeof U == "string" && (V = U, U = this.length), V !== void 0 && typeof V != "string")
            throw new TypeError("encoding must be a string");
          if (typeof V == "string" && !l.isEncoding(V))
            throw new TypeError("Unknown encoding: " + V);
          if (c.length === 1) {
            const me = c.charCodeAt(0);
            (V === "utf8" && me < 128 || V === "latin1") && (c = me);
          }
        } else typeof c == "number" ? c = c & 255 : typeof c == "boolean" && (c = Number(c));
        if (g < 0 || this.length < g || this.length < U)
          throw new RangeError("Out of range index");
        if (U <= g)
          return this;
        g = g >>> 0, U = U === void 0 ? this.length : U >>> 0, c || (c = 0);
        let se;
        if (typeof c == "number")
          for (se = g; se < U; ++se)
            this[se] = c;
        else {
          const me = l.isBuffer(c) ? c : l.from(c, V), Ue = me.length;
          if (Ue === 0)
            throw new TypeError('The value "' + c + '" is invalid for argument "value"');
          for (se = 0; se < U - g; ++se)
            this[se + g] = me[se % Ue];
        }
        return this;
      };
      const De = {};
      function je(v, c, g) {
        De[v] = class extends g {
          constructor() {
            super(), Object.defineProperty(this, "message", {
              value: c.apply(this, arguments),
              writable: !0,
              configurable: !0
            }), this.name = `${this.name} [${v}]`, this.stack, delete this.name;
          }
          get code() {
            return v;
          }
          set code(V) {
            Object.defineProperty(this, "code", {
              configurable: !0,
              enumerable: !0,
              value: V,
              writable: !0
            });
          }
          toString() {
            return `${this.name} [${v}]: ${this.message}`;
          }
        };
      }
      je(
        "ERR_BUFFER_OUT_OF_BOUNDS",
        function(v) {
          return v ? `${v} is outside of buffer bounds` : "Attempt to access memory outside buffer bounds";
        },
        RangeError
      ), je(
        "ERR_INVALID_ARG_TYPE",
        function(v, c) {
          return `The "${v}" argument must be of type number. Received type ${typeof c}`;
        },
        TypeError
      ), je(
        "ERR_OUT_OF_RANGE",
        function(v, c, g) {
          let U = `The value of "${v}" is out of range.`, V = g;
          return Number.isInteger(g) && Math.abs(g) > 2 ** 32 ? V = I(String(g)) : typeof g == "bigint" && (V = String(g), (g > BigInt(2) ** BigInt(32) || g < -(BigInt(2) ** BigInt(32))) && (V = I(V)), V += "n"), U += ` It must be ${c}. Received ${V}`, U;
        },
        RangeError
      );
      function I(v) {
        let c = "", g = v.length;
        const U = v[0] === "-" ? 1 : 0;
        for (; g >= U + 4; g -= 3)
          c = `_${v.slice(g - 3, g)}${c}`;
        return `${v.slice(0, g)}${c}`;
      }
      function xe(v, c, g) {
        Ae(c, "offset"), (v[c] === void 0 || v[c + g] === void 0) && ee(c, v.length - (g + 1));
      }
      function ve(v, c, g, U, V, se) {
        if (v > g || v < c) {
          const me = typeof c == "bigint" ? "n" : "";
          let Ue;
          throw c === 0 || c === BigInt(0) ? Ue = `>= 0${me} and < 2${me} ** ${(se + 1) * 8}${me}` : Ue = `>= -(2${me} ** ${(se + 1) * 8 - 1}${me}) and < 2 ** ${(se + 1) * 8 - 1}${me}`, new De.ERR_OUT_OF_RANGE("value", Ue, v);
        }
        xe(U, V, se);
      }
      function Ae(v, c) {
        if (typeof v != "number")
          throw new De.ERR_INVALID_ARG_TYPE(c, "number", v);
      }
      function ee(v, c, g) {
        throw Math.floor(v) !== v ? (Ae(v, g), new De.ERR_OUT_OF_RANGE("offset", "an integer", v)) : c < 0 ? new De.ERR_BUFFER_OUT_OF_BOUNDS() : new De.ERR_OUT_OF_RANGE(
          "offset",
          `>= 0 and <= ${c}`,
          v
        );
      }
      const ye = /[^+/0-9A-Za-z-_]/g;
      function A(v) {
        if (v = v.split("=")[0], v = v.trim().replace(ye, ""), v.length < 2) return "";
        for (; v.length % 4 !== 0; )
          v = v + "=";
        return v;
      }
      function we(v, c) {
        c = c || 1 / 0;
        let g;
        const U = v.length;
        let V = null;
        const se = [];
        for (let me = 0; me < U; ++me) {
          if (g = v.charCodeAt(me), g > 55295 && g < 57344) {
            if (!V) {
              if (g > 56319) {
                (c -= 3) > -1 && se.push(239, 191, 189);
                continue;
              } else if (me + 1 === U) {
                (c -= 3) > -1 && se.push(239, 191, 189);
                continue;
              }
              V = g;
              continue;
            }
            if (g < 56320) {
              (c -= 3) > -1 && se.push(239, 191, 189), V = g;
              continue;
            }
            g = (V - 55296 << 10 | g - 56320) + 65536;
          } else V && (c -= 3) > -1 && se.push(239, 191, 189);
          if (V = null, g < 128) {
            if ((c -= 1) < 0) break;
            se.push(g);
          } else if (g < 2048) {
            if ((c -= 2) < 0) break;
            se.push(
              g >> 6 | 192,
              g & 63 | 128
            );
          } else if (g < 65536) {
            if ((c -= 3) < 0) break;
            se.push(
              g >> 12 | 224,
              g >> 6 & 63 | 128,
              g & 63 | 128
            );
          } else if (g < 1114112) {
            if ((c -= 4) < 0) break;
            se.push(
              g >> 18 | 240,
              g >> 12 & 63 | 128,
              g >> 6 & 63 | 128,
              g & 63 | 128
            );
          } else
            throw new Error("Invalid code point");
        }
        return se;
      }
      function Le(v) {
        const c = [];
        for (let g = 0; g < v.length; ++g)
          c.push(v.charCodeAt(g) & 255);
        return c;
      }
      function u(v, c) {
        let g, U, V;
        const se = [];
        for (let me = 0; me < v.length && !((c -= 2) < 0); ++me)
          g = v.charCodeAt(me), U = g >> 8, V = g % 256, se.push(V), se.push(U);
        return se;
      }
      function de(v) {
        return y.toByteArray(A(v));
      }
      function pe(v, c, g, U) {
        let V;
        for (V = 0; V < U && !(V + g >= c.length || V >= v.length); ++V)
          c[V + g] = v[V];
        return V;
      }
      function C(v, c) {
        return v instanceof c || v != null && v.constructor != null && v.constructor.name != null && v.constructor.name === c.name;
      }
      function Y(v) {
        return v !== v;
      }
      const he = (function() {
        const v = "0123456789abcdef", c = new Array(256);
        for (let g = 0; g < 16; ++g) {
          const U = g * 16;
          for (let V = 0; V < 16; ++V)
            c[U + V] = v[g] + v[V];
        }
        return c;
      })();
      function Fe(v) {
        return typeof BigInt > "u" ? Ce : v;
      }
      function Ce() {
        throw new Error("BigInt not supported");
      }
    })(t);
    const w = t.Buffer;
    e.Blob = t.Blob, e.BlobOptions = t.BlobOptions, e.Buffer = t.Buffer, e.File = t.File, e.FileOptions = t.FileOptions, e.INSPECT_MAX_BYTES = t.INSPECT_MAX_BYTES, e.SlowBuffer = t.SlowBuffer, e.TranscodeEncoding = t.TranscodeEncoding, e.atob = t.atob, e.btoa = t.btoa, e.constants = t.constants, e.default = w, e.isAscii = t.isAscii, e.isUtf8 = t.isUtf8, e.kMaxLength = t.kMaxLength, e.kStringMaxLength = t.kStringMaxLength, e.resolveObjectURL = t.resolveObjectURL, e.transcode = t.transcode;
  })(Yr)), Yr;
}
var Jr = {}, Qr = {}, en, Ja;
function ma() {
  return Ja || (Ja = 1, en = function() {
    if (typeof Symbol != "function" || typeof Object.getOwnPropertySymbols != "function")
      return !1;
    if (typeof Symbol.iterator == "symbol")
      return !0;
    var t = {}, n = Symbol("test"), r = Object(n);
    if (typeof n == "string" || Object.prototype.toString.call(n) !== "[object Symbol]" || Object.prototype.toString.call(r) !== "[object Symbol]")
      return !1;
    var i = 42;
    t[n] = i;
    for (var a in t)
      return !1;
    if (typeof Object.keys == "function" && Object.keys(t).length !== 0 || typeof Object.getOwnPropertyNames == "function" && Object.getOwnPropertyNames(t).length !== 0)
      return !1;
    var o = Object.getOwnPropertySymbols(t);
    if (o.length !== 1 || o[0] !== n || !Object.prototype.propertyIsEnumerable.call(t, n))
      return !1;
    if (typeof Object.getOwnPropertyDescriptor == "function") {
      var s = (
        /** @type {PropertyDescriptor} */
        Object.getOwnPropertyDescriptor(t, n)
      );
      if (s.value !== i || s.enumerable !== !0)
        return !1;
    }
    return !0;
  }), en;
}
var tn, Qa;
function jr() {
  if (Qa) return tn;
  Qa = 1;
  var e = ma();
  return tn = function() {
    return e() && !!Symbol.toStringTag;
  }, tn;
}
var rn, eo;
function ba() {
  return eo || (eo = 1, rn = Object), rn;
}
var nn, to;
function uu() {
  return to || (to = 1, nn = Error), nn;
}
var an, ro;
function hu() {
  return ro || (ro = 1, an = EvalError), an;
}
var on, no;
function du() {
  return no || (no = 1, on = RangeError), on;
}
var sn, io;
function pu() {
  return io || (io = 1, sn = ReferenceError), sn;
}
var fn, ao;
function sl() {
  return ao || (ao = 1, fn = SyntaxError), fn;
}
var ln, oo;
function gr() {
  return oo || (oo = 1, ln = TypeError), ln;
}
var cn, so;
function gu() {
  return so || (so = 1, cn = URIError), cn;
}
var un, fo;
function xu() {
  return fo || (fo = 1, un = Math.abs), un;
}
var hn, lo;
function yu() {
  return lo || (lo = 1, hn = Math.floor), hn;
}
var dn, co;
function mu() {
  return co || (co = 1, dn = Math.max), dn;
}
var pn, uo;
function bu() {
  return uo || (uo = 1, pn = Math.min), pn;
}
var gn, ho;
function wu() {
  return ho || (ho = 1, gn = Math.pow), gn;
}
var xn, po;
function vu() {
  return po || (po = 1, xn = Math.round), xn;
}
var yn, go;
function _u() {
  return go || (go = 1, yn = Number.isNaN || function(t) {
    return t !== t;
  }), yn;
}
var mn, xo;
function Su() {
  if (xo) return mn;
  xo = 1;
  var e = /* @__PURE__ */ _u();
  return mn = function(n) {
    return e(n) || n === 0 ? n : n < 0 ? -1 : 1;
  }, mn;
}
var bn, yo;
function Eu() {
  return yo || (yo = 1, bn = Object.getOwnPropertyDescriptor), bn;
}
var wn, mo;
function or() {
  if (mo) return wn;
  mo = 1;
  var e = /* @__PURE__ */ Eu();
  if (e)
    try {
      e([], "length");
    } catch {
      e = null;
    }
  return wn = e, wn;
}
var vn, bo;
function Ur() {
  if (bo) return vn;
  bo = 1;
  var e = Object.defineProperty || !1;
  if (e)
    try {
      e({}, "a", { value: 1 });
    } catch {
      e = !1;
    }
  return vn = e, vn;
}
var _n, wo;
function Au() {
  if (wo) return _n;
  wo = 1;
  var e = typeof Symbol < "u" && Symbol, t = ma();
  return _n = function() {
    return typeof e != "function" || typeof Symbol != "function" || typeof e("foo") != "symbol" || typeof Symbol("bar") != "symbol" ? !1 : t();
  }, _n;
}
var Sn, vo;
function fl() {
  return vo || (vo = 1, Sn = typeof Reflect < "u" && Reflect.getPrototypeOf || null), Sn;
}
var En, _o;
function ll() {
  if (_o) return En;
  _o = 1;
  var e = /* @__PURE__ */ ba();
  return En = e.getPrototypeOf || null, En;
}
var An, So;
function Pu() {
  if (So) return An;
  So = 1;
  var e = "Function.prototype.bind called on incompatible ", t = Object.prototype.toString, n = Math.max, r = "[object Function]", i = function(f, h) {
    for (var p = [], d = 0; d < f.length; d += 1)
      p[d] = f[d];
    for (var b = 0; b < h.length; b += 1)
      p[b + f.length] = h[b];
    return p;
  }, a = function(f, h) {
    for (var p = [], d = h, b = 0; d < f.length; d += 1, b += 1)
      p[b] = f[d];
    return p;
  }, o = function(s, f) {
    for (var h = "", p = 0; p < s.length; p += 1)
      h += s[p], p + 1 < s.length && (h += f);
    return h;
  };
  return An = function(f) {
    var h = this;
    if (typeof h != "function" || t.apply(h) !== r)
      throw new TypeError(e + h);
    for (var p = a(arguments, 1), d, b = function() {
      if (this instanceof d) {
        var w = h.apply(
          this,
          i(p, arguments)
        );
        return Object(w) === w ? w : this;
      }
      return h.apply(
        f,
        i(p, arguments)
      );
    }, L = n(0, h.length - p.length), P = [], q = 0; q < L; q++)
      P[q] = "$" + q;
    if (d = Function("binder", "return function (" + o(P, ",") + "){ return binder.apply(this,arguments); }")(b), h.prototype) {
      var D = function() {
      };
      D.prototype = h.prototype, d.prototype = new D(), D.prototype = null;
    }
    return d;
  }, An;
}
var Pn, Eo;
function xr() {
  if (Eo) return Pn;
  Eo = 1;
  var e = Pu();
  return Pn = Function.prototype.bind || e, Pn;
}
var Tn, Ao;
function wa() {
  return Ao || (Ao = 1, Tn = Function.prototype.call), Tn;
}
var Rn, Po;
function va() {
  return Po || (Po = 1, Rn = Function.prototype.apply), Rn;
}
var Cn, To;
function Tu() {
  return To || (To = 1, Cn = typeof Reflect < "u" && Reflect && Reflect.apply), Cn;
}
var On, Ro;
function cl() {
  if (Ro) return On;
  Ro = 1;
  var e = xr(), t = va(), n = wa(), r = Tu();
  return On = r || e.call(n, t), On;
}
var Fn, Co;
function _a() {
  if (Co) return Fn;
  Co = 1;
  var e = xr(), t = /* @__PURE__ */ gr(), n = wa(), r = cl();
  return Fn = function(a) {
    if (a.length < 1 || typeof a[0] != "function")
      throw new t("a function is required");
    return r(e, n, a);
  }, Fn;
}
var In, Oo;
function Ru() {
  if (Oo) return In;
  Oo = 1;
  var e = _a(), t = /* @__PURE__ */ or(), n;
  try {
    n = /** @type {{ __proto__?: typeof Array.prototype }} */
    [].__proto__ === Array.prototype;
  } catch (o) {
    if (!o || typeof o != "object" || !("code" in o) || o.code !== "ERR_PROTO_ACCESS")
      throw o;
  }
  var r = !!n && t && t(
    Object.prototype,
    /** @type {keyof typeof Object.prototype} */
    "__proto__"
  ), i = Object, a = i.getPrototypeOf;
  return In = r && typeof r.get == "function" ? e([r.get]) : typeof a == "function" ? (
    /** @type {import('./get')} */
    function(s) {
      return a(s == null ? s : i(s));
    }
  ) : !1, In;
}
var kn, Fo;
function Sa() {
  if (Fo) return kn;
  Fo = 1;
  var e = fl(), t = ll(), n = /* @__PURE__ */ Ru();
  return kn = e ? function(i) {
    return e(i);
  } : t ? function(i) {
    if (!i || typeof i != "object" && typeof i != "function")
      throw new TypeError("getProto: not an object");
    return t(i);
  } : n ? function(i) {
    return n(i);
  } : null, kn;
}
var Bn, Io;
function ul() {
  if (Io) return Bn;
  Io = 1;
  var e = Function.prototype.call, t = Object.prototype.hasOwnProperty, n = xr();
  return Bn = n.call(e, t), Bn;
}
var Mn, ko;
function Ea() {
  if (ko) return Mn;
  ko = 1;
  var e, t = /* @__PURE__ */ ba(), n = /* @__PURE__ */ uu(), r = /* @__PURE__ */ hu(), i = /* @__PURE__ */ du(), a = /* @__PURE__ */ pu(), o = /* @__PURE__ */ sl(), s = /* @__PURE__ */ gr(), f = /* @__PURE__ */ gu(), h = /* @__PURE__ */ xu(), p = /* @__PURE__ */ yu(), d = /* @__PURE__ */ mu(), b = /* @__PURE__ */ bu(), L = /* @__PURE__ */ wu(), P = /* @__PURE__ */ vu(), q = /* @__PURE__ */ Su(), D = Function, w = function(ne) {
    try {
      return D('"use strict"; return (' + ne + ").constructor;")();
    } catch {
    }
  }, x = /* @__PURE__ */ or(), y = /* @__PURE__ */ Ur(), E = function() {
    throw new s();
  }, F = x ? (function() {
    try {
      return arguments.callee, E;
    } catch {
      try {
        return x(arguments, "callee").get;
      } catch {
        return E;
      }
    }
  })() : E, N = Au()(), S = Sa(), $ = ll(), H = fl(), ie = va(), be = wa(), l = {}, _ = typeof Uint8Array > "u" || !S ? e : S(Uint8Array), j = {
    __proto__: null,
    "%AggregateError%": typeof AggregateError > "u" ? e : AggregateError,
    "%Array%": Array,
    "%ArrayBuffer%": typeof ArrayBuffer > "u" ? e : ArrayBuffer,
    "%ArrayIteratorPrototype%": N && S ? S([][Symbol.iterator]()) : e,
    "%AsyncFromSyncIteratorPrototype%": e,
    "%AsyncFunction%": l,
    "%AsyncGenerator%": l,
    "%AsyncGeneratorFunction%": l,
    "%AsyncIteratorPrototype%": l,
    "%Atomics%": typeof Atomics > "u" ? e : Atomics,
    "%BigInt%": typeof BigInt > "u" ? e : BigInt,
    "%BigInt64Array%": typeof BigInt64Array > "u" ? e : BigInt64Array,
    "%BigUint64Array%": typeof BigUint64Array > "u" ? e : BigUint64Array,
    "%Boolean%": Boolean,
    "%DataView%": typeof DataView > "u" ? e : DataView,
    "%Date%": Date,
    "%decodeURI%": decodeURI,
    "%decodeURIComponent%": decodeURIComponent,
    "%encodeURI%": encodeURI,
    "%encodeURIComponent%": encodeURIComponent,
    "%Error%": n,
    "%eval%": eval,
    // eslint-disable-line no-eval
    "%EvalError%": r,
    "%Float16Array%": typeof Float16Array > "u" ? e : Float16Array,
    "%Float32Array%": typeof Float32Array > "u" ? e : Float32Array,
    "%Float64Array%": typeof Float64Array > "u" ? e : Float64Array,
    "%FinalizationRegistry%": typeof FinalizationRegistry > "u" ? e : FinalizationRegistry,
    "%Function%": D,
    "%GeneratorFunction%": l,
    "%Int8Array%": typeof Int8Array > "u" ? e : Int8Array,
    "%Int16Array%": typeof Int16Array > "u" ? e : Int16Array,
    "%Int32Array%": typeof Int32Array > "u" ? e : Int32Array,
    "%isFinite%": isFinite,
    "%isNaN%": isNaN,
    "%IteratorPrototype%": N && S ? S(S([][Symbol.iterator]())) : e,
    "%JSON%": typeof JSON == "object" ? JSON : e,
    "%Map%": typeof Map > "u" ? e : Map,
    "%MapIteratorPrototype%": typeof Map > "u" || !N || !S ? e : S((/* @__PURE__ */ new Map())[Symbol.iterator]()),
    "%Math%": Math,
    "%Number%": Number,
    "%Object%": t,
    "%Object.getOwnPropertyDescriptor%": x,
    "%parseFloat%": parseFloat,
    "%parseInt%": parseInt,
    "%Promise%": typeof Promise > "u" ? e : Promise,
    "%Proxy%": typeof Proxy > "u" ? e : Proxy,
    "%RangeError%": i,
    "%ReferenceError%": a,
    "%Reflect%": typeof Reflect > "u" ? e : Reflect,
    "%RegExp%": RegExp,
    "%Set%": typeof Set > "u" ? e : Set,
    "%SetIteratorPrototype%": typeof Set > "u" || !N || !S ? e : S((/* @__PURE__ */ new Set())[Symbol.iterator]()),
    "%SharedArrayBuffer%": typeof SharedArrayBuffer > "u" ? e : SharedArrayBuffer,
    "%String%": String,
    "%StringIteratorPrototype%": N && S ? S(""[Symbol.iterator]()) : e,
    "%Symbol%": N ? Symbol : e,
    "%SyntaxError%": o,
    "%ThrowTypeError%": F,
    "%TypedArray%": _,
    "%TypeError%": s,
    "%Uint8Array%": typeof Uint8Array > "u" ? e : Uint8Array,
    "%Uint8ClampedArray%": typeof Uint8ClampedArray > "u" ? e : Uint8ClampedArray,
    "%Uint16Array%": typeof Uint16Array > "u" ? e : Uint16Array,
    "%Uint32Array%": typeof Uint32Array > "u" ? e : Uint32Array,
    "%URIError%": f,
    "%WeakMap%": typeof WeakMap > "u" ? e : WeakMap,
    "%WeakRef%": typeof WeakRef > "u" ? e : WeakRef,
    "%WeakSet%": typeof WeakSet > "u" ? e : WeakSet,
    "%Function.prototype.call%": be,
    "%Function.prototype.apply%": ie,
    "%Object.defineProperty%": y,
    "%Object.getPrototypeOf%": $,
    "%Math.abs%": h,
    "%Math.floor%": p,
    "%Math.max%": d,
    "%Math.min%": b,
    "%Math.pow%": L,
    "%Math.round%": P,
    "%Math.sign%": q,
    "%Reflect.getPrototypeOf%": H
  };
  if (S)
    try {
      null.error;
    } catch (ne) {
      var M = S(S(ne));
      j["%Error.prototype%"] = M;
    }
  var ce = function ne(fe) {
    var k;
    if (fe === "%AsyncFunction%")
      k = w("async function () {}");
    else if (fe === "%GeneratorFunction%")
      k = w("function* () {}");
    else if (fe === "%AsyncGeneratorFunction%")
      k = w("async function* () {}");
    else if (fe === "%AsyncGenerator%") {
      var B = ne("%AsyncGeneratorFunction%");
      B && (k = B.prototype);
    } else if (fe === "%AsyncIteratorPrototype%") {
      var le = ne("%AsyncGenerator%");
      le && S && (k = S(le.prototype));
    }
    return j[fe] = k, k;
  }, re = {
    __proto__: null,
    "%ArrayBufferPrototype%": ["ArrayBuffer", "prototype"],
    "%ArrayPrototype%": ["Array", "prototype"],
    "%ArrayProto_entries%": ["Array", "prototype", "entries"],
    "%ArrayProto_forEach%": ["Array", "prototype", "forEach"],
    "%ArrayProto_keys%": ["Array", "prototype", "keys"],
    "%ArrayProto_values%": ["Array", "prototype", "values"],
    "%AsyncFunctionPrototype%": ["AsyncFunction", "prototype"],
    "%AsyncGenerator%": ["AsyncGeneratorFunction", "prototype"],
    "%AsyncGeneratorPrototype%": ["AsyncGeneratorFunction", "prototype", "prototype"],
    "%BooleanPrototype%": ["Boolean", "prototype"],
    "%DataViewPrototype%": ["DataView", "prototype"],
    "%DatePrototype%": ["Date", "prototype"],
    "%ErrorPrototype%": ["Error", "prototype"],
    "%EvalErrorPrototype%": ["EvalError", "prototype"],
    "%Float32ArrayPrototype%": ["Float32Array", "prototype"],
    "%Float64ArrayPrototype%": ["Float64Array", "prototype"],
    "%FunctionPrototype%": ["Function", "prototype"],
    "%Generator%": ["GeneratorFunction", "prototype"],
    "%GeneratorPrototype%": ["GeneratorFunction", "prototype", "prototype"],
    "%Int8ArrayPrototype%": ["Int8Array", "prototype"],
    "%Int16ArrayPrototype%": ["Int16Array", "prototype"],
    "%Int32ArrayPrototype%": ["Int32Array", "prototype"],
    "%JSONParse%": ["JSON", "parse"],
    "%JSONStringify%": ["JSON", "stringify"],
    "%MapPrototype%": ["Map", "prototype"],
    "%NumberPrototype%": ["Number", "prototype"],
    "%ObjectPrototype%": ["Object", "prototype"],
    "%ObjProto_toString%": ["Object", "prototype", "toString"],
    "%ObjProto_valueOf%": ["Object", "prototype", "valueOf"],
    "%PromisePrototype%": ["Promise", "prototype"],
    "%PromiseProto_then%": ["Promise", "prototype", "then"],
    "%Promise_all%": ["Promise", "all"],
    "%Promise_reject%": ["Promise", "reject"],
    "%Promise_resolve%": ["Promise", "resolve"],
    "%RangeErrorPrototype%": ["RangeError", "prototype"],
    "%ReferenceErrorPrototype%": ["ReferenceError", "prototype"],
    "%RegExpPrototype%": ["RegExp", "prototype"],
    "%SetPrototype%": ["Set", "prototype"],
    "%SharedArrayBufferPrototype%": ["SharedArrayBuffer", "prototype"],
    "%StringPrototype%": ["String", "prototype"],
    "%SymbolPrototype%": ["Symbol", "prototype"],
    "%SyntaxErrorPrototype%": ["SyntaxError", "prototype"],
    "%TypedArrayPrototype%": ["TypedArray", "prototype"],
    "%TypeErrorPrototype%": ["TypeError", "prototype"],
    "%Uint8ArrayPrototype%": ["Uint8Array", "prototype"],
    "%Uint8ClampedArrayPrototype%": ["Uint8ClampedArray", "prototype"],
    "%Uint16ArrayPrototype%": ["Uint16Array", "prototype"],
    "%Uint32ArrayPrototype%": ["Uint32Array", "prototype"],
    "%URIErrorPrototype%": ["URIError", "prototype"],
    "%WeakMapPrototype%": ["WeakMap", "prototype"],
    "%WeakSetPrototype%": ["WeakSet", "prototype"]
  }, ae = xr(), J = /* @__PURE__ */ ul(), ue = ae.call(be, Array.prototype.concat), Se = ae.call(ie, Array.prototype.splice), X = ae.call(be, String.prototype.replace), Q = ae.call(be, String.prototype.slice), G = ae.call(be, RegExp.prototype.exec), K = /[^%.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|%$))/g, O = /\\(\\)?/g, z = function(fe) {
    var k = Q(fe, 0, 1), B = Q(fe, -1);
    if (k === "%" && B !== "%")
      throw new o("invalid intrinsic syntax, expected closing `%`");
    if (B === "%" && k !== "%")
      throw new o("invalid intrinsic syntax, expected opening `%`");
    var le = [];
    return X(fe, K, function(_e, Me, Te, Oe) {
      le[le.length] = Te ? X(Oe, O, "$1") : Me || _e;
    }), le;
  }, Z = function(fe, k) {
    var B = fe, le;
    if (J(re, B) && (le = re[B], B = "%" + le[0] + "%"), J(j, B)) {
      var _e = j[B];
      if (_e === l && (_e = ce(B)), typeof _e > "u" && !k)
        throw new s("intrinsic " + fe + " exists, but is not available. Please file an issue!");
      return {
        alias: le,
        name: B,
        value: _e
      };
    }
    throw new o("intrinsic " + fe + " does not exist!");
  };
  return Mn = function(fe, k) {
    if (typeof fe != "string" || fe.length === 0)
      throw new s("intrinsic name must be a non-empty string");
    if (arguments.length > 1 && typeof k != "boolean")
      throw new s('"allowMissing" argument must be a boolean');
    if (G(/^%?[^%]*%?$/, fe) === null)
      throw new o("`%` may not be present anywhere but at the beginning and end of the intrinsic name");
    var B = z(fe), le = B.length > 0 ? B[0] : "", _e = Z("%" + le + "%", k), Me = _e.name, Te = _e.value, Oe = !1, Ie = _e.alias;
    Ie && (le = Ie[0], Se(B, ue([0, 1], Ie)));
    for (var ge = 1, Qe = !0; ge < B.length; ge += 1) {
      var Ze = B[ge], ze = Q(Ze, 0, 1), We = Q(Ze, -1);
      if ((ze === '"' || ze === "'" || ze === "`" || We === '"' || We === "'" || We === "`") && ze !== We)
        throw new o("property names with quotes must have matching quotes");
      if ((Ze === "constructor" || !Qe) && (Oe = !0), le += "." + Ze, Me = "%" + le + "%", J(j, Me))
        Te = j[Me];
      else if (Te != null) {
        if (!(Ze in Te)) {
          if (!k)
            throw new s("base intrinsic for " + fe + " exists, but the property is not available.");
          return;
        }
        if (x && ge + 1 >= B.length) {
          var te = x(Te, Ze);
          Qe = !!te, Qe && "get" in te && !("originalValue" in te.get) ? Te = te.get : Te = Te[Ze];
        } else
          Qe = J(Te, Ze), Te = Te[Ze];
        Qe && !Oe && (j[Me] = Te);
      }
    }
    return Te;
  }, Mn;
}
var Ln, Bo;
function sr() {
  if (Bo) return Ln;
  Bo = 1;
  var e = /* @__PURE__ */ Ea(), t = _a(), n = t([e("%String.prototype.indexOf%")]);
  return Ln = function(i, a) {
    var o = (
      /** @type {(this: unknown, ...args: unknown[]) => unknown} */
      e(i, !!a)
    );
    return typeof o == "function" && n(i, ".prototype.") > -1 ? t(
      /** @type {const} */
      [o]
    ) : o;
  }, Ln;
}
var Dn, Mo;
function Cu() {
  if (Mo) return Dn;
  Mo = 1;
  var e = jr()(), t = /* @__PURE__ */ sr(), n = t("Object.prototype.toString"), r = function(s) {
    return e && s && typeof s == "object" && Symbol.toStringTag in s ? !1 : n(s) === "[object Arguments]";
  }, i = function(s) {
    return r(s) ? !0 : s !== null && typeof s == "object" && "length" in s && typeof s.length == "number" && s.length >= 0 && n(s) !== "[object Array]" && "callee" in s && n(s.callee) === "[object Function]";
  }, a = (function() {
    return r(arguments);
  })();
  return r.isLegacyArguments = i, Dn = a ? r : i, Dn;
}
var Nn, Lo;
function Ou() {
  if (Lo) return Nn;
  Lo = 1;
  var e = /* @__PURE__ */ sr(), t = jr()(), n = /* @__PURE__ */ ul(), r = /* @__PURE__ */ or(), i;
  if (t) {
    var a = e("RegExp.prototype.exec"), o = {}, s = function() {
      throw o;
    }, f = {
      toString: s,
      valueOf: s
    };
    typeof Symbol.toPrimitive == "symbol" && (f[Symbol.toPrimitive] = s), i = function(b) {
      if (!b || typeof b != "object")
        return !1;
      var L = (
        /** @type {NonNullable<typeof gOPD>} */
        r(
          /** @type {{ lastIndex?: unknown }} */
          b,
          "lastIndex"
        )
      ), P = L && n(L, "value");
      if (!P)
        return !1;
      try {
        a(
          b,
          /** @type {string} */
          /** @type {unknown} */
          f
        );
      } catch (q) {
        return q === o;
      }
    };
  } else {
    var h = e("Object.prototype.toString"), p = "[object RegExp]";
    i = function(b) {
      return !b || typeof b != "object" && typeof b != "function" ? !1 : h(b) === p;
    };
  }
  return Nn = i, Nn;
}
var jn, Do;
function Fu() {
  if (Do) return jn;
  Do = 1;
  var e = /* @__PURE__ */ sr(), t = Ou(), n = e("RegExp.prototype.exec"), r = /* @__PURE__ */ gr();
  return jn = function(a) {
    if (!t(a))
      throw new r("`regex` must be a RegExp");
    return function(s) {
      return n(a, s) !== null;
    };
  }, jn;
}
var Un, No;
function Iu() {
  if (No) return Un;
  No = 1;
  const e = (
    /** @type {GeneratorFunctionConstructor} */
    function* () {
    }.constructor
  );
  return Un = () => e, Un;
}
var zn, jo;
function ku() {
  if (jo) return zn;
  jo = 1;
  var e = /* @__PURE__ */ sr(), t = /* @__PURE__ */ Fu(), n = t(/^\s*(?:function)?\*/), r = jr()(), i = Sa(), a = e("Object.prototype.toString"), o = e("Function.prototype.toString"), s = /* @__PURE__ */ Iu();
  return zn = function(h) {
    if (typeof h != "function")
      return !1;
    if (n(o(h)))
      return !0;
    if (!r) {
      var p = a(h);
      return p === "[object GeneratorFunction]";
    }
    if (!i)
      return !1;
    var d = s();
    return d && i(h) === d.prototype;
  }, zn;
}
var qn, Uo;
function Bu() {
  if (Uo) return qn;
  Uo = 1;
  var e = Function.prototype.toString, t = typeof Reflect == "object" && Reflect !== null && Reflect.apply, n, r;
  if (typeof t == "function" && typeof Object.defineProperty == "function")
    try {
      n = Object.defineProperty({}, "length", {
        get: function() {
          throw r;
        }
      }), r = {}, t(function() {
        throw 42;
      }, null, n);
    } catch (x) {
      x !== r && (t = null);
    }
  else
    t = null;
  var i = /^\s*class\b/, a = function(y) {
    try {
      var E = e.call(y);
      return i.test(E);
    } catch {
      return !1;
    }
  }, o = function(y) {
    try {
      return a(y) ? !1 : (e.call(y), !0);
    } catch {
      return !1;
    }
  }, s = Object.prototype.toString, f = "[object Object]", h = "[object Function]", p = "[object GeneratorFunction]", d = "[object HTMLAllCollection]", b = "[object HTML document.all class]", L = "[object HTMLCollection]", P = typeof Symbol == "function" && !!Symbol.toStringTag, q = !(0 in [,]), D = function() {
    return !1;
  };
  if (typeof document == "object") {
    var w = document.all;
    s.call(w) === s.call(document.all) && (D = function(y) {
      if ((q || !y) && (typeof y > "u" || typeof y == "object"))
        try {
          var E = s.call(y);
          return (E === d || E === b || E === L || E === f) && y("") == null;
        } catch {
        }
      return !1;
    });
  }
  return qn = t ? function(y) {
    if (D(y))
      return !0;
    if (!y || typeof y != "function" && typeof y != "object")
      return !1;
    try {
      t(y, null, n);
    } catch (E) {
      if (E !== r)
        return !1;
    }
    return !a(y) && o(y);
  } : function(y) {
    if (D(y))
      return !0;
    if (!y || typeof y != "function" && typeof y != "object")
      return !1;
    if (P)
      return o(y);
    if (a(y))
      return !1;
    var E = s.call(y);
    return E !== h && E !== p && !/^\[object HTML/.test(E) ? !1 : o(y);
  }, qn;
}
var $n, zo;
function Mu() {
  if (zo) return $n;
  zo = 1;
  var e = Bu(), t = Object.prototype.toString, n = Object.prototype.hasOwnProperty, r = function(f, h, p) {
    for (var d = 0, b = f.length; d < b; d++)
      n.call(f, d) && (p == null ? h(f[d], d, f) : h.call(p, f[d], d, f));
  }, i = function(f, h, p) {
    for (var d = 0, b = f.length; d < b; d++)
      p == null ? h(f.charAt(d), d, f) : h.call(p, f.charAt(d), d, f);
  }, a = function(f, h, p) {
    for (var d in f)
      n.call(f, d) && (p == null ? h(f[d], d, f) : h.call(p, f[d], d, f));
  };
  function o(s) {
    return t.call(s) === "[object Array]";
  }
  return $n = function(f, h, p) {
    if (!e(h))
      throw new TypeError("iterator must be a function");
    var d;
    arguments.length >= 3 && (d = p), o(f) ? r(f, h, d) : typeof f == "string" ? i(f, h, d) : a(f, h, d);
  }, $n;
}
var Wn, qo;
function Lu() {
  return qo || (qo = 1, Wn = [
    "Float16Array",
    "Float32Array",
    "Float64Array",
    "Int8Array",
    "Int16Array",
    "Int32Array",
    "Uint8Array",
    "Uint8ClampedArray",
    "Uint16Array",
    "Uint32Array",
    "BigInt64Array",
    "BigUint64Array"
  ]), Wn;
}
var Hn, $o;
function Du() {
  if ($o) return Hn;
  $o = 1;
  var e = /* @__PURE__ */ Lu(), t = typeof globalThis > "u" ? Ct : globalThis;
  return Hn = function() {
    for (var r = [], i = 0; i < e.length; i++)
      typeof t[e[i]] == "function" && (r[r.length] = e[i]);
    return r;
  }, Hn;
}
var Gn = { exports: {} }, Zn, Wo;
function hl() {
  if (Wo) return Zn;
  Wo = 1;
  var e = /* @__PURE__ */ Ur(), t = /* @__PURE__ */ sl(), n = /* @__PURE__ */ gr(), r = /* @__PURE__ */ or();
  return Zn = function(a, o, s) {
    if (!a || typeof a != "object" && typeof a != "function")
      throw new n("`obj` must be an object or a function`");
    if (typeof o != "string" && typeof o != "symbol")
      throw new n("`property` must be a string or a symbol`");
    if (arguments.length > 3 && typeof arguments[3] != "boolean" && arguments[3] !== null)
      throw new n("`nonEnumerable`, if provided, must be a boolean or null");
    if (arguments.length > 4 && typeof arguments[4] != "boolean" && arguments[4] !== null)
      throw new n("`nonWritable`, if provided, must be a boolean or null");
    if (arguments.length > 5 && typeof arguments[5] != "boolean" && arguments[5] !== null)
      throw new n("`nonConfigurable`, if provided, must be a boolean or null");
    if (arguments.length > 6 && typeof arguments[6] != "boolean")
      throw new n("`loose`, if provided, must be a boolean");
    var f = arguments.length > 3 ? arguments[3] : null, h = arguments.length > 4 ? arguments[4] : null, p = arguments.length > 5 ? arguments[5] : null, d = arguments.length > 6 ? arguments[6] : !1, b = !!r && r(a, o);
    if (e)
      e(a, o, {
        configurable: p === null && b ? b.configurable : !p,
        enumerable: f === null && b ? b.enumerable : !f,
        value: s,
        writable: h === null && b ? b.writable : !h
      });
    else if (d || !f && !h && !p)
      a[o] = s;
    else
      throw new t("This environment does not support defining a property as non-configurable, non-writable, or non-enumerable.");
  }, Zn;
}
var Xn, Ho;
function dl() {
  if (Ho) return Xn;
  Ho = 1;
  var e = /* @__PURE__ */ Ur(), t = function() {
    return !!e;
  };
  return t.hasArrayLengthDefineBug = function() {
    if (!e)
      return null;
    try {
      return e([], "length", { value: 1 }).length !== 1;
    } catch {
      return !0;
    }
  }, Xn = t, Xn;
}
var Vn, Go;
function Nu() {
  if (Go) return Vn;
  Go = 1;
  var e = /* @__PURE__ */ Ea(), t = /* @__PURE__ */ hl(), n = /* @__PURE__ */ dl()(), r = /* @__PURE__ */ or(), i = /* @__PURE__ */ gr(), a = e("%Math.floor%");
  return Vn = function(s, f) {
    if (typeof s != "function")
      throw new i("`fn` is not a function");
    if (typeof f != "number" || f < 0 || f > 4294967295 || a(f) !== f)
      throw new i("`length` must be a positive 32-bit integer");
    var h = arguments.length > 2 && !!arguments[2], p = !0, d = !0;
    if ("length" in s && r) {
      var b = r(s, "length");
      b && !b.configurable && (p = !1), b && !b.writable && (d = !1);
    }
    return (p || d || !h) && (n ? t(
      /** @type {Parameters<define>[0]} */
      s,
      "length",
      f,
      !0,
      !0
    ) : t(
      /** @type {Parameters<define>[0]} */
      s,
      "length",
      f
    )), s;
  }, Vn;
}
var Kn, Zo;
function ju() {
  if (Zo) return Kn;
  Zo = 1;
  var e = xr(), t = va(), n = cl();
  return Kn = function() {
    return n(e, t, arguments);
  }, Kn;
}
var Xo;
function zr() {
  return Xo || (Xo = 1, (function(e) {
    var t = /* @__PURE__ */ Nu(), n = /* @__PURE__ */ Ur(), r = _a(), i = ju();
    e.exports = function(o) {
      var s = r(arguments), f = 1 + o.length - (arguments.length - 1);
      return t(
        s,
        f > 0 ? f : 0,
        !0
      );
    }, n ? n(e.exports, "apply", { value: i }) : e.exports.apply = i;
  })(Gn)), Gn.exports;
}
var Yn, Vo;
function pl() {
  if (Vo) return Yn;
  Vo = 1;
  var e = Mu(), t = /* @__PURE__ */ Du(), n = zr(), r = /* @__PURE__ */ sr(), i = /* @__PURE__ */ or(), a = Sa(), o = r("Object.prototype.toString"), s = jr()(), f = typeof globalThis > "u" ? Ct : globalThis, h = t(), p = r("String.prototype.slice"), d = r("Array.prototype.indexOf", !0) || function(w, x) {
    for (var y = 0; y < w.length; y += 1)
      if (w[y] === x)
        return y;
    return -1;
  }, b = { __proto__: null };
  s && i && a ? e(h, function(D) {
    var w = new f[D]();
    if (Symbol.toStringTag in w && a) {
      var x = a(w), y = i(x, Symbol.toStringTag);
      if (!y && x) {
        var E = a(x);
        y = i(E, Symbol.toStringTag);
      }
      if (y && y.get) {
        var F = n(y.get);
        b[
          /** @type {`$${TypedArrayName}`} */
          "$" + D
        ] = F;
      }
    }
  }) : e(h, function(D) {
    var w = new f[D](), x = w.slice || w.set;
    if (x) {
      var y = (
        /** @type {BoundSlice | BoundSet} */
        // @ts-expect-error TODO FIXME
        n(x)
      );
      b[
        /** @type {`$${TypedArrayName}`} */
        "$" + D
      ] = y;
    }
  });
  function L(D) {
    var w = !1;
    return e(
      /** @type {Record<`$${TypedArrayName}`, Getter>} */
      b,
      /** @param {Getter} getter @param {`$${TypedArrayName}`} typedArray */
      function(x, y) {
        if (!w)
          try {
            "$" + x(D) === y && (w = /** @type {TypedArrayName} */
            p(y, 1));
          } catch {
          }
      }
    ), w;
  }
  function P(D) {
    var w = !1;
    return e(
      /** @type {Record<`$${TypedArrayName}`, Getter>} */
      b,
      /** @param {Getter} getter @param {`$${TypedArrayName}`} name */
      function(x, y) {
        if (!w)
          try {
            x(D), w = /** @type {TypedArrayName} */
            p(y, 1);
          } catch {
          }
      }
    ), w;
  }
  function q(D) {
    return d(h, D) > -1;
  }
  return Yn = function(w) {
    if (!w || typeof w != "object")
      return !1;
    if (!s) {
      var x = p(o(w), 8, -1);
      return q(x) ? x : x !== "Object" ? !1 : P(w);
    }
    return i ? L(w) : null;
  }, Yn;
}
var Jn, Ko;
function Uu() {
  if (Ko) return Jn;
  Ko = 1;
  var e = /* @__PURE__ */ pl();
  return Jn = function(n) {
    return !!e(n);
  }, Jn;
}
var Yo;
function zu() {
  return Yo || (Yo = 1, (function(e) {
    var t = /* @__PURE__ */ Cu(), n = ku(), r = /* @__PURE__ */ pl(), i = /* @__PURE__ */ Uu();
    function a(ge) {
      return ge.call.bind(ge);
    }
    var o = typeof BigInt < "u", s = typeof Symbol < "u", f = a(Object.prototype.toString), h = a(Number.prototype.valueOf), p = a(String.prototype.valueOf), d = a(Boolean.prototype.valueOf);
    if (o)
      var b = a(BigInt.prototype.valueOf);
    if (s)
      var L = a(Symbol.prototype.valueOf);
    function P(ge, Qe) {
      if (typeof ge != "object")
        return !1;
      try {
        return Qe(ge), !0;
      } catch {
        return !1;
      }
    }
    e.isArgumentsObject = t, e.isGeneratorFunction = n, e.isTypedArray = i;
    function q(ge) {
      return typeof Promise < "u" && ge instanceof Promise || ge !== null && typeof ge == "object" && typeof ge.then == "function" && typeof ge.catch == "function";
    }
    e.isPromise = q;
    function D(ge) {
      return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? ArrayBuffer.isView(ge) : i(ge) || Q(ge);
    }
    e.isArrayBufferView = D;
    function w(ge) {
      return r(ge) === "Uint8Array";
    }
    e.isUint8Array = w;
    function x(ge) {
      return r(ge) === "Uint8ClampedArray";
    }
    e.isUint8ClampedArray = x;
    function y(ge) {
      return r(ge) === "Uint16Array";
    }
    e.isUint16Array = y;
    function E(ge) {
      return r(ge) === "Uint32Array";
    }
    e.isUint32Array = E;
    function F(ge) {
      return r(ge) === "Int8Array";
    }
    e.isInt8Array = F;
    function N(ge) {
      return r(ge) === "Int16Array";
    }
    e.isInt16Array = N;
    function S(ge) {
      return r(ge) === "Int32Array";
    }
    e.isInt32Array = S;
    function $(ge) {
      return r(ge) === "Float32Array";
    }
    e.isFloat32Array = $;
    function H(ge) {
      return r(ge) === "Float64Array";
    }
    e.isFloat64Array = H;
    function ie(ge) {
      return r(ge) === "BigInt64Array";
    }
    e.isBigInt64Array = ie;
    function be(ge) {
      return r(ge) === "BigUint64Array";
    }
    e.isBigUint64Array = be;
    function l(ge) {
      return f(ge) === "[object Map]";
    }
    l.working = typeof Map < "u" && l(/* @__PURE__ */ new Map());
    function _(ge) {
      return typeof Map > "u" ? !1 : l.working ? l(ge) : ge instanceof Map;
    }
    e.isMap = _;
    function j(ge) {
      return f(ge) === "[object Set]";
    }
    j.working = typeof Set < "u" && j(/* @__PURE__ */ new Set());
    function M(ge) {
      return typeof Set > "u" ? !1 : j.working ? j(ge) : ge instanceof Set;
    }
    e.isSet = M;
    function ce(ge) {
      return f(ge) === "[object WeakMap]";
    }
    ce.working = typeof WeakMap < "u" && ce(/* @__PURE__ */ new WeakMap());
    function re(ge) {
      return typeof WeakMap > "u" ? !1 : ce.working ? ce(ge) : ge instanceof WeakMap;
    }
    e.isWeakMap = re;
    function ae(ge) {
      return f(ge) === "[object WeakSet]";
    }
    ae.working = typeof WeakSet < "u" && ae(/* @__PURE__ */ new WeakSet());
    function J(ge) {
      return ae(ge);
    }
    e.isWeakSet = J;
    function ue(ge) {
      return f(ge) === "[object ArrayBuffer]";
    }
    ue.working = typeof ArrayBuffer < "u" && ue(new ArrayBuffer());
    function Se(ge) {
      return typeof ArrayBuffer > "u" ? !1 : ue.working ? ue(ge) : ge instanceof ArrayBuffer;
    }
    e.isArrayBuffer = Se;
    function X(ge) {
      return f(ge) === "[object DataView]";
    }
    X.working = typeof ArrayBuffer < "u" && typeof DataView < "u" && X(new DataView(new ArrayBuffer(1), 0, 1));
    function Q(ge) {
      return typeof DataView > "u" ? !1 : X.working ? X(ge) : ge instanceof DataView;
    }
    e.isDataView = Q;
    var G = typeof SharedArrayBuffer < "u" ? SharedArrayBuffer : void 0;
    function K(ge) {
      return f(ge) === "[object SharedArrayBuffer]";
    }
    function O(ge) {
      return typeof G > "u" ? !1 : (typeof K.working > "u" && (K.working = K(new G())), K.working ? K(ge) : ge instanceof G);
    }
    e.isSharedArrayBuffer = O;
    function z(ge) {
      return f(ge) === "[object AsyncFunction]";
    }
    e.isAsyncFunction = z;
    function Z(ge) {
      return f(ge) === "[object Map Iterator]";
    }
    e.isMapIterator = Z;
    function ne(ge) {
      return f(ge) === "[object Set Iterator]";
    }
    e.isSetIterator = ne;
    function fe(ge) {
      return f(ge) === "[object Generator]";
    }
    e.isGeneratorObject = fe;
    function k(ge) {
      return f(ge) === "[object WebAssembly.Module]";
    }
    e.isWebAssemblyCompiledModule = k;
    function B(ge) {
      return P(ge, h);
    }
    e.isNumberObject = B;
    function le(ge) {
      return P(ge, p);
    }
    e.isStringObject = le;
    function _e(ge) {
      return P(ge, d);
    }
    e.isBooleanObject = _e;
    function Me(ge) {
      return o && P(ge, b);
    }
    e.isBigIntObject = Me;
    function Te(ge) {
      return s && P(ge, L);
    }
    e.isSymbolObject = Te;
    function Oe(ge) {
      return B(ge) || le(ge) || _e(ge) || Me(ge) || Te(ge);
    }
    e.isBoxedPrimitive = Oe;
    function Ie(ge) {
      return typeof Uint8Array < "u" && (Se(ge) || O(ge));
    }
    e.isAnyArrayBuffer = Ie, ["isProxy", "isExternal", "isModuleNamespaceObject"].forEach(function(ge) {
      Object.defineProperty(e, ge, {
        enumerable: !1,
        value: function() {
          throw new Error(ge + " is not supported in userland");
        }
      });
    });
  })(Qr)), Qr;
}
var Qn, Jo;
function qu() {
  return Jo || (Jo = 1, Qn = function(t) {
    return t && typeof t == "object" && typeof t.copy == "function" && typeof t.fill == "function" && typeof t.readUInt8 == "function";
  }), Qn;
}
var Qo;
function Dt() {
  return Qo || (Qo = 1, (function(e) {
    var t = Object.getOwnPropertyDescriptors || function(Q) {
      for (var G = Object.keys(Q), K = {}, O = 0; O < G.length; O++)
        K[G[O]] = Object.getOwnPropertyDescriptor(Q, G[O]);
      return K;
    }, n = /%[sdj%]/g;
    e.format = function(X) {
      if (!F(X)) {
        for (var Q = [], G = 0; G < arguments.length; G++)
          Q.push(o(arguments[G]));
        return Q.join(" ");
      }
      for (var G = 1, K = arguments, O = K.length, z = String(X).replace(n, function(ne) {
        if (ne === "%%") return "%";
        if (G >= O) return ne;
        switch (ne) {
          case "%s":
            return String(K[G++]);
          case "%d":
            return Number(K[G++]);
          case "%j":
            try {
              return JSON.stringify(K[G++]);
            } catch {
              return "[Circular]";
            }
          default:
            return ne;
        }
      }), Z = K[G]; G < O; Z = K[++G])
        x(Z) || !H(Z) ? z += " " + Z : z += " " + o(Z);
      return z;
    }, e.deprecate = function(X, Q) {
      if (typeof Ne < "u" && Ne.noDeprecation === !0)
        return X;
      if (typeof Ne > "u")
        return function() {
          return e.deprecate(X, Q).apply(this, arguments);
        };
      var G = !1;
      function K() {
        if (!G) {
          if (Ne.throwDeprecation)
            throw new Error(Q);
          Ne.traceDeprecation ? console.trace(Q) : console.error(Q), G = !0;
        }
        return X.apply(this, arguments);
      }
      return K;
    };
    var r = {}, i = /^$/;
    if (Ne.env.NODE_DEBUG) {
      var a = Ne.env.NODE_DEBUG;
      a = a.replace(/[|\\{}()[\]^$+?.]/g, "\\$&").replace(/\*/g, ".*").replace(/,/g, "$|^").toUpperCase(), i = new RegExp("^" + a + "$", "i");
    }
    e.debuglog = function(X) {
      if (X = X.toUpperCase(), !r[X])
        if (i.test(X)) {
          var Q = Ne.pid;
          r[X] = function() {
            var G = e.format.apply(e, arguments);
            console.error("%s %d: %s", X, Q, G);
          };
        } else
          r[X] = function() {
          };
      return r[X];
    };
    function o(X, Q) {
      var G = {
        seen: [],
        stylize: f
      };
      return arguments.length >= 3 && (G.depth = arguments[2]), arguments.length >= 4 && (G.colors = arguments[3]), w(Q) ? G.showHidden = Q : Q && e._extend(G, Q), S(G.showHidden) && (G.showHidden = !1), S(G.depth) && (G.depth = 2), S(G.colors) && (G.colors = !1), S(G.customInspect) && (G.customInspect = !0), G.colors && (G.stylize = s), p(G, X, G.depth);
    }
    e.inspect = o, o.colors = {
      bold: [1, 22],
      italic: [3, 23],
      underline: [4, 24],
      inverse: [7, 27],
      white: [37, 39],
      grey: [90, 39],
      black: [30, 39],
      blue: [34, 39],
      cyan: [36, 39],
      green: [32, 39],
      magenta: [35, 39],
      red: [31, 39],
      yellow: [33, 39]
    }, o.styles = {
      special: "cyan",
      number: "yellow",
      boolean: "yellow",
      undefined: "grey",
      null: "bold",
      string: "green",
      date: "magenta",
      // "name": intentionally not styling
      regexp: "red"
    };
    function s(X, Q) {
      var G = o.styles[Q];
      return G ? "\x1B[" + o.colors[G][0] + "m" + X + "\x1B[" + o.colors[G][1] + "m" : X;
    }
    function f(X, Q) {
      return X;
    }
    function h(X) {
      var Q = {};
      return X.forEach(function(G, K) {
        Q[G] = !0;
      }), Q;
    }
    function p(X, Q, G) {
      if (X.customInspect && Q && l(Q.inspect) && // Filter out the util module, it's inspect function is special
      Q.inspect !== e.inspect && // Also filter out any prototype objects using the circular check.
      !(Q.constructor && Q.constructor.prototype === Q)) {
        var K = Q.inspect(G, X);
        return F(K) || (K = p(X, K, G)), K;
      }
      var O = d(X, Q);
      if (O)
        return O;
      var z = Object.keys(Q), Z = h(z);
      if (X.showHidden && (z = Object.getOwnPropertyNames(Q)), be(Q) && (z.indexOf("message") >= 0 || z.indexOf("description") >= 0))
        return b(Q);
      if (z.length === 0) {
        if (l(Q)) {
          var ne = Q.name ? ": " + Q.name : "";
          return X.stylize("[Function" + ne + "]", "special");
        }
        if ($(Q))
          return X.stylize(RegExp.prototype.toString.call(Q), "regexp");
        if (ie(Q))
          return X.stylize(Date.prototype.toString.call(Q), "date");
        if (be(Q))
          return b(Q);
      }
      var fe = "", k = !1, B = ["{", "}"];
      if (D(Q) && (k = !0, B = ["[", "]"]), l(Q)) {
        var le = Q.name ? ": " + Q.name : "";
        fe = " [Function" + le + "]";
      }
      if ($(Q) && (fe = " " + RegExp.prototype.toString.call(Q)), ie(Q) && (fe = " " + Date.prototype.toUTCString.call(Q)), be(Q) && (fe = " " + b(Q)), z.length === 0 && (!k || Q.length == 0))
        return B[0] + fe + B[1];
      if (G < 0)
        return $(Q) ? X.stylize(RegExp.prototype.toString.call(Q), "regexp") : X.stylize("[Object]", "special");
      X.seen.push(Q);
      var _e;
      return k ? _e = L(X, Q, G, Z, z) : _e = z.map(function(Me) {
        return P(X, Q, G, Z, Me, k);
      }), X.seen.pop(), q(_e, fe, B);
    }
    function d(X, Q) {
      if (S(Q))
        return X.stylize("undefined", "undefined");
      if (F(Q)) {
        var G = "'" + JSON.stringify(Q).replace(/^"|"$/g, "").replace(/'/g, "\\'").replace(/\\"/g, '"') + "'";
        return X.stylize(G, "string");
      }
      if (E(Q))
        return X.stylize("" + Q, "number");
      if (w(Q))
        return X.stylize("" + Q, "boolean");
      if (x(Q))
        return X.stylize("null", "null");
    }
    function b(X) {
      return "[" + Error.prototype.toString.call(X) + "]";
    }
    function L(X, Q, G, K, O) {
      for (var z = [], Z = 0, ne = Q.length; Z < ne; ++Z)
        ae(Q, String(Z)) ? z.push(P(
          X,
          Q,
          G,
          K,
          String(Z),
          !0
        )) : z.push("");
      return O.forEach(function(fe) {
        fe.match(/^\d+$/) || z.push(P(
          X,
          Q,
          G,
          K,
          fe,
          !0
        ));
      }), z;
    }
    function P(X, Q, G, K, O, z) {
      var Z, ne, fe;
      if (fe = Object.getOwnPropertyDescriptor(Q, O) || { value: Q[O] }, fe.get ? fe.set ? ne = X.stylize("[Getter/Setter]", "special") : ne = X.stylize("[Getter]", "special") : fe.set && (ne = X.stylize("[Setter]", "special")), ae(K, O) || (Z = "[" + O + "]"), ne || (X.seen.indexOf(fe.value) < 0 ? (x(G) ? ne = p(X, fe.value, null) : ne = p(X, fe.value, G - 1), ne.indexOf(`
`) > -1 && (z ? ne = ne.split(`
`).map(function(k) {
        return "  " + k;
      }).join(`
`).slice(2) : ne = `
` + ne.split(`
`).map(function(k) {
        return "   " + k;
      }).join(`
`))) : ne = X.stylize("[Circular]", "special")), S(Z)) {
        if (z && O.match(/^\d+$/))
          return ne;
        Z = JSON.stringify("" + O), Z.match(/^"([a-zA-Z_][a-zA-Z_0-9]*)"$/) ? (Z = Z.slice(1, -1), Z = X.stylize(Z, "name")) : (Z = Z.replace(/'/g, "\\'").replace(/\\"/g, '"').replace(/(^"|"$)/g, "'"), Z = X.stylize(Z, "string"));
      }
      return Z + ": " + ne;
    }
    function q(X, Q, G) {
      var K = X.reduce(function(O, z) {
        return z.indexOf(`
`) >= 0, O + z.replace(/\u001b\[\d\d?m/g, "").length + 1;
      }, 0);
      return K > 60 ? G[0] + (Q === "" ? "" : Q + `
 `) + " " + X.join(`,
  `) + " " + G[1] : G[0] + Q + " " + X.join(", ") + " " + G[1];
    }
    e.types = zu();
    function D(X) {
      return Array.isArray(X);
    }
    e.isArray = D;
    function w(X) {
      return typeof X == "boolean";
    }
    e.isBoolean = w;
    function x(X) {
      return X === null;
    }
    e.isNull = x;
    function y(X) {
      return X == null;
    }
    e.isNullOrUndefined = y;
    function E(X) {
      return typeof X == "number";
    }
    e.isNumber = E;
    function F(X) {
      return typeof X == "string";
    }
    e.isString = F;
    function N(X) {
      return typeof X == "symbol";
    }
    e.isSymbol = N;
    function S(X) {
      return X === void 0;
    }
    e.isUndefined = S;
    function $(X) {
      return H(X) && j(X) === "[object RegExp]";
    }
    e.isRegExp = $, e.types.isRegExp = $;
    function H(X) {
      return typeof X == "object" && X !== null;
    }
    e.isObject = H;
    function ie(X) {
      return H(X) && j(X) === "[object Date]";
    }
    e.isDate = ie, e.types.isDate = ie;
    function be(X) {
      return H(X) && (j(X) === "[object Error]" || X instanceof Error);
    }
    e.isError = be, e.types.isNativeError = be;
    function l(X) {
      return typeof X == "function";
    }
    e.isFunction = l;
    function _(X) {
      return X === null || typeof X == "boolean" || typeof X == "number" || typeof X == "string" || typeof X == "symbol" || // ES6 symbol
      typeof X > "u";
    }
    e.isPrimitive = _, e.isBuffer = qu();
    function j(X) {
      return Object.prototype.toString.call(X);
    }
    function M(X) {
      return X < 10 ? "0" + X.toString(10) : X.toString(10);
    }
    var ce = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec"
    ];
    function re() {
      var X = /* @__PURE__ */ new Date(), Q = [
        M(X.getHours()),
        M(X.getMinutes()),
        M(X.getSeconds())
      ].join(":");
      return [X.getDate(), ce[X.getMonth()], Q].join(" ");
    }
    e.log = function() {
      console.log("%s - %s", re(), e.format.apply(e, arguments));
    }, e.inherits = Gt(), e._extend = function(X, Q) {
      if (!Q || !H(Q)) return X;
      for (var G = Object.keys(Q), K = G.length; K--; )
        X[G[K]] = Q[G[K]];
      return X;
    };
    function ae(X, Q) {
      return Object.prototype.hasOwnProperty.call(X, Q);
    }
    var J = typeof Symbol < "u" ? Symbol("util.promisify.custom") : void 0;
    e.promisify = function(Q) {
      if (typeof Q != "function")
        throw new TypeError('The "original" argument must be of type Function');
      if (J && Q[J]) {
        var G = Q[J];
        if (typeof G != "function")
          throw new TypeError('The "util.promisify.custom" argument must be of type Function');
        return Object.defineProperty(G, J, {
          value: G,
          enumerable: !1,
          writable: !1,
          configurable: !0
        }), G;
      }
      function G() {
        for (var K, O, z = new Promise(function(fe, k) {
          K = fe, O = k;
        }), Z = [], ne = 0; ne < arguments.length; ne++)
          Z.push(arguments[ne]);
        Z.push(function(fe, k) {
          fe ? O(fe) : K(k);
        });
        try {
          Q.apply(this, Z);
        } catch (fe) {
          O(fe);
        }
        return z;
      }
      return Object.setPrototypeOf(G, Object.getPrototypeOf(Q)), J && Object.defineProperty(G, J, {
        value: G,
        enumerable: !1,
        writable: !1,
        configurable: !0
      }), Object.defineProperties(
        G,
        t(Q)
      );
    }, e.promisify.custom = J;
    function ue(X, Q) {
      if (!X) {
        var G = new Error("Promise was rejected with a falsy value");
        G.reason = X, X = G;
      }
      return Q(X);
    }
    function Se(X) {
      if (typeof X != "function")
        throw new TypeError('The "original" argument must be of type Function');
      function Q() {
        for (var G = [], K = 0; K < arguments.length; K++)
          G.push(arguments[K]);
        var O = G.pop();
        if (typeof O != "function")
          throw new TypeError("The last argument must be of type Function");
        var z = this, Z = function() {
          return O.apply(z, arguments);
        };
        X.apply(this, G).then(
          function(ne) {
            Ne.nextTick(Z.bind(null, null, ne));
          },
          function(ne) {
            Ne.nextTick(ue.bind(null, ne, Z));
          }
        );
      }
      return Object.setPrototypeOf(Q, Object.getPrototypeOf(X)), Object.defineProperties(
        Q,
        t(X)
      ), Q;
    }
    e.callbackify = Se;
  })(Jr)), Jr;
}
var ei, es;
function $u() {
  if (es) return ei;
  es = 1;
  function e(P, q) {
    var D = Object.keys(P);
    if (Object.getOwnPropertySymbols) {
      var w = Object.getOwnPropertySymbols(P);
      q && (w = w.filter(function(x) {
        return Object.getOwnPropertyDescriptor(P, x).enumerable;
      })), D.push.apply(D, w);
    }
    return D;
  }
  function t(P) {
    for (var q = 1; q < arguments.length; q++) {
      var D = arguments[q] != null ? arguments[q] : {};
      q % 2 ? e(Object(D), !0).forEach(function(w) {
        n(P, w, D[w]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(P, Object.getOwnPropertyDescriptors(D)) : e(Object(D)).forEach(function(w) {
        Object.defineProperty(P, w, Object.getOwnPropertyDescriptor(D, w));
      });
    }
    return P;
  }
  function n(P, q, D) {
    return q = o(q), q in P ? Object.defineProperty(P, q, { value: D, enumerable: !0, configurable: !0, writable: !0 }) : P[q] = D, P;
  }
  function r(P, q) {
    if (!(P instanceof q))
      throw new TypeError("Cannot call a class as a function");
  }
  function i(P, q) {
    for (var D = 0; D < q.length; D++) {
      var w = q[D];
      w.enumerable = w.enumerable || !1, w.configurable = !0, "value" in w && (w.writable = !0), Object.defineProperty(P, o(w.key), w);
    }
  }
  function a(P, q, D) {
    return q && i(P.prototype, q), Object.defineProperty(P, "prototype", { writable: !1 }), P;
  }
  function o(P) {
    var q = s(P, "string");
    return typeof q == "symbol" ? q : String(q);
  }
  function s(P, q) {
    if (typeof P != "object" || P === null) return P;
    var D = P[Symbol.toPrimitive];
    if (D !== void 0) {
      var w = D.call(P, q);
      if (typeof w != "object") return w;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return String(P);
  }
  var f = $t(), h = f.Buffer, p = Dt(), d = p.inspect, b = d && d.custom || "inspect";
  function L(P, q, D) {
    h.prototype.copy.call(P, q, D);
  }
  return ei = /* @__PURE__ */ (function() {
    function P() {
      r(this, P), this.head = null, this.tail = null, this.length = 0;
    }
    return a(P, [{
      key: "push",
      value: function(D) {
        var w = {
          data: D,
          next: null
        };
        this.length > 0 ? this.tail.next = w : this.head = w, this.tail = w, ++this.length;
      }
    }, {
      key: "unshift",
      value: function(D) {
        var w = {
          data: D,
          next: this.head
        };
        this.length === 0 && (this.tail = w), this.head = w, ++this.length;
      }
    }, {
      key: "shift",
      value: function() {
        if (this.length !== 0) {
          var D = this.head.data;
          return this.length === 1 ? this.head = this.tail = null : this.head = this.head.next, --this.length, D;
        }
      }
    }, {
      key: "clear",
      value: function() {
        this.head = this.tail = null, this.length = 0;
      }
    }, {
      key: "join",
      value: function(D) {
        if (this.length === 0) return "";
        for (var w = this.head, x = "" + w.data; w = w.next; ) x += D + w.data;
        return x;
      }
    }, {
      key: "concat",
      value: function(D) {
        if (this.length === 0) return h.alloc(0);
        for (var w = h.allocUnsafe(D >>> 0), x = this.head, y = 0; x; )
          L(x.data, w, y), y += x.data.length, x = x.next;
        return w;
      }
      // Consumes a specified amount of bytes or characters from the buffered data.
    }, {
      key: "consume",
      value: function(D, w) {
        var x;
        return D < this.head.data.length ? (x = this.head.data.slice(0, D), this.head.data = this.head.data.slice(D)) : D === this.head.data.length ? x = this.shift() : x = w ? this._getString(D) : this._getBuffer(D), x;
      }
    }, {
      key: "first",
      value: function() {
        return this.head.data;
      }
      // Consumes a specified amount of characters from the buffered data.
    }, {
      key: "_getString",
      value: function(D) {
        var w = this.head, x = 1, y = w.data;
        for (D -= y.length; w = w.next; ) {
          var E = w.data, F = D > E.length ? E.length : D;
          if (F === E.length ? y += E : y += E.slice(0, D), D -= F, D === 0) {
            F === E.length ? (++x, w.next ? this.head = w.next : this.head = this.tail = null) : (this.head = w, w.data = E.slice(F));
            break;
          }
          ++x;
        }
        return this.length -= x, y;
      }
      // Consumes a specified amount of bytes from the buffered data.
    }, {
      key: "_getBuffer",
      value: function(D) {
        var w = h.allocUnsafe(D), x = this.head, y = 1;
        for (x.data.copy(w), D -= x.data.length; x = x.next; ) {
          var E = x.data, F = D > E.length ? E.length : D;
          if (E.copy(w, w.length - D, 0, F), D -= F, D === 0) {
            F === E.length ? (++y, x.next ? this.head = x.next : this.head = this.tail = null) : (this.head = x, x.data = E.slice(F));
            break;
          }
          ++y;
        }
        return this.length -= y, w;
      }
      // Make sure the linked list only shows the minimal necessary information.
    }, {
      key: b,
      value: function(D, w) {
        return d(this, t(t({}, w), {}, {
          // Only inspect one level.
          depth: 0,
          // It should not recurse.
          customInspect: !1
        }));
      }
    }]), P;
  })(), ei;
}
var ti, ts;
function gl() {
  if (ts) return ti;
  ts = 1;
  function e(o, s) {
    var f = this, h = this._readableState && this._readableState.destroyed, p = this._writableState && this._writableState.destroyed;
    return h || p ? (s ? s(o) : o && (this._writableState ? this._writableState.errorEmitted || (this._writableState.errorEmitted = !0, Ne.nextTick(i, this, o)) : Ne.nextTick(i, this, o)), this) : (this._readableState && (this._readableState.destroyed = !0), this._writableState && (this._writableState.destroyed = !0), this._destroy(o || null, function(d) {
      !s && d ? f._writableState ? f._writableState.errorEmitted ? Ne.nextTick(n, f) : (f._writableState.errorEmitted = !0, Ne.nextTick(t, f, d)) : Ne.nextTick(t, f, d) : s ? (Ne.nextTick(n, f), s(d)) : Ne.nextTick(n, f);
    }), this);
  }
  function t(o, s) {
    i(o, s), n(o);
  }
  function n(o) {
    o._writableState && !o._writableState.emitClose || o._readableState && !o._readableState.emitClose || o.emit("close");
  }
  function r() {
    this._readableState && (this._readableState.destroyed = !1, this._readableState.reading = !1, this._readableState.ended = !1, this._readableState.endEmitted = !1), this._writableState && (this._writableState.destroyed = !1, this._writableState.ended = !1, this._writableState.ending = !1, this._writableState.finalCalled = !1, this._writableState.prefinished = !1, this._writableState.finished = !1, this._writableState.errorEmitted = !1);
  }
  function i(o, s) {
    o.emit("error", s);
  }
  function a(o, s) {
    var f = o._readableState, h = o._writableState;
    f && f.autoDestroy || h && h.autoDestroy ? o.destroy(s) : o.emit("error", s);
  }
  return ti = {
    destroy: e,
    undestroy: r,
    errorOrDestroy: a
  }, ti;
}
var ri = {}, rs;
function fr() {
  if (rs) return ri;
  rs = 1;
  function e(s, f) {
    s.prototype = Object.create(f.prototype), s.prototype.constructor = s, s.__proto__ = f;
  }
  var t = {};
  function n(s, f, h) {
    h || (h = Error);
    function p(b, L, P) {
      return typeof f == "string" ? f : f(b, L, P);
    }
    var d = /* @__PURE__ */ (function(b) {
      e(L, b);
      function L(P, q, D) {
        return b.call(this, p(P, q, D)) || this;
      }
      return L;
    })(h);
    d.prototype.name = h.name, d.prototype.code = s, t[s] = d;
  }
  function r(s, f) {
    if (Array.isArray(s)) {
      var h = s.length;
      return s = s.map(function(p) {
        return String(p);
      }), h > 2 ? "one of ".concat(f, " ").concat(s.slice(0, h - 1).join(", "), ", or ") + s[h - 1] : h === 2 ? "one of ".concat(f, " ").concat(s[0], " or ").concat(s[1]) : "of ".concat(f, " ").concat(s[0]);
    } else
      return "of ".concat(f, " ").concat(String(s));
  }
  function i(s, f, h) {
    return s.substr(0, f.length) === f;
  }
  function a(s, f, h) {
    return (h === void 0 || h > s.length) && (h = s.length), s.substring(h - f.length, h) === f;
  }
  function o(s, f, h) {
    return typeof h != "number" && (h = 0), h + f.length > s.length ? !1 : s.indexOf(f, h) !== -1;
  }
  return n("ERR_INVALID_OPT_VALUE", function(s, f) {
    return 'The value "' + f + '" is invalid for option "' + s + '"';
  }, TypeError), n("ERR_INVALID_ARG_TYPE", function(s, f, h) {
    var p;
    typeof f == "string" && i(f, "not ") ? (p = "must not be", f = f.replace(/^not /, "")) : p = "must be";
    var d;
    if (a(s, " argument"))
      d = "The ".concat(s, " ").concat(p, " ").concat(r(f, "type"));
    else {
      var b = o(s, ".") ? "property" : "argument";
      d = 'The "'.concat(s, '" ').concat(b, " ").concat(p, " ").concat(r(f, "type"));
    }
    return d += ". Received type ".concat(typeof h), d;
  }, TypeError), n("ERR_STREAM_PUSH_AFTER_EOF", "stream.push() after EOF"), n("ERR_METHOD_NOT_IMPLEMENTED", function(s) {
    return "The " + s + " method is not implemented";
  }), n("ERR_STREAM_PREMATURE_CLOSE", "Premature close"), n("ERR_STREAM_DESTROYED", function(s) {
    return "Cannot call " + s + " after a stream was destroyed";
  }), n("ERR_MULTIPLE_CALLBACK", "Callback called multiple times"), n("ERR_STREAM_CANNOT_PIPE", "Cannot pipe, not readable"), n("ERR_STREAM_WRITE_AFTER_END", "write after end"), n("ERR_STREAM_NULL_VALUES", "May not write null values to stream", TypeError), n("ERR_UNKNOWN_ENCODING", function(s) {
    return "Unknown encoding: " + s;
  }, TypeError), n("ERR_STREAM_UNSHIFT_AFTER_END_EVENT", "stream.unshift() after end event"), ri.codes = t, ri;
}
var ni, ns;
function xl() {
  if (ns) return ni;
  ns = 1;
  var e = fr().codes.ERR_INVALID_OPT_VALUE;
  function t(r, i, a) {
    return r.highWaterMark != null ? r.highWaterMark : i ? r[a] : null;
  }
  function n(r, i, a, o) {
    var s = t(i, o, a);
    if (s != null) {
      if (!(isFinite(s) && Math.floor(s) === s) || s < 0) {
        var f = o ? a : "highWaterMark";
        throw new e(f, s);
      }
      return Math.floor(s);
    }
    return r.objectMode ? 16 : 16 * 1024;
  }
  return ni = {
    getHighWaterMark: n
  }, ni;
}
var ii, is;
function Wu() {
  if (is) return ii;
  is = 1, ii = e;
  function e(n, r) {
    if (t("noDeprecation"))
      return n;
    var i = !1;
    function a() {
      if (!i) {
        if (t("throwDeprecation"))
          throw new Error(r);
        t("traceDeprecation") ? console.trace(r) : console.warn(r), i = !0;
      }
      return n.apply(this, arguments);
    }
    return a;
  }
  function t(n) {
    try {
      if (!Ct.localStorage) return !1;
    } catch {
      return !1;
    }
    var r = Ct.localStorage[n];
    return r == null ? !1 : String(r).toLowerCase() === "true";
  }
  return ii;
}
var ai, as;
function yl() {
  if (as) return ai;
  as = 1, ai = $;
  function e(O) {
    var z = this;
    this.next = null, this.entry = null, this.finish = function() {
      K(z, O);
    };
  }
  var t;
  $.WritableState = N;
  var n = {
    deprecate: Wu()
  }, r = ol(), i = $t().Buffer, a = (typeof Ct < "u" ? Ct : typeof window < "u" ? window : typeof self < "u" ? self : {}).Uint8Array || function() {
  };
  function o(O) {
    return i.from(O);
  }
  function s(O) {
    return i.isBuffer(O) || O instanceof a;
  }
  var f = gl(), h = xl(), p = h.getHighWaterMark, d = fr().codes, b = d.ERR_INVALID_ARG_TYPE, L = d.ERR_METHOD_NOT_IMPLEMENTED, P = d.ERR_MULTIPLE_CALLBACK, q = d.ERR_STREAM_CANNOT_PIPE, D = d.ERR_STREAM_DESTROYED, w = d.ERR_STREAM_NULL_VALUES, x = d.ERR_STREAM_WRITE_AFTER_END, y = d.ERR_UNKNOWN_ENCODING, E = f.errorOrDestroy;
  Gt()($, r);
  function F() {
  }
  function N(O, z, Z) {
    t = t || ir(), O = O || {}, typeof Z != "boolean" && (Z = z instanceof t), this.objectMode = !!O.objectMode, Z && (this.objectMode = this.objectMode || !!O.writableObjectMode), this.highWaterMark = p(this, O, "writableHighWaterMark", Z), this.finalCalled = !1, this.needDrain = !1, this.ending = !1, this.ended = !1, this.finished = !1, this.destroyed = !1;
    var ne = O.decodeStrings === !1;
    this.decodeStrings = !ne, this.defaultEncoding = O.defaultEncoding || "utf8", this.length = 0, this.writing = !1, this.corked = 0, this.sync = !0, this.bufferProcessing = !1, this.onwrite = function(fe) {
      ce(z, fe);
    }, this.writecb = null, this.writelen = 0, this.bufferedRequest = null, this.lastBufferedRequest = null, this.pendingcb = 0, this.prefinished = !1, this.errorEmitted = !1, this.emitClose = O.emitClose !== !1, this.autoDestroy = !!O.autoDestroy, this.bufferedRequestCount = 0, this.corkedRequestsFree = new e(this);
  }
  N.prototype.getBuffer = function() {
    for (var z = this.bufferedRequest, Z = []; z; )
      Z.push(z), z = z.next;
    return Z;
  }, (function() {
    try {
      Object.defineProperty(N.prototype, "buffer", {
        get: n.deprecate(function() {
          return this.getBuffer();
        }, "_writableState.buffer is deprecated. Use _writableState.getBuffer instead.", "DEP0003")
      });
    } catch {
    }
  })();
  var S;
  typeof Symbol == "function" && Symbol.hasInstance && typeof Function.prototype[Symbol.hasInstance] == "function" ? (S = Function.prototype[Symbol.hasInstance], Object.defineProperty($, Symbol.hasInstance, {
    value: function(z) {
      return S.call(this, z) ? !0 : this !== $ ? !1 : z && z._writableState instanceof N;
    }
  })) : S = function(z) {
    return z instanceof this;
  };
  function $(O) {
    t = t || ir();
    var z = this instanceof t;
    if (!z && !S.call($, this)) return new $(O);
    this._writableState = new N(O, this, z), this.writable = !0, O && (typeof O.write == "function" && (this._write = O.write), typeof O.writev == "function" && (this._writev = O.writev), typeof O.destroy == "function" && (this._destroy = O.destroy), typeof O.final == "function" && (this._final = O.final)), r.call(this);
  }
  $.prototype.pipe = function() {
    E(this, new q());
  };
  function H(O, z) {
    var Z = new x();
    E(O, Z), Ne.nextTick(z, Z);
  }
  function ie(O, z, Z, ne) {
    var fe;
    return Z === null ? fe = new w() : typeof Z != "string" && !z.objectMode && (fe = new b("chunk", ["string", "Buffer"], Z)), fe ? (E(O, fe), Ne.nextTick(ne, fe), !1) : !0;
  }
  $.prototype.write = function(O, z, Z) {
    var ne = this._writableState, fe = !1, k = !ne.objectMode && s(O);
    return k && !i.isBuffer(O) && (O = o(O)), typeof z == "function" && (Z = z, z = null), k ? z = "buffer" : z || (z = ne.defaultEncoding), typeof Z != "function" && (Z = F), ne.ending ? H(this, Z) : (k || ie(this, ne, O, Z)) && (ne.pendingcb++, fe = l(this, ne, k, O, z, Z)), fe;
  }, $.prototype.cork = function() {
    this._writableState.corked++;
  }, $.prototype.uncork = function() {
    var O = this._writableState;
    O.corked && (O.corked--, !O.writing && !O.corked && !O.bufferProcessing && O.bufferedRequest && J(this, O));
  }, $.prototype.setDefaultEncoding = function(z) {
    if (typeof z == "string" && (z = z.toLowerCase()), !(["hex", "utf8", "utf-8", "ascii", "binary", "base64", "ucs2", "ucs-2", "utf16le", "utf-16le", "raw"].indexOf((z + "").toLowerCase()) > -1)) throw new y(z);
    return this._writableState.defaultEncoding = z, this;
  }, Object.defineProperty($.prototype, "writableBuffer", {
    // making it explicit this property is not enumerable
    // because otherwise some prototype manipulation in
    // userland will fail
    enumerable: !1,
    get: function() {
      return this._writableState && this._writableState.getBuffer();
    }
  });
  function be(O, z, Z) {
    return !O.objectMode && O.decodeStrings !== !1 && typeof z == "string" && (z = i.from(z, Z)), z;
  }
  Object.defineProperty($.prototype, "writableHighWaterMark", {
    // making it explicit this property is not enumerable
    // because otherwise some prototype manipulation in
    // userland will fail
    enumerable: !1,
    get: function() {
      return this._writableState.highWaterMark;
    }
  });
  function l(O, z, Z, ne, fe, k) {
    if (!Z) {
      var B = be(z, ne, fe);
      ne !== B && (Z = !0, fe = "buffer", ne = B);
    }
    var le = z.objectMode ? 1 : ne.length;
    z.length += le;
    var _e = z.length < z.highWaterMark;
    if (_e || (z.needDrain = !0), z.writing || z.corked) {
      var Me = z.lastBufferedRequest;
      z.lastBufferedRequest = {
        chunk: ne,
        encoding: fe,
        isBuf: Z,
        callback: k,
        next: null
      }, Me ? Me.next = z.lastBufferedRequest : z.bufferedRequest = z.lastBufferedRequest, z.bufferedRequestCount += 1;
    } else
      _(O, z, !1, le, ne, fe, k);
    return _e;
  }
  function _(O, z, Z, ne, fe, k, B) {
    z.writelen = ne, z.writecb = B, z.writing = !0, z.sync = !0, z.destroyed ? z.onwrite(new D("write")) : Z ? O._writev(fe, z.onwrite) : O._write(fe, k, z.onwrite), z.sync = !1;
  }
  function j(O, z, Z, ne, fe) {
    --z.pendingcb, Z ? (Ne.nextTick(fe, ne), Ne.nextTick(Q, O, z), O._writableState.errorEmitted = !0, E(O, ne)) : (fe(ne), O._writableState.errorEmitted = !0, E(O, ne), Q(O, z));
  }
  function M(O) {
    O.writing = !1, O.writecb = null, O.length -= O.writelen, O.writelen = 0;
  }
  function ce(O, z) {
    var Z = O._writableState, ne = Z.sync, fe = Z.writecb;
    if (typeof fe != "function") throw new P();
    if (M(Z), z) j(O, Z, ne, z, fe);
    else {
      var k = ue(Z) || O.destroyed;
      !k && !Z.corked && !Z.bufferProcessing && Z.bufferedRequest && J(O, Z), ne ? Ne.nextTick(re, O, Z, k, fe) : re(O, Z, k, fe);
    }
  }
  function re(O, z, Z, ne) {
    Z || ae(O, z), z.pendingcb--, ne(), Q(O, z);
  }
  function ae(O, z) {
    z.length === 0 && z.needDrain && (z.needDrain = !1, O.emit("drain"));
  }
  function J(O, z) {
    z.bufferProcessing = !0;
    var Z = z.bufferedRequest;
    if (O._writev && Z && Z.next) {
      var ne = z.bufferedRequestCount, fe = new Array(ne), k = z.corkedRequestsFree;
      k.entry = Z;
      for (var B = 0, le = !0; Z; )
        fe[B] = Z, Z.isBuf || (le = !1), Z = Z.next, B += 1;
      fe.allBuffers = le, _(O, z, !0, z.length, fe, "", k.finish), z.pendingcb++, z.lastBufferedRequest = null, k.next ? (z.corkedRequestsFree = k.next, k.next = null) : z.corkedRequestsFree = new e(z), z.bufferedRequestCount = 0;
    } else {
      for (; Z; ) {
        var _e = Z.chunk, Me = Z.encoding, Te = Z.callback, Oe = z.objectMode ? 1 : _e.length;
        if (_(O, z, !1, Oe, _e, Me, Te), Z = Z.next, z.bufferedRequestCount--, z.writing)
          break;
      }
      Z === null && (z.lastBufferedRequest = null);
    }
    z.bufferedRequest = Z, z.bufferProcessing = !1;
  }
  $.prototype._write = function(O, z, Z) {
    Z(new L("_write()"));
  }, $.prototype._writev = null, $.prototype.end = function(O, z, Z) {
    var ne = this._writableState;
    return typeof O == "function" ? (Z = O, O = null, z = null) : typeof z == "function" && (Z = z, z = null), O != null && this.write(O, z), ne.corked && (ne.corked = 1, this.uncork()), ne.ending || G(this, ne, Z), this;
  }, Object.defineProperty($.prototype, "writableLength", {
    // making it explicit this property is not enumerable
    // because otherwise some prototype manipulation in
    // userland will fail
    enumerable: !1,
    get: function() {
      return this._writableState.length;
    }
  });
  function ue(O) {
    return O.ending && O.length === 0 && O.bufferedRequest === null && !O.finished && !O.writing;
  }
  function Se(O, z) {
    O._final(function(Z) {
      z.pendingcb--, Z && E(O, Z), z.prefinished = !0, O.emit("prefinish"), Q(O, z);
    });
  }
  function X(O, z) {
    !z.prefinished && !z.finalCalled && (typeof O._final == "function" && !z.destroyed ? (z.pendingcb++, z.finalCalled = !0, Ne.nextTick(Se, O, z)) : (z.prefinished = !0, O.emit("prefinish")));
  }
  function Q(O, z) {
    var Z = ue(z);
    if (Z && (X(O, z), z.pendingcb === 0 && (z.finished = !0, O.emit("finish"), z.autoDestroy))) {
      var ne = O._readableState;
      (!ne || ne.autoDestroy && ne.endEmitted) && O.destroy();
    }
    return Z;
  }
  function G(O, z, Z) {
    z.ending = !0, Q(O, z), Z && (z.finished ? Ne.nextTick(Z) : O.once("finish", Z)), z.ended = !0, O.writable = !1;
  }
  function K(O, z, Z) {
    var ne = O.entry;
    for (O.entry = null; ne; ) {
      var fe = ne.callback;
      z.pendingcb--, fe(Z), ne = ne.next;
    }
    z.corkedRequestsFree.next = O;
  }
  return Object.defineProperty($.prototype, "destroyed", {
    // making it explicit this property is not enumerable
    // because otherwise some prototype manipulation in
    // userland will fail
    enumerable: !1,
    get: function() {
      return this._writableState === void 0 ? !1 : this._writableState.destroyed;
    },
    set: function(z) {
      this._writableState && (this._writableState.destroyed = z);
    }
  }), $.prototype.destroy = f.destroy, $.prototype._undestroy = f.undestroy, $.prototype._destroy = function(O, z) {
    z(O);
  }, ai;
}
var oi, os;
function ir() {
  if (os) return oi;
  os = 1;
  var e = Object.keys || function(h) {
    var p = [];
    for (var d in h) p.push(d);
    return p;
  };
  oi = o;
  var t = ml(), n = yl();
  Gt()(o, t);
  for (var r = e(n.prototype), i = 0; i < r.length; i++) {
    var a = r[i];
    o.prototype[a] || (o.prototype[a] = n.prototype[a]);
  }
  function o(h) {
    if (!(this instanceof o)) return new o(h);
    t.call(this, h), n.call(this, h), this.allowHalfOpen = !0, h && (h.readable === !1 && (this.readable = !1), h.writable === !1 && (this.writable = !1), h.allowHalfOpen === !1 && (this.allowHalfOpen = !1, this.once("end", s)));
  }
  Object.defineProperty(o.prototype, "writableHighWaterMark", {
    // making it explicit this property is not enumerable
    // because otherwise some prototype manipulation in
    // userland will fail
    enumerable: !1,
    get: function() {
      return this._writableState.highWaterMark;
    }
  }), Object.defineProperty(o.prototype, "writableBuffer", {
    // making it explicit this property is not enumerable
    // because otherwise some prototype manipulation in
    // userland will fail
    enumerable: !1,
    get: function() {
      return this._writableState && this._writableState.getBuffer();
    }
  }), Object.defineProperty(o.prototype, "writableLength", {
    // making it explicit this property is not enumerable
    // because otherwise some prototype manipulation in
    // userland will fail
    enumerable: !1,
    get: function() {
      return this._writableState.length;
    }
  });
  function s() {
    this._writableState.ended || Ne.nextTick(f, this);
  }
  function f(h) {
    h.end();
  }
  return Object.defineProperty(o.prototype, "destroyed", {
    // making it explicit this property is not enumerable
    // because otherwise some prototype manipulation in
    // userland will fail
    enumerable: !1,
    get: function() {
      return this._readableState === void 0 || this._writableState === void 0 ? !1 : this._readableState.destroyed && this._writableState.destroyed;
    },
    set: function(p) {
      this._readableState === void 0 || this._writableState === void 0 || (this._readableState.destroyed = p, this._writableState.destroyed = p);
    }
  }), oi;
}
var si = {}, br = { exports: {} };
/*! safe-buffer. MIT License. Feross Aboukhadijeh <https://feross.org/opensource> */
var ss;
function Hu() {
  return ss || (ss = 1, (function(e, t) {
    var n = $t(), r = n.Buffer;
    function i(o, s) {
      for (var f in o)
        s[f] = o[f];
    }
    r.from && r.alloc && r.allocUnsafe && r.allocUnsafeSlow ? e.exports = n : (i(n, t), t.Buffer = a);
    function a(o, s, f) {
      return r(o, s, f);
    }
    a.prototype = Object.create(r.prototype), i(r, a), a.from = function(o, s, f) {
      if (typeof o == "number")
        throw new TypeError("Argument must not be a number");
      return r(o, s, f);
    }, a.alloc = function(o, s, f) {
      if (typeof o != "number")
        throw new TypeError("Argument must be a number");
      var h = r(o);
      return s !== void 0 ? typeof f == "string" ? h.fill(s, f) : h.fill(s) : h.fill(0), h;
    }, a.allocUnsafe = function(o) {
      if (typeof o != "number")
        throw new TypeError("Argument must be a number");
      return r(o);
    }, a.allocUnsafeSlow = function(o) {
      if (typeof o != "number")
        throw new TypeError("Argument must be a number");
      return n.SlowBuffer(o);
    };
  })(br, br.exports)), br.exports;
}
var fs;
function ls() {
  if (fs) return si;
  fs = 1;
  var e = Hu().Buffer, t = e.isEncoding || function(w) {
    switch (w = "" + w, w && w.toLowerCase()) {
      case "hex":
      case "utf8":
      case "utf-8":
      case "ascii":
      case "binary":
      case "base64":
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
      case "raw":
        return !0;
      default:
        return !1;
    }
  };
  function n(w) {
    if (!w) return "utf8";
    for (var x; ; )
      switch (w) {
        case "utf8":
        case "utf-8":
          return "utf8";
        case "ucs2":
        case "ucs-2":
        case "utf16le":
        case "utf-16le":
          return "utf16le";
        case "latin1":
        case "binary":
          return "latin1";
        case "base64":
        case "ascii":
        case "hex":
          return w;
        default:
          if (x) return;
          w = ("" + w).toLowerCase(), x = !0;
      }
  }
  function r(w) {
    var x = n(w);
    if (typeof x != "string" && (e.isEncoding === t || !t(w))) throw new Error("Unknown encoding: " + w);
    return x || w;
  }
  si.StringDecoder = i;
  function i(w) {
    this.encoding = r(w);
    var x;
    switch (this.encoding) {
      case "utf16le":
        this.text = d, this.end = b, x = 4;
        break;
      case "utf8":
        this.fillLast = f, x = 4;
        break;
      case "base64":
        this.text = L, this.end = P, x = 3;
        break;
      default:
        this.write = q, this.end = D;
        return;
    }
    this.lastNeed = 0, this.lastTotal = 0, this.lastChar = e.allocUnsafe(x);
  }
  i.prototype.write = function(w) {
    if (w.length === 0) return "";
    var x, y;
    if (this.lastNeed) {
      if (x = this.fillLast(w), x === void 0) return "";
      y = this.lastNeed, this.lastNeed = 0;
    } else
      y = 0;
    return y < w.length ? x ? x + this.text(w, y) : this.text(w, y) : x || "";
  }, i.prototype.end = p, i.prototype.text = h, i.prototype.fillLast = function(w) {
    if (this.lastNeed <= w.length)
      return w.copy(this.lastChar, this.lastTotal - this.lastNeed, 0, this.lastNeed), this.lastChar.toString(this.encoding, 0, this.lastTotal);
    w.copy(this.lastChar, this.lastTotal - this.lastNeed, 0, w.length), this.lastNeed -= w.length;
  };
  function a(w) {
    return w <= 127 ? 0 : w >> 5 === 6 ? 2 : w >> 4 === 14 ? 3 : w >> 3 === 30 ? 4 : w >> 6 === 2 ? -1 : -2;
  }
  function o(w, x, y) {
    var E = x.length - 1;
    if (E < y) return 0;
    var F = a(x[E]);
    return F >= 0 ? (F > 0 && (w.lastNeed = F - 1), F) : --E < y || F === -2 ? 0 : (F = a(x[E]), F >= 0 ? (F > 0 && (w.lastNeed = F - 2), F) : --E < y || F === -2 ? 0 : (F = a(x[E]), F >= 0 ? (F > 0 && (F === 2 ? F = 0 : w.lastNeed = F - 3), F) : 0));
  }
  function s(w, x, y) {
    if ((x[0] & 192) !== 128)
      return w.lastNeed = 0, "�";
    if (w.lastNeed > 1 && x.length > 1) {
      if ((x[1] & 192) !== 128)
        return w.lastNeed = 1, "�";
      if (w.lastNeed > 2 && x.length > 2 && (x[2] & 192) !== 128)
        return w.lastNeed = 2, "�";
    }
  }
  function f(w) {
    var x = this.lastTotal - this.lastNeed, y = s(this, w);
    if (y !== void 0) return y;
    if (this.lastNeed <= w.length)
      return w.copy(this.lastChar, x, 0, this.lastNeed), this.lastChar.toString(this.encoding, 0, this.lastTotal);
    w.copy(this.lastChar, x, 0, w.length), this.lastNeed -= w.length;
  }
  function h(w, x) {
    var y = o(this, w, x);
    if (!this.lastNeed) return w.toString("utf8", x);
    this.lastTotal = y;
    var E = w.length - (y - this.lastNeed);
    return w.copy(this.lastChar, 0, E), w.toString("utf8", x, E);
  }
  function p(w) {
    var x = w && w.length ? this.write(w) : "";
    return this.lastNeed ? x + "�" : x;
  }
  function d(w, x) {
    if ((w.length - x) % 2 === 0) {
      var y = w.toString("utf16le", x);
      if (y) {
        var E = y.charCodeAt(y.length - 1);
        if (E >= 55296 && E <= 56319)
          return this.lastNeed = 2, this.lastTotal = 4, this.lastChar[0] = w[w.length - 2], this.lastChar[1] = w[w.length - 1], y.slice(0, -1);
      }
      return y;
    }
    return this.lastNeed = 1, this.lastTotal = 2, this.lastChar[0] = w[w.length - 1], w.toString("utf16le", x, w.length - 1);
  }
  function b(w) {
    var x = w && w.length ? this.write(w) : "";
    if (this.lastNeed) {
      var y = this.lastTotal - this.lastNeed;
      return x + this.lastChar.toString("utf16le", 0, y);
    }
    return x;
  }
  function L(w, x) {
    var y = (w.length - x) % 3;
    return y === 0 ? w.toString("base64", x) : (this.lastNeed = 3 - y, this.lastTotal = 3, y === 1 ? this.lastChar[0] = w[w.length - 1] : (this.lastChar[0] = w[w.length - 2], this.lastChar[1] = w[w.length - 1]), w.toString("base64", x, w.length - y));
  }
  function P(w) {
    var x = w && w.length ? this.write(w) : "";
    return this.lastNeed ? x + this.lastChar.toString("base64", 0, 3 - this.lastNeed) : x;
  }
  function q(w) {
    return w.toString(this.encoding);
  }
  function D(w) {
    return w && w.length ? this.write(w) : "";
  }
  return si;
}
var fi, cs;
function Aa() {
  if (cs) return fi;
  cs = 1;
  var e = fr().codes.ERR_STREAM_PREMATURE_CLOSE;
  function t(a) {
    var o = !1;
    return function() {
      if (!o) {
        o = !0;
        for (var s = arguments.length, f = new Array(s), h = 0; h < s; h++)
          f[h] = arguments[h];
        a.apply(this, f);
      }
    };
  }
  function n() {
  }
  function r(a) {
    return a.setHeader && typeof a.abort == "function";
  }
  function i(a, o, s) {
    if (typeof o == "function") return i(a, null, o);
    o || (o = {}), s = t(s || n);
    var f = o.readable || o.readable !== !1 && a.readable, h = o.writable || o.writable !== !1 && a.writable, p = function() {
      a.writable || b();
    }, d = a._writableState && a._writableState.finished, b = function() {
      h = !1, d = !0, f || s.call(a);
    }, L = a._readableState && a._readableState.endEmitted, P = function() {
      f = !1, L = !0, h || s.call(a);
    }, q = function(y) {
      s.call(a, y);
    }, D = function() {
      var y;
      if (f && !L)
        return (!a._readableState || !a._readableState.ended) && (y = new e()), s.call(a, y);
      if (h && !d)
        return (!a._writableState || !a._writableState.ended) && (y = new e()), s.call(a, y);
    }, w = function() {
      a.req.on("finish", b);
    };
    return r(a) ? (a.on("complete", b), a.on("abort", D), a.req ? w() : a.on("request", w)) : h && !a._writableState && (a.on("end", p), a.on("close", p)), a.on("end", P), a.on("finish", b), o.error !== !1 && a.on("error", q), a.on("close", D), function() {
      a.removeListener("complete", b), a.removeListener("abort", D), a.removeListener("request", w), a.req && a.req.removeListener("finish", b), a.removeListener("end", p), a.removeListener("close", p), a.removeListener("finish", b), a.removeListener("end", P), a.removeListener("error", q), a.removeListener("close", D);
    };
  }
  return fi = i, fi;
}
var li, us;
function Gu() {
  if (us) return li;
  us = 1;
  var e;
  function t(y, E, F) {
    return E = n(E), E in y ? Object.defineProperty(y, E, { value: F, enumerable: !0, configurable: !0, writable: !0 }) : y[E] = F, y;
  }
  function n(y) {
    var E = r(y, "string");
    return typeof E == "symbol" ? E : String(E);
  }
  function r(y, E) {
    if (typeof y != "object" || y === null) return y;
    var F = y[Symbol.toPrimitive];
    if (F !== void 0) {
      var N = F.call(y, E);
      if (typeof N != "object") return N;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return (E === "string" ? String : Number)(y);
  }
  var i = Aa(), a = Symbol("lastResolve"), o = Symbol("lastReject"), s = Symbol("error"), f = Symbol("ended"), h = Symbol("lastPromise"), p = Symbol("handlePromise"), d = Symbol("stream");
  function b(y, E) {
    return {
      value: y,
      done: E
    };
  }
  function L(y) {
    var E = y[a];
    if (E !== null) {
      var F = y[d].read();
      F !== null && (y[h] = null, y[a] = null, y[o] = null, E(b(F, !1)));
    }
  }
  function P(y) {
    Ne.nextTick(L, y);
  }
  function q(y, E) {
    return function(F, N) {
      y.then(function() {
        if (E[f]) {
          F(b(void 0, !0));
          return;
        }
        E[p](F, N);
      }, N);
    };
  }
  var D = Object.getPrototypeOf(function() {
  }), w = Object.setPrototypeOf((e = {
    get stream() {
      return this[d];
    },
    next: function() {
      var E = this, F = this[s];
      if (F !== null)
        return Promise.reject(F);
      if (this[f])
        return Promise.resolve(b(void 0, !0));
      if (this[d].destroyed)
        return new Promise(function(H, ie) {
          Ne.nextTick(function() {
            E[s] ? ie(E[s]) : H(b(void 0, !0));
          });
        });
      var N = this[h], S;
      if (N)
        S = new Promise(q(N, this));
      else {
        var $ = this[d].read();
        if ($ !== null)
          return Promise.resolve(b($, !1));
        S = new Promise(this[p]);
      }
      return this[h] = S, S;
    }
  }, t(e, Symbol.asyncIterator, function() {
    return this;
  }), t(e, "return", function() {
    var E = this;
    return new Promise(function(F, N) {
      E[d].destroy(null, function(S) {
        if (S) {
          N(S);
          return;
        }
        F(b(void 0, !0));
      });
    });
  }), e), D), x = function(E) {
    var F, N = Object.create(w, (F = {}, t(F, d, {
      value: E,
      writable: !0
    }), t(F, a, {
      value: null,
      writable: !0
    }), t(F, o, {
      value: null,
      writable: !0
    }), t(F, s, {
      value: null,
      writable: !0
    }), t(F, f, {
      value: E._readableState.endEmitted,
      writable: !0
    }), t(F, p, {
      value: function($, H) {
        var ie = N[d].read();
        ie ? (N[h] = null, N[a] = null, N[o] = null, $(b(ie, !1))) : (N[a] = $, N[o] = H);
      },
      writable: !0
    }), F));
    return N[h] = null, i(E, function(S) {
      if (S && S.code !== "ERR_STREAM_PREMATURE_CLOSE") {
        var $ = N[o];
        $ !== null && (N[h] = null, N[a] = null, N[o] = null, $(S)), N[s] = S;
        return;
      }
      var H = N[a];
      H !== null && (N[h] = null, N[a] = null, N[o] = null, H(b(void 0, !0))), N[f] = !0;
    }), E.on("readable", P.bind(null, N)), N;
  };
  return li = x, li;
}
var ci, hs;
function Zu() {
  return hs || (hs = 1, ci = function() {
    throw new Error("Readable.from is not available in the browser");
  }), ci;
}
var ui, ds;
function ml() {
  if (ds) return ui;
  ds = 1, ui = H;
  var e;
  H.ReadableState = $, ya().EventEmitter;
  var t = function(B, le) {
    return B.listeners(le).length;
  }, n = ol(), r = $t().Buffer, i = (typeof Ct < "u" ? Ct : typeof window < "u" ? window : typeof self < "u" ? self : {}).Uint8Array || function() {
  };
  function a(k) {
    return r.from(k);
  }
  function o(k) {
    return r.isBuffer(k) || k instanceof i;
  }
  var s = Dt(), f;
  s && s.debuglog ? f = s.debuglog("stream") : f = function() {
  };
  var h = $u(), p = gl(), d = xl(), b = d.getHighWaterMark, L = fr().codes, P = L.ERR_INVALID_ARG_TYPE, q = L.ERR_STREAM_PUSH_AFTER_EOF, D = L.ERR_METHOD_NOT_IMPLEMENTED, w = L.ERR_STREAM_UNSHIFT_AFTER_END_EVENT, x, y, E;
  Gt()(H, n);
  var F = p.errorOrDestroy, N = ["error", "close", "destroy", "pause", "resume"];
  function S(k, B, le) {
    if (typeof k.prependListener == "function") return k.prependListener(B, le);
    !k._events || !k._events[B] ? k.on(B, le) : Array.isArray(k._events[B]) ? k._events[B].unshift(le) : k._events[B] = [le, k._events[B]];
  }
  function $(k, B, le) {
    e = e || ir(), k = k || {}, typeof le != "boolean" && (le = B instanceof e), this.objectMode = !!k.objectMode, le && (this.objectMode = this.objectMode || !!k.readableObjectMode), this.highWaterMark = b(this, k, "readableHighWaterMark", le), this.buffer = new h(), this.length = 0, this.pipes = null, this.pipesCount = 0, this.flowing = null, this.ended = !1, this.endEmitted = !1, this.reading = !1, this.sync = !0, this.needReadable = !1, this.emittedReadable = !1, this.readableListening = !1, this.resumeScheduled = !1, this.paused = !0, this.emitClose = k.emitClose !== !1, this.autoDestroy = !!k.autoDestroy, this.destroyed = !1, this.defaultEncoding = k.defaultEncoding || "utf8", this.awaitDrain = 0, this.readingMore = !1, this.decoder = null, this.encoding = null, k.encoding && (x || (x = ls().StringDecoder), this.decoder = new x(k.encoding), this.encoding = k.encoding);
  }
  function H(k) {
    if (e = e || ir(), !(this instanceof H)) return new H(k);
    var B = this instanceof e;
    this._readableState = new $(k, this, B), this.readable = !0, k && (typeof k.read == "function" && (this._read = k.read), typeof k.destroy == "function" && (this._destroy = k.destroy)), n.call(this);
  }
  Object.defineProperty(H.prototype, "destroyed", {
    // making it explicit this property is not enumerable
    // because otherwise some prototype manipulation in
    // userland will fail
    enumerable: !1,
    get: function() {
      return this._readableState === void 0 ? !1 : this._readableState.destroyed;
    },
    set: function(B) {
      this._readableState && (this._readableState.destroyed = B);
    }
  }), H.prototype.destroy = p.destroy, H.prototype._undestroy = p.undestroy, H.prototype._destroy = function(k, B) {
    B(k);
  }, H.prototype.push = function(k, B) {
    var le = this._readableState, _e;
    return le.objectMode ? _e = !0 : typeof k == "string" && (B = B || le.defaultEncoding, B !== le.encoding && (k = r.from(k, B), B = ""), _e = !0), ie(this, k, B, !1, _e);
  }, H.prototype.unshift = function(k) {
    return ie(this, k, null, !0, !1);
  };
  function ie(k, B, le, _e, Me) {
    f("readableAddChunk", B);
    var Te = k._readableState;
    if (B === null)
      Te.reading = !1, ce(k, Te);
    else {
      var Oe;
      if (Me || (Oe = l(Te, B)), Oe)
        F(k, Oe);
      else if (Te.objectMode || B && B.length > 0)
        if (typeof B != "string" && !Te.objectMode && Object.getPrototypeOf(B) !== r.prototype && (B = a(B)), _e)
          Te.endEmitted ? F(k, new w()) : be(k, Te, B, !0);
        else if (Te.ended)
          F(k, new q());
        else {
          if (Te.destroyed)
            return !1;
          Te.reading = !1, Te.decoder && !le ? (B = Te.decoder.write(B), Te.objectMode || B.length !== 0 ? be(k, Te, B, !1) : J(k, Te)) : be(k, Te, B, !1);
        }
      else _e || (Te.reading = !1, J(k, Te));
    }
    return !Te.ended && (Te.length < Te.highWaterMark || Te.length === 0);
  }
  function be(k, B, le, _e) {
    B.flowing && B.length === 0 && !B.sync ? (B.awaitDrain = 0, k.emit("data", le)) : (B.length += B.objectMode ? 1 : le.length, _e ? B.buffer.unshift(le) : B.buffer.push(le), B.needReadable && re(k)), J(k, B);
  }
  function l(k, B) {
    var le;
    return !o(B) && typeof B != "string" && B !== void 0 && !k.objectMode && (le = new P("chunk", ["string", "Buffer", "Uint8Array"], B)), le;
  }
  H.prototype.isPaused = function() {
    return this._readableState.flowing === !1;
  }, H.prototype.setEncoding = function(k) {
    x || (x = ls().StringDecoder);
    var B = new x(k);
    this._readableState.decoder = B, this._readableState.encoding = this._readableState.decoder.encoding;
    for (var le = this._readableState.buffer.head, _e = ""; le !== null; )
      _e += B.write(le.data), le = le.next;
    return this._readableState.buffer.clear(), _e !== "" && this._readableState.buffer.push(_e), this._readableState.length = _e.length, this;
  };
  var _ = 1073741824;
  function j(k) {
    return k >= _ ? k = _ : (k--, k |= k >>> 1, k |= k >>> 2, k |= k >>> 4, k |= k >>> 8, k |= k >>> 16, k++), k;
  }
  function M(k, B) {
    return k <= 0 || B.length === 0 && B.ended ? 0 : B.objectMode ? 1 : k !== k ? B.flowing && B.length ? B.buffer.head.data.length : B.length : (k > B.highWaterMark && (B.highWaterMark = j(k)), k <= B.length ? k : B.ended ? B.length : (B.needReadable = !0, 0));
  }
  H.prototype.read = function(k) {
    f("read", k), k = parseInt(k, 10);
    var B = this._readableState, le = k;
    if (k !== 0 && (B.emittedReadable = !1), k === 0 && B.needReadable && ((B.highWaterMark !== 0 ? B.length >= B.highWaterMark : B.length > 0) || B.ended))
      return f("read: emitReadable", B.length, B.ended), B.length === 0 && B.ended ? Z(this) : re(this), null;
    if (k = M(k, B), k === 0 && B.ended)
      return B.length === 0 && Z(this), null;
    var _e = B.needReadable;
    f("need readable", _e), (B.length === 0 || B.length - k < B.highWaterMark) && (_e = !0, f("length less than watermark", _e)), B.ended || B.reading ? (_e = !1, f("reading or ended", _e)) : _e && (f("do read"), B.reading = !0, B.sync = !0, B.length === 0 && (B.needReadable = !0), this._read(B.highWaterMark), B.sync = !1, B.reading || (k = M(le, B)));
    var Me;
    return k > 0 ? Me = z(k, B) : Me = null, Me === null ? (B.needReadable = B.length <= B.highWaterMark, k = 0) : (B.length -= k, B.awaitDrain = 0), B.length === 0 && (B.ended || (B.needReadable = !0), le !== k && B.ended && Z(this)), Me !== null && this.emit("data", Me), Me;
  };
  function ce(k, B) {
    if (f("onEofChunk"), !B.ended) {
      if (B.decoder) {
        var le = B.decoder.end();
        le && le.length && (B.buffer.push(le), B.length += B.objectMode ? 1 : le.length);
      }
      B.ended = !0, B.sync ? re(k) : (B.needReadable = !1, B.emittedReadable || (B.emittedReadable = !0, ae(k)));
    }
  }
  function re(k) {
    var B = k._readableState;
    f("emitReadable", B.needReadable, B.emittedReadable), B.needReadable = !1, B.emittedReadable || (f("emitReadable", B.flowing), B.emittedReadable = !0, Ne.nextTick(ae, k));
  }
  function ae(k) {
    var B = k._readableState;
    f("emitReadable_", B.destroyed, B.length, B.ended), !B.destroyed && (B.length || B.ended) && (k.emit("readable"), B.emittedReadable = !1), B.needReadable = !B.flowing && !B.ended && B.length <= B.highWaterMark, O(k);
  }
  function J(k, B) {
    B.readingMore || (B.readingMore = !0, Ne.nextTick(ue, k, B));
  }
  function ue(k, B) {
    for (; !B.reading && !B.ended && (B.length < B.highWaterMark || B.flowing && B.length === 0); ) {
      var le = B.length;
      if (f("maybeReadMore read 0"), k.read(0), le === B.length)
        break;
    }
    B.readingMore = !1;
  }
  H.prototype._read = function(k) {
    F(this, new D("_read()"));
  }, H.prototype.pipe = function(k, B) {
    var le = this, _e = this._readableState;
    switch (_e.pipesCount) {
      case 0:
        _e.pipes = k;
        break;
      case 1:
        _e.pipes = [_e.pipes, k];
        break;
      default:
        _e.pipes.push(k);
        break;
    }
    _e.pipesCount += 1, f("pipe count=%d opts=%j", _e.pipesCount, B);
    var Me = (!B || B.end !== !1) && k !== Ne.stdout && k !== Ne.stderr, Te = Me ? Ie : Ee;
    _e.endEmitted ? Ne.nextTick(Te) : le.once("end", Te), k.on("unpipe", Oe);
    function Oe(Re, Pe) {
      f("onunpipe"), Re === le && Pe && Pe.hasUnpiped === !1 && (Pe.hasUnpiped = !0, Ze());
    }
    function Ie() {
      f("onend"), k.end();
    }
    var ge = Se(le);
    k.on("drain", ge);
    var Qe = !1;
    function Ze() {
      f("cleanup"), k.removeListener("close", te), k.removeListener("finish", oe), k.removeListener("drain", ge), k.removeListener("error", We), k.removeListener("unpipe", Oe), le.removeListener("end", Ie), le.removeListener("end", Ee), le.removeListener("data", ze), Qe = !0, _e.awaitDrain && (!k._writableState || k._writableState.needDrain) && ge();
    }
    le.on("data", ze);
    function ze(Re) {
      f("ondata");
      var Pe = k.write(Re);
      f("dest.write", Pe), Pe === !1 && ((_e.pipesCount === 1 && _e.pipes === k || _e.pipesCount > 1 && fe(_e.pipes, k) !== -1) && !Qe && (f("false write response, pause", _e.awaitDrain), _e.awaitDrain++), le.pause());
    }
    function We(Re) {
      f("onerror", Re), Ee(), k.removeListener("error", We), t(k, "error") === 0 && F(k, Re);
    }
    S(k, "error", We);
    function te() {
      k.removeListener("finish", oe), Ee();
    }
    k.once("close", te);
    function oe() {
      f("onfinish"), k.removeListener("close", te), Ee();
    }
    k.once("finish", oe);
    function Ee() {
      f("unpipe"), le.unpipe(k);
    }
    return k.emit("pipe", le), _e.flowing || (f("pipe resume"), le.resume()), k;
  };
  function Se(k) {
    return function() {
      var le = k._readableState;
      f("pipeOnDrain", le.awaitDrain), le.awaitDrain && le.awaitDrain--, le.awaitDrain === 0 && t(k, "data") && (le.flowing = !0, O(k));
    };
  }
  H.prototype.unpipe = function(k) {
    var B = this._readableState, le = {
      hasUnpiped: !1
    };
    if (B.pipesCount === 0) return this;
    if (B.pipesCount === 1)
      return k && k !== B.pipes ? this : (k || (k = B.pipes), B.pipes = null, B.pipesCount = 0, B.flowing = !1, k && k.emit("unpipe", this, le), this);
    if (!k) {
      var _e = B.pipes, Me = B.pipesCount;
      B.pipes = null, B.pipesCount = 0, B.flowing = !1;
      for (var Te = 0; Te < Me; Te++) _e[Te].emit("unpipe", this, {
        hasUnpiped: !1
      });
      return this;
    }
    var Oe = fe(B.pipes, k);
    return Oe === -1 ? this : (B.pipes.splice(Oe, 1), B.pipesCount -= 1, B.pipesCount === 1 && (B.pipes = B.pipes[0]), k.emit("unpipe", this, le), this);
  }, H.prototype.on = function(k, B) {
    var le = n.prototype.on.call(this, k, B), _e = this._readableState;
    return k === "data" ? (_e.readableListening = this.listenerCount("readable") > 0, _e.flowing !== !1 && this.resume()) : k === "readable" && !_e.endEmitted && !_e.readableListening && (_e.readableListening = _e.needReadable = !0, _e.flowing = !1, _e.emittedReadable = !1, f("on readable", _e.length, _e.reading), _e.length ? re(this) : _e.reading || Ne.nextTick(Q, this)), le;
  }, H.prototype.addListener = H.prototype.on, H.prototype.removeListener = function(k, B) {
    var le = n.prototype.removeListener.call(this, k, B);
    return k === "readable" && Ne.nextTick(X, this), le;
  }, H.prototype.removeAllListeners = function(k) {
    var B = n.prototype.removeAllListeners.apply(this, arguments);
    return (k === "readable" || k === void 0) && Ne.nextTick(X, this), B;
  };
  function X(k) {
    var B = k._readableState;
    B.readableListening = k.listenerCount("readable") > 0, B.resumeScheduled && !B.paused ? B.flowing = !0 : k.listenerCount("data") > 0 && k.resume();
  }
  function Q(k) {
    f("readable nexttick read 0"), k.read(0);
  }
  H.prototype.resume = function() {
    var k = this._readableState;
    return k.flowing || (f("resume"), k.flowing = !k.readableListening, G(this, k)), k.paused = !1, this;
  };
  function G(k, B) {
    B.resumeScheduled || (B.resumeScheduled = !0, Ne.nextTick(K, k, B));
  }
  function K(k, B) {
    f("resume", B.reading), B.reading || k.read(0), B.resumeScheduled = !1, k.emit("resume"), O(k), B.flowing && !B.reading && k.read(0);
  }
  H.prototype.pause = function() {
    return f("call pause flowing=%j", this._readableState.flowing), this._readableState.flowing !== !1 && (f("pause"), this._readableState.flowing = !1, this.emit("pause")), this._readableState.paused = !0, this;
  };
  function O(k) {
    var B = k._readableState;
    for (f("flow", B.flowing); B.flowing && k.read() !== null; ) ;
  }
  H.prototype.wrap = function(k) {
    var B = this, le = this._readableState, _e = !1;
    k.on("end", function() {
      if (f("wrapped end"), le.decoder && !le.ended) {
        var Oe = le.decoder.end();
        Oe && Oe.length && B.push(Oe);
      }
      B.push(null);
    }), k.on("data", function(Oe) {
      if (f("wrapped data"), le.decoder && (Oe = le.decoder.write(Oe)), !(le.objectMode && Oe == null) && !(!le.objectMode && (!Oe || !Oe.length))) {
        var Ie = B.push(Oe);
        Ie || (_e = !0, k.pause());
      }
    });
    for (var Me in k)
      this[Me] === void 0 && typeof k[Me] == "function" && (this[Me] = /* @__PURE__ */ (function(Ie) {
        return function() {
          return k[Ie].apply(k, arguments);
        };
      })(Me));
    for (var Te = 0; Te < N.length; Te++)
      k.on(N[Te], this.emit.bind(this, N[Te]));
    return this._read = function(Oe) {
      f("wrapped _read", Oe), _e && (_e = !1, k.resume());
    }, this;
  }, typeof Symbol == "function" && (H.prototype[Symbol.asyncIterator] = function() {
    return y === void 0 && (y = Gu()), y(this);
  }), Object.defineProperty(H.prototype, "readableHighWaterMark", {
    // making it explicit this property is not enumerable
    // because otherwise some prototype manipulation in
    // userland will fail
    enumerable: !1,
    get: function() {
      return this._readableState.highWaterMark;
    }
  }), Object.defineProperty(H.prototype, "readableBuffer", {
    // making it explicit this property is not enumerable
    // because otherwise some prototype manipulation in
    // userland will fail
    enumerable: !1,
    get: function() {
      return this._readableState && this._readableState.buffer;
    }
  }), Object.defineProperty(H.prototype, "readableFlowing", {
    // making it explicit this property is not enumerable
    // because otherwise some prototype manipulation in
    // userland will fail
    enumerable: !1,
    get: function() {
      return this._readableState.flowing;
    },
    set: function(B) {
      this._readableState && (this._readableState.flowing = B);
    }
  }), H._fromList = z, Object.defineProperty(H.prototype, "readableLength", {
    // making it explicit this property is not enumerable
    // because otherwise some prototype manipulation in
    // userland will fail
    enumerable: !1,
    get: function() {
      return this._readableState.length;
    }
  });
  function z(k, B) {
    if (B.length === 0) return null;
    var le;
    return B.objectMode ? le = B.buffer.shift() : !k || k >= B.length ? (B.decoder ? le = B.buffer.join("") : B.buffer.length === 1 ? le = B.buffer.first() : le = B.buffer.concat(B.length), B.buffer.clear()) : le = B.buffer.consume(k, B.decoder), le;
  }
  function Z(k) {
    var B = k._readableState;
    f("endReadable", B.endEmitted), B.endEmitted || (B.ended = !0, Ne.nextTick(ne, B, k));
  }
  function ne(k, B) {
    if (f("endReadableNT", k.endEmitted, k.length), !k.endEmitted && k.length === 0 && (k.endEmitted = !0, B.readable = !1, B.emit("end"), k.autoDestroy)) {
      var le = B._writableState;
      (!le || le.autoDestroy && le.finished) && B.destroy();
    }
  }
  typeof Symbol == "function" && (H.from = function(k, B) {
    return E === void 0 && (E = Zu()), E(H, k, B);
  });
  function fe(k, B) {
    for (var le = 0, _e = k.length; le < _e; le++)
      if (k[le] === B) return le;
    return -1;
  }
  return ui;
}
var hi, ps;
function bl() {
  if (ps) return hi;
  ps = 1, hi = s;
  var e = fr().codes, t = e.ERR_METHOD_NOT_IMPLEMENTED, n = e.ERR_MULTIPLE_CALLBACK, r = e.ERR_TRANSFORM_ALREADY_TRANSFORMING, i = e.ERR_TRANSFORM_WITH_LENGTH_0, a = ir();
  Gt()(s, a);
  function o(p, d) {
    var b = this._transformState;
    b.transforming = !1;
    var L = b.writecb;
    if (L === null)
      return this.emit("error", new n());
    b.writechunk = null, b.writecb = null, d != null && this.push(d), L(p);
    var P = this._readableState;
    P.reading = !1, (P.needReadable || P.length < P.highWaterMark) && this._read(P.highWaterMark);
  }
  function s(p) {
    if (!(this instanceof s)) return new s(p);
    a.call(this, p), this._transformState = {
      afterTransform: o.bind(this),
      needTransform: !1,
      transforming: !1,
      writecb: null,
      writechunk: null,
      writeencoding: null
    }, this._readableState.needReadable = !0, this._readableState.sync = !1, p && (typeof p.transform == "function" && (this._transform = p.transform), typeof p.flush == "function" && (this._flush = p.flush)), this.on("prefinish", f);
  }
  function f() {
    var p = this;
    typeof this._flush == "function" && !this._readableState.destroyed ? this._flush(function(d, b) {
      h(p, d, b);
    }) : h(this, null, null);
  }
  s.prototype.push = function(p, d) {
    return this._transformState.needTransform = !1, a.prototype.push.call(this, p, d);
  }, s.prototype._transform = function(p, d, b) {
    b(new t("_transform()"));
  }, s.prototype._write = function(p, d, b) {
    var L = this._transformState;
    if (L.writecb = b, L.writechunk = p, L.writeencoding = d, !L.transforming) {
      var P = this._readableState;
      (L.needTransform || P.needReadable || P.length < P.highWaterMark) && this._read(P.highWaterMark);
    }
  }, s.prototype._read = function(p) {
    var d = this._transformState;
    d.writechunk !== null && !d.transforming ? (d.transforming = !0, this._transform(d.writechunk, d.writeencoding, d.afterTransform)) : d.needTransform = !0;
  }, s.prototype._destroy = function(p, d) {
    a.prototype._destroy.call(this, p, function(b) {
      d(b);
    });
  };
  function h(p, d, b) {
    if (d) return p.emit("error", d);
    if (b != null && p.push(b), p._writableState.length) throw new i();
    if (p._transformState.transforming) throw new r();
    return p.push(null);
  }
  return hi;
}
var di, gs;
function Xu() {
  if (gs) return di;
  gs = 1, di = t;
  var e = bl();
  Gt()(t, e);
  function t(n) {
    if (!(this instanceof t)) return new t(n);
    e.call(this, n);
  }
  return t.prototype._transform = function(n, r, i) {
    i(null, n);
  }, di;
}
var pi, xs;
function Vu() {
  if (xs) return pi;
  xs = 1;
  var e;
  function t(b) {
    var L = !1;
    return function() {
      L || (L = !0, b.apply(void 0, arguments));
    };
  }
  var n = fr().codes, r = n.ERR_MISSING_ARGS, i = n.ERR_STREAM_DESTROYED;
  function a(b) {
    if (b) throw b;
  }
  function o(b) {
    return b.setHeader && typeof b.abort == "function";
  }
  function s(b, L, P, q) {
    q = t(q);
    var D = !1;
    b.on("close", function() {
      D = !0;
    }), e === void 0 && (e = Aa()), e(b, {
      readable: L,
      writable: P
    }, function(x) {
      if (x) return q(x);
      D = !0, q();
    });
    var w = !1;
    return function(x) {
      if (!D && !w) {
        if (w = !0, o(b)) return b.abort();
        if (typeof b.destroy == "function") return b.destroy();
        q(x || new i("pipe"));
      }
    };
  }
  function f(b) {
    b();
  }
  function h(b, L) {
    return b.pipe(L);
  }
  function p(b) {
    return !b.length || typeof b[b.length - 1] != "function" ? a : b.pop();
  }
  function d() {
    for (var b = arguments.length, L = new Array(b), P = 0; P < b; P++)
      L[P] = arguments[P];
    var q = p(L);
    if (Array.isArray(L[0]) && (L = L[0]), L.length < 2)
      throw new r("streams");
    var D, w = L.map(function(x, y) {
      var E = y < L.length - 1, F = y > 0;
      return s(x, E, F, function(N) {
        D || (D = N), N && w.forEach(f), !E && (w.forEach(f), q(D));
      });
    });
    return L.reduce(h);
  }
  return pi = d, pi;
}
var gi, ys;
function wl() {
  if (ys) return gi;
  ys = 1, gi = n;
  var e = ya().EventEmitter, t = Gt();
  t(n, e), n.Readable = ml(), n.Writable = yl(), n.Duplex = ir(), n.Transform = bl(), n.PassThrough = Xu(), n.finished = Aa(), n.pipeline = Vu(), n.Stream = n;
  function n() {
    e.call(this);
  }
  return n.prototype.pipe = function(r, i) {
    var a = this;
    function o(L) {
      r.writable && r.write(L) === !1 && a.pause && a.pause();
    }
    a.on("data", o);
    function s() {
      a.readable && a.resume && a.resume();
    }
    r.on("drain", s), !r._isStdio && (!i || i.end !== !1) && (a.on("end", h), a.on("close", p));
    var f = !1;
    function h() {
      f || (f = !0, r.end());
    }
    function p() {
      f || (f = !0, typeof r.destroy == "function" && r.destroy());
    }
    function d(L) {
      if (b(), e.listenerCount(this, "error") === 0)
        throw L;
    }
    a.on("error", d), r.on("error", d);
    function b() {
      a.removeListener("data", o), r.removeListener("drain", s), a.removeListener("end", h), a.removeListener("close", p), a.removeListener("error", d), r.removeListener("error", d), a.removeListener("end", b), a.removeListener("close", b), r.removeListener("close", b);
    }
    return a.on("end", b), a.on("close", b), r.on("close", b), r.emit("pipe", a), r;
  }, gi;
}
var Ku = wl();
const Yu = /* @__PURE__ */ Lr(Ku);
var xi = {}, yi = {}, mi = { exports: {} }, bi = {}, ms;
function vl() {
  if (ms) return bi;
  ms = 1;
  function e(x) {
    "@babel/helpers - typeof";
    return e = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(y) {
      return typeof y;
    } : function(y) {
      return y && typeof Symbol == "function" && y.constructor === Symbol && y !== Symbol.prototype ? "symbol" : typeof y;
    }, e(x);
  }
  function t(x, y, E) {
    return Object.defineProperty(x, "prototype", { writable: !1 }), x;
  }
  function n(x, y) {
    if (!(x instanceof y))
      throw new TypeError("Cannot call a class as a function");
  }
  function r(x, y) {
    if (typeof y != "function" && y !== null)
      throw new TypeError("Super expression must either be null or a function");
    x.prototype = Object.create(y && y.prototype, { constructor: { value: x, writable: !0, configurable: !0 } }), Object.defineProperty(x, "prototype", { writable: !1 }), y && i(x, y);
  }
  function i(x, y) {
    return i = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(F, N) {
      return F.__proto__ = N, F;
    }, i(x, y);
  }
  function a(x) {
    var y = f();
    return function() {
      var F = h(x), N;
      if (y) {
        var S = h(this).constructor;
        N = Reflect.construct(F, arguments, S);
      } else
        N = F.apply(this, arguments);
      return o(this, N);
    };
  }
  function o(x, y) {
    if (y && (e(y) === "object" || typeof y == "function"))
      return y;
    if (y !== void 0)
      throw new TypeError("Derived constructors may only return object or undefined");
    return s(x);
  }
  function s(x) {
    if (x === void 0)
      throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return x;
  }
  function f() {
    if (typeof Reflect > "u" || !Reflect.construct || Reflect.construct.sham) return !1;
    if (typeof Proxy == "function") return !0;
    try {
      return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
      })), !0;
    } catch {
      return !1;
    }
  }
  function h(x) {
    return h = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(E) {
      return E.__proto__ || Object.getPrototypeOf(E);
    }, h(x);
  }
  var p = {}, d, b;
  function L(x, y, E) {
    E || (E = Error);
    function F(S, $, H) {
      return typeof y == "string" ? y : y(S, $, H);
    }
    var N = /* @__PURE__ */ (function(S) {
      r(H, S);
      var $ = a(H);
      function H(ie, be, l) {
        var _;
        return n(this, H), _ = $.call(this, F(ie, be, l)), _.code = x, _;
      }
      return t(H);
    })(E);
    p[x] = N;
  }
  function P(x, y) {
    if (Array.isArray(x)) {
      var E = x.length;
      return x = x.map(function(F) {
        return String(F);
      }), E > 2 ? "one of ".concat(y, " ").concat(x.slice(0, E - 1).join(", "), ", or ") + x[E - 1] : E === 2 ? "one of ".concat(y, " ").concat(x[0], " or ").concat(x[1]) : "of ".concat(y, " ").concat(x[0]);
    } else
      return "of ".concat(y, " ").concat(String(x));
  }
  function q(x, y, E) {
    return x.substr(0, y.length) === y;
  }
  function D(x, y, E) {
    return (E === void 0 || E > x.length) && (E = x.length), x.substring(E - y.length, E) === y;
  }
  function w(x, y, E) {
    return typeof E != "number" && (E = 0), E + y.length > x.length ? !1 : x.indexOf(y, E) !== -1;
  }
  return L("ERR_AMBIGUOUS_ARGUMENT", 'The "%s" argument is ambiguous. %s', TypeError), L("ERR_INVALID_ARG_TYPE", function(x, y, E) {
    d === void 0 && (d = Ir()), d(typeof x == "string", "'name' must be a string");
    var F;
    typeof y == "string" && q(y, "not ") ? (F = "must not be", y = y.replace(/^not /, "")) : F = "must be";
    var N;
    if (D(x, " argument"))
      N = "The ".concat(x, " ").concat(F, " ").concat(P(y, "type"));
    else {
      var S = w(x, ".") ? "property" : "argument";
      N = 'The "'.concat(x, '" ').concat(S, " ").concat(F, " ").concat(P(y, "type"));
    }
    return N += ". Received type ".concat(e(E)), N;
  }, TypeError), L("ERR_INVALID_ARG_VALUE", function(x, y) {
    var E = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "is invalid";
    b === void 0 && (b = Dt());
    var F = b.inspect(y);
    return F.length > 128 && (F = "".concat(F.slice(0, 128), "...")), "The argument '".concat(x, "' ").concat(E, ". Received ").concat(F);
  }, TypeError), L("ERR_INVALID_RETURN_VALUE", function(x, y, E) {
    var F;
    return E && E.constructor && E.constructor.name ? F = "instance of ".concat(E.constructor.name) : F = "type ".concat(e(E)), "Expected ".concat(x, ' to be returned from the "').concat(y, '"') + " function but got ".concat(F, ".");
  }, TypeError), L("ERR_MISSING_ARGS", function() {
    for (var x = arguments.length, y = new Array(x), E = 0; E < x; E++)
      y[E] = arguments[E];
    d === void 0 && (d = Ir()), d(y.length > 0, "At least one arg needs to be specified");
    var F = "The ", N = y.length;
    switch (y = y.map(function(S) {
      return '"'.concat(S, '"');
    }), N) {
      case 1:
        F += "".concat(y[0], " argument");
        break;
      case 2:
        F += "".concat(y[0], " and ").concat(y[1], " arguments");
        break;
      default:
        F += y.slice(0, N - 1).join(", "), F += ", and ".concat(y[N - 1], " arguments");
        break;
    }
    return "".concat(F, " must be specified");
  }, TypeError), bi.codes = p, bi;
}
var wi, bs;
function Ju() {
  if (bs) return wi;
  bs = 1;
  function e(J, ue) {
    var Se = Object.keys(J);
    if (Object.getOwnPropertySymbols) {
      var X = Object.getOwnPropertySymbols(J);
      ue && (X = X.filter(function(Q) {
        return Object.getOwnPropertyDescriptor(J, Q).enumerable;
      })), Se.push.apply(Se, X);
    }
    return Se;
  }
  function t(J) {
    for (var ue = 1; ue < arguments.length; ue++) {
      var Se = arguments[ue] != null ? arguments[ue] : {};
      ue % 2 ? e(Object(Se), !0).forEach(function(X) {
        n(J, X, Se[X]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(J, Object.getOwnPropertyDescriptors(Se)) : e(Object(Se)).forEach(function(X) {
        Object.defineProperty(J, X, Object.getOwnPropertyDescriptor(Se, X));
      });
    }
    return J;
  }
  function n(J, ue, Se) {
    return ue = o(ue), ue in J ? Object.defineProperty(J, ue, { value: Se, enumerable: !0, configurable: !0, writable: !0 }) : J[ue] = Se, J;
  }
  function r(J, ue) {
    if (!(J instanceof ue))
      throw new TypeError("Cannot call a class as a function");
  }
  function i(J, ue) {
    for (var Se = 0; Se < ue.length; Se++) {
      var X = ue[Se];
      X.enumerable = X.enumerable || !1, X.configurable = !0, "value" in X && (X.writable = !0), Object.defineProperty(J, o(X.key), X);
    }
  }
  function a(J, ue, Se) {
    return ue && i(J.prototype, ue), Object.defineProperty(J, "prototype", { writable: !1 }), J;
  }
  function o(J) {
    var ue = s(J, "string");
    return x(ue) === "symbol" ? ue : String(ue);
  }
  function s(J, ue) {
    if (x(J) !== "object" || J === null) return J;
    var Se = J[Symbol.toPrimitive];
    if (Se !== void 0) {
      var X = Se.call(J, ue);
      if (x(X) !== "object") return X;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return String(J);
  }
  function f(J, ue) {
    if (typeof ue != "function" && ue !== null)
      throw new TypeError("Super expression must either be null or a function");
    J.prototype = Object.create(ue && ue.prototype, { constructor: { value: J, writable: !0, configurable: !0 } }), Object.defineProperty(J, "prototype", { writable: !1 }), ue && D(J, ue);
  }
  function h(J) {
    var ue = P();
    return function() {
      var X = w(J), Q;
      if (ue) {
        var G = w(this).constructor;
        Q = Reflect.construct(X, arguments, G);
      } else
        Q = X.apply(this, arguments);
      return p(this, Q);
    };
  }
  function p(J, ue) {
    if (ue && (x(ue) === "object" || typeof ue == "function"))
      return ue;
    if (ue !== void 0)
      throw new TypeError("Derived constructors may only return object or undefined");
    return d(J);
  }
  function d(J) {
    if (J === void 0)
      throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return J;
  }
  function b(J) {
    var ue = typeof Map == "function" ? /* @__PURE__ */ new Map() : void 0;
    return b = function(X) {
      if (X === null || !q(X)) return X;
      if (typeof X != "function")
        throw new TypeError("Super expression must either be null or a function");
      if (typeof ue < "u") {
        if (ue.has(X)) return ue.get(X);
        ue.set(X, Q);
      }
      function Q() {
        return L(X, arguments, w(this).constructor);
      }
      return Q.prototype = Object.create(X.prototype, { constructor: { value: Q, enumerable: !1, writable: !0, configurable: !0 } }), D(Q, X);
    }, b(J);
  }
  function L(J, ue, Se) {
    return P() ? L = Reflect.construct.bind() : L = function(Q, G, K) {
      var O = [null];
      O.push.apply(O, G);
      var z = Function.bind.apply(Q, O), Z = new z();
      return K && D(Z, K.prototype), Z;
    }, L.apply(null, arguments);
  }
  function P() {
    if (typeof Reflect > "u" || !Reflect.construct || Reflect.construct.sham) return !1;
    if (typeof Proxy == "function") return !0;
    try {
      return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
      })), !0;
    } catch {
      return !1;
    }
  }
  function q(J) {
    return Function.toString.call(J).indexOf("[native code]") !== -1;
  }
  function D(J, ue) {
    return D = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(X, Q) {
      return X.__proto__ = Q, X;
    }, D(J, ue);
  }
  function w(J) {
    return w = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(Se) {
      return Se.__proto__ || Object.getPrototypeOf(Se);
    }, w(J);
  }
  function x(J) {
    "@babel/helpers - typeof";
    return x = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(ue) {
      return typeof ue;
    } : function(ue) {
      return ue && typeof Symbol == "function" && ue.constructor === Symbol && ue !== Symbol.prototype ? "symbol" : typeof ue;
    }, x(J);
  }
  var y = Dt(), E = y.inspect, F = vl(), N = F.codes.ERR_INVALID_ARG_TYPE;
  function S(J, ue, Se) {
    return (Se === void 0 || Se > J.length) && (Se = J.length), J.substring(Se - ue.length, Se) === ue;
  }
  function $(J, ue) {
    if (ue = Math.floor(ue), J.length == 0 || ue == 0) return "";
    var Se = J.length * ue;
    for (ue = Math.floor(Math.log(ue) / Math.log(2)); ue; )
      J += J, ue--;
    return J += J.substring(0, Se - J.length), J;
  }
  var H = "", ie = "", be = "", l = "", _ = {
    deepStrictEqual: "Expected values to be strictly deep-equal:",
    strictEqual: "Expected values to be strictly equal:",
    strictEqualObject: 'Expected "actual" to be reference-equal to "expected":',
    deepEqual: "Expected values to be loosely deep-equal:",
    equal: "Expected values to be loosely equal:",
    notDeepStrictEqual: 'Expected "actual" not to be strictly deep-equal to:',
    notStrictEqual: 'Expected "actual" to be strictly unequal to:',
    notStrictEqualObject: 'Expected "actual" not to be reference-equal to "expected":',
    notDeepEqual: 'Expected "actual" not to be loosely deep-equal to:',
    notEqual: 'Expected "actual" to be loosely unequal to:',
    notIdentical: "Values identical but not reference-equal:"
  }, j = 10;
  function M(J) {
    var ue = Object.keys(J), Se = Object.create(Object.getPrototypeOf(J));
    return ue.forEach(function(X) {
      Se[X] = J[X];
    }), Object.defineProperty(Se, "message", {
      value: J.message
    }), Se;
  }
  function ce(J) {
    return E(J, {
      compact: !1,
      customInspect: !1,
      depth: 1e3,
      maxArrayLength: 1 / 0,
      // Assert compares only enumerable properties (with a few exceptions).
      showHidden: !1,
      // Having a long line as error is better than wrapping the line for
      // comparison for now.
      // TODO(BridgeAR): `breakLength` should be limited as soon as soon as we
      // have meta information about the inspected properties (i.e., know where
      // in what line the property starts and ends).
      breakLength: 1 / 0,
      // Assert does not detect proxies currently.
      showProxy: !1,
      sorted: !0,
      // Inspect getters as we also check them when comparing entries.
      getters: !0
    });
  }
  function re(J, ue, Se) {
    var X = "", Q = "", G = 0, K = "", O = !1, z = ce(J), Z = z.split(`
`), ne = ce(ue).split(`
`), fe = 0, k = "";
    if (Se === "strictEqual" && x(J) === "object" && x(ue) === "object" && J !== null && ue !== null && (Se = "strictEqualObject"), Z.length === 1 && ne.length === 1 && Z[0] !== ne[0]) {
      var B = Z[0].length + ne[0].length;
      if (B <= j) {
        if ((x(J) !== "object" || J === null) && (x(ue) !== "object" || ue === null) && (J !== 0 || ue !== 0))
          return "".concat(_[Se], `

`) + "".concat(Z[0], " !== ").concat(ne[0], `
`);
      } else if (Se !== "strictEqualObject") {
        var le = Ne.stderr && Ne.stderr.isTTY ? Ne.stderr.columns : 80;
        if (B < le) {
          for (; Z[0][fe] === ne[0][fe]; )
            fe++;
          fe > 2 && (k = `
  `.concat($(" ", fe), "^"), fe = 0);
        }
      }
    }
    for (var _e = Z[Z.length - 1], Me = ne[ne.length - 1]; _e === Me && (fe++ < 2 ? K = `
  `.concat(_e).concat(K) : X = _e, Z.pop(), ne.pop(), !(Z.length === 0 || ne.length === 0)); )
      _e = Z[Z.length - 1], Me = ne[ne.length - 1];
    var Te = Math.max(Z.length, ne.length);
    if (Te === 0) {
      var Oe = z.split(`
`);
      if (Oe.length > 30)
        for (Oe[26] = "".concat(H, "...").concat(l); Oe.length > 27; )
          Oe.pop();
      return "".concat(_.notIdentical, `

`).concat(Oe.join(`
`), `
`);
    }
    fe > 3 && (K = `
`.concat(H, "...").concat(l).concat(K), O = !0), X !== "" && (K = `
  `.concat(X).concat(K), X = "");
    var Ie = 0, ge = _[Se] + `
`.concat(ie, "+ actual").concat(l, " ").concat(be, "- expected").concat(l), Qe = " ".concat(H, "...").concat(l, " Lines skipped");
    for (fe = 0; fe < Te; fe++) {
      var Ze = fe - G;
      if (Z.length < fe + 1)
        Ze > 1 && fe > 2 && (Ze > 4 ? (Q += `
`.concat(H, "...").concat(l), O = !0) : Ze > 3 && (Q += `
  `.concat(ne[fe - 2]), Ie++), Q += `
  `.concat(ne[fe - 1]), Ie++), G = fe, X += `
`.concat(be, "-").concat(l, " ").concat(ne[fe]), Ie++;
      else if (ne.length < fe + 1)
        Ze > 1 && fe > 2 && (Ze > 4 ? (Q += `
`.concat(H, "...").concat(l), O = !0) : Ze > 3 && (Q += `
  `.concat(Z[fe - 2]), Ie++), Q += `
  `.concat(Z[fe - 1]), Ie++), G = fe, Q += `
`.concat(ie, "+").concat(l, " ").concat(Z[fe]), Ie++;
      else {
        var ze = ne[fe], We = Z[fe], te = We !== ze && (!S(We, ",") || We.slice(0, -1) !== ze);
        te && S(ze, ",") && ze.slice(0, -1) === We && (te = !1, We += ","), te ? (Ze > 1 && fe > 2 && (Ze > 4 ? (Q += `
`.concat(H, "...").concat(l), O = !0) : Ze > 3 && (Q += `
  `.concat(Z[fe - 2]), Ie++), Q += `
  `.concat(Z[fe - 1]), Ie++), G = fe, Q += `
`.concat(ie, "+").concat(l, " ").concat(We), X += `
`.concat(be, "-").concat(l, " ").concat(ze), Ie += 2) : (Q += X, X = "", (Ze === 1 || fe === 0) && (Q += `
  `.concat(We), Ie++));
      }
      if (Ie > 20 && fe < Te - 2)
        return "".concat(ge).concat(Qe, `
`).concat(Q, `
`).concat(H, "...").concat(l).concat(X, `
`) + "".concat(H, "...").concat(l);
    }
    return "".concat(ge).concat(O ? Qe : "", `
`).concat(Q).concat(X).concat(K).concat(k);
  }
  var ae = /* @__PURE__ */ (function(J, ue) {
    f(X, J);
    var Se = h(X);
    function X(Q) {
      var G;
      if (r(this, X), x(Q) !== "object" || Q === null)
        throw new N("options", "Object", Q);
      var K = Q.message, O = Q.operator, z = Q.stackStartFn, Z = Q.actual, ne = Q.expected, fe = Error.stackTraceLimit;
      if (Error.stackTraceLimit = 0, K != null)
        G = Se.call(this, String(K));
      else if (Ne.stderr && Ne.stderr.isTTY && (Ne.stderr && Ne.stderr.getColorDepth && Ne.stderr.getColorDepth() !== 1 ? (H = "\x1B[34m", ie = "\x1B[32m", l = "\x1B[39m", be = "\x1B[31m") : (H = "", ie = "", l = "", be = "")), x(Z) === "object" && Z !== null && x(ne) === "object" && ne !== null && "stack" in Z && Z instanceof Error && "stack" in ne && ne instanceof Error && (Z = M(Z), ne = M(ne)), O === "deepStrictEqual" || O === "strictEqual")
        G = Se.call(this, re(Z, ne, O));
      else if (O === "notDeepStrictEqual" || O === "notStrictEqual") {
        var k = _[O], B = ce(Z).split(`
`);
        if (O === "notStrictEqual" && x(Z) === "object" && Z !== null && (k = _.notStrictEqualObject), B.length > 30)
          for (B[26] = "".concat(H, "...").concat(l); B.length > 27; )
            B.pop();
        B.length === 1 ? G = Se.call(this, "".concat(k, " ").concat(B[0])) : G = Se.call(this, "".concat(k, `

`).concat(B.join(`
`), `
`));
      } else {
        var le = ce(Z), _e = "", Me = _[O];
        O === "notDeepEqual" || O === "notEqual" ? (le = "".concat(_[O], `

`).concat(le), le.length > 1024 && (le = "".concat(le.slice(0, 1021), "..."))) : (_e = "".concat(ce(ne)), le.length > 512 && (le = "".concat(le.slice(0, 509), "...")), _e.length > 512 && (_e = "".concat(_e.slice(0, 509), "...")), O === "deepEqual" || O === "equal" ? le = "".concat(Me, `

`).concat(le, `

should equal

`) : _e = " ".concat(O, " ").concat(_e)), G = Se.call(this, "".concat(le).concat(_e));
      }
      return Error.stackTraceLimit = fe, G.generatedMessage = !K, Object.defineProperty(d(G), "name", {
        value: "AssertionError [ERR_ASSERTION]",
        enumerable: !1,
        writable: !0,
        configurable: !0
      }), G.code = "ERR_ASSERTION", G.actual = Z, G.expected = ne, G.operator = O, Error.captureStackTrace && Error.captureStackTrace(d(G), z), G.stack, G.name = "AssertionError", p(G);
    }
    return a(X, [{
      key: "toString",
      value: function() {
        return "".concat(this.name, " [").concat(this.code, "]: ").concat(this.message);
      }
    }, {
      key: ue,
      value: function(G, K) {
        return E(this, t(t({}, K), {}, {
          customInspect: !1,
          depth: 0
        }));
      }
    }]), X;
  })(/* @__PURE__ */ b(Error), E.custom);
  return wi = ae, wi;
}
var vi, ws;
function _l() {
  if (ws) return vi;
  ws = 1;
  var e = Object.prototype.toString;
  return vi = function(n) {
    var r = e.call(n), i = r === "[object Arguments]";
    return i || (i = r !== "[object Array]" && n !== null && typeof n == "object" && typeof n.length == "number" && n.length >= 0 && e.call(n.callee) === "[object Function]"), i;
  }, vi;
}
var _i, vs;
function Qu() {
  if (vs) return _i;
  vs = 1;
  var e;
  if (!Object.keys) {
    var t = Object.prototype.hasOwnProperty, n = Object.prototype.toString, r = _l(), i = Object.prototype.propertyIsEnumerable, a = !i.call({ toString: null }, "toString"), o = i.call(function() {
    }, "prototype"), s = [
      "toString",
      "toLocaleString",
      "valueOf",
      "hasOwnProperty",
      "isPrototypeOf",
      "propertyIsEnumerable",
      "constructor"
    ], f = function(b) {
      var L = b.constructor;
      return L && L.prototype === b;
    }, h = {
      $applicationCache: !0,
      $console: !0,
      $external: !0,
      $frame: !0,
      $frameElement: !0,
      $frames: !0,
      $innerHeight: !0,
      $innerWidth: !0,
      $onmozfullscreenchange: !0,
      $onmozfullscreenerror: !0,
      $outerHeight: !0,
      $outerWidth: !0,
      $pageXOffset: !0,
      $pageYOffset: !0,
      $parent: !0,
      $scrollLeft: !0,
      $scrollTop: !0,
      $scrollX: !0,
      $scrollY: !0,
      $self: !0,
      $webkitIndexedDB: !0,
      $webkitStorageInfo: !0,
      $window: !0
    }, p = (function() {
      if (typeof window > "u")
        return !1;
      for (var b in window)
        try {
          if (!h["$" + b] && t.call(window, b) && window[b] !== null && typeof window[b] == "object")
            try {
              f(window[b]);
            } catch {
              return !0;
            }
        } catch {
          return !0;
        }
      return !1;
    })(), d = function(b) {
      if (typeof window > "u" || !p)
        return f(b);
      try {
        return f(b);
      } catch {
        return !1;
      }
    };
    e = function(L) {
      var P = L !== null && typeof L == "object", q = n.call(L) === "[object Function]", D = r(L), w = P && n.call(L) === "[object String]", x = [];
      if (!P && !q && !D)
        throw new TypeError("Object.keys called on a non-object");
      var y = o && q;
      if (w && L.length > 0 && !t.call(L, 0))
        for (var E = 0; E < L.length; ++E)
          x.push(String(E));
      if (D && L.length > 0)
        for (var F = 0; F < L.length; ++F)
          x.push(String(F));
      else
        for (var N in L)
          !(y && N === "prototype") && t.call(L, N) && x.push(String(N));
      if (a)
        for (var S = d(L), $ = 0; $ < s.length; ++$)
          !(S && s[$] === "constructor") && t.call(L, s[$]) && x.push(s[$]);
      return x;
    };
  }
  return _i = e, _i;
}
var Si, _s;
function Sl() {
  if (_s) return Si;
  _s = 1;
  var e = Array.prototype.slice, t = _l(), n = Object.keys, r = n ? function(o) {
    return n(o);
  } : Qu(), i = Object.keys;
  return r.shim = function() {
    if (Object.keys) {
      var o = (function() {
        var s = Object.keys(arguments);
        return s && s.length === arguments.length;
      })(1, 2);
      o || (Object.keys = function(f) {
        return t(f) ? i(e.call(f)) : i(f);
      });
    } else
      Object.keys = r;
    return Object.keys || r;
  }, Si = r, Si;
}
var Ei, Ss;
function e0() {
  if (Ss) return Ei;
  Ss = 1;
  var e = Sl(), t = ma()(), n = /* @__PURE__ */ sr(), r = /* @__PURE__ */ ba(), i = n("Array.prototype.push"), a = n("Object.prototype.propertyIsEnumerable"), o = t ? r.getOwnPropertySymbols : null;
  return Ei = function(f, h) {
    if (f == null)
      throw new TypeError("target must be an object");
    var p = r(f);
    if (arguments.length === 1)
      return p;
    for (var d = 1; d < arguments.length; ++d) {
      var b = r(arguments[d]), L = e(b), P = t && (r.getOwnPropertySymbols || o);
      if (P)
        for (var q = P(b), D = 0; D < q.length; ++D) {
          var w = q[D];
          a(b, w) && i(L, w);
        }
      for (var x = 0; x < L.length; ++x) {
        var y = L[x];
        if (a(b, y)) {
          var E = b[y];
          p[y] = E;
        }
      }
    }
    return p;
  }, Ei;
}
var Ai, Es;
function t0() {
  if (Es) return Ai;
  Es = 1;
  var e = e0(), t = function() {
    if (!Object.assign)
      return !1;
    for (var r = "abcdefghijklmnopqrst", i = r.split(""), a = {}, o = 0; o < i.length; ++o)
      a[i[o]] = i[o];
    var s = Object.assign({}, a), f = "";
    for (var h in s)
      f += h;
    return r !== f;
  }, n = function() {
    if (!Object.assign || !Object.preventExtensions)
      return !1;
    var r = Object.preventExtensions({ 1: 2 });
    try {
      Object.assign(r, "xy");
    } catch {
      return r[1] === "y";
    }
    return !1;
  };
  return Ai = function() {
    return !Object.assign || t() || n() ? e : Object.assign;
  }, Ai;
}
var Pi, As;
function El() {
  if (As) return Pi;
  As = 1;
  var e = function(t) {
    return t !== t;
  };
  return Pi = function(n, r) {
    return n === 0 && r === 0 ? 1 / n === 1 / r : !!(n === r || e(n) && e(r));
  }, Pi;
}
var Ti, Ps;
function Pa() {
  if (Ps) return Ti;
  Ps = 1;
  var e = El();
  return Ti = function() {
    return typeof Object.is == "function" ? Object.is : e;
  }, Ti;
}
var Ri, Ts;
function r0() {
  if (Ts) return Ri;
  Ts = 1;
  var e = /* @__PURE__ */ Ea(), t = zr(), n = t(e("String.prototype.indexOf"));
  return Ri = function(i, a) {
    var o = e(i, !!a);
    return typeof o == "function" && n(i, ".prototype.") > -1 ? t(o) : o;
  }, Ri;
}
var Ci, Rs;
function qr() {
  if (Rs) return Ci;
  Rs = 1;
  var e = Sl(), t = typeof Symbol == "function" && typeof Symbol("foo") == "symbol", n = Object.prototype.toString, r = Array.prototype.concat, i = /* @__PURE__ */ hl(), a = function(h) {
    return typeof h == "function" && n.call(h) === "[object Function]";
  }, o = /* @__PURE__ */ dl()(), s = function(h, p, d, b) {
    if (p in h) {
      if (b === !0) {
        if (h[p] === d)
          return;
      } else if (!a(b) || !b())
        return;
    }
    o ? i(h, p, d, !0) : i(h, p, d);
  }, f = function(h, p) {
    var d = arguments.length > 2 ? arguments[2] : {}, b = e(p);
    t && (b = r.call(b, Object.getOwnPropertySymbols(p)));
    for (var L = 0; L < b.length; L += 1)
      s(h, b[L], p[b[L]], d[b[L]]);
  };
  return f.supportsDescriptors = !!o, Ci = f, Ci;
}
var Oi, Cs;
function n0() {
  if (Cs) return Oi;
  Cs = 1;
  var e = Pa(), t = qr();
  return Oi = function() {
    var r = e();
    return t(Object, { is: r }, {
      is: function() {
        return Object.is !== r;
      }
    }), r;
  }, Oi;
}
var Fi, Os;
function i0() {
  if (Os) return Fi;
  Os = 1;
  var e = qr(), t = zr(), n = El(), r = Pa(), i = n0(), a = t(r(), Object);
  return e(a, {
    getPolyfill: r,
    implementation: n,
    shim: i
  }), Fi = a, Fi;
}
var Ii, Fs;
function Al() {
  return Fs || (Fs = 1, Ii = function(t) {
    return t !== t;
  }), Ii;
}
var ki, Is;
function Pl() {
  if (Is) return ki;
  Is = 1;
  var e = Al();
  return ki = function() {
    return Number.isNaN && Number.isNaN(NaN) && !Number.isNaN("a") ? Number.isNaN : e;
  }, ki;
}
var Bi, ks;
function a0() {
  if (ks) return Bi;
  ks = 1;
  var e = qr(), t = Pl();
  return Bi = function() {
    var r = t();
    return e(Number, { isNaN: r }, {
      isNaN: function() {
        return Number.isNaN !== r;
      }
    }), r;
  }, Bi;
}
var Mi, Bs;
function o0() {
  if (Bs) return Mi;
  Bs = 1;
  var e = zr(), t = qr(), n = Al(), r = Pl(), i = a0(), a = e(r(), Number);
  return t(a, {
    getPolyfill: r,
    implementation: n,
    shim: i
  }), Mi = a, Mi;
}
var Li, Ms;
function s0() {
  if (Ms) return Li;
  Ms = 1;
  function e(te, oe) {
    return a(te) || i(te, oe) || n(te, oe) || t();
  }
  function t() {
    throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
  }
  function n(te, oe) {
    if (te) {
      if (typeof te == "string") return r(te, oe);
      var Ee = Object.prototype.toString.call(te).slice(8, -1);
      if (Ee === "Object" && te.constructor && (Ee = te.constructor.name), Ee === "Map" || Ee === "Set") return Array.from(te);
      if (Ee === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ee)) return r(te, oe);
    }
  }
  function r(te, oe) {
    (oe == null || oe > te.length) && (oe = te.length);
    for (var Ee = 0, Re = new Array(oe); Ee < oe; Ee++) Re[Ee] = te[Ee];
    return Re;
  }
  function i(te, oe) {
    var Ee = te == null ? null : typeof Symbol < "u" && te[Symbol.iterator] || te["@@iterator"];
    if (Ee != null) {
      var Re, Pe, De, je, I = [], xe = !0, ve = !1;
      try {
        if (De = (Ee = Ee.call(te)).next, oe !== 0) for (; !(xe = (Re = De.call(Ee)).done) && (I.push(Re.value), I.length !== oe); xe = !0) ;
      } catch (Ae) {
        ve = !0, Pe = Ae;
      } finally {
        try {
          if (!xe && Ee.return != null && (je = Ee.return(), Object(je) !== je)) return;
        } finally {
          if (ve) throw Pe;
        }
      }
      return I;
    }
  }
  function a(te) {
    if (Array.isArray(te)) return te;
  }
  function o(te) {
    "@babel/helpers - typeof";
    return o = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(oe) {
      return typeof oe;
    } : function(oe) {
      return oe && typeof Symbol == "function" && oe.constructor === Symbol && oe !== Symbol.prototype ? "symbol" : typeof oe;
    }, o(te);
  }
  var s = /a/g.flags !== void 0, f = function(oe) {
    var Ee = [];
    return oe.forEach(function(Re) {
      return Ee.push(Re);
    }), Ee;
  }, h = function(oe) {
    var Ee = [];
    return oe.forEach(function(Re, Pe) {
      return Ee.push([Pe, Re]);
    }), Ee;
  }, p = Object.is ? Object.is : i0(), d = Object.getOwnPropertySymbols ? Object.getOwnPropertySymbols : function() {
    return [];
  }, b = Number.isNaN ? Number.isNaN : o0();
  function L(te) {
    return te.call.bind(te);
  }
  var P = L(Object.prototype.hasOwnProperty), q = L(Object.prototype.propertyIsEnumerable), D = L(Object.prototype.toString), w = Dt().types, x = w.isAnyArrayBuffer, y = w.isArrayBufferView, E = w.isDate, F = w.isMap, N = w.isRegExp, S = w.isSet, $ = w.isNativeError, H = w.isBoxedPrimitive, ie = w.isNumberObject, be = w.isStringObject, l = w.isBooleanObject, _ = w.isBigIntObject, j = w.isSymbolObject, M = w.isFloat32Array, ce = w.isFloat64Array;
  function re(te) {
    if (te.length === 0 || te.length > 10) return !0;
    for (var oe = 0; oe < te.length; oe++) {
      var Ee = te.charCodeAt(oe);
      if (Ee < 48 || Ee > 57) return !0;
    }
    return te.length === 10 && te >= Math.pow(2, 32);
  }
  function ae(te) {
    return Object.keys(te).filter(re).concat(d(te).filter(Object.prototype.propertyIsEnumerable.bind(te)));
  }
  /*!
   * The buffer module from node.js, for the browser.
   *
   * @author   Feross Aboukhadijeh <feross@feross.org> <http://feross.org>
   * @license  MIT
   */
  function J(te, oe) {
    if (te === oe)
      return 0;
    for (var Ee = te.length, Re = oe.length, Pe = 0, De = Math.min(Ee, Re); Pe < De; ++Pe)
      if (te[Pe] !== oe[Pe]) {
        Ee = te[Pe], Re = oe[Pe];
        break;
      }
    return Ee < Re ? -1 : Re < Ee ? 1 : 0;
  }
  var ue = !0, Se = !1, X = 0, Q = 1, G = 2, K = 3;
  function O(te, oe) {
    return s ? te.source === oe.source && te.flags === oe.flags : RegExp.prototype.toString.call(te) === RegExp.prototype.toString.call(oe);
  }
  function z(te, oe) {
    if (te.byteLength !== oe.byteLength)
      return !1;
    for (var Ee = 0; Ee < te.byteLength; Ee++)
      if (te[Ee] !== oe[Ee])
        return !1;
    return !0;
  }
  function Z(te, oe) {
    return te.byteLength !== oe.byteLength ? !1 : J(new Uint8Array(te.buffer, te.byteOffset, te.byteLength), new Uint8Array(oe.buffer, oe.byteOffset, oe.byteLength)) === 0;
  }
  function ne(te, oe) {
    return te.byteLength === oe.byteLength && J(new Uint8Array(te), new Uint8Array(oe)) === 0;
  }
  function fe(te, oe) {
    return ie(te) ? ie(oe) && p(Number.prototype.valueOf.call(te), Number.prototype.valueOf.call(oe)) : be(te) ? be(oe) && String.prototype.valueOf.call(te) === String.prototype.valueOf.call(oe) : l(te) ? l(oe) && Boolean.prototype.valueOf.call(te) === Boolean.prototype.valueOf.call(oe) : _(te) ? _(oe) && BigInt.prototype.valueOf.call(te) === BigInt.prototype.valueOf.call(oe) : j(oe) && Symbol.prototype.valueOf.call(te) === Symbol.prototype.valueOf.call(oe);
  }
  function k(te, oe, Ee, Re) {
    if (te === oe)
      return te !== 0 ? !0 : Ee ? p(te, oe) : !0;
    if (Ee) {
      if (o(te) !== "object")
        return typeof te == "number" && b(te) && b(oe);
      if (o(oe) !== "object" || te === null || oe === null || Object.getPrototypeOf(te) !== Object.getPrototypeOf(oe))
        return !1;
    } else {
      if (te === null || o(te) !== "object")
        return oe === null || o(oe) !== "object" ? te == oe : !1;
      if (oe === null || o(oe) !== "object")
        return !1;
    }
    var Pe = D(te), De = D(oe);
    if (Pe !== De)
      return !1;
    if (Array.isArray(te)) {
      if (te.length !== oe.length)
        return !1;
      var je = ae(te), I = ae(oe);
      return je.length !== I.length ? !1 : le(te, oe, Ee, Re, Q, je);
    }
    if (Pe === "[object Object]" && (!F(te) && F(oe) || !S(te) && S(oe)))
      return !1;
    if (E(te)) {
      if (!E(oe) || Date.prototype.getTime.call(te) !== Date.prototype.getTime.call(oe))
        return !1;
    } else if (N(te)) {
      if (!N(oe) || !O(te, oe))
        return !1;
    } else if ($(te) || te instanceof Error) {
      if (te.message !== oe.message || te.name !== oe.name)
        return !1;
    } else if (y(te)) {
      if (!Ee && (M(te) || ce(te))) {
        if (!z(te, oe))
          return !1;
      } else if (!Z(te, oe))
        return !1;
      var xe = ae(te), ve = ae(oe);
      return xe.length !== ve.length ? !1 : le(te, oe, Ee, Re, X, xe);
    } else {
      if (S(te))
        return !S(oe) || te.size !== oe.size ? !1 : le(te, oe, Ee, Re, G);
      if (F(te))
        return !F(oe) || te.size !== oe.size ? !1 : le(te, oe, Ee, Re, K);
      if (x(te)) {
        if (!ne(te, oe))
          return !1;
      } else if (H(te) && !fe(te, oe))
        return !1;
    }
    return le(te, oe, Ee, Re, X);
  }
  function B(te, oe) {
    return oe.filter(function(Ee) {
      return q(te, Ee);
    });
  }
  function le(te, oe, Ee, Re, Pe, De) {
    if (arguments.length === 5) {
      De = Object.keys(te);
      var je = Object.keys(oe);
      if (De.length !== je.length)
        return !1;
    }
    for (var I = 0; I < De.length; I++)
      if (!P(oe, De[I]))
        return !1;
    if (Ee && arguments.length === 5) {
      var xe = d(te);
      if (xe.length !== 0) {
        var ve = 0;
        for (I = 0; I < xe.length; I++) {
          var Ae = xe[I];
          if (q(te, Ae)) {
            if (!q(oe, Ae))
              return !1;
            De.push(Ae), ve++;
          } else if (q(oe, Ae))
            return !1;
        }
        var ee = d(oe);
        if (xe.length !== ee.length && B(oe, ee).length !== ve)
          return !1;
      } else {
        var ye = d(oe);
        if (ye.length !== 0 && B(oe, ye).length !== 0)
          return !1;
      }
    }
    if (De.length === 0 && (Pe === X || Pe === Q && te.length === 0 || te.size === 0))
      return !0;
    if (Re === void 0)
      Re = {
        val1: /* @__PURE__ */ new Map(),
        val2: /* @__PURE__ */ new Map(),
        position: 0
      };
    else {
      var A = Re.val1.get(te);
      if (A !== void 0) {
        var we = Re.val2.get(oe);
        if (we !== void 0)
          return A === we;
      }
      Re.position++;
    }
    Re.val1.set(te, Re.position), Re.val2.set(oe, Re.position);
    var Le = Ze(te, oe, Ee, De, Re, Pe);
    return Re.val1.delete(te), Re.val2.delete(oe), Le;
  }
  function _e(te, oe, Ee, Re) {
    for (var Pe = f(te), De = 0; De < Pe.length; De++) {
      var je = Pe[De];
      if (k(oe, je, Ee, Re))
        return te.delete(je), !0;
    }
    return !1;
  }
  function Me(te) {
    switch (o(te)) {
      case "undefined":
        return null;
      case "object":
        return;
      case "symbol":
        return !1;
      case "string":
        te = +te;
      // Loose equal entries exist only if the string is possible to convert to
      // a regular number and not NaN.
      // Fall through
      case "number":
        if (b(te))
          return !1;
    }
    return !0;
  }
  function Te(te, oe, Ee) {
    var Re = Me(Ee);
    return Re ?? (oe.has(Re) && !te.has(Re));
  }
  function Oe(te, oe, Ee, Re, Pe) {
    var De = Me(Ee);
    if (De != null)
      return De;
    var je = oe.get(De);
    return je === void 0 && !oe.has(De) || !k(Re, je, !1, Pe) ? !1 : !te.has(De) && k(Re, je, !1, Pe);
  }
  function Ie(te, oe, Ee, Re) {
    for (var Pe = null, De = f(te), je = 0; je < De.length; je++) {
      var I = De[je];
      if (o(I) === "object" && I !== null)
        Pe === null && (Pe = /* @__PURE__ */ new Set()), Pe.add(I);
      else if (!oe.has(I)) {
        if (Ee || !Te(te, oe, I))
          return !1;
        Pe === null && (Pe = /* @__PURE__ */ new Set()), Pe.add(I);
      }
    }
    if (Pe !== null) {
      for (var xe = f(oe), ve = 0; ve < xe.length; ve++) {
        var Ae = xe[ve];
        if (o(Ae) === "object" && Ae !== null) {
          if (!_e(Pe, Ae, Ee, Re)) return !1;
        } else if (!Ee && !te.has(Ae) && !_e(Pe, Ae, Ee, Re))
          return !1;
      }
      return Pe.size === 0;
    }
    return !0;
  }
  function ge(te, oe, Ee, Re, Pe, De) {
    for (var je = f(te), I = 0; I < je.length; I++) {
      var xe = je[I];
      if (k(Ee, xe, Pe, De) && k(Re, oe.get(xe), Pe, De))
        return te.delete(xe), !0;
    }
    return !1;
  }
  function Qe(te, oe, Ee, Re) {
    for (var Pe = null, De = h(te), je = 0; je < De.length; je++) {
      var I = e(De[je], 2), xe = I[0], ve = I[1];
      if (o(xe) === "object" && xe !== null)
        Pe === null && (Pe = /* @__PURE__ */ new Set()), Pe.add(xe);
      else {
        var Ae = oe.get(xe);
        if (Ae === void 0 && !oe.has(xe) || !k(ve, Ae, Ee, Re)) {
          if (Ee || !Oe(te, oe, xe, ve, Re)) return !1;
          Pe === null && (Pe = /* @__PURE__ */ new Set()), Pe.add(xe);
        }
      }
    }
    if (Pe !== null) {
      for (var ee = h(oe), ye = 0; ye < ee.length; ye++) {
        var A = e(ee[ye], 2), we = A[0], Le = A[1];
        if (o(we) === "object" && we !== null) {
          if (!ge(Pe, te, we, Le, Ee, Re)) return !1;
        } else if (!Ee && (!te.has(we) || !k(te.get(we), Le, !1, Re)) && !ge(Pe, te, we, Le, !1, Re))
          return !1;
      }
      return Pe.size === 0;
    }
    return !0;
  }
  function Ze(te, oe, Ee, Re, Pe, De) {
    var je = 0;
    if (De === G) {
      if (!Ie(te, oe, Ee, Pe))
        return !1;
    } else if (De === K) {
      if (!Qe(te, oe, Ee, Pe))
        return !1;
    } else if (De === Q)
      for (; je < te.length; je++)
        if (P(te, je)) {
          if (!P(oe, je) || !k(te[je], oe[je], Ee, Pe))
            return !1;
        } else {
          if (P(oe, je))
            return !1;
          for (var I = Object.keys(te); je < I.length; je++) {
            var xe = I[je];
            if (!P(oe, xe) || !k(te[xe], oe[xe], Ee, Pe))
              return !1;
          }
          return I.length === Object.keys(oe).length;
        }
    for (je = 0; je < Re.length; je++) {
      var ve = Re[je];
      if (!k(te[ve], oe[ve], Ee, Pe))
        return !1;
    }
    return !0;
  }
  function ze(te, oe) {
    return k(te, oe, Se);
  }
  function We(te, oe) {
    return k(te, oe, ue);
  }
  return Li = {
    isDeepEqual: ze,
    isDeepStrictEqual: We
  }, Li;
}
var Ls;
function Ir() {
  if (Ls) return mi.exports;
  Ls = 1;
  function e(G) {
    "@babel/helpers - typeof";
    return e = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(K) {
      return typeof K;
    } : function(K) {
      return K && typeof Symbol == "function" && K.constructor === Symbol && K !== Symbol.prototype ? "symbol" : typeof K;
    }, e(G);
  }
  function t(G, K, O) {
    return Object.defineProperty(G, "prototype", { writable: !1 }), G;
  }
  function n(G, K) {
    if (!(G instanceof K))
      throw new TypeError("Cannot call a class as a function");
  }
  var r = vl(), i = r.codes, a = i.ERR_AMBIGUOUS_ARGUMENT, o = i.ERR_INVALID_ARG_TYPE, s = i.ERR_INVALID_ARG_VALUE, f = i.ERR_INVALID_RETURN_VALUE, h = i.ERR_MISSING_ARGS, p = Ju(), d = Dt(), b = d.inspect, L = Dt().types, P = L.isPromise, q = L.isRegExp, D = t0()(), w = Pa()(), x = r0()("RegExp.prototype.test"), y, E;
  function F() {
    var G = s0();
    y = G.isDeepEqual, E = G.isDeepStrictEqual;
  }
  var N = !1, S = mi.exports = l, $ = {};
  function H(G) {
    throw G.message instanceof Error ? G.message : new p(G);
  }
  function ie(G, K, O, z, Z) {
    var ne = arguments.length, fe;
    if (ne === 0)
      fe = "Failed";
    else if (ne === 1)
      O = G, G = void 0;
    else {
      if (N === !1) {
        N = !0;
        var k = Ne.emitWarning ? Ne.emitWarning : console.warn.bind(console);
        k("assert.fail() with more than one argument is deprecated. Please use assert.strictEqual() instead or only pass a message.", "DeprecationWarning", "DEP0094");
      }
      ne === 2 && (z = "!=");
    }
    if (O instanceof Error) throw O;
    var B = {
      actual: G,
      expected: K,
      operator: z === void 0 ? "fail" : z,
      stackStartFn: Z || ie
    };
    O !== void 0 && (B.message = O);
    var le = new p(B);
    throw fe && (le.message = fe, le.generatedMessage = !0), le;
  }
  S.fail = ie, S.AssertionError = p;
  function be(G, K, O, z) {
    if (!O) {
      var Z = !1;
      if (K === 0)
        Z = !0, z = "No value argument passed to `assert.ok()`";
      else if (z instanceof Error)
        throw z;
      var ne = new p({
        actual: O,
        expected: !0,
        message: z,
        operator: "==",
        stackStartFn: G
      });
      throw ne.generatedMessage = Z, ne;
    }
  }
  function l() {
    for (var G = arguments.length, K = new Array(G), O = 0; O < G; O++)
      K[O] = arguments[O];
    be.apply(void 0, [l, K.length].concat(K));
  }
  S.ok = l, S.equal = function G(K, O, z) {
    if (arguments.length < 2)
      throw new h("actual", "expected");
    K != O && H({
      actual: K,
      expected: O,
      message: z,
      operator: "==",
      stackStartFn: G
    });
  }, S.notEqual = function G(K, O, z) {
    if (arguments.length < 2)
      throw new h("actual", "expected");
    K == O && H({
      actual: K,
      expected: O,
      message: z,
      operator: "!=",
      stackStartFn: G
    });
  }, S.deepEqual = function G(K, O, z) {
    if (arguments.length < 2)
      throw new h("actual", "expected");
    y === void 0 && F(), y(K, O) || H({
      actual: K,
      expected: O,
      message: z,
      operator: "deepEqual",
      stackStartFn: G
    });
  }, S.notDeepEqual = function G(K, O, z) {
    if (arguments.length < 2)
      throw new h("actual", "expected");
    y === void 0 && F(), y(K, O) && H({
      actual: K,
      expected: O,
      message: z,
      operator: "notDeepEqual",
      stackStartFn: G
    });
  }, S.deepStrictEqual = function G(K, O, z) {
    if (arguments.length < 2)
      throw new h("actual", "expected");
    y === void 0 && F(), E(K, O) || H({
      actual: K,
      expected: O,
      message: z,
      operator: "deepStrictEqual",
      stackStartFn: G
    });
  }, S.notDeepStrictEqual = _;
  function _(G, K, O) {
    if (arguments.length < 2)
      throw new h("actual", "expected");
    y === void 0 && F(), E(G, K) && H({
      actual: G,
      expected: K,
      message: O,
      operator: "notDeepStrictEqual",
      stackStartFn: _
    });
  }
  S.strictEqual = function G(K, O, z) {
    if (arguments.length < 2)
      throw new h("actual", "expected");
    w(K, O) || H({
      actual: K,
      expected: O,
      message: z,
      operator: "strictEqual",
      stackStartFn: G
    });
  }, S.notStrictEqual = function G(K, O, z) {
    if (arguments.length < 2)
      throw new h("actual", "expected");
    w(K, O) && H({
      actual: K,
      expected: O,
      message: z,
      operator: "notStrictEqual",
      stackStartFn: G
    });
  };
  var j = /* @__PURE__ */ t(function G(K, O, z) {
    var Z = this;
    n(this, G), O.forEach(function(ne) {
      ne in K && (z !== void 0 && typeof z[ne] == "string" && q(K[ne]) && x(K[ne], z[ne]) ? Z[ne] = z[ne] : Z[ne] = K[ne]);
    });
  });
  function M(G, K, O, z, Z, ne) {
    if (!(O in G) || !E(G[O], K[O])) {
      if (!z) {
        var fe = new j(G, Z), k = new j(K, Z, G), B = new p({
          actual: fe,
          expected: k,
          operator: "deepStrictEqual",
          stackStartFn: ne
        });
        throw B.actual = G, B.expected = K, B.operator = ne.name, B;
      }
      H({
        actual: G,
        expected: K,
        message: z,
        operator: ne.name,
        stackStartFn: ne
      });
    }
  }
  function ce(G, K, O, z) {
    if (typeof K != "function") {
      if (q(K)) return x(K, G);
      if (arguments.length === 2)
        throw new o("expected", ["Function", "RegExp"], K);
      if (e(G) !== "object" || G === null) {
        var Z = new p({
          actual: G,
          expected: K,
          message: O,
          operator: "deepStrictEqual",
          stackStartFn: z
        });
        throw Z.operator = z.name, Z;
      }
      var ne = Object.keys(K);
      if (K instanceof Error)
        ne.push("name", "message");
      else if (ne.length === 0)
        throw new s("error", K, "may not be an empty object");
      return y === void 0 && F(), ne.forEach(function(fe) {
        typeof G[fe] == "string" && q(K[fe]) && x(K[fe], G[fe]) || M(G, K, fe, O, ne, z);
      }), !0;
    }
    return K.prototype !== void 0 && G instanceof K ? !0 : Error.isPrototypeOf(K) ? !1 : K.call({}, G) === !0;
  }
  function re(G) {
    if (typeof G != "function")
      throw new o("fn", "Function", G);
    try {
      G();
    } catch (K) {
      return K;
    }
    return $;
  }
  function ae(G) {
    return P(G) || G !== null && e(G) === "object" && typeof G.then == "function" && typeof G.catch == "function";
  }
  function J(G) {
    return Promise.resolve().then(function() {
      var K;
      if (typeof G == "function") {
        if (K = G(), !ae(K))
          throw new f("instance of Promise", "promiseFn", K);
      } else if (ae(G))
        K = G;
      else
        throw new o("promiseFn", ["Function", "Promise"], G);
      return Promise.resolve().then(function() {
        return K;
      }).then(function() {
        return $;
      }).catch(function(O) {
        return O;
      });
    });
  }
  function ue(G, K, O, z) {
    if (typeof O == "string") {
      if (arguments.length === 4)
        throw new o("error", ["Object", "Error", "Function", "RegExp"], O);
      if (e(K) === "object" && K !== null) {
        if (K.message === O)
          throw new a("error/message", 'The error message "'.concat(K.message, '" is identical to the message.'));
      } else if (K === O)
        throw new a("error/message", 'The error "'.concat(K, '" is identical to the message.'));
      z = O, O = void 0;
    } else if (O != null && e(O) !== "object" && typeof O != "function")
      throw new o("error", ["Object", "Error", "Function", "RegExp"], O);
    if (K === $) {
      var Z = "";
      O && O.name && (Z += " (".concat(O.name, ")")), Z += z ? ": ".concat(z) : ".";
      var ne = G.name === "rejects" ? "rejection" : "exception";
      H({
        actual: void 0,
        expected: O,
        operator: G.name,
        message: "Missing expected ".concat(ne).concat(Z),
        stackStartFn: G
      });
    }
    if (O && !ce(K, O, z, G))
      throw K;
  }
  function Se(G, K, O, z) {
    if (K !== $) {
      if (typeof O == "string" && (z = O, O = void 0), !O || ce(K, O)) {
        var Z = z ? ": ".concat(z) : ".", ne = G.name === "doesNotReject" ? "rejection" : "exception";
        H({
          actual: K,
          expected: O,
          operator: G.name,
          message: "Got unwanted ".concat(ne).concat(Z, `
`) + 'Actual message: "'.concat(K && K.message, '"'),
          stackStartFn: G
        });
      }
      throw K;
    }
  }
  S.throws = function G(K) {
    for (var O = arguments.length, z = new Array(O > 1 ? O - 1 : 0), Z = 1; Z < O; Z++)
      z[Z - 1] = arguments[Z];
    ue.apply(void 0, [G, re(K)].concat(z));
  }, S.rejects = function G(K) {
    for (var O = arguments.length, z = new Array(O > 1 ? O - 1 : 0), Z = 1; Z < O; Z++)
      z[Z - 1] = arguments[Z];
    return J(K).then(function(ne) {
      return ue.apply(void 0, [G, ne].concat(z));
    });
  }, S.doesNotThrow = function G(K) {
    for (var O = arguments.length, z = new Array(O > 1 ? O - 1 : 0), Z = 1; Z < O; Z++)
      z[Z - 1] = arguments[Z];
    Se.apply(void 0, [G, re(K)].concat(z));
  }, S.doesNotReject = function G(K) {
    for (var O = arguments.length, z = new Array(O > 1 ? O - 1 : 0), Z = 1; Z < O; Z++)
      z[Z - 1] = arguments[Z];
    return J(K).then(function(ne) {
      return Se.apply(void 0, [G, ne].concat(z));
    });
  }, S.ifError = function G(K) {
    if (K != null) {
      var O = "ifError got unwanted exception: ";
      e(K) === "object" && typeof K.message == "string" ? K.message.length === 0 && K.constructor ? O += K.constructor.name : O += K.message : O += b(K);
      var z = new p({
        actual: K,
        expected: null,
        operator: "ifError",
        message: O,
        stackStartFn: G
      }), Z = K.stack;
      if (typeof Z == "string") {
        var ne = Z.split(`
`);
        ne.shift();
        for (var fe = z.stack.split(`
`), k = 0; k < ne.length; k++) {
          var B = fe.indexOf(ne[k]);
          if (B !== -1) {
            fe = fe.slice(0, B);
            break;
          }
        }
        z.stack = "".concat(fe.join(`
`), `
`).concat(ne.join(`
`));
      }
      throw z;
    }
  };
  function X(G, K, O, z, Z) {
    if (!q(K))
      throw new o("regexp", "RegExp", K);
    var ne = Z === "match";
    if (typeof G != "string" || x(K, G) !== ne) {
      if (O instanceof Error)
        throw O;
      var fe = !O;
      O = O || (typeof G != "string" ? 'The "string" argument must be of type string. Received type ' + "".concat(e(G), " (").concat(b(G), ")") : (ne ? "The input did not match the regular expression " : "The input was expected to not match the regular expression ") + "".concat(b(K), `. Input:

`).concat(b(G), `
`));
      var k = new p({
        actual: G,
        expected: K,
        message: O,
        operator: Z,
        stackStartFn: z
      });
      throw k.generatedMessage = fe, k;
    }
  }
  S.match = function G(K, O, z) {
    X(K, O, z, G, "match");
  }, S.doesNotMatch = function G(K, O, z) {
    X(K, O, z, G, "doesNotMatch");
  };
  function Q() {
    for (var G = arguments.length, K = new Array(G), O = 0; O < G; O++)
      K[O] = arguments[O];
    be.apply(void 0, [Q, K.length].concat(K));
  }
  return S.strict = D(Q, S, {
    equal: S.strictEqual,
    deepEqual: S.deepStrictEqual,
    notEqual: S.notStrictEqual,
    notDeepEqual: S.notDeepStrictEqual
  }), S.strict.strict = S.strict, mi.exports;
}
var Di, Ds;
function f0() {
  if (Ds) return Di;
  Ds = 1;
  function e() {
    this.input = null, this.next_in = 0, this.avail_in = 0, this.total_in = 0, this.output = null, this.next_out = 0, this.avail_out = 0, this.total_out = 0, this.msg = "", this.state = null, this.data_type = 2, this.adler = 0;
  }
  return Di = e, Di;
}
var ht = {}, Ni = {}, Ns;
function $r() {
  return Ns || (Ns = 1, (function(e) {
    var t = typeof Uint8Array < "u" && typeof Uint16Array < "u" && typeof Int32Array < "u";
    function n(a, o) {
      return Object.prototype.hasOwnProperty.call(a, o);
    }
    e.assign = function(a) {
      for (var o = Array.prototype.slice.call(arguments, 1); o.length; ) {
        var s = o.shift();
        if (s) {
          if (typeof s != "object")
            throw new TypeError(s + "must be non-object");
          for (var f in s)
            n(s, f) && (a[f] = s[f]);
        }
      }
      return a;
    }, e.shrinkBuf = function(a, o) {
      return a.length === o ? a : a.subarray ? a.subarray(0, o) : (a.length = o, a);
    };
    var r = {
      arraySet: function(a, o, s, f, h) {
        if (o.subarray && a.subarray) {
          a.set(o.subarray(s, s + f), h);
          return;
        }
        for (var p = 0; p < f; p++)
          a[h + p] = o[s + p];
      },
      // Join array of chunks to single array.
      flattenChunks: function(a) {
        var o, s, f, h, p, d;
        for (f = 0, o = 0, s = a.length; o < s; o++)
          f += a[o].length;
        for (d = new Uint8Array(f), h = 0, o = 0, s = a.length; o < s; o++)
          p = a[o], d.set(p, h), h += p.length;
        return d;
      }
    }, i = {
      arraySet: function(a, o, s, f, h) {
        for (var p = 0; p < f; p++)
          a[h + p] = o[s + p];
      },
      // Join array of chunks to single array.
      flattenChunks: function(a) {
        return [].concat.apply([], a);
      }
    };
    e.setTyped = function(a) {
      a ? (e.Buf8 = Uint8Array, e.Buf16 = Uint16Array, e.Buf32 = Int32Array, e.assign(e, r)) : (e.Buf8 = Array, e.Buf16 = Array, e.Buf32 = Array, e.assign(e, i));
    }, e.setTyped(t);
  })(Ni)), Ni;
}
var Nt = {}, js;
function l0() {
  if (js) return Nt;
  js = 1;
  var e = $r(), t = 4, n = 0, r = 1, i = 2;
  function a(I) {
    for (var xe = I.length; --xe >= 0; )
      I[xe] = 0;
  }
  var o = 0, s = 1, f = 2, h = 3, p = 258, d = 29, b = 256, L = b + 1 + d, P = 30, q = 19, D = 2 * L + 1, w = 15, x = 16, y = 7, E = 256, F = 16, N = 17, S = 18, $ = (
    /* extra bits for each length code */
    [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0]
  ), H = (
    /* extra bits for each distance code */
    [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13]
  ), ie = (
    /* extra bits for each bit length code */
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7]
  ), be = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15], l = 512, _ = new Array((L + 2) * 2);
  a(_);
  var j = new Array(P * 2);
  a(j);
  var M = new Array(l);
  a(M);
  var ce = new Array(p - h + 1);
  a(ce);
  var re = new Array(d);
  a(re);
  var ae = new Array(P);
  a(ae);
  function J(I, xe, ve, Ae, ee) {
    this.static_tree = I, this.extra_bits = xe, this.extra_base = ve, this.elems = Ae, this.max_length = ee, this.has_stree = I && I.length;
  }
  var ue, Se, X;
  function Q(I, xe) {
    this.dyn_tree = I, this.max_code = 0, this.stat_desc = xe;
  }
  function G(I) {
    return I < 256 ? M[I] : M[256 + (I >>> 7)];
  }
  function K(I, xe) {
    I.pending_buf[I.pending++] = xe & 255, I.pending_buf[I.pending++] = xe >>> 8 & 255;
  }
  function O(I, xe, ve) {
    I.bi_valid > x - ve ? (I.bi_buf |= xe << I.bi_valid & 65535, K(I, I.bi_buf), I.bi_buf = xe >> x - I.bi_valid, I.bi_valid += ve - x) : (I.bi_buf |= xe << I.bi_valid & 65535, I.bi_valid += ve);
  }
  function z(I, xe, ve) {
    O(
      I,
      ve[xe * 2],
      ve[xe * 2 + 1]
      /*.Len*/
    );
  }
  function Z(I, xe) {
    var ve = 0;
    do
      ve |= I & 1, I >>>= 1, ve <<= 1;
    while (--xe > 0);
    return ve >>> 1;
  }
  function ne(I) {
    I.bi_valid === 16 ? (K(I, I.bi_buf), I.bi_buf = 0, I.bi_valid = 0) : I.bi_valid >= 8 && (I.pending_buf[I.pending++] = I.bi_buf & 255, I.bi_buf >>= 8, I.bi_valid -= 8);
  }
  function fe(I, xe) {
    var ve = xe.dyn_tree, Ae = xe.max_code, ee = xe.stat_desc.static_tree, ye = xe.stat_desc.has_stree, A = xe.stat_desc.extra_bits, we = xe.stat_desc.extra_base, Le = xe.stat_desc.max_length, u, de, pe, C, Y, he, Fe = 0;
    for (C = 0; C <= w; C++)
      I.bl_count[C] = 0;
    for (ve[I.heap[I.heap_max] * 2 + 1] = 0, u = I.heap_max + 1; u < D; u++)
      de = I.heap[u], C = ve[ve[de * 2 + 1] * 2 + 1] + 1, C > Le && (C = Le, Fe++), ve[de * 2 + 1] = C, !(de > Ae) && (I.bl_count[C]++, Y = 0, de >= we && (Y = A[de - we]), he = ve[de * 2], I.opt_len += he * (C + Y), ye && (I.static_len += he * (ee[de * 2 + 1] + Y)));
    if (Fe !== 0) {
      do {
        for (C = Le - 1; I.bl_count[C] === 0; )
          C--;
        I.bl_count[C]--, I.bl_count[C + 1] += 2, I.bl_count[Le]--, Fe -= 2;
      } while (Fe > 0);
      for (C = Le; C !== 0; C--)
        for (de = I.bl_count[C]; de !== 0; )
          pe = I.heap[--u], !(pe > Ae) && (ve[pe * 2 + 1] !== C && (I.opt_len += (C - ve[pe * 2 + 1]) * ve[pe * 2], ve[pe * 2 + 1] = C), de--);
    }
  }
  function k(I, xe, ve) {
    var Ae = new Array(w + 1), ee = 0, ye, A;
    for (ye = 1; ye <= w; ye++)
      Ae[ye] = ee = ee + ve[ye - 1] << 1;
    for (A = 0; A <= xe; A++) {
      var we = I[A * 2 + 1];
      we !== 0 && (I[A * 2] = Z(Ae[we]++, we));
    }
  }
  function B() {
    var I, xe, ve, Ae, ee, ye = new Array(w + 1);
    for (ve = 0, Ae = 0; Ae < d - 1; Ae++)
      for (re[Ae] = ve, I = 0; I < 1 << $[Ae]; I++)
        ce[ve++] = Ae;
    for (ce[ve - 1] = Ae, ee = 0, Ae = 0; Ae < 16; Ae++)
      for (ae[Ae] = ee, I = 0; I < 1 << H[Ae]; I++)
        M[ee++] = Ae;
    for (ee >>= 7; Ae < P; Ae++)
      for (ae[Ae] = ee << 7, I = 0; I < 1 << H[Ae] - 7; I++)
        M[256 + ee++] = Ae;
    for (xe = 0; xe <= w; xe++)
      ye[xe] = 0;
    for (I = 0; I <= 143; )
      _[I * 2 + 1] = 8, I++, ye[8]++;
    for (; I <= 255; )
      _[I * 2 + 1] = 9, I++, ye[9]++;
    for (; I <= 279; )
      _[I * 2 + 1] = 7, I++, ye[7]++;
    for (; I <= 287; )
      _[I * 2 + 1] = 8, I++, ye[8]++;
    for (k(_, L + 1, ye), I = 0; I < P; I++)
      j[I * 2 + 1] = 5, j[I * 2] = Z(I, 5);
    ue = new J(_, $, b + 1, L, w), Se = new J(j, H, 0, P, w), X = new J(new Array(0), ie, 0, q, y);
  }
  function le(I) {
    var xe;
    for (xe = 0; xe < L; xe++)
      I.dyn_ltree[xe * 2] = 0;
    for (xe = 0; xe < P; xe++)
      I.dyn_dtree[xe * 2] = 0;
    for (xe = 0; xe < q; xe++)
      I.bl_tree[xe * 2] = 0;
    I.dyn_ltree[E * 2] = 1, I.opt_len = I.static_len = 0, I.last_lit = I.matches = 0;
  }
  function _e(I) {
    I.bi_valid > 8 ? K(I, I.bi_buf) : I.bi_valid > 0 && (I.pending_buf[I.pending++] = I.bi_buf), I.bi_buf = 0, I.bi_valid = 0;
  }
  function Me(I, xe, ve, Ae) {
    _e(I), K(I, ve), K(I, ~ve), e.arraySet(I.pending_buf, I.window, xe, ve, I.pending), I.pending += ve;
  }
  function Te(I, xe, ve, Ae) {
    var ee = xe * 2, ye = ve * 2;
    return I[ee] < I[ye] || I[ee] === I[ye] && Ae[xe] <= Ae[ve];
  }
  function Oe(I, xe, ve) {
    for (var Ae = I.heap[ve], ee = ve << 1; ee <= I.heap_len && (ee < I.heap_len && Te(xe, I.heap[ee + 1], I.heap[ee], I.depth) && ee++, !Te(xe, Ae, I.heap[ee], I.depth)); )
      I.heap[ve] = I.heap[ee], ve = ee, ee <<= 1;
    I.heap[ve] = Ae;
  }
  function Ie(I, xe, ve) {
    var Ae, ee, ye = 0, A, we;
    if (I.last_lit !== 0)
      do
        Ae = I.pending_buf[I.d_buf + ye * 2] << 8 | I.pending_buf[I.d_buf + ye * 2 + 1], ee = I.pending_buf[I.l_buf + ye], ye++, Ae === 0 ? z(I, ee, xe) : (A = ce[ee], z(I, A + b + 1, xe), we = $[A], we !== 0 && (ee -= re[A], O(I, ee, we)), Ae--, A = G(Ae), z(I, A, ve), we = H[A], we !== 0 && (Ae -= ae[A], O(I, Ae, we)));
      while (ye < I.last_lit);
    z(I, E, xe);
  }
  function ge(I, xe) {
    var ve = xe.dyn_tree, Ae = xe.stat_desc.static_tree, ee = xe.stat_desc.has_stree, ye = xe.stat_desc.elems, A, we, Le = -1, u;
    for (I.heap_len = 0, I.heap_max = D, A = 0; A < ye; A++)
      ve[A * 2] !== 0 ? (I.heap[++I.heap_len] = Le = A, I.depth[A] = 0) : ve[A * 2 + 1] = 0;
    for (; I.heap_len < 2; )
      u = I.heap[++I.heap_len] = Le < 2 ? ++Le : 0, ve[u * 2] = 1, I.depth[u] = 0, I.opt_len--, ee && (I.static_len -= Ae[u * 2 + 1]);
    for (xe.max_code = Le, A = I.heap_len >> 1; A >= 1; A--)
      Oe(I, ve, A);
    u = ye;
    do
      A = I.heap[
        1
        /*SMALLEST*/
      ], I.heap[
        1
        /*SMALLEST*/
      ] = I.heap[I.heap_len--], Oe(
        I,
        ve,
        1
        /*SMALLEST*/
      ), we = I.heap[
        1
        /*SMALLEST*/
      ], I.heap[--I.heap_max] = A, I.heap[--I.heap_max] = we, ve[u * 2] = ve[A * 2] + ve[we * 2], I.depth[u] = (I.depth[A] >= I.depth[we] ? I.depth[A] : I.depth[we]) + 1, ve[A * 2 + 1] = ve[we * 2 + 1] = u, I.heap[
        1
        /*SMALLEST*/
      ] = u++, Oe(
        I,
        ve,
        1
        /*SMALLEST*/
      );
    while (I.heap_len >= 2);
    I.heap[--I.heap_max] = I.heap[
      1
      /*SMALLEST*/
    ], fe(I, xe), k(ve, Le, I.bl_count);
  }
  function Qe(I, xe, ve) {
    var Ae, ee = -1, ye, A = xe[1], we = 0, Le = 7, u = 4;
    for (A === 0 && (Le = 138, u = 3), xe[(ve + 1) * 2 + 1] = 65535, Ae = 0; Ae <= ve; Ae++)
      ye = A, A = xe[(Ae + 1) * 2 + 1], !(++we < Le && ye === A) && (we < u ? I.bl_tree[ye * 2] += we : ye !== 0 ? (ye !== ee && I.bl_tree[ye * 2]++, I.bl_tree[F * 2]++) : we <= 10 ? I.bl_tree[N * 2]++ : I.bl_tree[S * 2]++, we = 0, ee = ye, A === 0 ? (Le = 138, u = 3) : ye === A ? (Le = 6, u = 3) : (Le = 7, u = 4));
  }
  function Ze(I, xe, ve) {
    var Ae, ee = -1, ye, A = xe[1], we = 0, Le = 7, u = 4;
    for (A === 0 && (Le = 138, u = 3), Ae = 0; Ae <= ve; Ae++)
      if (ye = A, A = xe[(Ae + 1) * 2 + 1], !(++we < Le && ye === A)) {
        if (we < u)
          do
            z(I, ye, I.bl_tree);
          while (--we !== 0);
        else ye !== 0 ? (ye !== ee && (z(I, ye, I.bl_tree), we--), z(I, F, I.bl_tree), O(I, we - 3, 2)) : we <= 10 ? (z(I, N, I.bl_tree), O(I, we - 3, 3)) : (z(I, S, I.bl_tree), O(I, we - 11, 7));
        we = 0, ee = ye, A === 0 ? (Le = 138, u = 3) : ye === A ? (Le = 6, u = 3) : (Le = 7, u = 4);
      }
  }
  function ze(I) {
    var xe;
    for (Qe(I, I.dyn_ltree, I.l_desc.max_code), Qe(I, I.dyn_dtree, I.d_desc.max_code), ge(I, I.bl_desc), xe = q - 1; xe >= 3 && I.bl_tree[be[xe] * 2 + 1] === 0; xe--)
      ;
    return I.opt_len += 3 * (xe + 1) + 5 + 5 + 4, xe;
  }
  function We(I, xe, ve, Ae) {
    var ee;
    for (O(I, xe - 257, 5), O(I, ve - 1, 5), O(I, Ae - 4, 4), ee = 0; ee < Ae; ee++)
      O(I, I.bl_tree[be[ee] * 2 + 1], 3);
    Ze(I, I.dyn_ltree, xe - 1), Ze(I, I.dyn_dtree, ve - 1);
  }
  function te(I) {
    var xe = 4093624447, ve;
    for (ve = 0; ve <= 31; ve++, xe >>>= 1)
      if (xe & 1 && I.dyn_ltree[ve * 2] !== 0)
        return n;
    if (I.dyn_ltree[18] !== 0 || I.dyn_ltree[20] !== 0 || I.dyn_ltree[26] !== 0)
      return r;
    for (ve = 32; ve < b; ve++)
      if (I.dyn_ltree[ve * 2] !== 0)
        return r;
    return n;
  }
  var oe = !1;
  function Ee(I) {
    oe || (B(), oe = !0), I.l_desc = new Q(I.dyn_ltree, ue), I.d_desc = new Q(I.dyn_dtree, Se), I.bl_desc = new Q(I.bl_tree, X), I.bi_buf = 0, I.bi_valid = 0, le(I);
  }
  function Re(I, xe, ve, Ae) {
    O(I, (o << 1) + (Ae ? 1 : 0), 3), Me(I, xe, ve);
  }
  function Pe(I) {
    O(I, s << 1, 3), z(I, E, _), ne(I);
  }
  function De(I, xe, ve, Ae) {
    var ee, ye, A = 0;
    I.level > 0 ? (I.strm.data_type === i && (I.strm.data_type = te(I)), ge(I, I.l_desc), ge(I, I.d_desc), A = ze(I), ee = I.opt_len + 3 + 7 >>> 3, ye = I.static_len + 3 + 7 >>> 3, ye <= ee && (ee = ye)) : ee = ye = ve + 5, ve + 4 <= ee && xe !== -1 ? Re(I, xe, ve, Ae) : I.strategy === t || ye === ee ? (O(I, (s << 1) + (Ae ? 1 : 0), 3), Ie(I, _, j)) : (O(I, (f << 1) + (Ae ? 1 : 0), 3), We(I, I.l_desc.max_code + 1, I.d_desc.max_code + 1, A + 1), Ie(I, I.dyn_ltree, I.dyn_dtree)), le(I), Ae && _e(I);
  }
  function je(I, xe, ve) {
    return I.pending_buf[I.d_buf + I.last_lit * 2] = xe >>> 8 & 255, I.pending_buf[I.d_buf + I.last_lit * 2 + 1] = xe & 255, I.pending_buf[I.l_buf + I.last_lit] = ve & 255, I.last_lit++, xe === 0 ? I.dyn_ltree[ve * 2]++ : (I.matches++, xe--, I.dyn_ltree[(ce[ve] + b + 1) * 2]++, I.dyn_dtree[G(xe) * 2]++), I.last_lit === I.lit_bufsize - 1;
  }
  return Nt._tr_init = Ee, Nt._tr_stored_block = Re, Nt._tr_flush_block = De, Nt._tr_tally = je, Nt._tr_align = Pe, Nt;
}
var ji, Us;
function Tl() {
  if (Us) return ji;
  Us = 1;
  function e(t, n, r, i) {
    for (var a = t & 65535 | 0, o = t >>> 16 & 65535 | 0, s = 0; r !== 0; ) {
      s = r > 2e3 ? 2e3 : r, r -= s;
      do
        a = a + n[i++] | 0, o = o + a | 0;
      while (--s);
      a %= 65521, o %= 65521;
    }
    return a | o << 16 | 0;
  }
  return ji = e, ji;
}
var Ui, zs;
function Rl() {
  if (zs) return Ui;
  zs = 1;
  function e() {
    for (var r, i = [], a = 0; a < 256; a++) {
      r = a;
      for (var o = 0; o < 8; o++)
        r = r & 1 ? 3988292384 ^ r >>> 1 : r >>> 1;
      i[a] = r;
    }
    return i;
  }
  var t = e();
  function n(r, i, a, o) {
    var s = t, f = o + a;
    r ^= -1;
    for (var h = o; h < f; h++)
      r = r >>> 8 ^ s[(r ^ i[h]) & 255];
    return r ^ -1;
  }
  return Ui = n, Ui;
}
var zi, qs;
function c0() {
  return qs || (qs = 1, zi = {
    2: "need dictionary",
    /* Z_NEED_DICT       2  */
    1: "stream end",
    /* Z_STREAM_END      1  */
    0: "",
    /* Z_OK              0  */
    "-1": "file error",
    /* Z_ERRNO         (-1) */
    "-2": "stream error",
    /* Z_STREAM_ERROR  (-2) */
    "-3": "data error",
    /* Z_DATA_ERROR    (-3) */
    "-4": "insufficient memory",
    /* Z_MEM_ERROR     (-4) */
    "-5": "buffer error",
    /* Z_BUF_ERROR     (-5) */
    "-6": "incompatible version"
    /* Z_VERSION_ERROR (-6) */
  }), zi;
}
var $s;
function u0() {
  if ($s) return ht;
  $s = 1;
  var e = $r(), t = l0(), n = Tl(), r = Rl(), i = c0(), a = 0, o = 1, s = 3, f = 4, h = 5, p = 0, d = 1, b = -2, L = -3, P = -5, q = -1, D = 1, w = 2, x = 3, y = 4, E = 0, F = 2, N = 8, S = 9, $ = 15, H = 8, ie = 29, be = 256, l = be + 1 + ie, _ = 30, j = 19, M = 2 * l + 1, ce = 15, re = 3, ae = 258, J = ae + re + 1, ue = 32, Se = 42, X = 69, Q = 73, G = 91, K = 103, O = 113, z = 666, Z = 1, ne = 2, fe = 3, k = 4, B = 3;
  function le(u, de) {
    return u.msg = i[de], de;
  }
  function _e(u) {
    return (u << 1) - (u > 4 ? 9 : 0);
  }
  function Me(u) {
    for (var de = u.length; --de >= 0; )
      u[de] = 0;
  }
  function Te(u) {
    var de = u.state, pe = de.pending;
    pe > u.avail_out && (pe = u.avail_out), pe !== 0 && (e.arraySet(u.output, de.pending_buf, de.pending_out, pe, u.next_out), u.next_out += pe, de.pending_out += pe, u.total_out += pe, u.avail_out -= pe, de.pending -= pe, de.pending === 0 && (de.pending_out = 0));
  }
  function Oe(u, de) {
    t._tr_flush_block(u, u.block_start >= 0 ? u.block_start : -1, u.strstart - u.block_start, de), u.block_start = u.strstart, Te(u.strm);
  }
  function Ie(u, de) {
    u.pending_buf[u.pending++] = de;
  }
  function ge(u, de) {
    u.pending_buf[u.pending++] = de >>> 8 & 255, u.pending_buf[u.pending++] = de & 255;
  }
  function Qe(u, de, pe, C) {
    var Y = u.avail_in;
    return Y > C && (Y = C), Y === 0 ? 0 : (u.avail_in -= Y, e.arraySet(de, u.input, u.next_in, Y, pe), u.state.wrap === 1 ? u.adler = n(u.adler, de, Y, pe) : u.state.wrap === 2 && (u.adler = r(u.adler, de, Y, pe)), u.next_in += Y, u.total_in += Y, Y);
  }
  function Ze(u, de) {
    var pe = u.max_chain_length, C = u.strstart, Y, he, Fe = u.prev_length, Ce = u.nice_match, v = u.strstart > u.w_size - J ? u.strstart - (u.w_size - J) : 0, c = u.window, g = u.w_mask, U = u.prev, V = u.strstart + ae, se = c[C + Fe - 1], me = c[C + Fe];
    u.prev_length >= u.good_match && (pe >>= 2), Ce > u.lookahead && (Ce = u.lookahead);
    do
      if (Y = de, !(c[Y + Fe] !== me || c[Y + Fe - 1] !== se || c[Y] !== c[C] || c[++Y] !== c[C + 1])) {
        C += 2, Y++;
        do
          ;
        while (c[++C] === c[++Y] && c[++C] === c[++Y] && c[++C] === c[++Y] && c[++C] === c[++Y] && c[++C] === c[++Y] && c[++C] === c[++Y] && c[++C] === c[++Y] && c[++C] === c[++Y] && C < V);
        if (he = ae - (V - C), C = V - ae, he > Fe) {
          if (u.match_start = de, Fe = he, he >= Ce)
            break;
          se = c[C + Fe - 1], me = c[C + Fe];
        }
      }
    while ((de = U[de & g]) > v && --pe !== 0);
    return Fe <= u.lookahead ? Fe : u.lookahead;
  }
  function ze(u) {
    var de = u.w_size, pe, C, Y, he, Fe;
    do {
      if (he = u.window_size - u.lookahead - u.strstart, u.strstart >= de + (de - J)) {
        e.arraySet(u.window, u.window, de, de, 0), u.match_start -= de, u.strstart -= de, u.block_start -= de, C = u.hash_size, pe = C;
        do
          Y = u.head[--pe], u.head[pe] = Y >= de ? Y - de : 0;
        while (--C);
        C = de, pe = C;
        do
          Y = u.prev[--pe], u.prev[pe] = Y >= de ? Y - de : 0;
        while (--C);
        he += de;
      }
      if (u.strm.avail_in === 0)
        break;
      if (C = Qe(u.strm, u.window, u.strstart + u.lookahead, he), u.lookahead += C, u.lookahead + u.insert >= re)
        for (Fe = u.strstart - u.insert, u.ins_h = u.window[Fe], u.ins_h = (u.ins_h << u.hash_shift ^ u.window[Fe + 1]) & u.hash_mask; u.insert && (u.ins_h = (u.ins_h << u.hash_shift ^ u.window[Fe + re - 1]) & u.hash_mask, u.prev[Fe & u.w_mask] = u.head[u.ins_h], u.head[u.ins_h] = Fe, Fe++, u.insert--, !(u.lookahead + u.insert < re)); )
          ;
    } while (u.lookahead < J && u.strm.avail_in !== 0);
  }
  function We(u, de) {
    var pe = 65535;
    for (pe > u.pending_buf_size - 5 && (pe = u.pending_buf_size - 5); ; ) {
      if (u.lookahead <= 1) {
        if (ze(u), u.lookahead === 0 && de === a)
          return Z;
        if (u.lookahead === 0)
          break;
      }
      u.strstart += u.lookahead, u.lookahead = 0;
      var C = u.block_start + pe;
      if ((u.strstart === 0 || u.strstart >= C) && (u.lookahead = u.strstart - C, u.strstart = C, Oe(u, !1), u.strm.avail_out === 0) || u.strstart - u.block_start >= u.w_size - J && (Oe(u, !1), u.strm.avail_out === 0))
        return Z;
    }
    return u.insert = 0, de === f ? (Oe(u, !0), u.strm.avail_out === 0 ? fe : k) : (u.strstart > u.block_start && (Oe(u, !1), u.strm.avail_out === 0), Z);
  }
  function te(u, de) {
    for (var pe, C; ; ) {
      if (u.lookahead < J) {
        if (ze(u), u.lookahead < J && de === a)
          return Z;
        if (u.lookahead === 0)
          break;
      }
      if (pe = 0, u.lookahead >= re && (u.ins_h = (u.ins_h << u.hash_shift ^ u.window[u.strstart + re - 1]) & u.hash_mask, pe = u.prev[u.strstart & u.w_mask] = u.head[u.ins_h], u.head[u.ins_h] = u.strstart), pe !== 0 && u.strstart - pe <= u.w_size - J && (u.match_length = Ze(u, pe)), u.match_length >= re)
        if (C = t._tr_tally(u, u.strstart - u.match_start, u.match_length - re), u.lookahead -= u.match_length, u.match_length <= u.max_lazy_match && u.lookahead >= re) {
          u.match_length--;
          do
            u.strstart++, u.ins_h = (u.ins_h << u.hash_shift ^ u.window[u.strstart + re - 1]) & u.hash_mask, pe = u.prev[u.strstart & u.w_mask] = u.head[u.ins_h], u.head[u.ins_h] = u.strstart;
          while (--u.match_length !== 0);
          u.strstart++;
        } else
          u.strstart += u.match_length, u.match_length = 0, u.ins_h = u.window[u.strstart], u.ins_h = (u.ins_h << u.hash_shift ^ u.window[u.strstart + 1]) & u.hash_mask;
      else
        C = t._tr_tally(u, 0, u.window[u.strstart]), u.lookahead--, u.strstart++;
      if (C && (Oe(u, !1), u.strm.avail_out === 0))
        return Z;
    }
    return u.insert = u.strstart < re - 1 ? u.strstart : re - 1, de === f ? (Oe(u, !0), u.strm.avail_out === 0 ? fe : k) : u.last_lit && (Oe(u, !1), u.strm.avail_out === 0) ? Z : ne;
  }
  function oe(u, de) {
    for (var pe, C, Y; ; ) {
      if (u.lookahead < J) {
        if (ze(u), u.lookahead < J && de === a)
          return Z;
        if (u.lookahead === 0)
          break;
      }
      if (pe = 0, u.lookahead >= re && (u.ins_h = (u.ins_h << u.hash_shift ^ u.window[u.strstart + re - 1]) & u.hash_mask, pe = u.prev[u.strstart & u.w_mask] = u.head[u.ins_h], u.head[u.ins_h] = u.strstart), u.prev_length = u.match_length, u.prev_match = u.match_start, u.match_length = re - 1, pe !== 0 && u.prev_length < u.max_lazy_match && u.strstart - pe <= u.w_size - J && (u.match_length = Ze(u, pe), u.match_length <= 5 && (u.strategy === D || u.match_length === re && u.strstart - u.match_start > 4096) && (u.match_length = re - 1)), u.prev_length >= re && u.match_length <= u.prev_length) {
        Y = u.strstart + u.lookahead - re, C = t._tr_tally(u, u.strstart - 1 - u.prev_match, u.prev_length - re), u.lookahead -= u.prev_length - 1, u.prev_length -= 2;
        do
          ++u.strstart <= Y && (u.ins_h = (u.ins_h << u.hash_shift ^ u.window[u.strstart + re - 1]) & u.hash_mask, pe = u.prev[u.strstart & u.w_mask] = u.head[u.ins_h], u.head[u.ins_h] = u.strstart);
        while (--u.prev_length !== 0);
        if (u.match_available = 0, u.match_length = re - 1, u.strstart++, C && (Oe(u, !1), u.strm.avail_out === 0))
          return Z;
      } else if (u.match_available) {
        if (C = t._tr_tally(u, 0, u.window[u.strstart - 1]), C && Oe(u, !1), u.strstart++, u.lookahead--, u.strm.avail_out === 0)
          return Z;
      } else
        u.match_available = 1, u.strstart++, u.lookahead--;
    }
    return u.match_available && (C = t._tr_tally(u, 0, u.window[u.strstart - 1]), u.match_available = 0), u.insert = u.strstart < re - 1 ? u.strstart : re - 1, de === f ? (Oe(u, !0), u.strm.avail_out === 0 ? fe : k) : u.last_lit && (Oe(u, !1), u.strm.avail_out === 0) ? Z : ne;
  }
  function Ee(u, de) {
    for (var pe, C, Y, he, Fe = u.window; ; ) {
      if (u.lookahead <= ae) {
        if (ze(u), u.lookahead <= ae && de === a)
          return Z;
        if (u.lookahead === 0)
          break;
      }
      if (u.match_length = 0, u.lookahead >= re && u.strstart > 0 && (Y = u.strstart - 1, C = Fe[Y], C === Fe[++Y] && C === Fe[++Y] && C === Fe[++Y])) {
        he = u.strstart + ae;
        do
          ;
        while (C === Fe[++Y] && C === Fe[++Y] && C === Fe[++Y] && C === Fe[++Y] && C === Fe[++Y] && C === Fe[++Y] && C === Fe[++Y] && C === Fe[++Y] && Y < he);
        u.match_length = ae - (he - Y), u.match_length > u.lookahead && (u.match_length = u.lookahead);
      }
      if (u.match_length >= re ? (pe = t._tr_tally(u, 1, u.match_length - re), u.lookahead -= u.match_length, u.strstart += u.match_length, u.match_length = 0) : (pe = t._tr_tally(u, 0, u.window[u.strstart]), u.lookahead--, u.strstart++), pe && (Oe(u, !1), u.strm.avail_out === 0))
        return Z;
    }
    return u.insert = 0, de === f ? (Oe(u, !0), u.strm.avail_out === 0 ? fe : k) : u.last_lit && (Oe(u, !1), u.strm.avail_out === 0) ? Z : ne;
  }
  function Re(u, de) {
    for (var pe; ; ) {
      if (u.lookahead === 0 && (ze(u), u.lookahead === 0)) {
        if (de === a)
          return Z;
        break;
      }
      if (u.match_length = 0, pe = t._tr_tally(u, 0, u.window[u.strstart]), u.lookahead--, u.strstart++, pe && (Oe(u, !1), u.strm.avail_out === 0))
        return Z;
    }
    return u.insert = 0, de === f ? (Oe(u, !0), u.strm.avail_out === 0 ? fe : k) : u.last_lit && (Oe(u, !1), u.strm.avail_out === 0) ? Z : ne;
  }
  function Pe(u, de, pe, C, Y) {
    this.good_length = u, this.max_lazy = de, this.nice_length = pe, this.max_chain = C, this.func = Y;
  }
  var De;
  De = [
    /*      good lazy nice chain */
    new Pe(0, 0, 0, 0, We),
    /* 0 store only */
    new Pe(4, 4, 8, 4, te),
    /* 1 max speed, no lazy matches */
    new Pe(4, 5, 16, 8, te),
    /* 2 */
    new Pe(4, 6, 32, 32, te),
    /* 3 */
    new Pe(4, 4, 16, 16, oe),
    /* 4 lazy matches */
    new Pe(8, 16, 32, 32, oe),
    /* 5 */
    new Pe(8, 16, 128, 128, oe),
    /* 6 */
    new Pe(8, 32, 128, 256, oe),
    /* 7 */
    new Pe(32, 128, 258, 1024, oe),
    /* 8 */
    new Pe(32, 258, 258, 4096, oe)
    /* 9 max compression */
  ];
  function je(u) {
    u.window_size = 2 * u.w_size, Me(u.head), u.max_lazy_match = De[u.level].max_lazy, u.good_match = De[u.level].good_length, u.nice_match = De[u.level].nice_length, u.max_chain_length = De[u.level].max_chain, u.strstart = 0, u.block_start = 0, u.lookahead = 0, u.insert = 0, u.match_length = u.prev_length = re - 1, u.match_available = 0, u.ins_h = 0;
  }
  function I() {
    this.strm = null, this.status = 0, this.pending_buf = null, this.pending_buf_size = 0, this.pending_out = 0, this.pending = 0, this.wrap = 0, this.gzhead = null, this.gzindex = 0, this.method = N, this.last_flush = -1, this.w_size = 0, this.w_bits = 0, this.w_mask = 0, this.window = null, this.window_size = 0, this.prev = null, this.head = null, this.ins_h = 0, this.hash_size = 0, this.hash_bits = 0, this.hash_mask = 0, this.hash_shift = 0, this.block_start = 0, this.match_length = 0, this.prev_match = 0, this.match_available = 0, this.strstart = 0, this.match_start = 0, this.lookahead = 0, this.prev_length = 0, this.max_chain_length = 0, this.max_lazy_match = 0, this.level = 0, this.strategy = 0, this.good_match = 0, this.nice_match = 0, this.dyn_ltree = new e.Buf16(M * 2), this.dyn_dtree = new e.Buf16((2 * _ + 1) * 2), this.bl_tree = new e.Buf16((2 * j + 1) * 2), Me(this.dyn_ltree), Me(this.dyn_dtree), Me(this.bl_tree), this.l_desc = null, this.d_desc = null, this.bl_desc = null, this.bl_count = new e.Buf16(ce + 1), this.heap = new e.Buf16(2 * l + 1), Me(this.heap), this.heap_len = 0, this.heap_max = 0, this.depth = new e.Buf16(2 * l + 1), Me(this.depth), this.l_buf = 0, this.lit_bufsize = 0, this.last_lit = 0, this.d_buf = 0, this.opt_len = 0, this.static_len = 0, this.matches = 0, this.insert = 0, this.bi_buf = 0, this.bi_valid = 0;
  }
  function xe(u) {
    var de;
    return !u || !u.state ? le(u, b) : (u.total_in = u.total_out = 0, u.data_type = F, de = u.state, de.pending = 0, de.pending_out = 0, de.wrap < 0 && (de.wrap = -de.wrap), de.status = de.wrap ? Se : O, u.adler = de.wrap === 2 ? 0 : 1, de.last_flush = a, t._tr_init(de), p);
  }
  function ve(u) {
    var de = xe(u);
    return de === p && je(u.state), de;
  }
  function Ae(u, de) {
    return !u || !u.state || u.state.wrap !== 2 ? b : (u.state.gzhead = de, p);
  }
  function ee(u, de, pe, C, Y, he) {
    if (!u)
      return b;
    var Fe = 1;
    if (de === q && (de = 6), C < 0 ? (Fe = 0, C = -C) : C > 15 && (Fe = 2, C -= 16), Y < 1 || Y > S || pe !== N || C < 8 || C > 15 || de < 0 || de > 9 || he < 0 || he > y)
      return le(u, b);
    C === 8 && (C = 9);
    var Ce = new I();
    return u.state = Ce, Ce.strm = u, Ce.wrap = Fe, Ce.gzhead = null, Ce.w_bits = C, Ce.w_size = 1 << Ce.w_bits, Ce.w_mask = Ce.w_size - 1, Ce.hash_bits = Y + 7, Ce.hash_size = 1 << Ce.hash_bits, Ce.hash_mask = Ce.hash_size - 1, Ce.hash_shift = ~~((Ce.hash_bits + re - 1) / re), Ce.window = new e.Buf8(Ce.w_size * 2), Ce.head = new e.Buf16(Ce.hash_size), Ce.prev = new e.Buf16(Ce.w_size), Ce.lit_bufsize = 1 << Y + 6, Ce.pending_buf_size = Ce.lit_bufsize * 4, Ce.pending_buf = new e.Buf8(Ce.pending_buf_size), Ce.d_buf = 1 * Ce.lit_bufsize, Ce.l_buf = 3 * Ce.lit_bufsize, Ce.level = de, Ce.strategy = he, Ce.method = pe, ve(u);
  }
  function ye(u, de) {
    return ee(u, de, N, $, H, E);
  }
  function A(u, de) {
    var pe, C, Y, he;
    if (!u || !u.state || de > h || de < 0)
      return u ? le(u, b) : b;
    if (C = u.state, !u.output || !u.input && u.avail_in !== 0 || C.status === z && de !== f)
      return le(u, u.avail_out === 0 ? P : b);
    if (C.strm = u, pe = C.last_flush, C.last_flush = de, C.status === Se)
      if (C.wrap === 2)
        u.adler = 0, Ie(C, 31), Ie(C, 139), Ie(C, 8), C.gzhead ? (Ie(
          C,
          (C.gzhead.text ? 1 : 0) + (C.gzhead.hcrc ? 2 : 0) + (C.gzhead.extra ? 4 : 0) + (C.gzhead.name ? 8 : 0) + (C.gzhead.comment ? 16 : 0)
        ), Ie(C, C.gzhead.time & 255), Ie(C, C.gzhead.time >> 8 & 255), Ie(C, C.gzhead.time >> 16 & 255), Ie(C, C.gzhead.time >> 24 & 255), Ie(C, C.level === 9 ? 2 : C.strategy >= w || C.level < 2 ? 4 : 0), Ie(C, C.gzhead.os & 255), C.gzhead.extra && C.gzhead.extra.length && (Ie(C, C.gzhead.extra.length & 255), Ie(C, C.gzhead.extra.length >> 8 & 255)), C.gzhead.hcrc && (u.adler = r(u.adler, C.pending_buf, C.pending, 0)), C.gzindex = 0, C.status = X) : (Ie(C, 0), Ie(C, 0), Ie(C, 0), Ie(C, 0), Ie(C, 0), Ie(C, C.level === 9 ? 2 : C.strategy >= w || C.level < 2 ? 4 : 0), Ie(C, B), C.status = O);
      else {
        var Fe = N + (C.w_bits - 8 << 4) << 8, Ce = -1;
        C.strategy >= w || C.level < 2 ? Ce = 0 : C.level < 6 ? Ce = 1 : C.level === 6 ? Ce = 2 : Ce = 3, Fe |= Ce << 6, C.strstart !== 0 && (Fe |= ue), Fe += 31 - Fe % 31, C.status = O, ge(C, Fe), C.strstart !== 0 && (ge(C, u.adler >>> 16), ge(C, u.adler & 65535)), u.adler = 1;
      }
    if (C.status === X)
      if (C.gzhead.extra) {
        for (Y = C.pending; C.gzindex < (C.gzhead.extra.length & 65535) && !(C.pending === C.pending_buf_size && (C.gzhead.hcrc && C.pending > Y && (u.adler = r(u.adler, C.pending_buf, C.pending - Y, Y)), Te(u), Y = C.pending, C.pending === C.pending_buf_size)); )
          Ie(C, C.gzhead.extra[C.gzindex] & 255), C.gzindex++;
        C.gzhead.hcrc && C.pending > Y && (u.adler = r(u.adler, C.pending_buf, C.pending - Y, Y)), C.gzindex === C.gzhead.extra.length && (C.gzindex = 0, C.status = Q);
      } else
        C.status = Q;
    if (C.status === Q)
      if (C.gzhead.name) {
        Y = C.pending;
        do {
          if (C.pending === C.pending_buf_size && (C.gzhead.hcrc && C.pending > Y && (u.adler = r(u.adler, C.pending_buf, C.pending - Y, Y)), Te(u), Y = C.pending, C.pending === C.pending_buf_size)) {
            he = 1;
            break;
          }
          C.gzindex < C.gzhead.name.length ? he = C.gzhead.name.charCodeAt(C.gzindex++) & 255 : he = 0, Ie(C, he);
        } while (he !== 0);
        C.gzhead.hcrc && C.pending > Y && (u.adler = r(u.adler, C.pending_buf, C.pending - Y, Y)), he === 0 && (C.gzindex = 0, C.status = G);
      } else
        C.status = G;
    if (C.status === G)
      if (C.gzhead.comment) {
        Y = C.pending;
        do {
          if (C.pending === C.pending_buf_size && (C.gzhead.hcrc && C.pending > Y && (u.adler = r(u.adler, C.pending_buf, C.pending - Y, Y)), Te(u), Y = C.pending, C.pending === C.pending_buf_size)) {
            he = 1;
            break;
          }
          C.gzindex < C.gzhead.comment.length ? he = C.gzhead.comment.charCodeAt(C.gzindex++) & 255 : he = 0, Ie(C, he);
        } while (he !== 0);
        C.gzhead.hcrc && C.pending > Y && (u.adler = r(u.adler, C.pending_buf, C.pending - Y, Y)), he === 0 && (C.status = K);
      } else
        C.status = K;
    if (C.status === K && (C.gzhead.hcrc ? (C.pending + 2 > C.pending_buf_size && Te(u), C.pending + 2 <= C.pending_buf_size && (Ie(C, u.adler & 255), Ie(C, u.adler >> 8 & 255), u.adler = 0, C.status = O)) : C.status = O), C.pending !== 0) {
      if (Te(u), u.avail_out === 0)
        return C.last_flush = -1, p;
    } else if (u.avail_in === 0 && _e(de) <= _e(pe) && de !== f)
      return le(u, P);
    if (C.status === z && u.avail_in !== 0)
      return le(u, P);
    if (u.avail_in !== 0 || C.lookahead !== 0 || de !== a && C.status !== z) {
      var v = C.strategy === w ? Re(C, de) : C.strategy === x ? Ee(C, de) : De[C.level].func(C, de);
      if ((v === fe || v === k) && (C.status = z), v === Z || v === fe)
        return u.avail_out === 0 && (C.last_flush = -1), p;
      if (v === ne && (de === o ? t._tr_align(C) : de !== h && (t._tr_stored_block(C, 0, 0, !1), de === s && (Me(C.head), C.lookahead === 0 && (C.strstart = 0, C.block_start = 0, C.insert = 0))), Te(u), u.avail_out === 0))
        return C.last_flush = -1, p;
    }
    return de !== f ? p : C.wrap <= 0 ? d : (C.wrap === 2 ? (Ie(C, u.adler & 255), Ie(C, u.adler >> 8 & 255), Ie(C, u.adler >> 16 & 255), Ie(C, u.adler >> 24 & 255), Ie(C, u.total_in & 255), Ie(C, u.total_in >> 8 & 255), Ie(C, u.total_in >> 16 & 255), Ie(C, u.total_in >> 24 & 255)) : (ge(C, u.adler >>> 16), ge(C, u.adler & 65535)), Te(u), C.wrap > 0 && (C.wrap = -C.wrap), C.pending !== 0 ? p : d);
  }
  function we(u) {
    var de;
    return !u || !u.state ? b : (de = u.state.status, de !== Se && de !== X && de !== Q && de !== G && de !== K && de !== O && de !== z ? le(u, b) : (u.state = null, de === O ? le(u, L) : p));
  }
  function Le(u, de) {
    var pe = de.length, C, Y, he, Fe, Ce, v, c, g;
    if (!u || !u.state || (C = u.state, Fe = C.wrap, Fe === 2 || Fe === 1 && C.status !== Se || C.lookahead))
      return b;
    for (Fe === 1 && (u.adler = n(u.adler, de, pe, 0)), C.wrap = 0, pe >= C.w_size && (Fe === 0 && (Me(C.head), C.strstart = 0, C.block_start = 0, C.insert = 0), g = new e.Buf8(C.w_size), e.arraySet(g, de, pe - C.w_size, C.w_size, 0), de = g, pe = C.w_size), Ce = u.avail_in, v = u.next_in, c = u.input, u.avail_in = pe, u.next_in = 0, u.input = de, ze(C); C.lookahead >= re; ) {
      Y = C.strstart, he = C.lookahead - (re - 1);
      do
        C.ins_h = (C.ins_h << C.hash_shift ^ C.window[Y + re - 1]) & C.hash_mask, C.prev[Y & C.w_mask] = C.head[C.ins_h], C.head[C.ins_h] = Y, Y++;
      while (--he);
      C.strstart = Y, C.lookahead = re - 1, ze(C);
    }
    return C.strstart += C.lookahead, C.block_start = C.strstart, C.insert = C.lookahead, C.lookahead = 0, C.match_length = C.prev_length = re - 1, C.match_available = 0, u.next_in = v, u.input = c, u.avail_in = Ce, C.wrap = Fe, p;
  }
  return ht.deflateInit = ye, ht.deflateInit2 = ee, ht.deflateReset = ve, ht.deflateResetKeep = xe, ht.deflateSetHeader = Ae, ht.deflate = A, ht.deflateEnd = we, ht.deflateSetDictionary = Le, ht.deflateInfo = "pako deflate (from Nodeca project)", ht;
}
var lt = {}, qi, Ws;
function h0() {
  if (Ws) return qi;
  Ws = 1;
  var e = 30, t = 12;
  return qi = function(r, i) {
    var a, o, s, f, h, p, d, b, L, P, q, D, w, x, y, E, F, N, S, $, H, ie, be, l, _;
    a = r.state, o = r.next_in, l = r.input, s = o + (r.avail_in - 5), f = r.next_out, _ = r.output, h = f - (i - r.avail_out), p = f + (r.avail_out - 257), d = a.dmax, b = a.wsize, L = a.whave, P = a.wnext, q = a.window, D = a.hold, w = a.bits, x = a.lencode, y = a.distcode, E = (1 << a.lenbits) - 1, F = (1 << a.distbits) - 1;
    e:
      do {
        w < 15 && (D += l[o++] << w, w += 8, D += l[o++] << w, w += 8), N = x[D & E];
        t:
          for (; ; ) {
            if (S = N >>> 24, D >>>= S, w -= S, S = N >>> 16 & 255, S === 0)
              _[f++] = N & 65535;
            else if (S & 16) {
              $ = N & 65535, S &= 15, S && (w < S && (D += l[o++] << w, w += 8), $ += D & (1 << S) - 1, D >>>= S, w -= S), w < 15 && (D += l[o++] << w, w += 8, D += l[o++] << w, w += 8), N = y[D & F];
              r:
                for (; ; ) {
                  if (S = N >>> 24, D >>>= S, w -= S, S = N >>> 16 & 255, S & 16) {
                    if (H = N & 65535, S &= 15, w < S && (D += l[o++] << w, w += 8, w < S && (D += l[o++] << w, w += 8)), H += D & (1 << S) - 1, H > d) {
                      r.msg = "invalid distance too far back", a.mode = e;
                      break e;
                    }
                    if (D >>>= S, w -= S, S = f - h, H > S) {
                      if (S = H - S, S > L && a.sane) {
                        r.msg = "invalid distance too far back", a.mode = e;
                        break e;
                      }
                      if (ie = 0, be = q, P === 0) {
                        if (ie += b - S, S < $) {
                          $ -= S;
                          do
                            _[f++] = q[ie++];
                          while (--S);
                          ie = f - H, be = _;
                        }
                      } else if (P < S) {
                        if (ie += b + P - S, S -= P, S < $) {
                          $ -= S;
                          do
                            _[f++] = q[ie++];
                          while (--S);
                          if (ie = 0, P < $) {
                            S = P, $ -= S;
                            do
                              _[f++] = q[ie++];
                            while (--S);
                            ie = f - H, be = _;
                          }
                        }
                      } else if (ie += P - S, S < $) {
                        $ -= S;
                        do
                          _[f++] = q[ie++];
                        while (--S);
                        ie = f - H, be = _;
                      }
                      for (; $ > 2; )
                        _[f++] = be[ie++], _[f++] = be[ie++], _[f++] = be[ie++], $ -= 3;
                      $ && (_[f++] = be[ie++], $ > 1 && (_[f++] = be[ie++]));
                    } else {
                      ie = f - H;
                      do
                        _[f++] = _[ie++], _[f++] = _[ie++], _[f++] = _[ie++], $ -= 3;
                      while ($ > 2);
                      $ && (_[f++] = _[ie++], $ > 1 && (_[f++] = _[ie++]));
                    }
                  } else if ((S & 64) === 0) {
                    N = y[(N & 65535) + (D & (1 << S) - 1)];
                    continue r;
                  } else {
                    r.msg = "invalid distance code", a.mode = e;
                    break e;
                  }
                  break;
                }
            } else if ((S & 64) === 0) {
              N = x[(N & 65535) + (D & (1 << S) - 1)];
              continue t;
            } else if (S & 32) {
              a.mode = t;
              break e;
            } else {
              r.msg = "invalid literal/length code", a.mode = e;
              break e;
            }
            break;
          }
      } while (o < s && f < p);
    $ = w >> 3, o -= $, w -= $ << 3, D &= (1 << w) - 1, r.next_in = o, r.next_out = f, r.avail_in = o < s ? 5 + (s - o) : 5 - (o - s), r.avail_out = f < p ? 257 + (p - f) : 257 - (f - p), a.hold = D, a.bits = w;
  }, qi;
}
var $i, Hs;
function d0() {
  if (Hs) return $i;
  Hs = 1;
  var e = $r(), t = 15, n = 852, r = 592, i = 0, a = 1, o = 2, s = [
    /* Length codes 257..285 base */
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10,
    11,
    13,
    15,
    17,
    19,
    23,
    27,
    31,
    35,
    43,
    51,
    59,
    67,
    83,
    99,
    115,
    131,
    163,
    195,
    227,
    258,
    0,
    0
  ], f = [
    /* Length codes 257..285 extra */
    16,
    16,
    16,
    16,
    16,
    16,
    16,
    16,
    17,
    17,
    17,
    17,
    18,
    18,
    18,
    18,
    19,
    19,
    19,
    19,
    20,
    20,
    20,
    20,
    21,
    21,
    21,
    21,
    16,
    72,
    78
  ], h = [
    /* Distance codes 0..29 base */
    1,
    2,
    3,
    4,
    5,
    7,
    9,
    13,
    17,
    25,
    33,
    49,
    65,
    97,
    129,
    193,
    257,
    385,
    513,
    769,
    1025,
    1537,
    2049,
    3073,
    4097,
    6145,
    8193,
    12289,
    16385,
    24577,
    0,
    0
  ], p = [
    /* Distance codes 0..29 extra */
    16,
    16,
    16,
    16,
    17,
    17,
    18,
    18,
    19,
    19,
    20,
    20,
    21,
    21,
    22,
    22,
    23,
    23,
    24,
    24,
    25,
    25,
    26,
    26,
    27,
    27,
    28,
    28,
    29,
    29,
    64,
    64
  ];
  return $i = function(b, L, P, q, D, w, x, y) {
    var E = y.bits, F = 0, N = 0, S = 0, $ = 0, H = 0, ie = 0, be = 0, l = 0, _ = 0, j = 0, M, ce, re, ae, J, ue = null, Se = 0, X, Q = new e.Buf16(t + 1), G = new e.Buf16(t + 1), K = null, O = 0, z, Z, ne;
    for (F = 0; F <= t; F++)
      Q[F] = 0;
    for (N = 0; N < q; N++)
      Q[L[P + N]]++;
    for (H = E, $ = t; $ >= 1 && Q[$] === 0; $--)
      ;
    if (H > $ && (H = $), $ === 0)
      return D[w++] = 1 << 24 | 64 << 16 | 0, D[w++] = 1 << 24 | 64 << 16 | 0, y.bits = 1, 0;
    for (S = 1; S < $ && Q[S] === 0; S++)
      ;
    for (H < S && (H = S), l = 1, F = 1; F <= t; F++)
      if (l <<= 1, l -= Q[F], l < 0)
        return -1;
    if (l > 0 && (b === i || $ !== 1))
      return -1;
    for (G[1] = 0, F = 1; F < t; F++)
      G[F + 1] = G[F] + Q[F];
    for (N = 0; N < q; N++)
      L[P + N] !== 0 && (x[G[L[P + N]]++] = N);
    if (b === i ? (ue = K = x, X = 19) : b === a ? (ue = s, Se -= 257, K = f, O -= 257, X = 256) : (ue = h, K = p, X = -1), j = 0, N = 0, F = S, J = w, ie = H, be = 0, re = -1, _ = 1 << H, ae = _ - 1, b === a && _ > n || b === o && _ > r)
      return 1;
    for (; ; ) {
      z = F - be, x[N] < X ? (Z = 0, ne = x[N]) : x[N] > X ? (Z = K[O + x[N]], ne = ue[Se + x[N]]) : (Z = 96, ne = 0), M = 1 << F - be, ce = 1 << ie, S = ce;
      do
        ce -= M, D[J + (j >> be) + ce] = z << 24 | Z << 16 | ne | 0;
      while (ce !== 0);
      for (M = 1 << F - 1; j & M; )
        M >>= 1;
      if (M !== 0 ? (j &= M - 1, j += M) : j = 0, N++, --Q[F] === 0) {
        if (F === $)
          break;
        F = L[P + x[N]];
      }
      if (F > H && (j & ae) !== re) {
        for (be === 0 && (be = H), J += S, ie = F - be, l = 1 << ie; ie + be < $ && (l -= Q[ie + be], !(l <= 0)); )
          ie++, l <<= 1;
        if (_ += 1 << ie, b === a && _ > n || b === o && _ > r)
          return 1;
        re = j & ae, D[re] = H << 24 | ie << 16 | J - w | 0;
      }
    }
    return j !== 0 && (D[J + j] = F - be << 24 | 64 << 16 | 0), y.bits = H, 0;
  }, $i;
}
var Gs;
function p0() {
  if (Gs) return lt;
  Gs = 1;
  var e = $r(), t = Tl(), n = Rl(), r = h0(), i = d0(), a = 0, o = 1, s = 2, f = 4, h = 5, p = 6, d = 0, b = 1, L = 2, P = -2, q = -3, D = -4, w = -5, x = 8, y = 1, E = 2, F = 3, N = 4, S = 5, $ = 6, H = 7, ie = 8, be = 9, l = 10, _ = 11, j = 12, M = 13, ce = 14, re = 15, ae = 16, J = 17, ue = 18, Se = 19, X = 20, Q = 21, G = 22, K = 23, O = 24, z = 25, Z = 26, ne = 27, fe = 28, k = 29, B = 30, le = 31, _e = 32, Me = 852, Te = 592, Oe = 15, Ie = Oe;
  function ge(ee) {
    return (ee >>> 24 & 255) + (ee >>> 8 & 65280) + ((ee & 65280) << 8) + ((ee & 255) << 24);
  }
  function Qe() {
    this.mode = 0, this.last = !1, this.wrap = 0, this.havedict = !1, this.flags = 0, this.dmax = 0, this.check = 0, this.total = 0, this.head = null, this.wbits = 0, this.wsize = 0, this.whave = 0, this.wnext = 0, this.window = null, this.hold = 0, this.bits = 0, this.length = 0, this.offset = 0, this.extra = 0, this.lencode = null, this.distcode = null, this.lenbits = 0, this.distbits = 0, this.ncode = 0, this.nlen = 0, this.ndist = 0, this.have = 0, this.next = null, this.lens = new e.Buf16(320), this.work = new e.Buf16(288), this.lendyn = null, this.distdyn = null, this.sane = 0, this.back = 0, this.was = 0;
  }
  function Ze(ee) {
    var ye;
    return !ee || !ee.state ? P : (ye = ee.state, ee.total_in = ee.total_out = ye.total = 0, ee.msg = "", ye.wrap && (ee.adler = ye.wrap & 1), ye.mode = y, ye.last = 0, ye.havedict = 0, ye.dmax = 32768, ye.head = null, ye.hold = 0, ye.bits = 0, ye.lencode = ye.lendyn = new e.Buf32(Me), ye.distcode = ye.distdyn = new e.Buf32(Te), ye.sane = 1, ye.back = -1, d);
  }
  function ze(ee) {
    var ye;
    return !ee || !ee.state ? P : (ye = ee.state, ye.wsize = 0, ye.whave = 0, ye.wnext = 0, Ze(ee));
  }
  function We(ee, ye) {
    var A, we;
    return !ee || !ee.state || (we = ee.state, ye < 0 ? (A = 0, ye = -ye) : (A = (ye >> 4) + 1, ye < 48 && (ye &= 15)), ye && (ye < 8 || ye > 15)) ? P : (we.window !== null && we.wbits !== ye && (we.window = null), we.wrap = A, we.wbits = ye, ze(ee));
  }
  function te(ee, ye) {
    var A, we;
    return ee ? (we = new Qe(), ee.state = we, we.window = null, A = We(ee, ye), A !== d && (ee.state = null), A) : P;
  }
  function oe(ee) {
    return te(ee, Ie);
  }
  var Ee = !0, Re, Pe;
  function De(ee) {
    if (Ee) {
      var ye;
      for (Re = new e.Buf32(512), Pe = new e.Buf32(32), ye = 0; ye < 144; )
        ee.lens[ye++] = 8;
      for (; ye < 256; )
        ee.lens[ye++] = 9;
      for (; ye < 280; )
        ee.lens[ye++] = 7;
      for (; ye < 288; )
        ee.lens[ye++] = 8;
      for (i(o, ee.lens, 0, 288, Re, 0, ee.work, { bits: 9 }), ye = 0; ye < 32; )
        ee.lens[ye++] = 5;
      i(s, ee.lens, 0, 32, Pe, 0, ee.work, { bits: 5 }), Ee = !1;
    }
    ee.lencode = Re, ee.lenbits = 9, ee.distcode = Pe, ee.distbits = 5;
  }
  function je(ee, ye, A, we) {
    var Le, u = ee.state;
    return u.window === null && (u.wsize = 1 << u.wbits, u.wnext = 0, u.whave = 0, u.window = new e.Buf8(u.wsize)), we >= u.wsize ? (e.arraySet(u.window, ye, A - u.wsize, u.wsize, 0), u.wnext = 0, u.whave = u.wsize) : (Le = u.wsize - u.wnext, Le > we && (Le = we), e.arraySet(u.window, ye, A - we, Le, u.wnext), we -= Le, we ? (e.arraySet(u.window, ye, A - we, we, 0), u.wnext = we, u.whave = u.wsize) : (u.wnext += Le, u.wnext === u.wsize && (u.wnext = 0), u.whave < u.wsize && (u.whave += Le))), 0;
  }
  function I(ee, ye) {
    var A, we, Le, u, de, pe, C, Y, he, Fe, Ce, v, c, g, U = 0, V, se, me, Ue, Ye, Ke, qe, He, it = new e.Buf8(4), St, pt, Na = (
      /* permutation of code lengths */
      [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]
    );
    if (!ee || !ee.state || !ee.output || !ee.input && ee.avail_in !== 0)
      return P;
    A = ee.state, A.mode === j && (A.mode = M), de = ee.next_out, Le = ee.output, C = ee.avail_out, u = ee.next_in, we = ee.input, pe = ee.avail_in, Y = A.hold, he = A.bits, Fe = pe, Ce = C, He = d;
    e:
      for (; ; )
        switch (A.mode) {
          case y:
            if (A.wrap === 0) {
              A.mode = M;
              break;
            }
            for (; he < 16; ) {
              if (pe === 0)
                break e;
              pe--, Y += we[u++] << he, he += 8;
            }
            if (A.wrap & 2 && Y === 35615) {
              A.check = 0, it[0] = Y & 255, it[1] = Y >>> 8 & 255, A.check = n(A.check, it, 2, 0), Y = 0, he = 0, A.mode = E;
              break;
            }
            if (A.flags = 0, A.head && (A.head.done = !1), !(A.wrap & 1) || /* check if zlib header allowed */
            (((Y & 255) << 8) + (Y >> 8)) % 31) {
              ee.msg = "incorrect header check", A.mode = B;
              break;
            }
            if ((Y & 15) !== x) {
              ee.msg = "unknown compression method", A.mode = B;
              break;
            }
            if (Y >>>= 4, he -= 4, qe = (Y & 15) + 8, A.wbits === 0)
              A.wbits = qe;
            else if (qe > A.wbits) {
              ee.msg = "invalid window size", A.mode = B;
              break;
            }
            A.dmax = 1 << qe, ee.adler = A.check = 1, A.mode = Y & 512 ? l : j, Y = 0, he = 0;
            break;
          case E:
            for (; he < 16; ) {
              if (pe === 0)
                break e;
              pe--, Y += we[u++] << he, he += 8;
            }
            if (A.flags = Y, (A.flags & 255) !== x) {
              ee.msg = "unknown compression method", A.mode = B;
              break;
            }
            if (A.flags & 57344) {
              ee.msg = "unknown header flags set", A.mode = B;
              break;
            }
            A.head && (A.head.text = Y >> 8 & 1), A.flags & 512 && (it[0] = Y & 255, it[1] = Y >>> 8 & 255, A.check = n(A.check, it, 2, 0)), Y = 0, he = 0, A.mode = F;
          /* falls through */
          case F:
            for (; he < 32; ) {
              if (pe === 0)
                break e;
              pe--, Y += we[u++] << he, he += 8;
            }
            A.head && (A.head.time = Y), A.flags & 512 && (it[0] = Y & 255, it[1] = Y >>> 8 & 255, it[2] = Y >>> 16 & 255, it[3] = Y >>> 24 & 255, A.check = n(A.check, it, 4, 0)), Y = 0, he = 0, A.mode = N;
          /* falls through */
          case N:
            for (; he < 16; ) {
              if (pe === 0)
                break e;
              pe--, Y += we[u++] << he, he += 8;
            }
            A.head && (A.head.xflags = Y & 255, A.head.os = Y >> 8), A.flags & 512 && (it[0] = Y & 255, it[1] = Y >>> 8 & 255, A.check = n(A.check, it, 2, 0)), Y = 0, he = 0, A.mode = S;
          /* falls through */
          case S:
            if (A.flags & 1024) {
              for (; he < 16; ) {
                if (pe === 0)
                  break e;
                pe--, Y += we[u++] << he, he += 8;
              }
              A.length = Y, A.head && (A.head.extra_len = Y), A.flags & 512 && (it[0] = Y & 255, it[1] = Y >>> 8 & 255, A.check = n(A.check, it, 2, 0)), Y = 0, he = 0;
            } else A.head && (A.head.extra = null);
            A.mode = $;
          /* falls through */
          case $:
            if (A.flags & 1024 && (v = A.length, v > pe && (v = pe), v && (A.head && (qe = A.head.extra_len - A.length, A.head.extra || (A.head.extra = new Array(A.head.extra_len)), e.arraySet(
              A.head.extra,
              we,
              u,
              // extra field is limited to 65536 bytes
              // - no need for additional size check
              v,
              /*len + copy > state.head.extra_max - len ? state.head.extra_max : copy,*/
              qe
            )), A.flags & 512 && (A.check = n(A.check, we, v, u)), pe -= v, u += v, A.length -= v), A.length))
              break e;
            A.length = 0, A.mode = H;
          /* falls through */
          case H:
            if (A.flags & 2048) {
              if (pe === 0)
                break e;
              v = 0;
              do
                qe = we[u + v++], A.head && qe && A.length < 65536 && (A.head.name += String.fromCharCode(qe));
              while (qe && v < pe);
              if (A.flags & 512 && (A.check = n(A.check, we, v, u)), pe -= v, u += v, qe)
                break e;
            } else A.head && (A.head.name = null);
            A.length = 0, A.mode = ie;
          /* falls through */
          case ie:
            if (A.flags & 4096) {
              if (pe === 0)
                break e;
              v = 0;
              do
                qe = we[u + v++], A.head && qe && A.length < 65536 && (A.head.comment += String.fromCharCode(qe));
              while (qe && v < pe);
              if (A.flags & 512 && (A.check = n(A.check, we, v, u)), pe -= v, u += v, qe)
                break e;
            } else A.head && (A.head.comment = null);
            A.mode = be;
          /* falls through */
          case be:
            if (A.flags & 512) {
              for (; he < 16; ) {
                if (pe === 0)
                  break e;
                pe--, Y += we[u++] << he, he += 8;
              }
              if (Y !== (A.check & 65535)) {
                ee.msg = "header crc mismatch", A.mode = B;
                break;
              }
              Y = 0, he = 0;
            }
            A.head && (A.head.hcrc = A.flags >> 9 & 1, A.head.done = !0), ee.adler = A.check = 0, A.mode = j;
            break;
          case l:
            for (; he < 32; ) {
              if (pe === 0)
                break e;
              pe--, Y += we[u++] << he, he += 8;
            }
            ee.adler = A.check = ge(Y), Y = 0, he = 0, A.mode = _;
          /* falls through */
          case _:
            if (A.havedict === 0)
              return ee.next_out = de, ee.avail_out = C, ee.next_in = u, ee.avail_in = pe, A.hold = Y, A.bits = he, L;
            ee.adler = A.check = 1, A.mode = j;
          /* falls through */
          case j:
            if (ye === h || ye === p)
              break e;
          /* falls through */
          case M:
            if (A.last) {
              Y >>>= he & 7, he -= he & 7, A.mode = ne;
              break;
            }
            for (; he < 3; ) {
              if (pe === 0)
                break e;
              pe--, Y += we[u++] << he, he += 8;
            }
            switch (A.last = Y & 1, Y >>>= 1, he -= 1, Y & 3) {
              case 0:
                A.mode = ce;
                break;
              case 1:
                if (De(A), A.mode = X, ye === p) {
                  Y >>>= 2, he -= 2;
                  break e;
                }
                break;
              case 2:
                A.mode = J;
                break;
              case 3:
                ee.msg = "invalid block type", A.mode = B;
            }
            Y >>>= 2, he -= 2;
            break;
          case ce:
            for (Y >>>= he & 7, he -= he & 7; he < 32; ) {
              if (pe === 0)
                break e;
              pe--, Y += we[u++] << he, he += 8;
            }
            if ((Y & 65535) !== (Y >>> 16 ^ 65535)) {
              ee.msg = "invalid stored block lengths", A.mode = B;
              break;
            }
            if (A.length = Y & 65535, Y = 0, he = 0, A.mode = re, ye === p)
              break e;
          /* falls through */
          case re:
            A.mode = ae;
          /* falls through */
          case ae:
            if (v = A.length, v) {
              if (v > pe && (v = pe), v > C && (v = C), v === 0)
                break e;
              e.arraySet(Le, we, u, v, de), pe -= v, u += v, C -= v, de += v, A.length -= v;
              break;
            }
            A.mode = j;
            break;
          case J:
            for (; he < 14; ) {
              if (pe === 0)
                break e;
              pe--, Y += we[u++] << he, he += 8;
            }
            if (A.nlen = (Y & 31) + 257, Y >>>= 5, he -= 5, A.ndist = (Y & 31) + 1, Y >>>= 5, he -= 5, A.ncode = (Y & 15) + 4, Y >>>= 4, he -= 4, A.nlen > 286 || A.ndist > 30) {
              ee.msg = "too many length or distance symbols", A.mode = B;
              break;
            }
            A.have = 0, A.mode = ue;
          /* falls through */
          case ue:
            for (; A.have < A.ncode; ) {
              for (; he < 3; ) {
                if (pe === 0)
                  break e;
                pe--, Y += we[u++] << he, he += 8;
              }
              A.lens[Na[A.have++]] = Y & 7, Y >>>= 3, he -= 3;
            }
            for (; A.have < 19; )
              A.lens[Na[A.have++]] = 0;
            if (A.lencode = A.lendyn, A.lenbits = 7, St = { bits: A.lenbits }, He = i(a, A.lens, 0, 19, A.lencode, 0, A.work, St), A.lenbits = St.bits, He) {
              ee.msg = "invalid code lengths set", A.mode = B;
              break;
            }
            A.have = 0, A.mode = Se;
          /* falls through */
          case Se:
            for (; A.have < A.nlen + A.ndist; ) {
              for (; U = A.lencode[Y & (1 << A.lenbits) - 1], V = U >>> 24, se = U >>> 16 & 255, me = U & 65535, !(V <= he); ) {
                if (pe === 0)
                  break e;
                pe--, Y += we[u++] << he, he += 8;
              }
              if (me < 16)
                Y >>>= V, he -= V, A.lens[A.have++] = me;
              else {
                if (me === 16) {
                  for (pt = V + 2; he < pt; ) {
                    if (pe === 0)
                      break e;
                    pe--, Y += we[u++] << he, he += 8;
                  }
                  if (Y >>>= V, he -= V, A.have === 0) {
                    ee.msg = "invalid bit length repeat", A.mode = B;
                    break;
                  }
                  qe = A.lens[A.have - 1], v = 3 + (Y & 3), Y >>>= 2, he -= 2;
                } else if (me === 17) {
                  for (pt = V + 3; he < pt; ) {
                    if (pe === 0)
                      break e;
                    pe--, Y += we[u++] << he, he += 8;
                  }
                  Y >>>= V, he -= V, qe = 0, v = 3 + (Y & 7), Y >>>= 3, he -= 3;
                } else {
                  for (pt = V + 7; he < pt; ) {
                    if (pe === 0)
                      break e;
                    pe--, Y += we[u++] << he, he += 8;
                  }
                  Y >>>= V, he -= V, qe = 0, v = 11 + (Y & 127), Y >>>= 7, he -= 7;
                }
                if (A.have + v > A.nlen + A.ndist) {
                  ee.msg = "invalid bit length repeat", A.mode = B;
                  break;
                }
                for (; v--; )
                  A.lens[A.have++] = qe;
              }
            }
            if (A.mode === B)
              break;
            if (A.lens[256] === 0) {
              ee.msg = "invalid code -- missing end-of-block", A.mode = B;
              break;
            }
            if (A.lenbits = 9, St = { bits: A.lenbits }, He = i(o, A.lens, 0, A.nlen, A.lencode, 0, A.work, St), A.lenbits = St.bits, He) {
              ee.msg = "invalid literal/lengths set", A.mode = B;
              break;
            }
            if (A.distbits = 6, A.distcode = A.distdyn, St = { bits: A.distbits }, He = i(s, A.lens, A.nlen, A.ndist, A.distcode, 0, A.work, St), A.distbits = St.bits, He) {
              ee.msg = "invalid distances set", A.mode = B;
              break;
            }
            if (A.mode = X, ye === p)
              break e;
          /* falls through */
          case X:
            A.mode = Q;
          /* falls through */
          case Q:
            if (pe >= 6 && C >= 258) {
              ee.next_out = de, ee.avail_out = C, ee.next_in = u, ee.avail_in = pe, A.hold = Y, A.bits = he, r(ee, Ce), de = ee.next_out, Le = ee.output, C = ee.avail_out, u = ee.next_in, we = ee.input, pe = ee.avail_in, Y = A.hold, he = A.bits, A.mode === j && (A.back = -1);
              break;
            }
            for (A.back = 0; U = A.lencode[Y & (1 << A.lenbits) - 1], V = U >>> 24, se = U >>> 16 & 255, me = U & 65535, !(V <= he); ) {
              if (pe === 0)
                break e;
              pe--, Y += we[u++] << he, he += 8;
            }
            if (se && (se & 240) === 0) {
              for (Ue = V, Ye = se, Ke = me; U = A.lencode[Ke + ((Y & (1 << Ue + Ye) - 1) >> Ue)], V = U >>> 24, se = U >>> 16 & 255, me = U & 65535, !(Ue + V <= he); ) {
                if (pe === 0)
                  break e;
                pe--, Y += we[u++] << he, he += 8;
              }
              Y >>>= Ue, he -= Ue, A.back += Ue;
            }
            if (Y >>>= V, he -= V, A.back += V, A.length = me, se === 0) {
              A.mode = Z;
              break;
            }
            if (se & 32) {
              A.back = -1, A.mode = j;
              break;
            }
            if (se & 64) {
              ee.msg = "invalid literal/length code", A.mode = B;
              break;
            }
            A.extra = se & 15, A.mode = G;
          /* falls through */
          case G:
            if (A.extra) {
              for (pt = A.extra; he < pt; ) {
                if (pe === 0)
                  break e;
                pe--, Y += we[u++] << he, he += 8;
              }
              A.length += Y & (1 << A.extra) - 1, Y >>>= A.extra, he -= A.extra, A.back += A.extra;
            }
            A.was = A.length, A.mode = K;
          /* falls through */
          case K:
            for (; U = A.distcode[Y & (1 << A.distbits) - 1], V = U >>> 24, se = U >>> 16 & 255, me = U & 65535, !(V <= he); ) {
              if (pe === 0)
                break e;
              pe--, Y += we[u++] << he, he += 8;
            }
            if ((se & 240) === 0) {
              for (Ue = V, Ye = se, Ke = me; U = A.distcode[Ke + ((Y & (1 << Ue + Ye) - 1) >> Ue)], V = U >>> 24, se = U >>> 16 & 255, me = U & 65535, !(Ue + V <= he); ) {
                if (pe === 0)
                  break e;
                pe--, Y += we[u++] << he, he += 8;
              }
              Y >>>= Ue, he -= Ue, A.back += Ue;
            }
            if (Y >>>= V, he -= V, A.back += V, se & 64) {
              ee.msg = "invalid distance code", A.mode = B;
              break;
            }
            A.offset = me, A.extra = se & 15, A.mode = O;
          /* falls through */
          case O:
            if (A.extra) {
              for (pt = A.extra; he < pt; ) {
                if (pe === 0)
                  break e;
                pe--, Y += we[u++] << he, he += 8;
              }
              A.offset += Y & (1 << A.extra) - 1, Y >>>= A.extra, he -= A.extra, A.back += A.extra;
            }
            if (A.offset > A.dmax) {
              ee.msg = "invalid distance too far back", A.mode = B;
              break;
            }
            A.mode = z;
          /* falls through */
          case z:
            if (C === 0)
              break e;
            if (v = Ce - C, A.offset > v) {
              if (v = A.offset - v, v > A.whave && A.sane) {
                ee.msg = "invalid distance too far back", A.mode = B;
                break;
              }
              v > A.wnext ? (v -= A.wnext, c = A.wsize - v) : c = A.wnext - v, v > A.length && (v = A.length), g = A.window;
            } else
              g = Le, c = de - A.offset, v = A.length;
            v > C && (v = C), C -= v, A.length -= v;
            do
              Le[de++] = g[c++];
            while (--v);
            A.length === 0 && (A.mode = Q);
            break;
          case Z:
            if (C === 0)
              break e;
            Le[de++] = A.length, C--, A.mode = Q;
            break;
          case ne:
            if (A.wrap) {
              for (; he < 32; ) {
                if (pe === 0)
                  break e;
                pe--, Y |= we[u++] << he, he += 8;
              }
              if (Ce -= C, ee.total_out += Ce, A.total += Ce, Ce && (ee.adler = A.check = /*UPDATE(state.check, put - _out, _out);*/
              A.flags ? n(A.check, Le, Ce, de - Ce) : t(A.check, Le, Ce, de - Ce)), Ce = C, (A.flags ? Y : ge(Y)) !== A.check) {
                ee.msg = "incorrect data check", A.mode = B;
                break;
              }
              Y = 0, he = 0;
            }
            A.mode = fe;
          /* falls through */
          case fe:
            if (A.wrap && A.flags) {
              for (; he < 32; ) {
                if (pe === 0)
                  break e;
                pe--, Y += we[u++] << he, he += 8;
              }
              if (Y !== (A.total & 4294967295)) {
                ee.msg = "incorrect length check", A.mode = B;
                break;
              }
              Y = 0, he = 0;
            }
            A.mode = k;
          /* falls through */
          case k:
            He = b;
            break e;
          case B:
            He = q;
            break e;
          case le:
            return D;
          case _e:
          /* falls through */
          default:
            return P;
        }
    return ee.next_out = de, ee.avail_out = C, ee.next_in = u, ee.avail_in = pe, A.hold = Y, A.bits = he, (A.wsize || Ce !== ee.avail_out && A.mode < B && (A.mode < ne || ye !== f)) && je(ee, ee.output, ee.next_out, Ce - ee.avail_out), Fe -= ee.avail_in, Ce -= ee.avail_out, ee.total_in += Fe, ee.total_out += Ce, A.total += Ce, A.wrap && Ce && (ee.adler = A.check = /*UPDATE(state.check, strm.next_out - _out, _out);*/
    A.flags ? n(A.check, Le, Ce, ee.next_out - Ce) : t(A.check, Le, Ce, ee.next_out - Ce)), ee.data_type = A.bits + (A.last ? 64 : 0) + (A.mode === j ? 128 : 0) + (A.mode === X || A.mode === re ? 256 : 0), (Fe === 0 && Ce === 0 || ye === f) && He === d && (He = w), He;
  }
  function xe(ee) {
    if (!ee || !ee.state)
      return P;
    var ye = ee.state;
    return ye.window && (ye.window = null), ee.state = null, d;
  }
  function ve(ee, ye) {
    var A;
    return !ee || !ee.state || (A = ee.state, (A.wrap & 2) === 0) ? P : (A.head = ye, ye.done = !1, d);
  }
  function Ae(ee, ye) {
    var A = ye.length, we, Le, u;
    return !ee || !ee.state || (we = ee.state, we.wrap !== 0 && we.mode !== _) ? P : we.mode === _ && (Le = 1, Le = t(Le, ye, A, 0), Le !== we.check) ? q : (u = je(ee, ye, A, A), u ? (we.mode = le, D) : (we.havedict = 1, d));
  }
  return lt.inflateReset = ze, lt.inflateReset2 = We, lt.inflateResetKeep = Ze, lt.inflateInit = oe, lt.inflateInit2 = te, lt.inflate = I, lt.inflateEnd = xe, lt.inflateGetHeader = ve, lt.inflateSetDictionary = Ae, lt.inflateInfo = "pako inflate (from Nodeca project)", lt;
}
var Wi, Zs;
function g0() {
  return Zs || (Zs = 1, Wi = {
    /* Allowed flush values; see deflate() and inflate() below for details */
    Z_NO_FLUSH: 0,
    Z_PARTIAL_FLUSH: 1,
    Z_SYNC_FLUSH: 2,
    Z_FULL_FLUSH: 3,
    Z_FINISH: 4,
    Z_BLOCK: 5,
    Z_TREES: 6,
    /* Return codes for the compression/decompression functions. Negative values
    * are errors, positive values are used for special but normal events.
    */
    Z_OK: 0,
    Z_STREAM_END: 1,
    Z_NEED_DICT: 2,
    Z_ERRNO: -1,
    Z_STREAM_ERROR: -2,
    Z_DATA_ERROR: -3,
    //Z_MEM_ERROR:     -4,
    Z_BUF_ERROR: -5,
    //Z_VERSION_ERROR: -6,
    /* compression levels */
    Z_NO_COMPRESSION: 0,
    Z_BEST_SPEED: 1,
    Z_BEST_COMPRESSION: 9,
    Z_DEFAULT_COMPRESSION: -1,
    Z_FILTERED: 1,
    Z_HUFFMAN_ONLY: 2,
    Z_RLE: 3,
    Z_FIXED: 4,
    Z_DEFAULT_STRATEGY: 0,
    /* Possible values of the data_type field (though see inflate()) */
    Z_BINARY: 0,
    Z_TEXT: 1,
    //Z_ASCII:                1, // = Z_TEXT (deprecated)
    Z_UNKNOWN: 2,
    /* The deflate compression method */
    Z_DEFLATED: 8
    //Z_NULL:                 null // Use -1 or null inline, depending on var type
  }), Wi;
}
var Xs;
function x0() {
  return Xs || (Xs = 1, (function(e) {
    var t = Ir(), n = f0(), r = u0(), i = p0(), a = g0();
    for (var o in a)
      e[o] = a[o];
    e.NONE = 0, e.DEFLATE = 1, e.INFLATE = 2, e.GZIP = 3, e.GUNZIP = 4, e.DEFLATERAW = 5, e.INFLATERAW = 6, e.UNZIP = 7;
    var s = 31, f = 139;
    function h(p) {
      if (typeof p != "number" || p < e.DEFLATE || p > e.UNZIP)
        throw new TypeError("Bad argument");
      this.dictionary = null, this.err = 0, this.flush = 0, this.init_done = !1, this.level = 0, this.memLevel = 0, this.mode = p, this.strategy = 0, this.windowBits = 0, this.write_in_progress = !1, this.pending_close = !1, this.gzip_id_bytes_read = 0;
    }
    h.prototype.close = function() {
      if (this.write_in_progress) {
        this.pending_close = !0;
        return;
      }
      this.pending_close = !1, t(this.init_done, "close before init"), t(this.mode <= e.UNZIP), this.mode === e.DEFLATE || this.mode === e.GZIP || this.mode === e.DEFLATERAW ? r.deflateEnd(this.strm) : (this.mode === e.INFLATE || this.mode === e.GUNZIP || this.mode === e.INFLATERAW || this.mode === e.UNZIP) && i.inflateEnd(this.strm), this.mode = e.NONE, this.dictionary = null;
    }, h.prototype.write = function(p, d, b, L, P, q, D) {
      return this._write(!0, p, d, b, L, P, q, D);
    }, h.prototype.writeSync = function(p, d, b, L, P, q, D) {
      return this._write(!1, p, d, b, L, P, q, D);
    }, h.prototype._write = function(p, d, b, L, P, q, D, w) {
      if (t.equal(arguments.length, 8), t(this.init_done, "write before init"), t(this.mode !== e.NONE, "already finalized"), t.equal(!1, this.write_in_progress, "write already in progress"), t.equal(!1, this.pending_close, "close is pending"), this.write_in_progress = !0, t.equal(!1, d === void 0, "must provide flush value"), this.write_in_progress = !0, d !== e.Z_NO_FLUSH && d !== e.Z_PARTIAL_FLUSH && d !== e.Z_SYNC_FLUSH && d !== e.Z_FULL_FLUSH && d !== e.Z_FINISH && d !== e.Z_BLOCK)
        throw new Error("Invalid flush value");
      if (b == null && (b = $e.alloc(0), P = 0, L = 0), this.strm.avail_in = P, this.strm.input = b, this.strm.next_in = L, this.strm.avail_out = w, this.strm.output = q, this.strm.next_out = D, this.flush = d, !p)
        return this._process(), this._checkError() ? this._afterSync() : void 0;
      var x = this;
      return Ne.nextTick(function() {
        x._process(), x._after();
      }), this;
    }, h.prototype._afterSync = function() {
      var p = this.strm.avail_out, d = this.strm.avail_in;
      return this.write_in_progress = !1, [d, p];
    }, h.prototype._process = function() {
      var p = null;
      switch (this.mode) {
        case e.DEFLATE:
        case e.GZIP:
        case e.DEFLATERAW:
          this.err = r.deflate(this.strm, this.flush);
          break;
        case e.UNZIP:
          switch (this.strm.avail_in > 0 && (p = this.strm.next_in), this.gzip_id_bytes_read) {
            case 0:
              if (p === null)
                break;
              if (this.strm.input[p] === s) {
                if (this.gzip_id_bytes_read = 1, p++, this.strm.avail_in === 1)
                  break;
              } else {
                this.mode = e.INFLATE;
                break;
              }
            // fallthrough
            case 1:
              if (p === null)
                break;
              this.strm.input[p] === f ? (this.gzip_id_bytes_read = 2, this.mode = e.GUNZIP) : this.mode = e.INFLATE;
              break;
            default:
              throw new Error("invalid number of gzip magic number bytes read");
          }
        // fallthrough
        case e.INFLATE:
        case e.GUNZIP:
        case e.INFLATERAW:
          for (this.err = i.inflate(
            this.strm,
            this.flush
            // If data was encoded with dictionary
          ), this.err === e.Z_NEED_DICT && this.dictionary && (this.err = i.inflateSetDictionary(this.strm, this.dictionary), this.err === e.Z_OK ? this.err = i.inflate(this.strm, this.flush) : this.err === e.Z_DATA_ERROR && (this.err = e.Z_NEED_DICT)); this.strm.avail_in > 0 && this.mode === e.GUNZIP && this.err === e.Z_STREAM_END && this.strm.next_in[0] !== 0; )
            this.reset(), this.err = i.inflate(this.strm, this.flush);
          break;
        default:
          throw new Error("Unknown mode " + this.mode);
      }
    }, h.prototype._checkError = function() {
      switch (this.err) {
        case e.Z_OK:
        case e.Z_BUF_ERROR:
          if (this.strm.avail_out !== 0 && this.flush === e.Z_FINISH)
            return this._error("unexpected end of file"), !1;
          break;
        case e.Z_STREAM_END:
          break;
        case e.Z_NEED_DICT:
          return this.dictionary == null ? this._error("Missing dictionary") : this._error("Bad dictionary"), !1;
        default:
          return this._error("Zlib error"), !1;
      }
      return !0;
    }, h.prototype._after = function() {
      if (this._checkError()) {
        var p = this.strm.avail_out, d = this.strm.avail_in;
        this.write_in_progress = !1, this.callback(d, p), this.pending_close && this.close();
      }
    }, h.prototype._error = function(p) {
      this.strm.msg && (p = this.strm.msg), this.onerror(
        p,
        this.err
        // no hope of rescue.
      ), this.write_in_progress = !1, this.pending_close && this.close();
    }, h.prototype.init = function(p, d, b, L, P) {
      t(arguments.length === 4 || arguments.length === 5, "init(windowBits, level, memLevel, strategy, [dictionary])"), t(p >= 8 && p <= 15, "invalid windowBits"), t(d >= -1 && d <= 9, "invalid compression level"), t(b >= 1 && b <= 9, "invalid memlevel"), t(L === e.Z_FILTERED || L === e.Z_HUFFMAN_ONLY || L === e.Z_RLE || L === e.Z_FIXED || L === e.Z_DEFAULT_STRATEGY, "invalid strategy"), this._init(d, p, b, L, P), this._setDictionary();
    }, h.prototype.params = function() {
      throw new Error("deflateParams Not supported");
    }, h.prototype.reset = function() {
      this._reset(), this._setDictionary();
    }, h.prototype._init = function(p, d, b, L, P) {
      switch (this.level = p, this.windowBits = d, this.memLevel = b, this.strategy = L, this.flush = e.Z_NO_FLUSH, this.err = e.Z_OK, (this.mode === e.GZIP || this.mode === e.GUNZIP) && (this.windowBits += 16), this.mode === e.UNZIP && (this.windowBits += 32), (this.mode === e.DEFLATERAW || this.mode === e.INFLATERAW) && (this.windowBits = -1 * this.windowBits), this.strm = new n(), this.mode) {
        case e.DEFLATE:
        case e.GZIP:
        case e.DEFLATERAW:
          this.err = r.deflateInit2(this.strm, this.level, e.Z_DEFLATED, this.windowBits, this.memLevel, this.strategy);
          break;
        case e.INFLATE:
        case e.GUNZIP:
        case e.INFLATERAW:
        case e.UNZIP:
          this.err = i.inflateInit2(this.strm, this.windowBits);
          break;
        default:
          throw new Error("Unknown mode " + this.mode);
      }
      this.err !== e.Z_OK && this._error("Init error"), this.dictionary = P, this.write_in_progress = !1, this.init_done = !0;
    }, h.prototype._setDictionary = function() {
      if (this.dictionary != null) {
        switch (this.err = e.Z_OK, this.mode) {
          case e.DEFLATE:
          case e.DEFLATERAW:
            this.err = r.deflateSetDictionary(this.strm, this.dictionary);
            break;
        }
        this.err !== e.Z_OK && this._error("Failed to set dictionary");
      }
    }, h.prototype._reset = function() {
      switch (this.err = e.Z_OK, this.mode) {
        case e.DEFLATE:
        case e.DEFLATERAW:
        case e.GZIP:
          this.err = r.deflateReset(this.strm);
          break;
        case e.INFLATE:
        case e.INFLATERAW:
        case e.GUNZIP:
          this.err = i.inflateReset(this.strm);
          break;
      }
      this.err !== e.Z_OK && this._error("Failed to reset stream");
    }, e.Zlib = h;
  })(yi)), yi;
}
var Vs;
function y0() {
  return Vs || (Vs = 1, (function(e) {
    var t = $t().Buffer, n = wl().Transform, r = x0(), i = Dt(), a = Ir().ok, o = $t().kMaxLength, s = "Cannot create final Buffer. It would be larger than 0x" + o.toString(16) + " bytes";
    r.Z_MIN_WINDOWBITS = 8, r.Z_MAX_WINDOWBITS = 15, r.Z_DEFAULT_WINDOWBITS = 15, r.Z_MIN_CHUNK = 64, r.Z_MAX_CHUNK = 1 / 0, r.Z_DEFAULT_CHUNK = 16 * 1024, r.Z_MIN_MEMLEVEL = 1, r.Z_MAX_MEMLEVEL = 9, r.Z_DEFAULT_MEMLEVEL = 8, r.Z_MIN_LEVEL = -1, r.Z_MAX_LEVEL = 9, r.Z_DEFAULT_LEVEL = r.Z_DEFAULT_COMPRESSION;
    for (var f = Object.keys(r), h = 0; h < f.length; h++) {
      var p = f[h];
      p.match(/^Z/) && Object.defineProperty(e, p, {
        enumerable: !0,
        value: r[p],
        writable: !1
      });
    }
    for (var d = {
      Z_OK: r.Z_OK,
      Z_STREAM_END: r.Z_STREAM_END,
      Z_NEED_DICT: r.Z_NEED_DICT,
      Z_ERRNO: r.Z_ERRNO,
      Z_STREAM_ERROR: r.Z_STREAM_ERROR,
      Z_DATA_ERROR: r.Z_DATA_ERROR,
      Z_MEM_ERROR: r.Z_MEM_ERROR,
      Z_BUF_ERROR: r.Z_BUF_ERROR,
      Z_VERSION_ERROR: r.Z_VERSION_ERROR
    }, b = Object.keys(d), L = 0; L < b.length; L++) {
      var P = b[L];
      d[d[P]] = P;
    }
    Object.defineProperty(e, "codes", {
      enumerable: !0,
      value: Object.freeze(d),
      writable: !1
    }), e.Deflate = w, e.Inflate = x, e.Gzip = y, e.Gunzip = E, e.DeflateRaw = F, e.InflateRaw = N, e.Unzip = S, e.createDeflate = function(l) {
      return new w(l);
    }, e.createInflate = function(l) {
      return new x(l);
    }, e.createDeflateRaw = function(l) {
      return new F(l);
    }, e.createInflateRaw = function(l) {
      return new N(l);
    }, e.createGzip = function(l) {
      return new y(l);
    }, e.createGunzip = function(l) {
      return new E(l);
    }, e.createUnzip = function(l) {
      return new S(l);
    }, e.deflate = function(l, _, j) {
      return typeof _ == "function" && (j = _, _ = {}), q(new w(_), l, j);
    }, e.deflateSync = function(l, _) {
      return D(new w(_), l);
    }, e.gzip = function(l, _, j) {
      return typeof _ == "function" && (j = _, _ = {}), q(new y(_), l, j);
    }, e.gzipSync = function(l, _) {
      return D(new y(_), l);
    }, e.deflateRaw = function(l, _, j) {
      return typeof _ == "function" && (j = _, _ = {}), q(new F(_), l, j);
    }, e.deflateRawSync = function(l, _) {
      return D(new F(_), l);
    }, e.unzip = function(l, _, j) {
      return typeof _ == "function" && (j = _, _ = {}), q(new S(_), l, j);
    }, e.unzipSync = function(l, _) {
      return D(new S(_), l);
    }, e.inflate = function(l, _, j) {
      return typeof _ == "function" && (j = _, _ = {}), q(new x(_), l, j);
    }, e.inflateSync = function(l, _) {
      return D(new x(_), l);
    }, e.gunzip = function(l, _, j) {
      return typeof _ == "function" && (j = _, _ = {}), q(new E(_), l, j);
    }, e.gunzipSync = function(l, _) {
      return D(new E(_), l);
    }, e.inflateRaw = function(l, _, j) {
      return typeof _ == "function" && (j = _, _ = {}), q(new N(_), l, j);
    }, e.inflateRawSync = function(l, _) {
      return D(new N(_), l);
    };
    function q(l, _, j) {
      var M = [], ce = 0;
      l.on("error", ae), l.on("end", J), l.end(_), re();
      function re() {
        for (var ue; (ue = l.read()) !== null; )
          M.push(ue), ce += ue.length;
        l.once("readable", re);
      }
      function ae(ue) {
        l.removeListener("end", J), l.removeListener("readable", re), j(ue);
      }
      function J() {
        var ue, Se = null;
        ce >= o ? Se = new RangeError(s) : ue = t.concat(M, ce), M = [], l.close(), j(Se, ue);
      }
    }
    function D(l, _) {
      if (typeof _ == "string" && (_ = t.from(_)), !t.isBuffer(_)) throw new TypeError("Not a string or buffer");
      var j = l._finishFlushFlag;
      return l._processChunk(_, j);
    }
    function w(l) {
      if (!(this instanceof w)) return new w(l);
      H.call(this, l, r.DEFLATE);
    }
    function x(l) {
      if (!(this instanceof x)) return new x(l);
      H.call(this, l, r.INFLATE);
    }
    function y(l) {
      if (!(this instanceof y)) return new y(l);
      H.call(this, l, r.GZIP);
    }
    function E(l) {
      if (!(this instanceof E)) return new E(l);
      H.call(this, l, r.GUNZIP);
    }
    function F(l) {
      if (!(this instanceof F)) return new F(l);
      H.call(this, l, r.DEFLATERAW);
    }
    function N(l) {
      if (!(this instanceof N)) return new N(l);
      H.call(this, l, r.INFLATERAW);
    }
    function S(l) {
      if (!(this instanceof S)) return new S(l);
      H.call(this, l, r.UNZIP);
    }
    function $(l) {
      return l === r.Z_NO_FLUSH || l === r.Z_PARTIAL_FLUSH || l === r.Z_SYNC_FLUSH || l === r.Z_FULL_FLUSH || l === r.Z_FINISH || l === r.Z_BLOCK;
    }
    function H(l, _) {
      var j = this;
      if (this._opts = l = l || {}, this._chunkSize = l.chunkSize || e.Z_DEFAULT_CHUNK, n.call(this, l), l.flush && !$(l.flush))
        throw new Error("Invalid flush flag: " + l.flush);
      if (l.finishFlush && !$(l.finishFlush))
        throw new Error("Invalid flush flag: " + l.finishFlush);
      if (this._flushFlag = l.flush || r.Z_NO_FLUSH, this._finishFlushFlag = typeof l.finishFlush < "u" ? l.finishFlush : r.Z_FINISH, l.chunkSize && (l.chunkSize < e.Z_MIN_CHUNK || l.chunkSize > e.Z_MAX_CHUNK))
        throw new Error("Invalid chunk size: " + l.chunkSize);
      if (l.windowBits && (l.windowBits < e.Z_MIN_WINDOWBITS || l.windowBits > e.Z_MAX_WINDOWBITS))
        throw new Error("Invalid windowBits: " + l.windowBits);
      if (l.level && (l.level < e.Z_MIN_LEVEL || l.level > e.Z_MAX_LEVEL))
        throw new Error("Invalid compression level: " + l.level);
      if (l.memLevel && (l.memLevel < e.Z_MIN_MEMLEVEL || l.memLevel > e.Z_MAX_MEMLEVEL))
        throw new Error("Invalid memLevel: " + l.memLevel);
      if (l.strategy && l.strategy != e.Z_FILTERED && l.strategy != e.Z_HUFFMAN_ONLY && l.strategy != e.Z_RLE && l.strategy != e.Z_FIXED && l.strategy != e.Z_DEFAULT_STRATEGY)
        throw new Error("Invalid strategy: " + l.strategy);
      if (l.dictionary && !t.isBuffer(l.dictionary))
        throw new Error("Invalid dictionary: it should be a Buffer instance");
      this._handle = new r.Zlib(_);
      var M = this;
      this._hadError = !1, this._handle.onerror = function(ae, J) {
        ie(M), M._hadError = !0;
        var ue = new Error(ae);
        ue.errno = J, ue.code = e.codes[J], M.emit("error", ue);
      };
      var ce = e.Z_DEFAULT_COMPRESSION;
      typeof l.level == "number" && (ce = l.level);
      var re = e.Z_DEFAULT_STRATEGY;
      typeof l.strategy == "number" && (re = l.strategy), this._handle.init(l.windowBits || e.Z_DEFAULT_WINDOWBITS, ce, l.memLevel || e.Z_DEFAULT_MEMLEVEL, re, l.dictionary), this._buffer = t.allocUnsafe(this._chunkSize), this._offset = 0, this._level = ce, this._strategy = re, this.once("end", this.close), Object.defineProperty(this, "_closed", {
        get: function() {
          return !j._handle;
        },
        configurable: !0,
        enumerable: !0
      });
    }
    i.inherits(H, n), H.prototype.params = function(l, _, j) {
      if (l < e.Z_MIN_LEVEL || l > e.Z_MAX_LEVEL)
        throw new RangeError("Invalid compression level: " + l);
      if (_ != e.Z_FILTERED && _ != e.Z_HUFFMAN_ONLY && _ != e.Z_RLE && _ != e.Z_FIXED && _ != e.Z_DEFAULT_STRATEGY)
        throw new TypeError("Invalid strategy: " + _);
      if (this._level !== l || this._strategy !== _) {
        var M = this;
        this.flush(r.Z_SYNC_FLUSH, function() {
          a(M._handle, "zlib binding closed"), M._handle.params(l, _), M._hadError || (M._level = l, M._strategy = _, j && j());
        });
      } else
        Ne.nextTick(j);
    }, H.prototype.reset = function() {
      return a(this._handle, "zlib binding closed"), this._handle.reset();
    }, H.prototype._flush = function(l) {
      this._transform(t.alloc(0), "", l);
    }, H.prototype.flush = function(l, _) {
      var j = this, M = this._writableState;
      (typeof l == "function" || l === void 0 && !_) && (_ = l, l = r.Z_FULL_FLUSH), M.ended ? _ && Ne.nextTick(_) : M.ending ? _ && this.once("end", _) : M.needDrain ? _ && this.once("drain", function() {
        return j.flush(l, _);
      }) : (this._flushFlag = l, this.write(t.alloc(0), "", _));
    }, H.prototype.close = function(l) {
      ie(this, l), Ne.nextTick(be, this);
    };
    function ie(l, _) {
      _ && Ne.nextTick(_), l._handle && (l._handle.close(), l._handle = null);
    }
    function be(l) {
      l.emit("close");
    }
    H.prototype._transform = function(l, _, j) {
      var M, ce = this._writableState, re = ce.ending || ce.ended, ae = re && (!l || ce.length === l.length);
      if (l !== null && !t.isBuffer(l)) return j(new Error("invalid input"));
      if (!this._handle) return j(new Error("zlib binding closed"));
      ae ? M = this._finishFlushFlag : (M = this._flushFlag, l.length >= ce.length && (this._flushFlag = this._opts.flush || r.Z_NO_FLUSH)), this._processChunk(l, M, j);
    }, H.prototype._processChunk = function(l, _, j) {
      var M = l && l.length, ce = this._chunkSize - this._offset, re = 0, ae = this, J = typeof j == "function";
      if (!J) {
        var ue = [], Se = 0, X;
        this.on("error", function(z) {
          X = z;
        }), a(this._handle, "zlib binding closed");
        do
          var Q = this._handle.writeSync(
            _,
            l,
            // in
            re,
            // in_off
            M,
            // in_len
            this._buffer,
            // out
            this._offset,
            //out_off
            ce
          );
        while (!this._hadError && O(Q[0], Q[1]));
        if (this._hadError)
          throw X;
        if (Se >= o)
          throw ie(this), new RangeError(s);
        var G = t.concat(ue, Se);
        return ie(this), G;
      }
      a(this._handle, "zlib binding closed");
      var K = this._handle.write(
        _,
        l,
        // in
        re,
        // in_off
        M,
        // in_len
        this._buffer,
        // out
        this._offset,
        //out_off
        ce
      );
      K.buffer = l, K.callback = O;
      function O(z, Z) {
        if (this && (this.buffer = null, this.callback = null), !ae._hadError) {
          var ne = ce - Z;
          if (a(ne >= 0, "have should not go down"), ne > 0) {
            var fe = ae._buffer.slice(ae._offset, ae._offset + ne);
            ae._offset += ne, J ? ae.push(fe) : (ue.push(fe), Se += fe.length);
          }
          if ((Z === 0 || ae._offset >= ae._chunkSize) && (ce = ae._chunkSize, ae._offset = 0, ae._buffer = t.allocUnsafe(ae._chunkSize)), Z === 0) {
            if (re += M - z, M = z, !J) return !0;
            var k = ae._handle.write(_, l, re, M, ae._buffer, ae._offset, ae._chunkSize);
            k.callback = O, k.buffer = l;
            return;
          }
          if (!J) return !1;
          j();
        }
      }
    }, i.inherits(w, H), i.inherits(x, H), i.inherits(y, H), i.inherits(E, H), i.inherits(F, H), i.inherits(N, H), i.inherits(S, H);
  })(xi)), xi;
}
var m0 = y0();
const Ut = /* @__PURE__ */ Lr(m0);
/*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) */
function b0(e) {
  return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array";
}
function Wr(e, ...t) {
  if (!b0(e))
    throw new Error("Uint8Array expected");
  if (t.length > 0 && !t.includes(e.length))
    throw new Error("Uint8Array expected of length " + t + ", got length=" + e.length);
}
function Ks(e, t = !0) {
  if (e.destroyed)
    throw new Error("Hash instance has been destroyed");
  if (t && e.finished)
    throw new Error("Hash#digest() has already been called");
}
function w0(e, t) {
  Wr(e);
  const n = t.outputLen;
  if (e.length < n)
    throw new Error("digestInto() expects output buffer of length at least " + n);
}
function fa(...e) {
  for (let t = 0; t < e.length; t++)
    e[t].fill(0);
}
function Hi(e) {
  return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
function gt(e, t) {
  return e << 32 - t | e >>> t;
}
function v0(e) {
  if (typeof e != "string")
    throw new Error("string expected");
  return new Uint8Array(new TextEncoder().encode(e));
}
function Cl(e) {
  return typeof e == "string" && (e = v0(e)), Wr(e), e;
}
function dt(...e) {
  let t = 0;
  for (let r = 0; r < e.length; r++) {
    const i = e[r];
    Wr(i), t += i.length;
  }
  const n = new Uint8Array(t);
  for (let r = 0, i = 0; r < e.length; r++) {
    const a = e[r];
    n.set(a, i), i += a.length;
  }
  return n;
}
class _0 {
}
function S0(e) {
  const t = (r) => e().update(Cl(r)).digest(), n = e();
  return t.outputLen = n.outputLen, t.blockLen = n.blockLen, t.create = () => e(), t;
}
var Gi = { exports: {} };
const E0 = /* @__PURE__ */ hc(gc);
var Ys;
function A0() {
  return Ys || (Ys = 1, (function(e) {
    (function() {
      var t = "input is invalid type", n = "finalize already called", r = typeof window == "object", i = r ? window : {};
      i.JS_MD5_NO_WINDOW && (r = !1);
      var a = !r && typeof self == "object", o = !i.JS_MD5_NO_NODE_JS && typeof Ne == "object" && Ne.versions && Ne.versions.node;
      o ? i = Ct : a && (i = self);
      var s = !i.JS_MD5_NO_COMMON_JS && !0 && e.exports, f = !i.JS_MD5_NO_ARRAY_BUFFER && typeof ArrayBuffer < "u", h = "0123456789abcdef".split(""), p = [128, 32768, 8388608, -2147483648], d = [0, 8, 16, 24], b = ["hex", "array", "digest", "buffer", "arrayBuffer", "base64"], L = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split(""), P = [], q;
      if (f) {
        var D = new ArrayBuffer(68);
        q = new Uint8Array(D), P = new Uint32Array(D);
      }
      var w = Array.isArray;
      (i.JS_MD5_NO_NODE_JS || !w) && (w = function(l) {
        return Object.prototype.toString.call(l) === "[object Array]";
      });
      var x = ArrayBuffer.isView;
      f && (i.JS_MD5_NO_ARRAY_BUFFER_IS_VIEW || !x) && (x = function(l) {
        return typeof l == "object" && l.buffer && l.buffer.constructor === ArrayBuffer;
      });
      var y = function(l) {
        var _ = typeof l;
        if (_ === "string")
          return [l, !0];
        if (_ !== "object" || l === null)
          throw new Error(t);
        if (f && l.constructor === ArrayBuffer)
          return [new Uint8Array(l), !1];
        if (!w(l) && !x(l))
          throw new Error(t);
        return [l, !1];
      }, E = function(l) {
        return function(_) {
          return new H(!0).update(_)[l]();
        };
      }, F = function() {
        var l = E("hex");
        o && (l = N(l)), l.create = function() {
          return new H();
        }, l.update = function(M) {
          return l.create().update(M);
        };
        for (var _ = 0; _ < b.length; ++_) {
          var j = b[_];
          l[j] = E(j);
        }
        return l;
      }, N = function(l) {
        var _ = E0, j = $t().Buffer, M;
        j.from && !i.JS_MD5_NO_BUFFER_FROM ? M = j.from : M = function(re) {
          return new j(re);
        };
        var ce = function(re) {
          if (typeof re == "string")
            return _.createHash("md5").update(re, "utf8").digest("hex");
          if (re == null)
            throw new Error(t);
          return re.constructor === ArrayBuffer && (re = new Uint8Array(re)), w(re) || x(re) || re.constructor === j ? _.createHash("md5").update(M(re)).digest("hex") : l(re);
        };
        return ce;
      }, S = function(l) {
        return function(_, j) {
          return new ie(_, !0).update(j)[l]();
        };
      }, $ = function() {
        var l = S("hex");
        l.create = function(M) {
          return new ie(M);
        }, l.update = function(M, ce) {
          return l.create(M).update(ce);
        };
        for (var _ = 0; _ < b.length; ++_) {
          var j = b[_];
          l[j] = S(j);
        }
        return l;
      };
      function H(l) {
        if (l)
          P[0] = P[16] = P[1] = P[2] = P[3] = P[4] = P[5] = P[6] = P[7] = P[8] = P[9] = P[10] = P[11] = P[12] = P[13] = P[14] = P[15] = 0, this.blocks = P, this.buffer8 = q;
        else if (f) {
          var _ = new ArrayBuffer(68);
          this.buffer8 = new Uint8Array(_), this.blocks = new Uint32Array(_);
        } else
          this.blocks = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
        this.h0 = this.h1 = this.h2 = this.h3 = this.start = this.bytes = this.hBytes = 0, this.finalized = this.hashed = !1, this.first = !0;
      }
      H.prototype.update = function(l) {
        if (this.finalized)
          throw new Error(n);
        var _ = y(l);
        l = _[0];
        for (var j = _[1], M, ce = 0, re, ae = l.length, J = this.blocks, ue = this.buffer8; ce < ae; ) {
          if (this.hashed && (this.hashed = !1, J[0] = J[16], J[16] = J[1] = J[2] = J[3] = J[4] = J[5] = J[6] = J[7] = J[8] = J[9] = J[10] = J[11] = J[12] = J[13] = J[14] = J[15] = 0), j)
            if (f)
              for (re = this.start; ce < ae && re < 64; ++ce)
                M = l.charCodeAt(ce), M < 128 ? ue[re++] = M : M < 2048 ? (ue[re++] = 192 | M >>> 6, ue[re++] = 128 | M & 63) : M < 55296 || M >= 57344 ? (ue[re++] = 224 | M >>> 12, ue[re++] = 128 | M >>> 6 & 63, ue[re++] = 128 | M & 63) : (M = 65536 + ((M & 1023) << 10 | l.charCodeAt(++ce) & 1023), ue[re++] = 240 | M >>> 18, ue[re++] = 128 | M >>> 12 & 63, ue[re++] = 128 | M >>> 6 & 63, ue[re++] = 128 | M & 63);
            else
              for (re = this.start; ce < ae && re < 64; ++ce)
                M = l.charCodeAt(ce), M < 128 ? J[re >>> 2] |= M << d[re++ & 3] : M < 2048 ? (J[re >>> 2] |= (192 | M >>> 6) << d[re++ & 3], J[re >>> 2] |= (128 | M & 63) << d[re++ & 3]) : M < 55296 || M >= 57344 ? (J[re >>> 2] |= (224 | M >>> 12) << d[re++ & 3], J[re >>> 2] |= (128 | M >>> 6 & 63) << d[re++ & 3], J[re >>> 2] |= (128 | M & 63) << d[re++ & 3]) : (M = 65536 + ((M & 1023) << 10 | l.charCodeAt(++ce) & 1023), J[re >>> 2] |= (240 | M >>> 18) << d[re++ & 3], J[re >>> 2] |= (128 | M >>> 12 & 63) << d[re++ & 3], J[re >>> 2] |= (128 | M >>> 6 & 63) << d[re++ & 3], J[re >>> 2] |= (128 | M & 63) << d[re++ & 3]);
          else if (f)
            for (re = this.start; ce < ae && re < 64; ++ce)
              ue[re++] = l[ce];
          else
            for (re = this.start; ce < ae && re < 64; ++ce)
              J[re >>> 2] |= l[ce] << d[re++ & 3];
          this.lastByteIndex = re, this.bytes += re - this.start, re >= 64 ? (this.start = re - 64, this.hash(), this.hashed = !0) : this.start = re;
        }
        return this.bytes > 4294967295 && (this.hBytes += this.bytes / 4294967296 << 0, this.bytes = this.bytes % 4294967296), this;
      }, H.prototype.finalize = function() {
        if (!this.finalized) {
          this.finalized = !0;
          var l = this.blocks, _ = this.lastByteIndex;
          l[_ >>> 2] |= p[_ & 3], _ >= 56 && (this.hashed || this.hash(), l[0] = l[16], l[16] = l[1] = l[2] = l[3] = l[4] = l[5] = l[6] = l[7] = l[8] = l[9] = l[10] = l[11] = l[12] = l[13] = l[14] = l[15] = 0), l[14] = this.bytes << 3, l[15] = this.hBytes << 3 | this.bytes >>> 29, this.hash();
        }
      }, H.prototype.hash = function() {
        var l, _, j, M, ce, re, ae = this.blocks;
        this.first ? (l = ae[0] - 680876937, l = (l << 7 | l >>> 25) - 271733879 << 0, M = (-1732584194 ^ l & 2004318071) + ae[1] - 117830708, M = (M << 12 | M >>> 20) + l << 0, j = (-271733879 ^ M & (l ^ -271733879)) + ae[2] - 1126478375, j = (j << 17 | j >>> 15) + M << 0, _ = (l ^ j & (M ^ l)) + ae[3] - 1316259209, _ = (_ << 22 | _ >>> 10) + j << 0) : (l = this.h0, _ = this.h1, j = this.h2, M = this.h3, l += (M ^ _ & (j ^ M)) + ae[0] - 680876936, l = (l << 7 | l >>> 25) + _ << 0, M += (j ^ l & (_ ^ j)) + ae[1] - 389564586, M = (M << 12 | M >>> 20) + l << 0, j += (_ ^ M & (l ^ _)) + ae[2] + 606105819, j = (j << 17 | j >>> 15) + M << 0, _ += (l ^ j & (M ^ l)) + ae[3] - 1044525330, _ = (_ << 22 | _ >>> 10) + j << 0), l += (M ^ _ & (j ^ M)) + ae[4] - 176418897, l = (l << 7 | l >>> 25) + _ << 0, M += (j ^ l & (_ ^ j)) + ae[5] + 1200080426, M = (M << 12 | M >>> 20) + l << 0, j += (_ ^ M & (l ^ _)) + ae[6] - 1473231341, j = (j << 17 | j >>> 15) + M << 0, _ += (l ^ j & (M ^ l)) + ae[7] - 45705983, _ = (_ << 22 | _ >>> 10) + j << 0, l += (M ^ _ & (j ^ M)) + ae[8] + 1770035416, l = (l << 7 | l >>> 25) + _ << 0, M += (j ^ l & (_ ^ j)) + ae[9] - 1958414417, M = (M << 12 | M >>> 20) + l << 0, j += (_ ^ M & (l ^ _)) + ae[10] - 42063, j = (j << 17 | j >>> 15) + M << 0, _ += (l ^ j & (M ^ l)) + ae[11] - 1990404162, _ = (_ << 22 | _ >>> 10) + j << 0, l += (M ^ _ & (j ^ M)) + ae[12] + 1804603682, l = (l << 7 | l >>> 25) + _ << 0, M += (j ^ l & (_ ^ j)) + ae[13] - 40341101, M = (M << 12 | M >>> 20) + l << 0, j += (_ ^ M & (l ^ _)) + ae[14] - 1502002290, j = (j << 17 | j >>> 15) + M << 0, _ += (l ^ j & (M ^ l)) + ae[15] + 1236535329, _ = (_ << 22 | _ >>> 10) + j << 0, l += (j ^ M & (_ ^ j)) + ae[1] - 165796510, l = (l << 5 | l >>> 27) + _ << 0, M += (_ ^ j & (l ^ _)) + ae[6] - 1069501632, M = (M << 9 | M >>> 23) + l << 0, j += (l ^ _ & (M ^ l)) + ae[11] + 643717713, j = (j << 14 | j >>> 18) + M << 0, _ += (M ^ l & (j ^ M)) + ae[0] - 373897302, _ = (_ << 20 | _ >>> 12) + j << 0, l += (j ^ M & (_ ^ j)) + ae[5] - 701558691, l = (l << 5 | l >>> 27) + _ << 0, M += (_ ^ j & (l ^ _)) + ae[10] + 38016083, M = (M << 9 | M >>> 23) + l << 0, j += (l ^ _ & (M ^ l)) + ae[15] - 660478335, j = (j << 14 | j >>> 18) + M << 0, _ += (M ^ l & (j ^ M)) + ae[4] - 405537848, _ = (_ << 20 | _ >>> 12) + j << 0, l += (j ^ M & (_ ^ j)) + ae[9] + 568446438, l = (l << 5 | l >>> 27) + _ << 0, M += (_ ^ j & (l ^ _)) + ae[14] - 1019803690, M = (M << 9 | M >>> 23) + l << 0, j += (l ^ _ & (M ^ l)) + ae[3] - 187363961, j = (j << 14 | j >>> 18) + M << 0, _ += (M ^ l & (j ^ M)) + ae[8] + 1163531501, _ = (_ << 20 | _ >>> 12) + j << 0, l += (j ^ M & (_ ^ j)) + ae[13] - 1444681467, l = (l << 5 | l >>> 27) + _ << 0, M += (_ ^ j & (l ^ _)) + ae[2] - 51403784, M = (M << 9 | M >>> 23) + l << 0, j += (l ^ _ & (M ^ l)) + ae[7] + 1735328473, j = (j << 14 | j >>> 18) + M << 0, _ += (M ^ l & (j ^ M)) + ae[12] - 1926607734, _ = (_ << 20 | _ >>> 12) + j << 0, ce = _ ^ j, l += (ce ^ M) + ae[5] - 378558, l = (l << 4 | l >>> 28) + _ << 0, M += (ce ^ l) + ae[8] - 2022574463, M = (M << 11 | M >>> 21) + l << 0, re = M ^ l, j += (re ^ _) + ae[11] + 1839030562, j = (j << 16 | j >>> 16) + M << 0, _ += (re ^ j) + ae[14] - 35309556, _ = (_ << 23 | _ >>> 9) + j << 0, ce = _ ^ j, l += (ce ^ M) + ae[1] - 1530992060, l = (l << 4 | l >>> 28) + _ << 0, M += (ce ^ l) + ae[4] + 1272893353, M = (M << 11 | M >>> 21) + l << 0, re = M ^ l, j += (re ^ _) + ae[7] - 155497632, j = (j << 16 | j >>> 16) + M << 0, _ += (re ^ j) + ae[10] - 1094730640, _ = (_ << 23 | _ >>> 9) + j << 0, ce = _ ^ j, l += (ce ^ M) + ae[13] + 681279174, l = (l << 4 | l >>> 28) + _ << 0, M += (ce ^ l) + ae[0] - 358537222, M = (M << 11 | M >>> 21) + l << 0, re = M ^ l, j += (re ^ _) + ae[3] - 722521979, j = (j << 16 | j >>> 16) + M << 0, _ += (re ^ j) + ae[6] + 76029189, _ = (_ << 23 | _ >>> 9) + j << 0, ce = _ ^ j, l += (ce ^ M) + ae[9] - 640364487, l = (l << 4 | l >>> 28) + _ << 0, M += (ce ^ l) + ae[12] - 421815835, M = (M << 11 | M >>> 21) + l << 0, re = M ^ l, j += (re ^ _) + ae[15] + 530742520, j = (j << 16 | j >>> 16) + M << 0, _ += (re ^ j) + ae[2] - 995338651, _ = (_ << 23 | _ >>> 9) + j << 0, l += (j ^ (_ | ~M)) + ae[0] - 198630844, l = (l << 6 | l >>> 26) + _ << 0, M += (_ ^ (l | ~j)) + ae[7] + 1126891415, M = (M << 10 | M >>> 22) + l << 0, j += (l ^ (M | ~_)) + ae[14] - 1416354905, j = (j << 15 | j >>> 17) + M << 0, _ += (M ^ (j | ~l)) + ae[5] - 57434055, _ = (_ << 21 | _ >>> 11) + j << 0, l += (j ^ (_ | ~M)) + ae[12] + 1700485571, l = (l << 6 | l >>> 26) + _ << 0, M += (_ ^ (l | ~j)) + ae[3] - 1894986606, M = (M << 10 | M >>> 22) + l << 0, j += (l ^ (M | ~_)) + ae[10] - 1051523, j = (j << 15 | j >>> 17) + M << 0, _ += (M ^ (j | ~l)) + ae[1] - 2054922799, _ = (_ << 21 | _ >>> 11) + j << 0, l += (j ^ (_ | ~M)) + ae[8] + 1873313359, l = (l << 6 | l >>> 26) + _ << 0, M += (_ ^ (l | ~j)) + ae[15] - 30611744, M = (M << 10 | M >>> 22) + l << 0, j += (l ^ (M | ~_)) + ae[6] - 1560198380, j = (j << 15 | j >>> 17) + M << 0, _ += (M ^ (j | ~l)) + ae[13] + 1309151649, _ = (_ << 21 | _ >>> 11) + j << 0, l += (j ^ (_ | ~M)) + ae[4] - 145523070, l = (l << 6 | l >>> 26) + _ << 0, M += (_ ^ (l | ~j)) + ae[11] - 1120210379, M = (M << 10 | M >>> 22) + l << 0, j += (l ^ (M | ~_)) + ae[2] + 718787259, j = (j << 15 | j >>> 17) + M << 0, _ += (M ^ (j | ~l)) + ae[9] - 343485551, _ = (_ << 21 | _ >>> 11) + j << 0, this.first ? (this.h0 = l + 1732584193 << 0, this.h1 = _ - 271733879 << 0, this.h2 = j - 1732584194 << 0, this.h3 = M + 271733878 << 0, this.first = !1) : (this.h0 = this.h0 + l << 0, this.h1 = this.h1 + _ << 0, this.h2 = this.h2 + j << 0, this.h3 = this.h3 + M << 0);
      }, H.prototype.hex = function() {
        this.finalize();
        var l = this.h0, _ = this.h1, j = this.h2, M = this.h3;
        return h[l >>> 4 & 15] + h[l & 15] + h[l >>> 12 & 15] + h[l >>> 8 & 15] + h[l >>> 20 & 15] + h[l >>> 16 & 15] + h[l >>> 28 & 15] + h[l >>> 24 & 15] + h[_ >>> 4 & 15] + h[_ & 15] + h[_ >>> 12 & 15] + h[_ >>> 8 & 15] + h[_ >>> 20 & 15] + h[_ >>> 16 & 15] + h[_ >>> 28 & 15] + h[_ >>> 24 & 15] + h[j >>> 4 & 15] + h[j & 15] + h[j >>> 12 & 15] + h[j >>> 8 & 15] + h[j >>> 20 & 15] + h[j >>> 16 & 15] + h[j >>> 28 & 15] + h[j >>> 24 & 15] + h[M >>> 4 & 15] + h[M & 15] + h[M >>> 12 & 15] + h[M >>> 8 & 15] + h[M >>> 20 & 15] + h[M >>> 16 & 15] + h[M >>> 28 & 15] + h[M >>> 24 & 15];
      }, H.prototype.toString = H.prototype.hex, H.prototype.digest = function() {
        this.finalize();
        var l = this.h0, _ = this.h1, j = this.h2, M = this.h3;
        return [
          l & 255,
          l >>> 8 & 255,
          l >>> 16 & 255,
          l >>> 24 & 255,
          _ & 255,
          _ >>> 8 & 255,
          _ >>> 16 & 255,
          _ >>> 24 & 255,
          j & 255,
          j >>> 8 & 255,
          j >>> 16 & 255,
          j >>> 24 & 255,
          M & 255,
          M >>> 8 & 255,
          M >>> 16 & 255,
          M >>> 24 & 255
        ];
      }, H.prototype.array = H.prototype.digest, H.prototype.arrayBuffer = function() {
        this.finalize();
        var l = new ArrayBuffer(16), _ = new Uint32Array(l);
        return _[0] = this.h0, _[1] = this.h1, _[2] = this.h2, _[3] = this.h3, l;
      }, H.prototype.buffer = H.prototype.arrayBuffer, H.prototype.base64 = function() {
        for (var l, _, j, M = "", ce = this.array(), re = 0; re < 15; )
          l = ce[re++], _ = ce[re++], j = ce[re++], M += L[l >>> 2] + L[(l << 4 | _ >>> 4) & 63] + L[(_ << 2 | j >>> 6) & 63] + L[j & 63];
        return l = ce[re], M += L[l >>> 2] + L[l << 4 & 63] + "==", M;
      };
      function ie(l, _) {
        var j, M = y(l);
        if (l = M[0], M[1]) {
          var ce = [], re = l.length, ae = 0, J;
          for (j = 0; j < re; ++j)
            J = l.charCodeAt(j), J < 128 ? ce[ae++] = J : J < 2048 ? (ce[ae++] = 192 | J >>> 6, ce[ae++] = 128 | J & 63) : J < 55296 || J >= 57344 ? (ce[ae++] = 224 | J >>> 12, ce[ae++] = 128 | J >>> 6 & 63, ce[ae++] = 128 | J & 63) : (J = 65536 + ((J & 1023) << 10 | l.charCodeAt(++j) & 1023), ce[ae++] = 240 | J >>> 18, ce[ae++] = 128 | J >>> 12 & 63, ce[ae++] = 128 | J >>> 6 & 63, ce[ae++] = 128 | J & 63);
          l = ce;
        }
        l.length > 64 && (l = new H(!0).update(l).array());
        var ue = [], Se = [];
        for (j = 0; j < 64; ++j) {
          var X = l[j] || 0;
          ue[j] = 92 ^ X, Se[j] = 54 ^ X;
        }
        H.call(this, _), this.update(Se), this.oKeyPad = ue, this.inner = !0, this.sharedMemory = _;
      }
      ie.prototype = new H(), ie.prototype.finalize = function() {
        if (H.prototype.finalize.call(this), this.inner) {
          this.inner = !1;
          var l = this.array();
          H.call(this, this.sharedMemory), this.update(this.oKeyPad), this.update(l), H.prototype.finalize.call(this);
        }
      };
      var be = F();
      be.md5 = be, be.md5.hmac = $(), s ? e.exports = be : i.md5 = be;
    })();
  })(Gi)), Gi.exports;
}
var P0 = A0();
const Ol = /* @__PURE__ */ Lr(P0);
function T0(e, t, n, r) {
  if (typeof e.setBigUint64 == "function")
    return e.setBigUint64(t, n, r);
  const i = BigInt(32), a = BigInt(4294967295), o = Number(n >> i & a), s = Number(n & a), f = r ? 4 : 0, h = r ? 0 : 4;
  e.setUint32(t + f, o, r), e.setUint32(t + h, s, r);
}
function R0(e, t, n) {
  return e & t ^ ~e & n;
}
function C0(e, t, n) {
  return e & t ^ e & n ^ t & n;
}
class O0 extends _0 {
  constructor(t, n, r, i) {
    super(), this.finished = !1, this.length = 0, this.pos = 0, this.destroyed = !1, this.blockLen = t, this.outputLen = n, this.padOffset = r, this.isLE = i, this.buffer = new Uint8Array(t), this.view = Hi(this.buffer);
  }
  update(t) {
    Ks(this), t = Cl(t), Wr(t);
    const { view: n, buffer: r, blockLen: i } = this, a = t.length;
    for (let o = 0; o < a; ) {
      const s = Math.min(i - this.pos, a - o);
      if (s === i) {
        const f = Hi(t);
        for (; i <= a - o; o += i)
          this.process(f, o);
        continue;
      }
      r.set(t.subarray(o, o + s), this.pos), this.pos += s, o += s, this.pos === i && (this.process(n, 0), this.pos = 0);
    }
    return this.length += t.length, this.roundClean(), this;
  }
  digestInto(t) {
    Ks(this), w0(t, this), this.finished = !0;
    const { buffer: n, view: r, blockLen: i, isLE: a } = this;
    let { pos: o } = this;
    n[o++] = 128, fa(this.buffer.subarray(o)), this.padOffset > i - o && (this.process(r, 0), o = 0);
    for (let d = o; d < i; d++)
      n[d] = 0;
    T0(r, i - 8, BigInt(this.length * 8), a), this.process(r, 0);
    const s = Hi(t), f = this.outputLen;
    if (f % 4)
      throw new Error("_sha2: outputLen should be aligned to 32bit");
    const h = f / 4, p = this.get();
    if (h > p.length)
      throw new Error("_sha2: outputLen bigger than state");
    for (let d = 0; d < h; d++)
      s.setUint32(4 * d, p[d], a);
  }
  digest() {
    const { buffer: t, outputLen: n } = this;
    this.digestInto(t);
    const r = t.slice(0, n);
    return this.destroy(), r;
  }
  _cloneInto(t) {
    t || (t = new this.constructor()), t.set(...this.get());
    const { blockLen: n, buffer: r, length: i, finished: a, destroyed: o, pos: s } = this;
    return t.destroyed = o, t.finished = a, t.length = i, t.pos = s, i % n && t.buffer.set(r), t;
  }
  clone() {
    return this._cloneInto();
  }
}
const Ft = /* @__PURE__ */ Uint32Array.from([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]), F0 = /* @__PURE__ */ Uint32Array.from([
  1116352408,
  1899447441,
  3049323471,
  3921009573,
  961987163,
  1508970993,
  2453635748,
  2870763221,
  3624381080,
  310598401,
  607225278,
  1426881987,
  1925078388,
  2162078206,
  2614888103,
  3248222580,
  3835390401,
  4022224774,
  264347078,
  604807628,
  770255983,
  1249150122,
  1555081692,
  1996064986,
  2554220882,
  2821834349,
  2952996808,
  3210313671,
  3336571891,
  3584528711,
  113926993,
  338241895,
  666307205,
  773529912,
  1294757372,
  1396182291,
  1695183700,
  1986661051,
  2177026350,
  2456956037,
  2730485921,
  2820302411,
  3259730800,
  3345764771,
  3516065817,
  3600352804,
  4094571909,
  275423344,
  430227734,
  506948616,
  659060556,
  883997877,
  958139571,
  1322822218,
  1537002063,
  1747873779,
  1955562222,
  2024104815,
  2227730452,
  2361852424,
  2428436474,
  2756734187,
  3204031479,
  3329325298
]), It = /* @__PURE__ */ new Uint32Array(64);
class I0 extends O0 {
  constructor(t = 32) {
    super(64, t, 8, !1), this.A = Ft[0] | 0, this.B = Ft[1] | 0, this.C = Ft[2] | 0, this.D = Ft[3] | 0, this.E = Ft[4] | 0, this.F = Ft[5] | 0, this.G = Ft[6] | 0, this.H = Ft[7] | 0;
  }
  get() {
    const { A: t, B: n, C: r, D: i, E: a, F: o, G: s, H: f } = this;
    return [t, n, r, i, a, o, s, f];
  }
  // prettier-ignore
  set(t, n, r, i, a, o, s, f) {
    this.A = t | 0, this.B = n | 0, this.C = r | 0, this.D = i | 0, this.E = a | 0, this.F = o | 0, this.G = s | 0, this.H = f | 0;
  }
  process(t, n) {
    for (let d = 0; d < 16; d++, n += 4)
      It[d] = t.getUint32(n, !1);
    for (let d = 16; d < 64; d++) {
      const b = It[d - 15], L = It[d - 2], P = gt(b, 7) ^ gt(b, 18) ^ b >>> 3, q = gt(L, 17) ^ gt(L, 19) ^ L >>> 10;
      It[d] = q + It[d - 7] + P + It[d - 16] | 0;
    }
    let { A: r, B: i, C: a, D: o, E: s, F: f, G: h, H: p } = this;
    for (let d = 0; d < 64; d++) {
      const b = gt(s, 6) ^ gt(s, 11) ^ gt(s, 25), L = p + b + R0(s, f, h) + F0[d] + It[d] | 0, q = (gt(r, 2) ^ gt(r, 13) ^ gt(r, 22)) + C0(r, i, a) | 0;
      p = h, h = f, f = s, s = o + L | 0, o = a, a = i, i = r, r = L + q | 0;
    }
    r = r + this.A | 0, i = i + this.B | 0, a = a + this.C | 0, o = o + this.D | 0, s = s + this.E | 0, f = f + this.F | 0, h = h + this.G | 0, p = p + this.H | 0, this.set(r, i, a, o, s, f, h, p);
  }
  roundClean() {
    fa(It);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0), fa(this.buffer);
  }
}
const k0 = /* @__PURE__ */ S0(() => new I0());
/*! noble-ciphers - MIT License (c) 2023 Paul Miller (paulmillr.com) */
function B0(e) {
  return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === "Uint8Array";
}
function bt(e, ...t) {
  if (!B0(e))
    throw new Error("Uint8Array expected");
  if (t.length > 0 && !t.includes(e.length))
    throw new Error("Uint8Array expected of length " + t + ", got length=" + e.length);
}
function wt(e) {
  return new Uint32Array(e.buffer, e.byteOffset, Math.floor(e.byteLength / 4));
}
function Wt(...e) {
  for (let t = 0; t < e.length; t++)
    e[t].fill(0);
}
const M0 = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
function L0(e, t) {
  return e.buffer === t.buffer && // best we can do, may fail with an obscure Proxy
  e.byteOffset < t.byteOffset + t.byteLength && // a starts before b end
  t.byteOffset < e.byteOffset + e.byteLength;
}
function Ta(e, t) {
  if (L0(e, t) && e.byteOffset < t.byteOffset)
    throw new Error("complex overlap of input and output is not supported");
}
const Fl = /* @__NO_SIDE_EFFECTS__ */ (e, t) => {
  function n(r, ...i) {
    if (bt(r), !M0)
      throw new Error("Non little-endian hardware is not yet supported");
    if (e.nonceLength !== void 0) {
      const p = i[0];
      if (!p)
        throw new Error("nonce / iv required");
      e.varSizeNonce ? bt(p) : bt(p, e.nonceLength);
    }
    const a = e.tagLength;
    a && i[1] !== void 0 && bt(i[1]);
    const o = t(r, ...i), s = (p, d) => {
      if (d !== void 0) {
        if (p !== 2)
          throw new Error("cipher output not supported");
        bt(d);
      }
    };
    let f = !1;
    return {
      encrypt(p, d) {
        if (f)
          throw new Error("cannot encrypt() twice with same key + nonce");
        return f = !0, bt(p), s(o.encrypt.length, d), o.encrypt(p, d);
      },
      decrypt(p, d) {
        if (bt(p), a && p.length < a)
          throw new Error("invalid ciphertext length: smaller than tagLength=" + a);
        return s(o.decrypt.length, d), o.decrypt(p, d);
      }
    };
  }
  return Object.assign(n, e), n;
};
function Ra(e, t, n = !0) {
  if (t === void 0)
    return new Uint8Array(e);
  if (t.length !== e)
    throw new Error("invalid output length, expected " + e + ", got: " + t.length);
  if (n && !qt(t))
    throw new Error("invalid output, must be aligned");
  return t;
}
function qt(e) {
  return e.byteOffset % 4 === 0;
}
function rr(e) {
  return Uint8Array.from(e);
}
const Lt = 16, D0 = 283;
function Ca(e) {
  return e << 1 ^ D0 & -(e >> 7);
}
function Jt(e, t) {
  let n = 0;
  for (; t > 0; t >>= 1)
    n ^= e & -(t & 1), e = Ca(e);
  return n;
}
const la = /* @__PURE__ */ (() => {
  const e = new Uint8Array(256);
  for (let n = 0, r = 1; n < 256; n++, r ^= Ca(r))
    e[n] = r;
  const t = new Uint8Array(256);
  t[0] = 99;
  for (let n = 0; n < 255; n++) {
    let r = e[255 - n];
    r |= r << 8, t[e[n]] = (r ^ r >> 4 ^ r >> 5 ^ r >> 6 ^ r >> 7 ^ 99) & 255;
  }
  return Wt(e), t;
})(), N0 = /* @__PURE__ */ la.map((e, t) => la.indexOf(t)), j0 = (e) => e << 24 | e >>> 8, Zi = (e) => e << 8 | e >>> 24;
function Il(e, t) {
  if (e.length !== 256)
    throw new Error("Wrong sbox length");
  const n = new Uint32Array(256).map((h, p) => t(e[p])), r = n.map(Zi), i = r.map(Zi), a = i.map(Zi), o = new Uint32Array(256 * 256), s = new Uint32Array(256 * 256), f = new Uint16Array(256 * 256);
  for (let h = 0; h < 256; h++)
    for (let p = 0; p < 256; p++) {
      const d = h * 256 + p;
      o[d] = n[h] ^ r[p], s[d] = i[h] ^ a[p], f[d] = e[h] << 8 | e[p];
    }
  return { sbox: e, sbox2: f, T0: n, T1: r, T2: i, T3: a, T01: o, T23: s };
}
const Oa = /* @__PURE__ */ Il(la, (e) => Jt(e, 3) << 24 | e << 16 | e << 8 | Jt(e, 2)), kl = /* @__PURE__ */ Il(N0, (e) => Jt(e, 11) << 24 | Jt(e, 13) << 16 | Jt(e, 9) << 8 | Jt(e, 14)), U0 = /* @__PURE__ */ (() => {
  const e = new Uint8Array(16);
  for (let t = 0, n = 1; t < 16; t++, n = Ca(n))
    e[t] = n;
  return e;
})();
function Fa(e) {
  bt(e);
  const t = e.length;
  if (![16, 24, 32].includes(t))
    throw new Error("aes: invalid key size, should be 16, 24 or 32, got " + t);
  const { sbox2: n } = Oa, r = [];
  qt(e) || r.push(e = rr(e));
  const i = wt(e), a = i.length, o = (f) => vt(n, f, f, f, f), s = new Uint32Array(t + 28);
  s.set(i);
  for (let f = a; f < s.length; f++) {
    let h = s[f - 1];
    f % a === 0 ? h = o(j0(h)) ^ U0[f / a - 1] : a > 6 && f % a === 4 && (h = o(h)), s[f] = s[f - a] ^ h;
  }
  return Wt(...r), s;
}
function Bl(e) {
  const t = Fa(e), n = t.slice(), r = t.length, { sbox2: i } = Oa, { T0: a, T1: o, T2: s, T3: f } = kl;
  for (let h = 0; h < r; h += 4)
    for (let p = 0; p < 4; p++)
      n[h + p] = t[r - h - 4 + p];
  Wt(t);
  for (let h = 4; h < r - 4; h++) {
    const p = n[h], d = vt(i, p, p, p, p);
    n[h] = a[d & 255] ^ o[d >>> 8 & 255] ^ s[d >>> 16 & 255] ^ f[d >>> 24];
  }
  return n;
}
function Bt(e, t, n, r, i, a) {
  return e[n << 8 & 65280 | r >>> 8 & 255] ^ t[i >>> 8 & 65280 | a >>> 24 & 255];
}
function vt(e, t, n, r, i) {
  return e[t & 255 | n & 65280] | e[r >>> 16 & 255 | i >>> 16 & 65280] << 16;
}
function kr(e, t, n, r, i) {
  const { sbox2: a, T01: o, T23: s } = Oa;
  let f = 0;
  t ^= e[f++], n ^= e[f++], r ^= e[f++], i ^= e[f++];
  const h = e.length / 4 - 2;
  for (let P = 0; P < h; P++) {
    const q = e[f++] ^ Bt(o, s, t, n, r, i), D = e[f++] ^ Bt(o, s, n, r, i, t), w = e[f++] ^ Bt(o, s, r, i, t, n), x = e[f++] ^ Bt(o, s, i, t, n, r);
    t = q, n = D, r = w, i = x;
  }
  const p = e[f++] ^ vt(a, t, n, r, i), d = e[f++] ^ vt(a, n, r, i, t), b = e[f++] ^ vt(a, r, i, t, n), L = e[f++] ^ vt(a, i, t, n, r);
  return { s0: p, s1: d, s2: b, s3: L };
}
function Ml(e, t, n, r, i) {
  const { sbox2: a, T01: o, T23: s } = kl;
  let f = 0;
  t ^= e[f++], n ^= e[f++], r ^= e[f++], i ^= e[f++];
  const h = e.length / 4 - 2;
  for (let P = 0; P < h; P++) {
    const q = e[f++] ^ Bt(o, s, t, i, r, n), D = e[f++] ^ Bt(o, s, n, t, i, r), w = e[f++] ^ Bt(o, s, r, n, t, i), x = e[f++] ^ Bt(o, s, i, r, n, t);
    t = q, n = D, r = w, i = x;
  }
  const p = e[f++] ^ vt(a, t, i, r, n), d = e[f++] ^ vt(a, n, t, i, r), b = e[f++] ^ vt(a, r, n, t, i), L = e[f++] ^ vt(a, i, r, n, t);
  return { s0: p, s1: d, s2: b, s3: L };
}
function Ll(e) {
  if (bt(e), e.length % Lt !== 0)
    throw new Error("aes-(cbc/ecb).decrypt ciphertext should consist of blocks with size " + Lt);
}
function Dl(e, t, n) {
  bt(e);
  let r = e.length;
  const i = r % Lt;
  if (!t && i !== 0)
    throw new Error("aec/(cbc-ecb): unpadded plaintext with disabled padding");
  qt(e) || (e = rr(e));
  const a = wt(e);
  if (t) {
    let s = Lt - i;
    s || (s = Lt), r = r + s;
  }
  n = Ra(r, n), Ta(e, n);
  const o = wt(n);
  return { b: a, o, out: n };
}
function Nl(e, t) {
  if (!t)
    return e;
  const n = e.length;
  if (!n)
    throw new Error("aes/pcks5: empty ciphertext not allowed");
  const r = e[n - 1];
  if (r <= 0 || r > 16)
    throw new Error("aes/pcks5: wrong padding");
  const i = e.subarray(0, -r);
  for (let a = 0; a < r; a++)
    if (e[n - a - 1] !== r)
      throw new Error("aes/pcks5: wrong padding");
  return i;
}
function jl(e) {
  const t = new Uint8Array(16), n = wt(t);
  t.set(e);
  const r = Lt - e.length;
  for (let i = Lt - r; i < Lt; i++)
    t[i] = r;
  return n;
}
const z0 = /* @__PURE__ */ Fl({ blockSize: 16 }, function(t, n = {}) {
  const r = !n.disablePadding;
  return {
    encrypt(i, a) {
      const { b: o, o: s, out: f } = Dl(i, r, a), h = Fa(t);
      let p = 0;
      for (; p + 4 <= o.length; ) {
        const { s0: d, s1: b, s2: L, s3: P } = kr(h, o[p + 0], o[p + 1], o[p + 2], o[p + 3]);
        s[p++] = d, s[p++] = b, s[p++] = L, s[p++] = P;
      }
      if (r) {
        const d = jl(i.subarray(p * 4)), { s0: b, s1: L, s2: P, s3: q } = kr(h, d[0], d[1], d[2], d[3]);
        s[p++] = b, s[p++] = L, s[p++] = P, s[p++] = q;
      }
      return Wt(h), f;
    },
    decrypt(i, a) {
      Ll(i);
      const o = Bl(t);
      a = Ra(i.length, a);
      const s = [o];
      qt(i) || s.push(i = rr(i)), Ta(i, a);
      const f = wt(i), h = wt(a);
      for (let p = 0; p + 4 <= f.length; ) {
        const { s0: d, s1: b, s2: L, s3: P } = Ml(o, f[p + 0], f[p + 1], f[p + 2], f[p + 3]);
        h[p++] = d, h[p++] = b, h[p++] = L, h[p++] = P;
      }
      return Wt(...s), Nl(a, r);
    }
  };
}), q0 = /* @__PURE__ */ Fl({ blockSize: 16, nonceLength: 16 }, function(t, n, r = {}) {
  const i = !r.disablePadding;
  return {
    encrypt(a, o) {
      const s = Fa(t), { b: f, o: h, out: p } = Dl(a, i, o);
      let d = n;
      const b = [s];
      qt(d) || b.push(d = rr(d));
      const L = wt(d);
      let P = L[0], q = L[1], D = L[2], w = L[3], x = 0;
      for (; x + 4 <= f.length; )
        P ^= f[x + 0], q ^= f[x + 1], D ^= f[x + 2], w ^= f[x + 3], { s0: P, s1: q, s2: D, s3: w } = kr(s, P, q, D, w), h[x++] = P, h[x++] = q, h[x++] = D, h[x++] = w;
      if (i) {
        const y = jl(a.subarray(x * 4));
        P ^= y[0], q ^= y[1], D ^= y[2], w ^= y[3], { s0: P, s1: q, s2: D, s3: w } = kr(s, P, q, D, w), h[x++] = P, h[x++] = q, h[x++] = D, h[x++] = w;
      }
      return Wt(...b), p;
    },
    decrypt(a, o) {
      Ll(a);
      const s = Bl(t);
      let f = n;
      const h = [s];
      qt(f) || h.push(f = rr(f));
      const p = wt(f);
      o = Ra(a.length, o), qt(a) || h.push(a = rr(a)), Ta(a, o);
      const d = wt(a), b = wt(o);
      let L = p[0], P = p[1], q = p[2], D = p[3];
      for (let w = 0; w + 4 <= d.length; ) {
        const x = L, y = P, E = q, F = D;
        L = d[w + 0], P = d[w + 1], q = d[w + 2], D = d[w + 3];
        const { s0: N, s1: S, s2: $, s3: H } = Ml(s, L, P, q, D);
        b[w++] = N ^ x, b[w++] = S ^ y, b[w++] = $ ^ E, b[w++] = H ^ F;
      }
      return Wt(...h), Nl(o, i);
    }
  };
});
var Xi = {}, Js;
function $0() {
  return Js || (Js = 1, (function(e) {
    var t = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    (function(n) {
      var r = typeof Uint8Array < "u" ? Uint8Array : Array, i = 43, a = 47, o = 48, s = 97, f = 65, h = 45, p = 95;
      function d(P) {
        var q = P.charCodeAt(0);
        if (q === i || q === h)
          return 62;
        if (q === a || q === p)
          return 63;
        if (q < o)
          return -1;
        if (q < o + 10)
          return q - o + 26 + 26;
        if (q < f + 26)
          return q - f;
        if (q < s + 26)
          return q - s + 26;
      }
      function b(P) {
        var q, D, w, x, y, E;
        if (P.length % 4 > 0)
          throw new Error("Invalid string. Length must be a multiple of 4");
        var F = P.length;
        y = P.charAt(F - 2) === "=" ? 2 : P.charAt(F - 1) === "=" ? 1 : 0, E = new r(P.length * 3 / 4 - y), w = y > 0 ? P.length - 4 : P.length;
        var N = 0;
        function S($) {
          E[N++] = $;
        }
        for (q = 0, D = 0; q < w; q += 4, D += 3)
          x = d(P.charAt(q)) << 18 | d(P.charAt(q + 1)) << 12 | d(P.charAt(q + 2)) << 6 | d(P.charAt(q + 3)), S((x & 16711680) >> 16), S((x & 65280) >> 8), S(x & 255);
        return y === 2 ? (x = d(P.charAt(q)) << 2 | d(P.charAt(q + 1)) >> 4, S(x & 255)) : y === 1 && (x = d(P.charAt(q)) << 10 | d(P.charAt(q + 1)) << 4 | d(P.charAt(q + 2)) >> 2, S(x >> 8 & 255), S(x & 255)), E;
      }
      function L(P) {
        var q, D = P.length % 3, w = "", x, y;
        function E(N) {
          return t.charAt(N);
        }
        function F(N) {
          return E(N >> 18 & 63) + E(N >> 12 & 63) + E(N >> 6 & 63) + E(N & 63);
        }
        for (q = 0, y = P.length - D; q < y; q += 3)
          x = (P[q] << 16) + (P[q + 1] << 8) + P[q + 2], w += F(x);
        switch (D) {
          case 1:
            x = P[P.length - 1], w += E(x >> 2), w += E(x << 4 & 63), w += "==";
            break;
          case 2:
            x = (P[P.length - 2] << 8) + P[P.length - 1], w += E(x >> 10), w += E(x >> 4 & 63), w += E(x << 2 & 63), w += "=";
            break;
        }
        return w;
      }
      n.toByteArray = b, n.fromByteArray = L;
    })(e);
  })(Xi)), Xi;
}
var W0 = $0();
const H0 = /* @__PURE__ */ Lr(W0);
var Ul = {};
const G0 = 5, Qs = 12, Z0 = 13, X0 = 16, V0 = 17, K0 = 22, ef = 28, tf = 31, Y0 = 33, Er = 34, J0 = 35, Vi = 36, ca = 37, zl = 38, Q0 = 39, eh = 40, cr = 41, th = 42, m = 0, R = 1, Ve = 2, ql = 3, W = 4, rh = [
  //OP   , CL    , CP    , QU    , GL    , NS    , EX    , SY    , IS    , PR    , PO    , NU    , AL    , HL    , ID    , IN    , HY    , BA    , BB    , B2    , ZW    , CM    , WJ    , H2    , H3    , JL    , JV    , JT    , RI    , EB    , EM    , ZWJ   , CB
  [
    W,
    W,
    W,
    W,
    W,
    W,
    W,
    W,
    W,
    W,
    W,
    W,
    W,
    W,
    W,
    W,
    W,
    W,
    W,
    W,
    W,
    ql,
    W,
    W,
    W,
    W,
    W,
    W,
    W,
    W,
    W,
    W,
    W
  ],
  [
    m,
    W,
    W,
    R,
    R,
    W,
    W,
    W,
    W,
    R,
    R,
    m,
    m,
    m,
    m,
    R,
    R,
    R,
    m,
    m,
    W,
    Ve,
    W,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    R,
    m
  ],
  [
    m,
    W,
    W,
    R,
    R,
    W,
    W,
    W,
    W,
    R,
    R,
    R,
    R,
    R,
    m,
    R,
    R,
    R,
    m,
    m,
    W,
    Ve,
    W,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    R,
    m
  ],
  [
    W,
    W,
    W,
    R,
    R,
    R,
    W,
    W,
    W,
    R,
    R,
    R,
    R,
    R,
    R,
    R,
    R,
    R,
    R,
    R,
    W,
    Ve,
    W,
    R,
    R,
    R,
    R,
    R,
    R,
    R,
    R,
    R,
    R
  ],
  [
    R,
    W,
    W,
    R,
    R,
    R,
    W,
    W,
    W,
    R,
    R,
    R,
    R,
    R,
    R,
    R,
    R,
    R,
    R,
    R,
    W,
    Ve,
    W,
    R,
    R,
    R,
    R,
    R,
    R,
    R,
    R,
    R,
    R
  ],
  [
    m,
    W,
    W,
    R,
    R,
    R,
    W,
    W,
    W,
    m,
    m,
    m,
    m,
    m,
    m,
    R,
    R,
    R,
    m,
    m,
    W,
    Ve,
    W,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    R,
    m
  ],
  [
    m,
    W,
    W,
    R,
    R,
    R,
    W,
    W,
    W,
    m,
    m,
    m,
    m,
    m,
    m,
    R,
    R,
    R,
    m,
    m,
    W,
    Ve,
    W,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    R,
    m
  ],
  [
    m,
    W,
    W,
    R,
    R,
    R,
    W,
    W,
    W,
    m,
    m,
    R,
    m,
    R,
    m,
    R,
    R,
    R,
    m,
    m,
    W,
    Ve,
    W,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    R,
    m
  ],
  [
    m,
    W,
    W,
    R,
    R,
    R,
    W,
    W,
    W,
    m,
    m,
    R,
    R,
    R,
    m,
    R,
    R,
    R,
    m,
    m,
    W,
    Ve,
    W,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    R,
    m
  ],
  [
    R,
    W,
    W,
    R,
    R,
    R,
    W,
    W,
    W,
    m,
    m,
    R,
    R,
    R,
    R,
    R,
    R,
    R,
    m,
    m,
    W,
    Ve,
    W,
    R,
    R,
    R,
    R,
    R,
    m,
    R,
    R,
    R,
    m
  ],
  [
    R,
    W,
    W,
    R,
    R,
    R,
    W,
    W,
    W,
    m,
    m,
    R,
    R,
    R,
    m,
    R,
    R,
    R,
    m,
    m,
    W,
    Ve,
    W,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    R,
    m
  ],
  [
    R,
    W,
    W,
    R,
    R,
    R,
    W,
    W,
    W,
    R,
    R,
    R,
    R,
    R,
    m,
    R,
    R,
    R,
    m,
    m,
    W,
    Ve,
    W,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    R,
    m
  ],
  [
    R,
    W,
    W,
    R,
    R,
    R,
    W,
    W,
    W,
    R,
    R,
    R,
    R,
    R,
    m,
    R,
    R,
    R,
    m,
    m,
    W,
    Ve,
    W,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    R,
    m
  ],
  [
    R,
    W,
    W,
    R,
    R,
    R,
    W,
    W,
    W,
    R,
    R,
    R,
    R,
    R,
    m,
    R,
    R,
    R,
    m,
    m,
    W,
    Ve,
    W,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    R,
    m
  ],
  [
    m,
    W,
    W,
    R,
    R,
    R,
    W,
    W,
    W,
    m,
    R,
    m,
    m,
    m,
    m,
    R,
    R,
    R,
    m,
    m,
    W,
    Ve,
    W,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    R,
    m
  ],
  [
    m,
    W,
    W,
    R,
    R,
    R,
    W,
    W,
    W,
    m,
    m,
    m,
    m,
    m,
    m,
    R,
    R,
    R,
    m,
    m,
    W,
    Ve,
    W,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    R,
    m
  ],
  [
    m,
    W,
    W,
    R,
    m,
    R,
    W,
    W,
    W,
    m,
    m,
    R,
    m,
    m,
    m,
    R,
    R,
    R,
    m,
    m,
    W,
    Ve,
    W,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    R,
    m
  ],
  [
    m,
    W,
    W,
    R,
    m,
    R,
    W,
    W,
    W,
    m,
    m,
    m,
    m,
    m,
    m,
    R,
    R,
    R,
    m,
    m,
    W,
    Ve,
    W,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    R,
    m
  ],
  [
    R,
    W,
    W,
    R,
    R,
    R,
    W,
    W,
    W,
    R,
    R,
    R,
    R,
    R,
    R,
    R,
    R,
    R,
    R,
    R,
    W,
    Ve,
    W,
    R,
    R,
    R,
    R,
    R,
    R,
    R,
    R,
    R,
    m
  ],
  [
    m,
    W,
    W,
    R,
    R,
    R,
    W,
    W,
    W,
    m,
    m,
    m,
    m,
    m,
    m,
    R,
    R,
    R,
    m,
    W,
    W,
    Ve,
    W,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    R,
    m
  ],
  [
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    W,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    m
  ],
  [
    R,
    W,
    W,
    R,
    R,
    R,
    W,
    W,
    W,
    R,
    R,
    R,
    R,
    R,
    m,
    R,
    R,
    R,
    m,
    m,
    W,
    Ve,
    W,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    R,
    m
  ],
  [
    R,
    W,
    W,
    R,
    R,
    R,
    W,
    W,
    W,
    R,
    R,
    R,
    R,
    R,
    R,
    R,
    R,
    R,
    R,
    R,
    W,
    Ve,
    W,
    R,
    R,
    R,
    R,
    R,
    R,
    R,
    R,
    R,
    R
  ],
  [
    m,
    W,
    W,
    R,
    R,
    R,
    W,
    W,
    W,
    m,
    R,
    m,
    m,
    m,
    m,
    R,
    R,
    R,
    m,
    m,
    W,
    Ve,
    W,
    m,
    m,
    m,
    R,
    R,
    m,
    m,
    m,
    R,
    m
  ],
  [
    m,
    W,
    W,
    R,
    R,
    R,
    W,
    W,
    W,
    m,
    R,
    m,
    m,
    m,
    m,
    R,
    R,
    R,
    m,
    m,
    W,
    Ve,
    W,
    m,
    m,
    m,
    m,
    R,
    m,
    m,
    m,
    R,
    m
  ],
  [
    m,
    W,
    W,
    R,
    R,
    R,
    W,
    W,
    W,
    m,
    R,
    m,
    m,
    m,
    m,
    R,
    R,
    R,
    m,
    m,
    W,
    Ve,
    W,
    R,
    R,
    R,
    R,
    m,
    m,
    m,
    m,
    R,
    m
  ],
  [
    m,
    W,
    W,
    R,
    R,
    R,
    W,
    W,
    W,
    m,
    R,
    m,
    m,
    m,
    m,
    R,
    R,
    R,
    m,
    m,
    W,
    Ve,
    W,
    m,
    m,
    m,
    R,
    R,
    m,
    m,
    m,
    R,
    m
  ],
  [
    m,
    W,
    W,
    R,
    R,
    R,
    W,
    W,
    W,
    m,
    R,
    m,
    m,
    m,
    m,
    R,
    R,
    R,
    m,
    m,
    W,
    Ve,
    W,
    m,
    m,
    m,
    m,
    R,
    m,
    m,
    m,
    R,
    m
  ],
  [
    m,
    W,
    W,
    R,
    R,
    R,
    W,
    W,
    W,
    m,
    m,
    m,
    m,
    m,
    m,
    R,
    R,
    R,
    m,
    m,
    W,
    Ve,
    W,
    m,
    m,
    m,
    m,
    m,
    R,
    m,
    m,
    R,
    m
  ],
  [
    m,
    W,
    W,
    R,
    R,
    R,
    W,
    W,
    W,
    m,
    R,
    m,
    m,
    m,
    m,
    R,
    R,
    R,
    m,
    m,
    W,
    Ve,
    W,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    R,
    R,
    m
  ],
  [
    m,
    W,
    W,
    R,
    R,
    R,
    W,
    W,
    W,
    m,
    R,
    m,
    m,
    m,
    m,
    R,
    R,
    R,
    m,
    m,
    W,
    Ve,
    W,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    R,
    m
  ],
  [
    R,
    W,
    W,
    R,
    R,
    R,
    W,
    W,
    W,
    R,
    R,
    R,
    R,
    R,
    m,
    R,
    R,
    R,
    m,
    m,
    W,
    Ve,
    W,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    R,
    m
  ],
  [
    m,
    W,
    W,
    R,
    R,
    m,
    W,
    W,
    W,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    W,
    Ve,
    W,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    m,
    R,
    m
  ]
  // CB
], nh = H0.toByteArray("AAgOAAAAAAAQ4QAAAQ0P8vDtnQuMXUUZx+eyu7d7797d9m5bHoWltKVUlsjLWE0VJNigQoMVqkStEoNQQUl5GIo1KKmogEgqkKbBRki72lYabZMGKoGAjQRtJJDaCCIRiiigREBQS3z+xzOTnZ3O+3HOhd5NfpkzZx7fN9988zivu2M9hGwB28F94DnwEngd/Asc1EtIs9c/bIPDwCxwLDgezHcodyo4w5C+CCwBS8FnwSXgCnA1uFbI93XwbXAbWAfWgx+CzWAb+An4KfgFeAzsYWWfYuFz4CXwGvgb+Dfo6yNkEEwGh4CZYB44FpwI3g1OY+kfBItZOo2fB84Hy8DF4HJwNbiWpV8PVoO1LH4n2NRXyN+KcAd4kNVP9XsY4aPgcfAbsBfs6SniL4K/sPjfEf6HlanXCRkCw2BGvUh/keWfXS/CY+pFXs7x9XHmM94LTmWIeU2cgbxnS/k/B3kf86jDhU8L9V2E40vAFWAlWFUfb++NOL4F3C7JX4/4GiE+hvgWsF0oS7mXldspnN+F493gyXrh9xTav0cg3EvzgVfBG6wsmVSEkxBOBgdPGpd7JI6PnqRvJ68/xlbHof53gPeA94OzwLngk+ACsAwsByvASrAK3MB0Ws3CtQjvBJvAVrADPMDSHkb4CNijaccTwvnf4fiPEs8Lxy+D18A/QU8/xjgYBjPAbDAKTgYLwOngTHAO+EQ/8wuEF4EvsPiVCFf2+9tsFStzA8LVHuXXBsi6QyqzUYiPMR/7Mc7dAx7oL8bzw/3u/Bw8Bp4Az4AXwCtgHzsmDXP5fiF9iiVvly5d0sHngar16NKlS5cuXbp06fLmYlqHXrcd3ph4P0THUY3iXh49novju4S0tzfs5d+JPKewfAsRntZb3K9ZhOMlrO6lCC8An28U9+OuovcPcPxlVu5rCL/VmHh/iHIrzn3fIPu7SN8Axmg+8AOwEWwCm7tp3bRuWjetm5Y8bSu4B9zbKO6ZVsnORrVU3f4uXTqZ2H3sLoyx3eDXjfDndE9qyj6L838CfwVvgFpzYnof4oNgOhgBc8Fos9DrZIQLmtXPP1MmF6wGj4H+KXoWguvADkXaPil+YpuQy8Am8Ey7ODdtmJDF4HowBp4De6HDTNjhfHAHeBr0DBBy0kDxfPbcgSIusgrcWhtnJ8vL+TPix7UIOQtcBq4C28Cr4KRBnANbwSuDE+s50JgyNNFuXbp06XIgsXjIvPafjvXozKY+fVFz/z0LT1uCtKVSWbrOLWPnztG8e0Xfy7ol8XtZJi7WtG+5od2UFXQ/A12vUeS7jp27yVKHjdsU9lXB869TyNvAzt0lpP2oWbwLdjiO78bx/Sz+EMJHwK9Y/LcIfw+eZ3F67/Hl5vh9xX80J+rwX8SvRDhpgL17iPAQMHNArfPrqHPewLheI+AERV6efwV418B4nOZ/H+IfYHV8GOF5LJ3eAz0fx8sM9S0fUNud39O9CulfGZhY5huI3wzWgNvBelbHZoTbNPVpfYjKQpkHwUNgl0LWblbnk0LbbDxr0OMFpL3iqWdu9nWYPlVAWkXY39LnGdCkDbeqv1YNbfcMQ3t9oe8lzm6NH9N1ZB6Ln4BwfkJZJk7RyFnYKt6b/JDQXx9p5X+eFdqOjzM9P9MB/lUlFzr20aXIdzlY4dmn9F3YqtvoO76/2hp/D/xA5Zue88nNyL8GbFbs075X0tyUig3Qd2MCnf//HjnzpbsR3g9+1kHzzVjdnE71/qVBX9rGPUh/ysNWe1neFzvIDi5zAufV1sT0N0poR22wkFUfTOPfA4N2mbZ5fSrqOHSw+IbkSBbOGSzSRgf91/GTUWYBOB2cIZQ/G8cfBZ8CFwrnL8XxF8FKcA24jqXdiPA7Qr61OF7H4mMItwzuv2/YLth1ISt3Hzu3k4W7EH5JqPdRHD/O4k+z8A8IX5Lq3y7Z4nXE9xn6kX6vQ4bKfy+ok+hH+xf3hq9dnTTHhjKd2GmDuWA242iHMq4cC7A8kJ7i8o1+skSa7Jieo38HCWnoNjKFhdSFBxzpZ7QE6lI8N4S14aASZcryaV/WWHw66f6NHuCoxuQxmvM56GX9QMd8Q4D65ywGP+ZzRJuM+zQvx/MOS2VFeqQ4IXnH26zM9Xe6/E6D+4foAzzuajPZp8Qyw5ayZVDWuH0z0BtYRkeIDqH9KO9VbH1btd/lhNqCzvl8zeLnG0S/hnU6baHfpiuO6yy0rd+DHURo/zYF5H26j03rQsip2ndzz82u1z9N4VjWKWeb68Tedpt95HRVXp7H1R6p+/Wt4FPy/PpWwscOLRJ+PVWF/+W0iVyGzs18TIvXkOJ1Wxm66vSXz+vylenrZcj1ub439W+K8RNCGTJi2p/TJ1K23VaXr35tRpnzmjxequgfcfyk6B/TGBVlyedsNgpdd/h+W1U3P99QyFPNo1X3TwpM/WLTIWYfoBqXrv6iskHZ/RFr79R6hIyHBrH3f1nrUVnjP8SnZZ+rYtzr9Exld5MNbPNErusAPg+77u/eDOPftU9yj39TH7rezxd1LvsZQJlzkWlOirG/79zjMj/mtHUKu7vKy+3/LnXr9okyKedjX5/0He9iP/j63LwOQdarEVlfy8OO/Lqw023j6xcqmwxLiOd6heM2i9cV9LJy8jMJ23yQ+rpbfu7EQ/pXE8KYvUSqvVnb4XzZa6LrHMXHR+zcLvqWbm/Bn0/HzIs6fWPHoat8XfnDKmZGxRxeMbn2UqZ5Q94nmcZRbqqUXbZ8+lcjE+cPX11t814orvvAXNcG8vqj2vvk1MGn3anlj0bIT72v47bvE+Lc98T9b6r7AKn6j+8Duf7D0nnZx/j7Zjn0j9nbpSTndaLr9WNLivP+iN23xF7L+fqv6ZouFyb78jxVXvv5jJ9YUs9/sddO8h7KNg5jrhfaJGztT6G7KF+1d6yCmD5Kdb2fan60rSc552fZr3zeQ9DpnPp+Si5cx5Ktv2QfSzF/mMbWdOm46rFI4XstnU9xeqX4NKb7TKEdcr6pZOK3ID1k/LvFHkVczEuZLEDr499YqvqBym1aEHWgcvoYOtv0M91qQl5TfpO/in6rWx8OVpT1Wedkv3f5xom3T/xeR/6Gx6V86PWAOB4bBpqWdN+yTcVxjIyGRz/FrDGu6w/3d7kPm8StX8RyPu+uuvpNju/vTLJV37GpvoM0oZPnW87VLnL/5pDno1NoW1R6yedU6TyUv3u19a3KFnIbTLYz+ZCLP4T0tU1uivFgso0pnsJ/UtXvarNY28Xq5cvkBDrQP/E5ZaiuQwwfmTlsOiQRU1fMuqrDd/3ISSuwjOwXOfTyGUMpZIXq4GpLn3pUcdfzch2x7XO1u2uZHOPb1G6b3Xg9PH1IIWeEpJlPQtqos2EKW8b0u8rnuP1UeVLoXJb9be0uG9nnbchjU+XTszT5VeNBThPHnc5OKj1U9aj0GTHIVaGy1YhEWT4ixns00DT+XEzWn/7VAsIc63Cov3OdyhwjrnaqQqZvWKXdypRdlq+k8msZ031U+Rm4fA+3TtyeR9hwfW9G9yxDN0fZMN33F+9TE6md4hwoxumfaUzI9fN3PFT3xVV2msrQ3UsnChm6Nulk8TndpS28D3zX9tTIPsF/z7Am5OkTjm1tI1JZW74+4VgsZ0N3L1yXV3WeP5uR7TGHHdvC3JQlxybfpd22tDlk/2eofRK8TzrN/qnar/K/OUTth6I/+jAnEptNbPvFHP2gs40N3+dfMWtwqvVct7/wfd8gtQ7imifial9ZJ9/3IHLYU6eDj3+4PhsNhX+vwvcWLnu6kGfEMe8DuciPfUfGZB8X/7HJy/Gefe5n+VRGFd/wyP2ta7/LO4yh/sbLV/k9lev6kfO9Dt/5U67b1/6u/epqB1U9Me23jfHY9sscAg4tkbLl+e4/U36rJ9ddxfd6sg5vq5ice42Wpk/pb9FOJ36/W9tpv4kbC79nUbZceX8Zu6/qJ+P3WvhvA8v3reh7Jbn2d6rrNC7XNZTLma4Ba0JI9efX2uLzF5scG/w9UNU1ZxW+ymUfzELeTllXlQ1rUuhzjS5fp9c964iFBOqeSz63bU065nZKdU+mDEz3qHIjjifquw0pnb/raRtvrnsYcb46ihT3taoYz6brdNW9l6rWRnE/navdPn1XlR1km7hcz1WlH/elKuSOSvLLuE8U6m8uzwRdfcGl73VyTHuyMvzJ1Sa2cWDTP/Z63Kc94n2B1PYr24dz1JlyHLlcP+S4B6vD1c9EW4q2LWstCvUjeVy63k/LMYdUNd5D1xQfvVTzX1VjkMsUv88N8VH5fReVn/Fjn++/h6X6Q8a6b1/q3g/i/ewi0/Scs8zxXeV6mWIOUPlPzBgdFerW+bZrm2P18dnjuK6HunEp+rHvPMXbr+sHVb/lnL+pTP57jPw9Cvk3PW178JD9qChfzuvTf7Htl38L1QUf/VKu9SFjwWbTWPvFEvu7Uq76y7+31g6QlYPc669pbsm9Xur2LWI9Pu8ypfDXqm3A2z8s1FWGn4ntL9NfQu2oSlftX9uetvTtv7J8Ql4zxfXGZ3zk8PeQ9w59x2uMfqI8/q5eKh/l9cb2rwsu9rSNl06ZP2Pmxtz+rNMx93yno0n2/82rVH7rQ+y9P15H6FyRun9ViH81ATmffI7nJ5r8uXXW6enbP6b/B8/l5OifVHYLnb9S39s2zcc+Ph+rh8+eQgVPS72elzGWY/tUtbbabBpDiI7yN1q6/4th2y+ErAc5+9BVvu/7KamJbWNZeuqI/R4tRf+YyD1HmOZM1bMV3/14Sn10c0Xu+Sj1nOXb5jL73ncdy02uvlXZNde65dOHYl7Vs4KYuS6FzWLn2zJlpZqPXPVPOa5yzKOyn1VhT9lmMfdbfH7D11Wf2PXN5h9y+dD287+qxgSnaYmnIrRtIb8pJe6/Uv9OVer6Whn0zfGO/BEloZI9ojmfAlUflClDd178bTmVHVTpZXOkAlk/lb42UujmI89HH5V+cl7XtowY6vTxLVWok6UrGzoGTHN+bB+6ri05687VNpvfuvRfaP2uMlNQth1D5JjGelm/8yn+9p3p/7qk9gnfeddXZmq/Sm333PJT659Kv1zjNbZ9uv2Oi//67CV8/N1nj1DmviyXDNVeJkaeaX8UsyesYg8cu2+NvdaPfb+lLDu5tvt/"), ih = new dc(nh), rf = function(e) {
  switch (e) {
    case Y0:
      return Qs;
    case Q0:
    case eh:
    case th:
      return Qs;
    case J0:
      return G0;
    default:
      return e;
  }
}, nf = function(e) {
  switch (e) {
    case ca:
    case zl:
      return Er;
    case cr:
      return K0;
    default:
      return e;
  }
};
class Ki {
  constructor(t, n = !1) {
    this.position = t, this.required = n;
  }
}
class ah {
  nextCodePoint() {
    const t = this.string.charCodeAt(this.pos++), n = this.string.charCodeAt(this.pos);
    return 55296 <= t && t <= 56319 && 56320 <= n && n <= 57343 ? (this.pos++, (t - 55296) * 1024 + (n - 56320) + 65536) : t;
  }
  nextCharClass() {
    return rf(ih.get(this.nextCodePoint()));
  }
  getSimpleBreak() {
    switch (this.nextClass) {
      case cr:
        return !1;
      case Er:
      case ca:
      case zl:
        return this.curClass = Er, !1;
      case Vi:
        return this.curClass = Vi, !1;
    }
    return null;
  }
  getPairTableBreak(t) {
    let n = !1;
    switch (rh[this.curClass][this.nextClass]) {
      case m:
        n = !0;
        break;
      case R:
        n = t === cr;
        break;
      case Ve:
        if (n = t === cr, !n)
          return n = !1, n;
        break;
      case ql:
        if (t !== cr) return n;
        break;
    }
    return this.LB8a && (n = !1), this.LB21a && (this.curClass === X0 || this.curClass === V0) ? (n = !1, this.LB21a = !1) : this.LB21a = this.curClass === Z0, this.curClass === ef ? (this.LB30a++, this.LB30a == 2 && this.nextClass === ef && (n = !0, this.LB30a = 0)) : this.LB30a = 0, this.curClass = this.nextClass, n;
  }
  nextBreak() {
    if (this.curClass == null) {
      let t = this.nextCharClass();
      this.curClass = nf(t), this.nextClass = t, this.LB8a = t === tf, this.LB30a = 0;
    }
    for (; this.pos < this.string.length; ) {
      this.lastPos = this.pos;
      const t = this.nextClass;
      if (this.nextClass = this.nextCharClass(), this.curClass === Er || this.curClass === Vi && this.nextClass !== ca)
        return this.curClass = nf(rf(this.nextClass)), new Ki(this.lastPos, !0);
      let n = this.getSimpleBreak();
      if (n === null && (n = this.getPairTableBreak(t)), this.LB8a = this.nextClass === tf, n) return new Ki(this.lastPos);
    }
    return this.lastPos < this.string.length ? (this.lastPos = this.string.length, new Ki(this.string.length)) : null;
  }
  constructor(t) {
    this.string = t, this.pos = 0, this.lastPos = 0, this.curClass = null, this.nextClass = null, this.LB8a = !1, this.LB21a = !1, this.LB30a = 0;
  }
}
Ul = ah;
class oh {
  static decode(t, n) {
    throw new Error("PNG.decode not available in browser build");
  }
  static load(t) {
    throw new Error("PNG.load not available in browser build");
  }
  constructor(t) {
    let n;
    for (this.data = t, this.pos = 8, this.palette = [], this.imgData = [], this.transparency = {}, this.text = {}; ; ) {
      const f = this.readUInt32();
      let h = "";
      for (n = 0; n < 4; n++)
        h += String.fromCharCode(this.data[this.pos++]);
      switch (h) {
        case "IHDR":
          this.width = this.readUInt32(), this.height = this.readUInt32(), this.bits = this.data[this.pos++], this.colorType = this.data[this.pos++], this.compressionMethod = this.data[this.pos++], this.filterMethod = this.data[this.pos++], this.interlaceMethod = this.data[this.pos++];
          break;
        case "PLTE":
          this.palette = this.read(f);
          break;
        case "IDAT":
          for (n = 0; n < f; n++)
            this.imgData.push(this.data[this.pos++]);
          break;
        case "tRNS":
          switch (this.transparency = {}, this.colorType) {
            case 3:
              this.transparency.indexed = this.read(f);
              var r = 255 - this.transparency.indexed.length;
              if (r > 0)
                for (n = 0; n < r; n++)
                  this.transparency.indexed.push(255);
              break;
            case 0:
              this.transparency.grayscale = this.read(f)[0];
              break;
            case 2:
              this.transparency.rgb = this.read(f);
              break;
          }
          break;
        case "tEXt":
          var i = this.read(f), a = i.indexOf(0), o = String.fromCharCode.apply(String, i.slice(0, a));
          this.text[o] = String.fromCharCode.apply(
            String,
            i.slice(a + 1)
          );
          break;
        case "IEND":
          switch (this.colorType) {
            case 0:
            case 3:
            case 4:
              this.colors = 1;
              break;
            case 2:
            case 6:
              this.colors = 3;
              break;
          }
          this.hasAlphaChannel = [4, 6].includes(this.colorType);
          var s = this.colors + (this.hasAlphaChannel ? 1 : 0);
          switch (this.pixelBitlength = this.bits * s, this.colors) {
            case 1:
              this.colorSpace = "DeviceGray";
              break;
            case 3:
              this.colorSpace = "DeviceRGB";
              break;
          }
          this.imgData = $e.from(this.imgData);
          return;
        default:
          this.pos += f;
      }
      if (this.pos += 4, this.pos > this.data.length)
        throw new Error("Incomplete or corrupt PNG file");
    }
  }
  read(t) {
    const n = new Array(t);
    for (let r = 0; r < t; r++)
      n[r] = this.data[this.pos++];
    return n;
  }
  readUInt32() {
    const t = this.data[this.pos++] << 24, n = this.data[this.pos++] << 16, r = this.data[this.pos++] << 8, i = this.data[this.pos++];
    return t | n | r | i;
  }
  readUInt16() {
    const t = this.data[this.pos++] << 8, n = this.data[this.pos++];
    return t | n;
  }
  decodePixels(t) {
    return Ut.inflate(this.imgData, (n, r) => {
      if (n)
        throw n;
      const { width: i, height: a } = this, o = this.pixelBitlength / 8, s = $e.alloc(i * a * o), { length: f } = r;
      let h = 0;
      function p(d, b, L, P, q = !1) {
        const D = Math.ceil((i - d) / L), w = Math.ceil((a - b) / P), x = o * D, y = q ? s : $e.alloc(x * w);
        let E = 0, F = 0;
        for (; E < w && h < f; ) {
          var N, S, $, H, ie;
          switch (r[h++]) {
            case 0:
              for ($ = 0; $ < x; $++)
                y[F++] = r[h++];
              break;
            case 1:
              for ($ = 0; $ < x; $++)
                N = r[h++], H = $ < o ? 0 : y[F - o], y[F++] = (N + H) % 256;
              break;
            case 2:
              for ($ = 0; $ < x; $++)
                N = r[h++], S = ($ - $ % o) / o, ie = E && y[(E - 1) * x + S * o + $ % o], y[F++] = (ie + N) % 256;
              break;
            case 3:
              for ($ = 0; $ < x; $++)
                N = r[h++], S = ($ - $ % o) / o, H = $ < o ? 0 : y[F - o], ie = E && y[(E - 1) * x + S * o + $ % o], y[F++] = (N + Math.floor((H + ie) / 2)) % 256;
              break;
            case 4:
              for ($ = 0; $ < x; $++) {
                var be, l;
                N = r[h++], S = ($ - $ % o) / o, H = $ < o ? 0 : y[F - o], E === 0 ? ie = l = 0 : (ie = y[(E - 1) * x + S * o + $ % o], l = S && y[(E - 1) * x + (S - 1) * o + $ % o]);
                const _ = H + ie - l, j = Math.abs(_ - H), M = Math.abs(_ - ie), ce = Math.abs(_ - l);
                j <= M && j <= ce ? be = H : M <= ce ? be = ie : be = l, y[F++] = (N + be) % 256;
              }
              break;
            default:
              throw new Error(`Invalid filter algorithm: ${r[h - 1]}`);
          }
          if (!q) {
            let _ = ((b + E * P) * i + d) * o, j = E * x;
            for ($ = 0; $ < D; $++) {
              for (let M = 0; M < o; M++)
                s[_++] = y[j++];
              _ += (L - 1) * o;
            }
          }
          E++;
        }
      }
      return this.interlaceMethod === 1 ? (p(0, 0, 8, 8), p(4, 0, 8, 8), p(0, 4, 4, 8), p(2, 0, 4, 4), p(0, 2, 2, 4), p(1, 0, 2, 2), p(0, 1, 1, 2)) : p(0, 0, 1, 1, !0), t(s);
    });
  }
  decodePalette() {
    const { palette: t } = this, { length: n } = t, r = this.transparency.indexed || [], i = $e.alloc(r.length + n);
    let a = 0, o = 0;
    for (let f = 0; f < n; f += 3) {
      var s;
      i[a++] = t[f], i[a++] = t[f + 1], i[a++] = t[f + 2], i[a++] = (s = r[o++]) != null ? s : 255;
    }
    return i;
  }
  copyToImageData(t, n) {
    let r, i, { colors: a } = this, o = null, s = this.hasAlphaChannel;
    this.palette.length && (o = this._decodedPalette || (this._decodedPalette = this.decodePalette()), a = 4, s = !0);
    const f = t.data || t, { length: h } = f, p = o || n;
    let d = r = 0;
    if (a === 1)
      for (; d < h; ) {
        i = o ? n[d / 4] * 4 : r;
        const b = p[i++];
        f[d++] = b, f[d++] = b, f[d++] = b, f[d++] = s ? p[i++] : 255, r = i;
      }
    else
      for (; d < h; )
        i = o ? n[d / 4] * 4 : r, f[d++] = p[i++], f[d++] = p[i++], f[d++] = p[i++], f[d++] = s ? p[i++] : 255, r = i;
  }
  decode(t) {
    const n = $e.alloc(this.width * this.height * 4);
    return this.decodePixels((r) => (this.copyToImageData(n, r), t(n)));
  }
}
class $l {
  toString() {
    throw new Error("Must be implemented by subclasses");
  }
}
class Ia {
  constructor(t = {}) {
    this._items = {}, this.limits = typeof t.limits == "boolean" ? t.limits : !0;
  }
  add(t, n) {
    return this._items[t] = n;
  }
  get(t) {
    return this._items[t];
  }
  toString() {
    const t = Object.keys(this._items).sort((r, i) => this._compareKeys(r, i)), n = ["<<"];
    if (this.limits && t.length > 1) {
      const r = t[0], i = t[t.length - 1];
      n.push(`  /Limits ${st.convert([this._dataForKey(r), this._dataForKey(i)])}`);
    }
    n.push(`  /${this._keysName()} [`);
    for (let r of t)
      n.push(`    ${st.convert(this._dataForKey(r))} ${st.convert(this._items[r])}`);
    return n.push("]"), n.push(">>"), n.join(`
`);
  }
  _compareKeys() {
    throw new Error("Must be implemented by subclasses");
  }
  _keysName() {
    throw new Error("Must be implemented by subclasses");
  }
  _dataForKey() {
    throw new Error("Must be implemented by subclasses");
  }
}
class Ar {
  constructor(t, n, r, i, a, o) {
    this.id = "CS" + Object.keys(t.spotColors).length, this.name = n, this.values = [r, i, a, o], this.ref = t.ref(["Separation", ua(this.name), "DeviceCMYK", {
      Range: [0, 1, 0, 1, 0, 1, 0, 1],
      C0: [0, 0, 0, 0],
      C1: this.values.map((s) => s / 100),
      FunctionType: 2,
      Domain: [0, 1],
      N: 1
    }]), this.ref.end();
  }
  toString() {
    return `${this.ref.id} 0 R`;
  }
}
const Vt = (e, t) => (Array(t + 1).join("0") + e).slice(-t), sh = (e) => e > 127 ? !0 : e > 32 && e !== 127 && e !== 35 && e !== 37 && e !== 40 && e !== 41 && e !== 47 && e !== 60 && e !== 62 && e !== 91 && e !== 93 && e !== 123 && e !== 125, af = /[\n\r\t\b\f()\\]/g, of = {
  "\n": "\\n",
  "\r": "\\r",
  "	": "\\t",
  "\b": "\\b",
  "\f": "\\f",
  "\\": "\\\\",
  "(": "\\(",
  ")": "\\)"
}, ua = function(e) {
  let t = "";
  for (const n of e) {
    const r = n.charCodeAt(0);
    sh(r) ? t += n : t += `#${r.toString(16).toUpperCase().padStart(2, "0")}`;
  }
  return t;
}, fh = function(e) {
  const t = e.length;
  if (t & 1)
    throw new Error("Buffer length must be even");
  for (let n = 0, r = t - 1; n < r; n += 2) {
    const i = e[n];
    e[n] = e[n + 1], e[n + 1] = i;
  }
  return e;
};
class st {
  static convert(t, n = null) {
    if (typeof t == "string")
      return `/${t}`;
    if (t instanceof String) {
      let r = t, i = !1;
      for (let o = 0, s = r.length; o < s; o++)
        if (r.charCodeAt(o) > 127) {
          i = !0;
          break;
        }
      let a;
      return i ? a = fh($e.from(`\uFEFF${r}`, "utf16le")) : a = $e.from(r.valueOf(), "ascii"), n ? r = n(a).toString("binary") : r = a.toString("binary"), r = r.replace(af, (o) => of[o]), `(${r})`;
    } else {
      if ($e.isBuffer(t))
        return `<${t.toString("hex")}>`;
      if (t instanceof $l || t instanceof Ia || t instanceof Ar)
        return t.toString();
      if (t instanceof Date) {
        let r = `D:${Vt(t.getUTCFullYear(), 4)}` + Vt(t.getUTCMonth() + 1, 2) + Vt(t.getUTCDate(), 2) + Vt(t.getUTCHours(), 2) + Vt(t.getUTCMinutes(), 2) + Vt(t.getUTCSeconds(), 2) + "Z";
        return n && (r = n($e.from(r, "ascii")).toString("binary"), r = r.replace(af, (i) => of[i])), `(${r})`;
      } else {
        if (Array.isArray(t))
          return `[${t.map((i) => st.convert(i, n)).join(" ")}]`;
        if ({}.toString.call(t) === "[object Object]") {
          const r = ["<<"];
          for (let i in t) {
            const a = t[i];
            r.push(`/${i} ${st.convert(a, n)}`);
          }
          return r.push(">>"), r.join(`
`);
        } else return typeof t == "number" ? st.number(t) : `${t}`;
      }
    }
  }
  static number(t) {
    if (t > -1e21 && t < 1e21)
      return Math.round(t * 1e6) / 1e6;
    throw new Error(`unsupported number: ${t}`);
  }
}
class lh extends $l {
  constructor(t, n, r = {}) {
    super(), this.document = t, this.id = n, this.data = r, this.gen = 0, this.compress = this.document.compress && !this.data.Filter, this.uncompressedLength = 0, this.buffer = [];
  }
  write(t) {
    t instanceof Uint8Array || (t = $e.from(t + `
`, "binary")), this.uncompressedLength += t.length, this.data.Length == null && (this.data.Length = 0), this.buffer.push(t), this.data.Length += t.length, this.compress && (this.data.Filter = "FlateDecode");
  }
  end(t) {
    t && this.write(t), this.finalize();
  }
  finalize() {
    this.offset = this.document._offset;
    const t = this.document._security ? this.document._security.getEncryptFn(this.id, this.gen) : null;
    this.buffer.length && (this.buffer = $e.concat(this.buffer), this.compress && (this.buffer = Ut.deflateSync(this.buffer)), t && (this.buffer = t(this.buffer)), this.data.Length = this.buffer.length), this.document._write(`${this.id} ${this.gen} obj`), this.document._write(st.convert(this.data, t)), this.buffer.length && (this.document._write("stream"), this.document._write(this.buffer), this.buffer = [], this.document._write(`
endstream`)), this.document._write("endobj"), this.document._refEnd(this);
  }
  toString() {
    return `${this.id} ${this.gen} R`;
  }
}
const ha = new Float32Array(1), sf = new Uint32Array(ha.buffer);
function lr(e) {
  const t = Math.fround(e);
  return t <= e ? t : (ha[0] = e, e <= 0 ? sf[0] += 1 : sf[0] -= 1, ha[0]);
}
function at(e, t = void 0, n = (r) => r) {
  return (e == null || typeof e == "object" && Object.keys(e).length === 0) && (e = t), e == null || typeof e != "object" ? e = {
    top: e,
    right: e,
    bottom: e,
    left: e
  } : Array.isArray(e) && (e.length === 2 ? e = {
    vertical: e[0],
    horizontal: e[1]
  } : e = {
    top: e[0],
    right: e[1],
    bottom: e[2],
    left: e[3]
  }), ("vertical" in e || "horizontal" in e) && (e = {
    top: e.vertical,
    right: e.horizontal,
    bottom: e.vertical,
    left: e.horizontal
  }), {
    top: n(e.top),
    right: n(e.right),
    bottom: n(e.bottom),
    left: n(e.left)
  };
}
const ch = 1 / 10, ff = 1 / 2.54, uh = 1 / 96, wr = 72, hh = 12;
function Wl(e) {
  return e === 0 ? 1 : e === 90 ? 0 : e === 180 ? -1 : e === 270 ? 0 : Math.cos(e * Math.PI / 180);
}
function Hl(e) {
  return e === 0 ? 0 : e === 90 ? 1 : e === 180 ? 0 : e === 270 ? -1 : Math.sin(e * Math.PI / 180);
}
const dh = {
  top: 72,
  left: 72,
  bottom: 72,
  right: 72
}, ph = {
  "4A0": [4767.87, 6740.79],
  "2A0": [3370.39, 4767.87],
  A0: [2383.94, 3370.39],
  A1: [1683.78, 2383.94],
  A2: [1190.55, 1683.78],
  A3: [841.89, 1190.55],
  A4: [595.28, 841.89],
  A5: [419.53, 595.28],
  A6: [297.64, 419.53],
  A7: [209.76, 297.64],
  A8: [147.4, 209.76],
  A9: [104.88, 147.4],
  A10: [73.7, 104.88],
  B0: [2834.65, 4008.19],
  B1: [2004.09, 2834.65],
  B2: [1417.32, 2004.09],
  B3: [1000.63, 1417.32],
  B4: [708.66, 1000.63],
  B5: [498.9, 708.66],
  B6: [354.33, 498.9],
  B7: [249.45, 354.33],
  B8: [175.75, 249.45],
  B9: [124.72, 175.75],
  B10: [87.87, 124.72],
  C0: [2599.37, 3676.54],
  C1: [1836.85, 2599.37],
  C2: [1298.27, 1836.85],
  C3: [918.43, 1298.27],
  C4: [649.13, 918.43],
  C5: [459.21, 649.13],
  C6: [323.15, 459.21],
  C7: [229.61, 323.15],
  C8: [161.57, 229.61],
  C9: [113.39, 161.57],
  C10: [79.37, 113.39],
  RA0: [2437.8, 3458.27],
  RA1: [1729.13, 2437.8],
  RA2: [1218.9, 1729.13],
  RA3: [864.57, 1218.9],
  RA4: [609.45, 864.57],
  SRA0: [2551.18, 3628.35],
  SRA1: [1814.17, 2551.18],
  SRA2: [1275.59, 1814.17],
  SRA3: [907.09, 1275.59],
  SRA4: [637.8, 907.09],
  EXECUTIVE: [521.86, 756],
  FOLIO: [612, 936],
  LEGAL: [612, 1008],
  LETTER: [612, 792],
  TABLOID: [792, 1224]
};
class gh {
  constructor(t, n = {}) {
    this.document = t, this._options = n, this.size = n.size || "letter", this.layout = n.layout || "portrait", this.userUnit = n.userUnit || 1;
    const r = Array.isArray(this.size) ? this.size : ph[this.size.toUpperCase()];
    this.width = r[this.layout === "portrait" ? 0 : 1], this.height = r[this.layout === "portrait" ? 1 : 0], this.content = this.document.ref(), n.font && t.font(n.font, n.fontFamily), n.fontSize && t.fontSize(n.fontSize), this.margins = at(n.margin ?? n.margins, dh, (i) => t.sizeToPoint(i, 0, this)), this.resources = this.document.ref({
      ProcSet: ["PDF", "Text", "ImageB", "ImageC", "ImageI"]
    }), this.dictionary = this.document.ref({
      Type: "Page",
      Parent: this.document._root.data.Pages,
      MediaBox: [0, 0, this.width, this.height],
      Contents: this.content,
      Resources: this.resources,
      UserUnit: this.userUnit
    }), this.markings = [];
  }
  get fonts() {
    const t = this.resources.data;
    return t.Font != null ? t.Font : t.Font = {};
  }
  get xobjects() {
    const t = this.resources.data;
    return t.XObject != null ? t.XObject : t.XObject = {};
  }
  get ext_gstates() {
    const t = this.resources.data;
    return t.ExtGState != null ? t.ExtGState : t.ExtGState = {};
  }
  get patterns() {
    const t = this.resources.data;
    return t.Pattern != null ? t.Pattern : t.Pattern = {};
  }
  get colorSpaces() {
    const t = this.resources.data;
    return t.ColorSpace || (t.ColorSpace = {});
  }
  get annotations() {
    const t = this.dictionary.data;
    return t.Annots != null ? t.Annots : t.Annots = [];
  }
  get structParentTreeKey() {
    const t = this.dictionary.data;
    return t.StructParents != null ? t.StructParents : t.StructParents = this.document.createStructParentTreeNextKey();
  }
  get contentWidth() {
    return this.width - this.margins.left - this.margins.right;
  }
  get contentHeight() {
    return this.height - this.margins.top - this.margins.bottom;
  }
  maxY() {
    return this.height - this.margins.bottom;
  }
  write(t) {
    return this.content.write(t);
  }
  _setTabOrder() {
    !this.dictionary.Tabs && this.document.hasMarkInfoDictionary() && (this.dictionary.data.Tabs = "S");
  }
  end() {
    this._setTabOrder(), this.dictionary.end(), this.resources.data.ColorSpace = this.resources.data.ColorSpace || {};
    for (let t of Object.values(this.document.spotColors))
      this.resources.data.ColorSpace[t.id] = t;
    return this.resources.end(), this.content.end();
  }
}
class Yi extends Ia {
  _compareKeys(t, n) {
    return t.localeCompare(n);
  }
  _keysName() {
    return "Names";
  }
  _dataForKey(t) {
    return new String(t);
  }
}
function nr(e) {
  return new Uint8Array(Ol.arrayBuffer(e));
}
function xh(e) {
  return Ol(e);
}
function Hr(e) {
  return k0(e);
}
function ka(e, t, n, r = !0) {
  return q0(t, n, {
    disablePadding: !r
  }).encrypt(e);
}
function yh(e, t) {
  return z0(t, {
    disablePadding: !0
  }).encrypt(e);
}
function Gr(e, t) {
  const n = new Uint8Array(256);
  for (let a = 0; a < 256; a++)
    n[a] = a;
  let r = 0;
  for (let a = 0; a < 256; a++)
    r = r + n[a] + t[a % t.length] & 255, [n[a], n[r]] = [n[r], n[a]];
  const i = new Uint8Array(e.length);
  for (let a = 0, o = 0, s = 0; s < e.length; s++)
    a = a + 1 & 255, o = o + n[a] & 255, [n[a], n[o]] = [n[o], n[a]], i[s] = e[s] ^ n[n[a] + n[o] & 255];
  return i;
}
function mh(e) {
  const t = new Uint8Array(e);
  return globalThis.crypto.getRandomValues(t), t;
}
function Rt(e, t) {
  if (e < t[0]) return !1;
  let n = 0, r = t.length / 2;
  for (; n <= r; ) {
    const i = Math.floor((n + r) / 2), a = i * 2;
    if (e >= t[a] && e <= t[a + 1])
      return !0;
    e > t[a + 1] ? n = i + 1 : r = i - 1;
  }
  return !1;
}
const bh = [545, 545, 564, 591, 686, 687, 751, 767, 848, 863, 880, 883, 886, 889, 891, 893, 895, 899, 907, 907, 909, 909, 930, 930, 975, 975, 1015, 1023, 1159, 1159, 1231, 1231, 1270, 1271, 1274, 1279, 1296, 1328, 1367, 1368, 1376, 1376, 1416, 1416, 1419, 1424, 1442, 1442, 1466, 1466, 1477, 1487, 1515, 1519, 1525, 1547, 1549, 1562, 1564, 1566, 1568, 1568, 1595, 1599, 1622, 1631, 1774, 1775, 1791, 1791, 1806, 1806, 1837, 1839, 1867, 1919, 1970, 2304, 2308, 2308, 2362, 2363, 2382, 2383, 2389, 2391, 2417, 2432, 2436, 2436, 2445, 2446, 2449, 2450, 2473, 2473, 2481, 2481, 2483, 2485, 2490, 2491, 2493, 2493, 2501, 2502, 2505, 2506, 2510, 2518, 2520, 2523, 2526, 2526, 2532, 2533, 2555, 2561, 2563, 2564, 2571, 2574, 2577, 2578, 2601, 2601, 2609, 2609, 2612, 2612, 2615, 2615, 2618, 2619, 2621, 2621, 2627, 2630, 2633, 2634, 2638, 2648, 2653, 2653, 2655, 2661, 2677, 2688, 2692, 2692, 2700, 2700, 2702, 2702, 2706, 2706, 2729, 2729, 2737, 2737, 2740, 2740, 2746, 2747, 2758, 2758, 2762, 2762, 2766, 2767, 2769, 2783, 2785, 2789, 2800, 2816, 2820, 2820, 2829, 2830, 2833, 2834, 2857, 2857, 2865, 2865, 2868, 2869, 2874, 2875, 2884, 2886, 2889, 2890, 2894, 2901, 2904, 2907, 2910, 2910, 2914, 2917, 2929, 2945, 2948, 2948, 2955, 2957, 2961, 2961, 2966, 2968, 2971, 2971, 2973, 2973, 2976, 2978, 2981, 2983, 2987, 2989, 2998, 2998, 3002, 3005, 3011, 3013, 3017, 3017, 3022, 3030, 3032, 3046, 3059, 3072, 3076, 3076, 3085, 3085, 3089, 3089, 3113, 3113, 3124, 3124, 3130, 3133, 3141, 3141, 3145, 3145, 3150, 3156, 3159, 3167, 3170, 3173, 3184, 3201, 3204, 3204, 3213, 3213, 3217, 3217, 3241, 3241, 3252, 3252, 3258, 3261, 3269, 3269, 3273, 3273, 3278, 3284, 3287, 3293, 3295, 3295, 3298, 3301, 3312, 3329, 3332, 3332, 3341, 3341, 3345, 3345, 3369, 3369, 3386, 3389, 3396, 3397, 3401, 3401, 3406, 3414, 3416, 3423, 3426, 3429, 3440, 3457, 3460, 3460, 3479, 3481, 3506, 3506, 3516, 3516, 3518, 3519, 3527, 3529, 3531, 3534, 3541, 3541, 3543, 3543, 3552, 3569, 3573, 3584, 3643, 3646, 3676, 3712, 3715, 3715, 3717, 3718, 3721, 3721, 3723, 3724, 3726, 3731, 3736, 3736, 3744, 3744, 3748, 3748, 3750, 3750, 3752, 3753, 3756, 3756, 3770, 3770, 3774, 3775, 3781, 3781, 3783, 3783, 3790, 3791, 3802, 3803, 3806, 3839, 3912, 3912, 3947, 3952, 3980, 3983, 3992, 3992, 4029, 4029, 4045, 4046, 4048, 4095, 4130, 4130, 4136, 4136, 4139, 4139, 4147, 4149, 4154, 4159, 4186, 4255, 4294, 4303, 4345, 4346, 4348, 4351, 4442, 4446, 4515, 4519, 4602, 4607, 4615, 4615, 4679, 4679, 4681, 4681, 4686, 4687, 4695, 4695, 4697, 4697, 4702, 4703, 4743, 4743, 4745, 4745, 4750, 4751, 4783, 4783, 4785, 4785, 4790, 4791, 4799, 4799, 4801, 4801, 4806, 4807, 4815, 4815, 4823, 4823, 4847, 4847, 4879, 4879, 4881, 4881, 4886, 4887, 4895, 4895, 4935, 4935, 4955, 4960, 4989, 5023, 5109, 5120, 5751, 5759, 5789, 5791, 5873, 5887, 5901, 5901, 5909, 5919, 5943, 5951, 5972, 5983, 5997, 5997, 6001, 6001, 6004, 6015, 6109, 6111, 6122, 6143, 6159, 6159, 6170, 6175, 6264, 6271, 6314, 7679, 7836, 7839, 7930, 7935, 7958, 7959, 7966, 7967, 8006, 8007, 8014, 8015, 8024, 8024, 8026, 8026, 8028, 8028, 8030, 8030, 8062, 8063, 8117, 8117, 8133, 8133, 8148, 8149, 8156, 8156, 8176, 8177, 8181, 8181, 8191, 8191, 8275, 8278, 8280, 8286, 8292, 8297, 8306, 8307, 8335, 8351, 8370, 8399, 8427, 8447, 8507, 8508, 8524, 8530, 8580, 8591, 9167, 9215, 9255, 9279, 9291, 9311, 9471, 9471, 9748, 9749, 9752, 9752, 9854, 9855, 9866, 9984, 9989, 9989, 9994, 9995, 10024, 10024, 10060, 10060, 10062, 10062, 10067, 10069, 10071, 10071, 10079, 10080, 10133, 10135, 10160, 10160, 10175, 10191, 10220, 10223, 11008, 11903, 11930, 11930, 12020, 12031, 12246, 12271, 12284, 12287, 12352, 12352, 12439, 12440, 12544, 12548, 12589, 12592, 12687, 12687, 12728, 12783, 12829, 12831, 12868, 12880, 12924, 12926, 13004, 13007, 13055, 13055, 13175, 13178, 13278, 13279, 13311, 13311, 19894, 19967, 40870, 40959, 42125, 42127, 42183, 44031, 55204, 55295, 64046, 64047, 64107, 64255, 64263, 64274, 64280, 64284, 64311, 64311, 64317, 64317, 64319, 64319, 64322, 64322, 64325, 64325, 64434, 64466, 64832, 64847, 64912, 64913, 64968, 64975, 65021, 65023, 65040, 65055, 65060, 65071, 65095, 65096, 65107, 65107, 65127, 65127, 65132, 65135, 65141, 65141, 65277, 65278, 65280, 65280, 65471, 65473, 65480, 65481, 65488, 65489, 65496, 65497, 65501, 65503, 65511, 65511, 65519, 65528, 65536, 66303, 66335, 66335, 66340, 66351, 66379, 66559, 66598, 66599, 66638, 118783, 119030, 119039, 119079, 119081, 119262, 119807, 119893, 119893, 119965, 119965, 119968, 119969, 119971, 119972, 119975, 119976, 119981, 119981, 119994, 119994, 119996, 119996, 120001, 120001, 120004, 120004, 120070, 120070, 120075, 120076, 120085, 120085, 120093, 120093, 120122, 120122, 120127, 120127, 120133, 120133, 120135, 120137, 120145, 120145, 120484, 120487, 120778, 120781, 120832, 131069, 173783, 194559, 195102, 196605, 196608, 262141, 262144, 327677, 327680, 393213, 393216, 458749, 458752, 524285, 524288, 589821, 589824, 655357, 655360, 720893, 720896, 786429, 786432, 851965, 851968, 917501, 917504, 917504, 917506, 917535, 917632, 983037], wh = (e) => Rt(e, bh), vh = [173, 173, 847, 847, 6150, 6150, 6155, 6155, 6156, 6156, 6157, 6157, 8203, 8203, 8204, 8204, 8205, 8205, 8288, 8288, 65024, 65024, 65025, 65025, 65026, 65026, 65027, 65027, 65028, 65028, 65029, 65029, 65030, 65030, 65031, 65031, 65032, 65032, 65033, 65033, 65034, 65034, 65035, 65035, 65036, 65036, 65037, 65037, 65038, 65038, 65039, 65039, 65279, 65279], _h = (e) => Rt(e, vh), Gl = [160, 160, 5760, 5760, 8192, 8192, 8193, 8193, 8194, 8194, 8195, 8195, 8196, 8196, 8197, 8197, 8198, 8198, 8199, 8199, 8200, 8200, 8201, 8201, 8202, 8202, 8203, 8203, 8239, 8239, 8287, 8287, 12288, 12288], Sh = (e) => Rt(e, Gl), Eh = [128, 159, 1757, 1757, 1807, 1807, 6158, 6158, 8204, 8204, 8205, 8205, 8232, 8232, 8233, 8233, 8288, 8288, 8289, 8289, 8290, 8290, 8291, 8291, 8298, 8303, 65279, 65279, 65529, 65532, 119155, 119162], Ah = [64976, 65007, 65534, 65535, 131070, 131071, 196606, 196607, 262142, 262143, 327678, 327679, 393214, 393215, 458750, 458751, 524286, 524287, 589822, 589823, 655358, 655359, 720894, 720895, 786430, 786431, 851966, 851967, 917502, 917503, 983038, 983039, 1114110, 1114111], Ph = [0, 31, 127, 127, 832, 832, 833, 833, 8206, 8206, 8207, 8207, 8234, 8234, 8235, 8235, 8236, 8236, 8237, 8237, 8238, 8238, 8298, 8298, 8299, 8299, 8300, 8300, 8301, 8301, 8302, 8302, 8303, 8303, 12272, 12283, 55296, 57343, 57344, 63743, 65529, 65529, 65530, 65530, 65531, 65531, 65532, 65532, 65533, 65533, 917505, 917505, 917536, 917631, 983040, 1048573, 1048576, 1114109], Th = (e) => Rt(e, Gl) || Rt(e, Ph) || Rt(e, Eh) || Rt(e, Ah), Rh = [1470, 1470, 1472, 1472, 1475, 1475, 1488, 1514, 1520, 1524, 1563, 1563, 1567, 1567, 1569, 1594, 1600, 1610, 1645, 1647, 1649, 1749, 1757, 1757, 1765, 1766, 1786, 1790, 1792, 1805, 1808, 1808, 1810, 1836, 1920, 1957, 1969, 1969, 8207, 8207, 64285, 64285, 64287, 64296, 64298, 64310, 64312, 64316, 64318, 64318, 64320, 64321, 64323, 64324, 64326, 64433, 64467, 64829, 64848, 64911, 64914, 64967, 65008, 65020, 65136, 65140, 65142, 65276], Ji = (e) => Rt(e, Rh), Ch = [65, 90, 97, 122, 170, 170, 181, 181, 186, 186, 192, 214, 216, 246, 248, 544, 546, 563, 592, 685, 688, 696, 699, 705, 720, 721, 736, 740, 750, 750, 890, 890, 902, 902, 904, 906, 908, 908, 910, 929, 931, 974, 976, 1013, 1024, 1154, 1162, 1230, 1232, 1269, 1272, 1273, 1280, 1295, 1329, 1366, 1369, 1375, 1377, 1415, 1417, 1417, 2307, 2307, 2309, 2361, 2365, 2368, 2377, 2380, 2384, 2384, 2392, 2401, 2404, 2416, 2434, 2435, 2437, 2444, 2447, 2448, 2451, 2472, 2474, 2480, 2482, 2482, 2486, 2489, 2494, 2496, 2503, 2504, 2507, 2508, 2519, 2519, 2524, 2525, 2527, 2529, 2534, 2545, 2548, 2554, 2565, 2570, 2575, 2576, 2579, 2600, 2602, 2608, 2610, 2611, 2613, 2614, 2616, 2617, 2622, 2624, 2649, 2652, 2654, 2654, 2662, 2671, 2674, 2676, 2691, 2691, 2693, 2699, 2701, 2701, 2703, 2705, 2707, 2728, 2730, 2736, 2738, 2739, 2741, 2745, 2749, 2752, 2761, 2761, 2763, 2764, 2768, 2768, 2784, 2784, 2790, 2799, 2818, 2819, 2821, 2828, 2831, 2832, 2835, 2856, 2858, 2864, 2866, 2867, 2870, 2873, 2877, 2878, 2880, 2880, 2887, 2888, 2891, 2892, 2903, 2903, 2908, 2909, 2911, 2913, 2918, 2928, 2947, 2947, 2949, 2954, 2958, 2960, 2962, 2965, 2969, 2970, 2972, 2972, 2974, 2975, 2979, 2980, 2984, 2986, 2990, 2997, 2999, 3001, 3006, 3007, 3009, 3010, 3014, 3016, 3018, 3020, 3031, 3031, 3047, 3058, 3073, 3075, 3077, 3084, 3086, 3088, 3090, 3112, 3114, 3123, 3125, 3129, 3137, 3140, 3168, 3169, 3174, 3183, 3202, 3203, 3205, 3212, 3214, 3216, 3218, 3240, 3242, 3251, 3253, 3257, 3262, 3262, 3264, 3268, 3271, 3272, 3274, 3275, 3285, 3286, 3294, 3294, 3296, 3297, 3302, 3311, 3330, 3331, 3333, 3340, 3342, 3344, 3346, 3368, 3370, 3385, 3390, 3392, 3398, 3400, 3402, 3404, 3415, 3415, 3424, 3425, 3430, 3439, 3458, 3459, 3461, 3478, 3482, 3505, 3507, 3515, 3517, 3517, 3520, 3526, 3535, 3537, 3544, 3551, 3570, 3572, 3585, 3632, 3634, 3635, 3648, 3654, 3663, 3675, 3713, 3714, 3716, 3716, 3719, 3720, 3722, 3722, 3725, 3725, 3732, 3735, 3737, 3743, 3745, 3747, 3749, 3749, 3751, 3751, 3754, 3755, 3757, 3760, 3762, 3763, 3773, 3773, 3776, 3780, 3782, 3782, 3792, 3801, 3804, 3805, 3840, 3863, 3866, 3892, 3894, 3894, 3896, 3896, 3902, 3911, 3913, 3946, 3967, 3967, 3973, 3973, 3976, 3979, 4030, 4037, 4039, 4044, 4047, 4047, 4096, 4129, 4131, 4135, 4137, 4138, 4140, 4140, 4145, 4145, 4152, 4152, 4160, 4183, 4256, 4293, 4304, 4344, 4347, 4347, 4352, 4441, 4447, 4514, 4520, 4601, 4608, 4614, 4616, 4678, 4680, 4680, 4682, 4685, 4688, 4694, 4696, 4696, 4698, 4701, 4704, 4742, 4744, 4744, 4746, 4749, 4752, 4782, 4784, 4784, 4786, 4789, 4792, 4798, 4800, 4800, 4802, 4805, 4808, 4814, 4816, 4822, 4824, 4846, 4848, 4878, 4880, 4880, 4882, 4885, 4888, 4894, 4896, 4934, 4936, 4954, 4961, 4988, 5024, 5108, 5121, 5750, 5761, 5786, 5792, 5872, 5888, 5900, 5902, 5905, 5920, 5937, 5941, 5942, 5952, 5969, 5984, 5996, 5998, 6e3, 6016, 6070, 6078, 6085, 6087, 6088, 6100, 6106, 6108, 6108, 6112, 6121, 6160, 6169, 6176, 6263, 6272, 6312, 7680, 7835, 7840, 7929, 7936, 7957, 7960, 7965, 7968, 8005, 8008, 8013, 8016, 8023, 8025, 8025, 8027, 8027, 8029, 8029, 8031, 8061, 8064, 8116, 8118, 8124, 8126, 8126, 8130, 8132, 8134, 8140, 8144, 8147, 8150, 8155, 8160, 8172, 8178, 8180, 8182, 8188, 8206, 8206, 8305, 8305, 8319, 8319, 8450, 8450, 8455, 8455, 8458, 8467, 8469, 8469, 8473, 8477, 8484, 8484, 8486, 8486, 8488, 8488, 8490, 8493, 8495, 8497, 8499, 8505, 8509, 8511, 8517, 8521, 8544, 8579, 9014, 9082, 9109, 9109, 9372, 9449, 12293, 12295, 12321, 12329, 12337, 12341, 12344, 12348, 12353, 12438, 12445, 12447, 12449, 12538, 12540, 12543, 12549, 12588, 12593, 12686, 12688, 12727, 12784, 12828, 12832, 12867, 12896, 12923, 12927, 12976, 12992, 13003, 13008, 13054, 13056, 13174, 13179, 13277, 13280, 13310, 13312, 19893, 19968, 40869, 40960, 42124, 44032, 55203, 55296, 64045, 64048, 64106, 64256, 64262, 64275, 64279, 65313, 65338, 65345, 65370, 65382, 65470, 65474, 65479, 65482, 65487, 65490, 65495, 65498, 65500, 66304, 66334, 66336, 66339, 66352, 66378, 66560, 66597, 66600, 66637, 118784, 119029, 119040, 119078, 119082, 119142, 119146, 119154, 119171, 119172, 119180, 119209, 119214, 119261, 119808, 119892, 119894, 119964, 119966, 119967, 119970, 119970, 119973, 119974, 119977, 119980, 119982, 119993, 119995, 119995, 119997, 12e4, 120002, 120003, 120005, 120069, 120071, 120074, 120077, 120084, 120086, 120092, 120094, 120121, 120123, 120126, 120128, 120132, 120134, 120134, 120138, 120144, 120146, 120483, 120488, 120777, 131072, 173782, 194560, 195101, 983040, 1048573, 1048576, 1114109], Oh = (e) => Rt(e, Ch), Fh = Sh, Ih = _h, lf = (e) => e.codePointAt(0), kh = (e) => e[0], Bh = (e) => e[e.length - 1];
function cf(e) {
  const t = [], n = e.length;
  for (let r = 0; r < n; r += 1) {
    const i = e.charCodeAt(r);
    if (i >= 55296 && i <= 56319 && n > r + 1) {
      const a = e.charCodeAt(r + 1);
      if (a >= 56320 && a <= 57343) {
        t.push((i - 55296) * 1024 + a - 56320 + 65536), r += 1;
        continue;
      }
    }
    t.push(i);
  }
  return t;
}
function Mh(e, t = {}) {
  if (typeof e != "string")
    throw new TypeError("Expected string.");
  if (e.length === 0)
    return "";
  const n = cf(e).map((p) => Fh(p) ? 32 : p).filter((p) => !Ih(p)), r = String.fromCodePoint.apply(null, n).normalize("NFKC"), i = cf(r);
  if (i.some(Th))
    throw new Error("Prohibited character, see https://tools.ietf.org/html/rfc4013#section-2.3");
  if (t.allowUnassigned !== !0 && i.some(wh))
    throw new Error("Unassigned code point, see https://tools.ietf.org/html/rfc4013#section-2.5");
  const o = i.some(Ji), s = i.some(Oh);
  if (o && s)
    throw new Error("String must not contain RandALCat and LCat at the same time, see https://tools.ietf.org/html/rfc3454#section-6");
  const f = Ji(lf(kh(r))), h = Ji(lf(Bh(r)));
  if (o && !(f && h))
    throw new Error("Bidirectional RandALCat character must be the first and the last character of the string, see https://tools.ietf.org/html/rfc3454#section-6");
  return r;
}
class At {
  static generateFileID(t = {}) {
    let n = `${t.CreationDate.getTime()}
`;
    for (let r in t)
      t.hasOwnProperty(r) && (n += `${r}: ${t[r].valueOf()}
`);
    return $e.from(nr(n));
  }
  static generateRandomWordArray(t) {
    return mh(t);
  }
  static create(t, n = {}) {
    return !n.ownerPassword && !n.userPassword ? null : new At(t, n);
  }
  constructor(t, n = {}) {
    if (!n.ownerPassword && !n.userPassword)
      throw new Error("None of owner password and user password is defined.");
    this.document = t, this._setupEncryption(n);
  }
  _setupEncryption(t) {
    switch (t.pdfVersion) {
      case "1.4":
      case "1.5":
        this.version = 2;
        break;
      case "1.6":
      case "1.7":
        this.version = 4;
        break;
      case "1.7ext3":
        this.version = 5;
        break;
      default:
        this.version = 1;
        break;
    }
    const n = {
      Filter: "Standard"
    };
    switch (this.version) {
      case 1:
      case 2:
      case 4:
        this._setupEncryptionV1V2V4(this.version, n, t);
        break;
      case 5:
        this._setupEncryptionV5(n, t);
        break;
    }
    this.dictionary = this.document.ref(n);
  }
  _setupEncryptionV1V2V4(t, n, r) {
    let i, a;
    switch (t) {
      case 1:
        i = 2, this.keyBits = 40, a = Lh(r.permissions);
        break;
      case 2:
        i = 3, this.keyBits = 128, a = Qi(r.permissions);
        break;
      case 4:
        i = 4, this.keyBits = 128, a = Qi(r.permissions);
        break;
    }
    const o = Br(r.userPassword), s = r.ownerPassword ? Br(r.ownerPassword) : o, f = jh(i, this.keyBits, o, s);
    this.encryptionKey = Uh(i, this.keyBits, this.document._id, o, f, a);
    let h;
    i === 2 ? h = Dh(this.encryptionKey) : h = Nh(this.document._id, this.encryptionKey), n.V = t, t >= 2 && (n.Length = this.keyBits), t === 4 && (n.CF = {
      StdCF: {
        AuthEvent: "DocOpen",
        CFM: "AESV2",
        Length: this.keyBits / 8
      }
    }, n.StmF = "StdCF", n.StrF = "StdCF"), n.R = i, n.O = $e.from(f), n.U = $e.from(h), n.P = a;
  }
  _setupEncryptionV5(t, n) {
    this.keyBits = 256;
    const r = Qi(n.permissions), i = uf(n.userPassword), a = n.ownerPassword ? uf(n.ownerPassword) : i;
    this.encryptionKey = Hh(At.generateRandomWordArray);
    const o = zh(i, At.generateRandomWordArray), s = o.slice(40, 48), f = qh(i, s, this.encryptionKey), h = $h(a, o, At.generateRandomWordArray), p = h.slice(40, 48), d = Wh(a, p, o, this.encryptionKey), b = Gh(r, this.encryptionKey, At.generateRandomWordArray);
    t.V = 5, t.Length = this.keyBits, t.CF = {
      StdCF: {
        AuthEvent: "DocOpen",
        CFM: "AESV3",
        Length: this.keyBits / 8
      }
    }, t.StmF = "StdCF", t.StrF = "StdCF", t.R = 5, t.O = $e.from(h), t.OE = $e.from(d), t.U = $e.from(o), t.UE = $e.from(f), t.P = r, t.Perms = $e.from(b);
  }
  getEncryptFn(t, n) {
    let r;
    if (this.version < 5) {
      const o = new Uint8Array([t & 255, t >> 8 & 255, t >> 16 & 255, n & 255, n >> 8 & 255]);
      r = dt(this.encryptionKey, o);
    }
    if (this.version === 1 || this.version === 2) {
      let o = nr(r);
      const s = Math.min(16, this.keyBits / 8 + 5);
      return o = o.slice(0, s), (f) => $e.from(Gr(new Uint8Array(f), o));
    }
    let i;
    if (this.version === 4) {
      const o = new Uint8Array([115, 65, 108, 84]);
      i = nr(dt(r, o));
    } else
      i = this.encryptionKey;
    const a = At.generateRandomWordArray(16);
    return (o) => {
      const s = ka(new Uint8Array(o), i, a, !0);
      return $e.from(dt(a, s));
    };
  }
  end() {
    this.dictionary.end();
  }
}
function Lh(e = {}) {
  let t = -64;
  return e.printing && (t |= 4), e.modifying && (t |= 8), e.copying && (t |= 16), e.annotating && (t |= 32), t;
}
function Qi(e = {}) {
  let t = -3904;
  return e.printing === "lowResolution" && (t |= 4), e.printing === "highResolution" && (t |= 2052), e.modifying && (t |= 8), e.copying && (t |= 16), e.annotating && (t |= 32), e.fillingForms && (t |= 256), e.contentAccessibility && (t |= 512), e.documentAssembly && (t |= 1024), t;
}
function Dh(e) {
  return Gr(Br(), e);
}
function Nh(e, t) {
  const n = t.slice();
  let r = nr(dt(Br(), new Uint8Array(e)));
  for (let a = 0; a < 20; a++) {
    const o = new Uint8Array(n.length);
    for (let s = 0; s < n.length; s++)
      o[s] = t[s] ^ a;
    r = Gr(r, o);
  }
  const i = new Uint8Array(32);
  return i.set(r), i;
}
function jh(e, t, n, r) {
  let i = r, a = e >= 3 ? 51 : 1;
  for (let h = 0; h < a; h++)
    i = nr(i);
  const o = t / 8;
  let s = i.slice(0, o), f = n;
  a = e >= 3 ? 20 : 1;
  for (let h = 0; h < a; h++) {
    const p = new Uint8Array(o);
    for (let d = 0; d < o; d++)
      p[d] = s[d] ^ h;
    f = Gr(f, p);
  }
  return f;
}
function Uh(e, t, n, r, i, a) {
  const o = new Uint8Array([a & 255, a >> 8 & 255, a >> 16 & 255, a >> 24 & 255]);
  let s = dt(r, i, o, new Uint8Array(n));
  const f = e >= 3 ? 51 : 1, h = t / 8;
  for (let p = 0; p < f; p++)
    s = nr(s), s = s.slice(0, h);
  return s;
}
function zh(e, t) {
  const n = t(8), r = t(8), i = Hr(dt(e, n));
  return dt(i, n, r);
}
function qh(e, t, n) {
  const r = Hr(dt(e, t)), i = new Uint8Array(16);
  return ka(n, r, i, !1);
}
function $h(e, t, n) {
  const r = n(8), i = n(8), a = Hr(dt(e, r, t));
  return dt(a, r, i);
}
function Wh(e, t, n, r) {
  const i = Hr(dt(e, t, n)), a = new Uint8Array(16);
  return ka(r, i, a, !1);
}
function Hh(e) {
  return e(32);
}
function Gh(e, t, n) {
  const r = new Uint8Array(16);
  r[0] = e & 255, r[1] = e >> 8 & 255, r[2] = e >> 16 & 255, r[3] = e >> 24 & 255, r[4] = 255, r[5] = 255, r[6] = 255, r[7] = 255, r[8] = 84, r[9] = 97, r[10] = 100, r[11] = 98;
  const i = n(4);
  return r.set(i, 12), yh(r, t);
}
function Br(e = "") {
  const t = new Uint8Array(32), n = e.length;
  let r = 0;
  for (; r < n && r < 32; ) {
    const i = e.charCodeAt(r);
    if (i > 255)
      throw new Error("Password contains one or more invalid characters.");
    t[r] = i, r++;
  }
  for (; r < 32; )
    t[r] = Zh[r - n], r++;
  return t;
}
function uf(e = "") {
  e = unescape(encodeURIComponent(Mh(e)));
  const t = Math.min(127, e.length), n = new Uint8Array(t);
  for (let r = 0; r < t; r++)
    n[r] = e.charCodeAt(r);
  return n;
}
const Zh = [40, 191, 78, 94, 78, 117, 138, 65, 100, 0, 78, 86, 255, 250, 1, 8, 46, 46, 0, 182, 208, 104, 62, 128, 47, 12, 169, 254, 100, 83, 105, 122], {
  number: Xh
} = st;
let Ba = class {
  constructor(t) {
    this.doc = t, this.stops = [], this.embedded = !1, this.transform = [1, 0, 0, 1, 0, 0];
  }
  stop(t, n, r) {
    if (r == null && (r = 1), n = this.doc._normalizeColor(n), this.stops.length === 0)
      if (n.length === 3)
        this._colorSpace = "DeviceRGB";
      else if (n.length === 4)
        this._colorSpace = "DeviceCMYK";
      else if (n.length === 1)
        this._colorSpace = "DeviceGray";
      else
        throw new Error("Unknown color space");
    else if (this._colorSpace === "DeviceRGB" && n.length !== 3 || this._colorSpace === "DeviceCMYK" && n.length !== 4 || this._colorSpace === "DeviceGray" && n.length !== 1)
      throw new Error("All gradient stops must use the same color space");
    return r = Math.max(0, Math.min(1, r)), this.stops.push([t, n, r]), this;
  }
  setTransform(t, n, r, i, a, o) {
    return this.transform = [t, n, r, i, a, o], this;
  }
  embed(t) {
    let n;
    const r = this.stops.length;
    if (r === 0)
      return;
    this.embedded = !0, this.matrix = t;
    const i = this.stops[r - 1];
    i[0] < 1 && this.stops.push([1, i[1], i[2]]);
    const a = [], o = [], s = [];
    for (let p = 0; p < r - 1; p++)
      o.push(0, 1), p + 2 !== r && a.push(this.stops[p + 1][0]), n = this.doc.ref({
        FunctionType: 2,
        Domain: [0, 1],
        C0: this.stops[p + 0][1],
        C1: this.stops[p + 1][1],
        N: 1
      }), s.push(n), n.end();
    r === 1 ? n = s[0] : (n = this.doc.ref({
      FunctionType: 3,
      Domain: [0, 1],
      Functions: s,
      Bounds: a,
      Encode: o
    }), n.end()), this.id = `Sh${++this.doc._gradCount}`;
    const f = this.shader(n);
    f.end();
    const h = this.doc.ref({
      Type: "Pattern",
      PatternType: 2,
      Shading: f,
      Matrix: this.matrix.map(Xh)
    });
    if (h.end(), this.stops.some((p) => p[2] < 1)) {
      let p = this.opacityGradient();
      p._colorSpace = "DeviceGray";
      for (let q of this.stops)
        p.stop(q[0], [q[2]]);
      p = p.embed(this.matrix);
      const d = [0, 0, this.doc.page.width, this.doc.page.height], b = this.doc.ref({
        Type: "XObject",
        Subtype: "Form",
        FormType: 1,
        BBox: d,
        Group: {
          Type: "Group",
          S: "Transparency",
          CS: "DeviceGray"
        },
        Resources: {
          ProcSet: ["PDF", "Text", "ImageB", "ImageC", "ImageI"],
          Pattern: {
            Sh1: p
          }
        }
      });
      b.write("/Pattern cs /Sh1 scn"), b.end(`${d.join(" ")} re f`);
      const L = this.doc.ref({
        Type: "ExtGState",
        SMask: {
          Type: "Mask",
          S: "Luminosity",
          G: b
        }
      });
      L.end();
      const P = this.doc.ref({
        Type: "Pattern",
        PatternType: 1,
        PaintType: 1,
        TilingType: 2,
        BBox: d,
        XStep: d[2],
        YStep: d[3],
        Resources: {
          ProcSet: ["PDF", "Text", "ImageB", "ImageC", "ImageI"],
          Pattern: {
            Sh1: h
          },
          ExtGState: {
            Gs1: L
          }
        }
      });
      P.write("/Gs1 gs /Pattern cs /Sh1 scn"), P.end(`${d.join(" ")} re f`), this.doc.page.patterns[this.id] = P;
    } else
      this.doc.page.patterns[this.id] = h;
    return h;
  }
  apply(t) {
    const [n, r, i, a, o, s] = this.doc._ctm, [f, h, p, d, b, L] = this.transform, P = [n * f + i * h, r * f + a * h, n * p + i * d, r * p + a * d, n * b + i * L + o, r * b + a * L + s];
    (!this.embedded || P.join(" ") !== this.matrix.join(" ")) && this.embed(P), this.doc._setColorSpace("Pattern", t);
    const q = t ? "SCN" : "scn";
    return this.doc.addContent(`/${this.id} ${q}`);
  }
}, Vh = class Zl extends Ba {
  constructor(t, n, r, i, a) {
    super(t), this.x1 = n, this.y1 = r, this.x2 = i, this.y2 = a;
  }
  shader(t) {
    return this.doc.ref({
      ShadingType: 2,
      ColorSpace: this._colorSpace,
      Coords: [this.x1, this.y1, this.x2, this.y2],
      Function: t,
      Extend: [!0, !0]
    });
  }
  opacityGradient() {
    return new Zl(this.doc, this.x1, this.y1, this.x2, this.y2);
  }
}, Kh = class Xl extends Ba {
  constructor(t, n, r, i, a, o, s) {
    super(t), this.doc = t, this.x1 = n, this.y1 = r, this.r1 = i, this.x2 = a, this.y2 = o, this.r2 = s;
  }
  shader(t) {
    return this.doc.ref({
      ShadingType: 3,
      ColorSpace: this._colorSpace,
      Coords: [this.x1, this.y1, this.r1, this.x2, this.y2, this.r2],
      Function: t,
      Extend: [!0, !0]
    });
  }
  opacityGradient() {
    return new Xl(this.doc, this.x1, this.y1, this.r1, this.x2, this.y2, this.r2);
  }
};
var Yh = {
  PDFGradient: Ba,
  PDFLinearGradient: Vh,
  PDFRadialGradient: Kh
};
const Jh = ["DeviceCMYK", "DeviceRGB"];
let Qh = class {
  constructor(t, n, r, i, a) {
    this.doc = t, this.bBox = n, this.xStep = r, this.yStep = i, this.stream = a;
  }
  createPattern() {
    const t = this.doc.ref();
    t.end();
    const [n, r, i, a, o, s] = this.doc._ctm, [f, h, p, d, b, L] = [1, 0, 0, 1, 0, 0], P = [n * f + i * h, r * f + a * h, n * p + i * d, r * p + a * d, n * b + i * L + o, r * b + a * L + s], q = this.doc.ref({
      Type: "Pattern",
      PatternType: 1,
      PaintType: 2,
      TilingType: 2,
      BBox: this.bBox,
      XStep: this.xStep,
      YStep: this.yStep,
      Matrix: P.map((D) => +D.toFixed(5)),
      Resources: t
    });
    return q.end(this.stream), q;
  }
  embedPatternColorSpaces() {
    Jh.forEach((t) => {
      const n = this.getPatternColorSpaceId(t);
      if (this.doc.page.colorSpaces[n]) return;
      const r = this.doc.ref(["Pattern", t]);
      r.end(), this.doc.page.colorSpaces[n] = r;
    });
  }
  getPatternColorSpaceId(t) {
    return `CsP${t}`;
  }
  embed() {
    this.id || (this.doc._patternCount = this.doc._patternCount + 1, this.id = "P" + this.doc._patternCount, this.pattern = this.createPattern()), this.doc.page.patterns[this.id] || (this.doc.page.patterns[this.id] = this.pattern);
  }
  apply(t, n) {
    this.embedPatternColorSpaces(), this.embed();
    const r = this.doc._normalizeColor(n);
    if (!r) throw Error(`invalid pattern color. (value: ${n})`);
    const i = this.getPatternColorSpaceId(this.doc._getColorSpace(r));
    this.doc._setColorSpace(i, t);
    const a = t ? "SCN" : "scn";
    return this.doc.addContent(`${r.join(" ")} /${this.id} ${a}`);
  }
};
var ed = {
  PDFTilingPattern: Qh
};
const {
  PDFGradient: td,
  PDFLinearGradient: rd,
  PDFRadialGradient: nd
} = Yh, {
  PDFTilingPattern: hf
} = ed;
var id = {
  initColor() {
    this.spotColors = {}, this._opacityRegistry = {}, this._opacityCount = 0, this._patternCount = 0, this._gradCount = 0;
  },
  _normalizeColor(e) {
    if (typeof e == "string") {
      if (e.charAt(0) === "#") {
        e.length === 4 && (e = e.replace(/#([0-9A-F])([0-9A-F])([0-9A-F])/i, "#$1$1$2$2$3$3"));
        const t = parseInt(e.slice(1), 16);
        e = [t >> 16, t >> 8 & 255, t & 255];
      } else if (df[e])
        e = df[e];
      else if (this.spotColors[e])
        return this.spotColors[e];
    }
    return Array.isArray(e) ? (e.length === 3 ? e = e.map((t) => t / 255) : e.length === 4 && (e = e.map((t) => t / 100)), e) : null;
  },
  _setColor(e, t) {
    return e instanceof td ? (e.apply(t), !0) : Array.isArray(e) && e[0] instanceof hf ? (e[0].apply(t, e[1]), !0) : this._setColorCore(e, t);
  },
  _setColorCore(e, t) {
    if (e = this._normalizeColor(e), !e)
      return !1;
    const n = t ? "SCN" : "scn", r = this._getColorSpace(e);
    return this._setColorSpace(r, t), e instanceof Ar ? (this.page.colorSpaces[e.id] = e.ref, this.addContent(`1 ${n}`)) : this.addContent(`${e.join(" ")} ${n}`), !0;
  },
  _setColorSpace(e, t) {
    const n = t ? "CS" : "cs";
    return this.addContent(`/${e} ${n}`);
  },
  _getColorSpace(e) {
    return e instanceof Ar ? e.id : e.length === 4 ? "DeviceCMYK" : "DeviceRGB";
  },
  fillColor(e, t) {
    return this._setColor(e, !1) && this.fillOpacity(t), this._fillColor = [e, t], this;
  },
  strokeColor(e, t) {
    return this._setColor(e, !0) && this.strokeOpacity(t), this;
  },
  opacity(e) {
    return this._doOpacity(e, e), this;
  },
  fillOpacity(e) {
    return this._doOpacity(e, null), this;
  },
  strokeOpacity(e) {
    return this._doOpacity(null, e), this;
  },
  _doOpacity(e, t) {
    let n, r;
    if (e == null && t == null)
      return;
    e != null && (e = Math.max(0, Math.min(1, e))), t != null && (t = Math.max(0, Math.min(1, t)));
    const i = `${e}_${t}`;
    return this._opacityRegistry[i] ? [n, r] = this._opacityRegistry[i] : (n = {
      Type: "ExtGState"
    }, e != null && (n.ca = e), t != null && (n.CA = t), n = this.ref(n), n.end(), r = `Gs${++this._opacityCount}`, this._opacityRegistry[i] = [n, r]), this.page.ext_gstates[r] = n, this.addContent(`/${r} gs`);
  },
  linearGradient(e, t, n, r) {
    return new rd(this, e, t, n, r);
  },
  radialGradient(e, t, n, r, i, a) {
    return new nd(this, e, t, n, r, i, a);
  },
  pattern(e, t, n, r) {
    return new hf(this, e, t, n, r);
  },
  addSpotColor(e, t, n, r, i) {
    const a = new Ar(this, e, t, n, r, i);
    return this.spotColors[e] = a, this;
  }
}, df = {
  aliceblue: [240, 248, 255],
  antiquewhite: [250, 235, 215],
  aqua: [0, 255, 255],
  aquamarine: [127, 255, 212],
  azure: [240, 255, 255],
  beige: [245, 245, 220],
  bisque: [255, 228, 196],
  black: [0, 0, 0],
  blanchedalmond: [255, 235, 205],
  blue: [0, 0, 255],
  blueviolet: [138, 43, 226],
  brown: [165, 42, 42],
  burlywood: [222, 184, 135],
  cadetblue: [95, 158, 160],
  chartreuse: [127, 255, 0],
  chocolate: [210, 105, 30],
  coral: [255, 127, 80],
  cornflowerblue: [100, 149, 237],
  cornsilk: [255, 248, 220],
  crimson: [220, 20, 60],
  cyan: [0, 255, 255],
  darkblue: [0, 0, 139],
  darkcyan: [0, 139, 139],
  darkgoldenrod: [184, 134, 11],
  darkgray: [169, 169, 169],
  darkgreen: [0, 100, 0],
  darkgrey: [169, 169, 169],
  darkkhaki: [189, 183, 107],
  darkmagenta: [139, 0, 139],
  darkolivegreen: [85, 107, 47],
  darkorange: [255, 140, 0],
  darkorchid: [153, 50, 204],
  darkred: [139, 0, 0],
  darksalmon: [233, 150, 122],
  darkseagreen: [143, 188, 143],
  darkslateblue: [72, 61, 139],
  darkslategray: [47, 79, 79],
  darkslategrey: [47, 79, 79],
  darkturquoise: [0, 206, 209],
  darkviolet: [148, 0, 211],
  deeppink: [255, 20, 147],
  deepskyblue: [0, 191, 255],
  dimgray: [105, 105, 105],
  dimgrey: [105, 105, 105],
  dodgerblue: [30, 144, 255],
  firebrick: [178, 34, 34],
  floralwhite: [255, 250, 240],
  forestgreen: [34, 139, 34],
  fuchsia: [255, 0, 255],
  gainsboro: [220, 220, 220],
  ghostwhite: [248, 248, 255],
  gold: [255, 215, 0],
  goldenrod: [218, 165, 32],
  gray: [128, 128, 128],
  grey: [128, 128, 128],
  green: [0, 128, 0],
  greenyellow: [173, 255, 47],
  honeydew: [240, 255, 240],
  hotpink: [255, 105, 180],
  indianred: [205, 92, 92],
  indigo: [75, 0, 130],
  ivory: [255, 255, 240],
  khaki: [240, 230, 140],
  lavender: [230, 230, 250],
  lavenderblush: [255, 240, 245],
  lawngreen: [124, 252, 0],
  lemonchiffon: [255, 250, 205],
  lightblue: [173, 216, 230],
  lightcoral: [240, 128, 128],
  lightcyan: [224, 255, 255],
  lightgoldenrodyellow: [250, 250, 210],
  lightgray: [211, 211, 211],
  lightgreen: [144, 238, 144],
  lightgrey: [211, 211, 211],
  lightpink: [255, 182, 193],
  lightsalmon: [255, 160, 122],
  lightseagreen: [32, 178, 170],
  lightskyblue: [135, 206, 250],
  lightslategray: [119, 136, 153],
  lightslategrey: [119, 136, 153],
  lightsteelblue: [176, 196, 222],
  lightyellow: [255, 255, 224],
  lime: [0, 255, 0],
  limegreen: [50, 205, 50],
  linen: [250, 240, 230],
  magenta: [255, 0, 255],
  maroon: [128, 0, 0],
  mediumaquamarine: [102, 205, 170],
  mediumblue: [0, 0, 205],
  mediumorchid: [186, 85, 211],
  mediumpurple: [147, 112, 219],
  mediumseagreen: [60, 179, 113],
  mediumslateblue: [123, 104, 238],
  mediumspringgreen: [0, 250, 154],
  mediumturquoise: [72, 209, 204],
  mediumvioletred: [199, 21, 133],
  midnightblue: [25, 25, 112],
  mintcream: [245, 255, 250],
  mistyrose: [255, 228, 225],
  moccasin: [255, 228, 181],
  navajowhite: [255, 222, 173],
  navy: [0, 0, 128],
  oldlace: [253, 245, 230],
  olive: [128, 128, 0],
  olivedrab: [107, 142, 35],
  orange: [255, 165, 0],
  orangered: [255, 69, 0],
  orchid: [218, 112, 214],
  palegoldenrod: [238, 232, 170],
  palegreen: [152, 251, 152],
  paleturquoise: [175, 238, 238],
  palevioletred: [219, 112, 147],
  papayawhip: [255, 239, 213],
  peachpuff: [255, 218, 185],
  peru: [205, 133, 63],
  pink: [255, 192, 203],
  plum: [221, 160, 221],
  powderblue: [176, 224, 230],
  purple: [128, 0, 128],
  red: [255, 0, 0],
  rosybrown: [188, 143, 143],
  royalblue: [65, 105, 225],
  saddlebrown: [139, 69, 19],
  salmon: [250, 128, 114],
  sandybrown: [244, 164, 96],
  seagreen: [46, 139, 87],
  seashell: [255, 245, 238],
  sienna: [160, 82, 45],
  silver: [192, 192, 192],
  skyblue: [135, 206, 235],
  slateblue: [106, 90, 205],
  slategray: [112, 128, 144],
  slategrey: [112, 128, 144],
  snow: [255, 250, 250],
  springgreen: [0, 255, 127],
  steelblue: [70, 130, 180],
  tan: [210, 180, 140],
  teal: [0, 128, 128],
  thistle: [216, 191, 216],
  tomato: [255, 99, 71],
  turquoise: [64, 224, 208],
  violet: [238, 130, 238],
  wheat: [245, 222, 179],
  white: [255, 255, 255],
  whitesmoke: [245, 245, 245],
  yellow: [255, 255, 0],
  yellowgreen: [154, 205, 50]
};
let ke, Be, Ge, Xe, Qt, er;
ke = Be = Ge = Xe = Qt = er = 0;
const Vl = {
  A: 7,
  a: 7,
  C: 6,
  c: 6,
  H: 1,
  h: 1,
  L: 2,
  l: 2,
  M: 2,
  m: 2,
  Q: 4,
  q: 4,
  S: 4,
  s: 4,
  T: 2,
  t: 2,
  V: 1,
  v: 1,
  Z: 0,
  z: 0
}, ad = function(e) {
  return e in Vl;
}, od = function(e) {
  const t = e.codePointAt(0);
  return t === 32 || t === 9 || t === 13 || t === 10;
}, sd = function(e) {
  const t = e.codePointAt(0);
  return t == null ? !1 : 48 <= t && t <= 57;
}, ea = function(e, t) {
  let n = t, r = "", i = "none";
  for (; n < e.length; n += 1) {
    const o = e[n];
    if (o === "+" || o === "-") {
      if (i === "none") {
        i = "sign", r += o;
        continue;
      }
      if (i === "e") {
        i = "exponent_sign", r += o;
        continue;
      }
    }
    if (sd(o)) {
      if (i === "none" || i === "sign" || i === "whole") {
        i = "whole", r += o;
        continue;
      }
      if (i === "decimal_point" || i === "decimal") {
        i = "decimal", r += o;
        continue;
      }
      if (i === "e" || i === "exponent_sign" || i === "exponent") {
        i = "exponent", r += o;
        continue;
      }
    }
    if (o === "." && (i === "none" || i === "sign" || i === "whole")) {
      i = "decimal_point", r += o;
      continue;
    }
    if ((o === "E" || o === "e") && (i === "whole" || i === "decimal_point" || i === "decimal")) {
      i = "e", r += o;
      continue;
    }
    break;
  }
  const a = Number.parseFloat(r);
  return Number.isNaN(a) ? [t, null] : [n - 1, a];
}, fd = function(e) {
  const t = [];
  let n = null, r = [], i = 0, a = !1, o = !1;
  for (let s = 0; s < e.length; s += 1) {
    const f = e.charAt(s);
    if (od(f))
      continue;
    if (a && f === ",") {
      if (o)
        break;
      o = !0;
      continue;
    }
    if (ad(f)) {
      if (o)
        return t;
      if (n == null) {
        if (f !== "M" && f !== "m")
          return t;
      } else if (r.length !== 0)
        return t;
      n = f, r = [], i = Vl[n], a = !1, i === 0 && t.push({
        command: n,
        args: r
      });
      continue;
    }
    if (n == null)
      return t;
    let h = s, p = null;
    if (n === "A" || n === "a") {
      const d = r.length;
      (d === 0 || d === 1) && f !== "+" && f !== "-" && ([h, p] = ea(e, s)), (d === 2 || d === 5 || d === 6) && ([h, p] = ea(e, s)), (d === 3 || d === 4) && (f === "0" && (p = 0), f === "1" && (p = 1));
    } else
      [h, p] = ea(e, s);
    if (p == null)
      return t;
    r.push(p), a = !0, o = !1, s = h, r.length === i && (t.push({
      command: n,
      args: r
    }), n === "M" && (n = "L"), n === "m" && (n = "l"), r = []);
  }
  return t;
}, ld = function(e, t) {
  ke = Be = Ge = Xe = Qt = er = 0;
  for (let n = 0; n < e.length; n++) {
    const r = e[n];
    typeof pf[r.command] == "function" && pf[r.command](t, r.args);
  }
}, pf = {
  M(e, t) {
    return ke = t[0], Be = t[1], Ge = Xe = null, Qt = ke, er = Be, e.moveTo(ke, Be);
  },
  m(e, t) {
    return ke += t[0], Be += t[1], Ge = Xe = null, Qt = ke, er = Be, e.moveTo(ke, Be);
  },
  C(e, t) {
    return ke = t[4], Be = t[5], Ge = t[2], Xe = t[3], e.bezierCurveTo(...t);
  },
  c(e, t) {
    return e.bezierCurveTo(t[0] + ke, t[1] + Be, t[2] + ke, t[3] + Be, t[4] + ke, t[5] + Be), Ge = ke + t[2], Xe = Be + t[3], ke += t[4], Be += t[5];
  },
  S(e, t) {
    return Ge === null && (Ge = ke, Xe = Be), e.bezierCurveTo(ke - (Ge - ke), Be - (Xe - Be), t[0], t[1], t[2], t[3]), Ge = t[0], Xe = t[1], ke = t[2], Be = t[3];
  },
  s(e, t) {
    return Ge === null && (Ge = ke, Xe = Be), e.bezierCurveTo(ke - (Ge - ke), Be - (Xe - Be), ke + t[0], Be + t[1], ke + t[2], Be + t[3]), Ge = ke + t[0], Xe = Be + t[1], ke += t[2], Be += t[3];
  },
  Q(e, t) {
    return Ge = t[0], Xe = t[1], ke = t[2], Be = t[3], e.quadraticCurveTo(t[0], t[1], ke, Be);
  },
  q(e, t) {
    return e.quadraticCurveTo(t[0] + ke, t[1] + Be, t[2] + ke, t[3] + Be), Ge = ke + t[0], Xe = Be + t[1], ke += t[2], Be += t[3];
  },
  T(e, t) {
    return Ge === null ? (Ge = ke, Xe = Be) : (Ge = ke - (Ge - ke), Xe = Be - (Xe - Be)), e.quadraticCurveTo(Ge, Xe, t[0], t[1]), Ge = ke - (Ge - ke), Xe = Be - (Xe - Be), ke = t[0], Be = t[1];
  },
  t(e, t) {
    return Ge === null ? (Ge = ke, Xe = Be) : (Ge = ke - (Ge - ke), Xe = Be - (Xe - Be)), e.quadraticCurveTo(Ge, Xe, ke + t[0], Be + t[1]), ke += t[0], Be += t[1];
  },
  A(e, t) {
    return gf(e, ke, Be, t), ke = t[5], Be = t[6];
  },
  a(e, t) {
    return t[5] += ke, t[6] += Be, gf(e, ke, Be, t), ke = t[5], Be = t[6];
  },
  L(e, t) {
    return ke = t[0], Be = t[1], Ge = Xe = null, e.lineTo(ke, Be);
  },
  l(e, t) {
    return ke += t[0], Be += t[1], Ge = Xe = null, e.lineTo(ke, Be);
  },
  H(e, t) {
    return ke = t[0], Ge = Xe = null, e.lineTo(ke, Be);
  },
  h(e, t) {
    return ke += t[0], Ge = Xe = null, e.lineTo(ke, Be);
  },
  V(e, t) {
    return Be = t[0], Ge = Xe = null, e.lineTo(ke, Be);
  },
  v(e, t) {
    return Be += t[0], Ge = Xe = null, e.lineTo(ke, Be);
  },
  Z(e) {
    return e.closePath(), ke = Qt, Be = er;
  },
  z(e) {
    return e.closePath(), ke = Qt, Be = er;
  }
}, gf = function(e, t, n, r) {
  const [i, a, o, s, f, h, p] = r, d = cd(h, p, i, a, s, f, o, t, n);
  for (let b of d) {
    const L = ud(...b);
    e.bezierCurveTo(...L);
  }
}, cd = function(e, t, n, r, i, a, o, s, f) {
  const h = o * (Math.PI / 180), p = Math.sin(h), d = Math.cos(h);
  n = Math.abs(n), r = Math.abs(r), Ge = d * (s - e) * 0.5 + p * (f - t) * 0.5, Xe = d * (f - t) * 0.5 - p * (s - e) * 0.5;
  let b = Ge * Ge / (n * n) + Xe * Xe / (r * r);
  b > 1 && (b = Math.sqrt(b), n *= b, r *= b);
  const L = d / n, P = p / n, q = -p / r, D = d / r, w = L * s + P * f, x = q * s + D * f, y = L * e + P * t, E = q * e + D * t;
  let N = 1 / ((y - w) * (y - w) + (E - x) * (E - x)) - 0.25;
  N < 0 && (N = 0);
  let S = Math.sqrt(N);
  a === i && (S = -S);
  const $ = 0.5 * (w + y) - S * (E - x), H = 0.5 * (x + E) + S * (y - w), ie = Math.atan2(x - H, w - $);
  let l = Math.atan2(E - H, y - $) - ie;
  l < 0 && a === 1 ? l += 2 * Math.PI : l > 0 && a === 0 && (l -= 2 * Math.PI);
  const _ = Math.ceil(Math.abs(l / (Math.PI * 0.5 + 1e-3))), j = [];
  for (let M = 0; M < _; M++) {
    const ce = ie + M * l / _, re = ie + (M + 1) * l / _;
    j[M] = [$, H, ce, re, n, r, p, d];
  }
  return j;
}, ud = function(e, t, n, r, i, a, o, s) {
  const f = s * i, h = -o * a, p = o * i, d = s * a, b = 0.5 * (r - n), L = 8 / 3 * Math.sin(b * 0.5) * Math.sin(b * 0.5) / Math.sin(b), P = e + Math.cos(n) - L * Math.sin(n), q = t + Math.sin(n) + L * Math.cos(n), D = e + Math.cos(r), w = t + Math.sin(r), x = D + L * Math.sin(r), y = w - L * Math.cos(r);
  return [f * P + h * q, p * P + d * q, f * x + h * y, p * x + d * y, f * D + h * w, p * D + d * w];
};
class hd {
  static apply(t, n) {
    const r = fd(n);
    ld(r, t);
  }
}
const {
  number: et
} = st, jt = 4 * ((Math.sqrt(2) - 1) / 3);
var dd = {
  initVector() {
    this._ctm = [1, 0, 0, 1, 0, 0], this._ctmStack = [];
  },
  save() {
    return this._ctmStack.push(this._ctm.slice()), this.addContent("q");
  },
  restore() {
    return this._ctm = this._ctmStack.pop() || [1, 0, 0, 1, 0, 0], this.addContent("Q");
  },
  closePath() {
    return this.addContent("h");
  },
  lineWidth(e) {
    return this.addContent(`${et(e)} w`);
  },
  _CAP_STYLES: {
    BUTT: 0,
    ROUND: 1,
    SQUARE: 2
  },
  lineCap(e) {
    return typeof e == "string" && (e = this._CAP_STYLES[e.toUpperCase()]), this.addContent(`${e} J`);
  },
  _JOIN_STYLES: {
    MITER: 0,
    ROUND: 1,
    BEVEL: 2
  },
  lineJoin(e) {
    return typeof e == "string" && (e = this._JOIN_STYLES[e.toUpperCase()]), this.addContent(`${e} j`);
  },
  miterLimit(e) {
    return this.addContent(`${et(e)} M`);
  },
  dash(e, t = {}) {
    const n = e;
    if (Array.isArray(e) || (e = [e, t.space || e]), !e.every((i) => Number.isFinite(i) && i > 0))
      throw new Error(`dash(${JSON.stringify(n)}, ${JSON.stringify(t)}) invalid, lengths must be numeric and greater than zero`);
    return e = e.map(et).join(" "), this.addContent(`[${e}] ${et(t.phase || 0)} d`);
  },
  undash() {
    return this.addContent("[] 0 d");
  },
  moveTo(e, t) {
    return this.addContent(`${et(e)} ${et(t)} m`);
  },
  lineTo(e, t) {
    return this.addContent(`${et(e)} ${et(t)} l`);
  },
  bezierCurveTo(e, t, n, r, i, a) {
    return this.addContent(`${et(e)} ${et(t)} ${et(n)} ${et(r)} ${et(i)} ${et(a)} c`);
  },
  quadraticCurveTo(e, t, n, r) {
    return this.addContent(`${et(e)} ${et(t)} ${et(n)} ${et(r)} v`);
  },
  rect(e, t, n, r) {
    return this.addContent(`${et(e)} ${et(t)} ${et(n)} ${et(r)} re`);
  },
  roundedRect(e, t, n, r, i) {
    i == null && (i = 0);
    let a;
    Array.isArray(i) ? a = i.slice(0, 4) : a = [i, i, i, i];
    const o = Math.min(0.5 * n, 0.5 * r), s = Math.max(0, Math.min(a[0] || 0, o)), f = Math.max(0, Math.min(a[1] || 0, o)), h = Math.max(0, Math.min(a[2] || 0, o)), p = Math.max(0, Math.min(a[3] || 0, o)), d = f * (1 - jt), b = h * (1 - jt), L = p * (1 - jt), P = s * (1 - jt);
    return this.moveTo(e + s, t), this.lineTo(e + n - f, t), f > 0 && this.bezierCurveTo(e + n - d, t, e + n, t + d, e + n, t + f), this.lineTo(e + n, t + r - h), h > 0 && this.bezierCurveTo(e + n, t + r - b, e + n - b, t + r, e + n - h, t + r), this.lineTo(e + p, t + r), p > 0 && this.bezierCurveTo(e + L, t + r, e, t + r - L, e, t + r - p), this.lineTo(e, t + s), s > 0 && this.bezierCurveTo(e, t + P, e + P, t, e + s, t), this.closePath();
  },
  ellipse(e, t, n, r) {
    r == null && (r = n), e -= n, t -= r;
    const i = n * jt, a = r * jt, o = e + n * 2, s = t + r * 2, f = e + n, h = t + r;
    return this.moveTo(e, h), this.bezierCurveTo(e, h - a, f - i, t, f, t), this.bezierCurveTo(f + i, t, o, h - a, o, h), this.bezierCurveTo(o, h + a, f + i, s, f, s), this.bezierCurveTo(f - i, s, e, h + a, e, h), this.closePath();
  },
  circle(e, t, n) {
    return this.ellipse(e, t, n);
  },
  arc(e, t, n, r, i, a) {
    a == null && (a = !1);
    const o = 2 * Math.PI, s = 0.5 * Math.PI;
    let f = i - r;
    Math.abs(f) > o ? f = o : f !== 0 && a !== f < 0 && (f = (a ? -1 : 1) * o + f);
    const h = Math.ceil(Math.abs(f) / s), p = f / h, d = p / s * jt * n;
    let b = r, L = -Math.sin(b) * d, P = Math.cos(b) * d, q = e + Math.cos(b) * n, D = t + Math.sin(b) * n;
    this.moveTo(q, D);
    for (let w = 0; w < h; w++) {
      const x = q + L, y = D + P;
      b += p, q = e + Math.cos(b) * n, D = t + Math.sin(b) * n, L = -Math.sin(b) * d, P = Math.cos(b) * d;
      const E = q - L, F = D - P;
      this.bezierCurveTo(x, y, E, F, q, D);
    }
    return this;
  },
  polygon(...e) {
    this.moveTo(...e.shift() || []);
    for (let t of e)
      this.lineTo(...t || []);
    return this.closePath();
  },
  path(e) {
    return hd.apply(this, e), this;
  },
  _windingRule(e) {
    return /even-?odd/.test(e) ? "*" : "";
  },
  fill(e, t) {
    return /(even-?odd)|(non-?zero)/.test(e) && (t = e, e = null), e && this.fillColor(e), this.addContent(`f${this._windingRule(t)}`);
  },
  stroke(e) {
    return e && this.strokeColor(e), this.addContent("S");
  },
  fillAndStroke(e, t, n) {
    t == null && (t = e);
    const r = /(even-?odd)|(non-?zero)/;
    return r.test(e) && (n = e, e = null), r.test(t) && (n = t, t = e), e && (this.fillColor(e), this.strokeColor(t)), this.addContent(`B${this._windingRule(n)}`);
  },
  clip(e) {
    return this.addContent(`W${this._windingRule(e)} n`);
  },
  transform(e, t, n, r, i, a) {
    if (e === 1 && t === 0 && n === 0 && r === 1 && i === 0 && a === 0)
      return this;
    const o = this._ctm, [s, f, h, p, d, b] = o;
    o[0] = s * e + h * t, o[1] = f * e + p * t, o[2] = s * n + h * r, o[3] = f * n + p * r, o[4] = s * i + h * a + d, o[5] = f * i + p * a + b;
    const L = [e, t, n, r, i, a].map((P) => et(P)).join(" ");
    return this.addContent(`${L} cm`);
  },
  translate(e, t) {
    return this.transform(1, 0, 0, 1, e, t);
  },
  rotate(e, t = {}) {
    let n;
    const r = e * Math.PI / 180, i = Math.cos(r), a = Math.sin(r);
    let o = n = 0;
    if (t.origin != null) {
      [o, n] = t.origin;
      const s = o * i - n * a, f = o * a + n * i;
      o -= s, n -= f;
    }
    return this.transform(i, a, -a, i, o, n);
  },
  scale(e, t, n = {}) {
    let r;
    t == null && (t = e), typeof t == "object" && (n = t, t = e);
    let i = r = 0;
    return n.origin != null && ([i, r] = n.origin, i -= e * i, r -= t * r), this.transform(e, 0, 0, t, i, r);
  }
};
const xf = {
  402: 131,
  8211: 150,
  8212: 151,
  8216: 145,
  8217: 146,
  8218: 130,
  8220: 147,
  8221: 148,
  8222: 132,
  8224: 134,
  8225: 135,
  8226: 149,
  8230: 133,
  8364: 128,
  8240: 137,
  8249: 139,
  8250: 155,
  710: 136,
  8482: 153,
  338: 140,
  339: 156,
  732: 152,
  352: 138,
  353: 154,
  376: 159,
  381: 142,
  382: 158
}, pd = `.notdef       .notdef        .notdef        .notdef
.notdef       .notdef        .notdef        .notdef
.notdef       .notdef        .notdef        .notdef
.notdef       .notdef        .notdef        .notdef
.notdef       .notdef        .notdef        .notdef
.notdef       .notdef        .notdef        .notdef
.notdef       .notdef        .notdef        .notdef
.notdef       .notdef        .notdef        .notdef
  
space         exclam         quotedbl       numbersign
dollar        percent        ampersand      quotesingle
parenleft     parenright     asterisk       plus
comma         hyphen         period         slash
zero          one            two            three
four          five           six            seven
eight         nine           colon          semicolon
less          equal          greater        question
  
at            A              B              C
D             E              F              G
H             I              J              K
L             M              N              O
P             Q              R              S
T             U              V              W
X             Y              Z              bracketleft
backslash     bracketright   asciicircum    underscore
  
grave         a              b              c
d             e              f              g
h             i              j              k
l             m              n              o
p             q              r              s
t             u              v              w
x             y              z              braceleft
bar           braceright     asciitilde     .notdef
  
Euro          .notdef        quotesinglbase florin
quotedblbase  ellipsis       dagger         daggerdbl
circumflex    perthousand    Scaron         guilsinglleft
OE            .notdef        Zcaron         .notdef
.notdef       quoteleft      quoteright     quotedblleft
quotedblright bullet         endash         emdash
tilde         trademark      scaron         guilsinglright
oe            .notdef        zcaron         ydieresis
  
space         exclamdown     cent           sterling
currency      yen            brokenbar      section
dieresis      copyright      ordfeminine    guillemotleft
logicalnot    hyphen         registered     macron
degree        plusminus      twosuperior    threesuperior
acute         mu             paragraph      periodcentered
cedilla       onesuperior    ordmasculine   guillemotright
onequarter    onehalf        threequarters  questiondown
  
Agrave        Aacute         Acircumflex    Atilde
Adieresis     Aring          AE             Ccedilla
Egrave        Eacute         Ecircumflex    Edieresis
Igrave        Iacute         Icircumflex    Idieresis
Eth           Ntilde         Ograve         Oacute
Ocircumflex   Otilde         Odieresis      multiply
Oslash        Ugrave         Uacute         Ucircumflex
Udieresis     Yacute         Thorn          germandbls
  
agrave        aacute         acircumflex    atilde
adieresis     aring          ae             ccedilla
egrave        eacute         ecircumflex    edieresis
igrave        iacute         icircumflex    idieresis
eth           ntilde         ograve         oacute
ocircumflex   otilde         odieresis      divide
oslash        ugrave         uacute         ucircumflex
udieresis     yacute         thorn          ydieresis`.split(/\s+/);
class gd {
  constructor(t) {
    this.attributes = {}, this.glyphWidths = {}, this.boundingBoxes = {}, this.kernPairs = {}, this.parse(t), this.bbox = this.attributes.FontBBox.split(/\s+/).map((n) => +n), this.ascender = +(this.attributes.Ascender || 0), this.descender = +(this.attributes.Descender || 0), this.xHeight = +(this.attributes.XHeight || 0), this.capHeight = +(this.attributes.CapHeight || 0), this.lineGap = this.bbox[3] - this.bbox[1] - (this.ascender - this.descender);
  }
  parse(t) {
    let n = "";
    for (let f of t.split(`
`)) {
      var r, i;
      if (r = f.match(/^Start(\w+)/)) {
        n = r[1];
        continue;
      } else if (f.match(/^End(\w+)/)) {
        n = "";
        continue;
      }
      switch (n) {
        case "FontMetrics":
          r = f.match(/(^\w+)\s+(.*)/);
          var a = r[1], o = r[2];
          (i = this.attributes[a]) ? (Array.isArray(i) || (i = this.attributes[a] = [i]), i.push(o)) : this.attributes[a] = o;
          break;
        case "CharMetrics":
          if (!/^CH?\s/.test(f))
            continue;
          var s = f.match(/\bN\s+(\.?\w+)\s*;/)[1];
          this.glyphWidths[s] = +f.match(/\bWX\s+(\d+)\s*;/)[1];
          break;
        case "KernPairs":
          r = f.match(/^KPX\s+(\.?\w+)\s+(\.?\w+)\s+(-?\d+)/), r && (this.kernPairs[r[1] + "\0" + r[2]] = parseInt(r[3]));
          break;
      }
    }
  }
  encodeText(t) {
    const n = [];
    for (let r = 0, i = t.length; r < i; r++) {
      let a = t.charCodeAt(r);
      a = xf[a] || a, n.push(a.toString(16));
    }
    return n;
  }
  glyphsForString(t) {
    const n = [];
    for (let r = 0, i = t.length; r < i; r++) {
      const a = t.charCodeAt(r);
      n.push(this.characterToGlyph(a));
    }
    return n;
  }
  characterToGlyph(t) {
    return pd[xf[t] || t] || ".notdef";
  }
  widthOfGlyph(t) {
    return this.glyphWidths[t] || 0;
  }
  getKernPair(t, n) {
    return this.kernPairs[t + "\0" + n] || 0;
  }
  advancesForGlyphs(t) {
    const n = [];
    for (let r = 0; r < t.length; r++) {
      const i = t[r], a = t[r + 1];
      n.push(this.widthOfGlyph(i) + this.getKernPair(i, a));
    }
    return n;
  }
}
class Kl {
  constructor() {
  }
  encode() {
    throw new Error("Must be implemented by subclasses");
  }
  widthOfString() {
    throw new Error("Must be implemented by subclasses");
  }
  ref() {
    return this.dictionary != null ? this.dictionary : this.dictionary = this.document.ref();
  }
  finalize() {
    this.embedded || this.dictionary == null || (this.embed(), this.embedded = !0);
  }
  embed() {
    throw new Error("Must be implemented by subclasses");
  }
  lineHeight(t, n = !1) {
    const r = n ? this.lineGap : 0;
    return (this.ascender + r - this.descender) / 1e3 * t;
  }
}
const yf = {
  Courier() {
    return nt.readFileSync(__dirname + "/data/Courier.afm", "utf8");
  },
  "Courier-Bold"() {
    return nt.readFileSync(__dirname + "/data/Courier-Bold.afm", "utf8");
  },
  "Courier-Oblique"() {
    return nt.readFileSync(__dirname + "/data/Courier-Oblique.afm", "utf8");
  },
  "Courier-BoldOblique"() {
    return nt.readFileSync(__dirname + "/data/Courier-BoldOblique.afm", "utf8");
  },
  Helvetica() {
    return nt.readFileSync(__dirname + "/data/Helvetica.afm", "utf8");
  },
  "Helvetica-Bold"() {
    return nt.readFileSync(__dirname + "/data/Helvetica-Bold.afm", "utf8");
  },
  "Helvetica-Oblique"() {
    return nt.readFileSync(__dirname + "/data/Helvetica-Oblique.afm", "utf8");
  },
  "Helvetica-BoldOblique"() {
    return nt.readFileSync(__dirname + "/data/Helvetica-BoldOblique.afm", "utf8");
  },
  "Times-Roman"() {
    return nt.readFileSync(__dirname + "/data/Times-Roman.afm", "utf8");
  },
  "Times-Bold"() {
    return nt.readFileSync(__dirname + "/data/Times-Bold.afm", "utf8");
  },
  "Times-Italic"() {
    return nt.readFileSync(__dirname + "/data/Times-Italic.afm", "utf8");
  },
  "Times-BoldItalic"() {
    return nt.readFileSync(__dirname + "/data/Times-BoldItalic.afm", "utf8");
  },
  Symbol() {
    return nt.readFileSync(__dirname + "/data/Symbol.afm", "utf8");
  },
  ZapfDingbats() {
    return nt.readFileSync(__dirname + "/data/ZapfDingbats.afm", "utf8");
  }
};
class mf extends Kl {
  constructor(t, n, r) {
    super(), this.document = t, this.name = n, this.id = r, this.font = new gd(yf[this.name]()), {
      ascender: this.ascender,
      descender: this.descender,
      bbox: this.bbox,
      lineGap: this.lineGap,
      xHeight: this.xHeight,
      capHeight: this.capHeight
    } = this.font;
  }
  embed() {
    return this.dictionary.data = {
      Type: "Font",
      BaseFont: this.name,
      Subtype: "Type1",
      Encoding: "WinAnsiEncoding"
    }, this.dictionary.end();
  }
  encode(t) {
    const n = this.font.encodeText(t), r = this.font.glyphsForString(`${t}`), i = this.font.advancesForGlyphs(r), a = [];
    for (let o = 0; o < r.length; o++) {
      const s = r[o];
      a.push({
        xAdvance: i[o],
        yAdvance: 0,
        xOffset: 0,
        yOffset: 0,
        advanceWidth: this.font.widthOfGlyph(s)
      });
    }
    return [n, a];
  }
  widthOfString(t, n) {
    const r = this.font.glyphsForString(`${t}`), i = this.font.advancesForGlyphs(r);
    let a = 0;
    for (let s of i)
      a += s;
    const o = n / 1e3;
    return a * o;
  }
  static isStandardFont(t) {
    return t in yf;
  }
}
const vr = function(e) {
  return `0000${e.toString(16)}`.slice(-4);
};
class xd extends Kl {
  constructor(t, n, r) {
    super(), this.document = t, this.font = n, this.id = r, this.subset = this.font.createSubset(), this.unicode = [[0]], this.widths = [this.font.getGlyph(0).advanceWidth], this.name = this.font.postscriptName, this.scale = 1e3 / this.font.unitsPerEm, this.ascender = this.font.ascent * this.scale, this.descender = this.font.descent * this.scale, this.xHeight = this.font.xHeight * this.scale, this.capHeight = this.font.capHeight * this.scale, this.lineGap = this.font.lineGap * this.scale, this.bbox = this.font.bbox, t.options.fontLayoutCache !== !1 && (this.layoutCache = /* @__PURE__ */ Object.create(null));
  }
  layoutRun(t, n) {
    const r = this.font.layout(t, n);
    for (let i = 0; i < r.positions.length; i++) {
      const a = r.positions[i];
      for (let o in a)
        a[o] *= this.scale;
      a.advanceWidth = r.glyphs[i].advanceWidth * this.scale;
    }
    return r;
  }
  layoutCached(t) {
    if (!this.layoutCache)
      return this.layoutRun(t);
    let n;
    if (n = this.layoutCache[t])
      return n;
    const r = this.layoutRun(t);
    return this.layoutCache[t] = r, r;
  }
  layout(t, n, r) {
    if (n)
      return this.layoutRun(t, n);
    let i = r ? null : [], a = r ? null : [], o = 0, s = 0, f = 0;
    for (; f <= t.length; ) {
      var h;
      if (f === t.length && s < f || (h = t.charAt(f), [" ", "	"].includes(h))) {
        const p = this.layoutCached(t.slice(s, ++f));
        r || (i = i.concat(p.glyphs), a = a.concat(p.positions)), o += p.advanceWidth, s = f;
      } else
        f++;
    }
    return {
      glyphs: i,
      positions: a,
      advanceWidth: o
    };
  }
  encode(t, n) {
    const {
      glyphs: r,
      positions: i
    } = this.layout(t, n), a = [];
    for (let o = 0; o < r.length; o++) {
      const s = r[o], f = this.subset.includeGlyph(s.id);
      a.push(`0000${f.toString(16)}`.slice(-4)), this.widths[f] == null && (this.widths[f] = s.advanceWidth * this.scale), this.unicode[f] == null && (this.unicode[f] = s.codePoints);
    }
    return [a, i];
  }
  widthOfString(t, n, r) {
    const i = this.layout(t, r, !0).advanceWidth, a = n / 1e3;
    return i * a;
  }
  embed() {
    const t = this.subset.cff != null, n = this.document.ref();
    t && (n.data.Subtype = "CIDFontType0C"), n.end(this.subset.encode());
    const r = ((this.font["OS/2"] != null ? this.font["OS/2"].sFamilyClass : void 0) || 0) >> 8;
    let i = 0;
    this.font.post.isFixedPitch && (i |= 1), 1 <= r && r <= 7 && (i |= 2), i |= 4, r === 10 && (i |= 8), this.font.head.macStyle.italic && (i |= 64);
    const o = [1, 2, 3, 4, 5, 6].map((d) => String.fromCharCode((this.id.charCodeAt(d) || 73) + 17)).join("") + "+" + this.font.postscriptName?.replaceAll(" ", "_"), {
      bbox: s
    } = this.font, f = this.document.ref({
      Type: "FontDescriptor",
      FontName: o,
      Flags: i,
      FontBBox: [s.minX * this.scale, s.minY * this.scale, s.maxX * this.scale, s.maxY * this.scale],
      ItalicAngle: this.font.italicAngle,
      Ascent: this.ascender,
      Descent: this.descender,
      CapHeight: (this.font.capHeight || this.font.ascent) * this.scale,
      XHeight: (this.font.xHeight || 0) * this.scale,
      StemV: 0
    });
    if (t ? f.data.FontFile3 = n : f.data.FontFile2 = n, this.document.subset && this.document.subset === 1) {
      const d = this.widths.length - 1, b = $e.alloc(Math.ceil((d + 1) / 8), 0);
      for (let P = 0; P <= d; P++)
        this.widths[P] != null && (b[Math.floor(P / 8)] |= 128 >> P % 8);
      const L = this.document.ref();
      L.write(b), L.end(), f.data.CIDSet = L;
    }
    f.end();
    const h = {
      Type: "Font",
      Subtype: "CIDFontType0",
      BaseFont: o,
      CIDSystemInfo: {
        Registry: new String("Adobe"),
        Ordering: new String("Identity"),
        Supplement: 0
      },
      FontDescriptor: f,
      W: [0, this.widths]
    };
    t || (h.Subtype = "CIDFontType2", h.CIDToGIDMap = "Identity");
    const p = this.document.ref(h);
    return p.end(), this.dictionary.data = {
      Type: "Font",
      Subtype: "Type0",
      BaseFont: o,
      Encoding: "Identity-H",
      DescendantFonts: [p],
      ToUnicode: this.toUnicodeCmap()
    }, this.dictionary.end();
  }
  toUnicodeCmap() {
    const t = this.document.ref(), n = [];
    for (let o of this.unicode) {
      const s = [];
      for (let f of o)
        f > 65535 && (f -= 65536, s.push(vr(f >>> 10 & 1023 | 55296)), f = 56320 | f & 1023), s.push(vr(f));
      n.push(`<${s.join(" ")}>`);
    }
    const r = 256, i = Math.ceil(n.length / r), a = [];
    for (let o = 0; o < i; o++) {
      const s = o * r, f = Math.min((o + 1) * r, n.length);
      a.push(`<${vr(s)}> <${vr(f - 1)}> [${n.slice(s, f).join(" ")}]`);
    }
    return t.end(`/CIDInit /ProcSet findresource begin
12 dict begin
begincmap
/CIDSystemInfo <<
  /Registry (Adobe)
  /Ordering (UCS)
  /Supplement 0
>> def
/CMapName /Adobe-Identity-UCS def
/CMapType 2 def
1 begincodespacerange
<0000><ffff>
endcodespacerange
${a.length} beginbfrange
${a.join(`
`)}
endbfrange
endcmap
CMapName currentdict /CMap defineresource pop
end
end`), t;
  }
}
class yd {
  static open(t, n, r, i) {
    let a;
    if (typeof n == "string") {
      if (mf.isStandardFont(n))
        return new mf(t, n, i);
      n = nt.readFileSync(n);
    }
    if (n instanceof Uint8Array ? a = ja(n, r) : n instanceof ArrayBuffer && (a = ja(new Uint8Array(n), r)), a == null)
      throw new Error("Not a supported font format or standard PDF font.");
    return new xd(t, a, i);
  }
}
const md = (e, t) => !(e.font._tables?.head?.checkSumAdjustment !== t.font._tables?.head?.checkSumAdjustment || JSON.stringify(e.font._tables?.name?.records) !== JSON.stringify(t.font._tables?.name?.records));
var bd = {
  initFonts(e = "Helvetica", t = null, n = 12) {
    this._fontFamilies = {}, this._fontCount = 0, this._fontSource = e, this._fontFamily = t, this._fontSize = n, this._font = null, this._remSize = n, this._registeredFonts = {}, e && this.font(e, t);
  },
  font(e, t, n) {
    let r, i;
    if (typeof t == "number" && (n = t, t = null), typeof e == "string" && this._registeredFonts[e] ? (r = e, {
      src: e,
      family: t
    } = this._registeredFonts[e]) : (r = t || e, typeof r != "string" && (r = null)), this._fontSource = e, this._fontFamily = t, n != null && this.fontSize(n), i = this._fontFamilies[r])
      return this._font = i, this;
    const a = `F${++this._fontCount}`;
    return this._font = yd.open(this, e, t, a), (i = this._fontFamilies[this._font.name]) && md(this._font, i) ? (this._font = i, this) : (r && (this._fontFamilies[r] = this._font), this._font.name && !this._fontFamilies[this._font.name] && (this._fontFamilies[this._font.name] = this._font), !r && (!this._font.name || this._fontFamilies[this._font.name] !== this._font) && (this._fontFamilies[this._font.id] = this._font), this);
  },
  fontSize(e) {
    return this._fontSize = this.sizeToPoint(e), this;
  },
  currentLineHeight(e) {
    return this._font.lineHeight(this._fontSize, e);
  },
  registerFont(e, t, n) {
    return this._registeredFonts[e] = {
      src: t,
      family: n
    }, this;
  },
  sizeToPoint(e, t = 0, n = this.page, r = void 0) {
    if (r || (r = this._fontSize), typeof t != "number" && (t = this.sizeToPoint(t)), e === void 0) return t;
    if (typeof e == "number") return e;
    if (typeof e == "boolean") return Number(e);
    const i = String(e).match(/((\d+)?(\.\d+)?)(em|in|px|cm|mm|pc|ex|ch|rem|vw|vh|vmin|vmax|%|pt)?/);
    if (!i) throw new Error(`Unsupported size '${e}'`);
    let a;
    switch (i[4]) {
      case "em":
        a = this._fontSize;
        break;
      case "in":
        a = wr;
        break;
      case "px":
        a = uh * wr;
        break;
      case "cm":
        a = ff * wr;
        break;
      case "mm":
        a = ch * ff * wr;
        break;
      case "pc":
        a = hh;
        break;
      case "ex":
        a = this.currentLineHeight();
        break;
      case "ch":
        a = this.widthOfString("0");
        break;
      case "rem":
        a = this._remSize;
        break;
      case "vw":
        a = n.width / 100;
        break;
      case "vh":
        a = n.height / 100;
        break;
      case "vmin":
        a = Math.min(n.width, n.height) / 100;
        break;
      case "vmax":
        a = Math.max(n.width, n.height) / 100;
        break;
      case "%":
        a = r / 100;
        break;
      case "pt":
      default:
        a = 1;
    }
    return a * Number(i[1]);
  }
};
const bf = "­", ta = "-";
class Pr {
  constructor(t, n) {
    this._listeners = /* @__PURE__ */ Object.create(null), this.document = t, this.horizontalScaling = n.horizontalScaling || 100, this.indent = (n.indent || 0) * this.horizontalScaling / 100, this.indentAllLines = n.indentAllLines || !1, this.characterSpacing = (n.characterSpacing || 0) * this.horizontalScaling / 100, this.wordSpacing = (n.wordSpacing === 0) * this.horizontalScaling / 100, this.columns = n.columns || 1, this.columnGap = (n.columnGap != null ? n.columnGap : 18) * this.horizontalScaling / 100, this.lineWidth = (n.width * this.horizontalScaling / 100 - this.columnGap * (this.columns - 1)) / this.columns, this.spaceLeft = this.lineWidth, this.startX = this.document.x, this.startY = this.document.y, this.column = 1, this.ellipsis = n.ellipsis, this.continuedX = 0, this.features = n.features, n.height != null ? (this.height = n.height, this.maxY = lr(this.startY + n.height)) : this.maxY = lr(this.document.page.maxY()), this.on("firstLine", (r) => {
      const i = this.continuedX || this.indent;
      this.document.x += i, this.lineWidth -= i, !r.indentAllLines && this.once("line", () => {
        this.document.x -= i, this.lineWidth += i, r.continued && !this.continuedX && (this.continuedX = this.indent), r.continued || (this.continuedX = 0);
      });
    }), this.on("lastLine", (r) => {
      const {
        align: i
      } = r;
      i === "justify" && (r.align = "left"), this.lastLine = !0, this.once("line", () => (this.document.y += r.paragraphGap || 0, r.align = i, this.lastLine = !1));
    });
  }
  on(t, n) {
    (this._listeners[t] || (this._listeners[t] = [])).push(n);
  }
  once(t, n) {
    const r = (...i) => {
      const a = this._listeners[t];
      a.splice(a.indexOf(r), 1), n(...i);
    };
    this.on(t, r);
  }
  emit(t, ...n) {
    const r = this._listeners[t];
    if (r)
      for (const i of r.slice()) i(...n);
  }
  wordWidth(t) {
    return lr(this.document.widthOfString(t, this) + this.characterSpacing + this.wordSpacing);
  }
  canFit(t, n) {
    return t[t.length - 1] != bf ? n <= this.spaceLeft : n + this.wordWidth(ta) <= this.spaceLeft;
  }
  eachWord(t, n) {
    let r;
    const i = new Ul(t);
    let a = null;
    const o = /* @__PURE__ */ Object.create(null);
    for (; r = i.nextBreak(); ) {
      var s;
      let p = t.slice(a?.position || 0, r.position), d = o[p] != null ? o[p] : o[p] = this.wordWidth(p);
      if (d > this.lineWidth + this.continuedX) {
        let b = a;
        const L = {};
        for (; p.length; ) {
          var f, h;
          d > this.spaceLeft ? (f = Math.ceil(this.spaceLeft / (d / p.length)), d = this.wordWidth(p.slice(0, f)), h = d <= this.spaceLeft && f < p.length) : f = p.length;
          let P = d > this.spaceLeft && f > 0;
          for (; P || h; )
            P ? (d = this.wordWidth(p.slice(0, --f)), P = d > this.spaceLeft && f > 0) : (d = this.wordWidth(p.slice(0, ++f)), P = d > this.spaceLeft && f > 0, h = d <= this.spaceLeft && f < p.length);
          if (f === 0 && this.spaceLeft === this.lineWidth && (f = 1), L.required = r.required || f < p.length, s = n(p.slice(0, f), d, L, b), b = {
            required: !1
          }, p = p.slice(f), d = this.wordWidth(p), s === !1)
            break;
        }
      } else
        s = n(p, d, r, a);
      if (s === !1)
        break;
      a = r;
    }
  }
  wrap(t, n) {
    const {
      document: r
    } = this;
    this.horizontalScaling = n.horizontalScaling || 100, n.indent != null && (this.indent = n.indent * this.horizontalScaling / 100), n.characterSpacing != null && (this.characterSpacing = n.characterSpacing * this.horizontalScaling / 100), n.wordSpacing != null && (this.wordSpacing = n.wordSpacing * this.horizontalScaling / 100), n.ellipsis != null && (this.ellipsis = n.ellipsis);
    const i = r.y + r.currentLineHeight(!0);
    (r.y > this.maxY || i > this.maxY) && this.nextSection();
    let a = "", o = 0, s = 0, f = 0, h = r.y;
    const p = () => (n.textWidth = o + this.wordSpacing * (s - 1), n.wordCount = s, n.lineWidth = this.lineWidth, h = r.y, this.emit("line", a, n, this), f++);
    this.emit("sectionStart", n, this), this.eachWord(t, (d, b, L, P) => {
      if ((P == null || P.required) && (this.emit("firstLine", n, this), this.spaceLeft = this.lineWidth), this.canFit(d, b) && (a += d, o += b, s++), L.required || !this.canFit(d, b)) {
        const q = r.currentLineHeight(!0);
        if (this.height != null && this.ellipsis && lr(r.y + q * 2) > this.maxY && this.column >= this.columns) {
          for (this.ellipsis === !0 && (this.ellipsis = "…"), a = a.replace(/\s+$/, ""), o = this.wordWidth(a + this.ellipsis); a && o > this.lineWidth; )
            a = a.slice(0, -1).replace(/\s+$/, ""), o = this.wordWidth(a + this.ellipsis);
          o <= this.lineWidth && (a = a + this.ellipsis), o = this.wordWidth(a);
        }
        if (L.required && (b > this.spaceLeft && (p(), a = d, o = b, s = 1), this.emit("lastLine", n, this)), a[a.length - 1] == bf && (a = a.slice(0, -1) + ta, this.spaceLeft -= this.wordWidth(ta)), p(), lr(r.y + q) > this.maxY) {
          if (this.emit("sectionEnd", n, this), !this.nextSection())
            return s = 0, a = "", !1;
          this.emit("sectionStart", n, this);
        }
        return L.required ? (this.spaceLeft = this.lineWidth, a = "", o = 0, s = 0) : (this.spaceLeft = this.lineWidth - b, a = d, o = b, s = 1);
      } else
        return this.spaceLeft -= b;
    }), s > 0 && (this.emit("lastLine", n, this), p()), this.emit("sectionEnd", n, this), n.continued === !0 ? (f > 1 && (this.continuedX = 0), this.continuedX += n.textWidth || 0, r.y = h) : r.x = this.startX;
  }
  nextSection(t) {
    if (++this.column > this.columns) {
      if (this.height != null)
        return !1;
      if (this.document.continueOnNewPage(), this.column = 1, this.startY = this.document.page.margins.top, this.maxY = this.document.page.maxY(), this.indentAllLines) {
        const n = this.continuedX || this.indent;
        this.document.x += n, this.lineWidth -= n;
      } else
        this.document.x = this.startX;
      this.document._fillColor && this.document.fillColor(...this.document._fillColor), this.emit("pageBreak", t, this);
    } else
      this.document.x += this.lineWidth + this.columnGap, this.document.y = this.startY, this.emit("columnBreak", t, this);
    return !0;
  }
}
const {
  number: Et
} = st;
function wd(e, t) {
  if (t === "numbered")
    return `${e}.`;
  var n = String.fromCharCode((e - 1) % 26 + 65), r = Math.floor((e - 1) / 26 + 1), i = Array(r + 1).join(n);
  return `${i}.`;
}
var vd = {
  initText() {
    this._line = this._line.bind(this), this.x = 0, this.y = 0, this._lineGap = 0;
  },
  lineGap(e) {
    return this._lineGap = e, this;
  },
  moveDown(e) {
    return e == null && (e = 1), this.y += this.currentLineHeight(!0) * e + this._lineGap, this;
  },
  moveUp(e) {
    return e == null && (e = 1), this.y -= this.currentLineHeight(!0) * e + this._lineGap, this;
  },
  _text(e, t, n, r, i) {
    r = this._initOptions(t, n, r), e = e == null ? "" : `${e}`, r.wordSpacing && (e = e.replace(/\s{2,}/g, " "));
    const a = () => {
      r.structParent && r.structParent.add(this.struct(r.structType || "P", [this.markStructureContent(r.structType || "P")]));
    };
    if (r.rotation !== 0 && (this.save(), this.rotate(-r.rotation, {
      origin: [this.x, this.y]
    })), r.width) {
      let o = this._wrapper;
      o || (o = new Pr(this, r), o.on("line", i), o.on("firstLine", a)), this._wrapper = r.continued ? o : null, this._textOptions = r.continued ? r : null, o.wrap(e, r);
    } else
      for (let o of e.split(`
`))
        a(), i(o, r);
    return r.rotation !== 0 && this.restore(), this;
  },
  text(e, t, n, r) {
    return this._text(e, t, n, r, this._line);
  },
  widthOfString(e, t = {}) {
    const n = t.horizontalScaling || 100;
    return (this._font.widthOfString(e, this._fontSize, t.features) + (t.characterSpacing || 0) * (e.length - 1)) * n / 100;
  },
  boundsOfString(e, t, n, r) {
    r = this._initOptions(t, n, r), {
      x: t,
      y: n
    } = this;
    const i = r.lineGap ?? this._lineGap ?? 0, a = this.currentLineHeight(!0) + i;
    let o = 0;
    if (e = String(e ?? ""), r.wordSpacing && (e = e.replace(/\s{2,}/g, " ")), r.width) {
      let N = new Pr(this, r);
      N.on("line", (S, $) => {
        if (this.y += a, S = S.replace(/\n/g, ""), S.length) {
          let H = $.wordSpacing ?? 0;
          const ie = $.characterSpacing ?? 0;
          if ($.width && $.align === "justify") {
            const be = S.trim().split(/\s+/), l = this.widthOfString(S.replace(/\s+/g, ""), $), _ = this.widthOfString(" ") + ie;
            H = Math.max(0, ($.lineWidth - l) / Math.max(1, be.length - 1) - _);
          }
          o = Math.max(o, $.textWidth + H * ($.wordCount - 1) + ie * (S.length - 1));
        }
      }), N.wrap(e, r);
    } else
      for (let N of e.split(`
`)) {
        const S = this.widthOfString(N, r);
        this.y += a, o = Math.max(o, S);
      }
    let s = this.y - n;
    if (r.height && (s = Math.min(s, r.height)), this.x = t, this.y = n, r.rotation === 0)
      return {
        x: t,
        y: n,
        width: o,
        height: s
      };
    if (r.rotation === 90)
      return {
        x: t,
        y: n - o,
        width: s,
        height: o
      };
    if (r.rotation === 180)
      return {
        x: t - o,
        y: n - s,
        width: o,
        height: s
      };
    if (r.rotation === 270)
      return {
        x: t - s,
        y: n,
        width: s,
        height: o
      };
    const f = Wl(r.rotation), h = Hl(r.rotation), p = t, d = n, b = t + o * f, L = n - o * h, P = t + o * f + s * h, q = n - o * h + s * f, D = t + s * h, w = n + s * f, x = Math.min(p, b, P, D), y = Math.max(p, b, P, D), E = Math.min(d, L, q, w), F = Math.max(d, L, q, w);
    return {
      x,
      y: E,
      width: y - x,
      height: F - E
    };
  },
  heightOfString(e, t) {
    const {
      x: n,
      y: r
    } = this;
    t = this._initOptions(t), t.height = 1 / 0;
    const i = t.lineGap || this._lineGap || 0;
    this._text(e, this.x, this.y, t, () => {
      this.y += this.currentLineHeight(!0) + i;
    });
    const a = this.y - r;
    return this.x = n, this.y = r, a;
  },
  list(e, t, n, r) {
    r = this._initOptions(t, n, r);
    const i = r.listType || "bullet", a = Math.round(this._font.ascender / 1e3 * this._fontSize), o = a / 2, s = r.bulletRadius || a / 3, f = r.textIndent || (i === "bullet" ? s * 5 : a * 2), h = r.bulletIndent || (i === "bullet" ? s * 8 : a * 2);
    let p = 1;
    const d = [], b = [], L = [];
    var P = function(D) {
      let w = 1;
      for (let x = 0; x < D.length; x++) {
        const y = D[x];
        Array.isArray(y) ? (p++, P(y), p--) : (d.push(y), b.push(p), i !== "bullet" && L.push(w++));
      }
    };
    P(e);
    const q = function(D, w) {
      const x = new Pr(this, r);
      x.on("line", this._line), p = 1, x.once("firstLine", () => {
        let y, E, F, N;
        r.structParent && (r.structTypes ? [E, F, N] = r.structTypes : [E, F, N] = ["LI", "Lbl", "LBody"]), E ? (y = this.struct(E), r.structParent.add(y)) : r.structParent && (y = r.structParent);
        let S;
        if ((S = b[w++]) !== p) {
          const H = h * (S - p);
          this.x += H, x.lineWidth -= H, p = S;
        }
        switch (y && (F || N) && y.add(this.struct(F || N, [this.markStructureContent(F || N)])), i) {
          case "bullet":
            this.circle(this.x - f + s, this.y + o, s), this.fill();
            break;
          case "numbered":
          case "lettered":
            var $ = wd(L[w - 1], i);
            this._fragment($, this.x - f, this.y, r);
            break;
        }
        y && F && N && y.add(this.struct(N, [this.markStructureContent(N)])), y && y !== r.structParent && y.end();
      }), x.on("sectionStart", () => {
        const y = f + h * (p - 1);
        this.x += y, x.lineWidth -= y;
      }), x.on("sectionEnd", () => {
        const y = f + h * (p - 1);
        this.x -= y, x.lineWidth += y;
      }), x.wrap(D, r);
    };
    for (let D = 0; D < d.length; D++)
      q.call(this, d[D], D);
    return this;
  },
  _initOptions(e = {}, t, n = {}) {
    e && typeof e == "object" && (n = e, e = null);
    const r = Object.assign({}, n);
    if (this._textOptions)
      for (let i in this._textOptions) {
        const a = this._textOptions[i];
        i !== "continued" && r[i] === void 0 && (r[i] = a);
      }
    return e != null && (this.x = e), t != null && (this.y = t), r.lineBreak !== !1 && (r.width == null && (r.width = this.page.width - this.x - this.page.margins.right), r.width = Math.max(r.width, 0)), r.columns || (r.columns = 0), r.columnGap == null && (r.columnGap = 18), r.rotation = Number(r.rotation ?? 0) % 360, r.rotation < 0 && (r.rotation += 360), r;
  },
  _line(e, t = {}, n) {
    if (this._fragment(e, this.x, this.y, t), n) {
      const r = t.lineGap || this._lineGap || 0;
      this.y += this.currentLineHeight(!0) + r;
    } else
      this.x += this.widthOfString(e, t);
  },
  _fragment(e, t, n, r) {
    let i, a, o, s, f, h;
    if (e = `${e}`.replace(/\n/g, ""), e.length === 0)
      return;
    const p = r.align || "left";
    let d = r.wordSpacing || 0;
    const b = r.characterSpacing || 0, L = r.horizontalScaling || 100;
    if (r.width)
      switch (p) {
        case "right":
          f = this.widthOfString(e.replace(/\s+$/, ""), r), t += r.lineWidth - f;
          break;
        case "center":
          t += r.lineWidth / 2 - r.textWidth / 2;
          break;
        case "justify":
          h = e.trim().split(/\s+/), f = this.widthOfString(e.replace(/\s+/g, ""), r);
          var P = this.widthOfString(" ") + b;
          d = Math.max(0, (r.lineWidth - f) / Math.max(1, h.length - 1) - P);
          break;
      }
    if (typeof r.baseline == "number")
      i = -r.baseline;
    else {
      switch (r.baseline) {
        case "svg-middle":
          i = 0.5 * this._font.xHeight;
          break;
        case "middle":
        case "svg-central":
          i = 0.5 * (this._font.descender + this._font.ascender);
          break;
        case "bottom":
        case "ideographic":
          i = this._font.descender;
          break;
        case "alphabetic":
          i = 0;
          break;
        case "mathematical":
          i = 0.5 * this._font.ascender;
          break;
        case "hanging":
          i = 0.8 * this._font.ascender;
          break;
        case "top":
          i = this._font.ascender;
          break;
        default:
          i = this._font.ascender;
      }
      i = i / 1e3 * this._fontSize;
    }
    const q = r.textWidth + d * (r.wordCount - 1) + b * (e.length - 1);
    if (r.link != null) {
      const S = {};
      this._currentStructureElement && this._currentStructureElement.dictionary.data.S === "Link" && (S.structParent = this._currentStructureElement), this.link(t, n, q, this.currentLineHeight(), r.link, S);
    }
    if (r.goTo != null && this.goTo(t, n, q, this.currentLineHeight(), r.goTo), r.destination != null && this.addNamedDestination(r.destination, "XYZ", t, n, null), r.underline) {
      this.save(), r.stroke || this.strokeColor(...this._fillColor || []);
      const S = this._fontSize < 10 ? 0.5 : Math.floor(this._fontSize / 10);
      this.lineWidth(S);
      let $ = n + this.currentLineHeight() - S;
      this.moveTo(t, $), this.lineTo(t + q, $), this.stroke(), this.restore();
    }
    if (r.strike) {
      this.save(), r.stroke || this.strokeColor(...this._fillColor || []);
      const S = this._fontSize < 10 ? 0.5 : Math.floor(this._fontSize / 10);
      this.lineWidth(S);
      let $ = n + this.currentLineHeight() / 2;
      this.moveTo(t, $), this.lineTo(t + q, $), this.stroke(), this.restore();
    }
    if (this.save(), r.oblique) {
      let S;
      typeof r.oblique == "number" ? S = -Math.tan(r.oblique * Math.PI / 180) : S = -0.25, this.transform(1, 0, 0, 1, t, n), this.transform(1, 0, S, 1, -S * i, 0), this.transform(1, 0, 0, 1, -t, -n);
    }
    this.transform(1, 0, 0, -1, 0, this.page.height), n = this.page.height - n - i, this.page.fonts[this._font.id] == null && (this.page.fonts[this._font.id] = this._font.ref()), this.addContent("BT"), this.addContent(`1 0 0 1 ${Et(t)} ${Et(n)} Tm`), this.addContent(`/${this._font.id} ${Et(this._fontSize)} Tf`);
    const D = r.fill && r.stroke ? 2 : r.stroke ? 1 : 0;
    if (D && this.addContent(`${D} Tr`), b && this.addContent(`${Et(b)} Tc`), L !== 100 && this.addContent(`${L} Tz`), d) {
      h = e.trim().split(/\s+/), d += this.widthOfString(" ") + b, d *= 1e3 / this._fontSize, a = [], s = [];
      for (let S of h) {
        const [$, H] = this._font.encode(S, r.features);
        a = a.concat($), s = s.concat(H);
        const ie = {}, be = s[s.length - 1];
        for (let l in be) {
          const _ = be[l];
          ie[l] = _;
        }
        ie.xAdvance += d, s[s.length - 1] = ie;
      }
    } else
      [a, s] = this._font.encode(e, r.features);
    const w = this._fontSize / 1e3, x = [];
    let y = 0, E = !1;
    const F = (S) => {
      if (y < S) {
        const $ = a.slice(y, S).join(""), H = s[S - 1].xAdvance - s[S - 1].advanceWidth;
        x.push(`<${$}> ${Et(-H)}`);
      }
      y = S;
    }, N = (S) => {
      F(S), x.length > 0 && (this.addContent(`[${x.join(" ")}] TJ`), x.length = 0);
    };
    for (o = 0; o < s.length; o++) {
      const S = s[o];
      S.xOffset || S.yOffset ? (N(o), this.addContent(`1 0 0 1 ${Et(t + S.xOffset * w)} ${Et(n + S.yOffset * w)} Tm`), N(o + 1), E = !0) : (E && (this.addContent(`1 0 0 1 ${Et(t)} ${Et(n)} Tm`), E = !1), S.xAdvance - S.advanceWidth !== 0 && F(o + 1)), t += S.xAdvance * w;
    }
    N(o), this.addContent("ET"), this.restore();
  }
};
const wf = (e) => {
  let n = "";
  for (let r = 0; r < e.length; r += 32768) {
    const i = Math.min(r + 32768, e.length);
    n += String.fromCharCode.apply(null, e.subarray(r, i));
  }
  return n;
}, ra = (e, t = 0) => (e[t] << 8 | e[t + 1]) >>> 0, _d = (e, t = 0) => (e[t + 1] << 8 | e[t]) >>> 0, Sd = (e, t = 0) => e[t] * 16777216 + (e[t + 1] << 16 | e[t + 2] << 8 | e[t + 3]) >>> 0, Ed = (e, t = 0) => (e[t] | e[t + 1] << 8 | e[t + 2] << 16) + e[t + 3] * 16777216 >>> 0, Ad = (e) => {
  if (!e || e.length < 20) return null;
  let t = 2;
  for (; t < e.length - 4; ) {
    for (; t < e.length && e[t] !== 255; ) t++;
    if (t >= e.length - 4) return null;
    const n = ra(e, t);
    if (t += 2, n === 65498) return null;
    if (n >= 65488 && n <= 65497 || n === 65281) continue;
    if (t + 2 > e.length) return null;
    const r = ra(e, t);
    if (n === 65505 && t + 8 <= e.length && wf(e.subarray(t + 2, t + 8)) === "Exif\0\0") {
      const a = t + 8;
      if (a + 8 > e.length) return null;
      const o = wf(e.subarray(a, a + 2)), s = o === "II";
      if (!s && o !== "MM") return null;
      const f = s ? (b) => _d(e, b) : (b) => ra(e, b), h = s ? (b) => Ed(e, b) : (b) => Sd(e, b);
      if (f(a + 2) !== 42) return null;
      const p = a + h(a + 4);
      if (p + 2 > e.length) return null;
      const d = f(p);
      for (let b = 0; b < d; b++) {
        const L = p + 2 + b * 12;
        if (L + 12 > e.length) return null;
        if (f(L) === 274) {
          const P = f(L + 8);
          return P >= 1 && P <= 8 ? P : null;
        }
      }
      return null;
    }
    t += r;
  }
  return null;
}, vf = [65472, 65473, 65474, 65475, 65477, 65478, 65479, 65480, 65481, 65482, 65483, 65484, 65485, 65486, 65487], Pd = {
  1: "DeviceGray",
  3: "DeviceRGB",
  4: "DeviceCMYK"
};
class Td {
  constructor(t, n) {
    let r;
    if (this.data = t, this.label = n, this.data.readUInt16BE(0) !== 65496)
      throw "SOI not found in JPEG";
    this.orientation = Ad(this.data) || 1;
    let i = 2;
    for (; i < this.data.length; ) {
      for (; i < this.data.length && this.data[i] !== 255; ) i++;
      if (i >= this.data.length || (r = this.data.readUInt16BE(i), i += 2, vf.includes(r)))
        break;
      i += this.data.readUInt16BE(i);
    }
    if (!vf.includes(r))
      throw "Invalid JPEG.";
    i += 2, this.bits = this.data[i++], this.height = this.data.readUInt16BE(i), i += 2, this.width = this.data.readUInt16BE(i), i += 2;
    const a = this.data[i + 1];
    this.colorSpace = Pd[a], this.obj = null;
  }
  embed(t) {
    if (!this.obj)
      return this.obj = t.ref({
        Type: "XObject",
        Subtype: "Image",
        BitsPerComponent: this.bits,
        Width: this.width,
        Height: this.height,
        ColorSpace: this.colorSpace,
        Filter: "DCTDecode"
      }), this.colorSpace === "DeviceCMYK" && (this.obj.data.Decode = [1, 0, 1, 0, 1, 0, 1, 0]), this.obj.end(this.data), this.data = null;
  }
}
class Rd {
  constructor(t, n) {
    this.label = n, this.image = new oh(t), this.width = this.image.width, this.height = this.image.height, this.imgData = this.image.imgData, this.obj = null;
  }
  embed(t) {
    if (this.document = t, this.obj)
      return;
    const {
      image: n,
      height: r,
      width: i
    } = this, a = n.hasAlphaChannel, o = n.interlaceMethod === 1, s = this.obj = t.ref({
      Type: "XObject",
      Subtype: "Image",
      BitsPerComponent: a ? 8 : n.bits,
      Width: i,
      Height: r,
      Filter: "FlateDecode"
    });
    if (!a) {
      const f = t.ref({
        Predictor: o ? 1 : 15,
        Colors: n.colors,
        BitsPerComponent: n.bits,
        Columns: i
      });
      s.data.DecodeParms = f, f.end();
    }
    if (n.palette.length === 0)
      s.data.ColorSpace = n.colorSpace;
    else {
      const f = t.ref();
      f.end($e.from(n.palette)), s.data.ColorSpace = ["Indexed", "DeviceRGB", n.palette.length / 3 - 1, f];
    }
    if (n.transparency.grayscale != null) {
      const f = n.transparency.grayscale;
      s.data.Mask = [f, f];
    } else if (n.transparency.rgb) {
      const {
        rgb: f
      } = n.transparency, h = [];
      for (let p of f)
        h.push(p, p);
      s.data.Mask = h;
    } else {
      if (n.transparency.indexed)
        return this.loadIndexedAlphaChannel();
      if (a)
        return this.splitAlphaChannel();
    }
    if (o)
      return this.decodeData();
    this.finalize();
  }
  finalize() {
    if (this.alphaChannel) {
      const t = this.document.ref({
        Type: "XObject",
        Subtype: "Image",
        Height: this.height,
        Width: this.width,
        BitsPerComponent: 8,
        Filter: "FlateDecode",
        ColorSpace: "DeviceGray",
        Decode: [0, 1]
      });
      t.end(this.alphaChannel), this.obj.data.SMask = t;
    }
    return this.obj.end(this.imgData), this.image = null, this.imgData = null;
  }
  splitAlphaChannel() {
    return this.image.decodePixels((t) => {
      let n, r;
      const i = this.image.colors, a = this.width * this.height, o = $e.alloc(a * i), s = $e.alloc(a);
      let f = r = n = 0;
      const h = t.length, p = this.image.bits === 16 ? 1 : 0;
      for (; f < h; ) {
        for (let d = 0; d < i; d++)
          o[r++] = t[f++], f += p;
        s[n++] = t[f++], f += p;
      }
      return this.imgData = Ut.deflateSync(o), this.alphaChannel = Ut.deflateSync(s), this.finalize();
    });
  }
  loadIndexedAlphaChannel() {
    const t = this.image.transparency.indexed, n = this.image.interlaceMethod === 1;
    return this.image.decodePixels((r) => {
      const i = $e.alloc(this.width * this.height);
      let a = 0;
      for (let o = 0, s = r.length; o < s; o++)
        i[a++] = t[r[o]];
      return n && (this.imgData = Ut.deflateSync($e.from(r))), this.alphaChannel = Ut.deflateSync(i), this.finalize();
    });
  }
  decodeData() {
    this.image.decodePixels((t) => {
      this.imgData = Ut.deflateSync(t), this.finalize();
    });
  }
}
class Cd {
  static open(t, n) {
    let r;
    if ($e.isBuffer(t))
      r = t;
    else if (t instanceof ArrayBuffer)
      r = $e.from(new Uint8Array(t));
    else {
      const i = /^data:.+?;base64,(.*)$/.exec(t);
      if (i)
        r = $e.from(i[1], "base64");
      else if (r = nt.readFileSync(t), !r)
        return;
    }
    if (r[0] === 255 && r[1] === 216)
      return new Td(r, n);
    if (r[0] === 137 && r[1] === 80 && r[2] === 78 && r[3] === 71)
      return new Rd(r, n);
    throw new Error("Unknown image format.");
  }
}
var Od = {
  initImages() {
    this._imageRegistry = {}, this._imageCount = 0;
  },
  image(e, t, n, r = {}) {
    let i, a, o, s, f, h, p, d, b;
    typeof t == "object" && (r = t, t = null);
    const L = r.ignoreOrientation || r.ignoreOrientation !== !1 && this.options.ignoreOrientation, P = typeof n != "number";
    t = (h = t ?? r.x) != null ? h : this.x, n = (p = n ?? r.y) != null ? p : this.y, typeof e == "string" && (s = this._imageRegistry[e]), s || (e.width && e.height ? s = e : s = this.openImage(e)), s.obj || s.embed(this), this.page.xobjects[s.label] == null && (this.page.xobjects[s.label] = s.obj);
    let {
      width: q,
      height: D
    } = s;
    !L && s.orientation > 4 && ([q, D] = [D, q]);
    let w = r.width || q, x = r.height || D;
    if (r.width && !r.height) {
      const $ = w / q;
      w = q * $, x = D * $;
    } else if (r.height && !r.width) {
      const $ = x / D;
      w = q * $, x = D * $;
    } else r.scale ? (w = q * r.scale, x = D * r.scale) : r.fit ? ([o, i] = r.fit, a = o / i, f = q / D, f > a ? (w = o, x = o / f) : (x = i, w = i * f)) : r.cover && ([o, i] = r.cover, a = o / i, f = q / D, f > a ? (x = i, w = i * f) : (w = o, x = o / f));
    (r.fit || r.cover) && (r.align === "center" ? t = t + o / 2 - w / 2 : r.align === "right" && (t = t + o - w), r.valign === "center" ? n = n + i / 2 - x / 2 : r.valign === "bottom" && (n = n + i - x));
    let y = 0, E = t, F = n, N = x, S = w;
    if (L)
      N = -x, F += x;
    else
      switch (s.orientation) {
        default:
        case 1:
          N = -x, F += x;
          break;
        case 2:
          S = -w, N = -x, E += w, F += x;
          break;
        case 3:
          d = t, b = n, N = -x, E -= w, y = 180;
          break;
        case 4:
          break;
        case 5:
          d = t, b = n, S = x, N = w, F -= N, y = 90;
          break;
        case 6:
          d = t, b = n, S = x, N = -w, y = 90;
          break;
        case 7:
          d = t, b = n, N = -w, S = -x, E += x, y = 90;
          break;
        case 8:
          d = t, b = n, S = x, N = -w, E -= x, F += w, y = -90;
          break;
      }
    return r.link != null && this.link(t, n, w, x, r.link), r.goTo != null && this.goTo(t, n, w, x, r.goTo), r.destination != null && this.addNamedDestination(r.destination, "XYZ", t, n, null), P && (this.y += x), this.save(), r.opacity != null && this._doOpacity(r.opacity, null), y && this.rotate(y, {
      origin: [d, b]
    }), this.transform(S, 0, 0, N, E, F), this.addContent(`/${s.label} Do`), this.restore(), this;
  },
  openImage(e) {
    let t;
    return typeof e == "string" && (t = this._imageRegistry[e]), t || (t = Cd.open(e, `I${++this._imageCount}`), typeof e == "string" && (this._imageRegistry[e] = t)), t;
  }
};
class Tr {
  constructor(t) {
    this.annotationRef = t;
  }
}
var Fd = {
  annotate(e, t, n, r, i) {
    i.Type = "Annot", i.Rect = this._convertRect(e, t, n, r), i.Border = [0, 0, 0], i.Subtype === "Link" && typeof i.F > "u" && (i.F = 4), i.Subtype !== "Link" && i.C == null && (i.C = this._normalizeColor(i.color || [0, 0, 0])), delete i.color, typeof i.Dest == "string" && (i.Dest = new String(i.Dest));
    const a = i.structParent;
    delete i.structParent;
    for (let s in i) {
      const f = i[s];
      i[s[0].toUpperCase() + s.slice(1)] = f;
    }
    const o = this.ref(i);
    if (this.page.annotations.push(o), a && typeof a.add == "function") {
      const s = new Tr(o);
      a.add(s);
    }
    return o.end(), this;
  },
  note(e, t, n, r, i, a = {}) {
    return a.Subtype = "Text", a.Contents = new String(i), a.Name == null && (a.Name = "Comment"), a.color == null && (a.color = [243, 223, 92]), this.annotate(e, t, n, r, a);
  },
  goTo(e, t, n, r, i, a = {}) {
    return a.Subtype = "Link", a.A = this.ref({
      S: "GoTo",
      D: new String(i)
    }), a.A.end(), this.annotate(e, t, n, r, a);
  },
  link(e, t, n, r, i, a = {}) {
    if (a.Subtype = "Link", typeof i == "number") {
      const o = this._root.data.Pages.data;
      if (i >= 0 && i < o.Kids.length)
        a.A = this.ref({
          S: "GoTo",
          D: [o.Kids[i], "XYZ", null, null, null]
        }), a.A.end();
      else
        throw new Error(`The document has no page ${i}`);
    } else
      a.A = this.ref({
        S: "URI",
        URI: new String(i)
      }), a.A.end();
    return a.structParent && !a.Contents && (a.Contents = new String("")), this.annotate(e, t, n, r, a);
  },
  _markup(e, t, n, r, i = {}) {
    const [a, o, s, f] = this._convertRect(e, t, n, r);
    return i.QuadPoints = [a, f, s, f, a, o, s, o], i.Contents = new String(), this.annotate(e, t, n, r, i);
  },
  highlight(e, t, n, r, i = {}) {
    return i.Subtype = "Highlight", i.color == null && (i.color = [241, 238, 148]), this._markup(e, t, n, r, i);
  },
  underline(e, t, n, r, i = {}) {
    return i.Subtype = "Underline", this._markup(e, t, n, r, i);
  },
  strike(e, t, n, r, i = {}) {
    return i.Subtype = "StrikeOut", this._markup(e, t, n, r, i);
  },
  lineAnnotation(e, t, n, r, i = {}) {
    return i.Subtype = "Line", i.Contents = new String(), i.L = [e, this.page.height - t, n, this.page.height - r], this.annotate(e, t, n, r, i);
  },
  rectAnnotation(e, t, n, r, i = {}) {
    return i.Subtype = "Square", i.Contents = new String(), this.annotate(e, t, n, r, i);
  },
  ellipseAnnotation(e, t, n, r, i = {}) {
    return i.Subtype = "Circle", i.Contents = new String(), this.annotate(e, t, n, r, i);
  },
  textAnnotation(e, t, n, r, i, a = {}) {
    return a.Subtype = "FreeText", a.Contents = new String(i), a.DA = new String(), this.annotate(e, t, n, r, a);
  },
  fileAnnotation(e, t, n, r, i = {}, a = {}) {
    const o = this.file(i.src, Object.assign({
      hidden: !0
    }, i));
    return a.Subtype = "FileAttachment", a.FS = o, a.Contents ? a.Contents = new String(a.Contents) : o.data.Desc && (a.Contents = o.data.Desc), this.annotate(e, t, n, r, a);
  },
  _convertRect(e, t, n, r) {
    let i = t;
    t += r;
    let a = e + n;
    const [o, s, f, h, p, d] = this._ctm;
    return e = o * e + f * t + p, t = s * e + h * t + d, a = o * a + f * i + p, i = s * a + h * i + d, [e, t, a, i];
  }
};
const _f = {
  top: 0,
  left: 0,
  zoom: 0,
  fit: !0,
  pageNumber: null,
  expanded: !1
};
class Ma {
  constructor(t, n, r, i, a = _f) {
    if (this.document = t, this.options = a, this.outlineData = {}, i !== null) {
      const o = i.data.MediaBox[2], f = i.data.MediaBox[3] - (a.top || 0), h = o - (a.left || 0), p = a.zoom || 0;
      this.outlineData.Dest = a.fit ? [i, "Fit"] : [i, "XYZ", h, f, p];
    }
    n !== null && (this.outlineData.Parent = n), r !== null && (this.outlineData.Title = new String(r)), this.dictionary = this.document.ref(this.outlineData), this.children = [];
  }
  addItem(t, n = _f) {
    const r = this.document._root.data.Pages.data.Kids, i = n.pageNumber != null ? r[n.pageNumber] : this.document.page.dictionary, a = new Ma(this.document, this.dictionary, t, i, n);
    return this.children.push(a), a;
  }
  endOutline() {
    if (this.children.length > 0) {
      this.options.expanded && (this.outlineData.Count = this.children.length);
      const t = this.children[0], n = this.children[this.children.length - 1];
      this.outlineData.First = t.dictionary, this.outlineData.Last = n.dictionary;
      for (let r = 0, i = this.children.length; r < i; r++) {
        const a = this.children[r];
        r > 0 && (a.outlineData.Prev = this.children[r - 1].dictionary), r < this.children.length - 1 && (a.outlineData.Next = this.children[r + 1].dictionary), a.endOutline();
      }
    }
    return this.dictionary.end();
  }
}
var Id = {
  initOutline() {
    this.outline = new Ma(this, null, null, null);
  },
  endOutline() {
    if (this.outline.endOutline(), this.outline.children.length > 0)
      return this._root.data.Outlines = this.outline.dictionary, this._root.data.PageMode = this._root.data.PageMode || "UseOutlines";
  }
};
class Rr {
  constructor(t, n) {
    this.refs = [{
      pageRef: t,
      mcid: n
    }];
  }
  push(t) {
    t.refs.forEach((n) => this.refs.push(n));
  }
}
class Pt {
  constructor(t, n, r = {}, i = null) {
    this.document = t, this._attached = !1, this._ended = !1, this._flushed = !1, this.dictionary = t.ref({
      S: n
    });
    const a = this.dictionary.data;
    (Array.isArray(r) || this._isValidChild(r)) && (i = r, r = {}), r.title && (a.T = new String(r.title)), r.lang && (a.Lang = new String(r.lang)), r.alt && (a.Alt = new String(r.alt)), r.expanded && (a.E = new String(r.expanded)), r.actual && (a.ActualText = new String(r.actual));
    const o = Array.isArray(r.bbox) && r.bbox.length === 4, s = typeof r.placement == "string";
    if (o || s) {
      const f = {
        O: "Layout"
      };
      if (f.Placement = s ? r.placement : "Block", o) {
        const h = t.page.height;
        f.BBox = [r.bbox[0], h - r.bbox[3], r.bbox[2], h - r.bbox[1]];
      }
      a.A = f;
    }
    r.scope && (a.A = {
      ...a.A || {},
      O: "Table",
      Scope: r.scope
    }), this._children = [], i && (Array.isArray(i) || (i = [i]), i.forEach((f) => this.add(f)), this.end());
  }
  add(t) {
    if (this._ended)
      throw new Error("Cannot add child to already-ended structure element");
    if (!this._isValidChild(t))
      throw new Error("Invalid structure element child");
    return t instanceof Pt && (t.setParent(this.dictionary), this._attached && t.setAttached()), t instanceof Rr && this._addContentToParentTree(t), t instanceof Tr && this._addAnnotationToParentTree(t.annotationRef), typeof t == "function" && this._attached && (t = this._contentForClosure(t)), this._children.push(t), this;
  }
  _addContentToParentTree(t) {
    t.refs.forEach(({
      pageRef: n,
      mcid: r
    }) => {
      const i = this.document.getStructParentTree().get(n.data.StructParents);
      i[r] = this.dictionary;
    });
  }
  _addAnnotationToParentTree(t) {
    const n = this.document.createStructParentTreeNextKey();
    t.data.StructParent = n, this.document.getStructParentTree().add(n, this.dictionary);
  }
  setParent(t) {
    if (this.dictionary.data.P)
      throw new Error("Structure element added to more than one parent");
    this.dictionary.data.P = t, this._flush();
  }
  setAttached() {
    this._attached || (this._children.forEach((t, n) => {
      t instanceof Pt && t.setAttached(), typeof t == "function" && (this._children[n] = this._contentForClosure(t));
    }), this._attached = !0, this._flush());
  }
  end() {
    this._ended || (this._children.filter((t) => t instanceof Pt).forEach((t) => t.end()), this._ended = !0, this._flush());
  }
  _isValidChild(t) {
    return t instanceof Pt || t instanceof Rr || t instanceof Tr || typeof t == "function";
  }
  _contentForClosure(t) {
    const n = this.document.markStructureContent(this.dictionary.data.S), r = this.document._currentStructureElement;
    this.document._currentStructureElement = this;
    const i = this._ended;
    return this._ended = !1, t(), this._ended = i, this.document._currentStructureElement = r, this.document.endMarkedContent(), this._addContentToParentTree(n), n;
  }
  _isFlushable() {
    return !this.dictionary.data.P || !this._ended ? !1 : this._children.every((t) => typeof t == "function" ? !1 : t instanceof Pt ? t._isFlushable() : !0);
  }
  _flush() {
    this._flushed || !this._isFlushable() || (this.dictionary.data.K = [], this._children.forEach((t) => this._flushChild(t)), this.dictionary.end(), this._children = [], this.dictionary.data.K = null, this._flushed = !0);
  }
  _flushChild(t) {
    if (t instanceof Pt && this.dictionary.data.K.push(t.dictionary), t instanceof Rr && t.refs.forEach(({
      pageRef: n,
      mcid: r
    }) => {
      this.dictionary.data.Pg || (this.dictionary.data.Pg = n), this.dictionary.data.Pg === n ? this.dictionary.data.K.push(r) : this.dictionary.data.K.push({
        Type: "MCR",
        Pg: n,
        MCID: r
      });
    }), t instanceof Tr) {
      const n = this.document.page.dictionary, r = {
        Type: "OBJR",
        Obj: t.annotationRef,
        Pg: n
      };
      this.dictionary.data.K.push(r);
    }
  }
}
class kd extends Ia {
  _compareKeys(t, n) {
    return parseInt(t) - parseInt(n);
  }
  _keysName() {
    return "Nums";
  }
  _dataForKey(t) {
    return parseInt(t);
  }
}
var Bd = {
  initMarkings(e) {
    this.structChildren = [], e.tagged && (this.getMarkInfoDictionary().data.Marked = !0, this.getStructTreeRoot());
  },
  markContent(e, t = null) {
    if (e === "Artifact" || t && t.mcid) {
      let r = 0;
      for (this.page.markings.forEach((i) => {
        (r || i.structContent || i.tag === "Artifact") && r++;
      }); r--; )
        this.endMarkedContent();
    }
    if (!t)
      return this.page.markings.push({
        tag: e
      }), this.addContent(`/${e} BMC`), this;
    this.page.markings.push({
      tag: e,
      options: t
    });
    const n = {};
    return typeof t.mcid < "u" && (n.MCID = t.mcid), e === "Artifact" && (typeof t.type == "string" && (n.Type = t.type), Array.isArray(t.bbox) && (n.BBox = [t.bbox[0], this.page.height - t.bbox[3], t.bbox[2], this.page.height - t.bbox[1]]), Array.isArray(t.attached) && t.attached.every((r) => typeof r == "string") && (n.Attached = t.attached)), e === "Span" && (t.lang && (n.Lang = new String(t.lang)), t.alt && (n.Alt = new String(t.alt)), t.expanded && (n.E = new String(t.expanded)), t.actual && (n.ActualText = new String(t.actual))), this.addContent(`/${e} ${st.convert(n)} BDC`), this;
  },
  markStructureContent(e, t = {}) {
    const n = this.getStructParentTree().get(this.page.structParentTreeKey), r = n.length;
    n.push(null), this.markContent(e, {
      ...t,
      mcid: r
    });
    const i = new Rr(this.page.dictionary, r);
    return this.page.markings.slice(-1)[0].structContent = i, i;
  },
  endMarkedContent() {
    return this.page.markings.pop(), this.addContent("EMC"), this._textOptions && (delete this._textOptions.link, delete this._textOptions.goTo, delete this._textOptions.destination, delete this._textOptions.underline, delete this._textOptions.strike), this;
  },
  struct(e, t = {}, n = null) {
    return new Pt(this, e, t, n);
  },
  addStructure(e) {
    const t = this.getStructTreeRoot();
    return e.setParent(t), e.setAttached(), this.structChildren.push(e), t.data.K || (t.data.K = []), t.data.K.push(e.dictionary), this;
  },
  initPageMarkings(e) {
    e.forEach((t) => {
      if (t.structContent) {
        const n = t.structContent, r = this.markStructureContent(t.tag, t.options);
        n.push(r), this.page.markings.slice(-1)[0].structContent = n;
      } else
        this.markContent(t.tag, t.options);
    });
  },
  endPageMarkings(e) {
    const t = e.markings;
    return t.forEach(() => e.write("EMC")), e.markings = [], t;
  },
  getMarkInfoDictionary() {
    return this._root.data.MarkInfo || (this._root.data.MarkInfo = this.ref({})), this._root.data.MarkInfo;
  },
  hasMarkInfoDictionary() {
    return !!this._root.data.MarkInfo;
  },
  getStructTreeRoot() {
    return this._root.data.StructTreeRoot || (this._root.data.StructTreeRoot = this.ref({
      Type: "StructTreeRoot",
      ParentTree: new kd(),
      ParentTreeNextKey: 0
    })), this._root.data.StructTreeRoot;
  },
  getStructParentTree() {
    return this.getStructTreeRoot().data.ParentTree;
  },
  createStructParentTreeNextKey() {
    this.getMarkInfoDictionary();
    const e = this.getStructTreeRoot(), t = e.data.ParentTreeNextKey++;
    return e.data.ParentTree.add(t, []), t;
  },
  endMarkings() {
    const e = this._root.data.StructTreeRoot;
    e && (e.end(), this.structChildren.forEach((t) => t.end())), this._root.data.MarkInfo && this._root.data.MarkInfo.end();
  }
};
const Sf = {
  readOnly: 1,
  required: 2,
  noExport: 4,
  multiline: 4096,
  password: 8192,
  toggleToOffButton: 16384,
  radioButton: 32768,
  pushButton: 65536,
  combo: 131072,
  edit: 262144,
  sort: 524288,
  multiSelect: 2097152,
  noSpell: 4194304
}, Ef = {
  left: 0,
  center: 1,
  right: 2
}, Af = {
  value: "V",
  defaultValue: "DV"
}, Pf = {
  zip: "0",
  zipPlus4: "1",
  zip4: "1",
  phone: "2",
  ssn: "3"
}, Tf = {
  number: {
    nDec: 0,
    sepComma: !1,
    negStyle: "MinusBlack",
    currency: "",
    currencyPrepend: !0
  },
  percent: {
    nDec: 0,
    sepComma: !1
  }
};
var Md = {
  initForm() {
    if (!this._font)
      throw new Error("Must set a font before calling initForm method");
    this._acroform = {
      fonts: {},
      defaultFont: this._font.name
    }, this._acroform.fonts[this._font.id] = this._font.ref();
    let e = {
      Fields: [],
      NeedAppearances: !0,
      DA: new String(`/${this._font.id} 0 Tf 0 g`),
      DR: {
        Font: {}
      }
    };
    e.DR.Font[this._font.id] = this._font.ref();
    const t = this.ref(e);
    return this._root.data.AcroForm = t, this;
  },
  endAcroForm() {
    if (this._root.data.AcroForm) {
      if (!Object.keys(this._acroform.fonts).length && !this._acroform.defaultFont)
        throw new Error("No fonts specified for PDF form");
      let e = this._root.data.AcroForm.data.DR.Font;
      Object.keys(this._acroform.fonts).forEach((t) => {
        e[t] = this._acroform.fonts[t];
      }), this._root.data.AcroForm.data.Fields.forEach((t) => {
        this._endChild(t);
      }), this._root.data.AcroForm.end();
    }
    return this;
  },
  _endChild(e) {
    return Array.isArray(e.data.Kids) && (e.data.Kids.forEach((t) => {
      this._endChild(t);
    }), e.end()), this;
  },
  formField(e, t = {}) {
    let n = this._fieldDict(e, null, t), r = this.ref(n);
    return this._addToParent(r), r;
  },
  formAnnotation(e, t, n, r, i, a, o = {}) {
    let s = this._fieldDict(e, t, o);
    s.Subtype = "Widget", s.F === void 0 && (s.F = 4), this.annotate(n, r, i, a, s);
    let f = this.page.annotations[this.page.annotations.length - 1];
    return this._addToParent(f);
  },
  formText(e, t, n, r, i, a = {}) {
    return this.formAnnotation(e, "text", t, n, r, i, a);
  },
  formPushButton(e, t, n, r, i, a = {}) {
    return this.formAnnotation(e, "pushButton", t, n, r, i, a);
  },
  formCombo(e, t, n, r, i, a = {}) {
    return this.formAnnotation(e, "combo", t, n, r, i, a);
  },
  formList(e, t, n, r, i, a = {}) {
    return this.formAnnotation(e, "list", t, n, r, i, a);
  },
  formRadioButton(e, t, n, r, i, a = {}) {
    return this.formAnnotation(e, "radioButton", t, n, r, i, a);
  },
  formCheckbox(e, t, n, r, i, a = {}) {
    return this.formAnnotation(e, "checkbox", t, n, r, i, a);
  },
  _addToParent(e) {
    let t = e.data.Parent;
    return t ? (t.data.Kids || (t.data.Kids = []), t.data.Kids.push(e)) : this._root.data.AcroForm.data.Fields.push(e), this;
  },
  _fieldDict(e, t, n = {}) {
    if (!this._acroform)
      throw new Error("Call document.initForm() method before adding form elements to document");
    let r = Object.assign({}, n);
    return t !== null && (r = this._resolveType(t, n)), r = this._resolveFlags(r), r = this._resolveJustify(r), r = this._resolveFont(r), r = this._resolveStrings(r), r = this._resolveColors(r), r = this._resolveFormat(r), r.T = new String(e), r.parent && (r.Parent = r.parent, delete r.parent), r;
  },
  _resolveType(e, t) {
    if (e === "text")
      t.FT = "Tx";
    else if (e === "pushButton")
      t.FT = "Btn", t.pushButton = !0;
    else if (e === "radioButton")
      t.FT = "Btn", t.radioButton = !0;
    else if (e === "checkbox")
      t.FT = "Btn";
    else if (e === "combo")
      t.FT = "Ch", t.combo = !0;
    else if (e === "list")
      t.FT = "Ch";
    else
      throw new Error(`Invalid form annotation type '${e}'`);
    return t;
  },
  _resolveFormat(e) {
    const t = e.format;
    if (t && t.type) {
      let n, r, i = "";
      if (Pf[t.type] !== void 0)
        n = "AFSpecial_Keystroke", r = "AFSpecial_Format", i = Pf[t.type];
      else {
        let a = t.type.charAt(0).toUpperCase() + t.type.slice(1);
        if (n = `AF${a}_Keystroke`, r = `AF${a}_Format`, t.type === "date")
          n += "Ex", i = String(t.param);
        else if (t.type === "time")
          i = String(t.param);
        else if (t.type === "number") {
          let o = Object.assign({}, Tf.number, t);
          i = String([String(o.nDec), o.sepComma ? "0" : "1", '"' + o.negStyle + '"', "null", '"' + o.currency + '"', String(o.currencyPrepend)].join(","));
        } else if (t.type === "percent") {
          let o = Object.assign({}, Tf.percent, t);
          i = String([String(o.nDec), o.sepComma ? "0" : "1"].join(","));
        }
      }
      e.AA = e.AA ? e.AA : {}, e.AA.K = {
        S: "JavaScript",
        JS: new String(`${n}(${i});`)
      }, e.AA.F = {
        S: "JavaScript",
        JS: new String(`${r}(${i});`)
      };
    }
    return delete e.format, e;
  },
  _resolveColors(e) {
    let t = this._normalizeColor(e.backgroundColor);
    return t && (e.MK || (e.MK = {}), e.MK.BG = t), t = this._normalizeColor(e.borderColor), t && (e.MK || (e.MK = {}), e.MK.BC = t), delete e.backgroundColor, delete e.borderColor, e;
  },
  _resolveFlags(e) {
    let t = 0;
    return Object.keys(e).forEach((n) => {
      Sf[n] && (e[n] && (t |= Sf[n]), delete e[n]);
    }), t !== 0 && (e.Ff = e.Ff ? e.Ff : 0, e.Ff |= t), e;
  },
  _resolveJustify(e) {
    let t = 0;
    return e.align !== void 0 && (typeof Ef[e.align] == "number" && (t = Ef[e.align]), delete e.align), t !== 0 && (e.Q = t), e;
  },
  _resolveFont(e) {
    if (this._acroform.fonts[this._font.id] == null && (this._acroform.fonts[this._font.id] = this._font.ref()), this._acroform.defaultFont !== this._font.name) {
      e.DR = {
        Font: {}
      };
      const t = e.fontSize || 0;
      e.DR.Font[this._font.id] = this._font.ref(), e.DA = new String(`/${this._font.id} ${t} Tf 0 g`);
    }
    return e;
  },
  _resolveStrings(e) {
    let t = [];
    function n(r) {
      if (Array.isArray(r))
        for (let i = 0; i < r.length; i++)
          typeof r[i] == "string" ? t.push(new String(r[i])) : t.push(r[i]);
    }
    return n(e.Opt), e.select && (n(e.select), delete e.select), t.length && (e.Opt = t), Object.keys(Af).forEach((r) => {
      e[r] !== void 0 && (e[Af[r]] = e[r], delete e[r]);
    }), ["V", "DV"].forEach((r) => {
      typeof e[r] == "string" && (e[r] = new String(e[r]));
    }), e.MK && e.MK.CA && (e.MK.CA = new String(e.MK.CA)), e.label && (e.MK = e.MK ? e.MK : {}, e.MK.CA = new String(e.label), delete e.label), e;
  }
}, Ld = {
  file(e, t = {}) {
    t.name = t.name || e, t.relationship = t.relationship || "Unspecified";
    const n = {
      Type: "EmbeddedFile",
      Params: {}
    };
    let r;
    if (!e)
      throw new Error("No src specified");
    if ($e.isBuffer(e))
      r = e;
    else if (e instanceof ArrayBuffer)
      r = $e.from(new Uint8Array(e));
    else {
      const h = /^data:(.*?);base64,(.*)$/.exec(e);
      if (h)
        h[1] && (n.Subtype = ua(h[1])), r = $e.from(h[2], "base64");
      else {
        if (r = nt.readFileSync(e), !r)
          throw new Error(`Could not read contents of file at filepath ${e}`);
        const {
          birthtime: p,
          ctime: d
        } = nt.statSync(e);
        n.Params.CreationDate = p, n.Params.ModDate = d;
      }
    }
    t.creationDate instanceof Date && (n.Params.CreationDate = t.creationDate), t.modifiedDate instanceof Date && (n.Params.ModDate = t.modifiedDate), t.type && (n.Subtype = ua(t.type));
    const i = xh(new Uint8Array(r));
    n.Params.CheckSum = new String(i), n.Params.Size = r.byteLength;
    let a;
    this._fileRegistry || (this._fileRegistry = {});
    let o = this._fileRegistry[t.name];
    o && Dd(n, o) ? a = o.ref : (a = this.ref(n), a.end(r), this._fileRegistry[t.name] = {
      ...n,
      ref: a
    });
    const s = {
      Type: "Filespec",
      AFRelationship: t.relationship,
      F: new String(t.name),
      EF: {
        F: a
      },
      UF: new String(t.name)
    };
    t.description && (s.Desc = new String(t.description));
    const f = this.ref(s);
    return f.end(), t.hidden || this.addNamedEmbeddedFile(t.name, f), this._root.data.AF ? this._root.data.AF.push(f) : this._root.data.AF = [f], f;
  }
};
function Dd(e, t) {
  return e.Subtype === t.Subtype && e.Params.CheckSum.toString() === t.Params.CheckSum.toString() && e.Params.Size === t.Params.Size && e.Params.CreationDate.getTime() === t.Params.CreationDate.getTime() && (e.Params.ModDate === void 0 && t.Params.ModDate === void 0 || e.Params.ModDate.getTime() === t.Params.ModDate.getTime());
}
var Nd = {
  initPDFA(e) {
    e.charAt(e.length - 3) === "-" ? (this.subset_conformance = e.charAt(e.length - 1).toUpperCase(), this.subset = parseInt(e.charAt(e.length - 2))) : (this.subset_conformance = "B", this.subset = parseInt(e.charAt(e.length - 1)));
  },
  endSubset() {
    this._addPdfaMetadata(), this._addColorOutputIntent();
  },
  _addColorOutputIntent() {
    const e = nt.readFileSync(`${__dirname}/data/sRGB_IEC61966_2_1.icc`), t = this.ref({
      Length: e.length,
      N: 3
    });
    t.write(e), t.end();
    const n = this.ref({
      Type: "OutputIntent",
      S: "GTS_PDFA1",
      Info: new String("sRGB IEC61966-2.1"),
      OutputConditionIdentifier: new String("sRGB IEC61966-2.1"),
      DestOutputProfile: t
    });
    n.end(), this._root.data.OutputIntents = [n];
  },
  _getPdfaid() {
    return `
        <rdf:Description xmlns:pdfaid="http://www.aiim.org/pdfa/ns/id/" rdf:about="">
            <pdfaid:part>${this.subset}</pdfaid:part>
            <pdfaid:conformance>${this.subset_conformance}</pdfaid:conformance>
        </rdf:Description>
        `;
  },
  _addPdfaMetadata() {
    this.appendXML(this._getPdfaid());
  }
}, jd = {
  initPDFUA() {
    this.subset = 1;
  },
  endSubset() {
    this._addPdfuaMetadata();
  },
  _addPdfuaMetadata() {
    this.appendXML(this._getPdfuaid());
  },
  _getPdfuaid() {
    return `
        <rdf:Description xmlns:pdfuaid="http://www.aiim.org/pdfua/ns/id/" rdf:about="">
            <pdfuaid:part>${this.subset}</pdfuaid:part>
        </rdf:Description>
        `;
  }
}, Ud = {
  _importSubset(e) {
    Object.assign(this, e);
  },
  initSubset(e) {
    switch (e.subset) {
      case "PDF/A-1":
      case "PDF/A-1a":
      case "PDF/A-1b":
      case "PDF/A-2":
      case "PDF/A-2a":
      case "PDF/A-2b":
      case "PDF/A-3":
      case "PDF/A-3a":
      case "PDF/A-3b":
        this._importSubset(Nd), this.initPDFA(e.subset);
        break;
      case "PDF/UA":
        this._importSubset(jd), this.initPDFUA();
        break;
    }
  }
};
const zd = ["height", "minHeight", "maxHeight"], qd = ["width", "minWidth", "maxWidth"];
function Rf(e, t) {
  const n = /* @__PURE__ */ new Map();
  return function(...r) {
    const i = r[0];
    return n.has(i) || (n.set(i, e(...r)), n.size > t && n.delete(n.keys().next())), n.get(i);
  };
}
function na(e) {
  return e && typeof e == "object" && !Array.isArray(e);
}
function pr(e, ...t) {
  if (!na(e)) return e;
  e = da(e);
  for (const n of t)
    if (na(n))
      for (const r in n)
        na(n[r]) ? (r in e || (e[r] = {}), e[r] = pr(e[r], n[r])) : n[r] !== void 0 && (e[r] = da(n[r]));
  return e;
}
function da(e) {
  let t = e;
  if (e && typeof e == "object") {
    t = Array.isArray(e) ? [] : {};
    for (const n in e) t[n] = da(e[n]);
  }
  return t;
}
function $d(e) {
  let t = e;
  typeof t != "object" && (t = {
    text: t
  });
  const n = Object.fromEntries(Object.entries(t).filter(([i]) => zd.includes(i))), r = Object.fromEntries(Object.entries(t).filter(([i]) => qd.includes(i)));
  return t.padding = at(t.padding), t.border = at(t.border), t.borderColor = at(t.borderColor), t.align = Zr(t.align), {
    defaultStyle: t,
    defaultRowStyle: n,
    defaultColStyle: r
  };
}
function Wd(e, t, n) {
  let r = t(n);
  (r == null || typeof r != "object") && (r = {
    height: r
  }), r.padding = at(r.padding), r.border = at(r.border), r.borderColor = at(r.borderColor), r.align = Zr(r.align), r = pr(e, r);
  const i = this.document, a = i.page, o = a.contentHeight;
  return r.height == null || r.height === "auto" ? r.height = "auto" : r.height = i.sizeToPoint(r.height, 0, a, o), r.minHeight = i.sizeToPoint(r.minHeight, 0, a, o), r.maxHeight = i.sizeToPoint(r.maxHeight, 0, a, o), r;
}
function Hd(e, t, n) {
  let r = t(n);
  return (r == null || typeof r != "object") && (r = {
    width: r
  }), r.padding = at(r.padding), r.border = at(r.border), r.borderColor = at(r.borderColor), r.align = Zr(r.align), r = pr(e, r), r.width == null || r.width === "*" ? r.width = "*" : r.width = this.document.sizeToPoint(r.width, 0, this.document.page, this._maxWidth), r.minWidth = this.document.sizeToPoint(r.minWidth, 0, this.document.page, this._maxWidth), r.maxWidth = this.document.sizeToPoint(r.maxWidth, 0, this.document.page, this._maxWidth), r;
}
function Zr(e) {
  return e == null || typeof e == "string" ? {
    x: e,
    y: e
  } : e;
}
function Gd() {
  const e = this.document, t = this.opts;
  let n = e._tableIndex++;
  this._id = new String(t.id ?? `table-${n}`), this._position = {
    x: e.sizeToPoint(t.position?.x, e.x),
    y: e.sizeToPoint(t.position?.y, e.y)
  }, this._maxWidth = e.sizeToPoint(t.maxWidth, e.page.width - e.page.margins.right - this._position.x);
  const {
    defaultStyle: r,
    defaultColStyle: i,
    defaultRowStyle: a
  } = $d(t.defaultStyle);
  this._defaultStyle = r;
  let o;
  t.columnStyles && (Array.isArray(t.columnStyles) ? o = (f) => t.columnStyles[f] : typeof t.columnStyles == "function" ? o = Rf((f) => t.columnStyles(f), 1 / 0) : typeof t.columnStyles == "object" && (o = () => t.columnStyles)), o || (o = () => ({})), this._colStyle = Hd.bind(this, i, o);
  let s;
  t.rowStyles && (Array.isArray(t.rowStyles) ? s = (f) => t.rowStyles[f] : typeof t.rowStyles == "function" ? s = Rf((f) => t.rowStyles(f), 10) : typeof t.rowStyles == "object" && (s = () => t.rowStyles)), s || (s = () => ({})), this._rowStyle = Wd.bind(this, a, s);
}
function Zd(e) {
  return e != null && (e = `${e}`), e;
}
function Xd(e, t, n) {
  const r = this._colStyle(n);
  let i = this._rowStyle(t);
  const a = pr({}, r.font, i.font, e.font), o = Object.values(a).filter((b) => b != null).length > 0, s = this.document, f = s._fontSource, h = s._fontSize, p = s._fontFamily;
  o && (a.src && s.font(a.src, a.family), a.size && s.fontSize(a.size), i = this._rowStyle(t)), e.padding = at(e.padding), e.border = at(e.border), e.borderColor = at(e.borderColor);
  const d = pr(this._defaultStyle, r, i, e);
  return d.rowIndex = t, d.colIndex = n, d.font = a ?? {}, d.customFont = o, d.text = Zd(d.text), d.rowSpan = d.rowSpan ?? 1, d.colSpan = d.colSpan ?? 1, d.padding = at(d.padding, "0.25em", (b) => s.sizeToPoint(b, "0.25em")), d.border = at(d.border, 1, (b) => s.sizeToPoint(b, 1)), d.borderColor = at(d.borderColor, "black", (b) => b ?? "black"), d.align = Zr(d.align), d.align.x = d.align.x ?? "left", d.align.y = d.align.y ?? "top", d.textStroke = s.sizeToPoint(d.textStroke, 0), d.textStrokeColor = d.textStrokeColor ?? "black", d.textColor = d.textColor ?? "black", d.textOptions = d.textOptions ?? {}, d.id = new String(d.id ?? `${this._id}-${t}-${n}`), d.type = d.type?.toUpperCase() === "TH" ? "TH" : "TD", d.scope && (d.scope = d.scope.toLowerCase(), d.scope === "row" ? d.scope = "Row" : d.scope === "both" ? d.scope = "Both" : d.scope === "column" && (d.scope = "Column")), typeof this.opts.debug == "boolean" && (d.debug = this.opts.debug), o && s.font(f, p, h), d;
}
function Vd(e, t) {
  this._cellClaim || (this._cellClaim = /* @__PURE__ */ new Set());
  let n = 0;
  return e.map((r) => {
    for ((r == null || typeof r != "object") && (r = {
      text: r
    }); this._cellClaim.has(`${t},${n}`); )
      n++;
    r = Xd.call(this, r, t, n);
    for (let i = 0; i < r.rowSpan; i++)
      for (let a = 0; a < r.colSpan; a++)
        this._cellClaim.add(`${t + i},${n + a}`);
    return n += r.colSpan, r;
  });
}
function Kd(e) {
  this._columnWidths = [], Yd.call(this, e.reduce((t, n) => t + n.colSpan, 0)), this._rowHeights = [], this._rowYPos = [this._position.y], this._rowBuffer = /* @__PURE__ */ new Set();
}
function Yd(e) {
  let t = [], n = 0, r = this._maxWidth;
  for (let o = 0; o < e; o++) {
    let s = this._colStyle(o);
    s.width === "*" ? (t[o] = s, n += s.minWidth) : (r -= s.width, this._columnWidths[o] = s.width);
  }
  let i = t.reduce((o) => o + 1, 0);
  n >= r ? t.forEach((o, s) => {
    this._columnWidths[s] = o.minWidth;
  }) : i > 0 && t.forEach((o, s) => {
    let f = r / i;
    this._columnWidths[s] = Math.max(f, o.minWidth), o.maxWidth > 0 && (this._columnWidths[s] = Math.min(this._columnWidths[s], o.maxWidth)), r -= this._columnWidths[s], i--;
  });
  let a = this._position.x;
  this._columnXPos = Array.from(this._columnWidths, (o) => {
    const s = a;
    return a += o, s;
  });
}
function Jd(e, t) {
  e.forEach((o) => this._rowBuffer.add(o)), t > 0 && (this._rowYPos[t] = this._rowYPos[t - 1] + this._rowHeights[t - 1]);
  const n = this._rowStyle(t);
  let r = [];
  this._rowBuffer.forEach((o) => {
    o.rowIndex + o.rowSpan - 1 === t && (r.push(Cf.call(this, o, n.height)), this._rowBuffer.delete(o));
  });
  let i = n.height;
  i === "auto" && (i = r.reduce((o, s) => {
    let f = s.textBounds.height + s.padding.top + s.padding.bottom;
    for (let h = 0; h < s.rowSpan - 1; h++)
      f -= this._rowHeights[s.rowIndex + h];
    return Math.max(o, f);
  }, 0)), i = Math.max(i, n.minHeight), n.maxHeight > 0 && (i = Math.min(i, n.maxHeight)), this._rowHeights[t] = i;
  let a = !1;
  return i > this.document.page.contentHeight ? (console.warn(new Error(`Row ${t} requested more than the safe page height, row has been clamped`).stack.slice(7)), this._rowHeights[t] = this.document.page.maxY() - this._rowYPos[t]) : this._rowYPos[t] + i >= this.document.page.maxY() && (this._rowYPos[t] = this.document.page.margins.top, a = !0), {
    newPage: a,
    toRender: r.map((o) => Cf.call(this, o, i))
  };
}
function Cf(e, t) {
  let n = 0;
  for (let d = 0; d < e.colSpan; d++)
    n += this._columnWidths[e.colIndex + d];
  let r = t;
  if (r === "auto")
    r = this.document.page.contentHeight;
  else
    for (let d = 0; d < e.rowSpan - 1; d++)
      r += this._rowHeights[e.rowIndex + d];
  const i = n - e.padding.left - e.padding.right, a = r - e.padding.top - e.padding.bottom, o = e.textOptions.rotation ?? 0, {
    width: s,
    height: f
  } = Qd(o, i, a), h = {
    align: e.align.x,
    ellipsis: !0,
    stroke: e.textStroke > 0,
    fill: !0,
    width: s,
    height: f,
    rotation: o,
    ...e.textOptions
  };
  let p = {
    x: 0,
    y: 0,
    width: 0,
    height: 0
  };
  if (e.text) {
    const d = this.document._fontSource, b = this.document._fontSize, L = this.document._fontFamily;
    e.font?.src && this.document.font(e.font.src, e.font?.family), e.font?.size && this.document.fontSize(e.font.size);
    const P = this.document.boundsOfString(e.text, 0, 0, {
      ...h,
      rotation: 0
    });
    h.width = P.width, h.height = P.height, p = this.document.boundsOfString(e.text, 0, 0, h), this.document.font(d, L, b);
  }
  return {
    ...e,
    textOptions: h,
    x: this._columnXPos[e.colIndex],
    y: this._rowYPos[e.rowIndex],
    textX: this._columnXPos[e.colIndex] + e.padding.left,
    textY: this._rowYPos[e.rowIndex] + e.padding.top,
    width: n,
    height: r,
    textAllocatedHeight: a,
    textAllocatedWidth: i,
    textBounds: p
  };
}
function Qd(e, t, n) {
  let r, i;
  const a = Wl(e), o = Hl(e);
  e === 0 || e === 180 ? (r = t, i = n) : e === 90 || e === 270 ? (r = n, i = t) : e < 90 || e > 180 && e < 270 ? (r = t / (2 * a), i = t / (2 * o)) : (i = t / (2 * a), r = t / (2 * o));
  const s = o * r, f = a * i;
  if (s + f > n) {
    const h = a * a - o * o;
    e === 0 || e === 180 ? (r = t, i = n) : e === 90 || e === 270 ? (r = n, i = t) : e < 90 || e > 180 && e < 270 ? (r = (t * a - n * o) / h, i = (n * a - t * o) / h) : (i = (t * a - n * o) / h, r = (n * a - t * o) / h);
  }
  return {
    width: Math.abs(r),
    height: Math.abs(i)
  };
}
function ep() {
  const e = this.opts.structParent;
  e && (this._tableStruct = this.document.struct("Table"), this._tableStruct.dictionary.data.ID = this._id, e instanceof Pt ? e.add(this._tableStruct) : e instanceof Xr && e.addStructure(this._tableStruct), this._headerRowLookup = {}, this._headerColumnLookup = {});
}
function tp() {
  this._tableStruct && this._tableStruct.end();
}
function rp(e, t, n) {
  const r = this.document.struct("TR");
  r.dictionary.data.ID = new String(`${this._id}-${t}`), this._tableStruct.add(r), e.forEach((i) => n(i, r)), r.end();
}
function np(e, t, n) {
  const r = this.document, i = r.struct(e.type, {
    title: e.title
  });
  i.dictionary.data.ID = e.id, t.add(i);
  const a = e.padding, o = e.border, s = {
    O: "Table",
    Width: e.width,
    Height: e.height,
    Padding: [a.top, a.bottom, a.left, a.right],
    RowSpan: e.rowSpan > 1 ? e.rowSpan : void 0,
    ColSpan: e.colSpan > 1 ? e.colSpan : void 0,
    BorderThickness: [o.top, o.bottom, o.left, o.right]
  };
  if (e.type === "TH") {
    if (e.scope === "Row" || e.scope === "Both") {
      for (let d = 0; d < e.rowSpan; d++)
        this._headerRowLookup[e.rowIndex + d] || (this._headerRowLookup[e.rowIndex + d] = []), this._headerRowLookup[e.rowIndex + d].push(e.id);
      s.Scope = e.scope;
    }
    if (e.scope === "Column" || e.scope === "Both") {
      for (let d = 0; d < e.colSpan; d++)
        this._headerColumnLookup[e.colIndex + d] || (this._headerColumnLookup[e.colIndex + d] = []), this._headerColumnLookup[e.colIndex + d].push(e.id);
      s.Scope = e.scope;
    }
  }
  const f = new Set([...Array.from({
    length: e.colSpan
  }, (d, b) => this._headerColumnLookup[e.colIndex + b]).flat(), ...Array.from({
    length: e.rowSpan
  }, (d, b) => this._headerRowLookup[e.rowIndex + b]).flat()].filter(Boolean));
  f.size && (s.Headers = Array.from(f));
  const h = r._normalizeColor;
  e.backgroundColor != null && (s.BackgroundColor = h(e.backgroundColor));
  const p = [o.top, o.bottom, o.left, o.right];
  if (p.some((d) => d)) {
    const d = e.borderColor;
    s.BorderColor = [p[0] ? h(d.top) : null, p[1] ? h(d.bottom) : null, p[2] ? h(d.left) : null, p[3] ? h(d.right) : null];
  }
  Object.keys(s).forEach((d) => s[d] === void 0 && delete s[d]), i.dictionary.data.A = r.ref(s), i.add(n), i.end(), i.dictionary.data.A.end();
}
function ip(e, t) {
  return this._tableStruct ? rp.call(this, e, t, Of.bind(this)) : e.forEach((n) => Of.call(this, n)), this._rowYPos[t] + this._rowHeights[t];
}
function Of(e, t) {
  const n = () => {
    e.backgroundColor != null && this.document.save().fillColor(e.backgroundColor).rect(e.x, e.y, e.width, e.height).fill().restore(), op.call(this, e.border, e.borderColor, e.x, e.y, e.width, e.height), e.debug && (this.document.save(), this.document.dash(1, {
      space: 1
    }).lineWidth(1).strokeOpacity(0.3), this.document.rect(e.x, e.y, e.width, e.height).stroke("green"), this.document.restore()), e.text && ap.call(this, e);
  };
  t ? np.call(this, e, t, n) : n();
}
function ap(e) {
  const t = this.document, n = t._fontSource, r = t._fontSize, i = t._fontFamily;
  e.customFont && (e.font.src && t.font(e.font.src, e.font.family), e.font.size && t.fontSize(e.font.size));
  const a = e.textX, o = e.textY, s = e.textAllocatedHeight, f = e.textAllocatedWidth, h = e.textBounds.width, p = e.textBounds.height, d = -e.textBounds.x, b = -e.textBounds.y, L = e.align.x === "right" ? 1 : e.align.x === "center" ? 0.5 : 0, P = (f - h) * L, q = e.align.y === "bottom" ? 1 : e.align.y === "center" ? 0.5 : 0, D = (s - p) * q, w = P + d, x = D + b;
  e.debug && (t.save(), t.dash(1, {
    space: 1
  }).lineWidth(1).strokeOpacity(0.3), e.text && t.moveTo(a + P, o).lineTo(a + P, o + s).moveTo(a + P + h, o).lineTo(a + P + h, o + s).stroke("blue").moveTo(a, o + D).lineTo(a + f, o + D).moveTo(a, o + D + p).lineTo(a + f, o + D + p).stroke("green"), t.rect(a, o, f, s).stroke("orange"), t.restore()), t.save().rect(a, o, f, s).clip(), t.fillColor(e.textColor).strokeColor(e.textStrokeColor), e.textStroke > 0 && t.lineWidth(e.textStroke), t.text(e.text, a + w, o + x, e.textOptions), t.restore(), e.font && t.font(n, i, r);
}
function op(e, t, n, r, i, a, o) {
  e = Object.fromEntries(Object.entries(e).map(([f, h]) => [f, o && !o[f] ? 0 : h]));
  const s = this.document;
  [e.right, e.bottom, e.left].every((f) => f === e.top) ? e.top > 0 && s.save().lineWidth(e.top).strokeColor(t.top).rect(n, r, i, a).stroke().restore() : (e.top > 0 && s.save().lineWidth(e.top).moveTo(n, r).strokeColor(t.top).lineTo(n + i, r).stroke().restore(), e.right > 0 && s.save().lineWidth(e.right).moveTo(n + i, r).strokeColor(t.right).lineTo(n + i, r + a).stroke().restore(), e.bottom > 0 && s.save().lineWidth(e.bottom).moveTo(n + i, r + a).strokeColor(t.bottom).lineTo(n, r + a).stroke().restore(), e.left > 0 && s.save().lineWidth(e.left).moveTo(n, r + a).strokeColor(t.left).lineTo(n, r).stroke().restore());
}
class sp {
  constructor(t, n = {}) {
    if (this.document = t, this.opts = Object.freeze(n), Gd.call(this), ep.call(this), this._currRowIndex = 0, this._ended = !1, n.data) {
      for (const r of n.data) this.row(r);
      return this.end();
    }
  }
  row(t, n = !1) {
    if (this._ended)
      throw new Error(`Table was marked as ended on row ${this._currRowIndex}`);
    t = Array.from(t), t = Vd.call(this, t, this._currRowIndex), this._currRowIndex === 0 && Kd.call(this, t);
    const {
      newPage: r,
      toRender: i
    } = Jd.call(this, t, this._currRowIndex);
    r && this.document.continueOnNewPage();
    const a = ip.call(this, i, this._currRowIndex);
    return this.document.x = this._position.x, this.document.y = a, n ? this.end() : (this._currRowIndex++, this);
  }
  end() {
    for (; this._rowBuffer?.size; ) this.row([]);
    return this._ended = !0, tp.call(this), this.document;
  }
}
var fp = {
  initTables() {
    this._tableIndex = 0;
  },
  table(e) {
    return new sp(this, e);
  }
};
class lp {
  constructor() {
    this._metadata = `
        <?xpacket begin="\uFEFF" id="W5M0MpCehiHzreSzNTczkc9d"?>
            <x:xmpmeta xmlns:x="adobe:ns:meta/">
                <rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
        `;
  }
  _closeTags() {
    this._metadata = this._metadata.concat(`
                </rdf:RDF>
            </x:xmpmeta>
        <?xpacket end="w"?>
        `);
  }
  append(t, n = !0) {
    this._metadata = this._metadata.concat(t), n && (this._metadata = this._metadata.concat(`
`));
  }
  getXML() {
    return this._metadata;
  }
  getLength() {
    return this._metadata.length;
  }
  end() {
    this._closeTags(), this._metadata = this._metadata.trim();
  }
}
var cp = {
  initMetadata() {
    this.metadata = new lp();
  },
  appendXML(e, t = !0) {
    this.metadata.append(e, t);
  },
  _addInfo() {
    this.appendXML(`
        <rdf:Description rdf:about="" xmlns:xmp="http://ns.adobe.com/xap/1.0/">
            <xmp:CreateDate>${this.info.CreationDate.toISOString().split(".")[0] + "Z"}</xmp:CreateDate>
            <xmp:CreatorTool>${this.info.Creator}</xmp:CreatorTool>
        </rdf:Description>
        `), (this.info.Title || this.info.Author || this.info.Subject) && (this.appendXML(`
            <rdf:Description rdf:about="" xmlns:dc="http://purl.org/dc/elements/1.1/">
            `), this.info.Title && this.appendXML(`
                <dc:title>
                    <rdf:Alt>
                        <rdf:li xml:lang="x-default">${this.info.Title}</rdf:li>
                    </rdf:Alt>
                </dc:title>
                `), this.info.Author && this.appendXML(`
                <dc:creator>
                    <rdf:Seq>
                        <rdf:li>${this.info.Author}</rdf:li>
                    </rdf:Seq>
                </dc:creator>
                `), this.info.Subject && this.appendXML(`
                <dc:description>
                    <rdf:Alt>
                        <rdf:li xml:lang="x-default">${this.info.Subject}</rdf:li>
                    </rdf:Alt>
                </dc:description>
                `), this.appendXML(`
            </rdf:Description>
            `)), this.appendXML(`
        <rdf:Description rdf:about="" xmlns:pdf="http://ns.adobe.com/pdf/1.3/">
            <pdf:Producer>${this.info.Producer}</pdf:Producer>`, !1), this.info.Keywords && this.appendXML(`
            <pdf:Keywords>${this.info.Keywords}</pdf:Keywords>`, !1), this.appendXML(`
        </rdf:Description>
        `);
  },
  endMetadata() {
    this._addInfo(), this.metadata.end(), this.version != 1.3 && (this.metadataRef = this.ref({
      length: this.metadata.getLength(),
      Type: "Metadata",
      Subtype: "XML"
    }), this.metadataRef.compress = !1, this.metadataRef.write($e.from(this.metadata.getXML(), "utf-8")), this.metadataRef.end(), this._root.data.Metadata = this.metadataRef);
  }
};
class Xr extends Yu.Readable {
  constructor(t = {}) {
    switch (super(t), this.options = t, t.pdfVersion) {
      case "1.4":
        this.version = 1.4;
        break;
      case "1.5":
        this.version = 1.5;
        break;
      case "1.6":
        this.version = 1.6;
        break;
      case "1.7":
      case "1.7ext3":
        this.version = 1.7;
        break;
      default:
        this.version = 1.3;
        break;
    }
    this.compress = this.options.compress != null ? this.options.compress : !0, this._pageBuffer = [], this._pageBufferStart = 0, this._offsets = [], this._waiting = 0, this._ended = !1, this._offset = 0;
    const n = this.ref({
      Type: "Pages",
      Count: 0,
      Kids: []
    }), r = this.ref({
      Dests: new Yi()
    });
    if (this._root = this.ref({
      Type: "Catalog",
      Pages: n,
      Names: r
    }), this.options.lang && (this._root.data.Lang = new String(this.options.lang)), this.options.pageLayout) {
      const i = this.options.pageLayout;
      this._root.data.PageLayout = i.charAt(0).toUpperCase() + i.slice(1);
    }
    if (this.page = null, this.initMetadata(), this.initColor(), this.initVector(), this.initFonts(t.font), this.initText(), this.initImages(), this.initOutline(), this.initMarkings(t), this.initTables(), this.initSubset(t), this.info = {
      Producer: "PDFKit",
      Creator: "PDFKit",
      CreationDate: /* @__PURE__ */ new Date()
    }, this.options.info)
      for (let i in this.options.info) {
        const a = this.options.info[i];
        this.info[i] = a;
      }
    this.options.displayTitle && (this._root.data.ViewerPreferences = this.ref({
      DisplayDocTitle: !0
    })), this._id = At.generateFileID(this.info), this._security = At.create(this, t), this._write(`%PDF-${this.version}`), this._write("%ÿÿÿÿ"), this.options.autoFirstPage !== !1 && this.addPage();
  }
  addPage(t) {
    t == null && ({
      options: t
    } = this), this.options.bufferPages || this.flushPages(), this.page = new gh(this, t), this._pageBuffer.push(this.page);
    const n = this._root.data.Pages.data;
    return n.Kids.push(this.page.dictionary), n.Count++, this.x = this.page.margins.left, this.y = this.page.margins.top, this._ctm = [1, 0, 0, 1, 0, 0], this.transform(1, 0, 0, -1, 0, this.page.height), this.emit("pageAdded"), this;
  }
  continueOnNewPage(t) {
    const n = this.endPageMarkings(this.page);
    return this.addPage(t ?? this.page._options), this.initPageMarkings(n), this;
  }
  bufferedPageRange() {
    return {
      start: this._pageBufferStart,
      count: this._pageBuffer.length
    };
  }
  switchToPage(t) {
    let n;
    if (!(n = this._pageBuffer[t - this._pageBufferStart]))
      throw new Error(`switchToPage(${t}) out of bounds, current buffer covers pages ${this._pageBufferStart} to ${this._pageBufferStart + this._pageBuffer.length - 1}`);
    return this.page = n;
  }
  flushPages() {
    const t = this._pageBuffer;
    this._pageBuffer = [], this._pageBufferStart += t.length;
    for (let n of t)
      this.endPageMarkings(n), n.end();
  }
  addNamedDestination(t, ...n) {
    n.length === 0 && (n = ["XYZ", null, null, null]), n[0] === "XYZ" && n[2] !== null && (n[2] = this.page.height - n[2]), n.unshift(this.page.dictionary), this._root.data.Names.data.Dests.add(t, n);
  }
  addNamedEmbeddedFile(t, n) {
    this._root.data.Names.data.EmbeddedFiles || (this._root.data.Names.data.EmbeddedFiles = new Yi({
      limits: !1
    })), this._root.data.Names.data.EmbeddedFiles.add(t, n);
  }
  addNamedJavaScript(t, n) {
    this._root.data.Names.data.JavaScript || (this._root.data.Names.data.JavaScript = new Yi());
    let r = {
      JS: new String(n),
      S: "JavaScript"
    };
    this._root.data.Names.data.JavaScript.add(t, r);
  }
  ref(t) {
    const n = new lh(this, this._offsets.length + 1, t);
    return this._offsets.push(null), this._waiting++, n;
  }
  _read() {
  }
  _write(t) {
    $e.isBuffer(t) || (t = $e.from(t + `
`, "binary")), this.push(t), this._offset += t.length;
  }
  addContent(t) {
    return this.page.write(t), this;
  }
  _refEnd(t) {
    this._offsets[t.id - 1] = t.offset, --this._waiting === 0 && this._ended && (this._finalize(), this._ended = !1);
  }
  end() {
    this.flushPages(), this._info = this.ref();
    for (let t in this.info) {
      let n = this.info[t];
      typeof n == "string" && (n = new String(n));
      let r = this.ref(n);
      r.end(), this._info.data[t] = r;
    }
    this._info.end();
    for (let t in this._fontFamilies)
      this._fontFamilies[t].finalize();
    this.endOutline(), this.endMarkings(), this.subset && this.endSubset(), this.endMetadata(), this._root.end(), this._root.data.Pages.end(), this._root.data.Names.end(), this.endAcroForm(), this._root.data.ViewerPreferences && this._root.data.ViewerPreferences.end(), this._security && this._security.end(), this._waiting === 0 ? this._finalize() : this._ended = !0;
  }
  _finalize() {
    const t = this._offset;
    this._write("xref"), this._write(`0 ${this._offsets.length + 1}`), this._write("0000000000 65535 f ");
    for (let r of this._offsets)
      r = `0000000000${r}`.slice(-10), this._write(r + " 00000 n ");
    const n = {
      Size: this._offsets.length + 1,
      Root: this._root,
      Info: this._info,
      ID: [this._id, this._id]
    };
    this._security && (n.Encrypt = this._security.dictionary), this._write("trailer"), this._write(st.convert(n)), this._write("startxref"), this._write(`${t}`), this._write("%%EOF"), this.push(null);
  }
  toString() {
    return "[object PDFDocument]";
  }
}
const ft = (e) => {
  Object.assign(Xr.prototype, e);
};
ft(cp);
ft(id);
ft(dd);
ft(bd);
ft(vd);
ft(Od);
ft(Fd);
ft(Id);
ft(Bd);
ft(Md);
ft(Ld);
ft(Ud);
ft(fp);
Xr.LineWrapper = Pr;
class Yl {
  map = /* @__PURE__ */ new Map();
  warn(t, n) {
    const r = this.map.get(t);
    if (r) {
      r.count++;
      return;
    }
    this.map.set(t, n === void 0 ? { code: t, count: 1 } : { code: t, detail: n, count: 1 });
  }
  list() {
    return [...this.map.values()];
  }
}
class Ff {
  constructor(t, n) {
    this.kind = t, this.coords = n;
  }
  stops = [];
  addColorStop(t, n) {
    this.stops.push({ offset: t, color: n });
  }
}
const If = { sizePx: 10, family: "sans-serif" };
function up(e) {
  const t = /\b(bold|[6-9]00)\b/.test(e), n = /\b(italic|oblique)\b/.test(e), r = /(\d+(?:\.\d+)?)px/.exec(e), i = r ? parseFloat(r[1]) : If.sizePx;
  let a = If.family;
  if (r) {
    const o = e.slice(r.index + r[0].length).trim();
    o && (a = o.split(",")[0].trim().replace(/^["']|["']$/g, ""));
  }
  return { sizePx: i, family: a, bold: t, italic: n };
}
class hp {
  constructor(t, n) {
    this.doc = t, this.resolveFont = n;
  }
  fillStyle = "#000000";
  strokeStyle = "#000000";
  lineWidth = 1;
  lineCap = "butt";
  lineJoin = "miter";
  globalAlpha = 1;
  font = "10px sans-serif";
  textAlign = "start";
  textBaseline = "alphabetic";
  // Ignored (unsupported) — declared so plugin code that sets them doesn't throw.
  lineDashOffset = 0;
  miterLimit = 10;
  shadowBlur = 0;
  shadowColor = "rgba(0,0,0,0)";
  shadowOffsetX = 0;
  shadowOffsetY = 0;
  filter = "none";
  dash = [];
  saveDepth = 0;
  // Buffered current path. pdfkit writes path ops straight to the content stream
  // and consumes them on fill/stroke, so it has no clearable "current path" — we
  // keep our own so Canvas2D semantics hold: beginPath() truly resets, arc()
  // implicit-moveTo works, a path can be both filled AND stroked, and fillRect()
  // never picks up stray segments. The buffer is replayed into pdfkit fresh on
  // each fill/stroke/clip (and kept across them, like canvas — beginPath clears).
  path = [];
  hasPoint = !1;
  // ---- state ---------------------------------------------------------------
  save() {
    this.doc.save(), this.saveDepth++;
  }
  restore() {
    this.saveDepth > 0 && (this.saveDepth--, this.doc.restore());
  }
  /** Restore any save() the block left unbalanced — so a plugin bug (or a throw
   *  mid-paint) can't leak graphics state onto the rest of the page. */
  balance() {
    for (; this.saveDepth > 0; ) this.restore();
  }
  translate(t, n) {
    this.doc.translate(t, n);
  }
  scale(t, n) {
    this.doc.scale(t, n);
  }
  rotate(t) {
    this.doc.rotate(t * 180 / Math.PI);
  }
  transform(t, n, r, i, a, o) {
    this.doc.transform(t, n, r, i, a, o);
  }
  setTransform() {
  }
  setLineDash(t) {
    this.dash = t.slice();
  }
  getLineDash() {
    return this.dash.slice();
  }
  // ---- path building (buffered — replayed at paint time) -------------------
  beginPath() {
    this.path = [], this.hasPoint = !1;
  }
  closePath() {
    this.path.push({ c: "Z", a: [] });
  }
  moveTo(t, n) {
    this.path.push({ c: "M", a: [t, n] }), this.hasPoint = !0;
  }
  lineTo(t, n) {
    this.path.push({ c: this.hasPoint ? "L" : "M", a: [t, n] }), this.hasPoint = !0;
  }
  bezierCurveTo(t, n, r, i, a, o) {
    this.hasPoint || this.moveTo(t, n), this.path.push({ c: "C", a: [t, n, r, i, a, o] }), this.hasPoint = !0;
  }
  quadraticCurveTo(t, n, r, i) {
    this.hasPoint || this.moveTo(t, n), this.path.push({ c: "Q", a: [t, n, r, i] }), this.hasPoint = !0;
  }
  rect(t, n, r, i) {
    this.path.push({ c: "R", a: [t, n, r, i] }), this.hasPoint = !1;
  }
  roundRect(t, n, r, i, a = 0) {
    const o = Math.min(Array.isArray(a) ? a[0] ?? 0 : a, r / 2, i / 2);
    this.path.push({ c: "RR", a: [t, n, r, i, o] }), this.hasPoint = !1;
  }
  arc(t, n, r, i, a, o = !1) {
    this.appendArc(t, n, r, r, i, a, o);
  }
  ellipse(t, n, r, i, a, o, s, f = !1) {
    this.appendArc(t, n, r, i, o, s, f);
  }
  arcTo(t, n, r, i, a) {
    this.lineTo(t, n), this.lineTo(r, i);
  }
  /** Append an (elliptical) arc as cubic-bezier segments into the path buffer.
   *  Canvas connects with a straight line from the current point to the arc's
   *  start when a subpath is open; on an EMPTY subpath the first point is a
   *  moveTo (no spurious connecting line). */
  appendArc(t, n, r, i, a, o, s) {
    let f = a, h = o;
    !s && h - f >= Math.PI * 2 ? h = f + Math.PI * 2 : s && f - h >= Math.PI * 2 ? h = f - Math.PI * 2 : !s && h < f ? h += Math.PI * 2 * Math.ceil((f - h) / (Math.PI * 2)) : s && h > f && (h -= Math.PI * 2 * Math.ceil((h - f) / (Math.PI * 2)));
    const p = Math.max(2, Math.ceil(Math.abs(h - f) / (Math.PI / 2))), d = (h - f) / p, b = 4 / 3 * Math.tan(d / 4);
    let L = f, P = t + r * Math.cos(L), q = n + i * Math.sin(L);
    this.hasPoint ? this.path.push({ c: "L", a: [P, q] }) : this.path.push({ c: "M", a: [P, q] }), this.hasPoint = !0;
    for (let D = 0; D < p; D++) {
      const w = L + d, x = t + r * Math.cos(w), y = n + i * Math.sin(w), E = P - b * r * Math.sin(L), F = q + b * i * Math.cos(L), N = x + b * r * Math.sin(w), S = y - b * i * Math.cos(w);
      this.path.push({ c: "C", a: [E, F, N, S, x, y] }), L = w, P = x, q = y;
    }
  }
  // ---- paint ---------------------------------------------------------------
  /** Replay the buffered path into pdfkit (a fresh, self-contained path each
   *  time, so pdfkit's stream never carries stray segments between paints). */
  replayPath() {
    for (const t of this.path)
      t.c === "M" ? this.doc.moveTo(t.a[0], t.a[1]) : t.c === "L" ? this.doc.lineTo(t.a[0], t.a[1]) : t.c === "C" ? this.doc.bezierCurveTo(t.a[0], t.a[1], t.a[2], t.a[3], t.a[4], t.a[5]) : t.c === "Q" ? this.doc.quadraticCurveTo(t.a[0], t.a[1], t.a[2], t.a[3]) : t.c === "R" ? this.doc.rect(t.a[0], t.a[1], t.a[2], t.a[3]) : t.c === "RR" ? this.doc.roundedRect(t.a[0], t.a[1], t.a[2], t.a[3], t.a[4]) : this.doc.closePath();
  }
  applyDash() {
    this.dash.length ? this.doc.dash(this.dash[0], { space: this.dash[1] ?? this.dash[0] }) : this.doc.undash();
  }
  fillArg(t) {
    if (typeof t == "string") return t;
    const n = t.kind === "linear" ? this.doc.linearGradient(t.coords[0], t.coords[1], t.coords[2], t.coords[3]) : this.doc.radialGradient(t.coords[0], t.coords[1], t.coords[2], t.coords[3], t.coords[4], t.coords[5]);
    for (const r of t.stops) n.stop(r.offset, r.color);
    return n;
  }
  fill() {
    this.doc.save(), this.doc.fillOpacity(this.globalAlpha), this.replayPath(), this.doc.fill(this.fillArg(this.fillStyle)), this.doc.restore();
  }
  stroke() {
    this.doc.save(), this.doc.strokeOpacity(this.globalAlpha), this.doc.lineWidth(this.lineWidth).lineCap(this.lineCap).lineJoin(this.lineJoin), this.applyDash(), this.replayPath(), this.doc.stroke(this.fillArg(this.strokeStyle)), this.doc.restore();
  }
  fillRect(t, n, r, i) {
    this.doc.save(), this.doc.fillOpacity(this.globalAlpha), this.doc.rect(t, n, r, i).fill(this.fillArg(this.fillStyle)), this.doc.restore();
  }
  strokeRect(t, n, r, i) {
    this.doc.save(), this.doc.strokeOpacity(this.globalAlpha).lineWidth(this.lineWidth), this.applyDash(), this.doc.rect(t, n, r, i).stroke(this.fillArg(this.strokeStyle)), this.doc.restore();
  }
  clearRect() {
  }
  clip() {
    this.replayPath(), this.doc.clip();
  }
  // ---- gradients -----------------------------------------------------------
  createLinearGradient(t, n, r, i) {
    return new Ff("linear", [t, n, r, i]);
  }
  createRadialGradient(t, n, r, i, a, o) {
    return new Ff("radial", [t, n, r, i, a, o]);
  }
  // ---- text ----------------------------------------------------------------
  setPdfFont() {
    const t = up(this.font), n = this.resolveFont(t.family, t.bold, t.italic);
    return this.doc.font(n).fontSize(t.sizePx), t.sizePx;
  }
  measureText(t) {
    return this.setPdfFont(), { width: this.doc.widthOfString(t) };
  }
  fillText(t, n, r) {
    this.setPdfFont();
    let i = n;
    if (this.textAlign === "center" || this.textAlign === "right" || this.textAlign === "end") {
      const a = this.doc.widthOfString(t);
      i = this.textAlign === "center" ? n - a / 2 : n - a;
    }
    this.doc.save(), this.doc.fillOpacity(this.globalAlpha), this.doc.fillColor(this.fillArg(this.fillStyle)), this.doc.text(t, i, r, { lineBreak: !1, baseline: this.textBaseline }), this.doc.restore();
  }
  strokeText(t, n, r) {
    const i = this.fillStyle;
    this.fillStyle = this.strokeStyle, this.fillText(t, n, r), this.fillStyle = i;
  }
  // ---- images --------------------------------------------------------------
  drawImage() {
  }
}
function dp(e, t, n, r, i, a, o, s) {
  const f = new hp(e, o);
  e.save(), e.translate(t, n), e.rect(0, 0, r.width, r.height).clip();
  try {
    return i.paint(f, r, a), !0;
  } catch (h) {
    return console.error(`[canvas-word] custom block "${i.type}" paint() threw during PDF export`, h), s("custom-block-paint-failed", i.type), !1;
  } finally {
    f.balance(), e.restore();
  }
}
function kf(e, t, n, r, i, a) {
  if (a.underlineStyle === "single") {
    e.rect(t, n, r, aa(i)).fill(a.underlineColor);
    return;
  }
  const o = Oc(a.underlineStyle, i), s = n + o.thickness / 2;
  if (e.save(), e.lineWidth(o.thickness).strokeColor(a.underlineColor), o.dash.length === 2 ? e.dash(o.dash[0], { space: o.dash[1] }) : o.dash.length > 2 && e.addContent(`[${o.dash.map((f) => Number(f.toFixed(2))).join(" ")}] 0 d`), o.wave) {
    const f = Ic(t, s, r, i);
    e.moveTo(f[0].x, f[0].y);
    for (let h = 1; h < f.length; h++) e.lineTo(f[h].x, f[h].y);
    e.stroke();
  } else if (e.moveTo(t, s).lineTo(t + r, s).stroke(), o.double) {
    const f = Fc(o.thickness);
    e.moveTo(t, s + f).lineTo(t + r, s + f).stroke();
  }
  e.undash(), e.restore();
}
const ar = (e) => (e.split(",")[0] ?? "sans-serif").trim();
function pp(e, t) {
  const { doc: n } = e;
  for (const r of t) {
    const i = r.style, a = e.font(ar(i.fontFamily), !!i.bold, !!i.italic);
    n.font(a).fontSize(i.fontSizePx).fillColor(i.color).text(r.text, r.x, r.baseline, { lineBreak: !1, baseline: "alphabetic" });
  }
}
function dr(e, t) {
  const { doc: n } = e;
  if (t.image) {
    const i = e.image(t.image.src), { width: a, height: o, clip: s, crop: f, rotation: h } = t.image;
    if (s && (n.save(), n.rect(s.x, s.y, s.width, s.height).clip()), h && (n.save(), n.rotate(h, { origin: [t.x + a / 2, t.y + o / 2] })), i)
      try {
        if (f) {
          const p = Math.max(1e-4, 1 - f.left - f.right), d = Math.max(1e-4, 1 - f.top - f.bottom), b = a / p, L = o / d;
          n.save(), n.rect(t.x, t.y, a, o).clip();
          try {
            Mf(n, Lf(i), t.x - f.left * b, t.y - f.top * L, b, L);
          } finally {
            n.restore();
          }
        } else
          Mf(n, Lf(i), t.x, t.y, a, o);
      } catch {
        e.warn("image-format-unsupported", t.image.src), Bf(e, t.x, t.y, a, o);
      }
    else
      Bf(e, t.x, t.y, a, o);
    h && n.restore(), s && n.restore();
    return;
  }
  if (t.shape) {
    Ql(e, t.shape, t.x, t.y);
    return;
  }
  if (t.equation) {
    Jl(e, t.equation.box, t.x, t.y + t.equation.baseline, kc.color);
    return;
  }
  if (t.custom) {
    const i = Kf(t.custom.customType);
    if (i && i.pdf !== "raster") {
      dp(
        e.doc,
        t.x,
        t.y,
        { width: t.custom.width, height: t.custom.height },
        i,
        t.custom.data,
        (a, o, s) => e.font(a, o, s),
        e.warn
      );
      return;
    }
    e.warn("custom-block-not-rendered", t.custom.customType);
    return;
  }
  if (t.table) {
    const i = t.table.rows;
    for (const a of i)
      for (const o of a.cells)
        o.shading && n.rect(o.x, o.y, o.width, o.height).fill(o.shading);
    for (const a of i)
      for (const o of a.cells) {
        const s = o.contentClip;
        s && (n.save(), n.rect(s.x, s.y, s.width, s.height).clip());
        const f = o.rotation;
        f && (n.save(), n.translate(f.originX, f.originY), n.rotate(f.angle * 180 / Math.PI));
        for (const h of o.blocks) dr(e, h);
        f && n.restore(), s && n.restore();
      }
    for (const a of i)
      for (const o of a.cells) vp(e, o);
    return;
  }
  if (t.paraDecor?.shading) {
    const i = za(t.x, t.y, t.paraDecor);
    n.rect(i.x, i.y, i.width, i.height).fill(t.paraDecor.shading);
  }
  const r = t.lines[0];
  if (t.marker && r) {
    const i = t.marker.style, a = t.y + r.y + r.ascent, o = xc(t.marker.text, i.fontSizePx, t.marker.x, a);
    if (o)
      bp(n, o, i.color);
    else {
      const s = e.font(ar(i.fontFamily), !!i.bold, !!i.italic);
      n.font(s).fontSize(i.fontSizePx).fillColor(i.color).text(t.marker.text, t.marker.x, a, {
        lineBreak: !1,
        baseline: "alphabetic"
      });
    }
  }
  if (t.toc) {
    const i = t.lines[t.toc.lineIndex];
    if (i) {
      const o = t.y + i.y + i.ascent, s = t.toc.style, f = qa(s.color), h = e.font(ar(s.fontFamily), !!s.bold, !!s.italic);
      n.font(h).fontSize(s.fontSizePx).fillColor(f).text(t.toc.numText, t.toc.numX, o, { lineBreak: !1, baseline: "alphabetic" });
      const p = i.fragments[i.fragments.length - 1], d = t.x + (p ? p.x + p.width : 0) + $a, b = t.toc.numX - $a;
      b > d && (n.save(), n.lineWidth(1).strokeColor(yc).dash(Wa[0], { space: Wa[1] }), n.moveTo(d, o).lineTo(b, o).stroke(), n.undash().restore());
    }
    const a = e.destName?.({ blockId: t.toc.targetId });
    if (a)
      for (const o of t.lines) {
        const s = o.fragments[o.fragments.length - 1], f = Math.max(s ? t.x + s.x + s.width : t.x, t.toc.numX);
        f > t.x && n.goTo(t.x, t.y + o.y, f - t.x, o.height, a);
      }
  }
  for (const i of t.lines) {
    const a = t.y + i.y + i.ascent;
    if (i.leaders)
      for (const o of i.leaders) {
        n.save(), n.lineWidth(mc(o.fontSizePx)).strokeColor(qa(o.color));
        const s = bc(o.kind);
        s.length && n.dash(s[0], { space: s[1] }), n.moveTo(t.x + o.x1, a).lineTo(t.x + o.x2, a).stroke(), n.undash().restore();
      }
    gp(e, t, i, a);
  }
  if (t.paraDecor?.borders) {
    const i = t.paraDecor, a = i.borders, o = za(t.x, t.y, i), s = o.x, f = o.y, h = o.x + o.width, p = o.y + o.height;
    Mt(e, a.top, s, f, h, f, 0, 1), Mt(e, a.bottom, s, p, h, p, 0, -1), Mt(e, a.left, s, f, s, p, 1, 0), Mt(e, a.right, h, f, h, p, -1, 0);
  }
}
function Jl(e, t, n, r, i) {
  const { doc: a } = e, o = ar(Cc);
  for (const s of t.rules) a.rect(n + s.x, r + s.y, s.w, s.h).fill(i);
  for (const s of t.glyphs) {
    const f = e.font(o, s.bold, s.italic);
    a.font(f).fontSize(s.sizePx).fillColor(i).text(s.text, n + s.x, r + s.y, { lineBreak: !1, baseline: "alphabetic" });
  }
}
function gp(e, t, n, r) {
  const { doc: i } = e;
  for (const a of n.fragments) {
    if (a.equation) {
      const L = a.style, P = t.x + a.x;
      L.highlightColor && i.rect(P, t.y + n.y, a.width, n.height).fill(L.highlightColor);
      const q = Ha(L);
      Jl(e, a.equation, P, r, q.color);
      const D = aa(L.fontSizePx);
      if (q.underline && kf(i, P, r + Ga, a.width, L.fontSizePx, q), q.strike && i.rect(P, r + Za(L.fontSizePx), a.width, D).fill(q.color), q.externalLink && L.link)
        i.link(P, t.y + n.y, a.width, n.height, L.link);
      else if (L.link && L.link.startsWith("#")) {
        const w = e.destName?.({ anchor: L.link.slice(1) });
        w && i.goTo(P, t.y + n.y, a.width, n.height, w);
      }
      continue;
    }
    if (a.text.length === 0) continue;
    const o = a.style, s = t.x + a.x, f = _c(o), h = o.verticalAlign ? Math.round(o.fontSizePx * Sc) : o.fontSizePx;
    o.highlightColor && i.rect(s, t.y + n.y, a.width, n.height).fill(o.highlightColor);
    const p = Ha(o), d = Ec(o);
    if (e.textSegments) {
      const L = e.textSegments(a.text, ar(o.fontFamily), !!o.bold, !!o.italic);
      d !== 1 && i.save().scale(d, 1, { origin: [s, r + f] });
      const P = a.wordSpacingPx ?? 0;
      let q = s;
      for (const D of L) {
        i.font(D.pdfkitName).fontSize(h).fillColor(p.color).text(D.text, q, r + f, {
          lineBreak: !1,
          baseline: "alphabetic",
          wordSpacing: P
        });
        const w = P ? D.text.match(/ /g)?.length ?? 0 : 0;
        q += D.font.layout(D.text).advanceWidth * (h / D.font.unitsPerEm) + w * P;
      }
      d !== 1 && i.restore();
    } else {
      const L = e.font(ar(o.fontFamily), !!o.bold, !!o.italic);
      d !== 1 && i.save().scale(d, 1, { origin: [s, r + f] }), i.font(L).fontSize(h).fillColor(p.color).text(a.text, s, r + f, {
        lineBreak: !1,
        baseline: "alphabetic",
        wordSpacing: a.wordSpacingPx ?? 0
      }), d !== 1 && i.restore();
    }
    const b = aa(o.fontSizePx);
    if (p.underline && kf(i, s, r + f + Ga, a.width, o.fontSizePx, p), p.strike && i.rect(s, r + f + Za(o.fontSizePx), a.width, b).fill(p.color), o.doubleStrikethrough)
      for (const L of Ac(o.fontSizePx))
        i.rect(s, r + f + L, a.width, b).fill(p.color);
    if (p.externalLink && o.link)
      i.link(s, t.y + n.y, a.width, n.height, o.link);
    else if (o.link && o.link.startsWith("#")) {
      const L = e.destName?.({ anchor: o.link.slice(1) });
      L && i.goTo(s, t.y + n.y, a.width, n.height, L);
    }
  }
}
function Bf(e, t, n, r, i) {
  e.doc.rect(t, n, r, i).fill(wc);
}
function xp(e, t, n, r, i, a, o) {
  const s = (f) => {
    e.moveTo(f[0][0], f[0][1]);
    for (let h = 1; h < f.length; h++) e.lineTo(f[h][0], f[h][1]);
    e.closePath();
  };
  switch (t) {
    case "ellipse":
      e.ellipse(n + i / 2, r + a / 2, i / 2, a / 2);
      return;
    case "line":
      e.moveTo(n, r).lineTo(n + i, r + a);
      return;
    case "roundRect":
      e.roundedRect(n, r, i, a, Gc(i, a, o));
      return;
    case "triangle":
      s([[n + i / 2, r], [n + i, r + a], [n, r + a]]);
      return;
    case "diamond":
      s([[n + i / 2, r], [n + i, r + a / 2], [n + i / 2, r + a], [n, r + a / 2]]);
      return;
    case "rightArrow": {
      const f = Math.min(0.4 * i, i), h = r + a * 0.25, p = r + a * 0.75;
      s([[n, h], [n + i - f, h], [n + i - f, r], [n + i, r + a / 2], [n + i - f, r + a], [n + i - f, p], [n, p]]);
      return;
    }
    case "leftArrow": {
      const f = Math.min(0.4 * i, i), h = r + a * 0.25, p = r + a * 0.75;
      s([[n + i, h], [n + f, h], [n + f, r], [n, r + a / 2], [n + f, r + a], [n + f, p], [n + i, p]]);
      return;
    }
    case "pentagon":
      s([[n + i / 2, r], [n + i, r + a * 0.38], [n + i * 0.82, r + a], [n + i * 0.18, r + a], [n, r + a * 0.38]]);
      return;
    case "hexagon":
      s([[n + i * 0.25, r], [n + i * 0.75, r], [n + i, r + a / 2], [n + i * 0.75, r + a], [n + i * 0.25, r + a], [n, r + a / 2]]);
      return;
    case "star5": {
      const f = n + i / 2, h = r + a / 2, p = [];
      for (let d = 0; d < 10; d++) {
        const b = -Math.PI / 2 + d * Math.PI / 5, L = (d % 2 === 0 ? 0.5 : 0.38) * i, P = (d % 2 === 0 ? 0.5 : 0.38) * a;
        p.push([f + L * Math.cos(b), h + P * Math.sin(b)]);
      }
      s(p);
      return;
    }
    case "parallelogram":
      s([[n + i * 0.25, r], [n + i, r], [n + i * 0.75, r + a], [n, r + a]]);
      return;
    case "trapezoid":
      s([[n + i * 0.25, r], [n + i * 0.75, r], [n + i, r + a], [n, r + a]]);
      return;
    case "upArrow": {
      const f = Math.min(0.4 * a, a), h = n + i * 0.25, p = n + i * 0.75;
      s([[h, r + a], [h, r + f], [n, r + f], [n + i / 2, r], [n + i, r + f], [p, r + f], [p, r + a]]);
      return;
    }
    case "downArrow": {
      const f = Math.min(0.4 * a, a), h = n + i * 0.25, p = n + i * 0.75;
      s([[h, r], [h, r + a - f], [n, r + a - f], [n + i / 2, r + a], [n + i, r + a - f], [p, r + a - f], [p, r]]);
      return;
    }
    default:
      e.rect(n, r, i, a);
  }
}
function yp(e, t, n, r, i, a) {
  for (const o of t.segments)
    switch (o.type) {
      case "moveTo":
        e.moveTo(n + o.x * i, r + o.y * a);
        break;
      case "lineTo":
        e.lineTo(n + o.x * i, r + o.y * a);
        break;
      case "cubicBezierTo":
        e.bezierCurveTo(n + o.x1 * i, r + o.y1 * a, n + o.x2 * i, r + o.y2 * a, n + o.x * i, r + o.y * a);
        break;
      case "close":
        e.closePath();
        break;
    }
}
function mp(e, t, n, r) {
  const { fill: i, stroke: a } = Rc(t), o = t.width, s = t.height, f = () => {
    t.custom ? yp(e, t.custom, n, r, o, s) : xp(e, t.preset, n, r, o, s, t.adjust);
  };
  e.save(), t.rotation && e.rotate(t.rotation, { origin: [n + o / 2, r + s / 2] }), i && (t.custom || t.preset !== "line") && (f(), e.fill(i)), a && (f(), e.lineWidth(a.widthPx), a.dash.length === 2 ? e.dash(a.dash[0], { space: a.dash[1] }) : a.dash.length > 2 && e.addContent(`[${a.dash.map((h) => Number(h.toFixed(2))).join(" ")}] 0 d`), e.stroke(a.color), e.undash()), e.restore();
}
function Ql(e, t, n, r) {
  const { doc: i } = e;
  if (t.children) {
    const o = t.rotation;
    o && i.save().rotate(o, { origin: [n + t.width / 2, r + t.height / 2] });
    for (const s of t.children) Ql(e, s.shape, n + s.x, r + s.y);
    o && i.restore();
    return;
  }
  mp(i, t, n, r);
  const a = t.text;
  if (a && a.blocks.length > 0) {
    i.save(), t.rotation && i.rotate(t.rotation, { origin: [n + t.width / 2, r + t.height / 2] }), i.rect(n, r, t.width, t.height).clip(), i.translate(n + a.offsetX, r + a.offsetY);
    for (const o of a.blocks) dr(e, o);
    i.restore();
  }
}
function bp(e, t, n) {
  t.kind === "square" ? e.rect(t.x, t.y, t.size, t.size).fill(n) : t.kind === "ring" ? e.save().lineWidth(t.lineWidth).circle(t.cx, t.cy, t.r).stroke(n).restore() : e.circle(t.cx, t.cy, t.r).fill(n);
}
function Mf(e, t, n, r, i, a) {
  const o = wp(t);
  if (o) {
    const s = e.openImage(t);
    s.colorSpace = o, e.image(s, n, r, { width: i, height: a });
  } else
    e.image(t, n, r, { width: i, height: a });
}
function wp(e) {
  if (e.length < 4 || e[0] !== 255 || e[1] !== 216) return;
  let t = 2;
  for (; t < e.length - 8; ) {
    if (e[t] !== 255) {
      t++;
      continue;
    }
    const n = e[t + 1];
    if (t += 2, n >= 192 && n <= 207 && n !== 196 && n !== 200 && n !== 204) {
      const r = e[t + 7];
      return r === 1 ? "DeviceGray" : r === 4 ? "DeviceCMYK" : "DeviceRGB";
    }
    t += e[t] << 8 | e[t + 1];
  }
}
function vp(e, t) {
  const { doc: n } = e, { x: r, y: i, width: a, height: o } = t;
  if (t.borders === void 0) {
    n.undash().lineWidth(1).strokeColor(vc), n.rect(r + 0.5, i + 0.5, a, o).stroke();
    return;
  }
  const s = t.borders;
  Mt(e, s.top, r, i, r + a, i, 0, 1), Mt(e, s.bottom, r, i + o, r + a, i + o, 0, -1), Mt(e, s.left, r, i, r, i + o, 1, 0), Mt(e, s.right, r + a, i, r + a, i + o, -1, 0);
}
function Mt(e, t, n, r, i, a, o, s) {
  if (!t) return;
  const { doc: f } = e, h = Pc(t.widthPx);
  f.lineWidth(h).strokeColor(t.color);
  const p = Tc(t.style, h);
  p.length ? f.dash(p[0], { space: p[1] }) : f.undash();
  const d = r === a, b = Math.round(h) % 2 ? 0.5 : 0, L = d ? 0 : b, P = d ? b : 0, q = (D, w) => {
    f.moveTo(n + L + D, r + P + w).lineTo(i + L + D, a + P + w).stroke();
  };
  if (q(0, 0), t.style === "double") {
    const D = Bc(h);
    q(o * D, s * D);
  }
  f.undash();
}
function Lf(e) {
  return $e.isBuffer(e) ? e : $e.from(e.buffer, e.byteOffset, e.byteLength);
}
const ur = 72 / 96;
async function _p(e, t = {}) {
  const n = Xf();
  try {
    return Or(n), t.fonts && (n.register(t.fonts.defs), Hf(t.fonts.faces)), await Sp(e, t, n);
  } finally {
    Gf(n), Or(Vf());
  }
}
async function Sp(e, t, n) {
  await Zf();
  const { createLayoutEngine: r } = await import("./engine-Bc1NToOb.js"), i = r(n, t.cjk).layout(e), a = new Yl(), o = t.images ?? {}, s = new Xr({ autoFirstPage: !1, compress: !0, font: !1 }), f = Ap(s), h = /* @__PURE__ */ new Set(), p = (x, y, E) => {
    const F = Ua(x, y, E);
    return h.has(F.file) || (s.registerFont(F.file, ia(F.bytes)), h.add(F.file), F.substituted && a.warn("font-substituted", x)), F.file;
  }, d = /* @__PURE__ */ new Set();
  for (const x of Object.values(e.bookmarks ?? {})) d.add(x.start.blockId);
  for (const x of e.blocks)
    x.kind === "paragraph" && x.style.tocEntry && d.add(x.style.tocEntry.targetId);
  const b = /* @__PURE__ */ new Map(), L = (x, y) => {
    for (const E of x)
      if (b.has(E.blockId) || b.set(E.blockId, { pageIndex: y, y: E.y }), E.table) for (const F of E.table.rows) for (const N of F.cells) L(N.blocks, y);
  };
  for (const x of i.pages) L(x.blocks, x.index);
  const P = (x) => d.has(x) && b.has(x) ? `b_${x}` : void 0, q = /* @__PURE__ */ new Map();
  for (const x of d) {
    const y = b.get(x);
    if (!y) continue;
    let E = q.get(y.pageIndex);
    E || q.set(y.pageIndex, E = []), E.push({ name: `b_${x}`, y: y.y });
  }
  const D = {
    doc: s,
    font: p,
    textSegments: (x, y, E, F) => {
      const N = Ua(y, E, F);
      return h.has(N.file) || (s.registerFont(N.file, ia(N.bytes)), h.add(N.file), N.substituted && a.warn("font-substituted", y)), pc(x, N).map((S) => (h.has(S.face.file) || (s.registerFont(S.face.file, ia(S.face.bytes)), h.add(S.face.file)), { text: S.text, pdfkitName: S.face.file, font: S.face.font }));
    },
    image: (x) => o[x],
    warn: (x, y) => a.warn(x, y),
    destName: (x) => {
      const y = x.blockId ?? (x.anchor ? e.bookmarks?.[x.anchor]?.start.blockId : void 0);
      return y ? P(y) : void 0;
    }
  };
  for (const x of i.pages) {
    s.addPage({ size: [x.widthPx * ur, x.heightPx * ur], margin: 0 });
    for (const y of q.get(x.index) ?? [])
      s.addNamedDestination(y.name, "XYZ", null, y.y * ur, null);
    if (s.save(), s.scale(ur), s.rect(0, 0, x.widthPx, x.heightPx).fill(x.pageColorHex ?? "#ffffff"), x.pageBorders) {
      for (const y of Mc(x.pageBorders, x.widthPx, x.heightPx, x.marginPx))
        s.lineWidth(y.widthPx).strokeColor(y.color), y.dash.length ? s.dash(y.dash[0], { space: y.dash[1] ?? y.dash[0] }) : s.undash(), s.moveTo(y.x1, y.y1).lineTo(y.x2, y.y2).stroke();
      s.undash();
    }
    for (const y of x.blocks) dr(D, y);
    if (x.columnSeparatorsX) {
      s.undash().lineWidth(1).strokeColor(Lc);
      for (const y of x.columnSeparatorsX)
        s.moveTo(y + 0.5, x.contentTopPx).lineTo(y + 0.5, x.contentBottomPx).stroke();
    }
    for (const y of [x.footnoteRuleY, x.endnoteRuleY]) {
      if (y === void 0) continue;
      const E = x.widthPx - x.marginPx.left - x.marginPx.right;
      s.undash().lineWidth(1).strokeColor(Dc), s.moveTo(x.marginPx.left, y + 0.5).lineTo(x.marginPx.left + E * Nc, y + 0.5).stroke();
    }
    if (x.lineNumbers && pp(D, x.lineNumbers), x.header) for (const y of x.header) dr(D, y);
    if (x.footer) for (const y of x.footer) dr(D, y);
    s.restore();
  }
  return Ep(s, e, b), s.end(), { bytes: await f, warnings: a.list() };
}
function Ep(e, t, n) {
  const r = jc(t, void 0, 9);
  if (r.length === 0) return;
  const i = [];
  for (const { block: a, level: o } of r) {
    const s = n.get(a.id);
    if (!s) continue;
    for (; i.length > 0 && i[i.length - 1].level >= o; ) i.pop();
    const f = i.length > 0 ? i[i.length - 1].item : e.outline, h = Uc(a.runs).trim() || "(untitled)", p = { pageNumber: s.pageIndex, top: s.y * ur, fit: !1, expanded: !0 }, d = f.addItem(h, p);
    i.push({ level: o, item: d });
  }
}
function Ap(e) {
  return new Promise((t, n) => {
    const r = [];
    e.on("data", (i) => r.push(i)), e.on("end", () => {
      let i = 0;
      for (const s of r) i += s.length;
      const a = new Uint8Array(i);
      let o = 0;
      for (const s of r)
        a.set(s, o), o += s.length;
      t(a);
    }), e.on("error", n);
  });
}
function ia(e) {
  return $e.isBuffer(e) ? e : $e.from(e.buffer, e.byteOffset, e.byteLength);
}
const xt = "http://schemas.openxmlformats.org/officeDocument/2006/relationships", ct = {
  hyperlink: `${xt}/hyperlink`,
  image: `${xt}/image`,
  header: `${xt}/header`,
  footer: `${xt}/footer`,
  styles: `${xt}/styles`,
  numbering: `${xt}/numbering`,
  footnotes: `${xt}/footnotes`,
  endnotes: `${xt}/endnotes`,
  settings: `${xt}/settings`,
  officeDocument: `${xt}/officeDocument`
};
class Df {
  rels = [];
  n = 0;
  add(t, n, r) {
    const i = `rId${++this.n}`;
    return this.rels.push(r ? { id: i, type: t, target: n, external: r } : { id: i, type: t, target: n }), i;
  }
  list() {
    return this.rels;
  }
  isEmpty() {
    return this.rels.length === 0;
  }
}
function Nf(e) {
  const t = e.map(
    (n) => T("Relationship", {
      Id: n.id,
      Type: n.type,
      Target: n.target,
      TargetMode: n.external ? "External" : void 0
    })
  ).join("");
  return _t + T("Relationships", { xmlns: "http://schemas.openxmlformats.org/package/2006/relationships" }, t);
}
function ec(e) {
  const t = T("m:oMath", void 0, e.root.children.map(La).join(""));
  return e.display ? T("m:oMathPara", void 0, t) : t;
}
function jf(e) {
  switch (e) {
    case void 0:
    case "italic":
      return { sty: "i" };
    case "bold":
      return { sty: "b" };
    case "bold-italic":
      return { sty: "bi" };
    case "normal":
      return { sty: "p" };
    case "double-struck":
      return { sty: "p", scr: "double-struck" };
    case "script":
      return { sty: "p", scr: "script" };
    case "bold-script":
      return { sty: "b", scr: "script" };
    case "fraktur":
      return { sty: "p", scr: "fraktur" };
    case "bold-fraktur":
      return { sty: "b", scr: "fraktur" };
    case "sans-serif":
      return { sty: "p", scr: "sans-serif" };
    case "bold-sans-serif":
      return { sty: "b", scr: "sans-serif" };
    case "sans-serif-italic":
      return { sty: "i", scr: "sans-serif" };
    case "sans-serif-bold-italic":
      return { sty: "bi", scr: "sans-serif" };
    case "monospace":
      return { sty: "p", scr: "monospace" };
  }
}
const Pp = (e) => /^\s|\s$|\s\s/.test(e) || e.includes("	");
function Yt(e, t, n, r = !1) {
  const i = n ? T("m:scr", { "m:val": n }) : "", a = t === "i" && !r ? "" : T("m:sty", { "m:val": t }), o = i + a, s = o ? T("m:rPr", void 0, o) : "", f = T("m:t", Pp(e) ? { "xml:space": "preserve" } : void 0, el(e));
  return T("m:r", void 0, s + f);
}
function Tp(e) {
  const t = e ?? 0.25;
  if (t <= 0) return "";
  const n = Math.max(1, Math.round(t / 0.25));
  return Yt(" ".repeat(n), "p");
}
const tt = (e, t) => T(e, void 0, La(t));
function tc(e) {
  switch (e.type) {
    case "op":
    case "ident":
    case "text":
    case "number":
      return e.text;
    case "row":
      return e.children[0] ? tc(e.children[0]) : "";
    default:
      return "";
  }
}
function La(e) {
  switch (e.type) {
    case "row":
      return e.children.map(La).join("");
    case "ident": {
      const { sty: t, scr: n } = jf(e.variant);
      return Yt(e.text, t, n);
    }
    case "number": {
      if (!e.variant) return Yt(e.text, "p");
      const { sty: t, scr: n } = jf(e.variant);
      return Yt(e.text, t, n, !0);
    }
    case "op":
    case "text":
      return Yt(e.text, "p");
    case "space":
      return Tp(e.widthEm);
    case "frac": {
      const t = e.thickness === "0" ? "noBar" : e.bevelled ? "skw" : void 0, n = t ? T("m:fPr", void 0, T("m:type", { "m:val": t })) : "";
      return T("m:f", void 0, n + tt("m:num", e.num) + tt("m:den", e.den));
    }
    case "script":
      return e.sub && e.sup ? T("m:sSubSup", void 0, tt("m:e", e.base) + tt("m:sub", e.sub) + tt("m:sup", e.sup)) : e.sup ? T("m:sSup", void 0, tt("m:e", e.base) + tt("m:sup", e.sup)) : T("m:sSub", void 0, tt("m:e", e.base) + tt("m:sub", e.sub));
    case "radical": {
      const t = e.index ? "" : T("m:radPr", void 0, T("m:degHide", { "m:val": "1" })), n = e.index ? tt("m:deg", e.index) : T("m:deg");
      return T("m:rad", void 0, t + n + tt("m:e", e.radicand));
    }
    case "fenced": {
      const t = T(
        "m:dPr",
        void 0,
        T("m:begChr", { "m:val": e.open }) + T("m:endChr", { "m:val": e.close }) + (e.separators !== void 0 ? T("m:sepChr", { "m:val": e.separators }) : "")
      );
      return T("m:d", void 0, t + tt("m:e", e.child));
    }
    case "limit": {
      if (e.over && e.accent && !e.under) {
        const n = T("m:accPr", void 0, T("m:chr", { "m:val": tc(e.over) || "̂" }));
        return T("m:acc", void 0, n + tt("m:e", e.base));
      }
      const t = e.under ? T("m:limLow", void 0, tt("m:e", e.base) + tt("m:lim", e.under)) : void 0;
      if (e.over) {
        const n = t ? T("m:e", void 0, t) : tt("m:e", e.base);
        return T("m:limUpp", void 0, n + tt("m:lim", e.over));
      }
      return t ?? tt("m:e", e.base);
    }
    case "nary": {
      const t = T(
        "m:naryPr",
        void 0,
        T("m:chr", { "m:val": e.op }) + (e.sub ? "" : T("m:subHide", { "m:val": "1" })) + (e.sup ? "" : T("m:supHide", { "m:val": "1" }))
      ), n = e.sub ? tt("m:sub", e.sub) : T("m:sub"), r = e.sup ? tt("m:sup", e.sup) : T("m:sup");
      return T("m:nary", void 0, t + n + r + tt("m:e", e.body));
    }
    case "matrix":
      return T(
        "m:m",
        void 0,
        e.rows.map((t) => T("m:mr", void 0, t.map((n) => tt("m:e", n)).join(""))).join("")
      );
    case "phantom": {
      const t = T("m:phantPr", void 0, T("m:show", { "m:val": "0" }));
      return T("m:phant", void 0, t + tt("m:e", e.child));
    }
    case "unknown":
      return e.omml ?? Yt("?", "p");
  }
}
function Mr(e) {
  if (e.length === 0) return "";
  const t = e.split("	");
  let n = "";
  return t.forEach((r, i) => {
    i > 0 && (n += T("w:tab")), r.length > 0 && (n += tl(r));
  }), n;
}
const Uf = /\{(page(?::(?:roman|Roman|alpha|Alpha))?|pages)\}/g, rc = /\{(?:page(?::(?:roman|Roman|alpha|Alpha))?|pages)\}/;
function Rp(e) {
  if (e === "pages") return " NUMPAGES \\* MERGEFORMAT ";
  const t = e.includes(":") ? e.slice(e.indexOf(":") + 1) : void 0;
  return ` PAGE${t === "roman" ? " \\* roman" : t === "Roman" ? " \\* ROMAN" : t === "alpha" ? " \\* alphabetic" : t === "Alpha" ? " \\* ALPHABETIC" : ""} \\* MERGEFORMAT `;
}
function Cp(e, t) {
  let n = "", r = 0;
  Uf.lastIndex = 0;
  let i;
  for (; (i = Uf.exec(e)) !== null; )
    i.index > r && (n += T("w:r", void 0, t + Mr(e.slice(r, i.index)))), n += T("w:fldSimple", { "w:instr": Rp(i[1]) }, T("w:r", void 0, t)), r = i.index + i[0].length;
  return r < e.length && (n += T("w:r", void 0, t + Mr(e.slice(r)))), n;
}
function Cr(e, t) {
  const n = e.style;
  if (n.equation) {
    const a = ec({ root: n.equation.root, display: !1 });
    if (n.link) {
      if (n.link.startsWith("#")) return T("w:hyperlink", { "w:anchor": n.link.slice(1) }, a);
      const o = t.rels.add(ct.hyperlink, n.link, !0);
      return T("w:hyperlink", { "r:id": o }, a);
    }
    return a;
  }
  const r = Nr(n);
  if (n.symbol)
    return T("w:r", void 0, r + T("w:sym", { "w:font": n.symbol.font, "w:char": n.symbol.char }));
  if (n.footnoteRef) {
    const a = n.footnoteRef.replace(/^fn/, "");
    return T("w:r", void 0, r + T("w:footnoteReference", { "w:id": a }));
  }
  if (n.endnoteRef) {
    const a = n.endnoteRef.replace(/^en/, "");
    return T("w:r", void 0, r + T("w:endnoteReference", { "w:id": a }));
  }
  if (t.fieldTokens && !n.link && rc.test(e.text))
    return Cp(e.text, r);
  const i = T("w:r", void 0, r + Mr(e.text));
  if (n.link) {
    if (n.link.startsWith("#")) return T("w:hyperlink", { "w:anchor": n.link.slice(1) }, i);
    const a = t.rels.add(ct.hyperlink, n.link, !0);
    return T("w:hyperlink", { "r:id": a }, i);
  }
  return i;
}
function pa(e, t) {
  return nc(e, 0, t);
}
function nc(e, t, n) {
  let r = "", i = 0;
  for (; i < e.length; ) {
    const a = e[i].style.sdtPath;
    if (!a || a.length <= t) {
      const o = [];
      for (; i < e.length && (e[i].style.sdtPath?.length ?? 0) <= t; ) o.push(e[i++]);
      r += ic(o, n);
    } else {
      const o = a[t], s = [];
      for (; i < e.length && e[i].style.sdtPath?.[t] === o; ) s.push(e[i++]);
      r += T("w:sdt", void 0, ac(n.sdts[o]) + T("w:sdtContent", void 0, nc(s, t + 1, n)));
    }
  }
  return r;
}
function ic(e, t) {
  let n = "", r = 0;
  for (; r < e.length; ) {
    const i = e[r].style.fieldId, a = i ? t.fields?.[i] : void 0;
    if (i && a && a.kind === "builtin") {
      let o = r;
      const s = [];
      for (; o < e.length && e[o].style.fieldId === i; ) s.push(e[o++]);
      const f = a.spec?.type === "PAGE" || a.spec?.type === "NUMPAGES", h = s.map((p) => T("w:r", void 0, Nr(p.style) + (f ? "" : Mr(p.text)))).join("");
      n += ut("begin") + Vr(a.instruction) + ut("separate") + h + ut("end"), r = o;
    } else
      n += Cr(e[r], t), r++;
  }
  return n;
}
function ac(e) {
  if (!e) return T("w:sdtPr");
  const t = [];
  if (e.alias && t.push(T("w:alias", { "w:val": e.alias })), e.tag && t.push(T("w:tag", { "w:val": e.tag })), e.lockContent || e.lockControl) {
    const n = e.lockContent && e.lockControl ? "sdtContentLocked" : e.lockContent ? "contentLocked" : "sdtLocked";
    t.push(T("w:lock", { "w:val": n }));
  }
  if (e.placeholder && t.push(T("w:showingPlcHdr")), e.type === "plainText") t.push(T("w:text"));
  else if (e.type === "dropDown" || e.type === "comboBox") {
    const n = (e.listItems ?? []).map((r) => T("w:listItem", { "w:displayText": r.display, "w:value": r.value })).join("");
    t.push(T(e.type === "dropDown" ? "w:dropDownList" : "w:comboBox", void 0, n));
  } else if (e.type === "date")
    t.push(T("w:date", void 0, e.dateFormat ? T("w:dateFormat", { "w:val": e.dateFormat }) : ""));
  else if (e.type === "checkbox") {
    const n = [T("w14:checked", { "w14:val": e.checked ? "1" : "0" })];
    e.checkedSymbol && n.push(T("w14:checkedState", { "w14:font": e.checkedSymbol.font, "w14:val": e.checkedSymbol.val })), e.uncheckedSymbol && n.push(T("w14:uncheckedState", { "w14:font": e.uncheckedSymbol.font, "w14:val": e.uncheckedSymbol.val })), t.push(T("w14:checkbox", void 0, n.join("")));
  }
  return T("w:sdtPr", void 0, t.join(""));
}
function oc(e, t, n) {
  const r = [];
  if (e.namedStyle && r.push(T("w:pStyle", { "w:val": e.namedStyle })), e.list) {
    const i = t.listIdMap.get(e.list.listId) ?? 0;
    r.push(T("w:numPr", void 0, T("w:ilvl", { "w:val": e.list.level }) + T("w:numId", { "w:val": i })));
  } else e.listCleared && r.push(T("w:numPr", void 0, T("w:numId", { "w:val": 0 })));
  return e.pageBreakBefore && r.push(T("w:pageBreakBefore")), e.keepWithNext && r.push(T("w:keepNext")), e.keepLinesTogether && r.push(T("w:keepLines")), e.widowControl !== void 0 && r.push(T("w:widowControl", e.widowControl ? void 0 : { "w:val": "0" })), e.suppressLineNumbers !== void 0 && r.push(T("w:suppressLineNumbers", e.suppressLineNumbers ? void 0 : { "w:val": "0" })), e.mirrorIndents !== void 0 && r.push(T("w:mirrorIndents", e.mirrorIndents ? void 0 : { "w:val": "0" })), e.adjustRightInd !== void 0 && r.push(T("w:adjustRightInd", e.adjustRightInd ? void 0 : { "w:val": "0" })), e.snapToGrid !== void 0 && r.push(T("w:snapToGrid", e.snapToGrid ? void 0 : { "w:val": "0" })), e.suppressAutoHyphens !== void 0 && r.push(T("w:suppressAutoHyphens", e.suppressAutoHyphens ? void 0 : { "w:val": "0" })), e.kinsoku !== void 0 && r.push(T("w:kinsoku", e.kinsoku ? void 0 : { "w:val": "0" })), e.overflowPunct !== void 0 && r.push(T("w:overflowPunct", e.overflowPunct ? void 0 : { "w:val": "0" })), e.wordWrap !== void 0 && r.push(T("w:wordWrap", e.wordWrap ? void 0 : { "w:val": "0" })), e.topLinePunct !== void 0 && r.push(T("w:topLinePunct", e.topLinePunct ? void 0 : { "w:val": "0" })), e.autoSpaceDE !== void 0 && r.push(T("w:autoSpaceDE", e.autoSpaceDE ? void 0 : { "w:val": "0" })), e.autoSpaceDN !== void 0 && r.push(T("w:autoSpaceDN", e.autoSpaceDN ? void 0 : { "w:val": "0" })), e.textAlignment && r.push(T("w:textAlignment", { "w:val": e.textAlignment })), e.borders ? r.push(Kc(e.borders)) : e.bordersCleared && r.push(T("w:pBdr")), e.shading ? r.push(xa(e.shading)) : e.shadingCleared && r.push(Yf()), r.push(...Yc(e)), n && r.push(Nr(n)), e.sectionBreak && r.push(uc(e.sectionBreak.props, t, () => "", !1, e.sectionBreak.type)), T("w:pPr", void 0, Dr(r, Jc).join(""));
}
const _r = (e) => e.kind === "start" ? T("w:bookmarkStart", { "w:id": e.id, "w:name": e.name ?? "" }) : T("w:bookmarkEnd", { "w:id": e.id });
function Op(e, t) {
  const n = e.runs.every((P) => P.text.length === 0) && !e.runs.some((P) => P.style.footnoteRef), r = n && e.runs[0] ? e.runs[0].style : void 0, i = oc(e.style, t, r), a = n ? [] : e.runs, o = t.bookmarksByBlock.get(e.id), s = Fp(e, t);
  if (!o || o.length === 0)
    return T("w:p", s, i + pa(a, t));
  if (a.some((P) => P.style.sdtPath?.length)) {
    const P = o.filter((D) => D.kind === "start").map(_r).join(""), q = o.filter((D) => D.kind === "end").map(_r).join("");
    return P + T("w:p", s, i + pa(a, t)) + q;
  }
  const f = [...o].sort((P, q) => P.offset - q.offset || (P.kind === "end" ? -1 : 1));
  let h = i, p = 0, d = 0;
  const b = (P) => {
    for (; d < f.length && f[d].offset <= P; ) h += _r(f[d++]);
  };
  let L = 0;
  for (; L < a.length; ) {
    b(p);
    const P = a[L].style.fieldId, q = P ? t.fields?.[P] : void 0;
    if (P && q && q.kind === "builtin") {
      const D = [];
      for (; L < a.length && a[L].style.fieldId === P; )
        D.push(a[L]), p += a[L].text.length, L++;
      h += ic(D, t);
    } else {
      const D = a[L], w = p + D.text.length;
      if (!!!(D.style.equation || D.style.symbol || D.style.footnoteRef || D.style.endnoteRef || t.fieldTokens && rc.test(D.text)) && d < f.length && f[d].offset < w) {
        let y = p;
        for (; d < f.length && f[d].offset < w; ) {
          const E = f[d].offset;
          E > y && (h += Cr({ ...D, text: D.text.slice(y - p, E - p) }, t)), b(E), y = E;
        }
        y < w && (h += Cr({ ...D, text: D.text.slice(y - p) }, t));
      } else
        h += Cr(D, t);
      p = w, L++;
    }
  }
  for (b(p); d < f.length; ) h += _r(f[d++]);
  return T("w:p", s, h);
}
function Fp(e, t) {
  if (!e.paraId || t.seenParaIds.has(e.paraId)) return;
  t.seenParaIds.add(e.paraId);
  const n = { "w14:paraId": e.paraId };
  return e.textId && (n["w14:textId"] = e.textId), n;
}
function sc(e, t) {
  const n = e?.anchorId;
  if (!n || t.seenDrawingIds.has(n)) return {};
  t.seenDrawingIds.add(n);
  const r = { "wp14:anchorId": n };
  return e?.editId && (r["wp14:editId"] = e.editId), r;
}
function Da(e, t) {
  const n = t, r = Xt("top", t.top) + Xt("left", t.left) + Xt("bottom", t.bottom) + Xt("right", t.right) + Xt("insideH", n.insideH) + Xt("insideV", n.insideV);
  return T(e, void 0, r);
}
function zf(e, t, n = !1) {
  const r = [];
  if (e.preferredWidth) {
    const o = e.preferredWidth;
    r.push(
      o.type === "pct" ? T("w:tcW", { "w:w": Math.round(o.px * 5e3), "w:type": "pct" }) : T("w:tcW", { "w:w": Je(o.px), "w:type": "dxa" })
    );
  }
  if (e.colSpan && e.colSpan > 1 && r.push(T("w:gridSpan", { "w:val": e.colSpan })), n && r.push(T("w:vMerge", { "w:val": "restart" })), e.shading ? r.push(xa(e.shading)) : e.shadingCleared && r.push(Yf()), e.borders && r.push(Da("w:tcBorders", e.borders)), e.noWrap && r.push(T("w:noWrap")), e.margin) {
    const o = e.margin;
    r.push(T(
      "w:tcMar",
      void 0,
      T("w:top", { "w:w": Je(o.top), "w:type": "dxa" }) + T("w:left", { "w:w": Je(o.left), "w:type": "dxa" }) + T("w:bottom", { "w:w": Je(o.bottom), "w:type": "dxa" }) + T("w:right", { "w:w": Je(o.right), "w:type": "dxa" })
    ));
  }
  e.textDirection && r.push(T("w:textDirection", { "w:val": e.textDirection })), e.fitText && r.push(T("w:tcFitText")), (e.vAlign === "center" || e.vAlign === "bottom") && r.push(T("w:vAlign", { "w:val": e.vAlign })), e.hideMark && r.push(T("w:hideMark"));
  const i = T("w:tcPr", void 0, Dr(r, Jf).join("")), a = e.blocks.length > 0 ? Zt(e.blocks, 0, t) : T("w:p");
  return T("w:tc", void 0, i + a);
}
function Ip(e) {
  const t = [];
  if (e.span > 1 && t.push(T("w:gridSpan", { "w:val": e.span })), t.push(T("w:vMerge", { "w:val": "continue" })), e.borders) {
    const n = e.remaining === 1, r = {};
    e.borders.left && (r.left = e.borders.left), e.borders.right && (r.right = e.borders.right), n && e.borders.bottom && (r.bottom = e.borders.bottom), (r.left || r.right || r.bottom) && t.push(Da("w:tcBorders", r));
  }
  return T("w:tc", void 0, T("w:tcPr", void 0, Dr(t, Jf).join("")) + T("w:p"));
}
function kp(e) {
  if (!e) return "";
  const t = [];
  return e.cantSplit && t.push(T("w:cantSplit")), e.height && t.push(T("w:trHeight", { "w:val": Je(e.height.value), "w:hRule": e.height.rule })), e.repeatHeader && t.push(T("w:tblHeader")), t.length > 0 ? T("w:trPr", void 0, t.join("")) : "";
}
function Bp(e, t) {
  const n = Math.max(
    1,
    ...e.rows.map((S) => S.cells.reduce(($, H) => $ + (H.colSpan ?? 1), 0))
  ), r = (e.colFractions ?? Array.from({ length: n }, () => 1 / n)).map((S) => T("w:gridCol", { "w:w": Math.max(1, Math.round(S * 9e3)) })).join(""), i = new Array(n).fill(void 0), a = (S, $) => {
    for (; S < n; ) {
      const H = i[S];
      if (!H || H.remaining <= 0) break;
      $.push(Ip(H)), H.remaining--, H.remaining <= 0 && (i[S] = void 0), S += H.span;
    }
    return S;
  }, o = [];
  for (const S of e.rows) {
    let $ = 0;
    const H = [];
    for (const ie of S.cells) {
      $ = a($, H);
      const be = ie.colSpan ?? 1;
      ie.rowSpan && ie.rowSpan > 1 ? (H.push(zf(ie, t, !0)), i[$] = { remaining: ie.rowSpan - 1, span: be, borders: ie.borders }) : H.push(zf(ie, t)), $ += be;
    }
    $ = a($, H), o.push(T("w:tr", void 0, kp(S.props) + H.join("")));
  }
  const s = e.styleId ? T("w:tblStyle", { "w:val": e.styleId }) : "", f = e.styleId && e.condOverrides ? Lp(e.condOverrides) : "", h = e.widthMode ?? "fixed", p = h === "fixed" ? e.preferredWidth : void 0, d = h === "autofitWindow" ? T("w:tblW", { "w:w": 5e3, "w:type": "pct" }) : p?.type === "px" ? T("w:tblW", { "w:w": Je(p.value), "w:type": "dxa" }) : p?.type === "pct" ? T("w:tblW", { "w:w": Math.round(p.value * 50), "w:type": "pct" }) : T("w:tblW", { "w:w": 0, "w:type": "auto" }), b = T("w:tblLayout", { "w:type": h === "fixed" ? "fixed" : "autofit" }), L = e.align && e.align !== "left" ? T("w:jc", { "w:val": e.align }) : "", P = e.defaultBorders ? Da("w:tblBorders", e.defaultBorders) : "", q = e.defaultShading ? xa(e.defaultShading) : "", D = e.defaultCellMargin ? Mp(e.defaultCellMargin) : "", w = e.overlap ? T("w:tblOverlap", { "w:val": e.overlap }) : "", x = e.bidiVisual ? T("w:bidiVisual") : "", y = e.indentPx ? T("w:tblInd", { "w:w": Je(e.indentPx), "w:type": "dxa" }) : "", E = e.caption ? T("w:tblCaption", { "w:val": e.caption }) : "", F = e.description ? T("w:tblDescription", { "w:val": e.description }) : "", N = T(
    "w:tblPr",
    void 0,
    s + w + x + d + L + y + P + q + b + D + f + E + F
  );
  return T("w:tbl", void 0, N + T("w:tblGrid", void 0, r) + o.join(""));
}
function Mp(e) {
  return T(
    "w:tblCellMar",
    void 0,
    T("w:top", { "w:w": Je(e.top), "w:type": "dxa" }) + T("w:left", { "w:w": Je(e.left), "w:type": "dxa" }) + T("w:bottom", { "w:w": Je(e.bottom), "w:type": "dxa" }) + T("w:right", { "w:w": Je(e.right), "w:type": "dxa" })
  );
}
function Lp(e) {
  return T("w:tblLook", {
    "w:firstRow": e.firstRow ? "1" : "0",
    "w:lastRow": e.lastRow ? "1" : "0",
    "w:firstColumn": e.firstCol ? "1" : "0",
    "w:lastColumn": e.lastCol ? "1" : "0",
    "w:noHBand": e.bandRows ? "0" : "1",
    "w:noVBand": e.bandCols ? "0" : "1"
  });
}
function hr(e, t) {
  return e.kind === "paragraph" ? Op(e, t) : e.kind === "table" ? Bp(e, t) : e.kind === "equation" ? Np(e) : e.kind === "custom" ? Dp(e, t) : e.kind === "shape" ? Jp(e, t) : Gp(e, t);
}
function Dp(e, t) {
  const n = Kf(e.customType);
  if (n?.toOOXML)
    try {
      return n.toOOXML(e.data);
    } catch (r) {
      console.error(`[canvas-word] custom block "${e.customType}" toOOXML() threw`, r);
    }
  return t.warn("custom-block-dropped", e.customType), T("w:p");
}
function Np(e, t) {
  const n = ec({ ...e.equation, display: !1 }), r = e.align === "left" ? "left" : e.align === "right" ? "right" : "center", i = T("m:oMathParaPr", void 0, T("m:jc", { "m:val": r })), a = T("m:oMathPara", void 0, i + n), o = e.scale ?? 1;
  let s = "";
  if (o !== 1) {
    const f = Qc(nu * o);
    s = T("w:pPr", void 0, T("w:rPr", void 0, T("w:sz", { "w:val": f }) + T("w:szCs", { "w:val": f })));
  }
  return T("w:p", void 0, s + a);
}
function Zt(e, t, n) {
  let r = "", i = 0;
  for (; i < e.length; ) {
    const a = e[i].sdtPath;
    if (!a || a.length <= t) {
      const o = [];
      for (; i < e.length && (e[i].sdtPath?.length ?? 0) <= t; ) o.push(e[i++]);
      r += jp(o, n);
    } else {
      const o = a[t], s = [];
      for (; i < e.length && e[i].sdtPath?.[t] === o; ) s.push(e[i++]);
      r += T("w:sdt", void 0, ac(n.sdts[o]) + T("w:sdtContent", void 0, Zt(s, t + 1, n)));
    }
  }
  return r;
}
function jp(e, t) {
  const n = [];
  for (let r = 0; r < e.length; r++) {
    const i = e[r];
    if (ga(i)) {
      const a = [];
      for (; r < e.length && ga(e[r]); ) a.push(e[r++]);
      r--, n.push($p(a, t));
    } else if (i.fieldId && t.fields?.[i.fieldId]) {
      const a = i.fieldId, o = [];
      for (; r < e.length && e[r].fieldId === a; ) o.push(e[r++]);
      r--, n.push(Hp(o, t));
    } else if (qf(i)) {
      const a = [];
      for (; r < e.length && qf(e[r]); ) a.push(e[r++]);
      const o = e[r];
      if (o && Up(o)) {
        const s = a.map((f) => zp(hr(f, t))).join("");
        n.push(fc(hr(o, t), s));
      } else {
        for (const s of a) n.push(hr(s, t));
        r--;
      }
    } else
      n.push(hr(i, t));
  }
  return n.join("");
}
function qf(e) {
  return (e.kind === "shape" || e.kind === "image") && e.anchor !== void 0;
}
function Up(e) {
  return e.kind === "paragraph" && !e.fieldId && !ga(e);
}
function zp(e) {
  const t = e.indexOf("<w:r>"), n = e.lastIndexOf("</w:p>");
  return t >= 0 && n > t ? e.slice(t, n) : "";
}
const ut = (e) => T("w:r", void 0, T("w:fldChar", { "w:fldCharType": e })), Vr = (e) => T("w:r", void 0, T("w:instrText", { "xml:space": "preserve" }, el(e)));
function qp(e, t, n) {
  return ut("begin") + Vr(` PAGEREF ${e} \\h `) + ut("separate") + T("w:r", void 0, n + (t.length > 0 ? tl(t) : "")) + ut("end");
}
const ga = (e) => e.kind === "paragraph" && !!e.style.tocEntry;
function $p(e, t) {
  const n = t.tocInstruction ?? ' TOC \\o "1-3" \\h \\z \\u ', r = zc(n), i = r.hyperlinks || t.tocInstruction === void 0;
  return e.map((a, o) => {
    const s = a.runs[0] ? Nr(a.runs[0].style) : "", f = a.style.tocEntry.targetId, h = a.style.tocEntry.level, p = !qc(r.hidePageNumberRange, h), d = p || i ? t.ensureTocBookmark?.(f) : void 0;
    let b = "";
    o === 0 && (b += ut("begin") + Vr(n) + ut("separate"));
    let L = pa(a.runs, t);
    if (d && p) {
      const P = String(t.tocPages?.get(f) ?? "");
      L += T("w:r", void 0, s + T("w:tab")) + qp(d, P, s);
    }
    return i && d && (L = T("w:hyperlink", { "w:anchor": d, "w:history": "1" }, L)), b += L, o === e.length - 1 && (b += ut("end")), T("w:p", void 0, oc(a.style, t) + b);
  }).join("");
}
function fc(e, t) {
  const n = e.indexOf("</w:pPr>");
  if (n >= 0) return e.slice(0, n + 8) + t + e.slice(n + 8);
  const r = e.match(/<w:p(?:\s[^>]*)?>/);
  if (r) {
    const i = r.index + r[0].length;
    return e.slice(0, i) + t + e.slice(i);
  }
  return t + e;
}
function Wp(e, t) {
  const n = e.lastIndexOf("</w:p>");
  return n >= 0 ? e.slice(0, n) + t + e.slice(n) : e + t;
}
function Hp(e, t) {
  const n = t.fields?.[e[0].fieldId], r = ut("begin") + Vr(n?.instruction ?? " ") + ut("separate"), i = ut("end"), a = e.map((h) => hr(h, t));
  let o = "", s = "";
  e[0].kind === "paragraph" ? a[0] = fc(a[0], r) : o = T("w:p", void 0, r);
  const f = a.length - 1;
  return e[f].kind === "paragraph" ? a[f] = Wp(a[f], i) : s = T("w:p", void 0, i), o + a.join("") + s;
}
function Gp(e, t) {
  let n;
  if (e.externalSrc)
    n = t.rels.add(
      ct.image,
      e.externalSrc,
      /* external */
      !0
    );
  else {
    const P = t.media.resolve(e.src);
    if (!P)
      return t.warn("image-unresolved", e.src), T("w:p");
    n = t.rels.add(ct.image, P);
  }
  const r = e.externalSrc ? { "r:link": n } : { "r:embed": n }, i = sc(e.drawingId, t), a = ot(e.widthPx), o = ot(e.heightPx), s = e.rotation ? { rot: Math.round((e.rotation % 360 + 360) % 360 * 6e4) } : void 0, f = (P) => Math.round(P * 1e5), h = e.crop ? T("a:srcRect", { l: f(e.crop.left), t: f(e.crop.top), r: f(e.crop.right), b: f(e.crop.bottom) }) : "", p = T(
    "a:graphic",
    void 0,
    T(
      "a:graphicData",
      { uri: "http://schemas.openxmlformats.org/drawingml/2006/picture" },
      T(
        "pic:pic",
        void 0,
        T(
          "pic:nvPicPr",
          void 0,
          T("pic:cNvPr", { id: 0, name: "image" }) + T("pic:cNvPicPr")
        ) + T("pic:blipFill", void 0, T("a:blip", r) + h + T("a:stretch", void 0, T("a:fillRect"))) + T(
          "pic:spPr",
          void 0,
          T("a:xfrm", s, T("a:off", { x: 0, y: 0 }) + T("a:ext", { cx: a, cy: o })) + T("a:prstGeom", { prst: "rect" }, T("a:avLst"))
        )
      )
    )
  );
  if (e.anchor) {
    const P = e.anchor, q = T(
      "wp:anchor",
      {
        ...i,
        distT: 0,
        distB: 0,
        distL: 0,
        distR: 0,
        simplePos: 0,
        // relativeHeight is an unsigned int in OOXML; clamp the (possibly
        // negative, from repeated "send to back") z into the valid range.
        relativeHeight: Math.max(0, Math.round(P.z ?? 0)),
        behindDoc: P.behind ? 1 : 0,
        locked: 0,
        layoutInCell: 1,
        allowOverlap: 1
      },
      T("wp:simplePos", { x: 0, y: 0 }) + T("wp:positionH", { relativeFrom: P.relFromH }, T("wp:posOffset", void 0, String(ot(P.offsetXPx)))) + T("wp:positionV", { relativeFrom: P.relFromV }, T("wp:posOffset", void 0, String(ot(P.offsetYPx)))) + T("wp:extent", { cx: a, cy: o }) + T("wp:wrapNone") + T("wp:docPr", { id: t.nextId(), name: "image" }) + p
    );
    return T("w:p", void 0, T("w:r", void 0, T("w:drawing", void 0, q)));
  }
  const d = T(
    "w:drawing",
    void 0,
    T(
      "wp:inline",
      { ...i, distT: 0, distB: 0, distL: 0, distR: 0 },
      T("wp:extent", { cx: a, cy: o }) + T("wp:docPr", { id: t.nextId(), name: "image" }) + p
    )
  ), b = e.align === "center" ? "center" : e.align === "right" ? "right" : "left", L = T("w:spacing", { "w:before": 0, "w:after": 0, "w:line": 240, "w:lineRule": "auto" });
  return T("w:p", void 0, T("w:pPr", void 0, L + T("w:jc", { "w:val": b })) + T("w:r", void 0, d));
}
const Zp = 12700, Kt = 1e5;
function Xp(e) {
  const t = (r, i) => T("a:pt", { x: Math.round(r * Kt), y: Math.round(i * Kt) }), n = e.segments.map((r) => {
    switch (r.type) {
      case "moveTo":
        return T("a:moveTo", void 0, t(r.x, r.y));
      case "lineTo":
        return T("a:lnTo", void 0, t(r.x, r.y));
      case "cubicBezierTo":
        return T("a:cubicBezTo", void 0, t(r.x1, r.y1) + t(r.x2, r.y2) + t(r.x, r.y));
      case "close":
        return T("a:close");
    }
  }).join("");
  return T(
    "a:custGeom",
    void 0,
    T("a:avLst") + T("a:gdLst") + T("a:ahLst") + T("a:cxnLst") + T("a:rect", { l: 0, t: 0, r: Kt, b: Kt }) + T("a:pathLst", void 0, T("a:path", { w: Kt, h: Kt }, n))
  );
}
const Vp = "http://schemas.microsoft.com/office/word/2010/wordprocessingShape", Kp = "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup";
function lc(e, t, n, r, i, a) {
  let o = "";
  e.fill && (o = "none" in e.fill ? T("a:noFill") : T("a:solidFill", void 0, T("a:srgbClr", { val: Fr(e.fill.color) })));
  let s = "";
  if (e.stroke)
    if ("none" in e.stroke)
      s = T("a:ln", void 0, T("a:noFill"));
    else {
      const L = e.stroke.dash ? T("a:prstDash", { val: e.stroke.dash }) : "";
      s = T(
        "a:ln",
        { w: Math.round(e.stroke.widthPt * Zp) },
        T("a:solidFill", void 0, T("a:srgbClr", { val: Fr(e.stroke.color) })) + L
      );
    }
  const f = T(
    "a:avLst",
    void 0,
    Object.entries(e.geometry.adjust ?? {}).map(([L, P]) => T("a:gd", { name: L, fmla: `val ${Math.round(P)}` })).join("")
  ), h = e.rotation ? { rot: Math.round((e.rotation % 360 + 360) % 360 * 6e4) } : void 0, p = e.geometry.custom ? Xp(e.geometry.custom) : T("a:prstGeom", { prst: e.geometry.preset }, f), d = T(
    "wps:spPr",
    void 0,
    T("a:xfrm", h, T("a:off", { x: n, y: r }) + T("a:ext", { cx: i, cy: a })) + p + o + s
  );
  let b = "";
  if (e.text) {
    const L = e.text.blocks.length > 0 ? Zt(e.text.blocks, 0, t) : T("w:p");
    b = T("wps:txbx", void 0, T("w:txbxContent", void 0, L));
  }
  return T(
    "wps:wsp",
    void 0,
    T("wps:cNvPr", { id: t.nextId(), name: "Shape" }) + T("wps:cNvSpPr") + d + b + T("wps:bodyPr", { rot: 0, anchor: "ctr" })
  );
}
function Yp(e, t) {
  const n = e.shape, r = ot(e.xPx), i = ot(e.yPx), a = ot(n.widthPx), o = ot(n.heightPx);
  return n.group ? cc("wpg:grpSp", n, n.group, t, r, i, a, o) : lc(n, t, r, i, a, o);
}
function cc(e, t, n, r, i, a, o, s) {
  const f = t.rotation ? { rot: Math.round((t.rotation % 360 + 360) % 360 * 6e4) } : void 0, h = T(
    "wpg:grpSpPr",
    void 0,
    T(
      "a:xfrm",
      f,
      T("a:off", { x: i, y: a }) + T("a:ext", { cx: o, cy: s }) + T("a:chOff", { x: ot(n.childOffsetXPx), y: ot(n.childOffsetYPx) }) + T("a:chExt", { cx: ot(n.childExtentXPx), cy: ot(n.childExtentYPx) })
    )
  ), p = n.children.map((d) => Yp(d, r)).join("");
  return T(
    e,
    void 0,
    T("wpg:cNvPr", { id: r.nextId(), name: "Group" }) + T("wpg:cNvGrpSpPr") + h + p
  );
}
function Jp(e, t) {
  const n = sc(e.drawingId, t), r = ot(e.widthPx), i = ot(e.heightPx), a = e.group ? cc("wpg:wgp", e, e.group, t, 0, 0, r, i) : lc(e, t, 0, 0, r, i), o = T(
    "a:graphic",
    void 0,
    T("a:graphicData", { uri: e.group ? Kp : Vp }, a)
  ), s = e.align === "center" ? "center" : e.align === "right" ? "right" : "left";
  if (e.anchor) {
    const p = e.anchor, d = T(
      "wp:anchor",
      {
        ...n,
        distT: 0,
        distB: 0,
        distL: 0,
        distR: 0,
        simplePos: 0,
        relativeHeight: Math.max(0, Math.round(p.z ?? 0)),
        behindDoc: p.behind ? 1 : 0,
        locked: 0,
        layoutInCell: 1,
        allowOverlap: 1
      },
      T("wp:simplePos", { x: 0, y: 0 }) + T("wp:positionH", { relativeFrom: p.relFromH }, T("wp:posOffset", void 0, String(ot(p.offsetXPx)))) + T("wp:positionV", { relativeFrom: p.relFromV }, T("wp:posOffset", void 0, String(ot(p.offsetYPx)))) + T("wp:extent", { cx: r, cy: i }) + T("wp:wrapNone") + T("wp:docPr", { id: t.nextId(), name: "Shape" }) + o
    );
    return T("w:p", void 0, T("w:r", void 0, T("w:drawing", void 0, d)));
  }
  if (e.wrap === "square") {
    const p = T(
      "wp:anchor",
      {
        ...n,
        distT: 0,
        distB: 0,
        distL: 45720,
        distR: 45720,
        simplePos: 0,
        relativeHeight: 0,
        behindDoc: 0,
        locked: 0,
        layoutInCell: 1,
        allowOverlap: 1
      },
      T("wp:simplePos", { x: 0, y: 0 }) + T("wp:positionH", { relativeFrom: "margin" }, T("wp:align", void 0, s)) + T("wp:positionV", { relativeFrom: "paragraph" }, T("wp:posOffset", void 0, "0")) + T("wp:extent", { cx: r, cy: i }) + T("wp:wrapSquare", { wrapText: "bothSides" }) + T("wp:docPr", { id: t.nextId(), name: "Shape" }) + o
    );
    return T("w:p", void 0, T("w:r", void 0, T("w:drawing", void 0, p)));
  }
  const f = T(
    "w:drawing",
    void 0,
    T(
      "wp:inline",
      { ...n, distT: 0, distB: 0, distL: 0, distR: 0 },
      T("wp:extent", { cx: r, cy: i }) + T("wp:docPr", { id: t.nextId(), name: "Shape" }) + o
    )
  ), h = T("w:spacing", { "w:before": 0, "w:after": 0, "w:line": 240, "w:lineRule": "auto" });
  return T("w:p", void 0, T("w:pPr", void 0, h + T("w:jc", { "w:val": s })) + T("w:r", void 0, f));
}
function Qp(e) {
  const t = (r, i) => {
    if (!i || i.style === "none") return "";
    const a = Math.min(31, Math.max(0, Math.round((i.spacePx ?? 0) * (72 / 96))));
    return T("w:" + r, {
      "w:val": i.style,
      "w:sz": Vc(i.widthPx),
      "w:space": a,
      "w:color": i.color === "auto" ? "auto" : Fr(i.color)
    });
  }, n = t("top", e.top) + t("left", e.left) + t("bottom", e.bottom) + t("right", e.right);
  return T("w:pgBorders", { "w:offsetFrom": e.offsetFrom ?? "page" }, n);
}
function eg(e) {
  const t = {};
  return e.countBy !== void 0 && (t["w:countBy"] = e.countBy), e.start !== void 0 && (t["w:start"] = e.start), e.distancePx !== void 0 && (t["w:distance"] = Je(e.distancePx)), e.restart !== void 0 && (t["w:restart"] = e.restart), T("w:lnNumType", t);
}
function uc(e, t, n, r, i = "nextPage") {
  const a = [], o = (s, f, h) => {
    if (!s) return;
    const p = n(s, f);
    a.push(T(`w:${f}Reference`, { "w:type": h, "r:id": p }));
  };
  if (o(e.header, "header", "default"), o(e.headerFirst, "header", "first"), o(e.headerEven, "header", "even"), o(e.footer, "footer", "default"), o(e.footerFirst, "footer", "first"), o(e.footerEven, "footer", "even"), (e.headerFirst || e.footerFirst) && a.push(T("w:titlePg")), e.pageWidthPx !== void 0 && e.pageHeightPx !== void 0) {
    const s = {
      "w:w": Je(e.pageWidthPx),
      "w:h": Je(e.pageHeightPx)
    };
    e.pageWidthPx > e.pageHeightPx && (s["w:orient"] = "landscape"), a.push(T("w:pgSz", s));
  }
  if (e.marginPx) {
    const s = e.marginPx;
    a.push(T("w:pgMar", {
      "w:top": Je(s.top),
      "w:right": Je(s.right),
      "w:bottom": Je(s.bottom),
      "w:left": Je(s.left),
      "w:header": e.headerDistancePx !== void 0 ? Je(e.headerDistancePx) : 720,
      "w:footer": e.footerDistancePx !== void 0 ? Je(e.footerDistancePx) : 720
    }));
  }
  if (e.columns && e.columns.count > 1) {
    const s = e.columns, f = { "w:num": s.count, "w:space": Je(s.gapPx) };
    if (s.sep && (f["w:sep"] = "1"), s.cols && s.cols.length === s.count) {
      f["w:equalWidth"] = "0";
      const h = s.cols.map((p) => T("w:col", { "w:w": Je(p.widthPx), "w:space": Je(p.spaceAfterPx) })).join("");
      a.push(T("w:cols", f, h));
    } else
      a.push(T("w:cols", f));
  }
  return e.pageBorders && a.push(Qp(e.pageBorders)), e.pageNumberStart !== void 0 && a.push(T("w:pgNumType", { "w:start": e.pageNumberStart })), e.lineNumbering && a.push(eg(e.lineNumbering)), (!r || i !== "nextPage") && a.push(T("w:type", { "w:val": i })), T("w:sectPr", void 0, Dr(a, eu).join(""));
}
function tg(e, t, n, r) {
  const i = Zt(e, 0, n) + uc(t, n, r, !0, t.breakType ?? "nextPage"), a = t.pageColorHex !== void 0 ? T("w:background", { "w:color": Fr(t.pageColorHex) }) : "";
  return _t + T("w:document", Ht, a + T("w:body", void 0, i));
}
const kt = {
  document: "application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml",
  styles: "application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml",
  numbering: "application/vnd.openxmlformats-officedocument.wordprocessingml.numbering+xml",
  footnotes: "application/vnd.openxmlformats-officedocument.wordprocessingml.footnotes+xml",
  endnotes: "application/vnd.openxmlformats-officedocument.wordprocessingml.endnotes+xml",
  settings: "application/vnd.openxmlformats-officedocument.wordprocessingml.settings+xml",
  header: "application/vnd.openxmlformats-officedocument.wordprocessingml.header+xml",
  footer: "application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml"
};
function rg(e, t) {
  const n = T("Default", { Extension: "rels", ContentType: "application/vnd.openxmlformats-package.relationships+xml" }) + T("Default", { Extension: "xml", ContentType: "application/xml" }) + t.map(([i, a]) => T("Default", { Extension: i, ContentType: a })).join(""), r = e.map(([i, a]) => T("Override", { PartName: i, ContentType: a })).join("");
  return _t + T("Types", { xmlns: "http://schemas.openxmlformats.org/package/2006/content-types" }, n + r);
}
function ng(e, t) {
  const n = T("w:footnote", { "w:type": "separator", "w:id": -1 }, T("w:p", void 0, T("w:r", void 0, T("w:separator")))) + T("w:footnote", { "w:type": "continuationSeparator", "w:id": 0 }, T("w:p", void 0, T("w:r", void 0, T("w:continuationSeparator")))), r = Object.entries(e).map(([i, a]) => {
    const o = i.replace(/^fn/, ""), s = a.length > 0 ? Zt(a, 0, t) : T("w:p");
    return T("w:footnote", { "w:id": o }, s);
  }).join("");
  return _t + T("w:footnotes", Ht, n + r);
}
function ig(e, t) {
  const n = T("w:endnote", { "w:type": "separator", "w:id": -1 }, T("w:p", void 0, T("w:r", void 0, T("w:separator")))) + T("w:endnote", { "w:type": "continuationSeparator", "w:id": 0 }, T("w:p", void 0, T("w:r", void 0, T("w:continuationSeparator")))), r = Object.entries(e).map(([i, a]) => {
    const o = i.replace(/^en/, ""), s = a.length > 0 ? Zt(a, 0, t) : T("w:p");
    return T("w:endnote", { "w:id": o }, s);
  }).join("");
  return _t + T("w:endnotes", Ht, n + r);
}
function ag(e, t, n) {
  const r = t === "header" ? "w:hdr" : "w:ftr", i = e.length > 0 ? Zt(e, 0, n) : T("w:p");
  return _t + T(r, Ht, i);
}
function og(e) {
  return e.length >= 4 && e[0] === 137 && e[1] === 80 && e[2] === 78 && e[3] === 71 ? { ext: "png", contentType: "image/png" } : e.length >= 2 && e[0] === 255 && e[1] === 216 ? { ext: "jpeg", contentType: "image/jpeg" } : e.length >= 3 && e[0] === 71 && e[1] === 73 && e[2] === 70 ? { ext: "gif", contentType: "image/gif" } : { ext: "png", contentType: "image/png" };
}
class $f {
  constructor(t) {
    this.images = t;
  }
  bySrc = /* @__PURE__ */ new Map();
  exts = /* @__PURE__ */ new Map();
  // ext -> contentType
  n = 0;
  /** Register an image src; returns its part path ("media/imageN.ext") or null
   *  when bytes are unavailable. */
  resolve(t) {
    const n = this.bySrc.get(t);
    if (n) return n.path;
    const r = this.images[t];
    if (!r) return null;
    const { ext: i, contentType: a } = og(r), o = `media/image${++this.n}.${i}`;
    return this.bySrc.set(t, { path: o, bytes: r, ext: i }), this.exts.set(i, a), o;
  }
  /** Parts to add under word/ : [["media/image1.png", bytes], ...]. */
  parts() {
    return [...this.bySrc.values()].map((t) => [t.path, t.bytes]);
  }
  /** Default content-type overrides by extension for [Content_Types].xml. */
  extensions() {
    return [...this.exts.entries()];
  }
}
function sg(e, t) {
  const n = [
    T("w:start", { "w:val": e.start }),
    T("w:numFmt", { "w:val": e.format === "bullet" ? "bullet" : e.format }),
    T("w:lvlText", { "w:val": e.format === "bullet" ? e.bulletChar ?? "" : e.text }),
    T("w:pPr", void 0, T("w:ind", { "w:left": Je(e.indentLeftPx), "w:hanging": Je(e.hangingPx) }))
  ];
  if (e.markerStyle) {
    const r = Qf(e.markerStyle);
    r && n.push(r);
  }
  return T("w:lvl", { "w:ilvl": t }, n.join(""));
}
function fg(e, t) {
  const n = [], r = [];
  let i = 0;
  for (const [a, o] of Object.entries(e)) {
    const s = t.get(a);
    if (s === void 0) continue;
    const f = o.levels.map((h, p) => sg(h, p)).join("");
    n.push(T("w:abstractNum", { "w:abstractNumId": i }, f)), r.push(T("w:num", { "w:numId": s }, T("w:abstractNumId", { "w:val": i }))), i++;
  }
  return _t + T("w:numbering", Ht, n.join("") + r.join(""));
}
function lg(e) {
  const t = (e.compatSettings ?? []).filter((s) => s.name.length > 0), n = e.defaultTabStopPx !== void 0 && Number.isFinite(e.defaultTabStopPx) && e.defaultTabStopPx > 0 ? e.defaultTabStopPx : void 0, r = t.length > 0 ? T(
    "w:compat",
    void 0,
    t.map((s) => T("w:compatSetting", { "w:name": s.name, "w:uri": s.uri, "w:val": s.val })).join("")
  ) : "", i = e.docId && e.docId.length > 0 ? e.docId : void 0, a = (e.displayBackgroundShape ? T("w:displayBackgroundShape") : "") + (n !== void 0 ? T("w:defaultTabStop", { "w:val": Math.round(Je(n)) }) : "") + (e.evenAndOdd ? T("w:evenAndOddHeadersAndFooters") : "") + r + // w15:docId (Office 2013+) rides at the end of the settings sequence via the w15
  // extension; the namespace + mc:Ignorable are declared on the root below.
  (i !== void 0 ? T("w15:docId", { "w15:val": i }) : ""), o = {
    ...Ht,
    "xmlns:w15": "http://schemas.microsoft.com/office/word/2012/wordml",
    "mc:Ignorable": "w14 w15"
  };
  return _t + T("w:settings", o, a);
}
function cg(e, t) {
  const n = (e?.styles ?? []).map((i) => {
    const a = iu(i) === "character", o = { "w:type": a ? "character" : "paragraph", "w:styleId": i.id };
    !a && e && i.id === e.defaultStyleId && (o["w:default"] = "1");
    const s = T("w:name", { "w:val": i.name }) + (i.basedOn ? T("w:basedOn", { "w:val": i.basedOn }) : "") + (a ? "" : tu(i.para)) + Qf(i.char);
    return T("w:style", o, s);
  }).join(""), r = Object.values(t ?? {}).map(ru).join("");
  return _t + T("w:styles", Ht, n + r);
}
function Wf(e, t = {}, n) {
  const r = new Yl(), i = {}, a = [["/word/document.xml", kt.document]];
  let o = 1;
  const s = () => o++, f = /* @__PURE__ */ new Map();
  let h = 1;
  for (const M of Object.keys(e.lists ?? {})) f.set(M, h++);
  const p = /* @__PURE__ */ new Map();
  let d = 0;
  const b = (M, ce) => {
    const re = p.get(M) ?? [];
    re.push(ce), p.set(M, re);
  };
  for (const [M, ce] of Object.entries(e.bookmarks ?? {})) {
    const re = d++;
    b(ce.start.blockId, { id: re, name: M, kind: "start", offset: ce.start.offset }), b(ce.end.blockId, { id: re, kind: "end", offset: ce.end.offset });
  }
  const L = /* @__PURE__ */ new Set(), P = (M) => {
    for (const ce of M)
      if (ce.kind === "paragraph") L.add(ce.id);
      else if (ce.kind === "table") for (const re of ce.rows) for (const ae of re.cells) P(ae.blocks);
  };
  P(e.blocks);
  const q = /* @__PURE__ */ new Map();
  for (const [M, ce] of Object.entries(e.bookmarks ?? {}))
    q.has(ce.start.blockId) || q.set(ce.start.blockId, M);
  let D = 0;
  const w = (M) => {
    if (!L.has(M)) return;
    const ce = q.get(M);
    if (ce) return ce;
    const re = `_Toc9${String(D++).padStart(8, "0")}`;
    q.set(M, re);
    const ae = d++;
    return b(M, { id: ae, name: re, kind: "start", offset: 0 }), b(M, { id: ae, kind: "end", offset: 0 }), re;
  }, x = e.sdts ?? {}, y = new Df(), E = new $f(t), F = /* @__PURE__ */ new Set(), N = /* @__PURE__ */ new Set(), S = {
    rels: y,
    media: E,
    warn: (M, ce) => r.warn(M, ce),
    sdts: x,
    nextId: s,
    bookmarksByBlock: p,
    listIdMap: f,
    seenParaIds: F,
    seenDrawingIds: N,
    ...n ? { tocPages: n } : {},
    ...e.tocInstruction ? { tocInstruction: e.tocInstruction } : {},
    ...e.fields ? { fields: e.fields } : {},
    ensureTocBookmark: w
  };
  let $ = 0;
  const H = (M, ce) => {
    const re = ++$, ae = `${ce}${re}.xml`, J = new Df(), ue = new $f(t), Se = {
      rels: J,
      media: ue,
      warn: (X, Q) => r.warn(X, Q),
      sdts: x,
      nextId: s,
      bookmarksByBlock: p,
      // same map — band block ids resolve here, so band bookmarks export
      listIdMap: f,
      seenParaIds: F,
      // same set — paraIds are unique across body + bands
      seenDrawingIds: N,
      // same set — drawing ids are unique across body + bands
      fieldTokens: !0
      // {page}/{pages} -> live PAGE/NUMPAGES fields in bands
    };
    i[`word/${ae}`] = ag(M, ce, Se), a.push([`/word/${ae}`, ce === "header" ? kt.header : kt.footer]), J.isEmpty() || (i[`word/_rels/${ae}.rels`] = Nf(J.list()));
    for (const [X, Q] of ue.parts()) i[`word/${X}`] = Q;
    return y.add(ce === "header" ? ct.header : ct.footer, ae);
  };
  i["word/document.xml"] = tg(e.blocks, e.section, S, H);
  const ie = !!e.stylesheet && e.stylesheet.styles.length > 0, be = !!e.tableStyles && Object.keys(e.tableStyles).length > 0;
  (ie || be) && (i["word/styles.xml"] = cg(e.stylesheet, e.tableStyles), a.push(["/word/styles.xml", kt.styles]), y.add(ct.styles, "styles.xml")), e.lists && Object.keys(e.lists).length > 0 && (i["word/numbering.xml"] = fg(e.lists, f), a.push(["/word/numbering.xml", kt.numbering]), y.add(ct.numbering, "numbering.xml")), e.footnotes && Object.keys(e.footnotes).length > 0 && (i["word/footnotes.xml"] = ng(e.footnotes, S), a.push(["/word/footnotes.xml", kt.footnotes]), y.add(ct.footnotes, "footnotes.xml")), e.endnotes && Object.keys(e.endnotes).length > 0 && (i["word/endnotes.xml"] = ig(e.endnotes, S), a.push(["/word/endnotes.xml", kt.endnotes]), y.add(ct.endnotes, "endnotes.xml"));
  const l = ug(e);
  i["word/settings.xml"] = lg({
    evenAndOdd: l,
    displayBackgroundShape: e.section.pageColorHex !== void 0,
    ...e.defaultTabStopPx !== void 0 ? { defaultTabStopPx: e.defaultTabStopPx } : {},
    ...e.compatSettings ? { compatSettings: e.compatSettings } : {},
    ...e.docId ? { docId: e.docId } : {}
  }), a.push(["/word/settings.xml", kt.settings]), y.add(ct.settings, "settings.xml");
  for (const [M, ce] of E.parts()) i[`word/${M}`] = ce;
  i["word/_rels/document.xml.rels"] = Nf(y.list()), i["[Content_Types].xml"] = rg(a, E.extensions()), i["_rels/.rels"] = _t + T(
    "Relationships",
    { xmlns: "http://schemas.openxmlformats.org/package/2006/relationships" },
    T("Relationship", {
      Id: "rId1",
      Type: ct.officeDocument,
      Target: "word/document.xml"
    })
  );
  const _ = {};
  for (const [M, ce] of Object.entries(i)) {
    const re = typeof ce == "string" ? Zc(ce) : ce;
    _[M] = M.startsWith("word/media/") ? [re, { level: 0 }] : re;
  }
  return { bytes: Xc(_), warnings: r.list() };
}
function ug(e) {
  const t = e.section;
  if (t.headerEven || t.footerEven) return !0;
  for (const n of e.blocks)
    if (n.kind === "paragraph" && n.style.sectionBreak) {
      const r = n.style.sectionBreak.props;
      if (r.headerEven || r.footerEven) return !0;
    }
  return !1;
}
function hg(e) {
  const t = (n) => n.some(
    (r) => r.kind === "paragraph" ? !!r.style.tocEntry : r.kind === "table" && r.rows.some((i) => i.cells.some((a) => t(a.blocks)))
  );
  return t(e.blocks);
}
async function Og(e, t, n = {}, r, i) {
  const a = {
    cjkFallback: i?.fallbackFont ?? Hc,
    arabicFallback: i?.arabicFallbackFont ?? Wc,
    hebrewFallback: i?.hebrewFallbackFont ?? $c,
    ...i?.locale !== void 0 ? { cjkLocale: i.locale } : {}
  };
  return dg(e, t, n, a, r);
}
async function dg(e, t, n, r, i) {
  if (t === "pdf") return _p(e, { images: n, cjk: r, ...i ? { fonts: i } : {} });
  if (!hg(e)) return Wf(e, n);
  await Zf();
  const a = Xf();
  i && a.register(i.defs), Or(a), i && Hf(i.faces);
  try {
    const o = ou(au(a, r).layout(e));
    return await Wf(e, n, o);
  } finally {
    Gf(a), Or(Vf());
  }
}
export {
  Ne as p,
  Og as r
};
