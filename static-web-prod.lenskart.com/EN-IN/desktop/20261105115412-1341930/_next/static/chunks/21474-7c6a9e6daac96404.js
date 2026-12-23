"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [21474], {
        5770: (e, t, a) => {
            a.d(t, {
                HB: () => c,
                L5: () => o,
                RQ: () => n,
                W_: () => i,
                _D: () => l,
                ju: () => d,
                y: () => s
            });
            let r = new Set(Object.values(a(18742).N4)),
                i = e => e ? .jjLabsDrop ? ? e ? .jjLabs,
                l = e => e ? .isDropCampaign === !0,
                o = (e, t) => {
                    if (!e) return e ? ? void 0;
                    if (!e.isDropCampaign) return e;
                    let a = i(e);
                    return { ...e,
                        count: e.count ? ? t ? ? 0,
                        jjLabs: a,
                        jjLabsDrop: a
                    }
                },
                n = e => !!(e && r.has(e)),
                s = e => e ? .dropCampaignInfo ? ? e ? .jjLabsInfo,
                d = e => {
                    let t = Math.max(0, e - Date.now()),
                        a = Math.floor(t / 36e5);
                    return {
                        hours: a,
                        minutes: Math.floor(t / 6e4 % 60),
                        seconds: Math.floor(t / 1e3 % 60),
                        isExpired: t <= 0
                    }
                },
                c = e => {
                    if (!e) return "";
                    let t = new Date(e),
                        a = String(t.getDate()).padStart(2, "0"),
                        r = String(t.getMonth() + 1).padStart(2, "0"),
                        i = t.getFullYear();
                    return `${a}/${r}/${i}`
                }
        },
        18742: (e, t, a) => {
            a.d(t, {
                A7: () => s,
                Dg: () => d,
                N4: () => p,
                P$: () => u,
                xF: () => c
            });
            var r, i, l, o, n, s = ((r = {}).COMING_SOON = "COMING_SOON", r.LIVE = "LIVE", r.ALL_SOLD_OUT = "ALL_SOLD_OUT", r),
                d = ((i = {}).STATIC_DATE = "STATIC_DATE", i.COUNTDOWN = "COUNTDOWN", i.LIVE_NOW = "LIVE_NOW", i),
                c = ((l = {}).COMING_SOON = "COMING_SOON", l.NEW_IN = "NEW_IN", l.LIVE = "LIVE", l.SOLD_OUT = "SOLD_OUT", l),
                u = ((o = {}).GRAB_NOW = "GRAB_NOW", o.SOLD_OUT = "SOLD_OUT", o),
                p = ((n = {}).TYPE_DROP_TIMER = "TYPE_DROP_TIMER", n.TYPE_DROP_SERIES_TEASER = "TYPE_DROP_SERIES_TEASER", n.TYPE_DROP_SERIES_CARD = "TYPE_DROP_SERIES_CARD", n.TYPE_DROP_STAY_TUNED = "TYPE_DROP_STAY_TUNED", n.TYPE_DROP_HIGHLIGHTS = "TYPE_DROP_HIGHLIGHTS", n.TYPE_JJ_TIMER = "TYPE_JJ_TIMER", n.TYPE_JJ_SERIES_TEASER = "TYPE_JJ_SERIES_TEASER", n.TYPE_JJ_SERIES_CARD = "TYPE_JJ_SERIES_CARD", n.TYPE_JJ_STAY_TUNED = "TYPE_JJ_STAY_TUNED", n)
        },
        37795: (e, t, a) => {
            a.d(t, {
                AV: () => P,
                C5: () => l,
                EX: () => R,
                F2: () => u,
                GI: () => w,
                PV: () => S,
                WH: () => h,
                YV: () => c,
                Yk: () => n,
                Z_: () => s,
                a1: () => f,
                ck: () => d,
                dY: () => _,
                eL: () => F,
                eN: () => D,
                en: () => T,
                ff: () => E,
                ie: () => p,
                kI: () => g,
                qN: () => m,
                rG: () => L,
                v$: () => I,
                yg: () => C
            });
            var r = a(82421),
                i = a(84207);
            let l = (e, t, a) => e && t && a ? [{
                key: "dir",
                value: ["desc"]
            }, {
                key: "gan_data",
                value: ["true"]
            }, {
                key: "orderId",
                value: ["string" == typeof e ? e : ""]
            }, {
                key: "itemId",
                value: ["string" == typeof t ? t : ""]
            }] : [{
                key: "dir",
                value: ["desc"]
            }, {
                key: "gan_data",
                value: ["true"]
            }];

            function o(e) {
                if (null != e && "" !== e) return Array.isArray(e) ? e[0] : e
            }
            let n = (e, t) => {
                let a = t ? .CollectionCategoryData ? .meta ? .headerTabs ? .tabs || [],
                    r = Number(e ? .tabCount) - 1;
                if (r > 0 && a[r] ? .categoryId) return a[r];
                let i = o(e ? .tab);
                return a.find(e => {
                    let t = !!i;
                    return t && i + "" == e.categoryId + "" || !t && !0 === e.isSelected
                }) || a[0]
            };

            function s(e) {
                let t = e ? ? window.location.search;
                if (void 0 === t) return {};
                let a = {};
                return new URLSearchParams(t).forEach((e, t) => {
                    let r = a[t];
                    if (void 0 === r) {
                        a[t] = e;
                        return
                    }
                    Array.isArray(r) ? r.push(e) : a[t] = [r, e]
                }), a
            }

            function d({
                isClarityFlow: e,
                tabFromRouter: t,
                selectedTabCategoryId: a,
                pageId: i,
                isRecommendationFlow: l,
                recommendationId: n,
                isSearchFlow: s,
                searchQueryFromRouter: c
            }) {
                if (s) {
                    let e = o(c);
                    if (e) return (0, r.PH)(e)
                }
                if (!e) return i;
                let u = o(t);
                if (u) return u;
                if (null != a && "" !== a) return a;
                if (l) {
                    let e = Array.isArray(n) ? n[0] : n;
                    if (null != e && "" !== e) return e
                }
                return i
            }

            function c({
                selectedId: e,
                lastSelectedId: t,
                defaultFilterId: a,
                firstFilterId: r,
                preferDefault: i = !1
            }) {
                if (i) return a || r;
                let l = e ? .trim();
                if (l) return l;
                let o = t ? .trim();
                return o || a || r
            }

            function u(e, t, a) {
                if (!e) return !1;
                if (function(e) {
                        if (!(!e || Array.isArray(e)) && e.id && e.data ? .length) return e.id
                    }(t) !== e) return !0;
                let r = a ? .find(t => t ? .id === e);
                return !!r && r !== t
            }

            function p(e) {
                let t = {};
                return e ? .filters ? .forEach(e => {
                    if (!e ? .id) return;
                    let a = new Set;
                    e.data ? .forEach(e => {
                        e.options ? .forEach(e => {
                            e ? .selected && null != e.id && "" !== e.id && a.add(String(e.id))
                        })
                    }), e.options ? .forEach(e => {
                        e ? .selected && null != e.id && "" !== e.id && a.add(String(e.id))
                    }), a.size && (t[e.id] = Array.from(a))
                }), t
            }

            function y(e) {
                return null == e || "" === e ? [] : Array.isArray(e) ? e.flatMap(e => String(e).split(",")).filter(Boolean) : e.split(",").filter(Boolean)
            }

            function g(e) {
                let t = {};
                return Object.entries(e).forEach(([e, a]) => {
                    let r = (a ? ? []).filter(Boolean);
                    r.length && (t[e] = 1 === r.length ? r[0] : r)
                }), t
            }

            function f(e) {
                let t = {};
                return e && e.split("&").forEach(e => {
                    if (!e) return;
                    let a = e.indexOf("=");
                    if (-1 === a) return;
                    let r = e.slice(0, a);
                    if (!r) return;
                    let i = e.slice(a + 1);
                    t[r] || (t[r] = []), y(i).forEach(e => {
                        t[r].includes(e) || t[r].push(e)
                    })
                }), t
            }

            function m(e) {
                var t;
                let a;
                return t = { ...s(),
                    ...e ? ? {}
                }, a = {}, Object.keys(t).forEach(e => {
                    if (i.OO.has(e)) return;
                    let r = y(t[e]);
                    r.length && (a[e] = r)
                }), a
            }

            function h(e, t) {
                let a = {};
                return Object.keys(e).forEach(r => {
                    if (!(r in t)) return;
                    let i = {};
                    y(e[r]).forEach(e => {
                        i[e] = !0
                    }), a[r] = i
                }), a
            }

            function S(e, t) {
                return t.reduce((t, a) => t + y(e[a]).length, 0)
            }

            function I(e) {
                return Object.entries(e ? ? {}).map(([e, t]) => [e, (t ? ? []).filter(Boolean).map(e => encodeURIComponent(String(e))).join(",")]).filter(([, e]) => e.length > 0).map(([e, t]) => `${encodeURIComponent(e)}=${t}`).join("&")
            }

            function P(e, t) {
                let a = {};
                return e ? .filters ? .forEach(e => {
                    let r = e ? .id ? t ? .[e.id] ? ? [] : [];
                    e ? .data ? .forEach(e => {
                        if (e ? .title == null) return;
                        let t = {},
                            i = !0;
                        e ? .options ? .forEach(e => {
                            let a = r.includes(String(e ? .id));
                            t[String(e ? .id)] = a, a || (i = !1)
                        }), e.selectAllEnabled && (t.All = i), a[e.title] = t
                    })
                }), a
            }

            function E(e, t) {
                let a = { ...e
                };
                return Object.entries(t).forEach(([e, t]) => {
                    if (!a[e]) {
                        a[e] = t;
                        return
                    }
                    let r = { ...a[e]
                    };
                    Object.entries(t).forEach(([e, t]) => {
                        e in r || (r[e] = t)
                    }), a[e] = r
                }), a
            }

            function F(e, t) {
                let a = [];
                return e ? .data ? .forEach(e => {
                    let r = t ? .[e.title];
                    if (!r) return;
                    let i = new Set((e ? .options ? ? []).map(e => String(e ? .id)));
                    Object.keys(r).forEach(e => {
                        r[e] && "All" !== e && i.has(String(e)) && a.push(String(e))
                    })
                }), a
            }

            function w(e, t) {
                let a = {};
                return e ? .filters ? .forEach(e => {
                    e ? .id && (a[e.id] = F(e, t))
                }), a
            }

            function L(e, t) {
                return F(e, t).length
            }

            function D(e) {
                let t = [];
                return e ? .data ? .forEach(e => {
                    e ? .options ? .forEach(e => {
                        e ? .selected && t.push(String(e.id))
                    })
                }), t
            }

            function T(e, t, a) {
                let r = a.filter(Boolean).join(",");
                return r ? `${e}${t}=${r}&` : e
            }

            function C(e) {
                let {
                    tabCategoryId: t,
                    existingQuery: a = {},
                    excludeSort: r = !0
                } = e, l = {};
                return i.C1.forEach(e => {
                    if (r && "sort" === e || "tab" === e) return;
                    let t = a[e];
                    null != t && "" !== t && (l[e] = t)
                }), l.tab = String(t), e.viewType && (l.viewType = e.viewType), e.isStoryWidget && null != e.isExpanded && (l.isExpanded = e.isExpanded), e.isSliderRail && null != e.sliderRail && (l.sliderRail = e.sliderRail), e.includeSearch && (l.search = !0), e.isPersonalisedPlp && e.faceShape && (l.campaign_face_shape = e.faceShape), l
            }

            function _(e, t) {
                let a = new URL(window.location.href),
                    r = {};
                a.searchParams.forEach((e, t) => {
                    r[t] = e
                });
                let i = C({
                        tabCategoryId: e,
                        viewType: t ? .viewType ? ? r.viewType ? .toString(),
                        excludeSort: t ? .excludeSort ? ? !0,
                        existingQuery: r
                    }),
                    l = new URLSearchParams;
                Object.entries(i).forEach(([e, t]) => {
                    !0 === t ? l.set(e, "true") : Array.isArray(t) ? t.forEach(t => l.append(e, t)) : null != t && "" !== t && l.set(e, String(t))
                });
                let o = l.toString();
                a.search.replace(/^\?/, "") !== o && window.history.replaceState(window.history.state, "", `${a.pathname}${o?`?${o}`:""}${a.hash}`)
            }

            function R({
                isClarityFlow: e = !1,
                categoryId: t,
                parentCatId: a,
                pageId: r,
                selectedTabData: i,
                clarityCategoryData: l,
                routerQuery: s = {},
                isRecommendationFlow: d = !1,
                recommendationId: c
            }) {
                if (!e) {
                    let e = t ? ? a ? ? r;
                    return null != e && "" !== e ? String(e) : ""
                }
                let u = o(s.tab),
                    p = i ? .categoryId ? ? n(s, l) ? .categoryId,
                    y = Array.isArray(c) ? c[0] : c,
                    g = ! function(e, t, a) {
                        if (null == e || "" === e) return !1;
                        let r = String(e),
                            i = null != t && "" !== t ? String(t) : void 0,
                            l = null != a && "" !== a ? String(a) : void 0;
                        return r !== i && r !== l
                    }(t, a, r) ? void 0 : String(t),
                    f = u || g || p || t || (d ? y : void 0) || a || r;
                return null != f && "" !== f ? String(f) : ""
            }
        },
        41009: (e, t, a) => {
            a.r(t), a.d(t, {
                applyFilters: () => V,
                categoryInfoSlice: () => X,
                default: () => eP,
                deleteSelectedfilter: () => K,
                emptyProductList: () => ep,
                fetchClarityProductsData: () => j,
                fetchFilterData: () => z,
                fetchFilters: () => A,
                fetchQueryData: () => R,
                fetchQueryFilter: () => _,
                fillFilterSelected: () => el,
                frameSizeScreenLoading: () => eS,
                getCategoryCarouselData: () => O,
                getFrameSizeScreen: () => k,
                getInLineFilter: () => N,
                getRecommendationData: () => W,
                incrementPdpOverlayDismissNonce: () => eI,
                lazyloadProductList: () => M,
                resetFilterSelected: () => ee,
                setAppliedFilters: () => ea,
                setDittoEnabled: () => J,
                setDittoUrl: () => b,
                setFilterValue: () => ed,
                setInlinePendingFilters: () => et,
                setMapFilterKeyValue: () => eo,
                setPanelPendingFilters: () => ei,
                setPendingFilters: () => er,
                updateCategoryData: () => $,
                updateCategoryState: () => U,
                updateCategoryType: () => ec,
                updateClarityMetaData: () => en,
                updateCyjData: () => eh,
                updateDefaultParams: () => q,
                updateFilterData: () => H,
                updateFiltersLoading: () => G,
                updateInlineFilter: () => ef,
                updateInlineFilterLoading: () => eg,
                updateIsCyjWidgetLoading: () => em,
                updateMobileSizeFilter: () => Z,
                updatePaginationBool: () => Y,
                updateParentCatId: () => ey,
                updateProductList: () => x,
                updateProductListLoading: () => B,
                updateSelectedFilter: () => Q,
                updateSelectedTabCatId: () => eu,
                updateViewType: () => es
            });
            var r = a(18486),
                i = a(83348),
                l = a(80026),
                o = a(80656),
                n = a(93508),
                s = a(53534),
                d = a(65744),
                c = a(37795),
                u = a(85760),
                p = a(62932),
                y = a(95628),
                g = a(11264),
                f = a(65067),
                m = a(39790),
                h = a(57191),
                S = a(41255),
                I = a(60671),
                P = a(28886),
                E = a(42526),
                F = a(49729),
                w = a(29604),
                L = a(73334),
                D = a(9401),
                T = a(5770);
            let C = {
                    categoryData: null,
                    categoryDataLoading: !0,
                    productList: [],
                    productListLoading: !1,
                    filters: null,
                    filtersLoading: !0,
                    filtersError: !1,
                    defaultParams: {
                        pageCount: P.I3,
                        pageSize: P.yQ,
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
                    viewType: F.rX.TILE_VIEW,
                    categoryType: "",
                    categoryId: "",
                    parentCatId: "",
                    inlineFilter: null,
                    isInlineFilterLoading: !1,
                    isInlineFilterError: !1,
                    isCyjWidgetLoading: !1,
                    cyjData: [{
                        journeyMetadata: {},
                        cyjProductList: []
                    }],
                    customerFrameSizeScreen: {
                        isLoading: !1,
                        isError: !1,
                        frameSizeData: {}
                    },
                    pdpOverlayDismissNonce: 0
                },
                _ = (0, i.zD)("fetchQueryFilter", async (e, t) => {
                    let a = new r.Wn("https://api-gateway.juno.lenskart.com");
                    a.sessionToken = e.sessionId, a.setHeaders(I.NR), a.setMethod(S.X.GET), t.dispatch(G(!0));
                    let {
                        data: i,
                        error: l
                    } = await (0, s.getQueryFilter)(a, e.query);
                    if (!l.isError) return i
                }),
                R = (0, i.zD)("fetchQueryData", async (e, t) => {
                    let a, i = new r.Wn(e.isVisualSearch ? `${P.sD}` : "https://api-gateway.juno.lenskart.com");
                    i.sessionToken = e.sessionId, i.setHeaders(I.NR), e.isAlgoliaSearch && !e.isVisualSearch ? i.setMethod(S.X.POST) : e.isVisualSearch ? (new FormData, i.setMethod(S.X.PUT)) : i.setMethod(S.X.GET), t.dispatch(G(!0)), e.imageFile && (a = (0, h.dataURItoBlob)(e.imageFile));
                    let {
                        formatData: l,
                        error: o,
                        webUrl: n = "",
                        imageData: d,
                        isLotBasedSearch: c
                    } = await (0, s.getQuerySelectedFilterData)(e.query, e.pageSize, e.pageNumber, i, e.subdirectoryPath, e.otherFilters, e.isAlgoliaSearch, e.similarProductId, e.isModelSearch, e.searchType, e.newFilterFlowEnabled, e.isVisualSearch, e.imageLink, a);
                    return l ? .categoryData ? .productCount !== 0 && l ? .productData ? .length > 0 ? {
                        isLotBasedSearch: c,
                        formatData: l,
                        error: o,
                        reqObj: e,
                        stopPagination: !1,
                        webUrl: n,
                        imageData: d
                    } : (t.dispatch(Y(!0)), {
                        isLotBasedSearch: c,
                        formatData: l,
                        error: o,
                        reqObj: e,
                        stopPagination: !0,
                        webUrl: n,
                        imageData: d
                    })
                }),
                v = e => {
                    let t = Array.isArray(e ? .result) ? e.result : [],
                        a = e ? .meta ? ? null;
                    return {
                        result: t,
                        meta: a,
                        isEmptyResponse: !a && 0 === t.length,
                        stopPagination: t.length >= (a ? .count || 0)
                    }
                },
                A = (0, i.zD)("fetchFilters", async (e, t) => {
                    let a;
                    t.dispatch(G(!0)), t.dispatch(B(!0)), e.isNewFilter && e.otherParams.push({
                        key: "newFilterFlowEnabled",
                        value: [e.newFilterFlowEnabled]
                    });
                    let i = new r.Wn(e ? .clarityFlowParams ? .isClarityFlow ? "https://area51.lenskart.io/api" : e.isVisualSearch ? `${P.sD}` : "https://api-gateway.juno.lenskart.com"),
                        o = (0, I.Ri)("hasPlacedOrder"),
                        u = (0, I.Ri)("isLogined"),
                        y = (0, I.Ri)("tierName");
                    i.sessionToken = e.sessionId, i.setHeaders(u ? [...I.NR, o ? {
                        key: "x-customer-type",
                        value: "REPEAT"
                    } : {
                        key: "x-customer-type",
                        value: "NEW"
                    }] : I.NR), !e.isVisualSearch && e.isAlgoliaSearch && e.search || !e.isVisualSearch && e.isNewFilter && e.search ? i.setMethod(S.X.POST) : e.isVisualSearch ? (a = new FormData, i.setMethod(S.X.PUT)) : i.setMethod(S.X.GET);
                    try {
                        let g;
                        if (e.clarityFlowParams ? .isClarityFlow) {
                            let {
                                userInfo: a
                            } = t.getState();
                            e.clarityFlowParams = { ...e.clarityFlowParams,
                                customerFrameSize: e.clarityFlowParams.customerFrameSize ? ? (e => {
                                    let t = (0, I.Ri)(P.p0);
                                    if (t) return t;
                                    let a = e ? .userDetails ? .faceAnalysis ? .faceWidth ? ? e ? .faceAnalysis ? .faceWidth;
                                    if (a) return String(Math.floor(Number(a)))
                                })(a),
                                frameSizeSource: e.clarityFlowParams.frameSizeSource ? ? (0, I.Ri)(P.AM)
                            };
                            let i = "";
                            e.otherParams.length && (i = e.otherParams.reduce((t, a) => {
                                let r, i = encodeURIComponent(a.key);
                                return e.newFilterFlowEnabled ? (r = a.value.map(e => encodeURIComponent(e)).join(","), `${t}&${i}=${r}`) : (r = a.value.map(e => `${i}=${encodeURIComponent(e)}`).join("&"), `${t}&${r}`)
                            }, ""));
                            let s = await (0, D.Xy)({
                                sessionId: e.sessionId,
                                customHeaders: u ? [o ? {
                                    key: "x-customer-type",
                                    value: "REPEAT"
                                } : {
                                    key: "x-customer-type",
                                    value: "NEW"
                                }] : [],
                                isPlpApi: !0,
                                method: S.X.POST
                            });
                            if (e ? .clarityFlowParams ? .isRecommendationFlow) {
                                let t = e ? .clarityFlowParams ? .recommendationLogic == w.R.VIEW_SIMILAR || e ? .clarityFlowParams ? .recommendationLogic == w.R.REORDER_VIEW_SIMILAR ? {
                                        pids: [e ? .id]
                                    } : {
                                        categoryId: [e ? .id]
                                    },
                                    a = new r.Ae({
                                        limit: e.defaultFilters.pageSize + 5,
                                        recommendationLogic: e ? .clarityFlowParams ? .recommendationLogic,
                                        layout: 2,
                                        offset: e.defaultFilters.pageCount * (e.defaultFilters.pageSize + 5),
                                        productAttributes: t,
                                        filtersMap: (0, L.rT)(e ? .url),
                                        customerFrameSize: e ? .clarityFlowParams ? .recommendationLogic === w.R.REORDER_VIEW_SIMILAR ? (0, I.Ri)(P.CB) : e.clarityFlowParams ? .customerFrameSize,
                                        frameSizeSource: e.clarityFlowParams ? .frameSizeSource,
                                        isHeroSizeAvailable: e.defaultFilters ? .isHeroSizeAvailable,
                                        inlineFiltersAdded: e.clarityFlowParams.inlineFiltersAdded,
                                        productsInCurrentBucket: e.clarityFlowParams.productsInCurrentBucket,
                                        sort: (0, L.h7)(e ? .otherParams),
                                        topPids: e ? .clarityFlowParams ? .recommendationLogic == w.R.VIEW_SIMILAR && e ? .id
                                    }),
                                    {
                                        data: i,
                                        error: l
                                    } = await (0, D.Uy)(e.sessionId);
                                l ? .isError;
                                let {
                                    categoryData: o,
                                    categoryError: d
                                } = await (0, n.getRecommendationCat)(s, a, i ? .result ? .isPlpApiEnabled);
                                if (!d.isError) return v(o);
                                return {
                                    result: [],
                                    stopPagination: !1
                                }
                            }
                            let g = await (0, D.Xy)({
                                    sessionId: e.sessionId,
                                    customHeaders: u ? [o ? {
                                        key: "x-customer-type",
                                        value: "REPEAT"
                                    } : {
                                        key: "x-customer-type",
                                        value: "NEW"
                                    }] : [],
                                    isPlpApi: !0,
                                    method: S.X.GET
                                }),
                                {
                                    data: f,
                                    error: m
                                } = await (0, D.Uy)(e.sessionId);
                            if (m ? .isError, e ? .isAlgoliaSearch && e ? .search) {
                                let t = new r.Ae({
                                        offset: String(e.defaultFilters.pageCount * (e.defaultFilters.pageSize + 5)),
                                        limit: "20",
                                        layout: "2",
                                        sort: (0, L.h7)(e ? .otherParams),
                                        useQsProductIndex: !1,
                                        showProductResults: !0,
                                        query: e.id,
                                        objectID: e.id,
                                        filtersMap: (0, L.rT)(e ? .url),
                                        frameSizeSource: e ? .clarityFlowParams ? .frameSizeSource,
                                        similarProductId: Number(e.id),
                                        newFilterFlowEnabled: e ? .newFilterFlowEnabled
                                    }),
                                    {
                                        categoryData: a,
                                        categoryError: i
                                    } = await (0, l.getClarityCategorySearch)(s, t, f ? .result ? .isPlpApiEnabled);
                                if (!i.isError) return v(a);
                                return {
                                    result: [],
                                    stopPagination: !1
                                }
                            }
                            let h = (0, d.Hc)(e.isNewFilter ? i + `${e.url?"&"+e.url:""}` : i),
                                E = t.getState(),
                                F = E.categoryInfo,
                                T = (0, c.Z_)(),
                                C = (0, c.EX)({
                                    isClarityFlow: !!e.clarityFlowParams ? .isClarityFlow,
                                    categoryId: e.id || F.categoryId,
                                    parentCatId: F.parentCatId,
                                    pageId: E.pageInfo.id,
                                    selectedTabData: e.id ? {
                                        categoryId: e.id
                                    } : F.categoryId ? {
                                        categoryId: F.categoryId
                                    } : void 0,
                                    routerQuery: T,
                                    isRecommendationFlow: e.clarityFlowParams ? .isRecommendationFlow,
                                    recommendationId: T.cat
                                });
                            if (!C) return {
                                result: [],
                                stopPagination: !0
                            };
                            let _ = E.userInfo ? .userDetails ? .id ? ? void 0,
                                {
                                    data: R,
                                    error: A
                                } = await (0, p.getCategoryClarity)({
                                    api: g,
                                    catIds: C,
                                    limit: e.defaultFilters.pageSize + 5,
                                    offset: e.defaultFilters.pageCount * (e.defaultFilters.pageSize + 5),
                                    lastItemFrameSize: e.defaultFilters ? .lastItemFrameSize,
                                    fitWidgetCount: e.defaultFilters ? .fitWidgetCount,
                                    filterQuery: h,
                                    tier: y,
                                    customerFrameSize: e.clarityFlowParams ? .customerFrameSize,
                                    frameSizeSource: e.clarityFlowParams ? .frameSizeSource,
                                    isHeroSizeAvailable: e.defaultFilters ? .isHeroSizeAvailable,
                                    inlineFiltersAdded: e.clarityFlowParams.inlineFiltersAdded,
                                    productsInCurrentBucket: e.clarityFlowParams.productsInCurrentBucket,
                                    isCelebPlp: e ? .clarityFlowParams ? .isCelebPlp,
                                    pincode: (0, d.nS)(e ? .clarityFlowParams ? .pincode),
                                    sizeInHeader: e ? .clarityFlowParams ? .sizeInHeader,
                                    skipSize: e ? .clarityFlowParams ? .skipSize,
                                    topPid: e ? .clarityFlowParams ? .topPid,
                                    topPids: e ? .clarityFlowParams ? .topPids,
                                    tpClassification: e ? .clarityFlowParams ? .tpClassification,
                                    isAppBackendDisabled: f ? .result ? .isPlpApiEnabled,
                                    scid: _
                                });
                            if (!A.isError) return v(R);
                            return {
                                result: [],
                                stopPagination: !1
                            }
                        }
                        try {
                            g = await (0, s.getFiltersData)(e.id ? ? "", e.defaultFilters, e.otherParams, i, e.search, "", e.isAlgoliaSearch, e.similarProductId, e.isModelSearch, e.searchType, e ? .isNewFilter, ...e ? .isNewFilter ? [e.newFilterFlowEnabled, e.search || e.isVisualSearch ? (0, L.H6)(e.url) : e.url] : [], e.isVisualSearch, e.imageLink, a)
                        } catch {
                            return {
                                paramsData: null,
                                reqObj: e,
                                stopPagination: !0,
                                error: {
                                    isError: !1,
                                    message: ""
                                },
                                isEmptyResponse: !0
                            }
                        }
                        let {
                            data: f,
                            error: m
                        } = g;
                        if (!m.isError) {
                            if (f ? .categoryData ? .productCount !== 0 && f ? .productListData ? .length > 0) return (0, E.Ny)(f ? .productListData, e.isLogin ? ? !1, "view-item-list", e ? .categoryData, e ? .pageInfo), {
                                paramsData: f,
                                reqObj: e,
                                stopPagination: !1,
                                error: m
                            };
                            return {
                                paramsData: f,
                                reqObj: e,
                                stopPagination: !0,
                                error: m
                            }
                        }
                        return {
                            paramsData: null,
                            reqObj: e,
                            stopPagination: !0,
                            error: m
                        }
                    } catch (e) {
                        throw t.dispatch(G(!1)), t.dispatch(B(!1)), e
                    } finally {
                        t.dispatch(G(!1)), t.dispatch(B(!1))
                    }
                }),
                b = (0, i.zD)("setDittoUrl", async e => e.dittoUrl),
                z = (0, i.zD)("fetchFilterData", async (e, t) => {
                    if (window.location.pathname.includes("/recommendation")) {
                        e.isRecommendationFlow = !0;
                        let t = new URLSearchParams(window.location.search).get("type");
                        e.filterId = t || "RECENTLY_VIEWED"
                    }
                    if (!e.isRecommendationFlow && !e.isVisualSearch && !e.search) {
                        let a = t.getState(),
                            r = a.categoryInfo,
                            i = (0, c.Z_)(),
                            l = e.isClarityFlow ? ? !!r.clarityMetaData ? .type,
                            o = (0, c.EX)({
                                isClarityFlow: l,
                                categoryId: e.filterId ? ? r.categoryId,
                                parentCatId: r.parentCatId,
                                pageId: a.pageInfo.id,
                                selectedTabData: e.filterId ? {
                                    categoryId: e.filterId
                                } : r.categoryId ? {
                                    categoryId: r.categoryId
                                } : void 0,
                                routerQuery: i,
                                isRecommendationFlow: e.isRecommendationFlow,
                                recommendationId: i.cat ? ? e.productId
                            });
                        if (!o) return t.dispatch(G(!1)), {
                            filterData: null,
                            error: {
                                isError: !0,
                                message: "Missing category id for filter fetch"
                            }
                        };
                        e.filterId = o
                    }
                    let a = new r.Wn(e.isVisualSearch ? `${P.sD}` : "https://api-gateway.juno.lenskart.com");
                    t.dispatch(G(!0)), a.sessionToken = e.sessionId, !e.isVisualSearch && e.isAlgoliaSearch && e.search || !e.isVisualSearch && e.isNewFilter && e.search ? a.setMethod(S.X.POST) : e.isVisualSearch ? a.setMethod(S.X.PUT) : e.isRecommendationFlow ? a.setMethod(S.X.POST) : a.setMethod(S.X.GET), a.setHeaders(I.NR), e.url && (e.search || e.isVisualSearch || e.isRecommendationFlow) && (e = { ...e,
                        url: (0, L.H6)(e.url)
                    });
                    let i = {};
                    e ? .url && (i = e ? .url || ""), e.selectedFilter && Object.keys(e.selectedFilter).length > 0 && (i = { ...e.selectedFilter
                    });
                    let l = new FormData,
                        {
                            data: o,
                            error: n
                        } = await (0, s.getFilterData)(e.filterId, a, e.search, i, e.isAlgoliaSearch, e.similarProductId, !1, e.searchType, e ? .url, e ? .isNewFilter, e.isVisualSearch, e.imageLink, l, e.isRecommendationFlow, e.productId);
                    return {
                        filterData: o,
                        error: n
                    }
                }),
                O = (0, i.zD)("getCategoryCarouselData", async (e, t) => {
                    let a = new r.Wn("https://api-gateway.juno.lenskart.com").setHeaders(I.NR);
                    a.sessionToken = e.sessionId, a.setMethod(S.X.GET);
                    let {
                        data: i,
                        error: l
                    } = await (0, m.getCategoryCarouselData)(a, e.catIds);
                    return {
                        data: i,
                        error: l
                    }
                }),
                N = (0, i.zD)("getInLineFilter", async (e, t) => {
                    t.dispatch(eg(!0));
                    let a = new r.Wn("https://api-gateway.juno.lenskart.com").setHeaders(I.NR);
                    a.sessionToken = e.sessionId, a.setMethod(S.X.GET);
                    let {
                        data: i,
                        error: l
                    } = await (0, f.getInLineFilterData)(e.id, a, ...e ? .queryParams ? [e ? .queryParams] : [], e.index);
                    return {
                        data: i,
                        error: l
                    }
                }),
                k = (0, i.zD)("getFrameSizeScreen", async (e, t) => {
                    t.dispatch(eS(!0));
                    let a = await (0, D.Xy)({
                            sessionId: e.sessionId
                        }),
                        {
                            data: r
                        } = await (0, D.Uy)(e.sessionId),
                        i = r ? .result ? .isJunoApiEnabled,
                        {
                            data: l,
                            error: o
                        } = await (0, g.getFrameSizeScreen)(a, i);
                    return {
                        data: l,
                        error: o
                    }
                }),
                V = (0, i.zD)("applyFilters", async (e, t) => {
                    let a = new r.Wn("https://api-gateway.juno.lenskart.com").setHeaders(I.NR);
                    a.sessionToken = e.sessionId, a.setMethod(S.X.GET);
                    let {
                        data: i,
                        error: l
                    } = await (0, y.getCategoryData)(e.id, a, "", t.getState().categoryInfo.defaultParams, e.params);
                    t.dispatch(x(i ? .productListData ? ? [])), t.dispatch(B(!1))
                }),
                M = (0, i.zD)("lazyloadProductList", async (e, t) => {
                    let a = new r.Wn("https://api-gateway.juno.lenskart.com").setHeaders(I.NR);
                    a.sessionToken = e.sessionId, a.setMethod(S.X.GET);
                    let {
                        data: i,
                        error: l
                    } = await (0, y.getCategoryData)(e.id, a, "", e.defaultParams, e.params);
                    !l.isError && (i ? .categoryData && (i ? .categoryData ? .productCount !== 0 && i ? .productListData ? .length > 0 ? t.dispatch($(i ? .categoryData)) : t.dispatch(Y(!0))), i ? .productListData && t.dispatch(x(i ? .productListData ? ? [])))
                }),
                j = (0, i.zD)("fetchClarityProductsData", async ({
                    sessionId: e,
                    categoryId: t,
                    limit: a = 20,
                    offset: i = 0,
                    filterQuery: l,
                    newFilterFlowEnabled: o,
                    totalCount: n = 0,
                    lastItemFrameSize: s,
                    fitWidgetCount: c,
                    customerFrameSize: u,
                    frameSizeSource: y,
                    isHeroSizeAvailable: g,
                    inlineFiltersAdded: f,
                    productsInCurrentBucket: m,
                    isCelebPlp: h,
                    pincode: P,
                    sizeInHeader: E,
                    skipSize: F,
                    topPid: w,
                    topPids: L,
                    tpClassification: C,
                    cid: _,
                    isPersonalisationFlowEnabled: R,
                    isRecommendationImageCaptured: v,
                    personalizationEnabledCategoryIds: A
                }, b) => {
                    let z = (0, I.Ri)("hasPlacedOrder"),
                        O = (0, I.Ri)("isLogined"),
                        N = new r.Wn("https://area51.lenskart.io/api").setHeaders(O ? [...I.NR, z ? {
                            key: "x-customer-type",
                            value: "REPEAT"
                        } : {
                            key: "x-customer-type",
                            value: "NEW"
                        }] : I.NR);
                    N.sessionToken = e, N.setMethod(S.X.GET);
                    let k = l,
                        V = (0, I.Ri)("tierName");
                    o && (k = `${l}&newFilterFlowEnabled=true`);
                    try {
                        let r = await (0, D.Xy)({
                                customHeaders: O ? [z ? {
                                    key: "x-customer-type",
                                    value: "REPEAT"
                                } : {
                                    key: "x-customer-type",
                                    value: "NEW"
                                }] : [],
                                sessionId: e,
                                isPlpApi: !0,
                                method: S.X.GET
                            }),
                            {
                                data: l,
                                error: o
                            } = await (0, D.Uy)(e);
                        o ? .isError;
                        let I = Array.isArray(A) && A.includes(Number(t)),
                            N = !!(R && v && I),
                            M = b.getState(),
                            j = (0, T._D)(M.categoryInfo.clarityMetaData),
                            W = M.userInfo ? .userDetails ? .id ? ? void 0,
                            {
                                data: X,
                                error: U
                            } = await (0, p.getCategoryClarity)({
                                api: r,
                                catIds: t,
                                limit: a,
                                offset: i,
                                lastItemFrameSize: s,
                                fitWidgetCount: c,
                                filterQuery: (0, d.Hc)(k + (j ? `&_t=${Date.now()}` : "")),
                                tier: V,
                                customerFrameSize: u,
                                frameSizeSource: y,
                                isHeroSizeAvailable: g,
                                inlineFiltersAdded: f,
                                productsInCurrentBucket: m,
                                isCelebPlp: h,
                                pincode: (0, d.nS)(P),
                                sizeInHeader: E,
                                skipSize: F,
                                topPid: w,
                                topPids: L,
                                tpClassification: C,
                                cid: _,
                                isPersonalisationFlowEnabled: N,
                                isRecommendationImageCaptured: !!N && v,
                                personalizationEnabledCategoryIds: A,
                                isAppBackendDisabled: l ? .result ? .isPlpApiEnabled,
                                scid: W
                            });
                        if (!U.isError) {
                            let e = (0, T.L5)(X ? .meta, X ? .total),
                                t = (0, T._D)(e);
                            return {
                                result: X ? .result,
                                meta: e,
                                stopPagination: t || (X ? .result ? .length ? ? 0) >= n
                            }
                        }
                        return {
                            result: [],
                            stopPagination: !1,
                            isError: U.isError
                        }
                    } catch (e) {
                        return {
                            result: [],
                            stopPagination: !1,
                            isError: !0
                        }
                    }
                }),
                W = (0, i.zD)("getRecommendationData", async (e, t) => {
                    t.dispatch(em(!0));
                    let a = new r.Wn("https://api-gateway.juno.lenskart.com");
                    a.sessionToken = e.sessionId, a.setHeaders(I.NR), a.setMethod(S.X.POST);
                    try {
                        let i = new r.Ae({
                                recommendationLogic: e.recommendationLogic,
                                "page-size": 20,
                                page: 0,
                                productAttributes: e ? .productAttributes,
                                layout: 2,
                                customerFrameSize: e ? .customerFrameSize,
                                frameSizeSource: e ? .frameSizeSource
                            }),
                            {
                                data: l,
                                error: n
                            } = await (0, o.fetchRecommendation)(a, i);
                        if (!n.isError) return t.dispatch(em(!1)), l;
                        t.dispatch(em(!1))
                    } catch (e) {
                        return {
                            error: !0
                        }
                    }
                }),
                X = (0, i.Z0)({
                    name: "categoryInfo",
                    initialState: C,
                    reducers: {
                        updateCategoryState: (e, t) => {
                            e.categoryData = t.payload.categoryData, e.filters = t.payload.filters, "productList" in t.payload && void 0 !== t.payload.productList && (e.productList = t.payload.productList), void 0 !== t.payload.filterSelected && (e.filterSelected = t.payload.filterSelected), e.filtersLoading = !1, e.categoryDataLoading = !1, e.productListLoading = !1, e.isRenderedOnce = !0, e.defaultParams = t.payload.defaultParams ? ? e.defaultParams, e.otherParams = t.payload.otherParams ? ? e.otherParams, e.stopPagination = !1
                        },
                        updateDefaultParams: (e, t) => {
                            e.defaultParams = t.payload
                        },
                        updateProductList: (e, t) => {
                            e.productList = [...e.productList, ...t.payload]
                        },
                        emptyProductList: (e, t) => {
                            e.productList = t.payload
                        },
                        updateFilterData: (e, t) => {
                            e.filters = t.payload
                        },
                        updatePaginationBool: (e, t) => {
                            e.stopPagination = t.payload
                        },
                        updateCategoryData: (e, t) => {
                            e.categoryData = t.payload, e.stopPagination = !1
                        },
                        updateFiltersLoading: (e, t) => {
                            e.filtersLoading = t.payload
                        },
                        updateCategoryDataLoading: (e, t) => {
                            e.categoryDataLoading = t.payload
                        },
                        updateProductListLoading: (e, t) => {
                            e.productListLoading = t.payload
                        },
                        setDittoEnabled: (e, t) => {
                            e.isDittoEnabled = t.payload
                        },
                        deleteSelectedfilter: (e, t) => {
                            let a = { ...e.filterSelected
                            };
                            a[t.payload.id] = a[t.payload.id].filter(e => e !== t.payload.value[0]), 0 === a[t.payload.id].length && delete a[t.payload.id], e.filterSelected = { ...a
                            }
                        },
                        updateMobileSizeFilter: (e, t) => {
                            if (0 === t.payload.value.length) {
                                let a = { ...e.filterSelected
                                };
                                delete a[t.payload.id], e.filterSelected = { ...a
                                }
                            } else e.filterSelected[t.payload.id] = [...t.payload.value]
                        },
                        updateSelectedFilter: (e, t) => {
                            "search" !== t.payload.id && "similarProductId" !== t.payload.id && "isModelSearch" !== t.payload.id && "searchType" !== t.payload.id && (e.filterSelected[t.payload.id] ? e.filterSelected = { ...e.filterSelected,
                                [t.payload.id]: [...e.filterSelected[t.payload.id], ...t.payload.value]
                            } : e.filterSelected = { ...e.filterSelected,
                                [t.payload.id]: [...t.payload.value]
                            })
                        },
                        resetFilterSelected: e => {
                            e.filterSelected = C.filterSelected, e.inlinePendingFilters = C.inlinePendingFilters, e.panelPendingFilters = C.panelPendingFilters, e.pendingFilters = C.pendingFilters
                        },
                        setInlinePendingFilters: (e, t) => {
                            e.inlinePendingFilters = t.payload, t.payload && (e.panelPendingFilters = null)
                        },
                        setPanelPendingFilters: (e, t) => {
                            e.panelPendingFilters = t.payload
                        },
                        setAppliedFilters: (e, t) => {
                            e.filterSelected = t.payload, e.pendingFilters = null
                        },
                        setPendingFilters: (e, t) => {
                            e.pendingFilters = t.payload
                        },
                        fillFilterSelected: (e, t) => {
                            t.payload ? .search || (e.filterSelected = t.payload)
                        },
                        setMapFilterKeyValue: (e, t) => {
                            e.filterMapping = {
                                lenskart_price_range: "lenskart Price Range",
                                ...t.payload
                            }
                        },
                        setFilterValue: (e, t) => {
                            e.filters = t.payload;
                            let a = (0, c.ie)(t.payload);
                            Object.keys(a).length > 0 && (e.filterSelected = a)
                        },
                        updateClarityMetaData: (e, t) => {
                            e.clarityMetaData = (0, T.L5)(t.payload, t.payload ? .total) ? ? t.payload
                        },
                        updateViewType: (e, t) => {
                            e.viewType = t.payload
                        },
                        updateCategoryType: (e, t) => {
                            e.categoryType = t.payload
                        },
                        updateSelectedTabCatId: (e, t) => {
                            e.categoryId = t.payload
                        },
                        updateParentCatId: (e, t) => {
                            e.parentCatId = t.payload
                        },
                        updateInlineFilterLoading: (e, t) => {
                            e.isInlineFilterLoading = t.payload
                        },
                        updateInlineFilter: (e, t) => {
                            e.inlineFilter = t.payload
                        },
                        updateIsCyjWidgetLoading: (e, t) => {
                            e.isCyjWidgetLoading = t.payload
                        },
                        updateCyjData: (e, t) => {
                            e.cyjData = [...e.cyjData, ...t.payload]
                        },
                        frameSizeScreenLoading: (e, t) => {
                            e.customerFrameSizeScreen.isLoading = t.payload, e.customerFrameSizeScreen.isError = !1, e.customerFrameSizeScreen.frameSizeData = {}
                        },
                        incrementPdpOverlayDismissNonce: e => {
                            e.pdpOverlayDismissNonce += 1
                        }
                    },
                    extraReducers: e => {
                        e.addCase(A.pending, (e, t) => {
                            t.meta.arg.defaultFilters.pageCount || (e.productList = []), e.productListLoading = !0
                        }), e.addCase(A.fulfilled, (e, t) => {
                            if (t.meta.arg ? .clarityFlowParams ? .isClarityFlow) {
                                let a = t.meta.arg.defaultFilters ? .pageCount ? ? 0,
                                    r = t.payload.result ? ? [],
                                    i = !!t.meta.arg ? .clarityFlowParams ? .customerFrameSize,
                                    l = 0 === a ? ((e, t, a) => {
                                        if (a || !t ? .length) return t;
                                        let r = e ? .some(e => e ? .dataType === u.x1.TYPE_PLP_FIT || e ? .dataType === u.x1.TYPE_PLP_FIT_V2),
                                            i = t.some(e => e ? .dataType === u.x1.TYPE_PLP_NO_FIT);
                                        if (!r || !i) return t;
                                        let l = e ? .find(e => e ? .dataType === u.x1.TYPE_PLP_FIT || e ? .dataType === u.x1.TYPE_PLP_FIT_V2);
                                        return l ? t.map(e => e ? .dataType === u.x1.TYPE_PLP_NO_FIT ? l : e) : t
                                    })(e.productList, r, i) ? ? r : r;
                                0 === a ? e.productList = l : e.productList = [...e.productList ? ? [], ...l], t.payload.meta ? (e.clarityMetaData = (0, T.L5)(t.payload.meta, t.payload.total), (0, T._D)(e.clarityMetaData) && (e.stopPagination = !0)) : t.payload.isEmptyResponse && 0 === a && (e.clarityMetaData = { ...e.clarityMetaData ? ? {},
                                    count : 0
                                })
                            } else {
                                let a = t.payload ? .reqObj ? .defaultFilters.pageCount === 0;
                                t.payload ? .isEmptyResponse ? a && (e.productList = [], e.categoryData = { ...e.categoryData,
                                    productCount: 0
                                }) : t.payload ? .error ? .isError ? e.productList = [] : t.payload ? .stopPagination ? (a && t.payload ? .paramsData ? .categoryData && (e.categoryData = t.payload.paramsData.categoryData), e.productList = [...e.productList, ...t.payload.paramsData.productListData]) : (e.categoryData = t.payload ? .paramsData ? .categoryData, e.categoryDataLoading = !1, a ? e.productList = [...t.payload.paramsData.productListData] : t.payload ? .paramsData.productListData && (e.productList = [...e.productList, ...t.payload.paramsData.productListData]))
                            }
                            e.stopPagination = !!t ? .payload ? .stopPagination, e.productListLoading = !1
                        }), e.addCase(A.rejected, e => {
                            e.productList = [], e.productListLoading = !1
                        }), e.addCase(R.pending, e => {
                            e.productListLoading = !0
                        }), e.addCase(R.fulfilled, (e, t) => {
                            t.payload.stopPagination || (0 === t.payload.reqObj.pageNumber ? (e.productList = t.payload.formatData.productData, e.webUrl = t.payload.webUrl ? ? "") : e.productList = [...e.productList, ...t.payload.formatData.productData], e.categoryData = t.payload.formatData.categoryData, e.stopPagination = t.payload.stopPagination), e.stopPagination = t.payload.stopPagination, e.productListLoading = !1, e.filtersLoading = !1
                        }), e.addCase(R.rejected, e => {
                            e.productListLoading = !1, e.filtersLoading = !1
                        }), e.addCase(z.fulfilled, (e, t) => {
                            if (e.filtersLoading = !1, t.payload.error.isError) e.filtersError = !0, e.filters = {
                                filters: []
                            };
                            else {
                                e.filtersError = !1, e.filters = { ...t.payload.filterData
                                };
                                let a = t.meta.arg ? .filterId != null ? String(t.meta.arg.filterId) : "",
                                    r = null != e.categoryId ? String(e.categoryId) : "";
                                if (!a || !r || a === r) {
                                    let a = (0, c.ie)(t.payload.filterData);
                                    0 === Object.keys(e.filterSelected).length && Object.keys(a).length > 0 && (e.filterSelected = a)
                                }
                                t.payload.filterData.filters && t.payload.filterData.filters.forEach(t => {
                                    e.filterMapping = { ...{
                                            lenskart_price_range: "lenskart Price Range"
                                        },
                                        ...e.filterMapping,
                                        [t.id]: t.name
                                    }
                                })
                            }
                        }), e.addCase(z.pending, e => {
                            e.filtersError = !1
                        }), e.addCase(z.rejected, e => {
                            e.filtersLoading = !1, e.filtersError = !0
                        }), e.addCase(O.fulfilled, (e, t) => {
                            e.categoryCarouselData = t.payload
                        }), e.addCase(b.fulfilled, (e, t) => {
                            for (let t = 0; t < e.productList.length; t++);
                        }), e.addCase(j.pending, (e, t) => {
                            t.meta.arg.offset || (e.productList = []), e.productListLoading = !0
                        }), e.addCase(j.fulfilled, (e, t) => {
                            if (t.payload.isError) {
                                e.productListLoading = !1, e.stopPagination = !0, e.productList = t.payload.result, e.clarityMetaData = {
                                    count: 0
                                };
                                return
                            }
                            t.meta.arg.offset ? e.productList = [...e.productList, ...t.payload.result] : e.productList = t.payload.result, e.clarityMetaData = (0, T.L5)(t.payload.meta, t.payload.total), e.stopPagination = t.payload.stopPagination || (0, T._D)(e.clarityMetaData), e.productListLoading = !1
                        }), e.addCase(j.rejected, e => {
                            e.productListLoading = !1
                        }), e.addCase(N.fulfilled, (e, t) => {
                            if (t.payload.error.isError) {
                                e.inlineFilter = {}, e.isInlineFilterError = !0, e.isInlineFilterLoading = !1;
                                return
                            }
                            e.inlineFilter = { ...e.inlineFilter,
                                [t.payload.data ? .index]: { ...t.payload.data
                                }
                            }, e.isInlineFilterError = !1, e.isInlineFilterLoading = !1
                        }), e.addCase(N.rejected, e => {
                            e.isInlineFilterError = !0, e.isInlineFilterLoading = !1, e.inlineFilter = {}
                        }), e.addCase(k.fulfilled, (e, t) => {
                            if (t.payload.error.isError) {
                                e.customerFrameSizeScreen.isLoading = !1, e.customerFrameSizeScreen.isError = !0, e.customerFrameSizeScreen.frameSizeData = t.payload.data;
                                return
                            }
                            e.customerFrameSizeScreen.isLoading = !1, e.customerFrameSizeScreen.isError = !1, e.customerFrameSizeScreen.frameSizeData = t.payload.data
                        }), e.addCase(k.rejected, e => {
                            e.customerFrameSizeScreen.isLoading = !1, e.customerFrameSizeScreen.isError = !0, e.customerFrameSizeScreen.frameSizeData = {}
                        })
                    }
                }),
                {
                    updateCategoryState: U,
                    updateProductList: x,
                    updateFilterData: H,
                    updateCategoryData: $,
                    updatePaginationBool: Y,
                    updateFiltersLoading: G,
                    updateProductListLoading: B,
                    updateDefaultParams: q,
                    setDittoEnabled: J,
                    updateSelectedFilter: Q,
                    updateMobileSizeFilter: Z,
                    deleteSelectedfilter: K,
                    resetFilterSelected: ee,
                    setInlinePendingFilters: et,
                    setAppliedFilters: ea,
                    setPendingFilters: er,
                    setPanelPendingFilters: ei,
                    fillFilterSelected: el,
                    setMapFilterKeyValue: eo,
                    updateClarityMetaData: en,
                    updateViewType: es,
                    setFilterValue: ed,
                    updateCategoryType: ec,
                    updateSelectedTabCatId: eu,
                    emptyProductList: ep,
                    updateParentCatId: ey,
                    updateInlineFilterLoading: eg,
                    updateInlineFilter: ef,
                    updateIsCyjWidgetLoading: em,
                    updateCyjData: eh,
                    frameSizeScreenLoading: eS,
                    incrementPdpOverlayDismissNonce: eI
                } = X.actions,
                eP = X.reducer
        },
        73334: (e, t, a) => {
            a.d(t, {
                A1: () => q,
                AC: () => h,
                CO: () => E,
                Cd: () => M,
                FA: () => v,
                FG: () => Z,
                Gf: () => z,
                H6: () => ei,
                HZ: () => N,
                J3: () => et,
                Nc: () => J,
                O2: () => H,
                OA: () => D,
                Px: () => F,
                Q9: () => eo,
                Qv: () => x,
                Tw: () => K,
                WW: () => S,
                XR: () => V,
                XX: () => ea,
                aG: () => P,
                cf: () => B,
                eJ: () => T,
                fJ: () => $,
                fc: () => A,
                h7: () => er,
                nI: () => W,
                oJ: () => Y,
                py: () => I,
                qD: () => ee,
                rT: () => el,
                tB: () => j,
                vO: () => U,
                v_: () => G,
                vi: () => O,
                xq: () => Q,
                xw: () => R
            });
            var r = a(28886),
                i = a(37795),
                l = a(48357),
                o = a(60671),
                n = a(42526),
                s = a(74007),
                d = a(64196),
                c = a(41009),
                u = a(33669),
                p = a(60702),
                y = a(49729),
                g = a(7644),
                f = a(85760),
                m = a(50368);
            let h = () => {
                    let e = (0, o.Ri)("isDitto");
                    return !0 === e || "true" === e
                },
                S = (e, t) => e ? .isLogin && ((0, m.OA)(e ? .userDetails ? .cygnus) || (0, m.OA)(t ? .cygnus)) || null,
                I = e => {
                    !e || (0, o.Ri)(r.oh) || (0, o.TV)(r.oh, e)
                };

            function P(e, t, a, r, l = {}) {
                return e ? .filters ? .forEach(e => {
                    let o = (0, i.eL)(e, a);
                    if (!o.length) {
                        let r = e ? .data ? .some(e => {
                            let t = a ? .[e.title];
                            return !!t && (e ? .options ? ? []).some(e => String(e ? .id) in t)
                        });
                        if (e.id === t || r) return;
                        (o = l ? .[e.id] ? ? []).length || (o = (0, i.eN)(e))
                    }
                    o.length && (r = (0, i.en)(r, e.id, o))
                }), r
            }

            function E(e, t, a, r) {
                let i = e[`${(t?a?.defaultFilterObj.label:r?.defaultFilter?.label)||"Frame Size"}`],
                    l = t ? a ? .defaultFilterObj ? .id : r ? .defaultFilter ? .id,
                    o = `${l??"frame_size_id"}`,
                    n = RegExp(`&?${o}=[^&]*`, "g"),
                    s = `${o}=`,
                    d = Object ? .keys(i) ? .filter(e => !0 === i[e]);
                return {
                    URL: s += d.join(","),
                    quickFilter: o,
                    regexRemoveFromApi: n,
                    keysWithTrueValue: d
                }
            }
            let F = (e, t, a, r) => {
                    I(r), (0, m.bI)({
                        isLogin: e ? .isLogin,
                        userCygnusId: S(e, t)
                    }) || (0, l.Lv)(a ? .subdirectoryPath)
                },
                w = Promise.resolve(),
                L = null;

            function D() {
                w = Promise.resolve()
            }

            function T() {
                L ? .()
            }

            function C(e) {
                w = w.then(e).catch(() => void 0)
            }

            function _(e, t) {
                return "string" == typeof t ? e.replace(t, void 0, {
                    shallow: !0
                }).then(() => void 0) : e.replace(t.href, t.as, {
                    shallow: !0
                }).then(() => void 0)
            }

            function R(e) {
                let t = e.viewType ? ? e.viewtype;
                if (t) return Array.isArray(t) ? t[0] : String(t)
            }

            function v(e) {
                if (!e) return;
                let t = R(e.query);
                if (t) return t;
                let a = e.asPath ? .split("?")[1] ? .split("#")[0];
                if (!a) return;
                let r = new URLSearchParams(a);
                return r.get("viewType") ? ? r.get("viewtype") ? ? void 0
            }

            function A({
                mounted: e,
                reduxViewType: t,
                defaultViewType: a,
                urlViewType: r,
                userChangedViewType: i
            }) {
                let l = !i && !!r && !!a && a !== y.rX.TILE_VIEW && t === y.rX.TILE_VIEW;
                return (0, y.aC)(e && !l ? t || a : a || t)
            }
            let b = new Set(["accessories", "contact lens", "reading eyeglasses", "searchdefault", "contact_lens_solution"]);

            function z({
                categoryType: e,
                isFrameSizeAvailable: t
            }) {
                return !(e && b.has(e.toLowerCase())) && !0 === t
            }

            function O(e) {
                return !!e.categoryType && z(e)
            }

            function N(e) {
                return {
                    categoryType: e ? .type,
                    isFrameSizeAvailable: e ? .isFrameSizeAvailable
                }
            }

            function k(e, t, a) {
                var l, n, s, d;
                let c, u, p, y, g, f, m, h, {
                        as: S
                    } = (n = e, s = t, d = a, c = d ? .clarityCategoryData ? .CollectionCategoryData ? .meta ? .isPersonalisedPlp && d ? .clarityCategoryData ? .CollectionCategoryData ? .meta ? .sizeInHeader, u = "faceScan" == (0, o.Ri)(r.AM) && (0, o.Ri)(r.O5), p = (0, i.Z_)(), y = p ? .campaign_face_shape, g = n.query.redisId, f = n.asPath.split(/[?#]/)[0], m = { ...p,
                        ...d ? .selectedTabData ? .categoryId && {
                            tab: d.selectedTabData.categoryId
                        },
                        viewType : s,
                        ...c && u && {
                            campaign_face_shape: [...Array.isArray(y) ? y.filter(e => e !== u) : [], u]
                        }
                    }, {
                        href: {
                            pathname: n.pathname,
                            query: { ...m,
                                ...void 0 !== g && {
                                    redisId: g
                                }
                            }
                        },
                        as: {
                            pathname: f,
                            query: m,
                            hash: window.location.hash || ""
                        }
                    }),
                    I = (l = S.query, h = new URLSearchParams, Object.entries(l ? ? {}).forEach(([e, t]) => {
                        if (null != t) {
                            if (Array.isArray(t)) return void t.forEach(t => h.append(e, String(t)));
                            h.set(e, String(t))
                        }
                    }), h.toString());
                return `${S.pathname||""}${I?`?${I}`:""}${S.hash||""}`
            }

            function V(e, t) {
                if (!e || e === y.rX.LIST_VIEW || e === y.rX.GRID_VIEW) return y.rX.TILE_VIEW;
                if (e === y.rX.SELFIE_VIEW) {
                    let e = z(t ? ? {});
                    return h() && e ? y.rX.SELFIE_VIEW : y.rX.TILE_VIEW
                }
                return e
            }

            function M() {
                return "desktop" === g.oh.MOBILE
            }

            function j(e) {
                return e && e !== y.rX.SELFIE_VIEW ? e : y.rX.TILE_VIEW
            }

            function W(e, t) {
                return M() ? j(e) : V(e, t)
            }

            function X(e) {
                let t = e.tab;
                if (t) return Array.isArray(t) ? t[0] : String(t)
            }

            function U(e, t) {
                let a = { ...e
                    },
                    r = t ? .viewType !== void 0,
                    i = t ? .viewType ? ? R(e);
                i && (a.viewType = String(M() ? j(i) : r ? i === y.rX.LIST_VIEW || i === y.rX.GRID_VIEW ? y.rX.TILE_VIEW : i : V(i, t ? .selfieContext)));
                let l = t ? .tabId ? ? X(e);
                return null != l && "" !== l && (a.tab = String(l)), a
            }

            function x(e, t) {
                L && L();
                let a = 0,
                    r = () => {
                        if (!t.userChangedViewTypeRef ? .current || !e.isReady) return;
                        let r = t.authoritativeViewTypeRef ? .current;
                        !r || H(e, r, t) || (a += 1) > 5 || C(async () => {
                            let a = t.authoritativeViewTypeRef ? .current;
                            t.userChangedViewTypeRef ? .current && a && e.isReady && (H(e, a, t) || await _(e, k(e, a, t)))
                        })
                    },
                    i = [],
                    l = o => {
                        let n = setTimeout(() => {
                            r();
                            let i = t.authoritativeViewTypeRef ? .current;
                            a < 5 && t.userChangedViewTypeRef ? .current && i && !H(e, i, t) && l(300)
                        }, o);
                        i.push(n)
                    },
                    o = () => r();
                e.events.on("routeChangeComplete", o), l(150);
                let n = setTimeout(() => {
                    L ? .()
                }, 2e3);
                L = () => {
                    e.events.off("routeChangeComplete", o), i.forEach(clearTimeout), clearTimeout(n), L = null
                }
            }

            function H(e, t, a) {
                let r = (0, i.Z_)(),
                    l = R(r),
                    o = a ? .selectedTabData ? .categoryId,
                    n = X(r),
                    s = !o || n === String(o);
                return l === t && s
            }

            function $(e, t, a) {
                return Y(e, t, a)
            }

            function Y(e, t, a) {
                return !!e.isReady && (a ? .authoritativeViewTypeRef ? .current ? ? t) === t && (!!H(e, t, a) || (C(async () => {
                    let r = a ? .authoritativeViewTypeRef ? .current ? ? t;
                    a ? .userChangedViewTypeRef ? .current && t !== r || !e.isReady || H(e, r, a) || await _(e, k(e, r, a))
                }), !0))
            }

            function G(e, t, a, r, i, l, o, s, d, u, p, f, m, h) {
                return S => {
                    if (s && s(S), S !== y.rX.SELFIE_VIEW) {
                        if (u && (u.current = !0), h && (h.current = S), D(), p) {
                            let t = {
                                selectedTabData: f,
                                clarityCategoryData: m,
                                authoritativeViewTypeRef: h,
                                userChangedViewTypeRef: u
                            };
                            e((0, c.updateViewType)(S)), d && d(!0), a(!1), Y(p, S, t), x(p, t)
                        } else e((0, c.updateViewType)(S)), d && d(!0), a(!1);
                        r(!1, S, o ? .deviceType === g.oh.DESKTOP)
                    }(0, n.MH)(t, i, l, S, o)
                }
            }

            function B(e, t, a, l, n, s, p, y, g, f, m, h, S, I, P) {
                return () => {
                    y((0, c.resetFilterSelected)());
                    let E = (0, i.ck)({
                        isClarityFlow: t,
                        tabFromRouter: (0, i.Z_)().tab,
                        selectedTabCategoryId: a ? .categoryId,
                        pageId: e,
                        isRecommendationFlow: h,
                        recommendationId: I
                    });
                    if (e || S) {
                        let e = {
                            filterId: E,
                            sessionId: l,
                            url: "",
                            search: n,
                            isAlgoliaSearch: s,
                            similarProductId: window.location.search.includes("similarProductId"),
                            isModelSearch: window.location.search.includes("isModelSearch"),
                            searchType: window.location.search.includes("searchType=custom"),
                            isNewFilter: p,
                            isVisualSearch: window.location.pathname.includes("visualsearch"),
                            imageLink: (0, o.Ri)(r.U1) || "",
                            isRecommendationFlow: h,
                            productId: I,
                            isClarityFlow: t
                        };
                        (0, u.ZY)(y, e)
                    }
                    let F = {
                        eventName: "clear_filter",
                        userStatus: g.isLogin,
                        userInfo: g,
                        category_id: f.id,
                        gridView: m,
                        pageInfo: f,
                        isClarityFlow: t,
                        view_type: f ? .pageType,
                        platform: f ? .deviceType,
                        category_type: P ? .type
                    };
                    (0, d.filterAndSortEvents)(F)
                }
            }

            function q(e, t, a, r, i) {
                return () => {
                    (0, n.OV)({
                        eventName: "cta_click",
                        ctaName: "Take New Selfie",
                        ctaFlowAndPageName: "view-type-overlay",
                        productCategory: t ? .type,
                        categoryId: a,
                        pageName: r ? "clarity-product-listing-page" : "product-listing-page",
                        parentCatId: i
                    }), localStorage.setItem("dittoCompare", e.asPath), e.push("/compare-looks")
                }
            }
            async function J(e, t, a, l, d, m, h, S, I, P, E, F, w, L, D, T, C, _, R, v, A, b) {
                v ? .id == "kids" && b(!1), s.A.removeItem("frameSizeBannerPlpData"), e((0, c.resetFilterSelected)()), t(v), (0, i.dY)(v.categoryId, {
                    viewType: R
                }), a(""), v ? .title && h ? .deviceType === g.oh.MOBILE && e((0, c.updateClarityMetaData)({ ...A,
                    title: v.title
                }));
                let z = (0, o.Ri)(r.Nv) ? ? "NA",
                    O = (0, o.Ri)(r.AM) ? ? "NA";
                if ((0, n.Ny)(l, d.isLogin, "view-item-list", m, h, "", "", "", "", v ? .title, !0, void 0, void 0, z, O), S) {
                    let t = {
                        filterId: `${v.categoryId}`,
                        sessionId: I,
                        url: E && "",
                        search: F,
                        isNewFilter: E,
                        isClarityFlow: !!A ? .type
                    };
                    (0, u.ZY)(e, t), e((0, c.updateInlineFilter)({}))
                }
                e((0, c.updateSelectedTabCatId)(v.categoryId)), e((0, p.c_)(v.categoryId)), e((0, c.updateDefaultParams)({
                    pageCount: 0,
                    pageSize: 15
                })), e((0, c.fetchFilters)({
                    id: v.categoryId,
                    sessionId: I,
                    defaultFilters: {
                        pageCount: 0,
                        pageSize: L.pageSize ? ? 15
                    },
                    otherParams: [],
                    search: F,
                    isAlgoliaSearch: P,
                    similarProductId: window.location.search.includes("similarProductId"),
                    isModelSearch: window.location.search.includes("isModelSearch"),
                    searchType: window.location.search.includes("searchType=custom"),
                    newFilterFlowEnabled: E,
                    isNewFilter: E,
                    isVisualSearch: window.location.pathname.includes("visualsearch"),
                    imageLink: (0, o.Ri)(r.U1) || "",
                    clarityFlowParams: {
                        isClarityFlow: !0,
                        totalCount: A ? .count,
                        customerFrameSize: (0, o.Ri)(r.p0),
                        frameSizeSource: (0, o.Ri)(r.AM),
                        isCelebPlp: R === y.rX.CELEB_VIEW,
                        pincode: (0, f.NZ)(),
                        sizeInHeader: D ? .CollectionCategoryData ? .meta ? .sizeInHeader,
                        skipSize: !!T ? .query ? .skipSize,
                        topPid: T ? .query ? .topPid,
                        topPids: T ? .query ? .topPids,
                        tpClassification: T ? .query ? .tpClassification
                    }
                })), C(), _.current = v;
                let N = T.asPath.split("?"),
                    k = !!T ? .query ? .isExpanded,
                    V = !!T ? .query ? .sliderRail,
                    M = D ? .CollectionCategoryData ? .meta ? .isPersonalisedPlp && D ? .CollectionCategoryData ? .meta ? .sizeInHeader,
                    j = "faceScan" == (0, o.Ri)(r.AM) && (0, o.Ri)(r.O5),
                    W = (0, i.yg)({
                        tabCategoryId: v.categoryId,
                        viewType: R,
                        existingQuery: (0, i.Z_)(),
                        isStoryWidget: k,
                        isExpanded: T ? .query ? .isExpanded,
                        isSliderRail: V,
                        sliderRail: T ? .query ? .sliderRail,
                        includeSearch: T.asPath.includes("search=true"),
                        isPersonalisedPlp: M,
                        faceShape: j
                    });
                T.replace({
                    pathname: N[0],
                    query: W
                }, void 0, {
                    shallow: !0
                }), (0, n.OV)({
                    eventName: "tab_clicks",
                    tabName: v ? .title,
                    productCategory: A ? .type,
                    categoryId: v ? .categoryId,
                    pageName: "clarity-product-listing-page",
                    userInfo: d,
                    pageInfo: h,
                    viewType: R
                }), Z()
            }
            let Q = (e, t) => {
                    try {
                        let a = [];
                        return e ? t ? .forEach(e => {
                            e ? .dataType === "TYPE_PLP_NO_FIT" ? a.push(e ? .data ? .imageUrl) : e ? .dataType === "TYPE_PRODUCT_CLARITY" && e ? .data ? .imageUrls && e ? .data ? .imageUrls ? .length > 0 && a.push(e ? .data ? .imageUrls ? .[0])
                        }) : t ? .forEach(e => {
                            e ? .productImage && e ? .productImage ? .url && a.push(e ? .productImage ? .url)
                        }), a
                    } catch (e) {
                        return []
                    }
                },
                Z = () => {
                    globalThis ? .window ? .scrollY > window.innerWidth / 1.5 - 16 && window.scrollTo(0, window.innerWidth / 1.5 - 16)
                };

            function K(e) {
                try {
                    return decodeURIComponent(e)
                } catch {
                    return e
                }
            }

            function ee(e) {
                let t = "",
                    a = {};
                for (let r in e)
                    if (e.hasOwnProperty(r)) {
                        let i = Object.entries(e[r]).filter(([e, t]) => t).map(([e, t]) => e);
                        a[r] = i, i.length > 0 && (t += `${encodeURIComponent(r)}=${i.map(e=>encodeURIComponent(e)).join(",")}&`)
                    }
                return [t.slice(0, -1), a]
            }
            let et = e => {
                    if (!M() && e === y.rX.SELFIE_VIEW && (0, o.Ri)("isDitto")) return {
                        index: 3,
                        title: "Selfie View"
                    };
                    switch (e) {
                        case y.rX.GRID_VIEW:
                            return {
                                index: 2,
                                title: "Grid View"
                            };
                        case y.rX.LIST_VIEW:
                            return {
                                index: 1,
                                title: "List View"
                            };
                        case y.rX.TILE_VIEW:
                        default:
                            return {
                                index: 0,
                                title: "Tile View"
                            }
                    }
                },
                ea = ({
                    eventName: e,
                    categoryId: t,
                    productCategory: a,
                    productBrand: r,
                    viewType: i,
                    parentCatId: l,
                    usedFrameSize: o
                }) => {
                    (0, n.OV)({
                        eventName: e ? ? "similar_products_bottomsheet_viewed",
                        pageName: "clarity-plp-page",
                        categoryId: t,
                        parentCatId: l,
                        viewType: i,
                        productCategory: a,
                        productBrand: r,
                        usedFrameSize: o
                    })
                },
                er = e => {
                    for (let t of e)
                        if (t ? .key === "sort") return t ? .value[0]
                };

            function ei(e) {
                return e ? e.split("&").map(e => {
                    let [t, a = ""] = e.split("=");
                    return `${K(t)}=${a.split(",").map(e=>K(e)).join(",")}`
                }).join("&") : e ? ? ""
            }

            function el(e) {
                let t = {};
                if (e) {
                    let a = e.split("&");
                    a ? .forEach(e => {
                        let [a, r] = e.split("=");
                        a && r && (t[K(a)] = r.split(",").map(e => K(e)).join(","))
                    })
                }
                return t
            }
            let eo = e => {
                let {
                    bannerTitle: t,
                    bannerDescription: a,
                    index: r,
                    clarityCategoryData: i,
                    categoryId: l,
                    userInfo: o,
                    pageInfo: d,
                    router: c,
                    viewType: u,
                    frameSizeSource: p,
                    parentCatId: y,
                    isFindMyFit: f,
                    customerFrameSize: m,
                    localFrameSizeData: h,
                    pageType: S,
                    sizeInHeader: I
                } = e;
                f ? (0, n.OV)({
                    eventName: "cta_click",
                    tabName: "",
                    productCategory: i ? .ClarityCategoryData ? .type,
                    categoryId: `${l}`,
                    ctaFlowAndPageName: S === g.P2.PLP ? "clarity-product-listing-page" : "pdp",
                    ctaName: "Scan Face",
                    funnelStartPoint: t,
                    pageName: S === g.P2.PLP ? "plp" : "pdp",
                    userInfo: o,
                    pageInfo: d,
                    clarityCategoryData: i,
                    router: c,
                    viewType: u
                }) : (0, n.OV)({
                    eventName: "banner_click",
                    funnelStartPoint: p,
                    tabName: a,
                    usedFrameSize: t,
                    index: r ? .toString(),
                    pageInfo: d,
                    categoryId: l,
                    parentCatId: y,
                    viewType: u
                });
                let P = c.asPath;
                if (s.A.setItem("memoUrl", P), s.A.getItem("eyeSunOrderExist")) {
                    let e = `/frame-size?existingFrameSize=true&origin=${S}&id=${d?.id}&oldScan=true`;
                    I && (e += `&sizeInHeader=${I}`), c.push(e)
                } else if (m && h) e.setFrameSizeBottomSheet(!0);
                else {
                    let e = "/frame-size?oldScan=true";
                    I && (e += `&sizeInHeader=${I}`), c.push(e)
                }
            }
        },
        84207: (e, t, a) => {
            a.d(t, {
                C1: () => o,
                G3: () => d,
                LT: () => s,
                OO: () => n,
                VF: () => l,
                ly: () => i,
                qO: () => r
            });
            let r = 49,
                i = 50,
                l = 99,
                o = new Set(["redisId", "q", "search", "similarProductId", "isModelSearch", "searchType", "viewType", "tab", "pageSize", "sort", "cat", "type", "ig"]),
                n = new Set([...Array.from(o), "pageCount", "gan_data", "dir", "isExpanded", "sliderRail", "skipSize", "topPid", "topPids", "tpClassification", "tabCount", "campaignType", "rank", "ts"]),
                s = [{
                    key: "Best Sellers",
                    value: "best_sellers"
                }, {
                    key: "Price: Low to High",
                    value: "low_price"
                }, {
                    key: "Price: High to Low",
                    value: "high_price"
                }, {
                    key: "New",
                    value: "created"
                }, {
                    key: "Biggest Saving",
                    value: "saving"
                }, {
                    key: "Most viewed",
                    value: "popular"
                }],
                d = {
                    pageCount: 0,
                    pageSize: 15
                }
        }
    }
]);