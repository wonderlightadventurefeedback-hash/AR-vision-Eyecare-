"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [33025], {
        18475: (e, t, a) => {
            a.d(t, {
                bo: () => o,
                pR: () => i,
                vx: () => r
            });
            var s = a(28886);
            let r = `${s.sD}/v2/cygnus/customers/images/products/images/overlays?product_id=`,
                o = ({
                    productId: e,
                    isLogin: t,
                    encryptedToken: a,
                    sessionId: s,
                    guestId: o,
                    withTimestamp: i = !1
                }) => {
                    let n = `${r}${e}`;
                    return t ? n += `&customer-identifier=${encodeURIComponent(a||s||"")}` : n += `&guest_id=${o||""}`, i && (n += `&timestamp=${Date.now()}`), n
                },
                i = async ({
                    productId: e,
                    isLogin: t,
                    sessionId: s,
                    guestId: r,
                    dispatch: i,
                    withTimestamp: n = !1
                }) => {
                    let {
                        getEncryptedSessionToken: d
                    } = await Promise.all([a.e(33025), a.e(80556)]).then(a.bind(a, 57191)), g = t ? await i(d({
                        sessionId: s
                    })).unwrap() : null;
                    return o({
                        productId: e,
                        isLogin: t,
                        encryptedToken: g,
                        sessionId: s,
                        guestId: r,
                        withTimestamp: n
                    })
                }
        },
        57191: (e, t, a) => {
            a.r(t), a.d(t, {
                CalculateImage: () => D,
                compressImage: () => h,
                dataURItoBlob: () => I,
                dataURItoCompressedBlob: () => f,
                default: () => eu,
                deleteCustomerCygnusData: () => T,
                deleteCygnus: () => M,
                deleteDitto: () => E,
                dittoProfilePost: () => v,
                dittoSlice: () => X,
                fetchCygnusData: () => U,
                getCygnusImage: () => C,
                getCygnusImageData: () => P,
                getCygnusOverlayImage: () => S,
                getCygnusOverlayImageNew: () => x,
                getDittoImage: () => b,
                getDittoProfileImage: () => z,
                getDittoProfiles: () => A,
                getDittoProfilesAuth: () => $,
                getEncryptedSessionToken: () => j,
                resetCygnusId: () => en,
                resetCygnusIdLoad: () => es,
                resetCygnusImages: () => er,
                resetFrameSize: () => et,
                resetcygnus: () => ee,
                saveDefaultDittoId: () => N,
                saveDittoName: () => _,
                setCygnusIdLoading: () => Q,
                setDittoAuth: () => w,
                setDittoIdLoading: () => Z,
                setDittoImage: () => W,
                setDittoImageLoading: () => F,
                setDittoProfileLoader: () => V,
                setDittoSignatures: () => q,
                setDittoThumbnailImage: () => G,
                setDittoThumbnailLoading: () => B,
                setEncryptedSessionToken: () => eg,
                setFrameSizeCalLoading: () => ea,
                setIsCygnusImageLoading: () => Y,
                setIsImageLoaded: () => H,
                setNonCygnusImageInfo: () => eo,
                setTryOnActive: () => J,
                setgetDittoProfilesAuthLoading: () => K,
                updateArCrawlIndex: () => ed,
                updateCustomerCygnusData: () => k,
                updateCygnusImageLoading: () => ei,
                updateUserFaceAnalysisData: () => R
            });
            var s = a(83348),
                r = a(97322),
                o = a(9287),
                i = a(11268),
                n = a(34181),
                d = a(28886),
                g = a(85760),
                u = a(60671),
                l = a(41255),
                c = a(18475),
                y = a(71995);
            let m = {
                    isDittoAuthSet: !1,
                    setDittoImage: {},
                    dittoImageLoading: !0,
                    isImageLoaded: !1,
                    testTryOn: !1,
                    thumbnailImage: {},
                    dittoSignatures: {},
                    cygnus: {
                        isError: !1,
                        errorMessage: "",
                        cygnusIdLoaded: !1,
                        cygnusId: "",
                        imageUrl: "",
                        isLoading: !1,
                        cygnusImageData: {},
                        isCygnusImageLoading: !0,
                        guest_id_v2: "",
                        cygnus_id_v2: ""
                    },
                    dittoProfiles: {
                        isdittoProfile: !1,
                        isLoading: !1,
                        dittoProfileData: {},
                        thumbnailLoading: !1
                    },
                    getetDittoProfilesAuthData: [],
                    isGetetDittoProfilesAuthData: !1,
                    isSetDittoIdLoading: !0,
                    cygnusImageInfo: {
                        imageInfo: [],
                        isLoading: !1,
                        isError: !1
                    },
                    frameSize: {
                        errorMessage: "",
                        message: "",
                        isLoading: !1,
                        result: null
                    },
                    crawlIndex: 0,
                    encryptedSessionToken: null
                },
                p = "https://vto.lenskart.api.ditto.com/api/1.3/dittos/";

            function I(e) {
                let t = atob(e.split(",")[1]),
                    a = e.split(",")[0].split(":")[1].split(";")[0],
                    s = new ArrayBuffer(t.length),
                    r = new Uint8Array(s);
                for (let e = 0; e < t.length; e++) r[e] = t.charCodeAt(e);
                return new Blob([s], {
                    type: a
                })
            }

            function h(e, t = 1e6, a = .7) {
                return new Promise((s, r) => {
                    let o = new Image;
                    o.onload = () => {
                        let e = document.createElement("canvas"),
                            i = e.getContext("2d"),
                            {
                                width: n,
                                height: d
                            } = o;
                        e.width = n, e.height = d, i.drawImage(o, 0, 0, n, d), ! function o() {
                            e.toBlob(e => {
                                e.size <= t ? s(e) : (a -= .1) <= 0 ? r(Error("Unable to compress image to the desired size")) : o()
                            }, "image/jpeg", a)
                        }()
                    }, o.onerror = e => r(e), o.src = e
                })
            }
            async function f(e, t = 1e6) {
                try {
                    return await h(e, t)
                } catch (t) {
                    return I(e)
                }
            }
            let D = (0, s.zD)("CalculateImage", async (e, t) => {
                    t.dispatch(ea(!0));
                    let a = I(e.image),
                        s = new FormData;
                    s.append("image_file", a), s.append("showNearBucket", "true");
                    let o = e ? .ArOldScan ? ? window.location.search.includes("oldScan=true");
                    async function i(e) {
                        let t = e ? .sessionId ? .split("_") ? .[0];
                        if (t || e ? .imageUrl) {
                            let a = new r.Wn("https://area51.lenskart.io/api/v1").setHeaders(u.NR).setMethod(l.X.GET),
                                s = "frame-size/filter-near-bucket",
                                o = !1;
                            e.faceWidth && (s += `?faceWidth=${e.faceWidth}`, o = !0), e ? .faceShape ? .shape && (s += `${o?"&":"?"}shape=${e?.faceShape?.shape}`, o = !0), e ? .frameWidth && (s += `${o?"&":"?"}size=${e.frameWidth}`);
                            let {
                                data: i,
                                error: c
                            } = await (0, n.getConfig)(s, a), y = i ? .frameSizes ? .eyeglasses ? .tFrameSizeLabel ? ? (i ? .frameSizes ? .eyeglasses ? .name || "");
                            return (0, u.TV)(d.p0, Math.floor(e.faceWidth).toString() || ""), (0, u.TV)(d.aP, e ? .nearBucketData ? .frameSizes ? .eyeglasses ? .filterId || ""), (0, u.TV)(d.It, e ? .nearBucketData ? .frameSizes ? .eyeglasses ? .tFrameSize ? ? e ? .nearBucketData ? .frameSizes ? .eyeglasses ? .name), (0, u.TV)(d.Nv, i ? .frameSizes ? .eyeglasses ? .tFrameSizeLabel ? ? ""), r.nn.setItem(d.dS, e ? .imageUrl), r.nn.setItem(d.Vk, e ? .imageUrl), (0, u.TV)(d.AM, g.y1.FACE_SCAN), c.isError || localStorage.setItem("lenskard-frame-size", JSON.stringify({
                                createdAt: t ? parseInt(t) : "",
                                imageUrl: e.imageUrl || "",
                                faceShape: e ? .faceShape ? .shape || "",
                                frameSize: y
                            })), y
                        }
                        return ""
                    }
                    let c = {
                        "x-api-client": `${"desktop".toLowerCase()}`,
                        "x-client-auth-token": e.authToken,
                        accept: "application/json, text/plain, */*"
                    };
                    return t.getState().userInfo ? .mobileNumber && (c["x-customer-phone"] = t.getState().userInfo ? .mobileNumber, c["x-customer-phone-code"] = t.getState().pageInfo.countryCode, c["x-session-token"] = t.getState().userInfo ? .sessionId, c["x-customer-id"] = t.getState().userInfo ? .userDetails ? .id), fetch(!["prod", "preprod"].includes(String("prod").toLowerCase()) ? "https://stage.lenskart.io/api/v1/frame-size/calculate" : o ? "https://area51.lenskart.io/api/v1/frame-size/calculate" : "https://area51.lenskart.io/api/v2/frame-size/ds/upload", {
                        method: "POST",
                        headers: c,
                        body: s,
                        signal: e.signal
                    }).then(e => e.json()).then(e => {
                        if (e ? .errorMessage || e ? .status === 400) return {
                            data: e,
                            error: !0
                        };
                        let t = e.result;
                        return localStorage.setItem("faceAnalysis", JSON.stringify(t)), (0, u.TV)(d.O5, t ? .faceShape ? .shape.toLowerCase()), (0, u.TV)(d.Nv, t ? .nearBucketData ? .frameSizes ? .eyeframe ? .tFrameSizeLabel ? .toLowerCase()), (0, u.TV)(d.It, t ? .nearBucketData ? .frameSizes ? .eyeframe ? .tFrameSize ? .toLowerCase()), i(t).then(t => ({
                            data: { ...e,
                                frameSize: t
                            },
                            error: !1
                        })).catch(e => ({
                            data: {},
                            error: !0
                        }))
                    }).then(e => e).catch(e => console.log(e))
                }),
                C = (0, s.zD)("getCygnusImage", async (e, t) => {
                    t.dispatch(Q(!0));
                    let a = new r.Wn("https://api-gateway.juno.lenskart.com");
                    a.sessionToken = e.sessionId, a.setHeaders(u.NR), a.setMethod(l.X.POST);
                    let s = I(e.image),
                        o = new FormData;
                    o.append("file", s);
                    try {
                        let a = await fetch(`${d.sD}/v2/cygnus/customers/images`, {
                                method: "POST",
                                headers: e.phNumber ? {
                                    "x-api-client": `${"desktop".toLowerCase()}`,
                                    "x-accept-language": `${"EN".toLowerCase()}`,
                                    "X-Session-Token": e.sessionId
                                } : {
                                    "x-api-client": `${"desktop".toLowerCase()}`,
                                    "x-accept-language": `${"EN".toLowerCase()}`
                                },
                                body: o
                            }),
                            s = null;
                        try {
                            s = await a.json()
                        } catch {
                            return {
                                data: {
                                    message: "Unable to process image"
                                },
                                error: !0
                            }
                        }
                        if (!a.ok || s ? .errorCode || s ? .status === 404 || s ? .errorMessage || s ? .error || !s ? .cygnus_id_v2 && !s ? .guest_id_v2) return {
                            data: s ? ? {
                                message: "Unable to process image"
                            },
                            error: !0
                        };
                        return s ? .cygnus_id_v2 && t.dispatch(j({
                            sessionId: e.sessionId
                        })).unwrap(), {
                            data: s,
                            error: !1
                        }
                    } catch {
                        return {
                            data: {
                                message: "Unable to process image"
                            },
                            error: !0
                        }
                    }
                }),
                w = (0, s.zD)("setDittoAuth", async (e, t) => {
                    let a = new r.Wn("https://api-gateway.juno.lenskart.com");
                    a.sessionToken = e.sessionId, a.setHeaders(u.NR), a.setMethod(l.X.GET);
                    let {
                        data: s,
                        error: i
                    } = await (0, o.dittoAuth)(e.dittoId, a), n = s.result.accessCode, d = s.result.signature;
                    (0, u.TV)("dittoAccessID", n), window.sessionStorage.setItem("createDittoSignature", d), (0, u.TV)("dittoSignature", d), (0, u.TV)("isDittoID", e.dittoId), "lenskart" !== e.dittoId && (0, u.TV)("showMeDitto", !0), t.dispatch(q({
                        id: e.dittoId,
                        result: {
                            accessCode: n,
                            signature: d
                        }
                    }));
                    try {
                        if (!i.isError) return e.set
                    } catch (e) {
                        return e
                    }
                }),
                L = async (e, t, a, s) => {
                    if (s && a) return await fetch(`${p}${s}/frontal-frame/?product_id=${e}&size=300x240`, {
                        headers: {
                            "X-Ditto-Access-Key-Id": t,
                            "X-Ditto-Signature": a
                        }
                    }).then(e => e.blob()).then(e => URL.createObjectURL(e))
                },
                S = (0, s.zD)("getCygnusOverlayImage", async (e, t) => {
                    t.dispatch(Q(!0));
                    let a = new r.Wn(`${d.sD}`);
                    a.sessionToken = e.sessionId, e.phoneNumber && e.phoneCode ? a.setHeaders([...u.NR, {
                        key: "X-Customer-Phone",
                        value: e.phoneNumber
                    }, {
                        key: "X-Customer-Phone-Code",
                        value: e.phoneCode
                    }]) : a.setHeaders(u.NR), a.setMethod(l.X.GET);
                    let {
                        data: s,
                        error: i
                    } = await (0, o.cygnusOverlayImage)(a, e.pid, e.guestId);
                    try {
                        return {
                            reqData: s,
                            error: i,
                            reqObj: e
                        }
                    } catch (e) {}
                }),
                k = (0, s.zD)("updateCustomerCygnusData", async (e, t) => {
                    let a = new r.Wn("https://api-gateway.juno.lenskart.com");
                    a.sessionToken = e.sessionId, a.setHeaders(u.NR), a.setMethod(l.X.PUT);
                    let s = new r.Ae({
                            cygnusIdV2: e.cygnusId
                        }),
                        {
                            data: i,
                            error: n
                        } = await (0, o.updateCustomerCygnus)(a, s);
                    try {
                        return {
                            reqData: i,
                            error: n,
                            reqObj: e
                        }
                    } catch (e) {}
                }),
                T = (0, s.zD)("deleteCustomerCygnusData", async e => {
                    let t = new r.Wn("https://api-gateway.juno.lenskart.com");
                    t.sessionToken = e.sessionId, t.setHeaders(u.NR), t.setMethod(l.X.DELETE);
                    let {
                        data: a,
                        error: s
                    } = await (0, o.updateCustomerCygnus)(t, !0);
                    try {
                        return {
                            reqData: a,
                            error: s
                        }
                    } catch (e) {}
                }),
                P = (0, s.zD)("getCygnusImageData", async (e, t) => {
                    t.dispatch(ei(!0));
                    let a = new r.Wn(`${d.sD}`);
                    a.sessionToken = e.sessionId, a.setHeaders([...u.NR, {
                        key: "X-Customer-Phone",
                        value: e.phoneNumber
                    }, {
                        key: "X-Customer-Phone-Code",
                        value: e.phoneCode
                    }]), a.setMethod(l.X.GET);
                    let {
                        data: s,
                        error: i
                    } = await (0, o.cygnusImage)(a);
                    try {
                        return {
                            reqData: s,
                            error: i
                        }
                    } catch (e) {}
                }),
                z = (0, s.zD)("getDittoProfileImage", async (e, t) => {
                    t.dispatch(F(!0));
                    let a = await (async () => (t.dispatch(F(!0)), 0 === Object.keys(e.dittoSignatues).length && t.dispatch(F(!1)), {}))();
                    try {
                        return a
                    } catch (e) {}
                }),
                b = (0, s.zD)("getDittoImage", async (e, t) => {
                    t.dispatch(F(!0));
                    let a = (0, u.Ri)("dittoAccessID"),
                        s = (0, u.Ri)("dittoSignature"),
                        r = (0, u.Ri)("isDittoID"),
                        o = await (async () => {
                            let o = {},
                                i = 0,
                                n = 0;
                            for (let d = 0; d < e.productData.length; d++) {
                                if (e.setDitto[e.productData[d].id]) {
                                    i++, n++;
                                    continue
                                }
                                L(e.productData[d].id, a, s, r).then(a => {
                                    o[e.productData[d].id] = a, t.dispatch(W(o)), ++i === e.productData.length && (t.dispatch(F(!1)), t.dispatch(H(!0)))
                                })
                            }
                            return n === e.productData.length && (t.dispatch(F(!1)), t.dispatch(H(!0))), o
                        })();
                    try {
                        return o
                    } catch (e) {}
                }),
                E = (0, s.zD)("deleteDitto", async (e, t) => {
                    let a = new r.Wn("https://api-gateway.juno.lenskart.com");
                    a.sessionToken = e.sessionId, a.setHeaders(u.NR), a.setMethod(l.X.DELETE);
                    let {
                        data: s,
                        error: i
                    } = await (0, o.dittoProfileDelete)(e.dittoId, a);
                    try {
                        i.isError || t.dispatch($({
                            sessionId: e.sessionId,
                            dittoIdList: s.result.dittoId
                        }))
                    } catch (e) {
                        return e
                    }
                }),
                v = (0, s.zD)("dittoProfilePost", async (e, t) => {
                    t.dispatch(V());
                    let a = new r.Wn("https://api-gateway.juno.lenskart.com");
                    a.sessionToken = e.sessionId, a.setHeaders(u.NR), a.setMethod(l.X.POST);
                    let {
                        data: s,
                        error: i
                    } = await (0, o.dittoProfilePost)(a, e.dittoId);
                    try {
                        if (!i.isError) return s.result
                    } catch (e) {
                        return e
                    }
                }),
                A = (0, s.zD)("getDittoProfiles", async (e, t) => {}),
                _ = (0, s.zD)("saveDittoName", async (e, t) => {
                    t.dispatch(V());
                    let a = new r.Wn("https://api-gateway.juno.lenskart.com");
                    a.sessionToken = e.sessionId, a.setHeaders(u.NR), a.setMethod(l.X.POST);
                    let s = new r.Ae({
                            dittoId: e.dittoId,
                            nickName: e.nickName
                        }),
                        {
                            data: i,
                            error: n
                        } = await (0, o.dittoProfilePost)(a, s);
                    try {
                        if (!n.isError) return i.result
                    } catch (e) {
                        return e
                    }
                }),
                N = (0, s.zD)("saveDefaultDittoId", async (e, t) => {
                    t.dispatch(Z(!0));
                    let a = new r.Wn("https://api-gateway.juno.lenskart.com");
                    a.sessionToken = e.sessionId, a.setHeaders(u.NR), a.setMethod(l.X.PUT);
                    let {
                        data: s,
                        error: i
                    } = await (0, o.setDitto)(e.id, a);
                    try {
                        if (!i.isError) return t.dispatch(Z(!1)), s.result
                    } catch (e) {
                        return e
                    }
                }),
                $ = (0, s.zD)("getDittoProfilesAuth", async (e, t) => {
                    t.dispatch(K(!0));
                    let a = new r.Wn("https://api-gateway.juno.lenskart.com");
                    a.sessionToken = e.sessionId, a.setHeaders(u.NR), a.setMethod(l.X.GET);
                    try {
                        if (Array.isArray(e.dittoIdList)) {
                            let s = e.dittoIdList.map(async e => await (0, o.dittoAuth)(e.id, a)),
                                r = await Promise.all(s.map(e => e.catch(() => void 0))),
                                i = e.dittoIdList.map(async (e, t) => {
                                    let a = await fetch(`${p}${e.id}/frontal-frame/?size=300x240`, {
                                        headers: {
                                            "X-Ditto-Access-Key-Id": r[t].data.result.accessCode,
                                            "X-Ditto-Signature": r[t].data.result.signature
                                        }
                                    }).then(e => e.blob()).then(e => URL.createObjectURL(e));
                                    return {
                                        dittoID: e.id,
                                        image: a,
                                        created: e.created
                                    }
                                }),
                                n = await Promise.all(i.map(e => e.catch(() => void 0)));
                            return t.dispatch(K(!1)), n
                        }
                    } catch (e) {}
                }),
                U = (0, s.zD)("fetchCygnusImage", async (e, t) => {
                    let a = await t.dispatch(j({
                        sessionId: e.sessionId
                    })).unwrap();
                    if (!a) return {
                        error: !0
                    };
                    let s = `${d.sD}/v2/cygnus/customers/images?customer-identifier=${encodeURIComponent(a)}`;
                    try {
                        if (!(await fetch(s, {
                                method: "GET"
                            })).ok) throw Error("Failed to fetch cygnus image");
                        return {
                            data: {
                                id: e.sessionId,
                                image_url: s
                            },
                            error: !1
                        }
                    } catch (e) {
                        return {
                            error: !0
                        }
                    }
                }),
                M = (0, s.zD)("deleteCygnusImage", async (e, t) => {
                    t.dispatch(Y(!0));
                    let a = new r.Wn("https://api-gateway.juno.lenskart.com");
                    a.sessionToken = e.sessionId, a.setMethod(l.X.DELETE);
                    let s = [{
                        key: "x-customer-phone-code",
                        value: `${e.phoneCode}`
                    }, {
                        key: "x-customer-phone",
                        value: `${e.phone}`
                    }];
                    a.setHeaders([...u.NR, ...s]);
                    try {
                        let {
                            data: e,
                            error: t
                        } = await (0, i.deleteCygnusData)(a);
                        return {
                            data: e,
                            error: t
                        }
                    } catch (e) {
                        return {
                            error: !0
                        }
                    }
                }),
                R = (0, s.zD)("updateUserFaceAnalysis", async e => {
                    let t = new r.Wn("https://area51.lenskart.io/api");
                    t.sessionToken = e.sessionId, t.setHeaders(u.NR), t.setMethod(l.X.POST);
                    let a = new r.Ae(e.faceAnalysis);
                    try {
                        let {
                            data: e,
                            error: s
                        } = await (0, o.updateUserFaceAnalysis)(t, a);
                        if (!s.isError) return {
                            userData: e
                        }
                    } catch (e) {
                        return {
                            error: !0
                        }
                    }
                }),
                O = null,
                j = (0, s.zD)("getEncryptedSessionToken", async (e, t) => {
                    let a = t.getState(),
                        s = a.pageInfo.country,
                        o = (0, y.l)(a).encryptedSessionToken || null;
                    return o || ((o = (0, u.Ri)(`encrypted_session_${s}`)) ? (t.dispatch(eg(o)), o) : O || (O = (async () => {
                        try {
                            let a = new r.Wn(`${d.sD}`);
                            a.sessionToken = e.sessionId, a.setHeaders(u.NR), a.setMethod(l.X.POST);
                            let {
                                data: o,
                                error: n
                            } = await (0, i.sessionEncryption)(a), g = o ? .result ? .encrypted_session_token || null;
                            if (g && !n ? .isError) return (0, u.TV)(`encrypted_session_${s}`, g), t.dispatch(eg(g)), g
                        } catch (e) {} finally {
                            O = null
                        }
                        return null
                    })()))
                }),
                x = (0, s.zD)("getOverlayImage", async (e, t) => {
                    try {
                        let a = `${c.vx}${e.pid}`;
                        if (e.isLogin) {
                            let s = await t.dispatch(j({
                                sessionId: e.sessionId
                            })).unwrap();
                            a += `&customer-identifier=${encodeURIComponent(s||e.sessionId)}`
                        } else a += `&guest_id=${e.guestId||""}`;
                        return {
                            data: {
                                pid: e.pid,
                                url: a,
                                timestampUrl: `${a}&timestamp=${Date.now()}`
                            },
                            error: !1
                        }
                    } catch (e) {
                        return {
                            error: !0
                        }
                    }
                }),
                X = (0, s.Z0)({
                    name: "dittoSlice",
                    initialState: m,
                    reducers: {
                        setDittoImage: (e, t) => {
                            e.setDittoImage = { ...e.setDittoImage,
                                ...t.payload
                            }
                        },
                        setDittoImageLoading: (e, t) => {
                            e.dittoImageLoading = t.payload
                        },
                        setIsImageLoaded: (e, t) => {
                            e.isImageLoaded = t.payload
                        },
                        setTryOnActive: (e, t) => {
                            e.testTryOn = t.payload
                        },
                        setDittoProfileLoader: e => {
                            e.dittoProfiles.isLoading = !0
                        },
                        setDittoThumbnailLoading: (e, t) => {
                            e.dittoProfiles.thumbnailLoading = t.payload
                        },
                        setDittoSignatures: (e, t) => {
                            e.dittoSignatures = { ...e.dittoSignatures,
                                [t.payload.id]: t.payload.result
                            }
                        },
                        setDittoThumbnailImage: (e, t) => {
                            e.thumbnailImage = { ...e.thumbnailImage,
                                ...t.payload
                            }
                        },
                        setgetDittoProfilesAuthLoading: (e, t) => {
                            e.isGetetDittoProfilesAuthData = t.payload
                        },
                        setDittoIdLoading: (e, t) => {
                            e.isSetDittoIdLoading = t.payload
                        },
                        setIsCygnusImageLoading: (e, t) => {
                            e.cygnus.isCygnusImageLoading = t.payload
                        },
                        resetcygnus: e => {
                            e.cygnus = { ...m.cygnus
                            }
                        },
                        setCygnusIdLoading: (e, t) => {
                            e.cygnus.isLoading = t.payload
                        },
                        setFrameSizeCalLoading: (e, t) => {
                            e.frameSize.isLoading = t.payload
                        },
                        resetFrameSize: e => {
                            e.frameSize = { ...m.frameSize
                            }
                        },
                        resetCygnusIdLoad: e => {
                            e.cygnus.cygnusIdLoaded = !1
                        },
                        resetCygnusId: e => {
                            e.cygnus.cygnusId = ""
                        },
                        resetCygnusImages: e => {
                            e.cygnus.cygnusImageData = m.cygnus.cygnusImageData
                        },
                        updateCygnusImageLoading: (e, t) => {
                            e.cygnusImageInfo.isLoading = t.payload
                        },
                        setNonCygnusImageInfo: (e, t) => {
                            e.cygnus.cygnusImageData = { ...e.cygnus.cygnusImageData,
                                [t.payload]: ""
                            }
                        },
                        updateArCrawlIndex: (e, t) => {
                            e.crawlIndex = t.payload
                        },
                        setEncryptedSessionToken: (e, t) => {
                            e.encryptedSessionToken = t.payload
                        }
                    },
                    extraReducers: e => {
                        e.addCase(w.fulfilled, (e, t) => {
                            e.isDittoAuthSet = t.payload
                        }), e.addCase(T.fulfilled, (e, t) => {
                            t.payload ? .error.isError || (e.cygnusImageInfo.imageInfo = [])
                        }), e.addCase(D.fulfilled, (e, t) => {
                            t.payload ? .error ? e.frameSize.errorMessage = t.payload.data ? .errorMessage || t.payload.data.message : e.frameSize.result = { ...t.payload.data
                            }, e.frameSize.isLoading = !1
                        }), e.addCase(D.rejected, e => {
                            e.frameSize.isLoading = !1
                        }), e.addCase(P.fulfilled, (e, t) => {
                            t.payload ? .error ? .isError ? e.cygnusImageInfo.isError = !0 : e.cygnusImageInfo.imageInfo = [t.payload ? .reqData], e.cygnusImageInfo.isLoading = !1
                        }), e.addCase(S.fulfilled, (e, t) => {
                            e.cygnus.imageUrl = t.payload ? .reqData ? .overlayed_image_url || "", t.payload ? .reqObj.pid && !t.payload.error.isError ? e.cygnus.cygnusImageData = { ...e.cygnus.cygnusImageData,
                                [t.payload.reqObj.pid]: t.payload ? .reqData.overlayed_image_url
                            } : t.payload ? .error.isError && (e.cygnus.cygnusImageData = { ...e.cygnus.cygnusImageData,
                                [t.payload.reqObj.pid]: ""
                            }), e.cygnus.isLoading = !1
                        }), e.addCase(C.pending, e => {
                            e.cygnus.isLoading = !0, e.cygnus.isError = !1, e.cygnus.errorMessage = "", e.cygnus.cygnusIdLoaded = !1
                        }), e.addCase(C.fulfilled, (e, t) => {
                            t.payload.error ? (e.cygnus.isError = !0, e.cygnus.errorMessage = t.payload.data ? .message || t.payload.data ? .errorMessage || "Unable to process image", e.cygnus.cygnusIdLoaded = !1) : (e.cygnus.isError = !1, e.cygnus.errorMessage = "", e.cygnus.cygnusId = t.payload.data.cygnus_id_v2 ? t.payload.data.cygnus_id_v2 : t.payload.data.guest_id_v2, e.cygnus.cygnusIdLoaded = !0, e.cygnus.imageUrl = t.payload.data.image_url, e.cygnus.cygnusImageData = {}), e.cygnus.isLoading = !1
                        }), e.addCase(C.rejected, e => {
                            e.cygnus.isError = !0, e.cygnus.errorMessage = "Unable to process image", e.cygnus.cygnusIdLoaded = !1, e.cygnus.isLoading = !1
                        }), e.addCase(A.fulfilled, (e, t) => {
                            e.dittoProfiles.isLoading = !1, e.dittoProfiles.isdittoProfile = !0, e.dittoProfiles.dittoProfileData = t.payload
                        }), e.addCase(A.rejected, (e, t) => {
                            e.dittoProfiles = m.dittoProfiles
                        }), e.addCase($.fulfilled, (e, t) => {
                            e.getetDittoProfilesAuthData = t ? .payload
                        }), e.addCase(U.fulfilled, (e, t) => {
                            e.cygnus.cygnusImageData = void 0 !== t.payload.data ? t.payload.data : {}, e.cygnus.isCygnusImageLoading = !1
                        }), e.addCase(U.rejected, (e, t) => {
                            e.cygnus.cygnusImageData = {}, e.cygnus.isCygnusImageLoading = !1
                        }), e.addCase(M.fulfilled, (e, t) => {
                            e.cygnus.cygnusImageData = {}, e.cygnus.cygnusId = "", e.cygnus.isCygnusImageLoading = !1
                        }), e.addCase(M.rejected, (e, t) => {
                            e.cygnus.cygnusImageData = {}, e.cygnus.isCygnusImageLoading = !1
                        }), e.addCase(j.fulfilled, (e, t) => {
                            t.payload && (e.encryptedSessionToken = t.payload)
                        }), e.addCase(j.rejected, e => {
                            e.encryptedSessionToken = null
                        }), e.addCase(x.fulfilled, (e, t) => {
                            !t.payload.error && t.payload.data && (e.cygnus.imageUrl = t.payload.data.url, e.cygnus.cygnusImageData = { ...e.cygnus.cygnusImageData,
                                [t.payload.data.pid]: t.payload.data.timestampUrl
                            })
                        })
                    }
                }),
                {
                    setDittoImage: W,
                    setDittoImageLoading: F,
                    setIsImageLoaded: H,
                    setDittoProfileLoader: V,
                    setDittoThumbnailLoading: B,
                    setDittoThumbnailImage: G,
                    setDittoSignatures: q,
                    setTryOnActive: J,
                    setgetDittoProfilesAuthLoading: K,
                    setDittoIdLoading: Z,
                    setCygnusIdLoading: Q,
                    setIsCygnusImageLoading: Y,
                    resetcygnus: ee,
                    resetFrameSize: et,
                    setFrameSizeCalLoading: ea,
                    resetCygnusIdLoad: es,
                    resetCygnusImages: er,
                    setNonCygnusImageInfo: eo,
                    updateCygnusImageLoading: ei,
                    resetCygnusId: en,
                    updateArCrawlIndex: ed,
                    setEncryptedSessionToken: eg
                } = X.actions,
                eu = X.reducer
        },
        71995: (e, t, a) => {
            a.d(t, {
                l: () => r,
                s: () => s
            });
            let s = {
                isDittoAuthSet: !1,
                setDittoImage: {},
                dittoImageLoading: !0,
                isImageLoaded: !1,
                testTryOn: !1,
                thumbnailImage: {},
                dittoSignatures: {},
                cygnus: {
                    isError: !1,
                    errorMessage: "",
                    cygnusIdLoaded: !1,
                    cygnusId: "",
                    imageUrl: "",
                    isLoading: !1,
                    cygnusImageData: {},
                    isCygnusImageLoading: !0,
                    guest_id_v2: "",
                    cygnus_id_v2: ""
                },
                dittoProfiles: {
                    isdittoProfile: !1,
                    isLoading: !1,
                    dittoProfileData: {},
                    thumbnailLoading: !1
                },
                getetDittoProfilesAuthData: [],
                isGetetDittoProfilesAuthData: !1,
                isSetDittoIdLoading: !0,
                cygnusImageInfo: {
                    imageInfo: [],
                    isLoading: !1,
                    isError: !1
                },
                frameSize: {
                    errorMessage: "",
                    message: "",
                    isLoading: !1,
                    result: null
                },
                crawlIndex: 0,
                encryptedSessionToken: null
            };

            function r(e) {
                return e.dittoInfo ? ? s
            }
        }
    }
]);