(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [93332], {
        16760: (e, a, t) => {
            (window.__NEXT_P = window.__NEXT_P || []).push(["/", function() {
                return t(66935)
            }])
        },
        62347: (e, a, t) => {
            "use strict";
            t.d(a, {
                J_: () => o,
                Q7: () => s,
                kx: () => _
            });
            let s = "clickToPayEmail",
                o = "clickToPayEnabledManually";
            var r, _ = ((r = {}).MANUAL_CARD = "click_to_pay_manual_card", r.SAVED_CARD = "click_to_pay_saved_card_", r)
        },
        66935: (e, a, t) => {
            "use strict";
            t.r(a), t.d(a, {
                __N_SSP: () => p,
                default: () => w
            });
            var s = t(37876),
                o = t(14232),
                r = t(98854),
                _ = t(89099),
                n = t(18847),
                d = t.n(n),
                i = t(48357),
                l = t(62347),
                u = t(7644),
                c = t(60702),
                E = t(60671),
                f = t(5447),
                h = t(17099);
            let m = d()(() => Promise.all([t.e(54587), t.e(91755), t.e(48230), t.e(30026), t.e(30896), t.e(97227), t.e(85452), t.e(33025), t.e(21474), t.e(84225), t.e(87664), t.e(74539), t.e(69274), t.e(80922), t.e(47401), t.e(43038)]).then(t.bind(t, 80649)), {
                loadableGenerated: {
                    webpack: () => [80649]
                },
                ssr: !0
            });
            var p = !0;
            let w = o.memo(({
                data: e,
                designSys: a,
                device: t,
                desktopHomeV2Config: n,
                navDropdownConfig: d
            }) => {
                let p = (0, r.wA)(),
                    {
                        c2p: w
                    } = (0, _.useRouter)().query;
                return ((0, o.useEffect)(() => {
                    (0, h.d)(() => {
                        (0, f.j0)(["homeWidgets", "browse", "harmonyHome"])
                    })
                }, []), (0, o.useEffect)(() => {
                    sessionStorage.setItem("prevPath", "home");
                    let e = {
                        pageName: "Home Page"
                    };
                    window.setTimeout(() => {
                        (0, i.BD)("Page Visited", i.Xs.EVENT, e)
                    }, 500), p((0, c.dJ)(u.P2.HOME))
                }, []), (0, o.useEffect)(() => {
                    w && w === i.uv.TRUE ? (0, E.TV)(l.J_, i.uv.TRUE, {
                        duration: "default"
                    }) : w && w === i.uv.FALSE && (0, E.Yj)(l.J_)
                }, [w, p]), e) ? (0, s.jsx)(m, {
                    data: e,
                    designSys: a,
                    device: t,
                    desktopHomeV2Config: n,
                    navDropdownConfig: d
                }) : (0, s.jsx)("h3", {
                    children: "Error in fetching data, please refresh the page"
                })
            })
        }
    },
    e => {
        e.O(0, [90636, 46593, 38792], () => e(e.s = 16760)), _N_E = e.O()
    }
]);