"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [87664], {
        6691: (e, t, a) => {
            a.d(t, {
                A: () => n
            });
            var i = a(70303);
            let n = (e, t) => {
                if (!e) return "";
                let a = e.trim();
                if (!a) return "";
                if (a.startsWith("#") || a.startsWith("mailto:") || a.startsWith("tel:") || a.startsWith("sms:") || a.startsWith("javascript:")) return a;
                let n = (0, i._d)({
                    url: a,
                    ...null != t ? {
                        subdirectoryPath: t
                    } : {}
                });
                return /^https?:\/\//i.test(n) || n.startsWith("//") ? a : n || a
            }
        },
        14580: (e, t, a) => {
            a.d(t, {
                t: () => f,
                $: () => g
            });
            var i = a(37876),
                n = a(14232),
                r = a(70303);
            let o = new Set(["page_view", "view_promotion", "select_promotion", "cta_click", "generate_lead"]),
                s = {
                    page_view: new Set(["view"]),
                    view_promotion: new Set(["view"]),
                    select_promotion: new Set(["click"]),
                    cta_click: new Set(["click", "input", "submit", "response"]),
                    generate_lead: new Set(["response"])
                },
                l = /^desktop_home_v2(?:\.[a-z\d-]+){2}\.(view|click|submit|suc{2}es{2}|failure)$/,
                c = (e, t = new Set) => (Array.isArray(e) ? e.forEach(e => c(e, t)) : e && "object" == typeof e && ("string" == typeof e.id && t.add(e.id), Object.values(e).forEach(e => c(e, t))), t),
                d = (e, t, a) => {
                    if (!e.analytics ? .enabled) return;
                    if ("header" === t) return e.analytics.headerActions ? .[a];
                    if ("search" === t) return e.analytics.searchActions ? .[a];
                    if ("footer" === t) return e.analytics.footerActions ? .[a];
                    if ("phone-capture" === t) return e.analytics.phoneCaptureActions ? .[a];
                    let i = e.widgets.find(e => e.enabled && e.id === t);
                    if (i) return "section.view" === a ? i.analytics ? .sectionView : i.analytics ? .actions ? .[a]
                },
                p = ({
                    definition: e,
                    sectionId: t,
                    sectionName: a,
                    sectionPosition: i,
                    runtime: n = {},
                    analytics: o,
                    userInfo: s,
                    pageInfo: l,
                    localeData: c
                }) => {
                    let d = s ? .userDetails,
                        p = n.targetId ? ? e.ctaName ? ? e.promotionId,
                        u = "view_promotion" === e.event || "select_promotion" === e.event,
                        h = {
                            event: e.event,
                            event_id: e.eventId,
                            event_source: o.source,
                            page_name: o.pageName,
                            section_id: t,
                            ...a && {
                                section_name: a
                            },
                            ...void 0 !== i && {
                                section_position: i
                            },
                            ...p && {
                                target_id: p
                            },
                            ...n.targetName && {
                                target_name: n.targetName
                            },
                            ...void 0 !== n.targetPosition && {
                                target_position: n.targetPosition
                            },
                            action: e.eventId.split(".").pop(),
                            interaction_type: n.interactionType ? ? e.interactionType ? ? e.trigger,
                            ...n.destinationUrl && {
                                destination_url: n.destinationUrl
                            },
                            ...n.creativeName || e.creativeName ? {
                                creative_name: n.creativeName ? ? e.creativeName
                            } : {},
                            ...n.mediaType || e.mediaType ? {
                                media_type: n.mediaType ? ? e.mediaType
                            } : {},
                            ...void 0 !== n.query && {
                                query: n.query
                            },
                            ...void 0 !== n.resultCount && {
                                result_count: n.resultCount
                            },
                            ...n.responseStatus && {
                                response_status: n.responseStatus
                            },
                            ...n.activeTab && {
                                active_tab: n.activeTab
                            },
                            ...e.ctaName && {
                                cta_name: e.ctaName
                            },
                            country_code: l ? .country,
                            currency_code: (0, r.OY)(l ? .country) || c ? .CURRENCY_CODE || "",
                            login_status: s ? .isLogin ? "loggedin" : "guest",
                            lk_user_type: d ? .hasPlacedOrder ? "lk-repeat" : "lk-new",
                            session_id: s ? .sessionId,
                            customer_id: s ? .isLogin ? d ? .id : "",
                            ...e.promotionId && {
                                promotion_id: e.promotionId
                            },
                            ...e.promotionName && {
                                promotion_name: e.promotionName
                            },
                            ...u && {
                                ecommerce: {
                                    promotion_id: e.promotionId ? ? p,
                                    promotion_name: e.promotionName ? ? n.targetName,
                                    creative_name: n.creativeName ? ? e.creativeName ? ? "NA",
                                    index: n.targetPosition ? ? "NA"
                                }
                            }
                        };
                    (0, r.UQ)(h);
                    let f = window.fbq;
                    e.metaEvent && "function" == typeof f && f("trackCustom", e.metaEvent, {
                        event_id: e.eventId,
                        event_source: o.source,
                        target_id: p
                    })
                },
                u = (0, n.createContext)({
                    trackAction: () => void 0
                }),
                h = e => ({
                    targetId: e.dataset.analyticsTargetId,
                    targetName: e.dataset.analyticsTargetName,
                    targetPosition: e.dataset.analyticsPosition,
                    destinationUrl: e.dataset.analyticsDestination ? ? e.dataset.ctaHref ? ? (e instanceof HTMLAnchorElement ? e.href : void 0),
                    interactionType: e.dataset.analyticsInteraction,
                    creativeName: e.dataset.analyticsCreative,
                    mediaType: e.dataset.analyticsMediaType,
                    query: e instanceof HTMLInputElement ? e.value.trim() : e.dataset.analyticsQuery,
                    activeTab: e.dataset.analyticsActiveTab
                }),
                f = e => {
                    let {
                        config: t,
                        localeData: a,
                        userInfo: r,
                        pageInfo: f,
                        children: g
                    } = e, m = (0, n.useRef)(new Set), x = (0, n.useRef)(new Set), b = t.analytics, w = (0, n.useMemo)(() => new Map(t.widgets.filter(e => e.enabled).map((e, t) => [e.id, t + 1])), [t.widgets]), y = (0, n.useCallback)((e, i, n) => {
                        if (!b ? .enabled) return;
                        let o = d(t, e, i);
                        o && p({
                            definition: o,
                            sectionId: e,
                            sectionName: e.replace(/-/g, " "),
                            sectionPosition: w.get(e) ? ? ("header" === e || "search" === e ? 0 : t.widgets.length + 1),
                            runtime: n,
                            analytics: b,
                            userInfo: r,
                            pageInfo: f,
                            localeData: a
                        })
                    }, [b, t, a, f, r, w]);
                    (0, n.useEffect)(() => {
                        if (!b ? .enabled) return;
                        (e => {
                            let t, a;
                            if (!e.analytics ? .enabled) return [];
                            let i = [],
                                n = new Set;
                            return (t = [], !(a = e.analytics) || (t.push({
                                location: "pageView",
                                definition: a.pageView
                            }), ["headerActions", "searchActions", "footerActions", "phoneCaptureActions"].forEach(e => {
                                Object.entries(a[e] ? ? {}).forEach(([a, i]) => t.push({
                                    location: `${e}.${a}`,
                                    definition: i,
                                    key: a
                                }))
                            }), e.widgets.forEach(e => {
                                e.analytics ? .sectionView && t.push({
                                    location: `${e.id}.sectionView`,
                                    definition: e.analytics.sectionView,
                                    widget: e
                                }), Object.entries(e.analytics ? .actions ? ? {}).forEach(([a, i]) => t.push({
                                    location: `${e.id}.actions.${a}`,
                                    definition: i,
                                    widget: e,
                                    key: a
                                }))
                            })), t).forEach(({
                                location: e,
                                definition: t,
                                widget: a,
                                key: r
                            }) => {
                                if (l.test(t.eventId) || i.push(`${e}: invalid eventId ${t.eventId}`), n.has(t.eventId) && i.push(`${e}: duplicate eventId ${t.eventId}`), n.add(t.eventId), o.has(t.event) || i.push(`${e}: unsupported event ${t.event}`), t.trigger && s[t.event] ? .has(t.trigger) || i.push(`${e}: trigger ${t.trigger??"missing"} is invalid for ${t.event}`), a && r) {
                                    let t, n, o, s = r.split(".")[0],
                                        l = new Set(["previous", "next", "video-play", "video-pause", "mute", "unmute"]);
                                    (n = new Set(t = c(a.data)), t.forEach(e => {
                                        n.add(`tab-${e}`), n.add(`${e}-cta`), n.add(`${e}-selection`)
                                    }), o = a.data, o.tabs ? .forEach(e => {
                                        e.id && e.cards ? .forEach(t => {
                                            t.id && n.add(`${e.id}-${t.id}`)
                                        })
                                    }), n).has(s) || s === a.id || l.has(s) || "banner" === s || i.push(`${e}: action target ${s} is not present in widget content`)
                                }
                            }), i
                        })(t).length;
                        let e = b.pageView;
                        m.current.has(e.eventId) || (m.current.add(e.eventId), p({
                            definition: e,
                            sectionId: "page",
                            sectionName: "Desktop home",
                            runtime: {
                                targetId: "page",
                                interactionType: "page-view"
                            },
                            analytics: b,
                            userInfo: r,
                            pageInfo: f,
                            localeData: a
                        }))
                    }, [b, t, a, f, r]), (0, n.useEffect)(() => {
                        if (!b ? .enabled || "u" < typeof document) return;
                        if (!("IntersectionObserver" in window)) return void document.querySelectorAll("[data-analytics-view]").forEach(e => {
                            let a = e.closest("[data-analytics-section]") ? .dataset.analyticsSection,
                                i = e.dataset.analyticsView;
                            if (!a || !i) return;
                            let n = d(t, a, i);
                            !n || m.current.has(n.eventId) || (m.current.add(n.eventId), y(a, i, h(e)))
                        });
                        let e = new WeakSet,
                            a = new IntersectionObserver(e => {
                                e.forEach(e => {
                                    if (!e.isIntersecting || e.intersectionRatio < .1) return;
                                    let i = e.target,
                                        n = i.closest("[data-analytics-section]"),
                                        r = n ? .dataset.analyticsSection,
                                        o = i.dataset.analyticsView;
                                    if (!r || !o) return;
                                    let s = d(t, r, o);
                                    !s || m.current.has(s.eventId) || (m.current.add(s.eventId), y(r, o, h(i)), a.unobserve(i))
                                })
                            }, {
                                threshold: .1
                            }),
                            i = t => {
                                t instanceof HTMLElement && t.matches("[data-analytics-view]") && !e.has(t) && (e.add(t), a.observe(t)), t.querySelectorAll("[data-analytics-view]").forEach(t => {
                                    e.has(t) || (e.add(t), a.observe(t))
                                })
                            };
                        i(document);
                        let n = new MutationObserver(e => {
                            e.forEach(e => e.addedNodes.forEach(e => {
                                e instanceof Element && i(e)
                            }))
                        });
                        return n.observe(document.body, {
                            childList: !0,
                            subtree: !0
                        }), () => {
                            a.disconnect(), n.disconnect()
                        }
                    }, [b ? .enabled, t, y]), (0, n.useEffect)(() => {
                        if (!b ? .enabled || "u" < typeof document) return;
                        let e = e => e instanceof Element ? e.closest("[data-analytics-action]") : null,
                            a = t => {
                                let a = e(t.target);
                                if (!a) return;
                                let i = a.dataset.analyticsScope ? ? a.closest("[data-analytics-section]") ? .dataset.analyticsSection;
                                i && y(i, a.dataset.analyticsAction, h(a))
                            },
                            i = a => {
                                let i = e(a.target);
                                if (!i || "input" !== i.dataset.analyticsTrigger) return;
                                let n = i.dataset.analyticsScope,
                                    r = n ? d(t, n, i.dataset.analyticsAction) : void 0;
                                !n || !r || x.current.has(r.eventId) || (x.current.add(r.eventId), y(n, i.dataset.analyticsAction, h(i)))
                            };
                        return document.addEventListener("click", a, !0), document.addEventListener("input", i, !0), () => {
                            document.removeEventListener("click", a, !0), document.removeEventListener("input", i, !0)
                        }
                    }, [b ? .enabled, t, y]);
                    let v = (0, n.useMemo)(() => ({
                        trackAction: y
                    }), [y]);
                    return (0, i.jsx)(u.Provider, {
                        value: v,
                        children: g
                    })
                },
                g = () => (0, n.useContext)(u)
        },
        17125: (e, t, a) => {
            a.d(t, {
                DT: () => l,
                Kf: () => o,
                LY: () => r,
                Lz: () => d,
                yS: () => p,
                yb: () => s,
                yz: () => c
            });
            var i = a(48357),
                n = a(70303);

            function r(e) {
                switch (e) {
                    case "+91":
                    case "+1":
                        return 10;
                    case "+966":
                    case "+971":
                    case "+66":
                    default:
                        return 9;
                    case "+65":
                        return 8
                }
            }

            function o(e) {
                let t = e ? e.trim().length : 0;
                return null == e || "" === e || t < 1 ? "This is required" : ""
            }

            function s(e, t, a) {
                return o(e) ? a ? .THIS_IS_REQUIRED || "This is a required field." : !e || e.toString().split("").length < (r(t || "+91") || 10) || !(e => {
                    switch (e) {
                        case "+91":
                            return /[0-9]\d{9}/;
                        case "+1":
                            return /([2-9]\d\d){2}\d{4}/;
                        case "+966":
                        case "+971":
                        default:
                            return /^\d+$/;
                        case "+65":
                            return /^\d{8}/;
                        case "+66":
                            return /^\d{9}$/
                    }
                })(t || "+91").test(`${e}`) ? "+91" === t ? a ? .PLEASE_ENTER_A_VALID_MOBILE_NUMBER_INDIA || "Please enter a valid mobile number (eg. 9987XXXXXX)" : a ? .PLEASE_ENTER_A_VALID_MOBILE_NUMBER_SA_EN || "Please enter a valid mobile number (eg. 590xxxxxx)" : ""
            }

            function l(e, t) {
                return e ? /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[(?:\d{1,3}\.){3}\d{1,3}])|(([a-zA-Z\-\d]+\.)+[a-zA-Z]{2,}))$/.exec(String(e).toLowerCase()) ? "" : t ? .PLEASE_ENTER_VALID_EMAIL_NEW || "Please enter a valid email address e.g. johndoe@domain.com." : t ? .PLEASE_ENTER_VALID_EMAIL_OR_MOBILE || "This is a required field."
            }

            function c(e, t, a) {
                let i = e ? e.trim().length : 0;
                return e ? i < 5 && a ? t ? .PASSWORD_SHOULD_BE_MORE_THAN_6_CHARACTERS_NEW || "Password should be more than 6 characters" : "" : t ? .THIS_IS_A_REQUIRED_FIELD || "This is a required field"
            }
            let d = () => {
                    let e = new URL(window.location.href),
                        t = new URLSearchParams(window.location.search),
                        a = t.get("buyBack"),
                        r = t.get("redirectUrl"),
                        o = t.get("pageName");
                    if (r) {
                        let e = new URL(window.location.href);
                        e.searchParams.delete("loginflow"), e.searchParams.delete("loginmethod"), e.searchParams.delete("isEncryptedRedirectUrl"), window.location.href = (0, n.z6)(`${r}&pageName=${o}`, "/");
                        return
                    }
                    if ("true" === a) {
                        let {
                            utm_campaign: e,
                            utm_medium: t,
                            utm_source: a
                        } = (0, i.GU)(window.location.search);
                        window.location.href = `/buy-back?utm_campaign=${e}&utm_medium=${t}&utm_source=${a}`;
                        return
                    }
                    let s = t.get("redirectingParam");
                    t.get("isEncryptedRedirectUrl") ? window.location.replace((0, n.$K)(s, "/")) : s ? window.location.replace((0, n.z6)(s, "/")) : (e.searchParams.delete("loginflow"), e.searchParams.delete("loginmethod"), e.searchParams.delete("isEncryptedRedirectUrl"), "1" === sessionStorage.getItem("skipAuthReloadForUploadPrescription")) ? window.history.replaceState(window.history.state, "", e.toString()) : window.location.href = e.toString()
                },
                p = (e, t) => e && e.length < 3 ? "Name should contain minimum 3 characters" : e ? .toString().trim() ? e && e.length < 1 || !/^[(a-zA-Z )]+$/.test(e) ? t ? .ONLY_ALPHABETS_AND_SPACE_ARE_ALLOWED_NEW || "Only alphabets and space are allowed" : null : t ? .ONLY_SPACES_ARE_NOT_REQUIRED_NEW || "Only spaces are not allowed"
        },
        19412: (e, t, a) => {
            a.d(t, {
                o: () => n
            });
            let i = a(85452).h8;

            function n(e) {
                return e.buyBackInfo ? ? i
            }
        },
        24463: (e, t, a) => {
            a.d(t, {
                P: () => l
            });
            var i = a(37876);
            a(14232);
            var n = a(80763),
                r = a(6691),
                o = a(68503);
            let s = (e, t) => {
                    let a = void 0 === t ? (0, i.jsx)(n.A, {
                        focusable: "false"
                    }) : t;
                    return (0, i.jsxs)(i.Fragment, {
                        children: [(0, i.jsx)("span", {
                            "data-slot": "label",
                            children: e
                        }), null !== a && (0, i.jsx)("span", {
                            "data-slot": "end-icon",
                            "aria-hidden": "true",
                            children: a
                        })]
                    })
                },
                l = e => {
                    if ("href" in e && void 0 !== e.href) {
                        let {
                            children: t,
                            endIcon: a,
                            variant: n = "text",
                            tone: l = "dark",
                            size: c = "medium",
                            href: d,
                            ...p
                        } = e;
                        return (0, i.jsx)(o.vC, { ...p,
                            href: "string" == typeof d ? (0, r.A)(d) : d,
                            $variant: n,
                            $tone: l,
                            $size: c,
                            children: s(t, a)
                        })
                    }
                    let {
                        children: t,
                        endIcon: a,
                        variant: n = "text",
                        tone: l = "dark",
                        size: c = "medium",
                        type: d = "button",
                        ...p
                    } = e;
                    return (0, i.jsx)(o.jW, { ...p,
                        type: d,
                        $variant: n,
                        $tone: l,
                        $size: c,
                        children: s(t, a)
                    })
                };
            l.displayName = "DesktopV2CTA"
        },
        29498: (e, t, a) => {
            a.d(t, {
                L: () => r
            });
            var i = a(14232);
            let n = 'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
                r = ({
                    active: e,
                    containerRef: t,
                    onEscape: a,
                    initialFocusSelector: r,
                    restoreFocus: o = !0,
                    lockScroll: s = !0
                }) => {
                    let l = (0, i.useRef)(null),
                        c = (0, i.useRef)(a);
                    (0, i.useEffect)(() => {
                        c.current = a
                    }, [a]), (0, i.useEffect)(() => {
                        if (!e) return;
                        l.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                        let a = document.body.style.overflow,
                            i = document.documentElement.style.overflow;
                        s && (document.body.style.overflow = "hidden", document.documentElement.style.overflow = "hidden");
                        let d = window.requestAnimationFrame(() => {
                                let e = t.current;
                                if (!e || !1 === r) return;
                                let a = r ? e.querySelector(r) : null,
                                    i = e.querySelector(n);
                                (a ? ? i ? ? e) ? .focus({
                                    preventScroll: !0
                                })
                            }),
                            p = e => {
                                if ("Escape" === e.key) {
                                    e.preventDefault(), c.current ? .();
                                    return
                                }
                                if ("Tab" !== e.key || !t.current) return;
                                let a = Array.from(t.current.querySelectorAll(n));
                                if (0 === a.length) {
                                    e.preventDefault(), t.current.focus();
                                    return
                                }
                                let i = a[0],
                                    r = a[a.length - 1],
                                    o = document.activeElement;
                                t.current.contains(o) ? e.shiftKey && o === i ? (e.preventDefault(), r.focus()) : e.shiftKey || o !== r || (e.preventDefault(), i.focus()) : (e.preventDefault(), (e.shiftKey ? r : i).focus())
                            };
                        return document.addEventListener("keydown", p), () => {
                            if (window.cancelAnimationFrame(d), document.removeEventListener("keydown", p), s && (document.body.style.overflow = a, document.documentElement.style.overflow = i), o) {
                                let e = l.current;
                                e ? .isConnected && e.focus()
                            }
                        }
                    }, [e, t, r, s, o])
                }
        },
        39161: (e, t, a) => {
            a.d(t, {
                A: () => e9
            });
            var i = a(37876),
                n = a(14232),
                r = a(48230),
                o = a.n(r),
                s = a(98854),
                l = a(77808),
                c = a(20115),
                d = a(277),
                p = a(47684),
                u = a(21298),
                h = a(98292);
            let f = h.Ay.span.withConfig({
                    componentId: "sc-7fe297a8-0"
                })(["position:relative;display:flex;width:28px;height:28px;align-items:center;justify-content:center;color:", ";"], ({
                    $isScrolled: e
                }) => e ? "#333333" : "#ffffff"),
                g = h.Ay.span.withConfig({
                    componentId: "sc-7fe297a8-1"
                })(["position:absolute;top:0;right:0;display:flex;width:20px;height:20px;transform:translate(50%,-50%);flex-direction:column;justify-content:center;align-items:center;gap:8px;border-radius:24px;background:", ";color:", ";font-size:12px;font-weight:400;line-height:1;"], ({
                    $isScrolled: e
                }) => e ? "var(--neutrals-black-l-1, #333)" : "var(--Neutrals-White, #FFF)", ({
                    $isScrolled: e
                }) => e ? "var(--Neutrals-White, #FFF)" : "var(--neutrals-black-l-1, #333)"),
                m = ({
                    isScrolled: e
                }) => {
                    let t = (0, s.d4)(e => e.cartCount.count),
                        a = (0, s.d4)(e => e.cartCount.isLoading);
                    return (0, i.jsxs)(f, {
                        $isScrolled: e,
                        children: [(0, i.jsx)(u.A, {
                            "aria-hidden": "true",
                            focusable: "false"
                        }), !a && t > 0 && (0, i.jsx)(g, {
                            $isScrolled: e,
                            "aria-hidden": "true",
                            children: t
                        })]
                    })
                };
            var x = a(81191),
                b = a(98477);
            let w = ({
                title: e,
                titleId: t,
                ...a
            }) => (0, i.jsxs)("svg", {
                xmlns: "http://www.w3.org/2000/svg",
                width: "28",
                height: "28",
                viewBox: "0 0 28 28",
                fill: "none",
                children: [(0, i.jsx)("path", {
                    d: "M14 17.5C17.866 17.5 21 14.366 21 10.5C21 6.63401 17.866 3.5 14 3.5C10.134 3.5 7 6.63401 7 10.5C7 14.366 10.134 17.5 14 17.5Z",
                    stroke: "currentColor",
                    strokeWidth: "1.25",
                    strokeLinecap: "round",
                    strokeLinejoin: "round"
                }), (0, i.jsx)("path", {
                    d: "M3.5 23.625C5.61859 19.9642 9.46641 17.5 14 17.5C18.5336 17.5 22.3814 19.9642 24.5 23.625",
                    stroke: "currentColor",
                    strokeWidth: "1.25",
                    strokeLinecap: "round",
                    strokeLinejoin: "round"
                })]
            });
            var y = a(6691),
                v = a(14580);
            let k = h.Ay.div.withConfig({
                    componentId: "sc-4ac58510-0"
                })(["display:flex;align-items:center;"]),
                C = h.Ay.button.withConfig({
                    componentId: "sc-4ac58510-1"
                })(["display:block;padding:8px;border:0;background:none;color:", ";cursor:pointer;box-sizing:content-box;svg{display:block;}&:focus-visible{outline:2px solid currentColor;outline-offset:4px;}"], ({
                    $isScrolled: e
                }) => e ? "#333333" : "#ffffff"),
                I = h.Ay.div.withConfig({
                    componentId: "sc-4ac58510-2"
                })(["position:fixed;top:", "px;left:", "px;z-index:1200;display:flex;flex-direction:column;width:300px;max-width:calc(100vw - 32px);max-height:calc(100vh - ", "px - 16px);overflow-y:auto;background:", ";color:#333333;box-shadow:", ';font-family:var(--font-gantari),"Founders Grotesk Regular",sans-serif;direction:', ";box-shadow:0 4px 16px 0 rgba(0,0,66,0.08);"], ({
                    $top: e
                }) => e, ({
                    $left: e
                }) => e, ({
                    $top: e
                }) => e, ({
                    $isLoggedIn: e
                }) => e ? "#ffffff" : "transparent", ({
                    $isLoggedIn: e
                }) => e ? "0 8px 24px rgba(0, 0, 0, 0.2), 0 2px 6px rgba(0, 0, 0, 0.14)" : "none", ({
                    $isRTL: e
                }) => e ? "rtl" : "ltr"),
                S = h.Ay.button.withConfig({
                    componentId: "sc-4ac58510-3"
                })(['display:flex;align-items:center;gap:12px;box-sizing:border-box;width:100%;padding:20px;border:0.5px solid #f5f5f5;border-radius:1px;background:#ffffff;box-shadow:0 4px 16px 0 rgba(0,0,66,0.08);color:#080808;font-family:var(--font-gantari),"Founders Grotesk Regular",sans-serif;font-size:20px;font-style:normal;font-weight:400;line-height:28px;letter-spacing:-0.4px;font-feature-settings:"case" on;text-align:start;cursor:pointer;svg{width:28px;height:28px;flex-shrink:0;}&:hover{background:#fafafa;}&:focus-visible{outline:2px solid #333333;outline-offset:-4px;}']),
                A = h.Ay.div.withConfig({
                    componentId: "sc-4ac58510-4"
                })(["display:flex;align-items:center;gap:12px;margin:0 20px;padding:18px 0 14px;border-bottom:1px solid #e5e5e5;svg{width:28px;height:28px;flex-shrink:0;}"]),
                j = h.Ay.span.withConfig({
                    componentId: "sc-4ac58510-5"
                })(['min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#080808;font-family:var(--font-gantari),"Founders Grotesk Regular",sans-serif;font-size:20px;font-style:normal;font-weight:400;line-height:28px;letter-spacing:-0.4px;font-feature-settings:"case" on;']),
                _ = h.Ay.div.withConfig({
                    componentId: "sc-4ac58510-6"
                })(["display:flex;flex-direction:column;margin:0 20px;"]),
                E = (0, h.AH)(["display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;padding:12px;border:0;border-bottom:1px solid #e4e4e4;background:#ffffff;color:#333333;font:inherit;font-size:16px;line-height:22px;text-align:start;text-decoration:none;cursor:pointer;svg{width:18px;height:18px;flex-shrink:0;}&:hover{background:#fafafa;}&:focus-visible{outline:2px solid #333333;outline-offset:-2px;}"]),
                L = h.Ay.a.withConfig({
                    componentId: "sc-4ac58510-7"
                })(["", ' font-family:var(--font-gantari),"Founders Grotesk Regular",sans-serif;font-style:normal;font-weight:400;letter-spacing:-0.32px;svg{transform:', ";}"], E, ({
                    $isRTL: e
                }) => e ? "rotate(180deg)" : "none"),
                P = h.Ay.button.withConfig({
                    componentId: "sc-4ac58510-8"
                })(["", " justify-content:flex-start;padding:16px 20px 18px;border-bottom:0;color:#e74737;"], E),
                T = () => (0, i.jsxs)("svg", {
                    xmlns: "http://www.w3.org/2000/svg",
                    width: "28",
                    height: "28",
                    viewBox: "0 0 28 28",
                    fill: "none",
                    "aria-hidden": "true",
                    focusable: "false",
                    children: [(0, i.jsx)("path", {
                        d: "M2.625 14H14.875",
                        stroke: "#080808",
                        strokeWidth: "1.5",
                        strokeLinecap: "round",
                        strokeLinejoin: "round"
                    }), (0, i.jsx)("path", {
                        d: "M10.5 9.625L14.875 14L10.5 18.375",
                        stroke: "#080808",
                        strokeWidth: "1.5",
                        strokeLinecap: "round",
                        strokeLinejoin: "round"
                    }), (0, i.jsx)("path", {
                        d: "M14.875 4.375H21.875V23.625H14.875",
                        stroke: "#080808",
                        strokeWidth: "1.5",
                        strokeLinecap: "round",
                        strokeLinejoin: "round"
                    })]
                }),
                N = () => (0, i.jsxs)("svg", {
                    xmlns: "http://www.w3.org/2000/svg",
                    width: "28",
                    height: "28",
                    viewBox: "0 0 28 28",
                    fill: "none",
                    "aria-hidden": "true",
                    focusable: "false",
                    children: [(0, i.jsx)("path", {
                        d: "M14 17.5C17.866 17.5 21 14.366 21 10.5C21 6.63401 17.866 3.5 14 3.5C10.134 3.5 7 6.63401 7 10.5C7 14.366 10.134 17.5 14 17.5Z",
                        stroke: "#080808",
                        strokeWidth: "1.5",
                        strokeLinecap: "round",
                        strokeLinejoin: "round"
                    }), (0, i.jsx)("path", {
                        d: "M3.5 23.625C5.61859 19.9642 9.46641 17.5 14 17.5C18.5336 17.5 22.3814 19.9642 24.5 23.625",
                        stroke: "#080808",
                        strokeWidth: "1.5",
                        strokeLinecap: "round",
                        strokeLinejoin: "round"
                    })]
                }),
                D = () => (0, i.jsx)("svg", {
                    viewBox: "0 0 24 24",
                    fill: "none",
                    "aria-hidden": "true",
                    focusable: "false",
                    children: (0, i.jsx)("path", {
                        d: "m9 5 7 7-7 7",
                        stroke: "currentColor",
                        strokeWidth: "1.5"
                    })
                }),
                R = n.memo(({
                    isOpen: e,
                    isScrolled: t,
                    isLoggedIn: a,
                    isRTL: r,
                    accountLabel: s,
                    signedOutLabel: l,
                    displayName: c,
                    logoutLabel: d,
                    links: p,
                    onOpen: u,
                    onClose: h,
                    onToggle: f,
                    onSignIn: g,
                    onLogout: m
                }) => {
                    let E = (0, n.useRef)(null),
                        {
                            trackAction: R
                        } = (0, v.$)(),
                        O = (0, n.useRef)(null),
                        $ = (0, n.useRef)(null),
                        H = (0, n.useRef)(),
                        M = (0, n.useRef)(!1),
                        [B, U] = (0, n.useState)(!1),
                        [G, F] = (0, n.useState)(null),
                        q = (0, n.useCallback)(() => {
                            H.current && (clearTimeout(H.current), H.current = void 0)
                        }, []),
                        z = (0, n.useCallback)(() => {
                            q(), H.current = setTimeout(h, 140)
                        }, [q, h]),
                        W = (0, n.useCallback)(() => {
                            let e = O.current;
                            if (!e) return;
                            let t = e.getBoundingClientRect(),
                                a = document.documentElement.clientWidth,
                                i = r ? t.left : t.right - 300,
                                n = Math.max(16, a - 300 - 16);
                            F({
                                top: t.bottom + 12,
                                left: Math.min(Math.max(i, 16), n)
                            })
                        }, [r]);
                    (0, n.useEffect)(() => (U(!0), q), [q]), (0, n.useEffect)(() => e ? (W(), window.addEventListener("resize", W), window.addEventListener("scroll", W, !0), () => {
                        window.removeEventListener("resize", W), window.removeEventListener("scroll", W, !0)
                    }) : void F(null), [e, W]), (0, n.useEffect)(() => {
                        e && G && M.current && (M.current = !1, $.current ? .querySelector("[role='menuitem']") ? .focus())
                    }, [e, G]), (0, n.useEffect)(() => {
                        if (!e) return;
                        let t = e => {
                            "Escape" === e.key && (h(), O.current ? .focus())
                        };
                        return document.addEventListener("keydown", t), () => document.removeEventListener("keydown", t)
                    }, [e, h]);
                    let V = (0, n.useCallback)(e => {
                            let t = e.relatedTarget;
                            t && (E.current ? .contains(t) || $.current ? .contains(t)) || z()
                        }, [z]),
                        K = (0, n.useCallback)(t => {
                            if ("ArrowDown" === t.key) {
                                t.preventDefault(), M.current = !0, e ? $.current ? .querySelector("[role='menuitem']") ? .focus() : (R("header", "account.open", {
                                    targetId: "account",
                                    interactionType: "open"
                                }), u());
                                return
                            }
                            if ("Tab" === t.key && e && !t.shiftKey) {
                                let e = $.current ? .querySelector("[role='menuitem']");
                                e && (t.preventDefault(), e.focus())
                            }
                        }, [e, u, R]),
                        Y = (0, n.useCallback)(e => {
                            if ("ArrowDown" !== e.key && "ArrowUp" !== e.key && "Home" !== e.key && "End" !== e.key) return;
                            let t = Array.from($.current ? .querySelectorAll("[role='menuitem']") ? ? []);
                            if (0 === t.length) return;
                            let a = t.findIndex(e => e === document.activeElement);
                            if (e.preventDefault(), "Home" === e.key) return void t[0] ? .focus();
                            if ("End" === e.key) return void t[t.length - 1] ? .focus();
                            let i = "ArrowDown" === e.key ? (Math.max(a, 0) + 1) % t.length : a <= 0 ? t.length - 1 : a - 1;
                            t[i] ? .focus()
                        }, []),
                        X = (0, n.useCallback)(e => {
                            h(), e()
                        }, [h]),
                        Q = (0, n.useCallback)(() => X(m), [X, m]),
                        J = (0, n.useCallback)(() => X(g), [X, g]),
                        Z = (0, n.useCallback)(() => {
                            q(), e || R("header", "account.open", {
                                targetId: "account",
                                interactionType: "open"
                            }), u()
                        }, [q, e, u, R]),
                        ee = (0, n.useCallback)(() => {
                            e || R("header", "account.open", {
                                targetId: "account",
                                interactionType: "open"
                            }), f()
                        }, [e, f, R]),
                        et = B && e && G && (0, i.jsx)(I, {
                            ref: $,
                            id: "desktop-account-menu",
                            role: "menu",
                            "aria-label": s,
                            $top: G.top,
                            $left: G.left,
                            $isRTL: r,
                            $isLoggedIn: a,
                            onMouseEnter: q,
                            onMouseLeave: z,
                            onFocus: q,
                            onBlur: V,
                            onKeyDown: Y,
                            children: a ? (0, i.jsxs)(i.Fragment, {
                                children: [(0, i.jsxs)(A, {
                                    children: [(0, i.jsx)(N, {}), (0, i.jsx)(j, {
                                        children: c
                                    })]
                                }), p.length > 0 && (0, i.jsx)(_, {
                                    children: p.map(e => {
                                        var t;
                                        let a;
                                        return (0, i.jsx)(o(), {
                                            href: (t = e.link, (a = (0, y.A)(t.trim())).startsWith("/") || a.startsWith("#") || a.startsWith("?") || /^https?:\/\//i.test(a) || a.startsWith("mailto:") || a.startsWith("tel:") ? a : `/${a}`),
                                            passHref: !0,
                                            legacyBehavior: !0,
                                            children: (0, i.jsxs)(L, {
                                                $isRTL: r,
                                                role: "menuitem",
                                                onClick: h,
                                                "data-analytics-scope": "header",
                                                "data-analytics-action": "account-link.click",
                                                "data-analytics-target-id": e.text.toLowerCase().replace(/\s+/g, "-"),
                                                "data-analytics-target-name": e.text,
                                                children: [(0, i.jsx)("span", {
                                                    children: e.text
                                                }), (0, i.jsx)(D, {})]
                                            })
                                        }, `${e.text}-${e.link}`)
                                    })
                                }), (0, i.jsx)(P, {
                                    type: "button",
                                    role: "menuitem",
                                    onClick: Q,
                                    "data-analytics-scope": "header",
                                    "data-analytics-action": "logout.click",
                                    "data-analytics-target-id": "logout",
                                    children: d
                                })]
                            }) : (0, i.jsxs)(S, {
                                type: "button",
                                role: "menuitem",
                                onClick: J,
                                "data-analytics-scope": "header",
                                "data-analytics-action": "sign-in.click",
                                "data-analytics-target-id": "sign-in",
                                children: [(0, i.jsx)(T, {}), (0, i.jsx)("span", {
                                    children: l
                                })]
                            })
                        });
                    return (0, i.jsxs)(i.Fragment, {
                        children: [(0, i.jsx)(k, {
                            ref: E,
                            onMouseEnter: Z,
                            onMouseLeave: z,
                            onFocus: q,
                            onBlur: V,
                            children: (0, i.jsx)(C, {
                                id: x.u2,
                                ref: O,
                                type: "button",
                                $isScrolled: t,
                                "aria-label": s,
                                "aria-haspopup": "menu",
                                "aria-expanded": e,
                                "aria-controls": e ? "desktop-account-menu" : void 0,
                                onClick: ee,
                                onKeyDown: K,
                                "data-analytics-target-id": "account",
                                children: (0, i.jsx)(w, {
                                    "aria-hidden": "true",
                                    focusable: "false"
                                })
                            })
                        }), et ? (0, b.createPortal)(et, document.body) : null]
                    })
                });
            var O = a(54587),
                $ = a.n(O),
                H = a(80763),
                M = a(29498);
            let B = h.Ay.div.withConfig({
                    componentId: "sc-82b39e30-0"
                })(['position:fixed;inset:0;z-index:1100;overflow-y:auto;overscroll-behavior:contain;background-color:rgba(8,8,8,0.8);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);font-family:var(--font-gantari),"Founders Grotesk Regular",sans-serif;']),
                U = h.Ay.div.withConfig({
                    componentId: "sc-82b39e30-1"
                })(["width:100%;min-height:100%;margin:0 auto;padding-bottom:80px;"]),
                G = h.Ay.div.withConfig({
                    componentId: "sc-82b39e30-2"
                })(["display:flex;align-items:center;gap:clamp(12px,1.16vw,20px);padding:clamp(40px,4.63vw,80px) clamp(24px,4.63vw,80px) 0;"]),
                F = h.Ay.button.withConfig({
                    componentId: "sc-82b39e30-3"
                })(["display:flex;align-items:center;justify-content:center;width:40px;height:40px;padding:0;border:none;background:none;color:#ffffff;cursor:pointer;flex-shrink:0;svg{width:100%;height:100%;}&:focus-visible{outline:2px solid #ffffff;outline-offset:4px;}"]),
                q = h.Ay.h2.withConfig({
                    componentId: "sc-82b39e30-4"
                })(["margin:0;min-width:0;font-family:var(--font-playfair-display),Georgia,serif;font-weight:500;font-size:clamp(40px,3.7vw,64px);line-height:normal;letter-spacing:-2.56px;color:#ffffff;"]);
            var z = a(24463);
            let W = (0, h.Ay)(B).withConfig({
                    componentId: "sc-2fa081b7-0"
                })(["top:0;padding-top:", "px;&:focus{outline:none;}"], x.v8),
                V = h.Ay.div.withConfig({
                    componentId: "sc-2fa081b7-1"
                })(["display:flex;align-items:flex-start;gap:clamp(24px,7vw,120px);padding:clamp(40px,4.63vw,80px) clamp(24px,4.63vw,80px) 0;box-sizing:border-box;"]),
                K = h.Ay.div.withConfig({
                    componentId: "sc-2fa081b7-2"
                })(["display:flex;flex-direction:column;gap:20px;width:clamp(220px,28vw,360px);flex-shrink:0;padding-top:20px;"]),
                Y = h.Ay.button.withConfig({
                    componentId: "sc-2fa081b7-3"
                })(["display:flex;flex-direction:column;gap:20px;width:100%;padding:0;border:none;background:none;cursor:pointer;text-align:left;span{display:block;padding-left:", ";font-family:var(--font-playfair-display),Georgia,serif;font-weight:600;font-size:clamp(24px,2.08vw,36px);line-height:1.33;letter-spacing:-1.44px;color:", ";transition:color 150ms ease,padding-left 150ms ease;}&:focus{outline:none;}&:focus-visible{outline:2px solid #ffffff;outline-offset:4px;}"], ({
                    $active: e
                }) => e ? "12px" : "0", ({
                    $active: e
                }) => e ? "#ffffff" : "#9e9e9e"),
                X = h.Ay.span.withConfig({
                    componentId: "sc-2fa081b7-4"
                })(["display:block;width:100%;height:", ";background-color:", ";"], ({
                    $active: e
                }) => e ? "1.5px" : "1px", ({
                    $active: e
                }) => e ? "#ffffff" : "rgba(255, 255, 255, 0.24)"),
                Q = h.Ay.div.withConfig({
                    componentId: "sc-2fa081b7-5"
                })(["flex:1 0 0;min-width:0;display:flex;flex-direction:column;gap:64px;padding-bottom:80px;"]),
                J = h.Ay.div.withConfig({
                    componentId: "sc-2fa081b7-6"
                })(["display:flex;flex-direction:column;gap:20px;"]),
                Z = h.Ay.h2.withConfig({
                    componentId: "sc-2fa081b7-7"
                })(["margin:0;font-weight:600;font-size:clamp(16px,1.39vw,24px);line-height:1.17;letter-spacing:2.4px;text-transform:uppercase;color:#ffffff;span{font-weight:400;color:#cccccc;letter-spacing:0.96px;}"]),
                ee = h.Ay.div.withConfig({
                    componentId: "sc-2fa081b7-8"
                })(["display:flex;flex-wrap:wrap;align-items:center;gap:20px;"]),
                et = h.Ay.div.withConfig({
                    componentId: "sc-2fa081b7-9"
                })(["position:relative;width:100%;aspect-ratio:1 / 1;overflow:hidden;border-radius:0;box-shadow:0px 0px 4px 0px rgba(0,0,66,0.1);background:", ';&::after{content:"";position:absolute;inset:0;z-index:1;border:1px solid transparent;border-radius:0;pointer-events:none;transition:border-color 150ms ease;}img{object-fit:cover;}'], ({
                    $variant: e
                }) => "text" === e ? "linear-gradient(180deg, rgba(248, 248, 248, 0.15) 0%, rgba(255, 255, 255, 0.15) 100%)" : "transparent"),
                ea = h.Ay.span.withConfig({
                    componentId: "sc-2fa081b7-10"
                })(["display:flex;align-items:center;justify-content:space-between;width:100%;font-size:16px;line-height:20px;letter-spacing:0.64px;text-transform:uppercase;color:#ffffff;svg{width:24px;height:24px;opacity:0;transform:translateX(-4px);transition:opacity 150ms ease,transform 150ms ease;}"]),
                ei = h.Ay.a.withConfig({
                    componentId: "sc-2fa081b7-11"
                })(["display:flex;flex-direction:column;gap:16px;width:min(256px,100%);min-width:0;max-width:256px;text-decoration:none;&:hover ", ",&:focus-visible ", "{&::after{border-color:#ffffff;}}&:hover ", " svg,&:focus-visible ", " svg{opacity:1;transform:translateX(0);}&:focus{outline:none;}&:focus-visible{outline:2px solid #ffffff;outline-offset:4px;}"], et, et, ea, ea),
                en = h.Ay.div.withConfig({
                    componentId: "sc-2fa081b7-12"
                })(["position:absolute;inset:0;background:radial-gradient(circle at center,rgba(8,8,8,0.2) 0%,rgba(8,8,8,0.1) 100%);pointer-events:none;"]),
                er = h.Ay.div.withConfig({
                    componentId: "sc-2fa081b7-13"
                })(["position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:", "px;height:", "px;mix-blend-mode:plus-lighter;img{object-fit:contain;scale:0.75;}"], ({
                    $width: e
                }) => e, ({
                    $height: e
                }) => e),
                eo = h.Ay.p.withConfig({
                    componentId: "sc-2fa081b7-14"
                })(["position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);margin:0;width:192px;font-weight:700;font-size:32px;line-height:40px;letter-spacing:-0.64px;text-align:center;color:#ffffff;white-space:pre-line;"]),
                es = h.Ay.a.withConfig({
                    componentId: "sc-2fa081b7-15"
                })(["display:flex;align-items:center;justify-content:center;width:128px;padding:16px;border:1px solid transparent;border-radius:1px;background:rgba(255,255,255,0.1);text-decoration:none;font-weight:400;font-size:32px;line-height:40px;letter-spacing:-0.64px;text-align:center;color:#ffffff;box-sizing:border-box;&:hover{border-color:#ffffff;}&:focus-visible{border-color:#ffffff;outline:2px solid #ffffff;outline-offset:4px;}"]),
                el = h.Ay.div.withConfig({
                    componentId: "sc-2fa081b7-16"
                })(["display:flex;align-items:stretch;justify-content:space-between;gap:clamp(24px,7vw,120px);padding:clamp(40px,4.63vw,80px);box-sizing:border-box;min-height:clamp(480px,41.7vw,720px);"]),
                ec = h.Ay.div.withConfig({
                    componentId: "sc-2fa081b7-17"
                })(["display:flex;flex-direction:column;justify-content:space-between;width:clamp(220px,28vw,360px);flex-shrink:0;min-height:clamp(420px,37vw,642px);"]),
                ed = h.Ay.div.withConfig({
                    componentId: "sc-2fa081b7-18"
                })(["display:flex;flex-direction:column;gap:40px;"]),
                ep = h.Ay.div.withConfig({
                    componentId: "sc-2fa081b7-19"
                })(["display:flex;flex-direction:column;gap:20px;"]),
                eu = h.Ay.h2.withConfig({
                    componentId: "sc-2fa081b7-20"
                })(["margin:0;font-family:var(--font-playfair-display),Georgia,serif;font-weight:500;font-size:clamp(40px,3.7vw,64px);line-height:1.125;letter-spacing:-2.56px;color:#ffffff;"]),
                eh = h.Ay.span.withConfig({
                    componentId: "sc-2fa081b7-21"
                })(["display:inline-flex;align-items:center;justify-content:center;align-self:flex-start;gap:10px;padding:6px 10px;background-color:#0a8367;font-weight:600;font-size:18px;line-height:normal;letter-spacing:1.8px;text-transform:uppercase;color:#ffffff;img{width:18px;height:21px;object-fit:contain;}"]),
                ef = h.Ay.div.withConfig({
                    componentId: "sc-2fa081b7-22"
                })(["display:flex;flex-direction:column;gap:20px;width:100%;"]);
            h.Ay.label.withConfig({
                componentId: "sc-2fa081b7-23"
            })(["display:flex;align-items:center;gap:8px;width:160px;padding:8px 0;border-bottom:1px solid rgba(255,255,255,0.35);cursor:text;img{width:15px;height:18px;flex-shrink:0;object-fit:contain;}"]), h.Ay.input.withConfig({
                componentId: "sc-2fa081b7-24"
            })(["flex:1 1 auto;min-width:0;border:none;background:none;outline:none;font-family:inherit;font-weight:400;font-size:20px;line-height:28px;letter-spacing:-0.4px;color:#cccccc;&::placeholder{color:#cccccc;}&:focus{color:#ffffff;}"]);
            let eg = h.Ay.p.withConfig({
                    componentId: "sc-2fa081b7-25"
                })(["margin:0;font-weight:700;font-size:clamp(12px,0.93vw,16px);line-height:1.25;letter-spacing:1.6px;text-transform:uppercase;text-align:center;white-space:pre-line;color:#ffffff;"]),
                em = h.Ay.p.withConfig({
                    componentId: "sc-2fa081b7-26"
                })(["margin:0;font-weight:400;font-size:clamp(18px,1.39vw,24px);line-height:1.33;letter-spacing:-0.48px;color:#9e9e9e;"]),
                ex = (0, h.Ay)(z.P).attrs({
                    variant: "text",
                    tone: "light",
                    size: "medium"
                }).withConfig({
                    componentId: "sc-2fa081b7-27"
                })(['align-self:flex-start;padding:4px 0 6px;line-height:20px;[data-slot="end-icon"]{width:20px;height:20px;}&:hover,&:focus-visible{transform:translateY(-1px);}']),
                eb = h.Ay.div.withConfig({
                    componentId: "sc-2fa081b7-28"
                })(["display:flex;flex-direction:column;gap:20px;width:1088px;max-width:100%;flex-shrink:1;"]),
                ew = h.Ay.h3.withConfig({
                    componentId: "sc-2fa081b7-29"
                })(["margin:0;font-weight:600;font-size:18px;line-height:normal;letter-spacing:1.8px;text-transform:uppercase;color:#ffffff;"]),
                ey = h.Ay.div.withConfig({
                    componentId: "sc-2fa081b7-30"
                })(["position:relative;width:100%;aspect-ratio:1088 / 600;max-height:600px;overflow:hidden;background:#ffffff;> img{object-fit:cover;}"]),
                ev = h.Ay.div.withConfig({
                    componentId: "sc-2fa081b7-31"
                })(["position:absolute;left:0;right:0;bottom:0;height:70%;background:linear-gradient(180deg,rgba(0,0,0,0) 0%,rgba(0,0,0,0.8) 67.315%);pointer-events:none;"]),
                ek = h.Ay.div.withConfig({
                    componentId: "sc-2fa081b7-32"
                })(["position:absolute;left:clamp(16px,4vw,48px);right:clamp(16px,4vw,48px);bottom:clamp(24px,3.6vw,62px);display:flex;align-items:flex-start;justify-content:center;flex-wrap:wrap;gap:clamp(24px,8vw,150px);z-index:1;"]),
                eC = h.Ay.div.withConfig({
                    componentId: "sc-2fa081b7-33"
                })(["display:flex;flex-direction:column;align-items:center;gap:12px;text-align:center;color:#ffffff;flex:1 1 140px;min-width:0;max-width:220px;"]),
                eI = h.Ay.div.withConfig({
                    componentId: "sc-2fa081b7-34"
                })(["position:relative;width:40px;height:40px;img{object-fit:contain;}"]),
                eS = h.Ay.p.withConfig({
                    componentId: "sc-2fa081b7-35"
                })(["margin:0;font-weight:600;font-size:clamp(14px,1.16vw,20px);line-height:1.4;letter-spacing:-0.4px;text-transform:uppercase;"]),
                eA = h.Ay.p.withConfig({
                    componentId: "sc-2fa081b7-36"
                })(["margin:0;font-weight:400;font-size:clamp(12px,0.81vw,14px);line-height:1.4;letter-spacing:-0.28px;"]),
                ej = ({
                    card: e,
                    position: t,
                    onClose: a
                }) => {
                    if ("chip" === e.variant) return (0, i.jsx)(o(), {
                        href: (0, y.A)(e.href),
                        passHref: !0,
                        legacyBehavior: !0,
                        children: (0, i.jsx)(es, {
                            "aria-label": e.label || e.text,
                            onClick: a,
                            "data-analytics-scope": "header",
                            "data-analytics-view": `mega-menu-card-${e.id}.view`,
                            "data-analytics-action": `mega-menu-card-${e.id}.click`,
                            "data-analytics-target-id": e.id,
                            "data-analytics-target-name": e.label || e.text,
                            "data-analytics-position": t,
                            children: e.label || e.text
                        })
                    });
                    let n = !!e.label && "labeled" === e.variant;
                    return (0, i.jsx)(o(), {
                        href: (0, y.A)(e.href),
                        passHref: !0,
                        legacyBehavior: !0,
                        children: (0, i.jsxs)(ei, {
                            "aria-label": e.label || e.text || "Navigate",
                            onClick: a,
                            "data-analytics-scope": "header",
                            "data-analytics-view": `mega-menu-card-${e.id}.view`,
                            "data-analytics-action": `mega-menu-card-${e.id}.click`,
                            "data-analytics-target-id": e.id,
                            "data-analytics-target-name": e.label || e.text,
                            "data-analytics-position": t,
                            children: [(0, i.jsx)(et, {
                                $variant: "text" === e.variant ? "text" : "image",
                                children: "text" === e.variant ? (0, i.jsx)(eo, {
                                    children: e.text
                                }) : (0, i.jsxs)(i.Fragment, {
                                    children: [e.image && (0, i.jsx)($(), {
                                        src: e.image,
                                        alt: "",
                                        fill: !0,
                                        sizes: "256px"
                                    }), "logo" === e.variant && (0, i.jsxs)(i.Fragment, {
                                        children: [(0, i.jsx)(en, {
                                            "aria-hidden": "true"
                                        }), e.logo && e.logoWidth && e.logoHeight && (0, i.jsx)(er, {
                                            $width: e.logoWidth,
                                            $height: e.logoHeight,
                                            children: (0, i.jsx)($(), {
                                                src: e.logo,
                                                alt: e.label || "",
                                                fill: !0,
                                                sizes: `${e.logoWidth}px`
                                            })
                                        })]
                                    })]
                                })
                            }), n && (0, i.jsxs)(ea, {
                                children: [e.label, (0, i.jsx)(H.A, {
                                    "aria-hidden": "true",
                                    focusable: "false"
                                })]
                            })]
                        })
                    })
                },
                e_ = ({
                    item: e,
                    onClose: t,
                    headingId: a
                }) => {
                    let r = e.homeServices,
                        {
                            trackAction: o
                        } = (0, v.$)(),
                        [s, l] = (0, n.useState)(r.services[0] ? .id);
                    (0, n.useEffect)(() => {
                        l(r.services[0] ? .id)
                    }, [e.id, r.services]), (0, n.useEffect)(() => {
                        if (!s) return;
                        let e = r.services.find(e => e.id === s);
                        e && o("header", `home-service-${s}.click`, {
                            targetId: s,
                            targetName: e ? .label,
                            targetPosition: r.services.findIndex(e => e.id === s) + 1,
                            interactionType: "menu-activation"
                        })
                    }, [s, r.services, o]);
                    let c = (0, n.useMemo)(() => r.services.find(e => e.id === s), [r.services, s]);
                    if (!c) return null;
                    let d = r.cta.href;
                    return (0, i.jsxs)(el, {
                        children: [(0, i.jsxs)(ec, {
                            children: [(0, i.jsxs)(ed, {
                                children: [(0, i.jsx)(ep, {
                                    children: (0, i.jsxs)(eu, {
                                        id: a,
                                        children: [r.headingLine1, (0, i.jsx)("br", {}), r.headingLine2]
                                    })
                                }), (0, i.jsx)(ef, {
                                    children: r.services.map(e => (0, i.jsxs)(Y, {
                                        type: "button",
                                        $active: e.id === s,
                                        "aria-pressed": e.id === s,
                                        "data-analytics-scope": "header",
                                        "data-analytics-target-id": e.id,
                                        "data-analytics-target-name": e.label,
                                        onClick: () => l(e.id),
                                        onMouseEnter: () => l(e.id),
                                        onFocus: () => l(e.id),
                                        children: [(0, i.jsx)("span", {
                                            children: e.label
                                        }), (0, i.jsx)(X, {
                                            $active: e.id === s,
                                            "aria-hidden": "true"
                                        })]
                                    }, e.id))
                                })]
                            }), (0, i.jsx)(ex, {
                                href: d,
                                onClick: t,
                                "data-analytics-scope": "header",
                                "data-analytics-action": "home-service-cta.click",
                                "data-analytics-target-id": "home-service-cta",
                                children: r.cta.label
                            })]
                        }), (0, i.jsx)(eb, {
                            children: (0, i.jsxs)(ey, {
                                "data-nav-dropdown-card": "true",
                                children: [(0, i.jsx)($(), {
                                    src: c.mediaImage,
                                    alt: c.mediaImageAlt,
                                    fill: !0,
                                    sizes: "1088px",
                                    priority: !0
                                }), (0, i.jsx)(ev, {
                                    "aria-hidden": "true"
                                }), (0, i.jsx)(ek, {
                                    children: c.benefits.map(e => (0, i.jsxs)(eC, {
                                        children: [(0, i.jsx)(eI, {
                                            children: (0, i.jsx)($(), {
                                                src: e.icon,
                                                alt: "",
                                                fill: !0,
                                                sizes: "40px"
                                            })
                                        }), (0, i.jsx)(eg, {
                                            children: e.title
                                        })]
                                    }, e.id))
                                })]
                            })
                        })]
                    })
                },
                eE = ({
                    item: e,
                    onClose: t,
                    onBackdropRef: a,
                    onMouseEnter: r,
                    onMouseLeave: o,
                    onPointerInteraction: s,
                    onKeyboardNavigation: l,
                    autoFocusPanel: c = !1
                }) => {
                    let d = (0, n.useMemo)(() => e.categories ? ? [], [e.categories]),
                        [p, u] = (0, n.useState)(d[0] ? .id),
                        {
                            trackAction: h
                        } = (0, v.$)(),
                        f = (0, n.useRef)(null),
                        g = (0, n.useCallback)(e => {
                            f.current = e, a(e)
                        }, [a]),
                        m = (0, n.useCallback)(e => {
                            ["Tab", "ArrowDown", "ArrowUp", "Home", "End"].includes(e.key) && l()
                        }, [l]),
                        x = (0, n.useCallback)(() => o(e.id), [e.id, o]);
                    (0, n.useEffect)(() => {
                        u(e.categories ? .[0] ? .id)
                    }, [e.id, e.categories]), (0, M.L)({
                        active: !0,
                        containerRef: f,
                        onEscape: t,
                        initialFocusSelector: !!c && "button[aria-pressed], a[href], button",
                        lockScroll: !1
                    });
                    let b = (0, n.useMemo)(() => d.find(e => e.id === p), [d, p]);
                    (0, n.useEffect)(() => {
                        p && b && h("header", `mega-menu-category-${p}.click`, {
                            targetId: p,
                            targetName: b ? .label,
                            targetPosition: d.findIndex(e => e.id === p) + 1,
                            interactionType: "menu-activation"
                        })
                    }, [b, p, d, h]);
                    let w = "promo" === e.layout && e.promo,
                        y = "home-services" === e.layout && e.homeServices,
                        k = `desktop-nav-${e.id}-heading`,
                        C = (0, n.useCallback)(e => {
                            e.target.closest('a, button, input, label, [data-nav-dropdown-card="true"]') || t()
                        }, [t]),
                        I = (0, n.useCallback)(e => {
                            if ("ArrowDown" !== e.key && "ArrowUp" !== e.key) return;
                            e.preventDefault();
                            let t = d.findIndex(e => e.id === p);
                            if (t < 0) return;
                            let a = "ArrowDown" === e.key ? (t + 1) % d.length : (t - 1 + d.length) % d.length,
                                i = d[a] ? .id;
                            if (!i) return;
                            u(i);
                            let n = e.currentTarget.querySelectorAll("button");
                            n[a] ? .focus()
                        }, [p, d]);
                    return (0, i.jsx)(W, {
                        ref: g,
                        id: `desktop-nav-dropdown-${e.id}`,
                        role: "dialog",
                        "aria-modal": "true",
                        "aria-label": w || y ? void 0 : e.title,
                        "aria-labelledby": w || y ? k : void 0,
                        tabIndex: -1,
                        onClick: C,
                        onMouseEnter: r,
                        onMouseLeave: x,
                        onPointerMove: s,
                        onPointerDownCapture: s,
                        onKeyDownCapture: m,
                        "data-analytics-section": "header",
                        children: (0, i.jsx)(U, {
                            children: y ? (0, i.jsx)(e_, {
                                item: e,
                                onClose: t,
                                headingId: k
                            }) : w && e.promo ? (0, i.jsxs)(el, {
                                children: [(0, i.jsxs)(ec, {
                                    children: [(0, i.jsxs)(ed, {
                                        children: [(0, i.jsxs)(ep, {
                                            children: [(0, i.jsxs)(eu, {
                                                id: k,
                                                children: [e.promo.headingLine1, (0, i.jsx)("br", {}), e.promo.headingLine2]
                                            }), (0, i.jsx)(eh, {
                                                children: e.promo.badge
                                            })]
                                        }), (0, i.jsx)(em, {
                                            children: e.promo.description
                                        })]
                                    }), (0, i.jsx)(ex, {
                                        href: e.promo.cta.href,
                                        onClick: t,
                                        "data-analytics-action": "store-cta.click",
                                        "data-analytics-target-id": "store-cta",
                                        children: e.promo.cta.label
                                    })]
                                }), (0, i.jsxs)(eb, {
                                    children: [(0, i.jsx)(ew, {
                                        children: e.promo.mediaHeading
                                    }), (0, i.jsxs)(ey, {
                                        "data-nav-dropdown-card": "true",
                                        children: [(0, i.jsx)($(), {
                                            src: e.promo.mediaImage,
                                            alt: e.promo.mediaImageAlt,
                                            fill: !0,
                                            sizes: "1088px",
                                            priority: !0
                                        }), (0, i.jsx)(ev, {
                                            "aria-hidden": "true"
                                        }), (0, i.jsx)(ek, {
                                            children: e.promo.benefits.map(e => (0, i.jsxs)(eC, {
                                                children: [(0, i.jsx)(eI, {
                                                    children: (0, i.jsx)($(), {
                                                        src: e.icon,
                                                        alt: "",
                                                        fill: !0,
                                                        sizes: "40px"
                                                    })
                                                }), (0, i.jsxs)("div", {
                                                    children: [(0, i.jsx)(eS, {
                                                        children: e.title
                                                    }), e.subtitle && (0, i.jsx)(eA, {
                                                        children: e.subtitle
                                                    })]
                                                })]
                                            }, e.id))
                                        })]
                                    })]
                                })]
                            }) : (0, i.jsxs)(V, {
                                children: [(0, i.jsx)(K, {
                                    role: "tablist",
                                    "aria-orientation": "vertical",
                                    "aria-label": `${e.title} categories`,
                                    onKeyDown: I,
                                    children: d.map(e => (0, i.jsxs)(Y, {
                                        type: "button",
                                        role: "tab",
                                        $active: e.id === p,
                                        "aria-selected": e.id === p,
                                        tabIndex: e.id === p ? 0 : -1,
                                        "data-analytics-target-id": e.id,
                                        "data-analytics-target-name": e.label,
                                        onMouseEnter: () => u(e.id),
                                        onFocus: () => u(e.id),
                                        onClick: () => u(e.id),
                                        children: [(0, i.jsx)("span", {
                                            children: e.label
                                        }), (0, i.jsx)(X, {
                                            $active: e.id === p,
                                            "aria-hidden": "true"
                                        })]
                                    }, e.id))
                                }), b && (0, i.jsxs)(Q, {
                                    role: "tabpanel",
                                    "aria-label": b.label,
                                    children: [b.cards && (0, i.jsx)(J, {
                                        children: (0, i.jsx)(ee, {
                                            children: b.cards.map((e, a) => (0, i.jsx)(ej, {
                                                card: e,
                                                position: a + 1,
                                                onClose: t
                                            }, e.id))
                                        })
                                    }), b.sections ? .map(e => (0, i.jsxs)(J, {
                                        children: [(e.title || e.subtitle) && (0, i.jsxs)(Z, {
                                            children: [e.title, e.subtitle ? (0, i.jsx)("span", {
                                                children: e.title ? ` ${e.subtitle}` : e.subtitle
                                            }) : null]
                                        }), (0, i.jsx)(ee, {
                                            children: e.cards.map((e, a) => (0, i.jsx)(ej, {
                                                card: e,
                                                position: a + 1,
                                                onClose: t
                                            }, e.id))
                                        })]
                                    }, e.id))]
                                })]
                            })
                        })
                    })
                };
            var eL = a(63435),
                eP = a.n(eL),
                eT = a(48948),
                eN = a(28886),
                eD = a(82421),
                eR = a(60671),
                eO = a(41009),
                e$ = a(54028);
            let eH = h.Ay.div.withConfig({
                    componentId: "sc-6e7a8133-0"
                })(["display:flex;flex-direction:column;gap:clamp(24px,2.3vw,40px);padding:20px clamp(24px,4.63vw,80px) 0;"]),
                eM = h.Ay.div.withConfig({
                    componentId: "sc-6e7a8133-1"
                })(["display:flex;align-items:center;gap:16px;width:100%;padding-bottom:20px;border-bottom:1px solid #ffffff;color:#9e9e9e;font-size:clamp(20px,1.85vw,32px);"]),
                eB = h.Ay.input.withConfig({
                    componentId: "sc-6e7a8133-2"
                })(['flex:1 0 0;min-width:0;padding:0;border:none;background:none;outline:none;font-family:var(--font-gantari),"Founders Grotesk Regular",sans-serif;font-weight:400;font-size:clamp(24px,2.3vw,40px);line-height:normal;letter-spacing:-0.8px;color:#ffffff;&::placeholder{color:#9e9e9e;}', ""], ({
                    $showFocusRing: e
                }) => e && (0, h.AH)(["outline:2px solid #ffffff;outline-offset:4px;"])),
                eU = h.Ay.div.withConfig({
                    componentId: "sc-6e7a8133-3"
                })(["display:flex;flex-direction:column;gap:4px;"]),
                eG = h.Ay.h3.withConfig({
                    componentId: "sc-6e7a8133-4"
                })(["margin:0 0 8px;font-weight:600;font-size:14px;line-height:normal;letter-spacing:1.4px;text-transform:uppercase;color:#9e9e9e;"]),
                eF = h.Ay.button.withConfig({
                    componentId: "sc-6e7a8133-5"
                })(["display:flex;align-items:center;gap:16px;width:100%;padding:16px 0;border:none;border-top:1px solid rgba(255,255,255,0.16);background:none;cursor:pointer;text-align:left;color:#9e9e9e;svg{width:20px;height:20px;flex-shrink:0;}&:hover,&:focus-visible{color:#ffffff;}&:focus-visible{outline:2px solid #ffffff;outline-offset:-2px;}"]),
                eq = h.Ay.span.withConfig({
                    componentId: "sc-6e7a8133-6"
                })(['flex:1 0 0;min-width:0;font-family:var(--font-gantari),"Founders Grotesk Regular",sans-serif;font-size:20px;line-height:normal;color:inherit;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;']),
                ez = h.Ay.p.withConfig({
                    componentId: "sc-6e7a8133-7"
                })(["margin:0;padding:16px 0;font-size:16px;line-height:normal;color:#9e9e9e;"]),
                eW = "desktop-search-dialog-heading",
                eV = "desktop-search-input",
                eK = (e, t) => {
                    let a = e.trim();
                    return a.length >= t && !Number.isNaN(Number(a))
                },
                eY = e => {
                    let t = e.classification ? .toString().toLowerCase() ? ? "",
                        a = e.product_type ? .toString().toLowerCase() ? ? "",
                        i = ["eyeglasses", "sunglasses", "eyeframe"],
                        n = e.searchProductName ? ? String(e.productId ? ? e.objectID);
                    return (i.includes(t) || i.includes(a)) && e.brand_name ? `${e.brand_name} - ${n}` : n
                },
                eX = ({
                    placeholder: e,
                    trendingSearches: t = [],
                    configData: a,
                    onClose: r
                }) => {
                    let o = (0, s.wA)(),
                        [l, c] = (0, n.useState)(""),
                        [d, u] = (0, n.useState)([]),
                        [h, f] = (0, n.useState)([]),
                        [g, m] = (0, n.useState)(!1),
                        [x, b] = (0, n.useState)([]),
                        [w, k] = (0, n.useState)(-1),
                        [C, I] = (0, n.useState)(!1),
                        [S, A] = (0, n.useState)(!1),
                        j = (0, n.useRef)(null),
                        _ = (0, n.useRef)(null),
                        E = (0, n.useRef)(!1),
                        L = (0, n.useRef)(eP()(eN.ALGOLIA_APP_ID || "", eN.ALGOLIA_KEY || "")),
                        P = (0, n.useRef)(new Set),
                        {
                            trackAction: T
                        } = (0, v.$)(),
                        N = (0, s.d4)(e => e.userInfo),
                        {
                            subdirectoryPath: D,
                            country: R
                        } = (0, s.d4)(e => e.pageInfo),
                        O = Number(a ? .ALGOLIA_MIN_KEYSTROKE_LENGTH_PID) || 5,
                        $ = a ? .ALGOLIA_SEARCH_PRODUCT_INDEX || "prod_product_model_index_for_qs_IN",
                        H = a ? .ALGOLIA_SEARCH_QUERY_SUGGESTIONS || eN.Sq,
                        z = (0, n.useMemo)(() => eK(l, O), [l, O]);
                    (0, M.L)({
                        active: !0,
                        containerRef: j,
                        onEscape: r,
                        initialFocusSelector: `#${eV}`
                    }), (0, n.useEffect)(() => {
                        let e = e => {
                                e.metaKey || e.altKey || e.ctrlKey || (E.current = !0)
                            },
                            t = () => {
                                E.current = !1
                            };
                        return document.addEventListener("keydown", e, !0), document.addEventListener("mousedown", t, !0), document.addEventListener("pointerdown", t, !0), () => {
                            document.removeEventListener("keydown", e, !0), document.removeEventListener("mousedown", t, !0), document.removeEventListener("pointerdown", t, !0)
                        }
                    }, []), (0, n.useEffect)(() => {
                        try {
                            let e = localStorage.getItem(eN.b2);
                            b(e ? JSON.parse(e) : [])
                        } catch {
                            b([])
                        }
                    }, []);
                    let W = (0, n.useCallback)(e => {
                            let t = (0, y.A)(e, D || void 0);
                            if (/^https?:\/\//i.test(t)) return t;
                            let a = t.startsWith("/") ? t : `/${t}`;
                            return !D || a.startsWith(D) ? a : `${D}${a}`
                        }, [D]),
                        V = (0, n.useCallback)(async (e, t) => {
                            let a = e.trim();
                            if (!a || S) return;
                            if (t ? .webUrl) {
                                let e = t.webUrl.replace(/^\//, "");
                                window.location.href = `${D||""}/${e}?search=true`;
                                return
                            }
                            A(!0), o((0, e$.updateSearchState)({
                                isSelected: !0
                            }));
                            let i = (0, eR.Ri)(`clientV1_${R}`) ? .toString() || "";
                            try {
                                let e = await o((0, eO.fetchQueryData)({
                                    sessionId: i,
                                    query: a,
                                    pageSize: 15,
                                    pageNumber: 0,
                                    isAlgoliaSearch: !0,
                                    searchType: t ? .isCustomSearch,
                                    subdirectoryPath: D || void 0
                                }));
                                if (e.payload ? .webUrl) {
                                    window.location.href = window.location.protocol + "//" + window.location.host + `/${e.payload.webUrl}?search=true`;
                                    return
                                }
                                if (e.payload ? .isLotBasedSearch) {
                                    window.location.href = `${D||""}/search-lot?q=${encodeURIComponent(a)}&search=true${t?.isCustomSearch?"&searchType=custom":""}`;
                                    return
                                }
                                let n = a.includes("#") ? (0, eD.XX)(a) : a;
                                window.location.href = `${D||""}/search?q=${n}&search=true${t?.isCustomSearch?"&searchType=custom":""}`
                            } catch {
                                window.location.href = `${D||""}/search?q=${a}&search=true`
                            }
                        }, [R, o, S, W, D]),
                        K = (0, n.useCallback)((e, t = "suggestion.click", a) => {
                            let i = e.trim();
                            if (i) {
                                T("search", t, {
                                    targetId: t.split(".")[0],
                                    targetName: i,
                                    targetPosition: a,
                                    query: i,
                                    interactionType: t.replace(".", "-")
                                });
                                try {
                                    localStorage.setItem(eN.wd, "query-search")
                                } catch {}(0, eD.gA)({
                                    query: i,
                                    objectID: i
                                }, N), V(i)
                            }
                        }, [V, T, N]),
                        Y = (0, n.useCallback)((e, t) => {
                            let a = eY(e),
                                i = String(e.productId ? ? e.objectID);
                            T("search", "pid.click", {
                                targetId: i,
                                targetName: a,
                                targetPosition: t,
                                query: i,
                                interactionType: "pid-search",
                                destinationUrl: e.webUrl
                            });
                            try {
                                localStorage.setItem(eN.wd, "pid-search")
                            } catch {}(0, eD.gA)({
                                query: i,
                                objectID: e.objectID,
                                derivedName: a,
                                thumbnailUrl: e.imageUrl,
                                webUrl: e.webUrl || ""
                            }, N), V(e.objectID, {
                                webUrl: e.webUrl
                            })
                        }, [V, T, N]),
                        X = (0, n.useCallback)((e, t) => {
                            let a = e.query.trim();
                            if (a) {
                                T("search", "recent.click", {
                                    targetId: e.objectID || a,
                                    targetName: a,
                                    targetPosition: t,
                                    query: a,
                                    interactionType: "recent-search"
                                });
                                try {
                                    localStorage.setItem(eN.wd, "recent-search")
                                } catch {}
                                if ((0, eD.gA)(e, N), e.webUrl) return void V(a, {
                                    webUrl: e.webUrl
                                });
                                V(e.objectID || a, {
                                    isCustomSearch: !0
                                })
                            }
                        }, [V, T, N]),
                        Q = (0, n.useCallback)((e, t) => {
                            T("search", "trending.click", {
                                targetId: e.id,
                                targetName: e.label,
                                targetPosition: t,
                                query: e.label,
                                interactionType: "trending-search",
                                destinationUrl: W(e.href)
                            }), (0, eD.gA)({
                                query: e.label,
                                objectID: e.id
                            }, N), window.location.href = W(e.href)
                        }, [W, T, N]),
                        J = (0, n.useCallback)(e => {
                            let t = e.trim();
                            if (t) {
                                T("search", "query.submit", {
                                    targetId: "query",
                                    targetName: t,
                                    query: t,
                                    interactionType: "query-submit"
                                });
                                try {
                                    localStorage.setItem(eN.wd, "custom-search")
                                } catch {}(0, eD.gA)({
                                    query: t,
                                    objectID: t
                                }, N), V(t, {
                                    isCustomSearch: !0
                                })
                            }
                        }, [V, T, N]),
                        Z = e => {
                            let t = e.trim();
                            if (!t) {
                                u([]), f([]), m(!1);
                                return
                            }
                            eK(t, O) ? L.current.search([{
                                indexName: $,
                                query: t,
                                params: {
                                    hitsPerPage: 8,
                                    restrictSearchableAttributes: ["productId"],
                                    clickAnalytics: !0
                                }
                            }]).then(({
                                results: e
                            }) => {
                                f(e[0] ? .hits ? ? []), u([]), m(!1)
                            }).catch(() => {
                                f([]), u([]), m(!1)
                            }) : L.current.search([{
                                indexName: H,
                                query: t,
                                params: {
                                    hitsPerPage: 8,
                                    clickAnalytics: !0
                                }
                            }]).then(({
                                results: e
                            }) => {
                                u(e[0] ? .hits ? ? []), f([]), m(!1)
                            }).catch(() => {
                                u([]), f([]), m(!1)
                            })
                        },
                        ee = (0, n.useRef)(Z);
                    ee.current = Z;
                    let et = (0, n.useRef)(null),
                        ea = (0, n.useCallback)(e => {
                            et.current && clearTimeout(et.current), et.current = setTimeout(() => {
                                ee.current(e)
                            }, 300)
                        }, []);
                    (0, n.useEffect)(() => () => {
                        et.current && clearTimeout(et.current)
                    }, []);
                    let ei = l.trim().length > 0,
                        en = ei ? z ? h.map(e => String(e.productId ? ? e.objectID)) : d.map(e => e.query) : [...x.map(e => e.query), ...t.map(e => e.label)];
                    (0, n.useEffect)(() => {
                        let e = l.trim();
                        !e || g || P.current.has(e) || (z ? h.length > 0 : d.length > 0) || (P.current.add(e), T("search", "no-results.response", {
                            targetId: "no-results",
                            targetName: e,
                            query: e,
                            resultCount: 0,
                            responseStatus: "no-results",
                            interactionType: "search-response"
                        }))
                    }, [l, g, z, h.length, d.length, T]);
                    let er = ei && !g && (z ? 0 === h.length : 0 === d.length);
                    return (0, i.jsx)(B, {
                        ref: j,
                        id: "desktop-search-dialog",
                        role: "dialog",
                        "aria-modal": "true",
                        "aria-labelledby": eW,
                        tabIndex: -1,
                        "data-analytics-section": "search",
                        children: (0, i.jsxs)(U, {
                            children: [(0, i.jsxs)(G, {
                                children: [(0, i.jsx)(q, {
                                    id: eW,
                                    children: "Search Lenskart"
                                }), (0, i.jsx)(F, {
                                    type: "button",
                                    onClick: r,
                                    "aria-label": "Close search",
                                    "data-analytics-scope": "search",
                                    "data-analytics-action": "close.click",
                                    "data-analytics-target-id": "close",
                                    style: {
                                        marginLeft: "auto"
                                    },
                                    children: (0, i.jsx)(eT.A, {
                                        "aria-hidden": "true",
                                        focusable: "false"
                                    })
                                })]
                            }), (0, i.jsxs)(eH, {
                                children: [(0, i.jsx)(eM, {
                                    children: (0, i.jsx)(eB, {
                                        ref: _,
                                        id: eV,
                                        type: "text",
                                        value: l,
                                        onChange: e => {
                                            let t = e.target.value.slice(0, 100);
                                            c(t), k(-1), m(!0), ea(t)
                                        },
                                        onKeyDown: e => {
                                            if ("ArrowDown" === e.key && en.length > 0) {
                                                e.preventDefault(), k(e => (e + 1) % en.length);
                                                return
                                            }
                                            if ("ArrowUp" === e.key && en.length > 0) {
                                                e.preventDefault(), k(e => e <= 0 ? en.length - 1 : e - 1);
                                                return
                                            }
                                            if ("Enter" === e.key) {
                                                if (w >= 0 && en[w]) {
                                                    if (e.preventDefault(), ei) {
                                                        if (z) {
                                                            let e = h[w];
                                                            e && Y(e, w + 1);
                                                            return
                                                        }
                                                        let e = d[w];
                                                        K(e ? .objectID || en[w], "suggestion.click", w + 1);
                                                        return
                                                    }
                                                    let a = t.find(e => e.label === en[w]);
                                                    if (a) return void Q(a, w - x.length + 1);
                                                    let i = x[w];
                                                    return i ? void X(i, w + 1) : void K(en[w], "recent.click", w + 1)
                                                }
                                                J(l)
                                            }
                                        },
                                        onFocus: () => {
                                            I(E.current)
                                        },
                                        onBlur: () => {
                                            I(!1)
                                        },
                                        $showFocusRing: C,
                                        placeholder: e || "Looking for a product, brand, or category?",
                                        autoComplete: "off",
                                        maxLength: 100,
                                        "aria-label": "Search Lenskart",
                                        "aria-autocomplete": "list",
                                        "aria-controls": "desktop-search-suggestions",
                                        "aria-activedescendant": w >= 0 ? `desktop-search-option-${w}` : void 0,
                                        role: "combobox",
                                        "data-analytics-scope": "search",
                                        "data-analytics-action": "typing.input",
                                        "data-analytics-trigger": "input",
                                        "data-analytics-target-id": "query",
                                        "aria-expanded": en.length > 0
                                    })
                                }), ei ? (0, i.jsx)(eU, {
                                    id: "desktop-search-suggestions",
                                    role: "listbox",
                                    "aria-label": z ? "Product suggestions" : "Search suggestions",
                                    "aria-live": "polite",
                                    children: z ? h.length > 0 ? h.map((e, t) => (0, i.jsxs)(eF, {
                                        id: `desktop-search-option-${t}`,
                                        type: "button",
                                        role: "option",
                                        "aria-selected": w === t,
                                        onClick: () => Y(e, t + 1),
                                        children: [(0, i.jsx)(p.A, {
                                            "aria-hidden": "true",
                                            focusable: "false"
                                        }), (0, i.jsx)(eq, {
                                            children: eY(e)
                                        })]
                                    }, e.objectID)) : er && (0, i.jsxs)(ez, {
                                        children: ["No products found — press Enter to search for “", l, "”."]
                                    }) : d.length > 0 ? d.map((e, t) => (0, i.jsxs)(eF, {
                                        id: `desktop-search-option-${t}`,
                                        type: "button",
                                        role: "option",
                                        "aria-selected": w === t,
                                        onClick: () => K(e.objectID || e.query, "suggestion.click", t + 1),
                                        children: [(0, i.jsx)(p.A, {
                                            "aria-hidden": "true",
                                            focusable: "false"
                                        }), (0, i.jsx)(eq, {
                                            children: e.query
                                        })]
                                    }, e.objectID)) : er && (0, i.jsxs)(ez, {
                                        children: ["No suggestions — press Enter to search for “", l, "”."]
                                    })
                                }) : (0, i.jsxs)(i.Fragment, {
                                    children: [x.length > 0 && (0, i.jsxs)(eU, {
                                        id: "desktop-search-suggestions",
                                        role: "listbox",
                                        "aria-label": "Recent searches",
                                        children: [(0, i.jsx)(eG, {
                                            children: "Recent Searches"
                                        }), x.map((e, t) => (0, i.jsxs)(eF, {
                                            id: `desktop-search-option-${t}`,
                                            type: "button",
                                            role: "option",
                                            "aria-selected": w === t,
                                            onClick: () => X(e, t + 1),
                                            children: [(0, i.jsx)(p.A, {
                                                "aria-hidden": "true",
                                                focusable: "false"
                                            }), (0, i.jsx)(eq, {
                                                children: e.query
                                            })]
                                        }, e.objectID ? ? `${e.query}-${t}`))]
                                    }), t.length > 0 && (0, i.jsxs)(eU, {
                                        role: "listbox",
                                        "aria-label": "Trending searches",
                                        children: [(0, i.jsx)(eG, {
                                            children: "Trending Searches"
                                        }), t.map((e, t) => {
                                            let a = x.length + t;
                                            return (0, i.jsxs)(eF, {
                                                id: `desktop-search-option-${a}`,
                                                type: "button",
                                                role: "option",
                                                "aria-selected": w === a,
                                                onClick: () => Q(e, t + 1),
                                                children: [(0, i.jsx)(p.A, {
                                                    "aria-hidden": "true",
                                                    focusable: "false"
                                                }), (0, i.jsx)(eq, {
                                                    children: e.label
                                                })]
                                            }, e.id)
                                        })]
                                    })]
                                })]
                            })]
                        })
                    })
                };
            var eQ = a(53184);
            let eJ = ({
                    isScrolled: e
                }) => {
                    let t = (0, s.d4)(e => e.wishListInfo.numberOfProducts),
                        a = (0, s.d4)(e => e.wishListInfo.isLoading);
                    return (0, i.jsxs)(f, {
                        $isScrolled: e,
                        children: [(0, i.jsx)(eQ.A, {
                            "aria-hidden": "true",
                            focusable: "false"
                        }), !a && t > 0 && (0, i.jsx)(g, {
                            $isScrolled: e,
                            "aria-hidden": "true",
                            children: t
                        })]
                    })
                },
                eZ = h.Ay.header.withConfig({
                    componentId: "sc-37933dc4-0"
                })(['position:fixed;top:0;left:0;right:0;z-index:1000;font-family:var(--font-gantari),"Founders Grotesk Regular",sans-serif;transition:background-color 350ms cubic-bezier(0.16,1,0.3,1),border-color 350ms cubic-bezier(0.16,1,0.3,1),box-shadow 350ms cubic-bezier(0.16,1,0.3,1),backdrop-filter 350ms cubic-bezier(0.16,1,0.3,1);', ""], ({
                    $isScrolled: e,
                    $isNavOverlayOpen: t
                }) => t ? (0, h.AH)(["z-index:1200;background:transparent;backdrop-filter:none;-webkit-backdrop-filter:none;border-bottom:1px solid transparent;box-shadow:none;transition:background-color 350ms cubic-bezier(0.16,1,0.3,1),border-color 350ms cubic-bezier(0.16,1,0.3,1);"]) : e ? (0, h.AH)(["background-color:#ffffff;border-bottom:1px solid #f5f5f5;box-shadow:0px 4px 16px 0px rgba(0,0,66,0.08);"]) : (0, h.AH)(["background:linear-gradient( 180deg,rgba(8,8,8,0.4) 0%,rgba(8,8,8,0.3) 57.19%,rgba(8,8,8,0) 100% );backdrop-filter:blur(0px);box-shadow:0px 4px 16px 0px rgba(0,0,66,0);"])),
                e0 = h.Ay.div.withConfig({
                    componentId: "sc-37933dc4-1"
                })(["display:flex;align-items:center;gap:clamp(16px,2.3vw,40px);width:100%;margin:0 auto;padding:15px clamp(24px,3.7vw,64px);box-sizing:border-box;"]),
                e1 = h.Ay.div.withConfig({
                    componentId: "sc-37933dc4-2"
                })(["display:flex;align-items:center;flex-shrink:0;color:", ";", ""], ({
                    $isScrolled: e,
                    $isNavOverlayOpen: t
                }) => e && !t ? "#333333" : "#ffffff", ({
                    $isScrolled: e,
                    $isNavOverlayOpen: t
                }) => !e && !t && (0, h.AH)(["mix-blend-mode:plus-lighter;filter:drop-shadow(0 0 2px rgba(0,0,66,0.1));"])),
                e2 = h.Ay.a.withConfig({
                    componentId: "sc-37933dc4-3"
                })(["display:block;width:88px;height:44px;line-height:0;svg{width:100%;height:100%;}"]),
                e4 = h.Ay.nav.withConfig({
                    componentId: "sc-37933dc4-4"
                })(["display:flex;align-items:center;flex:1 1 auto;min-width:0;flex-wrap:wrap;gap:clamp(4px,0.7vw,12px);font-weight:400;font-size:clamp(14px,1.16vw,20px);line-height:28px;letter-spacing:-0.4px;color:", ";", ""], ({
                    $isScrolled: e,
                    $isNavOverlayOpen: t
                }) => e && !t ? "#333333" : "#ffffff", ({
                    $isScrolled: e,
                    $isNavOverlayOpen: t
                }) => !e && !t && (0, h.AH)(["mix-blend-mode:plus-lighter;filter:drop-shadow(0 0 2px rgba(0,0,66,0.1));"])),
                e8 = h.Ay.a.withConfig({
                    componentId: "sc-37933dc4-5"
                })(["display:flex;position:relative;align-items:center;justify-content:center;gap:4px;flex-shrink:1;min-width:0;cursor:pointer;color:inherit;text-decoration:none;border:none;background:none;padding:clamp(4px,0.46vw,8px);font:inherit;letter-spacing:inherit;white-space:nowrap;font-weight:", ';&:hover{font-weight:600;}&::after{position:absolute;right:clamp(4px,0.46vw,8px);bottom:0;left:clamp(4px,0.46vw,8px);height:1.5px;background-color:currentColor;content:"";transform:scaleX(', ");transform-origin:left;transition:transform 250ms ease;}&:hover::after{transform:scaleX(1);}&:focus-visible{outline:2px solid currentColor;outline-offset:4px;}"], ({
                    $isActive: e
                }) => e ? 600 : "inherit", ({
                    $isActive: e
                }) => +!!e),
                e3 = h.Ay.div.withConfig({
                    componentId: "sc-37933dc4-6"
                })(["display:flex;flex:0 1 auto;min-width:0;justify-content:flex-end;align-items:center;gap:clamp(12px,1.16vw,20px);", ""], ({
                    $isScrolled: e,
                    $isNavOverlayOpen: t
                }) => !e && !t && (0, h.AH)(["mix-blend-mode:plus-lighter;filter:drop-shadow(0 0 2px rgba(0,0,66,0.1));"])),
                e6 = h.Ay.a.withConfig({
                    componentId: "sc-37933dc4-7"
                })(["display:flex;align-items:center;gap:8px;width:clamp(96px,9.26vw,160px);min-width:0;padding:8px 12px 8px 8px;border:none;background:none;cursor:pointer;font-family:inherit;border-bottom:1px solid #9e9e9e;color:#9e9e9e;text-decoration:none;font-size:clamp(14px,1.16vw,20px);font-weight:400;line-height:24px;letter-spacing:-0.4px;span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}svg{width:28px;height:28px;flex-shrink:0;path{stroke:", ";}}&:focus-visible{outline:2px solid currentColor;outline-offset:4px;}"], ({
                    $isScrolled: e,
                    $isNavOverlayOpen: t
                }) => e && !t ? "var(--neutrals-black-l-1, #333)" : "#ffffff"),
                e5 = h.Ay.div.withConfig({
                    componentId: "sc-37933dc4-8"
                })(["display:flex;align-items:center;gap:8px;"]),
                e7 = h.Ay.a.withConfig({
                    componentId: "sc-37933dc4-9"
                })(["display:flex;align-items:center;justify-content:center;padding:8px;width:auto;height:auto;color:", ";svg{width:28px;height:28px;}&:focus-visible{outline:2px solid currentColor;outline-offset:4px;}"], ({
                    $isScrolled: e,
                    $isNavOverlayOpen: t
                }) => e && !t ? "#333333" : "#ffffff"),
                e9 = n.memo(({
                    id: e,
                    data: t,
                    configData: a,
                    localeData: r,
                    userInfo: u,
                    pageInfo: h,
                    navDropdownConfig: f,
                    forceScrolled: g = !1
                }) => {
                    let b = (0, s.wA)(),
                        {
                            trackAction: w
                        } = (0, v.$)(),
                        [k, C] = (0, n.useState)(g),
                        [I, S] = (0, n.useState)(null),
                        A = (0, n.useRef)(null),
                        j = (0, n.useRef)(null),
                        _ = (0, n.useRef)(null),
                        E = (0, n.useRef)(!1),
                        L = (0, n.useRef)(!1),
                        P = (0, n.useRef)(!1);
                    (0, n.useEffect)(() => {
                        if (g) return void C(!0);
                        let e = document.getElementById(x.gl);
                        if (!e) return void C(!0);
                        let t = new IntersectionObserver(e => {
                            let t = e[0];
                            t && C(!t.isIntersecting)
                        }, {
                            threshold: 0,
                            rootMargin: `-${x.v8}px 0px 0px 0px`
                        });
                        return t.observe(e), () => t.disconnect()
                    }, [g]), (0, n.useEffect)(() => {
                        P.current = !1;
                        let e = () => {
                            P.current = !0
                        };
                        return window.addEventListener("pointermove", e, {
                            passive: !0,
                            once: !0
                        }), () => window.removeEventListener("pointermove", e)
                    }, []);
                    let T = (0, n.useCallback)(() => {
                            null !== A.current && (clearTimeout(A.current), A.current = null)
                        }, []),
                        N = (0, n.useCallback)(e => {
                            T(), A.current = setTimeout(() => {
                                A.current = null;
                                let t = j.current,
                                    a = _.current;
                                t ? .dataset.navId === e && t.matches(":hover") || a ? .id === `desktop-nav-dropdown-${e}` && a.matches(":hover") || E.current && a ? .contains(document.activeElement) || S(t => t ? .type === "nav" && t.navId === e ? null : t)
                            }, 300)
                        }, [T]),
                        D = (0, n.useCallback)(e => {
                            let t = e.currentTarget.dataset.navId;
                            t && N(t)
                        }, [N]),
                        O = (0, n.useCallback)(e => {
                            _.current = e
                        }, []),
                        $ = (0, n.useCallback)(() => {
                            E.current = !0, T()
                        }, [T]),
                        H = (0, n.useCallback)(() => {
                            E.current = !1, T()
                        }, [T]),
                        M = (0, n.useCallback)(() => {
                            E.current = !1
                        }, []);
                    (0, n.useEffect)(() => T, [T]);
                    let B = (0, n.useCallback)(() => {
                            T(), E.current = !1, S(null)
                        }, [T]),
                        U = (0, n.useCallback)(() => {
                            T(), S({
                                type: "account"
                            })
                        }, [T]),
                        G = (0, n.useCallback)(() => {
                            T(), S(e => e ? .type === "account" ? null : e)
                        }, [T]),
                        F = (0, n.useCallback)(() => {
                            T(), S(e => e ? .type === "account" ? null : {
                                type: "account"
                            })
                        }, [T]),
                        q = (0, n.useCallback)(e => {
                            let t = e.currentTarget.dataset.navId;
                            if (t) {
                                if ("ArrowDown" === e.key) {
                                    e.preventDefault(), $(), j.current = e.currentTarget, L.current = !0, (I ? .type !== "nav" || I.navId !== t) && w("header", `nav-${t}.open`, {
                                        targetId: t,
                                        targetName: e.currentTarget.textContent ? .trim(),
                                        targetPosition: e.currentTarget.dataset.analyticsPosition,
                                        interactionType: "menu-open"
                                    }), S({
                                        type: "nav",
                                        navId: t
                                    });
                                    return
                                }
                                "Tab" === e.key && I ? .type === "nav" && I.navId === t && $(), "Escape" === e.key && (e.preventDefault(), T(), S(e => e ? .type === "nav" ? null : e))
                            }
                        }, [T, $, I, w]),
                        z = (0, n.useCallback)(e => {
                            if (!P.current) return;
                            L.current = !1, E.current = !1, j.current = e.currentTarget, T();
                            let t = e.currentTarget.dataset.navId;
                            t && ((I ? .type !== "nav" || I.navId !== t) && w("header", `nav-${t}.open`, {
                                targetId: t,
                                targetName: e.currentTarget.textContent ? .trim(),
                                targetPosition: e.currentTarget.dataset.analyticsPosition,
                                interactionType: "menu-open"
                            }), S(e => e ? .type === "nav" && e.navId === t ? e : {
                                type: "nav",
                                navId: t
                            }))
                        }, [T, I, w]),
                        W = (0, n.useCallback)(() => {
                            T(), S(e => e ? .type === "search" ? null : {
                                type: "search"
                            })
                        }, [T]),
                        V = (0, n.useCallback)(() => {
                            b((0, c.x5)(!0))
                        }, [b]),
                        {
                            logo: K,
                            navLinks: Y,
                            search: X,
                            actions: Q
                        } = t,
                        J = (0, n.useMemo)(() => {
                            let e = a ? .SIGN_IN_DROP_LINKS;
                            return Array.isArray(e) ? e.filter(e => "object" == typeof e && null !== e && "string" == typeof e.text && !!e.text.trim() && "string" == typeof e.link && !!e.link.trim()) : []
                        }, [a ? .SIGN_IN_DROP_LINKS]),
                        Z = (0, n.useMemo)(() => [u ? .userDetails ? .firstName ? .trim() || "", u ? .userDetails ? .lastName ? .trim() || ""].filter(Boolean).join(" ") || u ? .email || Q.account.label, [Q.account.label, u ? .email, u ? .userDetails ? .firstName, u ? .userDetails ? .lastName]);
                    (0, n.useEffect)(() => {
                        if (I ? .type !== "nav") return;
                        let e = document.body.style.overflow,
                            t = document.documentElement.style.overflow;
                        return document.body.style.overflow = "hidden", document.documentElement.style.overflow = "hidden", () => {
                            document.body.style.overflow = e, document.documentElement.style.overflow = t
                        }
                    }, [I]);
                    let ee = I ? .type === "nav" ? f ? .navItems.find(e => e.id === I.navId) : void 0,
                        et = I ? .type === "nav",
                        ea = (0, n.useCallback)(e => {
                            if (!et) return;
                            let t = e.target;
                            if (!(t instanceof Element)) return;
                            let a = t.closest("[data-nav-id]");
                            a && (j.current = a, T())
                        }, [T, et]),
                        ei = (0, n.useCallback)(e => {
                            if (!et) return;
                            let t = e.target;
                            t instanceof Element && (t.closest("a, button, input, label, [data-nav-id], [role='button']") || B())
                        }, [B, et]);
                    return (0, i.jsxs)(i.Fragment, {
                        children: [(0, i.jsx)(eZ, {
                            id: e,
                            $isScrolled: k,
                            $isNavOverlayOpen: et,
                            onMouseEnter: et ? ea : void 0,
                            onPointerMove: et ? M : void 0,
                            onClick: et ? ei : void 0,
                            "data-analytics-section": "header",
                            children: (0, i.jsxs)(e0, {
                                children: [(0, i.jsx)(e1, {
                                    $isScrolled: k,
                                    $isNavOverlayOpen: et,
                                    children: (0, i.jsx)(o(), {
                                        href: (0, y.A)(K.href),
                                        passHref: !0,
                                        legacyBehavior: !0,
                                        children: (0, i.jsx)(e2, {
                                            "aria-label": K.alt,
                                            "data-analytics-action": "logo.click",
                                            "data-analytics-target-id": "logo",
                                            "data-analytics-target-name": K.alt,
                                            children: (0, i.jsx)(d.A, {
                                                "aria-hidden": "true",
                                                focusable: "false"
                                            })
                                        })
                                    })
                                }), (0, i.jsx)(e4, {
                                    $isScrolled: k,
                                    $isNavOverlayOpen: et,
                                    "aria-label": "Main",
                                    children: Y.map((e, t) => {
                                        if (!f ? .navItems.some(t => t.id === e.id)) return (0, i.jsx)(o(), {
                                            href: (0, y.A)(e.href),
                                            passHref: !0,
                                            legacyBehavior: !0,
                                            children: (0, i.jsx)(e8, {
                                                "data-analytics-action": `nav-${e.id}.click`,
                                                "data-analytics-target-id": e.id,
                                                "data-analytics-target-name": e.label,
                                                "data-analytics-position": t + 1,
                                                children: e.label
                                            })
                                        }, e.id);
                                        let a = I ? .type === "nav" && I.navId === e.id;
                                        return (0, i.jsx)(o(), {
                                            href: (0, y.A)(e.href),
                                            passHref: !0,
                                            legacyBehavior: !0,
                                            children: (0, i.jsx)(e8, {
                                                "data-nav-id": e.id,
                                                "data-analytics-target-id": e.id,
                                                "data-analytics-target-name": e.label,
                                                "data-analytics-position": t + 1,
                                                $isActive: a,
                                                "aria-expanded": a,
                                                "aria-haspopup": "dialog",
                                                "aria-controls": a ? `desktop-nav-dropdown-${e.id}` : void 0,
                                                onMouseEnter: z,
                                                onMouseLeave: D,
                                                onKeyDown: q,
                                                children: e.label
                                            })
                                        }, e.id)
                                    })
                                }), (0, i.jsxs)(e3, {
                                    $isScrolled: k,
                                    $isNavOverlayOpen: et,
                                    children: [(0, i.jsxs)(e6, {
                                        as: "button",
                                        type: "button",
                                        $isScrolled: k,
                                        $isNavOverlayOpen: et,
                                        "aria-label": X.placeholder,
                                        "aria-expanded": I ? .type === "search",
                                        "aria-haspopup": "dialog",
                                        "aria-controls": "desktop-search-dialog",
                                        onClick: W,
                                        "data-analytics-action": "search.open",
                                        "data-analytics-target-id": "search",
                                        children: [(0, i.jsx)(p.A, {
                                            "aria-hidden": "true",
                                            focusable: "false"
                                        }), (0, i.jsx)("span", {
                                            children: X.placeholder
                                        })]
                                    }), (0, i.jsxs)(e5, {
                                        children: [(0, i.jsx)(o(), {
                                            href: (0, y.A)(Q.wishlist.href),
                                            passHref: !0,
                                            legacyBehavior: !0,
                                            children: (0, i.jsx)(e7, {
                                                $isScrolled: k,
                                                $isNavOverlayOpen: et,
                                                "aria-label": Q.wishlist.label,
                                                "data-analytics-action": "wishlist.click",
                                                "data-analytics-target-id": "wishlist",
                                                children: (0, i.jsx)(eJ, {
                                                    isScrolled: k && !et
                                                })
                                            })
                                        }), (0, i.jsx)(o(), {
                                            href: (0, y.A)(Q.cart.href),
                                            passHref: !0,
                                            legacyBehavior: !0,
                                            children: (0, i.jsx)(e7, {
                                                $isScrolled: k,
                                                $isNavOverlayOpen: et,
                                                "aria-label": Q.cart.label,
                                                "data-analytics-action": "cart.click",
                                                "data-analytics-target-id": "cart",
                                                children: (0, i.jsx)(m, {
                                                    isScrolled: k && !et
                                                })
                                            })
                                        }), (0, i.jsx)(R, {
                                            isOpen: I ? .type === "account",
                                            isScrolled: k && !et,
                                            isLoggedIn: !!u ? .isLogin,
                                            isRTL: !!h ? .isRTL,
                                            accountLabel: Q.account.label,
                                            signedOutLabel: Q.account.signedOutLabel,
                                            displayName: Z,
                                            logoutLabel: r ? .LOGOUT || "Logout",
                                            links: J,
                                            onOpen: U,
                                            onClose: G,
                                            onToggle: F,
                                            onSignIn: V,
                                            onLogout: l.x
                                        })]
                                    })]
                                })]
                            })
                        }), ee && (0, i.jsx)(eE, {
                            item: ee,
                            onClose: B,
                            onBackdropRef: O,
                            onMouseEnter: T,
                            onMouseLeave: N,
                            onPointerInteraction: H,
                            onKeyboardNavigation: $,
                            autoFocusPanel: L.current
                        }), I ? .type === "search" && (0, i.jsx)(eX, {
                            placeholder: "Looking for a product, brand, or category?",
                            trendingSearches: X.trendingSearches,
                            configData: a,
                            onClose: B
                        })]
                    })
                })
        },
        44080: (e, t, a) => {
            a.d(t, {
                J1: () => r,
                Jx: () => i,
                Sc: () => o,
                a3: () => n
            });
            let i = "Confirm Order Details",
                n = e => e ? .reorder === "true",
                r = (e, t) => n(t) ? e ? .prescription ? ? null : null,
                o = (e, t) => !!r(e ? .meta, t)
        },
        54028: (e, t, a) => {
            a.r(t), a.d(t, {
                algoliaSearchSlice: () => d,
                default: () => x,
                getTrendingSearch: () => c,
                updateRecentSearches: () => g,
                updateResultState: () => f,
                updateSearchError: () => u,
                updateSearchLoading: () => p,
                updateSearchState: () => h,
                updateTrendingSearches: () => m
            });
            var i = a(18318),
                n = a(41255),
                r = a(96425),
                o = a(83348),
                s = a(60671),
                l = a(28886);
            let c = (0, o.zD)("getTrendingSearch", async (e, t) => {
                    t.dispatch(p(!0));
                    let a = new r.Wn("https://api-gateway.juno.lenskart.com");
                    a.sessionToken = e.sessionId, a.setHeaders(s.NR), a.setMethod(n.X.GET);
                    let {
                        data: o,
                        error: c
                    } = await (0, i.getTrendingSearch)(a);
                    try {
                        if (!c.isError) return localStorage.setItem(l.bd, JSON.stringify(o.searches)), o;
                        return t.dispatch(p(!1)), localStorage.setItem(l.bd, JSON.stringify([])), []
                    } catch (e) {
                        return e
                    }
                }),
                d = (0, o.Z0)({
                    name: "algoliaSearch",
                    initialState: {
                        isLoading: !0,
                        isError: !1,
                        errorMessage: "",
                        data: [],
                        showResult: !1,
                        noResult: !1,
                        isOpen: !0,
                        recentSearches: [],
                        trendingSearches: [],
                        isSelected: !1
                    },
                    reducers: {
                        updateSearchLoading: (e, t) => {
                            e.isLoading = t.payload
                        },
                        updateSearchError: (e, t) => {
                            e.isError = t.payload.error, e.errorMessage = t.payload.errorMessage, e.showResult = !0, e.noResult = !0
                        },
                        updateSearchState: (e, t) => {
                            e.showResult = t.payload.showResult, e.isSelected = t.payload.isSelected
                        },
                        updateResultState: (e, t) => {
                            e.noResult = t.payload.noResult
                        },
                        updateRecentSearches: (e, t) => {
                            e.recentSearches = t.payload.recentSearches
                        },
                        updateTrendingSearches: (e, t) => {
                            e.trendingSearches = t.payload.trendingSearches
                        }
                    },
                    extraReducers: e => {
                        e.addCase(c.fulfilled, (e, t) => {
                            e.trendingSearches = t.payload, e.isLoading = !1, e.isError = !1, e.errorMessage = ""
                        })
                    }
                }),
                {
                    updateSearchLoading: p,
                    updateSearchError: u,
                    updateSearchState: h,
                    updateResultState: f,
                    updateRecentSearches: g,
                    updateTrendingSearches: m
                } = d.actions,
                x = d.reducer
        },
        59411: (e, t, a) => {
            a.d(t, {
                o: () => n
            });
            let i = a(85452).qN;

            function n(e) {
                return e.rimlessSlice ? ? i
            }
        },
        68503: (e, t, a) => {
            a.d(t, {
                Xj: () => d,
                jW: () => u,
                vC: () => p
            });
            var i = a(48230),
                n = a.n(i),
                r = a(98292),
                o = a(69540);
            let s = {
                    text: {
                        light: (0, r.AH)(["color:", ";&:hover,&:focus-visible{color:", ";}"], o.Sb.neutralsWhite, o.Sb.neutralsBlackL5),
                        dark: (0, r.AH)(["color:", ";"], o.Sb.neutralsBlack)
                    },
                    solid: {
                        light: (0, r.AH)(["color:", ";background-color:", ";&:hover,&:focus-visible{background-color:", ";}"], o.Sb.neutralsWhite, o.Sb.neutralsBlack, o.Sb.neutralsBlackL1),
                        dark: (0, r.AH)(["color:", ";background-color:", ";&:hover,&:focus-visible{background-color:", ";}"], o.Sb.neutralsBlack, o.Sb.neutralsWhite, o.Sb.neutralsBlackL4)
                    }
                },
                l = {
                    small: (0, r.AH)(['font-size:14px;line-height:24px;letter-spacing:1.4px;[data-slot="end-icon"]{width:20px;height:20px;padding:5px 3.3335px;}&:hover,&:focus-visible{border-bottom-width:2.5px;[data-slot="label"],[data-slot="end-icon"]{transform:translateY(-2px);}}']),
                    medium: (0, r.AH)(['font-size:16px;line-height:24px;letter-spacing:1.6px;[data-slot="end-icon"]{width:24px;height:24px;padding:6px 4px;}&:hover,&:focus-visible{border-bottom-width:2px;[data-slot="label"],[data-slot="end-icon"]{transform:translateY(-1px);}}']),
                    large: (0, r.AH)(['padding-bottom:12px;border-bottom-width:2px;font-size:clamp(16px,1.39vw,24px);line-height:1.33;letter-spacing:2.4px;[data-slot="end-icon"]{width:24px;height:24px;padding:6px 4px;}&:hover,&:focus-visible{border-bottom-width:3px;[data-slot="label"],[data-slot="end-icon"]{transform:translateY(-1px);}}'])
                },
                c = {
                    small: (0, r.AH)(['font-size:14px;line-height:20px;letter-spacing:1.4px;[data-slot="end-icon"]{width:12px;height:9px;}']),
                    medium: (0, r.AH)(['font-size:16px;line-height:20px;letter-spacing:1.6px;[data-slot="end-icon"]{width:13.333px;height:10px;}']),
                    large: (0, r.AH)(['font-size:clamp(16px,1.39vw,24px);line-height:1.33;letter-spacing:2.4px;[data-slot="end-icon"]{width:clamp(13.333px,0.926vw,19.07px);height:clamp(10px,0.694vw,14.31px);}'])
                },
                d = (0, r.AH)(['box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;font-family:inherit;font-weight:700;text-transform:uppercase;text-decoration:none;white-space:nowrap;cursor:pointer;transition:color 150ms ease,background-color 150ms ease,border-color 150ms ease,border-bottom-width 150ms ease;[data-slot="label"],[data-slot="end-icon"]{transition:transform 150ms ease;}[data-slot="end-icon"]{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;color:currentColor;svg{display:block;width:100%;height:100%;}}', " ", " &:focus-visible{outline:2px solid currentColor;outline-offset:4px;}&:disabled{opacity:0.5;cursor:not-allowed;}"], ({
                    $variant: e
                }) => "text" === e ? (0, r.AH)(["gap:12px;padding:4px 0 8px;border:0;border-bottom:1.5px solid currentColor;background:transparent;filter:", ";", ""], ({
                    $size: e
                }) => "large" === e ? "none" : `drop-shadow(0 0 6px ${o.Sb.shadowCta})`, ({
                    $size: e
                }) => l[e]) : (0, r.AH)(["gap:4px;padding:12px;border:0;border-radius:1px;box-shadow:0 0 4px ", ';[data-slot="label"]{padding:0 4px;}', ""], o.Sb.shadowSoft, ({
                    $size: e
                }) => c[e]), ({
                    $variant: e,
                    $tone: t
                }) => s[e][t]),
                p = (0, r.Ay)(n()).withConfig({
                    componentId: "sc-76e3f63e-0"
                })(["", ""], d),
                u = r.Ay.button.withConfig({
                    componentId: "sc-76e3f63e-1"
                })(["", ""], d)
        },
        77808: (e, t, a) => {
            a.d(t, {
                x: () => p
            });
            var i = a(28886),
                n = a(33996),
                r = a(60671),
                o = a(74007),
                s = a(78029);
            let l = ["isContactLensCheckboxChecked", "deliveryAndServicePincode", "eyeSunOrderExist", i.rT, "hasPlacedOrder", "query"],
                c = ["lenskard-frame-size", "persistPrescription", "persistPrescriptionImage", i.Vk, i.dS],
                d = ["presalesUN", "presalesUP", "hasPlacedOrder", "tierName", i.p0, i.aP, i.It, i.Nv, i.AM, "isDittoID", "isDitto", "dittoGuestId", i.oh, "lkCashApplied", "leadSource", "clientV1", `clientV1_${"IN".toLowerCase()}`, i.s3, `encrypted_session_${"IN".toLowerCase()}`, "cid"],
                p = e => {
                    if (l.forEach(e => o.A.removeItem(e)), c.forEach(e => localStorage.removeItem(e)), localStorage.setItem(i.b2, JSON.stringify([])), d.forEach(e => (0, r.Yj)(e)), (0, r.TV)("isLogined", "0"), (0, r.TV)("log_in_status", !1), (0, r.TV)("isPresale", !1), (0, s.logoutSprinklrBot)(), (0, n.Bo)(), (0, n.Q8)(), e ? .redirectPath !== void 0) window.location.replace(e.redirectPath);
                    else {
                        let e = window.location.href.includes("?") ? `${window.location.href}&ts=${Date.now()}` : `${window.location.href}?ts=${Date.now()}`;
                        window.location.replace(e)
                    }
                }
        },
        80763: (e, t, a) => {
            a.d(t, {
                A: () => n
            });
            var i = a(37876);
            a(14232);
            let n = ({
                title: e,
                titleId: t,
                ...a
            }) => (0, i.jsxs)("svg", {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 19 15",
                fill: "none",
                width: "1em",
                height: "1em",
                "aria-labelledby": t,
                ...a,
                children: [e ? (0, i.jsx)("title", {
                    id: t,
                    children: e
                }) : null, (0, i.jsx)("path", {
                    d: "M1 7.41418H17M11 13.4142L17 7.41418L11 1.41418",
                    stroke: "currentColor",
                    strokeWidth: "2",
                    strokeLinecap: "square"
                })]
            })
        },
        87664: (e, t, a) => {
            a.r(t), a.d(t, {
                ProductView: () => eo,
                default: () => ek
            });
            var i, n = a(37876),
                r = a(18847),
                o = a.n(r),
                s = a(77328),
                l = a.n(s),
                c = a(89099),
                d = a(44080),
                p = a(14232),
                u = a(98854),
                h = a(39161),
                f = a(95954),
                g = a(58744),
                m = a(28886),
                x = a(60671),
                b = a(5770),
                w = a(30101),
                y = a(19822),
                v = a(48357),
                k = a(44633),
                C = a(99462),
                I = a(61346);
            let S = async (e, t, a) => {
                let {
                    data: i,
                    error: n
                } = await (0, I.L)(e, t, a);
                return n ? .isError || !i ? null : i
            };
            var A = a(42526),
                j = a(74007),
                _ = a(64196),
                E = a(27457),
                L = a(50097),
                P = a(42329),
                T = a(20115),
                N = a(30747),
                D = a(71158),
                R = a(67386),
                O = a(91170),
                $ = a(59411),
                H = a(19412),
                M = a(30817),
                B = a(7644),
                U = a(83473),
                G = a.n(U),
                F = a(55382),
                q = a.n(F),
                z = a(81191),
                W = a(36358),
                V = a(33669),
                K = a(70303),
                Y = a(17125),
                X = a(77808),
                Q = a(33996),
                J = a(41255),
                Z = a(5447),
                ee = a(58464);
            let et = o()(() => Promise.all([a.e(8544), a.e(86294)]).then(a.bind(a, 8544)), {
                    loadableGenerated: {
                        webpack: () => [8544]
                    },
                    ssr: !0
                }),
                ea = o()(() => a.e(99373).then(a.bind(a, 64308)), {
                    loadableGenerated: {
                        webpack: () => [64308]
                    },
                    ssr: !1
                }),
                ei = o()(() => Promise.all([a.e(91755), a.e(22292), a.e(77460), a.e(82928)]).then(a.bind(a, 77460)), {
                    loadableGenerated: {
                        webpack: () => [77460]
                    },
                    ssr: !0
                }),
                en = (0, W.A)(o()(() => Promise.all([a.e(6229), a.e(49159)]).then(a.bind(a, 6229)), {
                    loadableGenerated: {
                        webpack: () => [6229]
                    },
                    ssr: !1
                })),
                er = o()(() => a.e(39911).then(a.bind(a, 1936)), {
                    loadableGenerated: {
                        webpack: () => [1936]
                    },
                    ssr: !1
                }),
                eo = o()(() => Promise.all([a.e(91755), a.e(7966), a.e(67749), a.e(86117), a.e(24758), a.e(24191)]).then(a.bind(a, 24758)), {
                    loadableGenerated: {
                        webpack: () => [24758]
                    },
                    ssr: !1
                }),
                es = o()(() => a.e(65957).then(a.t.bind(a, 49836, 23)), {
                    loadableGenerated: {
                        webpack: () => [49836]
                    },
                    ssr: !1
                }),
                el = o()(() => a.e(56249).then(a.t.bind(a, 11564, 23)), {
                    loadableGenerated: {
                        webpack: () => [11564]
                    },
                    ssr: !1
                }),
                ec = o()(() => a.e(99906).then(a.t.bind(a, 13229, 23)), {
                    loadableGenerated: {
                        webpack: () => [13229]
                    },
                    ssr: !1
                }),
                ed = o()(() => Promise.all([a.e(54587), a.e(91755), a.e(48230), a.e(7966), a.e(22292), a.e(11423), a.e(16706), a.e(84166), a.e(69150)]).then(a.bind(a, 84166)), {
                    loadableGenerated: {
                        webpack: () => [84166]
                    },
                    ssr: !1
                }),
                ep = o()(() => Promise.all([a.e(54587), a.e(91755), a.e(48230), a.e(7966), a.e(22292), a.e(11423), a.e(16706), a.e(12460)]).then(a.bind(a, 22269)), {
                    loadableGenerated: {
                        webpack: () => [22269]
                    },
                    ssr: !0
                }),
                eu = o()(() => Promise.all([a.e(91755), a.e(22292), a.e(71974)]).then(a.bind(a, 78696)), {
                    loadableGenerated: {
                        webpack: () => [78696]
                    },
                    ssr: !0
                }),
                eh = o()(() => Promise.all([a.e(38992), a.e(37894)]).then(a.bind(a, 87140)), {
                    loadableGenerated: {
                        webpack: () => [87140]
                    },
                    ssr: !0
                }),
                ef = o()(() => a.e(93903).then(a.bind(a, 9292)), {
                    loadableGenerated: {
                        webpack: () => [9292]
                    },
                    ssr: !1
                }),
                eg = o()(() => Promise.all([a.e(91755), a.e(1917), a.e(61767), a.e(60468)]).then(a.bind(a, 84458)), {
                    loadableGenerated: {
                        webpack: () => [84458]
                    },
                    ssr: !1
                }),
                em = o()(() => Promise.all([a.e(2456), a.e(30026), a.e(30896), a.e(37892), a.e(89944), a.e(85452), a.e(33025), a.e(21474), a.e(77196), a.e(63927), a.e(26923), a.e(36408)]).then(a.bind(a, 74577)), {
                    loadableGenerated: {
                        webpack: () => [74577]
                    },
                    ssr: !1
                }),
                ex = o()(() => a.e(82882).then(a.bind(a, 49407)), {
                    loadableGenerated: {
                        webpack: () => [49407]
                    },
                    ssr: !1
                }),
                eb = o()(() => Promise.all([a.e(91755), a.e(7966), a.e(22292), a.e(11423), a.e(16706), a.e(50668)]).then(a.bind(a, 88468)), {
                    loadableGenerated: {
                        webpack: () => [88468]
                    },
                    ssr: !1
                }),
                ew = o()(() => a.e(2319).then(a.bind(a, 68647)), {
                    loadableGenerated: {
                        webpack: () => [68647]
                    },
                    ssr: !1
                });
            var ey = ((i = ey || {}).SIGN_IN = "sign_in", i.SIGN_UP = "sign_up", i);
            let ev = (0, p.forwardRef)(({
                children: e,
                headerData: t,
                isExchangeFlow: i,
                hideFooter: r,
                showFooterBoiler: o,
                localeData: s,
                trendingMenus: I,
                languageSwitchData: U,
                baseContainerStyles: F,
                configData: W,
                pageType: eo,
                fetchWishlistOnUserLoad: ey = !0,
                isClarityFlow: ev = !1,
                newHeader: ek,
                isSticky: eC,
                productDetailData: eI,
                hideHamburger: eS,
                navMenuData: eA,
                pageName: ej,
                footerContent: e_,
                showBgColor: eE = !0,
                backgroundColor: eL,
                seoHeader: eP,
                hideHeader: eT = !1,
                triggerSignin: eN,
                setTriggerSignin: eD,
                isBuyBack: eR,
                platform: eO,
                tabData: e$,
                selectedTabIndex: eH,
                setSelectedTabIndex: eM,
                setSelectedChipIndex: eB,
                collectionIdChangeHandler: eU,
                showTabs: eG,
                showHarmonyTabs: eF = !0,
                openDefaultLoginFlow: eq = !1,
                isReorderViewSimilar: ez,
                isNewRecommendationFlow: eW,
                metaData: eV,
                clarityCategoryData: eK,
                isDarkTheme: eY = !1,
                customHeaderBackHandler: eX,
                authDesignVariant: eQ = "legacy",
                navDropdownConfig: eJ = null,
                disableLoginFlowHost: eZ = !1
            }, e0) => {
                let e1 = (0, c.useRouter)(),
                    {
                        pathname: e2
                    } = e1;
                (0, p.useEffect)(() => {
                    (0, Z.j0)(["baseLayout", "buyBack"]), "/" !== e2 && (0, Z.j0)(["browse"])
                }, [e2]);
                let e4 = e2;
                e4 = "/cart" === e2 ? "cart" : "/profile" === e2 ? "profile" : "launch";
                let e8 = (0, u.wA)(),
                    e3 = (0, P.$)(),
                    e6 = (0, u.d4)(e => e.userInfo),
                    e5 = (0, u.d4)(e => e.wishListInfo),
                    e7 = (0, u.d4)(e => e.authInfo),
                    e9 = (0, u.d4)(e => e.pageInfo),
                    {
                        viewType: te,
                        clarityMetaData: tt,
                        categoryId: ta
                    } = (0, u.d4)(M.Z),
                    ti = ((0, b._D)(tt) || (0, b._D)(eK ? .ClarityCategoryData)) && eo === B.P2.PLP,
                    tn = g.nn.getItem(m.gn),
                    tr = (0, p.useMemo)(() => {
                        if (eo !== B.P2.PLP) return !1;
                        let e = eK ? .CollectionCategoryData ? .extras ? .genzWidget ? .dataType;
                        return (0, w.eu)({
                            collectionResultData: eK ? .CollectionCategoryData ? .result ? .[0] ? .data,
                            genzType: e,
                            genzThumbnailImageUrl: eK ? .CollectionCategoryData ? .extras ? .genzWidget ? .data ? .[0] ? .genzThumbnail ? .landscape ? .imageUrl,
                            isExpanded: e1.query ? .isExpanded === "true",
                            sliderRail: !!e1.query ? .sliderRail,
                            sliderRailBanner: tn
                        })
                    }, [eo, eK ? .CollectionCategoryData, e1.query ? .isExpanded, e1.query ? .sliderRail, tn]),
                    {
                        headerBackClickFunctionalityChange: to
                    } = (0, u.d4)($.o),
                    ts = (0, u.d4)(e => e.pageInfo.deviceType),
                    tl = !!(ts === B.oh.DESKTOP && W ? .IS_NEW_HEADER),
                    tc = tl || "desktopV2" === eQ ? "desktopV2" : "legacy",
                    [td, tp] = (0, p.useState)(null),
                    [tu, th] = (0, p.useState)(!1);
                (0, p.useEffect)(() => {
                    th(!0)
                }, []), (0, p.useEffect)(() => {
                    if (!tl || eJ ? .header || !tu) return;
                    let e = !1,
                        t = (0, C.gD)({
                            url: (0, x.Qy)("https://statikon.lenskart.com/api/config")
                        });
                    return (async () => {
                        let a = await S(m.I_, t);
                        !e && a && tp(a)
                    })(), () => {
                        e = !0
                    }
                }, [tl, eJ ? .header, tu]);
                let tf = eJ ? .header ? eJ : tu ? td : null,
                    tg = !!(tl && tf ? .header),
                    tm = `${G().variable} ${q().variable}`,
                    tx = {
                        configData: W,
                        localeData: s,
                        userInfo: e6,
                        pageInfo: e9,
                        navDropdownConfig: tf
                    },
                    tb = (0, u.d4)(e => e.searchBarData.data),
                    {
                        stepNumber: tw,
                        imageSelectedError: ty,
                        questionType: tv,
                        questionNumber: tk
                    } = (0, u.d4)(H.o);
                (0, L.A)(e4, !0, {
                    fetchWishlist: ey
                });
                let tC = (0, u.d4)(e => e.pageInfo ? .pageLoader),
                    tI = (0, u.d4)(e => (0, M.Z)(e).clarityMetaData ? .type),
                    [tS, tA] = (0, p.useState)({
                        showModal: !1,
                        authTab: "sign_in"
                    }),
                    [tj, t_] = (0, p.useState)(!1),
                    [tE, tL] = (0, p.useState)(!1),
                    [tP, tT] = (0, p.useState)(!1),
                    tN = eo === B.P2 ? .PDP && (0, d.Sc)(eI, e1.query),
                    tD = (0, p.useMemo)(() => eo === B.P2 ? .PDP && eI ? .meta ? .productTitle ? eI.meta.productTitle : eo !== B.P2 ? .PDP && tt ? .title ? tt.title : "", [eo, tt ? .title, eI ? .meta ? .productTitle]),
                    [tR, tO] = (0, p.useState)(!1),
                    [t$, tH] = (0, p.useState)(null),
                    [tM, tB] = (0, p.useState)(null),
                    [tU, tG] = (0, p.useState)(!1),
                    tF = (0, p.useMemo)(() => !!t$ && !ti && (eo === B.P2.PDP || eo === B.P2.PLP) && !(eo === B.P2.PLP && tr), [t$, ti, eo, tr]),
                    tq = (0, p.useMemo)(() => W ? .ENABLE_ALGOLIA_CONFIG && ts == B.oh.MOBILE, [W ? .ENABLE_ALGOLIA_CONFIG, ts]),
                    tz = (0, p.useCallback)(e => {
                        tO(e), tL(!1)
                    }, []),
                    tW = (0, x.Ri)(m.p0),
                    tV = (0, p.useCallback)(e => {
                        tA(t => ({
                            showModal: e,
                            authTab: t.authTab
                        }))
                    }, []);
                (0, p.useEffect)(() => {
                    if (eo !== B.P2.PDP) return;
                    let e = localStorage.getItem("flagshipStoreLastShown"),
                        t = (0, x.Ri)("IS_SHOW_FLAGSHIP_STORE");
                    if (!e) {
                        if (!t) return void tG(!1);
                        tG(!0);
                        let e = setTimeout(() => {
                            tG(!1), (0, x.TV)("IS_SHOW_FLAGSHIP_STORE", "false"), localStorage.setItem("flagshipStoreLastShown", Date.now().toString())
                        }, W ? .FLAGSHIP_STORE_DATA ? .pdpInStoreHeaderTimeInSec * 1e3);
                        return () => clearTimeout(e)
                    }
                    if (tG(!1), Date.now() - parseInt(e) >= W ? .FLAGSHIP_STORE_DATA.pdpInStoreResetTimeInMinutes * 6e4 && (localStorage.removeItem("flagshipStoreLastShown"), t)) {
                        tG(!0);
                        let e = setTimeout(() => {
                            tG(!1), (0, x.TV)("IS_SHOW_FLAGSHIP_STORE", "false"), localStorage.setItem("flagshipStoreLastShown", Date.now().toString())
                        }, W ? .FLAGSHIP_STORE_DATA ? .pdpInStoreHeaderTimeInSec * 1e3);
                        return () => clearTimeout(e)
                    }
                }, [eo]);
                let tK = (0, p.useRef)(""),
                    tY = (0, p.useMemo)(() => W ? .SHOW_NEW_HEADER, [W ? .SHOW_NEW_HEADER]),
                    tX = (0, p.useRef)(!1);
                (0, p.useEffect)(() => {
                    if (e7 ? .isSignIn) {
                        if (tA(e => ({
                                showModal: !1,
                                authTab: e.authTab
                            })), eD && eD(!1), e6 ? .userLoading || (0, _.onSignIn)("", e6), ts === B.oh.MOBILE && (tX.current || (0, Q.Ii)())) {
                            tX.current = !0;
                            return
                        }
                        window.location.href = window.location.href.includes("?") ? window.location.href + `&ts=${Date.now()}` : window.location.href + `?ts=${Date.now()}`
                    } else tX.current = !1
                }, [e7 ? .isSignIn, e6 ? .userLoading, e6, eD, ts]);
                let tQ = (0, p.useCallback)(() => {
                        tA({
                            showModal: !0,
                            authTab: "sign_in"
                        }), (0, A.OV)({
                            eventName: "cta_click",
                            ctaName: "action-signin",
                            ctaFlowAndPageName: tK.current,
                            userInfo: e6,
                            pageInfo: e9
                        })
                    }, [tK, e9, e6]),
                    tJ = (0, p.useCallback)(() => {
                        tA({
                            showModal: !0,
                            authTab: "sign_up"
                        }), (0, A.OV)({
                            eventName: "cta_click",
                            ctaName: "action-signup",
                            ctaFlowAndPageName: tK.current,
                            userInfo: e6,
                            pageInfo: e9
                        })
                    }, [e9, e6]);
                (0, p.useEffect)(() => {
                    (0, V.hv)(e8, ({
                        productDetailInfo: e
                    }) => {
                        e8(e.setARState(!!tW))
                    })
                }, [tW, e8]), (0, p.useEffect)(() => {
                    if (eZ) return;
                    let e = e1.asPath.toString().includes("?loginflow=true") || e1.asPath.toString().includes("&loginflow=true"),
                        t = e1.query ? .loginflow === "true",
                        a = e || t;
                    if (a && !e6 ? .isLogin) ts === B.oh.MOBILE ? e8((0, T.qV)(!0)) : ts === B.oh.DESKTOP && tA({
                        showModal: !0,
                        authTab: "sign_in"
                    });
                    else if (a && e6 ? .isLogin) {
                        ts === B.oh.MOBILE ? e8((0, T.qV)(!1)) : ts === B.oh.DESKTOP && tA({
                            showModal: !1,
                            authTab: "sign_in"
                        });
                        let e = new URLSearchParams(window.location.search);
                        if (e.get("redirectUrl") || "true" === e.get("buyBack") || e.get("redirectingParam")) return void(0, Y.Lz)();
                        if ((0, Q.Ii)()) {
                            try {
                                let e = new URL(window.location.href);
                                e.searchParams.delete("loginflow"), e.searchParams.delete("loginmethod"), e.searchParams.delete("isEncryptedRedirectUrl"), window.history.replaceState(window.history.state, "", `${e.pathname}${e.search}${e.hash}`)
                            } catch {}
                            return
                        }
                        let {
                            loginflow: t,
                            loginmethod: a,
                            isEncryptedRedirectUrl: i,
                            ...n
                        } = e1.query;
                        e1.replace({
                            pathname: e1.pathname,
                            query: n
                        }, void 0, {
                            shallow: !0
                        })
                    } else a || (ts === B.oh.MOBILE ? e8((0, T.qV)(!1)) : ts === B.oh.DESKTOP && tA({
                        showModal: !1,
                        authTab: "sign_in"
                    }))
                }, [e1.asPath, e1.query, e6 ? .isLogin, ts, e8, e1, eZ]), (0, p.useEffect)(() => {
                    ts === B.oh.MOBILE && (eo === B.P2.PDP || eo === B.P2.PLP) && tZ()
                }, [ts, eo, tr, e6 ? .isLogin]);
                let tZ = async () => {
                    try {
                        if (tr && eo === B.P2.PLP) return;
                        let [{
                            APIService: e
                        }, {
                            getCampaignData: t
                        }] = await Promise.all([Promise.resolve().then(a.bind(a, 62652)), a.e(35252).then(a.bind(a, 26167))]), i = (0, x.Ri)(`clientV1_${e9?.country}`), n = (0, x.Ri)("isLogined"), r = new e("https://area51.lenskart.io/api").setHeaders(x.NR).setMethod(J.X.GET);
                        r.headers.push(["x-session-token", i]);
                        let o = await t(r, e7.isNewUser, "1" === n);
                        o ? .result ? .headerBannerSticky ? .imageUrl && (tH(o.result.headerBannerSticky.imageUrlWeb || o.result.headerBannerSticky.imageUrl), tB(o.result.headerBannerSticky))
                    } catch (e) {}
                };
                (0, p.useEffect)(() => {
                    if (e6 ? .isLogin && e6 ? .mobileNumber && e6 ? .email && e6 ? .userDetails) {
                        let e = (0, v.KK)("LOGGED_IN");
                        e8((0, R.Oo)({
                            sessionId: (0, x.Ri)(`clientV1_${e9?.country}`) ? .toString(),
                            eventObj: e
                        }));
                        let t = {
                            firstName: e6 ? .userDetails ? .firstName || "",
                            lastName: e6 ? .userDetails ? .lastName || "",
                            email: e6 ? .email || "",
                            phoneNumber: e6 ? .mobileNumber ? .toString() || "",
                            countryCode: e9 ? .countryCode,
                            configData: W
                        };
                        Promise.resolve().then(a.bind(a, 78029)).then(({
                            updateChatBotParams: e
                        }) => {
                            e(t, "desktop".toLowerCase() ? ? "desktop", W)
                        })
                    }
                    e1.asPath.includes("/whatsapp") && e6 ? .isLogin && (e1.push("/"), tT(!1))
                }, [W, e8, e9 ? .country, e9 ? .countryCode, e1, e6]), (0, p.useEffect)(() => {
                    eN && tQ()
                }, [tQ, eN]), (0, p.useEffect)(() => {
                    e7 ? .openSignInModal && !tS.showModal ? tQ() : ao()
                }, [e7 ? .openSignInModal, tS.showModal]), (0, p.useEffect)(() => {
                    if ("/" === e1.asPath) tK.current = "home-page";
                    else if (eo === B.P2.PLP) tK.current = "product-listing-page";
                    else if (eo === B.P2.PDP) tK.current = "product-detail-page";
                    else if (eo === B.P2.CMS) {
                        if (e1.asPath.includes("/loyalty") && "IN".toLowerCase() === "in") return;
                        tK.current = "cms-page";
                        let e = `${e1.asPath.split("/").join("-")}-cms-page`;
                        (0, _.userProperties)(e6, e, e9, W)
                    } else e1.asPath.includes("/customer/account/") ? tK.current = "customer-account" : tK.current = e1.asPath.split("/").join("-");
                    if (e1.asPath.includes("/whatsapp")) {
                        tT(!0);
                        let e = atob(e1 ? .query ? .data) ? .split(":"),
                            t = e[0],
                            a = e[1],
                            i = e[2];
                        e8((0, T.C2)({
                            value: i,
                            phoneCode: t,
                            phoneNumber: a,
                            sessionId: `${(0,x.Ri)(`clientV1_${"IN".toLowerCase()}`)}`,
                            userInfo: e6,
                            pageInfo: e9,
                            loginType: "whatsapp_login"
                        }))
                    }
                }, [e1.asPath, eo]);
                let t0 = (0, p.useCallback)(() => {
                        if (window ? .fbq("trackCustom", "WishListClick", {}), e1.push("/wishlist"), eR) 1 === tw || 2 === tw || 4 === tw ? (0, _.ctaBBHeaderClick)(e6, "buy_back_cta_clicks", "wishlist-icon", "clarity-buy-back-page", 1 === tw ? tv.questions[tk + 1].question : void 0, eO) : 3 === tw ? (0, _.ctaBBHeaderClick)(e6, "cta_click", "wishlist", "clarity-buy-back-success-page", eO) : (5 === tw || 2 === tw && ty) && (0, _.ctaBBHeaderClick)(e6, "cta_click", "wishlist", "clarity-buy-back-failure-page", eO);
                        else {
                            let e = ev ? "clarity-product-listing-page" : "product-listing-page";
                            (0, A.OV)({
                                eventName: "cta_click",
                                ctaName: "action-wishlist",
                                ctaFlowAndPageName: e,
                                userInfo: e6,
                                pageInfo: e9,
                                viewType: te,
                                productCategory: tI,
                                categoryId: ta,
                                pageName: "clarity-product-listing-page"
                            })
                        }
                    }, [ta, tI, ts, e8, ty, eR, ev, e9, eO, tk, tv.questions, e1, tw, e6]),
                    t1 = (0, p.useCallback)(() => {
                        (0, A.OV)({
                            eventName: "cta_click",
                            ctaName: "call",
                            ctaFlowAndPageName: tK.current,
                            userInfo: e6,
                            pageInfo: e9
                        })
                    }, [e9, e6]),
                    t2 = (0, p.useCallback)(() => {
                        if ((0, x.Yj)("expressCheckoutRetryFlow"), e1.push("/cart"), eR) 1 === tw || 2 === tw || 4 === tw ? (0, _.ctaBBHeaderClick)(e6, "buy_back_cta_clicks", "cart", "clarity-buy-back-page", 1 === tw ? tv.questions[tk + 1].question : void 0, eO) : 3 === tw ? (0, _.ctaBBHeaderClick)(e6, "cta_click", "cart", "clarity-buy-back-success-page", eO) : (5 === tw || 2 === tw && ty) && (0, _.ctaBBHeaderClick)(e6, "cta_click", "cart", "clarity-buy-back-failure-page", eO);
                        else {
                            let e = ev ? "clarity-product-listing-page" : "product-listing-page";
                            (0, A.OV)({
                                eventName: "cta_click",
                                ctaName: "action-cart",
                                ctaFlowAndPageName: e,
                                userInfo: e6,
                                pageInfo: e9,
                                productCategory: tI,
                                categoryId: ta
                            })
                        }
                    }, [ta, tI, ty, eR, ev, e9, eO, tk, tv.questions, e1, tw, e6]),
                    t4 = (0, p.useCallback)(() => {
                        e8((0, O.fN)({
                            show: !1,
                            url: e1.asPath
                        }))
                    }, [e8, e1.asPath]);
                (0, p.useCallback)(() => {
                    e8((0, O.U2)({
                        sessionId: e6 ? .sessionId,
                        subdirectoryPath: e9 ? .subdirectoryPath
                    }))
                }, [e8, e9 ? .subdirectoryPath, e6 ? .sessionId]);
                let t8 = (0, p.useCallback)(e => {
                        e8((0, O.BA)({
                            sessionId: e6 ? .sessionId,
                            productId: e,
                            subdirectoryPath: e9 ? .subdirectoryPath
                        }))
                    }, [e8, e9 ? .subdirectoryPath, e6 ? .sessionId]),
                    {
                        email: t3
                    } = (0, u.d4)(e => e.userInfo);
                (0, p.useEffect)(() => {
                    e6 ? .isLogin && e8((0, R.s)({
                        sessionId: e6 ? .sessionId,
                        optingValue: !0
                    }))
                }, [e6 ? .isLogin, e6 ? .sessionId]);
                let t6 = (0, p.useCallback)(e => {
                        let t = {
                            sessionId: e6 ? .sessionId,
                            query: e,
                            country: e9 ? .country || ""
                        };
                        j.A.setItem("searchQuery", e), e8((0, D.iN)(t))
                    }, [e8, e9 ? .country, e6 ? .sessionId]),
                    t5 = (0, p.useCallback)(e => {
                        j.A.setItem("query", e), (0, _.onSearchGA)(e), (0, _.searchGA)("search", "VirtualPageView", e6, e6 ? .sessionId, e, t3, "SearchPage", e9), window.location.href = `${window.location.origin}${e9?.subdirectoryPath}/search?q=${e}`
                    }, [t3, e9, e6]),
                    t7 = (0, p.useCallback)(() => {
                        tq && (0, V.Fs)(e8, async ({
                            getTrendingSearch: e,
                            updateSearchState: t
                        }) => {
                            await e8(e({
                                sessionId: e6 ? .sessionId
                            })), e8(t({
                                showResult: !1
                            })), tO(!0)
                        }), t_(!0), tL(!1), eR ? 1 === tw || 2 === tw || 4 === tw ? (0, _.ctaBBHeaderClick)(e6, "buy_back_cta_clicks", "search", "clarity-buy-back-page", 1 === tw ? tv.questions[tk + 1].question : void 0, eO) : 3 === tw ? (0, _.ctaBBHeaderClick)(e6, "cta_click", "search", "clarity-buy-back-success-page", eO) : (5 === tw || 2 === tw && ty) && (0, _.ctaBBHeaderClick)(e6, "cta_click", "search", "clarity-buy-back-failure-page", eO) : ((0, _.onSearchIconClickGa)(e6, tI, ev ? "clarity-product-listing-page" : "product-listing-page", ta, ev), (0, A.OV)({
                            userInfo: e6,
                            pageInfo: e9,
                            eventName: "cta_click",
                            ctaName: "action-search",
                            productCategory: tI,
                            categoryId: ta || "",
                            pageName: ev ? "clarity-product-listing-page" : "product-listing-page",
                            ctaFlowAndPageName: "clarity-product-listing-page"
                        }))
                    }, [ta, tI, e8, tq, ty, eR, ev, e9, eO, tk, tv.questions, tw, e6]),
                    t9 = (0, p.useCallback)(() => {
                        tL(!1)
                    }, []),
                    ae = (0, p.useCallback)(() => {
                        tE ? document.body.style.overflow = "auto" : document.body.style.overflow = "hidden", window ? .fbq("trackCustom", " HamburgerMenu", {}), tL(e => !e), t_(!1), (0, A.OV)({
                            eventName: "cta_click",
                            ctaName: "hamburger",
                            ctaFlowAndPageName: "hamburger-menu",
                            userInfo: e6,
                            pageInfo: e9
                        })
                    }, [e9, tE, e6]),
                    at = (0, p.useCallback)(() => {
                        (0, V.mw)(e8, ({
                            pidQrInfo: e
                        }) => {
                            e8(e.pidFromQrInfoSlice.actions.resetData(!0))
                        }), e1.push("/scan")
                    }, [e8, e1]),
                    aa = (0, p.useCallback)(() => {
                        e1.push("/support")
                    }, [e1]),
                    ai = (0, p.useCallback)(() => {
                        e8((0, T.A)()), W ? .IS_NEW_LOGIN_FLOW_ACTIVE ? e1.push(W ? .NEW_LOGIN_FLOW_URL_CONFIG ? .BASE || "?loginflow=true&loginmethod=fullmode") : e1.push("/customer/account/login"), (0, A.OV)({
                            eventName: "cta_click",
                            ctaName: "login",
                            ctaFlowAndPageName: "hamburger-menu",
                            userInfo: e6,
                            pageInfo: e9
                        })
                    }, [W ? .IS_NEW_LOGIN_FLOW_ACTIVE, W ? .NEW_LOGIN_FLOW_URL_CONFIG ? .BASE, e8, e9, e1, e6]),
                    an = (0, p.useCallback)(() => {
                        let e = {
                            sessionId: `${(0,x.Ri)(`clientV1_${e9?.country}`)}`,
                            tierName: W ? .GOLD_TIER && JSON.parse(W ? .GOLD_TIER) ? .defaultTierName
                        };
                        (0, V.Jn)(e8, ({
                            addToCartNoPowerv2: t
                        }) => {
                            e8(t(e))
                        }), (0, A.OV)({
                            eventName: "cta_click",
                            ctaName: "get_gold",
                            ctaFlowAndPageName: "hamburger-menu",
                            userInfo: e6,
                            pageInfo: e9
                        })
                    }, [W ? .GOLD_TIER, e8, e9, e6]),
                    ar = (0, p.useCallback)(e => {
                        e8((0, T.iq)(e))
                    }, [e8]),
                    ao = () => {
                        e8((0, T.x5)(!1))
                    },
                    [as, al] = (0, p.useState)({
                        url: "",
                        id: "",
                        text: ""
                    });
                (0, p.useEffect)(() => {
                    as ? .text !== "" && (0, _.navigationBarGA)(as ? .text, e6, e9)
                }, [as]);
                let ac = (0, p.useCallback)(() => {
                        (0, _.tryOn3d)(e6, e9)
                    }, [e9, e6]),
                    {
                        getSessionHistoryData: ad,
                        popHistoryStack: ap,
                        historyStack: au
                    } = (0, E.A)();
                (0, p.useEffect)(() => {
                    window.addEventListener("popstate", function(e) {
                        let t = ad();
                        ah && t ? .[t.length - 2] === e ? .state ? .as && ((0, A.vn)(e6 ? .isLogin, e9, "product-listing-page"), ah(!0))
                    }, !1)
                }, []);
                let ah = (0, p.useCallback)((e = !1) => {
                        (0, V.hv)(e8, ({
                            categoryInfo: e
                        }) => {
                            e8(e.incrementPdpOverlayDismissNonce())
                        }), ap({
                            isBrowserBack: e
                        })
                    }, [e8, ap]),
                    af = (0, p.useCallback)(() => {
                        let e = (0, K.jD)(W ? .SPRINKLR_BOT_CONFIG, void 0),
                            {
                                isLogin: t = !1,
                                email: a = "",
                                mobileNumber: i = ""
                            } = e6 || {};
                        if (e ? .desktop_enabled === "ON") t && window && window.sprChat ? window.sprChat("openNewConversation", {
                            conversationContext: {
                                "_c_62a329b623cadb2fbf33b21f ": [a],
                                _c_62a32a2c23cadb2fbf33f020: ["TRUE"]
                            },
                            id: i
                        }) : window && window ? .sprChat("open", {});
                        else {
                            let e = W ? .NEED_HELP_REDIRECT_URL || "/cms-queries";
                            window.location.href = `${e9?.subdirectoryPath}${e}`
                        }
                    }, [W ? .NEED_HELP_REDIRECT_URL, W ? .SPRINKLR_BOT_CONFIG, e9 ? .subdirectoryPath, e6]),
                    [ag, am] = (0, p.useState)({
                        isSignedIn: (0, Q.Oh)(e6 ? .isLogin, e6 ? .userDataLoading),
                        username: e6 ? .userDetails ? .firstName
                    });
                (0, p.useEffect)(() => {
                    am({
                        isSignedIn: (0, Q.Oh)(e6 ? .isLogin, e6 ? .userDataLoading),
                        username: e6 ? .userDetails ? .firstName
                    })
                }, [e6 ? .isLogin, e6 ? .userDetails ? .firstName, e6 ? .userDataLoading]);
                let ax = (0, p.useMemo)(() => eI ? .result ? .some(e => e ? .dataType === "TYPE_PRODUCT_GALLERY_CLARITY" && e ? .data ? .imageUrls ? .length > 0), [eI]),
                    ab = (0, p.useCallback)(() => {
                        e8((0, N.U8)(!0));
                        let e = document.getElementById("hmbgr");
                        e && e.click()
                    }, [e8]),
                    aw = (0, p.useCallback)(() => {
                        if (eX) return void eX();
                        if (eR) {
                            1 === tw || 2 === tw || 4 === tw ? (0, _.ctaBBHeaderClick)(e6, "buy_back_cta_clicks", "back-button", "clarity-buy-back-page", 1 === tw ? tv.questions[tk + 1].question : void 0, eO) : 3 === tw ? (0, _.ctaBBHeaderClick)(e6, "cta_click", "back-button", "clarity-buy-back-success-page", eO) : (5 === tw || 2 === tw && ty) && (0, _.ctaBBHeaderClick)(e6, "cta_click", "back-button", "clarity-buy-back-failure-page", eO), window.location.href = "/";
                            return
                        }
                        j.A.getItem("redirectedFromNewLogin") ? (e1.back(), j.A.removeItem("redirectedFromNewLogin")) : 2 === au.length && "/whatsapp" === au[0] ? e1.replace("/") : ah(!1)
                    }, [eX, ah, au, eR, ty, eO, tk, tv, e1, tw, e6]),
                    ay = (0, p.useMemo)(() => {
                        switch (!0) {
                            case e5 ? .isError:
                                return s ? .PRODUCT_NOT_ADDED_WISHLIST_IS_FULL || "Product not added, Wishlist is full";
                            case e5 ? .isRemoved:
                                return s ? .PRODUCT_SUCCESSFULY_REMOVED_FROM_SHORTLIST || "Product successfully removed from wishlist";
                            default:
                                return s ? .PRODUCT_SUCCESSFULY_ADDED_TO_SHORTLIST || "Product successfully added to wishlist"
                        }
                    }, [s, e5 ? .isError, e5 ? .isRemoved]),
                    av = (0, p.useCallback)(() => e6 ? .isLogin ? () => {
                        (0, A.OV)({
                            eventName: "cta_click",
                            ctaName: "action-trackOrder",
                            ctaFlowAndPageName: tK.current,
                            userInfo: e6,
                            pageInfo: e9
                        }), window.location.href = `${e9?.subdirectoryPath}/orders/order-list`
                    } : () => {
                        tA(e => ({
                            showModal: !0,
                            authTab: e.authTab
                        })), (0, A.OV)({
                            eventName: "cta_click",
                            ctaName: "action-trackOrder",
                            ctaFlowAndPageName: tK.current,
                            userInfo: e6,
                            pageInfo: e9
                        })
                    }, [e9, e6]),
                    ak = (0, p.useCallback)(() => {
                        history.back()
                    }, []),
                    aC = (0, p.useCallback)(e => {
                        e && (0, K.K9)(e)
                    }, []),
                    aI = (0, p.useCallback)(() => {
                        (0, A.vn)(e6 ? .isLogin, e9, eo === B.P2.PLP ? "plp_listing_page" : "clarity-product-detail-page"), to ? (0, V.mw)(e8, ({
                            rimless: e
                        }) => {
                            e8(e.updateHeaderBackClickFunctionalityChange(!1)), e8(e.updateOpenBottomSheetOnBackClick(!0))
                        }) : ah()
                    }, [e8, ah, to, e9, eo, e6 ? .isLogin]),
                    aS = (0, p.useCallback)(e => (0, _.clarityCtaClick)(e9 ? .country, e6 ? .isLogin, e6 ? .sessionId, e, `${ek?.toLowerCase()??"home"}-clarity-page`), [ek, e9 ? .country, e6 ? .isLogin, e6 ? .sessionId]),
                    aA = (0, p.useCallback)(() => e8((0, N.U8)(!0)), [e8]),
                    aj = (0, p.useMemo)(() => ({
                        isSignedIn: (0, Q.Oh)(e6 ? .isLogin, e6 ? .userDataLoading),
                        username: e6 ? .userDetails ? .firstName
                    }), [e6 ? .isLogin, e6 ? .userDetails ? .firstName, e6 ? .userDataLoading]),
                    a_ = (0, p.useCallback)(e => {
                        (0, A.OV)({
                            eventName: "cta_click",
                            ctaName: e,
                            ctaFlowAndPageName: "hamburger-menu",
                            userInfo: e6,
                            pageInfo: e9,
                            pageName: "clarity-product-listing-page"
                        })
                    }, [e9, e6]);
                (0, p.useCallback)(e => {
                    t8(e)
                }, [t8]);
                let aE = (0, p.useCallback)(() => t_(!1), []),
                    aL = e1.asPath.toString().includes("?loginflow=true") || e1.asPath.toString().includes("&loginflow=true"),
                    aP = !eZ && (!!e1 ? .query ? .loginflow || aL || ts === B.oh.DESKTOP),
                    aT = (0, p.useMemo)(() => "/" === e2 ? (0, n.jsx)("h1", {
                        className: "accessibility-hidden",
                        children: s.HOME_PAGE_HEADING || "AR Vision Eye Care Home Page"
                    }) : null, [e2, s]);
                return (0, n.jsxs)(n.Fragment, {
                    children: [(0, n.jsx)(l(), {
                        children: (0, n.jsx)("meta", {
                            name: "viewport",
                            content: "width=device-width, initial-scale=1.0, minimum-scale=1.0, viewport-fit=cover, minimal-ui, user-scalable=yes"
                        }, "viewport")
                    }), (0, n.jsx)(y.Kk, {
                        href: "#main-content",
                        tabIndex: 0,
                        "data-testid": "skip-to-content-link",
                        children: "Skip to content"
                    }), (0, n.jsxs)("div", {
                        children: [(0, n.jsx)(ea, {
                            show: tP
                        }), i && ts === B.oh.DESKTOP && (0, n.jsxs)(y.dQ, {
                            children: [(0, n.jsxs)(y.OK, {
                                children: [(0, n.jsx)(y.CG, {
                                    onClick: ak,
                                    deviceType: ts,
                                    children: (0, n.jsx)(es, {})
                                }), (0, n.jsxs)("div", {
                                    children: [(0, n.jsx)(y.US, {
                                        children: s ? .SELECT_FRAME
                                    }), (0, n.jsx)(y.Jt, {
                                        children: s ? .EXCHANGE_CHOOSE_FRAME
                                    })]
                                })]
                            }), (0, n.jsx)(y.CG, {
                                onClick: ak,
                                children: (0, n.jsx)(el, {})
                            })]
                        }), eo === B.P2.PDP && tU && ts === B.oh.MOBILE && (0, n.jsxs)("div", {
                            style: {
                                width: "100%",
                                overflow: "hidden",
                                position: "fixed",
                                top: 0,
                                zIndex: 300,
                                backgroundColor: "#f4e9db",
                                padding: "12px 16px 12px 16px",
                                alignContent: "end",
                                transform: "translateY(0%)",
                                transition: "transform 0.3s ease-in-out",
                                display: "flex"
                            },
                            children: [(0, n.jsx)(ec, {
                                width: 30,
                                height: 30,
                                fill: "var(--primary-primary-main)"
                            }), (0, n.jsxs)(y.dU, {
                                children: [(0, n.jsx)(ew, {
                                    fontType: ee.k.extraSmall,
                                    label: W ? .FLAGSHIP_STORE_DATA.pdpInStoreTitle,
                                    customStyles: {
                                        color: "var(--primary-primary-l-2)"
                                    }
                                }), (0, n.jsx)(ew, {
                                    fontType: ee.k.medium,
                                    label: localStorage.getItem("QRStoreName"),
                                    customStyles: {
                                        color: "var(--primary-primary-main)"
                                    }
                                })]
                            })]
                        }), tF && ts === B.oh.MOBILE && (eo === B.P2.PLP || eo === B.P2.PDP && !j.A.getItem("currentProductData")) && (0, n.jsx)(y.Uq, {
                            onClick: () => tM ? .webUrl && e1.push(tM ? .webUrl),
                            children: (0, n.jsx)(eb, {
                                src: t$,
                                alt: "Campaign Banner",
                                isPriority: !0,
                                aspectRatio: tM ? .aspectRatioWeb || tM ? .aspectRatio
                            })
                        }), tg && !eT && tf ? .header && (0, n.jsxs)("div", {
                            id: "header-wrapper",
                            className: tm,
                            children: [(0, n.jsx)(h.A, {
                                id: "header",
                                data: tf.header,
                                forceScrolled: !0,
                                ...tx
                            }), (0, n.jsx)("div", {
                                "aria-hidden": "true",
                                style: {
                                    height: z.v8,
                                    flexShrink: 0
                                }
                            })]
                        }), !e1.asPath.includes("/recaptcha") && (!ev || ev && ts === B.oh.DESKTOP) && (!tY || !ek || ts !== B.oh.MOBILE) && !eT && !tg && (0, n.jsxs)(y.ZT, {
                            id: "header-wrapper",
                            deviceType: ts,
                            isTopBarActive: W ? .isTopBarActive,
                            isHomepage: "/" === e1.pathname,
                            topLinks: W && W ? .TOP_LINKS,
                            role: "banner",
                            announcementBarConfig: W ? .ANNOUNCEMENT_BAR_CONFIG,
                            isPLP: eo === B.P2.PLP,
                            children: [tq && tR ? (0, n.jsx)(em, {
                                configData: W,
                                setShowAlgoliaSearchState: tz,
                                userInfo: e6,
                                localeData: s
                            }) : (0, n.jsx)(ei, {
                                isLoading: !1,
                                updateSearchBarStatus: ar,
                                id: "header",
                                isNewSearch: tq,
                                showSearch: tj,
                                onSearchClick: t7,
                                signedInData: ag,
                                onCartClick: t2,
                                onSignInClick: tQ,
                                metaData: eV,
                                onLogoClick: t9,
                                onTrackOrderClick: av(),
                                signInDropLinks: W ? .SIGN_IN_DROP_LINKS,
                                lastRowData: t,
                                onWishlistClick: t0,
                                onMobileClick: t1,
                                onSignUpClick: tJ,
                                configData: W,
                                topLinks: W && W ? .TOP_LINKS || {
                                    left: [],
                                    right: []
                                },
                                phoneNumberImg: W ? .SUPPORT_NUMBER_IMG || "",
                                phoneNumber: s ? .HELPLINE_NUMBER,
                                searchBarPlaceholder: s ? .WHAT_ARE_YOU_LOOKING_FOR,
                                cartCount: e3,
                                searchFunction: t6,
                                productData: tb,
                                logoutHandler: X.x,
                                getQueryData: t5,
                                wishlistCount: e5 ? .numberOfProducts ? e5 ? .numberOfProducts : 0,
                                showLanguageOption: U ? .enable,
                                trendingMenus: I,
                                deviceType: ts,
                                showSideNav: tE,
                                onQrClick: at,
                                onMenuClick: ae,
                                languageText: U ? .text,
                                onLanguageChange: aC,
                                appLanguage: "EN",
                                isRTL: e9 ? .isRTL,
                                path: e9 ? .subdirectoryPath,
                                isExchangeFlow: i,
                                exchangeFlowText: s ? .PRODUCT_DETAILS,
                                onExchangeBackClick: ak,
                                subdirectoryPath: e9 ? .subdirectoryPath ? e9 ? .subdirectoryPath : "",
                                reDirection: v.Lv,
                                country: e9 ? .country,
                                getGoldMembershipHandler: an,
                                localeData: s,
                                isTopBarActive: W ? .isTopBarActive,
                                setGAEvent: ac,
                                setItem: al,
                                onClickContactUs: af,
                                router: e1,
                                sessionStorageHelper: j.A
                            }), (0, n.jsx)(y.GU, {
                                id: "divider",
                                isExchangeFlow: i
                            })]
                        }), tY && ek && ts === B.oh.MOBILE && !eT && (0, n.jsxs)(n.Fragment, {
                            children: [tq && tR ? (0, n.jsx)(em, {
                                configData: W,
                                setShowAlgoliaSearchState: tz,
                                userInfo: e6
                            }) : !tq && tj ? (0, n.jsx)(ex, {
                                onQrClick: at,
                                onClose: aE,
                                deviceType: e9 ? .deviceType,
                                searchFunction: t6,
                                getQueryData: t5,
                                delay: 200,
                                trendingMenus: W ? .TRENDING_MENUS,
                                matchingKeywordsData: tb ? .typeAhead,
                                productData: tb ? .productRecommendations,
                                isRTL: e9 ? .isRTL,
                                placeholderText: s ? .WHAT_ARE_YOU_LOOKING_FOR || "",
                                localeData: s,
                                country: e9 ? .country,
                                router: e1,
                                subdirectoryPath: e9 ? .subdirectoryPath,
                                sessionStorageHelper: j.A,
                                configData: W
                            }) : null, !ev && (eW ? (0, n.jsx)(eu, {
                                ref: e0,
                                isTransparent: !eE,
                                isSticky: eC,
                                isShadowEnabled: !e1.asPath.includes("/celebrity"),
                                headerTitle: ek,
                                searchClickHandler: t7,
                                wishListCount: e5 ? .numberOfProducts,
                                cartCount: e3,
                                wishlistClickHandler: t0,
                                gaCtaClick: aS,
                                cartClickHandler: t2,
                                backArrowHandler: aw,
                                hideHamburger: eS,
                                hamburgerClickHandler: aA,
                                showLanguageOption: U ? .enable,
                                isLoading: !1,
                                onLanguageChange: aC(),
                                languageText: U ? .text,
                                pageType: eo,
                                tabData: e$,
                                selectedTabIndex: eH,
                                setSelectedTabIndex: eM,
                                setSelectedChipIndex: eB,
                                collectionIdChangeHandler: eU,
                                showTabs: eG,
                                whatsAppUrl: s ? .GET_EXPERT_HELP_ON_WHATSAPP_URL_CART,
                                configData: W,
                                hasCampaignBanner: tF && eo === B.P2.PDP,
                                clarityCategoryData: eK
                            }) : (0, n.jsx)(ep, {
                                showHarmonyTabs: eF,
                                ref: e0,
                                isTransparent: !eE,
                                isSticky: eC,
                                isShadowEnabled: !e1.asPath.includes("/celebrity"),
                                headerTitle: ek,
                                searchClickHandler: t7,
                                wishListCount: e5 ? .numberOfProducts,
                                cartCount: e3,
                                wishlistClickHandler: t0,
                                gaCtaClick: aS,
                                cartClickHandler: t2,
                                backArrowHandler: aw,
                                hideHamburger: eS,
                                hamburgerClickHandler: aA,
                                showLanguageOption: U ? .enable,
                                isLoading: !1,
                                onLanguageChange: aC(),
                                languageText: U ? .text,
                                pageType: eo,
                                tabData: e$,
                                selectedTabIndex: eH,
                                setSelectedTabIndex: eM,
                                setSelectedChipIndex: eB,
                                collectionIdChangeHandler: eU,
                                showTabs: eG,
                                whatsAppUrl: s ? .GET_EXPERT_HELP_ON_WHATSAPP_URL_CART,
                                configData: W,
                                hasCampaignBanner: tF
                            })), (0, n.jsx)(ed, {
                                pageName: ej,
                                navMenuData: eA,
                                dataLocale: s,
                                hmbrMenuOnRight: ev,
                                configData: W
                            }), !tY && !ek && (0, n.jsx)(y.GU, {
                                id: "divider",
                                isExchangeFlow: i
                            })]
                        }), ev && ts !== B.oh.DESKTOP && tt && (0, n.jsx)(n.Fragment, {
                            children: (0, n.jsx)(et, {
                                isTopCarousalExist: !ax,
                                wishListItemCount: e5 ? .numberOfProducts || 0,
                                heading: tN ? d.Jx : ti ? "" : null != eP && "" !== eP ? eP : tD,
                                cartItemCount: e3,
                                backArrowHandler: aI,
                                handleBackClick: ah,
                                wishlistClickHandler: t0,
                                cartClickHandler: t2,
                                searchClickHandler: t7,
                                showShareIcon: eo === B.P2.PDP && !tN,
                                showWishListIcon: !tN,
                                showCartIcon: !tN,
                                showHamBurgerMenu: !tN,
                                alwaysShowHeading: tN,
                                position: tN ? "sticky" : void 0,
                                isBoxShadowRequired: !!tN || !ti && void 0,
                                showSearchIcon: eo != B.P2.PDP,
                                isRTL: e9 ? .isRTL,
                                localeData: s,
                                configData: W,
                                pageName: ej,
                                backClicksEvent: A.vn,
                                updateIsHbOpen: N.U8,
                                hambergerClickHandler: ab,
                                pageLoader: tC,
                                recommendationData: eI ? .meta ? .personalisationProductsWidget,
                                showH1Tag: eo === B.P2 ? .PLP && !ti,
                                backgroundImage: eo === B.P2.PDP && j.A.getItem("currentProductData") ? eI ? .meta ? .personalisationProductsWidget ? .imageUrl : void 0,
                                hasCampaignBanner: tF,
                                hasFlagshipStoreBanner: tU && eo === B.P2.PDP,
                                backGroundColor: tN ? "#ffffff" : ti ? "transparent" : eo !== B.P2.PLP || tr || ts !== B.oh.MOBILE ? void 0 : "#ffffff",
                                animateHeader: !tN && (!!ti || eo === B.P2 ? .PDP || ez),
                                isDarkTheme: eY
                            })
                        }), (0, n.jsxs)("main", {
                            id: "main-content",
                            "data-cy": "baseContainer",
                            style: F || {},
                            role: "main",
                            children: [aT, (0, n.jsx)(k.T, {
                                value: tF,
                                children: eo === B.P2.PDP && j.A.getItem("currentProductData") ? (0, n.jsx)("div", {
                                    style: {
                                        marginTop: "138px"
                                    },
                                    children: e
                                }) : e
                            })]
                        }), tg && !r && !eY && tf ? .footer && (0, n.jsx)("div", {
                            id: "footer",
                            className: tm,
                            children: (0, n.jsx)(f.A, {
                                id: "desktop-v2-footer",
                                data: tf.footer,
                                ...tx
                            })
                        }), !r && !eY && !tg && (0, n.jsx)(n.Fragment, {
                            children: (0, n.jsx)(eh, {
                                footerData: "string" == typeof W ? .FOOTER_DATA ? JSON.parse(W ? .FOOTER_DATA) ? .desktop : W ? .FOOTER_DATA ? .desktop,
                                isClarity: ev,
                                dataLocale: s,
                                deviceType: ts,
                                subdirectoryPath: e9 ? .subdirectoryPath,
                                footerDataMobile: "string" == typeof W ? .FOOTER_DATA ? JSON.parse(W ? .FOOTER_DATA) ? .mobile : W ? .FOOTER_DATA ? .mobile,
                                openChatSprinkular: aa,
                                isRTL: e9 ? .isRTL,
                                country: e9 ? .country,
                                showBoilerPlate: o,
                                boilerPlateData: !r && e_,
                                backgroundColor: eL
                            })
                        }), tE ? (0, n.jsx)(en, {
                            id: 1,
                            isVisible: tE,
                            signedInData: aj,
                            userInfo: e6,
                            configData: W,
                            logoutHandler: X.x,
                            goToLoginOrRegister: ai,
                            dataLocale: s,
                            isRTL: e9 ? .isRTL,
                            navigationData: t ? .navigationData,
                            getGoldMembershipHandler: an,
                            subdirectoryPath: e9 ? .subdirectoryPath,
                            gaCtaClick: a_
                        }) : null]
                    }), ts === B.oh.DESKTOP ? "/wishlist" !== e1.pathname && (0, n.jsx)(n.Fragment, {}) : (0, n.jsx)(er, {
                        isOpen: !e5 ? .isLoading && e5 ? .showWishList,
                        text: ay,
                        closeHandler: t4,
                        time: 1e3
                    }), aP && (0, n.jsx)(ef, {
                        localeData: s,
                        configData: W,
                        authDesignVariant: tc,
                        showAlgoliaSearch: tR,
                        toggleAuthModal: tV,
                        authTabFlow: tS.authTab,
                        authStatus: tS
                    }), W ? .UTM_META_POPUP ? .UTM_META_POPUP_ENABLED && (0, n.jsx)(eg, {
                        configData: W,
                        localeData: s,
                        isRTL: e9 ? .isRTL
                    })]
                })
            });
            ev.displayName = "Base";
            let ek = (0, p.memo)(ev)
        },
        95954: (e, t, a) => {
            a.d(t, {
                A: () => O
            });
            var i = a(37876),
                n = a(14232),
                r = a(48230),
                o = a.n(r),
                s = a(54587),
                l = a.n(s),
                c = a(98854);
            let d = "#gotrust-cookie-banner",
                p = {
                    domainUrl: "https://www.lenskart.com",
                    environment: "https://portal.gotrust.tech",
                    domain_id: "f943be35-3a29-4cc7-89d0-60048fcb04d2"
                },
                u = () => {
                    (() => {
                        let e = window.CookieBanner;
                        if (!e || "function" != typeof e.init) return;
                        let t = document.querySelector(d);
                        return t && (t.__gotrustMounted || (e.init(d, p), t.__gotrustMounted))
                    })();
                    let e = window.__lkOpenGoTrustCookieSettings;
                    if ("function" == typeof e && e()) return !0;
                    let t = window.showGoTrustCookiePreferences;
                    return "function" == typeof t ? (t(!0), !0) : (() => {
                        let e = window.__gotrustShadowRoot;
                        if (!e) return !1;
                        let t = e.querySelector('[aria-label*="Cookie" i], [title*="Cookie" i], [aria-label*="Preference" i]');
                        if (t) return t.click(), !0;
                        let a = Array.from(e.querySelectorAll("button, svg, [role='button']")).find(e => {
                            let t = (e.textContent || "").trim(),
                                a = `${e.getAttribute("aria-label")||""} ${e.getAttribute("title")||""}`;
                            return /cookie|preference/i.test(`${t} ${a}`)
                        });
                        if (a) return a.click(), !0;
                        let i = Array.from(e.querySelectorAll("svg"));
                        for (let e = i.length - 1; e >= 0; e -= 1) {
                            let t = i[e];
                            if ("pointer" === t.style.cursor || "pointer" === window.getComputedStyle(t).cursor) return t.dispatchEvent(new MouseEvent("click", {
                                bubbles: !0,
                                cancelable: !0,
                                view: window
                            })), !0
                        }
                        return !1
                    })()
                };
            var h = a(6691),
                f = a(20115),
                g = a(98292);
            let m = g.Ay.footer.withConfig({
                    componentId: "sc-9d4ae188-0"
                })(['position:relative;width:100%;margin:0 auto;padding:clamp(40px,4.63vw,80px);background-color:#000000;font-family:var(--font-gantari),"Founders Grotesk Regular",sans-serif;box-sizing:border-box;']),
                x = g.Ay.div.withConfig({
                    componentId: "sc-9d4ae188-1"
                })(["display:flex;flex-direction:column;gap:clamp(48px,5.1vw,88px);width:100%;margin:0 auto;"]),
                b = g.Ay.div.withConfig({
                    componentId: "sc-9d4ae188-2"
                })(["display:flex;flex-wrap:wrap;align-items:flex-start;gap:clamp(40px,7vw,120px);"]),
                w = g.Ay.div.withConfig({
                    componentId: "sc-9d4ae188-3"
                })(["display:flex;flex-direction:column;gap:32px;flex:0 0 auto;"]),
                y = g.Ay.h2.withConfig({
                    componentId: "sc-9d4ae188-4"
                })(["margin:0;font-weight:600;font-size:16px;line-height:22px;letter-spacing:-0.32px;text-transform:uppercase;color:#cccccc;"]),
                v = g.Ay.ul.withConfig({
                    componentId: "sc-9d4ae188-5"
                })(["display:flex;flex-direction:column;gap:16px;margin:0;padding:0;list-style:none;"]),
                k = (0, g.AH)(["font-weight:400;font-size:16px;line-height:22px;letter-spacing:-0.32px;color:#cccccc;text-decoration:none;white-space:nowrap;&:hover{color:#ffffff;}&:focus-visible{outline:2px solid #ffffff;outline-offset:2px;}"]),
                C = g.Ay.a.withConfig({
                    componentId: "sc-9d4ae188-6"
                })(["", ""], k),
                I = g.Ay.button.withConfig({
                    componentId: "sc-9d4ae188-7"
                })(["", " padding:0;border:0;background:transparent;text-align:left;cursor:pointer;"], k),
                S = g.Ay.span.withConfig({
                    componentId: "sc-9d4ae188-8"
                })(["", ""], k),
                A = g.Ay.div.withConfig({
                    componentId: "sc-9d4ae188-9"
                })(["width:100%;height:1px;background-color:#ffffff;"]),
                j = g.Ay.div.withConfig({
                    componentId: "sc-9d4ae188-10"
                })(["display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:clamp(24px,2.3vw,40px);width:100%;"]),
                _ = g.Ay.h2.withConfig({
                    componentId: "sc-9d4ae188-11"
                })(["display:flex;flex-direction:column;gap:8px;margin:0;flex:1 1 280px;min-width:0;max-width:457px;font-family:var(--font-playfair-display),Georgia,serif;font-size:clamp(48px,6.37vw,110px);line-height:1.2;color:#ffffff;span{display:block;}.line1{font-weight:700;letter-spacing:-2px;}.line2{font-weight:600;font-style:italic;letter-spacing:-4px;}"]),
                E = g.Ay.div.withConfig({
                    componentId: "sc-9d4ae188-12"
                })(["display:flex;flex-direction:column;align-items:flex-end;justify-content:space-between;gap:clamp(24px,2.78vw,48px);min-height:0;flex:1 1 300px;min-width:0;width:auto;max-width:815px;"]),
                L = g.Ay.div.withConfig({
                    componentId: "sc-9d4ae188-13"
                })(["display:flex;flex-wrap:wrap;align-items:center;justify-content:flex-end;gap:16px;"]),
                P = g.Ay.p.withConfig({
                    componentId: "sc-9d4ae188-14"
                })(["margin:0;font-weight:400;font-size:12px;line-height:16px;letter-spacing:-0.24px;color:#cccccc;white-space:nowrap;"]),
                T = g.Ay.div.withConfig({
                    componentId: "sc-9d4ae188-15"
                })(["display:flex;align-items:center;gap:19px;"]),
                N = g.Ay.a.withConfig({
                    componentId: "sc-9d4ae188-16"
                })(["position:relative;display:block;width:133px;height:39px;overflow:hidden;border:0.35px solid #666666;box-sizing:content-box;border-radius:6px;text-decoration:none;background-color:#000000;img{object-fit:contain;object-position:center;}&:focus-visible{outline:2px solid #ffffff;outline-offset:2px;}"]),
                D = g.Ay.div.withConfig({
                    componentId: "sc-9d4ae188-17"
                })(["display:flex;align-items:center;gap:32px;"]),
                R = g.Ay.a.withConfig({
                    componentId: "sc-9d4ae188-18"
                })(['position:relative;display:block;width:24px;height:24px;flex-shrink:0;&[data-wide="true"]{width:35px;}img{object-fit:contain;}&:focus-visible{outline:2px solid #ffffff;outline-offset:2px;}']),
                O = n.memo(({
                    data: e,
                    userInfo: t
                }) => {
                    let a = (0, c.wA)(),
                        {
                            columns: r,
                            closingLine1: s,
                            closingLine2Italic: d,
                            appDownloadLabel: p,
                            appBadges: g,
                            socialLinks: k
                        } = e,
                        O = (0, n.useCallback)(() => {
                            a((0, f.x5)(!0))
                        }, [a]),
                        $ = (0, n.useCallback)(() => {
                            (() => {
                                if ("function" == typeof window.CookieBanner ? .init || "function" == typeof window.showGoTrustCookiePreferences || window.__gotrustShadowRoot, u()) return;
                                let e = 0,
                                    t = window.setInterval(() => {
                                        e += 1, (u() || e > 40) && window.clearInterval(t)
                                    }, 100)
                            })()
                        }, []);
                    return (0, i.jsx)(m, {
                        "aria-label": "Footer",
                        "data-analytics-section": "footer",
                        "data-analytics-view": "section.view",
                        children: (0, i.jsxs)(x, {
                            children: [(0, i.jsx)(b, {
                                children: r.map(e => (0, i.jsxs)(w, {
                                    children: [(0, i.jsx)(y, {
                                        children: e.heading
                                    }), (0, i.jsx)(v, {
                                        children: e.links.map((e, a) => "open-sign-in-modal" === e.action ? (0, i.jsx)("li", {
                                            children: t ? .isLogin ? (0, i.jsx)(S, {
                                                children: e.label
                                            }) : (0, i.jsx)(I, {
                                                type: "button",
                                                onClick: O,
                                                "data-analytics-action": "sign-in.click",
                                                "data-analytics-target-id": e.id,
                                                "data-analytics-target-name": e.label,
                                                "data-analytics-position": a + 1,
                                                children: e.label
                                            })
                                        }, e.id) : "open-cookie-settings" === e.action ? (0, i.jsx)("li", {
                                            children: (0, i.jsx)(I, {
                                                type: "button",
                                                onClick: $,
                                                "data-analytics-action": "cookie-settings.click",
                                                "data-analytics-target-id": e.id,
                                                "data-analytics-target-name": e.label,
                                                "data-analytics-position": a + 1,
                                                children: e.label
                                            })
                                        }, e.id) : (0, i.jsx)("li", {
                                            children: (0, i.jsx)(o(), {
                                                href: (0, h.A)(e.href),
                                                passHref: !0,
                                                legacyBehavior: !0,
                                                children: (0, i.jsx)(C, {
                                                    "data-analytics-action": "link.click",
                                                    "data-analytics-target-id": e.id,
                                                    "data-analytics-target-name": e.label,
                                                    "data-analytics-position": a + 1,
                                                    children: e.label
                                                })
                                            })
                                        }, e.id))
                                    })]
                                }, e.id))
                            }), (0, i.jsx)(A, {
                                "aria-hidden": "true"
                            }), (0, i.jsxs)(j, {
                                children: [(0, i.jsxs)(_, {
                                    children: [(0, i.jsx)("span", {
                                        className: "line1",
                                        children: s
                                    }), (0, i.jsx)("span", {
                                        className: "line2",
                                        children: d
                                    })]
                                }), (0, i.jsxs)(E, {
                                    children: [(0, i.jsxs)(L, {
                                        children: [(0, i.jsx)(P, {
                                            children: p
                                        }), (0, i.jsx)(T, {
                                            children: g.map((e, t) => (0, i.jsx)(o(), {
                                                href: (0, h.A)(e.href),
                                                passHref: !0,
                                                legacyBehavior: !0,
                                                children: (0, i.jsx)(N, {
                                                    "aria-label": e.label,
                                                    "data-analytics-action": "app-download.click",
                                                    "data-analytics-target-id": e.id,
                                                    "data-analytics-target-name": e.label,
                                                    "data-analytics-position": t + 1,
                                                    children: (0, i.jsx)(l(), {
                                                        src: e.image,
                                                        alt: "",
                                                        fill: !0,
                                                        sizes: "133px"
                                                    })
                                                })
                                            }, e.id))
                                        })]
                                    }), (0, i.jsx)(D, {
                                        children: k.map((e, t) => (0, i.jsx)(o(), {
                                            href: (0, h.A)(e.href),
                                            passHref: !0,
                                            legacyBehavior: !0,
                                            children: (0, i.jsx)(R, {
                                                "aria-label": e.label,
                                                "data-wide": "youtube" === e.id ? "true" : void 0,
                                                "data-analytics-action": "social.click",
                                                "data-analytics-target-id": e.id,
                                                "data-analytics-target-name": e.label,
                                                "data-analytics-position": t + 1,
                                                children: (0, i.jsx)(l(), {
                                                    src: e.icon,
                                                    alt: "",
                                                    fill: !0,
                                                    sizes: "35px"
                                                })
                                            })
                                        }, e.id))
                                    })]
                                })]
                            })]
                        })
                    })
                })
        }
    }
]);