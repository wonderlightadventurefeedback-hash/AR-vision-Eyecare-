(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [74539], {
        277: (e, t, r) => {
            "use strict";
            r.d(t, {
                A: () => n
            });
            var i = r(37876);
            r(14232);
            let n = ({
                title: e,
                titleId: t,
                ...r
            }) => (0, i.jsx)("img", { src: "/public/images/ar-vision-logo.png?v=10", alt: "AR Vision Eye Care", className: "ar-vision-logo-img", style: { height: "44px", width: "auto", maxWidth: "120px", objectFit: "contain", borderRadius: "5px", display: "block" } })
        },
        21298: (e, t, r) => {
            "use strict";
            r.d(t, {
                A: () => n
            });
            var i = r(37876);
            r(14232);
            let n = ({
                title: e,
                titleId: t,
                ...r
            }) => (0, i.jsxs)("svg", {
                xmlns: "http://www.w3.org/2000/svg",
                width: "1em",
                height: "1em",
                viewBox: "0 0 28 28",
                fill: "none",
                "aria-labelledby": t,
                ...r,
                children: [e ? (0, i.jsx)("title", {
                    id: t,
                    children: e
                }) : null, (0, i.jsx)("path", {
                    d: "M20.5625 20.125H9.97172C9.56189 20.1249 9.16508 19.981 8.85047 19.7184C8.53586 19.4558 8.32341 19.091 8.25016 18.6878L5.32984 2.625H2.625",
                    stroke: "currentColor",
                    strokeWidth: 1.25,
                    strokeLinecap: "round",
                    strokeLinejoin: "round"
                }), (0, i.jsx)("path", {
                    d: "M10.0625 24.5C11.2706 24.5 12.25 23.5206 12.25 22.3125C12.25 21.1044 11.2706 20.125 10.0625 20.125C8.85438 20.125 7.875 21.1044 7.875 22.3125C7.875 23.5206 8.85438 24.5 10.0625 24.5Z",
                    stroke: "currentColor",
                    strokeWidth: 1.25,
                    strokeLinecap: "round",
                    strokeLinejoin: "round"
                }), (0, i.jsx)("path", {
                    d: "M20.5625 24.5C21.7706 24.5 22.75 23.5206 22.75 22.3125C22.75 21.1044 21.7706 20.125 20.5625 20.125C19.3544 20.125 18.375 21.1044 18.375 22.3125C18.375 23.5206 19.3544 24.5 20.5625 24.5Z",
                    stroke: "currentColor",
                    strokeWidth: 1.25,
                    strokeLinecap: "round",
                    strokeLinejoin: "round"
                }), (0, i.jsx)("path", {
                    d: "M7.71641 15.75H21.4484C21.8583 15.7499 22.2551 15.606 22.5697 15.3434C22.8843 15.0808 23.0967 14.716 23.17 14.3128L24.5 7H6.125",
                    stroke: "currentColor",
                    strokeWidth: 1.25,
                    strokeLinecap: "round",
                    strokeLinejoin: "round"
                })]
            })
        },
        36358: (e, t, r) => {
            "use strict";
            r.d(t, {
                A: () => l
            });
            var i = r(37876),
                n = r(14232);
            let l = e => t => {
                let [r, l] = (0, n.useState)(!1), a = (0, n.useRef)(null), o = (0, n.useRef)(null);
                return (0, n.useEffect)(() => {
                    if (a.current) {
                        let e = new IntersectionObserver(([t]) => {
                            t.isIntersecting && (l(!0), e.disconnect())
                        }, {
                            threshold: .1,
                            rootMargin: "0px 0px 50px 0px"
                        });
                        return e.observe(a.current), () => e.disconnect()
                    }
                }, [a]), (0, n.useEffect)(() => {
                    if (r && a.current) {
                        let e = a.current.querySelectorAll("img[data-src]:not([src])"),
                            t = new IntersectionObserver((e, t) => {
                                e.forEach(e => {
                                    if (!e.isIntersecting) return;
                                    let r = e.target,
                                        i = r.getAttribute("data-src");
                                    r.setAttribute("src", i || ""), t.unobserve(r)
                                })
                            }, {
                                threshold: .1
                            });
                        e.forEach(e => {
                            t.observe(e)
                        })
                    }
                    return () => {}
                }, [r]), (0, i.jsx)("div", {
                    ref: a,
                    children: r && (0, i.jsx)(e, {
                        ref: o,
                        ...t
                    })
                })
            }
        },
        44633: (e, t, r) => {
            "use strict";
            r.d(t, {
                T: () => l,
                t: () => a
            });
            var i = r(14232);
            let n = (0, i.createContext)(!1),
                l = n.Provider,
                a = () => (0, i.useContext)(n)
        },
        47684: (e, t, r) => {
            "use strict";
            r.d(t, {
                A: () => n
            });
            var i = r(37876);
            r(14232);
            let n = ({
                title: e,
                titleId: t,
                ...r
            }) => (0, i.jsxs)("svg", {
                width: "1em",
                height: "1em",
                viewBox: "0 0 24 24",
                fill: "none",
                xmlns: "http://www.w3.org/2000/svg",
                "aria-labelledby": t,
                ...r,
                children: [e ? (0, i.jsx)("title", {
                    id: t,
                    children: e
                }) : null, (0, i.jsx)("path", {
                    d: "m21 21-6-6m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z",
                    stroke: "currentColor",
                    strokeWidth: 1.5,
                    strokeLinejoin: "round"
                })]
            })
        },
        48865: (e, t, r) => {
            "use strict";
            r.d(t, {
                A: () => l
            });
            var i = r(37876),
                n = r(14232);
            let l = ({
                data: e,
                id: t = "json-ld"
            }) => {
                let r = (0, n.useMemo)(() => e && Object.keys(e).length ? JSON.stringify(e) : null, [e]),
                    l = (0, n.useMemo)(() => ({
                        __html: r
                    }), [r]);
                return r ? (0, i.jsx)("script", {
                    id: t,
                    type: "application/ld+json",
                    dangerouslySetInnerHTML: l
                }) : null
            }
        },
        50477: () => {},
        53184: (e, t, r) => {
            "use strict";
            r.d(t, {
                A: () => n
            });
            var i = r(37876);
            r(14232);
            let n = ({
                title: e,
                titleId: t,
                ...r
            }) => (0, i.jsxs)("svg", {
                xmlns: "http://www.w3.org/2000/svg",
                width: "28",
                height: "28",
                viewBox: "0 0 28 28",
                fill: "none",
                "aria-labelledby": t,
                ...r,
                children: [e ? (0, i.jsx)("title", {
                    id: t,
                    children: e
                }) : null, (0, i.jsx)("path", {
                    d: "M14 24.5C14 24.5 2.625 18.375 2.625 11.1562C2.625 9.58982 3.24726 8.08754 4.3549 6.9799C5.46254 5.87226 6.96482 5.25 8.53125 5.25C11.002 5.25 13.1184 6.59641 14 8.75C14.8816 6.59641 16.998 5.25 19.4688 5.25C21.0352 5.25 22.5375 5.87226 23.6451 6.9799C24.7527 8.08754 25.375 9.58982 25.375 11.1562C25.375 18.375 14 24.5 14 24.5Z",
                    stroke: "currentColor",
                    strokeWidth: "1.25",
                    strokeLinecap: "round",
                    strokeLinejoin: "round"
                })]
            })
        },
        91353: (e, t, r) => {
            "use strict";
            r.d(t, {
                $$: () => O,
                $i: () => D,
                CS: () => _,
                FE: () => I,
                Hg: () => s,
                JP: () => u,
                PM: () => V,
                ak: () => B,
                gF: () => v,
                l3: () => A,
                lb: () => L,
                sf: () => W,
                w7: () => Z
            });
            var i = r(85760),
                n = r(25164),
                l = r(53196),
                a = r(23951),
                o = r(70303);
            let c = "https://schema.org",
                s = e => {
                    let t = (e || "IN").toLowerCase();
                    return l.E ? .[t] ? .domain ? ? l.E.in.domain
                },
                u = e => ({
                    country: e ? .country ? ? "IN".toLowerCase(),
                    subdirectoryPath: e ? .subdirectoryPath !== void 0 ? e.subdirectoryPath : ""
                }),
                d = e => a.sG.find(t => e.includes(t)) ? ? "",
                p = e => {
                    let t = d(e);
                    return t ? e.slice(0, e.indexOf(t)).replace(/\/+$/, "") : e.replace(/\/+$/, "")
                },
                m = e => {
                    let t = {};
                    for (let [r, i] of Object.entries(e)) null != i && "" !== i && (t[r] = i);
                    return t
                },
                g = e => `${v(e)}/#organization`,
                h = e => `${v(e)}/#website`,
                f = e => {
                    if (!e) return;
                    let t = (Array.isArray(e) ? e : [e]).filter(Boolean);
                    return t.length ? t : void 0
                },
                y = e => {
                    let t = (e || "EN").toLowerCase();
                    return t.includes("-") ? t : `${t}-IN`
                },
                C = (e, t) => `${e}${t.startsWith("/")?t:`/${t}`}`.replace(/([^:]\/)\/+/g, "$1").replace(/\/+$/, ""),
                v = (e, t) => {
                    let {
                        domain: r,
                        subdirectoryPath: i
                    } = (e => {
                        if ("string" == typeof e) {
                            let t = e.replace(/\/+$/, "");
                            return {
                                domain: t,
                                subdirectoryPath: d(t)
                            }
                        }
                        let t = s(e.country),
                            r = void 0 !== e.subdirectoryPath ? e.subdirectoryPath : d(t);
                        if (r) {
                            let e = p(t);
                            return {
                                domain: `${e}${r}`.replace(/\/+$/, ""),
                                subdirectoryPath: r
                            }
                        }
                        return {
                            domain: t.replace(/\/+$/, ""),
                            subdirectoryPath: ""
                        }
                    })(e);
                    if (!t) return r;
                    let n = p(r),
                        l = String(t).trim();
                    if (/^https?:\/\//i.test(l)) return i ? C(n, (0, o._d)({
                        url: l.replace(/\/+$/, ""),
                        subdirectoryPath: i
                    })) : l.replace(/\/+$/, "");
                    if (/^\/\//.test(l)) return v(e, `https:${l}`);
                    if (!l.startsWith("/") && (/^www\./i.test(l) || /\.(com|in|net|org|co)(\.[a-z]{2})?(\/|$)/i.test(l))) return v(e, `https://${l.replace(/\/+$/,"")}`);
                    if (i) return C(n, (0, o._d)({
                        url: (e => {
                            let t = String(e).trim();
                            if (/^https?:\/\//i.test(t) || /^www\./i.test(t)) return t.replace(/\/+$/, "");
                            if (/^\/\//.test(t)) return `https:${t}`.replace(/\/+$/, "");
                            let r = t.replace(/^\/+/, "").replace(/^mobile\//, "");
                            return `/${r}`
                        })(l),
                        subdirectoryPath: i
                    }));
                    let a = l.replace(/^\/+/, "").replace(/^mobile\//, "");
                    return C(r, `/${a}`)
                },
                b = () => {
                    let e = new Date;
                    return e.setFullYear(e.getFullYear() + 1), e.toISOString().split("T")[0]
                },
                w = (e, t, r = !0) => {
                    let i = r ? e ? ? t : t ? ? e;
                    return i ? .length ? i : void 0
                },
                k = (e, t) => e ? .find(e => e ? .name === t),
                x = e => ({
                    "@type": "WebSite",
                    "@id": h(e),
                    url: v(e)
                }),
                P = e => {
                    let t = e.filter(Boolean).map(e => {
                        let t = { ...e
                        };
                        return delete t["@context"], t
                    });
                    return t.length ? {
                        "@context": c,
                        "@graph": t
                    } : null
                },
                L = (e, t, r) => {
                    var i;
                    let n, l, a, o, s, u, d, p;
                    return P([(n = v(e), l = t ? .name || r ? .title || "AR Vision Eye Care", m({
                        "@context": c,
                        "@type": "WebSite",
                        "@id": h(e),
                        url: n,
                        name: l,
                        alternateName: f(t ? .alternateName),
                        inLanguage: y(r ? .language),
                        publisher: {
                            "@id": g(e)
                        },
                        potentialAction: {
                            "@type": "SearchAction",
                            target: `${n}/search?q={search_term_string}`,
                            "query-input": "required name=search_term_string"
                        }
                    })), (a = v(e), o = t ? .name || "AR Vision Eye Care", m({
                        "@context": c,
                        "@type": "Organization",
                        "@id": g(e),
                        url: a,
                        name: o,
                        description: t ? .description || r ? .description,
                        alternateName: f(t ? .alternateName),
                        contactPoint: (s = t ? .contactPoint, m({
                            "@type": "ContactPoint",
                            telephone: s ? .telephone || "+91-99998-99998",
                            contactType: s ? .contactType || "Customer Service",
                            email: s ? .email,
                            areaServed: s ? .areaServed,
                            availableLanguage: s ? .availableLanguage
                        })),
                        address: (e => {
                            if (e) return m({
                                "@type": "PostalAddress",
                                streetAddress: e.streetAddress,
                                addressLocality: e.addressLocality,
                                addressRegion: e.addressRegion,
                                postalCode: e.postalCode,
                                addressCountry: e.addressCountry
                            })
                        })(t ? .address),
                        sameAs: t ? .sameAs ? .length ? t.sameAs : void 0,
                        logo: (u = "string" == typeof(i = t ? .logo) ? i : i ? .url) ? m({
                            "@type": "ImageObject",
                            url: u,
                            width: "object" == typeof i ? i ? .width : void 0,
                            height: "object" == typeof i ? i ? .height : void 0
                        }) : {
                            "@type": "ImageObject",
                            url: "/static1.lenskart.com/media/desktop/img/Sep23/13-Sep/lenskart-logo-new-144x144.png",
                            width: 512,
                            height: 512
                        }
                    })), (d = r ? .canonical || v(e), m({
                        "@context": c,
                        "@type": "WebPage",
                        "@id": (p = r ? .canonical, `${v(e,p)}#webpage`),
                        url: d,
                        name: r ? .title,
                        description: r ? .description,
                        inLanguage: y(r ? .language),
                        isPartOf: {
                            "@id": h(e)
                        },
                        about: {
                            "@id": g(e)
                        },
                        primaryImageOfPage: r ? .image ? m({
                            "@type": "ImageObject",
                            url: r.image
                        }) : void 0
                    }))])
                },
                S = (e, t) => e.name ? {
                    "@type": "ListItem",
                    position: t,
                    item: e
                } : null,
                $ = (e, t, r, i, n = !0) => m({
                    "@type": "Offer",
                    price: `${e}`,
                    priceCurrency: t,
                    priceValidUntil: b(),
                    itemCondition: "https://schema.org/NewCondition",
                    availability: n ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
                    url: v(i, r)
                }),
                j = e => e ? .imageUrls ? .[0] ? ? e ? .imageUrl,
                A = ({
                    collectionCategoryData: e,
                    productData: t,
                    preferDesktop: r = !1
                }) => ((e, t = !1) => {
                    let r = e ? .result ? .[0] ? .data ? .[0];
                    if (r) return t ? r.desktopImageUrl || r.imageUrl : r.imageUrl || r.desktopImageUrl
                })(e, r) ? ? j(t),
                _ = (e, t, r, n, l, a, o) => {
                    let s = [];
                    if (o) {
                        let r = 0;
                        s = e ? .map(e => {
                            if (e ? .dataType !== i.x1.TYPE_PRODUCT_CLARITY) return null;
                            var n = r += 1;
                            let l = ((e, t, r = !0) => {
                                    let i = w(e, t, r);
                                    if (!i ? .length) return;
                                    let n = k(i, "Sales Price");
                                    if (n ? .price != null && n ? .currencyCode) return {
                                        price: n.price,
                                        currencyCode: n.currencyCode
                                    };
                                    let l = k(i, "Lenskart Price");
                                    if (l ? .price != null && l ? .currencyCode) return {
                                        price: l.price,
                                        currencyCode: l.currencyCode
                                    };
                                    let a = i[i.length - 1];
                                    if (a ? .price != null && a ? .currencyCode) return {
                                        price: a.price,
                                        currencyCode: a.currencyCode
                                    }
                                })(e ? .data ? .pricesV2, e ? .data ? .prices),
                                a = {
                                    "@type": "Product"
                                };
                            if (e ? .data ? .url) {
                                let r = v(t, e.data.url);
                                a.url = r, a["@id"] = `${r}#product`
                            }
                            let o = j(e ? .data);
                            return o && (a.image = o), l ? .price != null && l ? .currencyCode && (a.offers = $(l.price, l.currencyCode, e.data.url, t, e ? .data ? .inStock !== !1)), (e ? .data ? .title || e.data.modelName) && (a.name = `${e.data.title??""} ${e.data.modelName??""}`.trim()), S(a, n)
                        }) ? ? []
                    } else s = e ? .map((e, r) => {
                        let i = {
                            "@type": "Product"
                        };
                        if (e ? .productURL) {
                            let r = v(t, e.productURL);
                            i.url = r, i["@id"] = `${r}#product`
                        }
                        return e ? .productImage ? .url && (i.image = e.productImage.url), e ? .price ? .lkPrice && e ? .price ? .currency && (i.offers = $(e.price.lkPrice, e.price.currency, e.productURL, t)), (e ? .productName || e ? .productModelName) && (i.name = `${e?.productName??""} ${e?.productModelName??""}`.trim()), S(i, r + 1)
                    }) ? ? [];
                    let u = s.filter(Boolean),
                        d = u.slice(0, 12),
                        p = v(t, l);
                    return {
                        "@context": c,
                        "@type": "CollectionPage",
                        "@id": `${p}#CollectionPage`,
                        mainEntity: {
                            "@type": "ItemList",
                            numberOfItems: u.length,
                            itemListElement: d
                        },
                        description: r || `Buy ${a} Online at Low Prices in India`,
                        name: n,
                        url: p,
                        isPartOf: x(t)
                    }
                },
                I = ({
                    site: e,
                    title: t,
                    description: r,
                    url: n,
                    productData: l = [],
                    breadcrumb: a
                }) => {
                    let o = ((e = []) => {
                            let t = [];
                            return e.forEach(e => {
                                e ? .dataType === i.x1.TYPE_PRODUCT_CLARITY ? t.push(e) : e ? .dataType === "TYPE_PRODUCTLIST_CLARITY" && Array.isArray(e ? .data) && e.data.forEach(e => {
                                    e ? .dataType === i.x1.TYPE_PRODUCT_CLARITY && t.push(e)
                                })
                            }), t
                        })(l),
                        s = v(e, n);
                    return V(o.length > 0 ? _(o, e, r, t, s, t, !0) : {
                        "@context": c,
                        "@type": "CollectionPage",
                        "@id": `${s}#CollectionPage`,
                        name: t,
                        description: r,
                        url: s,
                        isPartOf: x(e)
                    }, a ? .length ? O(a, e) : void 0)
                },
                N = e => {
                    let t = Number(e);
                    return Number.isFinite(t) && t > 0 ? t : void 0
                },
                O = (e, t) => ({
                    "@context": c,
                    "@type": "BreadcrumbList",
                    itemListElement: e ? .map(e => e ? .link && e ? .label !== "Mobile" ? {
                        "@type": "ListItem",
                        item: {
                            "@id": v(t, e.link),
                            name: e.label
                        }
                    } : null).filter(Boolean).map((e, t) => ({ ...e,
                        position: t + 1
                    })) ? ? []
                }),
                R = e => null != e.value && "" !== e.value ? String(e.value) : null != e.value_en && "" !== e.value_en ? String(e.value_en) : void 0,
                T = e => e ? .length ? e.some(e => Array.isArray(e.items)) ? e.flatMap(e => e.items || []) : e : [],
                M = (e, t) => {
                    let r = String(e.name || "").toLowerCase(),
                        i = String(e.name_en || "").toLowerCase(),
                        n = t.toLowerCase();
                    return r === n || i === n
                },
                U = e => null != e.name && "" !== e.name ? String(e.name) : null != e.name_en && "" !== e.name_en ? String(e.name_en) : void 0,
                E = e => {
                    let t = R(e);
                    return t || (null != e.frameSize && "" !== e.frameSize ? String(e.frameSize) : null != e.frameSize_en && "" !== e.frameSize_en ? String(e.frameSize_en) : void 0)
                },
                z = (e, t) => {
                    if (e ? .length)
                        for (let r of t) {
                            let t = e.find(e => M(e, r)),
                                i = t ? R(t) : void 0;
                            if (i) return i
                        }
                },
                B = e => {
                    let t = e ? .find(e => e ? .dataType === "TYPE_PRODUCT_DETAIL_CLARITY");
                    if (t ? .data ? .specifications) return t.data.specifications;
                    let r = e ? .find(e => Array.isArray(e ? .data ? .specifications));
                    return r ? .data ? .specifications
                },
                W = e => e ? .imageUrls ? .length ? e.imageUrls : e ? .galleryWidget ? .data ? .length ? e.galleryWidget.data : e ? .imageUrl ? [e.imageUrl] : [],
                D = e => {
                    let t = W(e);
                    if (!t.length) return;
                    let r = t[0];
                    return "string" == typeof r ? r : r ? .imageUrl || void 0
                },
                Y = (e, t) => {
                    let r = e ? .find(e => e ? .name === "Material" && e ? .value != null && e ? .value !== "");
                    if (r ? .value) return e;
                    let i = z(t, ["material"]) || z(t, ["lens material"]) || z(t, ["frame material", "temple material"]);
                    return i ? [{
                        name: "Material",
                        value: i
                    }] : e
                },
                Z = (e, t) => P([(e => {
                    let t, r, i, l, a, o, s, u = (t = T(e.specifications), r = ((...e) => z(t, e))("about the product"), i = e.seoDescription || e.descriptionFallback || r || "", { ...e,
                            brandName: e.brandName || e.brandNameFallback || ((...e) => z(t, e))("brand name", "brand") || "",
                            productModelName: e.productModelName || ((...e) => z(t, e))("model no.", "model no", "model number"),
                            color: e.color || ((...e) => z(t, e))("frame colour", "frame color", "temple colour", "color", "colour") || "",
                            size: e.size || ((...e) => z(t, e))("frame size") || (e => {
                                let t = e.find(e => e.frameSize || e.frameSize_en);
                                if (t) return t.frameSize || t.frameSize_en
                            })(t) || "",
                            sku: e.sku || ((...e) => z(t, e))("sku"),
                            seoDescription: i,
                            material: Y(e.material, t)
                        }),
                        {
                            brandName: d,
                            productModelName: p,
                            images: g,
                            seoDescription: h,
                            id: f,
                            sku: y,
                            color: C,
                            size: x,
                            qty: P,
                            url: L,
                            site: S,
                            ratingValue: $,
                            ratingCount: j,
                            reviewCount: A,
                            reviews: _
                        } = u,
                        I = e.isClarityPricingV3Enabled ? ? !0,
                        O = ((e, t, r, i, n = !0) => {
                            let l = "object" == typeof r && null != r ? r.price : r;
                            if (null != l && "" != `${l}`) return Number(l);
                            let a = w(e, t, n);
                            if (a ? .length) {
                                let e = k(a, "Sales Price");
                                if (e ? .price != null) return e.price;
                                let t = a[a.length - 1];
                                if (t ? .price != null) return t.price
                            }
                            return i
                        })(e.pricesV2, e.prices, e.seoSalesPrice, e.price, I),
                        R = ((e, t, r, i = !0) => {
                            let n = w(e, t, i);
                            if (n ? .length) {
                                let e = k(n, "Sales Price");
                                if (e ? .currencyCode) return e.currencyCode;
                                let t = k(n, "Lenskart Price");
                                if (t ? .currencyCode) return t.currencyCode;
                                if (n[0] ? .currencyCode) return n[0].currencyCode
                            }
                            return r
                        })(e.pricesV2, e.prices, e.currencyCode, I),
                        M = (e => {
                            let t = T(e);
                            if (!t.length) return;
                            let r = [],
                                i = new Set;
                            for (let e of t) {
                                let t = U(e),
                                    n = E(e);
                                if (!t || !n) continue;
                                let l = t.toLowerCase();
                                i.has(l) || (i.add(l), r.push({
                                    "@type": "PropertyValue",
                                    name: t,
                                    value: n
                                }))
                            }
                            return r.length ? r : void 0
                        })([...u.specifications || [], ...Array.isArray(u.material) ? u.material : []]),
                        B = (l = Y(u.material, T(u.specifications)), a = l ? .find(e => e ? .value != null && e ? .value !== ""), a ? .value ? String(a.value) : void 0),
                        W = (o = "string" == typeof g ? .[0] ? g.filter(Boolean) : g ? .map(e => (0, n.bJ)(e ? .imageUrl ? e.imageUrl : "")).filter(Boolean), m({
                            "@context": c,
                            "@type": "Product",
                            "@id": (s = v(S, L)) ? `${s}#product` : void 0,
                            url: s,
                            name: `${d} ${p??""}`.trim() || void 0,
                            image: o ? .length ? o : void 0,
                            description: h,
                            color: C,
                            size: x,
                            material: B,
                            additionalProperty: M,
                            productID: f ? f.toString() : void 0,
                            mpn: p,
                            sku: y,
                            brand: d,
                            model: p,
                            itemCondition: "https://schema.org/NewCondition"
                        })),
                        D = ((e, t, r, i, n) => {
                            if (!e || null == t) return;
                            let l = v(n, i);
                            return m({
                                "@type": "Offer",
                                priceCurrency: e,
                                price: `${t}`,
                                priceValidUntil: b(),
                                itemCondition: "https://schema.org/NewCondition",
                                availability: r && r > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
                                url: l
                            })
                        })(R, O, P, L, S),
                        Z = (({
                            ratingValue: e,
                            ratingCount: t,
                            reviewCount: r
                        }) => {
                            let i = Number(e),
                                n = N(t),
                                l = N(r),
                                a = n ? ? l,
                                o = l ? ? n;
                            if (Number.isFinite(i) && (a || o)) return m({
                                "@type": "AggregateRating",
                                ratingValue: i.toFixed(1),
                                ratingCount: a,
                                reviewCount: o,
                                bestRating: 5,
                                worstRating: 1
                            })
                        })({
                            ratingValue: $,
                            ratingCount: j,
                            reviewCount: A
                        }),
                        V = (e => {
                            if (!e ? .length) return;
                            let t = e.slice(0, 5).map(e => m({
                                "@type": "Review",
                                author: {
                                    "@type": "Person",
                                    name: e ? .userName || e ? .reviewee
                                },
                                datePublished: e ? .date || e ? .reviewDate ? decodeURIComponent(e ? .date || e ? .reviewDate).split(" ")[0] : void 0,
                                reviewBody: e ? .desc ? ? e ? .reviewDetail,
                                reviewRating: {
                                    "@type": "Rating",
                                    ratingValue: e ? .rating || e ? .noOfStars,
                                    bestRating: 5,
                                    worstRating: 1
                                }
                            })).filter(e => {
                                let t = e.author,
                                    r = e.reviewRating;
                                return t ? .name && r ? .ratingValue
                            });
                            return t.length ? t : void 0
                        })(_);
                    return { ...W,
                        ...D ? {
                            offers: D
                        } : {},
                        ...Z ? {
                            aggregateRating: Z
                        } : {},
                        ...V ? {
                            review: V
                        } : {}
                    }
                })(e), F(t) ? t : null]),
                V = (e, t) => P([e, F(t) ? t : null]),
                F = e => {
                    let t = e ? .itemListElement;
                    return (t ? .length ? ? 0) > 0
                }
        }
    }
]);