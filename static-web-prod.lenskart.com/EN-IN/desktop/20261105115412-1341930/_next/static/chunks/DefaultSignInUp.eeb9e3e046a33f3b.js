"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [93903], {
        9292: (e, a, o) => {
            o.r(a), o.d(a, {
                default: () => i
            });
            var l = o(37876),
                t = o(14232),
                n = o(98854),
                s = o(18847),
                c = o.n(s),
                h = o(7644);
            let r = c()(() => Promise.all([o.e(1793), o.e(39923), o.e(54587), o.e(91755), o.e(48230), o.e(30896), o.e(82440), o.e(14558), o.e(73453), o.e(1774), o.e(28084), o.e(85452), o.e(33233), o.e(84225), o.e(30163), o.e(54392), o.e(95575), o.e(12789), o.e(90942), o.e(75621), o.e(9440), o.e(3164), o.e(34726), o.e(91156), o.e(94889), o.e(26980), o.e(70553), o.e(15228)]).then(o.bind(o, 52406)), {
                    loadableGenerated: {
                        webpack: () => [52406]
                    },
                    ssr: !0
                }),
                d = c()(() => o.e(94860).then(o.bind(o, 27802)), {
                    loadableGenerated: {
                        webpack: () => [27802]
                    },
                    ssr: !0
                }),
                i = t.memo(({
                    configData: e,
                    localeData: a,
                    showAlgoliaSearch: o,
                    toggleAuthModal: t,
                    authTabFlow: s,
                    showAuthModal: c,
                    noCartImage: i,
                    authStatus: g,
                    isLoginFlowEnabled: u,
                    closeIconShow: b,
                    backDropClose: w,
                    dragTopLine: p,
                    authDesignVariant: k = "legacy"
                }) => {
                    let D = (0, n.d4)(e => e.pageInfo.deviceType);
                    return (0, l.jsxs)(l.Fragment, {
                        children: [D === h.oh.MOBILE && (0, l.jsx)(d, {
                            configData: e,
                            localeData: a,
                            showAlgoliaSearch: o ? ? !1,
                            isLoginFlowEnabled: u,
                            closeIconShow: b,
                            backDropClose: w,
                            dragTopLine: p
                        }), D === h.oh.DESKTOP && (0, l.jsx)(r, {
                            localeData: a,
                            configData: e,
                            toggleAuthModal: t,
                            authTabFlow: s,
                            showAuthModal: c,
                            noCartImage: i,
                            authStatus: g,
                            closeIconShow: b,
                            authDesignVariant: k
                        })]
                    })
                })
        }
    }
]);