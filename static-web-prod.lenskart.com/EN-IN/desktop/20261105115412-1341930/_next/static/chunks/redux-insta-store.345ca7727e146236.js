"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [49949], {
        2804: (e, r, a) => {
            Object.defineProperty(r, "__esModule", {
                value: !0
            });
            var t = a(7413),
                s = a(87342);
            a(55982), a(38654), a(99361), a(20719), a(12233), r.fetchInstagramStore = async (e, r) => {
                let {
                    data: a,
                    error: o
                } = await t.apiWrapper(`${s.APIConstants.INSTAGRAM_STORE}${r?"?mediaId="+r:""}`, e);
                return o.isError ? {
                    data: {},
                    error: {
                        isError: !0,
                        message: o.message
                    }
                } : {
                    data: a,
                    error: {
                        isError: !1,
                        message: ""
                    }
                }
            }
        },
        3129: (e, r, a) => {
            var t = a(2804);
            a(7413), a(55982), a(87342), a(38654), a(99361), a(20719), a(12233), r.a = t.fetchInstagramStore
        },
        70705: (e, r, a) => {
            a.r(r), a.d(r, {
                fetchInstaStore: () => l,
                instaStoreInfo: () => u
            });
            var t = a(60671),
                s = a(41255),
                o = a(96425),
                n = a(83348),
                i = a(3129),
                d = a(74007);
            let l = (0, n.zD)("fetchInstaStore", async ({
                    sessionId: e,
                    mediaId: r
                }) => {
                    let a = new o.Wn("https://api-gateway.juno.lenskart.com");
                    a.sessionToken = e, a.setHeaders(t.NR), a.setMethod(s.X.GET);
                    let {
                        data: n,
                        error: l
                    } = await (0, i.a)(a, r);
                    return d.A.setItem("instagram-videos", n.result), r && d.A.setItem("video-obj", n.result[0]), {
                        data: n,
                        error: l
                    }
                }),
                u = (0, n.Z0)({
                    name: "instaStore",
                    initialState: {
                        data: [],
                        isLoading: !1,
                        isError: !1,
                        errorMessage: ""
                    },
                    reducers: {},
                    extraReducers: e => {
                        e.addCase(l.fulfilled, (e, r) => {
                            e.data = r.payload ? .data ? .result, e.isLoading = !1, e.isError = !1, e.errorMessage = ""
                        })
                    }
                }).reducer
        }
    }
]);