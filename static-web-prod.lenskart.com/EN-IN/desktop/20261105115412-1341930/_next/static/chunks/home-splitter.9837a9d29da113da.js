"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [43038], {
        14068: (e, t, i) => {
            i.d(t, {
                A: () => d
            });
            var n = i(37876),
                a = i(14232),
                o = i(77328),
                r = i.n(o),
                s = i(91353),
                l = i(48865),
                c = i(83348);
            let d = ({
                data: e
            }) => {
                let t = e ? .homePageMetaData,
                    i = (0, a.useMemo)(() => {
                        let e = {};
                        for (let i in t) i.includes("alternate_") && (e[i.split("_").splice(1, 2).join("-")] = t[i]);
                        return e
                    }, [t]),
                    o = { ...e ? .homePageMobileData ? .homepageData ? .metaData,
                        seoTitle : t ? .seoTitle ? t ? .seoTitle : e ? .homePageMobileData ? .homepageData ? .metaData ? .title,
                        canonical : t ? .canonical ? t ? .canonical : e ? .homePageMobileData ? .homepageData ? .metaData ? .canonical,
                        alternate : 0 !== Object.keys(i).length ? i : e ? .homePageMobileData ? .homepageData ? .metaData ? .alternate,
                        description : t ? .description ? t.description : "Shop online for Sunglasses, Eyeglasses, Contact Lenses and Frames for all. Upto 50% Flat Discount at lenskart.com ✓Free shipping ✓COD ✓14 Days Return."
                    },
                    d = (0, a.useMemo)(() => {
                        if (!e ? .configData ? .SCHEMA_APP) return null;
                        try {
                            return JSON.parse(e.configData.SCHEMA_APP)
                        } catch {
                            return null
                        }
                    }, [e ? .configData ? .SCHEMA_APP]),
                    p = (0, a.useMemo)(() => e ? .configData ? .DOMAIN ? .replace(/\/+$/, "") || (0, s.JP)(void 0), [e ? .configData ? .DOMAIN]),
                    f = (0, a.useMemo)(() => {
                        let e = o ? .metaProperty ? .["og:image"],
                            t = "string" == typeof e && e ? e.startsWith("http") ? e : `https:${e}` : void 0;
                        return (0, s.lb)(p, d, {
                            title: o ? .seoTitle,
                            description: o.description,
                            canonical: o ? .canonical,
                            image: t,
                            language: "EN"
                        })
                    }, [o.description, o ? .canonical, o ? .metaProperty, o ? .seoTitle, d, p]);
                return (0, n.jsxs)(n.Fragment, {
                    children: [(0, n.jsxs)(r(), {
                        children: [(0, n.jsx)("title", {
                            children: o ? .seoTitle || "AR Vision Eye Care\xae"
                        }), (0, n.jsx)("meta", {
                            name: "description",
                            content: o.description
                        }), !!o ? .metaName && Object.keys(o ? .metaName).map(e => (0, n.jsx)("meta", {
                            content: o.metaName[e] || "",
                            name: e
                        }, (0, c.Ak)())), !!o ? .metaProperty && Object.keys(o ? .metaProperty).map(e => (0, n.jsx)("meta", {
                            content: "og:image" == e ? "https:" + o.metaProperty[e] : o.metaProperty[e] || "",
                            property: e
                        }, (0, c.Ak)())), (0, n.jsx)("link", {
                            rel: "canonical",
                            href: o ? .canonical
                        }), !!o ? .alternate && Object.keys(o.alternate).map(e => (0, n.jsx)("link", {
                            rel: "alternate",
                            href: o ? .alternate[e],
                            hrefLang: e
                        }, (0, c.Ak)())), (0, n.jsx)("link", {
                            rel: "alternate",
                            href: t ? .xDefault || "https://www.lenskart.com",
                            hrefLang: "x-default"
                        })]
                    }), (0, n.jsx)(l.A, {
                        data: f,
                        id: "json-ld-home"
                    })]
                })
            }
        },
        18695: (e, t, i) => {
            Object.defineProperty(t, "__esModule", {
                value: !0
            });
            var n = i(87342),
                a = i(64458),
                o = i(7413),
                r = i(63996);
            i(55982), i(38654), i(99361), i(20719), i(12233), t.fetchLiveStreamingHome = async (e, t) => (e.setMethod(a.APIMethods.GET), o.apiWrapper(r.resolveLiveStreamingPath(n.APIConstants.LIVE_STREAMING_HOME, t), e))
        },
        21867: (e, t, i) => {
            i.d(t, {
                d: () => a
            });
            let n = i(85452).NU;

            function a(e) {
                return e.expressDeliveryData ? ? n
            }
        },
        22749: (e, t, i) => {
            i.d(t, {
                ND: () => o,
                NN: () => c,
                jX: () => l
            });
            var n = i(63819),
                a = i(65744);
            let o = async e => {
                    if (!navigator.geolocation) throw Error("Geolocation is not supported by this browser.");
                    return new Promise((t, i) => {
                        navigator.geolocation.getCurrentPosition(async n => {
                            try {
                                let i = n.coords.latitude,
                                    a = n.coords.longitude,
                                    o = await r(i, a, e);
                                t({ ...o,
                                    lat: i,
                                    lng: a
                                })
                            } catch (e) {
                                i(e)
                            }
                        }, e => i(e), {
                            enableHighAccuracy: !1,
                            maximumAge: 5e3,
                            timeout: 7e3
                        })
                    })
                },
                r = async (e, t, i) => (window.google && window.google.maps || await new Promise((e, t) => {
                    (0, n.lo)(`https://maps.googleapis.com/maps/api/js?key=${i?.GOOGLE_MAP_KEY}&libraries=places`, () => {
                        window.google && window.google.maps ? e(null) : t(Error("Google Maps script failed to load"))
                    }, {
                        async: !0,
                        defer: !0
                    })
                }), await s(e, t)),
                s = async (e, t) => {
                    if (!window.google || !window.google.maps) throw Error("Google Maps API is not loaded");
                    let i = new google.maps.Geocoder,
                        n = new google.maps.LatLng(e, t);
                    return new Promise((e, t) => {
                        let a = setTimeout(() => {
                            t(Error("Geocoder request timed out."))
                        }, 1e3);
                        i.geocode({
                            location: n
                        }, (i, n) => {
                            if (clearTimeout(a), n !== google.maps.GeocoderStatus.OK || !i ? .[0]) return t(Error(`Geocoder failed: ${n}`));
                            let o = i[0].address_components,
                                r = "",
                                s = "",
                                l = "";
                            o.forEach(e => {
                                e.types.includes("postal_code") && (r = e.long_name), e.types.includes("locality") && (s = e.long_name), e.types.includes("administrative_area_level_1") && (l = e.long_name)
                            });
                            let c = s && l ? `${s}, ${l}` : s || l;
                            r && c ? e({
                                pinCode: r,
                                city: s,
                                state: l,
                                cityAndState: c
                            }) : t(Error("Location details not found"))
                        })
                    })
                },
                l = e => {
                    if (e ? .city) return e.state ? `${e.city}, ${e.state}` : e.city;
                    let t = `${e?.pincode||""}`;
                    return e ? .body && e ? .title === t ? e.body : ""
                },
                c = e => ({
                    city: l(e),
                    pinCode: e ? .pincode || (0, a.ON)()
                })
        },
        25164: (e, t, i) => {
            i.d(t, {
                Bv: () => r,
                RI: () => a,
                WD: () => s,
                Xq: () => c,
                bJ: () => o,
                m_: () => l,
                xs: () => d
            });
            var n = i(60671);
            let a = e => "object" == typeof e && 0 === Object.keys(e).length && e.constructor === Object;

            function o(e) {
                return e && e.replace("http:", "https:")
            }
            let r = (e, t = null) => {
                if (e) {
                    let i = e.split("/"),
                        n = i ? .indexOf("thumbnail");
                    return "1" === i[n - 1] && t ? (i[n + 1] = t, o(i.join("/"))) : o(e)
                }
                return ""
            };

            function s(e) {
                let t, i, n = [],
                    a, o, r, s, l, c, d, p, f, h, u, g, m, x, w, b, y, {
                        specifications: v,
                        classification: j,
                        price: C,
                        prescriptionType: k,
                        fullName: A,
                        frameDetails: I,
                        imageUrlsDetail: L = [],
                        review: E = {}
                    } = e,
                    {
                        reviews: S = [],
                        imageReviews: M = []
                    } = E;
                if (!e ? .meta ? .isClarity) {
                    S.length && S.forEach(e => (e && Object.keys(e).forEach(t => {
                        e[t] = encodeURIComponent(e[t])
                    }), !0)), M.length && M.map(e => (e && Object.keys(e).forEach(t => (e[t] = encodeURIComponent(e[t]), !0)), !0)), v ? .filter(e => ("general" === e.name && (i = Object.assign([], e.items)), "technical" === e.name && (a = Object.assign([], e.items)), !0)), a ? .forEach(e => {
                        ("Frame Type" === e.name_en || "Frame Type" === e.name) && (o = e.value), ("Frame Shape" === e.name_en || "Frame Shape" === e.name) && (r = e.value ? e.value : ""), ("Type" === e.name_en || "Type" === e.name) && (s = "contact_lens" === j ? e.value : null)
                    });
                    for (let e = 0; e < i ? .length; e += 1) {
                        let t = i[e];
                        ("Frame colour" === t.name_en || "Frame colour" === t.name) && (l = t.value), ("Frame Size" === t.name_en || "Frame Size" === t.name) && (c = t.value), ("Suited For" === t.name_en || "Suited For" === t.name) && (y = t.value), ("Gender" === t.name_en || "Gender" === t.name) && (d = t.value), ("Model No." === t.name_en || "Frame Material" === t.name_en || "Collection" === t.name_en || "Temple Material" === t.name_en || "Weight" === t.name_en || "Model No." === t.name || "Frame Material" === t.name || "Collection" === t.name || "Temple Material" === t.name || "Weight" === t.name) && (n.push(t), i.splice(e, 1), e -= 1)
                    }
                    i = [...n, ...i];
                    let {
                        firstFrameFreePrice: e = 0,
                        basePrice: t,
                        lkPrice: E
                    } = C;
                    e && (h = !0, u = 1e3), p = t, f = E, "eyeframe" === j ? (k.length && (g = k[0].title + ""), A ? .indexOf("Computer") > -1 ? k.length && (g = "Zero Power") : (A ? .indexOf("Swimming Goggles") > -1 || A ? .indexOf("Reading") > -1) && (g = "Frame Only"), m = {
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
                    }) : "sunglasses" === j && (g = "Without Power", k.length > 1 && (g = "With Power"), m = {
                        "With Power": {
                            desc: "Buy powered sunglasses with either distance (far) or reading (near) vision",
                            icon: "icon-power_sunglasses"
                        },
                        "Without Power": {
                            desc: "Buy a non-power sunglasses",
                            icon: "icon-without_power"
                        }
                    }), I ? .forEach(e => {
                        "Size" === e.name && (x = e.value), "MEASURE" === e.name && (w = e.value)
                    }), b = L.filter(e => e ? .label ? .indexOf("Image_About_Product") > -1).sort((e, t) => e ? .label > t ? .label ? 1 : e ? .label < t ? .label ? -1 : 0)
                }
                return {
                    dtmPType: t,
                    generalSpecification: i,
                    newFrameInfoObj: n,
                    technicalSpecification: a,
                    frameType: o,
                    frameShape: r,
                    clType: s,
                    frameColor: l,
                    frameSize: c,
                    suitedFor: y,
                    gender: d,
                    marketPrice: p,
                    lenskartPrice: f,
                    firstFrameFree: h,
                    firstFrameFreeDLPrice: u,
                    powerOption: g,
                    productLensTypeDesc: m,
                    size: x,
                    measure: w,
                    productDetailsImages: b
                }
            }

            function l(e, t, i, n, a) {
                let o, r = n,
                    s = i ? i.toLowerCase() : "_";
                a && (null == (o = a[`non_fff_${e}_${t}_${s}`] || a[`${e}_${t}_${s}`] || a[`${e}_${t}`]) && a[e] && (o = a[e] || 0), r = Math.round((n + n * Number(o || 0) / 100 + Number.EPSILON) * 100) / 100);
                return r
            }
            let c = e => {
                    let {
                        adSet: t = "",
                        afUrl: i = "",
                        utmSource: a = "",
                        utmCampaign: o = "",
                        utmMedium: r = "",
                        utmContent: s = ""
                    } = e ? ? {}; {
                        let e = window && window ? .location,
                            l = a || (0, n.Ri)("utm_source") || "",
                            c = o || (0, n.Ri)("utm_campaign") || "",
                            d = r || (0, n.Ri)("utm_medium") || "",
                            p = s || (0, n.Ri)("utm_content") || "",
                            f = l;
                        f ? .toLowerCase() === "facebook" ? f = "FB" : f ? .toLowerCase() === "google" && (f = "GAds");
                        let h = f || "msite",
                            u = e.href;
                        u = u.replace(".sg", ".com").replace(".ae", ".com").replace("sa.", "").replace("live.", "").replace("preprod.", "").replace("staging.", "");
                        let g = u ? .indexOf("lenskart.");
                        return -1 === u ? .indexOf("www") && -1 !== g && (u = u.slice(0, g) + "www." + u.slice(g)), "https://lenskart.onelink.me/747387224?pid=" + h + "&af_dp=" + (i || u) + "&af_web_dp=" + (i || u) + "&utm_source=" + l + "&utm_medium=" + d + "&utm_campaign=" + c + "&utm_content=" + p + "&af_siteid=" + p + "&af_adset=" + t + "&is_retargeting=true&c=" + c + "&af_channel=" + d + "&deep_link_value=" + (i || u)
                    }
                },
                d = e => {
                    let t;
                    return e && (t = (t = e.split("/")).slice(3)), `/${t?.join("/")}`
                }
        },
        27119: (e, t, i) => {
            var n = i(18695),
                a = i(67020),
                o = i(67713),
                r = i(63996);
            i(87342), i(64458), i(7413), i(55982), i(38654), i(99361), i(20719), i(12233), t.Er = n.fetchLiveStreamingHome, t.zk = a.fetchLiveStreamingCollection, t.U6 = o.postLiveStreamingNotify, r.resolveLiveStreamingPath, r.withCacheBust
        },
        31686: (e, t, i) => {
            i.d(t, {
                A: () => a
            });
            var n = i(37876);
            i(14232);
            let a = ({
                title: e,
                titleId: t,
                ...i
            }) => (0, n.jsxs)("svg", {
                width: "1em",
                height: "1em",
                viewBox: "0 0 28 28",
                fill: "none",
                xmlns: "http://www.w3.org/2000/svg",
                "aria-labelledby": t,
                ...i,
                children: [e ? (0, n.jsx)("title", {
                    id: t,
                    children: e
                }) : null, (0, n.jsx)("path", {
                    d: "M8 4.36266V23.6389C8.00286 23.7927 8.04622 23.9431 8.12572 24.0748C8.20522 24.2065 8.31804 24.3149 8.45281 24.3891C8.58758 24.4634 8.73953 24.5007 8.89334 24.4975C9.04716 24.4942 9.19739 24.4505 9.32891 24.3706L25.0877 14.7325C25.2135 14.6563 25.3176 14.5489 25.3899 14.4208C25.4621 14.2926 25.5001 14.1479 25.5001 14.0008C25.5001 13.8536 25.4621 13.709 25.3899 13.5808C25.3176 13.4526 25.2135 13.3453 25.0877 13.2691L9.32891 3.63094C9.19739 3.5511 9.04716 3.50735 8.89334 3.5041C8.73953 3.50085 8.58758 3.53821 8.45281 3.61242C8.31804 3.68662 8.20522 3.79505 8.12572 3.92677C8.04622 4.05849 8.00286 4.20883 8 4.36266Z",
                    stroke: "currentColor",
                    strokeWidth: 1.25,
                    strokeLinecap: "round",
                    strokeLinejoin: "round"
                })]
            })
        },
        34448: (e, t, i) => {
            i.d(t, {
                T: () => o
            });
            var n = i(29139),
                a = i(65744);
            let o = (e, t, i) => {
                (0, a.of)(t, i);
                let o = (0, a.IM)(t);
                return o && e((0, n.updateDeliveryPincode)(o)), o
            }
        },
        35134: (e, t, i) => {
            i.d(t, {
                A: () => a
            });
            var n = i(37876);
            i(14232);
            let a = ({
                title: e,
                titleId: t,
                ...i
            }) => (0, n.jsxs)("svg", {
                xmlns: "http://www.w3.org/2000/svg",
                width: "1em",
                height: "1em",
                viewBox: "0 0 28 28",
                fill: "none",
                "aria-labelledby": t,
                ...i,
                children: [(0, n.jsx)("path", {
                    d: "M22.875 4.375H18.5C18.0168 4.375 17.625 4.76675 17.625 5.25V22.75C17.625 23.2332 18.0168 23.625 18.5 23.625H22.875C23.3582 23.625 23.75 23.2332 23.75 22.75V5.25C23.75 4.76675 23.3582 4.375 22.875 4.375Z",
                    stroke: "white",
                    strokeWidth: "1.25",
                    strokeLinecap: "round",
                    strokeLinejoin: "round"
                }), (0, n.jsx)("path", {
                    d: "M11.5 4.375H7.125C6.64175 4.375 6.25 4.76675 6.25 5.25V22.75C6.25 23.2332 6.64175 23.625 7.125 23.625H11.5C11.9832 23.625 12.375 23.2332 12.375 22.75V5.25C12.375 4.76675 11.9832 4.375 11.5 4.375Z",
                    stroke: "white",
                    strokeWidth: "1.25",
                    strokeLinecap: "round",
                    strokeLinejoin: "round"
                })]
            })
        },
        48569: (e, t, i) => {
            i.d(t, {
                A: () => p
            });
            var n = i(14232),
                a = i(98854),
                o = i(58744),
                r = i(28886),
                s = i(60671),
                l = i(60702),
                c = i(67386),
                d = i(91170);
            let p = ({
                useMounted: e,
                userData: t,
                SsrUserData: i,
                pageType: p
            }) => {
                let f = (0, a.wA)(),
                    [h, u] = (0, n.useState)(!1),
                    g = (0, a.d4)(e => e.userInfo),
                    m = (0, s.Ri)(`clientV1_${"IN".toLowerCase?.()}`),
                    x = (0, a.d4)(e => e.pageInfo.subdirectoryPath);
                return (0, n.useEffect)(() => {
                    u(!0), f((0, l.mV)(!1)), i ? .faceAnalysis ? .imageUrl && o.nn.setItem(r.Vk, i ? .faceAnalysis ? .imageUrl)
                }, []), (0, n.useEffect)(() => {
                    (!e || h) && m && (t ? .isLoggedIn && ((0, s.TV)("isLogined", 1), (0, s.TV)("log_in_status", !0)), f((0, c.b6)({
                        userError: !1,
                        userErrorMessage: "",
                        userLoading: !1,
                        sessionId: m,
                        isLogin: t ? .isLoggedIn,
                        mobileNumber: t ? .customerMobile ? t ? .customerMobile : null,
                        email: t ? .customerEmail ? t ? .customerEmail : null,
                        cartId: t ? .cartIds ? t ? .cartIds : null,
                        cartItemCount: t ? .itemsCount ? t ? .itemsCount : 0,
                        isWhatsappOptingLoading: g.isWhatsappOptingLoading,
                        whatsAppOptingStatus: g.whatsAppOptingStatus,
                        isGuestFlow: g.isGuestFlow,
                        guestEmail: g.guestEmail,
                        guestNumber: g.guestNumber,
                        whatsAppChecked: g.whatsAppChecked
                    })), f((0, d.Ej)({
                        sessionId: (0, s.Ri)(r.z4),
                        subdirectoryPath: x
                    })), !i ? .isError && i && Object.keys(i).length && f((0, c.DG)(i || {})))
                }, [f, h, e, t, t ? .isLoggedIn, m]), {
                    mounted: !e || h
                }
            }
        },
        53165: (e, t, i) => {
            i.d(t, {
                n: () => u
            });
            var n = i(14232),
                a = i(98854),
                o = i(95877),
                r = i(30418),
                s = i(22749),
                l = i(65744),
                c = i(34448),
                d = i(29139),
                p = i(60671),
                f = i(21867),
                h = i(59997);

            function u({
                configData: e,
                encryptionKey: t,
                enableGeolocation: i = !1,
                fetchExpressDelivery: g = !1,
                geolocationDelayMs: m = 0,
                productId: x
            }) {
                let w, b, y, v = (0, a.wA)(),
                    j = (0, a.d4)(h.X),
                    {
                        deliveryPincode: C = ""
                    } = (0, a.d4)(f.d),
                    k = (0, o.P8)(t || ""),
                    [A, I] = (0, n.useState)(() => (0, s.NN)(k)),
                    {
                        ENABLE_EXPRESS_HEADER_CITY_CHANGE: L = !1,
                        SG_EDD: E = !1,
                        SG_EDD_PINCODE: S = "000000",
                        SG_EDD_CITY: M = "Islandwide"
                    } = e ? ? {},
                    _ = (w = (0, l.ON)(), b = (0, o.P8)(t), y = j ? .userCurrentLocation ? .data ? .pincode, {
                        pincode: (0, l.IM)(w || b ? .pincode || y || ""),
                        city: b ? .city || "",
                        lat: b ? .lat,
                        long: b ? .long
                    }),
                    R = C || _.pincode,
                    z = k ? .city || _.city,
                    D = (0, n.useCallback)(async () => {
                        if (E) {
                            (0, c.T)(v, S), (0, p.TV)("userCity", M), g && v((0, d.fetchExpressDeliveryData)({
                                pinCode: S,
                                city: M,
                                ...null != x && {
                                    productId: Number(x)
                                }
                            }));
                            return
                        }
                        if (L) return void(R ? ((0, c.T)(v, R), z && (0, p.TV)("userCity", z), g && v((0, d.fetchExpressDeliveryData)({
                            pinCode: R,
                            city: z,
                            ...null != x && {
                                productId: Number(x)
                            }
                        }))) : g && v((0, d.updateExpressDataLoading)(!1)));
                        if (!R && i) {
                            try {
                                let {
                                    cityAndState: i,
                                    pinCode: n,
                                    lat: a,
                                    lng: f,
                                    city: h,
                                    state: u
                                } = await (0, s.ND)(e), m = (0, l.IM)(n);
                                (0, c.T)(v, m), (0, p.TV)("userCity", h), (0, p.TV)("userLocation", JSON.stringify({
                                    latitude: a,
                                    longitude: f
                                })), t && (0, o.wn)({
                                    title: m,
                                    body: i,
                                    pincode: m,
                                    city: h,
                                    state: u,
                                    lat: a,
                                    long: f
                                }, t), I({
                                    city: i,
                                    pinCode: m
                                }), g && (e ? .IS_DIGITAL_GOLD_ADDRESS_FLOW_ACTIVATED ? v((0, d.fetchExpressDeliveryData)({
                                    pinCode: m,
                                    ...null != x && {
                                        productId: Number(x)
                                    }
                                })).then(t => t ? .payload ? .expressData ? .city && t ? .payload ? .expressData ? .state && m && (0, r.oe)({
                                    city: t ? .payload ? .expressData ? .city,
                                    state: t ? .payload ? .expressData ? .state,
                                    postcode: m,
                                    secretKey: e ? .HOME_ADDRESS_ENCRYPTION_KEY || ""
                                })).catch(() => null) : v((0, d.fetchExpressDeliveryData)({
                                    pinCode: m,
                                    ...null != x && {
                                        productId: Number(x)
                                    }
                                })))
                            } catch {
                                g && v((0, d.updateExpressDataLoading)(!1))
                            }
                            return
                        }
                        R ? ((0, c.T)(v, R), z && (0, p.TV)("userCity", z), g && v((0, d.fetchExpressDeliveryData)({
                            pinCode: R,
                            ...z && {
                                city: z
                            },
                            ...null != x && {
                                productId: Number(x)
                            }
                        }))) : g && v((0, d.updateExpressDataLoading)(!1))
                    }, [E, M, S, L, z, e, v, i, t, g, R, x]),
                    T = (0, n.useRef)(null),
                    $ = (0, n.useRef)(D);
                $.current = D;
                let O = (0, n.useRef)(!1);
                return (0, n.useEffect)(() => {
                    !E && R && !O.current && (O.current = !0, (0, c.T)(v, R), z && (0, p.TV)("userCity", z))
                }, [E, R, z, v]), (0, n.useEffect)(() => (T.current = setTimeout(() => {
                    $.current()
                }, m), () => {
                    T.current && clearTimeout(T.current)
                }), [m]), {
                    pincode: R,
                    city: z,
                    userAddress: k,
                    userAddressFromLocation: A,
                    setUserAddressFromLocation: I
                }
            }
        },
        59997: (e, t, i) => {
            i.d(t, {
                X: () => a
            });
            let n = i(85452).xY;

            function a(e) {
                return e.clarityAddress ? ? n
            }
        },
        63996: (e, t) => {
            Object.defineProperty(t, "__esModule", {
                value: !0
            });
            let i = e => `${e}?timestamp=99${Date.now()}`;
            t.resolveLiveStreamingPath = (e, {
                cacheBust: t = !0
            } = {}) => t ? i(e) : e, t.withCacheBust = i
        },
        67020: (e, t, i) => {
            Object.defineProperty(t, "__esModule", {
                value: !0
            });
            var n = i(87342),
                a = i(64458),
                o = i(7413),
                r = i(63996);
            i(55982), i(38654), i(99361), i(20719), i(12233), t.fetchLiveStreamingCollection = async (e, t) => (e.setMethod(a.APIMethods.GET), o.apiWrapper(r.resolveLiveStreamingPath(n.APIConstants.LIVE_STREAMING_COLLECTION, t), e))
        },
        67713: (e, t, i) => {
            Object.defineProperty(t, "__esModule", {
                value: !0
            });
            var n = i(87342),
                a = i(64458),
                o = i(7413);
            i(55982), i(38654), i(99361), i(20719), i(12233), t.postLiveStreamingNotify = async (e, t = {}) => {
                e.setMethod(a.APIMethods.POST);
                let i = t.notify ? ? !0,
                    r = `${n.APIConstants.LIVE_STREAMING_NOTIFY}?notify=${i}`;
                return o.apiWrapper(r, e)
            }
        },
        67808: (e, t, i) => {
            i.d(t, {
                Ay: () => s,
                fx: () => l,
                rg: () => c
            });
            var n = i(14232);

            function a() {
                return (a = Object.assign || function(e) {
                    for (var t = 1; t < arguments.length; t++) {
                        var i = arguments[t];
                        for (var n in i) Object.prototype.hasOwnProperty.call(i, n) && (e[n] = i[n])
                    }
                    return e
                }).apply(this, arguments)
            }
            var o = function(e) {
                    var t = (0, n.useRef)(e);
                    return t.current = e, t
                },
                r = function(e, t) {
                    var i;
                    return function() {
                        for (var n = this, a = arguments.length, o = Array(a), r = 0; r < a; r++) o[r] = arguments[r];
                        null !== i && (clearTimeout(i), i = null), i = setTimeout(function() {
                            return e.apply(n, o)
                        }, t)
                    }
                },
                s = function(e) {
                    var t = void 0 === e ? {} : e,
                        i = t.requestOptions,
                        s = t.debounce,
                        l = t.cache,
                        c = void 0 === l ? 86400 : l,
                        d = t.cacheKey,
                        p = void 0 === d ? "upa" : d,
                        f = t.googleMaps,
                        h = t.callbackName,
                        u = t.defaultValue,
                        g = t.initOnMount,
                        m = void 0 === g || g,
                        x = (0, n.useState)(!1),
                        w = x[0],
                        b = x[1],
                        y = (0, n.useState)(void 0 === u ? "" : u),
                        v = y[0],
                        j = y[1],
                        C = (0, n.useState)({
                            loading: !1,
                            status: "",
                            data: []
                        }),
                        k = C[0],
                        A = C[1],
                        I = (0, n.useRef)(),
                        L = o(i),
                        E = o(f),
                        S = (0, n.useCallback)(function() {
                            if (!I.current) {
                                var e, t = window.google,
                                    i = E.current,
                                    n = (null == i ? void 0 : i.places) || (null == t || null == (e = t.maps) ? void 0 : e.places);
                                if (!n) return void console.error("\uD83D\uDCA1 use-places-autocomplete: Google Maps Places API library must be loaded. See: https://github.com/wellyshen/use-places-autocomplete#load-the-library");
                                I.current = new n.AutocompleteService, b(!0)
                            }
                        }, [E]),
                        M = (0, n.useCallback)(function() {
                            A({
                                loading: !1,
                                status: "",
                                data: []
                            })
                        }, []),
                        _ = (0, n.useCallback)(function(e) {
                            void 0 === e && (e = p);
                            try {
                                sessionStorage.removeItem(e)
                            } catch (e) {}
                        }, [p]),
                        R = (0, n.useCallback)(r(function(e) {
                            if (!e) return void M();
                            A(function(e) {
                                return a({}, e, {
                                    loading: !0
                                })
                            });
                            var t, i = {};
                            try {
                                i = JSON.parse(sessionStorage.getItem(p) || "{}")
                            } catch (e) {}
                            c && (i = Object.keys(i).reduce(function(e, t) {
                                return i[t].maxAge - Date.now() >= 0 && (e[t] = i[t]), e
                            }, {}))[e] ? A({
                                loading: !1,
                                status: "OK",
                                data: i[e].data
                            }) : null == (t = I.current) || t.getPlacePredictions(a({}, L.current, {
                                input: e
                            }), function(t, n) {
                                if (A({
                                        loading: !1,
                                        status: n,
                                        data: t || []
                                    }), c && "OK" === n) {
                                    i[e] = {
                                        data: t,
                                        maxAge: Date.now() + 1e3 * c
                                    };
                                    try {
                                        sessionStorage.setItem(p, JSON.stringify(i))
                                    } catch (e) {}
                                }
                            })
                        }, void 0 === s ? 200 : s), [c, p, M, L]),
                        z = (0, n.useCallback)(function(e, t) {
                            void 0 === t && (t = !0), j(e), I.current && t && R(e)
                        }, [R]);
                    return (0, n.useEffect)(function() {
                        if (!m) return function() {
                            return null
                        };
                        var e = window.google;
                        return E.current || null != e && e.maps || !h ? S() : window[h] = S,
                            function() {
                                window[h] && delete window[h]
                            }
                    }, [h, E, S, m]), {
                        ready: w,
                        value: v,
                        suggestions: k,
                        setValue: z,
                        clearSuggestions: M,
                        clearCache: _,
                        init: S
                    }
                },
                l = function(e) {
                    var t = new window.google.maps.Geocoder;
                    return new Promise(function(i, n) {
                        t.geocode(e, function(t, a) {
                            "OK" !== a && n(a), !e.address && e.componentRestrictions && (console.error("\uD83D\uDCA1 use-places-autocomplete: Please provide an address when using getGeocode() with the componentRestrictions."), i(t)), i(t)
                        })
                    })
                },
                c = function(e) {
                    var t = e.geometry.location,
                        i = t.lat,
                        n = t.lng;
                    return {
                        lat: i(),
                        lng: n()
                    }
                }
        },
        80649: (e, t, i) => {
            i.r(t), i.d(t, {
                default: () => nI
            });
            var n = i(37876),
                a = i(14232),
                o = i(18847),
                r = i.n(o),
                s = i(98854),
                l = i(77328),
                c = i.n(l),
                d = i(87664),
                p = i(48569),
                f = i(50005),
                h = i(96346),
                u = i(4254),
                g = i(14068),
                m = i(53165),
                x = i(89099),
                w = i(58744),
                b = i(16209),
                y = i(95954),
                v = i(39161),
                j = i(81191),
                C = i(98292),
                k = i(24463);
            let A = C.Ay.div.withConfig({
                    componentId: "sc-fbce211a-0"
                })(["position:absolute;inset:0;"]),
                I = C.Ay.section.withConfig({
                    componentId: "sc-fbce211a-1"
                })(['position:relative;width:100%;aspect-ratio:16 / 9;min-height:520px;overflow:hidden;background-color:#080808;font-family:var(--font-gantari),"Founders Grotesk Regular",sans-serif;']),
                L = C.Ay.div.withConfig({
                    componentId: "sc-fbce211a-2"
                })(['position:absolute;inset:0;video,img{width:100%;height:100%;object-fit:cover;display:block;}video{object-position:center top;}&::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0.28) 0%,rgba(0,0,0,0) 30%);}']),
                E = (0, C.Ay)(k.P).attrs({
                    variant: "text",
                    tone: "light",
                    size: "large"
                }).withConfig({
                    componentId: "sc-fbce211a-3"
                })(["position:absolute;left:clamp(24px,4.63vw,80px);bottom:clamp(24px,4.63vw,80px);max-width:calc(100% - clamp(200px,28vw,360px));"]),
                S = C.Ay.div.withConfig({
                    componentId: "sc-fbce211a-4"
                })(["position:absolute;right:clamp(24px,4.63vw,80px);bottom:clamp(24px,4.63vw,80px);display:flex;align-items:center;gap:clamp(12px,1.16vw,20px);z-index:2;"]),
                M = C.Ay.div.withConfig({
                    componentId: "sc-fbce211a-5"
                })(["display:flex;align-items:center;box-sizing:border-box;gap:", ";height:", ";padding:", ";border-radius:1px;background-color:rgba(8,8,8,0.5);backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);"], ({
                    $variant: e = "video"
                }) => "nav" === e ? "20px" : "12px", ({
                    $variant: e = "video"
                }) => "video" === e ? "52px" : "auto", ({
                    $variant: e = "video"
                }) => "nav" === e ? "12px 16px" : "12px"),
                _ = C.Ay.button.withConfig({
                    componentId: "sc-fbce211a-6"
                })(["display:flex;align-items:center;justify-content:center;width:", ";height:", ";padding:0;border:none;background:none;color:#ffffff;cursor:pointer;svg{width:100%;height:100%;}&:focus-visible{outline:2px solid #ffffff;outline-offset:3px;}"], ({
                    $size: e = "nav"
                }) => "video" === e ? "28px" : "24px", ({
                    $size: e = "nav"
                }) => "video" === e ? "28px" : "24px"),
                R = C.Ay.span.withConfig({
                    componentId: "sc-fbce211a-7"
                })(["display:block;width:1px;height:28px;flex-shrink:0;background-color:#ffffff;"]),
                z = C.Ay.span.withConfig({
                    componentId: "sc-fbce211a-8"
                })(["position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;"]),
                D = ({
                    title: e,
                    titleId: t,
                    ...i
                }) => (0, n.jsxs)("svg", {
                    width: "1em",
                    height: "1em",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg",
                    "aria-labelledby": t,
                    ...i,
                    children: [e ? (0, n.jsx)("title", {
                        id: t,
                        children: e
                    }) : null, (0, n.jsx)("path", {
                        d: "M6 8 2 12l4 4",
                        stroke: "currentColor",
                        strokeWidth: 1.5,
                        strokeLinejoin: "round"
                    }), (0, n.jsx)("path", {
                        d: "M22 12H2",
                        stroke: "currentColor",
                        strokeWidth: 1.5,
                        strokeLinejoin: "round"
                    })]
                });
            var T = i(80763),
                $ = i(35134),
                O = i(31686);
            let P = ({
                    title: e,
                    titleId: t,
                    ...i
                }) => (0, n.jsxs)("svg", {
                    width: "1em",
                    height: "1em",
                    viewBox: "0 0 28 28",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg",
                    "aria-labelledby": t,
                    ...i,
                    children: [e ? (0, n.jsx)("title", {
                        id: t,
                        children: e
                    }) : null, (0, n.jsx)("path", {
                        d: "M6.25 4.375L23.75 23.625",
                        stroke: "currentColor",
                        strokeWidth: 1.25,
                        strokeLinecap: "round",
                        strokeLinejoin: "round"
                    }), (0, n.jsx)("path", {
                        d: "M9.75 9.625V18.375",
                        stroke: "currentColor",
                        strokeWidth: 1.25,
                        strokeLinecap: "round",
                        strokeLinejoin: "round"
                    }), (0, n.jsx)("path", {
                        d: "M22 11.6885C22.5629 12.3276 22.8735 13.1501 22.8735 14.0018C22.8735 14.8534 22.5629 15.6759 22 16.315",
                        stroke: "currentColor",
                        strokeWidth: 1.25,
                        strokeLinecap: "round",
                        strokeLinejoin: "round"
                    }), (0, n.jsx)("path", {
                        d: "M17.625 16.8881V24.5006L9.75 18.3756H4.5C4.26794 18.3756 4.04538 18.2834 3.88128 18.1193C3.71719 17.9552 3.625 17.7327 3.625 17.5006V10.5006C3.625 10.2685 3.71719 10.046 3.88128 9.88187C4.04538 9.71777 4.26794 9.62559 4.5 9.62559H9.75L10.4959 9.0459",
                        stroke: "currentColor",
                        strokeWidth: 1.25,
                        strokeLinecap: "round",
                        strokeLinejoin: "round"
                    }), (0, n.jsx)("path", {
                        d: "M13.2656 6.88953L17.6242 3.5V11.6845",
                        stroke: "currentColor",
                        strokeWidth: 1.25,
                        strokeLinecap: "round",
                        strokeLinejoin: "round"
                    }), (0, n.jsx)("path", {
                        d: "M25.2451 8.75C26.5365 10.1938 27.2504 12.0629 27.2504 14C27.2504 15.9371 26.5365 17.8062 25.2451 19.25",
                        stroke: "currentColor",
                        strokeWidth: 1.25,
                        strokeLinecap: "round",
                        strokeLinejoin: "round"
                    })]
                }),
                N = ({
                    title: e,
                    titleId: t,
                    ...i
                }) => (0, n.jsxs)("svg", {
                    width: "1em",
                    height: "1em",
                    viewBox: "0 0 28 28",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg",
                    "aria-labelledby": t,
                    ...i,
                    children: [e ? (0, n.jsx)("title", {
                        id: t,
                        children: e
                    }) : null, (0, n.jsx)("path", {
                        d: "M9.75 18.375H4.5C4.26794 18.375 4.04538 18.2828 3.88128 18.1187C3.71719 17.9546 3.625 17.7321 3.625 17.5V10.5C3.625 10.2679 3.71719 10.0454 3.88128 9.88128C4.04538 9.71719 4.26794 9.625 4.5 9.625H9.75L17.625 3.5V24.5L9.75 18.375Z",
                        stroke: "currentColor",
                        strokeWidth: 1.25,
                        strokeLinecap: "round",
                        strokeLinejoin: "round"
                    }), (0, n.jsx)("path", {
                        d: "M9.75 9.625V18.375",
                        stroke: "currentColor",
                        strokeWidth: 1.25,
                        strokeLinecap: "round",
                        strokeLinejoin: "round"
                    }), (0, n.jsx)("path", {
                        d: "M22 11.6875C22.5629 12.3266 22.8735 13.1491 22.8735 14.0008C22.8735 14.8525 22.5629 15.6749 22 16.3141",
                        stroke: "currentColor",
                        strokeWidth: 1.25,
                        strokeLinecap: "round",
                        strokeLinejoin: "round"
                    }), (0, n.jsx)("path", {
                        d: "M25.2451 8.75C26.5365 10.1938 27.2504 12.0629 27.2504 14C27.2504 15.9371 26.5365 17.8062 25.2451 19.25",
                        stroke: "currentColor",
                        strokeWidth: 1.25,
                        strokeLinecap: "round",
                        strokeLinejoin: "round"
                    })]
                }),
                F = 7e3,
                G = a.memo(({
                    slides: e,
                    autoPlayIntervalMs: t = F
                }) => {
                    let [i, o] = (0, a.useState)(0), [r, s] = (0, a.useState)(!0), [l, c] = (0, a.useState)(!1), [d, p] = (0, a.useState)(!1), [f, h] = (0, a.useState)(!0), [u, g] = (0, a.useState)(!0), m = (0, a.useRef)(null), x = (0, a.useRef)(null), w = e.length, b = w > 0 ? e[i] : void 0, y = b ? .mediaType === "video", v = w > 1 && !d && f && !y;
                    (0, a.useEffect)(() => {
                        let e = window.matchMedia("(prefers-reduced-motion: reduce)");
                        p(e.matches);
                        let t = e => p(e.matches);
                        return e.addEventListener("change", t), () => e.removeEventListener("change", t)
                    }, []), (0, a.useEffect)(() => {
                        let e = () => h(!document.hidden);
                        return document.addEventListener("visibilitychange", e), () => document.removeEventListener("visibilitychange", e)
                    }, []), (0, a.useEffect)(() => {
                        let e = m.current;
                        if (!e || !("IntersectionObserver" in window)) return;
                        let t = new IntersectionObserver(([e]) => {
                            g(!!e ? .isIntersecting)
                        });
                        return t.observe(e), () => t.disconnect()
                    }, []);
                    let j = (0, a.useCallback)(() => {
                            w < 1 || (o(e => (e - 1 + w) % w), c(!1))
                        }, [w]),
                        C = (0, a.useCallback)(() => {
                            w < 1 || (o(e => (e + 1) % w), c(!1))
                        }, [w]),
                        k = (0, a.useCallback)(() => {
                            if (!l && !d && f && u) {
                                if (w <= 1) {
                                    let e = x.current;
                                    if (!e) return;
                                    e.currentTime = 0, e.play().catch(() => {});
                                    return
                                }
                                C()
                            }
                        }, [C, u, l, f, d, w]);
                    (0, a.useEffect)(() => {
                        if (!v) return;
                        let e = window.setInterval(() => {
                            C()
                        }, t);
                        return () => window.clearInterval(e)
                    }, [v, t, C]), (0, a.useEffect)(() => {
                        let e = x.current;
                        if (e && !d) {
                            if (l || !u) return void e.pause();
                            e.play().catch(() => {})
                        }
                    }, [i, u, d, l]);
                    let I = (0, a.useCallback)(() => s(e => !e), []),
                        G = (0, a.useCallback)(() => {
                            c(e => !e)
                        }, []),
                        H = (0, a.useCallback)(e => {
                            "ArrowLeft" === e.key ? (e.preventDefault(), j()) : "ArrowRight" === e.key && (e.preventDefault(), C())
                        }, [C, j]);
                    return 0 === w ? null : (0, n.jsxs)(A, {
                        ref: m,
                        role: "region",
                        "aria-roledescription": "carousel",
                        "aria-label": "Featured collections",
                        tabIndex: 0,
                        onKeyDown: H,
                        children: [b && (0, n.jsx)(L, {
                            role: "group",
                            "aria-roledescription": "slide",
                            "aria-label": `${i+1} of ${w}`,
                            "data-analytics-view": `${b.id}.view`,
                            "data-analytics-target-id": b.id,
                            "data-analytics-target-name": b.alt,
                            "data-analytics-position": i + 1,
                            "data-analytics-media-type": b.mediaType,
                            children: "video" === b.mediaType ? (0, n.jsx)("video", {
                                ref: x,
                                src: b.src,
                                poster: b.poster,
                                muted: r,
                                playsInline: !0,
                                preload: "auto",
                                "aria-label": b.alt,
                                onEnded: k
                            }) : (0, n.jsx)("img", {
                                src: b.src,
                                alt: b.alt,
                                loading: "eager"
                            })
                        }, b.id), (0, n.jsx)(z, {
                            "aria-live": "polite",
                            children: b ? `Showing slide ${i+1} of ${w}: ${b.alt}` : ""
                        }), b && (0, n.jsx)(E, {
                            href: b.cta.href,
                            "data-analytics-action": `${b.id}.click`,
                            "data-analytics-target-id": b.id,
                            "data-analytics-target-name": b.cta.label,
                            "data-analytics-position": i + 1,
                            "data-analytics-media-type": b.mediaType,
                            children: b.cta.label
                        }), (0, n.jsxs)(S, {
                            "data-hero-media-controls": !0,
                            children: [b ? .mediaType === "video" && (0, n.jsxs)(M, {
                                $variant: "video",
                                children: [(0, n.jsx)(_, {
                                    type: "button",
                                    $size: "video",
                                    onClick: G,
                                    "aria-pressed": !l,
                                    "aria-label": l ? "Play video" : "Pause video",
                                    "data-analytics-action": l ? "video-play.click" : "video-pause.click",
                                    "data-analytics-target-id": l ? "video-play" : "video-pause",
                                    children: l ? (0, n.jsx)(O.A, {
                                        "aria-hidden": "true",
                                        focusable: "false"
                                    }) : (0, n.jsx)($.A, {
                                        "aria-hidden": "true",
                                        focusable: "false"
                                    })
                                }), (0, n.jsx)(R, {
                                    "aria-hidden": "true"
                                }), (0, n.jsx)(_, {
                                    type: "button",
                                    $size: "video",
                                    onClick: I,
                                    "aria-pressed": r,
                                    "aria-label": r ? "Unmute video" : "Mute video",
                                    "data-analytics-action": r ? "unmute.click" : "mute.click",
                                    "data-analytics-target-id": r ? "unmute" : "mute",
                                    children: r ? (0, n.jsx)(P, {
                                        "aria-hidden": "true",
                                        focusable: "false"
                                    }) : (0, n.jsx)(N, {
                                        "aria-hidden": "true",
                                        focusable: "false"
                                    })
                                })]
                            }), w > 1 && (0, n.jsxs)(M, {
                                $variant: "nav",
                                children: [(0, n.jsx)(_, {
                                    type: "button",
                                    onClick: j,
                                    "aria-label": "Previous slide",
                                    "data-analytics-action": "previous.click",
                                    "data-analytics-target-id": "previous",
                                    children: (0, n.jsx)(D, {
                                        "aria-hidden": "true",
                                        focusable: "false"
                                    })
                                }), (0, n.jsx)(_, {
                                    type: "button",
                                    onClick: C,
                                    "aria-label": "Next slide",
                                    "data-analytics-action": "next.click",
                                    "data-analytics-target-id": "next",
                                    children: (0, n.jsx)(T.A, {
                                        "aria-hidden": "true",
                                        focusable: "false"
                                    })
                                })]
                            })]
                        })]
                    })
                }),
                H = a.memo(({
                    data: e
                }) => (0, n.jsx)(I, {
                    id: j.gl,
                    "aria-label": "Hero",
                    "data-analytics-section": "hero",
                    "data-analytics-view": "section.view",
                    children: (0, n.jsx)(G, {
                        slides: e.slides,
                        autoPlayIntervalMs: e.autoPlayIntervalMs
                    })
                }));
            var W = i(48230),
                V = i.n(W),
                U = i(54587),
                B = i.n(U),
                Y = i(6691);
            let K = C.Ay.div.withConfig({
                    componentId: "sc-f461fab5-0"
                })(["position:relative;width:100%;max-width:var(--dh-max-width,", "px);margin:0 auto;overflow:hidden;height:", "px;"], 1728, ({
                    $height: e
                }) => Math.round(e)),
                J = C.Ay.div.withConfig({
                    componentId: "sc-f461fab5-1"
                })(["width:", "px;transform-origin:top left;transform:scale(", ");"], 1728, ({
                    $scale: e
                }) => e),
                X = ({
                    designHeight: e,
                    children: t
                }) => {
                    let i = (0, a.useRef)(null),
                        [o, r] = (0, a.useState)(1);
                    return (0, a.useEffect)(() => {
                        let e = i.current;
                        if (!e) return;
                        let t = () => {
                            let t = e.getBoundingClientRect().width;
                            t > 0 && r(t / 1728)
                        };
                        t();
                        let n = new ResizeObserver(t);
                        return n.observe(e), () => n.disconnect()
                    }, []), (0, n.jsx)(K, {
                        ref: i,
                        $height: e * o,
                        children: (0, n.jsx)(J, {
                            $scale: o,
                            children: t
                        })
                    })
                },
                Z = C.Ay.section.withConfig({
                    componentId: "sc-e355e744-0"
                })(['position:relative;width:100%;max-width:var(--dh-max-width,1728px);margin:0 auto;background-color:#fffefc;font-family:var(--font-gantari),"Founders Grotesk Regular",sans-serif;']),
                q = C.Ay.p.withConfig({
                    componentId: "sc-e355e744-1"
                })(["position:absolute;left:64px;top:80px;margin:0;font-weight:400;font-size:16px;line-height:20px;letter-spacing:0.64px;text-transform:uppercase;color:#080808;"]),
                Q = C.Ay.h2.withConfig({
                    componentId: "sc-e355e744-2"
                })(["position:absolute;left:64px;top:100px;margin:0;display:flex;align-items:center;gap:8px;font-family:var(--font-playfair-display),Georgia,serif;font-weight:700;font-size:70px;line-height:84px;letter-spacing:-2px;color:#080808;white-space:nowrap;em{font-style:italic;font-weight:500;}"]),
                ee = C.Ay.div.withConfig({
                    componentId: "sc-e355e744-3"
                })(["position:absolute;left:64px;right:62px;top:216px;display:flex;align-items:center;gap:64px;padding:0 16px 24px;border-bottom:1px solid #080808;box-sizing:border-box;"]),
                et = C.Ay.button.withConfig({
                    componentId: "sc-e355e744-4"
                })(["display:block;padding:0;border:none;background:none;cursor:pointer;font-family:inherit;font-size:32px;line-height:40px;letter-spacing:-0.64px;white-space:nowrap;text-align:left;color:", ";font-weight:", ";&:focus-visible{outline:2px solid currentColor;outline-offset:4px;}"], ({
                    $active: e
                }) => e ? "#080808" : "#666666", ({
                    $active: e
                }) => e ? 600 : 400),
                ei = C.Ay.div.withConfig({
                    componentId: "sc-e355e744-5"
                })(["display:none;"]),
                en = C.Ay.div.withConfig({
                    componentId: "sc-e355e744-6"
                })(["position:absolute;left:64px;top:320px;width:881px;height:572px;overflow:hidden;"]),
                ea = (0, C.i7)(["from{opacity:0;transform:scale(1.06) translateY(6px);}to{opacity:1;transform:scale(1) translateY(0);}"]),
                eo = C.Ay.div.withConfig({
                    componentId: "sc-e355e744-7"
                })(["position:absolute;inset:0;opacity:", ";img{object-fit:cover;}", ""], ({
                    $isPending: e
                }) => +!e, ({
                    $isEntering: e
                }) => e && (0, C.AH)(["animation:", " 700ms cubic-bezier(0.16,1,0.3,1) both;will-change:opacity,transform;"], ea)),
                er = C.Ay.p.withConfig({
                    componentId: "sc-e355e744-8"
                })(["position:absolute;left:1014px;top:320px;margin:0;font-weight:400;font-size:14px;line-height:16px;letter-spacing:0.56px;text-transform:uppercase;color:#000000;"]),
                es = C.Ay.h3.withConfig({
                    componentId: "sc-e355e744-9"
                })(["position:absolute;left:1014px;top:344px;margin:0;font-family:var(--font-playfair-display),Georgia,serif;font-weight:600;font-size:64px;line-height:normal;letter-spacing:-2.56px;color:#080808;white-space:nowrap;"]),
                el = C.Ay.div.withConfig({
                    componentId: "sc-e355e744-10"
                })(["position:absolute;left:1014px;top:428px;width:379px;font-weight:400;font-size:20px;line-height:28px;letter-spacing:-0.4px;color:#333333;p{margin:0;}"]),
                ec = (0, C.Ay)(k.P).attrs({
                    variant: "text",
                    tone: "dark",
                    size: "small"
                }).withConfig({
                    componentId: "sc-e355e744-11"
                })(["position:absolute;left:1014px;top:540px;"]),
                ed = C.Ay.div.withConfig({
                    componentId: "sc-e355e744-12"
                })(['--subcat-card-width:205px;position:absolute;left:1009px;top:637px;right:64px;display:flex;align-items:flex-start;gap:20px;overflow-x:auto;overflow-y:hidden;scroll-behavior:smooth;scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;&[data-peek="true"]{--subcat-card-width:calc((100% - 92px) / 3);}&::-webkit-scrollbar{display:none;}']),
                ep = C.Ay.a.withConfig({
                    componentId: "sc-e355e744-13"
                })(["position:relative;flex:0 0 var(--subcat-card-width);width:var(--subcat-card-width);display:flex;flex-direction:column;gap:10px;text-decoration:none;&:focus-visible{outline:2px solid #080808;outline-offset:4px;}"]),
                ef = C.Ay.div.withConfig({
                    componentId: "sc-e355e744-14"
                })(["position:relative;width:100%;aspect-ratio:205 / 203;overflow:hidden;flex-shrink:0;img{object-fit:cover;}"]),
                eh = C.Ay.p.withConfig({
                    componentId: "sc-e355e744-15"
                })(["margin:0;font-weight:400;font-size:14px;line-height:16px;letter-spacing:0.56px;text-transform:uppercase;color:#000000;"]),
                eu = C.Ay.p.withConfig({
                    componentId: "sc-e355e744-16"
                })(["margin:0;font-weight:400;font-size:14px;line-height:16px;letter-spacing:0.56px;text-transform:uppercase;color:#000000;"]),
                eg = a.memo(({
                    id: e,
                    data: t
                }) => {
                    let {
                        eyebrow: i,
                        heading: o,
                        headingEmphasisWord: r,
                        tabs: s
                    } = t, l = `${e}-heading`, [c, d] = (0, a.useState)(s[0] ? .id), p = (0, a.useCallback)(e => {
                        let {
                            tabId: t
                        } = e.currentTarget.dataset;
                        t && d(t)
                    }, []), f = (0, a.useMemo)(() => s.find(e => e.id === c), [s, c]), h = f ? .content ? ? null, u = s.findIndex(e => e.id === c) + 1, g = (0, a.useRef)(0), [m, x] = (0, a.useState)(() => h ? [{
                        content: h,
                        isReady: !0,
                        key: g.current
                    }] : []);
                    (0, a.useEffect)(() => {
                        h && x(e => e[e.length - 1] ? .content === h ? e : (g.current += 1, [...e, {
                            content: h,
                            isReady: !1,
                            key: g.current
                        }]))
                    }, [h]);
                    let w = (0, a.useCallback)(e => {
                            let t = Number(e.currentTarget.dataset.heroLayerKey);
                            x(e => e.map(e => e.key === t ? { ...e,
                                isReady: !0
                            } : e))
                        }, []),
                        b = (0, a.useCallback)(e => {
                            let t = Number(e.currentTarget.dataset.heroLayerKey);
                            x(e => {
                                let i = e[e.length - 1];
                                return e.length < 2 || i ? .key !== t ? e : [i]
                            })
                        }, []),
                        y = o.split(r);
                    return (0, n.jsx)(Z, {
                        "aria-labelledby": l,
                        "data-analytics-section": e,
                        "data-analytics-view": "section.view",
                        children: (0, n.jsxs)(X, {
                            designHeight: 972,
                            children: [(0, n.jsx)(q, {
                                children: i
                            }), (0, n.jsxs)(Q, {
                                id: l,
                                children: [(0, n.jsx)("span", {
                                    children: y[0] ? .trim()
                                }), (0, n.jsx)("em", {
                                    children: r
                                }), (0, n.jsx)("span", {
                                    children: y[1] ? .trim()
                                })]
                            }), (0, n.jsx)(ee, {
                                role: "tablist",
                                "aria-label": i,
                                children: s.map((e, t) => (0, n.jsx)(et, {
                                    type: "button",
                                    role: "tab",
                                    "data-tab-id": e.id,
                                    "data-analytics-action": `tab-${e.id}.click`,
                                    "data-analytics-target-id": `tab-${e.id}`,
                                    "data-analytics-target-name": e.label,
                                    "data-analytics-position": t + 1,
                                    "aria-selected": e.id === c,
                                    $active: e.id === c,
                                    onClick: p,
                                    children: e.label
                                }, e.id))
                            }), (0, n.jsx)(ei, {
                                "aria-hidden": "true"
                            }), h && (0, n.jsxs)(n.Fragment, {
                                children: [(0, n.jsx)(en, {
                                    children: m.map((e, t) => {
                                        let i = t === m.length - 1;
                                        return (0, n.jsx)(eo, {
                                            $isEntering: t > 0 && e.isReady,
                                            $isPending: t > 0 && !e.isReady,
                                            "data-hero-layer-key": e.key,
                                            "aria-hidden": !i,
                                            onAnimationEnd: t > 0 && e.isReady ? b : void 0,
                                            children: (0, n.jsx)(B(), {
                                                src: e.content.image,
                                                alt: e.content.imageAlt,
                                                fill: !0,
                                                sizes: "881px",
                                                priority: 0 === t,
                                                "data-hero-layer-key": e.key,
                                                onLoad: w
                                            })
                                        }, e.key)
                                    })
                                }), (0, n.jsx)(er, {
                                    children: h.inFocusLabel
                                }), (0, n.jsx)(es, {
                                    children: h.heading
                                }), (0, n.jsx)(el, {
                                    children: (0, n.jsx)("p", {
                                        children: h.description
                                    })
                                }), (0, n.jsx)(ec, {
                                    href: h.cta.href,
                                    "data-analytics-action": `${c}-cta.click`,
                                    "data-analytics-target-id": `${c}-cta`,
                                    "data-analytics-target-name": h.cta.label,
                                    "data-analytics-position": u,
                                    children: h.cta.label
                                }), (0, n.jsx)(ed, {
                                    "aria-label": `${h.heading} categories`,
                                    "data-peek": h.subCategories.length > 3 ? "true" : void 0,
                                    children: h.subCategories.map((e, t) => (0, n.jsx)(V(), {
                                        href: (0, Y.A)(e.href),
                                        passHref: !0,
                                        legacyBehavior: !0,
                                        children: (0, n.jsxs)(ep, {
                                            "data-analytics-view": `${e.id}.view`,
                                            "data-analytics-action": `${e.id}.click`,
                                            "data-analytics-target-id": e.id,
                                            "data-analytics-target-name": e.label,
                                            "data-analytics-position": t + 1,
                                            children: [(0, n.jsx)(ef, {
                                                children: (0, n.jsx)(B(), {
                                                    src: e.image,
                                                    alt: e.label,
                                                    fill: !0,
                                                    sizes: "(min-width: 1200px) 189px, 205px"
                                                })
                                            }), (0, n.jsx)(eh, {
                                                children: e.label
                                            }), (0, n.jsx)(eu, {
                                                children: "Explore"
                                            })]
                                        })
                                    }, e.id))
                                }, c)]
                            })]
                        })
                    })
                }),
                em = ({
                    title: e,
                    titleId: t,
                    ...i
                }) => (0, n.jsxs)("svg", {
                    width: "1em",
                    height: "1em",
                    viewBox: "14 14 24 24",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg",
                    "aria-labelledby": t,
                    ...i,
                    children: [e ? (0, n.jsx)("title", {
                        id: t,
                        children: e
                    }) : null, (0, n.jsx)("path", {
                        d: "M30.6667 21.3333L36.5 15.5M36.5 21.3333V15.5H30.6667M21.3333 21.3333L15.5 15.5M21.3333 15.5L15.5 15.5L15.5 21.3333M21.3333 30.6667L15.5 36.5M15.5 30.6667L15.5 36.5H21.3333M30.6667 30.6667L36.5 36.5M30.6667 36.5H36.5V30.6667",
                        stroke: "currentColor",
                        strokeWidth: 1.25,
                        strokeLinejoin: "round"
                    })]
                }),
                ex = ({
                    title: e,
                    titleId: t,
                    ...i
                }) => (0, n.jsxs)("svg", {
                    width: "1em",
                    height: "1em",
                    viewBox: "14 14 24 24",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg",
                    "aria-labelledby": t,
                    ...i,
                    children: [e ? (0, n.jsx)("title", {
                        id: t,
                        children: e
                    }) : null, (0, n.jsx)("path", {
                        d: "M36.5 15.5L30.6667 21.3333M30.6667 15.5V21.3333H36.5",
                        stroke: "currentColor",
                        strokeWidth: 1.25,
                        strokeLinecap: "round",
                        strokeLinejoin: "round"
                    }), (0, n.jsx)("path", {
                        d: "M15.5 15.5L21.3333 21.3333M21.3333 15.5V21.3333H15.5",
                        stroke: "currentColor",
                        strokeWidth: 1.25,
                        strokeLinecap: "round",
                        strokeLinejoin: "round"
                    }), (0, n.jsx)("path", {
                        d: "M15.5 36.5L21.3333 30.6667M21.3333 36.5V30.6667H15.5",
                        stroke: "currentColor",
                        strokeWidth: 1.25,
                        strokeLinecap: "round",
                        strokeLinejoin: "round"
                    }), (0, n.jsx)("path", {
                        d: "M36.5 36.5L30.6667 30.6667M30.6667 36.5V30.6667H36.5",
                        stroke: "currentColor",
                        strokeWidth: 1.25,
                        strokeLinecap: "round",
                        strokeLinejoin: "round"
                    })]
                }),
                ew = ({
                    title: e,
                    titleId: t,
                    ...i
                }) => (0, n.jsxs)("svg", {
                    width: "1em",
                    height: "1em",
                    viewBox: "14 14 24 24",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg",
                    "aria-labelledby": t,
                    ...i,
                    children: [e ? (0, n.jsx)("title", {
                        id: t,
                        children: e
                    }) : null, (0, n.jsx)("path", {
                        d: "M21.75 30.375H16.5C16.2679 30.375 16.0454 30.2828 15.8813 30.1187C15.7172 29.9546 15.625 29.7321 15.625 29.5V22.5C15.625 22.2679 15.7172 22.0454 15.8813 21.8813C16.0454 21.7172 16.2679 21.625 16.5 21.625H21.75L29.625 15.5V36.5L21.75 30.375Z",
                        stroke: "currentColor",
                        strokeWidth: 1.25,
                        strokeLinecap: "round",
                        strokeLinejoin: "round"
                    }), (0, n.jsx)("path", {
                        d: "M21.75 21.625V30.375",
                        stroke: "currentColor",
                        strokeWidth: 1.25,
                        strokeLinecap: "round",
                        strokeLinejoin: "round"
                    }), (0, n.jsx)("path", {
                        d: "M34 23.6875C34.5629 24.3266 34.8735 25.1491 34.8735 26.0008C34.8735 26.8525 34.5629 27.6749 34 28.3141",
                        stroke: "currentColor",
                        strokeWidth: 1.25,
                        strokeLinecap: "round",
                        strokeLinejoin: "round"
                    }), (0, n.jsx)("path", {
                        d: "M37.2451 20.75C38.5365 22.1938 39.2504 24.0629 39.2504 26C39.2504 27.9371 38.5365 29.8062 37.2451 31.25",
                        stroke: "currentColor",
                        strokeWidth: 1.25,
                        strokeLinecap: "round",
                        strokeLinejoin: "round"
                    })]
                }),
                eb = ({
                    title: e,
                    titleId: t,
                    ...i
                }) => (0, n.jsxs)("svg", {
                    width: "1em",
                    height: "1em",
                    viewBox: "14 14 24 24",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg",
                    "aria-labelledby": t,
                    ...i,
                    children: [e ? (0, n.jsx)("title", {
                        id: t,
                        children: e
                    }) : null, (0, n.jsx)("path", {
                        d: "M21.75 30.375H16.5C16.2679 30.375 16.0454 30.2828 15.8813 30.1187C15.7172 29.9546 15.625 29.7321 15.625 29.5V22.5C15.625 22.2679 15.7172 22.0454 15.8813 21.8813C16.0454 21.7172 16.2679 21.625 16.5 21.625H21.75L29.625 15.5V36.5L21.75 30.375Z",
                        stroke: "currentColor",
                        strokeWidth: 1.25,
                        strokeLinecap: "round",
                        strokeLinejoin: "round"
                    }), (0, n.jsx)("path", {
                        d: "M21.75 21.625V30.375",
                        stroke: "currentColor",
                        strokeWidth: 1.25,
                        strokeLinecap: "round",
                        strokeLinejoin: "round"
                    })]
                });
            var ey = i(28886),
                ev = i(60671),
                ej = i(5770),
                eC = i(86722),
                ek = i(14877),
                eA = i(50586),
                eI = i(20058),
                eL = i(20115);
            let eE = ({
                    title: e,
                    titleId: t,
                    ...i
                }) => (0, n.jsxs)("svg", {
                    width: "1em",
                    height: "1em",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg",
                    "aria-labelledby": t,
                    ...i,
                    children: [e ? (0, n.jsx)("title", {
                        id: t,
                        children: e
                    }) : null, (0, n.jsx)("path", {
                        d: "M18 8 22 12 18 16",
                        stroke: "currentColor",
                        strokeWidth: 1.5,
                        strokeLinejoin: "round"
                    }), (0, n.jsx)("path", {
                        d: "M2 12h20",
                        stroke: "currentColor",
                        strokeWidth: 1.5,
                        strokeLinejoin: "round"
                    })]
                }),
                eS = C.Ay.div.withConfig({
                    componentId: "sc-6f3abb85-0"
                })(["width:100%;"]),
                eM = C.Ay.div.withConfig({
                    componentId: "sc-6f3abb85-1"
                })(["display:flex;gap:", "px;margin-top:", "px;padding:", ";overflow-x:auto;overflow-y:hidden;scroll-behavior:smooth;scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;&::-webkit-scrollbar{display:none;}"], ({
                    $itemGap: e
                }) => e, ({
                    $viewportMarginTop: e
                }) => e, ({
                    $viewportPadding: e
                }) => e),
                e_ = C.Ay.div.withConfig({
                    componentId: "sc-6f3abb85-2"
                })(["display:flex;align-items:center;justify-content:flex-end;gap:", "px;margin-top:", "px;padding:", ";"], ({
                    $controlsGap: e
                }) => e, ({
                    $controlsMarginTop: e
                }) => e, ({
                    $controlsPadding: e
                }) => e),
                eR = C.Ay.button.withConfig({
                    componentId: "sc-6f3abb85-3"
                })(["display:flex;align-items:center;justify-content:center;width:24px;height:24px;padding:0;border:none;background:none;color:#080808;cursor:pointer;transition:color 300ms ease;&:disabled{color:#e5e5e5;cursor:default;}svg{width:100%;height:100%;}&:focus-visible{outline:2px solid currentColor;outline-offset:3px;}"]),
                ez = C.Ay.div.withConfig({
                    componentId: "sc-6f3abb85-4"
                })(["width:1px;height:24px;background-color:#e5e5e5;"]),
                eD = 20,
                eT = 75,
                e$ = 16,
                eO = 48,
                eP = "0 clamp(24px, 3.7vw, 64px)",
                eN = {
                    canScrollLeft: !1,
                    canScrollRight: !1
                },
                eF = a.memo(({
                    children: e,
                    ariaLabel: t,
                    previousButtonAriaLabel: i,
                    nextButtonAriaLabel: o,
                    resetKey: r,
                    className: s,
                    itemGap: l = eD,
                    viewportMarginTop: c = eT,
                    viewportPadding: d = eP,
                    controlsGap: p = e$,
                    controlsMarginTop: f = eO,
                    controlsPadding: h = eP,
                    scrollMode: u = "end"
                }) => {
                    let g = (0, a.useRef)(null),
                        [m, x] = (0, a.useState)(eN),
                        w = (0, a.useCallback)(() => {
                            let e = g.current;
                            if (!e) return;
                            let t = (e => {
                                let {
                                    scrollLeft: t,
                                    scrollWidth: i,
                                    clientWidth: n
                                } = e;
                                return {
                                    canScrollLeft: t > 2,
                                    canScrollRight: t < Math.max(0, i - n) - 2
                                }
                            })(e);
                            x(e => e.canScrollLeft === t.canScrollLeft && e.canScrollRight === t.canScrollRight ? e : t)
                        }, []),
                        b = (0, a.useCallback)(() => {
                            let e = g.current;
                            if (e) {
                                if ("page" === u) {
                                    let t = Math.max(.85 * e.clientWidth, 1);
                                    e.scrollBy({
                                        left: -t,
                                        behavior: "smooth"
                                    });
                                    return
                                }
                                e.scrollTo({
                                    left: 0,
                                    behavior: "smooth"
                                })
                            }
                        }, [u]),
                        y = (0, a.useCallback)(() => {
                            let e = g.current;
                            if (!e) return;
                            if ("page" === u) {
                                let t = Math.max(.85 * e.clientWidth, 1);
                                e.scrollBy({
                                    left: t,
                                    behavior: "smooth"
                                });
                                return
                            }
                            let t = Math.max(0, e.scrollWidth - e.clientWidth);
                            e.scrollTo({
                                left: t,
                                behavior: "smooth"
                            })
                        }, [u]);
                    return (0, a.useEffect)(() => {
                        let e = g.current;
                        if (!e) return;
                        e.scrollLeft = 0, w(), e.addEventListener("scroll", w, {
                            passive: !0
                        }), window.addEventListener("resize", w);
                        let t = "u" > typeof ResizeObserver ? new ResizeObserver(w) : null,
                            i = () => {
                                t ? .disconnect(), t ? .observe(e), Array.from(e.children).forEach(e => t ? .observe(e))
                            };
                        i();
                        let n = "u" > typeof MutationObserver ? new MutationObserver(() => {
                            i(), w()
                        }) : null;
                        return n ? .observe(e, {
                            childList: !0,
                            subtree: !0
                        }), () => {
                            e.removeEventListener("scroll", w), window.removeEventListener("resize", w), t ? .disconnect(), n ? .disconnect()
                        }
                    }, [r, w]), (0, n.jsxs)(eS, {
                        className: s,
                        children: [(0, n.jsx)(eM, {
                            ref: g,
                            role: "region",
                            "aria-label": t,
                            $itemGap: l,
                            $viewportMarginTop: c,
                            $viewportPadding: d,
                            children: e
                        }), (0, n.jsxs)(e_, {
                            $controlsGap: p,
                            $controlsMarginTop: f,
                            $controlsPadding: h,
                            children: [(0, n.jsx)(eR, {
                                type: "button",
                                "aria-label": i,
                                onClick: b,
                                disabled: !m.canScrollLeft,
                                children: (0, n.jsx)(D, {
                                    "aria-hidden": "true",
                                    focusable: "false"
                                })
                            }), (0, n.jsx)(ez, {
                                "aria-hidden": "true"
                            }), (0, n.jsx)(eR, {
                                type: "button",
                                "aria-label": o,
                                onClick: y,
                                disabled: !m.canScrollRight,
                                children: (0, n.jsx)(eE, {
                                    "aria-hidden": "true",
                                    focusable: "false"
                                })
                            })]
                        })]
                    })
                }),
                eG = "#280000",
                eH = "#F7E0BF",
                eW = "#EFE2BD",
                eV = "#080808",
                eU = C.Ay.section.withConfig({
                    componentId: "sc-2a1db55-0"
                })(["position:relative;width:100%;max-width:var(--dh-max-width,1728px);margin:0 auto;padding:clamp(40px,4.2vw,72px);display:flex;flex-direction:column;gap:clamp(48px,4.6vw,80px);background-color:", ";color:", ';font-family:var(--font-gantari),"Founders Grotesk Regular",sans-serif;box-sizing:border-box;'], eG, eH),
                eB = C.Ay.div.withConfig({
                    componentId: "sc-2a1db55-1"
                })(["display:flex;align-items:center;justify-content:space-between;gap:clamp(32px,5vw,72px);width:100%;box-sizing:border-box;@media (max-width:1024px){flex-direction:column;align-items:stretch;}"]),
                eY = C.Ay.div.withConfig({
                    componentId: "sc-2a1db55-2"
                })(["display:flex;flex-direction:column;justify-content:center;flex:0 1 34%;min-width:0;max-width:534px;gap:clamp(28px,2.5vw,44px);"]),
                eK = (0, C.Ay)(eY).withConfig({
                    componentId: "sc-2a1db55-3"
                })(["gap:40px;"]),
                eJ = C.Ay.p.withConfig({
                    componentId: "sc-2a1db55-4"
                })(['margin:0;width:100%;font-family:var(--font-gantari),"Founders Grotesk Regular",sans-serif;font-weight:700;font-size:clamp(16px,1.3vw,22px);line-height:28px;letter-spacing:0.1em;text-transform:uppercase;color:', ";"], eH),
                eX = C.Ay.div.withConfig({
                    componentId: "sc-2a1db55-5"
                })(["display:inline-flex;align-items:center;gap:7px;"]),
                eZ = C.Ay.img.withConfig({
                    componentId: "sc-2a1db55-6"
                })(["display:block;height:clamp(28px,2vw,35px);width:auto;max-width:162px;"]),
                eq = C.Ay.span.withConfig({
                    componentId: "sc-2a1db55-7"
                })(["display:inline-flex;align-items:center;gap:4px;height:clamp(22px,1.5vw,27px);padding:0 clamp(6px,0.45vw,7px);border:0.66px solid ", ';border-radius:5px;font-family:var(--font-plus-jakarta-sans),"Plus Jakarta Sans",sans-serif;font-weight:800;font-size:clamp(14px,1vw,18px);line-height:1.2;letter-spacing:0;color:', ";text-transform:uppercase;"], eH, eH),
                eQ = C.Ay.span.withConfig({
                    componentId: "sc-2a1db55-8"
                })(["width:4px;height:4px;border-radius:50%;background:", ";flex-shrink:0;"], eH),
                e0 = C.Ay.div.withConfig({
                    componentId: "sc-2a1db55-9"
                })(["display:flex;flex-direction:column;align-items:flex-start;gap:clamp(16px,1.2vw,21px);width:100%;"]),
                e1 = C.Ay.div.withConfig({
                    componentId: "sc-2a1db55-10"
                })(["display:flex;align-items:center;gap:clamp(12px,0.9vw,16px);color:", ";white-space:nowrap;"], eH),
                e2 = C.Ay.span.withConfig({
                    componentId: "sc-2a1db55-11"
                })(['font-family:var(--font-gantari),"Founders Grotesk Regular",sans-serif;font-weight:200;font-size:clamp(42px,4.1vw,71px);line-height:1.16;letter-spacing:-0.04em;']),
                e5 = C.Ay.span.withConfig({
                    componentId: "sc-2a1db55-12"
                })(['font-family:var(--font-cormorant-garamond),"Cormorant Garamond",Georgia,serif;font-style:italic;font-weight:300;font-size:clamp(48px,5vw,86px);line-height:1.16;letter-spacing:-0.04em;']),
                e4 = C.Ay.img.withConfig({
                    componentId: "sc-2a1db55-13"
                })(["display:block;width:min(100%,432px);height:auto;max-height:56px;object-fit:contain;object-position:left center;"]),
                e8 = (0, C.Ay)(eY).withConfig({
                    componentId: "sc-2a1db55-14"
                })(["gap:44px;"]),
                e3 = C.Ay.h2.withConfig({
                    componentId: "sc-2a1db55-15"
                })(["margin:0;width:100%;font-family:var(--font-playfair-display),Georgia,serif;font-weight:700;font-size:clamp(42px,4.05vw,70px);line-height:1.2;letter-spacing:-0.028em;color:", ";"], eH),
                e6 = C.Ay.p.withConfig({
                    componentId: "sc-2a1db55-16"
                })(['margin:16px 0 0;max-width:468px;font-family:var(--font-gantari),"Founders Grotesk Regular",sans-serif;font-weight:700;font-size:clamp(16px,1.3vw,22px);line-height:28px;letter-spacing:0.1em;text-transform:uppercase;color:', ";"], eH),
                e7 = C.Ay.span.withConfig({
                    componentId: "sc-2a1db55-17"
                })(["display:inline-flex;align-items:center;gap:12px;width:fit-content;padding:6px 20px;border:0.92px solid ", ";font-family:var(--font-playfair-display),Georgia,serif;font-weight:600;font-size:clamp(28px,2.1vw,36px);line-height:48px;letter-spacing:-0.04em;color:", ";white-space:nowrap;"], eH, eH),
                e9 = C.Ay.span.withConfig({
                    componentId: "sc-2a1db55-18"
                })(["width:16px;height:16px;border-radius:50%;background:", ";flex-shrink:0;"], eH),
                te = C.Ay.div.withConfig({
                    componentId: "sc-2a1db55-19"
                })(["display:flex;flex-direction:column;gap:16px;width:100%;"]),
                tt = C.Ay.p.withConfig({
                    componentId: "sc-2a1db55-20"
                })(['margin:0;font-family:var(--font-gantari),"Founders Grotesk Regular",sans-serif;font-weight:700;font-size:clamp(16px,1.3vw,22px);line-height:28px;letter-spacing:0.1em;text-transform:uppercase;color:', ";"], eH),
                ti = C.Ay.h2.withConfig({
                    componentId: "sc-2a1db55-21"
                })(["margin:0;font-family:var(--font-playfair-display),Georgia,serif;font-weight:700;font-size:clamp(42px,4.05vw,70px);line-height:1.2;letter-spacing:-0.028em;color:", ";"], eH),
                tn = C.Ay.img.withConfig({
                    componentId: "sc-2a1db55-22"
                })(["width:66px;height:66px;display:block;object-fit:contain;"]),
                ta = C.Ay.div.withConfig({
                    componentId: "sc-2a1db55-23"
                })(["display:flex;align-items:center;flex-wrap:wrap;gap:15px;color:", ";"], eH),
                to = C.Ay.span.withConfig({
                    componentId: "sc-2a1db55-24"
                })(['font-family:var(--font-gantari),"Founders Grotesk Regular",sans-serif;font-weight:300;font-size:clamp(24px,1.9vw,33px);line-height:1.16;letter-spacing:-0.04em;']),
                tr = C.Ay.span.withConfig({
                    componentId: "sc-2a1db55-25"
                })(["font-family:var(--font-playfair-display),Georgia,serif;font-style:italic;font-weight:300;font-size:clamp(28px,2.3vw,40px);line-height:1.16;letter-spacing:-0.04em;"]),
                ts = C.Ay.img.withConfig({
                    componentId: "sc-2a1db55-26"
                })(["display:block;height:clamp(18px,1.5vw,26px);width:auto;max-width:202px;"]),
                tl = C.Ay.div.withConfig({
                    componentId: "sc-2a1db55-27"
                })(["position:relative;flex:1 1 60%;max-width:960px;width:100%;aspect-ratio:16 / 9;border:1.496px solid ", ";box-sizing:border-box;background:#000000;overflow:hidden;iframe{position:absolute;inset:0;width:100%;height:100%;border:0;}&:fullscreen{width:100vw;height:100vh;max-width:none;aspect-ratio:auto;border:0;}"], eW);
            C.Ay.video.withConfig({
                componentId: "sc-2a1db55-28"
            })(["position:absolute;inset:0;width:100%;height:100%;object-fit:cover;background:transparent;opacity:", ";transition:opacity 0.25s ease;"], ({
                $visible: e
            }) => +!!e), C.Ay.img.withConfig({
                componentId: "sc-2a1db55-29"
            })(["position:absolute;inset:0;width:100%;height:100%;object-fit:cover;"]), C.Ay.div.withConfig({
                componentId: "sc-2a1db55-30"
            })(["position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(8,8,8,0.35);color:", ";font-size:14px;letter-spacing:0.12em;text-transform:uppercase;pointer-events:none;z-index:1;"], eH);
            let tc = C.Ay.div.withConfig({
                    componentId: "sc-2a1db55-31"
                })(["position:absolute;right:clamp(16px,1.8229vw,31.5px);bottom:clamp(16px,1.8229vw,31.5px);display:flex;align-items:center;gap:clamp(12px,1.1574vw,20px);z-index:2;"]),
                td = C.Ay.button.withConfig({
                    componentId: "sc-2a1db55-32"
                })(["display:flex;align-items:center;justify-content:center;flex-shrink:0;width:clamp(40px,3.0093vw,52px);height:clamp(40px,3.0093vw,52px);padding:0;border:0;border-radius:1px;background-color:rgba(8,8,8,0.2);backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);color:var(--Neutrals-White,#ffffff);cursor:pointer;line-height:0;transition:background-color 150ms ease;&:hover{background-color:rgba(8,8,8,0.4);}&:focus-visible{outline:2px solid var(--Neutrals-White,#ffffff);outline-offset:3px;}svg{width:46.15%;height:46.15%;display:block;flex-shrink:0;}"]);
            C.Ay.div.withConfig({
                componentId: "sc-2a1db55-33"
            })(["position:absolute;left:0;bottom:0;z-index:2;display:flex;flex-direction:column;align-items:flex-start;gap:6px;max-width:min(100%,458px);padding:16px 24px;background:", ";box-sizing:border-box;"], eW), C.Ay.p.withConfig({
                componentId: "sc-2a1db55-34"
            })(['margin:0;font-family:var(--font-gantari),"Founders Grotesk Regular",sans-serif;font-weight:400;font-size:16px;line-height:20px;letter-spacing:0.04em;text-transform:uppercase;color:', ";"], eV), C.Ay.p.withConfig({
                componentId: "sc-2a1db55-35"
            })(['margin:0;font-family:var(--font-cormorant-garamond),"Cormorant Garamond",Georgia,serif;font-weight:600;font-size:clamp(28px,2.5vw,44px);line-height:1.1;letter-spacing:-0.03em;color:', ";"], eG), C.Ay.div.withConfig({
                componentId: "sc-2a1db55-36"
            })(["position:absolute;right:24px;bottom:24px;z-index:2;display:inline-flex;align-items:center;gap:8px;color:", ";"], eW), C.Ay.span.withConfig({
                componentId: "sc-2a1db55-37"
            })(['font-family:var(--font-plus-jakarta-sans),"Plus Jakarta Sans",sans-serif;font-weight:800;font-size:clamp(18px,1.3vw,22px);line-height:28px;white-space:nowrap;']);
            let tp = C.Ay.img.withConfig({
                componentId: "sc-2a1db55-38"
            })(["position:absolute;top:24px;right:24px;z-index:2;width:40px;height:40px;object-fit:contain;pointer-events:none;"]);
            C.Ay.div.withConfig({
                componentId: "sc-2a1db55-39"
            })(["position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:24px;background:rgba(8,8,8,0.45);color:", ";text-align:center;z-index:2;"], eH), C.Ay.p.withConfig({
                componentId: "sc-2a1db55-40"
            })(["margin:0;font-family:var(--font-playfair-display),Georgia,serif;font-weight:600;font-size:clamp(28px,2.4vw,40px);line-height:1.2;letter-spacing:-0.02em;"]), C.Ay.p.withConfig({
                componentId: "sc-2a1db55-41"
            })(["margin:0;font-size:14px;line-height:20px;letter-spacing:0.08em;text-transform:uppercase;opacity:0.9;"]), C.Ay.button.withConfig({
                componentId: "sc-2a1db55-42"
            })(["margin-top:8px;padding:10px 18px;border:1px solid ", ";background:transparent;color:", ';font-family:var(--font-gantari),"Founders Grotesk Regular",sans-serif;font-weight:700;font-size:14px;letter-spacing:0.1em;text-transform:uppercase;cursor:pointer;&:hover{background:rgba(247,224,191,0.08);}'], eH, eH), C.Ay.button.withConfig({
                componentId: "sc-2a1db55-43"
            })(["display:inline-flex;align-items:center;justify-content:center;gap:4px;width:fit-content;margin:0;padding:8px 2px;border:none;border-bottom:1.5px solid ", ";border-radius:1px;background:transparent;color:", ';font-family:var(--font-gantari),"Founders Grotesk Regular",sans-serif;font-weight:700;font-size:clamp(16px,1.3vw,22px);line-height:28px;letter-spacing:0.1em;text-transform:uppercase;cursor:pointer;&:hover:not(:disabled){opacity:0.85;}&:disabled{cursor:default;opacity:0.85;}svg{display:block;flex-shrink:0;}'], eW, eW), C.Ay.p.withConfig({
                componentId: "sc-2a1db55-44"
            })(['margin:0;font-family:var(--font-gantari),"Founders Grotesk Regular",sans-serif;font-weight:700;font-size:clamp(16px,1.3vw,22px);line-height:28px;letter-spacing:0.1em;text-transform:uppercase;color:', ";"], eH);
            let tf = C.Ay.div.withConfig({
                    componentId: "sc-2a1db55-45"
                })(["display:flex;flex-direction:column;gap:clamp(28px,2.7vw,46px);width:100%;padding:clamp(28px,2.3vw,40px);background-color:", ";box-sizing:border-box;overflow:hidden;"], "#F7F1DE"),
                th = C.Ay.div.withConfig({
                    componentId: "sc-2a1db55-46"
                })(["display:flex;align-items:center;justify-content:space-between;gap:24px;"]),
                tu = C.Ay.h3.withConfig({
                    componentId: "sc-2a1db55-47"
                })(["margin:0;font-family:var(--font-playfair-display),Georgia,serif;font-weight:600;font-size:clamp(36px,3.7vw,64px);line-height:1.05;letter-spacing:-0.04em;color:", ";"], eV),
                tg = C.Ay.a.withConfig({
                    componentId: "sc-2a1db55-48"
                })(['display:inline-flex;align-items:center;gap:4px;padding:8px 2px;font-family:var(--font-gantari),"Founders Grotesk Regular",sans-serif;font-weight:700;font-size:16px;line-height:20px;letter-spacing:0.1em;text-transform:uppercase;text-decoration:none;color:', ";white-space:nowrap;border-bottom:2px solid ", ";&:hover{opacity:0.75;}svg{width:20px;height:20px;}"], eV, eV),
                tm = C.Ay.a.withConfig({
                    componentId: "sc-2a1db55-49"
                })(["display:flex;flex-direction:column;gap:13px;flex:0 0 clamp(220px,17.6vw,304px);width:clamp(220px,17.6vw,304px);text-decoration:none;color:inherit;scroll-snap-align:start;&:focus-visible{outline:2px solid ", ";outline-offset:4px;}"], eV),
                tx = C.Ay.div.withConfig({
                    componentId: "sc-2a1db55-50"
                })(["position:relative;width:100%;aspect-ratio:1 / 1;overflow:hidden;background:#ebe4d4;img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;}"]),
                tw = C.Ay.span.withConfig({
                    componentId: "sc-2a1db55-51"
                })(['font-family:var(--font-gantari),"Founders Grotesk Regular",sans-serif;font-weight:400;font-size:clamp(14px,1.05vw,18px);line-height:1.15;letter-spacing:0.04em;text-transform:uppercase;color:', ";"], eV),
                tb = C.Ay.span.withConfig({
                    componentId: "sc-2a1db55-52"
                })(['font-family:var(--font-gantari),"Founders Grotesk Regular",sans-serif;font-weight:400;font-size:clamp(14px,1.05vw,18px);line-height:1.15;letter-spacing:0.04em;text-transform:uppercase;color:', ";"], eV),
                ty = "Shop the Collection",
                tv = "Notify me",
                tj = "/desktop-home/livestream/ornament.svg",
                tC = "/desktop-home/livestream/shunya-wordmark.svg",
                tk = "https://www.youtube.com",
                tA = /^[\w-]{11}$/,
                tI = "prod" === String("prod").toLowerCase(),
                tL = () => {
                    let e = (0, ev.Ri)(ey.z4);
                    return "string" == typeof e && e.length > 0 ? e : void 0
                },
                tE = a.memo(({
                    id: e,
                    data: t
                }) => {
                    let i = (0, s.wA)(),
                        o = (0, s.d4)(e => !!e.userInfo ? .isLogin),
                        r = t.sectionId || "shunya-live",
                        l = `${e}-heading`,
                        c = (0, a.useRef)(null),
                        d = (0, a.useRef)(null),
                        p = (0, a.useRef)(null),
                        [f, h] = (0, a.useState)(!0),
                        [u, g] = (0, a.useState)(!1),
                        [m, x] = (0, a.useState)("idle"),
                        [w, b] = (0, a.useState)(""),
                        [y, v] = (0, a.useState)(null),
                        j = (0, a.useMemo)(() => tL(), []),
                        C = (0, a.useMemo)(() => t.youtubeVideoUrl ? (e => {
                            let t = e.trim();
                            if (tA.test(t)) return t;
                            try {
                                let e = new URL(t),
                                    i = e.searchParams.get("v");
                                if (i && tA.test(i)) return i;
                                let n = e.pathname.split("/").filter(Boolean).pop();
                                return n && tA.test(n) ? n : null
                            } catch {
                                return null
                            }
                        })(t.youtubeVideoUrl) : null, [t.youtubeVideoUrl]),
                        k = (0, a.useMemo)(() => {
                            let e;
                            return C ? (e = new URLSearchParams({
                                autoplay: "1",
                                mute: "1",
                                controls: "0",
                                loop: "1",
                                playlist: C,
                                rel: "0",
                                modestbranding: "1",
                                playsinline: "1",
                                iv_load_policy: "3",
                                enablejsapi: "1"
                            }), `${tk}/embed/${C}?${e.toString()}`) : null
                        }, [C]),
                        {
                            home: A,
                            catalogue: I,
                            isLoading: L,
                            timeView: E,
                            seekSeconds: S,
                            loadProducts: M,
                            refresh: _
                        } = (0, eC.w)({
                            sessionToken: j,
                            enabled: !0
                        }),
                        R = A ? .liveStreamData,
                        z = !tI && !!t.localPreview,
                        D = A ? (e => {
                            switch (e) {
                                case "LIVE":
                                    return "live";
                                case "PRELIVE":
                                    return "prelive";
                                case "UPCOMING":
                                    return "upcoming";
                                case "ENDED":
                                    return "ended";
                                default:
                                    return "hide"
                            }
                        })(E || A.screenState) : z ? "ended" : "hide",
                        $ = "hide" !== D && (!!A || z);
                    (0, a.useEffect)(() => {
                        let e = () => {
                            let e = d.current,
                                t = document,
                                i = t.fullscreenElement ? ? t.webkitFullscreenElement;
                            g(!!(e && i && (i === e || e.contains(i))))
                        };
                        return document.addEventListener("fullscreenchange", e), document.addEventListener("webkitfullscreenchange", e), () => {
                            document.removeEventListener("fullscreenchange", e), document.removeEventListener("webkitfullscreenchange", e)
                        }
                    }, []), (0, a.useEffect)(() => {
                        $ && M()
                    }, [$, M]), (0, a.useEffect)(() => {
                        if (A ? .cta ? .action === "ALREADY_NOTIFIED") {
                            x("success"), b(A ? .cta ? .label || tv);
                            return
                        }
                        o || (x("idle"), b(""))
                    }, [A ? .cta ? .action, A ? .cta ? .label, o]);
                    let O = (0, a.useMemo)(() => {
                            if (!A || "LIVE" !== A.screenState) return null;
                            if (A.liveArtistList ? .length) {
                                let e = (0, eI.Db)(A.liveArtistList, 1e3 * S);
                                if (e) return e
                            }
                            return A.liveArtistList ? .[0] ? ? null
                        }, [A, S]),
                        P = A ? .liveArtistList ? .[A.liveArtistList.length - 1] ? ? null,
                        N = "ended" === D ? P : O || A ? .liveArtistList ? .[0] || null,
                        F = ("prelive" === D || "upcoming" === D ? A ? .upcomingEvent ? .displayName : null) || O ? .displayName || A ? .upcomingEvent ? .displayName || R ? .eventName || t.brandName || "Shunya Live",
                        G = (e => {
                            if (!e) return null;
                            try {
                                return new Intl.DateTimeFormat("en-IN", {
                                    day: "numeric",
                                    month: "short",
                                    hour: "numeric",
                                    minute: "2-digit"
                                }).format(new Date(e))
                            } catch {
                                return null
                            }
                        })(A ? .upcomingEvent ? .startTime) || A ? .upcomingEvent ? .subTitle || null,
                        H = (0, a.useMemo)(() => (I ? .products ? ? []).filter(e => !!(0, Y.A)(e.webUrl || e.url)), [I ? .products]),
                        W = (0, Y.A)(A ? .cta ? .webUrl || t.exploreAllHref || "/livestreaming"),
                        V = !!k,
                        U = "prelive" !== D && (H.length > 0 || !!W),
                        B = (0, a.useMemo)(() => "upcoming" !== D && "prelive" !== D ? null : (0, eA.M1)(A ? .upcomingEvent), [D, A ? .upcomingEvent]);
                    (0, a.useEffect)(() => {
                        if (null == B) return void v(null);
                        let e = () => v((e => {
                            let {
                                hours: t,
                                minutes: i,
                                seconds: n
                            } = (0, ej.ju)(1e3 * e), a = e => String(e).padStart(2, "0"), o = `${a(t%24)}h : ${a(i)}m : ${a(n)}s`;
                            return t < 24 ? o : `${a(Math.floor(t/24))}d : ${o}`
                        })(B));
                        e();
                        let t = window.setInterval(e, 1e3);
                        return () => window.clearInterval(t)
                    }, [B]);
                    let K = "live" === D ? t.liveBadgeLabel || "Live now" : "ended" === D ? "Ended" : "upcoming" === D ? "Upcoming" : "Coming up",
                        J = "live" === D ? O ? .statusText || t.nowPlayingLabel || "NOW PLAYING" : "prelive" === D || "upcoming" === D ? G ? G.toLowerCase().startsWith("live") ? G : `Live on ${G}` : "Live soon" : "Status",
                        X = A ? .additionalInformation ? .endTitle || "Live Concert Ended!",
                        Z = A ? .additionalInformation ? .endMessage || "Thank you for being part of this special musical experience.";
                    A ? .upcomingEvent ? .statusText, A ? .upcomingEvent ? .displayName || N ? .displayName;
                    let q = A ? .cta ? .action === "ALREADY_NOTIFIED";
                    (A ? .cta ? .action === "NOTIFY" || A ? .cta ? .action === "ALREADY_NOTIFIED") && A.cta.label;
                    let Q = (0, a.useCallback)(() => {
                        i((0, eL.x5)(!0))
                    }, [i]);
                    (0, a.useCallback)(async () => {
                        if (q || "loading" === m || "success" === m) return;
                        if (!o) return void Q();
                        x("loading");
                        let e = tL(),
                            {
                                data: t,
                                status: i
                            } = await (0, ek.aI)({}, e);
                        if (401 === i) {
                            x("idle"), Q();
                            return
                        }
                        if (t ? .isSubscribed) {
                            b(t.successMessage || A ? .cta ? .label || tv), x("success"), _();
                            return
                        }
                        x("idle")
                    }, [q, m, o, Q, A ? .cta ? .label, _]);
                    let ee = (0, a.useCallback)(() => {
                            h(e => {
                                var t, i;
                                let n = !e;
                                return t = p.current, i = n ? "mute" : "unMute", t ? .contentWindow ? .postMessage(JSON.stringify({
                                    event: "command",
                                    func: i,
                                    args: []
                                }), tk), n
                            })
                        }, []),
                        et = (0, a.useCallback)(() => {
                            let e = d.current;
                            if (!e) return;
                            let t = document,
                                i = t.fullscreenElement ? ? t.webkitFullscreenElement;
                            if (i && (i === e || e.contains(i))) {
                                g(!1), Promise.resolve(t.exitFullscreen ? t.exitFullscreen() : t.webkitExitFullscreen ? .()).catch(() => void 0);
                                return
                            }
                            g(!0), Promise.resolve(e.requestFullscreen ? e.requestFullscreen() : e.webkitRequestFullscreen ? .()).catch(() => {
                                g(!1)
                            })
                        }, []),
                        ei = (0, a.useCallback)(() => {
                            p.current ? .contentWindow ? .postMessage(JSON.stringify({
                                event: "listening",
                                id: r,
                                channel: "widget"
                            }), tk)
                        }, [r]);
                    return "hide" !== D && (!L || A) && (A || z) ? (0, n.jsxs)(eU, {
                        ref: c,
                        id: r,
                        "aria-labelledby": l,
                        "data-analytics-section": e,
                        "data-analytics-view": "section.view",
                        "data-shunya-live-state": D,
                        children: [(0, n.jsxs)(eB, {
                            children: ["prelive" === D || "upcoming" === D ? (0, n.jsxs)(eK, {
                                children: ["upcoming" === D ? (0, n.jsx)(eJ, {
                                    children: K
                                }) : null, (0, n.jsxs)(eX, {
                                    "aria-label": "Lenskart Live",
                                    children: [(0, n.jsx)(eZ, {
                                        src: "/desktop-home/livestream/lenskart-wordmark.svg",
                                        alt: "lenskart"
                                    }), (0, n.jsxs)(eq, {
                                        children: ["LIVE", (0, n.jsx)(eQ, {
                                            "aria-hidden": "true"
                                        })]
                                    })]
                                }), (0, n.jsxs)(e0, {
                                    children: [(0, n.jsxs)(e1, {
                                        children: [(0, n.jsx)(e2, {
                                            children: "Sounds"
                                        }), (0, n.jsx)(e5, {
                                            children: "of"
                                        })]
                                    }), (0, n.jsx)(e4, {
                                        id: l,
                                        src: "/desktop-home/livestream/shunya-wordmark-hero.svg",
                                        alt: "SHUNYA"
                                    })]
                                })]
                            }) : "ended" === D ? (0, n.jsxs)(e8, {
                                children: [(0, n.jsxs)("div", {
                                    children: [(0, n.jsx)(e3, {
                                        id: l,
                                        children: X
                                    }), Z ? (0, n.jsx)(e6, {
                                        children: Z
                                    }) : null]
                                }), (0, n.jsx)(tn, {
                                    src: tj,
                                    alt: "",
                                    width: 66,
                                    height: 66
                                }), (0, n.jsxs)(ta, {
                                    "aria-label": "Sounds of Shunya",
                                    children: [(0, n.jsx)(to, {
                                        children: "Sounds"
                                    }), (0, n.jsx)(tr, {
                                        children: "of"
                                    }), (0, n.jsx)(ts, {
                                        src: tC,
                                        alt: "SHUNYA"
                                    })]
                                })]
                            }) : (0, n.jsxs)(eY, {
                                children: [(0, n.jsxs)(e7, {
                                    children: [K, (0, n.jsx)(e9, {
                                        "aria-hidden": "true"
                                    })]
                                }), (0, n.jsxs)(te, {
                                    children: [(0, n.jsx)(tt, {
                                        children: J
                                    }), (0, n.jsx)(ti, {
                                        id: l,
                                        children: F
                                    })]
                                }), (0, n.jsx)(tn, {
                                    src: tj,
                                    alt: "",
                                    width: 66,
                                    height: 66
                                }), (0, n.jsxs)(ta, {
                                    "aria-label": "Sounds of Shunya",
                                    children: [(0, n.jsx)(to, {
                                        children: "Sounds"
                                    }), (0, n.jsx)(tr, {
                                        children: "of"
                                    }), (0, n.jsx)(ts, {
                                        src: tC,
                                        alt: "SHUNYA"
                                    })]
                                })]
                            }), (0, n.jsxs)(tl, {
                                ref: d,
                                children: [k ? (0, n.jsx)("iframe", {
                                    ref: p,
                                    src: k,
                                    title: F,
                                    onLoad: ei,
                                    allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",
                                    allowFullScreen: !0
                                }) : null, ("prelive" === D || "upcoming" === D || "ended" === D) && (0, n.jsx)(tp, {
                                    src: tj,
                                    alt: ""
                                }), V ? (0, n.jsxs)(tc, {
                                    children: [(0, n.jsx)(td, {
                                        type: "button",
                                        onClick: ee,
                                        "aria-pressed": f,
                                        "aria-label": f ? "Unmute video" : "Mute video",
                                        children: f ? (0, n.jsx)(eb, {
                                            "aria-hidden": "true",
                                            focusable: "false"
                                        }) : (0, n.jsx)(ew, {
                                            "aria-hidden": "true",
                                            focusable: "false"
                                        })
                                    }), (0, n.jsx)(td, {
                                        type: "button",
                                        onClick: et,
                                        "aria-pressed": u,
                                        "aria-label": u ? "Exit fullscreen" : "Enter fullscreen",
                                        children: u ? (0, n.jsx)(ex, {
                                            "aria-hidden": "true",
                                            focusable: "false"
                                        }) : (0, n.jsx)(em, {
                                            "aria-hidden": "true",
                                            focusable: "false"
                                        })
                                    })]
                                }) : null]
                            })]
                        }), U && (0, n.jsxs)(tf, {
                            children: [(0, n.jsxs)(th, {
                                children: [(0, n.jsx)(tu, {
                                    children: t.shopHeading || ty
                                }), W ? (0, n.jsxs)(tg, {
                                    href: W,
                                    children: [t.exploreAllLabel || "Explore All", (0, n.jsx)(T.A, {
                                        focusable: "false",
                                        "aria-hidden": "true"
                                    })]
                                }) : null]
                            }), H.length > 0 ? (0, n.jsx)(eF, {
                                ariaLabel: t.shopHeading || ty,
                                previousButtonAriaLabel: "Previous products",
                                nextButtonAriaLabel: "Next products",
                                itemGap: 20,
                                viewportMarginTop: 0,
                                viewportPadding: "0",
                                controlsMarginTop: 24,
                                controlsPadding: "0",
                                scrollMode: "page",
                                children: H.map(e => {
                                    let i = (0, Y.A)(e.webUrl || e.url);
                                    return (0, n.jsxs)(tm, {
                                        href: i,
                                        "data-analytics-action": `${e.productId}.click`,
                                        "data-analytics-target-id": e.productId,
                                        "data-analytics-target-name": e.productName,
                                        children: [(0, n.jsx)(tx, {
                                            children: e.imageUrl ? (0, n.jsx)("img", {
                                                src: e.imageUrl,
                                                alt: "",
                                                loading: "lazy"
                                            }) : null
                                        }), (0, n.jsx)(tw, {
                                            children: e.productName || e.productId
                                        }), (0, n.jsx)(tb, {
                                            children: t.productExploreLabel || "Explore"
                                        })]
                                    }, e.productId)
                                })
                            }) : null]
                        })]
                    }) : null
                });
            var tS = i(68503);
            let tM = (0, C.Ay)(B()).withConfig({
                    componentId: "sc-8a2373bd-0"
                })(["object-fit:cover;transform:scale(", ");transition:transform ", " cubic-bezier(0.22,1,0.36,1);will-change:", ";@media (prefers-reduced-motion:reduce){transform:scale(1);transition:none;will-change:auto;}"], ({
                    $isRevealed: e
                }) => e ? 1 : 1.4, ({
                    $isRevealed: e
                }) => e ? "450ms" : "1100ms", ({
                    $isRevealed: e
                }) => e ? "auto" : "transform"),
                t_ = C.Ay.span.attrs({
                    $variant: "text",
                    $tone: "light",
                    $size: "medium"
                }).withConfig({
                    componentId: "sc-8a2373bd-1"
                })(["", " position:absolute;right:40px;bottom:41px;pointer-events:none;"], tS.Xj),
                tR = (0, C.Ay)(t_).withConfig({
                    componentId: "sc-8a2373bd-2"
                })(["bottom:48px;"]),
                tz = (0, C.AH)(["cursor:pointer;text-decoration:none;&:hover ", '[data-revealed="true"],&:focus-visible ', '[data-revealed="true"]{transform:scale(1.1);}&:hover ', ",&:focus-visible ", '{border-bottom-width:2px;color:var(--neutrals-black-l-5,#e5e5e5);[data-slot="label"],[data-slot="end-icon"]{transform:translateY(-1px);}}&:focus-visible{outline:2px solid #ffffff;outline-offset:-4px;}@media (prefers-reduced-motion:reduce){&:hover ', '[data-revealed="true"],&:focus-visible ', '[data-revealed="true"]{transform:scale(1);}}'], tM, tM, t_, t_, tM, tM),
                tD = C.Ay.section.withConfig({
                    componentId: "sc-8a2373bd-3"
                })(['position:relative;width:100%;max-width:var(--dh-max-width,1728px);margin:0 auto;display:flex;flex-direction:column;font-family:var(--font-gantari),"Founders Grotesk Regular",sans-serif;']),
                tT = (0, C.Ay)(V()).withConfig({
                    componentId: "sc-8a2373bd-4"
                })(["position:relative;display:block;width:100%;aspect-ratio:1728 / 856;overflow:hidden;background-color:#080808;", ""], tz),
                t$ = C.Ay.div.withConfig({
                    componentId: "sc-8a2373bd-5"
                })(["position:absolute;left:0;right:0;bottom:0;height:228px;background:linear-gradient(180deg,rgba(8,8,8,0) 0%,rgba(8,8,8,0.55) 100%);pointer-events:none;"]),
                tO = C.Ay.div.withConfig({
                    componentId: "sc-8a2373bd-6"
                })(["position:absolute;left:0;top:0;bottom:0;width:min(800px,55%);background:linear-gradient(90deg,rgba(8,8,8,0.33) 0%,rgba(8,8,8,0) 100%);pointer-events:none;"]),
                tP = C.Ay.div.withConfig({
                    componentId: "sc-8a2373bd-7"
                })(["position:absolute;left:clamp(40px,4.17vw,72px);top:clamp(48px,4.98vw,86px);max-width:calc(100% - clamp(80px,9vw,144px));color:#ffffff;pointer-events:none;"]),
                tN = C.Ay.p.withConfig({
                    componentId: "sc-8a2373bd-8"
                })(["margin:0 0 12px;font-weight:400;font-size:14px;line-height:normal;letter-spacing:1.4px;text-transform:uppercase;"]),
                tF = C.Ay.h2.withConfig({
                    componentId: "sc-8a2373bd-9"
                })(["margin:0;font-family:var(--font-playfair-display),Georgia,serif;font-weight:700;font-size:clamp(83px,7.41vw,128px);line-height:0.94;letter-spacing:-1.28px;text-shadow:0px 0px 12px rgba(0,0,66,0.06);em{display:block;font-size:clamp(78px,6.94vw,120px);font-weight:400;font-style:italic;letter-spacing:-2.4px;}"]),
                tG = C.Ay.p.withConfig({
                    componentId: "sc-8a2373bd-10"
                })(["margin:28px 0 0;max-width:clamp(260px,24.65vw,426px);font-weight:400;font-size:clamp(18px,1.39vw,24px);line-height:1.4;letter-spacing:-0.48px;"]),
                tH = C.Ay.div.withConfig({
                    componentId: "sc-8a2373bd-11"
                })(["position:relative;display:flex;width:100%;aspect-ratio:1728 / 854;"]),
                tW = (0, C.Ay)(V()).withConfig({
                    componentId: "sc-8a2373bd-12"
                })(["position:relative;flex:1 1 50%;min-width:0;overflow:hidden;background-color:#080808;", ""], tz),
                tV = C.Ay.div.withConfig({
                    componentId: "sc-8a2373bd-13"
                })(["position:absolute;left:0;right:0;bottom:0;height:163px;background:linear-gradient(180deg,rgba(8,8,8,0) 0%,rgba(8,8,8,0.65) 100%);pointer-events:none;"]),
                tU = ({
                    src: e,
                    alt: t,
                    sizes: i,
                    priority: o = !1
                }) => {
                    let r = (0, a.useRef)(null),
                        [s, l] = (0, a.useState)(!1),
                        [c, d] = (0, a.useState)(!1),
                        p = (0, a.useCallback)(() => l(!0), []);
                    return (0, a.useEffect)(() => {
                        let e = r.current;
                        e ? .complete && e.naturalWidth > 0 && l(!0)
                    }, []), (0, a.useEffect)(() => {
                        let e = r.current;
                        if (!e) return;
                        if (!("IntersectionObserver" in window)) return void d(!0);
                        let t = new IntersectionObserver(e => {
                            e[0] ? .isIntersecting && (d(!0), t.disconnect())
                        }, {
                            rootMargin: "-45% 0px -45% 0px"
                        });
                        return t.observe(e), () => t.disconnect()
                    }, []), (0, n.jsx)(tM, {
                        ref: r,
                        src: e,
                        alt: t,
                        fill: !0,
                        sizes: i,
                        priority: o,
                        $isRevealed: s && c,
                        "data-revealed": s && c ? "true" : "false",
                        onLoad: p
                    })
                },
                tB = a.memo(({
                    id: e,
                    data: t
                }) => {
                    let {
                        banner: i,
                        cards: a
                    } = t, o = `${e}-heading`;
                    return (0, n.jsxs)(tD, {
                        "aria-labelledby": o,
                        "data-analytics-section": e,
                        "data-analytics-view": "section.view",
                        children: [(0, n.jsxs)(tT, {
                            href: (0, Y.A)(i.cta.href),
                            "aria-label": i.cta.label,
                            "data-analytics-view": "banner.view",
                            "data-analytics-action": "banner.click",
                            "data-analytics-target-id": "banner",
                            "data-analytics-target-name": i.cta.label,
                            children: [(0, n.jsx)(tU, {
                                src: i.image,
                                alt: i.imageAlt,
                                sizes: "1728px"
                            }), (0, n.jsx)(tO, {
                                "aria-hidden": "true"
                            }), (0, n.jsx)(t$, {
                                "aria-hidden": "true"
                            }), (0, n.jsxs)(tP, {
                                children: [(0, n.jsx)(tN, {
                                    children: i.campaignLabel
                                }), (0, n.jsxs)(tF, {
                                    id: o,
                                    children: [i.headingLine1, (0, n.jsx)("em", {
                                        children: i.headingLine2Italic
                                    })]
                                }), (0, n.jsx)(tG, {
                                    children: i.description
                                })]
                            }), (0, n.jsxs)(tR, {
                                "aria-hidden": "true",
                                children: [(0, n.jsx)("span", {
                                    "data-slot": "label",
                                    children: i.cta.label
                                }), (0, n.jsx)("span", {
                                    "data-slot": "end-icon",
                                    children: (0, n.jsx)(T.A, {
                                        focusable: "false"
                                    })
                                })]
                            })]
                        }), (0, n.jsx)(tH, {
                            children: a.map((e, t) => (0, n.jsxs)(tW, {
                                href: (0, Y.A)(e.cta.href),
                                "aria-label": e.cta.label,
                                "data-analytics-view": `${e.id}.view`,
                                "data-analytics-action": `${e.id}.click`,
                                "data-analytics-target-id": e.id,
                                "data-analytics-target-name": e.cta.label,
                                "data-analytics-position": t + 1,
                                children: [(0, n.jsx)(tU, {
                                    src: e.image,
                                    alt: e.imageAlt,
                                    sizes: "50vw"
                                }), (0, n.jsx)(tV, {
                                    "aria-hidden": "true"
                                }), (0, n.jsxs)(t_, {
                                    "aria-hidden": "true",
                                    children: [(0, n.jsx)("span", {
                                        "data-slot": "label",
                                        children: e.cta.label
                                    }), (0, n.jsx)("span", {
                                        "data-slot": "end-icon",
                                        children: (0, n.jsx)(T.A, {
                                            focusable: "false"
                                        })
                                    })]
                                })]
                            }, e.id))
                        })]
                    })
                }),
                tY = C.Ay.section.withConfig({
                    componentId: "sc-82ced994-0"
                })(['position:relative;width:100%;max-width:var(--dh-max-width,1728px);margin:0 auto;padding:80px 0 114px;background-color:#ffffff;font-family:var(--font-gantari),"Founders Grotesk Regular",sans-serif;']),
                tK = C.Ay.div.withConfig({
                    componentId: "sc-82ced994-1"
                })(["padding:0 clamp(24px,3.7vw,64px);"]),
                tJ = C.Ay.p.withConfig({
                    componentId: "sc-82ced994-2"
                })(["margin:0;font-weight:400;font-size:16px;line-height:20px;letter-spacing:0.64px;text-transform:uppercase;color:#080808;"]),
                tX = C.Ay.h2.withConfig({
                    componentId: "sc-82ced994-3"
                })(["margin:0;font-family:var(--font-playfair-display),Georgia,serif;font-weight:700;font-size:clamp(42px,4.05vw,70px);line-height:1.2;letter-spacing:-2px;color:#080808;"]),
                tZ = C.Ay.div.withConfig({
                    componentId: "sc-82ced994-4"
                })(["display:flex;align-items:center;gap:64px;margin:40px clamp(24px,3.7vw,64px) 0;padding:0 16px 24px;border-bottom:1px solid #080808;"]),
                tq = C.Ay.button.withConfig({
                    componentId: "sc-82ced994-5"
                })(["border:none;background:none;cursor:pointer;font-family:inherit;font-size:clamp(22px,1.85vw,32px);line-height:40px;letter-spacing:-0.64px;white-space:nowrap;text-decoration:none;", " &:focus-visible{outline:2px solid currentColor;outline-offset:4px;}"], ({
                    $active: e
                }) => e ? (0, C.AH)(["font-weight:600;color:#080808;"]) : (0, C.AH)(["font-weight:400;color:#666666;"])),
                tQ = C.Ay.div.withConfig({
                    componentId: "sc-82ced994-6"
                })(["display:flex;gap:20px;margin-top:75px;padding:0 clamp(24px,3.7vw,64px);overflow-x:auto;scroll-behavior:smooth;scrollbar-width:none;&::-webkit-scrollbar{display:none;}"]),
                t0 = C.Ay.span.withConfig({
                    componentId: "sc-82ced994-7"
                })(["display:flex;flex-shrink:0;align-items:center;justify-content:center;width:20px;height:20px;color:#080808;opacity:0;visibility:hidden;transform:translateX(-4px);transition:opacity 200ms ease,visibility 200ms ease,transform 200ms ease;svg{display:block;width:20px;height:20px;}"]),
                t1 = C.Ay.div.withConfig({
                    componentId: "sc-82ced994-8"
                })(["display:flex;align-items:center;justify-content:space-between;gap:8px;width:256px;min-height:20px;"]),
                t2 = C.Ay.a.withConfig({
                    componentId: "sc-82ced994-9"
                })(["position:relative;flex:0 0 256px;width:256px;display:flex;flex-direction:column;gap:16px;text-decoration:none;color:inherit;&:hover img,&:focus-visible img{transform:scale(1.06);}&:hover ", ",&:focus-visible ", "{opacity:1;visibility:visible;transform:translateX(0);}&:focus-visible{outline:2px solid #080808;outline-offset:4px;}"], t0, t0),
                t5 = C.Ay.div.withConfig({
                    componentId: "sc-82ced994-10"
                })(["position:relative;width:256px;height:256px;overflow:hidden;background-color:#f5f5f5;img{object-fit:cover;transition:transform 450ms cubic-bezier(0.16,1,0.3,1);}"]),
                t4 = C.Ay.p.withConfig({
                    componentId: "sc-82ced994-11"
                })(["margin:0;flex:1 1 auto;min-width:0;font-weight:400;font-size:16px;line-height:20px;letter-spacing:0.64px;text-transform:uppercase;color:#333333;"]),
                t8 = C.Ay.div.withConfig({
                    componentId: "sc-82ced994-12"
                })(["display:flex;align-items:center;justify-content:flex-end;gap:16px;margin-top:48px;padding:0 clamp(24px,3.7vw,64px);"]),
                t3 = C.Ay.button.withConfig({
                    componentId: "sc-82ced994-13"
                })(["display:flex;align-items:center;justify-content:center;width:24px;height:24px;padding:0;border:none;background:none;color:#080808;cursor:pointer;transition:color 300ms ease;&:disabled{color:#e5e5e5;cursor:default;}svg{width:100%;height:100%;}&:focus-visible{outline:2px solid currentColor;outline-offset:3px;}"]),
                t6 = C.Ay.div.withConfig({
                    componentId: "sc-82ced994-14"
                })(["width:1px;height:24px;background-color:#e5e5e5;"]),
                t7 = a.memo(({
                    id: e,
                    data: t
                }) => {
                    let {
                        eyebrow: i,
                        heading: o,
                        tabs: r
                    } = t, s = `${e}-heading`, [l, c] = (0, a.useState)(r[0] ? .id), d = (0, a.useRef)(null), p = (0, a.useRef)(null), f = (0, a.useRef)(null), h = (0, a.useCallback)(() => {
                        let e = d.current;
                        if (!e) return;
                        let {
                            canScrollLeft: t,
                            canScrollRight: i
                        } = (e => {
                            let {
                                scrollLeft: t,
                                scrollWidth: i,
                                clientWidth: n
                            } = e;
                            return {
                                canScrollLeft: t > 2,
                                canScrollRight: t < Math.max(0, i - n) - 2
                            }
                        })(e);
                        p.current && (p.current.disabled = !t), f.current && (f.current.disabled = !i)
                    }, []), u = (0, a.useCallback)(e => {
                        let {
                            tabId: t
                        } = e.currentTarget.dataset;
                        t && c(t), d.current && (d.current.scrollLeft = 0)
                    }, []), g = (0, a.useCallback)(() => {
                        d.current ? .scrollTo({
                            left: 0,
                            behavior: "smooth"
                        })
                    }, []), m = (0, a.useCallback)(() => {
                        let e = d.current;
                        if (!e) return;
                        let t = Math.max(0, e.scrollWidth - e.clientWidth);
                        e.scrollTo({
                            left: t,
                            behavior: "smooth"
                        })
                    }, []), x = (0, a.useMemo)(() => r.find(e => e.id === l) ? ? r[0], [r, l]);
                    return (0, a.useEffect)(() => {
                        let e = d.current;
                        if (!e) return;
                        h(), e.addEventListener("scroll", h, {
                            passive: !0
                        }), window.addEventListener("resize", h);
                        let t = "u" > typeof ResizeObserver ? new ResizeObserver(h) : null;
                        return t ? .observe(e), () => {
                            e.removeEventListener("scroll", h), window.removeEventListener("resize", h), t ? .disconnect()
                        }
                    }, [x ? .id, x ? .cards.length, h]), (0, n.jsxs)(tY, {
                        "aria-labelledby": s,
                        "data-analytics-section": e,
                        "data-analytics-view": "section.view",
                        children: [(0, n.jsxs)(tK, {
                            children: [(0, n.jsx)(tJ, {
                                children: i
                            }), (0, n.jsx)(tX, {
                                id: s,
                                children: o
                            })]
                        }), (0, n.jsx)(tZ, {
                            role: "tablist",
                            "aria-label": i,
                            children: r.map((e, t) => (0, n.jsx)(tq, {
                                type: "button",
                                role: "tab",
                                "data-tab-id": e.id,
                                "data-analytics-action": `tab-${e.id}.click`,
                                "data-analytics-target-id": `tab-${e.id}`,
                                "data-analytics-target-name": e.label,
                                "data-analytics-position": t + 1,
                                "aria-selected": e.id === x ? .id,
                                $active: e.id === x ? .id,
                                onClick: u,
                                children: e.label
                            }, e.id))
                        }), (0, n.jsx)(tQ, {
                            ref: d,
                            children: x ? .cards.map((e, t) => (0, n.jsx)(V(), {
                                href: (0, Y.A)(e.href),
                                passHref: !0,
                                legacyBehavior: !0,
                                children: (0, n.jsxs)(t2, {
                                    "data-analytics-view": `${x.id}-${e.id}.view`,
                                    "data-analytics-action": `${x.id}-${e.id}.click`,
                                    "data-analytics-target-id": e.id,
                                    "data-analytics-target-name": e.label,
                                    "data-analytics-position": t + 1,
                                    "data-analytics-active-tab": x.id,
                                    children: [(0, n.jsx)(t5, {
                                        children: (0, n.jsx)(B(), {
                                            src: e.image,
                                            alt: e.label,
                                            fill: !0,
                                            sizes: "256px"
                                        })
                                    }), (0, n.jsxs)(t1, {
                                        children: [(0, n.jsx)(t4, {
                                            children: e.label
                                        }), (0, n.jsx)(t0, {
                                            "aria-hidden": "true",
                                            children: (0, n.jsx)(eE, {
                                                focusable: "false"
                                            })
                                        })]
                                    })]
                                })
                            }, e.id))
                        }), (0, n.jsxs)(t8, {
                            children: [(0, n.jsx)(t3, {
                                ref: p,
                                type: "button",
                                "aria-label": "Scroll shapes left",
                                onClick: g,
                                "data-analytics-action": "previous.click",
                                "data-analytics-target-id": "previous",
                                children: (0, n.jsx)(D, {
                                    "aria-hidden": "true",
                                    focusable: "false"
                                })
                            }), (0, n.jsx)(t6, {
                                "aria-hidden": "true"
                            }), (0, n.jsx)(t3, {
                                ref: f,
                                type: "button",
                                "aria-label": "Scroll shapes right",
                                onClick: m,
                                "data-analytics-action": "next.click",
                                "data-analytics-target-id": "next",
                                children: (0, n.jsx)(eE, {
                                    "aria-hidden": "true",
                                    focusable: "false"
                                })
                            })]
                        })]
                    })
                }),
                t9 = C.Ay.section.withConfig({
                    componentId: "sc-2449f963-0"
                })(['position:relative;width:100%;max-width:var(--dh-max-width,1728px);margin:0 auto;background-color:#000000;font-family:var(--font-gantari),"Founders Grotesk Regular",sans-serif;']),
                ie = C.Ay.p.withConfig({
                    componentId: "sc-2449f963-1"
                })(["position:absolute;left:62px;top:66px;margin:0;font-family:Helvetica,Arial,sans-serif;font-weight:400;font-size:14px;line-height:normal;letter-spacing:1.54px;text-transform:uppercase;color:#ffffff;"]),
                it = C.Ay.h2.withConfig({
                    componentId: "sc-2449f963-2"
                })(["position:absolute;left:62px;top:73px;margin:0;font-family:var(--font-playfair-display),Georgia,serif;font-weight:700;font-size:70px;line-height:normal;letter-spacing:-2.8px;color:#ffffff;white-space:nowrap;"]),
                ii = C.Ay.div.withConfig({
                    componentId: "sc-2449f963-3"
                })(["position:absolute;left:62px;top:270px;display:flex;flex-direction:column;gap:20px;width:400px;"]),
                ia = C.Ay.div.withConfig({
                    componentId: "sc-2449f963-4"
                })(["display:flex;align-items:baseline;gap:20px;padding-left:", ";white-space:nowrap;color:", ";transition:color 150ms ease,padding-left 150ms ease;"], ({
                    $active: e
                }) => e ? "12px" : "0", ({
                    $active: e
                }) => e ? "#ffffff" : "#9e9e9e"),
                io = C.Ay.button.withConfig({
                    componentId: "sc-2449f963-5"
                })(["display:flex;flex-direction:column;gap:20px;width:100%;padding:0;border:none;background:none;cursor:pointer;text-align:left;color:inherit;&:hover ", "{color:#ffffff;}&:focus-visible{outline:2px solid #ffffff;outline-offset:4px;}"], ia),
                ir = C.Ay.span.withConfig({
                    componentId: "sc-2449f963-6"
                })(["font-family:var(--font-playfair-display),Georgia,serif;font-weight:700;font-size:36px;letter-spacing:-1.44px;"]),
                is = C.Ay.span.withConfig({
                    componentId: "sc-2449f963-7"
                })(["font-weight:400;font-size:12px;letter-spacing:1.2px;text-transform:uppercase;"]),
                il = C.Ay.div.withConfig({
                    componentId: "sc-2449f963-8"
                })(["width:100%;height:", ";background-color:", ";transition:background-color 150ms ease,height 150ms ease;"], ({
                    $active: e
                }) => e ? "1.5px" : "1px", ({
                    $active: e
                }) => e ? "#ffffff" : "rgba(255, 255, 255, 0.24)"),
                ic = C.Ay.div.withConfig({
                    componentId: "sc-2449f963-9"
                })(["position:absolute;left:547px;top:250px;width:1119px;height:611px;"]),
                id = C.Ay.div.withConfig({
                    componentId: "sc-2449f963-10"
                })(["position:absolute;inset:0;overflow:hidden;"]),
                ip = (0, C.i7)(["from{opacity:0;transform:scale(1.06) translateY(6px);}to{opacity:1;transform:scale(1) translateY(0);}"]),
                ih = C.Ay.div.withConfig({
                    componentId: "sc-2449f963-11"
                })(["position:absolute;inset:0;img{object-fit:cover;}", ""], ({
                    $isEntering: e
                }) => e && (0, C.AH)(["animation:", " 700ms cubic-bezier(0.16,1,0.3,1) both;will-change:opacity,transform;"], ip)),
                iu = (0, C.Ay)(k.P).attrs({
                    variant: "solid",
                    tone: "dark",
                    size: "medium"
                }).withConfig({
                    componentId: "sc-2449f963-12"
                })(["position:absolute;right:40px;bottom:40px;z-index:2;"]),
                ig = a.memo(({
                    id: e,
                    data: t
                }) => {
                    let {
                        eyebrow: i,
                        heading: o,
                        materials: r
                    } = t, s = `${e}-heading`, l = (0, x.useRouter)(), [c, d] = (0, a.useState)(r[0] ? .id), p = (0, a.useCallback)(e => {
                        let {
                            materialId: t
                        } = e.currentTarget.dataset;
                        t && d(t)
                    }, []), f = (0, a.useCallback)(e => {
                        let {
                            materialId: t
                        } = e.currentTarget.dataset;
                        t && d(t)
                    }, []), h = (0, a.useCallback)(e => {
                        let {
                            materialId: t
                        } = e.currentTarget.dataset, i = r.find(e => e.id === t);
                        i ? .cta ? .href && l.push((0, Y.A)(i.cta.href))
                    }, [r, l]), u = (0, a.useMemo)(() => r.find(e => e.id === c) ? ? r[0], [r, c]), g = r.findIndex(e => e.id === u ? .id) + 1, m = (0, a.useRef)(0), [w, b] = (0, a.useState)(() => u ? [{
                        material: u,
                        key: m.current
                    }] : []);
                    (0, a.useEffect)(() => {
                        u && b(e => e[e.length - 1] ? .material.id === u.id ? e : (m.current += 1, [...e, {
                            material: u,
                            key: m.current
                        }]))
                    }, [u]);
                    let y = (0, a.useCallback)(e => {
                        b(t => {
                            let i = t[t.length - 1];
                            return t.length < 2 || i ? .key !== e ? t : [i]
                        })
                    }, []);
                    return u && 0 !== w.length ? (0, n.jsx)(t9, {
                        "aria-labelledby": s,
                        "data-analytics-section": e,
                        "data-analytics-view": "section.view",
                        children: (0, n.jsxs)(X, {
                            designHeight: 1056,
                            children: [(0, n.jsx)(ie, {
                                children: i
                            }), (0, n.jsx)(it, {
                                id: s,
                                children: o
                            }), (0, n.jsx)(ii, {
                                role: "list",
                                "aria-label": i,
                                children: r.map((e, t) => {
                                    let i = e.id === u.id;
                                    return (0, n.jsxs)(io, {
                                        type: "button",
                                        role: "listitem",
                                        "data-material-id": e.id,
                                        "data-analytics-action": `${e.id}.select`,
                                        "data-analytics-target-id": e.id,
                                        "data-analytics-target-name": e.label,
                                        "data-analytics-position": t + 1,
                                        "data-cta-href": (0, Y.A)(e.cta.href),
                                        "aria-current": i ? "true" : void 0,
                                        $active: i,
                                        onMouseEnter: p,
                                        onFocus: f,
                                        onClick: h,
                                        children: [(0, n.jsxs)(ia, {
                                            $active: i,
                                            children: [(0, n.jsx)(ir, {
                                                children: e.label
                                            }), (0, n.jsx)(is, {
                                                children: e.spec
                                            })]
                                        }), (0, n.jsx)(il, {
                                            $active: i,
                                            "aria-hidden": "true"
                                        })]
                                    }, e.id)
                                })
                            }), (0, n.jsxs)(ic, {
                                children: [(0, n.jsx)(id, {
                                    children: w.map((e, t) => {
                                        let i = t === w.length - 1;
                                        return (0, n.jsx)(ih, {
                                            $isEntering: t > 0,
                                            "aria-hidden": !i,
                                            onAnimationEnd: t > 0 ? () => y(e.key) : void 0,
                                            children: (0, n.jsx)(B(), {
                                                src: e.material.image,
                                                alt: e.material.imageAlt,
                                                fill: !0,
                                                sizes: "1119px",
                                                priority: 0 === t
                                            })
                                        }, e.key)
                                    })
                                }), (0, n.jsx)(iu, {
                                    href: u.cta.href,
                                    "data-analytics-action": `${u.id}.click`,
                                    "data-analytics-target-id": u.id,
                                    "data-analytics-target-name": u.cta.label,
                                    "data-analytics-position": g,
                                    children: u.cta.label
                                })]
                            })]
                        })
                    }) : null
                }),
                im = C.Ay.section.withConfig({
                    componentId: "sc-e893bfba-0"
                })(['position:relative;width:100%;max-width:var(--dh-max-width,1728px);margin:0 auto;display:flex;flex-direction:column;font-family:var(--font-gantari),"Founders Grotesk Regular",sans-serif;']),
                ix = C.Ay.div.withConfig({
                    componentId: "sc-e893bfba-1"
                })(["position:relative;display:flex;width:100%;aspect-ratio:1728 / 854;background-color:#fffefc;"]),
                iw = C.Ay.div.withConfig({
                    componentId: "sc-e893bfba-2"
                })(["position:relative;flex:0 0 50%;width:clamp(420px,49.88vw,862px);"]),
                ib = C.Ay.div.withConfig({
                    componentId: "sc-e893bfba-3"
                })(["position:absolute;left:clamp(48px,7.64vw,132px);top:clamp(80px,10.82vw,187px);right:clamp(24px,4vw,60px);max-width:520px;"]),
                iy = C.Ay.p.withConfig({
                    componentId: "sc-e893bfba-4"
                })(["margin:0;font-family:Helvetica,Arial,sans-serif;font-weight:400;font-size:14px;line-height:normal;letter-spacing:1.54px;text-transform:uppercase;color:#080808;"]),
                iv = C.Ay.h2.withConfig({
                    componentId: "sc-e893bfba-5"
                })(["margin:0;font-family:var(--font-playfair-display),Georgia,serif;font-weight:700;font-size:clamp(56px,6.48vw,112px);line-height:0.98;letter-spacing:-4.48px;color:#080808;em{font-weight:500;font-style:italic;}"]),
                ij = C.Ay.p.withConfig({
                    componentId: "sc-e893bfba-6"
                })(["margin:32px 0 0;font-weight:400;font-size:clamp(18px,1.39vw,24px);line-height:1.4;letter-spacing:-0.48px;color:var(--Neutrals-Black,#080808);width:80%;"]),
                iC = C.Ay.a.withConfig({
                    componentId: "sc-e893bfba-7"
                })(["display:inline-flex;align-items:center;gap:12px;margin-top:40px;padding:4px 0 8px;border-bottom:1px solid #080808;text-decoration:none;span{font-weight:700;font-size:16px;line-height:24px;letter-spacing:1.6px;text-transform:uppercase;color:#080808;white-space:nowrap;}svg{width:24px;height:24px;flex-shrink:0;color:#080808;}&:focus-visible{outline:2px solid #080808;outline-offset:4px;}"]),
                ik = C.Ay.span.attrs({
                    $variant: "text",
                    $tone: "light",
                    $size: "large"
                }).withConfig({
                    componentId: "sc-e893bfba-8"
                })(["", " position:absolute;right:4rem;bottom:4rem;font-size:clamp(16px,1.27315vw,26.23px);"], tS.Xj),
                iA = (0, C.AH)(["cursor:pointer;text-decoration:none;img{object-fit:cover;transition:transform 450ms cubic-bezier(0.16,1,0.3,1);}&:hover img,&:focus-visible img{transform:scale(1.1);}&:hover ", ",&:focus-visible ", '{border-bottom-width:3px;color:var(--neutrals-black-l-5,#e5e5e5);[data-slot="label"],[data-slot="end-icon"]{transform:translateY(-1px);}}&:focus-visible{outline:2px solid #ffffff;outline-offset:-4px;}@media (prefers-reduced-motion:reduce){img{transition:none;}&:hover img,&:focus-visible img{transform:none;}}'], ik, ik),
                iI = (0, C.Ay)(V()).withConfig({
                    componentId: "sc-e893bfba-9"
                })(["position:relative;flex:1 1 auto;min-width:0;overflow:hidden;background-color:#080808;", ""], iA),
                iL = C.Ay.div.withConfig({
                    componentId: "sc-e893bfba-10"
                })(["position:absolute;left:0;right:0;bottom:0;height:163px;background:linear-gradient(180deg,rgba(8,8,8,0) 0%,rgba(8,8,8,0.65) 100%);pointer-events:none;"]),
                iE = C.Ay.div.withConfig({
                    componentId: "sc-e893bfba-11"
                })(["position:relative;display:flex;width:100%;aspect-ratio:1728 / 854;"]),
                iS = (0, C.Ay)(V()).withConfig({
                    componentId: "sc-e893bfba-12"
                })(["position:relative;flex:1 1 50%;min-width:0;overflow:hidden;background-color:#080808;", ""], iA),
                iM = a.memo(({
                    id: e,
                    data: t
                }) => {
                    let {
                        banner: i,
                        cards: a
                    } = t, o = `${e}-heading`;
                    return (0, n.jsxs)(im, {
                        "aria-labelledby": o,
                        "data-analytics-section": e,
                        "data-analytics-view": "section.view",
                        children: [(0, n.jsxs)(ix, {
                            children: [(0, n.jsx)(iw, {
                                children: (0, n.jsxs)(ib, {
                                    children: [(0, n.jsx)(iy, {
                                        children: i.eyebrow
                                    }), (0, n.jsxs)(iv, {
                                        id: o,
                                        children: [i.headingLine1, (0, n.jsx)("br", {}), i.headingLine2, " ", (0, n.jsx)("em", {
                                            children: i.headingLine2Italic
                                        })]
                                    }), (0, n.jsx)(ij, {
                                        children: i.description
                                    }), i ? .cta && (0, n.jsx)(V(), {
                                        href: (0, Y.A)(i.cta.href),
                                        passHref: !0,
                                        legacyBehavior: !0,
                                        children: (0, n.jsxs)(iC, {
                                            "data-analytics-action": "banner.click",
                                            "data-analytics-target-id": "banner",
                                            "data-analytics-target-name": i.cta.label,
                                            children: [(0, n.jsx)("span", {
                                                children: i.cta.label
                                            }), (0, n.jsx)(T.A, {
                                                "aria-hidden": "true",
                                                focusable: "false"
                                            })]
                                        })
                                    })]
                                })
                            }), (0, n.jsxs)(iI, {
                                href: (0, Y.A)(i.imageCta.href),
                                "data-analytics-view": "banner.view",
                                "data-analytics-action": "banner.click",
                                "data-analytics-target-id": "banner",
                                "data-analytics-target-name": i.imageCta.label,
                                children: [(0, n.jsx)(B(), {
                                    src: i.image,
                                    alt: i.imageAlt,
                                    fill: !0,
                                    sizes: "866px"
                                }), (0, n.jsx)(iL, {
                                    "aria-hidden": "true"
                                }), (0, n.jsxs)(ik, {
                                    children: [(0, n.jsx)("span", {
                                        "data-slot": "label",
                                        children: i.imageCta.label
                                    }), (0, n.jsx)("span", {
                                        "data-slot": "end-icon",
                                        "aria-hidden": "true",
                                        children: (0, n.jsx)(T.A, {
                                            focusable: "false"
                                        })
                                    })]
                                })]
                            })]
                        }), (0, n.jsx)(iE, {
                            children: a.map((e, t) => (0, n.jsxs)(iS, {
                                href: (0, Y.A)(e.cta.href),
                                "data-analytics-view": `${e.id}.view`,
                                "data-analytics-action": `${e.id}.click`,
                                "data-analytics-target-id": e.id,
                                "data-analytics-target-name": e.cta.label,
                                "data-analytics-position": t + 1,
                                children: [(0, n.jsx)(B(), {
                                    src: e.image,
                                    alt: e.imageAlt,
                                    fill: !0,
                                    sizes: "50vw"
                                }), (0, n.jsx)(iL, {
                                    "aria-hidden": "true"
                                }), (0, n.jsxs)(ik, {
                                    children: [(0, n.jsx)("span", {
                                        "data-slot": "label",
                                        children: e.cta.label
                                    }), (0, n.jsx)("span", {
                                        "data-slot": "end-icon",
                                        "aria-hidden": "true",
                                        children: (0, n.jsx)(T.A, {
                                            focusable: "false"
                                        })
                                    })]
                                })]
                            }, e.id))
                        })]
                    })
                }),
                i_ = C.Ay.section.withConfig({
                    componentId: "sc-4f217674-0"
                })(['position:relative;width:100%;max-width:var(--dh-max-width,1728px);margin:0 auto;padding:clamp(40px,4vw,64px) 0 clamp(56px,6vw,96px);background-color:#ffffff;font-family:var(--font-gantari),"Founders Grotesk Regular",sans-serif;box-sizing:border-box;']),
                iR = C.Ay.div.withConfig({
                    componentId: "sc-4f217674-1"
                })(["display:flex;flex-direction:column;gap:8px;padding:0 clamp(24px,4vw,64px);"]),
                iz = C.Ay.p.withConfig({
                    componentId: "sc-4f217674-2"
                })(["margin:0;font-weight:400;font-size:14px;line-height:normal;letter-spacing:1.54px;text-transform:uppercase;color:#666666;"]),
                iD = C.Ay.h2.withConfig({
                    componentId: "sc-4f217674-3"
                })(["margin:0;font-family:var(--font-playfair-display),Georgia,serif;font-weight:600;font-size:clamp(42px,5.1vw,88px);line-height:84px;letter-spacing:clamp(-1.6px,-0.2vw,-3.52px);color:#080808;"]),
                iT = C.Ay.div.withConfig({
                    componentId: "sc-4f217674-4"
                })(["--brands-gap:clamp(16px,2.8vw,48px);--brands-pad:clamp(24px,4vw,64px);display:flex;gap:var(--brands-gap);margin-top:clamp(48px,4.05vw,70px);padding:0 var(--brands-pad);overflow-x:auto;scroll-behavior:smooth;scrollbar-width:none;box-sizing:border-box;&::-webkit-scrollbar{display:none;}"]),
                i$ = C.Ay.a.withConfig({
                    componentId: "sc-4f217674-5"
                })(["position:relative;flex:0 0 min(600px,calc((100% - var(--brands-gap)) / 2));width:min(600px,calc((100% - var(--brands-gap)) / 2));aspect-ratio:1 / 1;height:auto;overflow:hidden;box-shadow:0px 0px 4px 0px rgba(0,0,66,0.1);text-decoration:none;> img{object-fit:cover;transition:transform 450ms cubic-bezier(0.16,1,0.3,1);}&:hover > img,&:focus-visible > img{transform:scale(1.06);}&:focus-visible{outline:2px solid #080808;outline-offset:4px;}"]),
                iO = C.Ay.div.withConfig({
                    componentId: "sc-4f217674-6"
                })(["position:absolute;inset:0;background:radial-gradient(circle at center,rgba(8,8,8,0.2) 0%,rgba(8,8,8,0.1) 100%);pointer-events:none;"]),
                iP = C.Ay.div.withConfig({
                    componentId: "sc-4f217674-7"
                })(["position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(", "px,80%);aspect-ratio:", ";height:auto;mix-blend-mode:plus-lighter;img{object-fit:contain;scale:0.7;}"], ({
                    $width: e
                }) => e, ({
                    $width: e,
                    $height: t
                }) => `${e} / ${t}`),
                iN = a.memo(({
                    id: e,
                    data: t
                }) => {
                    let {
                        eyebrow: i,
                        heading: a,
                        brands: o
                    } = t, r = `${e}-heading`;
                    return (0, n.jsxs)(i_, {
                        "aria-labelledby": r,
                        "data-analytics-section": e,
                        "data-analytics-view": "section.view",
                        children: [(0, n.jsxs)(iR, {
                            children: [(0, n.jsx)(iz, {
                                children: i
                            }), (0, n.jsx)(iD, {
                                id: r,
                                children: a
                            })]
                        }), (0, n.jsx)(iT, {
                            children: o.map((e, t) => (0, n.jsx)(V(), {
                                href: (0, Y.A)(e.href),
                                passHref: !0,
                                legacyBehavior: !0,
                                children: (0, n.jsxs)(i$, {
                                    "aria-label": e.name,
                                    "data-analytics-view": `${e.id}.view`,
                                    "data-analytics-action": `${e.id}.click`,
                                    "data-analytics-target-id": e.id,
                                    "data-analytics-target-name": e.name,
                                    "data-analytics-position": t + 1,
                                    children: [(0, n.jsx)(B(), {
                                        src: e.image,
                                        alt: "",
                                        fill: !0,
                                        sizes: "(max-width: 1728px) calc((100vw - 48px) / 2), 600px"
                                    }), (0, n.jsx)(iO, {
                                        "aria-hidden": "true"
                                    }), (0, n.jsx)(iP, {
                                        $width: e.logoWidth,
                                        $height: e.logoHeight,
                                        children: (0, n.jsx)(B(), {
                                            src: e.logo,
                                            alt: e.name,
                                            fill: !0,
                                            sizes: `(max-width: 1728px) min(${e.logoWidth}px, 40vw), ${e.logoWidth}px`
                                        })
                                    })]
                                })
                            }, e.id))
                        })]
                    })
                }),
                iF = C.Ay.section.withConfig({
                    componentId: "sc-649affc1-0"
                })(['position:relative;width:100%;max-width:var(--dh-max-width,1728px);aspect-ratio:1728 / 864;margin:0 auto;overflow:hidden;background-color:#080808;font-family:var(--font-gantari),"Founders Grotesk Regular",sans-serif;img{object-fit:cover;}']),
                iG = C.Ay.div.withConfig({
                    componentId: "sc-649affc1-1"
                })(["position:absolute;left:0;top:0;bottom:0;width:46.3%;background:linear-gradient(90deg,rgba(8,8,8,0.33) 0%,rgba(8,8,8,0) 100%);pointer-events:none;"]),
                iH = C.Ay.div.withConfig({
                    componentId: "sc-649affc1-2"
                })(["position:absolute;left:-8%;top:-12%;width:40%;aspect-ratio:1 / 1;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,0.45) 0%,rgba(255,255,255,0) 70%);mix-blend-mode:multiply;pointer-events:none;"]),
                iW = C.Ay.p.withConfig({
                    componentId: "sc-649affc1-3"
                })(["position:absolute;left:clamp(40px,4.63vw,80px);top:clamp(40px,4.63vw,74px);margin:0;font-family:Helvetica,Arial,sans-serif;font-weight:400;font-size:clamp(12px,0.81vw,14px);line-height:normal;letter-spacing:1.54px;text-transform:uppercase;color:#ffffff;mix-blend-mode:plus-lighter;"]),
                iV = C.Ay.h2.withConfig({
                    componentId: "sc-649affc1-4"
                })(["position:absolute;left:clamp(40px,4.63vw,80px);top:clamp(44px,5.10vw,88px);margin:0;max-width:calc(100% - clamp(80px,9.26vw,160px));font-family:var(--font-playfair-display),Georgia,serif;font-weight:700;font-size:clamp(56px,6.48vw,112px);line-height:0.87;letter-spacing:clamp(-6.72px,-0.39vw,-3.5px);color:#ffffff;em{display:block;font-weight:400;font-style:italic;mix-blend-mode:plus-lighter;}"]),
                iU = C.Ay.div.withConfig({
                    componentId: "sc-649affc1-5"
                })(["position:absolute;left:clamp(24px,3.7vw,64px);right:clamp(24px,3.7vw,64px);bottom:clamp(24px,2.78vw,48px);display:flex;align-items:flex-end;justify-content:space-between;gap:clamp(8px,1.16vw,20px);"]),
                iB = C.Ay.a.withConfig({
                    componentId: "sc-649affc1-6"
                })(["flex:1 1 0;min-width:0;margin:0;font-weight:400;font-size:clamp(16px,1.85vw,32px);line-height:1.2;letter-spacing:-0.64px;text-align:center;color:#ffffff;text-decoration:none;cursor:pointer;overflow-wrap:break-word;&:hover,&:focus-visible{text-underline-offset:4px;}&:focus-visible{outline:2px solid currentColor;outline-offset:4px;}"]),
                iY = a.memo(({
                    id: e,
                    data: t
                }) => {
                    let {
                        eyebrow: i,
                        headingLine1: a,
                        headingLine2Italic: o,
                        image: r,
                        imageAlt: s,
                        services: l
                    } = t, c = `${e}-heading`;
                    return (0, n.jsxs)(iF, {
                        "aria-labelledby": c,
                        "data-analytics-section": e,
                        "data-analytics-view": "section.view",
                        children: [(0, n.jsx)(B(), {
                            src: r,
                            alt: s,
                            fill: !0,
                            sizes: "1728px"
                        }), (0, n.jsx)(iH, {
                            "aria-hidden": "true"
                        }), (0, n.jsx)(iG, {
                            "aria-hidden": "true"
                        }), (0, n.jsx)(iW, {
                            children: i
                        }), (0, n.jsxs)(iV, {
                            id: c,
                            children: [a, (0, n.jsx)("em", {
                                children: o
                            })]
                        }), (0, n.jsx)(iU, {
                            children: l.map((e, t) => (0, n.jsx)(V(), {
                                href: (0, Y.A)(e.href),
                                passHref: !0,
                                legacyBehavior: !0,
                                children: (0, n.jsx)(iB, {
                                    "data-analytics-action": `${e.id}.click`,
                                    "data-analytics-target-id": e.id,
                                    "data-analytics-target-name": e.label,
                                    "data-analytics-position": t + 1,
                                    children: e.label
                                })
                            }, e.id))
                        })]
                    })
                }),
                iK = C.Ay.section.withConfig({
                    componentId: "sc-a11540c2-0"
                })(['position:relative;width:100%;max-width:var(--dh-max-width,1728px);margin:0 auto;padding:64px 0 96px;background-color:#fffefc;font-family:var(--font-gantari),"Founders Grotesk Regular",sans-serif;']),
                iJ = C.Ay.div.withConfig({
                    componentId: "sc-a11540c2-1"
                })(["position:relative;display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:24px;padding:0 clamp(52px,4.63vw,80px);"]),
                iX = C.Ay.div.withConfig({
                    componentId: "sc-a11540c2-2"
                })(["display:flex;flex-direction:column;gap:4px;"]),
                iZ = C.Ay.p.withConfig({
                    componentId: "sc-a11540c2-3"
                })(["margin:0;font-family:Helvetica,Arial,sans-serif;font-weight:400;font-size:14px;line-height:normal;letter-spacing:1.54px;text-transform:uppercase;color:#080808;"]),
                iq = C.Ay.h2.withConfig({
                    componentId: "sc-a11540c2-4"
                })(["margin:0;font-family:var(--font-playfair-display),Georgia,serif;font-weight:600;font-size:clamp(60px,6.94vw,120px);line-height:1.05;letter-spacing:-7.2px;color:#080808;em{font-weight:400;font-style:italic;}strong{font-weight:600;font-style:italic;}"]);
            C.Ay.a.withConfig({
                componentId: "sc-a11540c2-5"
            })(["display:inline-flex;flex-direction:column;align-items:flex-end;gap:12px;text-decoration:none;"]), C.Ay.span.withConfig({
                componentId: "sc-a11540c2-6"
            })(["display:inline-flex;align-items:center;gap:12px;svg{width:16px;height:16px;flex-shrink:0;}"]), C.Ay.span.withConfig({
                componentId: "sc-a11540c2-7"
            })(["font-family:Helvetica,Arial,sans-serif;font-weight:400;font-size:11px;letter-spacing:3.52px;text-transform:uppercase;color:#080808;"]), C.Ay.span.withConfig({
                componentId: "sc-a11540c2-8"
            })(["display:block;width:100%;height:1px;background-color:#080808;"]);
            let iQ = C.Ay.div.withConfig({
                    componentId: "sc-a11540c2-9"
                })(["display:flex;width:100%;align-items:center;justify-content:center;gap:clamp(16px,2vw,40px);padding:52px clamp(52px,4.63vw,80px);box-sizing:border-box;"]),
                i0 = C.Ay.a.withConfig({
                    componentId: "sc-a11540c2-10"
                })(["position:relative;z-index:", ";display:flex;flex:1 1 0;align-items:center;justify-content:center;min-width:0;max-width:540px;width:100%;height:clamp(480px,calc(41.09vw + 66px),776px);text-decoration:none;color:inherit;&:focus-visible{outline:2px solid #080808;outline-offset:-4px;}"], ({
                    $lifted: e
                }) => e ? 2 : 1),
                i1 = C.Ay.div.withConfig({
                    componentId: "sc-a11540c2-11"
                })(["display:flex;flex-direction:column;align-items:flex-start;gap:10px;width:", ";transition:width 0.45s cubic-bezier(0.4,0,0.2,1);"], ({
                    $lifted: e
                }) => e ? "100%" : "calc(440 / 540 * 100%)"),
                i2 = C.Ay.div.withConfig({
                    componentId: "sc-a11540c2-12"
                })(["position:relative;width:100%;height:", ';overflow:hidden;transition:height 0.45s cubic-bezier(0.4,0,0.2,1);img,video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;}&::after{content:"";position:absolute;inset:0;background:rgba(0,0,0,0.5);opacity:', ";pointer-events:none;transition:opacity 0.45s cubic-bezier(0.4,0,0.2,1);}"], ({
                    $lifted: e
                }) => e ? "clamp(380px, 41.09vw, 710px)" : "clamp(300px, 33.91vw, 586px)", ({
                    $dimmed: e
                }) => +!!e),
                i5 = C.Ay.h3.withConfig({
                    componentId: "sc-a11540c2-13"
                })(['margin:0;font-family:var(--font-gantari),"Founders Grotesk Regular",sans-serif;font-weight:700;font-size:16px;line-height:20px;letter-spacing:1.6px;text-transform:uppercase;color:#000000;']),
                i4 = C.Ay.p.withConfig({
                    componentId: "sc-a11540c2-14"
                })(['margin:0;font-family:var(--font-gantari),"Founders Grotesk Regular",sans-serif;font-weight:400;font-size:14px;line-height:16px;letter-spacing:0.56px;text-transform:uppercase;color:#000000;']),
                i8 = a.memo(({
                    id: e,
                    data: t
                }) => {
                    let {
                        eyebrow: i,
                        headingPlain: o,
                        headingItalic: r,
                        headingBoldItalic: s,
                        posts: l
                    } = t, c = `${e}-heading`, d = l[0] ? .id ? ? null, [p, f] = (0, a.useState)(null), [h, u] = (0, a.useState)(!1), [g, m] = (0, a.useState)(!1), x = (0, a.useRef)({}), w = (0, a.useRef)(null), b = (0, a.useRef)(!1), y = (0, a.useCallback)(e => {
                        let {
                            postId: t
                        } = e.currentTarget.dataset;
                        t && (f(t), m(!0))
                    }, []), v = (0, a.useCallback)(e => {
                        let {
                            postId: t
                        } = e.currentTarget.dataset;
                        t && (f(t), m(!0))
                    }, []), j = (0, a.useCallback)(() => {
                        f(null), m(!1)
                    }, []);
                    (0, a.useEffect)(() => {
                        let e = w.current;
                        if (!e) return;
                        if (!("IntersectionObserver" in window)) {
                            b.current || (b.current = !0, f(d), u(!0), m(!0));
                            return
                        }
                        let t = new IntersectionObserver(e => {
                            let t = e[0];
                            if (t) {
                                if (t.isIntersecting) {
                                    u(!0), b.current || (b.current = !0, f(d), m(!0));
                                    return
                                }
                                u(!1), m(!1), f(null)
                            }
                        }, {
                            threshold: .35
                        });
                        return t.observe(e), () => t.disconnect()
                    }, [d]);
                    let C = (0, a.useCallback)((e, t) => {
                        x.current[e] = t, t && (t.muted = !0, t.currentTime = 0, t.play().catch(() => void 0))
                    }, []);
                    return (0, n.jsxs)(iK, {
                        ref: w,
                        "aria-labelledby": c,
                        "data-analytics-section": e,
                        "data-analytics-view": "section.view",
                        children: [(0, n.jsx)(iJ, {
                            children: (0, n.jsxs)(iX, {
                                children: [(0, n.jsx)(iZ, {
                                    children: i
                                }), (0, n.jsxs)(iq, {
                                    id: c,
                                    children: [o, (0, n.jsx)("em", {
                                        children: r
                                    }), (0, n.jsx)("strong", {
                                        children: s
                                    })]
                                })]
                            })
                        }), (0, n.jsx)(iQ, {
                            onMouseLeave: j,
                            children: l.map((e, t) => {
                                let i = p === e.id,
                                    a = null !== p && !i,
                                    o = !!e.video && i && h && g;
                                return (0, n.jsx)(V(), {
                                    href: (0, Y.A)(e.href),
                                    passHref: !0,
                                    legacyBehavior: !0,
                                    children: (0, n.jsx)(i0, {
                                        "data-post-id": e.id,
                                        "data-analytics-view": `${e.id}.view`,
                                        "data-analytics-action": `${e.id}.click`,
                                        "data-analytics-target-id": e.id,
                                        "data-analytics-target-name": e.title,
                                        "data-analytics-position": t + 1,
                                        "data-analytics-media-type": e.video ? "video" : "image",
                                        onMouseEnter: y,
                                        onFocus: v,
                                        $lifted: i,
                                        children: (0, n.jsxs)(i1, {
                                            $lifted: i,
                                            children: [(0, n.jsx)(i2, {
                                                $dimmed: a,
                                                $lifted: i,
                                                children: o ? (0, n.jsx)("video", {
                                                    ref: t => C(e.id, t),
                                                    src: e.video,
                                                    poster: e.image,
                                                    muted: !0,
                                                    loop: !0,
                                                    playsInline: !0,
                                                    preload: "auto",
                                                    "aria-label": e.imageAlt
                                                }) : (0, n.jsx)(B(), {
                                                    src: e.image,
                                                    alt: e.imageAlt,
                                                    fill: !0,
                                                    sizes: "33vw"
                                                })
                                            }), (0, n.jsx)(i5, {
                                                children: e.title
                                            }), (0, n.jsx)(i4, {
                                                children: e.subtitle
                                            })]
                                        })
                                    })
                                }, e.id)
                            })
                        })]
                    })
                }),
                i3 = C.Ay.section.withConfig({
                    componentId: "sc-1b0106c9-0"
                })(['position:relative;width:100%;max-width:var(--dh-max-width,1728px);aspect-ratio:1728 / 972;margin:0 auto;overflow:hidden;background-color:#080808;font-family:var(--font-gantari),"Founders Grotesk Regular",sans-serif;img{object-fit:cover;object-position:center top;}']),
                i6 = C.Ay.a.withConfig({
                    componentId: "sc-1b0106c9-1"
                })(["display:block;position:absolute;inset:0;text-decoration:none;color:inherit;&:focus-visible{outline:2px solid #ffffff;outline-offset:-4px;}"]),
                i7 = C.Ay.div.withConfig({
                    componentId: "sc-1b0106c9-2"
                })(["position:absolute;left:0;top:0;bottom:0;width:974px;max-width:56.4%;background:linear-gradient( 90deg,rgba(8,8,8,0.33) 0%,rgba(8,8,8,0.2) 77.461%,rgba(8,8,8,0) 100% );pointer-events:none;"]),
                i9 = C.Ay.div.withConfig({
                    componentId: "sc-1b0106c9-3"
                })(["position:absolute;left:clamp(48px,7.64vw,132px);top:50%;transform:translateY(-50%);display:flex;flex-direction:column;align-items:flex-start;gap:24px;max-width:min(640px,70%);color:#ffffff;filter:drop-shadow(0 0 2px rgba(0,0,66,0.1));pointer-events:none;"]),
                ne = C.Ay.div.withConfig({
                    componentId: "sc-1b0106c9-4"
                })(["display:flex;flex-direction:column;align-items:flex-start;"]),
                nt = C.Ay.p.withConfig({
                    componentId: "sc-1b0106c9-5"
                })(["margin:0 0 -8px;font-weight:400;font-size:14px;line-height:16px;letter-spacing:0.56px;text-transform:uppercase;"]),
                ni = C.Ay.h2.withConfig({
                    componentId: "sc-1b0106c9-6"
                })(["display:flex;flex-direction:column;align-items:flex-start;margin:0;font-family:var(--font-playfair-display),Georgia,serif;font-size:clamp(56px,6.37vw,110px);line-height:1.2;letter-spacing:-2px;text-shadow:0 0 12px rgba(0,0,66,0.06);color:#ffffff;"]),
                nn = C.Ay.span.withConfig({
                    componentId: "sc-1b0106c9-7"
                })(["display:block;margin:0 0 -20px;font-weight:700;"]),
                na = C.Ay.span.withConfig({
                    componentId: "sc-1b0106c9-8"
                })(["display:flex;align-items:center;gap:clamp(12px,1.4vw,24px);white-space:nowrap;strong{font-weight:700;}em{font-weight:600;font-style:italic;letter-spacing:-4px;}"]),
                no = C.Ay.p.withConfig({
                    componentId: "sc-1b0106c9-9"
                })(["margin:0;max-width:426px;font-weight:400;font-size:clamp(18px,1.39vw,24px);line-height:1.33;letter-spacing:-0.48px;"]),
                nr = a.memo(({
                    id: e,
                    data: t
                }) => {
                    let {
                        eyebrow: i,
                        headingLine1: a,
                        headingLine2: o,
                        headingLine2Italic: r,
                        description: s,
                        image: l,
                        imageAlt: c,
                        href: d
                    } = t, p = `${e}-heading`, f = (0, n.jsxs)(n.Fragment, {
                        children: [(0, n.jsx)(B(), {
                            src: l,
                            alt: c,
                            fill: !0,
                            sizes: "1728px",
                            priority: !1
                        }), (0, n.jsx)(i7, {
                            "aria-hidden": "true"
                        }), (0, n.jsxs)(i9, {
                            children: [(0, n.jsxs)(ne, {
                                children: [(0, n.jsx)(nt, {
                                    children: i
                                }), (0, n.jsxs)(ni, {
                                    id: p,
                                    children: [(0, n.jsx)(nn, {
                                        children: a
                                    }), (0, n.jsxs)(na, {
                                        children: [(0, n.jsx)("strong", {
                                            children: o
                                        }), (0, n.jsx)("em", {
                                            children: r
                                        })]
                                    })]
                                })]
                            }), (0, n.jsx)(no, {
                                children: s
                            })]
                        })]
                    });
                    return (0, n.jsx)(i3, {
                        "aria-labelledby": p,
                        "data-analytics-section": e,
                        "data-analytics-view": "section.view",
                        children: d ? (0, n.jsx)(V(), {
                            href: (0, Y.A)(d),
                            passHref: !0,
                            legacyBehavior: !0,
                            children: (0, n.jsx)(i6, {
                                "data-analytics-action": "edge.click",
                                "data-analytics-target-id": "edge",
                                "data-analytics-target-name": o,
                                children: f
                            })
                        }) : f
                    })
                }),
                ns = {
                    header: v.A,
                    hero: H,
                    category: eg,
                    liveStream: tE,
                    trending: tB,
                    shapes: t7,
                    materials: ig,
                    frameYourStory: iM,
                    houseOfBrands: iN,
                    services: iY,
                    influencers: i8,
                    edge: nr,
                    footer: y.A
                };
            var nl = i(83473),
                nc = i.n(nl),
                nd = i(55382),
                np = i.n(nd);
            let nf = C.Ay.div.withConfig({
                componentId: "sc-a5d24a15-0"
            })(["display:flex;flex-direction:column;width:100%;max-width:var(--dh-max-width,1728px);margin:0 auto;"]);
            var nh = i(14580),
                nu = i(67386),
                ng = i(70303);
            let nm = "https://revenuemakerdata.com/trackings//lk/a.js",
                nx = ({
                    configData: e,
                    userInfo: t,
                    pageInfo: i
                }) => {
                    let o = (0, s.wA)(),
                        r = (0, x.useRouter)(),
                        l = (0, s.d4)(e => e.userInfo.phoneCapture),
                        {
                            trackAction: c
                        } = (0, nh.$)(),
                        [d, p] = (0, a.useState)(""),
                        [f, h] = (0, a.useState)(""),
                        [u, g] = (0, a.useState)(!1),
                        m = (0, a.useRef)(),
                        y = (0, a.useRef)(!1),
                        v = (0, a.useRef)(!1),
                        j = (0, a.useRef)(!1);
                    (0, a.useEffect)(() => {
                        if (!e ? .LOAD_REVENUE_MARKET_HOME_SCRIPT || document.querySelector(`script[src="${nm}"]`)) return;
                        let t = document.createElement("script");
                        t.type = "text/javascript", t.src = nm, t.async = !0, t.dataset.desktopHomeV2 = "revenue-maker", document.body.appendChild(t)
                    }, [e ? .LOAD_REVENUE_MARKET_HOME_SCRIPT]);
                    let C = (0, ng.jD)(e ? .PHONE_CAPTURE_POP_UP, {
                        SHOP_NOW: "Shop now",
                        OFFER_UNLOCKED: "Offer unlocked",
                        USE_CODE_S25: "",
                        OFF_25_PERCENT: "",
                        FIRST_PAIR_GLASSES: "",
                        ENTER_MOBILE_NUMBER: "Enter mobile number",
                        UNLOCK_OFFER: "Unlock offer",
                        TERM_CONDITION: "",
                        REDIRECT_URL: "/",
                        isEnable: !1
                    });
                    (0, a.useEffect)(() => {
                        if (!C.isEnable) return;
                        let e = () => {
                            window.scrollY <= 20 || m.current || (m.current = setTimeout(() => {
                                m.current = void 0, g(!w.nn.getItem("repeatFlowPhoneCapture"))
                            }, 3e3))
                        };
                        return window.addEventListener("scroll", e, {
                            passive: !0
                        }), () => {
                            m.current && clearTimeout(m.current), window.removeEventListener("scroll", e)
                        }
                    }, [C.isEnable]), (0, a.useEffect)(() => {
                        u && !y.current && (y.current = !0, c("phone-capture", "modal.view", {
                            targetId: "modal",
                            interactionType: "modal-view"
                        }))
                    }, [u, c]), (0, a.useEffect)(() => {
                        if (l.isLoading && v.current) {
                            j.current = !0;
                            return
                        }
                        j.current && !l.isLoading && (j.current = !1, l.phoneCapturedSuccess ? c("phone-capture", "form.success", {
                            targetId: "form",
                            responseStatus: "success",
                            interactionType: "form-response"
                        }) : l.isError && (h(l.errorMessage), c("phone-capture", "form.failure", {
                            targetId: "form",
                            responseStatus: "failure",
                            interactionType: "form-response"
                        })))
                    }, [l.errorMessage, l.isError, l.isLoading, l.phoneCapturedSuccess, c]);
                    let k = (0, a.useCallback)(() => {
                            c("phone-capture", "modal.dismiss", {
                                targetId: "dismiss",
                                interactionType: "modal-dismiss"
                            }), w.nn.setItem("repeatFlowPhoneCapture", "true"), g(!1)
                        }, [c]),
                        A = (0, a.useCallback)(e => {
                            e && (Number.isNaN(Number(e.target.value)) || (p(e.target.value), h("")))
                        }, []),
                        I = (0, a.useCallback)(() => {
                            c("phone-capture", "shop-now.click", {
                                targetId: "shop-now",
                                destinationUrl: C.REDIRECT_URL,
                                interactionType: "cta"
                            }), r.push(C.REDIRECT_URL)
                        }, [C.REDIRECT_URL, r, c]),
                        L = (0, a.useCallback)(() => {
                            v.current = !0, c("phone-capture", "form.submit", {
                                targetId: "form",
                                interactionType: "form-submit"
                            }), o((0, nu.d$)({
                                sessionId: t ? .sessionId ? ? "",
                                phone: d,
                                created_at: new Date,
                                UTM: window.location.search,
                                device_id: i ? .platform ? ? "",
                                platform: i ? .deviceType ? ? "",
                                is_verified: 0,
                                phoneCode: i ? .countryCode ? ? ""
                            }))
                        }, [o, d, i, c, t ? .sessionId]);
                    return (0, n.jsx)(b.A, {
                        dataLocale: C,
                        value: d,
                        showModal: u,
                        handleSubmit: L,
                        onInputChange: A,
                        closeModal: k,
                        isInvalidNumber: f,
                        deviceType: i ? .deviceType,
                        offerUnlocked: l.phoneCapturedSuccess,
                        countryCode: i ? .countryCode,
                        handleShopNow: I,
                        isLoading: l.isLoading,
                        dialogCss: "max-width: 900px; width:100%; margin-top:15%;border-radius:6px;"
                    })
                },
                nw = a.memo(({
                    config: e,
                    configData: t,
                    localeData: i,
                    userInfo: a,
                    pageInfo: o,
                    navDropdownConfig: r
                }) => {
                    let s = r ? .header,
                        l = r ? .footer;
                    return (0, n.jsxs)(nh.t, {
                        config: e,
                        configData: t,
                        localeData: i,
                        userInfo: a,
                        pageInfo: o,
                        navDropdownConfig: r,
                        children: [(0, n.jsx)(nx, {
                            configData: t,
                            userInfo: a,
                            pageInfo: o
                        }), (0, n.jsxs)(nf, {
                            id: "desktop-home",
                            "data-testid": "desktop-home-v2",
                            className: `${nc().variable} ${np().variable}`,
                            children: [s && (0, n.jsx)(v.A, {
                                id: "header",
                                data: s,
                                configData: t,
                                localeData: i,
                                userInfo: a,
                                pageInfo: o,
                                navDropdownConfig: r
                            }), e.widgets.map(e => {
                                if (!e.enabled || "header" === e.type && s || "footer" === e.type && l) return null;
                                let c = ns[e.type];
                                return c ? (0, n.jsx)(c, {
                                    id: e.id,
                                    data: e.data,
                                    configData: t,
                                    localeData: i,
                                    userInfo: a,
                                    pageInfo: o,
                                    navDropdownConfig: r
                                }, e.id) : null
                            }), l && (0, n.jsx)(y.A, {
                                id: "footer",
                                data: l,
                                configData: t,
                                localeData: i,
                                userInfo: a,
                                pageInfo: o,
                                navDropdownConfig: r
                            })]
                        })]
                    })
                }),
                nb = r()(() => i.e(87755).then(i.bind(i, 52413)), {
                    loadableGenerated: {
                        webpack: () => [52413]
                    },
                    ssr: !1
                }),
                ny = r()(() => i.e(83340).then(i.bind(i, 70149)), {
                    loadableGenerated: {
                        webpack: () => [70149]
                    },
                    ssr: !1
                }),
                nv = ({
                    configData: e
                }) => ((0, m.n)({
                    configData: e,
                    encryptionKey: e ? .HOME_ADDRESS_ENCRYPTION_KEY,
                    enableGeolocation: !0,
                    fetchExpressDelivery: !1,
                    geolocationDelayMs: 3e3
                }), null),
                nj = a.memo(({
                    data: e,
                    desktopHomeV2Config: t,
                    navDropdownConfig: i
                }) => {
                    var o;
                    let r, {
                            userData: l,
                            headerData: m,
                            localeData: x,
                            configData: w
                        } = e,
                        b = (0, s.d4)(e => e.userInfo),
                        y = (0, s.d4)(e => e.pageInfo),
                        [v, j] = (0, a.useState)(!1);
                    (0, a.useEffect)(() => {
                        j(!0)
                    }, []), (0, p.A)({
                        useMounted: !0,
                        userData: l
                    });
                    let C = w ? .CHAT_BOT_GATEWAY ? .HOME ? ? {},
                        {
                            redirectionUrl: k,
                            redirectionMessage: A
                        } = C,
                        I = (0, h.ps)(C, y.deviceType, b.isLogin),
                        {
                            handleClick: L,
                            showChatbotSheet: E,
                            chatbotUrl: S,
                            closeChatbotSheet: M
                        } = (0, f.A)({
                            isLogin: b.isLogin,
                            chatbotRedirectionUrl: k,
                            chatbotRedirectionMessage: A
                        });
                    return (0, n.jsxs)(n.Fragment, {
                        children: [(0, n.jsx)(nv, {
                            configData: w
                        }), (0, n.jsx)(u.A, {
                            children: (0, n.jsxs)(d.default, {
                                headerData: m,
                                isExchangeFlow: !1,
                                configData: w,
                                localeData: x,
                                trendingMenus: w ? .TRENDING_MENUS,
                                metaData: e ? .homePageMetaData,
                                languageSwitchData: w ? .LANGUAGE_SWITCH_DATA,
                                newHeader: "",
                                hideHeader: !0,
                                hideFooter: !0,
                                authDesignVariant: "desktopV2",
                                navDropdownConfig: i,
                                baseContainerStyles: {
                                    maxWidth: "var(--dh-max-width)",
                                    "--dh-max-width": "2060px"
                                },
                                children: [(0, n.jsxs)(c(), {
                                    children: [(0, n.jsx)("title", {
                                        children: e ? .homePageMetaData ? .title
                                    }), (0, n.jsx)("meta", {
                                        name: "description",
                                        content: e ? .homePageMetaData ? .description
                                    }), (r = "object" == typeof(o = e ? .homePageMetaData ? .alternate) ? Object.keys(o) : []).length > 0 ? r.map(e => {
                                        let t = o[e];
                                        return (0, n.jsx)("link", {
                                            rel: "alternate",
                                            href: t,
                                            hrefLang: e.toLowerCase()
                                        }, e)
                                    }) : (0, n.jsx)(n.Fragment, {}), (0, n.jsx)("link", {
                                        rel: "canonical",
                                        href: e ? .homePageMetaData ? .canonical
                                    }), (0, n.jsx)("link", {
                                        rel: "alternate",
                                        href: e ? .homePageMetaData ? .xDefault,
                                        hrefLang: "x-default"
                                    })]
                                }), (0, n.jsx)(g.A, {
                                    data: e
                                }), (0, n.jsx)(nw, {
                                    config: t,
                                    configData: w,
                                    localeData: x,
                                    userInfo: b,
                                    pageInfo: y,
                                    navDropdownConfig: i
                                }), v && I && (0, n.jsx)(nb, {
                                    config: C,
                                    deviceType: y.deviceType,
                                    isLogin: b.isLogin,
                                    isChatOpen: E,
                                    onClick: L,
                                    variant: "desktopV2"
                                }), (b.isLogin || E) && (0, n.jsx)(ny, {
                                    show: E,
                                    url: S,
                                    onClose: M,
                                    isRTL: y.isRTL
                                })]
                            })
                        })]
                    })
                });
            var nC = i(7644);
            let nk = r()(() => Promise.all([i.e(2456), i.e(37892), i.e(7966), i.e(22292), i.e(11423), i.e(16706), i.e(67749), i.e(77196), i.e(38992), i.e(51568), i.e(85855), i.e(84166), i.e(45972), i.e(90389), i.e(2950)]).then(i.bind(i, 11943)), {
                    loadableGenerated: {
                        webpack: () => [11943]
                    }
                }),
                nA = r()(() => Promise.all([i.e(1793), i.e(14558), i.e(7966), i.e(22292), i.e(11423), i.e(16706), i.e(51568), i.e(70009), i.e(5548)]).then(i.bind(i, 25676)), {
                    loadableGenerated: {
                        webpack: () => [25676]
                    }
                }),
                nI = a.memo(({
                    data: e,
                    device: t,
                    designSys: i,
                    desktopHomeV2Config: a,
                    navDropdownConfig: o
                }) => t === nC.oh.MOBILE ? (0, n.jsx)(nk, {
                    data: e
                }) : a ? .enabled ? (0, n.jsx)(nj, {
                    data: e,
                    desktopHomeV2Config: a,
                    navDropdownConfig: o ? ? null
                }) : (0, n.jsx)(nA, {
                    data: e
                }))
        },
        95877: (e, t, i) => {
            i.d(t, {
                KA: () => s,
                P8: () => c,
                wn: () => l
            });
            var n = i(67808),
                a = i(30896),
                o = i.n(a),
                r = i(65744);
            let s = e => {
                    if (e) {
                        let t = e[0].address_components.find(e => e.types.includes("postal_code")),
                            i = t ? .long_name ? ? t ? .short_name ? ? "",
                            a = e[0].address_components.find(e => e.types.includes("administrative_area_level_1")) ? .long_name || "",
                            o = e[0].address_components.find(e => e.types.includes("locality")) ? .long_name || "",
                            r = e[0].formatted_address,
                            {
                                lat: s,
                                lng: l
                            } = (0, n.rg)(e[0]);
                        return {
                            pincode: i,
                            administrativeState: a,
                            state: o,
                            addressArray: r,
                            lat: s,
                            lng: l,
                            placeId: e[0].place_id
                        }
                    }
                    return {
                        pincode: "",
                        administrativeState: "",
                        state: "",
                        addressArray: "",
                        lat: 0,
                        lng: 0,
                        placeId: ""
                    }
                },
                l = (e, t) => {
                    if (t) {
                        let i = o().AES.encrypt(JSON.stringify(e), t).toString();
                        localStorage.setItem("userAddress", i)
                    }
                },
                c = e => {
                    if (localStorage.getItem("userAddress") && e) {
                        let t = localStorage.getItem("userAddress"),
                            i = JSON.parse(o().AES.decrypt(t, e).toString(o().enc.Utf8));
                        return i ? .pincode && (i.pincode = (0, r.IM)(i.pincode)), i
                    }
                    return {}
                }
        }
    }
]);