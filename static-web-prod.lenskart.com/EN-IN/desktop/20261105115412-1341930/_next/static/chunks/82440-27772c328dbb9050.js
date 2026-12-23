(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [82440], {
        82440: function(e, t, n) {
            ! function(e, t, n) {
                "use strict";

                function r(e) {
                    return e && "object" == typeof e && "default" in e ? e : {
                        default: e
                    }
                }
                var o = r(t),
                    a = r(n);

                function i(e, t) {
                    var n = Object.keys(e);
                    if (Object.getOwnPropertySymbols) {
                        var r = Object.getOwnPropertySymbols(e);
                        t && (r = r.filter(function(t) {
                            return Object.getOwnPropertyDescriptor(e, t).enumerable
                        })), n.push.apply(n, r)
                    }
                    return n
                }

                function u(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var n = null != arguments[t] ? arguments[t] : {};
                        t % 2 ? i(Object(n), !0).forEach(function(t) {
                            var r, o, a;
                            r = e, o = t, a = n[t], o in r ? Object.defineProperty(r, o, {
                                value: a,
                                enumerable: !0,
                                configurable: !0,
                                writable: !0
                            }) : r[o] = a
                        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : i(Object(n)).forEach(function(t) {
                            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                        })
                    }
                    return e
                }

                function l(e, t) {
                    if (null == e) return {};
                    var n, r, o = function(e, t) {
                        if (null == e) return {};
                        var n, r, o = {},
                            a = Object.keys(e);
                        for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) >= 0 || (o[n] = e[n]);
                        return o
                    }(e, t);
                    if (Object.getOwnPropertySymbols) {
                        var a = Object.getOwnPropertySymbols(e);
                        for (r = 0; r < a.length; r++) n = a[r], !(t.indexOf(n) >= 0) && Object.prototype.propertyIsEnumerable.call(e, n) && (o[n] = e[n])
                    }
                    return o
                }

                function s(e, t) {
                    (null == t || t > e.length) && (t = e.length);
                    for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
                    return r
                }
                var c = ["animationData", "loop", "autoplay", "initialSegment", "onComplete", "onLoopComplete", "onEnterFrame", "onSegmentStart", "onConfigReady", "onDataReady", "onDataFailed", "onLoadedImages", "onDOMLoaded", "onDestroy", "lottieRef", "renderer", "name", "assetsPath", "rendererSettings"],
                    f = function(e, t) {
                        var r, i = e.animationData,
                            f = e.loop,
                            m = e.autoplay,
                            d = e.initialSegment,
                            p = e.onComplete,
                            y = e.onLoopComplete,
                            v = e.onEnterFrame,
                            g = e.onSegmentStart,
                            b = e.onConfigReady,
                            S = e.onDataReady,
                            h = e.onDataFailed,
                            O = e.onLoadedImages,
                            A = e.onDOMLoaded,
                            w = e.onDestroy;
                        e.lottieRef, e.renderer, e.name, e.assetsPath, e.rendererSettings;
                        var D = l(e, c),
                            j = function(e) {
                                if (Array.isArray(e)) return e
                            }(r = n.useState(!1)) || function(e) {
                                var t, n, r = null == e ? null : "u" > typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                                if (null != r) {
                                    var o = [],
                                        a = !0,
                                        i = !1;
                                    try {
                                        for (r = r.call(e); !(a = (t = r.next()).done) && (o.push(t.value), 2 !== o.length); a = !0);
                                    } catch (e) {
                                        i = !0, n = e
                                    } finally {
                                        try {
                                            a || null == r.return || r.return()
                                        } finally {
                                            if (i) throw n
                                        }
                                    }
                                    return o
                                }
                            }(r) || function(e) {
                                if (e) {
                                    if ("string" == typeof e) return s(e, 2);
                                    var t = Object.prototype.toString.call(e).slice(8, -1);
                                    if ("Object" === t && e.constructor && (t = e.constructor.name), "Map" === t || "Set" === t) return Array.from(e);
                                    if ("Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)) return s(e, 2)
                                }
                            }(r) || function() {
                                throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                            }(),
                            E = j[0],
                            P = j[1],
                            R = n.useRef(),
                            L = n.useRef(null),
                            C = function() {
                                var t, n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                                if (L.current) {
                                    null == (t = R.current) || t.destroy();
                                    var r = u(u(u({}, e), n), {}, {
                                        container: L.current
                                    });
                                    return R.current = o.default.loadAnimation(r), P(!!R.current),
                                        function() {
                                            var e;
                                            null == (e = R.current) || e.destroy(), R.current = void 0
                                        }
                                }
                            };
                        return n.useEffect(function() {
                            var e = C();
                            return function() {
                                return null == e ? void 0 : e()
                            }
                        }, [i, f]), n.useEffect(function() {
                            R.current && (R.current.autoplay = !!m)
                        }, [m]), n.useEffect(function() {
                            !R.current || (d ? Array.isArray(d) && d.length && ((R.current.currentRawFrame < d[0] || R.current.currentRawFrame > d[1]) && (R.current.currentRawFrame = d[0]), R.current.setSegment(d[0], d[1])) : R.current.resetSegments(!0))
                        }, [d]), n.useEffect(function() {
                            var e = [{
                                name: "complete",
                                handler: p
                            }, {
                                name: "loopComplete",
                                handler: y
                            }, {
                                name: "enterFrame",
                                handler: v
                            }, {
                                name: "segmentStart",
                                handler: g
                            }, {
                                name: "config_ready",
                                handler: b
                            }, {
                                name: "data_ready",
                                handler: S
                            }, {
                                name: "data_failed",
                                handler: h
                            }, {
                                name: "loaded_images",
                                handler: O
                            }, {
                                name: "DOMLoaded",
                                handler: A
                            }, {
                                name: "destroy",
                                handler: w
                            }].filter(function(e) {
                                return null != e.handler
                            });
                            if (e.length) {
                                var t = e.map(function(e) {
                                    var t;
                                    return null == (t = R.current) || t.addEventListener(e.name, e.handler),
                                        function() {
                                            var t;
                                            null == (t = R.current) || t.removeEventListener(e.name, e.handler)
                                        }
                                });
                                return function() {
                                    t.forEach(function(e) {
                                        return e()
                                    })
                                }
                            }
                        }, [p, y, v, g, b, S, h, O, A, w]), {
                            View: a.default.createElement("div", u({
                                style: t,
                                ref: L
                            }, D)),
                            play: function() {
                                var e;
                                null == (e = R.current) || e.play()
                            },
                            stop: function() {
                                var e;
                                null == (e = R.current) || e.stop()
                            },
                            pause: function() {
                                var e;
                                null == (e = R.current) || e.pause()
                            },
                            setSpeed: function(e) {
                                var t;
                                null == (t = R.current) || t.setSpeed(e)
                            },
                            goToAndStop: function(e, t) {
                                var n;
                                null == (n = R.current) || n.goToAndStop(e, t)
                            },
                            goToAndPlay: function(e, t) {
                                var n;
                                null == (n = R.current) || n.goToAndPlay(e, t)
                            },
                            setDirection: function(e) {
                                var t;
                                null == (t = R.current) || t.setDirection(e)
                            },
                            playSegments: function(e, t) {
                                var n;
                                null == (n = R.current) || n.playSegments(e, t)
                            },
                            setSubframe: function(e) {
                                var t;
                                null == (t = R.current) || t.setSubframe(e)
                            },
                            getDuration: function(e) {
                                var t;
                                return null == (t = R.current) ? void 0 : t.getDuration(e)
                            },
                            destroy: function() {
                                var e;
                                null == (e = R.current) || e.destroy(), R.current = void 0
                            },
                            animationContainerRef: L,
                            animationLoaded: E,
                            animationItem: R.current
                        }
                    },
                    m = function(e) {
                        var t = e.wrapperRef,
                            r = e.animationItem,
                            o = e.mode,
                            a = e.actions;
                        n.useEffect(function() {
                            var e, n, i, u, l, s = t.current;
                            if (s && r && a.length) switch (r.stop(), o) {
                                case "scroll":
                                    return e = null, n = function() {
                                            var t, n, o, i = (n = (t = s.getBoundingClientRect()).top, o = t.height, (window.innerHeight - n) / (window.innerHeight + o)),
                                                u = a.find(function(e) {
                                                    var t = e.visibility;
                                                    return t && i >= t[0] && i <= t[1]
                                                });
                                            if (u) {
                                                if ("seek" === u.type && u.visibility && 2 === u.frames.length) {
                                                    var l = u.frames[0] + Math.ceil((i - u.visibility[0]) / (u.visibility[1] - u.visibility[0]) * u.frames[1]);
                                                    r.goToAndStop(l - r.firstFrame - 1, !0)
                                                }
                                                "loop" === u.type && (null === e || e !== u.frames ? (r.playSegments(u.frames, !0), e = u.frames) : r.isPaused && (r.playSegments(u.frames, !0), e = u.frames)), "play" === u.type && r.isPaused && (r.resetSegments(!0), r.play()), "stop" === u.type && r.goToAndStop(u.frames[0] - r.firstFrame - 1, !0)
                                            }
                                        }, document.addEventListener("scroll", n),
                                        function() {
                                            document.removeEventListener("scroll", n)
                                        };
                                case "cursor":
                                    return i = function(e, t) {
                                            var n = e,
                                                o = t;
                                            if (-1 !== n && -1 !== o) {
                                                var i, u, l, c, f, m = (i = n, u = o, c = (l = s.getBoundingClientRect()).top, f = l.left, {
                                                    x: (i - f) / l.width,
                                                    y: (u - c) / l.height
                                                });
                                                n = m.x, o = m.y
                                            }
                                            var d = a.find(function(e) {
                                                var t = e.position;
                                                return t && Array.isArray(t.x) && Array.isArray(t.y) ? n >= t.x[0] && n <= t.x[1] && o >= t.y[0] && o <= t.y[1] : !(!t || Number.isNaN(t.x) || Number.isNaN(t.y)) && n === t.x && o === t.y
                                            });
                                            if (d) {
                                                if ("seek" === d.type && d.position && Array.isArray(d.position.x) && Array.isArray(d.position.y) && 2 === d.frames.length) {
                                                    var p = (n - d.position.x[0]) / (d.position.x[1] - d.position.x[0]),
                                                        y = (o - d.position.y[0]) / (d.position.y[1] - d.position.y[0]);
                                                    r.playSegments(d.frames, !0), r.goToAndStop(Math.ceil((p + y) / 2 * (d.frames[1] - d.frames[0])), !0)
                                                }
                                                "loop" === d.type && r.playSegments(d.frames, !0), "play" === d.type && (r.isPaused && r.resetSegments(!1), r.playSegments(d.frames)), "stop" === d.type && r.goToAndStop(d.frames[0], !0)
                                            }
                                        }, u = function(e) {
                                            i(e.clientX, e.clientY)
                                        }, l = function() {
                                            i(-1, -1)
                                        }, s.addEventListener("mousemove", u), s.addEventListener("mouseout", l),
                                        function() {
                                            s.removeEventListener("mousemove", u), s.removeEventListener("mouseout", l)
                                        }
                            }
                        }, [o, r])
                    },
                    d = function(e) {
                        var t = e.actions,
                            n = e.mode,
                            r = e.lottieObj,
                            o = r.animationItem,
                            a = r.View;
                        return m({
                            actions: t,
                            animationItem: o,
                            mode: n,
                            wrapperRef: r.animationContainerRef
                        }), a
                    },
                    p = ["style", "interactivity"];
                Object.defineProperty(e, "LottiePlayer", {
                    enumerable: !0,
                    get: function() {
                        return o.default
                    }
                }), e.default = function(e) {
                    var t, r, o, a = e.style,
                        i = e.interactivity,
                        u = f(l(e, p), a),
                        s = u.View,
                        c = u.play,
                        m = u.stop,
                        y = u.pause,
                        v = u.setSpeed,
                        g = u.goToAndStop,
                        b = u.goToAndPlay,
                        S = u.setDirection,
                        h = u.playSegments,
                        O = u.setSubframe,
                        A = u.getDuration,
                        w = u.destroy,
                        D = u.animationContainerRef,
                        j = u.animationLoaded,
                        E = u.animationItem;
                    return n.useEffect(function() {
                        e.lottieRef && (e.lottieRef.current = {
                            play: c,
                            stop: m,
                            pause: y,
                            setSpeed: v,
                            goToAndPlay: b,
                            goToAndStop: g,
                            setDirection: S,
                            playSegments: h,
                            setSubframe: O,
                            getDuration: A,
                            destroy: w,
                            animationContainerRef: D,
                            animationLoaded: j,
                            animationItem: E
                        })
                    }, [null == (t = e.lottieRef) ? void 0 : t.current]), d({
                        lottieObj: {
                            View: s,
                            play: c,
                            stop: m,
                            pause: y,
                            setSpeed: v,
                            goToAndStop: g,
                            goToAndPlay: b,
                            setDirection: S,
                            playSegments: h,
                            setSubframe: O,
                            getDuration: A,
                            destroy: w,
                            animationContainerRef: D,
                            animationLoaded: j,
                            animationItem: E
                        },
                        actions: null != (r = null == i ? void 0 : i.actions) ? r : [],
                        mode: null != (o = null == i ? void 0 : i.mode) ? o : "scroll"
                    })
                }, e.useLottie = f, e.useLottieInteractivity = d, Object.defineProperty(e, "__esModule", {
                    value: !0
                })
            }(t, n(94985), n(14232))
        }
    }
]);