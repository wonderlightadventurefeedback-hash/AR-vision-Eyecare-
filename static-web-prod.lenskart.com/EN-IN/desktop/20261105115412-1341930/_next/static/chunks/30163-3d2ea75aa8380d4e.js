"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [30163], {
        32777: (e, t, r) => {
            r.d(t, {
                Uk: () => p,
                cT: () => l,
                kM: () => n,
                kl: () => u,
                o_: () => a,
                zN: () => d
            });
            let s = {
                    sph: "SPH",
                    cyl: "CYL",
                    axis: "Axis",
                    ap: "AP"
                },
                o = ["sph", "cyl", "axis", "ap"],
                l = (e, t) => {
                    let r, s = e.userName ? .trim() || t ? .trim() || "Self",
                        o = s.length > 12 ? `${s.slice(0,12)}...` : s,
                        l = e.recordedAt ? ? e.updatedAt;
                    return l ? `${o} | ${Number.isNaN((r=new Date(l)).getTime())?"":r.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})}` : o
                },
                i = (e, t) => {
                    if (!e) return "--";
                    let r = e[t];
                    return null != r && "" !== String(r).trim() ? String(r) : "--"
                },
                a = e => {
                    let t = o.filter(t => "--" !== i(e.left, t) || "--" !== i(e.right, t)).map(t => ({
                        label: s[t] ? ? t.toUpperCase(),
                        left: i(e.left, t),
                        right: i(e.right, t)
                    }));
                    return t.length ? t : [{
                        label: "SPH",
                        left: i(e.left, "sph"),
                        right: i(e.right, "sph")
                    }]
                },
                n = e => e ? .subscriptionEligible === !0,
                p = e => e ? .some(n) === !0,
                u = e => "idle" === e || "error" === e,
                d = async ({
                    resetSubscription: e,
                    redirectToCart: t
                }) => {
                    e(), await t()
                }
        },
        41659: (e, t, r) => {
            r.r(t), r.d(t, {
                buildCLPurchasePrescription: () => h,
                closeChooseHowToBuyBottomSheet: () => j,
                closeKnowMoreBottomSheet: () => L,
                closeScheduleBottomSheet: () => V,
                default: () => _,
                deriveStep3DeliveryEstimate: () => c,
                fetchStep2Data: () => S,
                fetchStep3Data: () => m,
                fetchSubscriptionSchedule: () => f,
                openChooseHowToBuyBottomSheet: () => F,
                openKnowMoreBottomSheet: () => H,
                openScheduleBottomSheet: () => Q,
                resetCLSubscription: () => k,
                resetScheduleBottomSheet: () => q,
                resetStep1Power: () => I,
                resetStep2: () => M,
                resetStep3: () => P,
                setCanCallValidateApi: () => A,
                setCurrentStep: () => v,
                setEyesChecked: () => B,
                setManualValidationAttempted: () => E,
                setPowerEntryMethod: () => C,
                setPowerMode: () => w,
                setPrescriptionField: () => O,
                setSelectedSavedPower: () => N,
                setStep2SelectedDeliveryEstimate: () => T,
                setStep2SelectedOption: () => b,
                setToggleBothEyes: () => D
            });
            var s = r(83348),
                o = r(18486),
                l = r(8933),
                i = r(41255),
                a = r(60671),
                n = r(85452),
                p = r(42218);
            let u = e => ({
                    deliveryTitle: e.deliveryTitle ? ? "",
                    deliverySubTitle: e.deliverySubTitle ? ? "",
                    deliveryIconUrl: e.deliveryIconUrl ? ? "",
                    sonicDeliveryTatType: e.sonicDeliveryTatType ? ? "",
                    leftQuantity: e.leftQuantity,
                    rightQuantity: e.rightQuantity,
                    sonicDeliveryTatCta: e.sonicDeliveryTatCta ? .label ? {
                        label: e.sonicDeliveryTatCta.label,
                        textColor: e.sonicDeliveryTatCta.textColor ? ? "#FFFFFF",
                        bgColor: e.sonicDeliveryTatCta.bgColor ? ? "#000000"
                    } : null,
                    deliveryEpochMs: e.deliveryEpochMs
                }),
                d = e => {
                    if (!e || "object" != typeof e || Array.isArray(e)) return null;
                    let t = e ? .deliveryEstimates ? .[0];
                    if (!t) return null;
                    let r = t.subEstimates ? .[0];
                    return r ? u(r) : t.deliveryTitle ? u(t) : null
                },
                c = (e, t) => e ? ? d(t),
                h = (e, t, r) => {
                    let s = r => {
                            let s = e ? .[r];
                            if (s) return { ...s,
                                boxes: String(t ? .[r] ? .boxes ? ? s ? .boxes ? ? 1)
                            }
                        },
                        o = s("left"),
                        l = s("right");
                    return {
                        userName: e ? .userName ? ? "New_CL_User",
                        powerType: "CONTACT_LENS",
                        recordedAt: new Date().getTime(),
                        source: "WEB",
                        power_updated_by: r || null,
                        ...o ? {
                            left: o
                        } : {},
                        ...l ? {
                            right: l
                        } : {}
                    }
                },
                y = e => {
                    if (!e || "object" != typeof e) return null;
                    if (e.result && "object" == typeof e.result) {
                        let t = e.result;
                        if (Array.isArray(t.options)) return t;
                        if ("result" in t && t.result && "object" == typeof t.result) return t.result
                    }
                    return e.data && "object" == typeof e.data ? y(e.data) : Array.isArray(e.options) ? e : null
                },
                S = (0, s.zD)("clSubscription/fetchStep2Data", async (e, {
                    rejectWithValue: t
                }) => {
                    let r = new o.Wn("https://api-gateway.juno.lenskart.com");
                    r.sessionToken = e.sessionId, r.setHeaders(a.NR), r.setMethod(i.X.POST);
                    let s = new o.Ae({
                        productId: Number(e.productId),
                        prescription: e.prescription
                    });
                    try {
                        let {
                            data: o,
                            error: i
                        } = await (0, l.TJ)(Number(e.productId), r, s), a = o ? .options ? .length === 0;
                        if (o ? .isSuccess === !1 || a) return t({
                            message: o.leftQuantityValidationError || o.rightQuantityValidationError || "Power Out of Stock",
                            clViewSimilarCount: o.clViewSimilarCount ? ? 0,
                            useDefaultOosTitle: a,
                            leftQuantityError: o.leftQuantityValidationError || "",
                            rightQuantityError: o.rightQuantityValidationError || ""
                        });
                        if (i ? .isError) return t({
                            message: i.message || "Failed to fetch quantity options",
                            clViewSimilarCount: Number(i.key) || 0
                        });
                        return o
                    } catch (e) {
                        return t({
                            message: e ? .message || "Failed to fetch quantity options",
                            clViewSimilarCount: 0
                        })
                    }
                }),
                m = (0, s.zD)("clSubscription/fetchStep3Data", async (e, {
                    rejectWithValue: t,
                    getState: r
                }) => {
                    var s;
                    let n, u = r(),
                        c = u.clSubscription.step2,
                        h = e.selectedOption ? ? c.selectedOption ? ? c.data ? .options ? .[0] ? ? null,
                        S = e.deliveryEstimate ? ? c.selectedDeliveryEstimate ? ? d(u.prescriptionInfo ? .deliveryEstimate),
                        m = e.deliveryEpochMs ? ? S ? .deliveryEpochMs,
                        f = (0, p.pA)(h, c.data, e.productId);
                    if (!h) return t("Quantity option is required");
                    if (!S) return t("Delivery estimate is required");
                    let g = new o.Wn("https://api-gateway.juno.lenskart.com");
                    g.sessionToken = e.sessionId, g.setHeaders(a.NR), g.setMethod(i.X.POST);
                    let w = (0, p.v3)(u.prescriptionInfo ? .clPrescriptionData ? .prescription, h.prescription),
                        C = new o.Ae({
                            productId: Number(f),
                            prescription: w,
                            deliveryEstimate: (s = { ...S,
                                ...null != m ? {
                                    deliveryEpochMs: m
                                } : {}
                            }, n = {}, Object.keys(s).forEach(e => {
                                let t = s[e];
                                null != t && "" !== t && (n[e] = t)
                            }), n)
                        });
                    try {
                        let {
                            data: e,
                            error: r
                        } = await (0, l.qC)(g, C);
                        if (r ? .isError) return t(r.message || "Failed to fetch purchase options");
                        let s = y(e);
                        if (!s ? .options ? .length) return t("No purchase options available");
                        return s
                    } catch (e) {
                        return t(e ? .message || "Failed to fetch purchase options")
                    }
                }),
                f = (0, s.zD)("clSubscription/fetchSubscriptionSchedule", async (e, {
                    rejectWithValue: t,
                    getState: r
                }) => {
                    let s = r().clSubscription.step2,
                        n = (0, p.pA)(s.selectedOption, s.data, e.productId),
                        u = new o.Wn("https://api-gateway.juno.lenskart.com");
                    u.sessionToken = e.sessionId, u.setHeaders(a.NR), u.setMethod(i.X.POST);
                    let d = new o.Ae({
                        productId: Number(n),
                        prescription: e.prescription,
                        quantity: e.quantity,
                        ...e.deliveryEstimate ? {
                            deliveryEstimate: e.deliveryEstimate
                        } : {}
                    });
                    try {
                        let {
                            data: e,
                            error: r
                        } = await (0, l.sX)(Number(n), u, d);
                        if (r ? .isError) return t(r.message || "Failed to fetch subscription schedule");
                        return e
                    } catch (e) {
                        return t(e ? .message || "Failed to fetch subscription schedule")
                    }
                }),
                g = (0, s.Z0)({
                    name: "clSubscription",
                    initialState: n.Lo,
                    reducers: {
                        setPowerMode(e, t) {
                            e.step1.powerMode = t.payload
                        },
                        setPowerEntryMethod(e, t) {
                            e.step1.powerEntryMethod = t.payload
                        },
                        setManualValidationAttempted(e, t) {
                            e.step1.manualValidationAttempted = t.payload
                        },
                        setStep2SelectedOption(e, t) {
                            e.step2.selectedOption = t.payload
                        },
                        setStep2SelectedDeliveryEstimate(e, t) {
                            e.step2.selectedDeliveryEstimate = t.payload
                        },
                        setCurrentStep(e, t) {
                            e.currentStep = t.payload
                        },
                        setEyesChecked(e, t) {
                            e.step1.eyesChecked = { ...e.step1.eyesChecked,
                                ...t.payload
                            }
                        },
                        setToggleBothEyes(e, t) {
                            e.step1.toggleBothEyes = t.payload
                        },
                        setPrescriptionField(e, t) {
                            let {
                                field: r,
                                eye: s,
                                value: o,
                                selected: l
                            } = t.payload;
                            e.step1.prescriptionData[r][s] = {
                                value: o,
                                selected: l
                            }
                        },
                        setCanCallValidateApi(e, t) {
                            e.step1.canCallValidateApi = { ...e.step1.canCallValidateApi,
                                ...t.payload
                            }
                        },
                        setSelectedSavedPower(e, t) {
                            e.step1.selectedSavedPower = t.payload
                        },
                        resetStep1Power(e) {
                            e.step1.prescriptionData = (0, n.zo)(), e.step1.canCallValidateApi = {
                                left: !1,
                                right: !1
                            }, e.step1.selectedSavedPower = {
                                data: null,
                                selected: !1
                            }, e.step1.manualValidationAttempted = !1
                        },
                        resetStep2(e) {
                            e.step2.status = "idle", e.step2.data = null, e.step2.selectedOption = null, e.step2.selectedDeliveryEstimate = null, e.step2.error = "", e.step2.clViewSimilarCount = 0, e.step2.useDefaultOosTitle = !1, e.step2.leftQuantityError = "", e.step2.rightQuantityError = "", e.step2.latestRequestId = "", e.currentStep = 1
                        },
                        resetCLSubscription: () => n.Lo,
                        resetStep3(e) {
                            e.step3.status = "idle", e.step3.data = null, e.step3.error = ""
                        },
                        openScheduleBottomSheet(e) {
                            e.scheduleBottomSheet.isOpen = !0
                        },
                        closeScheduleBottomSheet(e) {
                            e.scheduleBottomSheet.isOpen = !1
                        },
                        resetScheduleBottomSheet(e) {
                            e.scheduleBottomSheet = n.Lo.scheduleBottomSheet
                        },
                        openChooseHowToBuyBottomSheet(e) {
                            e.chooseHowToBuyBottomSheet.isOpen = !0
                        },
                        closeChooseHowToBuyBottomSheet(e) {
                            e.chooseHowToBuyBottomSheet.isOpen = !1
                        },
                        openKnowMoreBottomSheet(e) {
                            e.knowMoreBottomSheet.isOpen = !0
                        },
                        closeKnowMoreBottomSheet(e) {
                            e.knowMoreBottomSheet.isOpen = !1
                        }
                    },
                    extraReducers: e => {
                        e.addCase(S.pending, (e, t) => {
                            e.step2.latestRequestId = t.meta.requestId, e.step2.status = "loading", e.step2.data = null, e.step2.error = "", e.step2.clViewSimilarCount = 0, e.step2.useDefaultOosTitle = !1, e.step2.leftQuantityError = "", e.step2.rightQuantityError = "", e.step2.selectedOption = null, e.step2.selectedDeliveryEstimate = null
                        }).addCase(S.fulfilled, (e, t) => {
                            t.meta.requestId === e.step2.latestRequestId && (e.step2.status = "success", e.step2.data = t.payload, e.step2.useDefaultOosTitle = !1, e.step2.leftQuantityError = "", e.step2.rightQuantityError = "", e.step2.selectedOption = t.payload ? .options ? .[0] ? ? null, e.currentStep = 2)
                        }).addCase(S.rejected, (e, t) => {
                            if (t.meta.requestId !== e.step2.latestRequestId) return;
                            let r = t.payload;
                            e.step2.status = "error", e.step2.error = r ? .message || "Something went wrong", e.step2.clViewSimilarCount = r ? .clViewSimilarCount ? ? 0, e.step2.useDefaultOosTitle = r ? .useDefaultOosTitle ? ? !1, e.step2.leftQuantityError = r ? .leftQuantityError ? ? "", e.step2.rightQuantityError = r ? .rightQuantityError ? ? "", e.step2.selectedOption = null, e.step2.selectedDeliveryEstimate = null
                        }), e.addCase(m.pending, e => {
                            e.step3.status = "loading", e.step3.data = null, e.step3.error = ""
                        }).addCase(m.fulfilled, (e, t) => {
                            e.step3.status = "success", e.step3.data = t.payload, e.currentStep = 3
                        }).addCase(m.rejected, (e, t) => {
                            e.step3.status = "error", e.step3.error = t.payload || "Something went wrong"
                        }), e.addCase(f.pending, (e, t) => {
                            e.scheduleBottomSheet.status = "loading", e.scheduleBottomSheet.error = "", e.scheduleBottomSheet.lastRequestPayload = t.meta.arg
                        }).addCase(f.fulfilled, (e, t) => {
                            e.scheduleBottomSheet.status = "success", e.scheduleBottomSheet.data = t.payload
                        }).addCase(f.rejected, (e, t) => {
                            e.scheduleBottomSheet.status = "error", e.scheduleBottomSheet.error = t.payload || "Something went wrong"
                        })
                    }
                }),
                {
                    setPowerMode: w,
                    setPowerEntryMethod: C,
                    setManualValidationAttempted: E,
                    setStep2SelectedOption: b,
                    setStep2SelectedDeliveryEstimate: T,
                    setCurrentStep: v,
                    setEyesChecked: B,
                    setToggleBothEyes: D,
                    setPrescriptionField: O,
                    setCanCallValidateApi: A,
                    setSelectedSavedPower: N,
                    resetStep1Power: I,
                    resetStep2: M,
                    resetStep3: P,
                    resetCLSubscription: k,
                    openScheduleBottomSheet: Q,
                    closeScheduleBottomSheet: V,
                    resetScheduleBottomSheet: q,
                    openChooseHowToBuyBottomSheet: F,
                    closeChooseHowToBuyBottomSheet: j,
                    openKnowMoreBottomSheet: H,
                    closeKnowMoreBottomSheet: L
                } = g.actions,
                _ = g.reducer
        },
        42218: (e, t, r) => {
            r.d(t, {
                YM: () => a,
                pA: () => l,
                st: () => i,
                v3: () => o
            });
            let s = (e, t) => {
                    if (!e && !t) return;
                    let r = { ...e
                    };
                    return Object.entries(t ? ? {}).forEach(([e, t]) => {
                        null != t && "" !== t && (r[e] = t)
                    }), r
                },
                o = (e, t) => {
                    let r = s(e ? .left, t ? .left),
                        o = s(e ? .right, t ? .right);
                    return {
                        powerType: e ? .powerType ? ? t ? .powerType ? ? "CONTACT_LENS",
                        ...r ? {
                            left: r
                        } : {},
                        ...o ? {
                            right: o
                        } : {}
                    }
                },
                l = (e, t, r) => e ? .productId ? ? t ? .productId ? ? r,
                i = ({
                    isNewClUiEnabled: e,
                    selectedOption: t,
                    quantityOptions: r,
                    fallbackProductId: s
                }) => e ? l(t, r, s) : s,
                a = ({
                    isClSubscriptionCart: e,
                    defaultConsentInfo: t,
                    subscriptionConsentInfo: r
                }) => e && r || t
        }
    }
]);