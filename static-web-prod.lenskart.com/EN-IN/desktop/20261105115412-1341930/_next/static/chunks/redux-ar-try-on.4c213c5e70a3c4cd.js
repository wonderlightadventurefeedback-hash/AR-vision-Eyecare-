"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [11949], {
        1063: (e, r, a) => {
            Object.defineProperty(r, "__esModule", {
                value: !0
            });
            var t = a(87342),
                o = a(7413);
            a(55982), a(38654), a(99361), a(20719), a(12233), r.arCygnusBackgroundChangeUpload = async (e, r, a) => {
                let s = t.APIConstants.AR_CYGNUS_SHARE_UPLOAD;
                a && (s += `?guest_id=${a}`);
                let {
                    data: i,
                    error: d
                } = await o.apiWrapper(s, e, !1, r, !0);
                return d.isError ? {
                    data: {},
                    error: d
                } : {
                    data: i,
                    error: {
                        isError: !1,
                        message: ""
                    }
                }
            }, r.fetchArCygnusBackgroundChangeImage = async (e, r) => {
                let a = t.APIConstants.AR_CYGNUS_SHARE_BACKGROUND_IMAGES;
                r && (a += r);
                let {
                    data: s,
                    error: i
                } = await o.apiWrapper(a, e, !1, !1, !1, !0);
                return i.isError ? {
                    data: [],
                    error: i
                } : {
                    data: s,
                    error: {
                        isError: !1,
                        message: "",
                        status: 1
                    }
                }
            }
        },
        17836: (e, r, a) => {
            var t = a(7413),
                o = a(87342),
                s = a(52994);
            a(55982), a(38654), a(99361), a(20719), a(12233), r.K = async (e, r) => {
                let {
                    AR_BG_FILTER: a
                } = o.APIConstants, i = s.getMigratedStaticEndpoint({
                    isAppBackendDisabled: r,
                    url: a
                }), {
                    data: d,
                    error: n
                } = await t.apiWrapper(i, e);
                return n.isError ? {
                    data: {},
                    error: {
                        isError: !0,
                        message: n.message
                    }
                } : {
                    data: d,
                    error: {
                        isError: !1,
                        message: ""
                    }
                }
            }
        },
        25334: (e, r, a) => {
            a.d(r, {
                C: () => s,
                i: () => i
            });
            var t, o, s = ((t = {}).normal = "NORMAL", t.capture = "CAPTURE", t.displayCapturedImage = "DISPLAY_CAPTURED_IMAGE", t.whatLookingFor = "WHAT_LOOKING_FOR", t.frameRemoval = "FRAME_REMOVAL", t.compareGlasses = "COMPARE_GLASSES", t.createCygnus = "CREATE_CYGNUS", t.exitShareFlow = "EXIT_SHARE_FLOW", t),
                i = ((o = {}).PDP = "GalleryToAR", o.Home = "HomeToAR", o.TrialRoom = "TRIAL_ROOM", o.ARCampaign = "AR_CAMPAIGN", o.PLP = "PLPToAR", o)
        },
        52994: (e, r) => {
            Object.defineProperty(r, "__esModule", {
                value: !0
            }), r.getMigratedCollectionEndpoint = function({
                isAppBackendDisabled: e,
                url: r
            }) {
                return e ? r.replace(/(v1)(\/|$)/, "v1/cms$2") : r
            }, r.getMigratedStaticEndpoint = function({
                isAppBackendDisabled: e,
                url: r
            }) {
                if (!e) return r;
                let a = r.match(/^v1\/static\/(.+)$/);
                return a ? `v1/cms/static/${a[1]}` : r
            }
        },
        59494: (e, r, a) => {
            a.r(r), a.d(r, {
                arTryOnSlice: () => T,
                default: () => X,
                fetchArCategoryData: () => C,
                fetchArHomeRecommendation: () => A,
                fetchArTryOnData: () => y,
                fetchBackgroundFilterImages: () => P,
                fetchCygnusbackgroundPhoto: () => I,
                resetArTryOn: () => E,
                resetSharingBackgroundChangeImages: () => U,
                resetSharingImagesProductIdTimers: () => Y,
                updateArFlowTriggerPage: () => k,
                updateArIsRedoSizeOpen: () => _,
                updateArTryOnCurrentProductData: () => S,
                updateArTryOnLoading: () => R,
                updateArTryOnscreen: () => f,
                updateBgFilterSelection: () => B,
                updateCurrentImageWithOutFrame: () => N,
                updateDeletedProduct: () => z,
                updateFaceStraightSharingQueue: () => G,
                updateHomeARCategoryList: () => w,
                updateHomeARCategoryProductCategory: () => b,
                updateHomeARCategoryProductList: () => $,
                updateHomeARSelectedCategory: () => O,
                updateHomeARSelectedProduct: () => F,
                updateIsAssetWidthIndicatorImageShown: () => j,
                updatePlpArShowAerobarToast: () => M,
                updatePlpArTrialRoomCompareGlassesList: () => D,
                updatePlpArTrialRoomProductList: () => L,
                updatePlpArTrialRoomSelectedProduct: () => H,
                updateSharingBackgroundChangeImages: () => v,
                updateSharingImagesProductIdTimers: () => W,
                uploadCygnusbackgroundPhoto: () => h
            });
            var t = a(96425),
                o = a(83348),
                s = a(62932),
                i = a(78894),
                d = a(93482),
                n = a(1063),
                l = a(60671),
                u = a(41255),
                g = a(25334),
                c = a(17836),
                p = a(9401);
            let m = {
                    isRedoSizeOpen: !1,
                    isLoading: !0,
                    isError: !1,
                    errorMessage: "",
                    data: {
                        categoryType: "",
                        num_of_products: 0,
                        num_of_products_current_page: 0,
                        page_number: 0,
                        page_size: 0,
                        parentHashtagList: [],
                        product_list: [],
                        masterSizes: []
                    },
                    sizeFilterBuckets: {},
                    currentProductData: null,
                    screen: g.C ? .normal,
                    homeFlowData: null,
                    arHomeCategory: {
                        selectedCategory: null,
                        categoryList: null,
                        categoryProductList: null,
                        selectedProduct: null,
                        categoryInformation: null,
                        productCategory: "eyeglasses"
                    },
                    plpTrialRoom: {
                        productList: null,
                        selectedProduct: null,
                        aerobarImageList: null,
                        compareGlassesList: null,
                        showAerobarToast: !1,
                        deletedProduct: null
                    },
                    arFlowTriggerPage: null,
                    backgroundFilter: {
                        bgFilterImages: [],
                        selectedFilter: {
                            id: "no-filter",
                            iconUrl: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/xMAAv0B+unDFl4AAAAASUVORK5CYII=",
                            imageUrl: ""
                        }
                    },
                    faceStraightSharingQueue: !1,
                    currentImageWithOutFrame: null,
                    isAssetWidthIndicatorImageShown: !1,
                    sharingBackgroundChangeImages: [],
                    sharingImagesProductIdTimers: []
                },
                y = (0, o.zD)("fetchArTryOnData", async (e, r) => {
                    r.dispatch(R(!0));
                    let a = new t.Wn("https://api-gateway.juno.lenskart.com");
                    a.sessionToken = e.sessionId, a.setHeaders(l.NR), a.setMethod(u.X.GET);
                    let {
                        data: o,
                        error: s
                    } = await (0, i.arTryOn)(a, e.pid, e.customerFrameSize);
                    try {
                        if (!s.isError) return r.dispatch(R(!1)), o;
                        return r.dispatch(R(!1)), []
                    } catch (e) {
                        return e
                    }
                }),
                A = (0, o.zD)("fetchArHomeRecommendation", async (e, r) => {
                    r.dispatch(R(!0));
                    let {
                        sessionId: a
                    } = e, t = await (0, p.Xy)({
                        sessionId: a
                    });
                    t.sessionToken = e.sessionId, t.setMethod(u.X.GET);
                    try {
                        let {
                            data: e
                        } = await (0, p.Uy)(a), o = e ? .result ? .isJunoApiEnabled, {
                            data: s,
                            error: i
                        } = await (0, d.arHomeRecommendation)(t, o);
                        if (!i.isError) return r.dispatch(R(!1)), s;
                        return r.dispatch(R(!1)), []
                    } catch (e) {
                        return e
                    }
                }),
                C = (0, o.zD)("fetchArCategoryData", async ({
                    sessionId: e,
                    catIds: r,
                    customerFrameSize: a,
                    frameSizeSource: t,
                    frame_size_id: o,
                    limit: i = 30,
                    offset: d = 0
                }, n) => {
                    n.dispatch(R(!0));
                    let l = await (0, p.Xy)({
                            sessionId: e,
                            isPlpApi: !0,
                            method: u.X.GET
                        }),
                        {
                            data: g,
                            error: c
                        } = await (0, p.Uy)(e);
                    c ? .isError;
                    try {
                        let e = n.getState(),
                            u = e.userInfo ? .userDetails ? .id ? ? void 0,
                            {
                                data: c,
                                error: p
                            } = await (0, s.getCategoryClarity)({
                                api: l,
                                catIds: r,
                                limit: i,
                                offset: d,
                                customerFrameSize: a,
                                arEnabled: !0,
                                arNewFlowEnabled: !0,
                                frameSizeSource: t,
                                frame_size_id: o,
                                newFilterFlowEnabled: !0,
                                isAppBackendDisabled: g ? .result ? .isPlpApiEnabled,
                                scid: u
                            });
                        if (!p.isError) return {
                            result: c.result,
                            meta: c.meta
                        };
                        return {
                            result: [],
                            stopPagination: !1,
                            isError: p.isError
                        }
                    } catch (e) {
                        return e
                    }
                }),
                P = (0, o.zD)("fetchBackgroundFilterImages", async e => {
                    let {
                        sessionId: r
                    } = e, a = await (0, p.Xy)({
                        sessionId: r
                    });
                    try {
                        let {
                            data: e
                        } = await (0, p.Uy)(r), t = e ? .result ? .isJunoApiEnabled, {
                            data: o,
                            error: s
                        } = await (0, c.K)(a, t);
                        if (!s.isError) return o;
                        return []
                    } catch (e) {
                        return e
                    }
                }),
                h = (0, o.zD)("uploadCygnusbackgroundPhoto", async e => {
                    let r = "https://api-gateway.juno.lenskart.com".replace("api-gateway", "api-gateway-in"),
                        a = new t.Wn(r);
                    e ? .guest_id || (a.sessionToken = e.sessionId), a.setHeaders(l.NR), a.setMethod(u.X.POST);
                    try {
                        let {
                            data: r,
                            error: t
                        } = await (0, n.arCygnusBackgroundChangeUpload)(a, e.formData, e ? .guest_id);
                        return {
                            result: r,
                            error: t
                        }
                    } catch (e) {
                        return {
                            error: !0
                        }
                    }
                }),
                I = (0, o.zD)("fetchCygnusbackgroundPhoto", async (e, r) => {
                    let a = "https://api-gateway.juno.lenskart.com".replace("api-gateway", "api-gateway-in"),
                        o = new t.Wn(a);
                    e ? .guest_id || (o.sessionToken = e.sessionId), o.setHeaders(l.NR), o.setMethod(u.X.GET);
                    let s = `?product_id=${e.product_id}&style_tag=${e.style_tag}`;
                    e.guest_id && (s += `&guest_id=${e.guest_id}`);
                    try {
                        let {
                            data: e,
                            error: a
                        } = await (0, n.fetchArCygnusBackgroundChangeImage)(o, s);
                        return r.dispatch(v(e)), {
                            result: e,
                            error: a
                        }
                    } catch (e) {
                        return {
                            error: !0
                        }
                    }
                }),
                T = (0, o.Z0)({
                    name: "arTryOn",
                    initialState: m,
                    reducers: {
                        resetArTryOn: () => m,
                        updateArIsRedoSizeOpen: (e, r) => {
                            e.isRedoSizeOpen = r.payload
                        },
                        updateArTryOnLoading: (e, r) => {
                            e.isLoading = r.payload
                        },
                        updateArTryOnCurrentProductData: (e, r) => {
                            e.currentProductData = r.payload
                        },
                        updateArTryOnscreen: (e, r) => {
                            e.screen = r.payload
                        },
                        updateHomeARSelectedCategory: (e, r) => {
                            e.arHomeCategory.selectedCategory = r.payload
                        },
                        updateHomeARSelectedProduct: (e, r) => {
                            e.arHomeCategory.selectedProduct = r.payload
                        },
                        updateHomeARCategoryList: (e, r) => {
                            e.arHomeCategory.categoryList = r.payload
                        },
                        updateHomeARCategoryProductList: (e, r) => {
                            e.arHomeCategory.categoryProductList = r.payload
                        },
                        updateHomeARCategoryProductCategory: (e, r) => {
                            e.arHomeCategory.productCategory = r.payload
                        },
                        updatePlpArTrialRoomProductList: (e, r) => {
                            e.plpTrialRoom.productList = r.payload.productList, e.plpTrialRoom.aerobarImageList = r.payload.productImagelist
                        },
                        updateArFlowTriggerPage: (e, r) => {
                            e.arFlowTriggerPage = r.payload
                        },
                        updatePlpArTrialRoomSelectedProduct: (e, r) => {
                            e.plpTrialRoom.selectedProduct = r.payload
                        },
                        updatePlpArTrialRoomCompareGlassesList: (e, r) => {
                            e.plpTrialRoom.compareGlassesList = r.payload
                        },
                        updatePlpArShowAerobarToast: (e, r) => {
                            e.plpTrialRoom.showAerobarToast = r.payload
                        },
                        updateDeletedProduct: (e, r) => {
                            e.plpTrialRoom.deletedProduct = r.payload
                        },
                        updateBgFilterSelection: (e, r) => {
                            e.backgroundFilter.selectedFilter = r.payload
                        },
                        updateFaceStraightSharingQueue: (e, r) => {
                            e.faceStraightSharingQueue = r.payload
                        },
                        updateCurrentImageWithOutFrame: (e, r) => {
                            e.currentImageWithOutFrame = r.payload
                        },
                        updateSharingBackgroundChangeImages: (e, r) => {
                            e.sharingBackgroundChangeImages = [...e.sharingBackgroundChangeImages, r.payload]
                        },
                        resetSharingBackgroundChangeImages: e => {
                            e.sharingBackgroundChangeImages = []
                        },
                        updateSharingImagesProductIdTimers: (e, r) => {
                            let a = e.sharingImagesProductIdTimers.find(e => e ? .pid === r.payload.pid);
                            if (a) {
                                let t = e.sharingImagesProductIdTimers.filter(e => e.pid !== r.payload.pid),
                                    o = Number(a.timeSpent) + Number(r.payload.timeSpent);
                                e.sharingImagesProductIdTimers = [...t, { ...r.payload,
                                    timeSpent: o
                                }]
                            } else e.sharingImagesProductIdTimers = [...e.sharingImagesProductIdTimers, r.payload]
                        },
                        resetSharingImagesProductIdTimers: e => {
                            e.sharingImagesProductIdTimers = []
                        },
                        updateIsAssetWidthIndicatorImageShown: (e, r) => {
                            e.isAssetWidthIndicatorImageShown = r.payload
                        }
                    },
                    extraReducers: e => {
                        e.addCase(y.fulfilled, (e, r) => {
                            e.data = r.payload.result, e.isLoading = !1, e.isError = !1, e.errorMessage = "", Array.isArray(r.payload.result ? .masterSizes) && Array.isArray(r.payload.result ? .product_list) ? e.sizeFilterBuckets = r.payload.result.masterSizes.reduce((e, a) => (e[a] = r.payload.result.product_list.filter(e => e ? .tFrameSizeLabel === a), e), {}) : e.sizeFilterBuckets = {}
                        }), e.addCase(A.fulfilled, (e, r) => {
                            e.homeFlowData = r.payload.result, e.isLoading = !1, e.isError = !1, e.errorMessage = ""
                        }), e.addCase(C.fulfilled, (e, r) => {
                            e.arHomeCategory.categoryProductList = r ? .payload ? .result.filter(e => e ? .dataType === "TYPE_PRODUCT_CLARITY"), e.arHomeCategory.categoryInformation = r ? .payload ? .result.find(e => e ? .dataType === "TYPE_PLP_FIT" || e ? .dataType === "TYPE_AR_PLP_FIT"), e.arHomeCategory.selectedProduct = r ? .payload ? .result.find(e => e ? .dataType === "TYPE_PRODUCT_CLARITY") ? .data, e.currentProductData = r ? .payload ? .result.find(e => e ? .dataType === "TYPE_PRODUCT_CLARITY") ? .data, e.isLoading = !1, e.isError = !1, e.errorMessage = ""
                        }), e.addCase(C.pending, e => {
                            e.arHomeCategory.categoryProductList = null, e.arHomeCategory.categoryInformation = null, e.arHomeCategory.selectedProduct = null, e.isLoading = !0, e.isError = !1, e.errorMessage = ""
                        }), e.addCase(P.fulfilled, (e, r) => {
                            e.backgroundFilter.bgFilterImages = r.payload.result.backgrounds, e.isLoading = !1, e.isError = !1, e.errorMessage = ""
                        }), e.addCase(P.rejected, (e, r) => {
                            e.backgroundFilter.bgFilterImages = [], e.isLoading = !1, e.isError = !0, e.errorMessage = r.error.message ? ? "Error in Fetching Background Filter Images"
                        })
                    }
                }),
                {
                    resetArTryOn: E,
                    updateArIsRedoSizeOpen: _,
                    updateArTryOnLoading: R,
                    updateArTryOnCurrentProductData: S,
                    updateArTryOnscreen: f,
                    updateHomeARCategoryProductList: $,
                    updateHomeARCategoryList: w,
                    updateHomeARSelectedProduct: F,
                    updateHomeARSelectedCategory: O,
                    updateHomeARCategoryProductCategory: b,
                    updatePlpArTrialRoomProductList: L,
                    updateArFlowTriggerPage: k,
                    updatePlpArTrialRoomSelectedProduct: H,
                    updatePlpArTrialRoomCompareGlassesList: D,
                    updatePlpArShowAerobarToast: M,
                    updateDeletedProduct: z,
                    updateBgFilterSelection: B,
                    updateFaceStraightSharingQueue: G,
                    updateCurrentImageWithOutFrame: N,
                    updateSharingBackgroundChangeImages: v,
                    updateSharingImagesProductIdTimers: W,
                    resetSharingBackgroundChangeImages: U,
                    resetSharingImagesProductIdTimers: Y,
                    updateIsAssetWidthIndicatorImageShown: j
                } = T.actions,
                X = T.reducer
        },
        62932: (e, r, a) => {
            Object.defineProperty(r, "__esModule", {
                value: !0
            });
            var t = a(87342),
                o = a(7413);
            a(55982), a(38654), a(99361), a(20719), a(12233), r.getCategoryClarity = async ({
                api: e,
                catIds: r,
                limit: a,
                offset: s,
                lastItemFrameSize: i,
                fitWidgetCount: d,
                filterQuery: n,
                tier: l,
                customerFrameSize: u,
                frameSizeSource: g,
                isHeroSizeAvailable: c,
                inlineFiltersAdded: p,
                productsInCurrentBucket: m,
                isCelebPlp: y,
                pincode: A,
                arEnabled: C,
                arNewFlowEnabled: P,
                frame_size_id: h,
                newFilterFlowEnabled: I,
                sizeInHeader: T,
                skipSize: E,
                topPid: _,
                topPids: R,
                tpClassification: S,
                userCity: f,
                isAppBackendDisabled: $,
                isPersonalisationFlowEnabled: w,
                cid: F,
                isRecommendationImageCaptured: O,
                scid: b
            }) => {
                let L = A ? String(A).trim().replace(/\+$/, "") : "",
                    k = `personaId=web&limit=${a}&offset=${s}${i?`&lastItemFrameSize=${i}`:""}${d?`&fitWidgetCount=${d}`:""}${n||""}${l?`&tier=${l}`:""}${u?`&customer_frame_size=${u}`:""}${g?`&frameSizeSource=${g}`:""}${c?`&isHeroSizeAvailable=${c}`:""}${p?`&inlineFiltersAdded=${p}`:""}${m?`&productsInCurrentBucket=${m}`:""}&layout=5${y?"&clb=1":""}${L?`&pincode=${L}`:""}${f?`&city=${f}`:""}${C?`&arEnabled=${C}`:""}${P?`&arNewFlowEnabled=${P}`:""}${h?`&frame_size_id=${h}`:""}${I?`&newFilterFlowEnabled=${I}`:""}${T?`&sizeInHeader=${T}`:""}${E?`&skipSize=${E}`:""}${_?`&topPid=${_}`:""}${R?`&topPids=${R}`:""} ${S?`&tpClassification=${S}`:""}${w?"&isPersonalisationFlowEnabled=true":""}${w&&F?`&cid=${F}`:""}${b?`&scid=${b}`:""}${O?"&isRecommendationImageCaptured=true":""}`,
                    {
                        CATEGORY_AB: H,
                        CATEGORY_AB_MIGRATED: D
                    } = t.APIConstants,
                    {
                        data: M,
                        error: z
                    } = await o.apiWrapper(`${$?D:H}${r}?${k}`, e);
                return z.isError ? {
                    data: {},
                    error: z
                } : {
                    data: M,
                    error: {
                        isError: !1,
                        message: ""
                    }
                }
            }
        },
        78894: (e, r, a) => {
            Object.defineProperty(r, "__esModule", {
                value: !0
            });
            var t = a(7413),
                o = a(87342);
            a(55982), a(38654), a(99361), a(20719), a(12233), r.arTryOn = async (e, r, a) => {
                let {
                    data: s,
                    error: i
                } = await t.apiWrapper(`${o.APIConstants.AR_TRYON_COLOR_OPTIONS}/${r}?customer_frame_size=${a}&layout=1&isReading=true&isPdpV3=true`, e);
                return i.isError ? {
                    data: {},
                    error: {
                        isError: !1,
                        message: ""
                    }
                } : {
                    data: s,
                    error: {
                        isError: !1,
                        message: ""
                    }
                }
            }
        },
        93482: (e, r, a) => {
            Object.defineProperty(r, "__esModule", {
                value: !0
            });
            var t = a(7413),
                o = a(87342);
            a(55982), a(38654), a(99361), a(20719), a(12233), r.arHomeRecommendation = async (e, r) => {
                let {
                    AR_HOME_RECOMMENDATION: a,
                    AR_HOME_RECOMMENDATION_MIGRATED: s
                } = o.APIConstants, {
                    data: i,
                    error: d
                } = await t.apiWrapper(`${r?s:a}`, e);
                return d.isError ? {
                    data: {},
                    error: {
                        isError: !1,
                        message: ""
                    }
                } : {
                    data: i,
                    error: {
                        isError: !1,
                        message: ""
                    }
                }
            }
        }
    }
]);