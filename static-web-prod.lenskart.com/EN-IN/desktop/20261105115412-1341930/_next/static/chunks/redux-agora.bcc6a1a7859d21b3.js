"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [10140], {
        4193: (e, a, t) => {
            Object.defineProperty(a, "__esModule", {
                value: !0
            });
            var r = t(7413),
                o = t(87342);
            t(55982), t(38654), t(99361), t(20719), t(12233), a.agoraVideoCred = async (e, a) => {
                let {
                    data: t,
                    error: n
                } = await r.apiWrapper(o.APIConstants.AGORA_VIDEO_CONNECT, e, !1, a);
                return n.isError ? {
                    data: {},
                    error: n
                } : {
                    data: t,
                    error: {
                        isError: !1,
                        message: ""
                    }
                }
            }
        },
        20911: (e, a, t) => {
            t.r(a), t.d(a, {
                default: () => _,
                disconnect: () => h,
                getChatToken: () => c,
                getVideoToken: () => p,
                setChannel: () => k,
                setLocalBAssistMounted: () => b,
                setLocalBAssistProps: () => w,
                setToken: () => y,
                setUsername: () => C,
                updateAssistanceConfigData: () => A,
                updateFeedbackOptions: () => G,
                updateFloaterVisibleStatus: () => T,
                updateOfferStrip: () => O,
                updateTokenLoading: () => f,
                videoDisconnect: () => g
            });
            var r = t(18486),
                o = t(83348),
                n = t(57060),
                s = t(4193),
                i = t(41255),
                d = t(60671),
                l = t(85452);
            let p = (0, o.zD)("getVideoToken", async (e, a) => {
                    a.dispatch(f(!0));
                    let t = new r.Wn("https://api-gateway.juno.lenskart.com");
                    t.sessionToken = e.sessionId, t.setHeaders(d.NR), t.setMethod(i.X.POST);
                    let o = new r.Ae({ ...e.body
                        }),
                        {
                            data: n,
                            error: l
                        } = await (0, s.agoraVideoCred)(t, o);
                    try {
                        if (!l.isError) return {
                            data: n,
                            type: e.type
                        };
                        return []
                    } catch (e) {
                        return e
                    }
                }),
                c = (0, o.zD)("getChatToken", async e => {
                    let a = new r.Wn("https://api-gateway.juno.lenskart.com");
                    a.sessionToken = e.sessionId, a.setHeaders(d.NR), a.setMethod(i.X.POST);
                    let t = new r.Ae({ ...e.body
                        }),
                        {
                            data: o,
                            error: s
                        } = await (0, n.agoraChatCred)(a, t);
                    try {
                        if (!s.isError) return {
                            data: o,
                            type: e.type
                        };
                        return {
                            error: !0
                        }
                    } catch (e) {
                        return {
                            error: !0
                        }
                    }
                }),
                u = (0, o.Z0)({
                    name: "agora",
                    initialState: l.m9,
                    reducers: {
                        setToken: (e, a) => {
                            e.token = a.payload
                        },
                        setChannel: (e, a) => {
                            e.channel = a.payload
                        },
                        setUsername: (e, a) => {
                            e.username = a.payload
                        },
                        disconnect: e => {
                            e.isConnected = !1, e.channel = null, e.token = null, e.username = null
                        },
                        videoDisconnect: e => {
                            e.tokenGeneration = l.m9.tokenGeneration
                        },
                        updateTokenLoading: (e, a) => {
                            e.tokenGeneration.isLoading = a.payload
                        },
                        updateFloaterVisibleStatus: (e, a) => {
                            e.isFloaterVisible = a.payload
                        },
                        updateAssistanceConfigData: (e, a) => {
                            e.assistanceConfigData = a.payload
                        },
                        updateOfferStrip: (e, a) => {
                            e.isOfferStrip = a.payload
                        },
                        updateFeedbackOptions: (e, a) => {
                            e.feedbackOptions = a.payload
                        },
                        setLocalBAssistMounted: (e, a) => {
                            e.isLocalBAssistMounted = a.payload
                        },
                        setLocalBAssistProps: (e, a) => {
                            e.localBAssistProps = a.payload
                        }
                    },
                    extraReducers: e => {
                        e.addCase(p.fulfilled, (e, a) => {
                            e.isConnected = !0, e.tokenGeneration.data = a.payload.data.result, e.tokenGeneration.type = a.payload.type, e.tokenGeneration.isLoading = !1
                        }), e.addCase(c.fulfilled, (e, a) => {
                            a.payload ? .error ? e.chatTokenGeneration.error = a.payload.error : (e.isConnected = !0, e.chatTokenGeneration.data = a.payload.data.result, e.chatTokenGeneration.type = a.payload.type, e.tokenGeneration.isLoading = !1, e.chatTokenGeneration.error = !1)
                        })
                    }
                }),
                {
                    setToken: y,
                    setChannel: k,
                    setUsername: C,
                    disconnect: h,
                    updateTokenLoading: f,
                    videoDisconnect: g,
                    updateFloaterVisibleStatus: T,
                    updateAssistanceConfigData: A,
                    updateOfferStrip: O,
                    updateFeedbackOptions: G,
                    setLocalBAssistMounted: b,
                    setLocalBAssistProps: w
                } = u.actions,
                _ = u.reducer
        },
        57060: (e, a, t) => {
            Object.defineProperty(a, "__esModule", {
                value: !0
            });
            var r = t(7413),
                o = t(87342);
            t(55982), t(38654), t(99361), t(20719), t(12233), a.agoraChatCred = async (e, a) => {
                let {
                    data: t,
                    error: n
                } = await r.apiWrapper(o.APIConstants.AGORA_CHAT_CONNECT, e, !1, a);
                return n.isError ? {
                    data: {},
                    error: n
                } : {
                    data: t,
                    error: {
                        isError: !1,
                        message: ""
                    }
                }
            }
        }
    }
]);