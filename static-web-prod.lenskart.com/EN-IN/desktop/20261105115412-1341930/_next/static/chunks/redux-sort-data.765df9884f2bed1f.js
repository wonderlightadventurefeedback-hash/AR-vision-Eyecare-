"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [94661], {
        5073: (r, e, a) => {
            a(7413), a(87342);
            var t = a(80139);
            a(55982), a(38654), a(99361), a(20719), a(12233), e.F = t.getSort$1
        },
        27217: (r, e, a) => {
            a.r(e), a.d(e, {
                default: () => p,
                sortedListData: () => n,
                sortedListInfoSlice: () => l,
                updateSortError: () => u,
                updateSortLoading: () => g
            });
            var t = a(83348),
                s = a(96425),
                o = a(60671),
                i = a(41255),
                d = a(5073);
            let n = (0, t.zD)("sortedListData", async (r, e) => {
                    e.dispatch(g(!0));
                    let a = new s.Wn("https://api-gateway.juno.lenskart.com");
                    a.setHeaders(o.NR), a.setMethod(i.X.GET);
                    try {
                        let {
                            data: r,
                            error: t
                        } = await (0, d.F)(a);
                        if (!t.isError) return r ? .result ? .sortOptions ? ? [];
                        return e.rejectWithValue(t.message)
                    } catch (r) {
                        return e.rejectWithValue(r instanceof Error ? r.message : "Something went wrong")
                    }
                }),
                l = (0, t.Z0)({
                    name: "sortedListInfo",
                    initialState: {
                        isLoading: !1,
                        isError: !1,
                        errorMessage: "",
                        data: []
                    },
                    reducers: {
                        updateSortLoading: (r, e) => {
                            r.isLoading = e.payload
                        },
                        updateSortError: (r, e) => {
                            r.isError = e.payload.error, r.errorMessage = e.payload.errorMessage, r.isLoading = !1
                        }
                    },
                    extraReducers: r => {
                        r.addCase(n.fulfilled, (r, e) => {
                            r.data = Array.isArray(e.payload) ? e.payload : [], r.isLoading = !1, r.isError = !1, r.errorMessage = ""
                        }), r.addCase(n.rejected, (r, e) => {
                            r.isLoading = !1, r.isError = !0, r.errorMessage = e.payload ? ? "Something went wrong"
                        })
                    }
                }),
                {
                    updateSortLoading: g,
                    updateSortError: u
                } = l.actions,
                p = l.reducer
        },
        80139: (r, e, a) => {
            var t = a(7413),
                s = a(87342);
            let o = async r => {
                let {
                    data: e,
                    error: a
                } = await t.apiWrapper(`${s.APIConstants.SORT_DATA}`, r);
                return a.isError ? {
                    data: {},
                    error: a
                } : {
                    data: e,
                    error: {
                        isError: !1,
                        message: ""
                    }
                }
            };
            e.getSort = Object.freeze({
                __proto__: null,
                getSort: o
            }), e.getSort$1 = o
        }
    }
]);