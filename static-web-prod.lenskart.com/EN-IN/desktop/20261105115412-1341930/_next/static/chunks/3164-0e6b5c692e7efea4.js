"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [3164], {
        6609: (e, o, t) => {
            t.d(o, {
                A: () => n
            });
            var i = t(14232);
            let n = e => {
                let o = (0, i.useRef)();
                return (0, i.useEffect)(() => {
                    o.current = e
                }), void 0 !== o.current && !!o.current && o.current
            }
        },
        11807: (e, o, t) => {
            t.d(o, {
                A: () => A
            });
            var i, n, r = t(37876),
                a = t(14232),
                l = ((i = {}).right = "right", i.left = "left", i);
            let d = {
                type: ((n = {}).text = "text", n.password = "password", n.email = "email", n.number = "number", n.dir = "auto", n)
            };
            var s = t(12983),
                p = t(98292);
            let c = {
                    small: "--fs-12",
                    medium: "--fs-16",
                    large: "--fs-20",
                    extraLarge: "--fs-24"
                },
                f = p.Ay.input.withConfig({
                    componentId: "sc-d069c55-0"
                })(["font-size:14px;border:1px solid ", ";padding:", ";", ";width:100%;font-family:", ";height:", ";display:block;outline:none;color:", ";cursor:", ";border-radius:", ";&::placeholder{color:var(--placeholder);}box-shadow:", ";text-transform:", ";", ";direction:", ";user-select:initial;&::before,&::after{user-select:initial;}", ";", ";", ";", ";:focus{", "}"], e => e.error ? e.errorBorderColor ? ? "#E34934" : e.borderColor ? ? "var(--light-purple-10)", e => e.prefixText ? e.isRTL ? "12px 68px 6px 16px" : "12px 16px 2px 71px" : "12px 16px 0px 16px", e => e.storeLocator ? "border: 1px solid #99a0a9; padding: 6px 8px" : "", s.Tf.defaultRegular, e => e.storeLocator ? "41px" : "58px", e => e.inputTextColor ? e.inputTextColor : e.storeLocator ? "#333333" : "var(--text)", e => e.disabled ? "not-allowed" : "auto", e => e.borderRadius ? e.borderRadius : e.storeLocator ? "" : "8px", e => e.inputBoxShadow ? ? "0px 1px 2px rgba(16, 24, 40, 0.05)", e => e.textCapitalize ? "uppercase" : "", ({
                    hidePlaceholder: e
                }) => `${e&&"&::placeholder { opacity: 0; }"}`, e => e.isRTL ? "rtl" : "", e => e.inputBackground && `background-color: ${e.inputBackground}`, e => e.isRTL ? "direction: rtl; padding-top: 16px;" : "", e => "tel" === e.type && e.isRTL ? "text-align: end;" : "", e => e.isRTL && !e.prefixText ? "padding: 12px 16px 6px 16px" : "", e => !e.error && e.highlightOnFocus && `border: 1px solid ${e?.theme?.defaultColors?.primaryMain}`),
                u = p.Ay.label.withConfig({
                    componentId: "sc-d069c55-1"
                })(["font-size:", ";position:absolute;top:21px;", " pointer-events:none;-webkit-transition:0.2s ease all;transition:200ms cubic-bezier(0,0,0,1) 0ms;margin-bottom:", ";color:", ";left:", ";right:", "px;", ";", ";"], e => e.fontSize, ({
                    labelPosition: e,
                    prefixText: o
                }) => `${e}: ${o};`, ({
                    hidePlaceholder: e
                }) => e ? "0px" : "5px", e => e.error ? "#E34934" : e.inputTextColor ? ? "var(--text)", e => e.prefixText && !e.isRTL ? "71px" : e.isRTL ? "" : "16px", e => e.isRTL ? 16 : "", e => `font-family: ${e.styleFont}`, e => e.isRTL ? "right: 16px" : ""),
                x = p.Ay.div.withConfig({
                    componentId: "sc-d069c55-2"
                })(["position:relative;display:flex;height:max-content;flex-direction:column;flex-grow:1;width:", ";position:relative;:focus-within ", "{transform:translate(", ");margin-bottom:5px;left:", ";font-size:12px;color:#66668e;font-weight:var(--fw-regular);", ";}", " ", ""], e => e.width, u, e => (e.prefixText, "0,-1.4em"), e => e.prefixText && !e.isRTL ? "16px" : e.isRTL ? "" : "16px", e => e.isRTL ? "transform: translate(0,-1.4em)" : "", e => e.value && `${u}{
		transform: translate(${e.prefixText,"0,-1.4em"});
		font-size:12px;
		left: ${e.prefixText&&!e.isRTL?"16px":e.isRTL?"":"16px"};
		margin-bottom: 5px;
		color: #66668e;
		font-weight:var(--fw-regular);
		${e.isRTL?"transform: translate(0,-1.4em)":""};
	}`, e => e.value && `${g}{
		top: ${e.prefixText&&!e.isRTL?"23px":e.isRTL?"16px":"21px"};
	}`),
                g = p.Ay.p.withConfig({
                    componentId: "sc-d069c55-3"
                })(["margin:0;position:absolute;", ";direction:", ";font-size:16px;color:var(--dark-grey);select{font-size:16px;}"], e => e.isRTL ? "top: 23px !important; right: 16px;" : "top: 21px; left: 16px;", e => e.isRTL ? "rtl" : "ltr"),
                h = p.Ay.p.withConfig({
                    componentId: "sc-d069c55-4"
                })(["color:var(--error);margin:0;padding-top:var(--pd-5);font-size:0.8em;"]);
            p.Ay.div.withConfig({
                componentId: "sc-d069c55-5"
            })(["font-size:var(", ");font-family:", ";width:100%;"], e => c[e.styleSize], e => e.styleFont);
            let m = p.Ay.div.withConfig({
                componentId: "sc-d069c55-6"
            })(["position:absolute;right:14px;top:16px;"]);
            p.Ay.div.withConfig({
                componentId: "sc-d069c55-7"
            })(["position relative;"]);
            let y = p.Ay.span.withConfig({
                componentId: "sc-d069c55-8"
            })(["display:inline-block;transform:scaleY(1.8);padding-left:3px;overflow:hidden;"]);
            var b = t(97792),
                C = t(39947);
            let A = (0, a.forwardRef)(({
                placeholder: e,
                getInputValue: o,
                children: t,
                label: i,
                type: n = d.type.text,
                dir: p = d.type.dir,
                componentSize: c = s.oH.small,
                id: A,
                disabled: T = !1,
                hasError: w = !1,
                width: R = "50",
                readonly: v = !1,
                onValueChange: I = () => null,
                onKeyUpChange: _ = () => null,
                labelPosition: E = l.left,
                countryCodePrefix: O,
                font: j,
                labelFontSize: k = "var(--fs-14)",
                isRTL: P = !1,
                handleError: S = () => null,
                setCurrentPhoneCode: B = () => null,
                availableCountries: L,
                hidePlaceholder: N,
                hasErrorIcon: X = !1,
                errorMessage: z = "",
                initialValue: D = "",
                maxLength: F,
                isNumberOnly: $,
                isCardExpiryDatefield: M,
                storeLocator: V,
                keyPressHandler: W,
                textCapitalize: U,
                noSpecialChar: Y = !1,
                resetInput: K,
                setResetInput: G,
                showSvgArrow: H = !1,
                msiteAddressPage: Q = !1,
                highlightOnFocus: q,
                inputMode: Z,
                forceUpdate: J = !1,
                setForceUpdate: ee,
                dataCy: eo = "",
                borderRadius: et,
                inputBackground: ei,
                borderColor: en,
                errorBorderColor: er,
                inputBoxShadow: ea,
                inputTextColor: el
            }, ed) => {
                let [es, ep] = a.useState(D), ec = e => {
                    _(e)
                };
                return (0, a.useEffect)(() => {
                    J && (ee ? .(!1), ep(D))
                }, [D, J]), (0, a.useEffect)(() => {
                    K && (ep(""), G && G(!1))
                }, [K]), (0, r.jsxs)(x, {
                    isRTL: P,
                    id: A,
                    width: R,
                    styleSize: c,
                    styleFont: j,
                    value: es,
                    prefixText: !!O,
                    children: [(0, r.jsx)(g, {
                        isRTL: P,
                        children: L ? (0, r.jsxs)(C.g6, {
                            top: "0",
                            children: [" ", (0, r.jsx)(b.A, {
                                msiteAddressPage: Q,
                                showSvgArrow: H,
                                width: "52px",
                                availableCountries: L,
                                currentPhoneCode: O,
                                onChange: e => B(e)
                            })]
                        }) : (0, r.jsxs)(r.Fragment, {
                            children: [O, " ", P && O && (0, r.jsx)(y, {
                                children: " | "
                            })]
                        })
                    }), X && w && (0, r.jsx)(m, {
                        children: (0, r.jsx)("img", {
                            src: "/static.lenskart.com/media/desktop/img/DesignStudioIcons/InfoIconRed.svg",
                            alt: "error info",
                            title: "error info"
                        })
                    }), (0, r.jsx)(f, {
                        hidePlaceholder: N,
                        ref: ed,
                        prefixText: !!O,
                        error: w,
                        type: n,
                        dir: p,
                        onChange: function(e) {
                            let t = /^[A-Za-z\d ]+$/g;
                            if (!F || !(e.target.value.length > F) || F && es.length > F) {
                                if ($) {
                                    ep(e.target.value.replace(/[^\d.]/g, "").replace(/(\..*)\./g, "$1")), o(e.target.value.replace(/[^\d.]/g, "").replace(/(\..*)\./g, "$1"));
                                    return
                                }
                                if (M) {
                                    if (3 === e.target.value.length && "/" !== e.target.value[e.target.value.length - 1]) {
                                        ep(e.target.value.slice(0, 2) + "/" + e.target.value.slice(2)), o(e.target.value.slice(0, 2) + "/" + e.target.value.slice(2));
                                        return
                                    }
                                    ep(e.target.value.replace(/[^\d\\/]/g, "").replace(/(\..*)\./g, "$1")), o(e.target.value.replace(/[^\d\\/]/g, "").replace(/(\..*)\./g, "$1"));
                                    return
                                }
                                if (Y && (t.test(e.target.value) || !e.target.value)) {
                                    ep(e.target.value), o(e.target.value);
                                    return
                                }(!Y || t.test(e.target.value)) && (ep(e.target.value), o(e.target.value))
                            }
                        },
                        onKeyUp: () => ec,
                        onBlur: e => {
                            ep(e.target.value), I(e), S(e)
                        },
                        placeholder: e,
                        disabled: T,
                        readOnly: v,
                        value: es,
                        storeLocator: V,
                        onKeyDown: W,
                        textCapitalize: U,
                        isRTL: P,
                        highlightOnFocus: q,
                        ...Z && {
                            inputMode: Z
                        },
                        "data-cy": eo,
                        borderRadius: et,
                        inputBackground: ei,
                        borderColor: en,
                        errorBorderColor: er,
                        inputBoxShadow: ea,
                        inputTextColor: el
                    }), (0, r.jsx)(u, {
                        hidePlaceholder: N,
                        prefixText: !!O,
                        labelPosition: P ? l.right : E,
                        fontSize: k,
                        error: w,
                        isRTL: P,
                        styleFont: j,
                        inputTextColor: el,
                        children: i && !e && i
                    }), t || null, z && (0, r.jsx)(h, {
                        children: z
                    })]
                })
            })
        },
        25533: (e, o, t) => {
            t.d(o, {
                A: () => d
            });
            var i = t(14232);
            let n = 0,
                r = null,
                a = "",
                l = "",
                d = e => {
                    (0, i.useEffect)(() => {
                        if (e && "u" > typeof document) return ((e = document) => {
                            0 === n && (r = e, a = e.body.style.overflow, l = e.documentElement.style.overflow), n += 1, e.body.style.overflow = "hidden", e.documentElement.style.overflow = "hidden";
                            let o = !1;
                            return () => {
                                !o && (o = !0, 0 === (n = Math.max(0, n - 1)) && r && (r.body.style.overflow = a, r.documentElement.style.overflow = l, r = null))
                            }
                        })(document)
                    }, [e])
                }
        },
        31275: (e, o, t) => {
            t.d(o, {
                o: () => i
            });

            function i(e) {
                let o = e.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'),
                    t = o[0],
                    i = o[o.length - 1];
                t && t.focus();
                let n = e => {
                    "Tab" !== e.key || 0 !== o.length && (e.shiftKey && document.activeElement === t ? (e.preventDefault(), i.focus()) : e.shiftKey || document.activeElement !== i || (e.preventDefault(), t.focus()))
                };
                return document.addEventListener("keydown", n), () => {
                    document.removeEventListener("keydown", n)
                }
            }
        },
        44924: (e, o, t) => {
            t.d(o, {
                A: () => r
            });
            var i = t(37876),
                n = t(14232);
            let r = (0, n.memo)(({
                children: e,
                onVisible: o,
                onHidden: t,
                root: r,
                rootMargin: a = "0px 0px 0px 0px",
                threshold: l = 1,
                once: d = !1,
                customStyles: s
            }) => {
                let p = (0, n.useRef)(null),
                    c = (0, n.useRef)(!1);
                return (0, n.useEffect)(() => {
                    let e = {
                        rootMargin: a,
                        threshold: l
                    };
                    r && (e.root = r);
                    let i = new IntersectionObserver(e => {
                        e ? .forEach(e => {
                            if (e ? .isIntersecting) {
                                if (!d) {
                                    o && o();
                                    return
                                }!c.current && (c.current = !0, o && o())
                            } else t && t()
                        })
                    }, e);
                    return p.current && i.observe(p.current), () => {
                        p.current && i.unobserve(p ? .current)
                    }
                }, [o, t, a, l, r, d, c]), (0, i.jsx)("div", {
                    ref: p,
                    id: "IOElement",
                    style: s,
                    children: e
                })
            })
        },
        75905: (e, o, t) => {
            t.d(o, {
                ie: () => i,
                oG: () => n
            });
            let i = {
                ASPECT_RATIO_NORMAL: "NORMAL",
                ASPECT_RATIO_PORTRAIT: "PORTRAIT",
                ASPECT_RATIO_PORTRAIT_1X2: "PORTRAIT_1X2",
                ASPECT_RATIO_PORTRAIT_4X7: "PORTRAIT_4X7",
                ASPECT_RATIO_SQUARE: "SQUARE",
                ASPECT_RATIO_WIDE: "WIDE",
                ASPECT_RATIO_EXTRA_WIDE: "EXTRA_WIDE",
                ASPECT_RATIO_WIDE_3X1: "WIDE_3X1",
                ASPECT_RATIO_BANNER_4X3: "BANNER_4X3",
                ASPECT_RATIO_PORTRAIT_2X3: "PORTRAIT_2X3",
                ASPECT_RATIO_BANNER_13X9: "BANNER_13X9",
                ASPECT_RATIO_PORTRAIT_3X4: "PORTRAIT_3X4",
                ASPECT_RATIO_PORTRAIT_5X6: "PORTRAIT_5X6",
                ASPECT_RATIO_PORTRAIT_13X9: "PORTRAIT_13X9",
                ASPECT_RATIO_EXTRA_WIDE_11: "EXTRA_WIDE_11",
                ASPECT_RATIO_WIDE_8X1: "WIDE_8X1",
                ASPECT_RATIO_PORTRAIT_3X2: "PORTRAIT_3X2",
                ASPECT_RATIO_WIDE_5X1: "BANNER_5X1",
                ASPECT_RATIO_WIDE_6X1: "BANNER_6X1",
                ASPECT_RATIO_WIDE_9X1: "BANNER_9X1",
                ASPECT_RATIO_WIDE_10X1: "BANNER_10X1",
                ASPECT_RATIO_BANNER_2X1: "BANNER_2X1",
                ASPECT_RATIO_BANNER_3X2: "BANNER_3X2",
                ASPECT_RATIO_BANNER_9X5: "BANNER_9X5"
            };

            function n(e) {
                switch (e) {
                    case i.ASPECT_RATIO_NORMAL:
                        return 1.667;
                    case i.ASPECT_RATIO_PORTRAIT:
                        return .8;
                    case i.ASPECT_RATIO_PORTRAIT_3X2:
                    case i.ASPECT_RATIO_BANNER_3X2:
                        return 1.5;
                    case i.ASPECT_RATIO_SQUARE:
                        return 1;
                    case i.ASPECT_RATIO_WIDE:
                        return 2;
                    case i.ASPECT_RATIO_EXTRA_WIDE:
                        return 4;
                    case i.ASPECT_RATIO_WIDE_3X1:
                        return 3;
                    case i.ASPECT_RATIO_BANNER_4X3:
                        return 1.333;
                    case i.ASPECT_RATIO_PORTRAIT_2X3:
                        return .667;
                    case i.ASPECT_RATIO_PORTRAIT_3X4:
                        return .75;
                    case i.ASPECT_RATIO_PORTRAIT_13X9:
                    case i.ASPECT_RATIO_BANNER_13X9:
                        return 1.444;
                    case i.ASPECT_RATIO_BANNER_2X1:
                        return 1.77;
                    case i.ASPECT_RATIO_PORTRAIT_5X6:
                        return .833;
                    case i.ASPECT_RATIO_PORTRAIT_1X2:
                        return .5;
                    case i.ASPECT_RATIO_PORTRAIT_4X7:
                        return .57;
                    case i.ASPECT_RATIO_EXTRA_WIDE_11:
                        return 11;
                    case i.ASPECT_RATIO_WIDE_5X1:
                        return 5;
                    case i.ASPECT_RATIO_WIDE_6X1:
                        return 6;
                    case i.ASPECT_RATIO_WIDE_8X1:
                        return 8;
                    case i.ASPECT_RATIO_WIDE_9X1:
                        return 9;
                    case i.ASPECT_RATIO_WIDE_10X1:
                        return 10;
                    case i.ASPECT_RATIO_BANNER_9X5:
                        return 1.8;
                    default:
                        return 1.667
                }
            }
        },
        84016: (e, o, t) => {
            t.d(o, {
                A: () => M
            });
            var i = t(37876),
                n = t(14232),
                r = t(95259),
                a = t(37290),
                l = t(12983),
                d = t(99619),
                s = t(11807),
                p = t(6609),
                c = t(35708),
                f = t.n(c),
                u = t(98292);
            let x = u.Ay.div.withConfig({
                    componentId: "sc-3f9b4880-0"
                })(["display:flex;flex-direction:column;background:var(--white);", ";", ";box-shadow:", ";border-radius:", ";"], e => e.couponBorderDisable && `border: 1px solid ${e?.theme?.defaultColors?.secondaryMain}`, e => !e.couponBorderDisable && `border-color: ${e.borderColor}` || "var(--purple-haze)", e => e.couponBoxShadow ? e.couponBoxShadow : "0px 0px 12px rgba(0, 0, 66, 0.06)", e => e.couponBorderRadius ? e.couponBorderRadius : "var(--border-radius-xs)"),
                g = u.Ay.div.withConfig({
                    componentId: "sc-3f9b4880-1"
                })(["display:flex;flex-direction:column;background-color:", ";padding:", ";border-radius:var(--border-radius-xs) var(--border-radius-xs) 0 0;gap:10px;"], e => e.backgroundColor || "", e => e.couponTopSectionPadding ? ? "24px 24px 12px 24px"),
                h = u.Ay.div.withConfig({
                    componentId: "sc-3f9b4880-2"
                })(["display:flex;flex-direction:column;gap:10px;padding:", ";"], e => e.couponBottomPadding ? e.couponBottomPadding : "12px 24px 24px 24px"),
                m = u.Ay.div.withConfig({
                    componentId: "sc-3f9b4880-3"
                })(["display:flex;flex-direction:row;align-items:center;justify-content:space-between;"]),
                y = u.Ay.div.withConfig({
                    componentId: "sc-3f9b4880-4"
                })(["display:flex;flex-direction:row;gap:5px;"]),
                b = u.Ay.div.withConfig({
                    componentId: "sc-3f9b4880-5"
                })(["display:flex;flex-direction:row;gap:5px;font-family:var(--font-default-bold);font-style:normal;font-weight:700;font-size:12px;line-height:16px;text-align:right;text-decoration-line:underline;color:", ";pointer-events:", ";cursor:", ";"], e => e ? .theme ? .defaultColors ? .primaryMain, e => e.disable ? "none" : "auto", e => e.disable ? "auto" : "pointer"),
                C = u.Ay.div.withConfig({
                    componentId: "sc-3f9b4880-6"
                })(["display:flex;flex-direction:row;gap:5px;color:#16804c;font-family:", ";font-size:16px;font-style:normal;font-weight:700;line-height:24px;text-align:right;pointer-events:", ";cursor:", ";"], e => e ? .theme ? .defaultFonts ? .defaultFont, e => e.disable ? "none" : "auto", e => e.disable ? "auto" : "pointer"),
                A = u.Ay.div.withConfig({
                    componentId: "sc-3f9b4880-7"
                })(["padding:4px;width:42px;height:32px !important;background-position:center;background-image:", ";background-repeat:no-repeat;background-size:contain;border:1px solid var(--light-purple-10);border-radius:var(--border-radius-xxxs);"], e => e.brandImage ? `url(${e.brandImage})` : null),
                T = u.Ay.div.withConfig({
                    componentId: "sc-3f9b4880-8"
                })(["font-family:var(--font-default-bold);font-style:normal;font-weight:700;font-size:14px;line-height:20px;color:", ";"], e => e ? .theme ? .defaultColors ? .primaryMain),
                w = u.Ay.div.withConfig({
                    componentId: "sc-3f9b4880-9"
                })(["font-family:var(--font-default-light);font-style:normal;font-weight:500;font-size:12px;line-height:16px;color:", ";"], e => e.descriptionTextColor ? ? "#474786"),
                R = u.Ay.div.withConfig({
                    componentId: "sc-3f9b4880-10"
                })(["font-family:var(--font-default-light);font-style:normal;font-weight:500;font-size:12px;line-height:16px;color:", ";"], e => e.subDescriptionColorCode || e ? .theme ? .defaultColors ? .redd2),
                v = u.Ay.div.withConfig({
                    componentId: "sc-3f9b4880-11"
                })(["font-family:var(--font-default-bold);font-style:normal;font-weight:700;letter-spacing:-0.02em;font-size:12px;line-height:16px;text-decoration-line:underline;color:", ";"], e => e.descriptionTextColor ? ? e ? .theme ? .defaultColors ? .primaryMain),
                I = u.Ay.div.withConfig({
                    componentId: "sc-3f9b4880-12"
                })(["border:1px dashed #d9d9d9;background:#f5f5f5;padding:7px 10px;color:#111506;font-family:", ";font-size:14px;font-style:normal;font-weight:700;line-height:14px;text-transform:capitalize;"], e => e ? .theme ? .defaultFonts ? .defaultFont),
                _ = ({
                    showAppliedText: e = !0,
                    offer: o,
                    onClick: t,
                    appliedCoupon: r,
                    dataLocale: a,
                    onRemove: l = () => null,
                    mobileView: d,
                    couponBorderRadius: s,
                    couponBoxShadow: p,
                    couponBorderDisable: c = !1,
                    couponTopSectionPadding: u,
                    couponBottomPadding: _,
                    couponStyleCode: E = !1,
                    applyColor: O = !1,
                    descriptionTextColor: j
                }) => {
                    let {
                        brandImage: k,
                        backgroundColor: P,
                        borderColor: S,
                        canApply: B,
                        code: L,
                        description: N,
                        heading: X,
                        subDescription: z,
                        subDescriptionColorCode: D,
                        termsAndConditions: F
                    } = o, [$, M] = (0, n.useState)(!1), V = () => {
                        M(!$)
                    };
                    return (0, i.jsxs)(x, {
                        borderColor: S,
                        "data-cy": d ? "coupon-wrapper-mobilesite" : "coupon-wrapper-desktop",
                        couponBorderRadius: s,
                        couponBoxShadow: p,
                        couponBorderDisable: c,
                        children: [(0, i.jsxs)(g, {
                            couponTopSectionPadding: u,
                            backgroundColor: P,
                            children: [(0, i.jsxs)(m, {
                                children: [(0, i.jsxs)(y, {
                                    children: [k && (0, i.jsx)("div", {
                                        children: (0, i.jsx)(A, {
                                            brandImage: k
                                        })
                                    }), E ? (0, i.jsx)(I, {
                                        children: L
                                    }) : (0, i.jsx)("div", {
                                        children: L
                                    })]
                                }), B && r !== L && (0, i.jsx)(i.Fragment, {
                                    children: O ? (0, i.jsxs)(C, {
                                        onClick: t,
                                        children: [a ? .APPLY_COUPON || "Apply Coupon", " "]
                                    }) : (0, i.jsx)(b, {
                                        onClick: t,
                                        children: a ? .APPLY_COUPON || "Apply Coupon"
                                    })
                                }), B && r === L && (0, i.jsx)(i.Fragment, {
                                    children: e ? (0, i.jsxs)(b, {
                                        disable: !0,
                                        children: [(0, i.jsx)(f(), {
                                            fill: "var(--primary-primary-main)"
                                        }), (0, i.jsx)("div", {
                                            children: a ? .APPLIED || "Applied"
                                        })]
                                    }) : (0, i.jsx)(b, {
                                        onClick: l,
                                        children: (0, i.jsx)("div", {
                                            children: a ? .REMOVE || "Remove"
                                        })
                                    })
                                })]
                            }), (0, i.jsx)(m, {
                                children: (0, i.jsx)(T, {
                                    children: X
                                })
                            })]
                        }), (0, i.jsxs)(h, {
                            couponBottomPadding: _,
                            children: [z && (0, i.jsx)(R, {
                                subDescriptionColorCode: D,
                                children: z
                            }), N && (0, i.jsx)(w, {
                                descriptionTextColor: j,
                                children: N
                            }), !$ && (0, i.jsx)(v, {
                                descriptionTextColor: j,
                                onClick: V,
                                children: a ? .TERMS_AND_CONDITIONS || "Terms & Conditions"
                            }), $ && (0, i.jsx)(w, {
                                descriptionTextColor: j,
                                children: F
                            }), $ && (0, i.jsx)(v, {
                                descriptionTextColor: j,
                                onClick: V,
                                children: a ? .SEE_LESS || "See Less"
                            })]
                        })]
                    })
                },
                E = u.Ay.div.withConfig({
                    componentId: "sc-624999a-0"
                })(["font-family:", " !important;position:relative;"], e => e.font),
                O = u.Ay.div.withConfig({
                    componentId: "sc-624999a-1"
                })(["display:flex;align-items:center;", ""], e => e.justify && `justify-content: space-between;
		width: 100%;`),
                j = u.Ay.input.withConfig({
                    componentId: "sc-624999a-2"
                })(["width:100%;height:60px;", ";", ";border-radius:", ";text-transform:uppercase;border:", ";font-size:16px;font-family:", ";padding:20px;box-shadow:", ";", ";:focus{outline:none;}user-select:initial;&::before,&::after{user-select:initial;}"], e => e.isRTL ? "padding-right: 10px" : "padding-left: 10px", e => e.isRTL ? "border-left: 0 !important" : "border-right: 0 !important", e => e.borderRadius ? ? e.isRTL ? "0 12px 12px 0" : "12px 0px 0px 12px", e => e.borderColor ? ? "1px solid #cecedf;", l.Tf.defaultRegular, e => e.inputBoxShadow ? ? "0px 1px 2px rgba(16, 24, 40, 0.05)", e => e.inputBackground && `background-color: ${e.inputBackground}`),
                k = u.Ay.div.withConfig({
                    componentId: "sc-624999a-3"
                })(["font-family:", ";font-style:normal;font-weight:700;font-size:12px;line-height:20px;letter-spacing:-0.02em;text-decoration-line:underline;color:", ";position:absolute;right:", "px;left:", "px;"], l.Tf.defaultRegular, e => e ? .theme ? .defaultColors ? .primaryMain, e => e.isRTL ? "" : 20, e => e.isRTL ? 20 : ""),
                P = u.Ay.button.withConfig({
                    componentId: "sc-624999a-4"
                })(["cursor:", ";font-size:15px;font-family:var(--font-default-bold);font-weight:700;height:60px;background:white;border-radius:", ";", ";padding:20px;border:1px solid #cecedf;box-shadow:0px 1px 2px rgba(16,24,40,0.05);color:", ";"], e => e.isActive ? "pointer" : "not-allowed", e => e.isRTL ? "12px 0px 0px 12px" : "0 12px 12px 0", e => e.isRTL ? "border-right: 0 !important" : "border-left: 0 !important", e => e.isActive ? "var(--vivid-green-100)" : "var(--light-gray-25)"),
                S = u.Ay.div.withConfig({
                    componentId: "sc-624999a-5"
                })(["color:red;margin-top:5px;font-size:14px;"]),
                B = u.Ay.span.withConfig({
                    componentId: "sc-624999a-6"
                })(["font-family:", ";font-size:14px;line-height:16px;padding:10px 10px 0 10px;letter-spacing:-0.3px;color:#333333;"], l.Tf.defaultBold);
            u.Ay.div.withConfig({
                componentId: "sc-624999a-7"
            })(["gap:15px;display:flex;flex-direction:column;"]);
            let L = u.Ay.div.withConfig({
                    componentId: "sc-624999a-8"
                })(["display:flex;flex-direction:", ";align-items:center;justify-content:space-between;width:100%;gap:", ";"], e => e.isRTL ? "row-reverse" : "row", e => e.displyGap ? ? "16px"),
                N = u.Ay.div.withConfig({
                    componentId: "sc-624999a-9"
                })(["width:100%;"]),
                X = u.Ay.div.withConfig({
                    componentId: "sc-624999a-10"
                })(["display:flex;flex-direction:row;justify-content:center;align-items:center;padding:14px 20px;gap:8px;min-width:87px;font-weight:700;font-size:16px;line-height:20px;font-family:var(--font-default-bold);height:58px;border:", ";border-radius:", ";", ";color:", ";cursor:pointer;"], e => e.applyButtonBorder ? ? `1.5px solid ${e?.theme?.defaultColors?.primaryMain}`, e => e.applyButtonBorderRadius ? ? "12px", e => e.applyButtonBackground && `background-color: ${e.applyButtonBackground}`, e => e.applyButtonTextColor ? ? e ? .theme ? .defaultColors ? .primaryMain),
                z = u.Ay.input.withConfig({
                    componentId: "sc-624999a-11"
                })(["width:100%;height:60px;border-radius:", ";text-transform:uppercase;border:", ";font-size:16px;font-family:", ";padding:16px;box-shadow:", ";", ";:focus{outline:none;}user-select:initial;&::before,&::after{user-select:initial;}"], e => e.borderRadius ? ? "8px", e => e.borderColor ? ? "1px solid #a2a2b8", l.Tf.defaultRegular, e => e.inputBoxShadow ? ? "0px 1px 2px rgba(16, 24, 40, 0.05)", e => e.inputBackground && `background-color: ${e.inputBackground}`),
                D = u.Ay.div.withConfig({
                    componentId: "sc-624999a-12"
                })(["display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;margin:15px 0 10px;"]),
                F = u.Ay.div.withConfig({
                    componentId: "sc-624999a-13"
                })(["width:100%;height:0px;border:1px dashed #cecedf;"]),
                $ = u.Ay.div.withConfig({
                    componentId: "sc-624999a-14"
                })(["font-family:", ";font-style:normal;font-weight:700;font-size:16px;line-height:24px;letter-spacing:-0.02em;color:", ";min-width:fit-content;"], l.Tf.defaultBold, e => e.lineTextColorHeading ? ? "#66668e"),
                M = ({
                    appliedCoupon: e,
                    mobileView: o,
                    applyGvHandler: t,
                    applicableGvs: c,
                    sorryNoCoupon: f,
                    showSidebar: u,
                    isRTL: x,
                    setShowSidebar: g,
                    errMsg: h,
                    setErrorMsg: m,
                    textCapitalize: y,
                    hideArrowBackground: b = !1,
                    dataLocale: C,
                    newCartOfferDesign: A = !1,
                    bestOffers: T,
                    bankOffers: w,
                    showAppliedText: R = !0,
                    onRemove: v = () => null,
                    backgroundColor: I,
                    displyGap: M,
                    borderRadius: V,
                    inputBackground: W,
                    borderColor: U,
                    errorBorderColor: Y,
                    applyButtonBorder: K,
                    applyButtonBackground: G,
                    applyButtonBorderRadius: H,
                    applyButtonTextColor: Q,
                    bestOfferLine: q = !0,
                    couponBorderRadius: Z,
                    couponBoxShadow: J,
                    couponBorderDisable: ee = !1,
                    couponStyleCode: eo = !1,
                    couponTopSectionPadding: et,
                    couponBottomPadding: ei,
                    applyColor: en = !1,
                    inputBoxShadow: er,
                    inputTextColor: ea,
                    alertBorderRadius: el,
                    alertTextColor: ed,
                    boxShadow: es = !1,
                    lineTextColorHeading: ep,
                    descriptionTextColor: ec,
                    subDescriptionColorCode: ef,
                    insuranceBenefitCta: eu
                }) => {
                    let [ex, eg] = (0, n.useState)(""), [eh, em] = (0, n.useState)(!1), ey = x ? -500 : 500, eb = x ? -2e3 : 2e3, [eC, eA] = (0, n.useState)(o ? eb : ey), eT = (0, p.A)(e);
                    (0, n.useEffect)(() => {
                        "boolean" != typeof eT && eT !== e && (eg(e || ""), m(""))
                    }, [e, eT, m]), (0, n.useEffect)(() => {
                        u && em(!1), o ? (u || (eg(""), m("")), eA(u ? 0 : eb)) : eA(u ? 0 : ey)
                    }, [ey, eb, o, m, u]);
                    let ew = (0, n.useCallback)(e => {
                            let o = e.target;
                            eg(o.value), m(""), /}/g.test(o.value) && m("Please enter a valid Coupon")
                        }, [m]),
                        eR = (0, n.useCallback)(() => {
                            g(!u)
                        }, [g, u]),
                        ev = (0, n.useCallback)((e, i) => () => {
                            t(e, i), o || eR()
                        }, [t, o, eR]);
                    (0, n.useEffect)(() => {
                        eh && !eT && eg("")
                    }, [eh, eT]);
                    let eI = (0, n.useCallback)(() => {
                        ex ? .length && !h ? .length && t(ex.toUpperCase(), "apply")
                    }, [t, ex, h ? .length]);
                    return (0, i.jsxs)(r.A, {
                        height: 100,
                        overLay: u,
                        title: C ? .APPLY_COUPON || "Coupons for you",
                        id: "ApplyCoupon",
                        xPosition: eC,
                        isRTL: x,
                        onClose: eR,
                        mobileView: o,
                        backdropClick: em,
                        hideArrowBackground: b,
                        backgroundColor: I,
                        insuranceBenefitCta: eu,
                        children: [A ? (0, i.jsxs)(L, {
                            isRTL: x,
                            displyGap: M,
                            children: [(0, i.jsxs)(N, {
                                children: [!o && (0, i.jsx)(z, {
                                    name: "coupon",
                                    placeholder: C ? .ENTER_COUPON_CODE || "Enter Coupon Code",
                                    type: "text",
                                    value: ex,
                                    onChange: ew,
                                    "data-cy": "apply-coupon-input-desktop",
                                    borderRadius: V,
                                    inputBackground: W,
                                    borderColor: U,
                                    inputBoxShadow: er,
                                    "aria-label": C ? .ENTER_COUPON_CODE || "Enter Coupon Code"
                                }), o && u && (0, i.jsx)(s.A, {
                                    id: "floating-label-input",
                                    textCapitalize: y,
                                    dir: x ? "rtl" : "ltr",
                                    hasError: !1,
                                    hasErrorIcon: !0,
                                    isRTL: x,
                                    label: C ? .ENTER_COUPON_CODE || "Enter Coupon Code",
                                    width: "100%",
                                    font: l.Tf.defaultRegular,
                                    type: "text",
                                    getInputValue: eg,
                                    onValueChange: ew,
                                    dataCy: "apply-coupon-input-mobilesite",
                                    borderRadius: V,
                                    inputBackground: W,
                                    borderColor: U,
                                    errorBorderColor: Y,
                                    inputBoxShadow: er,
                                    inputTextColor: ea
                                })]
                            }), (0, i.jsx)(X, {
                                "data-cy": o ? "apply-coupon-button-mobilesite" : "apply-coupon-button-desktop",
                                applyButtonBorder: K,
                                applyButtonBorderRadius: H,
                                applyButtonBackground: G,
                                applyButtonTextColor: Q,
                                onClick: eI,
                                children: C ? .APPLY || "Apply"
                            })]
                        }) : (0, i.jsxs)(E, {
                            font: l.Tf.defaultRegular,
                            id: "manual-apply-coupon",
                            children: [(0, i.jsxs)(O, {
                                isRTL: x,
                                id: "flex",
                                children: [!o && (0, i.jsx)(j, {
                                    name: "coupon",
                                    placeholder: C ? .ENTER_COUPON_CODE || "Enter Coupon Code",
                                    type: "text",
                                    value: ex,
                                    onChange: ew,
                                    isRTL: x,
                                    "data-cy": "apply-coupon-input-desktop",
                                    borderRadius: V,
                                    inputBackground: W,
                                    borderColor: U,
                                    inputBoxShadow: er,
                                    "aria-label": C ? .ENTER_COUPON_CODE || "Enter Coupon Code"
                                }), o && u && (0, i.jsx)(s.A, {
                                    id: "floating-label-input",
                                    textCapitalize: y,
                                    dir: x ? "rtl" : "ltr",
                                    hasError: !1,
                                    hasErrorIcon: !0,
                                    isRTL: x,
                                    label: C ? .ENTER_COUPON_CODE || "Enter Coupon Code",
                                    width: "100%",
                                    font: l.Tf.defaultRegular,
                                    type: "text",
                                    getInputValue: eg,
                                    onValueChange: ew,
                                    dataCy: "apply-coupon-input-mobilesite",
                                    borderRadius: V,
                                    inputBackground: W,
                                    borderColor: U,
                                    errorBorderColor: Y,
                                    inputBoxShadow: er,
                                    inputTextColor: ea
                                }), !o && (0, i.jsx)(P, {
                                    id: "apply-button",
                                    onClick: eI,
                                    isRTL: x,
                                    isActive: ex ? .length && !h ? .length || !1,
                                    "data-cy": "apply-coupon-button-desktop",
                                    children: "Apply"
                                }), o && (0, i.jsx)(k, {
                                    id: "apply-button-new",
                                    isRTL: x,
                                    onClick: eI,
                                    "data-cy": "apply-coupon-button-mobilesite",
                                    children: C ? .APPLY || "Apply"
                                })]
                            }), h && (0, i.jsx)(S, {
                                "data-cy": "apply-coupon-error-message",
                                children: h
                            })]
                        }), !A && c && c ? .length > 0 && (0, i.jsx)(B, {
                            id: "coupon-title",
                            children: C ? .AVAILABLE_COUPONS || "AVAILABLE COUPONS"
                        }), !A && c && c ? .length > 0 ? c.map((e, t) => (0, i.jsx)(d.A, {
                            id: `Coupon-${t}`,
                            width: "100",
                            headText: e.code,
                            subText: e.heading,
                            descText: e.description,
                            termsAndCondition: e.termsAndConditions,
                            onClick: ev(e.code, "apply"),
                            font: l.Tf.defaultRegular,
                            mobileView: o,
                            brandImage: e.brandImage
                        }, e.code)) : A ? null : (0, i.jsx)(a.A, {
                            role: "button",
                            tabIndex: 0,
                            color: l.mY.golden,
                            componentSize: l.oH.large,
                            font: l.Tf.defaultRegular,
                            id: "Alert",
                            alertBorderRadius: el,
                            alertTextColor: ed,
                            boxShadow: es,
                            children: (0, i.jsx)(O, {
                                children: (0, i.jsx)("span", {
                                    children: f
                                })
                            })
                        }), h && A && (0, i.jsx)(S, {
                            "data-cy": "apply-coupon-error-message",
                            children: h
                        }), A && T ? .length === 0 && w ? .length === 0 && (0, i.jsx)(a.A, {
                            role: "button",
                            tabIndex: 0,
                            color: l.mY.golden,
                            componentSize: l.oH.large,
                            font: l.Tf.defaultRegular,
                            id: "Alert",
                            alertBorderRadius: el,
                            alertTextColor: ed,
                            boxShadow: es,
                            children: (0, i.jsx)(O, {
                                children: (0, i.jsx)("span", {
                                    children: f
                                })
                            })
                        }), A && T && T ? .length > 0 && (0, i.jsxs)(i.Fragment, {
                            children: [(0, i.jsxs)(D, {
                                children: [q && (0, i.jsx)(F, {}), (0, i.jsx)($, {
                                    lineTextColorHeading: ep,
                                    children: C ? .BEST_OFFERS_FOR_YOU || "Best offers for you"
                                }), q && (0, i.jsx)(F, {})]
                            }), T ? .map(t => (0, i.jsx)(_, {
                                offer: t,
                                onClick: ev(t.code, "apply"),
                                appliedCoupon: e,
                                dataLocale: C,
                                showAppliedText: R,
                                onRemove: v,
                                mobileView: o,
                                couponBorderRadius: Z,
                                couponBoxShadow: J,
                                couponBorderDisable: ee,
                                couponStyleCode: eo,
                                couponTopSectionPadding: et,
                                couponBottomPadding: ei,
                                applyColor: en,
                                descriptionTextColor: ec,
                                subDescriptionColorCode: ef
                            }, `offer-${t.code}`))]
                        }), A && w && w ? .length > 0 && (0, i.jsxs)(i.Fragment, {
                            children: [(0, i.jsxs)(D, {
                                children: [(0, i.jsx)(F, {}), (0, i.jsx)($, {
                                    lineTextColorHeading: ep,
                                    children: C ? .BANK_OFFERS || "Bank Offers"
                                }), (0, i.jsx)(F, {})]
                            }), w ? .map((t, n) => (0, i.jsx)(_, {
                                offer: t,
                                onClick: ev(t.code, "apply"),
                                appliedCoupon: e,
                                dataLocale: C,
                                showAppliedText: R,
                                onRemove: v,
                                mobileView: o,
                                couponBorderRadius: Z,
                                couponBoxShadow: J,
                                couponBorderDisable: ee,
                                couponStyleCode: eo,
                                couponTopSectionPadding: et,
                                couponBottomPadding: ei,
                                applyColor: en,
                                descriptionTextColor: ec,
                                subDescriptionColorCode: ef
                            }, `offer-${t.code}`))]
                        })]
                    })
                }
        },
        93735: (e, o, t) => {
            t.r(o), t.d(o, {
                ImageAspectRatio: () => h,
                default: () => m
            });
            var i = t(37876),
                n = t(14232),
                r = t(98292),
                a = t(18847),
                l = t.n(a),
                d = t(75905),
                s = t(44924),
                p = t(70303);
            let c = l()(() => t.e(75444).then(t.bind(t, 21546)), {
                    loadableGenerated: {
                        webpack: () => [21546]
                    },
                    ssr: !1
                }),
                f = r.Ay.div.withConfig({
                    componentId: "sc-9a7112a3-0"
                })(["position:relative;", " ", " ", " svg,img{", " vertical-align:top;width:100%;height:100%;", " ", "}"], e => e.disableAspectRatio ? "height: 100%;" : `aspect-ratio: ${e.aspectRatio};`, e => e.margin ? `
		margin: ${e.margin};
	` : `
		width: ${e.width?`${e.width}px`:"100%"};
	`, e => e.isFrameSizeImage && "overflow: hidden;", e => e.isFrameSizeImage ? "object-fit: cover; object-position: center;" : null, e => e.isRooftop && "object-fit: cover; object-position: bottom;", e => e.customStyle ? e.customStyle : ""),
                u = r.Ay.div.withConfig({
                    componentId: "sc-9a7112a3-1"
                })(["will-change:opacity;z-index:100;width:100%;height:100%;position:absolute;top:0;left:0;opacity:", ";transition:opacity 0.2s cubic-bezier(0.3,0.2,0.2,0.8);img{vertical-align:top;width:100%;height:100%;}"], ({
                    imageLoaded: e
                }) => +!e),
                x = (0, r.i7)(["0%{transform:translateX(-100%);}100%{transform:translateX(100%);}"]),
                g = r.Ay.div.withConfig({
                    componentId: "sc-9a7112a3-2"
                })(['width:100%;height:100%;background:#e9e9e9;position:relative;overflow:hidden;&::before{content:"";position:absolute;top:0;left:0;height:100%;width:100%;background-image:linear-gradient(to right,#e9e9e9 0%,#fff 20%,#f2f2f2 40%,#e9e9e9 100%);transform:translateX(-100%);animation:', " 1s linear infinite;will-change:transform;}"], x);

            function h({
                src: e,
                lottieUrl: o,
                alt: t,
                width: r,
                clickHandler: a,
                aspectRatio: l = d.ie.ASPECT_RATIO_NORMAL,
                margin: x,
                className: m,
                promoId: y,
                promoName: b,
                creativeName: C,
                shouldFireForGa: A,
                customStyle: T,
                customAspectRatio: w,
                isLazyLoadImage: R = !0,
                eager: v,
                isRooftop: I,
                dataCy: _,
                isFrameSizeImage: E,
                disableAspectRatio: O,
                imageLoadedStory: j,
                onImageError: k,
                forceLoadingState: P,
                suppressTitle: S = !1
            }) {
                let B = (0, d.oG)(l),
                    [L, N] = (0, n.useState)(!1),
                    [X, z] = (0, n.useState)(!1),
                    [D, F] = (0, n.useState)(!0),
                    $ = (0, n.useRef)(),
                    M = (0, n.useCallback)(() => {
                        P || N(!0), "function" == typeof j && j()
                    }, [P, j]),
                    V = (0, n.useCallback)(() => {
                        z(!0)
                    }, []),
                    W = (0, n.useCallback)(e => {
                        "frame" === e && M()
                    }, [M]);
                (0, n.useEffect)(() => {
                    v && V(), $.current ? .complete && M()
                }, [v, M, V]), (0, n.useEffect)(() => {
                    !P && $.current ? .complete && M()
                }, [P, M]);
                let U = (0, n.useCallback)(() => {
                    F(!1)
                }, []);
                return (0, i.jsxs)(f, {
                    customStyle: T,
                    width: r,
                    aspectRatio: w ? ? B,
                    onClick: a,
                    margin: x,
                    className: m,
                    isRooftop: I,
                    isFrameSizeImage: E,
                    "data-clarity": A ? "clarity-unvisited" : void 0,
                    "data-promoid": y,
                    "data-promoname": b,
                    "data-creativename": C,
                    disableAspectRatio: O,
                    "data-cy": "image-aspect-ratio-container",
                    role: "presentation",
                    tabIndex: 0,
                    onKeyDown: e => {
                        ("Enter" === e.key || " " === e.key) && a ? .()
                    },
                    children: [X || !R ? o ? (0, i.jsx)(c, {
                        src: o,
                        handleEventPlayer: W
                    }) : (0, i.jsx)("img", {
                        title: S ? void 0 : t,
                        src: e,
                        alt: t ? ? "lenskart",
                        loading: "eager",
                        decoding: "async",
                        style: (0, p.Xc)({
                            zIndex: "52"
                        }),
                        width: w ? ? B,
                        height: 1,
                        onLoad: M,
                        onError: k || void 0,
                        "data-cy": _,
                        ref: $,
                        fetchpriority: v ? "high" : "auto"
                    }) : (0, i.jsx)(s.A, {
                        rootMargin: "50px",
                        onVisible: V,
                        threshold: 1
                    }), D && (0, i.jsx)(u, {
                        imageLoaded: L,
                        onTransitionEnd: U,
                        children: (0, i.jsx)(g, {
                            title: t
                        })
                    })]
                })
            }
            let m = n.memo(h)
        },
        95259: (e, o, t) => {
            t.d(o, {
                A: () => C
            });
            var i = t(37876),
                n = t(14232),
                r = t(11564),
                a = t.n(r),
                l = t(54112),
                d = t.n(l),
                s = t(31275),
                p = t(98292);
            t(70151);
            var c = t(12983);
            let f = p.Ay.div.withConfig({
                    componentId: "sc-dd661f-0"
                })(["position:", ";display:", ";overflow:", ";width:", ";height:", ";top:", ";left:", ";right:", ";bottom:", ";background-color:", ";z-index:", ";cursor:", ";transform:translateX(", ");"], e => e.isOverLay ? "fixed" : null, e => e.isOverLay ? "block" : null, e => e.isOverLay ? "auto" : null, e => e.isOverLay ? "100%" : null, e => e.isOverLay ? "100%" : null, e => e.isOverLay ? 0 : null, e => e.isOverLay ? 0 : null, e => e.isOverLay ? 0 : null, e => e.isOverLay ? 0 : null, e => e.isOverLay ? e.backDrop ? e.backDrop : "rgba(0, 0, 0, 0.5)" : null, e => e.isOverLay ? 999 : null, e => e.isOverLay ? "pointer" : null, e => e.xPosition ? e.xPosition : ""),
                u = p.Ay.div.withConfig({
                    componentId: "sc-dd661f-1"
                })(["display:flex;flex-direction:column;border-right:0px;border-radius:0;background-color:", ";transition:0.5s ease;position:fixed;", ";top:0;overflow:hidden;width:", ";z-index:1001;padding:0 20px;&#ApplyCoupon{padding:0 6px;z-index:99999;& .head-apply-coupon{font-size:16px;font-family:var(--font-default-bold);font-weight:700;}}"], e => e.mobileView ? e.backgroundColor ? ? e ? .theme ? .defaultColors ? .beigel2 : e.backgroundColor ? ? "#f5f5f5", e => e.isRTL ? "left: 0;" : "right: 0", e => e.mobileView ? "100% !important" : ""),
                x = p.Ay.div.withConfig({
                    componentId: "sc-dd661f-2"
                })(["padding:var(--pd-10);gap:15px;display:flex;flex-direction:column;overflow-y:scroll;::-webkit-scrollbar{width:0px;background:none;}::-webkit-scrollbar-track{width:0;background:none;}"]),
                g = p.Ay.div.withConfig({
                    componentId: "sc-dd661f-3"
                })(["display:flex;justify-content:space-between;padding:var(--pd-10);margin-top:var(--spacing-lg);margin-bottom:var(--spacing-lg);font-family:", ";font-size:var(--fs-24);align-items:center;color:", ";flex-direction:", ";"], e => e.mobileView ? c.Tf.lkSerifNormal : c.Tf.defaultRegular, e => e ? .theme ? .defaultColors ? .primaryMain, e => e.isRTL ? "row-reverse" : ""),
                h = p.Ay.span.withConfig({
                    componentId: "sc-dd661f-4"
                })(["font-size:var(--fs-12);transform:", ";cursor:pointer;"], e => e.isRTL ? "scaleX(-1)" : ""),
                m = p.Ay.div.withConfig({
                    componentId: "sc-dd661f-5"
                })(["display:flex;justify-content:space-between;align-items:center;padding-top:20px;margin-bottom:10px;margin-top:20px;"]),
                y = p.Ay.div.withConfig({
                    componentId: "sc-dd661f-6"
                })(["display:flex;flex-direction:row;justify-content:center;align-items:center;padding:6px 12px;width:44px;height:32px;background:", ";border-radius:100px;"], e => e.hideArrowBackground ? "" : "#FFFFFF"),
                b = p.Ay.div.withConfig({
                    componentId: "sc-dd661f-7"
                })(["font-family:", ";font-style:normal;font-weight:400;font-size:18px;line-height:28px;letter-spacing:-0.02em;color:", ";margin-right:auto;margin-left:20px;"], e => e ? .theme ? .defaultFonts ? .defaultFont, e => e ? .theme ? .defaultColors ? .primaryMain),
                C = ({
                    id: e,
                    height: o,
                    children: t,
                    xPosition: r,
                    overLay: l,
                    title: p,
                    isRTL: c,
                    onClose: C,
                    mobileView: A,
                    hideArrowBackground: T = !1,
                    backdropClick: w,
                    width: R,
                    backgroundColor: v,
                    backDrop: I
                }) => {
                    let _ = (0, n.useRef)(null),
                        E = (0, n.useRef)(null);
                    return (0, n.useEffect)(() => {
                        let e = _.current;
                        if (!e) return;
                        let o = setTimeout(() => (0, s.o)(e), 1e3);
                        return () => clearTimeout(o)
                    }, []), (0, i.jsxs)(i.Fragment, {
                        children: [(0, i.jsx)(f, {
                            onClick: () => {
                                C(), w && w(!0)
                            },
                            isOverLay: l,
                            xPosition: r,
                            backDrop: I
                        }), (0, i.jsxs)(u, {
                            style: {
                                transform: `translatex(${r}px)`,
                                height: `${o}vh`,
                                width: R || "496px"
                            },
                            id: e,
                            isRTL: c,
                            mobileView: A,
                            backgroundColor: v,
                            tabIndex: 0,
                            children: [!A && (0, i.jsxs)(g, {
                                className: "head-apply-coupon",
                                isRTL: !1,
                                mobileView: A,
                                "aria-label": "Apply coupon section",
                                role: "region",
                                children: [(0, i.jsx)(h, {
                                    isRTL: c,
                                    onClick: () => {
                                        C(), w && w(!0)
                                    },
                                    role: "button",
                                    tabIndex: 0,
                                    "aria-label": "Go back",
                                    title: "Go back",
                                    ref: E,
                                    onKeyDown: e => {
                                        ("Enter" === e.key || " " === e.key) && (e.preventDefault(), C(), w && w(!0))
                                    },
                                    children: (0, i.jsx)(d(), {
                                        onClick: C,
                                        "aria-hidden": "true"
                                    })
                                }), p, (0, i.jsx)(h, {
                                    onClick: () => {
                                        C(), w && w(!0)
                                    },
                                    role: "button",
                                    tabIndex: 0,
                                    "aria-label": "Close modal",
                                    title: "Close",
                                    onKeyDown: e => {
                                        ("Enter" === e.key || " " === e.key) && (e.preventDefault(), C(), w && w(!0))
                                    },
                                    children: (0, i.jsx)(a(), {
                                        "aria-hidden": "true",
                                        onClick: C
                                    })
                                })]
                            }), A && (0, i.jsxs)(m, {
                                children: [(0, i.jsx)(y, {
                                    onClick: () => {
                                        C(), w && w(!0)
                                    },
                                    hideArrowBackground: T,
                                    children: T ? (0, i.jsx)("img", {
                                        src: "/static1.lenskart.com/media/desktop/img/DesignStudioIcons/LeftArrowBlue.svg",
                                        alt: "back arrow"
                                    }) : (0, i.jsx)("svg", {
                                        width: "16",
                                        height: "12",
                                        viewBox: "0 0 16 12",
                                        fill: "none",
                                        xmlns: "http://www.w3.org/2000/svg",
                                        children: (0, i.jsx)("path", {
                                            d: "M14.6693 6H1.33594M1.33594 6L6.33594 11M1.33594 6L6.33594 1",
                                            stroke: "var(--primary-primary-main)",
                                            strokeLinecap: "square"
                                        })
                                    })
                                }), (0, i.jsx)(b, {
                                    children: p
                                })]
                            }), (0, i.jsx)(x, {
                                children: t
                            })]
                        })]
                    })
                }
        },
        99619: (e, o, t) => {
            t.d(o, {
                A: () => y
            });
            var i = t(37876),
                n = t(14232),
                r = t(12983),
                a = t(98292);
            let l = a.Ay.div.withConfig({
                    componentId: "sc-ad3f2452-0"
                })(["box-sizing:border-box;display:flex;flex-direction:column;padding:24px;gap:12px;gap:", ";background:var(--white);border:1px solid var(--purple-haze);border-radius:var(--border-radius-xs);font-family:", ";color:", ";box-shadow:0px 1px 3px rgba(16,24,40,0.1),0px 1px 2px rgba(16,24,40,0.06);"], e => e.mobileView ? "0" : "12px", e => e.styledFont, e => e ? .theme ? .defaultColors ? .primaryMain),
                d = a.Ay.div.withConfig({
                    componentId: "sc-ad3f2452-1"
                })(["display:flex;letter-spacing:-0.02em;line-height:20px;align-items:center;width:100%;font-size:", ";justify-content:space-between;font-family:", ";font-weight:", ";color:", ";"], e => e.isSubText ? "var(--fs-16)" : "var(--fs-12)", e => e.isBold ? "var(--font-default-bold)" : "var(--font-default-light)", e => e.isBold ? 700 : 500, e => e.isDescText ? "var(--dark-blue-50)" : e ? .theme ? .defaultColors ? .primaryMain),
                s = a.Ay.div.withConfig({
                    componentId: "sc-ad3f2452-2"
                })(["display:flex;flex-direction:column;align-items:start;width:100%;justify-content:var(--space-between);gap:12px;"]);
            a.Ay.div.withConfig({
                componentId: "sc-ad3f2452-3"
            })(["font-weight:var(--fw-regular);font-size:var(--fs-14);color:var(--dark-blue-75);font-family:", ";"], e => e.styleFont);
            let p = a.Ay.div.withConfig({
                    componentId: "sc-ad3f2452-4"
                })(["padding:4px;width:42px;height:32px !important;background-position:center;background-image:", ";background-repeat:no-repeat;background-size:contain;border:1px solid var(--light-purple-10);border-radius:var(--border-radius-xxxs);"], e => e.brandImage ? `url(${e.brandImage})` : null),
                c = a.Ay.span.withConfig({
                    componentId: "sc-ad3f2452-5"
                })(["font-size:var(--fs-14);font-family:var(--font-default-bold);color:var(--vivid-green-100) !important;font-weight:700;cursor:var(--pointer);"]);
            a.Ay.span.withConfig({
                componentId: "sc-ad3f2452-6"
            })(["font-size:var(--fs-14);font-family:var(--font-default-bold);font-weight:700;color:", ";text-decoration:underline;cursor:var(--pointer);"], e => e ? .theme ? .defaultColors ? .primaryMain);
            let f = a.Ay.div.withConfig({
                    componentId: "sc-ad3f2452-7"
                })(["background-image:linear-gradient(to right,#cecedf 70%,rgba(255,255,255,0) 10%);background-position:bottom;background-size:5px 2px;background-repeat:repeat-x;height:1px;margin:", ";"], e => e.mobileView ? "10px 0" : "0 0"),
                u = a.Ay.div.withConfig({
                    componentId: "sc-ad3f2452-8"
                })(["font-family:", ";font-style:normal;font-weight:700;font-size:12px;line-height:20px;letter-spacing:-0.02em;text-decoration-line:underline;color:", ";"], e => e ? .theme ? .defaultFonts ? .defaultFont, e => e ? .theme ? .defaultColors ? .primaryMain),
                x = a.Ay.div.withConfig({
                    componentId: "sc-ad3f2452-9"
                })(["font-family:", ";font-style:normal;font-weight:700;font-size:16px;line-height:24px;letter-spacing:-0.02em;color:", ";margin-right:auto;margin-left:", ";"], e => e ? .theme ? .defaultFonts ? .defaultFont, e => e ? .theme ? .defaultColors ? .primaryMain, e => e.brandImage ? "10px" : ""),
                g = a.Ay.div.withConfig({
                    componentId: "sc-ad3f2452-10"
                })(["font-weight:700;font-size:12px;line-height:20px;letter-spacing:-0.02em;color:", ";font-family:", ";"], e => e ? .theme ? .defaultColors ? .primaryMain, e => e ? .theme ? .defaultFonts ? .defaultFontBold),
                h = a.Ay.div.withConfig({
                    componentId: "sc-ad3f2452-11"
                })(["font-family:", ";font-style:normal;font-weight:400;font-size:10px;line-height:16px;letter-spacing:-0.02em;color:#737397;margin-top:5px;"], e => e ? .theme ? .defaultFonts ? .defaultFont),
                m = a.Ay.div.withConfig({
                    componentId: "sc-ad3f2452-12"
                })(["font-family:", ";font-style:normal;font-weight:700;font-size:10px;line-height:16px;letter-spacing:-0.02em;text-decoration-line:underline;color:", ";margin-top:10px;"], e => e ? .theme ? .defaultFonts ? .defaultFont, e => e ? .theme ? .defaultColors ? .primaryl1),
                y = ({
                    id: e,
                    width: o,
                    subText: t,
                    descText: a,
                    termsAndCondition: y,
                    onClick: b,
                    brandImage: C,
                    headText: A,
                    mobileView: T
                }) => {
                    let [w, R] = (0, n.useState)(!1);

                    function v() {
                        R(!w)
                    }
                    return (0, i.jsxs)("div", {
                        children: [!T && (0, i.jsxs)(l, {
                            id: e,
                            width: o,
                            styledFont: r.Tf.defaultRegular,
                            mobileView: T,
                            "data-cy": "coupon-wrapper-desktop",
                            children: [(0, i.jsxs)(s, {
                                children: [(0, i.jsxs)(d, {
                                    children: [(0, i.jsx)(d, {
                                        isBold: !0,
                                        isSubText: !0,
                                        children: t
                                    }), (0, i.jsx)(c, {
                                        onClick: b,
                                        children: "Apply"
                                    })]
                                }), (0, i.jsx)(d, {
                                    isBold: !0,
                                    isDescText: !1,
                                    children: a
                                })]
                            }), (0, i.jsx)(f, {
                                mobileView: T
                            }), (0, i.jsx)(d, {
                                isDescText: !0,
                                children: y
                            })]
                        }), T && (0, i.jsxs)(l, {
                            id: e,
                            width: o,
                            styledFont: r.Tf.defaultRegular,
                            mobileView: T,
                            "data-cy": "coupon-wrapper-mobilesite",
                            children: [(0, i.jsx)(s, {
                                children: (0, i.jsxs)(d, {
                                    children: [C && (0, i.jsx)(p, {
                                        brandImage: C
                                    }), (0, i.jsx)(x, {
                                        brandImage: C,
                                        children: A
                                    }), (0, i.jsx)(u, {
                                        onClick: b,
                                        children: "Apply"
                                    })]
                                })
                            }), (0, i.jsx)(f, {
                                mobileView: T
                            }), (0, i.jsx)(g, {
                                children: t
                            }), (0, i.jsx)(h, {
                                children: a
                            }), !w && (0, i.jsx)(m, {
                                onClick: v,
                                children: "Terms & Conditions"
                            }), w && (0, i.jsx)(h, {
                                children: y
                            }), w && (0, i.jsx)(m, {
                                onClick: v,
                                children: "See less"
                            })]
                        })]
                    })
                }
        }
    }
]);