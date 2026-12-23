"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [91755], {
        91755: (e, t, r) => {
            r.d(t, {
                CS: () => ry,
                $W: () => ty,
                le: () => ev,
                zh: () => t7,
                mX: () => t6,
                pn: () => t4
            });
            var a, n, s, i, o, l = E(),
                f = e => v(e, l),
                u = E();
            f.write = e => v(e, u);
            var d = E();
            f.onStart = e => v(e, d);
            var c = E();
            f.onFrame = e => v(e, c);
            var h = E();
            f.onFinish = e => v(e, h);
            var p = [];
            f.setTimeout = (e, t) => {
                let r = f.now() + t,
                    a = () => {
                        let e = p.findIndex(e => e.cancel == a);
                        ~e && p.splice(e, 1), x -= !!~e
                    },
                    n = {
                        time: r,
                        handler: e,
                        cancel: a
                    };
                return p.splice(m(r), 0, n), x += 1, _(), n
            };
            var m = e => ~(~p.findIndex(t => t.time > e) || ~p.length);
            f.cancel = e => {
                d.delete(e), c.delete(e), h.delete(e), l.delete(e), u.delete(e)
            }, f.sync = e => {
                b = !0, f.batchedUpdates(e), b = !1
            }, f.throttle = e => {
                let t;

                function r() {
                    try {
                        e(...t)
                    } finally {
                        t = null
                    }
                }

                function a(...e) {
                    t = e, f.onStart(r)
                }
                return a.handler = e, a.cancel = () => {
                    d.delete(r), t = null
                }, a
            };
            var g = "u" > typeof window ? window.requestAnimationFrame : () => {};
            f.use = e => g = e, f.now = "u" > typeof performance ? () => performance.now() : Date.now, f.batchedUpdates = e => e(), f.catch = console.error, f.frameLoop = "always", f.advance = () => {
                "demand" !== f.frameLoop ? console.warn("Cannot call the manual advancement of rafz whilst frameLoop is not set as demand") : k()
            };
            var y = -1,
                x = 0,
                b = !1;

            function v(e, t) {
                b ? (t.delete(e), e(0)) : (t.add(e), _())
            }

            function _() {
                y < 0 && (y = 0, "demand" !== f.frameLoop && g(w))
            }

            function w() {
                ~y && (g(w), f.batchedUpdates(k))
            }

            function k() {
                let e = y,
                    t = m(y = f.now());
                (t && (M(p.splice(0, t), e => e.handler()), x -= t), x) ? (d.flush(), l.flush(e ? Math.min(64, y - e) : 16.667), c.flush(), u.flush(), h.flush()) : y = -1
            }

            function E() {
                let e = new Set,
                    t = e;
                return {
                    add(r) {
                        x += +!(t != e || e.has(r)), e.add(r)
                    },
                    delete: r => (x -= t == e && e.has(r) ? 1 : 0, e.delete(r)),
                    flush(r) {
                        t.size && (e = new Set, x -= t.size, M(t, t => t(r) && e.add(t)), x += e.size, t = e)
                    }
                }
            }

            function M(e, t) {
                e.forEach(e => {
                    try {
                        t(e)
                    } catch (e) {
                        f.catch(e)
                    }
                })
            }
            var P = r(14232),
                I = Object.defineProperty,
                S = {},
                C = {
                    assign: () => U,
                    colors: () => Q,
                    createStringInterpolator: () => s,
                    skipAnimation: () => T,
                    to: () => i,
                    willAdvance: () => N
                };
            for (var O in C) I(S, O, {
                get: C[O],
                enumerable: !0
            });

            function A() {}
            var R = {
                arr: Array.isArray,
                obj: e => !!e && "Object" === e.constructor.name,
                fun: e => "function" == typeof e,
                str: e => "string" == typeof e,
                num: e => "number" == typeof e,
                und: e => void 0 === e
            };

            function V(e, t) {
                if (R.arr(e)) {
                    if (!R.arr(t) || e.length !== t.length) return !1;
                    for (let r = 0; r < e.length; r++)
                        if (e[r] !== t[r]) return !1;
                    return !0
                }
                return e === t
            }

            function j(e, t, r) {
                if (R.arr(e)) {
                    for (let a = 0; a < e.length; a++) t.call(r, e[a], `${a}`);
                    return
                }
                for (let a in e) e.hasOwnProperty(a) && t.call(r, e[a], a)
            }
            var q = e => R.und(e) ? [] : R.arr(e) ? e : [e];

            function $(e, t) {
                if (e.size) {
                    let r = Array.from(e);
                    e.clear(), r.forEach(t)
                }
            }
            var z = (e, ...t) => $(e, e => e(...t)),
                F = () => "u" < typeof window || !window.navigator || /ServerSideRendering|^Deno\//.test(window.navigator.userAgent),
                Q = null,
                T = !1,
                N = A,
                U = e => {
                    e.to && (i = e.to), e.now && (f.now = e.now), void 0 !== e.colors && (Q = e.colors), null != e.skipAnimation && (T = e.skipAnimation), e.createStringInterpolator && (s = e.createStringInterpolator), e.requestAnimationFrame && f.use(e.requestAnimationFrame), e.batchedUpdates && (f.batchedUpdates = e.batchedUpdates), e.willAdvance && (N = e.willAdvance), e.frameLoop && (f.frameLoop = e.frameLoop)
                },
                D = new Set,
                L = [],
                B = [],
                W = 0,
                G = {
                    get idle() {
                        return !D.size && !L.length
                    },
                    start(e) {
                        W > e.priority ? (D.add(e), f.onStart(Z)) : (X(e), f(J))
                    },
                    advance: J,
                    sort(e) {
                        if (W) f.onFrame(() => G.sort(e));
                        else {
                            let t = L.indexOf(e);
                            ~t && (L.splice(t, 1), H(e))
                        }
                    },
                    clear() {
                        L = [], D.clear()
                    }
                };

            function Z() {
                D.forEach(X), D.clear(), f(J)
            }

            function X(e) {
                L.includes(e) || H(e)
            }

            function H(e) {
                var t, r;
                let a;
                L.splice((t = L, r = t => t.priority > e.priority, (a = t.findIndex(r)) < 0 ? t.length : a), 0, e)
            }

            function J(e) {
                let t = B;
                for (let r = 0; r < L.length; r++) {
                    let a = L[r];
                    W = a.priority, !a.idle && (N(a), a.advance(e), a.idle || t.push(a))
                }
                return W = 0, (B = L).length = 0, (L = t).length > 0
            }
            var Y = "[-+]?\\d*\\.?\\d+",
                K = Y + "%";

            function ee(...e) {
                return "\\(\\s*(" + e.join(")\\s*,\\s*(") + ")\\s*\\)"
            }
            var et = RegExp("rgb" + ee(Y, Y, Y)),
                er = RegExp("rgba" + ee(Y, Y, Y, Y)),
                ea = RegExp("hsl" + ee(Y, K, K)),
                en = RegExp("hsla" + ee(Y, K, K, Y)),
                es = /^#([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
                ei = /^#([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
                eo = /^#([0-9a-fA-F]{6})$/,
                el = /^#([0-9a-fA-F]{8})$/;

            function ef(e, t, r) {
                return (r < 0 && (r += 1), r > 1 && (r -= 1), r < 1 / 6) ? e + (t - e) * 6 * r : r < .5 ? t : r < 2 / 3 ? e + (t - e) * (2 / 3 - r) * 6 : e
            }

            function eu(e, t, r) {
                let a = r < .5 ? r * (1 + t) : r + t - r * t,
                    n = 2 * r - a;
                return Math.round(255 * ef(n, a, e + 1 / 3)) << 24 | Math.round(255 * ef(n, a, e)) << 16 | Math.round(255 * ef(n, a, e - 1 / 3)) << 8
            }

            function ed(e) {
                let t = parseInt(e, 10);
                return t < 0 ? 0 : t > 255 ? 255 : t
            }

            function ec(e) {
                return (parseFloat(e) % 360 + 360) % 360 / 360
            }

            function eh(e) {
                let t = parseFloat(e);
                return t < 0 ? 0 : t > 1 ? 255 : Math.round(255 * t)
            }

            function ep(e) {
                let t = parseFloat(e);
                return t < 0 ? 0 : t > 100 ? 1 : t / 100
            }

            function em(e) {
                let t, r = "number" == typeof e ? e >>> 0 === e && e >= 0 && e <= 0xffffffff ? e : null : (t = eo.exec(e)) ? parseInt(t[1] + "ff", 16) >>> 0 : Q && void 0 !== Q[e] ? Q[e] : (t = et.exec(e)) ? (ed(t[1]) << 24 | ed(t[2]) << 16 | ed(t[3]) << 8 | 255) >>> 0 : (t = er.exec(e)) ? (ed(t[1]) << 24 | ed(t[2]) << 16 | ed(t[3]) << 8 | eh(t[4])) >>> 0 : (t = es.exec(e)) ? parseInt(t[1] + t[1] + t[2] + t[2] + t[3] + t[3] + "ff", 16) >>> 0 : (t = el.exec(e)) ? parseInt(t[1], 16) >>> 0 : (t = ei.exec(e)) ? parseInt(t[1] + t[1] + t[2] + t[2] + t[3] + t[3] + t[4] + t[4], 16) >>> 0 : (t = ea.exec(e)) ? (255 | eu(ec(t[1]), ep(t[2]), ep(t[3]))) >>> 0 : (t = en.exec(e)) ? (eu(ec(t[1]), ep(t[2]), ep(t[3])) | eh(t[4])) >>> 0 : null;
                if (null === r) return e;
                let a = (0xff000000 & (r = r || 0)) >>> 24,
                    n = (0xff0000 & r) >>> 16,
                    s = (65280 & r) >>> 8,
                    i = (255 & r) / 255;
                return `rgba(${a}, ${n}, ${s}, ${i})`
            }
            var eg = (e, t, r) => {
                    if (R.fun(e)) return e;
                    if (R.arr(e)) return eg({
                        range: e,
                        output: t,
                        extrapolate: r
                    });
                    if (R.str(e.output[0])) return s(e);
                    let a = e.output,
                        n = e.range || [0, 1],
                        i = e.extrapolateLeft || e.extrapolate || "extend",
                        o = e.extrapolateRight || e.extrapolate || "extend",
                        l = e.easing || (e => e);
                    return t => {
                        let r = function(e, t) {
                            for (var r = 1; r < t.length - 1 && !(t[r] >= e); ++r);
                            return r - 1
                        }(t, n);
                        return function(e, t, r, a, n, s, i, o, l) {
                            let f = l ? l(e) : e;
                            if (f < t)
                                if ("identity" === i) return f;
                                else "clamp" === i && (f = t);
                            if (f > r)
                                if ("identity" === o) return f;
                                else "clamp" === o && (f = r);
                            return a === n ? a : t === r ? e <= t ? a : n : (-1 / 0 === t ? f = -f : 1 / 0 === r ? f -= t : f = (f - t) / (r - t), f = s(f), -1 / 0 === a ? f = -f : 1 / 0 === n ? f += a : f = f * (n - a) + a, f)
                        }(t, n[r], n[r + 1], a[r], a[r + 1], l, i, o, e.map)
                    }
                },
                ey = 2 * Math.PI / 3,
                ex = 2 * Math.PI / 4.5,
                eb = e => e < 1 / 2.75 ? 7.5625 * e * e : e < 2 / 2.75 ? 7.5625 * (e -= 1.5 / 2.75) * e + .75 : e < 2.5 / 2.75 ? 7.5625 * (e -= 2.25 / 2.75) * e + .9375 : 7.5625 * (e -= 2.625 / 2.75) * e + .984375,
                ev = {
                    linear: e => e,
                    easeInQuad: e => e * e,
                    easeOutQuad: e => 1 - (1 - e) * (1 - e),
                    easeInOutQuad: e => e < .5 ? 2 * e * e : 1 - Math.pow(-2 * e + 2, 2) / 2,
                    easeInCubic: e => e * e * e,
                    easeOutCubic: e => 1 - Math.pow(1 - e, 3),
                    easeInOutCubic: e => e < .5 ? 4 * e * e * e : 1 - Math.pow(-2 * e + 2, 3) / 2,
                    easeInQuart: e => e * e * e * e,
                    easeOutQuart: e => 1 - Math.pow(1 - e, 4),
                    easeInOutQuart: e => e < .5 ? 8 * e * e * e * e : 1 - Math.pow(-2 * e + 2, 4) / 2,
                    easeInQuint: e => e * e * e * e * e,
                    easeOutQuint: e => 1 - Math.pow(1 - e, 5),
                    easeInOutQuint: e => e < .5 ? 16 * e * e * e * e * e : 1 - Math.pow(-2 * e + 2, 5) / 2,
                    easeInSine: e => 1 - Math.cos(e * Math.PI / 2),
                    easeOutSine: e => Math.sin(e * Math.PI / 2),
                    easeInOutSine: e => -(Math.cos(Math.PI * e) - 1) / 2,
                    easeInExpo: e => 0 === e ? 0 : Math.pow(2, 10 * e - 10),
                    easeOutExpo: e => 1 === e ? 1 : 1 - Math.pow(2, -10 * e),
                    easeInOutExpo: e => 0 === e ? 0 : 1 === e ? 1 : e < .5 ? Math.pow(2, 20 * e - 10) / 2 : (2 - Math.pow(2, -20 * e + 10)) / 2,
                    easeInCirc: e => 1 - Math.sqrt(1 - Math.pow(e, 2)),
                    easeOutCirc: e => Math.sqrt(1 - Math.pow(e - 1, 2)),
                    easeInOutCirc: e => e < .5 ? (1 - Math.sqrt(1 - Math.pow(2 * e, 2))) / 2 : (Math.sqrt(1 - Math.pow(-2 * e + 2, 2)) + 1) / 2,
                    easeInBack: e => 2.70158 * e * e * e - 1.70158 * e * e,
                    easeOutBack: e => 1 + 2.70158 * Math.pow(e - 1, 3) + 1.70158 * Math.pow(e - 1, 2),
                    easeInOutBack: e => e < .5 ? Math.pow(2 * e, 2) * (7.189819 * e - 2.5949095) / 2 : (Math.pow(2 * e - 2, 2) * (3.5949095 * (2 * e - 2) + 2.5949095) + 2) / 2,
                    easeInElastic: e => 0 === e ? 0 : 1 === e ? 1 : -Math.pow(2, 10 * e - 10) * Math.sin((10 * e - 10.75) * ey),
                    easeOutElastic: e => 0 === e ? 0 : 1 === e ? 1 : Math.pow(2, -10 * e) * Math.sin((10 * e - .75) * ey) + 1,
                    easeInOutElastic: e => 0 === e ? 0 : 1 === e ? 1 : e < .5 ? -(Math.pow(2, 20 * e - 10) * Math.sin((20 * e - 11.125) * ex)) / 2 : Math.pow(2, -20 * e + 10) * Math.sin((20 * e - 11.125) * ex) / 2 + 1,
                    easeInBounce: e => 1 - eb(1 - e),
                    easeOutBounce: eb,
                    easeInOutBounce: e => e < .5 ? (1 - eb(1 - 2 * e)) / 2 : (1 + eb(2 * e - 1)) / 2,
                    steps: (e, t = "end") => r => {
                        let a = (r = "end" === t ? Math.min(r, .999) : Math.max(r, .001)) * e;
                        return Math.min(Math.max(("end" === t ? Math.floor(a) : Math.ceil(a)) / e, 0), 1)
                    }
                },
                e_ = Symbol.for("FluidValue.get"),
                ew = Symbol.for("FluidValue.observers"),
                ek = e => !!(e && e[e_]),
                eE = e => e && e[e_] ? e[e_]() : e,
                eM = e => e[ew] || null;

            function eP(e, t) {
                let r = e[ew];
                r && r.forEach(e => {
                    e.eventObserved ? e.eventObserved(t) : e(t)
                })
            }
            var eI = class {
                    constructor(e) {
                        if (!e && !(e = this.get)) throw Error("Unknown getter");
                        eS(this, e)
                    }
                },
                eS = (e, t) => eA(e, e_, t);

            function eC(e, t) {
                if (e[e_]) {
                    let r = e[ew];
                    r || eA(e, ew, r = new Set), !r.has(t) && (r.add(t), e.observerAdded && e.observerAdded(r.size, t))
                }
                return t
            }

            function eO(e, t) {
                let r = e[ew];
                if (r && r.has(t)) {
                    let a = r.size - 1;
                    a ? r.delete(t) : e[ew] = null, e.observerRemoved && e.observerRemoved(a, t)
                }
            }
            var eA = (e, t, r) => Object.defineProperty(e, t, {
                    value: r,
                    writable: !0,
                    configurable: !0
                }),
                eR = /[+\-]?(?:0|[1-9]\d*)(?:\.\d*)?(?:[eE][+\-]?\d+)?/g,
                eV = /(#(?:[0-9a-f]{2}){2,4}|(#[0-9a-f]{3})|(rgb|hsl)a?\((-?\d+%?[,\s]+){2,3}\s*[\d\.]+%?\))/gi,
                ej = RegExp(`(${eR.source})(%|[a-z]+)`, "i"),
                eq = /rgba\(([0-9\.-]+), ([0-9\.-]+), ([0-9\.-]+), ([0-9\.-]+)\)/gi,
                e$ = /var\((--[a-zA-Z0-9-_]+),? ?([a-zA-Z0-9 ()%#.,-]+)?\)/,
                ez = e => {
                    let [t, r] = eF(e);
                    if (!t || F()) return e;
                    let a = window.getComputedStyle(document.documentElement).getPropertyValue(t);
                    if (a) return a.trim();
                    if (r && r.startsWith("--")) {
                        let e = window.getComputedStyle(document.documentElement).getPropertyValue(r);
                        if (e) return e
                    } else if (r && e$.test(r)) return ez(r);
                    else if (r) return r;
                    return e
                },
                eF = e => {
                    let t = e$.exec(e);
                    if (!t) return [, ];
                    let [, r, a] = t;
                    return [r, a]
                },
                eQ = (e, t, r, a, n) => `rgba(${Math.round(t)}, ${Math.round(r)}, ${Math.round(a)}, ${n})`,
                eT = e => {
                    o || (o = Q ? RegExp(`(${Object.keys(Q).join("|")})(?!\\w)`, "g") : /^\b$/);
                    let t = e.output.map(e => eE(e).replace(e$, ez).replace(eV, em).replace(o, em)),
                        r = t.map(e => e.match(eR).map(Number)),
                        a = r[0].map((e, t) => r.map(e => {
                            if (!(t in e)) throw Error('The arity of each "output" value must be equal');
                            return e[t]
                        })).map(t => eg({ ...e,
                            output: t
                        }));
                    return e => {
                        let r = !ej.test(t[0]) && t.find(e => ej.test(e)) ? .replace(eR, ""),
                            n = 0;
                        return t[0].replace(eR, () => `${a[n++](e)}${r||""}`).replace(eq, eQ)
                    }
                },
                eN = "react-spring: ",
                eU = e => {
                    let t = !1;
                    if ("function" != typeof e) throw TypeError(`${eN}once requires a function parameter`);
                    return (...r) => {
                        t || (e(...r), t = !0)
                    }
                },
                eD = eU(console.warn),
                eL = eU(console.warn);

            function eB(e) {
                return R.str(e) && ("#" == e[0] || /\d/.test(e) || !F() && e$.test(e) || e in (Q || {}))
            }
            var eW = F() ? P.useEffect : P.useLayoutEffect;

            function eG() {
                let e, t = (0, P.useState)()[1],
                    r = (e = (0, P.useRef)(!1), eW(() => (e.current = !0, () => {
                        e.current = !1
                    }), []), e);
                return () => {
                    r.current && t(Math.random())
                }
            }
            var eZ = e => (0, P.useEffect)(e, eX),
                eX = [];

            function eH(e) {
                let t = (0, P.useRef)();
                return (0, P.useEffect)(() => {
                    t.current = e
                }), t.current
            }
            var eJ = Symbol.for("Animated:node"),
                eY = e => e && e[eJ],
                eK = (e, t) => Object.defineProperty(e, eJ, {
                    value: t,
                    writable: !0,
                    configurable: !0
                }),
                e0 = e => e && e[eJ] && e[eJ].getPayload(),
                e1 = class {
                    constructor() {
                        eK(this, this)
                    }
                    getPayload() {
                        return this.payload || []
                    }
                },
                e2 = class extends e1 {
                    constructor(e) {
                        super(), this._value = e, this.done = !0, this.durationProgress = 0, R.num(this._value) && (this.lastPosition = this._value)
                    }
                    static create(e) {
                        return new e2(e)
                    }
                    getPayload() {
                        return [this]
                    }
                    getValue() {
                        return this._value
                    }
                    setValue(e, t) {
                        return R.num(e) && (this.lastPosition = e, t && (e = Math.round(e / t) * t, this.done && (this.lastPosition = e))), this._value !== e && (this._value = e, !0)
                    }
                    reset() {
                        let {
                            done: e
                        } = this;
                        this.done = !1, R.num(this._value) && (this.elapsedTime = 0, this.durationProgress = 0, this.lastPosition = this._value, e && (this.lastVelocity = null), this.v0 = null)
                    }
                },
                e5 = class extends e2 {
                    constructor(e) {
                        super(0), this._string = null, this._toString = eg({
                            output: [e, e]
                        })
                    }
                    static create(e) {
                        return new e5(e)
                    }
                    getValue() {
                        let e = this._string;
                        return null == e ? this._string = this._toString(this._value) : e
                    }
                    setValue(e) {
                        if (R.str(e)) {
                            if (e == this._string) return !1;
                            this._string = e, this._value = 1
                        } else {
                            if (!super.setValue(e)) return !1;
                            this._string = null
                        }
                        return !0
                    }
                    reset(e) {
                        e && (this._toString = eg({
                            output: [this.getValue(), e]
                        })), this._value = 0, super.reset()
                    }
                },
                e8 = {
                    dependencies: null
                },
                e9 = class extends e1 {
                    constructor(e) {
                        super(), this.source = e, this.setValue(e)
                    }
                    getValue(e) {
                        let t = {};
                        return j(this.source, (r, a) => {
                            r && r[eJ] === r ? t[a] = r.getValue(e) : ek(r) ? t[a] = eE(r) : e || (t[a] = r)
                        }), t
                    }
                    setValue(e) {
                        this.source = e, this.payload = this._makePayload(e)
                    }
                    reset() {
                        let e;
                        this.payload && (e = this.payload, e.forEach(e => e.reset()))
                    }
                    _makePayload(e) {
                        if (e) {
                            let t = new Set;
                            return j(e, this._addToPayload, t), Array.from(t)
                        }
                    }
                    _addToPayload(e) {
                        let t;
                        e8.dependencies && ek(e) && e8.dependencies.add(e);
                        let r = e0(e);
                        r && (t = e => this.add(e), r.forEach(t))
                    }
                },
                e3 = class extends e9 {
                    constructor(e) {
                        super(e)
                    }
                    static create(e) {
                        return new e3(e)
                    }
                    getValue() {
                        return this.source.map(e => e.getValue())
                    }
                    setValue(e) {
                        let t = this.getPayload();
                        return e.length == t.length ? t.map((t, r) => t.setValue(e[r])).some(Boolean) : (super.setValue(e.map(e6)), !0)
                    }
                };

            function e6(e) {
                return (eB(e) ? e5 : e2).create(e)
            }

            function e7(e) {
                let t = eY(e);
                return t ? t.constructor : R.arr(e) ? e3 : eB(e) ? e5 : e2
            }
            var e4 = (e, t) => {
                    let r = !R.fun(e) || e.prototype && e.prototype.isReactComponent;
                    return (0, P.forwardRef)((a, n) => {
                        var s, i;
                        let o, l = (0, P.useRef)(null),
                            u = r && (0, P.useCallback)(e => {
                                var t, r;
                                t = n, r = e, t && (R.fun(t) ? t(r) : t.current = r), l.current = r
                            }, [n]),
                            [d, c] = (s = a, i = t, e8.dependencies = o = new Set, s.style && (s = { ...s,
                                style: i.createAnimatedStyle(s.style)
                            }), s = new e9(s), e8.dependencies = null, [s, o]),
                            h = eG(),
                            p = () => {
                                let e = l.current;
                                r && !e || !1 === (!!e && t.applyAnimatedValues(e, d.getValue(!0))) && h()
                            },
                            m = new te(p, c),
                            g = (0, P.useRef)();
                        eW(() => {
                            let e;
                            return g.current = m, e = e => eC(e, m), c.forEach(e), () => {
                                if (g.current) {
                                    let e;
                                    e = g.current.deps, e.forEach(e => eO(e, g.current)), f.cancel(g.current.update)
                                }
                            }
                        }), (0, P.useEffect)(p, []), eZ(() => () => {
                            let e, t = g.current;
                            e = t.deps, e.forEach(e => eO(e, t))
                        });
                        let y = t.getComponentProps(d.getValue());
                        return P.createElement(e, { ...y,
                            ref: u
                        })
                    })
                },
                te = class {
                    constructor(e, t) {
                        this.update = e, this.deps = t
                    }
                    eventObserved(e) {
                        "change" == e.type && f.write(this.update)
                    }
                },
                tt = Symbol.for("AnimatedComponent"),
                tr = e => R.str(e) ? e : e && R.str(e.displayName) ? e.displayName : R.fun(e) && e.name || null;

            function ta(e, ...t) {
                return R.fun(e) ? e(...t) : e
            }
            var tn = (e, t) => !0 === e || !!(t && e && (R.fun(e) ? e(t) : q(e).includes(t))),
                ts = (e, t) => R.obj(e) ? t && e[t] : e,
                ti = (e, t) => !0 === e.default ? e[t] : e.default ? e.default[t] : void 0,
                to = e => e,
                tl = (e, t = to) => {
                    let r = tf;
                    e.default && !0 !== e.default && (r = Object.keys(e = e.default));
                    let a = {};
                    for (let n of r) {
                        let r = t(e[n], n);
                        R.und(r) || (a[n] = r)
                    }
                    return a
                },
                tf = ["config", "onProps", "onStart", "onChange", "onPause", "onResume", "onRest"],
                tu = {
                    config: 1,
                    from: 1,
                    to: 1,
                    ref: 1,
                    loop: 1,
                    reset: 1,
                    pause: 1,
                    cancel: 1,
                    reverse: 1,
                    immediate: 1,
                    default: 1,
                    delay: 1,
                    onProps: 1,
                    onStart: 1,
                    onChange: 1,
                    onPause: 1,
                    onResume: 1,
                    onRest: 1,
                    onResolve: 1,
                    items: 1,
                    trail: 1,
                    sort: 1,
                    expires: 1,
                    initial: 1,
                    enter: 1,
                    update: 1,
                    leave: 1,
                    children: 1,
                    onDestroyed: 1,
                    keys: 1,
                    callId: 1,
                    parentId: 1
                };

            function td(e) {
                let t = function(e) {
                    let t = {},
                        r = 0;
                    if (j(e, (e, a) => {
                            !tu[a] && (t[a] = e, r++)
                        }), r) return t
                }(e);
                if (t) {
                    let r = {
                        to: t
                    };
                    return j(e, (e, a) => a in t || (r[a] = e)), r
                }
                return { ...e
                }
            }

            function tc(e) {
                return e = eE(e), R.arr(e) ? e.map(tc) : eB(e) ? S.createStringInterpolator({
                    range: [0, 1],
                    output: [e, e]
                })(1) : e
            }

            function th(e) {
                for (let t in e) return !0;
                return !1
            }

            function tp(e) {
                return R.fun(e) || R.arr(e) && R.obj(e[0])
            }

            function tm(e, t) {
                e.ref ? .delete(e), t ? .delete(e)
            }

            function tg(e, t) {
                t && e.ref !== t && (e.ref ? .delete(e), t.add(e), e.ref = t)
            }
            var ty = {
                    default: {
                        tension: 170,
                        friction: 26
                    },
                    gentle: {
                        tension: 120,
                        friction: 14
                    },
                    wobbly: {
                        tension: 180,
                        friction: 12
                    },
                    stiff: {
                        tension: 210,
                        friction: 20
                    },
                    slow: {
                        tension: 280,
                        friction: 60
                    },
                    molasses: {
                        tension: 280,
                        friction: 120
                    }
                },
                tx = { ...ty.default,
                    mass: 1,
                    damping: 1,
                    easing: ev.linear,
                    clamp: !1
                },
                tb = class {
                    constructor() {
                        this.velocity = 0, Object.assign(this, tx)
                    }
                };

            function tv(e, t) {
                if (R.und(t.decay)) {
                    let r = !R.und(t.tension) || !R.und(t.friction);
                    !r && R.und(t.frequency) && R.und(t.damping) && R.und(t.mass) || (e.duration = void 0, e.decay = void 0), r && (e.frequency = void 0)
                } else e.duration = void 0
            }
            var t_ = [],
                tw = class {
                    constructor() {
                        this.changed = !1, this.values = t_, this.toValues = null, this.fromValues = t_, this.config = new tb, this.immediate = !1
                    }
                };

            function tk(e, {
                key: t,
                props: r,
                defaultProps: a,
                state: n,
                actions: s
            }) {
                return new Promise((i, o) => {
                    let l, u, d = tn(r.cancel ? ? a ? .cancel, t);
                    if (d) p();
                    else {
                        R.und(r.pause) || (n.paused = tn(r.pause, t));
                        let e = a ? .pause;
                        !0 !== e && (e = n.paused || tn(e, t)), l = ta(r.delay || 0, t), e ? (n.resumeQueue.add(h), s.pause()) : (s.resume(), h())
                    }

                    function c() {
                        n.resumeQueue.add(h), n.timeouts.delete(u), u.cancel(), l = u.time - f.now()
                    }

                    function h() {
                        l > 0 && !S.skipAnimation ? (n.delayed = !0, u = f.setTimeout(p, l), n.pauseQueue.add(c), n.timeouts.add(u)) : p()
                    }

                    function p() {
                        n.delayed && (n.delayed = !1), n.pauseQueue.delete(c), n.timeouts.delete(u), e <= (n.cancelId || 0) && (d = !0);
                        try {
                            s.start({ ...r,
                                callId: e,
                                cancel: d
                            }, i)
                        } catch (e) {
                            o(e)
                        }
                    }
                })
            }
            var tE = (e, t) => 1 == t.length ? t[0] : t.some(e => e.cancelled) ? tI(e.get()) : t.every(e => e.noop) ? tM(e.get()) : tP(e.get(), t.every(e => e.finished)),
                tM = e => ({
                    value: e,
                    noop: !0,
                    finished: !0,
                    cancelled: !1
                }),
                tP = (e, t, r = !1) => ({
                    value: e,
                    finished: t,
                    cancelled: r
                }),
                tI = e => ({
                    value: e,
                    cancelled: !0,
                    finished: !1
                });

            function tS(e, t, r, a) {
                let {
                    callId: n,
                    parentId: s,
                    onRest: i
                } = t, {
                    asyncTo: o,
                    promise: l
                } = r;
                return s || e !== o || t.reset ? r.promise = (async () => {
                    let u, d, c;
                    r.asyncId = n, r.asyncTo = e;
                    let h = tl(t, (e, t) => "onRest" === t ? void 0 : e),
                        p = new Promise((e, t) => (u = e, d = t)),
                        m = e => {
                            let t = n <= (r.cancelId || 0) && tI(a) || n !== r.asyncId && tP(a, !1);
                            if (t) throw e.result = t, d(e), e
                        },
                        g = (e, t) => {
                            let s = new tO,
                                i = new tA;
                            return (async () => {
                                if (S.skipAnimation) throw tC(r), i.result = tP(a, !1), d(i), i;
                                m(s);
                                let o = R.obj(e) ? { ...e
                                } : { ...t,
                                    to: e
                                };
                                o.parentId = n, j(h, (e, t) => {
                                    R.und(o[t]) && (o[t] = e)
                                });
                                let l = await a.start(o);
                                return m(s), r.paused && await new Promise(e => {
                                    r.resumeQueue.add(e)
                                }), l
                            })()
                        };
                    if (S.skipAnimation) return tC(r), tP(a, !1);
                    try {
                        let t;
                        t = R.arr(e) ? (async e => {
                            for (let t of e) await g(t)
                        })(e) : Promise.resolve(e(g, a.stop.bind(a))), await Promise.all([t.then(u), p]), c = tP(a.get(), !0, !1)
                    } catch (e) {
                        if (e instanceof tO) c = e.result;
                        else if (e instanceof tA) c = e.result;
                        else throw e
                    } finally {
                        n == r.asyncId && (r.asyncId = s, r.asyncTo = s ? o : void 0, r.promise = s ? l : void 0)
                    }
                    return R.fun(i) && f.batchedUpdates(() => {
                        i(c, a, a.item)
                    }), c
                })() : l
            }

            function tC(e, t) {
                $(e.timeouts, e => e.cancel()), e.pauseQueue.clear(), e.resumeQueue.clear(), e.asyncId = e.asyncTo = e.promise = void 0, t && (e.cancelId = t)
            }
            var tO = class extends Error {
                    constructor() {
                        super("An async animation has been interrupted. You see this error because you forgot to use `await` or `.catch(...)` on its returned promise.")
                    }
                },
                tA = class extends Error {
                    constructor() {
                        super("SkipAnimationSignal")
                    }
                },
                tR = 1,
                tV = class extends eI {
                    constructor() {
                        super(...arguments), this.id = tR++, this._priority = 0
                    }
                    get priority() {
                        return this._priority
                    }
                    set priority(e) {
                        this._priority != e && (this._priority = e, this._onPriorityChange(e))
                    }
                    get() {
                        let e = eY(this);
                        return e && e.getValue()
                    }
                    to(...e) {
                        return S.to(this, e)
                    }
                    interpolate(...e) {
                        return eD(`${eN}The "interpolate" function is deprecated in v9 (use "to" instead)`), S.to(this, e)
                    }
                    toJSON() {
                        return this.get()
                    }
                    observerAdded(e) {
                        1 == e && this._attach()
                    }
                    observerRemoved(e) {
                        0 == e && this._detach()
                    }
                    _attach() {}
                    _detach() {}
                    _onChange(e, t = !1) {
                        eP(this, {
                            type: "change",
                            parent: this,
                            value: e,
                            idle: t
                        })
                    }
                    _onPriorityChange(e) {
                        this.idle || G.sort(this), eP(this, {
                            type: "priority",
                            parent: this,
                            priority: e
                        })
                    }
                },
                tj = Symbol.for("SpringPhase"),
                tq = e => (1 & e[tj]) > 0,
                t$ = e => (2 & e[tj]) > 0,
                tz = e => (4 & e[tj]) > 0,
                tF = (e, t) => t ? e[tj] |= 3 : e[tj] &= -3,
                tQ = (e, t) => t ? e[tj] |= 4 : e[tj] &= -5,
                tT = class extends tV {
                    constructor(e, t) {
                        if (super(), this.animation = new tw, this.defaultProps = {}, this._state = {
                                paused: !1,
                                delayed: !1,
                                pauseQueue: new Set,
                                resumeQueue: new Set,
                                timeouts: new Set
                            }, this._pendingCalls = new Set, this._lastCallId = 0, this._lastToId = 0, this._memoizedDuration = 0, !R.und(e) || !R.und(t)) {
                            let r = R.obj(e) ? { ...e
                            } : { ...t,
                                from: e
                            };
                            R.und(r.default) && (r.default = !0), this.start(r)
                        }
                    }
                    get idle() {
                        return !(t$(this) || this._state.asyncTo) || tz(this)
                    }
                    get goal() {
                        return eE(this.animation.to)
                    }
                    get velocity() {
                        let e = eY(this);
                        return e instanceof e2 ? e.lastVelocity || 0 : e.getPayload().map(e => e.lastVelocity || 0)
                    }
                    get hasAnimated() {
                        return tq(this)
                    }
                    get isAnimating() {
                        return t$(this)
                    }
                    get isPaused() {
                        return tz(this)
                    }
                    get isDelayed() {
                        return this._state.delayed
                    }
                    advance(e) {
                        let t = !0,
                            r = !1,
                            a = this.animation,
                            {
                                toValues: n
                            } = a,
                            {
                                config: s
                            } = a,
                            i = e0(a.to);
                        !i && ek(a.to) && (n = q(eE(a.to))), a.values.forEach((o, l) => {
                            if (o.done) return;
                            let f = o.constructor == e5 ? 1 : i ? i[l].lastPosition : n[l],
                                u = a.immediate,
                                d = f;
                            if (!u) {
                                let t;
                                if (d = o.lastPosition, s.tension <= 0) {
                                    o.done = !0;
                                    return
                                }
                                let r = o.elapsedTime += e,
                                    n = a.fromValues[l],
                                    i = null != o.v0 ? o.v0 : o.v0 = R.arr(s.velocity) ? s.velocity[l] : s.velocity,
                                    c = s.precision || (n == f ? .005 : Math.min(1, .001 * Math.abs(f - n)));
                                if (R.und(s.duration))
                                    if (s.decay) {
                                        let e = !0 === s.decay ? .998 : s.decay,
                                            a = Math.exp(-(1 - e) * r);
                                        d = n + i / (1 - e) * (1 - a), u = Math.abs(o.lastPosition - d) <= c, t = i * a
                                    } else {
                                        t = null == o.lastVelocity ? i : o.lastVelocity;
                                        let r = s.restVelocity || c / 10,
                                            a = s.clamp ? 0 : s.bounce,
                                            l = !R.und(a),
                                            h = n == f ? o.v0 > 0 : n < f,
                                            p = Math.ceil(e / 1);
                                        for (let e = 0; e < p && !(!(Math.abs(t) > r) && (u = Math.abs(f - d) <= c)); ++e) {
                                            l && (d == f || d > f == h) && (t = -t * a, d = f);
                                            let e = (-(1e-6 * s.tension) * (d - f) + -(.001 * s.friction) * t) / s.mass;
                                            t += +e, d += +t
                                        }
                                    }
                                else {
                                    let a = 1;
                                    s.duration > 0 && (this._memoizedDuration !== s.duration && (this._memoizedDuration = s.duration, o.durationProgress > 0 && (o.elapsedTime = s.duration * o.durationProgress, r = o.elapsedTime += e)), o.durationProgress = a = (a = (s.progress || 0) + r / this._memoizedDuration) > 1 ? 1 : a < 0 ? 0 : a), t = ((d = n + s.easing(a) * (f - n)) - o.lastPosition) / e, u = 1 == a
                                }
                                o.lastVelocity = t, Number.isNaN(d) && (console.warn("Got NaN while animating:", this), u = !0)
                            }
                            i && !i[l].done && (u = !1), u ? o.done = !0 : t = !1, o.setValue(d, s.round) && (r = !0)
                        });
                        let o = eY(this),
                            l = o.getValue();
                        if (t) {
                            let e = eE(a.to);
                            (l !== e || r) && !s.decay ? (o.setValue(e), this._onChange(e)) : r && s.decay && this._onChange(l), this._stop()
                        } else r && this._onChange(l)
                    }
                    set(e) {
                        return f.batchedUpdates(() => {
                            this._stop(), this._focus(e), this._set(e)
                        }), this
                    }
                    pause() {
                        this._update({
                            pause: !0
                        })
                    }
                    resume() {
                        this._update({
                            pause: !1
                        })
                    }
                    finish() {
                        if (t$(this)) {
                            let {
                                to: e,
                                config: t
                            } = this.animation;
                            f.batchedUpdates(() => {
                                this._onStart(), t.decay || this._set(e, !1), this._stop()
                            })
                        }
                        return this
                    }
                    update(e) {
                        return (this.queue || (this.queue = [])).push(e), this
                    }
                    start(e, t) {
                        let r;
                        return R.und(e) ? (r = this.queue || [], this.queue = []) : r = [R.obj(e) ? e : { ...t,
                            to: e
                        }], Promise.all(r.map(e => this._update(e))).then(e => tE(this, e))
                    }
                    stop(e) {
                        let {
                            to: t
                        } = this.animation;
                        return this._focus(this.get()), tC(this._state, e && this._lastCallId), f.batchedUpdates(() => this._stop(t, e)), this
                    }
                    reset() {
                        this._update({
                            reset: !0
                        })
                    }
                    eventObserved(e) {
                        "change" == e.type ? this._start() : "priority" == e.type && (this.priority = e.priority + 1)
                    }
                    _prepareNode(e) {
                        let t = this.key || "",
                            {
                                to: r,
                                from: a
                            } = e;
                        (null == (r = R.obj(r) ? r[t] : r) || tp(r)) && (r = void 0), null == (a = R.obj(a) ? a[t] : a) && (a = void 0);
                        let n = {
                            to: r,
                            from: a
                        };
                        return !tq(this) && (e.reverse && ([r, a] = [a, r]), a = eE(a), R.und(a) ? eY(this) || this._set(r) : this._set(a)), n
                    }
                    _update({ ...e
                    }, t) {
                        let {
                            key: r,
                            defaultProps: a
                        } = this;
                        e.default && Object.assign(a, tl(e, (e, t) => /^on/.test(t) ? ts(e, r) : e)), tW(this, e, "onProps"), tG(this, "onProps", e, this);
                        let n = this._prepareNode(e);
                        if (Object.isFrozen(this)) throw Error("Cannot animate a `SpringValue` object that is frozen. Did you forget to pass your component to `animated(...)` before animating its props?");
                        let s = this._state;
                        return tk(++this._lastCallId, {
                            key: r,
                            props: e,
                            defaultProps: a,
                            state: s,
                            actions: {
                                pause: () => {
                                    tz(this) || (tQ(this, !0), z(s.pauseQueue), tG(this, "onPause", tP(this, tN(this, this.animation.to)), this))
                                },
                                resume: () => {
                                    tz(this) && (tQ(this, !1), t$(this) && this._resume(), z(s.resumeQueue), tG(this, "onResume", tP(this, tN(this, this.animation.to)), this))
                                },
                                start: this._merge.bind(this, n)
                            }
                        }).then(r => {
                            if (e.loop && r.finished && !(t && r.noop)) {
                                let t = tU(e);
                                if (t) return this._update(t, !0)
                            }
                            return r
                        })
                    }
                    _merge(e, t, r) {
                        if (t.cancel) return this.stop(!0), r(tI(this));
                        let a = !R.und(e.to),
                            n = !R.und(e.from);
                        if (a || n)
                            if (!(t.callId > this._lastToId)) return r(tI(this));
                            else this._lastToId = t.callId;
                        let {
                            key: s,
                            defaultProps: i,
                            animation: o
                        } = this, {
                            to: l,
                            from: u
                        } = o, {
                            to: d = l,
                            from: c = u
                        } = e;
                        n && !a && (!t.default || R.und(d)) && (d = c), t.reverse && ([d, c] = [c, d]);
                        let h = !V(c, u);
                        h && (o.from = c), c = eE(c);
                        let p = !V(d, l);
                        p && this._focus(d);
                        let m = tp(t.to),
                            {
                                config: g
                            } = o,
                            {
                                decay: y,
                                velocity: x
                            } = g;
                        (a || n) && (g.velocity = 0), t.config && !m && function(e, t, r) {
                            for (let a in r && (tv(r = { ...r
                                }, t), t = { ...r,
                                    ...t
                                }), tv(e, t), Object.assign(e, t), tx) null == e[a] && (e[a] = tx[a]);
                            let {
                                frequency: a,
                                damping: n
                            } = e, {
                                mass: s
                            } = e;
                            R.und(a) || (a < .01 && (a = .01), n < 0 && (n = 0), e.tension = Math.pow(2 * Math.PI / a, 2) * s, e.friction = 4 * Math.PI * n * s / a)
                        }(g, ta(t.config, s), t.config !== i.config ? ta(i.config, s) : void 0);
                        let b = eY(this);
                        if (!b || R.und(d)) return r(tP(this, !0));
                        let v = R.und(t.reset) ? n && !t.default : !R.und(c) && tn(t.reset, s),
                            _ = v ? c : this.get(),
                            w = tc(d),
                            k = R.num(w) || R.arr(w) || eB(w),
                            E = !m && (!k || tn(i.immediate || t.immediate, s));
                        if (p) {
                            let e = e7(d);
                            if (e !== b.constructor)
                                if (E) b = this._set(w);
                                else throw Error(`Cannot animate between ${b.constructor.name} and ${e.name}, as the "to" prop suggests`)
                        }
                        let M = b.constructor,
                            P = ek(d),
                            I = !1;
                        if (!P) {
                            let e = v || !tq(this) && h;
                            (p || e) && (P = !(I = V(tc(_), w))), (V(o.immediate, E) || E) && V(g.decay, y) && V(g.velocity, x) || (P = !0)
                        }
                        if (I && t$(this) && (o.changed && !v ? P = !0 : P || this._stop(l)), !m && ((P || ek(l)) && (o.values = b.getPayload(), o.toValues = ek(d) ? null : M == e5 ? [1] : q(w)), o.immediate != E && (o.immediate = E, E || v || this._set(l)), P)) {
                            let e, {
                                onRest: a
                            } = o;
                            e = e => tW(this, t, e), tB.forEach(e);
                            let n = tP(this, tN(this, l));
                            z(this._pendingCalls, n), this._pendingCalls.add(r), o.changed && f.batchedUpdates(() => {
                                o.changed = !v, a ? .(n, this), v ? ta(i.onRest, n) : o.onStart ? .(n, this)
                            })
                        }
                        v && this._set(_), m ? r(tS(t.to, t, this._state, this)) : P ? this._start() : t$(this) && !p ? this._pendingCalls.add(r) : r(tM(_))
                    }
                    _focus(e) {
                        let t = this.animation;
                        e !== t.to && (eM(this) && this._detach(), t.to = e, eM(this) && this._attach())
                    }
                    _attach() {
                        let e = 0,
                            {
                                to: t
                            } = this.animation;
                        ek(t) && (eC(t, this), t instanceof tV && (e = t.priority + 1)), this.priority = e
                    }
                    _detach() {
                        let {
                            to: e
                        } = this.animation;
                        ek(e) && eO(e, this)
                    }
                    _set(e, t = !0) {
                        let r = eE(e);
                        if (!R.und(r)) {
                            let e = eY(this);
                            if (!e || !V(r, e.getValue())) {
                                let a = e7(r);
                                e && e.constructor == a ? e.setValue(r) : eK(this, a.create(r)), e && f.batchedUpdates(() => {
                                    this._onChange(r, t)
                                })
                            }
                        }
                        return eY(this)
                    }
                    _onStart() {
                        let e = this.animation;
                        e.changed || (e.changed = !0, tG(this, "onStart", tP(this, tN(this, e.to)), this))
                    }
                    _onChange(e, t) {
                        t || (this._onStart(), ta(this.animation.onChange, e, this)), ta(this.defaultProps.onChange, e, this), super._onChange(e, t)
                    }
                    _start() {
                        let e = this.animation;
                        eY(this).reset(eE(e.to)), e.immediate || (e.fromValues = e.values.map(e => e.lastPosition)), !t$(this) && (tF(this, !0), tz(this) || this._resume())
                    }
                    _resume() {
                        S.skipAnimation ? this.finish() : G.start(this)
                    }
                    _stop(e, t) {
                        if (t$(this)) {
                            let r;
                            tF(this, !1);
                            let a = this.animation;
                            r = a.values, r.forEach(e => {
                                e.done = !0
                            }), a.toValues && (a.onChange = a.onPause = a.onResume = void 0), eP(this, {
                                type: "idle",
                                parent: this
                            });
                            let n = t ? tI(this.get()) : tP(this.get(), tN(this, e ? ? a.to));
                            z(this._pendingCalls, n), a.changed && (a.changed = !1, tG(this, "onRest", n, this))
                        }
                    }
                };

            function tN(e, t) {
                let r = tc(t);
                return V(tc(e.get()), r)
            }

            function tU(e, t = e.loop, r = e.to) {
                let a = ta(t);
                if (a) {
                    let n = !0 !== a && td(a),
                        s = (n || e).reverse,
                        i = !n || n.reset;
                    return tD({ ...e,
                        loop: t,
                        default: !1,
                        pause: void 0,
                        to: !s || tp(r) ? r : void 0,
                        from: i ? e.from : void 0,
                        reset: i,
                        ...n
                    })
                }
            }

            function tD(e) {
                let {
                    to: t,
                    from: r
                } = e = td(e), a = new Set;
                return R.obj(t) && tL(t, a), R.obj(r) && tL(r, a), e.keys = a.size ? Array.from(a) : null, e
            }

            function tL(e, t) {
                j(e, (e, r) => null != e && t.add(r))
            }
            var tB = ["onStart", "onRest", "onChange", "onPause", "onResume"];

            function tW(e, t, r) {
                e.animation[r] = t[r] !== ti(t, r) ? ts(t[r], e.key) : void 0
            }

            function tG(e, t, ...r) {
                e.animation[t] ? .(...r), e.defaultProps[t] ? .(...r)
            }
            var tZ = ["onStart", "onChange", "onRest"],
                tX = 1,
                tH = class {
                    constructor(e, t) {
                        this.id = tX++, this.springs = {}, this.queue = [], this._lastAsyncId = 0, this._active = new Set, this._changed = new Set, this._started = !1, this._state = {
                            paused: !1,
                            pauseQueue: new Set,
                            resumeQueue: new Set,
                            timeouts: new Set
                        }, this._events = {
                            onStart: new Map,
                            onChange: new Map,
                            onRest: new Map
                        }, this._onFrame = this._onFrame.bind(this), t && (this._flush = t), e && this.start({
                            default: !0,
                            ...e
                        })
                    }
                    get idle() {
                        return !this._state.asyncTo && Object.values(this.springs).every(e => e.idle && !e.isDelayed && !e.isPaused)
                    }
                    get item() {
                        return this._item
                    }
                    set item(e) {
                        this._item = e
                    }
                    get() {
                        let e = {};
                        return this.each((t, r) => e[r] = t.get()), e
                    }
                    set(e) {
                        for (let t in e) {
                            let r = e[t];
                            R.und(r) || this.springs[t].set(r)
                        }
                    }
                    update(e) {
                        return e && this.queue.push(tD(e)), this
                    }
                    start(e) {
                        let {
                            queue: t
                        } = this;
                        return (e ? t = q(e).map(tD) : this.queue = [], this._flush) ? this._flush(this, t) : (t5(this, t), tJ(this, t))
                    }
                    stop(e, t) {
                        if (!!e !== e && (t = e), t) {
                            let r, a = this.springs;
                            r = q(t), r.forEach(t => a[t].stop(!!e))
                        } else tC(this._state, this._lastAsyncId), this.each(t => t.stop(!!e));
                        return this
                    }
                    pause(e) {
                        if (R.und(e)) this.start({
                            pause: !0
                        });
                        else {
                            let t, r = this.springs;
                            t = q(e), t.forEach(e => r[e].pause())
                        }
                        return this
                    }
                    resume(e) {
                        if (R.und(e)) this.start({
                            pause: !1
                        });
                        else {
                            let t, r = this.springs;
                            t = q(e), t.forEach(e => r[e].resume())
                        }
                        return this
                    }
                    each(e) {
                        j(this.springs, e)
                    }
                    _onFrame() {
                        let {
                            onStart: e,
                            onChange: t,
                            onRest: r
                        } = this._events, a = this._active.size > 0, n = this._changed.size > 0;
                        (a && !this._started || n && !this._started) && (this._started = !0, $(e, ([e, t]) => {
                            t.value = this.get(), e(t, this, this._item)
                        }));
                        let s = !a && this._started,
                            i = n || s && r.size ? this.get() : null;
                        n && t.size && $(t, ([e, t]) => {
                            t.value = i, e(t, this, this._item)
                        }), s && (this._started = !1, $(r, ([e, t]) => {
                            t.value = i, e(t, this, this._item)
                        }))
                    }
                    eventObserved(e) {
                        if ("change" == e.type) this._changed.add(e.parent), e.idle || this._active.add(e.parent);
                        else {
                            if ("idle" != e.type) return;
                            this._active.delete(e.parent)
                        }
                        f.onFrame(this._onFrame)
                    }
                };

            function tJ(e, t) {
                return Promise.all(t.map(t => tY(e, t))).then(t => tE(e, t))
            }
            async function tY(e, t, r) {
                let {
                    keys: a,
                    to: n,
                    from: s,
                    loop: i,
                    onRest: o,
                    onResolve: l
                } = t, u = R.obj(t.default) && t.default;
                i && (t.loop = !1), !1 === n && (t.to = null), !1 === s && (t.from = null);
                let d = R.arr(n) || R.fun(n) ? n : void 0;
                if (d) t.to = void 0, t.onRest = void 0, u && (u.onRest = void 0);
                else tZ.forEach(r => {
                    let a = t[r];
                    if (R.fun(a)) {
                        let n = e._events[r];
                        t[r] = ({
                            finished: e,
                            cancelled: t
                        }) => {
                            let r = n.get(a);
                            r ? (e || (r.finished = !1), t && (r.cancelled = !0)) : n.set(a, {
                                value: null,
                                finished: e || !1,
                                cancelled: t || !1
                            })
                        }, u && (u[r] = t[r])
                    }
                });
                let c = e._state;
                t.pause === !c.paused ? (c.paused = t.pause, z(t.pause ? c.pauseQueue : c.resumeQueue)) : c.paused && (t.pause = !0);
                let h = (a || Object.keys(e.springs)).map(r => e.springs[r].start(t)),
                    p = !0 === t.cancel || !0 === ti(t, "cancel");
                (d || p && c.asyncId) && h.push(tk(++e._lastAsyncId, {
                    props: t,
                    state: c,
                    actions: {
                        pause: A,
                        resume: A,
                        start(t, r) {
                            p ? (tC(c, e._lastAsyncId), r(tI(e))) : (t.onRest = o, r(tS(d, t, c, e)))
                        }
                    }
                })), c.paused && await new Promise(e => {
                    c.resumeQueue.add(e)
                });
                let m = tE(e, await Promise.all(h));
                if (i && m.finished && !(r && m.noop)) {
                    let r = tU(t, i, n);
                    if (r) return t5(e, [r]), tY(e, r, !0)
                }
                return l && f.batchedUpdates(() => l(m, e, e.item)), m
            }

            function tK(e, t) {
                let r, a, n = { ...e.springs
                };
                return t && (r = q(t), a = e => {
                    R.und(e.keys) && (e = tD(e)), R.obj(e.to) || (e = { ...e,
                        to: void 0
                    }), t2(n, e, e => t1(e))
                }, r.forEach(a)), t0(e, n), n
            }

            function t0(e, t) {
                j(t, (t, r) => {
                    e.springs[r] || (e.springs[r] = t, eC(t, e))
                })
            }

            function t1(e, t) {
                let r = new tT;
                return r.key = e, t && eC(r, t), r
            }

            function t2(e, t, r) {
                let a;
                t.keys && (a = t.keys, a.forEach(a => {
                    (e[a] || (e[a] = r(a)))._prepareNode(t)
                }))
            }

            function t5(e, t) {
                t.forEach(t => {
                    t2(e.springs, t, t => t1(t, e))
                })
            }
            var t8 = ({
                    children: e,
                    ...t
                }) => {
                    let r = (0, P.useContext)(t9),
                        a = t.pause || !!r.pause,
                        n = t.immediate || !!r.immediate;
                    t = function(e, t) {
                        let [r] = (0, P.useState)(() => ({
                            inputs: t,
                            result: e()
                        })), a = (0, P.useRef)(), n = a.current, s = n;
                        return s ? t && s.inputs && function(e, t) {
                            if (e.length !== t.length) return !1;
                            for (let r = 0; r < e.length; r++)
                                if (e[r] !== t[r]) return !1;
                            return !0
                        }(t, s.inputs) || (s = {
                            inputs: t,
                            result: e()
                        }) : s = r, (0, P.useEffect)(() => {
                            a.current = s, n == r && (r.inputs = r.result = void 0)
                        }, [s]), s.result
                    }(() => ({
                        pause: a,
                        immediate: n
                    }), [a, n]);
                    let {
                        Provider: s
                    } = t9;
                    return P.createElement(s, {
                        value: t
                    }, e)
                },
                t9 = (n = {}, Object.assign(a = t8, P.createContext(n)), a.Provider._context = a, a.Consumer._context = a, a);
            t8.Provider = t9.Provider, t8.Consumer = t9.Consumer;
            var t3 = () => {
                let e = [],
                    t = function(t) {
                        let a;
                        eL(`${eN}Directly calling start instead of using the api object is deprecated in v9 (use ".start" instead), this will be removed in later 0.X.0 versions`);
                        let n = [];
                        return a = (e, a) => {
                            if (R.und(t)) n.push(e.start());
                            else {
                                let s = r(t, e, a);
                                s && n.push(e.start(s))
                            }
                        }, e.forEach(a), n
                    };
                t.current = e, t.add = function(t) {
                    e.includes(t) || e.push(t)
                }, t.delete = function(t) {
                    let r = e.indexOf(t);
                    ~r && e.splice(r, 1)
                }, t.pause = function() {
                    let t;
                    return t = e => e.pause(...arguments), e.forEach(t), this
                }, t.resume = function() {
                    let t;
                    return t = e => e.resume(...arguments), e.forEach(t), this
                }, t.set = function(t) {
                    e.forEach((e, r) => {
                        let a = R.fun(t) ? t(r, e) : t;
                        a && e.set(a)
                    })
                }, t.start = function(t) {
                    let r, a = [];
                    return r = (e, r) => {
                        if (R.und(t)) a.push(e.start());
                        else {
                            let n = this._getProps(t, e, r);
                            n && a.push(e.start(n))
                        }
                    }, e.forEach(r), a
                }, t.stop = function() {
                    let t;
                    return t = e => e.stop(...arguments), e.forEach(t), this
                }, t.update = function(t) {
                    let r;
                    return r = (e, r) => e.update(this._getProps(t, e, r)), e.forEach(r), this
                };
                let r = function(e, t, r) {
                    return R.fun(e) ? e(r, t) : e
                };
                return t._getProps = r, t
            };

            function t6(e, t, r) {
                let a = R.fun(t) && t;
                a && !r && (r = []);
                let n = (0, P.useMemo)(() => a || 3 == arguments.length ? t3() : void 0, []),
                    s = (0, P.useRef)(0),
                    i = eG(),
                    o = (0, P.useMemo)(() => ({
                        ctrls: [],
                        queue: [],
                        flush(e, t) {
                            let r = tK(e, t);
                            return !(s.current > 0) || o.queue.length || Object.keys(r).some(t => !e.springs[t]) ? new Promise(a => {
                                t0(e, r), o.queue.push(() => {
                                    a(tJ(e, t))
                                }), i()
                            }) : tJ(e, t)
                        }
                    }), []),
                    l = (0, P.useRef)([...o.ctrls]),
                    f = [],
                    u = eH(e) || 0;

                function d(e, r) {
                    for (let n = e; n < r; n++) {
                        let e = l.current[n] || (l.current[n] = new tH(null, o.flush)),
                            r = a ? a(n, e) : t[n];
                        r && (f[n] = function(e) {
                            let t = tD(e);
                            return R.und(t.default) && (t.default = tl(t)), t
                        }(r))
                    }
                }(0, P.useMemo)(() => {
                    let t;
                    t = l.current.slice(e, u), t.forEach(e => {
                        tm(e, n), e.stop(!0)
                    }), l.current.length = e, d(u, e)
                }, [e]), (0, P.useMemo)(() => {
                    d(0, Math.min(u, e))
                }, r);
                let c = l.current.map((e, t) => tK(e, f[t])),
                    h = (0, P.useContext)(t8),
                    p = eH(h),
                    m = h !== p && th(h);
                eW(() => {
                    let e;
                    s.current++, o.ctrls = l.current;
                    let {
                        queue: t
                    } = o;
                    t.length && (o.queue = [], t.forEach(e => e()));
                    e = l.current, e.forEach((e, t) => {
                        n ? .add(e), m && e.start({
                            default: h
                        });
                        let r = f[t];
                        r && (tg(e, r.ref), e.ref ? e.queue.push(r) : e.start(r))
                    })
                }), eZ(() => () => {
                    let e;
                    e = o.ctrls, e.forEach(e => e.stop(!0))
                });
                let g = c.map(e => ({ ...e
                }));
                return n ? [g, n] : g
            }

            function t7(e, t) {
                let r = R.fun(e),
                    [
                        [a], n
                    ] = t6(1, r ? e : [e], r ? t || [] : t);
                return r || 2 == arguments.length ? [a, n] : a
            }

            function t4(e, t, r) {
                let a, n = R.fun(t) && t,
                    {
                        reset: s,
                        sort: i,
                        trail: o = 0,
                        expires: l = !0,
                        exitBeforeEnter: f = !1,
                        onDestroyed: u,
                        ref: d,
                        config: c
                    } = n ? n() : t,
                    h = (0, P.useMemo)(() => n || 3 == arguments.length ? t3() : void 0, []),
                    p = q(e),
                    m = [],
                    g = (0, P.useRef)(null),
                    y = s ? null : g.current;
                eW(() => {
                    g.current = m
                }), eZ(() => {
                    let e;
                    return e = e => {
                        h ? .add(e.ctrl), e.ctrl.ref = h
                    }, m.forEach(e), () => {
                        let e;
                        e = g.current, e.forEach(e => {
                            e.expired && clearTimeout(e.expirationId), tm(e.ctrl, h), e.ctrl.stop(!0)
                        })
                    }
                });
                let x = function(e, {
                        key: t,
                        keys: r = t
                    }, a) {
                        if (null === r) {
                            let t = new Set;
                            return e.map(e => {
                                let r = a && a.find(r => r.item === e && "leave" !== r.phase && !t.has(r));
                                return r ? (t.add(r), r.key) : re++
                            })
                        }
                        return R.und(r) ? e : R.fun(r) ? e.map(r) : q(r)
                    }(p, n ? n() : t, y),
                    b = s && g.current || [];
                eW(() => {
                    let e;
                    return e = ({
                        ctrl: e,
                        item: t,
                        key: r
                    }) => {
                        tm(e, h), ta(u, t, r)
                    }, b.forEach(e)
                });
                let v = [];
                if (y && y.forEach((e, t) => {
                        e.expired ? (clearTimeout(e.expirationId), b.push(e)) : ~(t = v[t] = x.indexOf(e.key)) && (m[t] = e)
                    }), a = (e, t) => {
                        m[t] || (m[t] = {
                            key: x[t],
                            item: e,
                            phase: "mount",
                            ctrl: new tH
                        }, m[t].ctrl.item = e)
                    }, p.forEach(a), v.length) {
                    let e = -1,
                        {
                            leave: r
                        } = n ? n() : t;
                    v.forEach((t, a) => {
                        let n = y[a];
                        ~t ? (e = m.indexOf(n), m[e] = { ...n,
                            item: p[t]
                        }) : r && m.splice(++e, 0, n)
                    })
                }
                R.fun(i) && m.sort((e, t) => i(e.item, t.item));
                let _ = -o,
                    w = eG(),
                    k = tl(t),
                    E = new Map,
                    M = (0, P.useRef)(new Map),
                    I = (0, P.useRef)(!1);
                m.forEach((e, r) => {
                    let a, s, i = e.key,
                        u = e.phase,
                        h = n ? n() : t,
                        p = ta(h.delay || 0, i);
                    if ("mount" == u) a = h.enter, s = "enter";
                    else {
                        let e = 0 > x.indexOf(i);
                        if ("leave" != u)
                            if (e) a = h.leave, s = "leave";
                            else {
                                if (!(a = h.update)) return;
                                s = "update"
                            }
                        else {
                            if (e) return;
                            a = h.enter, s = "enter"
                        }
                    }
                    if (a = ta(a, e.item, r), !(a = R.obj(a) ? td(a) : {
                            to: a
                        }).config) {
                        let t = c || k.config;
                        a.config = ta(t, e.item, r, s)
                    }
                    _ += o;
                    let m = { ...k,
                        delay: p + _,
                        ref: d,
                        immediate: h.immediate,
                        reset: !1,
                        ...a
                    };
                    if ("enter" == s && R.und(m.from)) {
                        let a = n ? n() : t;
                        m.from = ta(R.und(a.initial) || y ? a.from : a.initial, e.item, r)
                    }
                    let {
                        onResolve: b
                    } = m;
                    m.onResolve = e => {
                        ta(b, e);
                        let t = g.current,
                            r = t.find(e => e.key === i);
                        if (r && (!e.cancelled || "update" == r.phase) && r.ctrl.idle) {
                            let e = t.every(e => e.ctrl.idle);
                            if ("leave" == r.phase) {
                                let t = ta(l, r.item);
                                if (!1 !== t) {
                                    let a = !0 === t ? 0 : t;
                                    if (r.expired = !0, !e && a > 0) {
                                        a <= 0x7fffffff && (r.expirationId = setTimeout(w, a));
                                        return
                                    }
                                }
                            }
                            e && t.some(e => e.expired) && (M.current.delete(r), f && (I.current = !0), w())
                        }
                    };
                    let v = tK(e.ctrl, m);
                    "leave" === s && f ? M.current.set(e, {
                        phase: s,
                        springs: v,
                        payload: m
                    }) : E.set(e, {
                        phase: s,
                        springs: v,
                        payload: m
                    })
                });
                let S = (0, P.useContext)(t8),
                    C = eH(S),
                    O = S !== C && th(S);
                eW(() => {
                    O && m.forEach(e => {
                        e.ctrl.start({
                            default: S
                        })
                    })
                }, [S]), E.forEach((e, t) => {
                    if (M.current.size) {
                        let e = m.findIndex(e => e.key === t.key);
                        m.splice(e, 1)
                    }
                }), eW(() => {
                    let e;
                    e = M.current.size ? M.current : E, e.forEach(({
                        phase: e,
                        payload: t
                    }, r) => {
                        let {
                            ctrl: a
                        } = r;
                        r.phase = e, h ? .add(a), O && "enter" == e && a.start({
                            default: S
                        }), t && (tg(a, t.ref), (a.ref || h) && !I.current ? a.update(t) : (a.start(t), I.current && (I.current = !1)))
                    })
                }, s ? void 0 : r);
                let A = e => P.createElement(P.Fragment, null, m.map((t, r) => {
                    let {
                        springs: a
                    } = E.get(t) || t.ctrl, n = e({ ...a
                    }, t.item, t, r);
                    return n && n.type ? P.createElement(n.type, { ...n.props,
                        key: R.str(t.key) || R.num(t.key) ? t.key : t.ctrl.id,
                        ref: n.ref
                    }) : n
                }));
                return h ? [A, h] : A
            }
            var re = 1,
                rt = class extends tV {
                    constructor(e, t) {
                        super(), this.source = e, this.idle = !0, this._active = new Set, this.calc = eg(...t);
                        let r = this._get();
                        eK(this, e7(r).create(r))
                    }
                    advance(e) {
                        let t = this._get();
                        V(t, this.get()) || (eY(this).setValue(t), this._onChange(t, this.idle)), !this.idle && ra(this._active) && rn(this)
                    }
                    _get() {
                        let e = R.arr(this.source) ? this.source.map(eE) : q(eE(this.source));
                        return this.calc(...e)
                    }
                    _start() {
                        if (this.idle && !ra(this._active)) {
                            let e;
                            this.idle = !1, e = e0(this), e.forEach(e => {
                                e.done = !1
                            }), S.skipAnimation ? (f.batchedUpdates(() => this.advance()), rn(this)) : G.start(this)
                        }
                    }
                    _attach() {
                        let e, t, r = 1;
                        e = q(this.source), t = e => {
                            ek(e) && eC(e, this), e instanceof tV && (e.idle || this._active.add(e), r = Math.max(r, e.priority + 1))
                        }, e.forEach(t), this.priority = r, this._start()
                    }
                    _detach() {
                        let e, t;
                        e = q(this.source), t = e => {
                            ek(e) && eO(e, this)
                        }, e.forEach(t), this._active.clear(), rn(this)
                    }
                    eventObserved(e) {
                        "change" == e.type ? e.idle ? this.advance() : (this._active.add(e.parent), this._start()) : "idle" == e.type ? this._active.delete(e.parent) : "priority" == e.type && (this.priority = q(this.source).reduce((e, t) => Math.max(e, (t instanceof tV ? t.priority : 0) + 1), 0))
                    }
                };

            function rr(e) {
                return !1 !== e.idle
            }

            function ra(e) {
                return !e.size || Array.from(e).every(rr)
            }

            function rn(e) {
                if (!e.idle) {
                    let t;
                    e.idle = !0, t = e0(e), t.forEach(e => {
                        e.done = !0
                    }), eP(e, {
                        type: "idle",
                        parent: e
                    })
                }
            }
            S.assign({
                createStringInterpolator: eT,
                to: (e, t) => new rt(e, t)
            }), G.advance;
            var rs = r(98477),
                ri = /^--/,
                ro = {},
                rl = {
                    animationIterationCount: !0,
                    borderImageOutset: !0,
                    borderImageSlice: !0,
                    borderImageWidth: !0,
                    boxFlex: !0,
                    boxFlexGroup: !0,
                    boxOrdinalGroup: !0,
                    columnCount: !0,
                    columns: !0,
                    flex: !0,
                    flexGrow: !0,
                    flexPositive: !0,
                    flexShrink: !0,
                    flexNegative: !0,
                    flexOrder: !0,
                    gridRow: !0,
                    gridRowEnd: !0,
                    gridRowSpan: !0,
                    gridRowStart: !0,
                    gridColumn: !0,
                    gridColumnEnd: !0,
                    gridColumnSpan: !0,
                    gridColumnStart: !0,
                    fontWeight: !0,
                    lineClamp: !0,
                    lineHeight: !0,
                    opacity: !0,
                    order: !0,
                    orphans: !0,
                    tabSize: !0,
                    widows: !0,
                    zIndex: !0,
                    zoom: !0,
                    fillOpacity: !0,
                    floodOpacity: !0,
                    stopOpacity: !0,
                    strokeDasharray: !0,
                    strokeDashoffset: !0,
                    strokeMiterlimit: !0,
                    strokeOpacity: !0,
                    strokeWidth: !0
                },
                rf = ["Webkit", "Ms", "Moz", "O"];
            rl = Object.keys(rl).reduce((e, t) => (rf.forEach(r => e[r + t.charAt(0).toUpperCase() + t.substring(1)] = e[t]), e), rl);
            var ru = /^(matrix|translate|scale|rotate|skew)/,
                rd = /^(translate)/,
                rc = /^(rotate|skew)/,
                rh = (e, t) => R.num(e) && 0 !== e ? e + t : e,
                rp = (e, t) => R.arr(e) ? e.every(e => rp(e, t)) : R.num(e) ? e === t : parseFloat(e) === t,
                rm = class extends e9 {
                    constructor({
                        x: e,
                        y: t,
                        z: r,
                        ...a
                    }) {
                        let n = [],
                            s = [];
                        (e || t || r) && (n.push([e || 0, t || 0, r || 0]), s.push(e => [`translate3d(${e.map(e=>rh(e,"px")).join(",")})`, rp(e, 0)])), j(a, (e, t) => {
                            if ("transform" === t) n.push([e || ""]), s.push(e => [e, "" === e]);
                            else if (ru.test(t)) {
                                if (delete a[t], R.und(e)) return;
                                let r = rd.test(t) ? "px" : rc.test(t) ? "deg" : "";
                                n.push(q(e)), s.push("rotate3d" === t ? ([e, t, a, n]) => [`rotate3d(${e},${t},${a},${rh(n,r)})`, rp(n, 0)] : e => [`${t}(${e.map(e=>rh(e,r)).join(",")})`, rp(e, +!!t.startsWith("scale"))])
                            }
                        }), n.length && (a.transform = new rg(n, s)), super(a)
                    }
                },
                rg = class extends eI {
                    constructor(e, t) {
                        super(), this.inputs = e, this.transforms = t, this._value = null
                    }
                    get() {
                        return this._value || (this._value = this._get())
                    }
                    _get() {
                        let e, t, r = "",
                            a = !0;
                        return e = this.inputs, t = (e, t) => {
                            let n = eE(e[0]),
                                [s, i] = this.transforms[t](R.arr(n) ? n : e.map(eE));
                            r += " " + s, a = a && i
                        }, e.forEach(t), a ? "none" : r
                    }
                    observerAdded(e) {
                        let t, r;
                        1 == e && (t = this.inputs, r = e => {
                            let t;
                            return t = e => ek(e) && eC(e, this), e.forEach(t)
                        }, t.forEach(r))
                    }
                    observerRemoved(e) {
                        let t, r;
                        0 == e && (t = this.inputs, r = e => {
                            let t;
                            return t = e => ek(e) && eO(e, this), e.forEach(t)
                        }, t.forEach(r))
                    }
                    eventObserved(e) {
                        "change" == e.type && (this._value = null), eP(this, e)
                    }
                };
            S.assign({
                batchedUpdates: rs.unstable_batchedUpdates,
                createStringInterpolator: eT,
                colors: {
                    transparent: 0,
                    aliceblue: 0xf0f8ffff,
                    antiquewhite: 0xfaebd7ff,
                    aqua: 0xffffff,
                    aquamarine: 0x7fffd4ff,
                    azure: 0xf0ffffff,
                    beige: 0xf5f5dcff,
                    bisque: 0xffe4c4ff,
                    black: 255,
                    blanchedalmond: 0xffebcdff,
                    blue: 65535,
                    blueviolet: 0x8a2be2ff,
                    brown: 0xa52a2aff,
                    burlywood: 0xdeb887ff,
                    burntsienna: 0xea7e5dff,
                    cadetblue: 0x5f9ea0ff,
                    chartreuse: 0x7fff00ff,
                    chocolate: 0xd2691eff,
                    coral: 0xff7f50ff,
                    cornflowerblue: 0x6495edff,
                    cornsilk: 0xfff8dcff,
                    crimson: 0xdc143cff,
                    cyan: 0xffffff,
                    darkblue: 35839,
                    darkcyan: 9145343,
                    darkgoldenrod: 0xb8860bff,
                    darkgray: 0xa9a9a9ff,
                    darkgreen: 6553855,
                    darkgrey: 0xa9a9a9ff,
                    darkkhaki: 0xbdb76bff,
                    darkmagenta: 0x8b008bff,
                    darkolivegreen: 0x556b2fff,
                    darkorange: 0xff8c00ff,
                    darkorchid: 0x9932ccff,
                    darkred: 0x8b0000ff,
                    darksalmon: 0xe9967aff,
                    darkseagreen: 0x8fbc8fff,
                    darkslateblue: 0x483d8bff,
                    darkslategray: 0x2f4f4fff,
                    darkslategrey: 0x2f4f4fff,
                    darkturquoise: 0xced1ff,
                    darkviolet: 0x9400d3ff,
                    deeppink: 0xff1493ff,
                    deepskyblue: 0xbfffff,
                    dimgray: 0x696969ff,
                    dimgrey: 0x696969ff,
                    dodgerblue: 0x1e90ffff,
                    firebrick: 0xb22222ff,
                    floralwhite: 0xfffaf0ff,
                    forestgreen: 0x228b22ff,
                    fuchsia: 0xff00ffff,
                    gainsboro: 0xdcdcdcff,
                    ghostwhite: 0xf8f8ffff,
                    gold: 0xffd700ff,
                    goldenrod: 0xdaa520ff,
                    gray: 0x808080ff,
                    green: 8388863,
                    greenyellow: 0xadff2fff,
                    grey: 0x808080ff,
                    honeydew: 0xf0fff0ff,
                    hotpink: 0xff69b4ff,
                    indianred: 0xcd5c5cff,
                    indigo: 0x4b0082ff,
                    ivory: 0xfffff0ff,
                    khaki: 0xf0e68cff,
                    lavender: 0xe6e6faff,
                    lavenderblush: 0xfff0f5ff,
                    lawngreen: 0x7cfc00ff,
                    lemonchiffon: 0xfffacdff,
                    lightblue: 0xadd8e6ff,
                    lightcoral: 0xf08080ff,
                    lightcyan: 0xe0ffffff,
                    lightgoldenrodyellow: 0xfafad2ff,
                    lightgray: 0xd3d3d3ff,
                    lightgreen: 0x90ee90ff,
                    lightgrey: 0xd3d3d3ff,
                    lightpink: 0xffb6c1ff,
                    lightsalmon: 0xffa07aff,
                    lightseagreen: 0x20b2aaff,
                    lightskyblue: 0x87cefaff,
                    lightslategray: 0x778899ff,
                    lightslategrey: 0x778899ff,
                    lightsteelblue: 0xb0c4deff,
                    lightyellow: 0xffffe0ff,
                    lime: 0xff00ff,
                    limegreen: 0x32cd32ff,
                    linen: 0xfaf0e6ff,
                    magenta: 0xff00ffff,
                    maroon: 0x800000ff,
                    mediumaquamarine: 0x66cdaaff,
                    mediumblue: 52735,
                    mediumorchid: 0xba55d3ff,
                    mediumpurple: 0x9370dbff,
                    mediumseagreen: 0x3cb371ff,
                    mediumslateblue: 0x7b68eeff,
                    mediumspringgreen: 0xfa9aff,
                    mediumturquoise: 0x48d1ccff,
                    mediumvioletred: 0xc71585ff,
                    midnightblue: 0x191970ff,
                    mintcream: 0xf5fffaff,
                    mistyrose: 0xffe4e1ff,
                    moccasin: 0xffe4b5ff,
                    navajowhite: 0xffdeadff,
                    navy: 33023,
                    oldlace: 0xfdf5e6ff,
                    olive: 0x808000ff,
                    olivedrab: 0x6b8e23ff,
                    orange: 0xffa500ff,
                    orangered: 0xff4500ff,
                    orchid: 0xda70d6ff,
                    palegoldenrod: 0xeee8aaff,
                    palegreen: 0x98fb98ff,
                    paleturquoise: 0xafeeeeff,
                    palevioletred: 0xdb7093ff,
                    papayawhip: 0xffefd5ff,
                    peachpuff: 0xffdab9ff,
                    peru: 0xcd853fff,
                    pink: 0xffc0cbff,
                    plum: 0xdda0ddff,
                    powderblue: 0xb0e0e6ff,
                    purple: 0x800080ff,
                    rebeccapurple: 0x663399ff,
                    red: 0xff0000ff,
                    rosybrown: 0xbc8f8fff,
                    royalblue: 0x4169e1ff,
                    saddlebrown: 0x8b4513ff,
                    salmon: 0xfa8072ff,
                    sandybrown: 0xf4a460ff,
                    seagreen: 0x2e8b57ff,
                    seashell: 0xfff5eeff,
                    sienna: 0xa0522dff,
                    silver: 0xc0c0c0ff,
                    skyblue: 0x87ceebff,
                    slateblue: 0x6a5acdff,
                    slategray: 0x708090ff,
                    slategrey: 0x708090ff,
                    snow: 0xfffafaff,
                    springgreen: 0xff7fff,
                    steelblue: 0x4682b4ff,
                    tan: 0xd2b48cff,
                    teal: 8421631,
                    thistle: 0xd8bfd8ff,
                    tomato: 0xff6347ff,
                    turquoise: 0x40e0d0ff,
                    violet: 0xee82eeff,
                    wheat: 0xf5deb3ff,
                    white: 0xffffffff,
                    whitesmoke: 0xf5f5f5ff,
                    yellow: 0xffff00ff,
                    yellowgreen: 0x9acd32ff
                }
            });
            var ry = ((e, {
                applyAnimatedValues: t = () => !1,
                createAnimatedStyle: r = e => new e9(e),
                getComponentProps: a = e => e
            } = {}) => {
                let n = {
                        applyAnimatedValues: t,
                        createAnimatedStyle: r,
                        getComponentProps: a
                    },
                    s = e => {
                        let t = tr(e) || "Anonymous";
                        return (e = R.str(e) ? s[e] || (s[e] = e4(e, n)) : e[tt] || (e[tt] = e4(e, n))).displayName = `Animated(${t})`, e
                    };
                return j(e, (t, r) => {
                    R.arr(e) && (r = tr(t)), s[r] = s(t)
                }), {
                    animated: s
                }
            })(["a", "abbr", "address", "area", "article", "aside", "audio", "b", "base", "bdi", "bdo", "big", "blockquote", "body", "br", "button", "canvas", "caption", "cite", "code", "col", "colgroup", "data", "datalist", "dd", "del", "details", "dfn", "dialog", "div", "dl", "dt", "em", "embed", "fieldset", "figcaption", "figure", "footer", "form", "h1", "h2", "h3", "h4", "h5", "h6", "head", "header", "hgroup", "hr", "html", "i", "iframe", "img", "input", "ins", "kbd", "keygen", "label", "legend", "li", "link", "main", "map", "mark", "menu", "menuitem", "meta", "meter", "nav", "noscript", "object", "ol", "optgroup", "option", "output", "p", "param", "picture", "pre", "progress", "q", "rp", "rt", "ruby", "s", "samp", "script", "section", "select", "small", "source", "span", "strong", "style", "sub", "summary", "sup", "table", "tbody", "td", "textarea", "tfoot", "th", "thead", "time", "title", "tr", "track", "u", "ul", "var", "video", "wbr", "circle", "clipPath", "defs", "ellipse", "foreignObject", "g", "image", "line", "linearGradient", "mask", "path", "pattern", "polygon", "polyline", "radialGradient", "rect", "stop", "svg", "text", "tspan"], {
                applyAnimatedValues: function(e, t) {
                    if (!e.nodeType || !e.setAttribute) return !1;
                    let r = "filter" === e.nodeName || e.parentNode && "filter" === e.parentNode.nodeName,
                        {
                            className: a,
                            style: n,
                            children: s,
                            scrollTop: i,
                            scrollLeft: o,
                            viewBox: l,
                            ...f
                        } = t,
                        u = Object.values(f),
                        d = Object.keys(f).map(t => r || e.hasAttribute(t) ? t : ro[t] || (ro[t] = t.replace(/([A-Z])/g, e => "-" + e.toLowerCase())));
                    for (let t in void 0 !== s && (e.textContent = s), n)
                        if (n.hasOwnProperty(t)) {
                            var c;
                            let r = null == (c = n[t]) || "boolean" == typeof c || "" === c ? "" : "number" != typeof c || 0 === c || ri.test(t) || rl.hasOwnProperty(t) && rl[t] ? ("" + c).trim() : c + "px";
                            ri.test(t) ? e.style.setProperty(t, r) : e.style[t] = r
                        }
                    d.forEach((t, r) => {
                        e.setAttribute(t, u[r])
                    }), void 0 !== a && (e.className = a), void 0 !== i && (e.scrollTop = i), void 0 !== o && (e.scrollLeft = o), void 0 !== l && e.setAttribute("viewBox", l)
                },
                createAnimatedStyle: e => new rm(e),
                getComponentProps: ({
                    scrollTop: e,
                    scrollLeft: t,
                    ...r
                }) => r
            }).animated
        }
    }
]);