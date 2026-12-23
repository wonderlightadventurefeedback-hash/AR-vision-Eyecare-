"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [2319, 60772, 78005], {
        5408: (e, t, a) => {
            a.r(t), a.d(t, {
                default: () => H
            });
            var n = a(37876),
                i = a(14232),
                r = a(18847),
                o = a.n(r),
                s = a(11564),
                l = a.n(s),
                d = a(98854),
                f = a(98477),
                c = a(89099),
                p = a(7818),
                u = a(98292);
            let h = u.Ay.div.withConfig({
                    componentId: "sc-3e421095-0"
                })(["position:relative;background-color:", ";width:100%;height:100%;display:flex;flex-direction:column;overflow-y:scroll;overflow-x:hidden;"], e => e.isExpanded ? "#fff" : "#f4f4f4"),
                g = u.Ay.button.withConfig({
                    componentId: "sc-3e421095-1"
                })(["color:black;border:none;cursor:pointer;font-size:16px;position:absolute;top:10px;right:10px;z-index:999999;border-radius:8px;align-items:center;display:flex;background:transparent;flex-direction:column;gap:4px;", ""], ({
                    isExpanded: e,
                    voiceOpen: t
                }) => !e && t && "right: 80px; top: 50%; transform: translate(0, -50%);"),
                x = u.Ay.div.withConfig({
                    componentId: "sc-3e421095-2"
                })(["flex:1;"]),
                m = u.Ay.div.withConfig({
                    componentId: "sc-3e421095-3"
                })(["font-size:16px;line-height:1.6;height:100%;"]),
                y = u.Ay.img.withConfig({
                    componentId: "sc-3e421095-4"
                })(["width:", ";"], e => e.widthPx);
            var w = a(42526),
                b = a(68647),
                v = a(58464),
                k = a(70303);
            let C = ({
                children: e,
                show: t,
                voiceOpen: a,
                modalHeight: r
            }) => {
                let [o, s] = (0, i.useState)(!1), l = (0, i.useRef)(!1), f = (0, d.d4)(e => e.pageInfo), u = (0, d.d4)(e => e.userInfo), C = (0, i.useRef)(null), [I, S] = (0, i.useState)({
                    x: 0,
                    y: 0
                }), [j, A] = (0, i.useState)({
                    left: 0,
                    top: 0,
                    right: 0,
                    bottom: 0
                }), E = 16 * !a, L = a ? .9 * window.innerWidth : 150, T = a ? 64 : 240;
                (0, i.useEffect)(() => {
                    {
                        let e = () => {
                            A({
                                left: 0,
                                top: 0,
                                right: window.innerWidth - L,
                                bottom: window.innerHeight - T - 20
                            })
                        };
                        return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e)
                    }
                }, [a, L, T]), (0, i.useEffect)(() => {
                    o || S({
                        x: window.innerWidth - L - E,
                        y: window.innerHeight - T - 114
                    })
                }, [a, L, T, E, 114]);
                let P = (e, t) => {
                    (0, w.OV)({
                        eventName: "cta_click",
                        pageInfo: f,
                        userInfo: u,
                        pageName: "product-detail-page",
                        ctaFlowAndPageName: t,
                        ctaName: e
                    })
                };
                (0, i.useEffect)(() => {
                    s(t), l.current = t
                }, [t]), (0, i.useEffect)(() => {
                    if ("u" > typeof document) return t && o ? document.body.style.overflow = "hidden" : document.body.style.overflow = "auto", () => {
                        document.body.style.overflow = "auto"
                    }
                }, [t, o]), (0, i.useEffect)(() => {
                    let e = () => {
                        l.current && (s(e => {
                            let t = !e;
                            return l.current = t, t
                        }), P(o ? "pip-to-full-toggle" : "pip-toggle", a ? "audio-chat-screen" : "video-chat-screen"))
                    };
                    return c.Router.events.on("routeChangeStart", e), () => {
                        c.Router.events.off("routeChangeStart", e)
                    }
                }, []);
                let z = i.Children.map(e, e => i.isValidElement(e) ? i.cloneElement(e, {
                    isExpanded: o,
                    modalHeight: r
                }) : e);
                return (0, n.jsx)("div", {
                    style: {
                        position: "fixed",
                        width: "100%",
                        height: "100%",
                        top: 0,
                        left: 0,
                        pointerEvents: "none",
                        zIndex: 999998
                    },
                    children: (0, n.jsx)(p.A, {
                        nodeRef: C,
                        disabled: o,
                        onStop: (e, t) => {
                            S({
                                x: t.x,
                                y: t.y
                            })
                        },
                        bounds: j,
                        position: o ? {
                            x: 0,
                            y: 0
                        } : I,
                        cancel: ".expand-button",
                        children: (0, n.jsx)("div", {
                            ref: C,
                            style: o ? {
                                position: "absolute",
                                height: `${r}px`,
                                width: "100vw",
                                top: 0,
                                left: 0,
                                bottom: 0,
                                right: 0,
                                overflowX: "hidden",
                                overflowY: "scroll",
                                boxShadow: "none",
                                borderRadius: "0px",
                                backgroundColor: "white",
                                zIndex: 999999,
                                cursor: "default",
                                pointerEvents: "auto",
                                touchAction: "auto"
                            } : {
                                position: "absolute",
                                height: a ? "64px" : "240px",
                                width: a ? "90vw" : "150px",
                                bottom: "auto",
                                right: "auto",
                                overflowX: "hidden",
                                overflowY: "scroll",
                                boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.3)",
                                borderRadius: "15px",
                                backgroundColor: "white",
                                zIndex: 999999,
                                cursor: "move",
                                pointerEvents: "auto",
                                touchAction: "none"
                            },
                            children: (0, n.jsxs)(h, {
                                isExpanded: o,
                                children: [(0, n.jsx)("div", {
                                    className: "expand-button",
                                    onClick: e => {
                                        e.stopPropagation(), s(e => {
                                            let t = !e;
                                            return l.current = t, t
                                        }), P(o ? "pip-to-full-toggle" : "pip-toggle", a ? "audio-chat-screen" : "video-chat-screen")
                                    },
                                    style: {
                                        zIndex: 1e6,
                                        cursor: "pointer",
                                        pointerEvents: "auto"
                                    },
                                    children: (0, n.jsxs)(g, {
                                        isExpanded: o,
                                        voiceOpen: a,
                                        children: [(0, n.jsx)(y, {
                                            widthPx: o ? "48px" : "",
                                            src: o ? "/static5.lenskart.com/media/uploads/Switch_3x_(1).png" : "/static1.lenskart.com/media/desktop/img/24h/dec/Mobile%20Comp/Maximise%20OFF%20Small.svg",
                                            alt: "Expand Button",
                                            title: "Expand Button"
                                        }), (0, n.jsx)(b.default, {
                                            fontType: v.k.extraSmall,
                                            label: o ? "Minimise" : "",
                                            design: (0, k.t$)("#fff")
                                        })]
                                    })
                                }), (0, n.jsx)(x, {
                                    children: (0, n.jsx)(m, {
                                        children: z
                                    })
                                })]
                            })
                        })
                    })
                })
            };
            var I = a(73955),
                S = a(98546),
                j = a(20911),
                A = a(46950),
                E = a(40933),
                L = a(7644),
                T = a(64196);
            let P = o()(() => Promise.all([a.e(54587), a.e(91755), a.e(67749), a.e(34886)]).then(a.bind(a, 60588)), {
                    loadableGenerated: {
                        webpack: () => [60588]
                    },
                    ssr: !1
                }),
                z = o()(() => Promise.all([a.e(2230), a.e(25216), a.e(82909), a.e(67749), a.e(83894)]).then(a.bind(a, 42725)), {
                    loadableGenerated: {
                        webpack: () => [42725]
                    },
                    ssr: !1
                }),
                R = o()(() => Promise.all([a.e(22476), a.e(54587), a.e(88893), a.e(82909), a.e(67749), a.e(8147), a.e(15413)]).then(a.bind(a, 15463)), {
                    loadableGenerated: {
                        webpack: () => [15463]
                    },
                    ssr: !1
                }),
                B = o()(() => Promise.all([a.e(22476), a.e(54587), a.e(88893), a.e(82909), a.e(67749), a.e(8147), a.e(53630)]).then(a.bind(a, 92551)), {
                    loadableGenerated: {
                        webpack: () => [92551]
                    },
                    ssr: !1
                }),
                D = o()(() => Promise.all([a.e(67749), a.e(61767), a.e(8147), a.e(34143)]).then(a.bind(a, 90587)), {
                    loadableGenerated: {
                        webpack: () => [90587]
                    },
                    ssr: !1
                }),
                O = o()(() => Promise.all([a.e(91755), a.e(57021)]).then(a.bind(a, 68926)), {
                    loadableGenerated: {
                        webpack: () => [68926]
                    },
                    ssr: !1
                });

            function F() {
                let e = (0, d.wA)(),
                    t = (0, d.d4)(e => e.pageInfo),
                    a = (0, d.d4)(e => e.userInfo),
                    r = (0, d.d4)(e => e.userInfo.mobileNumber),
                    o = (0, d.d4)(e => (0, I.L)(e).chatTokenGeneration.data),
                    s = (0, d.d4)(e => e.userInfo.userDetails),
                    c = (0, d.d4)(e => (0, I.L)(e).assistanceConfigData),
                    [p, u] = (0, i.useState)(!1),
                    [h, g] = (0, i.useState)(!1),
                    [x, m] = (0, i.useState)(!1),
                    [y, b] = (0, i.useState)(""),
                    [v, S] = (0, i.useState)(window.innerWidth),
                    [F, H] = (0, i.useState)(window.innerHeight),
                    [M, G] = (0, i.useState)(!1),
                    [$, N] = (0, i.useState)(!1),
                    W = t => {
                        r && e((0, j.getChatToken)({
                            sessionId: a.sessionId,
                            body: {
                                telephone: r ? .toString()
                            },
                            type: t
                        }))
                    };
                (0, i.useEffect)(() => {
                    x && !o && W("chat")
                }, [W, o, x]), (0, i.useEffect)(() => (V(), window.addEventListener("resize", V, {
                    passive: !0
                }), () => {
                    window.removeEventListener("resize", V)
                }), []);
                let V = () => {
                        H(window.innerHeight), S(window.innerWidth)
                    },
                    _ = (0, i.useCallback)(() => {
                        p && u(!1), h && g(!1), x && m(!1), e((0, j.videoDisconnect)())
                    }, [p, h, x, e]),
                    X = c ? .isPdpAssistedEnabled && (0, k.RU)(c ? .operationalHours ? .start, c ? .operationalHours ? .end) && (c ? .userGroupId && ((s ? .groups || []) ? .find(e => e.groupName === c ? .userGroupId) ? .groupName || null) || !c ? .userGroupId),
                    U = (e, n, i) => {
                        (0, T.viewPromotion)(t.country, a.isLogin, a.sessionId, e, n, i, "", "", "", "", "", t.id ? .toString(), "", "", "")
                    },
                    J = (0, i.useCallback)((e, n, i) => {
                        (0, T.selectPromotion)(t.country, a.isLogin, a.sessionId, e, n, i, "", "", "", "", "", t.id ? .toString(), "", "", "", 0, "")
                    }, [t.country, t.id, a.isLogin, a.sessionId]);
                (0, i.useEffect)(() => {
                    "boolean" == typeof !!X && (X && U("assist-floater-cta", "assist-floater-cta", "clarity-product-detail-page"), e((0, j.updateFloaterVisibleStatus)(!!X)))
                }, [X]), (0, i.useEffect)(() => {
                    x && U("agent-connecting-chat", "agent-connecting-chat", "chat-screen")
                }, [x]);
                let Y = () => {
                        m(!1), (0, w.OV)({
                            eventName: "cta_click",
                            pageInfo: t,
                            userInfo: a,
                            pageName: "product-detail-page",
                            ctaFlowAndPageName: "chat-screen",
                            ctaName: "close-text-chat"
                        })
                    },
                    Z = "u" > typeof document ? document.getElementById("agora-portal") : null;
                return X && Z ? (0, f.createPortal)((0, n.jsxs)(n.Fragment, {
                    children: [(0, n.jsx)(P, {
                        openVideoChat: () => u(!0),
                        openVoiceChat: () => g(!0),
                        openChat: () => m(!0),
                        isPocOpen: p || h || x,
                        hideFloater: t.pageType !== L.P2.PDP,
                        toastMessage: y,
                        setToastMessage: b,
                        assistanceConfigData: c,
                        setOpenInputSheet: G,
                        setProceedClicked: N,
                        proceedClicked: $
                    }), (p || h) && (0, n.jsxs)(C, {
                        show: p || h,
                        voiceOpen: h,
                        modalHeight: F,
                        children: [p && (0, n.jsx)(B, {
                            closeAssistance: _,
                            openChat: () => m(!0),
                            setToastMessage: b
                        }), h && (0, n.jsx)(R, {
                            closeAssistance: _,
                            openChat: () => m(!0),
                            setToastMessage: b
                        })]
                    }), (0, n.jsx)(O, {
                        show: x,
                        onBackdropClick: () => m(!1),
                        showCrossIcon: !1,
                        top: "0%",
                        padding: "0 0 16px",
                        backdropZIndex: 1e4,
                        children: (0, n.jsxs)(n.Fragment, {
                            children: [(0, n.jsxs)(A.Ye, {
                                padding: "0 16px 0",
                                children: [(0, n.jsx)(E.zy, {
                                    padding: "14px 0",
                                    children: c ? .locale ? .CHAT_WITH_EXPERT
                                }), (0, n.jsx)("button", {
                                    "data-cy": "bottomSheetCloseButtonDataCy",
                                    onClick: Y,
                                    onKeyDown: Y,
                                    children: (0, n.jsx)(l(), {})
                                })]
                            }), x && (0, n.jsx)(z, {
                                modalWidth: v,
                                modalHeight: F
                            })]
                        })
                    }), M && (0, n.jsx)(D, {
                        openInputSheet: M,
                        setOpenInputSheet: G,
                        setProceedClicked: N,
                        assistanceConfigData: c,
                        viewPromotionHelper: U,
                        selectPromotionHelper: J
                    })]
                }), Z) : null
            }
            let H = function() {
                return (0, S.w)("arExtras") ? (0, n.jsx)(F, {}) : null
            }
        },
        12983: (e, t, a) => {
            a.d(t, {
                F1: () => y,
                IK: () => g,
                Tf: () => u,
                Xe: () => h,
                Yc: () => m,
                jW: () => w,
                mY: () => x,
                oH: () => p,
                oh: () => b
            });
            var n, i, r, o, s, l, d, f, c, p = ((n = {}).small = "small", n.medium = "medium", n.large = "large", n.extraLarge = "extraLarge", n),
                u = ((i = {}).sans = "var(--font-sans)", i.serif = "var(--font-serif)", i.lkSansBold = "var(--font-default-bold)", i.lkSansHairline = "var(--font-default)", i.lkSansMedium = "var(--font-default-medium)", i.lkSansRegular = "var(--font-default)", i.plusJakartaSans = "var(--font-default)", i.defaultHeavy = "var(--font-default-extrabold)", i.defaultLight = "var(--font-default)", i.defaultBook = "var(--font-default)", i.rajdhaniRegular = "var(--font-default)", i.lkSerifNormal = "var(--font-default)", i.plusJakartaSansMedium = "var(--font-default-medium)", i.PlusJakartaSansBold = "var(--font-default-bold)", i.plusJakartaSansBoldItalic = "var(--font-default-bold)", i.plusJakartaSansExtraBoldItalic = "var(--font-default-bold)", i.jakartaSansBold = "var(--font-default-bold)", i.lyyraStandardBlack = "var(--font-lyyra-standard-black)", i.lyyraStandardBlackItalic = "var(--font-lyyra-standard-black-italic)", i.lyyraStandardBold = "var(--font-lyyra-standard-bold)", i.lyyraStandardBoldItalic = "var(--font-lyyra-standard-bold-italic)", i.lyyraStandardLight = "var(--font-lyyra-standard-light)", i.lyyraStandardLightItalic = "var(--font-lyyra-standard-light-italic)", i.lyyraStandardMedium = "var(--font-lyyra-standard-medium)", i.lyyraStandardMediumItalic = "var(--font-lyyra-standard-medium-italic)", i.lyyraStandardRegular = "var(--font-lyyra-standard-regular)", i.lyyraStandardRegularItalic = "var(--font-lyyra-standard-regular-italic)", i.defaultExtraBold = "var(--font-default-extrabold)", i.defaultBold = "var(--font-default-bold)", i.defaultMedium = "var(--font-default-medium)", i.defaultRegular = "var(--font-default)", i),
                h = ((r = {}).primary = "primary", r.secondary = "secondary", r.msitePrimary = "msitePrimary", r.disableSignInColor = "disableSignInColor", r.signInPrimary = "signInPrimary", r.JJPrimary = "JJPrimary", r),
                g = ((o = {}).INR = "₹", o.SGD = "S$", o.AED = "AED", o.USD = "$", o.SA = "SAR", o.TH = "฿", o),
                x = ((s = {}).golden = "var(--gold-l-2)", s.blue = "var(--ocean-blue-l-2)", s.grey = "#EEEEF5", s),
                m = ((l = {}).background = "background", l.border = "border", l.tertiary = "tertiary", l),
                y = ((d = {}).password = "password", d.text = "text", d.number = "number", d),
                w = ((f = {}).EMAIL = "email", f.PHONE = "phone", f),
                b = ((c = {}).MOBILE = "mobilesite", c.TAB = "tab", c.DESKTOP = "desktop", c)
        },
        20911: (e, t, a) => {
            a.r(t), a.d(t, {
                default: () => S,
                disconnect: () => x,
                getChatToken: () => c,
                getVideoToken: () => f,
                setChannel: () => h,
                setLocalBAssistMounted: () => C,
                setLocalBAssistProps: () => I,
                setToken: () => u,
                setUsername: () => g,
                updateAssistanceConfigData: () => b,
                updateFeedbackOptions: () => k,
                updateFloaterVisibleStatus: () => w,
                updateOfferStrip: () => v,
                updateTokenLoading: () => m,
                videoDisconnect: () => y
            });
            var n = a(18486),
                i = a(83348),
                r = a(57060),
                o = a(4193),
                s = a(41255),
                l = a(60671),
                d = a(85452);
            let f = (0, i.zD)("getVideoToken", async (e, t) => {
                    t.dispatch(m(!0));
                    let a = new n.Wn("https://api-gateway.juno.lenskart.com");
                    a.sessionToken = e.sessionId, a.setHeaders(l.NR), a.setMethod(s.X.POST);
                    let i = new n.Ae({ ...e.body
                        }),
                        {
                            data: r,
                            error: d
                        } = await (0, o.agoraVideoCred)(a, i);
                    try {
                        if (!d.isError) return {
                            data: r,
                            type: e.type
                        };
                        return []
                    } catch (e) {
                        return e
                    }
                }),
                c = (0, i.zD)("getChatToken", async e => {
                    let t = new n.Wn("https://api-gateway.juno.lenskart.com");
                    t.sessionToken = e.sessionId, t.setHeaders(l.NR), t.setMethod(s.X.POST);
                    let a = new n.Ae({ ...e.body
                        }),
                        {
                            data: i,
                            error: o
                        } = await (0, r.agoraChatCred)(t, a);
                    try {
                        if (!o.isError) return {
                            data: i,
                            type: e.type
                        };
                        return {
                            error: !0
                        }
                    } catch (e) {
                        return {
                            error: !0
                        }
                    }
                }),
                p = (0, i.Z0)({
                    name: "agora",
                    initialState: d.m9,
                    reducers: {
                        setToken: (e, t) => {
                            e.token = t.payload
                        },
                        setChannel: (e, t) => {
                            e.channel = t.payload
                        },
                        setUsername: (e, t) => {
                            e.username = t.payload
                        },
                        disconnect: e => {
                            e.isConnected = !1, e.channel = null, e.token = null, e.username = null
                        },
                        videoDisconnect: e => {
                            e.tokenGeneration = d.m9.tokenGeneration
                        },
                        updateTokenLoading: (e, t) => {
                            e.tokenGeneration.isLoading = t.payload
                        },
                        updateFloaterVisibleStatus: (e, t) => {
                            e.isFloaterVisible = t.payload
                        },
                        updateAssistanceConfigData: (e, t) => {
                            e.assistanceConfigData = t.payload
                        },
                        updateOfferStrip: (e, t) => {
                            e.isOfferStrip = t.payload
                        },
                        updateFeedbackOptions: (e, t) => {
                            e.feedbackOptions = t.payload
                        },
                        setLocalBAssistMounted: (e, t) => {
                            e.isLocalBAssistMounted = t.payload
                        },
                        setLocalBAssistProps: (e, t) => {
                            e.localBAssistProps = t.payload
                        }
                    },
                    extraReducers: e => {
                        e.addCase(f.fulfilled, (e, t) => {
                            e.isConnected = !0, e.tokenGeneration.data = t.payload.data.result, e.tokenGeneration.type = t.payload.type, e.tokenGeneration.isLoading = !1
                        }), e.addCase(c.fulfilled, (e, t) => {
                            t.payload ? .error ? e.chatTokenGeneration.error = t.payload.error : (e.isConnected = !0, e.chatTokenGeneration.data = t.payload.data.result, e.chatTokenGeneration.type = t.payload.type, e.tokenGeneration.isLoading = !1, e.chatTokenGeneration.error = !1)
                        })
                    }
                }),
                {
                    setToken: u,
                    setChannel: h,
                    setUsername: g,
                    disconnect: x,
                    updateTokenLoading: m,
                    videoDisconnect: y,
                    updateFloaterVisibleStatus: w,
                    updateAssistanceConfigData: b,
                    updateOfferStrip: v,
                    updateFeedbackOptions: k,
                    setLocalBAssistMounted: C,
                    setLocalBAssistProps: I
                } = p.actions,
                S = p.reducer
        },
        24239: (e, t, a) => {
            a.r(t), a.d(t, {
                Heading: () => s,
                default: () => l
            });
            var n = a(37876);
            a(14232);
            var i = a(58464),
                r = a(82214),
                o = a(98292);
            let s = o.Ay.h1.withConfig({
                    componentId: "sc-c720f004-0"
                })(["font-family:", ";font-size:", "px;line-height:", "px;font-weight:", ";color:", ";", " ", ""], r.Tf.defaultRegular, e => e.sizeObj.fs, e => e.sizeObj.lh, e => e.sizeObj.fw, e => e ? .design ? .textColor ? e.design.textColor : "inherit", e => e ? .preWrap && "white-space: pre-wrap;", ({
                    customStyles: e
                }) => e && (0, o.AH)(["", ""], e)),
                l = function({
                    fontType: e = i.k.large,
                    className: t,
                    label: a,
                    design: r,
                    footerHeading: o = !1,
                    preWrap: l,
                    customStyles: d,
                    elementTag: f
                }) {
                    let c = function(e, t) {
                        let a = "desktop".toLowerCase() === "desktop";
                        if (t) return a ? {
                            fs: 18,
                            lh: 24,
                            fw: 800,
                            as: "h1"
                        } : {
                            fs: 16,
                            lh: 22,
                            fw: 800,
                            as: "h1"
                        };
                        if (a) switch (e) {
                            case i.k.extraLarge:
                                return {
                                    fs: 36,
                                    lh: 44,
                                    fw: 800,
                                    as: "h1"
                                };
                            case i.k.large:
                                return {
                                    fs: 32,
                                    lh: 40,
                                    fw: 800,
                                    as: "h1"
                                };
                            case i.k.medium:
                                return {
                                    fs: 28,
                                    lh: 36,
                                    fw: 800,
                                    as: "h2"
                                };
                            case i.k.small:
                                return {
                                    fs: 24,
                                    lh: 30,
                                    fw: 800,
                                    as: "h3"
                                };
                            default:
                                return {
                                    fs: 36,
                                    lh: 44,
                                    fw: 800,
                                    as: "h1"
                                }
                        }
                        switch (e) {
                            case i.k.extraLarge:
                                return {
                                    fs: 32,
                                    lh: 40,
                                    fw: 800,
                                    as: "h1"
                                };
                            case i.k.large:
                                return {
                                    fs: 28,
                                    lh: 36,
                                    fw: 800,
                                    as: "h1"
                                };
                            case i.k.medium:
                                return {
                                    fs: 22,
                                    lh: 28,
                                    fw: 800,
                                    as: "h2"
                                };
                            case i.k.small:
                                return {
                                    fs: 18,
                                    lh: 24,
                                    fw: 800,
                                    as: "h3"
                                };
                            default:
                                return {
                                    fs: 32,
                                    lh: 40,
                                    fw: 800,
                                    as: "h1"
                                }
                        }
                    }(e, o);
                    return (0, n.jsx)(s, {
                        "data-cy": `plpHeadingTypography-${e}`,
                        preWrap: l,
                        className: t,
                        sizeObj: c,
                        as: f || c.as,
                        design: r,
                        customStyles: d,
                        children: a
                    })
                }
        },
        30817: (e, t, a) => {
            a.d(t, {
                O: () => n,
                Z: () => i
            });
            let n = {
                categoryData: null,
                categoryDataLoading: !0,
                productList: [],
                productListLoading: !1,
                filters: null,
                filtersLoading: !0,
                filtersError: !1,
                defaultParams: {
                    pageCount: 0,
                    pageSize: 0,
                    lastItemFrameSize: "",
                    fitWidgetCount: 0,
                    isHeroSizeAvailable: !1
                },
                otherParams: {},
                isRenderedOnce: !1,
                isDittoEnabled: !1,
                filterSelected: {},
                inlinePendingFilters: null,
                pendingFilters: null,
                panelPendingFilters: null,
                filterMapping: {},
                webUrl: "",
                stopPagination: !1,
                categoryCarouselData: {},
                clarityMetaData: {},
                defaultViewType: void 0,
                viewType: void 0,
                categoryType: "",
                categoryId: "",
                parentCatId: "",
                inlineFilter: null,
                isInlineFilterLoading: !1,
                isInlineFilterError: !1,
                isCyjWidgetLoading: !1,
                cyjData: [{
                    journeyMetadata: null,
                    cyjProductList: []
                }],
                customerFrameSizeScreen: {
                    isLoading: !1,
                    isError: !1,
                    frameSizeData: {}
                },
                pdpOverlayDismissNonce: 0
            };

            function i(e) {
                return e.categoryInfo ? ? n
            }
        },
        32369: (e, t, a) => {
            a.r(t), a.d(t, {
                Body: () => s,
                default: () => l
            });
            var n = a(37876);
            a(14232);
            var i = a(98292),
                r = a(58464),
                o = a(82214);
            let s = (0, i.Ay)(({
                    as: e = "p",
                    ...t
                }) => (0, n.jsx)(e, { ...t
                })).withConfig({
                    componentId: "sc-25e329de-0"
                })(["font-family:", ";font-size:", "px;line-height:", "px;font-weight:", ";color:", ";", ";", ""], e => e ? .fontFamily ? e.fontFamily : o.Tf.defaultRegular, e => e.sizeObj.fs, e => e.sizeObj.lh, e => e.sizeObj.fw, e => e ? .design ? .textColor ? e.design.textColor : "inherit", e => e ? .design ? .isStrikeThrough && "text-decoration: line-through", ({
                    customStyles: e
                }) => e && (0, i.AH)(["", ""], e)),
                l = function({
                    fontType: e = r.k.large,
                    className: t,
                    label: a,
                    design: i,
                    fontFamily: o,
                    customStyles: l,
                    footerSubHeading: d = !1,
                    elementTag: f = "p"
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
                    return (0, n.jsx)(s, {
                        "data-cy": `plpBodyTypography-${e}`,
                        title: "string" == typeof a ? a : void 0,
                        className: t,
                        sizeObj: c,
                        design: i,
                        fontFamily: o,
                        as: f || (d ? "h2" : "p"),
                        customStyles: l,
                        children: a
                    })
                }
        },
        40933: (e, t, a) => {
            a.d(t, {
                $P: () => i,
                EL: () => p,
                Ih: () => r,
                Ox: () => d,
                SE: () => y,
                Tl: () => l,
                WW: () => u,
                a2: () => g,
                bL: () => f,
                cu: () => o,
                lu: () => x,
                mV: () => m,
                n: () => w,
                rZ: () => h,
                tj: () => c,
                zy: () => s
            });
            var n = a(98292);
            let i = n.Ay.div.withConfig({
                componentId: "sc-f827c83f-0"
            })(["display:flex;flex-direction:row;justify-content:space-between;padding:", ";"], e => e.isPdpDesktopStyle ? "0 0 32px 0" : "16px 16px 4px");
            n.Ay.div.withConfig({
                componentId: "sc-f827c83f-1"
            })(["display:flex;overflow-x:auto;-ms-overflow-style:none;scrollbar-width:none;&::-webkit-scrollbar{display:none;}"]);
            let r = n.Ay.div.withConfig({
                    componentId: "sc-f827c83f-2"
                })(["display:flex;padding:2px 0px 4px 0px;align-items:center;border-bottom:1.5px dashed var(--primary-primary,var(--primary-primary-main));color:var(--primary-primary,var(--primary-primary-main));font-family:", ";font-size:12px;font-style:normal;font-weight:700;line-height:16px;margin-right:4px;"], e => e ? .theme ? .defaultFonts ? .defaultFontBold),
                o = n.Ay.div.withConfig({
                    componentId: "sc-f827c83f-3"
                })(["display:flex;align-items:center;"]),
                s = n.Ay.div.withConfig({
                    componentId: "sc-f827c83f-4"
                })(["color:", ";font-family:", ";font-size:18px;font-style:normal;font-weight:800;line-height:24px;", ";"], e => e.textColor ? e.textColor : e ? .theme ? .defaultColors ? .primaryMain, e => e ? .theme ? .defaultFonts ? .defaultFontExtraBold, e => e ? .padding && `padding: ${e?.padding}`);
            n.Ay.div.withConfig({
                componentId: "sc-f827c83f-5"
            })(["color:", ";font-family:", ";font-size:18px;font-style:normal;height:57px;display:flex;justify-content:space-between;padding-top:10px;font-weight:800;"], e => e ? .theme ? .defaultColors ? .primaryMain, e => e ? .theme ? .defaultFonts ? .defaultFontExtraBold);
            let l = n.Ay.div.withConfig({
                    componentId: "sc-f827c83f-6"
                })(["overflow:scroll;display:flex;flex-direction:column;height:100%;background:", ";padding-bottom:", ";"], e => e ? .backgroundColor ? ? "var(--neutrals-light-grey, #fafafe)", e => e ? .padding ? ? "100px"),
                d = n.Ay.div.withConfig({
                    componentId: "sc-f827c83f-7"
                })(["display:flex;padding:16px 16px 0px;flex-direction:column;"]);
            n.Ay.div.withConfig({
                componentId: "sc-f827c83f-8"
            })(["width:fit-content;"]);
            let f = n.Ay.div.withConfig({
                    componentId: "sc-f827c83f-9"
                })(["padding-bottom:", ";"], e => e.padding && "16px"),
                c = n.Ay.div.withConfig({
                    componentId: "sc-f827c83f-10"
                })(["display:flex;padding:var(--Border-Radius-R2,8px) var(--Padding,16px);align-items:center;gap:4px;align-self:stretch;background:var(--secondary-secondary-d-2);"]),
                p = n.Ay.div.withConfig({
                    componentId: "sc-f827c83f-11"
                })(["display:flex;gap:12px;overflow-x:scroll;::-webkit-scrollbar{display:none;}padding:", ";"], e => e.isPdpDesktopStyle ? "0" : "16px"),
                u = n.Ay.div.withConfig({
                    componentId: "sc-f827c83f-12"
                })(["background:", ";padding:", ";"], e => e.isPdpDesktopStyle ? e ? .bgColor || "#fff" : e ? .bgColor, e => e.isPdpDesktopStyle ? e.isRTL ? "32px 32px 32px 0" : "32px 0 32px 32px" : "0"),
                h = n.Ay.div.withConfig({
                    componentId: "sc-f827c83f-13"
                })(["", ""], e => e.isPdpDesktopStyle && `
		width: 240px;
		min-width: 240px;
		flex-shrink: 0;
		box-sizing: border-box;
	`);
            n.Ay.div.withConfig({
                componentId: "sc-f827c83f-14"
            })(["position:absolute;top:50%;transform:translateY(-50%);", " z-index:10;width:40px;height:40px;background:var(--neutrals-white,#fff);border-radius:50%;box-shadow:0px 2px 8px rgba(0,0,0,0.12);display:flex;align-items:center;justify-content:center;cursor:", ";opacity:", ";transition:all 0.2s ease;&:hover{", "}svg{width:20px;height:20px;color:var(--primary-primary-main,#000042);}"], e => "prev" === e.direction ? "left: 0px;" : "right: 0px;", e => e.disabled ? e.isPdpDesktop ? "" : "not-allowed" : "pointer", e => e.disabled ? .4 * !e.isPdpDesktop : 1, e => !e.disabled && "box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.2);");
            let g = n.Ay.div.withConfig({
                    componentId: "sc-f827c83f-15"
                })(["position:fixed;top:0;left:0;right:0;bottom:0;background-color:rgba(0,0,0,0.5);display:flex;align-items:center;justify-content:center;z-index:10000000;pointer-events:auto;"]),
                x = n.Ay.div.withConfig({
                    componentId: "sc-f827c83f-16"
                })(["position:relative;background:#fafafe;width:600px;max-width:90vw;max-height:80vh;border-radius:16px;box-shadow:0px 4px 24px rgba(0,0,0,0.15);display:flex;flex-direction:column;overflow:hidden;"]),
                m = n.Ay.div.withConfig({
                    componentId: "sc-f827c83f-17"
                })(["position:absolute;top:16px;", ";z-index:10;button{display:flex;align-items:center;justify-content:center;padding:6px;background:none;border:none;cursor:pointer;}"], e => e.isRTL ? "left: 16px" : "right: 16px"),
                y = n.Ay.div.withConfig({
                    componentId: "sc-f827c83f-18"
                })(["flex:1;overflow-y:auto;padding-bottom:16px;"]),
                w = n.Ay.div.withConfig({
                    componentId: "sc-f827c83f-19"
                })(["display:flex;align-items:center;justify-content:space-between;gap:16px;padding:16px;box-shadow:0px -4px 12px 0px rgba(0,0,0,0.06);background:#fff;flex-shrink:0;"])
        },
        44924: (e, t, a) => {
            a.d(t, {
                A: () => r
            });
            var n = a(37876),
                i = a(14232);
            let r = (0, i.memo)(({
                children: e,
                onVisible: t,
                onHidden: a,
                root: r,
                rootMargin: o = "0px 0px 0px 0px",
                threshold: s = 1,
                once: l = !1,
                customStyles: d
            }) => {
                let f = (0, i.useRef)(null),
                    c = (0, i.useRef)(!1);
                return (0, i.useEffect)(() => {
                    let e = {
                        rootMargin: o,
                        threshold: s
                    };
                    r && (e.root = r);
                    let n = new IntersectionObserver(e => {
                        e ? .forEach(e => {
                            if (e ? .isIntersecting) {
                                if (!l) {
                                    t && t();
                                    return
                                }!c.current && (c.current = !0, t && t())
                            } else a && a()
                        })
                    }, e);
                    return f.current && n.observe(f.current), () => {
                        f.current && n.unobserve(f ? .current)
                    }
                }, [t, a, o, s, r, l, c]), (0, n.jsx)("div", {
                    ref: f,
                    id: "IOElement",
                    style: d,
                    children: e
                })
            })
        },
        46950: (e, t, a) => {
            a.d(t, {
                Ay: () => E,
                Ye: () => I
            });
            var n = a(37876),
                i = a(14232),
                r = a(98292),
                o = a(69434),
                s = a(98854),
                l = a(42526),
                d = a(30817),
                f = a(44924),
                c = a(24239),
                p = a(68647),
                u = a(58464),
                h = a(32369),
                g = a(7644),
                x = a(96940),
                m = a.n(x);
            let y = r.Ay.div.withConfig({
                    componentId: "sc-3319763b-0"
                })(["margin-top:10px;display:flex;flex-direction:row;justify-content:space-between;padding:16px 0;"]),
                w = r.Ay.div.withConfig({
                    componentId: "sc-3319763b-1"
                })(["width:40%;display:flex;flex-direction:column;justify-content:center;align-items:center;"]),
                b = r.Ay.div.withConfig({
                    componentId: "sc-3319763b-2"
                })(["width:55%;display:flex;"]),
                v = r.Ay.div.withConfig({
                    componentId: "sc-3319763b-3"
                })(["display:flex;align-items:center;justify-content:center;gap:4px;"]);
            r.Ay.span.withConfig({
                componentId: "sc-3319763b-4"
            })(["color:var(--primary-primary-l-2,#66668e);text-align:center;font-family:", ";font-size:12px;font-style:normal;font-weight:500;line-height:16px;"], e => e ? .theme ? .defaultFonts ? .defaultFontMedium);
            let k = r.Ay.div.withConfig({
                    componentId: "sc-3319763b-5"
                })(["display:flex;flex-direction:column;width:100%;gap:8px;"]),
                C = r.Ay.div.withConfig({
                    componentId: "sc-3319763b-6"
                })(["display:flex;padding:", ";align-items:flex-start;gap:10px;"], e => e.padding ? e.padding : "16px 0"),
                I = r.Ay.div.withConfig({
                    componentId: "sc-3319763b-7"
                })(["display:flex;flex-direction:row;justify-content:space-between;align-items:center;position:sticky;top:0;background:#fff;padding:", ";z-index:10;border-bottom:", ";button{display:flex;align-items:center;padding:6px;outline:none;background:transparent;border:none;color:black;}"], e => e ? .padding ? ? "16px 16px 0", e => e.borderBottom),
                S = r.Ay.div.withConfig({
                    componentId: "sc-3319763b-8"
                })(["display:flex;overflow:hidden;border-radius:12px;flex-wrap:wrap;position:relative;img{object-fit:cover;width:24.2%;height:79px;cursor:pointer;}", " span{color:var(--neutrals-white,#fff);text-align:center;font-family:", ";font-size:22px;font-style:normal;font-weight:800;line-height:28px;position:absolute;right:0;width:24%;height:79px;background:", ";bottom:0;display:flex;align-items:center;justify-content:center;cursor:pointer;}"], e => e ? .lastImage && e ? .lastImage < 4 && `img:nth-child(${e.lastImage}) {
      border-bottom-right-radius: 12px; 
      border-top-right-radius: 12px;
  }`, e => e ? .theme ? .defaultFonts ? .defaultFontExtraBold, e => e ? .lastImage && e ? .lastImage < 4 ? "transparent" : "rgba(0, 0, 0, 0.2)"),
                j = r.Ay.div.withConfig({
                    componentId: "sc-3319763b-9"
                })(["margin:", ";"], e => e.margin),
                A = r.Ay.img.withConfig({
                    componentId: "sc-3319763b-10"
                })(["margin-right:", ";margin-top:", ";"], e => e.marginRight && "1%", e => e.marginTop && "1%");

            function E({
                clarityData: e,
                setShowBottomSheet: t,
                setSelectedReviewData: a,
                showBottomSheet: r,
                reviewsData: x,
                localeData: I
            }) {
                let [L, T] = (0, i.useState)(!1), P = (0, s.d4)(e => (0, d.Z)(e).categoryType), {
                    deviceType: z
                } = (0, s.d4)(e => e.pageInfo), R = z === g.oh.DESKTOP, B = e ? .data ? .imageReviews, D = B ? B.reduce((e, t) => e.concat(t.images.map(e => ({
                    id: e.reviewId,
                    src: e ? .originalUrl,
                    info: t
                }))), []) : [], O = e ? .data ? .reviewGraph ? ? [...x ? .imageReviews ? .review ? .review_graph || []].reverse(), F = e ? .data ? .reviewCount ? ? x ? .count, H = e ? .data ? .rating ? ? x ? .rating;
                return (0, n.jsxs)(n.Fragment, {
                    children: [(0, n.jsxs)(y, {
                        onClick: () => t({
                            open: !0,
                            id: "reviews",
                            lastId: ""
                        }),
                        children: [H && (0, n.jsxs)(w, {
                            children: [(0, n.jsxs)(v, {
                                children: [(0, n.jsx)(c.default, {
                                    fontType: u.k.medium,
                                    label: `${H} `,
                                    design: {
                                        textColor: "var(--primary-primary-l-1)"
                                    },
                                    elementTag: "span"
                                }), R ? (0, n.jsx)(m(), {
                                    width: 27,
                                    height: 27,
                                    fill: "var(--secondary-secondary-d-1)"
                                }) : (0, n.jsx)("svg", {
                                    xmlns: "http://www.w3.org/2000/svg",
                                    width: "14",
                                    height: "13",
                                    viewBox: "0 0 14 13",
                                    fill: "none",
                                    children: (0, n.jsx)("path", {
                                        d: "M6.07668 1.21993C6.41827 0.398637 7.58173 0.398636 7.92332 1.21993L8.88146 3.52358C9.02547 3.86981 9.35108 4.10638 9.72487 4.13635L12.2119 4.33573C13.0985 4.40681 13.458 5.51332 12.7825 6.09199L10.8877 7.7151C10.6029 7.95905 10.4785 8.34183 10.5655 8.70659L11.1444 11.1335C11.3508 11.9987 10.4096 12.6825 9.65046 12.2189L7.52125 10.9184C7.20124 10.7229 6.79876 10.7229 6.47875 10.9184L4.34954 12.2189C3.59044 12.6825 2.64919 11.9987 2.85558 11.1335L3.43448 8.70659C3.52148 8.34183 3.39711 7.95905 3.11232 7.7151L1.2175 6.09199C0.541968 5.51332 0.901493 4.40681 1.78815 4.33573L4.27513 4.13635C4.64892 4.10638 4.97453 3.86981 5.11854 3.52358L6.07668 1.21993Z",
                                        fill: "#0FBD95"
                                    })
                                })]
                            }), (0, n.jsx)(h.default, {
                                fontType: u.k.small,
                                label: `${F||"0"} Reviews`,
                                design: {
                                    textColor: "var(--primary-primary-l-2)"
                                }
                            })]
                        }), (0, n.jsx)(b, {
                            children: (0, n.jsx)(k, {
                                children: O ? .map((e, t) => (0, n.jsx)(o.A, {
                                    percentage: e.percentage,
                                    stars: e.stars,
                                    height: "3px",
                                    svgFill: "#DBDBEA",
                                    boxShadow: !1,
                                    backGround: "#DBDBEA",
                                    borderRadius: "0px",
                                    barColor: e ? .color,
                                    font: "var(--font-default-bold)",
                                    isClarity: !0
                                }, `stars-${e.stars}-${t}`))
                            })
                        })]
                    }), e ? .data ? .imageReviews ? .length > 0 && (0, n.jsxs)(j, {
                        margin: "0 0 16px",
                        children: [(0, n.jsx)(C, {
                            children: (0, n.jsx)(p.default, {
                                fontType: R ? u.k.medium : u.k.large,
                                label: `
							${I?.USER_PHOTOS||"User Photos"} ⸱ ${D?.length||"0"}
						`,
                                design: {
                                    textColor: "var(--primary-primary-l-2, #66668e)"
                                },
                                elementTag: "span"
                            })
                        }), L ? (0, n.jsxs)(S, {
                            lastImage: D.length,
                            children: [D.length <= 7 ? D.slice(0, 4) ? .map((e, i) => (0, n.jsx)(A, {
                                src: e ? .src,
                                alt: "image",
                                title: "image",
                                loading: "lazy",
                                marginRight: !!((i + 1) % 4),
                                onClick: () => {
                                    t({
                                        open: !0,
                                        id: "imageInfo",
                                        lastId: r.id
                                    }), a(e.info), (0, l.dP)(P, "image_review_clicked", "Ratings_review")
                                }
                            }, `${e.id??"img"}-${i}`)) : D.length >= 8 && D.slice(0, 8) ? .map((e, i) => (0, n.jsx)(A, {
                                src: e ? .src,
                                alt: "image",
                                title: "image",
                                loading: "lazy",
                                marginRight: !!((i + 1) % 4),
                                marginTop: i / 4 >= 1,
                                onClick: () => {
                                    t({
                                        open: !0,
                                        id: "imageInfo",
                                        lastId: r.id
                                    }), a(e.info)
                                }
                            }, `${e.id??"img"}-${i}`)), (0, n.jsx)("span", {
                                onClick: () => {
                                    D ? .length > 4 && t({
                                        open: !0,
                                        id: "images",
                                        lastId: r.id
                                    })
                                },
                                children: D ? .length > 4 && D ? .length < 8 ? `+${D.length-4}` : D ? .length > 8 && `+${D.length-8}`
                            })]
                        }) : (0, n.jsx)(f.A, {
                            onVisible: () => {
                                T(!0)
                            },
                            onHidden: () => {}
                        })]
                    }), (0, n.jsx)(C, {
                        padding: "16px 0 2px",
                        children: (0, n.jsx)(p.default, {
                            fontType: R ? u.k.medium : u.k.large,
                            label: I ? .USER_REVIEWS || "User Reviews",
                            design: {
                                textColor: "var(--primary-primary-l-2, #66668e)"
                            },
                            elementTag: "h3"
                        })
                    })]
                })
            }
        },
        58464: (e, t, a) => {
            a.d(t, {
                a: () => i,
                k: () => n
            });
            let n = {
                    large: "L",
                    medium: "M",
                    small: "S",
                    extraSmall: "XS",
                    extraLarge: "XL",
                    extraExtraLarge: "XXL",
                    extraExtraSmall: "XXS",
                    story: "STORY",
                    clarityMedium: "CM"
                },
                i = e => {
                    if ("u" > typeof document) {
                        let t = parseFloat(getComputedStyle(document.documentElement) ? .getPropertyValue("--root-font-size"));
                        return `${e/(t||16)}rem`
                    }
                    return `${e/16}rem`
                }
        },
        68647: (e, t, a) => {
            a.r(t), a.d(t, {
                Title: () => s,
                default: () => d,
                getSizeObj: () => l
            });
            var n = a(37876);
            a(14232);
            var i = a(98292),
                r = a(58464),
                o = a(82214);
            let s = i.Ay.h3.withConfig({
                componentId: "sc-84016674-0"
            })(["", ";font-family:", ";font-size:", "px;line-height:", "px;font-weight:", ";color:", ";text-align:", ";padding:", ";", " ", " ", " ", ""], e => e.textDecoration ? `text-decoration: ${e.textDecoration}` : "", e => e.fontFamily ? e.fontFamily : o.Tf.defaultRegular, e => e.sizeObj.fs, e => e.sizeObj.lh, e => e.sizeObj.fw, e => e ? .design ? .textColor ? e.design.textColor : "inherit", e => e.isInsuranceBenefitRemoved ? "center" : "", e => e.isInsuranceBenefitRemoved ? "0 30px" : "", e => e.customStyles && (0, i.AH)(["", ""], e.customStyles), e => e ? .preWrap && "white-space: pre-wrap;", e => e.isLTR && (0, i.AH)(["direction:ltr;"]), e => e.textOverflowEllipses && (0, i.AH)(["white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"]));

            function l(e, t) {
                if (t) return {
                    fs: 16,
                    lh: 20,
                    fw: 700,
                    as: "h1"
                };
                if ("desktop".toLowerCase() === "desktop") switch (e) {
                    case r.k.extraExtraLarge:
                        return {
                            fs: 24,
                            lh: 32,
                            fw: 600,
                            as: "h2"
                        };
                    case r.k.extraLarge:
                        return {
                            fs: 22,
                            lh: 30,
                            fw: 600,
                            as: "h3"
                        };
                    case r.k.large:
                        return {
                            fs: 20,
                            lh: 28,
                            fw: 600,
                            as: "h3"
                        };
                    case r.k.medium:
                        return {
                            fs: 18,
                            lh: 26,
                            fw: 600,
                            as: "h4"
                        };
                    case r.k.small:
                        return {
                            fs: 16,
                            lh: 24,
                            fw: 600,
                            as: "h5"
                        };
                    case r.k.extraSmall:
                        return {
                            fs: 14,
                            lh: 20,
                            fw: 600,
                            as: "h6"
                        };
                    case r.k.extraExtraSmall:
                        return {
                            fs: 12,
                            lh: 16,
                            fw: 600,
                            as: "h6"
                        };
                    default:
                        return {
                            fs: 18,
                            lh: 26,
                            fw: 600,
                            as: "h3"
                        }
                }
                switch (e) {
                    case r.k.extraExtraLarge:
                        return {
                            fs: 20,
                            lh: 24,
                            fw: 700,
                            as: "h2"
                        };
                    case r.k.extraLarge:
                        return {
                            fs: 18,
                            lh: 24,
                            fw: 700,
                            as: "h3"
                        };
                    case r.k.large:
                        return {
                            fs: 16,
                            lh: 20,
                            fw: 700,
                            as: "h3"
                        };
                    case r.k.medium:
                        return {
                            fs: 14,
                            lh: 20,
                            fw: 700,
                            as: "h4"
                        };
                    case r.k.small:
                        return {
                            fs: 12,
                            lh: 16,
                            fw: 700,
                            as: "h5"
                        };
                    case r.k.extraSmall:
                        return {
                            fs: 10,
                            lh: 12,
                            fw: 700,
                            as: "h6"
                        };
                    case r.k.extraExtraSmall:
                        return {
                            fs: 8,
                            lh: 12,
                            fw: 700,
                            as: "h6"
                        };
                    default:
                        return {
                            fs: 16,
                            lh: 20,
                            fw: 700,
                            as: "h3"
                        }
                }
            }
            let d = function({
                fontType: e = r.k.large,
                className: t,
                label: a,
                design: i,
                customStyles: o,
                elementTag: d,
                preWrap: f,
                isLTR: c = !1,
                textOverflowEllipses: p = !1,
                pageTitle: u = !1,
                fontFamily: h,
                textDecoration: g,
                isInsuranceBenefitRemoved: x
            }) {
                let m = l(e, u);
                return (0, n.jsx)(s, {
                    "data-cy": `plpTitleTypography-${e}`,
                    className: t,
                    sizeObj: m,
                    as: d || m.as,
                    design: i,
                    customStyles: o,
                    preWrap: f,
                    isLTR: c,
                    textOverflowEllipses: p,
                    fontFamily: h,
                    textDecoration: g,
                    isInsuranceBenefitRemoved: x,
                    children: a
                })
            }
        },
        69434: (e, t, a) => {
            a.d(t, {
                A: () => h
            });
            var n = a(37876);
            a(14232);
            var i = a(96940),
                r = a.n(i),
                o = a(12983),
                s = a(98292);
            let l = s.Ay.div.withConfig({
                    componentId: "sc-1ef4bdec-0"
                })(["display:flex;flex-direction:row;gap:10px;font-family:", ";align-items:center;font-weight:700;"], e => e.font),
                d = s.Ay.div.withConfig({
                    componentId: "sc-1ef4bdec-1"
                })(["display:flex;gap:5px;align-items:center;"]),
                f = s.Ay.div.withConfig({
                    componentId: "sc-1ef4bdec-2"
                })(["width:10px;"]),
                c = s.Ay.div.withConfig({
                    componentId: "sc-1ef4bdec-3"
                })(["width:70px;display:flex;justify-content:center;font-weight:500;", ""], e => e.isClarity && "color: #66668E;text-align: right;font-family: var(--font-default-medium);font-size: 12px;line-height: 16px;"),
                p = s.Ay.div.withConfig({
                    componentId: "sc-1ef4bdec-4"
                })(["float:left;width:0%;height:100%;font-size:12px;line-height:20px;color:#fff;text-align:center;background-color:", ";", ";-webkit-transition:width 0.6s ease;-o-transition:width 0.6s ease;transition:width 0.6s ease;"], e => e.barColor, e => e.boxshadow && "-webkit-box-shadow: inset 0 -1px 0 rgba(0,0,0,.15);box-shadow: inset 0 -1px 0 rgba(0,0,0,.15)"),
                u = s.Ay.div.withConfig({
                    componentId: "sc-1ef4bdec-5"
                })(["height:", ";overflow:hidden;width:100%;background-color:", ";border-radius:", ";", ";"], e => e.height, e => e.backGround, e => e.borderRadius, e => e.boxshadow && "-webkit-box-shadow: inset 0 1px 2px rgba(0,0,0,.1); box-shadow: inset 0 1px 2px rgba(0,0,0,.1)"),
                h = e => {
                    let {
                        font: t = o.Tf.defaultRegular,
                        percentage: a,
                        stars: i,
                        height: s = "14px",
                        svgFill: h = "#000",
                        boxShadow: g = !0,
                        backGround: x = "#f5f5f5",
                        barColor: m = "#28c5be",
                        isClarity: y = !1,
                        borderRadius: w = "8px"
                    } = e;
                    return (0, n.jsxs)(l, {
                        font: t,
                        children: [(0, n.jsxs)(d, {
                            children: [(0, n.jsx)(f, {
                                children: i
                            }), " ", y ? (0, n.jsx)("svg", {
                                xmlns: "http://www.w3.org/2000/svg",
                                width: "10",
                                height: "11",
                                viewBox: "0 0 10 11",
                                fill: "none",
                                children: (0, n.jsx)("path", {
                                    d: "M4.53834 1.10996C4.70914 0.699318 5.29086 0.699318 5.46166 1.10996L6.46974 3.53367C6.54174 3.70679 6.70455 3.82508 6.89144 3.84006L9.50804 4.04983C9.95137 4.08537 10.1311 4.63863 9.79336 4.92796L7.79979 6.63567C7.65739 6.75764 7.59521 6.94903 7.63871 7.13141L8.24778 9.68477C8.35098 10.1174 7.88035 10.4593 7.5008 10.2275L5.26063 8.85919C5.10062 8.76146 4.89938 8.76146 4.73937 8.85919L2.4992 10.2275C2.11965 10.4593 1.64902 10.1174 1.75222 9.68476L2.36129 7.13141C2.40479 6.94903 2.3426 6.75764 2.20021 6.63567L0.206638 4.92796C-0.13113 4.63863 0.0486337 4.08537 0.491961 4.04983L3.10856 3.84006C3.29545 3.82508 3.45826 3.70679 3.53026 3.53367L4.53834 1.10996Z",
                                    fill: "#DBDBEA"
                                })
                            }) : (0, n.jsx)(r(), {
                                fill: h
                            })]
                        }), (0, n.jsx)(u, {
                            backGround: x,
                            boxshadow: g,
                            height: s,
                            borderRadius: w,
                            children: (0, n.jsx)(p, {
                                barColor: m,
                                boxshadow: g,
                                style: {
                                    width: `${a}%`
                                }
                            })
                        }), (0, n.jsxs)(c, {
                            isClarity: y,
                            children: [a, "%"]
                        })]
                    })
                }
        },
        73955: (e, t, a) => {
            a.d(t, {
                L: () => i
            });
            let n = { ...a(85452).m9,
                isFloaterVisible: !1
            };

            function i(e) {
                return e.agora ? ? n
            }
        },
        98546: (e, t, a) => {
            a.d(t, {
                w: () => s
            });
            var n = a(14232),
                i = a(5447),
                r = a(20848);

            function o(e) {
                return e.every(e => r.Ye[e].every(e => (0, i.HB)(e)))
            }

            function s(e, t = !0) {
                let a = Array.isArray(e) ? e : [e],
                    r = a.join(","),
                    [l, d] = (0, n.useState)(() => !t || o(a));
                return (0, n.useEffect)(() => {
                    if (!t) return void d(!1);
                    if (o(a)) return void d(!0);
                    let e = !1;
                    return (async () => {
                        try {
                            await (0, i.j0)(a), e || d(!0)
                        } catch (e) {}
                    })(), () => {
                        e = !0
                    }
                }, [t, r]), l
            }
        }
    }
]);