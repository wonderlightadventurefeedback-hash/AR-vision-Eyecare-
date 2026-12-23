"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [45635], {
        61907: (e, r, i) => {
            i.r(r), i.d(r, {
                default: () => t,
                viewPrescriptionReorder: () => p
            });
            var a = i(83348),
                o = i(85452);
            let n = (0, a.Z0)({
                    name: "homeReorder",
                    initialState: o.L6,
                    reducers: {
                        viewPrescriptionReorder: (e, r) => {
                            e.viewPrescriptionOpen = r.payload.open, e.viewPrescriptionInfo = r.payload.info ? ? o.L6.viewPrescriptionInfo, e.purchaseDate = r.payload.purchaseDate
                        }
                    }
                }),
                {
                    viewPrescriptionReorder: p
                } = n.actions,
                t = n.reducer
        }
    }
]);