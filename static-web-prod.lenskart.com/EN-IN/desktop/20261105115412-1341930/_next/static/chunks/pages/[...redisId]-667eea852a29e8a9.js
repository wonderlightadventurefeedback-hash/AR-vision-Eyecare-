(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [1793, 54756, 63863], {
        2066: (e, t, a) => {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            });
            var r = a(7413),
                o = a(87342);
            a(55982), a(38654), a(99361), a(20719), a(12233);
            let i = {
                email: "email",
                phoneNumber: "text",
                zipcode: "text",
                zipCode: "text"
            };
            t.getAddressConfig = async (e, t) => {
                var a;
                let s, {
                    data: n,
                    error: l
                } = await r.apiWrapper(`${o.APIConstants.ADDRESS_CONFIG_URL}${t?`?${new URLSearchParams(t).toString()}`:""}`, e, !1);
                return l.isError ? {
                    data: {},
                    error: l
                } : n && n ? .result && n ? .result ? .viewsConfigClarity ? {
                    data: (a = n.result.viewsConfigClarity, {
                        viewsConfigClarity: {
                            mapForm: (s = (e, t) => Object.keys(e).reduce((t, a) => (t[a] = { ...e[a],
                                type: (e => {
                                    for (let t in i)
                                        if (e.toLowerCase().includes(t.toLowerCase())) return i[t];
                                    return "text"
                                })(a)
                            }, t), {}))(a.mapForm),
                            masterForm: s(a.masterForm)
                        }
                    }),
                    error: {
                        isError: !1,
                        message: ""
                    }
                } : {
                    data: {},
                    error: {
                        isError: !0,
                        message: "Invalid data structure"
                    }
                }
            }
        },
        4859: () => {},
        5443: (e, t, a) => {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            });
            var r = a(85930),
                o = a(7654),
                i = a(50306);
            a(87342), a(7413), a(55982), a(38654), a(99361), a(20719), a(12233), t.getShippingAndDelivery = async (e, t) => {
                try {
                    let {
                        data: a,
                        error: s
                    } = await i.fetchShippingAddress(e, t);
                    if (s.isError) return {
                        data: {},
                        error: s
                    };
                    e.setMethod(r.APIMethods.GET);
                    try {
                        let {
                            data: t,
                            error: r
                        } = await o.fetchDeliveryOptions(e, a.customer.address.postcode, a.customer.address.country);
                        return r.isError ? {
                            data: {},
                            error: r
                        } : {
                            data: {
                                deliveryData: t,
                                shippingAddressData: a
                            },
                            error: r
                        }
                    } catch (e) {
                        return {
                            data: {},
                            error: {
                                isError: !0,
                                message: "Error fetching delivery options"
                            }
                        }
                    }
                } catch (e) {
                    return {
                        data: {},
                        error: {
                            isError: !0,
                            message: "Error fetching shipping address"
                        }
                    }
                }
            }
        },
        7035: () => {},
        7486: (e, t, a) => {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            });
            var r = a(7413),
                o = a(87342);
            a(55982), a(38654), a(99361), a(20719), a(12233), t.checkPinCode = async (e, t) => {
                let {
                    data: a,
                    error: i
                } = await r.apiWrapper(`${o.APIConstants.CHECKOUT_PINCODE}${t}`, e);
                return i.isError ? {
                    data: {},
                    error: { ...i,
                        message: "Sorry! We do not deliver to your pincode"
                    }
                } : {
                    data: a.result,
                    error: {
                        isError: !1,
                        message: ""
                    }
                }
            }
        },
        7654: (e, t, a) => {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            });
            var r = a(87342),
                o = a(7413);
            a(55982), a(38654), a(99361), a(20719), a(12233), t.fetchDeliveryOptions = async (e, t, a) => {
                try {
                    let {
                        data: i,
                        error: s
                    } = await o.apiWrapper(`${r.APIConstants.DELIVERY_OPTIONS}?pincode=${t}&shippingCountry=${a}`, e);
                    return s.isError ? {
                        data: {},
                        error: s
                    } : {
                        data: i.result,
                        error: {
                            isError: !1,
                            message: ""
                        }
                    }
                } catch (e) {
                    return {
                        data: {},
                        error: {
                            isError: !0,
                            message: "An error occurred"
                        }
                    }
                }
            }
        },
        8577: (e, t, a) => {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            });
            var r = a(7413),
                o = a(87342);
            a(55982), a(38654), a(99361), a(20719), a(12233), t.deleteAddress = async (e, t) => {
                let {
                    data: a,
                    error: i
                } = await r.apiWrapper(`${o.APIConstants.ADDRESS}${t}`, e);
                return i.isError ? {
                    data: {},
                    error: i
                } : {
                    data: a.result,
                    error: {
                        isError: !1,
                        message: ""
                    }
                }
            }
        },
        24064: (e, t, a) => {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            });
            var r = a(7413),
                o = a(87342);
            a(55982), a(38654), a(99361), a(20719), a(12233), t.fetchAddressList = async (e, t, a) => {
                let {
                    data: i,
                    error: s
                } = await r.apiWrapper(`${t?`${o.APIConstants.ADDRESSV3}?page=${t}&page-size=${a}`:o.APIConstants.ADDRESS}`, e);
                return s.isError ? {
                    data: {},
                    error: s
                } : {
                    data: i.result,
                    error: {
                        isError: !1,
                        message: ""
                    }
                }
            }
        },
        25164: (e, t, a) => {
            "use strict";
            a.d(t, {
                Bv: () => s,
                RI: () => o,
                WD: () => n,
                Xq: () => d,
                bJ: () => i,
                m_: () => l,
                xs: () => c
            });
            var r = a(60671);
            let o = e => "object" == typeof e && 0 === Object.keys(e).length && e.constructor === Object;

            function i(e) {
                return e && e.replace("http:", "https:")
            }
            let s = (e, t = null) => {
                if (e) {
                    let a = e.split("/"),
                        r = a ? .indexOf("thumbnail");
                    return "1" === a[r - 1] && t ? (a[r + 1] = t, i(a.join("/"))) : i(e)
                }
                return ""
            };

            function n(e) {
                let t, a, r = [],
                    o, i, s, n, l, d, c, u, m, g, p, h, f, y, D, P, E, {
                        specifications: w,
                        classification: C,
                        price: _,
                        prescriptionType: b,
                        fullName: x,
                        frameDetails: S,
                        imageUrlsDetail: v = [],
                        review: A = {}
                    } = e,
                    {
                        reviews: L = [],
                        imageReviews: I = []
                    } = A;
                if (!e ? .meta ? .isClarity) {
                    L.length && L.forEach(e => (e && Object.keys(e).forEach(t => {
                        e[t] = encodeURIComponent(e[t])
                    }), !0)), I.length && I.map(e => (e && Object.keys(e).forEach(t => (e[t] = encodeURIComponent(e[t]), !0)), !0)), w ? .filter(e => ("general" === e.name && (a = Object.assign([], e.items)), "technical" === e.name && (o = Object.assign([], e.items)), !0)), o ? .forEach(e => {
                        ("Frame Type" === e.name_en || "Frame Type" === e.name) && (i = e.value), ("Frame Shape" === e.name_en || "Frame Shape" === e.name) && (s = e.value ? e.value : ""), ("Type" === e.name_en || "Type" === e.name) && (n = "contact_lens" === C ? e.value : null)
                    });
                    for (let e = 0; e < a ? .length; e += 1) {
                        let t = a[e];
                        ("Frame colour" === t.name_en || "Frame colour" === t.name) && (l = t.value), ("Frame Size" === t.name_en || "Frame Size" === t.name) && (d = t.value), ("Suited For" === t.name_en || "Suited For" === t.name) && (E = t.value), ("Gender" === t.name_en || "Gender" === t.name) && (c = t.value), ("Model No." === t.name_en || "Frame Material" === t.name_en || "Collection" === t.name_en || "Temple Material" === t.name_en || "Weight" === t.name_en || "Model No." === t.name || "Frame Material" === t.name || "Collection" === t.name || "Temple Material" === t.name || "Weight" === t.name) && (r.push(t), a.splice(e, 1), e -= 1)
                    }
                    a = [...r, ...a];
                    let {
                        firstFrameFreePrice: e = 0,
                        basePrice: t,
                        lkPrice: A
                    } = _;
                    e && (g = !0, p = 1e3), u = t, m = A, "eyeframe" === C ? (b.length && (h = b[0].title + ""), x ? .indexOf("Computer") > -1 ? b.length && (h = "Zero Power") : (x ? .indexOf("Swimming Goggles") > -1 || x ? .indexOf("Reading") > -1) && (h = "Frame Only"), f = {
                        "Single Vision": {
                            desc: "For distance or near vision <br/>(Thin, anti-glare, blue-cut options)",
                            image: !0
                        },
                        "Bifocal/Progressive": {
                            desc: "Bifocal and Progressives <br/>(For two powers in same lens)",
                            image: !0
                        },
                        "Zero Power": {
                            desc: "For computer smartphones & fashion <br/>(Anti-glare and blue-cut options)",
                            image: !0
                        },
                        "Frame Only": {
                            desc: "Buy only the frame without any lenses",
                            icon: "icon-without_power"
                        },
                        "Tinted Single Vision": {
                            desc: "(Photochromatic, Grey, Brown, Dark Green Color Options)<br/>Available in Single Vision Only",
                            image: !0
                        }
                    }) : "sunglasses" === C && (h = "Without Power", b.length > 1 && (h = "With Power"), f = {
                        "With Power": {
                            desc: "Buy powered sunglasses with either distance (far) or reading (near) vision",
                            icon: "icon-power_sunglasses"
                        },
                        "Without Power": {
                            desc: "Buy a non-power sunglasses",
                            icon: "icon-without_power"
                        }
                    }), S ? .forEach(e => {
                        "Size" === e.name && (y = e.value), "MEASURE" === e.name && (D = e.value)
                    }), P = v.filter(e => e ? .label ? .indexOf("Image_About_Product") > -1).sort((e, t) => e ? .label > t ? .label ? 1 : e ? .label < t ? .label ? -1 : 0)
                }
                return {
                    dtmPType: t,
                    generalSpecification: a,
                    newFrameInfoObj: r,
                    technicalSpecification: o,
                    frameType: i,
                    frameShape: s,
                    clType: n,
                    frameColor: l,
                    frameSize: d,
                    suitedFor: E,
                    gender: c,
                    marketPrice: u,
                    lenskartPrice: m,
                    firstFrameFree: g,
                    firstFrameFreeDLPrice: p,
                    powerOption: h,
                    productLensTypeDesc: f,
                    size: y,
                    measure: D,
                    productDetailsImages: P
                }
            }

            function l(e, t, a, r, o) {
                let i, s = r,
                    n = a ? a.toLowerCase() : "_";
                o && (null == (i = o[`non_fff_${e}_${t}_${n}`] || o[`${e}_${t}_${n}`] || o[`${e}_${t}`]) && o[e] && (i = o[e] || 0), s = Math.round((r + r * Number(i || 0) / 100 + Number.EPSILON) * 100) / 100);
                return s
            }
            let d = e => {
                    let {
                        adSet: t = "",
                        afUrl: a = "",
                        utmSource: o = "",
                        utmCampaign: i = "",
                        utmMedium: s = "",
                        utmContent: n = ""
                    } = e ? ? {}; {
                        let e = window && window ? .location,
                            l = o || (0, r.Ri)("utm_source") || "",
                            d = i || (0, r.Ri)("utm_campaign") || "",
                            c = s || (0, r.Ri)("utm_medium") || "",
                            u = n || (0, r.Ri)("utm_content") || "",
                            m = l;
                        m ? .toLowerCase() === "facebook" ? m = "FB" : m ? .toLowerCase() === "google" && (m = "GAds");
                        let g = m || "msite",
                            p = e.href;
                        p = p.replace(".sg", ".com").replace(".ae", ".com").replace("sa.", "").replace("live.", "").replace("preprod.", "").replace("staging.", "");
                        let h = p ? .indexOf("lenskart.");
                        return -1 === p ? .indexOf("www") && -1 !== h && (p = p.slice(0, h) + "www." + p.slice(h)), "https://lenskart.onelink.me/747387224?pid=" + g + "&af_dp=" + (a || p) + "&af_web_dp=" + (a || p) + "&utm_source=" + l + "&utm_medium=" + c + "&utm_campaign=" + d + "&utm_content=" + u + "&af_siteid=" + u + "&af_adset=" + t + "&is_retargeting=true&c=" + d + "&af_channel=" + c + "&deep_link_value=" + (a || p)
                    }
                },
                c = e => {
                    let t;
                    return e && (t = (t = e.split("/")).slice(3)), `/${t?.join("/")}`
                }
        },
        44398: (e, t, a) => {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            });
            var r = a(7413),
                o = a(87342);
            a(55982), a(38654), a(99361), a(20719), a(12233), t.autofillAddress = async (e, t) => {
                var a;
                let {
                    data: i,
                    error: s
                } = await r.apiWrapper(`${o.APIConstants.ADDRESS_AUTOFILL}`, e, !1, t);
                return s.isError ? {
                    data: {},
                    error: s
                } : {
                    data: (a = i.result, {
                        addressLine: a ? .addressLine,
                        city: a ? .city,
                        country: a ? .country
                    }),
                    error: {
                        isError: !1,
                        message: ""
                    }
                }
            }
        },
        47651: (e, t, a) => {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            });
            var r = a(7413),
                o = a(87342);
            a(55982), a(38654), a(99361), a(20719), a(12233), t.searchedLocations = async (e, t) => {
                let {
                    data: a,
                    error: i
                } = await r.apiWrapper(`${o.APIConstants.SEARCHED_LOCATIONS}`, e, !1, t);
                return i.isError ? {
                    data: {},
                    error: i
                } : {
                    data: a,
                    error: {
                        isError: !1,
                        message: ""
                    }
                }
            }
        },
        50306: (e, t, a) => {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            });
            var r = a(87342),
                o = a(7413);
            a(55982), a(38654), a(99361), a(20719), a(12233), t.fetchShippingAddress = async (e, t) => {
                try {
                    let {
                        data: a,
                        error: i
                    } = await o.apiWrapper(`${r.APIConstants.SHIPPING_ADDRESS}`, e, !1, t);
                    return i.isError ? {
                        data: {},
                        error: i
                    } : {
                        data: a.result,
                        error: {
                            isError: !1,
                            message: ""
                        }
                    }
                } catch (e) {
                    return {
                        data: {},
                        error: {
                            isError: !0,
                            message: "An error occurred"
                        }
                    }
                }
            }
        },
        51668: (e, t, a) => {
            (window.__NEXT_P = window.__NEXT_P || []).push(["/[...redisId]", function() {
                return a(67155)
            }])
        },
        52834: (e, t, a) => {
            "use strict";
            a.d(t, {
                P: () => r,
                x: () => o
            });
            let r = {
                    DAMN: "DAMN!!",
                    NOT_FOUND: "Not Found",
                    SEEMS_LIKE_THE_PAGE_CANNOT_BE_FOUND: "Seems like the page you were looking for cannot be found. Don't worry.",
                    TO_GO_BACK_TO_THE_HOME_PAGE: "to go back to the home page.",
                    CLICK_HERE: "CLICK HERE",
                    THE_REQUESTED_RESOURCE_FAILED: "The requested resource failed with status",
                    THE_PAGE_NO_LONGER_AVAILABLE: "The page you’re looking for has been permanently removed and is no longer available."
                },
                o = {
                    PAGE_ERROR_URL: "/static.lenskart.com/media/desktop/img/404-new.jpg",
                    PAGE_ERROR_LINKS: [{
                        key: "SUNGLASSES",
                        additionalUrl: "/en-sa/sunglasses.html",
                        label: "Sunglasses"
                    }, {
                        label: "Eyeglasses",
                        key: "EYEGLASSES",
                        additionalUrl: "/en-sa/eyeglasses.html"
                    }, {
                        label: "Contact Lenses",
                        key: "CONTACT_LENSES",
                        additionalUrl: "/en-sa/contact-lenses.html"
                    }]
                }
        },
        57586: (e, t, a) => {
            "use strict";
            a.d(t, {
                N: () => r,
                j: () => o
            });
            let r = {
                    "eyeglasses-clarity-landing-page": "EYEGLASSES_BOILERPLATE",
                    "contact-lenses-clarity-landing-page": "CONTACT_LENSES_BOILERPLATE",
                    "sunglasses-clarity-landing-page": "SUNGLASSES_BOILERPLATE"
                },
                o = ["eyeglasses-clarity-landing-page", "contact-lenses-clarity-landing-page", "sunglasses-clarity-landing-page"]
        },
        67155: (e, t, a) => {
            "use strict";
            a.r(t), a.d(t, {
                __N_SSP: () => Q,
                default: () => X
            });
            var r = a(37876);
            a(7035), a(4859);
            var o = a(18847),
                i = a.n(o),
                s = a(77328),
                n = a.n(s),
                l = a(89099),
                d = a(14232),
                c = a(98854),
                u = a(28886),
                m = a(53196),
                g = a(44080),
                p = a(87664),
                h = a(48569),
                f = a(4126),
                y = a(57586),
                D = a(64196),
                P = a(33669),
                E = a(88704),
                w = a(57191),
                C = a(7644),
                _ = a(38076),
                b = a(23951),
                x = a(70303),
                S = a(81709),
                v = a(38248),
                A = a(98546),
                L = a(90633),
                I = a(52834);
            let O = ({
                sessionId: e,
                headerData: t,
                configData: a,
                localeData: o,
                navMenuData: i,
                deviceType: s,
                statusCode: l = 404,
                title: d = "Error Page"
            }) => (0, r.jsxs)(p.default, {
                sessionId: e,
                headerData: t,
                configData: a,
                isExchangeFlow: !1,
                localeData: o,
                trendingMenus: a ? .TRENDING_MENUS,
                sprinkularBotConfig: a ? .SPRINKLR_BOT_CONFIG && JSON.parse(a ? .SPRINKLR_BOT_CONFIG),
                languageSwitchData: a ? .LANGUAGE_SWITCH_DATA,
                newHeader: " ",
                navMenuData: i,
                pageName: "error-page",
                children: [(0, r.jsx)(n(), {
                    children: (0, r.jsx)("title", {
                        children: d
                    })
                }), (0, r.jsx)(L.A, {
                    configData: a || I.x,
                    localeData: o || I.P,
                    deviceType: s,
                    statusCode: l
                })]
            });
            var T = a(91353),
                j = a(75227),
                N = a(48865),
                k = a(2596);
            let M = {
                    maxWidth: "var(--dh-max-width)",
                    "--dh-max-width": "2060px"
                },
                $ = new Set(["contact_lens", "contact_lens_solution"]),
                R = i()(() => Promise.all([a.e(58527), a.e(37834), a.e(2456), a.e(91755), a.e(14558), a.e(73453), a.e(71825), a.e(88893), a.e(37892), a.e(34872), a.e(83414), a.e(7966), a.e(22292), a.e(11423), a.e(16706), a.e(67749), a.e(33233), a.e(30163), a.e(54392), a.e(3836), a.e(77196), a.e(95575), a.e(16833), a.e(92825), a.e(61699), a.e(25996), a.e(68149), a.e(5157), a.e(17072), a.e(65108)]).then(a.bind(a, 93963)), {
                    loadableGenerated: {
                        webpack: () => [93963]
                    },
                    loading: () => (0, r.jsx)(_.w, {
                        height: "100vh"
                    }),
                    ssr: !0
                }),
                F = i()(() => Promise.all([a.e(2456), a.e(91755), a.e(37892), a.e(77196), a.e(18996), a.e(17445), a.e(81467), a.e(62237), a.e(31731)]).then(a.bind(a, 31731)).then(e => e.DesktopV2PLP), {
                    loadableGenerated: {
                        webpack: () => [31731]
                    },
                    loading: () => (0, r.jsx)(_.w, {
                        height: "100vh"
                    }),
                    ssr: !0
                }),
                G = i()(() => Promise.all([a.e(67749), a.e(62237), a.e(20698)]).then(a.bind(a, 45243)).then(e => e.DesktopV2PDP), {
                    loadableGenerated: {
                        webpack: () => [45243]
                    },
                    loading: () => (0, r.jsx)(_.w, {
                        height: "100vh"
                    }),
                    ssr: !0
                }),
                H = i()(() => Promise.all([a.e(37834), a.e(2456), a.e(36742), a.e(91755), a.e(14558), a.e(73453), a.e(71825), a.e(37892), a.e(6352), a.e(34872), a.e(7966), a.e(22292), a.e(11423), a.e(16706), a.e(67749), a.e(30163), a.e(54392), a.e(49997), a.e(35189), a.e(3836), a.e(77196), a.e(86117), a.e(95575), a.e(16833), a.e(92825), a.e(29336), a.e(25996), a.e(5157), a.e(53501), a.e(1709)]).then(a.bind(a, 85623)), {
                    loadableGenerated: {
                        webpack: () => [85623]
                    },
                    loading: () => (0, r.jsx)(_.w, {
                        height: "100vh"
                    })
                }),
                U = i()(() => Promise.all([a.e(37834), a.e(2456), a.e(36742), a.e(91755), a.e(14558), a.e(73453), a.e(71825), a.e(88893), a.e(37892), a.e(35487), a.e(72409), a.e(6352), a.e(9846), a.e(34872), a.e(35658), a.e(7966), a.e(22292), a.e(11423), a.e(16706), a.e(67749), a.e(33233), a.e(30163), a.e(54392), a.e(49997), a.e(35189), a.e(3836), a.e(77196), a.e(86117), a.e(95575), a.e(16833), a.e(73356), a.e(45959), a.e(14011), a.e(70655), a.e(82450), a.e(29336), a.e(60428), a.e(25996), a.e(52099), a.e(5157), a.e(53501), a.e(61579), a.e(34364)]).then(a.bind(a, 85852)), {
                    loadableGenerated: {
                        webpack: () => [85852]
                    },
                    loading: () => (0, r.jsx)(_.w, {
                        height: "100vh"
                    }),
                    ssr: !0
                }),
                B = i()(() => a.e(6327).then(a.bind(a, 41037)), {
                    loadableGenerated: {
                        webpack: () => [41037]
                    },
                    loading: () => (0, r.jsx)(_.w, {
                        height: "100vh"
                    }),
                    ssr: !0
                }),
                z = i()(() => Promise.all([a.e(91755), a.e(7605), a.e(7966), a.e(22292), a.e(11423), a.e(16706), a.e(51568), a.e(52262), a.e(94893), a.e(84179)]).then(a.bind(a, 82408)), {
                    loadableGenerated: {
                        webpack: () => [82408]
                    },
                    loading: () => (0, r.jsx)(_.w, {
                        height: "100vh"
                    }),
                    ssr: !0
                }),
                K = i()(() => Promise.all([a.e(39923), a.e(82440), a.e(33094), a.e(37071), a.e(45918)]).then(a.bind(a, 33961)), {
                    loadableGenerated: {
                        webpack: () => [33961]
                    },
                    loading: () => (0, r.jsx)(_.w, {
                        height: "100vh"
                    }),
                    ssr: !0
                }),
                W = i()(() => Promise.all([a.e(91755), a.e(14558), a.e(7966), a.e(22292), a.e(11423), a.e(16706), a.e(51568), a.e(70009), a.e(69274)]).then(a.bind(a, 63982)), {
                    loadableGenerated: {
                        webpack: () => [63982]
                    },
                    loading: () => (0, r.jsx)(_.w, {
                        height: "100vh"
                    }),
                    ssr: !0
                }),
                V = i()(() => Promise.all([a.e(91755), a.e(49997), a.e(40670)]).then(a.bind(a, 98921)).then(e => e.IntersticeBottom), {
                    loadableGenerated: {
                        webpack: () => [98921]
                    },
                    ssr: !1
                }),
                q = i()(() => Promise.all([a.e(91755), a.e(98069)]).then(a.bind(a, 14700)).then(e => e.FrameSize), {
                    loadableGenerated: {
                        webpack: () => [14700]
                    },
                    ssr: !1
                }),
                Y = i()(() => a.e(37406).then(a.bind(a, 51984)), {
                    loadableGenerated: {
                        webpack: () => [51984]
                    },
                    ssr: !1
                });
            var Q = !0;
            let X = d.memo(({
                data: e,
                error: t,
                pageType: a,
                configData: o,
                localeData: i,
                headerData: s,
                homePageJson: _,
                exchangeFlow: L,
                userData: I,
                campaignData: Q,
                customerFrameSize: X = "",
                customerFrameSizeLabel: J = "",
                isCampaignEnabled: Z = !1,
                sessionId: ee,
                filterData: et,
                platform: ea = "android",
                inititalPLPLoader: er,
                navDropdownConfig: eo = null,
                desktopV2PLPInitialData: ei
            }) => {
                if (!e && !t && !a && !o) return null;
                let es = (0, l.useRouter)(),
                    {
                        pathname: en
                    } = es,
                    el = en;
                el = "/cart" === en ? "cart" : "/profile" === en ? "profile" : "launch";
                let ed = (0, v.getCookie)(u.z4),
                    ec = (0, d.useRef)(null),
                    {
                        redisId: eu
                    } = es.query,
                    [em, eg] = (0, d.useState)(!e ? .colData ? .result[0] ? .metadata ? .isRoofTop),
                    [ep, eh] = (0, d.useState)(!1),
                    [ef, ey] = (0, d.useState)(void 0),
                    [eD, eP] = (0, d.useState)(es ? .query ? .isExpanded === "true"),
                    eE = (0, c.wA)(),
                    ew = (0, c.d4)(e => e.clarityHome.lenskardData),
                    {
                        bottomSheetTitle: eC,
                        bottomSheetData: e_,
                        bottomSheetMetaData: eb,
                        isBottomSheetLoading: ex,
                        bottomSheetError: eS,
                        showBottomSheet: ev
                    } = (0, c.d4)(e => e.clarityHome),
                    eA = e ? .pageData,
                    {
                        id: eL,
                        userData: eI,
                        pageCount: eO,
                        pageSize: eT,
                        categoryData: ej,
                        productListData: eN,
                        productDetailData: ek,
                        cmsData: eM,
                        colData: e$,
                        clarityCategoryData: eR,
                        isClarityFlow: eF,
                        navMenuData: eG,
                        widgetThemeData: eH
                    } = e || {},
                    eU = (0, j.Xj)(eI, I),
                    eB = (0, d.useMemo)(() => ek, [ek]),
                    ez = (0, c.d4)(e => e.clarityHome.genZLoader),
                    eK = (0, c.d4)(e => e.pageInfo ? .deviceType),
                    eW = (0, c.d4)(e => e.userInfo),
                    eV = (0, c.d4)(e => e.pageInfo),
                    eq = String(eB ? .meta ? .classification ? ? "").trim().toLowerCase(),
                    eY = $.has(eq),
                    eQ = !!o ? .IS_NEW_HEADER && eK === C.oh.DESKTOP,
                    eX = eQ && a === C.P2.PLP && !!eF && !!ei,
                    eJ = eQ && a === C.P2.PDP && !!eF && !eY;
                (0, d.useEffect)(() => {
                    (a === C.P2.PLP || a === C.P2.PDP) && (0, k.e)()
                }, [a, es.asPath]);
                let eZ = a === C.P2.PDP,
                    e0 = a === C.P2.PLP && !eX,
                    e1 = (0, A.w)("pdp", eZ),
                    e2 = (0, A.w)("browse", e0),
                    e3 = (0, A.w)("address", !!eW ? .isLogin),
                    e9 = (!eZ || e1) && (!e0 || e2),
                    e5 = (0, d.useRef)(null);
                (0, d.useEffect)(() => {
                    window && (es ? .asPath ? .includes ? .(".com#") ? window.location.href = es.asPath.replace(".com#", ".com?") : es ? .asPath ? .includes ? .(".html#") && (window.location.href = es.asPath.replace(".html#", ".html?")))
                }, [es.asPath]), (0, d.useEffect)(() => {
                    if (eX || !eF || a !== C.P2.PLP || !e2) return;
                    let e = es.query ? .tab,
                        t = eR ? .CollectionCategoryData ? .meta ? .headerTabs ? .tabs ? .filter(t => t ? .categoryId ? .toString() === e),
                        r = eR ? .CollectionCategoryData ? .meta ? .headerTabs ? .tabs ? .[0] ? .categoryId;
                    !t ? .length && e && void 0 !== r && (window.location.href = es.asPath.replace(`tab=${e}`, `tab=${r}`))
                }, [e2, eR, eF, eX, a, es.asPath, es.query ? .tab]), (0, d.useEffect)(() => {
                    if (eX || !eF || a !== C.P2.PLP || !e2 || !et) return;
                    let e = String(eL ? ? es.asPath.split("?")[0]);
                    if (e5.current === e) return;
                    e5.current = e;
                    let t = {};
                    et ? .filters ? .map(e => {
                        t = { ...t,
                            [e ? .id]: e.name
                        }
                    }), (0, P.hv)(eE, ({
                        categoryInfo: e
                    }) => {
                        eE(e.setMapFilterKeyValue(t)), eE(e.setFilterValue(et))
                    })
                }, [e2, eE, et, eL, eF, eX, a, es.asPath]), (0, d.useEffect)(() => (e$ ? .result[0] ? .metadata ? .isRoofTop && window.addEventListener("scroll", e8), () => {
                    e$ ? .result[0] ? .metadata ? .isRoofTop && window.removeEventListener("scroll", e8)
                }), [e$ ? .result]), (0, d.useEffect)(() => () => {
                    eE((0, E.PY)(!0))
                }, [eE]), (0, d.useEffect)(() => {
                    if (eX || !e9) return;
                    let e = eB ? .meta ? .classification || eR ? .ClarityCategoryData ? .type;
                    e && (0, P.hv)(eE, ({
                        categoryInfo: t
                    }) => {
                        eE(t.updateCategoryType(e))
                    })
                }, [eR, eE, eX, e9, eB]), (0, d.useEffect)(() => {
                    e3 && eW ? .isLogin && eE((0, S.fetchUserAddressList)({
                        sessionId: (0, v.getCookie)(u.z4)
                    }))
                }, [e3, eE, eW ? .isLogin]), (0, f.A)({
                    pageCount: eO,
                    pageSize: eT,
                    id: eL,
                    categoryData: ej,
                    productListData: eN,
                    productDetailData: eB,
                    pageType: a,
                    isClarityFlow: eF,
                    clarityCategoryData: eR,
                    filterData: et,
                    enabled: !eX
                }), (0, d.useEffect)(() => {
                    eP(es ? .query ? .isExpanded === "true")
                }, [es.asPath, es ? .query ? .isExpanded]), (0, h.A)({
                    useMounted: !0,
                    userData: eI,
                    SsrUserData: I,
                    pageType: el
                }), (0, d.useEffect)(() => {
                    if (a === C.P2.COL && ((0, D.pageView)(eV.country, eW.isLogin, eW.sessionId || `${ed||(0,v.getCookie)(u.z4)}`, e$ ? .meta ? .title || "collection-page"), y.j ? .includes(eu[0]))) {
                        eh(!0);
                        let e = (0, x.jD)(o ? .[y.N[eu[0]]], {});
                        ey({
                            contentData: {
                                heading: e.title,
                                subHeading: e.description
                            }
                        })
                    }
                }, [e$ ? .meta ? .title, o, eV.country, a, eu, eW.isLogin, eW.sessionId, ed]);
                let e8 = () => {
                        let e = ec.current;
                        if (!(e instanceof HTMLElement)) return;
                        let t = e.querySelector(".explore-title"),
                            a = window.scrollY > 50 ? (window.scrollY - 50) / 100 : 0;
                        e.style.backgroundColor = `rgba(255, 255, 255, ${a})`, t && (t.style.color = `rgba(0, 0, 66, ${a})`)
                    },
                    e4 = e => e && "object" == typeof e ? Object.keys(e || {}).map((t, a) => {
                        let o = e[t];
                        return (0, r.jsx)("link", {
                            rel: "alternate",
                            href: o,
                            hrefLang: t.toLowerCase()
                        }, a)
                    }) : null,
                    e7 = (0, d.useMemo)(() => ({
                        pageType: a,
                        seoInfo: eA,
                        categoryData: ej,
                        clarityCategoryData: eR,
                        productDetailData: eB,
                        colData: e$,
                        localeData: i
                    }), [a, eA, ej, eR, eB, e$, i]),
                    e6 = (0, d.useMemo)(() => (({
                        pageType: e,
                        seoInfo: t,
                        categoryData: a,
                        clarityCategoryData: r,
                        productDetailData: o,
                        colData: i,
                        localeData: s
                    }) => {
                        if (e === C.P2.PLP) {
                            if (t ? .seoTitle) return t.seoTitle;
                            if (a ? .seo ? .title) return a.seo.title;
                            if (r ? .ClarityCategoryData ? .seo ? .seoTitle) return r.ClarityCategoryData.seo.seoTitle
                        } else if (e === C.P2.PDP) {
                            if (t ? .seoTitle) return t.seoTitle;
                            if (o ? .seo ? .title) return o.seo.title;
                            if (o ? .meta ? .seo ? .seoTitle) return o.meta.seo.seoTitle
                        } else if (e === C.P2.CMS) return "";
                        else if (e === C.P2.COL) return i ? .meta ? .seoTitle ? ? " ";
                        return `${s?.BUY||""} ${a?.categoryName||""} ${s?.ONLINE_DASH_LENSKART||""} IN`
                    })(e7), [e7]),
                    te = (0, d.useMemo)(() => (({
                        pageType: e,
                        seoInfo: t,
                        categoryData: a,
                        clarityCategoryData: r,
                        productDetailData: o,
                        colData: i,
                        localeData: s
                    }) => {
                        if (e === C.P2.PLP) {
                            if (t ? .seoMetaDescription) return t.seoMetaDescription;
                            if (a ? .seo ? .description) return a.seo.description;
                            if (r ? .ClarityCategoryData ? .seo ? .seoMetaDescription) return r.ClarityCategoryData.seo.seoMetaDescription
                        } else if (e === C.P2.PDP) {
                            if (t ? .seoMetaDescription) return t.seoMetaDescription;
                            if (o ? .seo ? .description) return o.seo.description;
                            if (o ? .meta ? .seo ? .seoMetaDescription) return o.meta.seo.seoMetaDescription
                        } else if (e === C.P2.CMS) return "";
                        else if (e === C.P2.COL) return i ? .meta ? .description ? ? "";
                        return `${s?.SHOP||""} ${a?.categoryName||""} ${s?.ONLINE_FROM_LENSKART||""} IN ${s?.AT_BEST_PRICES||""}`
                    })(e7), [e7]),
                    tt = (0, d.useMemo)(() => (({
                        pageType: e,
                        seoInfo: t,
                        categoryData: a,
                        clarityCategoryData: r,
                        productDetailData: o
                    }) => {
                        if (e === C.P2.PLP) {
                            if (t ? .seoMetaKeywords) return t.seoMetaKeywords;
                            if (a ? .seo ? .keyword) return a.seo.keyword;
                            if (r ? .ClarityCategoryData ? .seo ? .seoMetaKeywords) return r.ClarityCategoryData.seo.seoMetaKeywords;
                            let e = a ? .categoryName || t ? .categoryName || r ? .ClarityCategoryData ? .title || "";
                            return `${e?`${e}, `:""}eyeglasses, sunglasses, lenskart, optical shop`
                        }
                        if (e === C.P2.PDP) {
                            if (t ? .seoMetaKeywords) return t.seoMetaKeywords;
                            if (o ? .seo ? .keyword) return o.seo.keyword;
                            if (o ? .meta ? .seo ? .seoMetaKeywords) return o.meta.seo.seoMetaKeywords;
                            let e = o ? .meta ? .seo ? .brandName || o ? .brandName || "AR Vision Eye Care",
                                a = o ? .meta ? .seo ? .modelName || o ? .fullName || o ? .productName || "eyeglasses";
                            return `${e}, ${a}, eyeglasses, sunglasses, lenskart, optical shop`
                        }
                        return ""
                    })(e7), [e7]),
                    ta = () => eA ? .alternate && Object.keys(eA ? .alternate || {}).includes("en-IN") ? eA.alternate["en-IN"] : null,
                    tr = Object.keys(m.E || {}),
                    to = [];
                tr ? .map(e => to ? .push({
                    rel: "alternate",
                    url: `${m.E?.[e]?.domain}${es.asPath}`,
                    defaultLanguage: m.E ? .[e] ? .defaultLanguage,
                    countryCode: m.E ? .[e] ? .countryCode
                }));
                let ti = !1,
                    ts = !1;
                "u" > typeof document && (ti = null === document.getElementById("main-content") || es.asPath.includes("/recaptcha")), (ea ? .toLowerCase() === "android" || ea ? .toLowerCase() === "ios" || (0, v.getCookie)("isWebView")) && (ti = !0, ts = !0), e$ ? .meta ? .hideFooter && (ti = !0);
                let tn = a === C.P2.PDP && eF && eB ? .meta ? .pdpTheme ? .toLowerCase() === "dark",
                    tl = `${"IN".toLocaleLowerCase()}`,
                    td = eA ? .canonical ? eA ? .canonical : `https://${m.E?.[tl]?.cookieDomain}${es.asPath}`,
                    tc = (0, d.useMemo)(() => a !== C.P2.COL ? null : (0, T.FE)({
                        site: (0, T.JP)(eV),
                        title: e$ ? .meta ? .seoTitle || e$ ? .meta ? .title || e6,
                        description: e$ ? .meta ? .description || te,
                        url: td,
                        productData: e$ ? .result,
                        breadcrumb: e$ ? .meta ? .breadcrumb
                    }), [a, eV.country, eV.subdirectoryPath, e$ ? .meta ? .seoTitle, e$ ? .meta ? .title, e$ ? .meta ? .description, e$ ? .result, e$ ? .meta ? .breadcrumb, e6, te, td]);
                return ((0, d.useEffect)(() => {
                    let e = es.asPath,
                        t = e.includes("_next/data") ? e.split("/_next/data/")[1].split("/").slice(1).join("/").replace(".json", "") : e;
                    t = (0, b.bA)(t);
                    let a = new URLSearchParams,
                        r = a.toString() ? `?${a.toString()}` : "",
                        o = `${t}${r}`;
                    o !== e && es.replace(o, void 0, {
                        shallow: !0
                    })
                }, [es, es.asPath]), t ? .isError && t ? .status === 410) ? (0, r.jsx)(O, {
                    sessionId: `${(0,v.getCookie)(`clientV1_${"IN".toLowerCase()}`)}`,
                    headerData: s,
                    configData: o,
                    localeData: i,
                    navMenuData: eG,
                    deviceType: eK,
                    statusCode: t ? .status,
                    title: "Error Page"
                }) : (0, r.jsxs)(p.default, {
                    ref: ec,
                    baseContainerStyles: eX || eJ ? M : void 0,
                    showBgColor: em,
                    sessionId: `${(0,v.getCookie)(`clientV1_${"IN".toLowerCase()}`)}`,
                    headerData: s,
                    configData: o,
                    isExchangeFlow: L ? .isExchangeFlow,
                    localeData: i,
                    trendingMenus: o ? .TRENDING_MENUS,
                    sprinkularBotConfig: (0, x.jD)(o ? .SPRINKLR_BOT_CONFIG, void 0),
                    showFooterBoiler: ep,
                    footerContent: ef,
                    languageSwitchData: o ? .LANGUAGE_SWITCH_DATA,
                    pageType: a,
                    clarityCategoryData: eR,
                    isClarityFlow: eF,
                    newHeader: (e => {
                        switch (e) {
                            case C.P2.PLP:
                                if (eF) return eR ? .ClarityCategoryData ? .type || " ";
                                return ej ? .categoryName;
                            case C.P2.PDP:
                                if ((0, g.Sc)(eB, es.query)) return g.Jx;
                                if (eF) return eR ? .ClarityCategoryData ? .type || " ";
                                return eB ? .brandName;
                            case C.P2.COL:
                                return e$.meta ? .title ? ? " ";
                            default:
                                return " "
                        }
                    })(a),
                    backArrowHandler: !0,
                    hideFooter: ti || eX || eJ,
                    isDarkTheme: !eJ && tn,
                    productDetailData: eB,
                    navDropdownConfig: eo,
                    authDesignVariant: eK === C.oh.DESKTOP && o ? .IS_NEW_HEADER && eo ? .header ? "desktopV2" : "legacy",
                    pageName: a === C.P2.COL ? "collection-page" : a === C.P2.PLP ? "plp-page" : "pdp-page",
                    navMenuData: eG,
                    seoHeader: eA ? .categoryName,
                    hideHeader: ts,
                    hideFooter: ti,
                    children: [(0, r.jsxs)(n(), {
                        children: [a !== C.P2.SPECIAL_CATEGORY && (0, r.jsxs)(r.Fragment, {
                            children: [e4(eA ? .alternate ? eA.alternate : _ ? .homePageData ? .homeData ? .seo.alternate || eA ? .alternate), td && (0, r.jsx)("link", {
                                rel: "canonical",
                                href: td
                            }), ta() && (0, r.jsx)("link", {
                                rel: "alternate",
                                href: ta(),
                                hrefLang: "x-default"
                            }), (0, r.jsx)("title", {
                                children: e6
                            }), (0, r.jsx)("meta", {
                                name: "description",
                                content: te
                            }), (a === C.P2.PLP || a === C.P2.PDP) && (0, r.jsx)("meta", {
                                name: "keywords",
                                content: tt || ""
                            })]
                        }), a === C.P2.SPECIAL_CATEGORY && (0, r.jsxs)(r.Fragment, {
                            children: [(0, r.jsx)("title", {
                                children: eK === C.oh.DESKTOP ? _ ? .homePageData ? .homeData ? .seo ? .title : _ ? .homePageData ? .metaData ? .title
                            }), (0, r.jsx)("meta", {
                                name: "description",
                                content: eK === C.oh.DESKTOP ? _ ? .homePageData ? .homeData ? .seo ? .description : _ ? .homePageData ? .metaData ? .description
                            }), e4(eK === C.oh.DESKTOP ? _ ? .homePageData ? .homeData.seo ? .alternate : _ ? .homePageData ? .metaData ? .alternate), (0, r.jsx)("link", {
                                rel: "canonical",
                                href: eK === C.oh.DESKTOP ? _ ? .homePageData ? .homeData ? .seo ? .canonical : _ ? .homePageData ? .metaData ? .canonical
                            }), (0, r.jsx)("link", {
                                rel: "alternate",
                                href: eK === C.oh.DESKTOP ? _ ? .homePageData ? .homeData ? .seo ? .xDefault : _ ? .homePageData ? .metaData ? .xDefault,
                                hrefLang: "x-default"
                            }), to.map((e, t) => (0, r.jsx)("link", {
                                rel: "alternate",
                                href: e.url,
                                hrefLang: `${e.defaultLanguage}-${e.countryCode}`
                            }, t))]
                        })]
                    }), a === C.P2.COL && (0, r.jsx)(N.A, {
                        data: tc,
                        id: "json-ld-collection"
                    }), (0, r.jsxs)(r.Fragment, {
                        children: [eD && ez && (eR ? .CollectionCategoryData ? .extras || e$ ? .extras || e ? .pdpGenzData) && (0, r.jsx)(Y, {}), a === C.P2.SPECIAL_CATEGORY && (0, r.jsx)(W, {
                            homePageData: eK === C.oh.DESKTOP ? _ : _ ? .homePageData,
                            configData: o,
                            localeData: i,
                            userInfo: eW,
                            pageInfo: eV,
                            className: "categoryLanding"
                        }), a === C.P2.PLP && eX && ei ? (0, r.jsx)(F, {
                            initialData: ei,
                            dataLocale: i,
                            configData: o,
                            categoryData: ej
                        }, `${Array.isArray(eu)?eu.join("/"):String(eu??ei.route.rootCategoryId)}|${ei.route.activeCategoryId}`) : null, a === C.P2.PLP && !eX && (0, r.jsx)(R, {
                            categoryData: ej,
                            productData: eN,
                            configData: o,
                            localeData: i,
                            pageSize: eT,
                            pageCount: eO,
                            exchangeFlow: L,
                            windowHeight: 880,
                            userData: eI,
                            clarityCategoryData: eR,
                            isClarityFlow: eF,
                            SEOInfo: eA,
                            showInitialLoader: er,
                            headerData: s,
                            navMenuData: eG,
                            platform: ea,
                            customerFrameSize: X,
                            customerFrameSizeLabel: J,
                            filterData: et
                        }), a === C.P2.PDP && (eJ ? (0, r.jsx)(G, {
                            productDetailData: eB ? .result ? ? [],
                            meta: eB ? .meta ? ? {},
                            configData: o,
                            localeData: i,
                            id: String(eL ? ? "")
                        }) : C.oh.DESKTOP === eK ? (0, r.jsx)(r.Fragment, {
                            children: o ? .IS_NEW_DESKTOP_PDP && eF ? (0, r.jsx)(U, {
                                productDetailData: eB ? .result,
                                meta: eB ? .meta,
                                configData: o,
                                localeData: i,
                                id: eL,
                                headerData: s,
                                navMenuData: eG
                            }) : (0, r.jsx)(B, {
                                categoryData: ej,
                                meta: eB ? .meta,
                                productDetailData: eB,
                                id: eL,
                                sessionId: `${(0,v.getCookie)(`clientV1_${"IN".toLowerCase()}`)}`,
                                wishListData: eI.wishlist,
                                configData: o,
                                localeData: i,
                                exchangeFlow: L
                            })
                        }) : eF ? (0, r.jsx)(H, {
                            productDetailData: eB ? .result,
                            meta: eB ? .meta,
                            configData: o,
                            localeData: i,
                            pdpGnzData: e.pdpGenzData,
                            id: eL,
                            headerData: s,
                            navMenuData: eG,
                            widgetThemeData: eH
                        }) : (0, r.jsx)(B, {
                            categoryData: ej,
                            meta: eB ? .meta,
                            productDetailData: eB,
                            id: eL,
                            sessionId: `${(0,v.getCookie)(`clientV1_${"IN".toLowerCase()}`)}`,
                            wishListData: eI.wishlist,
                            configData: o,
                            localeData: i,
                            exchangeFlow: L
                        })), a === C.P2.CMS && (0, r.jsx)(K, {
                            fetchData: !1,
                            cmsData: eM
                        }), a === C.P2.COL && (0, r.jsxs)(r.Fragment, {
                            children: [(0, r.jsx)(z, {
                                data: e$.result,
                                configData: o,
                                extras: e$.extras,
                                redisId: eu,
                                meta: e$.meta,
                                userData: eU,
                                campaignData: Q,
                                isCampaignEnabled: Z,
                                platform: ea,
                                sessionId: ee
                            }), (0, r.jsx)(V, {
                                showBottomSheet: ev,
                                title: eC,
                                intersticeData: e_,
                                metaData: eb,
                                isNewBottomSheet: o ? .IS_NEW_BOTTOM_SHEET,
                                onClick: (e, t) => {
                                    (0, D.clarityCtaClick)(eV ? .country, eW ? .isLogin, eW ? .sessionId, t, eC), es.push(e)
                                },
                                closeBottomSheetHandler: () => {
                                    (0, D.clarityCtaClick)(eV ? .country, eW ? .isLogin, eW ? .sessionId, "bottom-sheet-close", "explore-clarity-page"), eE((0, E.dZ)(!1))
                                },
                                pageViewEvent: () => (0, D.pageView)(eV ? .country, eW ? .isLogin, eW ? .sessionId || `${(0,v.getCookie)(u.z4)}`, eC),
                                isLoading: ex,
                                isError: eS ? .isError,
                                errorMessage: eS ? .errorMessage
                            }), (0, r.jsx)(q, {
                                showFrameSize: ew ? .showFrameSize,
                                textKeys: ew ? .textKeys,
                                imageUrl: ew ? .imageUrl,
                                frameSize: ew ? .frameSize,
                                subTitle: ew ? .subTitle,
                                buttonText: ew ? .buttonText,
                                gaCtaClick: e => (0, D.clarityCtaClick)(eV ? .country, eW ? .isLogin, eW ? .sessionId, e, "home-clarity-page"),
                                buttonClickHandler: () => {
                                    eE((0, w.resetFrameSize)()), es.push("/frame-size?oldScan=true")
                                },
                                closeHandler: () => {
                                    eE((0, E.UO)()), (0, D.clarityCtaClick)(eV ? .country, eW ? .isLogin, eW ? .sessionId, "close-lenskard", "home-clarity-page")
                                }
                            })]
                        })]
                    })]
                })
            })
        },
        73124: (e, t, a) => {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            });
            var r = a(62652),
                o = a(85930),
                i = a(7654),
                s = a(50306),
                n = a(73293);
            a(87342), a(7413), a(55982), a(38654), a(99361), a(20719), a(12233), t.postShippingAddress = async (e, t, a) => {
                try {
                    let {
                        data: l,
                        error: d
                    } = await n.addAddress(e, t, a);
                    if (d.isError) return {
                        data: {},
                        error: d
                    };
                    e.setMethod(o.APIMethods.POST);
                    try {
                        let t = new r.RequestBody({
                                address: { ...l
                                }
                            }),
                            {
                                data: a,
                                error: n
                            } = await s.fetchShippingAddress(e, t);
                        if (n.isError) return {
                            data: {},
                            error: n
                        };
                        e.setMethod(o.APIMethods.GET);
                        try {
                            let {
                                data: t,
                                error: r
                            } = await i.fetchDeliveryOptions(e, a.customer.address.postcode, a.customer.address.country);
                            return r.isError ? {
                                data: {},
                                deliveryDataError: r
                            } : {
                                data: {
                                    deliveryData: t,
                                    shippingAddressData: a
                                },
                                deliveryDataError: r
                            }
                        } catch (e) {
                            return {
                                data: {},
                                error: {
                                    isError: !0,
                                    message: "Error fetching delivery options"
                                }
                            }
                        }
                    } catch (e) {
                        return {
                            data: {},
                            error: {
                                isError: !0,
                                message: "Error fetching shipping address"
                            }
                        }
                    }
                } catch (e) {
                    return {
                        data: {},
                        error: {
                            isError: !0,
                            message: "Something went wrong while adding address!"
                        }
                    }
                }
            }
        },
        73293: (e, t, a) => {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            });
            var r = a(7413),
                o = a(87342);
            a(55982), a(38654), a(99361), a(20719), a(12233), t.addAddress = async (e, t, a) => {
                let i = a ? `${o.APIConstants.ADDRESS}${a}` : o.APIConstants.ADDRESS,
                    {
                        data: s,
                        error: n
                    } = await r.apiWrapper(i, e, !1, t);
                return n.isError ? {
                    data: {},
                    error: n
                } : {
                    data: s.result,
                    error: {
                        isError: !1,
                        message: ""
                    }
                }
            }
        },
        75227: (e, t, a) => {
            "use strict";
            a.d(t, {
                Bz: () => o,
                Xj: () => i,
                iD: () => r,
                xh: () => s
            });
            let r = ({
                    asPath: e = "",
                    queryValue: t,
                    windowSearch: a = ""
                }) => {
                    let r = Array.isArray(t) ? t.includes("true") : "true" === t,
                        o = "true" === new URLSearchParams(e.split("?")[1] ? ? "").get("loginflow"),
                        i = "true" === new URLSearchParams(a).get("loginflow");
                    return r || o || i
                },
                o = (e, t) => !!(e ? .isLogin || t ? .isLoggedIn || t ? .customerInfo ? .isLoggedIn),
                i = (e, t) => e && Object.keys(e).length > 0 ? e : t ? ? {},
                s = (e = "", t = "") => e || t
        },
        78488: (e, t, a) => {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            });
            var r = a(87342),
                o = a(7413);
            a(55982), a(38654), a(99361), a(20719), a(12233), t.fetchStoresList = async (e, t) => {
                let {
                    data: a,
                    error: i
                } = await o.apiWrapper(`${r.APIConstants.GET_STORE_LOCATIONS}/${t.requestBody}`, e, !1);
                return i.isError ? {
                    data: [],
                    error: {
                        isError: !0,
                        errorMessage: i.message ? ? "Something went wrong while fetching stores!"
                    }
                } : {
                    data: a.result.stores,
                    isAvailable: a.result.isAvailable,
                    msg: a.result ? .msg || "",
                    error: {
                        isError: !1,
                        errorMessage: ""
                    }
                }
            }
        },
        88094: (e, t, a) => {
            "use strict";
            a.d(t, {
                A: () => u,
                Ak: () => n,
                GW: () => p,
                H1: () => s,
                Li: () => g,
                MQ: () => d,
                Y2: () => h,
                fI: () => l,
                iG: () => c,
                iy: () => m,
                ny: () => i,
                pd: () => o
            });
            var r = a(98292);
            let o = r.Ay.div.withConfig({
                    componentId: "sc-99f88e54-0"
                })(["margin:", ";width:-webkit-fill-available;"], e => e.mobileDevice ? "0px 10% auto 10%" : "4% 25%"),
                i = r.Ay.div.withConfig({
                    componentId: "sc-99f88e54-1"
                })(["border-bottom:2px solid #6e6e6e;display:flex;justify-content:space-evenly;flex-direction:", ";align-items:center;", " ", ""], e => e.mobileDevice ? "column" : "row", ({
                    mobileDevice: e
                }) => e ? "width: fit-content;margin: 0px auto;" : "", e => e.mobileDevice && (0, r.AH)(["img{width:100%;height:100%;}"])),
                s = r.Ay.h1.withConfig({
                    componentId: "sc-99f88e54-2"
                })(["color:#329c92;margin:", ";font-size:", ";", ""], ({
                    mobileDevice: e
                }) => e ? "20px 10px 10px 10px" : "25px 10px", e => e.mobileDevice ? "30px" : "6em", ({
                    mobileDevice: e
                }) => e ? "font-family:var(--font-default-light);font-weight:500;filter: brightness(0.9);" : "font-family: Trebuchet MS;font-weight:500;"),
                n = r.Ay.div.withConfig({
                    componentId: "sc-99f88e54-3"
                })(["", ""], ({
                    mobileDevice: e
                }) => e ? "width: 160px;margin: 0px auto;" : ""),
                l = r.Ay.div.withConfig({
                    componentId: "sc-99f88e54-4"
                })(["margin-right:-15px;margin-left:-15px;display:flex;flex-direction:column;align-items:center;"]),
                d = r.Ay.div.withConfig({
                    componentId: "sc-99f88e54-5"
                })(["color:#99a0a9;font-size:", ";margin-top:", ";line-height:16px;font-family:var(--font-default-light);", ";"], e => e.mobileDevice ? "12px" : "18px", e => e.mobileDevice ? "15px" : "10px", e => e.mobileDevice ? "text-align: center;" : ""),
                c = r.Ay.div.withConfig({
                    componentId: "sc-99f88e54-6"
                })(["color:#99a0a9;font-size:", ";margin-top:15px;line-height:16px;font-family:var(--font-default-light);", ";"], e => e.mobileDevice ? "12px" : "18px", e => e.mobileDevice ? "text-align: center;" : ""),
                u = r.Ay.a.withConfig({
                    componentId: "sc-99f88e54-7"
                })(["color:#18cfa8;text-decoration:none;cursor:pointer;font-family:var(--font-default-bold);font-weight:700;font-size:", ";", " margin-right:5px;:hover{text-decoration:underline;color:#23527c;}"], e => e.mobileDevice ? "14px" : "18px", ({
                    clickHere: e,
                    mobileDevice: t
                }) => e && t ? "font-size:12px;" : "margin-top:5px;"),
                m = r.Ay.ul.withConfig({
                    componentId: "sc-99f88e54-8"
                })(["text-align:center;color:#329c92;list-style:none;", " ", ""], ({
                    mobileDevice: e
                }) => e ? "margin-top: 15px;margin-bottom: 100%;" : "margin-top:60px;", e => e.mobileDevice && (0, r.AH)(["display:flex;flex-direction:column;gap:8px;"])),
                g = r.Ay.li.withConfig({
                    componentId: "sc-99f88e54-9"
                })(["", " display:inline-block;font-size:", ";letter-spacing:1px;padding:0 10px;"], ({
                    mobileDevice: e
                }) => e ? "" : "border-right: 1px solid #329c92;&:last-child {border-right: none;}", ({
                    mobileDevice: e
                }) => e ? "15px" : "20px"),
                p = r.Ay.span.withConfig({
                    componentId: "sc-99f88e54-10"
                })(["display:none;"]),
                h = r.Ay.div.withConfig({
                    componentId: "sc-99f88e54-11"
                })(["font-size:18px;text-align:center;margin-top:17px;text-transform:capitalize;"])
        },
        90633: (e, t, a) => {
            "use strict";
            a.d(t, {
                A: () => d
            });
            var r = a(37876),
                o = a(98854),
                i = a(14232),
                s = a(88094),
                n = a(41009),
                l = a(52834);
            let d = ({
                configData: e,
                localeData: t,
                deviceType: a,
                statusCode: d
            }) => {
                let {
                    PAGE_ERROR_LINKS: c,
                    PAGE_ERROR_URL: u
                } = e || l.x, {
                    DAMN: m,
                    NOT_FOUND: g,
                    SEEMS_LIKE_THE_PAGE_CANNOT_BE_FOUND: p,
                    TO_GO_BACK_TO_THE_HOME_PAGE: h,
                    CLICK_HERE: f,
                    THE_REQUESTED_RESOURCE_FAILED: y,
                    THE_PAGE_NO_LONGER_AVAILABLE: D
                } = t || l.P, P = (0, o.d4)(e => e.pageInfo.subdirectoryPath), E = (0, o.wA)();
                (0, i.useEffect)(() => {
                    E((0, n.updateProductListLoading)(!1))
                }, []);
                let w = "mobilesite" === a;
                return (0, r.jsxs)(s.pd, {
                    mobileDevice: w,
                    children: [(0, r.jsxs)(s.ny, {
                        mobileDevice: w,
                        children: [(0, r.jsx)(s.H1, {
                            mobileDevice: w,
                            children: m
                        }), (0, r.jsx)(s.Ak, {
                            mobileDevice: w,
                            children: (0, r.jsx)("img", {
                                alt: g,
                                src: u || "",
                                title: g
                            })
                        })]
                    }), (0, r.jsxs)(s.fI, {
                        children: [(0, r.jsx)(s.MQ, {
                            mobileDevice: w,
                            children: 410 === d ? D : p
                        }), (0, r.jsx)(s.iG, {
                            mobileDevice: w,
                            children: 410 === d ? `${t?.THIS_RESOURCE_IS_GONE??"This resource is gone"} (410).` : 404 === d ? `${t?.THE_REQUESTED_RESOURCE_FAILED??"The requested resource failed with status"}  404.` : 403 === d ? `${t?.ACCESS_FORBIDDEN??"Access forbidden"} (403).` : `${y} ${d}.`
                        }), (0, r.jsxs)(s.MQ, {
                            mobileDevice: w,
                            children: [(0, r.jsx)(s.A, {
                                clickHere: !0,
                                mobileDevice: w,
                                href: P || "/",
                                children: f
                            }), h]
                        })]
                    }), (0, r.jsx)(s.iy, {
                        mobileDevice: w,
                        children: (c || []) ? .map(e => (0, r.jsx)(s.Li, {
                            mobileDevice: w,
                            children: (0, r.jsxs)(s.A, {
                                mobileDevice: w,
                                href: `${P}${e.additionalUrl}`,
                                children: [e.label, (0, r.jsx)(s.GW, {
                                    children: ">"
                                })]
                            })
                        }, e.key))
                    })]
                })
            }
        },
        92898: (e, t, a) => {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            });
            var r = a(7413),
                o = a(87342);
            a(55982), a(38654), a(99361), a(20719), a(12233), t.pinCodeAutoComplete = async (e, t) => {
                let {
                    data: a,
                    error: i
                } = await r.apiWrapper(`${o.APIConstants.PINCODE_AUTOSUGGEST}?pincodePrefix=${t}`, e);
                return i.isError ? {
                    data: {},
                    error: i
                } : {
                    data: a.result,
                    error: {
                        isError: !1,
                        message: ""
                    }
                }
            }
        }
    },
    e => {
        e.O(0, [54587, 48230, 30026, 30896, 10719, 85452, 33025, 21474, 84225, 87664, 81709, 74539, 7736, 90636, 46593, 38792], () => e(e.s = 51668)), _N_E = e.O()
    }
]);