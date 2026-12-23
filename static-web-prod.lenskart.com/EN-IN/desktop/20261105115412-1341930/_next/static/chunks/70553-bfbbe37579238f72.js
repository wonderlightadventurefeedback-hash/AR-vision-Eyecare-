"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [70553], {
        7849: (e, i, t) => {
            t.d(i, {
                z: () => p
            });
            var o = t(37876),
                n = t(14232),
                r = t(98292),
                a = t(12983);
            let s = r.Ay.div.withConfig({
                    componentId: "sc-a52c4f94-0"
                })(["display:inline-block;", ";height:16px;width:16px;border-radius:4px;border:1px solid ", ";background:", ";cursor:pointer;position:relative;overflow:hidden;&#whatsapp-updates{height:18px;width:18px;}"], e => e.isRTL ? "margin-left: 8px" : "margin-right: 8px", e => e.checkBoxBorderColor ? ? e ? .theme ? .defaultColors ? .primaryMain, e => e.checkBoxBackgroundColor ? ? "#f5f5ff"),
                d = r.Ay.span.withConfig({
                    componentId: "sc-a52c4f94-1"
                })(["display:inline-block;font-family:", ";font-style:normal;font-weight:400;font-size:14px;letter-spacing:-0.02em;color:var(--text);margin-bottom:20px;margin-top:10px;margin-top:", ";display:flex;@media screen and (max-width:767px){margin-top:0px;}@media screen and (min-width:768px) and (max-width:1439px){margin-bottom:10px;margin-top:5px;}@media screen and (max-width:1300px) and (max-height:900px) and (orientation:landscape){margin-top:0px;}align-items:center;label{font-size:", ";}"], a.Tf.defaultRegular, e => e.isCheckout ? "0" : "10px", e => e.isMobileView ? "12px" : "14px"),
                l = r.Ay.div.withConfig({
                    componentId: "sc-a52c4f94-2"
                })(["display:block;border-width:0 1px 1px 0;border-color:", ";border-style:solid;transform:rotate(45deg);width:4px;height:9px;position:absolute;top:2px;left:5px;"], e => e.checkBoxBorderColor ? ? e ? .theme ? .defaultColors ? .primaryMain),
                p = ({
                    setGetsAppUpdate: e,
                    children: i,
                    isRTL: t = !1,
                    isMobileView: r = !1,
                    isCheckout: a = !1,
                    isPreChecked: p = !1,
                    selected: x,
                    checkBoxBorderColor: c,
                    checkBoxBackgroundColor: h
                }) => {
                    let [g, u] = n.useState(!!p), m = () => {
                        u(e => !e), "function" == typeof e && e()
                    };
                    return (0, n.useEffect)(() => {
                        x && u(x)
                    }, [x]), (0, o.jsxs)(d, {
                        isMobileView: r,
                        isCheckout: a,
                        children: [(0, o.jsx)(s, {
                            tabIndex: 0,
                            onKeyUp: e => {
                                "Enter" === e.key && m()
                            },
                            id: "whatsapp-updates",
                            onClick: m,
                            isRTL: t,
                            checkBoxBorderColor: c,
                            checkBoxBackgroundColor: h,
                            children: g && (0, o.jsx)(l, {
                                checkBoxBorderColor: c
                            })
                        }), (0, o.jsx)("label", {
                            children: i
                        })]
                    })
                }
        },
        14411: (e, i, t) => {
            t.d(i, {
                A: () => g
            });
            var o = t(37876),
                n = t(14232),
                r = t(11564),
                a = t.n(r),
                s = t(12983),
                d = t(28927),
                l = t(41191),
                p = t(82484),
                x = t(7283),
                c = t(69526),
                h = t(39947);
            let g = ({
                onMobileForgotPassword: e,
                apiCallback: i,
                validateEmail: t,
                hideHandler: r,
                isRTL: g = !1,
                dataLocale: u,
                isSignin: m,
                onClose: f,
                isHome: b = !1,
                msiteForgotPassword: w = !1,
                signInImgLink: C = "",
                isMobileView: y = !1,
                negativeMargin: T = !1,
                background: v,
                inputFieldBorderRadius: E,
                inputFieldBorderColor: j,
                inputFieldTextColor: k,
                signInTextColorHead: A
            }) => {
                let [S, I] = (0, n.useState)(""), [B, R] = (0, n.useState)(""), [F, M] = (0, n.useState)(!1), [L, N] = (0, n.useState)(!1);

                function _() {
                    F || i(S).then(i => {
                        i.error.isError ? (R(i.error.message), M(!0)) : (M(!1), y ? e && e() : (R(i.data), N(!0), b || r(!0)))
                    }).catch(e => {
                        R(e.message), M(!0)
                    })
                }
                return (0, n.useEffect)(() => {
                    if (S) {
                        let e = t(S, u, !0, !0);
                        e ? M(!0) : M(!1), R(e)
                    }
                }, [S]), (0, n.useEffect)(() => {
                    "" === S && M(!0)
                }, []), (0, o.jsx)(h.SP, {
                    negativeMargin: T,
                    "data-cy": y ? "signin-forgot-password-mobilesite" : "signin-forgot-password-desktop",
                    children: (0, o.jsxs)(h.o6, {
                        isSignin: m,
                        msiteForgotPassword: w,
                        children: [w && (0, o.jsx)(h._V, {
                            isMobilView: y,
                            src: C,
                            alt: "signin image"
                        }), (0, o.jsx)(h.qC, {
                            children: (0, o.jsxs)(h.Wr, {
                                children: [(0, o.jsxs)(h.Xo, {
                                    children: [(0, o.jsx)(x.A, {
                                        arrowAction: r,
                                        signInText: u ? .RESET_YOUR_PASSWORD,
                                        isRTL: g,
                                        signInTextColorHead: A
                                    }), b && (0, o.jsx)(h.wQ, {
                                        isRTL: g,
                                        onClick: f,
                                        children: (0, o.jsx)(a(), {})
                                    })]
                                }), (0, o.jsx)(h.LD, {
                                    signInTextColorHead: A,
                                    children: u ? .RECEIVE_A_LINK_TO_RESET_PASSWORD
                                }), (0, o.jsx)(p.y, {
                                    isFullWidth: !0,
                                    isError: F,
                                    subText: B,
                                    isForgotPassword: !0,
                                    inputFieldBorderRadius: E,
                                    inputFieldBorderColor: j,
                                    inputFieldTextColor: k,
                                    background: v,
                                    children: (0, o.jsx)(c.A_, {
                                        value: S,
                                        type: s.F1.text,
                                        onChange: e => I(e.target.value),
                                        placeholder: u ? .PLEASE_ENTER_YOUR_EMAIL_ID,
                                        onKeyUpChange: e => {
                                            "" === e.target.value || t(e.target.value, u, !0, !0) || (e.preventDefault(), 13 === e.keyCode && _())
                                        }
                                    })
                                }), (0, o.jsx)(d.default, {
                                    id: "remove-button",
                                    theme: s.Xe.primary,
                                    kind: l.Yc.background,
                                    showChildren: !0,
                                    font: s.Tf.defaultBold,
                                    width: "100",
                                    onClick: _,
                                    disabled: F || L,
                                    style: {
                                        height: "56px",
                                        borderRadius: "100px",
                                        fontSize: "16px"
                                    },
                                    children: u ? .SEND_PASSWROD_RESET_LINK
                                })]
                            })
                        })]
                    })
                })
            }
        },
        28172: (e, i, t) => {
            t.d(i, {
                A: () => C
            });
            var o = t(37876),
                n = t(14232),
                r = t(69568),
                a = t(12983),
                s = t(28927),
                d = t(97792),
                l = t(57485),
                p = t(82484),
                x = t(7849),
                c = t(97879),
                h = t(69526),
                g = t(39947),
                u = t(7283),
                m = t(90602),
                f = t(97892),
                b = t(97117),
                w = t(98854);
            let C = ({
                deviceType: e,
                id: i,
                dataLocale: t,
                onSignUp: C,
                font: y,
                onClose: T,
                signUpStatus: v,
                moveToSignIn: E,
                countryCode: j,
                showWhatsAppOption: k,
                setGetWhatsAppUpdate: A,
                isRTL: S,
                onClickCms: I,
                noMargin: B = !1,
                configData: R,
                phoneCodeConfigData: F,
                incCountryCodeFont: M,
                supportMultipleCountries: L,
                background: N,
                inputFieldBorderRadius: _,
                inputFieldBorderColor: P,
                inputFieldTextColor: O,
                checkBoxBorderColor: V,
                checkBoxBackgroundColor: z,
                signTextColorwhatsAppText: U,
                signUpTextColorHead: W,
                signTextColorInfoText: D,
                signSubTextColorInfoText: K,
                signTextColorEditBtn: $,
                isCompact: H = !1,
                isCheckout: Y = !1,
                signTextTopLabelColorEditBtn: G,
                loaderImageLink: X,
                resetSignInStatus: Z,
                isCaptchaRequired: J,
                isCaptchaVerified: q,
                OtpTime: Q = 30,
                guestCheckout: ee,
                isHome: ei = !1,
                setRecaptchaInDom: et,
                resetCaptcha: eo,
                closeIconShow: en
            }) => {
                let [er, ea] = (0, n.useState)(!1), [es, ed] = (0, n.useState)(j), {
                    SHOW_TERMS_AND_CONDITIONS_DESKTOP_SIGN_UP: el = !1,
                    TERMS_CONDITION_URL_DESKTOP: ep = "/terms-conditions"
                } = R || {}, [ex, ec] = (0, n.useState)(!1), [eh, eg] = (0, n.useState)(!1), [eu, em] = (0, n.useState)(""), [ef, eb] = (0, n.useState)(null), [ew, eC] = (0, n.useState)(!1), [ey, eT] = (0, n.useState)(!1), [ev, eE] = (0, n.useState)(Q), [ej, ek] = (0, n.useState)(!1), [eA, eS] = (0, n.useState)(!1), eI = (0, n.useRef)(), eB = (0, w.d4)(e => e.pageInfo), [eR, eF] = n.useState({
                    firstName: "",
                    lastName: "",
                    mobile: "",
                    emailAddress: "",
                    password: "",
                    referralCode: ""
                }), [eM, eL] = n.useState({
                    firstName: "",
                    lastName: "",
                    mobile: "",
                    emailAddress: "",
                    password: "",
                    referralCode: ""
                }), eN = e => {
                    e.preventDefault();
                    let {
                        firstName: i,
                        lastName: t,
                        mobile: o,
                        emailAddress: n,
                        password: r,
                        referralCode: a
                    } = eR;
                    C(n, i, t, Number(o).toString(), r, es, a)
                };

                function e_(e, i) {
                    let o = { ...eM
                        },
                        n = !1;
                    if (eR.firstName ? o.firstName = "" : (o.firstName = "First Name is required", n = !0), eR.lastName) {
                        let e = (0, r.F1)(eR.lastName, t);
                        o.lastName = e, e && (n = !0)
                    } else o.lastName = "";
                    eR.mobile ? o.mobile = "" : (o.mobile = "Mobile number is required", n = !0), eR.emailAddress ? (0, r.DT)(eR.emailAddress) ? (o.emailAddress = (0, r.DT)(eR.emailAddress), n = !0) : o.emailAddress = "" : (o.emailAddress = "Email is required", n = !0), eR.password ? o.password = "" : (o.password = "Password is required", n = !0), eL(o), !n && (eh || eN(e))
                }

                function eP(e, i, ...t) {
                    let o = i(...t),
                        n = { ...eM
                        };
                    return n[e] = o, eL(n), !!o
                }
                let eO = e === a.oh.MOBILE,
                    eV = e => {
                        e.preventDefault(), 13 === e.keyCode && e_(e)
                    },
                    ez = (0, n.useCallback)(() => {
                        window.open(ep)
                    }, []);
                (0, n.useEffect)(() => {
                    v ? .showOTP && eg(v.showOTP)
                }, [v, v ? .showOTP]);
                let eU = () => {
                        "function" == typeof Z && Z(), eg(!1)
                    },
                    eW = (0, n.useCallback)(() => {
                        if (ew && ef && !q) {
                            if (J && !q) return;
                            Z && Z(), em("");
                            let {
                                firstName: e,
                                lastName: i,
                                mobile: t,
                                emailAddress: o,
                                password: n,
                                referralCode: r
                            } = eR;
                            C(o, e, i, Number(t).toString(), n, es, r, ef), eC(!1), eb(null), eT(!1)
                        }
                    }, [ef, eC, eb, eg, eT, ew, J, q]),
                    eD = () => {
                        eE(Q), clearInterval(eI.current), eI.current = setInterval(() => {
                            eE(e => 0 === e ? (clearInterval(eI.current), 0) : e - 1)
                        }, 1e3)
                    };
                (0, n.useEffect)(() => {
                    eh && eD()
                }, [eh]);
                let eK = () => {
                    if (Z && Z(), ew && ef) {
                        let {
                            firstName: e,
                            lastName: i,
                            mobile: t,
                            emailAddress: o,
                            password: n,
                            referralCode: r
                        } = eR;
                        C(o, e, i, Number(t).toString(), n, es, r, ef)
                    }
                };
                return (0, o.jsx)(c.Ay, {
                    isSignUp: !0,
                    noMargin: B,
                    isRTL: S,
                    isMobileView: eO,
                    onClose: () => {
                        eL({}), T()
                    },
                    createAccountText: t.CREATE_ACCOUNT,
                    id: i,
                    font: y,
                    signUpTextColorHead: W,
                    closeIconShow: en,
                    children: eh ? (0, o.jsxs)(o.Fragment, {
                        children: [(0, o.jsx)(u.A, {
                            isCompact: H,
                            arrowAction: eU,
                            signInText: t.SIGN_UP,
                            isRTL: S,
                            signInTextColorHead: W
                        }), (0, o.jsx)(l.A, {
                            isCompact: H,
                            isCheckout: Y,
                            onEdit: eU,
                            label: t.ENTER_ONE_TIME_PASSWORD_SENT_TO,
                            newMainText: !0,
                            textVal: `${eR.emailAddress}`,
                            countryCode: v.type === a.jW.PHONE ? j : "",
                            isRTL: S,
                            mainText: `${eR.emailAddress.toString()}`,
                            disabled: v.isLoading,
                            dataLocale: t,
                            signTextColorEditBtn: $,
                            signTextTopLabelColorEditBtn: G
                        }), v.isLoading ? (0, o.jsx)(g.FL, {
                            alt: "Loading...",
                            src: X
                        }) : (0, o.jsxs)(o.Fragment, {
                            children: [(0, o.jsx)(p.y, {
                                isRTL: S,
                                isCompact: H,
                                otpField: eO,
                                isFullWidth: !0,
                                isError: !!eu || !!v.isError,
                                subText: v.errorMessage || eu,
                                isBoundary: !1,
                                inputFieldBorderRadius: _,
                                inputFieldBorderColor: P,
                                inputFieldTextColor: O,
                                background: N,
                                children: (0, o.jsx)(m.A, {
                                    isMobileView: eO,
                                    value: ef,
                                    onChange: e => {
                                        eb("string" == typeof e ? e : e.toString()), eC(!0)
                                    },
                                    type: a.F1.number,
                                    showText: !0,
                                    autoSubmitOTP: eW,
                                    onKeyUpChange: eV,
                                    inputFieldBorderRadius: _,
                                    inputFieldBorderColor: P,
                                    inputFieldTextColor: O,
                                    background: N
                                })
                            }), (0, o.jsx)("div", {
                                children: 0 === ev ? (0, o.jsxs)(o.Fragment, {
                                    children: [(0, o.jsxs)(l.X, {
                                        disabled: 0 !== ev || !q && J,
                                        onClick: e => {
                                            eD(), eb(null), ek(!0), eN(e)
                                        },
                                        signTextColorEditBtn: $,
                                        children: [t.RESEND_OTP, " "]
                                    }), " ", !ei && ee && !ev && (0, o.jsx)(l.X, {
                                        onClick: () => ee ? .({
                                            email: "",
                                            number: eR.mobile.toString()
                                        }),
                                        signTextColorEditBtn: $,
                                        children: t.SKIP
                                    })]
                                }) : (0, o.jsxs)("span", {
                                    children: [(0, o.jsxs)("b", {
                                        children: [t.RESEND_OTP_IN, " ", `00:${ev.toString().length>1?ev:`0${ev}`}`, " ", t.SEC, " ", e === a.oh.MOBILE && !ei && ee && !ev && (0, o.jsx)(l.X, {
                                            onClick: () => ee ? .({
                                                email: "",
                                                number: eR.mobile.toString()
                                            }),
                                            signTextColorEditBtn: $,
                                            children: t.SKIP
                                        })]
                                    }), " ", ej && (0, o.jsxs)(o.Fragment, {
                                        children: [(0, o.jsx)("br", {}), " ", t.OTP_HAS_BEEN_SENT_SUCCESSFULLY, " "]
                                    }), " "]
                                })
                            }), (0, o.jsx)(c.hK, {
                                isCompact: H
                            }), J && (0, o.jsxs)(g.B2, {
                                isCompact: H,
                                isRTL: S,
                                children: [(0, o.jsx)("div", {
                                    id: "recaptcha"
                                }), (0, o.jsx)(f.A, {
                                    setRecaptchaInDom: et,
                                    setisCaptchaMounted: eS
                                })]
                            }), J && (0, o.jsx)(g.of, {
                                onClick: () => {
                                    eo()
                                },
                                children: "Verify"
                            }), (0, o.jsx)(s.default, {
                                id: "remove-button",
                                theme: a.Xe.primary,
                                kind: a.Yc.background,
                                showChildren: !0,
                                font: a.Tf.defaultBold,
                                width: "100",
                                disabled: eA || !ef || isNaN(parseInt(ef)),
                                onClick: e => e_(e, eK),
                                children: t.SIGN_UP
                            }), (0, o.jsx)(c.hK, {
                                isCompact: H
                            })]
                        })]
                    }) : (0, o.jsxs)(o.Fragment, {
                        children: [(0, o.jsx)(p.y, {
                            isMobileView: eO,
                            isFullWidth: !0,
                            isError: !!eM.firstName,
                            subText: eM.firstName,
                            inputFieldBorderRadius: _,
                            inputFieldBorderColor: P,
                            inputFieldTextColor: O,
                            background: N,
                            isRTL: S,
                            children: (0, o.jsx)(h.A_, {
                                isRTL: S,
                                value: eR.firstName,
                                type: "text",
                                name: "firstName",
                                onChange: e => eF({ ...eR,
                                    firstName: e.target.value
                                }),
                                placeholder: `${t.FIRST_NAME}*`,
                                onBlur: e => eP("firstName", r.Eo, e.target.value, t),
                                onKeyPress: e => eP("firstName", r.Eo, e.target.value),
                                onKeyUpChange: eV
                            })
                        }), (0, o.jsx)(p.y, {
                            isMobileView: eO,
                            isFullWidth: !0,
                            isError: !!eM.lastName,
                            subText: eM.lastName,
                            inputFieldBorderRadius: _,
                            inputFieldBorderColor: P,
                            inputFieldTextColor: O,
                            background: N,
                            isRTL: S,
                            children: (0, o.jsx)(h.A_, {
                                isRTL: S,
                                value: eR.lastName,
                                type: "text",
                                name: "lastName",
                                onChange: e => eF({ ...eR,
                                    lastName: e.target.value
                                }),
                                placeholder: t.LAST_NAME,
                                onBlur: e => eP("lastName", r.F1, e.target.value, t),
                                onKeyPress: e => eP("lastName", r.F1, e.target.value),
                                onKeyUpChange: eV
                            })
                        }), (0, o.jsxs)(p.y, {
                            gapZero: !eO && L,
                            forceLTR: S,
                            isMobileView: eO,
                            isFullWidth: !0,
                            isError: !!eM.mobile,
                            subText: eM.mobile,
                            inputFieldBorderRadius: _,
                            inputFieldBorderColor: P,
                            inputFieldTextColor: O,
                            background: N,
                            isRTL: S,
                            children: [R ? .SUPPORT_MULTIPLE_COUNTRIES && F && (0, o.jsx)(g.g6, {
                                top: M ? "0" : "2",
                                isRTL: eB ? .isRTL,
                                children: (0, o.jsx)(d.A, {
                                    isMobileView: eO,
                                    width: eO ? "" : "68px",
                                    showSvgArrow: !0,
                                    incCountryCodeFont: M,
                                    availableCountries: F.availableCountries,
                                    currentPhoneCode: es,
                                    onChange: e => ed(e),
                                    isRTL: S
                                })
                            }), (0, o.jsx)(h.A_, {
                                isRTL: S,
                                value: eR.mobile,
                                type: "text",
                                name: "mobile",
                                onChange: e => {
                                    eF({ ...eR,
                                        mobile: e.target.value
                                    }), eP("mobile", r.yb, e.target.value, j, null, t, !0)
                                },
                                placeholder: `${t.MOBILE}*`,
                                onBlur: e => eP("mobile", r.yb, e.target.value, j, null, t, !0),
                                onKeyUpChange: eV,
                                onKeyPress: e => {
                                    let i = e.which;
                                    !1 === e.shiftKey && (46 === i || 8 === i || 37 === i || 39 === i || i >= 48 && i <= 57) ? eP("mobile", r.yb, e.target.value, j, null, t, !0) : e.preventDefault()
                                },
                                children: !R ? .SUPPORT_MULTIPLE_COUNTRIES && j
                            })]
                        }), (0, o.jsx)(p.y, {
                            isMobileView: eO,
                            isFullWidth: !0,
                            isError: !!eM.emailAddress,
                            subText: eM.emailAddress,
                            inputFieldBorderRadius: _,
                            inputFieldBorderColor: P,
                            inputFieldTextColor: O,
                            background: N,
                            isRTL: S,
                            children: (0, o.jsx)(h.A_, {
                                isRTL: S,
                                value: eR.emailAddress,
                                type: "text",
                                name: "email",
                                onChange: e => {
                                    eF({ ...eR,
                                        emailAddress: e.target.value
                                    }), eP("emailAddress", r.DT, e.target.value, t, !1)
                                },
                                placeholder: `${t.EMAIL}*`,
                                onBlur: e => eP("emailAddress", r.DT, e.target.value, t, !1),
                                onKeyPress: e => eP("emailAddress", r.DT, e.target.value, t, !0),
                                onKeyUpChange: eV
                            })
                        }), (0, o.jsx)(p.y, {
                            isMobileView: eO,
                            isFullWidth: !0,
                            isError: !!eM.password,
                            subText: eM.password,
                            inputFieldBorderRadius: _,
                            inputFieldBorderColor: P,
                            inputFieldTextColor: O,
                            background: N,
                            isRTL: S,
                            children: (0, o.jsx)(h.A_, {
                                isRTL: S,
                                value: eR.password,
                                type: "password",
                                name: "password",
                                onChange: e => eF({ ...eR,
                                    password: e.target.value
                                }),
                                placeholder: `${t.PASSWORD}*`,
                                onBlur: e => eP("password", r.Oj, e.target.value, t),
                                onKeyPress: e => eP("password", r.Oj, e.target.value, t),
                                onKeyUpChange: eV
                            })
                        }), er && (0, o.jsx)(p.y, {
                            isMobileView: eO,
                            isFullWidth: !0,
                            inputFieldBorderRadius: _,
                            inputFieldBorderColor: P,
                            inputFieldTextColor: O,
                            background: N,
                            isRTL: S,
                            children: (0, o.jsx)(h.A_, {
                                isRTL: S,
                                value: eR.referralCode,
                                type: "text",
                                name: "referral",
                                onChange: e => eF({ ...eR,
                                    referralCode: e.target.value
                                }),
                                placeholder: t ? .REFERRAL_CODE_OPTIONAL_NEW,
                                onKeyUpChange: eV
                            })
                        }), !er && (0, o.jsxs)(b.yB, {
                            signTextColorInfoText: D,
                            children: [(0, o.jsx)(b.iv, {
                                signSubTextColorInfoText: K,
                                onClick: () => ea(!0),
                                children: t.GOT_A_REFERRAL_CODE
                            }), "( ", t.OPTIONAL, " )"]
                        }), k ? (0, o.jsx)(x.z, {
                            isRTL: S,
                            isPreChecked: !0,
                            setGetsAppUpdate: A,
                            checkBoxBorderColor: V,
                            checkBoxBackgroundColor: z,
                            children: (0, o.jsxs)(g.Zl, {
                                children: [(0, o.jsxs)(g._6, {
                                    signTextColorwhatsAppText: U,
                                    children: [t.GET_UPDATES_ON_WHATSAPP_NEW || "Get updates on Whatsapp", " "]
                                }), (0, o.jsx)("img", {
                                    width: 25,
                                    src: "/static.lenskart.com/media/desktop/img/25-July-19/whatsapp.png",
                                    alt: "Whatsapp"
                                })]
                            })
                        }) : R ? .SHOW_SUBSCRIBE_LENSKART_AND_NEWSLETTER && (0, o.jsx)(x.z, {
                            isRTL: S,
                            setGetsAppUpdate: ec,
                            checkBoxBorderColor: V,
                            checkBoxBackgroundColor: z,
                            children: t.SUBSCRIBE_TO_LENSKART_NEWSLETTER
                        }), v.isError && (0, o.jsx)(b.tD, {
                            children: v.isError ? v.errorMessage : ""
                        }), (0, o.jsxs)(b.yB, {
                            signTextColorInfoText: D,
                            children: [t.AGREE_TO_PRIVACY_POLICY_POP, " ", el && (0, o.jsxs)(o.Fragment, {
                                children: [(0, o.jsx)(b.KT, {
                                    onClick: () => {
                                        eL({}), ez()
                                    },
                                    signSubTextColorInfoText: K,
                                    tabIndex: 0,
                                    role: "button",
                                    "aria-label": "Terms of Service",
                                    onKeyDown: e => {
                                        ("Enter" === e.key || " " === e.key) && (e.preventDefault(), ez())
                                    },
                                    children: "Terms of Service"
                                }), (0, o.jsx)("span", {
                                    style: {
                                        padding: "0 2px"
                                    },
                                    children: "&"
                                })]
                            }), (0, o.jsx)(b.KT, {
                                onClick: () => {
                                    eL({}), I()
                                },
                                signSubTextColorInfoText: K,
                                tabIndex: 0,
                                role: "button",
                                "aria-label": "Privacy Policy",
                                onKeyDown: e => {
                                    ("Enter" === e.key || " " === e.key) && (e.preventDefault(), I())
                                },
                                children: t.PRIVACY_POLICY
                            })]
                        }), (0, o.jsx)(b.eM, {
                            children: (0, o.jsx)(s.default, {
                                id: "remove-button",
                                theme: a.Xe.primary,
                                kind: a.Yc.background,
                                showChildren: !0,
                                font: a.Tf.defaultBold,
                                width: "100",
                                disabled: !!(eM.firstName || eM.lastName || eM.mobile || eM.emailAddress || eM.password || "" === eR.firstName || "" === eR.emailAddress || "" === eR.mobile || "" === eR.password),
                                onClick: e_,
                                tabIndex: 0,
                                role: "button",
                                "aria-label": "Create Account",
                                children: t.CREATE_ACCOUNT
                            })
                        }), !eO && (0, o.jsx)(b.Y0, {
                            children: (0, o.jsxs)(b.yB, {
                                signTextColorInfoText: D,
                                children: [t.HAVE_AN_ACCOUNT_NEW, " ", (0, o.jsx)(l.X, {
                                    onClick: E,
                                    padding: "0px 4px",
                                    signTextColorEditBtn: $,
                                    tabIndex: 0,
                                    role: "button",
                                    "aria-label": "Sign In",
                                    children: t.SIGN_IN
                                })]
                            })
                        }), eO && (0, o.jsx)(b.eM, {
                            children: (0, o.jsx)(s.default, {
                                id: "remove-button",
                                theme: a.Xe.signInPrimary,
                                kind: a.Yc.background,
                                showChildren: !0,
                                font: a.Tf.defaultBold,
                                width: "100",
                                onClick: E,
                                style: {
                                    background: "var(--green-l-2)",
                                    border: "1.5px solid #737397"
                                },
                                tabIndex: 0,
                                role: "button",
                                "aria-label": "Sign In",
                                children: t.SIGN_IN
                            })
                        })]
                    })
                })
            }
        },
        28927: (e, i, t) => {
            t.r(i), t.d(i, {
                default: () => k
            });
            var o = t(37876),
                n = t(14232),
                r = t(98292),
                a = t(41191);
            let s = {
                    primary: {
                        default: "--primary-primary-main",
                        hover: "--primary-primary-main",
                        text: "--white",
                        disabledText: "--primary-primary-main",
                        disabledBgColor: "--whitish-grey",
                        pressedText: "--primary-primary-main",
                        pressedBgColor: "--whitish-grey",
                        hoverColor: "--white"
                    },
                    secondary: {
                        default: "--primary-primary-main",
                        hover: "--white",
                        text: "--white",
                        disabledText: "--white",
                        disabledBgColor: "--dark-blue-50",
                        pressedText: "--white",
                        pressedBgColor: "--dark-blue-50",
                        hoverColor: "--primary-primary-main"
                    },
                    newSecondary: {
                        default: "--primary-primary-main",
                        hover: "--white",
                        text: "--white",
                        disabledText: "--dark-blue-10",
                        disabledBgColor: "--ghost-white",
                        pressedText: "--white",
                        pressedBgColor: "--dark-blue-50",
                        hoverColor: "--primary-primary-main"
                    },
                    msitePrimary: {
                        default: "--white",
                        hover: "--white",
                        text: "--text",
                        disabledText: "--white",
                        disabledBgColor: "--white",
                        pressedText: "--text",
                        pressedBgColor: "--white",
                        hoverColor: "--text"
                    },
                    JJPrimary: {
                        default: "--primary-primary-main",
                        hover: "--primary-primary-main",
                        text: "--white",
                        disabledText: "--primary-primary-main",
                        disabledBgColor: "--light-gray",
                        pressedText: "--white",
                        pressedBgColor: "--primary-primary-main",
                        hoverColor: "--white"
                    },
                    disableSignInColor: {
                        default: "--vivid-green-100",
                        hover: "--vivid-green-100",
                        text: "--primary-primary-main",
                        disabledText: "--primary-primary-main",
                        disabledBgColor: "--whitish-grey",
                        pressedText: "--primary-primary-main",
                        pressedBgColor: "--vivid-green-100",
                        hoverColor: "--primary-primary-main"
                    },
                    signInPrimary: {
                        default: "--acetate-green-25",
                        hover: "--white",
                        text: "--text",
                        disabledText: "--white",
                        disabledBgColor: "--white",
                        pressedText: "--text",
                        pressedBgColor: "--white",
                        hoverColor: "--text"
                    }
                },
                d = {
                    small: "--fs-12",
                    medium: "--fs-16",
                    large: "--fs-20",
                    extraLarge: "--fs-24"
                },
                l = {
                    small: "--fs-12",
                    medium: "--fs-16",
                    large: "--fs-20",
                    extraLarge: "--fs-24"
                },
                p = {
                    small: "--border-radius-sm",
                    medium: "--border-radius-md",
                    large: "--border-radius-lg",
                    extraLarge: "--border-radius-lg"
                },
                x = (e, i, t) => t && e != a.Yc.tertiary ? i : e === a.Yc.border ? "--white" : e === a.Yc.tertiary ? "--transparent" : i,
                c = (e, i, t) => t || e === a.Yc.background || e === a.Yc.tertiary ? "1px solid var(--transparent)" : `1px solid var(${i})`,
                h = (e, i, t) => t ? s[i].disabledText : e === a.Yc.border || e === a.Yc.tertiary ? s[i].default : s[i].text,
                g = (e, i) => (e === a.Yc.border || a.Yc.tertiary, s[i].hoverColor),
                u = (e, i) => e !== a.Yc.tertiary ? `1px solid var(${s[i].default})` : "1px solid transparent",
                m = e => s[e].pressedText,
                f = e => s[e].pressedBgColor,
                b = r.Ay.button.withConfig({
                    componentId: "sc-13d1107d-0"
                })(["cursor:", ";border-radius:", ";padding:var(", ");font-family:", ";font-size:var(", ");border:", ";color:var(", ");text-decoration:", ";width:", "%;display:flex;justify-content:center;align-items:center;transition:box-shadow ease-in-out 0.2s;&:hover{box-shadow:", ";}", ""], e => e.disabled ? "not-allowed" : "pointer", e => e.borderRadius ? ? `var(${p[e.styleSize]})`, e => l[e.styleSize], e => e.font, e => d[e.styleSize], e => c(e.styleKind, s[e.styleColor].default, e.disabled), e => h(e.styleKind, e.styleColor, e.disabled), e => (e => {
                    if (e === a.Yc.tertiary) return "underline"
                })(e.styleKind), e => e.width ? e.width : null, e => e.hoverShadow && !e.disabled ? "0 3px 16px 0 rgb(0 0 0 / 10%)" : "", e => e.isHover && !e.hoverShadow && (0, r.AH)(["&:hover{background-color:var( ", " );border:", ";color:var(", ");}&:active{color:var(", ");border:1px solid var(--transparent);background-color:var(", ");}"], x(e.styleKind, s[e.styleColor] ? .hover, e.disabled), u(e.styleKind, e.styleColor), g(e.styleKind, e.styleColor), m(e.styleColor), f(e.styleColor))),
                w = (0, r.i7)(["0%{transform:rotate(0deg);}100%{transform:rotate(360deg);}"]),
                C = r.Ay.div.withConfig({
                    componentId: "sc-13d1107d-1"
                })(["border:0.15em solid rgba(0,0,0,0.3);border-top:0.15em solid var(", ");border-bottom:0.15em solid var(", ");border-radius:50%;animation:", " 1s linear infinite;-webkit-animation:", " 1s linear infinite;display:flex;height:1.2em;width:1.2em;"], e => h(e.styleKind, e.styleColor, e.disabled), e => h(e.styleKind, e.styleColor, e.disabled), w, w),
                y = r.Ay.div.withConfig({
                    componentId: "sc-13d1107d-2"
                })(["display:flex;align-items:center;flex-direction:", ";", ""], e => e.isRTL ? "row-reverse" : "row", e => e.fontSize && `font-size: ${e.fontSize}px;`),
                T = r.Ay.span.withConfig({
                    componentId: "sc-13d1107d-3"
                })(["margin:5px;display:flex;align-items:center;svg{path{stroke:#000;}}"]);
            var v = t(12983),
                E = t(86624);
            let j = (0, E.CS)(b),
                k = (0, n.forwardRef)(({
                    text: e,
                    subText: i,
                    id: t,
                    width: r = "50",
                    kind: d = a.Uo.kind.background,
                    componentSize: l = v.oH.small,
                    theme: p = v.Xe.primary,
                    buttonType: b = a.sr.button,
                    disabled: w = !1,
                    loading: k = !1,
                    active: A = !1,
                    showRightIcon: S = !1,
                    rightIcon: I,
                    showLeftIcon: B = !1,
                    leftIcon: R,
                    onClick: F,
                    showChildren: M = !1,
                    children: L,
                    onlyIcon: N = !1,
                    font: _,
                    fontSize: P,
                    isRTL: O = !1,
                    style: V,
                    hoverShadow: z = !0,
                    borderRadius: U,
                    isShowNeedHelp: W = !0
                }, D) => {
                    let K = !w && !k && !A,
                        [$, H] = (0, E.zh)(() => ({
                            backgroundColor: `var(${x(d,A?s[p]?.hover:w?s[p]?.disabledBgColor:s[p]?.default,w)})`,
                            border: `var(${c(d,s[p].default,w)})`,
                            color: `var(${h(d,p,w)})`
                        }));
                    return (0, n.useEffect)(() => {
                        H({
                            backgroundColor: `var(${x(d,A?s[p]?.hover:w?s[p]?.disabledBgColor:s[p]?.default,w)})`,
                            border: `var(${c(d,s[p].default,w)})`,
                            color: `var(${h(d,p,w)})`
                        })
                    }, [w, d, A, p]), (0, o.jsx)(j, {
                        ref: D,
                        hoverShadow: z,
                        style: { ...$,
                            ...V
                        },
                        borderRadius: U,
                        id: t,
                        isHover: K,
                        isActive: A,
                        styleColor: p,
                        styleKind: d,
                        styleSize: l,
                        onClick: e => {
                            F && F(e), K && H({
                                backgroundColor: `var(${x(d,A?s[p]?.hover:w?s[p]?.disabledBgColor:s[p]?.default,w)})`,
                                border: `var(${c(d,s[p].default,w)})`,
                                color: `var(${h(d,p,w)})`
                            })
                        },
                        disabled: w,
                        type: b,
                        width: r,
                        "data-testid": "button-testid",
                        font: _,
                        onMouseEnter: K && !z ? () => H({
                            backgroundColor: `var(${x(d,s[p]?.hover,w)})`,
                            border: `var(${u(d,p)})`,
                            color: `var(${g(d,p)})`
                        }) : () => null,
                        onMouseLeave: K ? () => H({
                            backgroundColor: `var(${x(d,A?s[p]?.hover:w?s[p]?.disabledBgColor:s[p]?.default,w)})`,
                            border: `var(${c(d,s[p].default,w)})`,
                            color: `var(${h(d,p,w)})`
                        }) : () => null,
                        onMouseDown: K ? () => H({
                            backgroundColor: `var(${f(p)})`,
                            border: "1px solid var(--transparent)",
                            color: `var(${m(p)})`
                        }) : () => null,
                        onMouseUp: K ? () => H({
                            backgroundColor: `var(${x(d,A?s[p]?.hover:w?s[p]?.disabledBgColor:s[p]?.default,w)})`,
                            border: `var(${c(d,s[p].default,w)})`,
                            color: `var(${h(d,p,w)})`
                        }) : () => null,
                        children: N ? (0, o.jsx)(o.Fragment, {
                            children: N && I && {
                                rightIcon: I
                            }
                        }) : (0, o.jsxs)(o.Fragment, {
                            children: [M && L, k && (0, o.jsx)(C, {
                                styleColor: p,
                                styleKind: d,
                                disabled: w
                            }), W && !k && !M && (0, o.jsxs)(y, {
                                fontSize: P,
                                "data-testid": "button-text",
                                isRTL: O,
                                children: [B && R && (0, o.jsx)(T, {
                                    children: R
                                }), e, (0, o.jsx)("br", {}), i && i, S && I && (0, o.jsx)(T, {
                                    children: I
                                })]
                            })]
                        })
                    })
                })
        },
        41191: (e, i, t) => {
            t.d(i, {
                Uo: () => s,
                Yc: () => r,
                sr: () => a
            });
            var o, n, r = ((o = {}).background = "background", o.border = "border", o.tertiary = "tertiary", o),
                a = ((n = {}).button = "button", n.submit = "submit", n.reset = "reset", n);
            let s = {
                kind: r,
                type: a
            }
        },
        46596: (e, i, t) => {
            t.d(i, {
                F: () => n
            });
            var o, n = ((o = {}).password = "password", o.text = "text", o.number = "number", o)
        },
        46740: (e, i, t) => {
            t.d(i, {
                A: () => T
            });
            var o = t(37876),
                n = t(14232),
                r = t(69568),
                a = t(12983),
                s = t(28927),
                d = t(97792),
                l = t(57485),
                p = t(82484),
                x = t(90602),
                c = t(7849),
                h = t(56125),
                g = t(7283),
                u = t(69526),
                m = t(14411),
                f = t(97892),
                b = t(39947),
                w = t(6609),
                C = t(97117),
                y = t(98854);
            let T = ({
                id: e,
                dataLocale: i,
                font: t,
                onProceed: T,
                signInStatus: v,
                onClose: E,
                moveToSignUp: j,
                setGetWhatsAppUpdate: k,
                countryCode: A,
                signInImgLink: S,
                loaderImageLink: I,
                isCaptchaRequired: B,
                isCaptchaVerified: R,
                resetCaptcha: F,
                renderCaptcha: M,
                scriptLoaded: L,
                isRTL: N = !1,
                deviceType: _,
                resetSignInStatus: P,
                guestCheckout: O,
                recaptchaInDom: V,
                setRecaptchaInDom: z,
                forgotPassCallback: U,
                redirectToHome: W,
                otpSent: D,
                OtpTime: K = 30,
                setCaptcha: $,
                resetCaptchaVerified: H,
                resetServerError: Y,
                isHome: G = !1,
                msiteForgotPassword: X = !1,
                showWhatsAppOption: Z = !1,
                isCompact: J = !1,
                isCheckout: q = !1,
                phoneCodeConfigData: Q,
                supportMultipleCountries: ee,
                incCountryCodeFont: ei,
                whatsAppChecked: et,
                background: eo,
                inputFieldBorderRadius: en,
                inputFieldBorderColor: er,
                inputFieldTextColor: ea,
                signInTextColorHead: es,
                checkBoxBorderColor: ed,
                checkBoxBackgroundColor: el,
                signTextColorwhatsAppText: ep,
                signTextColorInfoText: ex,
                signTextColorEditBtn: ec,
                signTextTopLabelColorEditBtn: eh,
                onResendOTP: eg,
                closeIconShow: eu,
                configData: em
            }) => {
                let [ef, eb] = (0, n.useState)(""), [ew, eC] = (0, n.useState)(!1), [ey, eT] = (0, n.useState)(!1), [ev, eE] = (0, n.useState)(null), [ej, ek] = (0, n.useState)(!1), [eA, eS] = (0, n.useState)(""), [eI, eB] = (0, n.useState)(K), [eR, eF] = (0, n.useState)(!1), [eM, eL] = (0, n.useState)(!1), eN = (0, n.useRef)(), e_ = _ === a.oh.MOBILE, [eP, eO] = (0, n.useState)(!1), [eV, ez] = (0, n.useState)(!1), eU = (0, w.A)(D), eW = (0, w.A)(V), [eD, eK] = n.useState(a.jW.EMAIL), [e$, eH] = (0, n.useState)(!1), [eY, eG] = (0, n.useState)(A), eX = (0, y.d4)(e => e.pageInfo), {
                    SHOW_T_AND_C_IN_DESKTOP_SIGN_IN: eZ = !1,
                    TERMS_CONDITION_URL_DESKTOP: eJ = "/terms-conditions",
                    PRIVACY_POLICY_URL_DESKTOP: eq = "/privacy-policy"
                } = em;
                (0, n.useEffect)(() => (P && (P(), eT(!1), eE(null), ek(!1), eS(""), eB(K), eC(!1), eb("")), B && V && M(), () => {
                    "function" == typeof z && z(!1)
                }), []), (0, n.useEffect)(() => {
                    B && L && ew && V && !R && !eM ? (eL(!0), M()) : B && R && V && L && eU !== D ? F() : V && !B && L && "function" == typeof $ && $(null)
                }, [B, L, V, $, R]), (0, n.useEffect)(() => {
                    B && L && ew && R && V && !eW && D === eU && "function" == typeof H && H()
                }, [B, R, V, D, H]), (0, n.useEffect)(() => {
                    v ? .showOTP && eC(v.showOTP), v ? .showPassword && eT(v.showPassword)
                }, [v, v ? .showOTP, v ? .showPassword]);
                let eQ = e => {
                        eE("string" == typeof e ? e : e.toString()), ek(!0)
                    },
                    e0 = (0, n.useMemo)(() => isNaN(Number(ef)) ? "string" == typeof ef ? ef : ef.toString() : Number(ef).toString(), [ef]),
                    e1 = () => {
                        P && P(), ej && ev ? T(eD, e0, ev, ee ? eY : void 0) : T(eD, e0, void 0, ee ? eY : void 0)
                    },
                    e2 = (0, n.useCallback)(() => {
                        ej && ev && !R && (!B || R) && (P && P(), eS(""), T(eD, e0, ev, ee ? eY : void 0), ek(!1), eE(null), eT(!1))
                    }, [ej, ev, R, B, P, T, eD, e0, ee, eY]);

                function e4(e, t) {
                    let o = "";
                    ew || ey ? !ew && ey ? ev || (o = "Please Enter a value") : ew && (!ev || 4 !== ev.toString().split("").length) && (o = i.PLEASE_ENTER_A_CORRECT_OTP) : eD === a.jW.PHONE ? o = (0, r.yb)(ef, eY, void 0, i, !0) : eD === a.jW.EMAIL && (o = (0, r.DT)(ef, i, !0)), eS(o), o || t(e)
                }
                let e3 = () => {
                        "function" == typeof P && P(), eC(!1), eT(!1)
                    },
                    e7 = () => {
                        eB(K), clearInterval(eN.current), eN.current = setInterval(() => {
                            eB(e => 0 === e ? (clearInterval(eN.current), 0) : e - 1)
                        }, 1e3)
                    };
                (0, n.useEffect)(() => {
                    ew && e7()
                }, [ew]), (0, n.useEffect)(() => {
                    ew || ey || eE(null)
                }, [ew, ey]), (0, n.useEffect)(() => {
                    ez(!1), "function" == typeof Y && Y()
                }, [ew, ey, eD]), (0, n.useEffect)(() => {
                    ef && e4("", () => null)
                }, [eD, ef]);
                let e8 = e => {
                        if (ey && !ew) {
                            if ("" === e.target.value || !R && B) return
                        } else {
                            var i;
                            if (ew && ("" === e.target.value || ((i = e.target.value) && 4 === i.length && /^\d+$/.test(i) ? "" : "Incorrect otp") || !R && B)) return
                        }
                        e.preventDefault(), 13 === e.keyCode && e4(e, e1)
                    },
                    e6 = (0, n.useCallback)(() => {
                        window.open(eJ)
                    }, []),
                    e9 = (0, n.useCallback)(() => {
                        window.open(eq)
                    }, []);
                return eP ? (0, o.jsx)(m.A, {
                    onMobileForgotPassword: function() {
                        eb(""), eO(!1), eT(!1), eF(!0)
                    },
                    isMobileView: e_,
                    signInImgLink: S,
                    msiteForgotPassword: X,
                    isHome: G,
                    onClose: E,
                    isSignin: !0,
                    dataLocale: i,
                    apiCallback: U,
                    redirectToHome: W,
                    validateEmail: r.DT,
                    hideHandler: () => eO(!1),
                    isRTL: N
                }) : (0, o.jsxs)(h.A, {
                    showForgotBanner: eR,
                    setShowForgotBanner: eF,
                    isRTL: N,
                    isMobileView: e_,
                    onClose: () => {
                        eS(""), E()
                    },
                    signInImgLink: S,
                    id: e,
                    font: t,
                    showHome: !0,
                    yPaddingRemove: !0,
                    closeIconShow: eu,
                    children: [ew && (0, o.jsxs)(o.Fragment, {
                        children: [(0, o.jsx)(g.A, {
                            isCompact: J,
                            arrowAction: e3,
                            signInText: i.SIGN_IN,
                            isRTL: N,
                            signInTextColorHead: es
                        }), (0, o.jsx)(l.A, {
                            isCompact: J,
                            isCheckout: q,
                            onEdit: e3,
                            label: i.ENTER_ONE_TIME_PASSWORD_SENT_TO,
                            newMainText: !0,
                            textVal: `${e0}`,
                            countryCode: v.type === a.jW.PHONE ? eY : "",
                            isRTL: N,
                            mainText: N ? `${"string"==typeof ef?ef:ef.toString()} ${eY}` : `${eY} ${"string"==typeof ef?ef:ef.toString()}`,
                            disabled: v.isLoading,
                            dataLocale: i,
                            signTextColorEditBtn: ec,
                            signTextTopLabelColorEditBtn: eh
                        }), v.isLoading ? (0, o.jsx)(b.FL, {
                            alt: "Loading...",
                            src: I
                        }) : (0, o.jsxs)(o.Fragment, {
                            children: [(0, o.jsx)(p.y, {
                                isCompact: J,
                                otpField: e_,
                                isFullWidth: !0,
                                isError: !!eA || !!v.isError,
                                subText: v.errorMessage || eA,
                                isBoundary: !1,
                                inputFieldBorderRadius: en,
                                inputFieldBorderColor: er,
                                inputFieldTextColor: ea,
                                background: eo,
                                children: (0, o.jsx)(x.A, {
                                    isMobileView: e_,
                                    value: ev,
                                    onChange: e => eQ(e),
                                    type: a.F1.number,
                                    showText: !0,
                                    autoSubmitOTP: e2,
                                    onKeyUpChange: e8,
                                    inputFieldBorderRadius: en,
                                    inputFieldBorderColor: er,
                                    inputFieldTextColor: ea,
                                    background: eo
                                })
                            }), (0, o.jsx)("div", {
                                children: 0 === eI ? (0, o.jsxs)(o.Fragment, {
                                    children: [(0, o.jsxs)(l.X, {
                                        disabled: 0 !== eI || !R && B,
                                        onClick: () => {
                                            e7(), eE(null), eH(!0), eg(eD, e0, void 0, ee ? eY : void 0)
                                        },
                                        signTextColorEditBtn: ec,
                                        children: [i.RESEND_OTP, " "]
                                    }), " ", !G && O && !eI && (0, o.jsx)(l.X, {
                                        onClick: () => O ? .({
                                            email: "",
                                            number: ef.toString()
                                        }),
                                        signTextColorEditBtn: ec,
                                        children: i.SKIP
                                    })]
                                }) : (0, o.jsxs)("span", {
                                    children: [(0, o.jsxs)("b", {
                                        children: [i.RESEND_OTP_IN, " ", `00:${eI.toString().length>1?eI:`0${eI}`}`, " ", i.SEC, " ", _ === a.oh.MOBILE && !G && O && !eI && (0, o.jsx)(l.X, {
                                            onClick: () => O ? .({
                                                email: "",
                                                number: ef.toString()
                                            }),
                                            signTextColorEditBtn: ec,
                                            children: i.SKIP
                                        })]
                                    }), " ", e$ && (0, o.jsxs)(o.Fragment, {
                                        children: [(0, o.jsx)("br", {}), " ", i.OTP_HAS_BEEN_SENT_SUCCESSFULLY, " "]
                                    }), " "]
                                })
                            }), (0, o.jsx)(h.h, {
                                isCompact: J
                            }), B && (0, o.jsxs)(b.B2, {
                                isCompact: J,
                                isRTL: N,
                                children: [(0, o.jsx)("div", {
                                    id: "recaptcha"
                                }), (0, o.jsx)(f.A, {
                                    setRecaptchaInDom: z,
                                    setisCaptchaMounted: eL
                                })]
                            }), B && (0, o.jsx)(b.of, {
                                onClick: () => {
                                    T(eD, e0, void 0, ee ? eY : void 0), F()
                                },
                                children: "Verify"
                            }), Z && (R || !B) && (0, o.jsx)(c.z, {
                                isPreChecked: et,
                                setGetsAppUpdate: k,
                                checkBoxBorderColor: ed,
                                checkBoxBackgroundColor: el,
                                children: (0, o.jsxs)(b.Zl, {
                                    children: [(0, o.jsxs)(b._6, {
                                        signTextColorwhatsAppText: ep,
                                        children: [i.GET_UPDATES_ON_WHATSAPP_NEW || "Get updates on Whatsapp", " "]
                                    }), (0, o.jsx)("img", {
                                        width: 25,
                                        src: "/static.lenskart.com/media/desktop/img/25-July-19/whatsapp.png",
                                        alt: "Whatsapp"
                                    })]
                                })
                            }), (0, o.jsx)(s.default, {
                                id: "remove-button",
                                theme: a.Xe.primary,
                                kind: a.Yc.background,
                                showChildren: !0,
                                font: a.Tf.defaultBold,
                                width: "100",
                                disabled: eM || !ev || isNaN(parseInt(ev)),
                                onClick: e => e4(e, e1),
                                children: i.SIGN_IN
                            }), (0, o.jsx)(h.h, {
                                isCompact: J
                            }), !e_ && (0, o.jsxs)(b.yB, {
                                signTextColorInfoText: ex,
                                tabIndex: 0,
                                role: "button",
                                "aria-label": "create account",
                                onKeyDown: e => {
                                    ("Enter" === e.key || " " === e.key) && (e.preventDefault(), j && j())
                                },
                                children: [i.NEW_MEMBER_NEW, " ", (0, o.jsx)(l.X, {
                                    signTextColorEditBtn: ec,
                                    onClick: j,
                                    children: i.CREATE_ACCOUNT
                                })]
                            }), e_ && (0, o.jsx)(b.eM, {
                                children: (0, o.jsx)(s.default, {
                                    id: "create-account-button",
                                    theme: a.Xe.signInPrimary,
                                    showChildren: !0,
                                    componentSize: a.oH.small,
                                    font: a.Tf.defaultBold,
                                    width: "100",
                                    onClick: j,
                                    style: {
                                        background: "var(--green-l-2)",
                                        border: "1.5px solid #737397"
                                    },
                                    children: i.CREATE_ACCOUNT
                                })
                            })]
                        })]
                    }), !ew && ey && (0, o.jsxs)(o.Fragment, {
                        children: [(0, o.jsx)(g.A, {
                            arrowAction: e3,
                            signInText: i ? .SIGN_IN,
                            isRTL: N,
                            signInTextColorHead: es
                        }), (0, o.jsx)(l.A, {
                            editEmailIcon: !1,
                            dataLocale: i,
                            onEdit: e3,
                            label: i ? .ENTER_PASSWORD_FOR,
                            mainText: "string" == typeof ef ? ef : ef.toString(),
                            disabled: v.isLoading,
                            signTextColorEditBtn: ec,
                            signTextTopLabelColorEditBtn: eh
                        }), v.isLoading ? (0, o.jsx)(b.FL, {
                            alt: "Loading...",
                            src: I
                        }) : (0, o.jsxs)(o.Fragment, {
                            children: [(0, o.jsx)(p.y, {
                                isMobileView: e_,
                                isFullWidth: !0,
                                isError: !!(eA || v.isError && v.errorMessage),
                                subText: eA || (v.isError && v.errorMessage ? v.errorMessage : ""),
                                inputFieldBorderRadius: en,
                                inputFieldBorderColor: er,
                                inputFieldTextColor: ea,
                                background: eo,
                                children: (0, o.jsx)(u.A_, {
                                    autoFoc: !0,
                                    isRTL: N,
                                    value: ev,
                                    type: "password",
                                    onChange: e => eQ(e.target.value),
                                    placeholder: i ? .ENTER_PASSWORD,
                                    onKeyUpChange: e8
                                })
                            }), (0, o.jsx)("div", {
                                children: (0, o.jsx)(l.X, {
                                    signTextColorEditBtn: ec,
                                    onClick: () => eO(!0),
                                    children: i.FORGOT_PASSWORD
                                })
                            }), (0, o.jsx)(h.h, {}), Z && (0, o.jsx)(c.z, {
                                isPreChecked: et,
                                setGetsAppUpdate: k,
                                checkBoxBorderColor: ed,
                                checkBoxBackgroundColor: el,
                                children: (0, o.jsxs)(b.Zl, {
                                    children: [(0, o.jsxs)(b._6, {
                                        signTextColorwhatsAppText: ep,
                                        children: [i.GET_UPDATES_ON_WHATSAPP_NEW || "Get updates on Whatsapp", " "]
                                    }), (0, o.jsx)("img", {
                                        width: 25,
                                        src: "/static.lenskart.com/media/desktop/img/25-July-19/whatsapp.png",
                                        alt: "Whatsapp"
                                    })]
                                })
                            }), v.isLoading ? (0, o.jsx)(b.FL, {
                                alt: "Loading...",
                                src: I
                            }) : (0, o.jsx)(s.default, {
                                id: "remove-button",
                                theme: a.Xe.primary,
                                kind: a.Yc.background,
                                showChildren: !0,
                                font: a.Tf.defaultBold,
                                width: "100",
                                onClick: e => e4(e, e1),
                                disabled: eM && !R || !ev,
                                children: i.SIGN_IN
                            }), (0, o.jsx)(h.h, {}), !e_ && (0, o.jsxs)(b.yB, {
                                signTextColorInfoText: ex,
                                tabIndex: 0,
                                role: "button",
                                "aria-label": "create account",
                                onKeyDown: e => {
                                    ("Enter" === e.key || " " === e.key) && (e.preventDefault(), j && j())
                                },
                                children: [i.NEW_MEMBER_NEW, " ", (0, o.jsx)(l.X, {
                                    signTextColorEditBtn: ec,
                                    onClick: j,
                                    children: i.CREATE_ACCOUNT
                                })]
                            }), e_ && (0, o.jsx)(b.eM, {
                                children: (0, o.jsx)(s.default, {
                                    id: "create-account-button",
                                    theme: a.Xe.signInPrimary,
                                    showChildren: !0,
                                    componentSize: a.oH.small,
                                    font: a.Tf.defaultBold,
                                    width: "100",
                                    onClick: j,
                                    style: {
                                        background: "var(--green-l-2)",
                                        border: "1.5px solid #737397"
                                    },
                                    children: i.CREATE_ACCOUNT
                                })
                            })]
                        })]
                    }), !ew && !ey && (0, o.jsxs)(o.Fragment, {
                        children: [(0, o.jsx)(g.A, {
                            signInText: i.SIGN_IN,
                            isRTL: N,
                            signInTextColorHead: es
                        }), (0, o.jsxs)(p.y, {
                            gapZero: !e_ && ee,
                            isRTL: N,
                            isFullWidth: !0,
                            isError: !!(eA || v.isError && v.errorMessage),
                            subText: eA || (v.isError && v.errorMessage ? v.errorMessage : ""),
                            isMobileView: e_,
                            inputFieldBorderRadius: en,
                            inputFieldBorderColor: er,
                            inputFieldTextColor: ea,
                            background: eo,
                            children: [eD === a.jW.PHONE && Q && ee && (0, o.jsx)(b.g6, {
                                top: ei ? "0" : "2",
                                isRTL: eX ? .isRTL,
                                children: (0, o.jsx)(d.A, {
                                    isMobileView: e_,
                                    width: e_ ? "" : "68px",
                                    showSvgArrow: !0,
                                    incCountryCodeFont: ei,
                                    availableCountries: Q.availableCountries,
                                    currentPhoneCode: eY,
                                    onChange: e => eG(e),
                                    isRTL: N
                                })
                            }), (0, o.jsx)(u.A_, {
                                autoFoc: !0,
                                isRTL: N,
                                value: "string" == typeof ef ? ef : ef.toString(),
                                type: a.F1.text,
                                onChange: e => (function(e) {
                                    let t = String(e.target.value ? ? "");
                                    if (0 === t.length || Number.isNaN(Number(t))) t = t.replace(/[^a-zA-Z0-9@._+-]/g, "").slice(0, 100);
                                    else {
                                        let e = (0, r.LY)(eY) || 10;
                                        t = t.replace(/\D/g, "").slice(0, e)
                                    }
                                    if (eb(t), !ew && !ey && eV) {
                                        let e = "";
                                        eD === a.jW.PHONE ? e = (0, r.yb)(t, eY, void 0, i, !0) : eD === a.jW.EMAIL && (e = (0, r.DT)(t, i, !0)), eS(e)
                                    }
                                })(e),
                                placeholder: i ? .MOBILE_EMAIL_TEXT,
                                name: "emailOrPhone",
                                onKeyUpChange: e => {
                                    if (0 === e.target.value.length || isNaN(Number(e.target.value))) {
                                        if (eK(a.jW.EMAIL), "" === e.target.value || (0, r.DT)(e.target.value, i, !0) || !R && B) return
                                    } else if (eK(a.jW.PHONE), "" === e.target.value || (0, r.yb)(e.target.value, eY, void 0, i, !0) || !R && B) return;
                                    e.preventDefault(), 13 === e.keyCode && e4(e, e1)
                                },
                                onBlur: e => {
                                    e4(e, () => null), ez(!0)
                                },
                                maxLength: eD === a.jW.PHONE ? (0, r.LY)(eY) || 10 : 100,
                                onKeyPress: eD === a.jW.PHONE ? e => {
                                    let i = e.which;
                                    !1 === e.shiftKey && (46 === i || 8 === i || 37 === i || 39 === i || i >= 48 && i <= 57) || e.preventDefault()
                                } : void 0,
                                children: eD !== a.jW.PHONE || ee ? "" : eY
                            })]
                        }), B && (0, o.jsx)(b.B2, {
                            isRTL: N
                        }), !ew && !ey && eZ && (0, o.jsxs)(b.yB, {
                            signTextColorInfoText: ex,
                            children: ["By signing in, you agree to the", " ", (0, o.jsx)(C.KT, {
                                onClick: () => {
                                    e6()
                                },
                                signSubTextColorInfoText: "",
                                tabIndex: 0,
                                role: "button",
                                "aria-label": "Terms of Service",
                                onKeyDown: e => {
                                    ("Enter" === e.key || " " === e.key) && (e.preventDefault(), e6())
                                },
                                children: "Terms of Service"
                            }), (0, o.jsx)(o.Fragment, {
                                children: " & "
                            }), (0, o.jsx)(C.KT, {
                                onClick: () => {
                                    e9()
                                },
                                signSubTextColorInfoText: "",
                                tabIndex: 0,
                                role: "button",
                                "aria-label": "Privacy Policy",
                                onKeyDown: e => {
                                    ("Enter" === e.key || " " === e.key) && (e.preventDefault(), e9())
                                },
                                children: i.PRIVACY_POLICY
                            })]
                        }), Z && (0, o.jsx)(c.z, {
                            isPreChecked: et,
                            setGetsAppUpdate: k,
                            checkBoxBorderColor: ed,
                            checkBoxBackgroundColor: el,
                            children: (0, o.jsxs)(b.Zl, {
                                children: [(0, o.jsxs)(b._6, {
                                    signTextColorwhatsAppText: ep,
                                    children: [i.GET_UPDATES_ON_WHATSAPP_NEW || "Get updates on Whatsapp", " "]
                                }), (0, o.jsx)("img", {
                                    width: 25,
                                    src: "/static.lenskart.com/media/desktop/img/25-July-19/whatsapp.png",
                                    alt: "Whatsapp"
                                })]
                            })
                        }), v.isLoading ? (0, o.jsx)(b.FL, {
                            alt: "Loading...",
                            src: I
                        }) : (0, o.jsx)(s.default, {
                            id: "remove-button",
                            theme: e_ ? a.Xe.disableSignInColor : a.Xe.primary,
                            kind: a.Yc.background,
                            showChildren: !0,
                            componentSize: a.oH.small,
                            font: a.Tf.defaultBold,
                            width: "100",
                            onClick: e => e4(e, e1),
                            disabled: eM && !R || "" === ef,
                            children: i.SIGN_IN
                        }), (0, o.jsx)(h.h, {
                            isCompact: J
                        }), !e_ && (0, o.jsxs)(b.yB, {
                            signTextColorInfoText: ex,
                            tabIndex: 0,
                            role: "button",
                            "aria-label": "create account",
                            onKeyDown: e => {
                                ("Enter" === e.key || " " === e.key) && (e.preventDefault(), j && j())
                            },
                            children: [i.NEW_MEMBER_NEW, " ", (0, o.jsx)(l.X, {
                                signTextColorEditBtn: ec,
                                onClick: j,
                                disabled: v.isLoading,
                                children: i.CREATE_ACCOUNT
                            })]
                        }), e_ && (0, o.jsx)(b.eM, {
                            children: (0, o.jsx)(s.default, {
                                id: "create-account-button",
                                theme: a.Xe.signInPrimary,
                                showChildren: !0,
                                componentSize: a.oH.small,
                                font: a.Tf.defaultBold,
                                width: "100",
                                onClick: j,
                                style: {
                                    background: "var(--green-l-2)",
                                    border: "1.5px solid #737397"
                                },
                                children: i.CREATE_ACCOUNT
                            })
                        })]
                    })]
                })
            }
        },
        56125: (e, i, t) => {
            t.d(i, {
                A: () => f,
                h: () => g
            });
            var o = t(37876),
                n = t(14232),
                r = t(98292),
                a = t(11564),
                s = t.n(a),
                d = t(31275);
            let l = r.Ay.div.withConfig({
                    componentId: "sc-ccc27baf-0"
                })(["font-family:", ";display:flex;flex-direction:column;align-items:center;padding:0px;width:", ";background:", ";border-radius:", ";overflow:hidden;overflow-y:", ";input,div{animation:none;transform:none !important;transition:none;}#whatsapp-updates{div{transform:rotate(45deg) !important;}}#remove-button{height:56px;font-size:16px;border-radius:50px;@media screen and (max-width:767px){height:50px;}@media screen and (min-width:768px) and (max-width:1439px){height:auto;font-size:12px;}@media screen and (max-width:1300px) and (max-height:900px) and (orientation:landscape){height:auto;font-size:12px;}}"], e => e.font, e => e.isMobilView ? "100%" : "472px", e => e.isMobilView ? e ? .theme ? .defaultColors ? .greenl2 : "var(--white)", e => e.screenBorderRadiusContainer ? ? "12px", e => e.isMobilView ? "scroll" : ""),
                p = r.Ay.div.withConfig({
                    componentId: "sc-ccc27baf-1"
                })(["width:100%;height:", ";position:relative;@media screen and (min-width:768px) and (max-width:1439px){margin-bottom:-18px;}"], e => e.isMobilView ? "" : "216px"),
                x = r.Ay.div.withConfig({
                    componentId: "sc-ccc27baf-2"
                })(["padding:", ";display:flex;flex-direction:column;align-items:flex-start;width:100%;@media screen and (min-width:768px) and (max-width:1439px){padding:", ";}"], e => e.isMobilView ? e.yPaddingRemove ? "10px 16px" : "24px 16px" : "30px 48px 18px", e => e.isMobilView ? e.yPaddingRemove ? "0px 16px" : "24px 16px" : "18px 48px 18px"),
                c = r.Ay.img.withConfig({
                    componentId: "sc-ccc27baf-3"
                })(["width:100%;height:", ";max-height:", ";display:block;max-height:", ";display:", ";"], e => e.isMobilView ? "48vh" : "100%", e => e.isMobilView ? "48vh" : "", e => e.isMobilView ? "48vh" : "", e => e.isMobilView ? "none" : "block"),
                h = r.Ay.div.withConfig({
                    componentId: "sc-ccc27baf-4"
                })(["background-color:var(--white);display:flex;justify-content:center;align-items:center;padding:8px;width:", ";height:", ";border-radius:50%;position:absolute;top:", ";right:", ";cursor:pointer;left:", ";"], e => e.isMobilView ? "34px" : "40px", e => e.isMobilView ? "34px" : "40px", e => e.showBanner ? "15px" : "26px", e => e.isRTL ? "" : "15px", e => e.isRTL ? "15px" : ""),
                g = r.Ay.div.withConfig({
                    componentId: "sc-ccc27baf-5"
                })(["", " ", ";"], e => e.horizontal ? `
        height: 100%;
        width: 30px;
    ` : `
        width: 100%;
        height: ${e.isMobileView?"18px":e.isOtpField?"32px":"20px"};
    `, e => e.isCompact ? "height: 12px" : ""),
                u = r.Ay.div.withConfig({
                    componentId: "sc-ccc27baf-6"
                })(["height:", ";width:100%;display:flex;flex-direction:column;align-items:center;padding:0;@media screen and (max-height:915px){gap:20px;}@media screen and (max-height:780px){gap:18px;}@media screen and (max-height:668px){gap:14px;}"], e => e.isMobilView ? "calc(100vh - 50px)" : "100%"),
                m = r.Ay.div.withConfig({
                    componentId: "sc-ccc27baf-7"
                })(["background-color:#27394e;height:70px;padding:15px;color:white;", ""], e => e.isRTL ? "padding-left: 60px" : "padding-right: 60px"),
                f = ({
                    signInImgLink: e,
                    onClose: i,
                    id: t,
                    font: r,
                    showHome: a,
                    children: g,
                    isMobileView: f,
                    isRTL: b = !1,
                    yPaddingRemove: w,
                    showForgotBanner: C,
                    setShowForgotBanner: y,
                    screenBorderRadiusContainer: T,
                    closeIconShow: v = !0
                }) => {
                    let [E, j] = (0, n.useState)(!1);
                    (0, n.useEffect)(() => {
                        C && (j(!0), setTimeout(() => {
                            j(!1), y && y(!1)
                        }, 3e3))
                    }, [C]);
                    let k = (0, n.useRef)(null),
                        A = (0, n.useRef)(null);
                    return (0, n.useEffect)(() => {
                        let e = k.current;
                        if (!e) return;
                        let i = setTimeout(() => (0, d.o)(e), 1e3);
                        return () => clearTimeout(i)
                    }, []), (0, o.jsx)(o.Fragment, {
                        children: a ? (0, o.jsx)(l, {
                            screenBorderRadiusContainer: T,
                            isMobilView: f,
                            id: t,
                            font: r,
                            ref: k,
                            children: (0, o.jsxs)(u, {
                                isMobilView: f,
                                children: [e ? (0, o.jsxs)(p, {
                                    isMobilView: f,
                                    children: [v && (0, o.jsx)(h, {
                                        showBanner: E,
                                        isRTL: b,
                                        onClick: i,
                                        isMobilView: f,
                                        children: (0, o.jsx)(s(), {})
                                    }), E && (0, o.jsx)(m, {
                                        isRTL: b,
                                        children: "You will receive an email with a link to reset your password"
                                    }), (0, o.jsx)(c, {
                                        isMobilView: f,
                                        src: e,
                                        alt: ""
                                    })]
                                }) : (0, o.jsx)(h, {
                                    onClick: i,
                                    isMobilView: f,
                                    isRTL: b,
                                    tabIndex: 0,
                                    role: "button",
                                    "aria-label": "close",
                                    ref: A,
                                    onKeyDown: e => {
                                        ("Enter" === e.key || " " === e.key) && (e.preventDefault(), i && i())
                                    },
                                    children: (0, o.jsx)(s(), {})
                                }), (0, o.jsx)(x, {
                                    isMobilView: f,
                                    yPaddingRemove: w,
                                    children: g
                                })]
                            })
                        }) : (0, o.jsxs)(o.Fragment, {
                            children: [" ", g, " "]
                        })
                    })
                }
        },
        57485: (e, i, t) => {
            t.d(i, {
                A: () => u,
                X: () => l
            });
            var o = t(37876);
            t(14232);
            var n = t(98292),
                r = t(12983);
            let a = n.Ay.div.withConfig({
                    componentId: "sc-8d22742d-0"
                })(["display:flex;flex-direction:column;align-items:flex-start;width:100%;margin-bottom:", ";margin-top:", ";", ";margin-top:", ";@media screen and (max-width:1300px) and (max-height:900px) and (orientation:landscape){margin-top:", ";margin-bottom:12px;}"], e => e.isMobileView ? "0" : "15px", e => e.isMobileView ? "0" : "15px", e => e.isCompact ? "margin-bottom: 20px" : "", e => e.isCheckout ? "0" : "15px", e => e.isMobileView ? "0" : "-5px"),
                s = n.Ay.div.withConfig({
                    componentId: "sc-8d22742d-1"
                })(["font-family:", ";font-style:normal;font-weight:500;font-size:", ";line-height:20px;letter-spacing:-0.02em;color:", ";margin-bottom:3px;@media screen and (max-width:1300px) and (max-height:900px) and (orientation:landscape){font-size:", ";margin-bottom:0px;}"], e => (e.isMobileView, r.Tf.defaultRegular), e => e.isOtpField ? "20px" : "14px", e => e.signTextTopLabelColorEditBtn ? ? "#66668e", e => e.isOtpField ? "20px" : "12px"),
                d = n.Ay.div.withConfig({
                    componentId: "sc-8d22742d-2"
                })(["font-family:", ";font-style:normal;font-weight:400;font-size:", ";line-height:20px;letter-spacing:-0.02em;color:", ";margin-bottom:2px;@media screen and (max-width:1300px) and (max-height:900px) and (orientation:landscape){font-size:", ";margin-bottom:2px;}@media screen and (max-width:767px){font-size:", ";}"], r.Tf.defaultRegular, e => e.longText ? "12px" : "20px", e => e.signTextColorEditBtn ? ? e ? .theme ? .defaultColors ? .primaryMain, e => e.longText ? "12px" : "16px", e => e.longText ? "12px" : "18px"),
                l = n.Ay.button.withConfig({
                    componentId: "sc-8d22742d-3"
                })(["font-family:", ";font-style:normal;font-weight:700;font-size:", ";line-height:20px;letter-spacing:-0.02em;text-decoration-line:underline;border:none;outline:none;background:transparent;", " ", " ", ""], r.Tf.defaultBold, e => (e.isOtpField, "14px"), e => e.disabled ? `color: ${e.signTextColorEditBtn??e?.theme?.defaultColors?.primaryMain};` : `
        color: ${e.signTextColorEditBtn??e?.theme?.defaultColors?.primaryMain};
        cursor: pointer;
    `, e => e.fullWidth && `
		width: 100%;
	`, e => e.padding && `
		padding: ${e.padding};
	`),
                p = n.Ay.div.withConfig({
                    componentId: "sc-8d22742d-4"
                })(["display:flex;-webkit-box-align:center;align-items:center;@media screen and (max-width:767px){margin-bottom:12px;}svg{position:relative;top:2px;}"]),
                x = n.Ay.div.withConfig({
                    componentId: "sc-8d22742d-5"
                })(["direction:ltr;"]),
                c = n.Ay.div.withConfig({
                    componentId: "sc-8d22742d-6"
                })(["display:flex;justify-content:space-between;width:100%;", ";"], e => e.isOtpField && "margin-top: 5px"),
                h = n.Ay.div.withConfig({
                    componentId: "sc-8d22742d-7"
                })(['display:inline;font-family:"', '";font-style:normal;font-weight:400;font-size:', ";line-height:30px;letter-spacing:-0.02em;color:", ";"], r.Tf.defaultRegular, e => (e.isOtpField, "24px"), e => e.signTextColorEditBtn ? ? e ? .theme ? .defaultColors ? .primaryMain),
                g = n.Ay.div.withConfig({
                    componentId: "sc-8d22742d-8"
                })(['margin-right:5px;display:inline;font-family:"', '";font-style:normal;font-weight:400;font-size:', ";line-height:30px;letter-spacing:-0.02em;color:", ";"], r.Tf.defaultRegular, e => (e.isOtpField, "24px"), e => e.signTextColorEditBtn ? ? e ? .theme ? .defaultColors ? .primaryMain),
                u = ({
                    label: e,
                    mainText: i,
                    onEdit: t,
                    disabled: n,
                    isMobileView: r = !1,
                    isOtpField: u,
                    editEmailIcon: m = !1,
                    dataLocale: f,
                    isCompact: b = !1,
                    isCheckout: w = !1,
                    newMainText: C = !1,
                    textVal: y = "",
                    countryCode: T = "",
                    isRTL: v = !1,
                    signTextColorEditBtn: E,
                    signTextTopLabelColorEditBtn: j
                }) => (0, o.jsxs)(a, {
                    isMobileView: r,
                    isCompact: b,
                    isCheckout: w,
                    children: [(0, o.jsx)(s, {
                        signTextTopLabelColorEditBtn: j,
                        isOtpField: u,
                        isMobileView: r,
                        children: e
                    }), (0, o.jsxs)(c, {
                        isOtpField: u,
                        children: [(0, o.jsxs)(x, {
                            children: [!C && (0, o.jsx)(d, {
                                signTextColorEditBtn: E,
                                longText: i.length > 32,
                                children: i
                            }), C && (0, o.jsxs)(o.Fragment, {
                                children: [v && (0, o.jsxs)(o.Fragment, {
                                    children: [(0, o.jsx)(g, {
                                        signTextColorEditBtn: E,
                                        isOtpField: u,
                                        children: T
                                    }), (0, o.jsx)(h, {
                                        signTextColorEditBtn: E,
                                        isOtpField: u,
                                        children: y
                                    })]
                                }), !v && (0, o.jsxs)(o.Fragment, {
                                    children: [(0, o.jsx)(g, {
                                        signTextColorEditBtn: E,
                                        isOtpField: u,
                                        children: T
                                    }), (0, o.jsx)(h, {
                                        signTextColorEditBtn: E,
                                        isOtpField: u,
                                        children: y
                                    })]
                                })]
                            })]
                        }), (0, o.jsx)(p, {
                            children: (0, o.jsx)(l, {
                                signTextColorEditBtn: E,
                                isOtpField: u,
                                onClick: t,
                                disabled: n,
                                children: m ? f ? .EDIT_EMAIL : f ? .EDIT
                            })
                        })]
                    })]
                })
        },
        69526: (e, i, t) => {
            t.d(i, {
                A_: () => m
            });
            var o = t(37876),
                n = t(14232),
                r = t(98292),
                a = t(53157),
                s = t.n(a),
                d = t(12983),
                l = t(46596);
            let p = (0, r.i7)(["0%{transform:translate3d(30%,0,0);}100%{transform:translate3d(0,0,0);}"]),
                x = r.Ay.input.withConfig({
                    componentId: "sc-1ca1f83d-0"
                })(["width:100%;height:100%;border:none;outline:none;", ";font-family:", ";background:#ffffff;animation:", ' 0.5s;font-size:16px;&::-webkit-input-placeholder,&::placeholder{font-weight:200;color:#7c7c7c;}user-select:initial;&::before,&::after{user-select:initial;}&::-webkit-outer-spin-button,&::-webkit-inner-spin-button{-webkit-appearance:none;margin:0;}&[type="number"]{-moz-appearance:textfield;}', ";"], e => e.isRTL ? "padding-left: 20px;" : "padding-right: 20px;", e => e.font ? e.font : `${d.Tf.defaultRegular}`, p, e => e.isRTL ? "direction: rtl;" : ""),
                c = (0, r.i7)(["from{transform:translate3d(-30%,0,0);}to{transform:translate3d(0,0,0);}"]),
                h = r.Ay.div.withConfig({
                    componentId: "sc-1ca1f83d-1"
                })(["", ";width:", ";transition:width 500ms ease-in-out;animation:", " 0.5s;position:relative;letter-spacing:1px;", ""], e => e.isRTL ? "right: 0;" : "left: 0;", e => e.isVisible ? "fit-content" : "0px", c, e => !e.isCheckout && (0, r.AH)(["@media screen and (min-width:768px) and (max-width:1439px){font-size:1vw;line-height:1.9vw;}@media screen and (max-width:1300px) and (max-height:900px) and (orientation:landscape){font-size:14px;line-height:24px;}"])),
                g = r.Ay.div.withConfig({
                    componentId: "sc-1ca1f83d-2"
                })(["position:absolute;", ";cursor:pointer;height:13px;width:18px;font-size:18px;display:flex;align-items:center;justify-content:center;top:40%;@media screen and (min-width:768px) and (max-width:1439px){top:29%;}"], e => e.isRTL ? "left: 10px;" : "right: 10px;"),
                u = r.Ay.span.withConfig({
                    componentId: "sc-1ca1f83d-3"
                })(["display:block;width:25px;height:1px;background-color:var(--black);transform:rotate(-60deg);position:absolute;"]),
                m = ({
                    value: e,
                    font: i = d.Tf.defaultRegular,
                    type: t = "text",
                    onChange: r,
                    placeholder: a = "",
                    children: p,
                    onKeyUpChange: c,
                    onBlur: m,
                    maxLength: f,
                    name: b,
                    onKeyPress: w,
                    isRTL: C,
                    autoFoc: y,
                    isCheckout: T,
                    inputMode: v
                }) => {
                    let [E, j] = (0, n.useState)(t !== l.F.password);
                    return (0, o.jsxs)(o.Fragment, {
                        children: [(0, o.jsx)(h, {
                            isVisible: !!p,
                            isCheckout: T,
                            isRTL: C,
                            children: p
                        }), (0, o.jsx)(x, {
                            isRTL: C,
                            value: e || "",
                            onChange: r,
                            placeholder: a,
                            type: E && t === l.F.password ? l.F.text : t,
                            onKeyUp: c,
                            onBlur: m,
                            maxLength: f,
                            name: b,
                            onKeyPress: w,
                            font: i,
                            autoFocus: y,
                            ...v && {
                                inputMode: v
                            }
                        }), e && t === l.F.password && (0, o.jsx)(g, {
                            isRTL: C,
                            onClick: function() {
                                j(e => !e)
                            },
                            children: E ? (0, o.jsxs)(o.Fragment, {
                                children: [(0, o.jsx)(u, {}), (0, o.jsx)(s(), {})]
                            }) : (0, o.jsx)(s(), {})
                        })]
                    })
                }
        },
        82484: (e, i, t) => {
            t.d(i, {
                y: () => c
            });
            var o = t(37876),
                n = t(14232),
                r = t(86624),
                a = t(98292),
                s = t(12983);
            let d = a.Ay.div.attrs({
                    "data-auth-slot": "field"
                }).withConfig({
                    componentId: "sc-4460e0f3-0"
                })(["", ";display:flex;flex-direction:row;align-items:center;padding:", ";gap:", ";width:", ";background:", ";", " flex:none;align-self:stretch;flex-grow:0;position:relative;background:", ";align-items:center;", ""], e => e.isRTL ? "direction: rtl;" : e.forceLTR ? "direction: ltr;" : "", e => e.isCompact ? "0 16px" : "16px", e => e.gapZero ? "0" : "8px", e => e.fullWidth ? "100%" : "431px", e => e.otpField ? "" : e.background ? ? "#FFFFFF", e => e.isBoundary ? `
		height: ${e.line?`${54*e.line}px`:"54px"};
		border: 1px solid ${e.inputFieldBorderColor??"#E2E2EE"};
		box-shadow: 0px 1px 2px rgba(16, 24, 40, 0.05);
		border-radius: ${e.inputFieldBorderRadius??"12px"};
	` : "", e => e.isMobileView ? "var(--white)" : "", e => !e.isCheckout && (0, a.AH)(["@media screen and (min-width:768px) and (max-width:1439px){height:3vw;padding:0.4vw 0.6vw;input{font-size:1vw;}}@media screen and (max-width:1300px) and (max-height:900px) and (orientation:landscape){height:36px;padding:5px 6px;border-radius:10px;input{font-size:12px;}}"])),
                l = (0, a.Ay)(r.CS.div).withConfig({
                    componentId: "sc-4460e0f3-1"
                })(["font-family:", ";display:flex;flex-direction:column;align-items:flex-start;width:100%;font-size:16px;"], e => e.font),
                p = a.Ay.label.withConfig({
                    componentId: "sc-4460e0f3-2"
                })(["font-style:normal;font-weight:400;font-size:16px;line-height:24px;letter-spacing:-0.02em;color:var(--text);margin-bottom:8px;"]),
                x = (0, a.Ay)(r.CS.div).withConfig({
                    componentId: "sc-4460e0f3-3"
                })(["font-style:normal;font-weight:400;font-size:12px;line-height:12px;letter-spacing:-0.02em;color:", ";margin:", ";padding:10px 4px 4px 4px;width:100%;", " @media screen and (max-width:767px){margin:", ";margin:", ";line-height:16px;}", " ", ";", ";"], e => e.isError ? "var(--error)" : e.isForgotPassword ? "var(--vivid-green-100)" : e.inputFieldTextColor ? ? "var(--dark-blue-75)", e => e.isError ? e.isMobileView ? "8px 0px" : "0px auto 6px" : "4px auto", e => e.isCheckout && (0, a.AH)(["margin-bottom:0px;}"]), e => (e.isCheckout, "0px auto 6px"), e => e.isError ? "0px auto 16px" : "0px auto 6px", e => !e.isCheckout && (0, a.AH)(["@media screen and (min-width:768px) and (max-width:1439px){margin:", ";font-size:10px;padding-top:0px;}@media screen and (max-width:1300px) and (max-height:900px) and (orientation:landscape){margin:", ";font-size:10px;padding-top:0px;}"], e.isMobileView ? "8px 0px" : "6px auto", e.isMobileView ? "8px 0px" : "6px auto"), e => e.isCompact ? "margin: 10px auto;" : "", e => e.isMobileView ? "padding-bottom: 2px" : ""),
                c = ({
                    isCheckout: e,
                    isMobileView: i,
                    font: t = s.Tf.defaultRegular,
                    children: a,
                    label: c = "",
                    subText: h = "",
                    isError: g = !1,
                    isFullWidth: u = !1,
                    line: m = 1,
                    isBoundary: f = !0,
                    otpField: b = !1,
                    forceLTR: w,
                    isCompact: C = !1,
                    isForgotPassword: y,
                    gapZero: T = !1,
                    background: v,
                    inputFieldBorderRadius: E,
                    inputFieldBorderColor: j,
                    inputFieldTextColor: k,
                    isRTL: A
                }) => {
                    let S = (0, r.zh)({
                        from: {
                            transform: "translate3d(-30%, 0, 0)"
                        },
                        to: {
                            transform: "translate3d(0, 0, 0)"
                        }
                    });
                    (0, n.useEffect)(() => {
                        B.start({
                            opacity: g ? 1 : +!!y
                        })
                    }, [g]);
                    let [I, B] = (0, r.zh)(() => ({
                        opacity: +!!y,
                        config: {
                            duration: 1e3
                        }
                    }));
                    return (0, o.jsxs)(l, {
                        font: t,
                        style: S,
                        children: [c && (0, o.jsx)(p, {
                            children: c
                        }), (0, o.jsx)(d, {
                            isCheckout: e,
                            gapZero: T,
                            isCompact: C,
                            otpField: b,
                            isMobileView: i,
                            fullWidth: u,
                            line: m,
                            isBoundary: f,
                            forceLTR: w,
                            background: v,
                            inputFieldBorderRadius: E,
                            inputFieldBorderColor: j,
                            isRTL: A,
                            children: a || null
                        }), (0, o.jsx)(x, {
                            subText: h,
                            isCheckout: e,
                            isCompact: C,
                            style: I,
                            isError: g,
                            isMobileView: i,
                            isForgotPassword: y,
                            inputFieldTextColor: k,
                            children: h
                        })]
                    })
                }
        },
        90602: (e, i, t) => {
            t.d(i, {
                A: () => p
            });
            var o = t(37876),
                n = t(14232),
                r = t(46596),
                a = t(98292),
                s = t(12983);
            let d = a.Ay.input.withConfig({
                    componentId: "sc-5a7ae7e4-0"
                })(["display:flex;flex-direction:row;width:100%;height:56px;outline:none;background:", ";border:1px solid ", ";box-shadow:0px 1px 2px rgba(16,24,40,0.05);border-radius:8px;font-family:", ";font-style:normal;font-weight:400;font-size:20px;line-height:30px;color:", ";user-select:initial;&::before,&::after{user-select:initial;}letter-spacing:41px;padding-left:29px;border:1px solid ", ";border-radius:", ";", ""], e => e.isMobileView ? e.background ? ? "var(--white)" : "", e => e.inputFieldBorderColor ? ? "var(--light-purple-10)", s.Tf.defaultRegular, e => e.inputFieldTextColor ? ? e ? .theme ? .defaultColors ? .primaryMain, e => e.inputFieldBorderColor ? ? "rgb(226, 226, 238)", e => e.inputFieldBorderRadius ? ? "12px", e => !e.isCheckout && (0, a.AH)(["@media screen and (min-width:768px) and (max-width:1439px){height:3vw;}"])),
                l = a.Ay.div.withConfig({
                    componentId: "sc-5a7ae7e4-1"
                })(["display:flex;margin-left:-15px;min-width:200px;margin-top:-10px;margin-bottom:0px;@media screen and (min-width:768px){margin-bottom:-10px;}"]),
                p = ({
                    onChange: e,
                    autoSubmitOTP: i,
                    onKeyUpChange: t,
                    isCheckout: a,
                    background: s,
                    inputFieldBorderRadius: p,
                    inputFieldBorderColor: x,
                    inputFieldTextColor: c
                }) => {
                    let [h, g] = (0, n.useState)("");
                    return (0, n.useEffect)(() => {
                        4 === h.length && i && "function" == typeof i && i()
                    }, [h.length, i]), (0, o.jsx)(l, {
                        children: (0, o.jsx)(d, {
                            value: h,
                            type: r.F.text,
                            inputMode: "numeric",
                            onChange: function(i) {
                                (!i.target.value || i.target.value.length <= 4 && /^[0-9]+$/.test(i.target.value)) && (g(i.target.value), e("" === i.target.value ? "" : i.target.value))
                            },
                            onKeyUp: t,
                            autoComplete: "one-time-code",
                            isCheckout: a,
                            inputFieldBorderRadius: p,
                            inputFieldBorderColor: x,
                            inputFieldTextColor: c,
                            background: s
                        })
                    })
                }
        },
        97117: (e, i, t) => {
            t.d(i, {
                KT: () => l,
                SA: () => s,
                Y0: () => d,
                eM: () => x,
                iv: () => p,
                tD: () => r,
                yB: () => a
            });
            var o = t(98292),
                n = t(12983);
            let r = o.Ay.div.withConfig({
                    componentId: "sc-fa08b0c5-0"
                })(["color:#d90502;font-size:12px;padding:0px 0px 10px 0;font-weight:700;line-height:16px;letter-spacing:-0.02em;font-family:", ";font-weight:700;"], n.Tf.defaultBold),
                a = o.Ay.div.attrs({
                    "data-auth-slot": "info-text"
                }).withConfig({
                    componentId: "sc-fa08b0c5-1"
                })(["margin-bottom:24px;font-family:", ";font-style:normal;font-weight:400;font-size:", ";line-height:20px;letter-spacing:-0.03em;color:", ";display:flex;flex-wrap:wrap;align-items:center;&.checkoutSignUp{margin-top:20px;button{margin-left:5px;}}@media screen and (min-width:768px) and (max-width:1630px){font-size:12px;margin-bottom:18px;margin-top:5px;}@media screen and (min-width:768px) and (max-width:1439px){font-size:10px;margin-bottom:10px;margin-top:14px;button{font-size:10px;}}@media screen and (max-width:1300px) and (max-height:900px) and (orientation:landscape){margin-top:0px;font-size:10px;margin-bottom:10px;button{font-size:10px;}}@media screen and (max-width:767px){font-size:var(--fs-12);}"], n.Tf.defaultRegular, e => e.isMobileView ? "var(--fs-12)" : "var(--fs-14)", e => e.signTextColorInfoText ? ? "var(--text)"),
                s = o.Ay.div.withConfig({
                    componentId: "sc-fa08b0c5-2"
                })(["max-width:400px;width:400px;display:flex;flex-direction:column;align-items:flex-start;font-family:", ";", " ", ""], e => e.font, e => e.rightMargin && `
		margin-right: 32px;
	`, e => e.rightMargin && e.isRTL && `
		margin-right: 0;
		margin-left: 32px;
	`),
                d = o.Ay.div.withConfig({
                    componentId: "sc-fa08b0c5-3"
                })(["width:100%;display:flex;justify-content:space-around;"]),
                l = o.Ay.a.withConfig({
                    componentId: "sc-fa08b0c5-4"
                })(["text-decoration:underline !important;font-weight:700;cursor:pointer;color:", ";font-family:", ";padding-left:3px;font-size:14px;white-space:nowrap;@media screen and (min-width:768px) and (max-width:1439px){font-size:0.9vw;}@media screen and (max-width:1300px) and (max-height:900px) and (orientation:landscape){font-size:0.9vw;}@media screen and (max-width:767px){font-size:12px;}"], e => e.signSubTextColorInfoText ? ? "var(--text)", n.Tf.defaultBold),
                p = o.Ay.span.withConfig({
                    componentId: "sc-fa08b0c5-5"
                })(["font-family:", ";font-style:normal;font-weight:700;font-size:14px;line-height:20px;letter-spacing:-0.02em;color:", ";text-decoration:underline;cursor:pointer;margin-right:4px;@media screen and (min-width:768px) and (max-width:1439px){font-size:0.9vw;}"], n.Tf.defaultBold, e => e.signSubTextColorInfoText ? ? e ? .theme ? .defaultColors ? .primaryl1),
                x = o.Ay.div.withConfig({
                    componentId: "sc-fa08b0c5-6"
                })(["width:100%;margin-bottom:10px;"])
        },
        97879: (e, i, t) => {
            t.d(i, {
                Ay: () => u,
                hK: () => c
            });
            var o = t(37876);
            t(14232);
            var n = t(98292),
                r = t(11564),
                a = t.n(r),
                s = t(12983);
            let d = n.Ay.div.withConfig({
                    componentId: "sc-435fd0ff-0"
                })(["width:", ";background:", ";border-radius:12px;overflow:hidden;font-family:", ";input,div{animation:none;transform:none !important;transition:none;}#whatsapp-updates{div{transform:rotate(45deg) !important;}}#remove-button{height:56px;font-size:16px;border-radius:50px;}", ";@media screen and (min-width:768px) and (max-width:1439px){&#sign-up-form{h2{font-size:1.4vw;line-height:16px;}}#remove-button{height:auto;font-size:12px;}}@media screen and (max-width:1300px) and (max-height:900px) and (orientation:landscape){&#sign-up-form{h2{font-size:20px;line-height:24px;}}#remove-button{height:auto;font-size:12px;}}"], e => e.isMobileView ? "100%" : "472px", e => e.isMobileView ? e ? .theme ? .defaultColors ? .greenl2 : "var(--white)", e => e.font, e => e.cartSignUp ? "background: white;" : ""),
                l = n.Ay.div.withConfig({
                    componentId: "sc-435fd0ff-1"
                })(["width:", ";height:", ";display:flex;align-items:center;justify-content:", ";padding:", ";", " ", ";@media screen and (min-width:768px) and (max-width:1439px){height:", ";}@media screen and (max-width:1300px) and (max-height:900px) and (orientation:landscape){height:", ";}"], e => e.isMobileView ? "100%" : "", e => e.isMobileView ? "" : "94px", e => e.isMobileView ? "space-between" : "", e => e.isMobileView ? "20px 16px 0 16px" : "", e => e.isSignUp && !e.noMargin && (0, n.AH)(["width:100%;margin-right:", ";"], e.isRTL ? "104px" : ""), e => e.cartSignUp ? "padding:0;" : "", e => e.isMobileView ? "" : "54px", e => e.isMobileView ? "" : "62px"),
                p = n.Ay.div.withConfig({
                    componentId: "sc-435fd0ff-2"
                })(["padding:", ";display:flex;flex-direction:column;align-items:flex-start;width:100%;@media screen and (min-width:768px) and (max-width:1439px){padding:", ";}@media screen and (max-width:1300px) and (max-height:900px) and (orientation:landscape){padding:", ";}overflow-y:", ";", ";"], e => e.isMobileView ? "20px 16px" : "0px 48px 10px 48px", e => e.isMobileView ? "20px 16px" : "0px 48px 15px 48px", e => e.isMobileView ? "20px 16px" : "0px 48px 10px 48px", e => e.isMobileView ? "scroll" : "", e => e.cartSignUp ? "padding: 20px 0;" : ""),
                x = n.Ay.div.withConfig({
                    componentId: "sc-435fd0ff-3"
                })(["background-color:var(--white);display:flex;justify-content:center;align-items:center;padding:8px;width:40px;height:40px;border-radius:50%;position:", ";top:", ";right:", ";left:", ";cursor:pointer;@media screen and (min-width:768px) and (max-width:1439px){top:", ";}@media screen and (max-width:1300px) and (max-height:900px) and (orientation:landscape){top:", ";}"], e => e.isMobileView ? "relative" : "absolute", e => e.isMobileView ? "" : "24px", e => e.isMobileView || e.isRTL ? "" : "24px", e => e.isMobileView ? "" : e.isRTL ? "24px" : "", e => e.isMobileView ? "" : "8px", e => e.isMobileView ? "" : "12px"),
                c = n.Ay.div.withConfig({
                    componentId: "sc-435fd0ff-4"
                })(["width:100%;height:24px;"]),
                h = n.Ay.h2.withConfig({
                    componentId: "sc-435fd0ff-5"
                })(["font-family:", ";font-style:normal;font-weight:400;font-size:24px;line-height:36px;letter-spacing:-0.02em;color:", ";margin:", ";@media screen and (max-width:767px){font-size:22px;}"], s.Tf.lkSerifNormal, e => e.signUpTextColorHead ? ? "var(--text)", e => e.isMobileView ? "0" : "0 0 0 48px"),
                g = n.Ay.div.withConfig({
                    componentId: "sc-435fd0ff-6"
                })(["height:", ";width:100%;display:flex;flex-direction:column;align-items:center;padding:0px;", ";"], e => e.isMobileView ? "calc(100vh - 50px)" : "100%", e => e.cartSignUp ? "height: 100%;" : ""),
                u = ({
                    isMobileView: e,
                    id: i,
                    font: t,
                    onClose: n,
                    createAccountText: r,
                    children: s,
                    isRTL: c = !1,
                    isSignUp: u,
                    noMargin: m = !1,
                    cartSignUp: f = !1,
                    signUpTextColorHead: b,
                    closeIconShow: w = !0
                }) => (0, o.jsx)(d, {
                    id: i,
                    font: t,
                    isMobileView: e,
                    cartSignUp: f,
                    children: (0, o.jsxs)(g, {
                        isMobileView: e,
                        cartSignUp: f,
                        children: [(0, o.jsxs)(l, {
                            isRTL: c,
                            isSignUp: u,
                            noMargin: m,
                            isMobileView: e,
                            cartSignUp: f,
                            children: [(0, o.jsx)(h, {
                                signUpTextColorHead: b,
                                isMobileView: e,
                                children: r
                            }), w && (0, o.jsx)(x, {
                                isRTL: c,
                                onClick: n,
                                isMobileView: e,
                                tabIndex: 0,
                                children: (0, o.jsx)(a(), {})
                            })]
                        }), (0, o.jsx)(p, {
                            isMobileView: e,
                            cartSignUp: f,
                            children: s
                        })]
                    })
                })
        },
        97892: (e, i, t) => {
            t.d(i, {
                A: () => r
            });
            var o = t(37876),
                n = t(14232);
            let r = ({
                setRecaptchaInDom: e,
                setisCaptchaMounted: i
            }) => ((0, n.useEffect)(() => (e && "function" == typeof e && e(!0), () => {
                e && "function" == typeof e && e(!1), i && "function" == typeof i && i(!1)
            }), []), (0, o.jsx)("div", {}))
        }
    }
]);