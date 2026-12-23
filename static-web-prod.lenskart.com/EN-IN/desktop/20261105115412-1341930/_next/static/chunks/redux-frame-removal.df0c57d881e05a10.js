"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [52044, 91166], {
        3954: (e, r, a) => {
            Object.defineProperty(r, "__esModule", {
                value: !0
            });
            var s = a(7413),
                t = a(87342);
            a(55982), a(38654), a(99361), a(20719), a(12233), r.arFrameRemovalDownloadImage = async (e, r) => {
                let {
                    data: a,
                    error: o
                } = await s.apiWrapper(`${t.APIConstants.AR_FRAME_REMOVAL_DOWNLOAD_IMAGE+r} `, e, !1, !1, !1, !0);
                return o.isError ? {
                    data: {},
                    error: o
                } : {
                    data: a,
                    error: {
                        isError: !1,
                        message: ""
                    }
                }
            }
        },
        86577: (e, r, a) => {
            Object.defineProperty(r, "__esModule", {
                value: !0
            });
            var s = a(7413),
                t = a(87342);
            a(55982), a(38654), a(99361), a(20719), a(12233), r.arGlassDetection = async (e, r) => {
                let {
                    data: a,
                    error: o
                } = await s.apiWrapper(`${t.APIConstants.AR_GLASS_DETECTION}`, e, !1, r, !0);
                return o.isError ? {
                    data: {},
                    error: o
                } : {
                    data: a,
                    error: {
                        isError: !1,
                        message: ""
                    }
                }
            }
        },
        92753: (e, r, a) => {
            Object.defineProperty(r, "__esModule", {
                value: !0
            });
            var s = a(7413),
                t = a(87342);
            a(55982), a(38654), a(99361), a(20719), a(12233), r.arFrameRemoval = async (e, r, a) => {
                let {
                    data: o,
                    error: d
                } = await s.apiWrapper(`${t.APIConstants.AR_FRAME_REMOVAL}`, e, !1, r, !0, !1, a);
                return d.isError ? {
                    data: {},
                    error: d
                } : {
                    data: o,
                    error: {
                        isError: !1,
                        message: ""
                    }
                }
            }
        },
        95574: (e, r, a) => {
            a.r(r), a.d(r, {
                ResetFaceStraightQueue: () => h,
                default: () => w,
                fetchArFrameRemoval: () => g,
                fetchArFrameRemovalDownloadImage: () => p,
                fetchArGlassDetection: () => u,
                frameRemovalSlice: () => F,
                updateChatBotText: () => E,
                updateFaceMask: () => R,
                updateFaceStraightQueue: () => M,
                updateGlassDetectionCall: () => v,
                updateIsComeFromFrameSize: () => f,
                updateIsFaceMaskApplied: () => y,
                updateIsNoGlassesFound: () => A
            });
            var s = a(96425),
                t = a(83348),
                o = a(86577),
                d = a(92753),
                i = a(3954),
                n = a(85452),
                l = a(60671),
                m = a(41255),
                c = a(28886);
            let u = (0, t.zD)("fetchArGlassDetection", async e => {
                    let r = new s.Wn(`${c.Gg}/carina`);
                    r.sessionToken = e.sessionId, r.setHeaders(l.L), r.setMethod(m.X.POST);
                    try {
                        let {
                            data: a,
                            error: s
                        } = await (0, o.arGlassDetection)(r, e.formData);
                        return {
                            result: a,
                            error: s
                        }
                    } catch (e) {
                        return {
                            data: {},
                            error: {
                                errorMessage: "Error in AR Glass Detection",
                                isError: !0
                            }
                        }
                    }
                }),
                g = (0, t.zD)("fetchArFrameRemoval", async e => {
                    let r = new s.Wn(`${c.Gg}/carina`);
                    r.sessionToken = e.sessionId, r.setHeaders(l.L), r.setMethod(m.X.POST);
                    try {
                        let {
                            data: a,
                            error: s
                        } = await (0, d.arFrameRemoval)(r, e.formData, e.signal);
                        return {
                            result: a,
                            error: s
                        }
                    } catch (e) {
                        return {
                            data: {},
                            error: {
                                errorMessage: "Error in AR Frame Removal",
                                isError: !0
                            }
                        }
                    }
                }),
                p = (0, t.zD)("fetchArFrameRemovalDownloadImage", async (e, {
                    dispatch: r
                }) => {
                    let a = `?${e.guestId?"guest_id="+e.guestId:"customer-identifier="+e.sessionId}&image_type=face_mask`,
                        t = new s.Wn(`${c.Gg}/carina`);
                    t.sessionToken = e.sessionId, t.setHeaders(l.L), t.setMethod(m.X.GET);
                    try {
                        let {
                            data: e,
                            error: s
                        } = await (0, i.arFrameRemovalDownloadImage)(t, a);
                        return r(y(!0)), r(R(e)), r(f(!1)), {
                            result: e,
                            error: s
                        }
                    } catch (e) {
                        return r(f(!0)), {
                            data: {},
                            error: {
                                errorMessage: "Error in AR Frame Removal Download Image",
                                isError: !0
                            }
                        }
                    }
                }),
                F = (0, t.Z0)({
                    name: "frameRemoval",
                    initialState: n.v0,
                    reducers: {
                        updateChatBotText: (e, r) => {
                            e.chatBotText = r.payload
                        },
                        updateFaceMask: (e, r) => {
                            e.faceMask = r.payload
                        },
                        updateIsFaceMaskApplied: (e, r) => {
                            e.isFaceMaskApplied = r.payload
                        },
                        updateFaceStraightQueue: (e, r) => {
                            e.faceStraightQueue = r.payload
                        },
                        ResetFaceStraightQueue: (e, r) => {
                            e.faceStraightQueue = r.payload
                        },
                        updateIsNoGlassesFound: (e, r) => {
                            e.isNoGlassesFound = r.payload
                        },
                        updateIsComeFromFrameSize: (e, r) => {
                            e.isComeFromFrameSize = r.payload
                        },
                        updateGlassDetectionCall: (e, r) => {
                            e.glassDetectionCall = r.payload
                        }
                    },
                    extraReducers: e => {
                        e.addCase(u.fulfilled, (e, r) => {
                            let {
                                error: a,
                                result: s
                            } = r.payload;
                            a.isError ? (e.isError = !0, e.errorMessage = s ? .message || "Error in AR Glass Detection") : (e.eyewearType = s.eyewearType, e.isLoading = !1, e.isError = !1, e.errorMessage = "")
                        }).addCase(u.pending, e => {
                            e.isLoading = !0, e.isError = !1, e.errorMessage = "", e.eyewearType = null, e.glassDetectionCall = !0
                        }).addCase(u.rejected, (e, r) => {
                            e.eyewearType = null, e.isLoading = !1, e.isError = !0, e.errorMessage = r.error.message ? ? "Error in AR Glass Detection"
                        }).addCase(g.pending, e => {
                            e.isRemovedFrameLoading = !0, e.isError = !1, e.errorMessage = "", e.isFaceMaskGenerated = !1, e.isNoGlassesFound = !1
                        }).addCase(g.fulfilled, (e, r) => {
                            let {
                                error: a,
                                result: s
                            } = r.payload;
                            a.isError ? (e.isError = !0, e.errorMessage = s ? .message || "Error in AR Frame Removal") : (s ? .message !== "No eyeglass detected in the image." ? e.isFaceMaskGenerated = !0 : e.isNoGlassesFound = !0, e.frameRemoval = s, e.isError = !1, e.errorMessage = ""), e.isRemovedFrameLoading = !1
                        }).addCase(g.rejected, (e, r) => {
                            e.isRemovedFrameLoading = !1, e.isError = !0, e.errorMessage = r.error.message || "Failed to fetch AR Frame Removal data", e.chatBotText = "Seems like something went wrong."
                        }), e.addMatcher(e => e.type.endsWith("/rejected"), (e, r) => {
                            e.isLoading = !1, e.isError = !0, e.errorMessage = r.error.message || "Something went wrong!"
                        })
                    }
                }),
                {
                    updateChatBotText: E,
                    updateFaceMask: R,
                    updateIsFaceMaskApplied: y,
                    updateFaceStraightQueue: M,
                    ResetFaceStraightQueue: h,
                    updateIsNoGlassesFound: A,
                    updateIsComeFromFrameSize: f,
                    updateGlassDetectionCall: v
                } = F.actions,
                w = F.reducer
        }
    }
]);