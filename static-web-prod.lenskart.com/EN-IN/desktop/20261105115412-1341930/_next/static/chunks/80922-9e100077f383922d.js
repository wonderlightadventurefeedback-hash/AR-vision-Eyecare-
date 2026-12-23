"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [80922], {
        655: (e, t, a) => {
            a.d(t, {
                F1: () => v,
                Tf: () => m,
                Xe: () => f,
                Yc: () => y,
                mY: () => c,
                oH: () => d,
                oh: () => b
            });
            var r, l, n, i, u, s, o, d = ((r = {}).small = "small", r.medium = "medium", r.large = "large", r.extraLarge = "extraLarge", r),
                m = ((l = {}).sans = "var(--font-sans)", l.serif = "var(--font-serif)", l.lkSansBold = "var(--font-default-bold)", l.lkSansHairline = "var(--font-default)", l.lkSansMedium = "var(--font-default-medium)", l.lkSansRegular = "var(--font-default)", l.plusJakartaSans = "var(--font-default)", l.defaultHeavy = "var(--font-default-extrabold)", l.defaultLight = "var(--font-default)", l.defaultBook = "var(--font-default)", l.rajdhaniRegular = "var(--font-default)", l.lkSerifNormal = "var(--font-default)", l.plusJakartaSansMedium = "var(--font-default-medium)", l.PlusJakartaSansBold = "var(--font-default-bold)", l.plusJakartaSansBoldItalic = "var(--font-default-bold)", l.plusJakartaSansExtraBoldItalic = "var(--font-default-bold)", l.jakartaSansBold = "var(--font-default-bold)", l.lyyraStandardBlack = "var(--font-lyyra-standard-black)", l.lyyraStandardBlackItalic = "var(--font-lyyra-standard-black-italic)", l.lyyraStandardBold = "var(--font-lyyra-standard-bold)", l.lyyraStandardBoldItalic = "var(--font-lyyra-standard-bold-italic)", l.lyyraStandardLight = "var(--font-lyyra-standard-light)", l.lyyraStandardLightItalic = "var(--font-lyyra-standard-light-italic)", l.lyyraStandardMedium = "var(--font-lyyra-standard-medium)", l.lyyraStandardMediumItalic = "var(--font-lyyra-standard-medium-italic)", l.lyyraStandardRegular = "var(--font-lyyra-standard-regular)", l.lyyraStandardRegularItalic = "var(--font-lyyra-standard-regular-italic)", l.defaultExtraBold = "var(--font-default-extrabold)", l.defaultBold = "var(--font-default-bold)", l.defaultMedium = "var(--font-default-medium)", l.defaultRegular = "var(--font-default)", l),
                f = ((n = {}).primary = "primary", n.secondary = "secondary", n.msitePrimary = "msitePrimary", n.disableSignInColor = "disableSignInColor", n.signInPrimary = "signInPrimary", n.JJPrimary = "JJPrimary", n),
                c = ((i = {}).golden = "var(--gold-l-2)", i.blue = "var(--ocean-blue-l-2)", i.grey = "#EEEEF5", i),
                y = ((u = {}).background = "background", u.border = "border", u.tertiary = "tertiary", u),
                v = ((s = {}).password = "password", s.text = "text", s.number = "number", s),
                b = ((o = {}).MOBILE = "mobilesite", o.TAB = "tab", o.DESKTOP = "desktop", o)
        },
        14877: (e, t, a) => {
            a.d(t, {
                aI: () => m,
                fJ: () => d,
                yH: () => o
            });
            var r = a(96425),
                l = a(27119),
                n = a(60671),
                i = a(41255);
            let u = (e, t = i.X.GET) => {
                    let a = new r.Wn("https://api-gateway.juno.lenskart.com".replace(/\/$/, ""));
                    return a.setMethod(t), e && (a.sessionToken = e), a.setHeaders([...n.NR]), a
                },
                s = (e, t) => e ? .message || t,
                o = async (e = {}) => {
                    try {
                        let t = u(e.sessionToken, i.X.GET),
                            {
                                data: a,
                                error: r
                            } = await (0, l.Er)(t, {
                                cacheBust: e.cacheBust ? ? !0
                            });
                        if (r ? .isError) return {
                            data: null,
                            status: r.status,
                            error: s(r, "Failed to load livestream")
                        };
                        let n = a ? .result;
                        if (!n ? .screenState) return {
                            data: null,
                            error: "Empty livestream home response"
                        };
                        return {
                            data: n,
                            status: a ? .status
                        }
                    } catch (e) {
                        return {
                            data: null,
                            error: e instanceof Error ? e.message : "Failed to load livestream"
                        }
                    }
                },
                d = async (e = {}) => {
                    try {
                        let t = u(e.sessionToken, i.X.GET),
                            {
                                data: a,
                                error: r
                            } = await (0, l.zk)(t, {
                                cacheBust: e.cacheBust ? ? !1
                            });
                        if (r ? .isError) return {
                            data: null,
                            status: r.status,
                            error: s(r, "Failed to load collection")
                        };
                        let n = a ? .result;
                        if (!n) return {
                            data: null,
                            error: "Empty collection response"
                        };
                        return {
                            data: n,
                            status: a ? .status
                        }
                    } catch (e) {
                        return {
                            data: null,
                            error: e instanceof Error ? e.message : "Failed to load collection"
                        }
                    }
                },
                m = async (e = {}, t) => {
                    let a = e.sessionToken ? ? t;
                    try {
                        let t = u(a, i.X.POST),
                            {
                                data: r,
                                error: n
                            } = await (0, l.U6)(t, {
                                notify: e.notify ? ? !0
                            });
                        if (n ? .isError) return {
                            data: null,
                            status: n.status,
                            error: s(n, "Failed to subscribe")
                        };
                        let o = r ? .result;
                        if (!o || "boolean" != typeof o.isSubscribed) return {
                            data: null,
                            error: "Empty notify response"
                        };
                        return {
                            data: o,
                            status: r ? .status
                        }
                    } catch (e) {
                        return {
                            data: null,
                            error: e instanceof Error ? e.message : "Failed to subscribe"
                        }
                    }
                }
        },
        20058: (e, t, a) => {
            a.d(t, {
                Db: () => o,
                Ep: () => n,
                H9: () => i,
                Me: () => u,
                R7: () => m,
                a7: () => f,
                dm: () => s,
                oy: () => r,
                zd: () => d
            });
            let r = (e, t = Date.now()) => Date.now() + ((e, t = Date.now()) => e - t)(e, t),
                l = e => "PRELIVE" === e || "UPCOMING" === e,
                n = (e, t = Date.now(), a) => {
                    let l = e.liveStreamData;
                    if (!l) return 0;
                    if ("number" == typeof l.seekTime) {
                        let e = Math.max(0, l.seekTime / 1e3),
                            t = a ? ? ("number" == typeof l.durationMs ? l.durationMs / 1e3 : void 0);
                        return Number.isFinite(t) && t > 0 ? Math.min(e, Math.max(0, t - .5)) : e
                    }
                    let n = l.startTime;
                    if (null == n) return 0;
                    let i = Math.max(0, (r(e.serverTime, t) - n) / 1e3),
                        u = a ? ? ("number" == typeof l.durationMs ? l.durationMs / 1e3 : void 0);
                    return Number.isFinite(u) && u > 0 ? Math.min(i, Math.max(0, u - .5)) : i
                },
                i = (e, t = Date.now(), a) => {
                    let r = e.liveStreamData,
                        l = a ? ? ("number" == typeof r ? .durationMs ? r.durationMs / 1e3 : void 0);
                    if ("number" == typeof r ? .seekTime) {
                        var i;
                        let e = Math.max(0, (Date.now() - t) / 1e3);
                        return i = r.seekTime / 1e3 + e, Number.isFinite(l) && l > 0 ? Math.min(Math.max(0, i), Math.max(0, l - .5)) : Math.max(0, i)
                    }
                    return n(e, t, a)
                },
                u = (e, t = Date.now()) => {
                    let a = e.liveStreamData ? .startTime,
                        l = e.liveStreamData ? .endTime;
                    if (null == a || null == l) return 0;
                    let n = l - a;
                    return n <= 0 ? 0 : Math.min(100, Math.max(0, (r(e.serverTime, t) - a) / n * 100))
                },
                s = e => "ENDED" === e.screenState ? null : l(e.screenState) ? e.upcomingEvent ? .startTime ? ? e.liveStreamData ? .startTime ? ? null : "LIVE" === e.screenState ? e.liveStreamData ? .endTime ? ? null : null,
                o = (e, t) => {
                    if (!e ? .length) return null;
                    let a = e.filter(e => "number" == typeof e.startOffsetMs && "number" == typeof e.endOffsetMs);
                    return a.length ? a.find(e => t >= e.startOffsetMs && t < e.endOffsetMs) ? ? a[a.length - 1] : e[0] ? ? null
                },
                d = (e, t) => {
                    if (l(e.screenState) && e.upcomingEvent) return {
                        imageUrl: e.upcomingEvent.backgroundImageUrl,
                        blurHash: e.upcomingEvent.blurHash
                    };
                    if ("ENDED" === e.screenState) return {
                        imageUrl: e.liveStreamData ? .backgroundImageUrl,
                        blurHash: e.liveArtistList ? .[e.liveArtistList.length - 1] ? .blurHash
                    };
                    let a = t ? ? ("number" == typeof e.liveStreamData ? .seekTime ? e.liveStreamData.seekTime : 0),
                        r = o(e.liveArtistList, a);
                    return {
                        imageUrl: e.liveStreamData ? .backgroundImageUrl,
                        blurHash: r ? .blurHash
                    }
                },
                m = (e, t, a) => "ENDED" === e ? a ? .fallbackTitle || a ? .title || t || "" : t || a ? .title || "",
                f = (e, t) => {
                    if ("number" != typeof t || !Number.isFinite(t)) return;
                    let a = (e || "INR").toUpperCase();
                    if ("INR" === a) return `₹ ${Math.round(t)}`;
                    try {
                        return new Intl.NumberFormat(void 0, {
                            style: "currency",
                            currency: a,
                            maximumFractionDigits: 0
                        }).format(t)
                    } catch {
                        return `${a} ${Math.round(t)}`
                    }
                }
        },
        50586: (e, t, a) => {
            a.d(t, {
                Eg: () => n,
                M1: () => r,
                qj: () => l
            });
            let r = e => "number" == typeof e ? .startTime ? Math.floor(e.startTime / 1e3) : null,
                l = (e, t) => {
                    let a = t ? .LIVE_STREAM ? .UPCOMING_TITLE || "Upcoming Live Concert",
                        l = t ? .LIVE_STREAM ? .BY_ARTIST_PREFIX || "By {artistName}";
                    return {
                        countdownTargetSec: r(e),
                        title: e ? .statusText || a,
                        subtitle: e ? .subTitle,
                        thumbnailUrl: e ? .imageUrl,
                        artistName: e ? .displayName,
                        bannerOnThumbnail: !0,
                        startsInLabel: t ? .LIVE_STREAM ? .STARTS_IN || "Starts in",
                        upcomingDefaultTitle: a,
                        formatByArtist: e => l.replace("{artistName}", e)
                    }
                },
                n = e => ({
                    title: e.endTitle || e.statusText || e.localeData ? .LIVE_STREAM ? .ENDED_TITLE || "Live Concert Ended",
                    body: e.endMessage || e.localeData ? .LIVE_STREAM ? .ENDED_BODY || "Thank you for being part of this special musical experience.",
                    thumbnailUrl: e.endImage || e.thumbnailUrl,
                    artistName: e.displayName
                })
        },
        58464: (e, t, a) => {
            a.d(t, {
                a: () => l,
                k: () => r
            });
            let r = {
                    large: "L",
                    medium: "M",
                    small: "S",
                    extraSmall: "XS",
                    extraLarge: "XL",
                    extraExtraLarge: "XXL",
                    extraExtraSmall: "XXS",
                    story: "STORY",
                    clarityMedium: "CM"
                },
                l = e => {
                    if ("u" > typeof document) {
                        let t = parseFloat(getComputedStyle(document.documentElement) ? .getPropertyValue("--root-font-size"));
                        return `${e/(t||16)}rem`
                    }
                    return `${e/16}rem`
                }
        },
        86722: (e, t, a) => {
            a.d(t, {
                n: () => u,
                w: () => i
            });
            var r = a(14232),
                l = a(20058),
                n = a(14877);
            let i = ({
                    sessionToken: e,
                    enabled: t = !0,
                    initialHome: a = null,
                    initialError: i = null,
                    initialReceivedAtMs: u
                }) => {
                    let s = u ? ? Date.now(),
                        o = null != u,
                        [d, m] = (0, r.useState)(a),
                        [f, c] = (0, r.useState)(null),
                        [y, v] = (0, r.useState)(!1),
                        [b, S] = (0, r.useState)(null),
                        [E, g] = (0, r.useState)(s),
                        [h, p] = (0, r.useState)(() => !o && null == a),
                        [T, M] = (0, r.useState)(i),
                        [k, I] = (0, r.useState)(() => a ? .screenState ? ? "PRELIVE"),
                        [L, D] = (0, r.useState)(() => a ? Math.round((0, l.Me)(a, s)) / 100 : 0),
                        [w, x] = (0, r.useState)(() => a ? (0, l.Ep)(a, s) : 0),
                        N = (0, r.useRef)(s),
                        R = (0, r.useRef)(d),
                        B = (0, r.useRef)(0),
                        F = (0, r.useRef)(0),
                        P = (0, r.useRef)(o);
                    R.current = d;
                    let U = (0, r.useCallback)((e, t, a) => {
                            let r = e.screenState,
                                n = Math.round((0, l.Me)(e, t)) / 100,
                                i = a ? .liveAdvance ? (0, l.H9)(e, t) : (0, l.Ep)(e, t);
                            I(e => e === r ? e : r), D(e => 5e-4 > Math.abs(e - n) ? e : n), x(e => .25 > Math.abs(e - i) ? e : i)
                        }, []),
                        _ = (0, r.useCallback)(async a => {
                            if (!t) return null;
                            let r = a ? .soft === !0,
                                l = ++B.current;
                            r || R.current || (p(!0), m(null), c(null), S(null)), M(null);
                            let i = Date.now();
                            N.current = i;
                            let u = await (0, n.yH)({
                                sessionToken: e
                            });
                            return l !== B.current ? null : (u.data ? (m(u.data), U(u.data, i)) : (M(u.error ? ? "Failed to load livestream"), r || m(null)), g(i), p(!1), u.data)
                        }, [t, e, U]),
                        A = (0, r.useCallback)(async () => {
                            if (!t) return null;
                            if (f ? .products ? .length) return f;
                            let a = ++F.current;
                            v(!0), S(null);
                            let r = await (0, n.fJ)({
                                sessionToken: e
                            });
                            if (a !== F.current) return null;
                            if (!r.data) return S(r.error ? ? "Failed to load products"), v(!1), null;
                            let l = r.data;
                            return l.products ? .length ? c(l) : c(null), v(!1), l
                        }, [t, e, f]);
                    return (0, r.useEffect)(() => {
                        !t || P.current || (P.current = !0, _())
                    }, [t, _]), (0, r.useEffect)(() => {
                        if (!d) return;
                        let e = () => {
                            let e = R.current;
                            e && U(e, N.current, {
                                liveAdvance: !0
                            })
                        };
                        e();
                        let t = setInterval(e, 1e3);
                        return () => clearInterval(t)
                    }, [d, U]), (0, r.useEffect)(() => {
                        let e = () => {
                            "visible" === document.visibilityState && _({
                                soft: !0
                            })
                        };
                        return document.addEventListener("visibilitychange", e), () => document.removeEventListener("visibilitychange", e)
                    }, [_]), (0, r.useEffect)(() => {
                        if (!t || !d) return;
                        let e = !1,
                            a = null,
                            r = 0,
                            n = () => {
                                a && (clearTimeout(a), a = null)
                            },
                            i = () => {
                                if (n(), e || "u" > typeof document && "hidden" === document.visibilityState) return;
                                let t = R.current;
                                if (!t) return;
                                let u = N.current,
                                    s = (0, l.dm)(t);
                                if (null == s) return;
                                let o = s - (0, l.oy)(t.serverTime, u);
                                if (o <= 0) {
                                    if (r > 15) return;
                                    o = 0 === r ? 0 : r <= 5 ? 5e3 : 2e4
                                } else r = 0;
                                a = setTimeout(() => {
                                    (async () => {
                                        if (e || "hidden" === document.visibilityState) return;
                                        let t = R.current ? .screenState;
                                        if (await _({
                                                soft: !0
                                            }), e) return;
                                        let a = R.current;
                                        if (!a) return;
                                        let n = (0, l.dm)(a),
                                            u = (0, l.oy)(a.serverTime, N.current);
                                        null != n && u >= n && a.screenState === t ? r += 1 : r = 0, i()
                                    })()
                                }, Math.max(0, o) + 50)
                            },
                            u = () => {
                                "visible" === document.visibilityState ? (r = 0, i()) : n()
                            };
                        return i(), document.addEventListener("visibilitychange", u), () => {
                            e = !0, n(), document.removeEventListener("visibilitychange", u)
                        }
                    }, [t, d, k, _]), {
                        home: d,
                        catalogue: f,
                        isCatalogueLoading: y,
                        catalogueError: b,
                        receivedAtMs: E,
                        isLoading: h,
                        error: T,
                        timeView: k,
                        progress: L,
                        seekSeconds: w,
                        shouldPlayVideo: "LIVE" === k,
                        refresh: () => _({
                            soft: !0
                        }),
                        loadProducts: A
                    }
                },
                u = () => {
                    let [e, t] = (0, r.useState)("u" < typeof navigator || navigator.onLine);
                    return (0, r.useEffect)(() => {
                        let e = () => t(navigator.onLine);
                        return window.addEventListener("online", e), window.addEventListener("offline", e), () => {
                            window.removeEventListener("online", e), window.removeEventListener("offline", e)
                        }
                    }, []), e
                }
        }
    }
]);