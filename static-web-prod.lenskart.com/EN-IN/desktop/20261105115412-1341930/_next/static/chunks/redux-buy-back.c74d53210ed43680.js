"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [38164, 80556], {
        2824: (e, a, t) => {
            t.r(a), t.d(a, {
                buyBackInfoSlice: () => L,
                default: () => z,
                fetchBBRequests: () => E,
                fetchImageLink: () => D,
                fetchNearbyStoresData: () => O,
                fetchQuestions: () => w,
                getSuccessDataById: () => b,
                homeServiceability: () => _,
                postImage: () => B,
                postQuestionAnswer: () => A,
                resetBuyBackState: () => T,
                updateBBRequestData: () => f,
                updateBBRequestLoading: () => k,
                updateBuyBackDataState: () => H,
                updateImageSelectLoading: () => R,
                updateImageSelectedError: () => C,
                updateImageSelectedUrl: () => P,
                updateManageImageErrorState: () => G,
                updateNearByStores: () => U,
                updateNearbyStoresLoading: () => N,
                updateQuestionNumber: () => q,
                updateQuestions: () => v,
                updateRetryWithOtherFrameLoader: () => W,
                updateStepNumber: () => $,
                updateSubmitImageUrl: () => Q,
                updateSubmitQuestion: () => F,
                updateSuccessData: () => M,
                updateSuccessDataById: () => j,
                updateSuccessDataByIdApiError: () => Y
            });
            var r = t(23034),
                s = t(87301),
                i = t(13435),
                o = t(94452),
                n = t(23274),
                d = t(99255),
                u = t(75066),
                c = t(75303),
                p = t(18486),
                l = t(83348),
                m = t(60671),
                g = t(57191),
                y = t(41255),
                I = t(64196);
            let h = e => {
                let a = new Date(e),
                    t = ("0" + a.getDate()).slice(-2),
                    r = new Intl.DateTimeFormat("en-US", {
                        month: "short"
                    }).format(a),
                    s = a.getFullYear();
                return `${t} ${r} ${s}`
            };
            var S = t(85452);
            let E = (0, l.zD)("fetchBBRequests", async (e, a) => {
                    a.dispatch(k(!0));
                    let t = new p.Wn("https://api-gateway.juno.lenskart.com");
                    t.sessionToken = e.sessionId, t.setHeaders(m.NR), t.setMethod(y.X.GET);
                    try {
                        let {
                            data: r,
                            error: i
                        } = await (0, s.getBuyBackRequests)(t);
                        if (i.isError) return a.dispatch(w({
                            sessionId: e.sessionId
                        })), a.dispatch($(1)), a.dispatch(k(!1)), {
                            data: r,
                            error: i
                        };
                        if (r.result ? .length > 0) {
                            a.dispatch(f(r.result)), a.dispatch($(4)), a.dispatch(k(!1));
                            return
                        }
                        a.dispatch(w({
                            sessionId: e.sessionId
                        })), a.dispatch($(1)), a.dispatch(k(!1))
                    } catch (e) {
                        return a.dispatch(k(!1)), {
                            error: {
                                isError: !0,
                                status: 404,
                                message: "ERROR_404"
                            }
                        }
                    }
                }),
                A = (0, l.zD)("postQuestionAnswer", async (e, a) => {
                    a.dispatch(F({
                        isLoading: !0,
                        success: !1
                    }));
                    try {
                        let t = new p.Wn("https://api-gateway.juno.lenskart.com");
                        t.setMethod(y.X.POST), t.sessionToken = e.sessionId, t.setHeaders(m.NR);
                        let r = new p.Ae(e.body),
                            {
                                data: s,
                                error: o
                            } = await (0, i.postQuestionAnswer)(t, r);
                        if (!o.isError) {
                            a.dispatch(F({
                                isLoading: !1,
                                success: !0
                            })), a.dispatch(M({
                                date: h(s ? .result ? .createdAt),
                                imageOrientation: s ? .result ? .imageOrientation,
                                requestId: s ? .result ? .id,
                                imageUrl: s ? .result ? .imageUrl,
                                couponAmount: s ? .result ? .buyBackAmount ? .value ? s ? .result ? .buyBackAmount ? .value : s ? .result ? .buyBackAmountRange,
                                userMobileNumber: s ? .result ? .mobileNumber,
                                imageStatus: s ? .result ? .imageStatus
                            })), (0, m.TV)("reqId", s ? .result ? .id);
                            return
                        }
                        return a.dispatch(F({
                            isLoading: !1,
                            success: !1
                        })), {
                            result: s,
                            error: o
                        }
                    } catch (e) {
                        return a.dispatch(F({
                            isLoading: !1,
                            success: !1
                        })), {
                            error: {
                                isError: !0,
                                message: "ERROR_404",
                                status: 404
                            }
                        }
                    }
                }),
                b = (0, l.zD)("getSuccessDataById", async (e, a) => {
                    a.dispatch(j({
                        isLoading: !0,
                        success: !1
                    }));
                    try {
                        let t = new p.Wn("https://api-gateway.juno.lenskart.com");
                        t.setMethod(y.X.GET), t.sessionToken = e.sessionId, t.setHeaders(m.NR);
                        let {
                            data: r,
                            error: s
                        } = await (0, o.getSuccessDataById)(t, e.id);
                        if (!s.isError) {
                            a.dispatch(M({
                                date: h(r ? .result ? .createdAt),
                                imageOrientation: r ? .result ? .imageOrientation,
                                requestId: r ? .result ? .id,
                                imageUrl: r ? .result ? .imageUrl,
                                couponAmount: r ? .result ? .buyBackAmount ? .value ? r ? .result ? .buyBackAmount ? .value : r ? .result ? .buyBackAmountRange,
                                userMobileNumber: r ? .result ? .mobileNumber,
                                imageStatus: r ? .result ? .imageStatus
                            })), a.dispatch($(3)), a.dispatch(j({
                                isLoading: !1,
                                success: !0
                            })), a.dispatch(Y(!1));
                            return
                        }
                        return a.dispatch($(2)), a.dispatch(j({
                            isLoading: !1,
                            success: !1
                        })), a.dispatch(Y(!0)), {
                            result: r,
                            error: s
                        }
                    } catch (e) {
                        return a.dispatch($(2)), a.dispatch(j({
                            isLoading: !1,
                            success: !1
                        })), a.dispatch(Y(!0)), {
                            error: {
                                isError: !0,
                                message: "ERROR_404",
                                status: 404
                            }
                        }
                    }
                }),
                B = (0, l.zD)("postImage", async (e, a) => {
                    a.dispatch(Q({
                        isLoading: !0,
                        success: !1
                    }));
                    try {
                        let t = new p.Wn("https://api-gateway.juno.lenskart.com");
                        t.setMethod(y.X.POST), t.sessionToken = e.sessionId, t.setHeaders(m.NR);
                        let r = new p.Ae(e.body),
                            {
                                data: s,
                                error: i
                            } = await (0, n.postImage)(t, r, e.id);
                        if (!i.isError) {
                            a.dispatch(M({
                                date: h(s ? .result ? .createdAt),
                                imageOrientation: s ? .result ? .imageOrientation,
                                requestId: s ? .result ? .id,
                                imageUrl: s ? .result ? .imageUrl,
                                couponAmount: s ? .result ? .buyBackAmount ? .value ? s ? .result ? .buyBackAmount ? .value : s ? .result ? .buyBackAmountRange,
                                userMobileNumber: s ? .result ? .mobileNumber,
                                imageStatus: s ? .result ? .imageStatus
                            })), a.dispatch(Q({
                                isLoading: !1,
                                success: !0
                            }));
                            return
                        }
                        return a.dispatch($(2)), a.dispatch(C(!0)), a.dispatch(Q({
                            isLoading: !1,
                            success: !1
                        })), {
                            result: s,
                            error: i
                        }
                    } catch (e) {
                        return a.dispatch($(2)), a.dispatch(C(!0)), a.dispatch(Q({
                            isLoading: !1,
                            success: !1
                        })), {
                            error: {
                                isError: !0,
                                message: "ERROR_404",
                                status: 404
                            }
                        }
                    }
                }),
                D = (0, l.zD)("fetchImageLink", async (e, a) => {
                    a.dispatch(R(!0));
                    let t = "https://api-gateway.juno.lenskart.com".replace("api-gateway", "api-gateway-in"),
                        r = new p.Wn("prod".toLowerCase() === "prod" ? t : "https://api-gateway.juno.lenskart.com");
                    r.sessionToken = e.sessionId, r.setHeaders(m.NR);
                    let s = (0, g.dataURItoBlob)(e.file);
                    try {
                        let {
                            data: t,
                            error: i
                        } = await (0, d.frameDetection)(r, s);
                        i.isError && ((0, I.errorBBEvent)(i.message, e.platform ? ? ""), a.dispatch(R(!1)), a.dispatch(C(!0)), a.dispatch(P({
                            selectedImageUrl: void 0,
                            isSelectPhoto: !1,
                            isLoading: !1,
                            imageOrientation: ""
                        })), a.dispatch($(2)), a.dispatch(G(!0))), a.dispatch(P({
                            selectedImageUrl: t.result.imageUrl,
                            isSelectPhoto: !0,
                            isLoading: !1,
                            imageOrientation: t.result.image_orientation
                        })), a.dispatch(C(!1))
                    } catch (e) {
                        a.dispatch(P({
                            selectedImageUrl: void 0,
                            isSelectPhoto: !1,
                            isLoading: !1,
                            imageOrientation: ""
                        })), a.dispatch(R(!1)), a.dispatch(C(!0)), a.dispatch($(2)), a.dispatch(G(!0))
                    }
                }),
                O = (0, l.zD)("fetchNearbyStoresData", async (e, a) => {
                    a.dispatch(N(!0));
                    let {
                        lat: t,
                        lng: s,
                        radius: i,
                        sessionId: o
                    } = e, n = new p.Wn("https://area51.lenskart.io/api/v1");
                    n.sessionToken = o, n.setHeaders(m.NR);
                    try {
                        let {
                            data: e,
                            error: o
                        } = await (0, r.fetchNearbyStores)(n, {
                            lat: t,
                            lng: s,
                            radius: i
                        }, !0);
                        return e && !o ? .isError ? a.dispatch(U(e)) : a.dispatch(U([])), a.dispatch(N(!1)), {
                            data: e,
                            error: o
                        }
                    } catch (e) {
                        return a.dispatch(N(!1)), {
                            error: {
                                isError: !0,
                                status: 404,
                                message: "ERROR_404"
                            }
                        }
                    }
                }),
                w = (0, l.zD)("fetchQuestions", async (e, a) => {
                    a.dispatch(v({
                        questions: void 0,
                        isLoading: !0
                    }));
                    let t = new p.Wn("https://api-gateway.juno.lenskart.com");
                    t.sessionToken = e.sessionId, t.setHeaders(m.NR), t.setMethod(y.X.GET);
                    let {
                        data: r,
                        error: s
                    } = await (0, u.fetchQuestions)(t);
                    s.isError ? a.dispatch(v({
                        questions: void 0,
                        isLoading: !1
                    })) : a.dispatch(v({
                        questions: r ? .result,
                        isLoading: !1
                    }))
                }),
                _ = (0, l.zD)("homeServiceability", async (e, a) => {
                    let t = new p.Wn("https://api-gateway.juno.lenskart.com");
                    t.sessionToken = e.sessionId, t.setHeaders(m.NR), t.setMethod(y.X.GET);
                    let {
                        data: r,
                        error: s
                    } = await (0, c.homeServiceability)(t, e ? .lat, e ? .lng);
                    return (a.dispatch(H({
                        key: "htoLoader",
                        value: !1
                    })), s.isError) ? {
                        error: !0
                    } : r
                }),
                L = (0, l.Z0)({
                    name: "buyBackInfoSlice",
                    initialState: S.h8,
                    reducers: {
                        updateBBRequestLoading: (e, a) => {
                            e.requestsLoading = a.payload
                        },
                        updateBBRequestData: (e, a) => {
                            e.requests = a.payload, e.requestsError = !1
                        },
                        updateImageSelectedUrl: (e, a) => {
                            e.imageSelected.selectedImageUrl = a.payload.selectedImageUrl, e.imageSelected.isSelectPhoto = a.payload.isSelectPhoto, e.imageSelected.isLoading = a.payload.isLoading, e.imageSelected.imageOrientation = a.payload.imageOrientation
                        },
                        updateImageSelectLoading: (e, a) => {
                            e.imageSelected.isLoading = a.payload
                        },
                        updateImageSelectedError: (e, a) => {
                            e.imageSelectedError = a.payload
                        },
                        resetBuyBackState: e => {
                            e.imageSelected.selectedImageUrl = void 0, e.imageSelected.isSelectPhoto = !1, e.imageSelected.isLoading = !1, e.imageSelected.imageOrientation = "", e.imageSelectedError = !1, e.stepNumber = 0, e.nearbyStoresLoading = !1, e.nearByStores = [], e.requestsLoading = !1, e.requestsError = !1, e.requests = [], e.questionNumber = 1, e.questionType.questions = [], e.questionType.isLoading = !1, e.successData.couponAmount = "", e.retryWithOtherFrameLoader = !1, e.successData.imageUrl = "", e.successData.imageOrientation = "", e.successData.date = "", e.successData.requestId = "", e.successData.userMobileNumber = "", e.submitImageUrl.isLoading = !1, e.submitImageUrl.success = !1, e.getSuccessDataById.success = !1, e.getSuccessDataById.isLoading = !1, e.getSuccessDataByIdApiError = !1, e.locationHomeServiceable = !1
                        },
                        updateNearbyStoresLoading: (e, a) => {
                            e.imageSelectedError = a.payload
                        },
                        updateNearByStores: (e, a) => {
                            e.nearByStores = a.payload
                        },
                        updateQuestions: (e, a) => {
                            e.questionType.isLoading = a.payload.isLoading, e.questionType.questions = a.payload.questions
                        },
                        updateStepNumber: (e, a) => {
                            e.stepNumber = a.payload
                        },
                        updateQuestionNumber: (e, a) => {
                            e.questionNumber = a.payload
                        },
                        updateRetryWithOtherFrameLoader: (e, a) => {
                            e.retryWithOtherFrameLoader = a.payload
                        },
                        updateSuccessData: (e, a) => {
                            e.successData.date = a.payload.date, e.successData.imageOrientation = a.payload.imageOrientation, e.successData.imageUrl = a.payload.imageUrl, e.successData.requestId = a.payload.requestId, e.successData.userMobileNumber = a.payload.userMobileNumber, e.successData.couponAmount = a.payload.couponAmount, e.successData.imageStatus = a.payload.imageStatus
                        },
                        updateSubmitQuestion: (e, a) => {
                            e.submitQuestion.isLoading = a.payload.isLoading, e.submitQuestion.success = a.payload.success
                        },
                        updateSubmitImageUrl: (e, a) => {
                            e.submitImageUrl.isLoading = a.payload.isLoading, e.submitImageUrl.success = a.payload.success
                        },
                        updateSuccessDataById: (e, a) => {
                            e.getSuccessDataById.isLoading = a.payload.isLoading, e.getSuccessDataById.success = a.payload.success
                        },
                        updateSuccessDataByIdApiError: (e, a) => {
                            e.getSuccessDataByIdApiError = a.payload
                        },
                        updateManageImageErrorState: (e, a) => {
                            e.manageImageError = a.payload
                        },
                        updateBuyBackDataState: (e, a) => {
                            let {
                                key: t,
                                value: r
                            } = a.payload;
                            e[t] = r
                        }
                    },
                    extraReducers: e => {
                        e.addCase(_.fulfilled, (e, a) => {
                            a ? .payload ? .error || (e.locationHomeServiceable = !0)
                        })
                    }
                }),
                {
                    updateImageSelectedUrl: P,
                    updateImageSelectedError: C,
                    updateImageSelectLoading: R,
                    resetBuyBackState: T,
                    updateNearbyStoresLoading: N,
                    updateNearByStores: U,
                    updateBBRequestLoading: k,
                    updateBBRequestData: f,
                    updateQuestions: v,
                    updateStepNumber: $,
                    updateQuestionNumber: q,
                    updateRetryWithOtherFrameLoader: W,
                    updateSuccessData: M,
                    updateSubmitQuestion: F,
                    updateSubmitImageUrl: Q,
                    updateSuccessDataById: j,
                    updateSuccessDataByIdApiError: Y,
                    updateManageImageErrorState: G,
                    updateBuyBackDataState: H
                } = L.actions,
                z = L.reducer
        },
        9287: (e, a, t) => {
            Object.defineProperty(a, "__esModule", {
                value: !0
            });
            var r = t(87342),
                s = t(7413);
            t(55982), t(38654), t(99361), t(20719), t(12233), a.cygnusImage = async (e, a) => {
                let {
                    data: t,
                    error: i
                } = a ? await s.apiWrapper(`${r.APIConstants.CYGNUS}`, e, !1, a) : await s.apiWrapper(`${r.APIConstants.CYGNUS}`, e);
                return i.isError ? {
                    data: {},
                    error: i
                } : {
                    data: t,
                    error: i
                }
            }, a.cygnusOverlayImage = async (e, a, t) => {
                let {
                    data: i,
                    error: o
                } = await s.apiWrapper(`${r.APIConstants.OVERLAYED_IMAGE_FROM_CYGNUS}?product_id=${a}${t&&`&guest_id=${t}`||""}&view=json`, e);
                return o.isError ? {
                    data: {},
                    error: o
                } : {
                    data: i,
                    error: o
                }
            }, a.dittoAuth = async (e, a) => {
                let {
                    data: t,
                    error: i
                } = await s.apiWrapper(`${r.APIConstants.DITTO_AUTH}${e}`, a);
                return i.isError ? {
                    data: {},
                    error: i
                } : {
                    data: t,
                    error: i
                }
            }, a.dittoProfileDelete = async (e, a) => {
                let {
                    data: t,
                    error: i
                } = await s.apiWrapper(`${r.APIConstants.DITTO_PROFILE}${e}`, a);
                return i.isError ? {
                    data: {},
                    error: i
                } : {
                    data: t,
                    error: i
                }
            }, a.dittoProfileGet = async e => {
                let {
                    data: a,
                    error: t
                } = await s.apiWrapper(`${r.APIConstants.DITTO_PROFILE}`, e);
                return t.isError ? {
                    data: {},
                    error: t
                } : {
                    data: a,
                    error: t
                }
            }, a.dittoProfilePost = async (e, a) => {
                let {
                    data: t,
                    error: i
                } = await s.apiWrapper(`${r.APIConstants.DITTO_PROFILE}/${a}`, e, !1);
                return i.isError ? {
                    data: {},
                    error: i
                } : {
                    data: t,
                    error: i
                }
            }, a.frameSizeBucketing = async e => {
                let {
                    data: a,
                    error: t
                } = await s.apiWrapper(`${r.APIConstants.SIZE_BUCKETING_CONFIG}`, e);
                return t.isError ? {
                    data: {},
                    error: t
                } : {
                    data: a,
                    error: t
                }
            }, a.pastPurchaseFrameSize = async e => {
                let {
                    data: a,
                    error: t
                } = await s.apiWrapper(`${r.APIConstants.PAST_PURCHASE}?page-size=10&fetchOnlyFrameSizeApplicableOrders=true`, e);
                return t.isError ? {
                    data: {},
                    error: t
                } : {
                    data: a ? .result,
                    error: t
                }
            }, a.saveDittoName = async (e, a) => {
                let {
                    data: t,
                    error: i
                } = await s.apiWrapper(`${r.APIConstants.DITTO_PROFILE}`, e, !1, a);
                return i.isError ? {
                    data: {},
                    error: i
                } : {
                    data: t,
                    error: i
                }
            }, a.setDitto = async (e, a) => {
                let {
                    data: t,
                    error: i
                } = await s.apiWrapper(`${r.APIConstants.DITTO_PROFILE}${e}`, a);
                return i.isError ? {
                    data: {},
                    error: i
                } : {
                    data: t,
                    error: i
                }
            }, a.updateCustomerCygnus = async (e, a, t) => {
                let {
                    data: i,
                    error: o
                } = t ? await s.apiWrapper(`${r.APIConstants.UPDATE_CUSTOMER_CYGNUS}`, e) : await s.apiWrapper(`${r.APIConstants.UPDATE_CUSTOMER_CYGNUS}`, e, !1, a);
                return o.isError ? {
                    data: {},
                    error: o
                } : {
                    data: i,
                    error: o
                }
            }, a.updateUserFaceAnalysis = async (e, a) => {
                let {
                    data: t,
                    error: i
                } = await s.apiWrapper(`${r.APIConstants.FACE_ANALYSIS}`, e, !1, a);
                return i.isError ? {
                    data: {},
                    error: i
                } : {
                    data: t,
                    error: i
                }
            }
        },
        11268: (e, a, t) => {
            Object.defineProperty(a, "__esModule", {
                value: !0
            });
            var r = t(7413),
                s = t(87342);
            t(55982), t(38654), t(99361), t(20719), t(12233), a.deleteCygnusData = async e => {
                let {
                    data: a,
                    error: t
                } = await r.apiWrapper(`${s.APIConstants.DELETE_DITTO}`, e, !1);
                return t.isError ? {
                    data: {},
                    error: t
                } : {
                    data: a,
                    error: {
                        isError: !1,
                        message: ""
                    }
                }
            }, a.fetchCygnusData = async e => {
                let {
                    data: a,
                    error: t
                } = await r.apiWrapper(`${s.APIConstants.SAVED_DITTO}`, e, !1);
                return t.isError ? {
                    data: {},
                    error: t
                } : {
                    data: a,
                    error: {
                        isError: !1,
                        message: ""
                    }
                }
            }, a.sessionEncryption = async (e, a) => {
                let {
                    data: t,
                    error: i
                } = a ? await r.apiWrapper(`${s.APIConstants.SESSION_ENCRYPTION}`, e, !1, a) : await r.apiWrapper(`${s.APIConstants.SESSION_ENCRYPTION}`, e);
                return i.isError ? {
                    data: {},
                    error: i
                } : {
                    data: t,
                    error: {
                        isError: !1,
                        message: ""
                    }
                }
            }
        },
        13435: (e, a, t) => {
            Object.defineProperty(a, "__esModule", {
                value: !0
            });
            var r = t(7413),
                s = t(87342);
            t(55982), t(38654), t(99361), t(20719), t(12233), a.postQuestionAnswer = async (e, a) => {
                let {
                    data: t,
                    error: i
                } = await r.apiWrapper(`${s.APIConstants.BUY_BACK_QUESTIONS}/requests/new`, e, !1, a);
                return i.isError ? {
                    data: {},
                    error: i
                } : {
                    data: t,
                    error: {
                        isError: !1,
                        message: ""
                    }
                }
            }
        },
        23274: (e, a, t) => {
            Object.defineProperty(a, "__esModule", {
                value: !0
            });
            var r = t(7413),
                s = t(87342);
            t(55982), t(38654), t(99361), t(20719), t(12233), a.postImage = async (e, a, t) => {
                let {
                    data: i,
                    error: o
                } = await r.apiWrapper(`${s.APIConstants.BUY_BACK_QUESTIONS}/requests/${t}/image-details`, e, !1, a);
                return o.isError ? {
                    data: {},
                    error: o
                } : {
                    data: i,
                    error: {
                        isError: !1,
                        message: ""
                    }
                }
            }
        },
        53686: e => {
            e.exports = e => {
                let a = new Date(e);
                return `${("0"+a.getDate()).slice(-2)} ${new Intl.DateTimeFormat("en-US",{month:"short"}).format(a)} ${a.getFullYear()}`
            }
        },
        75066: (e, a, t) => {
            Object.defineProperty(a, "__esModule", {
                value: !0
            });
            var r = t(7413),
                s = t(87342);
            t(55982), t(38654), t(99361), t(20719), t(12233), a.fetchQuestions = async e => {
                let {
                    data: a,
                    error: t
                } = await r.apiWrapper(`${s.APIConstants.BUY_BACK_QUESTIONS}/questions`, e);
                return t.isError ? {
                    data: {},
                    error: t
                } : {
                    data: a,
                    error: t
                }
            }
        },
        75303: (e, a, t) => {
            Object.defineProperty(a, "__esModule", {
                value: !0
            });
            var r = t(7413),
                s = t(87342);
            t(55982), t(38654), t(99361), t(20719), t(12233), a.homeServiceability = async (e, a, t) => {
                let {
                    data: i,
                    error: o
                } = await r.apiWrapper(`/${s.APIConstants.HOME_SERVICEABILITY}/?location=${encodeURIComponent(`${a},${t}`)}`, e);
                return o.isError ? {
                    data: {},
                    error: o
                } : {
                    data: i,
                    error: o
                }
            }
        },
        87301: (e, a, t) => {
            Object.defineProperty(a, "__esModule", {
                value: !0
            });
            var r = t(87342),
                s = t(7413),
                i = t(53686);
            t(55982), t(38654), t(99361), t(20719), t(12233), a.getBuyBackRequests = async e => {
                let {
                    data: a,
                    error: t
                } = await s.apiWrapper(`${r.APIConstants.BUY_BACK_QUESTIONS}/requests`, e, !1);
                if (t.isError) return {
                    data: {},
                    error: t
                };
                let o, n = !1;
                return a ? .result ? .length > 0 && (n = !0, o = a.result.map(e => {
                    let a = {};
                    return a.imageLink = e ? .imageUrl, a.storeImageUrl = e ? .storeImageUrl, a.requestId = e ? .id, a.requestBy = e ? .source, a.tags = e ? .tags, a.isCompleted = e ? .isCompleted, a.date = i(e ? .createdAt), a.amount = e ? .buyBackAmount ? .value, a.currency = e ? .buyBackAmount ? .currencyCode, a.imageStatus = e ? .imageStatus, a.buyBackAmountRange = e ? .buyBackAmountRange, a
                })), {
                    data: {
                        isRequestData: n,
                        result: o
                    },
                    error: {
                        isError: !1,
                        message: ""
                    }
                }
            }
        },
        94452: (e, a, t) => {
            Object.defineProperty(a, "__esModule", {
                value: !0
            });
            var r = t(7413),
                s = t(87342);
            t(55982), t(38654), t(99361), t(20719), t(12233), a.getSuccessDataById = async (e, a) => {
                let {
                    data: t,
                    error: i
                } = await r.apiWrapper(`${s.APIConstants.BUY_BACK_QUESTIONS}/requests/${a}`, e, !1);
                return i.isError ? {
                    data: {},
                    error: i
                } : {
                    data: t,
                    error: {
                        isError: !1,
                        message: ""
                    }
                }
            }
        },
        99255: (e, a, t) => {
            Object.defineProperty(a, "__esModule", {
                value: !0
            });
            var r = t(7413),
                s = t(87342),
                i = t(85930);
            t(55982), t(38654), t(99361), t(20719), t(12233), a.frameDetection = async (e, a) => {
                let t = new FormData;
                t.append("file", a);
                let {
                    data: o,
                    error: n
                } = await r.apiWrapper(`${s.APIConstants.FRAME_DETECTION}`, e.setMethod(i.APIMethods.POST), !1, t, !0);
                return o ? .result ? .imageUrl ? {
                    data: o,
                    error: n
                } : {
                    data: {},
                    error: n
                }
            }
        }
    }
]);