"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [37749, 47401], {
        4254: (e, t, a) => {
            a.d(t, {
                A: () => l
            });
            var r = a(37876),
                n = a(14232);
            class s extends n.Component {
                static getDerivedStateFromError(e) {
                    return {
                        hasError: !0
                    }
                }
                componentDidCatch(e, t) {}
                render() {
                    return this.state.hasError ? (0, r.jsx)("h1", {
                        children: "Sorry.. there was an error"
                    }) : this.props.children
                }
                constructor(...e) {
                    super(...e), this.state = {
                        hasError: !1
                    }
                }
            }
            let l = n.memo(s)
        },
        19617: (e, t, a) => {
            a.d(t, {
                Oh: () => c,
                ZL: () => u,
                sF: () => d
            });
            var r = a(18486),
                n = a(83287),
                s = a(41255),
                l = a(60671);
            let i = "support-yeager",
                o = `/${i}`,
                c = e => e.includes(i),
                d = (e, t) => {
                    let a = t ? .trim();
                    try {
                        let t = new URL(e, window.location.origin);
                        return t.pathname.endsWith(o) && (t.pathname = `${t.pathname}/`), a && t.searchParams.set("chatSessionId", a), t.toString()
                    } catch {
                        if (!a) return e;
                        let t = new URLSearchParams;
                        a && t.set("chatSessionId", a);
                        let r = e.includes("?") ? "&" : "?";
                        return `${e}${r}${t.toString()}`
                    }
                },
                u = async e => {
                    let t = new r.Wn("https://ces-dialog-gateway-rest.lk-platform.lenskart.com").setHeaders(l.NR).setMethod(s.X.POST);
                    t.headers.push(["x-session-token", e]);
                    let a = new r.Ae({
                        query: "query { route { routingKey chatbotRoute { chatbotId chatbotName redirectionLink } voiceRoute { ivrNumber routeType routeName transferDestination metadata } } }"
                    });
                    return (0, n.getChatbotRoute)(t, a)
                }
        },
        23053: (e, t, a) => {
            a.r(t), a.d(t, {
                default: () => c,
                resetVisualSearchState: () => i,
                updateSearchResultError: () => o,
                updateVisualSearchState: () => l,
                visualSearchSlice: () => s
            });
            var r = a(83348),
                n = a(85452);
            let s = (0, r.Z0)({
                    name: "visualSearch",
                    initialState: n.Jf,
                    reducers: {
                        updateVisualSearchState: (e, t) => {
                            e.isSelectPhoto = t.payload.isSelectPhoto, e.selectedImageUrl = t.payload.selectedImageUrl ? ? "", e.isPhotoUploadCancel = t.payload.isPhotoUploadCancel
                        },
                        updateSearchResultError: (e, t) => {
                            e.noResultFound = t.payload
                        },
                        resetVisualSearchState: e => {
                            e.isSelectPhoto = !1, e.selectedImageUrl = ""
                        }
                    }
                }),
                {
                    updateVisualSearchState: l,
                    resetVisualSearchState: i,
                    updateSearchResultError: o
                } = s.actions,
                c = s.reducer
        },
        27457: (e, t, a) => {
            a.d(t, {
                A: () => s
            });
            var r = a(14232),
                n = a(12053);
            let s = function() {
                let {
                    historyStack: e,
                    popHistoryStack: t,
                    getSessionHistoryData: a,
                    appendSessionHistoryPath: s
                } = (0, r.useContext)(n.Q);
                return {
                    historyStack: e,
                    popHistoryStack: t,
                    getSessionHistoryData: a,
                    appendSessionHistoryPath: s
                }
            }
        },
        30101: (e, t, a) => {
            a.d(t, {
                Eq: () => o,
                Le: () => l,
                eu: () => i
            });
            var r = a(7644);
            let n = {
                    aspectRatio: "BANNER_3X2",
                    backgroundColor: "#919193",
                    blurHash: "UqMa|mysMxM{K*9ZxGxaF1WUofWV$*n%xGae",
                    id: "plp-banner-13281-carousel-1",
                    isGenzReel: !0
                },
                s = "TYPE_EMPTY",
                l = ({
                    collectionResultData: e,
                    genzType: t,
                    genzThumbnailImageUrl: a,
                    isExpanded: s,
                    sliderRail: l,
                    sliderRailBanner: i
                }) => {
                    let o = Array.isArray(e) ? e : [];
                    if ((s || l) && t) {
                        if (t === r.H9.TYPE_LINKED_REEL) {
                            let e = a ? { ...n,
                                imageUrl: a
                            } : null;
                            return l ? [i, ...o, e].filter(Boolean) : e ? [e, ...o] : o
                        }
                        return [i, ...o].filter(Boolean)
                    }
                    return l && i ? [i, ...o] : o
                },
                i = e => l(e).length > 0,
                o = (e, t = "imageUrl") => e ? .filter(e => ((e, t) => "string" == typeof e ? e.length > 0 : !!(e && "object" == typeof e) && e.dataType !== s && e.widgetType !== s && (!!e[t] || "desktopImageUrl" !== t && !!(e.imageUrl || e.thumbnailUrl)))(e, t)) ? ? []
        },
        30817: (e, t, a) => {
            a.d(t, {
                O: () => r,
                Z: () => n
            });
            let r = {
                categoryData: null,
                categoryDataLoading: !0,
                productList: [],
                productListLoading: !1,
                filters: null,
                filtersLoading: !0,
                filtersError: !1,
                defaultParams: {
                    pageCount: 0,
                    pageSize: 0,
                    lastItemFrameSize: "",
                    fitWidgetCount: 0,
                    isHeroSizeAvailable: !1
                },
                otherParams: {},
                isRenderedOnce: !1,
                isDittoEnabled: !1,
                filterSelected: {},
                inlinePendingFilters: null,
                pendingFilters: null,
                panelPendingFilters: null,
                filterMapping: {},
                webUrl: "",
                stopPagination: !1,
                categoryCarouselData: {},
                clarityMetaData: {},
                defaultViewType: void 0,
                viewType: void 0,
                categoryType: "",
                categoryId: "",
                parentCatId: "",
                inlineFilter: null,
                isInlineFilterLoading: !1,
                isInlineFilterError: !1,
                isCyjWidgetLoading: !1,
                cyjData: [{
                    journeyMetadata: null,
                    cyjProductList: []
                }],
                customerFrameSizeScreen: {
                    isLoading: !1,
                    isError: !1,
                    frameSizeData: {}
                },
                pdpOverlayDismissNonce: 0
            };

            function n(e) {
                return e.categoryInfo ? ? r
            }
        },
        42329: (e, t, a) => {
            a.d(t, {
                $: () => s
            });
            var r = a(98854),
                n = a(2031);

            function s() {
                return (0, r.d4)(e => (0, n.Sv)(e))
            }
        },
        49729: (e, t, a) => {
            a.d(t, {
                Ar: () => c,
                CQ: () => h,
                FR: () => d,
                aC: () => i,
                c6: () => o,
                rX: () => l,
                ui: () => u,
                w: () => p
            });
            var r, n, s, l = ((r = {}).LIST_VIEW = "list", r.GRID_VIEW = "grid", r.TILE_VIEW = "tile", r.SELFIE_VIEW = "selfie_view", r.SLIDER_VIEW = "slider", r.CELEB_VIEW = "celeb", r);
            let i = (e, t) => e || t || "tile";
            var o = ((n = {}).contact_lens = "contact_lens", n.accessories = "accessories_revenue", n.contact_lens_solution = "contact_lens_solution", n.eyeglasses = "eyeglasses", n.sunglasses = "sunglasses", n.eyeframe = "eyeframe", n.non_power_reading = "non_power_reading", n);
            let c = "/static.lenskart.com/media/desktop/img/DesignStudioIcons/PLP_Placeholder.svg",
                d = "/static.lenskart.com/media/desktop/img/DesignStudioIcons/ViewSimilar_List.svg",
                u = "/static.lenskart.com/media/desktop/img/DesignStudioIcons/ViewSimilarIcon.svg",
                h = "/static5.lenskart.com/media/uploads/Selfies.png";
            var p = ((s = {}).Success = "success", s.Normal = "normal", s.Disabled = "disabled", s)
        },
        50005: (e, t, a) => {
            a.d(t, {
                A: () => c
            });
            var r = a(14232),
                n = a(89099),
                s = a(98854),
                l = a(19617),
                i = a(96346);
            let o = ["GOOGLE_CX", "GOOGLE_ADK"],
                c = ({
                    isLogin: e,
                    chatbotRedirectionUrl: t = "https://api.whatsapp.com/send/?phone=918447821891&text=",
                    chatbotRedirectionMessage: a = "Hi Lenskart, help me get started! I am on home page of mobile site."
                }) => {
                    let c = (0, n.useRouter)(),
                        d = (0, s.d4)(e => e.userInfo ? .sessionId),
                        u = (0, s.d4)(e => e.userInfo ? .userLoading),
                        h = (0, s.d4)(e => e.authInfo ? .newAuthBottomsheet),
                        [p, m] = (0, r.useState)(!1),
                        [g, I] = (0, r.useState)(""),
                        S = (0, r.useCallback)(() => {
                            m(!1), I("")
                        }, []),
                        f = (0, r.useCallback)(e => {
                            I((0, l.sF)(e)), m(!0)
                        }, []),
                        y = (0, r.useCallback)(async (e = {}) => {
                            try {
                                let {
                                    data: t,
                                    error: a
                                } = await (0, l.ZL)(d), {
                                    chatbotRoute: r
                                } = t;
                                if (!a.isError && r ? .chatbotId && o.includes(r.chatbotId) && r.redirectionLink) {
                                    if ((0, l.Oh)(r.redirectionLink)) return I((0, l.sF)(r.redirectionLink, e.chatSessionId)), m(!0), !0;
                                    return await c.push(r.redirectionLink), !0
                                }
                            } catch {}
                            return window.open(`${t}${a}`, "_blank"), !1
                        }, [d, t, a, c]);
                    return (({
                        isLogin: e,
                        pathname: t,
                        isAuthSheetOpen: a
                    }) => {
                        let n = (0, r.useRef)(a);
                        (0, r.useEffect)(() => {
                            if (e || !i.zC.hasIntent()) {
                                n.current = a;
                                return
                            }
                            i.zC.matchesPath(t) ? n.current && !a && i.zC.clear() : i.zC.clear(), n.current = a
                        }, [e, t, a])
                    })({
                        isLogin: e,
                        pathname: c.pathname,
                        isAuthSheetOpen: h
                    }), (({
                        isLogin: e,
                        userLoading: t,
                        sessionId: a,
                        pathname: n,
                        onOpen: s
                    }) => {
                        let l = (0, r.useRef)(!1);
                        (0, r.useEffect)(() => {
                            if (!e) {
                                l.current = !1;
                                return
                            }!t && a && !l.current && i.zC.matchesPath(n) && (l.current = !0, (async () => {
                                await s() ? i.zC.clear() : l.current = !1
                            })())
                        }, [e, t, a, n, s])
                    })({
                        isLogin: e,
                        userLoading: u,
                        sessionId: d,
                        pathname: c.pathname,
                        onOpen: y
                    }), {
                        handleClick: (0, r.useCallback)(async t => e ? y(t) : ((0, i.iq)(c), !1), [e, c, y]),
                        showChatbotSheet: p,
                        chatbotUrl: g,
                        closeChatbotSheet: S,
                        openChatbotWithUrl: f
                    }
                }
        },
        58744: (e, t, a) => {
            a.d(t, {
                nn: () => r.localStorageHelper
            });
            var r = a(62652)
        },
        82421: (e, t, a) => {
            a.d(t, {
                PH: () => c,
                XX: () => o,
                gA: () => l,
                mP: () => i,
                tW: () => d
            });
            var r = a(28886),
                n = a(23053),
                s = a(64196);
            let l = (e, t) => {
                    let a = JSON.parse(localStorage.getItem(r.b2) ? ? "[]");
                    localStorage.setItem(r.t5, JSON.stringify(a));
                    let n = a.findIndex(t => t.query === e.query); - 1 === n ? (a.unshift(e), a.length > 3 && a.pop()) : (a.splice(n, 1), a.unshift(e)), localStorage.setItem(r.b2, JSON.stringify(a)), t && (0, s.onRecentTrendingClick)("recent_search_click", t, e.query, -1 !== n ? n + 1 : 1)
                },
                i = () => {
                    let e = JSON.parse(localStorage.getItem(r.t5) ? ? "[]");
                    localStorage.setItem(r.b2, JSON.stringify(e))
                },
                o = e => encodeURIComponent(e),
                c = e => {
                    try {
                        return decodeURIComponent(e)
                    } catch {
                        return e.replace(/%([0-9A-Fa-f]{2})/g, (e, t) => String.fromCharCode(parseInt(t, 16)))
                    }
                },
                d = (e, t, a, r, s) => {
                    let l = e ? .target ? .files ? .[0];
                    if (l) {
                        let e = new FileReader;
                        e.onload = e => {
                            let l = e ? .target ? .result;
                            t && t(!0), a && a(), r && r((0, n.updateVisualSearchState)({
                                isSelectPhoto: !0,
                                selectedImageUrl: l ? .toString()
                            })), s && r(s(!1))
                        }, e.readAsDataURL(l)
                    }
                }
        },
        96346: (e, t, a) => {
            a.d(t, {
                $9: () => h,
                M4: () => u,
                Sn: () => S,
                eb: () => I,
                h_: () => m,
                iq: () => d,
                nI: () => g,
                nm: () => p,
                ps: () => f,
                zC: () => c
            });
            var r = a(74007),
                n = a(7644);
            let s = "chatbotLoginIntent",
                l = "openChatbotAfterLogin",
                i = e => "string" == typeof e && e ? {
                    pathname: e
                } : "object" == typeof e && null !== e && "pathname" in e && "string" == typeof e.pathname ? e : null,
                o = () => i(r.A.getItem(s)) ? ? i(r.A.getItem(l)),
                c = {
                    mark(e) {
                        r.A.setItem(s, {
                            pathname: e
                        })
                    },
                    clear() {
                        r.A.removeItem(s), r.A.removeItem(l)
                    },
                    hasIntent: () => !!o() ? .pathname,
                    matchesPath: e => o() ? .pathname === e,
                    tryConsume(e) {
                        let t = o();
                        return this.clear(), t ? .pathname === e
                    }
                },
                d = e => {
                    c.mark(e.pathname), "true" !== e.query.loginflow && e.push({
                        pathname: e.pathname,
                        query: { ...e.query,
                            loginflow: "true"
                        }
                    }, void 0, {
                        shallow: !0
                    })
                },
                u = e => !!e ? .newChatFloaterActive,
                h = (e, t) => {
                    let a = t === n.oh.DESKTOP;
                    return {
                        expandedImgUrl: a ? e ? .newChatExpandedImgUrl ? ? "" : e ? .msiteNewChatExpandedImgUrl ? ? e ? .newChatExpandedImgUrl ? ? "",
                        collapsedImgUrl: a ? e ? .newChatCollapsedImgUrl ? ? "" : e ? .msiteNewChatCollapsedImgUrl ? ? e ? .newChatCollapsedImgUrl ? ? ""
                    }
                },
                p = e => e ? .newChatActiveMessageImgUrl || "/assets.lenskart.com/images/2026/08/11/CSBotIcon.svg",
                m = e => !!e ? .showActiveChatIconAndHistory,
                g = e => !!e ? .floaterCenterForMobile,
                I = e => !!e ? .isMinimizBehaviourActive,
                S = (e, t) => {
                    let {
                        expandedImgUrl: a,
                        collapsedImgUrl: r
                    } = h(e, t);
                    return !!(a && r)
                },
                f = (e, t, a) => !!e ? .enabled && (!!a || S(e, t))
        }
    }
]);