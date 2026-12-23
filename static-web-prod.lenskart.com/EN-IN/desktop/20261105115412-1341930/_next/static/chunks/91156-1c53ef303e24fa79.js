"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [41380, 55547, 91156], {
        107: (e, t, i) => {
            i.d(t, {
                A: () => n
            });
            var o = i(37876);
            i(14232);
            let n = ({
                title: e,
                titleId: t,
                ...i
            }) => (0, o.jsxs)("svg", {
                width: "1em",
                height: "1em",
                viewBox: "0 0 19 19",
                fill: "none",
                xmlns: "http://www.w3.org/2000/svg",
                "aria-labelledby": t,
                ...i,
                children: [e ? (0, o.jsx)("title", {
                    id: t,
                    children: e
                }) : null, (0, o.jsx)("path", {
                    d: "m1.064 18.593 8.133-8.114 8.13 8.114 1.007-1.006-8.133-8.113 8.133-8.111L17.327.358l-8.13 8.114L1.064.358.057 1.363l8.132 8.11-8.132 8.114 1.007 1.006Z",
                    fill: "currentColor"
                })]
            })
        },
        1315: (e, t, i) => {
            i.d(t, {
                N: () => l
            });
            var o = i(37876);
            i(14232);
            var n = i(98292),
                r = i(12983);
            let a = n.Ay.div.withConfig({
                    componentId: "sc-2ee4e73-0"
                })(["--f:0.5em;--r:0.8em;font-size:", ";font-weight:", ";font-family:", ";color:#fff;position:absolute;top:", ";left:", ";padding-inline:0.25em;", ";line-height:1.8;background:", ";border-bottom:var(--f) solid #0005;border-right:var(--r) solid #0000;clip-path:polygon( 0 0,0 calc(100% - var(--f)),var(--f) 100%,var(--f) calc(100% - var(--f)),100% calc(100% - var(--f)),calc(100% - var(--r)) calc(100% - var(--f) / 1),100% 0 );"], e => e.fontSize ? e.fontSize : "20px", e => e.fontWeight ? e.fontWeight : "bold", e => e.fontFamily ? e.fontFamily : r.Tf.lyyraStandardRegular, e => e.topPosition ? e.topPosition : "0", e => e.leftPosition ? e.leftPosition : "0", e => e.padding ? `padding: ${e.padding}` : "", e => e.bgColor ? e.bgColor : "#000"),
                l = ({
                    offerText: e,
                    bgColor: t,
                    fontSize: i,
                    fontWeight: n,
                    fontFamily: r,
                    leftPosition: l,
                    topPosition: s,
                    padding: d
                }) => (0, o.jsx)(a, {
                    bgColor: t,
                    fontSize: i,
                    fontWeight: n,
                    fontFamily: r,
                    leftPosition: l,
                    topPosition: s,
                    padding: d,
                    children: e
                })
        },
        11718: (e, t, i) => {
            i.d(t, {
                A: () => p
            });
            var o = i(37876);
            i(14232);
            var n = i(58464),
                r = i(70151),
                a = i(68647),
                l = i(98292);
            let s = l.Ay.div.withConfig({
                    componentId: "sc-26ff352a-0"
                })(["font-family:", ";width:", ";display:flex;align-items:center;justify-content:", ";", ";"], e => e.fontFamily ? ? e ? .theme ? .defaultFonts ? .defaultFont, e => e.width ? ? "100%", e => e.justifyContent ? e.justifyContent : "center", e => e.productPaddingContainer ? `padding: ${e.productPaddingContainer}` : ""),
                d = l.Ay.div.withConfig({
                    componentId: "sc-26ff352a-1"
                })(["padding:", ";display:flex;align-items:center;gap:4px;border-radius:", ";background:", ";", ";text-align:center;"], e => e.productPaddingLabel ? ? "4px 6px;", e => e.borderRadius ? ? "14px;", e => e.background ? e.background : "#F3F3F399", e => e.borderColor ? `border: 0.5px solid ${e.borderColor}` : "border: none");
            l.Ay.img.withConfig({
                componentId: "sc-26ff352a-2"
            })(["width:", ";height:", ";"], e => e.iconWidth ? e.iconWidth : "10px", e => e.iconHeight ? e.iconHeight : "10px");
            let c = l.Ay.img.withConfig({
                    componentId: "sc-26ff352a-3"
                })(["width:10px;height:10px;"]),
                p = ({
                    label: e,
                    textColor: t,
                    borderColor: i,
                    width: l,
                    backgroundColor: p,
                    emoji: f,
                    iconImageUrl: h,
                    fontFamily: x,
                    justifyContent: g,
                    borderRadius: m,
                    productPaddingLabel: u,
                    productPaddingContainer: y
                }) => (0, o.jsx)(s, {
                    width: l,
                    fontFamily: x,
                    justifyContent: g,
                    productPaddingContainer: y,
                    children: (0, o.jsxs)(d, {
                        borderColor: i,
                        background: p,
                        borderRadius: m,
                        productPaddingLabel: u,
                        "data-cy": "product-card-label",
                        children: [(0, o.jsx)(a.default, {
                            fontType: n.k.extraSmall,
                            label: e,
                            design: (0, r.t$)(t)
                        }), f && (0, o.jsx)(a.default, {
                            fontType: n.k.extraSmall,
                            label: f,
                            design: (0, r.t$)(t)
                        }), h && (0, o.jsx)(c, {
                            src: h,
                            alt: "Product card label icon"
                        })]
                    })
                })
        },
        15215: (e, t, i) => {
            i.d(t, {
                Ne: () => c,
                P6: () => r,
                c$: () => d,
                cS: () => l,
                m$: () => a,
                qt: () => s,
                rN: () => n
            });
            var o = i(98292);
            let n = o.Ay.div.withConfig({
                    componentId: "sc-691de6ad-0"
                })(["font-family:", ";width:", ";display:flex;justify-content:space-between;align-items:center;background:", ";padding:12px;position:relative;"], e => e.fontFamily ? ? e ? .theme ? .defaultFonts ? .defaultFont, e => e.width ? e.width : "100%", e => e.isGoldPID ? "" : e.gradientColors ? `linear-gradient(90deg,${e.gradientColors})}` : "linear-gradient(90deg, rgba(245, 245, 245, 0.60) 0%, #FFF 100%);"),
                r = o.Ay.div.withConfig({
                    componentId: "sc-691de6ad-1"
                })(["display:flex;align-items:center;gap:4px;"]),
                a = o.Ay.img.withConfig({
                    componentId: "sc-691de6ad-2"
                })(["width:12px;height:12px;object-fit:contain;"]),
                l = o.Ay.div.withConfig({
                    componentId: "sc-691de6ad-3"
                })(["display:flex;align-items:baseline;gap:4px;"]),
                s = o.Ay.div.withConfig({
                    componentId: "sc-691de6ad-4"
                })(["font-size:10px;line-height:12px;font-weight:500;color:", ";"], e => e.color ? e.color : "");

            function d(e) {
                if (!e) return e;
                let t = e.replace("#", "");
                if (8 !== t.length) return e;
                let i = t.slice(0, 2),
                    o = t.slice(2);
                return `#${o}${i}`
            }
            let c = o.Ay.div.withConfig({
                componentId: "sc-691de6ad-5"
            })(["position:absolute;transform:translateY(-50%);top:0;left:0;max-width:max-content;display:flex;align-items:center;gap:4px;padding:1px 4px 1px 8px;border-radius:0 20px 20px 0;", ""], ({
                gradientColors: e,
                bgColor: t
            }) => e ? .length === 2 ? `background: linear-gradient(90deg, ${d(e[0])} 0%, ${d(e[1])} 100%);` : `background-color: ${t};`)
        },
        20341: (e, t, i) => {
            i.d(t, {
                A: () => x
            });
            var o = i(37876);
            i(14232);
            var n = i(86728),
                r = i.n(n),
                a = i(1133),
                l = i.n(a),
                s = i(98292);
            let d = s.Ay.div.withConfig({
                    componentId: "sc-18312628-0"
                })(["box-sizing:border-box;display:flex;justify-content:center;align-items:center;padding:8px 10px;gap:var(--spacing-sm);background:var(--white);border:1px solid #cecedf;box-shadow:0px 1px 2px rgba(16,24,40,0.05);border-radius:100px;width:fit-content;"]),
                c = s.Ay.div.withConfig({
                    componentId: "sc-18312628-1"
                })(["display:flex;align-items:center;width:100%;justify-content:var(--space-evenly);gap:var(--spacing-md);"]),
                p = s.Ay.span.withConfig({
                    componentId: "sc-18312628-2"
                })(["display:flex;cursor:var(--pointer);"]),
                f = s.Ay.span.withConfig({
                    componentId: "sc-18312628-3"
                })(["display:flex;cursor:var(--pointer);"]),
                h = s.Ay.span.withConfig({
                    componentId: "sc-18312628-4"
                })(["display:flex;"]),
                x = ({
                    id: e,
                    quantity: t,
                    onAddClick: i,
                    onDeleteClick: n
                }) => (0, o.jsx)(d, {
                    id: e,
                    onClick: e => {
                        e.stopPropagation()
                    },
                    children: (0, o.jsxs)(c, {
                        children: [(0, o.jsx)(f, {
                            onClick: n,
                            children: (0, o.jsx)(r(), {})
                        }), (0, o.jsx)(h, {
                            children: t
                        }), (0, o.jsx)(p, {
                            onClick: i,
                            children: (0, o.jsx)(l(), {})
                        })]
                    })
                })
        },
        22659: (e, t, i) => {
            i.d(t, {
                A: () => c
            });
            var o = i(37876),
                n = i(14232),
                r = i(81940),
                a = i(12983),
                l = i(61840),
                s = i(70303),
                d = i(58827);
            let c = function({
                productList: e,
                isTaxable: t = !1,
                font: i = a.Tf.defaultRegular,
                titleFont: c = a.Tf.defaultRegular,
                mobileView: p,
                slidesToShow: f = 4.5,
                isRTL: h,
                wishlistLength: x,
                productBorderContainer: g,
                borderRadius: m,
                productTextColor: u,
                localeData: y
            }) {
                let b = (0, n.useRef)(null);
                return (0, o.jsxs)(d.aK, {
                    mobileView: p,
                    isRTL: h,
                    onWheel: e => x > f ? void(e.deltaY > 0 ? b.current ? .slickNext() : b.current ? .slickPrev()) : null,
                    children: [(0, o.jsxs)(d.DZ, {
                        mobileView: p,
                        styleFont: c,
                        productTextColor: u,
                        children: [e[0] ? .productImageUrl ? y ? .ADD_ITEMS_FROM_YOUR_WISHLIST || "Add items from your wishlist" : y ? .RECENTLY_VIEWED_PRODUCTS || "Recently Viewed Products", x > f && (0, o.jsxs)(d.JB, {
                            children: [(0, o.jsx)("span", {
                                role: "button",
                                "aria-label": "Previous slide",
                                title: "Previous slide",
                                tabIndex: 0,
                                onKeyDown: e => {
                                    ("Enter" === e.key || " " === e.key) && b.current ? .slickPrev()
                                },
                                onClick: () => b.current ? .slickPrev(),
                                children: (0, o.jsx)("div", {
                                    role: "presentation",
                                    children: (0, o.jsx)("img", {
                                        src: "/static1.lenskart.com/media/desktop/img/DesignStudioIcons/ArrowLeft.svg",
                                        alt: "",
                                        "aria-hidden": "true"
                                    })
                                })
                            }), (0, o.jsx)("span", {
                                onClick: () => b.current ? .slickNext(),
                                role: "button",
                                "aria-label": "Next slide",
                                title: "Next slide",
                                tabIndex: 0,
                                onKeyDown: e => {
                                    ("Enter" === e.key || " " === e.key) && b.current ? .slickNext()
                                },
                                children: (0, o.jsx)("div", {
                                    role: "presentation",
                                    children: (0, o.jsx)("img", {
                                        src: "/static1.lenskart.com/media/desktop/img/DesignStudioIcons/ArrowRight.svg",
                                        alt: "",
                                        "aria-hidden": "true"
                                    })
                                })
                            })]
                        })]
                    }), (0, o.jsx)(r.A, {
                        slidesToShow: f || 3,
                        isRTL: !1,
                        wrapperClassName: "slider-custom",
                        ref: b,
                        mobileView: p,
                        hideArrow: !0,
                        children: e.map((e, n) => (0, o.jsx)(r.A.Slide, {
                            id: n,
                            currentSlide: 1,
                            children: (0, o.jsx)(d.Hm, {
                                borderRadius: m,
                                productBorderContainer: g,
                                mobileView: p,
                                styleFont: i,
                                isRTL: h,
                                children: (0, o.jsxs)(d.VS, {
                                    href: e.productUrl,
                                    rel: "noreferrer",
                                    children: [(0, o.jsxs)(d.Rr, {
                                        isRTL: h,
                                        children: [(0, o.jsx)(d.X$, {
                                            src: e.frontImage || e.imageUrl || e.productImageUrl,
                                            alt: e.brandName
                                        }), (0, o.jsx)(l.A, {
                                            isRTL: h,
                                            recentlyViewed: !0,
                                            rating: e.avgRating ? parseFloat(e.avgRating) : 0,
                                            numberOfRatings: e ? .numberOfReviews ? parseInt(e ? .numberOfReviews) : 0,
                                            id: "rating-star",
                                            font: a.Tf.defaultBold,
                                            backgroundColor: "#EEEEF5",
                                            primaryTextColor: "var(--primary-primary-main)",
                                            starColor: "#0FBD95"
                                        })]
                                    }), (0, o.jsxs)(d.J_, {
                                        isRTL: h,
                                        children: [(0, o.jsx)(d.Yo, {
                                            children: (0, o.jsx)(d.bU, {
                                                productTextColor: u,
                                                children: e.brandName
                                            })
                                        }), (0, o.jsx)(d._q, {
                                            children: (0, o.jsxs)(d.NM, {
                                                productTextColor: u,
                                                children: [(0, s.OY)(e ? .prices ? .currency) + e.prices.lkPrice, " ", e.prices.lkPrice !== e.prices.basePrice ? (0, o.jsx)(d.lc, {
                                                    isRTL: h,
                                                    children: (0, s.OY)(e ? .prices ? .currency) + " " + e.prices.basePrice
                                                }) : "", t && (0, o.jsx)(d.o4, {
                                                    isRTL: h,
                                                    children: "(+ tax)"
                                                }), e.offer && (0, o.jsxs)(d.Yy, {
                                                    isRTL: h,
                                                    children: [e.offer, "% off"]
                                                })]
                                            })
                                        })]
                                    })]
                                })
                            })
                        }, n))
                    })]
                })
            }
        },
        22795: (e, t, i) => {
            i.d(t, {
                A: () => d
            });
            var o = i(37876);
            i(14232);
            var n = i(98292),
                r = i(12983);
            let a = n.Ay.div.withConfig({
                    componentId: "sc-fd3948db-0"
                })(["border:1.25px solid ", ";background:", ";cursor:pointer;position:relative;height:20px;width:20px;border-radius:", ";"], e => e.hasError ? e ? .theme ? .defaultColors ? .redd1 : e.isSelected ? e ? .theme ? .defaultColors ? .primaryMain : e ? .theme ? .defaultColors ? .primaryl4, e => e.isSelected ? e ? .theme ? .defaultColors ? .primaryMain : "#FFFFFF", e => e.borderRadius),
                l = n.Ay.span.withConfig({
                    componentId: "sc-fd3948db-1"
                })(["font-family:", ";font-style:normal;font-weight:400;font-size:14px;color:var(--text);display:flex;align-items:center;"], r.Tf.defaultRegular),
                s = n.Ay.div.withConfig({
                    componentId: "sc-fd3948db-2"
                })(["border-width:0 1px 1px 0;border-color:", ";border-style:solid;transform:rotate(45deg);width:5px;height:9px;position:absolute;top:3px;left:6px;"], e => e.isSelected ? "#FFFFFF" : e ? .theme ? .defaultColors ? .primaryMain),
                d = ({
                    checkboxClickHandler: e,
                    isSelected: t,
                    borderRadius: i = "4px",
                    hasError: n = !1
                }) => (0, o.jsx)(l, {
                    children: (0, o.jsx)(a, {
                        onClick: e,
                        isSelected: t,
                        borderRadius: i,
                        hasError: n,
                        children: t && (0, o.jsx)(s, {
                            isSelected: t
                        })
                    })
                })
        },
        25021: (e, t, i) => {
            i.d(t, {
                A: () => s
            });
            var o = i(37876);
            i(14232);
            var n = i(98292),
                r = i(58464),
                a = i(82214);
            let l = (0, n.Ay)(({
                    as: e = "p",
                    ...t
                }) => (0, o.jsx)(e, { ...t
                })).withConfig({
                    componentId: "sc-af999190-0"
                })(["font-style:italic;font-family:", ";font-size:", "px;line-height:", "px;font-weight:", ";color:", ";", ";", ""], e => e ? .fontFamily ? e.fontFamily : a.Tf.defaultRegular, e => e.sizeObj.fs, e => e.sizeObj.lh, e => e.sizeObj.fw, e => e ? .design ? .textColor ? e.design.textColor : "inherit", e => e ? .design ? .isStrikeThrough && "text-decoration: line-through", ({
                    customStyles: e
                }) => e && (0, n.AH)(["", ""], e)),
                s = function({
                    fontType: e = r.k.large,
                    className: t,
                    label: i,
                    design: n,
                    fontFamily: a,
                    customStyles: s,
                    footerSubHeading: d = !1
                }) {
                    let c = function(e) {
                        if ("desktop".toLowerCase() === "desktop") switch (e) {
                            case r.k.extraExtraLarge:
                                return {
                                    fs: 24,
                                    lh: 32,
                                    fw: 500
                                };
                            case r.k.extraLarge:
                                return {
                                    fs: 22,
                                    lh: 30,
                                    fw: 500
                                };
                            case r.k.large:
                                return {
                                    fs: 20,
                                    lh: 28,
                                    fw: 500
                                };
                            case r.k.medium:
                                return {
                                    fs: 18,
                                    lh: 26,
                                    fw: 500
                                };
                            case r.k.small:
                                return {
                                    fs: 16,
                                    lh: 24,
                                    fw: 500
                                };
                            case r.k.extraSmall:
                                return {
                                    fs: 14,
                                    lh: 20,
                                    fw: 500
                                };
                            case r.k.extraExtraSmall:
                                return {
                                    fs: 12,
                                    lh: 16,
                                    fw: 500
                                };
                            default:
                                return {
                                    fs: 16,
                                    lh: 24,
                                    fw: 500
                                }
                        }
                        switch (e) {
                            case r.k.extraExtraLarge:
                                return {
                                    fs: 20,
                                    lh: 28,
                                    fw: 500
                                };
                            case r.k.extraLarge:
                                return {
                                    fs: 18,
                                    lh: 26,
                                    fw: 500
                                };
                            case r.k.large:
                                return {
                                    fs: 16,
                                    lh: 24,
                                    fw: 500
                                };
                            case r.k.medium:
                                return {
                                    fs: 14,
                                    lh: 20,
                                    fw: 500
                                };
                            case r.k.small:
                                return {
                                    fs: 12,
                                    lh: 16,
                                    fw: 500
                                };
                            case r.k.extraSmall:
                                return {
                                    fs: 10,
                                    lh: 12,
                                    fw: 500
                                };
                            case r.k.extraExtraSmall:
                                return {
                                    fs: 8,
                                    lh: 12,
                                    fw: 500
                                };
                            default:
                                return {
                                    fs: 16,
                                    lh: 24,
                                    fw: 500
                                }
                        }
                    }(e);
                    return (0, o.jsx)(l, {
                        "data-cy": `plpTagTypography-${e}`,
                        title: "string" == typeof i ? i : void 0,
                        className: t,
                        sizeObj: c,
                        design: n,
                        fontFamily: a,
                        as: d ? "h2" : "p",
                        customStyles: s,
                        children: i
                    })
                }
        },
        28216: (e, t, i) => {
            i.r(t), i.d(t, {
                default: () => R
            });
            var o = i(37876),
                n = i(14232),
                r = i(89099),
                a = i(70151),
                l = i(32369),
                s = i(58464),
                d = i(68647),
                c = i(55216),
                p = i(77346),
                f = i(24239),
                h = i(98292),
                x = i(48230),
                g = i.n(x);
            let m = h.Ay.div.withConfig({
                    componentId: "sc-8c83c826-0"
                })(["font-family:", ";"], e => e.fontFamily ? e.fontFamily : e ? .theme ? .defaultFonts ? .defaultFont),
                u = h.Ay.div.withConfig({
                    componentId: "sc-8c83c826-1"
                })(["padding:", ";display:flex;flex-direction:column;justify-content:center;align-items:", ";gap:16px;text-align:center;"], e => e.isGoldImage ? "16px 16px 0px 16px" : "24px 16px 0px 16px", e => e.textAlignment ? e.textAlignment : "center"),
                y = h.Ay.div.withConfig({
                    componentId: "sc-8c83c826-2"
                })(["padding:24px 16px 24px 16px;display:flex;flex-direction:", ";justify-content:center;align-items:center;gap:16px;> *{flex-grow:1;flex-basis:125%;padding:14px 20px !important;overflow:hidden;& h3{overflow:hidden;white-space:nowrap;text-overflow:ellipsis;}}"], e => e.btnAlignment),
                b = h.Ay.img.withConfig({
                    componentId: "sc-8c83c826-3"
                })(["object-fit:contain;width:", ";"], e => e.isGoldImage ? "100%" : "132px"),
                w = h.Ay.div.withConfig({
                    componentId: "sc-8c83c826-4"
                })(["padding-top:24px;display:flex;align-items:center;justify-content:center;gap:24px;"]),
                v = h.Ay.img.withConfig({
                    componentId: "sc-8c83c826-5"
                })(["width:auto;height:44px;"]),
                C = h.Ay.div.withConfig({
                    componentId: "sc-8c83c826-6"
                })(["display:flex;flex-direction:column;gap:24px;padding:8px 16px 20px 16px;"]),
                k = h.Ay.div.withConfig({
                    componentId: "sc-8c83c826-7"
                })(["display:flex;align-items:center;gap:10px;"]),
                j = h.Ay.img.withConfig({
                    componentId: "sc-8c83c826-8"
                })(["width:", ";height:", ";object-fit:contain;"], e => e.infoImageWidth ? e.infoImageWidth : "18px", e => e.infoImageHeight ? e.infoImageHeight : "18px"),
                I = (0, h.Ay)(g()).withConfig({
                    componentId: "sc-8c83c826-9"
                })(["display:flex;align-items:center;gap:12px;justify-content:center;margin-top:12px;cursor:pointer;text-decoration:none;"]);
            var A = i(89220),
                T = i(43725);
            let R = ({
                heading: e,
                headingFontType: t = s.k.small,
                headingTextColor: i,
                imgSrc: h,
                icon: x,
                header: g,
                headerFontType: R = s.k.large,
                subHeader: E,
                subHeader2: P = "",
                buttonText: S = "",
                subButtonText: _ = "Cancel",
                textColor: L,
                buttonColor: O,
                btnAlignment: F,
                primaryClickHandler: z,
                secondaryClickHandler: M,
                socialIcons: D,
                textAlignment: B,
                informationPoints: N,
                subHeaderTextColor: $,
                isGoldImage: H = !1,
                fontFamily: W,
                borderRadius: U,
                showPrivacyPolicy: V = !1
            }) => {
                let Y = (0, r.useRouter)(),
                    G = (0, n.useCallback)(() => z(!0), [z]),
                    K = (0, n.useCallback)(() => M(!1), [M]),
                    q = (0, n.useCallback)(e => {
                        if (e.stopPropagation(), "true" === Y.query["b-assist"]) {
                            e.preventDefault(), sessionStorage.setItem("ai-access-token", "");
                            let t = { ...Y.query
                            };
                            delete t["b-assist"], Y.replace({
                                pathname: Y.pathname,
                                query: t
                            }, void 0, {
                                shallow: !0
                            }).then(() => {
                                window.location.href = "/privacy-policy"
                            })
                        }
                    }, [Y]);
                return (0, o.jsxs)(m, {
                    "data-cy": "confirmation-dialog",
                    fontFamily: W,
                    children: [(0, o.jsxs)(u, {
                        textAlignment: B,
                        isGoldImage: H,
                        children: [null !== x && x, h && (0, o.jsx)(b, {
                            isGoldImage: H,
                            src: h,
                            loading: "lazy"
                        }), e && (0, o.jsx)(f.default, {
                            fontType: t,
                            label: e,
                            design: (0, a.t$)(i)
                        }), g && (0, o.jsx)(d.default, {
                            className: "confirmation-dialog--title",
                            fontType: R,
                            label: g,
                            design: (0, a.t$)(L)
                        }), (0, o.jsxs)("div", {
                            children: [E && (0, o.jsx)(l.default, {
                                className: "confirmation-dialog--subTitle",
                                fontType: s.k.medium,
                                label: E,
                                design: (0, a.t$)($ || L)
                            }), P && (0, o.jsx)(l.default, {
                                className: "confirmation-dialog--subTitle",
                                fontType: s.k.medium,
                                label: P,
                                design: (0, a.t$)($ || L)
                            }), V && (0, o.jsx)(I, {
                                href: "/privacy-policy",
                                "aria-label": "Privacy Policy",
                                onClick: q,
                                children: (0, o.jsx)(T.K, {
                                    text: "Privacy Policy",
                                    color: "var(--primary-primary-l-1)",
                                    width: "100%",
                                    fontType: s.k.small,
                                    marginTop: "2px"
                                })
                            })]
                        })]
                    }), D && D ? .length > 0 && (0, o.jsx)(w, {
                        children: D ? .map(e => (0, o.jsx)(v, {
                            src: e.imageUrl
                        }, e.id))
                    }), N && N ? .points && N ? .points ? .length > 0 && (0, o.jsx)(C, {
                        children: N.points.map(e => (0, o.jsxs)(k, {
                            children: [e.image && (0, o.jsx)(j, {
                                src: e.image,
                                infoImageHeight: N.imageHeight,
                                infoImageWidth: N.imageWidth
                            }), e.text && (0, o.jsx)(l.default, {
                                fontType: s.k.medium,
                                label: e.text,
                                design: (0, a.t$)(N.infoTextColor || "#33336C")
                            })]
                        }, e.text))
                    }), (0, o.jsxs)(y, {
                        btnAlignment: F,
                        "data-cy": "confirmation-handlers",
                        children: [(0, o.jsx)(c.A, {
                            buttonText: S,
                            theme: p.Q.primary,
                            componentSize: s.k.large,
                            isFullWidth: F === A.o.COLUMN || F === A.o.COLUMN_REVERSE,
                            isEnabled: !0,
                            buttonClickHandler: G,
                            borderRadius: U || "12px",
                            backgroundColor: O
                        }), (0, o.jsx)(c.A, {
                            borderWidth: "1.5px",
                            buttonText: _,
                            theme: p.Q.outline,
                            componentSize: s.k.large,
                            isFullWidth: F === A.o.COLUMN || F === A.o.COLUMN_REVERSE,
                            isEnabled: !0,
                            buttonClickHandler: K,
                            borderRadius: U || "12px",
                            borderColor: O,
                            backgroundColor: "#FFFFFF"
                        })]
                    })]
                })
            }
        },
        40167: (e, t, i) => {
            i.d(t, {
                A: () => H
            });
            var o = i(37876),
                n = i(14232),
                r = i(25021),
                a = i(58464),
                l = i(2153),
                s = i.n(l),
                d = i(65967),
                c = i(20341),
                p = i(12983),
                f = i(56034),
                h = i(98477),
                x = i(56496),
                g = i(98292);
            let m = g.Ay.div.withConfig({
                    componentId: "sc-c1f6eaed-0"
                })(["z-index:999999 !important;width:100%;height:100%;position:fixed;display:flex;align-items:center;justify-content:center;top:0;left:0;cursor:auto;"]),
                u = g.Ay.div.withConfig({
                    componentId: "sc-c1f6eaed-1"
                })(["position:fixed;top:0;left:0;bottom:0;right:0;background-color:rgba(0,0,0,0.5);transition:opacity 0.15s linear;z-index:1;"]),
                y = g.Ay.div.withConfig({
                    componentId: "sc-c1f6eaed-2"
                })(["a{text-decoration:none;color:inherit;}position:relative;margin:100px auto;display:flex;flex-direction:column;align-items:center;padding-bottom:20px;gap:20px;z-index:2;background:#fff;border-radius:12px;font-style:normal;font-weight:700;font-size:16px;line-height:24px;letter-spacing:-0.02em;color:", ";"], e => e ? .theme ? .defaultColors ? .primaryMain),
                b = g.Ay.div.withConfig({
                    componentId: "sc-c1f6eaed-3"
                })(["display:flex;flex-direction:row;justify-content:center;align-items:center;padding:8px;gap:4px;position:absolute;width:40px;height:40px;top:16px;right:16px;background:#ffffff;border-radius:100px;cursor:pointer;"]),
                w = g.Ay.div.withConfig({
                    componentId: "sc-c1f6eaed-4"
                })(["img{border-radius:12px;height:720px;transition:all ease 0.5s;@media screen and(max-width:1441px){height:620px;}@media screen and (max-width:1366px){height:420px;}@media screen and (max-width:720px){height:380px;}}"]),
                v = g.Ay.img.withConfig({
                    componentId: "sc-c1f6eaed-5"
                })([""]),
                C = g.Ay.a.withConfig({
                    componentId: "sc-c1f6eaed-6"
                })(["text-decoration:underline;cursor:pointer;"]),
                k = g.Ay.div.withConfig({
                    componentId: "sc-c1f6eaed-7"
                })(["text-decoration:underline;cursor:pointer;"]),
                j = (0, x.CS)(y),
                I = (0, x.CS)(u),
                A = ({
                    show: e,
                    onHide: t,
                    imagePath: i,
                    url: r,
                    cta: a
                }) => {
                    let l = (0, x.pn)(e, {
                        from: {
                            opacity: 0,
                            transform: "translate3d(0, -30%, 0)"
                        },
                        enter: {
                            opacity: 1,
                            transform: "translate3d(0, 0, 0)"
                        },
                        leave: {
                            opacity: 0,
                            transform: "translate3d(0, -30%, 0)"
                        }
                    });
                    return (0, n.useEffect)(() => (e ? document.body.style.overflow = "hidden" : document.body.style.overflow = "auto", () => {
                        document.body.style.overflow = "auto"
                    }), [e]), h.createPortal((0, o.jsx)(o.Fragment, {
                        children: l((e, n) => n && (0, o.jsxs)(m, {
                            children: [(0, o.jsx)(I, {
                                style: {
                                    opacity: e.opacity
                                },
                                onClick: () => {
                                    t()
                                }
                            }), (0, o.jsxs)(j, {
                                style: e,
                                children: [(0, o.jsx)(b, {
                                    onClick: () => {
                                        t()
                                    },
                                    children: (0, o.jsx)("span", {
                                        children: (0, o.jsx)("img", {
                                            alt: "close",
                                            src: "/static1.lenskart.com/media/desktop/img/DesignStudioIcons/CrossBlue.svg"
                                        })
                                    })
                                }), (0, o.jsx)(w, {
                                    children: (0, o.jsx)(v, {
                                        alt: "know-more",
                                        src: i
                                    })
                                }), (0, o.jsx)(C, {
                                    href: new URL(r ? ? "").pathname,
                                    rel: "noreferrer",
                                    target: "_blank",
                                    children: (0, o.jsx)(k, {
                                        children: a
                                    })
                                })]
                            })]
                        }))
                    }), document.body)
                };
            var T = i(11718),
                R = i(1315),
                E = i(93185),
                P = i(12321),
                S = i(64308),
                _ = i(97279);
            let L = g.Ay.div.withConfig({
                    componentId: "sc-50ebff32-0"
                })(["max-height:600px;margin-bottom:20px;overflow:scroll;"]),
                O = g.Ay.table.withConfig({
                    componentId: "sc-50ebff32-1"
                })(["max-width:100%;background-color:transparent;border-collapse:collapse;border-spacing:0;width:100%;margin-bottom:20px;max-height:600px;overflow:scroll;tbody > tr:nth-child(odd) > td,tbody > tr:nth-child(odd) > th{background-color:#f4f4f4;}tbody tr:hover > td,tbody tr:hover > th{background-color:#ecf0f1;transition-property:background-color 0.2s linear 0s;-moz-transition:background-color 0.2s linear 0s;-webkit-transition:background-color 0.2s linear 0s;-o-transition:background-color 0.2s linear 0s;}"]),
                F = g.Ay.thead.withConfig({
                    componentId: "sc-50ebff32-2"
                })(["position:sticky;top:0;background-color:white;"]),
                z = g.Ay.th.withConfig({
                    componentId: "sc-50ebff32-3"
                })(["line-height:20px;vertical-align:top;font-weight:700;vertical-align:bottom;font-family:", ";font-size:16px;text-align:center;border:1px solid rgba(0,0,0,0.3);padding:10px 20px;"], p.Tf.defaultBold),
                M = g.Ay.tbody.withConfig({
                    componentId: "sc-50ebff32-4"
                })(["+ tbody{border-top:2px solid #cccccc;}"]),
                D = g.Ay.td.withConfig({
                    componentId: "sc-50ebff32-5"
                })(["line-height:20px;text-align:left;vertical-align:top;font-family:", ";"], p.Tf.defaultRegular),
                B = g.Ay.ul.withConfig({
                    componentId: "sc-50ebff32-6"
                })(["max-height:500px;overflow:scroll;"]),
                N = g.Ay.li.withConfig({
                    componentId: "sc-50ebff32-7"
                })(["padding:10px 20px;border:1px solid rgba(0,0,0,0.1);list-style:none;text-align:center;"]);

            function $({
                prescriptionInfo: e,
                show: t,
                onHide: i
            }) {
                let n = e ? .result ? .powerTypeList;
                return e ? .isLoading ? (0, o.jsx)(S.default, {
                    show: !0
                }) : (0, o.jsx)(o.Fragment, {
                    children: e ? .result && (0, o.jsxs)(_.A, {
                        dialogCss: `
          .modal-header {
            font-family: ${p.Tf.lkSerifNormal} !important;
            font-size: 24px;
            font-weight: bold;

            .close {
              font-size: 30px;
            }
          }
          `,
                        show: t,
                        onHide: i,
                        onBackdropClick: i,
                        children: [(0, o.jsx)(_.A.Header, {
                            onHide: i,
                            closeButton: !0,
                            children: "Check Power"
                        }), (0, o.jsx)(L, {
                            children: (0, o.jsxs)(O, {
                                children: [(0, o.jsx)(F, {
                                    children: n.map(e => "drop_down" === e.inputType && (0, o.jsx)(z, {
                                        children: e.label
                                    }, "header" + e.label))
                                }), (0, o.jsx)(M, {
                                    children: n.map(e => "drop_down" === e.inputType && (0, o.jsx)(D, {
                                        children: (0, o.jsx)(B, {
                                            children: e.powerDataList && e.powerDataList ? .[0].value.map(e => (0, o.jsx)(N, {
                                                children: e
                                            }, "power" + e))
                                        })
                                    }, "body" + e.label))
                                })]
                            })
                        })]
                    })
                })
            }
            let H = ({
                id: e,
                onDeleteClick: t,
                onAddClick: i,
                wishlist: l,
                deleteAllCount: h,
                font: x = p.Tf.defaultBold,
                componentSize: g = p.oH.small,
                currencyCode: m = "$",
                dataLocale: u,
                configData: y,
                itemUrl: b,
                itemImg: w,
                itemModel: v,
                itemClassification: C,
                itemQty: k,
                itemPowerRequired: j,
                itemContactDisposableType: I,
                itemLensType: S,
                itemPrescriptionView: _,
                itemFrameSize: L,
                itemBrandName: O,
                itemFrameColor: F,
                offerMessage: z,
                itemPriceObj: M,
                isFree: D,
                itemDiscountedPrice: B,
                price: N,
                addOnPriceObj: H,
                isRTL: W = !1,
                cartTotal: U,
                subdirectoryPath: V,
                removeDomainName: Y,
                itemExtraDetails: G,
                checkPower: K,
                getPowerInfo: q,
                prescriptionInfo: X,
                mixBlendImage: J,
                backgroundColor: Q,
                borderRadius: Z,
                boxShadow: ee,
                offerShowStrip: et = !1,
                offerText: ei,
                bgColor: eo,
                fontSize: en,
                leftPosition: er,
                padding: ea,
                fontWeight: el,
                fontFamily: es,
                topPosition: ed,
                cartImagePaddingCard: ec,
                powerBackgroundColor: ep,
                powerBorderColor: ef,
                powerTextColor: eh,
                itemTitleColor: ex,
                strickOffTextColor: eg,
                freeTextColor: em,
                addDeleteCta: eu = !0,
                itemPriceColor: ey,
                hrColor: eb,
                offerBorderRadius: ew,
                deleteItemColor: ev,
                deleteItemBorderRadius: eC,
                deleteItemBorder: ek,
                deleteItemBackgroundColor: ej,
                itemMoveWishlistBackgroundColor: eI,
                itemMoveWishlistColor: eA,
                finalPriceV2: eT,
                isLoyalty: eR = !1,
                tat: eE,
                itemPersuasionText: eP
            }) => {
                let eS, {
                        REMOVE: e_,
                        REPEAT: eL,
                        GOLD_TEXT: eO,
                        EXTRA_DISCOUNT: eF,
                        FINAL_PRICE: ez,
                        FREE: eM,
                        YOU_CAN_UPLOAD_PRESCRIPTION_AFTER_PAYMENT: eD
                    } = u,
                    [eB, eN] = (0, n.useState)(!1),
                    [e$, eH] = (0, n.useState)(0),
                    [eW, eU] = (0, n.useState)({
                        imagePath: "",
                        show: !1,
                        cta: ""
                    }),
                    [eV, eY] = (0, n.useState)(!1);
                (0, n.useEffect)(() => {
                    eH(window.screen.width)
                }, []);
                let eG = e => {
                        let t = Y({
                            url: e,
                            subdirectoryPath: V
                        });
                        window.location.href = V + t
                    },
                    eK = (e, t, i) => {
                        eU({
                            show: !0,
                            imagePath: e,
                            url: new URL(t),
                            cta: i
                        })
                    },
                    eq = !!eP ? .text;
                return (0, o.jsxs)(o.Fragment, {
                    children: [D && !et && (0, o.jsx)(P.NJ, {
                        children: (0, o.jsx)(P.Ik, {
                            children: (0, o.jsx)(P.rA, {
                                isRTL: W,
                                children: "Free"
                            })
                        })
                    }), eB ? (0, o.jsx)(E.A, {
                        itemClassification: C,
                        setShowDeleteModal: eN,
                        onDeleteClick: t,
                        wishlist: l,
                        deleteAllCount: h,
                        itemImg: w,
                        dataLocale: u,
                        isRTL: W,
                        cartTotal: U,
                        deleteItemBackgroundColor: ej,
                        deleteItemColor: ev,
                        itemMoveWishlistBackgroundColor: eI,
                        itemMoveWishlistColor: eA,
                        deleteItemBorderRadius: eC,
                        deleteItemBorder: ek
                    }) : null, eB ? (0, o.jsx)(P.U9, {
                        onClick: () => eN(!1)
                    }) : null, (0, o.jsxs)(P.EZ, {
                        id: e,
                        styledFont: x,
                        styledSize: g,
                        "data-cy": "cart-product-card-desktop",
                        borderRadius: Z,
                        boxShadow: ee,
                        tabIndex: 0,
                        children: [(0, o.jsxs)(P.gC, {
                            backgroundColor: Q,
                            cartImagePaddingCard: ec,
                            hasPersuasionText: eq,
                            children: [D && et && (0, o.jsx)(R.N, {
                                offerText: ei ? ? "Free",
                                bgColor: eo,
                                fontSize: en,
                                leftPosition: er,
                                padding: ea,
                                fontWeight: el,
                                fontFamily: es,
                                topPosition: ed
                            }), (eS = (0, o.jsx)(P.zS, {
                                isRTL: W,
                                styleIsGold: "loyalty_services" === C,
                                alt: v,
                                src: w,
                                mixBlendImage: J,
                                onClick: () => {
                                    eG(b)
                                },
                                title: v,
                                "aria-label": M.itemName,
                                tabIndex: 0,
                                role: "link",
                                onKeyDown: e => {
                                    ("Enter" === e.key || " " === e.key) && (e.preventDefault(), eG(b))
                                }
                            }), eq ? (0, o.jsx)(P.BH, {
                                children: eS
                            }) : eS), eq && (0, o.jsx)(P.jq, {
                                children: (0, o.jsx)(T.A, {
                                    label: eP ? .text,
                                    textColor: eP ? .textColor || "#66668E",
                                    backgroundColor: eP ? .bgColor || "#F3F3F3",
                                    emoji: eP ? .emoji || "",
                                    iconImageUrl: eP ? .imageUrl || "",
                                    borderColor: "transparent",
                                    productPaddingLabel: "8px 16px",
                                    borderRadius: "30px"
                                })
                            })]
                        }), (0, o.jsxs)(P.U8, {
                            children: [(0, o.jsxs)(P.qF, {
                                children: [(0, o.jsxs)(P.Et, {
                                    itemTitleColor: ex,
                                    onClick: () => {
                                        eG(b)
                                    },
                                    "aria-label": M.itemName,
                                    tabIndex: 0,
                                    role: "link",
                                    onKeyDown: e => {
                                        ("Enter" === e.key || " " === e.key) && (e.preventDefault(), eG(b))
                                    },
                                    children: [e$ > 1024 ? M.itemName : `${O} | ${L} | ${F}`, " ", k > 1 && ` (Quantity: ${k}) `]
                                }), (0, o.jsx)(P.fJ, {
                                    "aria-label": eR ? `${m}${eT?.lenskartPrice||""}` : `${m}${M.itemPrice}`,
                                    tabIndex: 0,
                                    role: "region",
                                    children: eR ? (0, o.jsxs)(o.Fragment, {
                                        children: [eT ? .showStrikeOffPrice && (0, o.jsxs)(P.lc, {
                                            strickOffTextColor: eg,
                                            isRTL: W,
                                            children: [m, eT ? .marketPrice || ""]
                                        }), eT ? .lenskartPrice === 0 ? (0, o.jsx)(P.M1, {
                                            freeTextColor: em,
                                            children: "Free"
                                        }) : (0, o.jsxs)(P.$y, {
                                            itemPriceColor: ey,
                                            children: [m, eT ? .lenskartPrice || ""]
                                        })]
                                    }) : (0, o.jsxs)(o.Fragment, {
                                        children: [M.showStrikeOffPrice && M.strikeOffPrice > M.itemPrice && (0, o.jsxs)(P.lc, {
                                            strickOffTextColor: eg,
                                            isRTL: W,
                                            children: [m, M.strikeOffPrice]
                                        }), M.showStrikeOffPrice && 0 === M.itemPrice && (0, o.jsx)(P.M1, {
                                            freeTextColor: em,
                                            children: "Free"
                                        }), M.showStrikeOffPrice && 0 !== M.itemPrice && (0, o.jsxs)(P.$y, {
                                            itemPriceColor: ey,
                                            children: [m, M.itemPrice]
                                        }), !M.showStrikeOffPrice && (0, o.jsxs)(P.$y, {
                                            itemPriceColor: ey,
                                            children: [m, M.itemPrice]
                                        })]
                                    })
                                })]
                            }), eE && !eR && "loyalty_services" !== C && (0, o.jsx)(d.A, {
                                color: eE ? .design ? .textColor,
                                bgColor: eE ? .design ? .bgColor,
                                gradientColors: eE ? .design ? .gradient,
                                "data-cy": "cart-product-card-tat",
                                children: (0, o.jsx)(r.A, {
                                    label: eE ? .finalPromiseTypeLabel ? ? eE ? .initialPromiseTypeLabel,
                                    design: {
                                        textColor: eE ? .design ? .textColor
                                    },
                                    fontType: a.k.extraExtraSmall
                                })
                            }), "contact_lens" === C && (0, o.jsx)("div", {
                                children: I && (0, o.jsxs)("div", {
                                    "aria-label": I,
                                    tabIndex: 0,
                                    role: "region",
                                    children: [(0, o.jsx)(P.xK, {
                                        children: "Usage: "
                                    }), (0, o.jsx)(P.vu, {
                                        children: I
                                    })]
                                })
                            }), "loyalty_services" === C && (0, o.jsx)(P.qF, {
                                "aria-label": eO,
                                tabIndex: 0,
                                role: "region",
                                children: (0, o.jsx)(P.Pz, {
                                    children: eO
                                })
                            }), H && (0, o.jsxs)(P.qF, {
                                children: [(0, o.jsx)(P.Pz, {
                                    itemTitleColor: ex,
                                    "aria-label": H.itemName,
                                    tabIndex: 0,
                                    role: "region",
                                    children: H.itemName
                                }), (0, o.jsxs)(P.fJ, {
                                    children: [H ? .showStrikeOffPrice && (0, o.jsxs)(P.lc, {
                                        strickOffTextColor: eg,
                                        isRTL: W,
                                        "aria-label": `${m}${H.strikeOffPrice}`,
                                        tabIndex: 0,
                                        role: "region",
                                        children: [m, H.strikeOffPrice]
                                    }), H ? .showStrikeOffPrice && H ? .itemPrice === 0 && (0, o.jsx)(P.M1, {
                                        "aria-label": "Free",
                                        freeTextColor: em,
                                        tabIndex: 0,
                                        role: "region",
                                        children: "Free"
                                    }), H ? .showStrikeOffPrice && H ? .itemPrice !== 0 && (0, o.jsxs)(P.$y, {
                                        itemPriceColor: ey,
                                        "aria-label": `${m}${H?.itemPrice}`,
                                        children: [m, H ? .itemPrice]
                                    }), !H ? .showStrikeOffPrice && (0, o.jsxs)(P.$y, {
                                        itemPriceColor: ey,
                                        "aria-label": `${m}${H?.itemPrice}`,
                                        tabIndex: 0,
                                        role: "region",
                                        children: [m, H ? .itemPrice]
                                    })]
                                })]
                            }), _ && "loyalty_services" !== C && "POWER_NOT_REQUIRED" !== j && (0, o.jsx)("div", {
                                children: "FRAME_ONLY" !== S ? (0, o.jsx)("span", {
                                    children: "POWER_SUBMITTED" === j ? (0, o.jsx)(f.A, {
                                        isMobileView: !1,
                                        dataLocale: u,
                                        configData: y,
                                        itemLensType: S,
                                        prescriptionView: _,
                                        borderRadius: Z,
                                        powerBackgroundColor: ep,
                                        powerBorderColor: ef,
                                        powerTextColor: eh
                                    }) : (0, o.jsx)(P.Pz, {
                                        tabIndex: 0,
                                        role: "You can upload prescription after payment",
                                        children: eD || "You can upload prescription after payment"
                                    })
                                }) : null
                            }), (0, o.jsx)(P.HR, {
                                hrColor: eb
                            }), B && B ? .value !== 0 && !1 === eR && (0, o.jsxs)(P.qF, {
                                children: [(0, o.jsx)(P.Pz, {
                                    style: {
                                        color: "var(--text)"
                                    },
                                    "aria-label": `${eF}`,
                                    tabIndex: 0,
                                    role: "region",
                                    children: eF
                                }), N ? .value && k && B ? .value && (0, o.jsxs)(P.Pz, {
                                    style: {
                                        color: "#0fbd95",
                                        fontFamily: `${p.Tf.defaultBold}`
                                    },
                                    "aria-label": `-${m}${((N?.value??0)*k-(B?.value??0)).toFixed(2).replace(/[.,]00$/,"")}`,
                                    tabIndex: 0,
                                    role: "region",
                                    children: ["-", m, (N ? .value * k - B ? .value) ? .toFixed(2) ? .replace(/[.,]00$/, "")]
                                })]
                            }), (0, o.jsxs)(P.qF, {
                                children: [(0, o.jsx)(P.H_, {
                                    itemTitleColor: ex ? ? "var(--text)",
                                    "aria-label": `${ez}`,
                                    tabIndex: 0,
                                    role: "region",
                                    children: ez
                                }), (0, o.jsx)(P.H_, {
                                    itemTitleColor: ex,
                                    children: eR ? (0, o.jsx)(o.Fragment, {
                                        children: eT ? .lenskartPrice === 0 ? (0, o.jsx)(P.be, {
                                            freeTextColor: em,
                                            "aria-label": `${eM}`,
                                            tabIndex: 0,
                                            role: "region",
                                            children: eM
                                        }) : (0, o.jsx)(o.Fragment, {
                                            children: (0, o.jsxs)("div", {
                                                "aria-label": `${m} ${eT?.lenskartPrice}`,
                                                tabIndex: 0,
                                                role: "region",
                                                children: [(0, o.jsx)("span", {
                                                    children: m
                                                }), (0, o.jsx)("span", {
                                                    children: eT ? .lenskartPrice
                                                })]
                                            })
                                        })
                                    }) : (0, o.jsx)(o.Fragment, {
                                        children: D || B && B ? .value === 0 ? (0, o.jsxs)(o.Fragment, {
                                            children: [B ? .value !== 0 && (0, o.jsx)("s", {
                                                children: (0, o.jsxs)(P.u2, {
                                                    strickOffTextColor: eg,
                                                    "aria-label": `${m} ${B?B?.value:N?.value&&k?N?.value*k:0}`,
                                                    tabIndex: 0,
                                                    role: "region",
                                                    children: [(0, o.jsx)("span", {
                                                        children: m
                                                    }), (0, o.jsx)("span", {
                                                        children: B ? B ? .value : N ? .value && k ? N ? .value * k : 0
                                                    })]
                                                })
                                            }), (0, o.jsx)(P.be, {
                                                freeTextColor: em,
                                                "aria-label": `${eM}`,
                                                tabIndex: 0,
                                                role: "region",
                                                children: eM
                                            })]
                                        }) : (0, o.jsx)(o.Fragment, {
                                            children: (0, o.jsxs)("div", {
                                                "aria-label": `${m} ${B?B?.value:N?.value&&k?N?.value*k:0}`,
                                                tabIndex: 0,
                                                role: "region",
                                                children: [(0, o.jsx)("span", {
                                                    children: m
                                                }), (0, o.jsx)("span", {
                                                    children: B ? B ? .value : N ? .value && k ? N ? .value * k : 0
                                                })]
                                            })
                                        })
                                    })
                                })]
                            }), (0, o.jsx)(P.HR, {
                                hrColor: eb
                            }), eu && (0, o.jsx)(P.Jw, {
                                children: 1 === k || "contact_lens" === C ? (0, o.jsxs)(P.yp, {
                                    children: [(0, o.jsx)(P.rc, {
                                        itemTitleColor: ex,
                                        rightSpacing: !W,
                                        onClick: e => {
                                            e.stopPropagation(), eN(!eB)
                                        },
                                        "aria-label": e_,
                                        tabIndex: 0,
                                        role: "button",
                                        onKeyDown: e => {
                                            ("Enter" === e.key || " " === e.key) && (e.preventDefault(), eN(!eB))
                                        },
                                        children: e_
                                    }), "contact_lens" !== C && (0, o.jsx)(P.nT, {}), "loyalty_services" !== C && "contact_lens" !== C && (0, o.jsx)(P.rc, {
                                        itemTitleColor: ex,
                                        onClick: e => {
                                            e.stopPropagation(), i()
                                        },
                                        leftSpacing: K && ["POWER_REQUIRED", "POWER_SUBMITTED"].includes(j),
                                        rightSpacing: !!(W || K && ["POWER_REQUIRED", "POWER_SUBMITTED"].includes(j)),
                                        "aria-label": eL,
                                        tabIndex: 0,
                                        role: "button",
                                        onKeyDown: e => {
                                            ("Enter" === e.key || " " === e.key) && (e.preventDefault(), i())
                                        },
                                        children: eL
                                    }), "loyalty_services" === C && G && (0, o.jsx)(P.rc, {
                                        onClick: e => {
                                            e.stopPropagation(), eK(G.images.knowMore, G.detailsUrl, G.detailsButtonText)
                                        },
                                        rightSpacing: !1,
                                        "aria-label": G ? .detailsButtonText,
                                        tabIndex: 0,
                                        role: "region",
                                        onKeyDown: e => {
                                            ("Enter" === e.key || " " === e.key) && (e.preventDefault(), eK(G.images.knowMore, G.detailsUrl, G.detailsButtonText))
                                        },
                                        children: G ? .detailsButtonText
                                    }), "contact_lens" !== C && K && ["POWER_REQUIRED", "POWER_SUBMITTED"].includes(j) && (0, o.jsx)(P.nT, {}), K && ["POWER_REQUIRED", "POWER_SUBMITTED"].includes(j) && (0, o.jsx)(P.rc, {
                                        rightSpacing: !1,
                                        onClick: e => {
                                            e.stopPropagation(), q ? .(), eY(!0)
                                        },
                                        "aria-label": "Check Power",
                                        tabIndex: 0,
                                        role: "button",
                                        onKeyDown: e => {
                                            ("Enter" === e.key || " " === e.key) && (e.preventDefault(), q ? .(), eY(!0))
                                        },
                                        children: "Check Power"
                                    })]
                                }) : (0, o.jsxs)(o.Fragment, {
                                    children: [(0, o.jsx)(c.A, {
                                        id: "remove",
                                        quantity: k,
                                        onAddClick: i,
                                        onDeleteClick: t
                                    }), K && ["POWER_REQUIRED", "POWER_SUBMITTED"].includes(j) && (0, o.jsx)(P.rc, {
                                        rightSpacing: !1,
                                        onClick: () => null,
                                        children: "CHECK POWER"
                                    })]
                                })
                            }), z && (0, o.jsx)(P.qF, {
                                children: (0, o.jsxs)(P.Yy, {
                                    offerBorderRadius: ew,
                                    isRTL: W,
                                    children: [" ", (0, o.jsx)(s(), {
                                        width: "16px",
                                        style: W ? {
                                            marginLeft: "6px"
                                        } : {
                                            marginRight: "6px"
                                        }
                                    }), " ", z]
                                })
                            })]
                        })]
                    }), (0, o.jsx)(A, {
                        imagePath: eW.imagePath,
                        cta: eW.cta,
                        onHide: () => eU(e => ({ ...e,
                            show: !1
                        })),
                        show: eW.show,
                        url: eW.url
                    }), K && (0, o.jsx)($, {
                        prescriptionInfo: X ? .fetchPowerData,
                        show: eV,
                        onHide: () => {
                            eY(!1)
                        }
                    })]
                })
            }
        },
        41380: (e, t, i) => {
            i.r(t), i.d(t, {
                default: () => g
            });
            var o = i(37876);
            i(14232);
            var n = i(98477),
                r = i(56496),
                a = i(98292);
            let l = a.Ay.div.withConfig({
                    componentId: "sc-76aea879-0"
                })(["will-change:transform,opacity;background-color:", ";opacity:0.5;pointer-events:auto;position:fixed;top:0;bottom:0;left:0;right:0;z-index:1000;"], ({
                    backdropColor: e
                }) => e),
                s = a.Ay.div.withConfig({
                    componentId: "sc-76aea879-1"
                })(["will-change:transform,opacity;background-color:", ";position:fixed;left:0;bottom:0;left:0;top:", ";width:100%;margin-bottom:0 !important;height:", ";z-index:999999;padding:", ";border-radius:", ";overflow:", ";max-height:", ";"], e => e.backgroundColor || "var(--white)", e => e.top ? e.top : "", e => e.height ? e.height : "auto", e => e.padding || "15px", e => e.borderRadius || "10px 10px 0 0", e => e.$overflow ? "auto" : "hidden", e => e ? .maxHeight ? ? "99dvh"),
                d = a.Ay.span.withConfig({
                    componentId: "sc-76aea879-2"
                })(["position:absolute;padding:4px 2px;right:", ";left:", ";cursor:pointer;display:flex;align-items:center;z-index:99999999;"], e => e.isRTL ? "" : "14px", e => e.isRTL ? "14px" : "");
            var c = i(107),
                p = i(70303),
                f = i(25533);
            let h = (0, r.CS)(l),
                x = (0, r.CS)(s);

            function g({
                show: e,
                closebottomSheet: t,
                children: i,
                borderRadius: a = "",
                backgroundColor: l = "",
                showCrossIcon: s = !0,
                onBackdropClick: m = () => null,
                top: u = "",
                padding: y = "",
                backdropColor: b = "var(--backdrop)",
                overflow: w = !1,
                isRTL: v = !1,
                height: C = "",
                style: k,
                maxHeight: j
            }) {
                let I = (0, r.pn)(e, {
                    from: {
                        opacity: 0,
                        sheetOpacity: .4,
                        transform: "translateY(100%)"
                    },
                    enter: {
                        opacity: 1,
                        sheetOpacity: 1,
                        transform: "translateY(0%)"
                    },
                    leave: {
                        opacity: 0,
                        sheetOpacity: .4,
                        transform: "translateY(100%)"
                    }
                });
                return (0, f.A)(e), n.createPortal((0, o.jsx)(o.Fragment, {
                    children: I((n, r) => r && (0, o.jsxs)(o.Fragment, {
                        children: [e && (0, o.jsx)(h, {
                            style: (0, p.mY)({ ...k,
                                opacity: n.opacity
                            }),
                            onClick: m,
                            backdropColor: b
                        }), (0, o.jsxs)(x, {
                            style: (0, p.mY)({ ...k,
                                transform: n.transform,
                                opacity: n.sheetOpacity
                            }),
                            padding: y,
                            show: e,
                            borderRadius: a,
                            backgroundColor: l,
                            top: u,
                            $overflow: w,
                            height: C,
                            maxHeight: j,
                            "data-cy": "bottom-sheet-container",
                            children: [s && (0, o.jsx)(d, {
                                onClick: e => {
                                    t(), e.stopPropagation()
                                },
                                isRTL: v,
                                children: (0, o.jsx)(c.A, {})
                            }), i]
                        })]
                    }))
                }), document.getElementById("modal-portal"))
            }
        },
        56034: (e, t, i) => {
            i.d(t, {
                A: () => A
            });
            var o = i(37876),
                n = i(14232),
                r = i(91545),
                a = i.n(r),
                l = i(98292);
            let s = l.Ay.div.withConfig({
                    componentId: "sc-ffba4fb8-0"
                })(["cursor:pointer;"]),
                d = l.Ay.div.withConfig({
                    componentId: "sc-ffba4fb8-1"
                })(["display:flex;justify-content:space-between;align-items:center;margin:10px 0;font-size:var(--fs-12);font-family:var(--font-default-light);color:", ";span{u{font-family:var(--font-default-bold);font-weight:700;}&:first-child{display:flex;align-items:center;gap:5px;svg{transition:transform ease-in-out 0.2s;transform:", ";}}&:last-child{font-size:var(--fs-10);color:var(--text);}}z-index:99;"], e => e.powerTextColor ? ? e ? .theme ? .defaultColors ? .primaryMain, e => e.showTable ? "rotate(180deg)" : ""),
                c = l.Ay.div.withConfig({
                    componentId: "sc-ffba4fb8-2"
                })(["overflow:hidden;transition:height ease-in-out 0.2s;height:", ";"], e => e.showTable ? "130px" : "0"),
                p = l.Ay.div.withConfig({
                    componentId: "sc-ffba4fb8-3"
                })(["width:", ";box-sizing:border-box;border:", ";border-radius:", ";letter-spacing:-0.02em;line-height:18px;overflow:hidden;font-size:12px;background-color:var(--white);display:table;"], e => e.fullWidth ? "100%" : "296px", e => e.powerBorderColor ? ? "1px solid var(--purple-haze)", e => e.borderRadius ? ? "8px"),
                f = l.Ay.div.withConfig({
                    componentId: "sc-ffba4fb8-4"
                })(["background-color:", ";font-family:var(--font-default-bold);font-weight:700;color:", ";text-align:center;display:table-row;"], e => e.powerBackgroundColor ? ? "#f5f5ff", e => e.powerTextColor ? ? e ? .theme ? .defaultColors ? .primaryMain),
                h = l.Ay.div.withConfig({
                    componentId: "sc-ffba4fb8-5"
                })(["font-family:var(--font-default-light);color:", ";align-items:center;display:table-row;"], e => e.powerTextColor ? ? "var(--text)"),
                x = l.Ay.div.withConfig({
                    componentId: "sc-ffba4fb8-6"
                })(["text-align:center;padding:8px;display:table-cell;"]),
                g = l.Ay.div.withConfig({
                    componentId: "sc-ffba4fb8-7"
                })(["padding:12px 8px;display:table-cell;text-transform:uppercase;"]),
                m = l.Ay.div.withConfig({
                    componentId: "sc-ffba4fb8-8"
                })(["width:", ";padding:12px 8px;text-align:center;color:", ";font-family:var(--font-default-bold);font-weight:700;display:table-cell;"], e => e.boxMax ? "33%" : "", e => e.powerTextColor ? ? e ? .theme ? .defaultColors ? .primaryMain),
                u = ({
                    heading: e,
                    data: t,
                    fullWidth: i,
                    boxMax: n,
                    userName: r,
                    showTable: l,
                    showFunction: u,
                    dataLocale: y,
                    borderRadius: b,
                    powerBackgroundColor: w,
                    powerBorderColor: v,
                    powerTextColor: C
                }) => {
                    let {
                        BUYING_FOR: k,
                        NO_EXTRA_CHARGES_FOR_HIGH_POWER: j
                    } = y;
                    return t ? (0, o.jsxs)(s, {
                        onClick: u,
                        children: [(0, o.jsxs)(d, {
                            showTable: l,
                            powerTextColor: C,
                            children: [(0, o.jsxs)("span", {
                                children: [k, " ", (0, o.jsx)("u", {
                                    children: r || "Your Power"
                                }), " ", (0, o.jsx)(a(), {})]
                            }), (0, o.jsx)("span", {
                                children: j
                            })]
                        }), (0, o.jsx)(c, {
                            showTable: l,
                            children: (0, o.jsxs)(p, {
                                fullWidth: i,
                                borderRadius: b,
                                powerBorderColor: v,
                                children: [(0, o.jsxs)(f, {
                                    powerBackgroundColor: w,
                                    powerTextColor: C,
                                    children: [(0, o.jsx)(g, {
                                        children: e.Eye
                                    }), e.SPH && (0, o.jsx)(g, {
                                        children: e.SPH
                                    }), e.CYL && (0, o.jsx)(g, {
                                        children: e.CYL
                                    }), e.Axis && (0, o.jsx)(g, {
                                        children: e.Axis
                                    }), e.Ap && (0, o.jsx)(g, {
                                        children: e.Ap
                                    }), e.PD && (0, o.jsx)(g, {
                                        children: e.PD
                                    }), (0, o.jsx)(m, {
                                        boxMax: n,
                                        powerTextColor: C,
                                        children: e.Boxes
                                    })]
                                }), t.map((i, r) => (0, o.jsxs)(h, {
                                    powerTextColor: C,
                                    children: [e.Eye && (0, o.jsx)(x, {
                                        children: t[r].Eye ? t[r].Eye : "-"
                                    }), e.SPH && (0, o.jsx)(x, {
                                        children: t[r].SPH ? t[r].SPH : "-"
                                    }), e.CYL && (0, o.jsx)(x, {
                                        children: t[r].CYL ? t[r].CYL : "-"
                                    }), e.Axis && (0, o.jsx)(x, {
                                        children: t[r].AXIS ? t[r].AXIS : "-"
                                    }), e.Ap && (0, o.jsx)(x, {
                                        children: t[r].AP ? t[r].AP : "-"
                                    }), e.PD && (0, o.jsx)(x, {
                                        children: t[r].PD ? t[r].PD : "-"
                                    }), e.Boxes && (0, o.jsx)(m, {
                                        boxMax: n,
                                        children: t[r].Boxes ? t[r].Boxes : "-"
                                    })]
                                }, r))]
                            })
                        })]
                    }) : null
                };
            var y = i(12983);
            l.Ay.div.withConfig({
                componentId: "sc-46aca00a-0"
            })(["background-color:#eee;width:95%;"]), l.Ay.div.withConfig({
                componentId: "sc-46aca00a-1"
            })(["width:30px;height:30px;"]), l.Ay.div.withConfig({
                componentId: "sc-46aca00a-2"
            })(["width:30px;height:30px;border-radius:50%;"]), (0, l.AH)(["width:100%;"]), (0, l.AH)(["padding:0px 7px;"]), (0, l.AH)(["padding:0px 8px;"]), l.Ay.div.withConfig({
                componentId: "sc-46aca00a-3"
            })(["color:#66668e;font-size:14px;line-height:20px;letter-spacing:-0.02em;font-family:", ";text-transform:capitalize;"], y.Tf.defaultRegular);
            let b = l.Ay.div.withConfig({
                    componentId: "sc-46aca00a-4"
                })(["display:flex;flex-direction:row;align-items:center;justify-content:space-between;gap:20px;flex:1;"]),
                w = l.Ay.div.withConfig({
                    componentId: "sc-46aca00a-5"
                })(["font-style:normal;font-size:12px;line-height:20px;letter-spacing:-0.02em;color:", ";"], e => e ? .theme ? .defaultColors ? .primaryMain),
                v = l.Ay.span.withConfig({
                    componentId: "sc-46aca00a-6"
                })(["font-family:", ";font-weight:400;margin-right:3px;"], y.Tf.defaultRegular),
                C = l.Ay.div.withConfig({
                    componentId: "sc-46aca00a-7"
                })(["font-family:", ";font-weight:700;text-decoration:underline;cursor:pointer;margin-left:10px;"], y.Tf.defaultBold),
                k = l.Ay.div.withConfig({
                    componentId: "sc-46aca00a-8"
                })(["font-family:", ";font-style:normal;font-weight:400;font-size:10px;line-height:14px;text-align:right;letter-spacing:-0.02em;color:", ";"], y.Tf.defaultRegular, e => e ? .theme ? .defaultColors ? .primaryl1);
            l.Ay.div.withConfig({
                componentId: "sc-46aca00a-9"
            })(["background:#eee;margin-left:-15px;margin-right:-15px;margin-left:0;margin-right:0;border-bottom:none;padding-left:0px;text-transform:capitalize;font-size:14px;padding-bottom:10px;padding-top:10px;"]), l.Ay.span.withConfig({
                componentId: "sc-46aca00a-10"
            })(["font-weight:700;display:inline-block;padding-bottom:5px;margin-left:15px;display:flex;justify-content:space-between;align-items:center;margin-right:15px;"]), l.Ay.div.withConfig({
                componentId: "sc-46aca00a-11"
            })(['color:#00bac6;&:before{content:"Show Power";color:map-get($colorpallete,color_link_blue);margin-right:5px;font-size:12px;}span{font-size:12px;content:"e81e";}', ""], e => e.expanded ? `
    &:before {
      content: "Hide Power";
    }
    span:before {
      transform: rotate(-180deg);
    }
  ` : ""), l.Ay.div.withConfig({
                componentId: "sc-46aca00a-12"
            })(["margin:10px 0;"]), l.Ay.div.withConfig({
                componentId: "sc-46aca00a-13"
            })(["display:flex;flex-direction:row;align-items:center;justify-content:space-between;font-size:12px;line-height:18px;letter-spacing:-0.02em;color:", ";font-style:normal;"], e => e ? .theme ? .defaultColors ? .primaryMain), l.Ay.span.withConfig({
                componentId: "sc-46aca00a-14"
            })(["font-family:", ";font-weight:400;"], y.Tf.defaultRegular), l.Ay.span.withConfig({
                componentId: "sc-46aca00a-15"
            })(["font-family:", ";font-weight:700;text-decoration:underline;"], y.Tf.defaultBold), l.Ay.span.withConfig({
                componentId: "sc-46aca00a-16"
            })(["border:solid ", ";border-width:0 2px 2px 0;display:inline-block;padding:3px;margin-left:5px;"], e => e ? .theme ? .defaultColors ? .primaryMain), l.Ay.span.withConfig({
                componentId: "sc-46aca00a-17"
            })(["", " border:solid ", ";border-width:0 2px 2px 0;display:inline-block;padding:3px;margin-left:5px;"], e => e.isActive ? `
    transform: rotate(-135deg);
    -webkit-transform: rotate(-135deg);
  ` : `
    transform: rotate(45deg);
    -webkit-transform: rotate(45deg);
  `, e => e ? .theme ? .defaultColors ? .primaryMain), l.Ay.div.withConfig({
                componentId: "sc-46aca00a-18"
            })(["font-family:", ";font-weight:400;font-size:10px;line-height:14px;color:", ";"], y.Tf.defaultRegular, e => e ? .theme ? .defaultColors ? .primaryl1), l.Ay.div.withConfig({
                componentId: "sc-46aca00a-19"
            })(["display:flex;flex-direction:column;gap:10px;background:#ffffff;border:1px solid #e2e2ee;border-radius:8px;font-family:", ";font-style:normal;font-weight:700;font-size:12px;line-height:18px;letter-spacing:-0.02em;color:", ";"], y.Tf.defaultBold, e => e ? .theme ? .defaultColors ? .primaryMain), l.Ay.div.withConfig({
                componentId: "sc-46aca00a-20"
            })(["display:flex;flex-direction:row;align-items:center;justify-content:space-between;gap:10px;background:#f5f5ff;padding:12px;text-transform:uppercase;"]), l.Ay.div.withConfig({
                componentId: "sc-46aca00a-21"
            })(["display:flex;flex-direction:column;gap:10px;flex:1;padding:12px;"]), l.Ay.div.withConfig({
                componentId: "sc-46aca00a-22"
            })(["display:flex;flex-direction:row;gap:10px;align-items:center;justify-content:space-between;"]), l.Ay.div.withConfig({
                componentId: "sc-46aca00a-23"
            })(["min-width:30px;text-align:center;"]), l.Ay.div.withConfig({
                componentId: "sc-46aca00a-24"
            })(["border-bottom:1px solid lightgrey;margin-left:15px;margin-right:15px;"]), l.Ay.div.withConfig({
                componentId: "sc-46aca00a-25"
            })(["background-color:#eeeeee;background-color:#eee;width:95%;width:100%;justify-content:center;padding:10px 0;position:relative;margin:auto;display:flex;justify-content:space-between;padding:10px 10px 0 10px;margin:auto;border-radius:4px;margin-bottom:10px;"]), l.Ay.div.withConfig({
                componentId: "sc-46aca00a-26"
            })(["font-size:12px;margin-bottom:10px;"]), l.Ay.span.withConfig({
                componentId: "sc-46aca00a-27"
            })(["font-size:12px;color:#00bac6;text-transform:uppercase;cursor:pointer;font-weight:400;margin-left:10px;"]), l.Ay.div.withConfig({
                componentId: "sc-46aca00a-28"
            })(["height:34px;display:flex;align-items:end;margin-bottom:-6px;"]), l.Ay.span.withConfig({
                componentId: "sc-46aca00a-29"
            })(["font-weight:400;font-size:14px;line-height:24px;letter-spacing:-0.02em;color:", ";margin-bottom:15px;font-family:", ";font-size:14px;padding:5px;position:absolute;right:20px;z-index:100;top:20px;"], e => e ? .theme ? .defaultColors ? .primaryMain, y.Tf.defaultBold), l.Ay.div.withConfig({
                componentId: "sc-46aca00a-30"
            })(["width:100%;height:100%;flex-direction:column;align-items:center;justify-content:center;display:flex;"]), l.Ay.div.withConfig({
                componentId: "sc-46aca00a-31"
            })(["text-align:center;font-size:17px;font-weight:700;margin-top:10px;"]);
            let j = (0, n.memo)(function({
                message: e,
                isMobileView: t,
                showUploadPrescModal: i,
                dataLocale: n,
                powerValue: r
            }) {
                return (0, o.jsx)(o.Fragment, {
                    children: (0, o.jsxs)(b, {
                        className: "cartView-msg-container",
                        children: [(0, o.jsx)(w, {
                            className: "cartView-primary-msg",
                            children: r ? (0, o.jsxs)(o.Fragment, {
                                children: [(0, o.jsx)("span", {
                                    children: t ? n ? .PRESCRIPTION_UPLOADED : n ? .POWER_PRESCRIPTION_UPLOADED
                                }), "function" == typeof i && t && (0, o.jsxs)(o.Fragment, {
                                    children: [" ", "•", (0, o.jsx)(C, {
                                        className: "cartView-moreInfo",
                                        onClick: i,
                                        children: n ? .VIEW_PRESCRIPTION
                                    })]
                                }), "function" == typeof i && !t && (0, o.jsxs)(o.Fragment, {
                                    children: [" ", "•", (0, o.jsx)(C, {
                                        className: "cartView-moreInfo",
                                        onClick: i,
                                        children: n ? .VIEW_DETAILS
                                    })]
                                })]
                            }) : (0, o.jsxs)(o.Fragment, {
                                children: [(0, o.jsx)(v, {
                                    className: "cartView-basicMsg",
                                    children: e
                                }), "function" == typeof i && t ? (0, o.jsxs)(o.Fragment, {
                                    children: ["•", (0, o.jsx)(C, {
                                        className: "cartView-moreInfo",
                                        onClick: i,
                                        children: n ? .VIEW_PRESCRIPTION
                                    })]
                                }) : null]
                            })
                        }), (0, o.jsx)(k, {
                            children: n ? .NO_EXTRA_CHARGES_FOR_HIGH_POWER || "No extra charge for high power"
                        })]
                    })
                })
            });
            var I = i(96841);
            let A = ({
                prescriptionView: e,
                isMobileView: t,
                dataLocale: i,
                configData: r,
                borderRadius: a,
                powerBackgroundColor: l,
                powerBorderColor: s,
                powerTextColor: d,
                itemLensType: c
            }) => {
                let p = String(c ? ? e ? .powerType ? ? "").toUpperCase().replace(/[\s-]/g, "_"),
                    f = r ? .SHOW_PD_IN_SAVED_POWERS && !p.startsWith("CONTACT_LENS"),
                    h = t => {
                        let i = e ? .left ? .[t],
                            o = e ? .right ? .[t],
                            n = e => null == e || "" === e || "Call Me/Email Me for Power" === e;
                        return !n(i) || !n(o)
                    },
                    x = (0, n.useMemo)(() => {
                        if (e && (e ? .left || e ? .right)) {
                            let t = [{
                                    Eye: "L"
                                }, {
                                    Eye: "R"
                                }],
                                i = e.left;
                            i ? .sph && (t[0].SPH = i.sph), h("cyl") && i ? .cyl && (t[0].CYL = i.cyl), h("axis") && i ? .axis && (t[0].AXIS = i.axis), i ? .ap && (t[0].AP = i.ap), f && (t[0].PD = i ? .pd || "-"), i ? .boxes && (t[0].Boxes = i.boxes);
                            let o = e.right;
                            return o ? .sph && (t[1].SPH = o.sph), h("cyl") && o ? .cyl && (t[1].CYL = o.cyl), h("axis") && o ? .axis && (t[1].AXIS = o.axis), o ? .ap && (t[1].AP = o.ap), f && (t[1].PD = o ? .pd || "-"), o ? .boxes && (t[1].Boxes = o.boxes), t
                        }
                        return null
                    }, [e, f]),
                    {
                        imageFileName: g,
                        left: m,
                        right: y,
                        pdImageFileName: b
                    } = e,
                    w = m && (Object.keys(m).some(e => "boxes" !== e && "" !== m[e] && null !== m[e] && !isNaN(m[e])) || m.ap && "Call Me/Email Me for Power" !== m.ap) || y && (Object.keys(y).some(e => "boxes" !== e && "" !== y[e] && null !== y[e] && !isNaN(y[e])) || y.ap && "Call Me/Email Me for Power" !== y.ap),
                    v = r ? .POWER_STATUS_MESSAGE && JSON.parse(r ? .POWER_STATUS_MESSAGE),
                    C = w ? "" : g ? v ? .powerUploadText.message || i ? .PRESCRIPTION_UPLOADED_WILL_ASSIST_YOU : v ? .dontKnowPowerText.message || i ? .DONT_KNOW_PRESCRIPTION_WILL_ASSIST_YOU,
                    [k, A] = (0, n.useState)(!1),
                    [T, R] = (0, n.useState)(!0),
                    E = () => {
                        A(e => !e)
                    };
                (0, n.useEffect)(() => {
                    let e = document.getElementById("cart-new-header");
                    k ? e && (e.style.zIndex = "0") : e && (e.style.zIndex = "250")
                }, [k]);
                let P = !!(g && !b && e ? .left ? .sph);
                return (0, o.jsxs)("div", {
                    children: [k && (0, o.jsx)(I.A, {
                        showUploadPrescModal: E,
                        imageFileName: e.imageFileName || "",
                        altText: i.UPLOAD_IMG_ALT
                    }), w ? (0, o.jsx)(u, {
                        heading: {
                            Eye: "Eye",
                            SPH: e ? .left ? .sph || e ? .right ? .sph ? "Sph" : "",
                            CYL: h("cyl") ? "Cyl" : "",
                            Axis: h("axis") ? "Axis" : "",
                            Ap: e ? .left ? .ap || e ? .right ? .ap ? "Ap" : "",
                            PD: f ? "PD" : "",
                            Boxes: "Boxes"
                        },
                        data: x,
                        fullWidth: !0,
                        userName: e ? .userName,
                        showTable: T,
                        showFunction: e => {
                            R(e => !e), e.stopPropagation()
                        },
                        dataLocale: i,
                        borderRadius: a,
                        powerBackgroundColor: l,
                        powerBorderColor: s,
                        powerTextColor: d
                    }) : !(g && t) && (0, o.jsx)(j, {
                        message: C,
                        isMobileView: !!t,
                        showUploadPrescModal: g ? E : void 0,
                        dataLocale: i,
                        powerValue: P
                    }), t ? b ? (0, o.jsx)("div", {}) : g && (0, o.jsx)(j, {
                        message: C,
                        isMobileView: t,
                        showUploadPrescModal: E,
                        dataLocale: i,
                        powerValue: P
                    }) : null]
                })
            }
        },
        58827: (e, t, i) => {
            i.d(t, {
                DZ: () => w,
                Hm: () => l,
                JB: () => f,
                J_: () => h,
                NM: () => b,
                Rr: () => d,
                VS: () => s,
                X$: () => c,
                Yo: () => p,
                Yy: () => x,
                _q: () => y,
                aK: () => a,
                bU: () => u,
                lc: () => m,
                o4: () => g
            });
            var o = i(98292),
                n = i(12983),
                r = i(59070);
            let a = o.Ay.div.withConfig({
                    componentId: "sc-d8ada85f-0"
                })(["", "{.slick-track{margin-left:0;margin-right:0;}}"], r.tp),
                l = o.Ay.div.withConfig({
                    componentId: "sc-d8ada85f-1"
                })(["padding:0 8px var(--pd-15) 8px;margin:0;", ";border-radius:", ";border:", ";box-shadow:", ";overflow:hidden;background:var(--white);font-family:", ";border:", ";max-width:", ";border-radius:", " ", ";"], e => e.isRTL ? e.mobileView ? "margin-left: 20px;" : "margin-left: var(--spacing-md);" : e.mobileView ? "margin-right: 20px;" : "margin-right: var(--spacing-md);", e => e.mobileView ? "8px" : "", e => e.mobileView ? "1px solid #e2e2ee" : "", e => e.mobileView ? "0px 1px 4px rgb(0 0 0 / 10%)" : "", e => e.styleFont, e => e.productBorderContainer ? ? "1px solid var(--purple-haze)", e => e.width ? e.width : "236px", e => e.borderRadius ? ? "8px", e => e.noMargin && "margin: 0"),
                s = o.Ay.a.withConfig({
                    componentId: "sc-d8ada85f-2"
                })(["height:100%;width:100%;display:flex;flex-direction:column;gap:8px;justify-content:center;"]),
                d = o.Ay.div.withConfig({
                    componentId: "sc-d8ada85f-3"
                })(["position:relative;padding:16px 0;padding-bottom:40px;div{position:absolute;", ";bottom:0;padding:4px 8px;}"], e => e.isRTL ? "right: 0" : "left: 0"),
                c = o.Ay.img.withConfig({
                    componentId: "sc-d8ada85f-4"
                })(["width:100%;"]),
                p = o.Ay.div.withConfig({
                    componentId: "sc-d8ada85f-5"
                })([""]),
                f = o.Ay.div.withConfig({
                    componentId: "sc-d8ada85f-6"
                })(["display:flex;align-items:center;gap:16px;direction:ltr;span{cursor:pointer;}"]),
                h = o.Ay.div.withConfig({
                    componentId: "sc-d8ada85f-7"
                })(["display:flex;flex-direction:column;gap:8px;align-items:flex-start;padding:8px 0 0;direction:", ";"], e => e.isRTL ? "rtl" : "ltr");
            o.Ay.div.withConfig({
                componentId: "sc-d8ada85f-8"
            })(["font-size:var(--fs-12);width:95%;color:var(--dark-blue-50);font-family:", ";span{display:block;width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}"], n.Tf.defaultRegular);
            let x = o.Ay.div.withConfig({
                    componentId: "sc-d8ada85f-9"
                })(["", ";color:rgb(15,189,149);font-size:var(--fs-12);"], e => e.isRTL ? "margin-right: var(--fs-6)" : "margin-left: var(--fs-6)"),
                g = o.Ay.div.withConfig({
                    componentId: "sc-d8ada85f-10"
                })(["", ";color:var(--dark-blue-10);font-size:12px;font-family:", ";"], e => e.isRTL ? "margin-right: var(--fs-6)" : "margin-left: var(--fs-6)", n.Tf.defaultRegular),
                m = o.Ay.span.withConfig({
                    componentId: "sc-d8ada85f-11"
                })(["color:var(--dark-blue-10);font-weight:var(--fw-regular);font-family:var(--font-default-light);", ";font-size:var(--fs-12);text-decoration:line-through;"], e => e.isRTL ? "margin-right: var(--fs-6)" : "margin-left: var(--fs-6)"),
                u = o.Ay.div.withConfig({
                    componentId: "sc-d8ada85f-12"
                })(["font-size:var(--fs-14);font-weight:var(--fw-bold);line-height:22px;color:", ";font-family:", ";word-break:break-all;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;width:143px;"], e => e.productTextColor ? ? e ? .theme ? .defaultColors ? .primaryMain, n.Tf.defaultBold),
                y = o.Ay.div.withConfig({
                    componentId: "sc-d8ada85f-13"
                })([""]),
                b = o.Ay.div.withConfig({
                    componentId: "sc-d8ada85f-14"
                })(["font-size:var(--fs-14);font-weight:var(--fw-bold);line-height:22px;color:", ";display:flex;font-family:", ";"], e => e.productTextColor ? ? e ? .theme ? .defaultColors ? .primaryMain, n.Tf.defaultBold),
                w = o.Ay.div.withConfig({
                    componentId: "sc-d8ada85f-15"
                })(["font-weight:var(--fw-regular);font-size:", " ", " font-family:", ";color:", ";display:flex;gap:20px;align-items:center;justify-content:space-between;"], e => e.mobileView ? "var(--fs-16);" : "var(--fs-24);", e => e.mobileView ? "margin-top: var(--spacing-lg); margin-bottom: var(--spacing-lg);" : "margin-top: 22px;margin-bottom: 20px;line-height: 30px;", n.Tf.defaultRegular, e => e.productTextColor ? ? e ? .theme ? .defaultColors ? .primaryMain);
            o.Ay.div.withConfig({
                componentId: "sc-d8ada85f-16"
            })(["display:flex;align-items:center;gap:10px;div{width:28px;height:28px;border-radius:50%;box-shadow:0px 1px 4px rgb(0 0 0 / 10%);img{width:100%;height:100%;display:block;}}"])
        },
        59070: (e, t, i) => {
            i.d(t, {
                JD: () => s,
                Xn: () => l,
                pd: () => a,
                po: () => r,
                tp: () => n
            });
            var o = i(98292);
            let n = o.Ay.div.withConfig({
                    componentId: "sc-734f991b-0"
                })(["&.custom-zoom-image{margin-bottom:30px;.slick-next{width:80px;height:80px;background-size:contain !important;background-color:transparent !important;text-indent:-9999px;", " ", " &:hover{width:80px;height:80px;background-size:contain !important;background-color:transparent !important;text-indent:-9999px;", " ", "}", ";", ";}.slick-prev{width:80px;height:80px;background-size:contain !important;background-color:transparent !important;text-indent:-9999px;", " ", " &:hover{width:80px;height:80px;background-size:contain !important;background-color:transparent !important;text-indent:-9999px;", " ", "}", ";", ';}.slick-slide .sliderImg{margin:0 auto;}&_desc{max-width:1000px;text-align:center;margin:20px auto;}}&.slider-custom{.slick-next::before,.slick-prev::before{content:"";}.slick-prev,.slick-next{height:50px;width:50px;border-radius:50%;background:#ffffff !important;box-shadow:', ';padding:20px;margin-bottom:20px;background-repeat:no-repeat !important;background-position:center !important;stroke:rgb(102,102,102);&:hover{height:50px;width:50px;}}.slick-prev{background-size:contain;}.slick-next{background-size:contain;}}&.slick-active button:before{opacity:1;color:#289f95;}.slider-main.carousel-comp-slider{img{width:100%;}}&.home-page-slider{.slick-next:before,.slick-prev:before{display:block;color:var(--white);font-size:var(--fs-40);position:absolute;bottom:0;}.slick-prev:before{content:"❮";left:var(--spacing-xl);}.slick-next:before{content:"❯";right:var(--spacing-xl);}.slick-prev,.slick-next{&:hover::before{transform:scale(1.1);}}}.slick-dots{position:absolute;bottom:0px;display:block;width:100%;padding:0;list-style:none;text-align:center;li{position:relative;display:inline-block;width:20px;height:20px;margin:0 5px;padding:0;cursor:pointer;button{font-size:0;line-height:0;display:block;width:20px;height:20px;padding:5px;cursor:pointer;color:transparent;border:0;outline:none;background:transparent;&:hover{outline:none;}&:hover:before{opacity:1;color:#289f95;}&:before{font-family:"slick";font-size:50px;line-height:20px;position:absolute;top:0;left:0;width:20px;height:20px;content:"•";text-align:center;opacity:0.25;color:black;-moz-osx-font-smoothing:grayscale;}}&.slick-active button:before{opacity:1;color:#289f95;}}}/*! Slick Carousel - slick.css */ .slick-slider{position:relative;display:block;box-sizing:border-box;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;-webkit-touch-callout:none;-khtml-user-select:none;-ms-touch-action:pan-y;touch-action:pan-y;-webkit-tap-highlight-color:transparent;}.slick-list{position:relative;overflow:hidden;display:block;margin:0;padding:0;}.slick-list:focus{outline:none;}.slick-list.dragging{cursor:pointer;cursor:hand;}.slick-slider .slick-track,.slick-slider .slick-list{transform:translate3d(0,0,0);}.slick-track{position:relative;top:0;left:0;display:block;margin-left:auto;margin-right:auto;}.slick-track:before,.slick-track:after{display:table;content:"";}.slick-track:after{clear:both;}.slick-loading .slick-track{visibility:hidden;}.slick-slide{display:none;float:left;height:100%;min-height:1px;}[dir="rtl"] .slick-slide{float:right;}.slick-slide img{display:block;}.slick-slide.slick-loading img{display:none;}.slick-slide.dragging img{pointer-events:none;}.slick-initialized .slick-slide{display:block;}.slick-loading .slick-slide{visibility:hidden;}.slick-vertical .slick-slide{display:block;height:auto;border:1px solid transparent;}.slick-arrow.slick-hidden{display:none;}/*! Slick Carousel - slick-theme.css */ .slick-arrow{position:absolute;top:50%;z-index:1;display:block;width:20px;height:20px;margin-top:-10px;padding:0;transform:translate(0,-50%);cursor:pointer;color:transparent;border:none;outline:none;background:transparent;}.slick-prev{left:-25px;}[dir="rtl"] .slick-prev{right:-25px;left:auto;}.slick-next{right:-25px;}[dir="rtl"] .slick-next{right:auto;left:-25px;}.slick-dotted.slick-slider{margin-bottom:30px;}.slick-dots{position:absolute;bottom:-25px;display:block;width:100%;padding:0;margin:0;list-style:none;text-align:center;}.slick-dots li{position:relative;display:inline-block;width:20px;height:20px;margin:0 5px;padding:0;cursor:pointer;}.slick-dots li button{font-size:0;line-height:0;display:block;width:20px;height:20px;padding:5px;cursor:pointer;color:transparent;border:0;outline:none;background:transparent;}.slick-dots li button:hover,.slick-dots li button:focus{outline:none;}.slick-dots li button:hover:before,.slick-dots li button:focus:before{opacity:1;}.slick-dots li button:before{font-family:"slick";font-size:6px;line-height:20px;position:absolute;top:0;left:0;width:20px;height:20px;content:"•";text-align:center;opacity:0.25;color:black;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;}.slick-dots li.slick-active button:before{opacity:0.75;color:black;}'], e => !e.isRTL && (0, o.AH)(['background-image:url("/static.lenskart.com/media/desktop/img/menu/icon-arrow-right.svg");']), e => e.isRTL && (0, o.AH)(['background-image:url("/static.lenskart.com/media/desktop/img/menu/icon-arrow-left.svg");']), e => !e.isRTL && (0, o.AH)(['background-image:url("/static.lenskart.com/media/desktop/img/menu/icon-arrow-right.svg");']), e => e.isRTL && (0, o.AH)(['background-image:url("/static.lenskart.com/media/desktop/img/menu/icon-arrow-left.svg");']), e => e.isRTL && (0, o.AH)(["margin-left:-16px;"]), e => !e.isRTL && (0, o.AH)(["margin-right:-16px;"]), e => !e.isRTL && (0, o.AH)(['background-image:url("/static.lenskart.com/media/desktop/img/menu/icon-arrow-left.svg");']), e => e.isRTL && (0, o.AH)(['background-image:url("/static.lenskart.com/media/desktop/img/menu/icon-arrow-right.svg");']), e => !e.isRTL && (0, o.AH)(['background-image:url("/static.lenskart.com/media/desktop/img/menu/icon-arrow-left.svg");']), e => e.isRTL && (0, o.AH)(['background-image:url("/static.lenskart.com/media/desktop/img/menu/icon-arrow-right.svg");']), e => e.isRTL && (0, o.AH)(["margin-right:-16px;"]), e => !e.isRTL && (0, o.AH)(["margin-left:-16px;"]), e => e.mobileView ? "" : "0px 4px 4px rgba(0, 0, 0, 0.05)"),
                r = o.Ay.div.withConfig({
                    componentId: "sc-734f991b-1"
                })(["", " &.custom-slide{img{cursor:var(--pointer);}}"], ({
                    isCurrentSlide: e
                }) => e && `
      // css when slide is selected
    `),
                a = o.Ay.input.withConfig({
                    componentId: "sc-734f991b-2"
                })(["color:", " !important;accent-color:", ";margin-top:10px;width:75px;height:0px;border:2px solid ", ";position:absolute;left:50%;transform:translate(-50%,-50%);"], e => e ? .theme ? .defaultColors ? .primaryMain, e => e ? .theme ? .defaultColors ? .primaryMain, e => e ? .theme ? .defaultColors ? .primaryMain),
                l = o.Ay.div.withConfig({
                    componentId: "sc-734f991b-3"
                })(["width:", "px;height:2px;background-color:", ";margin:0 auto;margin-top:16px;border-radius:30px;overflow:hidden;"], e => e.trackerContainerWidth, e => e.unSelectedColor ? ? e ? .theme ? .defaultColors ? .primaryl4),
                s = o.Ay.div.withConfig({
                    componentId: "sc-734f991b-4"
                })(["width:", "%;height:2px;background-color:", ";transition:width ease-in-out 0.2s;border-radius:30px;"], e => e.width, e => e.selectedColor ? ? e ? .theme ? .defaultColors ? .primaryMain)
        },
        60532: (e, t, i) => {
            i.d(t, {
                A: () => p
            });
            var o = i(37876),
                n = i(14232),
                r = i(98292),
                a = i(70151),
                l = i(12983);
            let s = (0, r.i7)(["0%{transform:translateY(-80px);opacity:0.7;}100%{transform:translateY(0px);opacity:1;}"]),
                d = r.Ay.div.withConfig({
                    componentId: "sc-559ded3b-0"
                })(["z-index:", ";width:100%;position:", ";transform:translateY(0px);opacity:1;animation:", " 250ms ease;", ";@media ", "{", ";transform:none;}"], e => e.zIndex ? ? 11, e => e.mobileView ? "fixed" : "sticky", s, e => e.top && (0, r.AH)(["position:fixed;top:8%;width:65%;"]), a.y0.laptop, e => e.isRTL ? "right: 20px" : ""),
                c = r.Ay.div.withConfig({
                    componentId: "sc-559ded3b-1"
                })(["position:absolute;width:100%;padding:32px 16px;gap:10px;display:flex;align-items:center;justify-content:space-between;height:52px;z-index:12;background:#e8fdff;box-shadow:0px 1px 4px rgba(0,0,0,0.1);border-radius:12px;cursor:pointer;font-family:", ";font-style:normal;font-weight:700;font-size:16px;line-height:24px;letter-spacing:-0.02em;color:", ";"], l.Tf.defaultBold, e => e ? .theme ? .defaultColors ? .primaryMain);

            function p({
                setMsgDrop: e,
                text: t = "",
                isRTL: i = !1,
                top: r = !1,
                dataCy: a = "",
                zIndex: l
            }) {
                return ((0, n.useEffect)(() => {
                    let t = setTimeout(() => {
                        "function" == typeof e && e(!0)
                    }, 1e3);
                    return () => {
                        clearTimeout(t)
                    }
                }, [e, t]), t) ? (0, o.jsx)(d, {
                    isRTL: i,
                    top: r,
                    zIndex: l,
                    "data-cy": a,
                    children: (0, o.jsx)(c, {
                        children: t
                    })
                }) : null
            }
        },
        61840: (e, t, i) => {
            i.d(t, {
                A: () => p
            });
            var o = i(37876);
            i(14232);
            var n = i(12983),
                r = i(96940),
                a = i.n(r),
                l = i(69568),
                s = i(98292);
            let d = s.Ay.div.withConfig({
                    componentId: "sc-4cca4c36-0"
                })(["", ";display:flex;flex-direction:", ";align-items:center;width:fit-content;background-color:#f5f5ff;border-radius:var(--border-radius-lg);padding:", ";justify-content:", ";gap:", ";font-size:", ";.star-icon{margin-bottom:0.2em;width:14px;}font-size:", ";"], e => !e.view && "visibility: hidden;", e => e.isRTL ? "row-reverse" : "", e => e.recentlyViewed ? "var(--pd-4) 0" : "var(--pd-5) var(--pd-15);", e => e.recentlyViewed ? "center" : "", e => e.recentlyViewed ? "var(--pd-4)" : "var(--pd-5)", e => {
                    var t;
                    return (t = e.styleSize) === n.oH.small ? "var(--fs-12)" : t === n.oH.medium ? "var(--fs-14)" : "var(--fs-16)"
                }, e => e.recentlyViewed ? "10px" : ""),
                c = s.Ay.span.withConfig({
                    componentId: "sc-4cca4c36-1"
                })(["color:", ";font-weight:700;font-family:var(--font-default-bold);"], ({
                    textColor: e
                }) => e || "var(--white)"),
                p = ({
                    componentSize: e = n.oH.medium,
                    rating: t = 0,
                    font: i = n.Tf.defaultRegular,
                    id: r = "numbered-star",
                    icon: s = a(),
                    backgroundColor: p = "var(--warm-grey-25)",
                    numberOfRatings: f = 0,
                    primaryTextColor: h = "var(--primary-primary-main)",
                    starColor: x = "var(--turquoise)",
                    secondaryTextColor: g = "var(--dark-blue-75)",
                    isRTL: m = !1,
                    recentlyViewed: u
                }) => (0, o.jsxs)(d, {
                    isRTL: m,
                    styleSize: e,
                    "data-testid": "numbered-test",
                    id: r,
                    bgColor: p,
                    recentlyViewed: u,
                    view: !!(f && t),
                    children: [(0, o.jsx)(c, {
                        styleSize: e,
                        styleFont: i,
                        textColor: h,
                        children: (0, l.Tp)(t, 1)
                    }), s && (0, o.jsx)(a(), {
                        className: "star-icon",
                        fill: x,
                        width: "1.2em",
                        height: "1.2em"
                    }), f && (0, o.jsx)(c, {
                        styleSize: e,
                        styleFont: i,
                        recentlyViewed: u,
                        textColor: g,
                        children: f
                    })]
                })
        },
        65967: (e, t, i) => {
            i.d(t, {
                A: () => r
            });
            var o = i(98292),
                n = i(15215);
            let r = o.Ay.div.withConfig({
                componentId: "sc-ad9f7ec5-0"
            })(["color:", ";max-width:max-content;", " display:flex;gap:4px;align-items:center;border-radius:30px;padding:2px 6px;margin:4px 0 0 0;"], e => e.color, ({
                gradientColors: e,
                bgColor: t
            }) => e ? .length === 2 ? `background: linear-gradient(90deg, ${(0,n.c$)(e[0])} 0%, ${(0,n.c$)(e[1])} 100%);` : `background-color: ${t};`)
        },
        77928: (e, t, i) => {
            i.r(t), i.d(t, {
                default: () => f
            });
            var o = i(37876),
                n = i(14232),
                r = i(32369),
                a = i(58464),
                l = i(70151),
                s = i(98292);
            let d = (0, s.i7)(["0%{transform:translateY(-80px);opacity:0.7;}100%{transform:translateY(0px);opacity:1;}"]),
                c = s.Ay.div.withConfig({
                    componentId: "sc-5c34c6a8-0"
                })(["z-index:999999999;width:100%;position:fixed;animation:", " 250ms ease;bottom:", ";display:flex;align-items:center;justify-content:center;left:0;padding:0 16px;"], d, e => e.bottomSpacing ? ? "20px"),
                p = s.Ay.div.withConfig({
                    componentId: "sc-5c34c6a8-1"
                })(["font-family:", ";background-color:", ";border-radius:12px;padding:8px 12px;text-align:center;"], e => e ? .theme ? .defaultFonts ? .defaultFont, e => e.bgColor),
                f = function({
                    text: e = "",
                    timeout: t = 1e3,
                    textColor: i = "#FFFFFF",
                    bgColor: s = "#1A2935",
                    onClose: d = () => null,
                    bottomSpacing: f = "20px",
                    noInternetConnection: h = !1
                }) {
                    let [x, g] = (0, n.useState)(!0);
                    return (0, n.useEffect)(() => {
                        if (!h) {
                            let e = setTimeout(() => {
                                g(!1), d()
                            }, t);
                            return () => {
                                clearTimeout(e)
                            }
                        }
                    }, []), x ? (0, o.jsx)(c, {
                        bottomSpacing: f,
                        children: (0, o.jsx)(p, {
                            bgColor: s,
                            children: (0, o.jsx)(r.default, {
                                fontType: a.k.small,
                                label: e,
                                design: (0, l.t$)(i)
                            })
                        })
                    }) : null
                }
        },
        79444: (e, t, i) => {
            i.d(t, {
                A: () => b
            });
            var o, n = i(37876),
                r = i(14232),
                a = i(98292),
                l = i(12983);
            let s = a.Ay.div.withConfig({
                    componentId: "sc-f6528e15-0"
                })(["font-family:", ";font-style:normal;font-weight:700;font-size:14px;line-height:20px;letter-spacing:-0.02em;color:", ";display:flex;align-items:center;justify-content:space-between;"], l.Tf.defaultBold, e => e ? .theme ? .defaultColors ? .primaryMain),
                d = a.Ay.div.withConfig({
                    componentId: "sc-f6528e15-1"
                })(["font-family:", ";font-style:normal;font-weight:400;font-size:14px;line-height:20px;letter-spacing:-0.02em;color:", ";"], l.Tf.defaultRegular, e => e ? .theme ? .defaultColors ? .primaryl1),
                c = a.Ay.div.withConfig({
                    componentId: "sc-f6528e15-2"
                })(["font-family:", ";font-style:normal;font-weight:400;font-size:14px;line-height:20px;letter-spacing:-0.02em;color:", ";"], l.Tf.defaultRegular, e => e ? .theme ? .defaultColors ? .primaryl1),
                p = a.Ay.div.withConfig({
                    componentId: "sc-f6528e15-3"
                })(["display:flex;flex-direction:row;align-items:center;justify-content:space-between;cursor:pointer;"]),
                f = a.Ay.hr.withConfig({
                    componentId: "sc-f6528e15-4"
                })(["width:100%;margin:0;border-bottom:1px dashed #cecedf;border-top:none;border-left:none;border-right:none;overflow:hidden;margin:10px 0;"]),
                h = a.Ay.div.withConfig({
                    componentId: "sc-f6528e15-5"
                })(["font-family:", ";font-style:normal;font-weight:700;font-size:14px;line-height:20px;letter-spacing:-0.02em;color:", ";"], l.Tf.defaultBold, e => e ? .theme ? .defaultColors ? .primaryMain),
                x = a.Ay.a.withConfig({
                    componentId: "sc-f6528e15-6"
                })(["text-decoration:none;:hover{text-decoration:none;}"]),
                g = (0, a.i7)(["100%{left:125%;}"]),
                m = a.Ay.div.withConfig({
                    componentId: "sc-f6528e15-7"
                })(["padding:16px;width:100%;background:", ";border:", ";border-radius:", ";color:", ";letter-spacing:-0.02em;display:flex;flex-direction:column;gap:8px;box-shadow:", ';font-synthesis:none;position:relative;overflow:hidden;&::before{background:linear-gradient(to right,fade_out(#fff,1) 0%,fade_out(#fff,0.7) 100%);content:"";display:block;height:100%;left:-75%;position:absolute;top:0;transform:skewX(-25deg);width:50%;animation:', " 2s infinite;}"], e => e.goldBackgroundColor ? ? "#ffefce", e => e.goldBorderColor ? ? `1px solid ${e?.theme?.defaultColors?.goldMain}`, e => e.goldBorderRadius ? ? "12px", e => e ? .theme ? .defaultColors ? .primaryMain, e => e.goldBoxShadow ? ? "0px 1px 4px rgba(0, 0, 0, 0.1)", g),
                u = a.Ay.div.withConfig({
                    componentId: "sc-f6528e15-8"
                })(["", ";"], e => e.isRTL ? "transform: rotate(180deg)" : "");
            var y = ((o = y || {}).POSITIVE = "positive", o.NEGATIVE = "negative", o.FREE = "free", o.TOTAL = "total", o.TOTALBTAX = "beforeTaxTotal", o);
            let b = ({
                offerDetails: e,
                cartSubTotal: t,
                cartTotal: i,
                cartItems: o,
                showTax: a,
                currencySymbol: l,
                addOfferToCart: g,
                isMobileView: y,
                isRTL: b,
                subdirectoryPath: w,
                goldBackgroundColor: v,
                goldBorderColor: C,
                goldBorderRadius: k,
                goldBoxShadow: j
            }) => {
                let I = Array.isArray(i) && i ? .find(e => "beforeTaxTotal" === e.type) ? .amount || t || 0,
                    A = Array.isArray(i) && i ? .filter(e => "negative" === e.type) ? .reduce((e, t) => (t ? .amount || 0) + e, 0) || 0,
                    [T, R] = (0, r.useState)(null),
                    [E, P] = (0, r.useState)(!1),
                    [S, _] = (0, r.useState)(!1),
                    [L, O] = (0, r.useState)(null),
                    [F, z] = (0, r.useState)(null);
                (0, r.useEffect)(() => {
                    e && (R(e), e ? .ctaLink && O(e.ctaLink)), o && o ? .length && o ? .forEach(e => {
                        "loyalty_services" === e.itemClassification && P(!0)
                    })
                }, [o, e]), (0, r.useEffect)(() => {
                    E && o ? .length && o.forEach(e => {
                        "loyalty_services" === e.itemClassification && "silver" === e.tierMembershipName && z(!0)
                    })
                }, [E]), (0, r.useEffect)(() => {
                    Array.isArray(i) && i ? .length && i ? .forEach(e => {
                        ("bogoDiscount" === e.id || "goldDiscount" === e.id) && e.amount > 0 && _(!0)
                    })
                }, [i]);
                let M = () => {
                    T ? .pid && T ? .ctaText === "Add Gold" && g({
                        productId: T ? .pid
                    })
                };
                return T && (T ? .headline1 || T ? .headline2 || T ? .headline3) ? (0, n.jsxs)(m, {
                    colorCode: T && T.colorCode,
                    isMobileView: y,
                    onClick: () => M(),
                    goldBackgroundColor: v,
                    goldBorderColor: C,
                    goldBorderRadius: k,
                    goldBoxShadow: j,
                    "data-cy": y ? "gold-membership-wrapper-mobilesite" : "gold-membership-wrapper-desktop",
                    role: "button",
                    tabIndex: 0,
                    onKeyDown: e => {
                        ("Enter" === e.key || " " === e.key) && M()
                    },
                    "aria-label": T ? .ctaText ? `${T?.ctaText} - Activate Gold Membership` : "Gold Membership Offer",
                    children: [T ? .headline1 && (0, n.jsxs)(s, {
                        children: [(0, n.jsx)("div", {
                            children: T.headline1.replaceAll(".", "")
                        }), E && (0, n.jsx)("div", {
                            style: {
                                cursor: "pointer"
                            },
                            children: (0, n.jsx)("a", {
                                href: `${!F?`${w}/loyalty`:`${w}/silver`}`,
                                children: (0, n.jsx)("img", {
                                    alt: "Info",
                                    src: "/static1.lenskart.com/media/desktop/img/DesignStudioIcons/InfoIcon.svg",
                                    style: {
                                        height: "20px",
                                        width: "20px"
                                    }
                                })
                            })
                        })]
                    }), T ? .headline2 && (0, n.jsxs)(d, {
                        children: [T ? .headline2 ? .replace("%s", `${l}${I}`), T ? .headline2 ? .indexOf("%s") !== -1 && a && (0, n.jsx)("span", {
                            children: "(+tax)"
                        })]
                    }), T ? .headline3 && (0, n.jsx)(c, {
                        children: T.headline3
                    }), T ? .headline3 && S && (0, n.jsxs)(c, {
                        children: ["You are saving ", l, A, " on this order."]
                    }), (T ? .ctaText || T ? .ctaLink) && (0, n.jsx)("div", {
                        children: (0, n.jsx)(f, {})
                    }), T && T.ctaLink && T ? .ctaText !== "Add Gold" && (0, n.jsx)(x, {
                        href: L || void 0,
                        role: "link",
                        tabIndex: 0,
                        "aria-label": T ? .ctaText ? `${T?.ctaText} - Activate Gold Membership` : "Gold Membership Offer",
                        children: (0, n.jsxs)(p, {
                            children: [(0, n.jsx)(h, {
                                children: T ? .ctaText
                            }), (0, n.jsx)(u, {
                                isRTL: b,
                                children: (0, n.jsx)("img", {
                                    alt: "Add gold Membership details",
                                    title: "Add gold Membership details",
                                    src: "/static1.lenskart.com/media/desktop/img/DesignStudioIcons/OvalButton.svg"
                                })
                            })]
                        })
                    }), T && "Add Gold" === T.ctaText && T ? .pid && (0, n.jsxs)(p, {
                        children: [(0, n.jsx)(h, {
                            children: T ? .ctaText
                        }), (0, n.jsx)(u, {
                            isRTL: b,
                            children: (0, n.jsx)("img", {
                                alt: "Go to Gold Membership details",
                                title: "Go to Gold Membership details",
                                src: "/static1.lenskart.com/media/desktop/img/DesignStudioIcons/OvalButton.svg"
                            })
                        })]
                    })]
                }) : null
            }
        },
        81940: (e, t, i) => {
            i.d(t, {
                A: () => f
            });
            var o = i(37876),
                n = i(14232),
                r = i(14558),
                a = i(54112),
                l = i.n(a),
                s = i(92365),
                d = i.n(s),
                c = i(59070);
            let p = n.forwardRef(function(e, t) {
                let {
                    carouselConfig: i,
                    initialSlide: a = 0,
                    slidesToShow: s = 7,
                    responsive: p,
                    wrapperClassName: f,
                    sliderClassName: h,
                    changeCarouselSlide: x,
                    isRTL: g = !1,
                    children: m,
                    mobileView: u,
                    hideArrow: y = !1,
                    showScrollbar: b = !1,
                    numberOfElementsCoursel: w = 0,
                    showTracker: v,
                    activeSlideHandler: C
                } = e, [k, j] = (0, n.useState)(a), I = {
                    infinite: !1,
                    easing: "",
                    pauseOnHover: !1,
                    speed: 500,
                    autoplay: !1,
                    autoplaySpeed: 2e3,
                    arrows: !y,
                    responsive: p,
                    slidesToShow: s,
                    initialSlide: a,
                    nextArrow: g ? (0, o.jsx)(l(), {}) : (0, o.jsx)(d(), {}),
                    prevArrow: g ? (0, o.jsx)(d(), {}) : (0, o.jsx)(l(), {}),
                    rtl: g,
                    dots: !1,
                    slidesToScroll: 1,
                    afterChange: () => j(e => e + 1)
                };
                i && (I = { ...I,
                    ...i
                });
                let A = (e, t) => {
                    j(e), x && x(e, t)
                };
                return (0, o.jsxs)(c.tp, {
                    isRTL: g,
                    dir: "ltr",
                    className: f,
                    mobileView: u,
                    children: [(0, o.jsx)(r.A, {
                        ref: t,
                        beforeChange: (e, t) => {
                            j(t), C && C(t)
                        },
                        className: h,
                        ...I,
                        children: n.Children.map(m, (e, t) => {
                            if (n.isValidElement(e)) return n.cloneElement(e, {
                                id: t,
                                currentSlide: k,
                                onClickChangeSlide: A
                            })
                        })
                    }), b && (0, o.jsx)(c.pd, {
                        onChange: e => {
                            var i;
                            return i = Number(e.target.value), void t ? .current.slickGoTo(i)
                        },
                        value: k,
                        type: "range",
                        min: 1,
                        max: w
                    }), v && (0, o.jsx)(c.Xn, {
                        trackerContainerWidth: 56,
                        unSelectedColor: "var(--primary-primary-l-4)",
                        children: (0, o.jsx)(c.JD, {
                            width: (0 === k ? 1 : k / w) * 100,
                            selectedColor: "var(--primary-primary-main)"
                        })
                    })]
                })
            });
            p.Slide = function(e) {
                let {
                    slideClassName: t,
                    id: i,
                    currentSlide: r,
                    onClickChangeSlide: a,
                    children: l
                } = e, [s, d] = (0, n.useState)(!1);
                return (0, n.useEffect)(() => {
                    d(i >= 0 && r >= 0 && i === r)
                }, [i, r]), (0, o.jsx)(c.po, {
                    onClick: function() {
                        a ? .(i, "imageClick")
                    },
                    isCurrentSlide: s,
                    className: t,
                    children: l
                })
            };
            let f = p
        },
        89220: (e, t, i) => {
            i.d(t, {
                o: () => n
            });
            var o, n = ((o = {}).ROW = "row", o.COLUMN = "column", o.ROW_REVERSE = "row-reverse", o.COLUMN_REVERSE = "column-reverse", o)
        },
        93185: (e, t, i) => {
            i.d(t, {
                A: () => l
            });
            var o = i(37876),
                n = i(14232),
                r = i(12321),
                a = i(31275);
            let l = e => {
                let {
                    itemClassification: t,
                    dataLocale: i = {
                        WISHLIST_CART_TEXT: "Instead, you could wishlist this item and access it later",
                        CURRENCY_SYMBOL: "₹"
                    },
                    itemImg: l,
                    setShowDeleteModal: s,
                    onDeleteClick: d,
                    wishlist: c,
                    cartData: p,
                    cartTotal: f,
                    deleteItemColor: h,
                    deleteItemBorderRadius: x,
                    deleteItemBorder: g,
                    deleteItemBackgroundColor: m,
                    itemMoveWishlistBackgroundColor: u,
                    itemMoveWishlistColor: y
                } = e, [b, w] = (0, n.useState)(0);
                (0, n.useEffect)(() => {
                    f && f ? .forEach(e => {
                        "Gold Membership Discount" === e.label && w(e.amount)
                    })
                }, [p]);
                let v = () => {
                        s(!1)
                    },
                    C = (0, n.useRef)(null),
                    k = (0, n.useRef)(null);
                return (0, n.useEffect)(() => {
                    let e = C.current;
                    if (!e) return;
                    let t = setTimeout(() => (0, a.o)(e), 1e3);
                    return () => clearTimeout(t)
                }, []), (0, o.jsx)(o.Fragment, {
                    children: (0, o.jsxs)(r.MD, {
                        ref: C,
                        children: [(0, o.jsx)(r.FG, {
                            onClick: () => v(),
                            tabIndex: 0,
                            role: "button",
                            "aria-label": "close",
                            ref: k,
                            "aria-modal": "true",
                            onKeyDown: e => {
                                ("Enter" === e.key || " " === e.key) && (e.preventDefault(), v())
                            },
                            children: (0, o.jsx)("img", {
                                alt: "close",
                                src: "/static.lenskart.com/media/desktop/img/DesignStudioIcons/CrossBlue.svg"
                            })
                        }), (0, o.jsxs)(r.mO, {
                            children: [(0, o.jsx)(r.ry, {
                                src: l,
                                alt: "img"
                            }), (0, o.jsxs)(r.lL, {
                                children: [(0, o.jsxs)(r.DK, {
                                    deleteItemColor: h,
                                    tabIndex: 0,
                                    role: "button",
                                    "aria-label": "remove item from cart",
                                    children: [i.REMOVE, " ", "loyalty_services" === t ? i.GOLD_MEMBERSHIP || "Gold Membership" : i.ITEM || "item", " ", i.FROM_CART_QUESTION_MARK || "from cart?"]
                                }), "loyalty_services" !== t && (0, o.jsx)(r.pU, {
                                    children: i.WISHLIST_TO_USE_LATER || "Instead, you could wishlist this item and access it later"
                                }), "loyalty_services" === t && b > 0 && (0, o.jsxs)(r.CP, {
                                    children: [i.CART_TOTAL_WILL_BE_INCREASED_BY || "Cart total will increase by", " ", i.CURRENCY_SYMBOL, " ", b, " ", i.IF_YOU_REMOVE_GOLD || "if you remove Gold"]
                                })]
                            })]
                        }), (0, o.jsxs)(r.dx, {
                            children: [(0, o.jsx)(r.dt, {
                                deleteItemBorder: g,
                                deleteItemBorderRadius: x,
                                deleteItemBackgroundColor: m,
                                deleteItemColor: h,
                                onClick: d,
                                tabIndex: 0,
                                role: "button",
                                "aria-label": "yes remove",
                                onKeyDown: e => {
                                    ("Enter" === e.key || " " === e.key) && (e.preventDefault(), d())
                                },
                                children: i.YES_REMOVE
                            }), "loyalty_services" !== t && (0, o.jsx)(r.c6, {
                                deleteItemBorder: g,
                                deleteItemBorderRadius: x,
                                itemMoveWishlistBackgroundColor: u,
                                itemMoveWishlistColor: y,
                                onClick: () => {
                                    c ? .()
                                },
                                tabIndex: 0,
                                role: "button",
                                "aria-label": "move to wishlist",
                                onKeyDown: e => {
                                    ("Enter" === e.key || " " === e.key) && (e.preventDefault(), ishlist ? .())
                                },
                                children: i.MOVE_TO_WISHLIST
                            }), "loyalty_services" === t && (0, o.jsx)(r.c6, {
                                deleteItemBorder: g,
                                deleteItemBorderRadius: x,
                                itemMoveWishlistBackgroundColor: u,
                                itemMoveWishlistColor: y,
                                onClick: () => v(),
                                children: i.KEEP_GOLD || "Keep Gold"
                            })]
                        })]
                    })
                })
            }
        },
        96841: (e, t, i) => {
            i.d(t, {
                A: () => s
            });
            var o = i(37876);
            i(14232);
            var n = i(98292);
            let r = n.Ay.section.withConfig({
                    componentId: "sc-f2426924-0"
                })(["position:fixed;top:0;left:0;z-index:102;transition:all 1.5s ease-in-out;width:100%;bottom:0;background-color:grey;.pinch-zoom-container{display:flex;min-height:100vh;max-height:100vh;align-items:center;justify-content:center;}"]),
                a = n.Ay.span.withConfig({
                    componentId: "sc-f2426924-1"
                })(["position:absolute;right:4px;top:4px;z-index:1;color:white;padding-left:10px;padding-right:10px;padding-top:5px;padding-bottom:5px;font-size:20px;"]),
                l = n.Ay.div.withConfig({
                    componentId: "sc-f2426924-2"
                })(["display:flex;align-items:center;justify-content:center;height:100vh;padding:20px;img{max-width:100%;}"]),
                s = ({
                    showUploadPrescModal: e,
                    imageFileName: t,
                    altText: i
                }) => (0, o.jsxs)(r, {
                    "data-testid": "viewUploadImage",
                    children: [(0, o.jsx)(a, {
                        onClick: e,
                        children: "✕"
                    }), (0, o.jsx)("div", {
                        children: (0, o.jsx)(l, {
                            children: (0, o.jsx)("img", {
                                alt: i,
                                src: `https://api-gateway.juno.lenskart.com/v2/utility/customer/prescriptions/download/${t}`
                            })
                        })
                    })]
                })
        },
        97411: (e, t, i) => {
            i.d(t, {
                A: () => d
            });
            var o = i(37876);
            i(14232);
            var n = i(12983),
                r = i(28927),
                a = i(98292);
            let l = a.Ay.div.withConfig({
                    componentId: "sc-2b8131e8-0"
                })(["color:", ";font-size:24px;font-family:", ";text-align:center;"], e => e ? .theme ? .defaultColors ? .primaryMain, n.Tf.defaultMedium),
                s = a.Ay.div.withConfig({
                    componentId: "sc-2b8131e8-1"
                })(["width:328px;height:56px;margin:50px auto;"]),
                d = ({
                    dataLocale: e = {
                        ERROR_404: "Your shopping cart is empty",
                        ERROR_500: "Internal Server Error",
                        CONTINUE_SHOPPING: "Continue Shopping"
                    },
                    cartErrorMessage: t = "",
                    link: i = () => console.log("")
                }) => (0, o.jsxs)("div", {
                    children: [(0, o.jsxs)(l, {
                        role: "heading",
                        "aria-level": 1,
                        children: [e[t] || e.ERROR_404, " !"]
                    }), (0, o.jsx)(s, {
                        children: (0, o.jsx)(r.default, {
                            width: "100",
                            componentSize: n.oH.small,
                            font: n.Tf.defaultBold,
                            text: e.CONTINUE_SHOPPING,
                            onClick: () => {
                                i()
                            },
                            style: {
                                borderRadius: "30px"
                            },
                            fontSize: 24,
                            id: ""
                        })
                    })]
                })
        }
    }
]);