"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [67749], {
        67749: (e, i, a) => {
            a.r(i), a.d(i, {
                default: () => eo,
                deletePinCodeData: () => H,
                dispatchAddressPinCodeDetail: () => P,
                dispatchFetchMoreReviews: () => m,
                dispatchPinCodeData: () => D,
                dispatchPostReview: () => v,
                getAdditionalOptionViewSimilarData: () => S,
                getLocation: () => h,
                getProductDetailDataForReview: () => A,
                getViewSimilarData: () => C,
                postOosSubscription: () => y,
                productDetailInfoSlice: () => L,
                resetAdditionalViewSimilarData: () => Q,
                resetReviewData: () => k,
                resetViewSimilarData: () => Z,
                setARState: () => U,
                setArPlpData: () => J,
                setIsArOpen: () => Y,
                setIsArViewSimilar: () => ee,
                setIsArViewSimilarAnimate: () => er,
                setIsArViewSimilarAnimation: () => ei,
                setIsArViewSimilarRevAnimation: () => ea,
                updateAdditionalOptionsViewSimilarLoading: () => K,
                updateAddressPinCodeDetailData: () => G,
                updateAddressPinCodeDetailError: () => B,
                updateAddressPinCodeDetailLoading: () => X,
                updateAddressTypeForAddToCart: () => W,
                updateClarityReviewBottomsheet: () => N,
                updateGalleryBottomPage: () => q,
                updateLocationLoading: () => j,
                updateMeta: () => x,
                updateOosLoading: () => b,
                updatePinCodeData: () => R,
                updatePinCodeError: () => I,
                updatePinCodeLoading: () => V,
                updatePostReviewLoading: () => M,
                updateProductDetailData: () => f,
                updateProductDetailLoading: () => E,
                updateReviewsData: () => T,
                updateReviewsError: () => O,
                updateReviewsLoading: () => _,
                updateReviewsMoreData: () => z,
                updateSelectedViewSimilarProduct: () => $,
                updateViewSimilarLoading: () => F
            });
            var r = a(83348),
                o = a(18486),
                t = a(11475),
                d = a(98455),
                s = a(40309),
                n = a(71276),
                p = a(41255),
                l = a(60671),
                w = a(48357),
                c = a(99462),
                u = a(88704);
            let g = {
                    productDetailLoading: !1,
                    productDetailData: null,
                    pinCodeError: !1,
                    pinCodeErrorMessage: "",
                    pinCodeLoading: !1,
                    pinCodeData: {},
                    reviewsLoading: !1,
                    reviewsData: {
                        count: 0,
                        reviews: [],
                        pageCount: 1,
                        pageSize: 10,
                        rating: 0,
                        imageReviews: []
                    },
                    clarityReviewBottomsheet: !1,
                    reviewError: "",
                    reviewLoading: !1,
                    reviewMessage: "",
                    oosSubscription: {
                        isError: !1,
                        isLoading: !1,
                        data: null
                    },
                    locationLoading: !1,
                    percentage: "",
                    viewSimilar: {
                        isLoading: !1,
                        isError: !1,
                        product_list: [],
                        data: {
                            num_of_products: 0,
                            num_of_products_current_page: 0,
                            page_number: 0,
                            page_size: 0,
                            total_pages: 0
                        },
                        viewSimilar2Point0: {
                            selectedViewSimilarProduct: null,
                            isArViewSimilar: !1,
                            isArViewSimilarAnimation: !1,
                            isArViewSimilarRevAnimation: !1,
                            isArViewSimilarAnimate: !0
                        }
                    },
                    additionalOptionViewSimilar: {
                        isError: !1,
                        isLoading: !1,
                        frameSizeId: "",
                        product_list: [],
                        page_number: 0,
                        page_size: 0,
                        total_pages: 0,
                        num_of_products: 0
                    },
                    addressPinCodeDetail: {
                        AddressPinCodeError: !1,
                        AddressPinCodeErrorMessage: "",
                        AddressPinCodeLoading: !1,
                        AddressPinCodeData: {}
                    },
                    addressTypeForAddToCart: "no-value",
                    meta: null,
                    galleryBottomPage: "",
                    arState: !1,
                    isArOpen: !1,
                    arPlpData: null
                },
                m = (0, r.zD)("dispatchFetchMoreReviews", async (e, i) => {
                    i.dispatch(_(!0));
                    let a = new o.Wn("https://api-gateway.juno.lenskart.com");
                    a.sessionToken = e.sessionId, a.setHeaders(l.NR), a.setMethod(p.X.GET), a.sessionToken = e.sessionId;
                    try {
                        let {
                            data: i,
                            error: r
                        } = await (0, t.getReviews)(e.pid, e.pageSize, e.nextPage, a);
                        return {
                            reviews: i.reviews,
                            reqObj: e,
                            error: r
                        }
                    } catch (e) {
                        return {
                            error: !0
                        }
                    }
                }),
                v = (0, r.zD)("dispatchPostReview", async (e, i) => {
                    i.dispatch(M(!0));
                    let a = new o.Wn("https://api-gateway.juno.lenskart.com");
                    a.sessionToken = e.sessionId, a.setHeaders(l.NR), a.setMethod(p.X.POST), a.sessionToken = e.sessionId;
                    try {
                        let r = new o.Ae({
                                email: e.email,
                                review: e.review
                            }),
                            {
                                data: d,
                                error: s
                            } = await (0, t.postReview)(e.pid, a, r);
                        if (!s.isError) return d.message.result.message;
                        i.dispatch(O({
                            error: !0,
                            errorMessage: s.message
                        }))
                    } catch (e) {
                        return {
                            error: !0
                        }
                    }
                }),
                C = (0, r.zD)("getViewSimilarData", async (e, i) => {
                    i.dispatch(F(!0));
                    let a = new o.Wn("https://api-gateway.juno.lenskart.com");
                    a.sessionToken = e.sessionId, a.setHeaders(l.NR), a.setMethod(e.powerType ? p.X.POST : p.X.GET), a.sessionToken = e.sessionId;
                    try {
                        let {
                            data: i,
                            error: r
                        } = await (0, d.getViewSimilar)(e.pid.toString(), a, e.powerType ? ? "", e.page, e.pageSize, e.frameSizeId, e.applyFallbackFilters, void 0, e.arNewFlowEnabled);
                        return {
                            data: i,
                            error: r,
                            frameSize: e.frameSizeId
                        }
                    } catch (e) {
                        return {
                            data: {},
                            error: !0
                        }
                    }
                }),
                S = (0, r.zD)("getAdditionalOptionViewSimilarData", async (e, i) => {
                    i.dispatch(K(!0));
                    let a = new o.Wn("https://api-gateway.juno.lenskart.com");
                    a.sessionToken = e.sessionId, a.setHeaders(l.NR), a.setMethod(e.powerType ? p.X.POST : p.X.GET), a.sessionToken = e.sessionId;
                    try {
                        let {
                            data: i,
                            error: r
                        } = await (0, d.getViewSimilar)(e.pid, a, e.powerType ? ? "", e.page, e.pageSize, e.frameSizeId, e.applyFallbackFilters);
                        return {
                            data: i,
                            error: r,
                            frameSize: e.frameSizeId
                        }
                    } catch (e) {
                        return {
                            data: {},
                            error: !0
                        }
                    }
                }),
                y = (0, r.zD)("oosSubscription", async (e, i) => {
                    i.dispatch(b(!0));
                    let a = new o.Wn("https://api-gateway.juno.lenskart.com");
                    a.sessionToken = e.sessionId, a.setHeaders(l.NR), a.setMethod(p.X.POST), a.sessionToken = e.sessionId;
                    try {
                        let i = new o.Ae({
                                product_id: e.product_id,
                                subscription_email: e.subscription_email,
                                subscription_number: e.subscription_number,
                                related_product: ""
                            }),
                            {
                                data: r,
                                error: t
                            } = await (0, s.oosSubscription)(a, i);
                        return {
                            data: r,
                            error: t
                        }
                    } catch (e) {
                        return {
                            error: !0
                        }
                    }
                }),
                D = (0, r.zD)("dispatchPinCodeData", async (e, i) => {
                    i.dispatch(V(!0));
                    let a = new o.Wn("https://api-gateway.juno.lenskart.com");
                    if (a.sessionToken = e.sessionId, a.setHeaders(l.NR), a.setMethod(p.X.GET), a.sessionToken = e.sessionId, !e.pinCode) return void i.dispatch(I({
                        error: !0,
                        message: "Please enter Pincode",
                        pinCode: void 0,
                        pinCodeData: void 0
                    }));
                    try {
                        let {
                            data: r,
                            error: o
                        } = await (0, n.getPinCode)(e.pid, e.pinCode, e.countryCode, a);
                        o.isError ? i.dispatch(I({
                            error: o.isError,
                            message: o.message,
                            pinCodeData: r,
                            pinCode: e.pinCode
                        })) : (i.dispatch(R({ ...r,
                            pinCode: e.pinCode
                        })), i.dispatch(V(!1)))
                    } catch (e) {
                        i.dispatch(I({
                            error: !0,
                            message: "Error",
                            pinCode: void 0,
                            pinCodeData: void 0
                        }))
                    }
                    i.dispatch(j({
                        isLoading: !1
                    }))
                }),
                P = (0, r.zD)("dispatchAddressPinCodeDetail", async (e, i) => {
                    i.dispatch(X(!0));
                    let a = new o.Wn("https://api-gateway.juno.lenskart.com");
                    if (a.sessionToken = e.sessionId, a.setHeaders(l.NR), a.setMethod(p.X.GET), a.sessionToken = e.sessionId, !e.pinCode) return void i.dispatch(B({
                        error: !0,
                        message: "Please enter Pincode",
                        pinCode: void 0,
                        pinCodeData: void 0
                    }));
                    try {
                        let {
                            data: r,
                            error: o
                        } = await (0, n.getPinCode)(e.pid, e.pinCode, e.countryCode, a);
                        o.isError ? i.dispatch(B({
                            error: o.isError,
                            message: o.message,
                            pinCodeData: r,
                            pinCode: e.pinCode
                        })) : (i.dispatch(G({ ...r,
                            pinCode: e.pinCode
                        })), i.dispatch(X(!1)))
                    } catch (e) {
                        i.dispatch(B({
                            error: !0,
                            message: "Error",
                            pinCode: void 0,
                            pinCodeData: void 0
                        }))
                    }
                    i.dispatch(X(!1))
                }),
                h = (0, r.zD)("getLocation", async (e, i) => {
                    let a = e.sessionId,
                        r = !0;
                    i.dispatch(j({
                        isLoading: !0
                    })), i.dispatch(W("gps-pin")), "geolocation" in window.navigator && window.navigator.geolocation.getCurrentPosition(o => {
                        let t = o.coords.latitude,
                            d = o.coords.longitude;
                        i.dispatch((0, u.kQ)({
                            sessID: a,
                            lat: t,
                            lng: d,
                            radius: 10
                        }));
                        let s = new window.google.maps.Geocoder;
                        s ? .geocode({
                            location: {
                                lat: t,
                                lng: d
                            }
                        }, (a, o) => {
                            if (r = !1, "OK" === o)
                                if (a[0]) {
                                    let r = a[0].address_components.find(e => "postal_code" === e.types[0]),
                                        o = r ? .long_name;
                                    o ? i.dispatch(D({
                                        pid: e.pid,
                                        pinCode: Number(o),
                                        countryCode: "IN".toLowerCase(),
                                        sessionId: e.sessionId
                                    })) : i.dispatch(j({
                                        isLoading: !1
                                    }))
                                } else i.dispatch(j({
                                    isLoading: !1
                                }));
                            else i.dispatch(j({
                                isLoading: !1
                            }))
                        })
                    }, e => {
                        r = !1, i.dispatch(j({
                            isLoading: !1
                        })), i.dispatch(I({
                            error: !0,
                            message: (0, w.ZY)(e),
                            pinCode: void 0,
                            pinCodeData: void 0
                        }))
                    }), setTimeout(() => {
                        r && i.dispatch(j({
                            isLoading: !1
                        })), r && i.dispatch(W("no-pin"))
                    }, 15e3)
                }),
                A = (0, r.zD)("getProductDetailData", async ({
                    pid: e,
                    sessionId: i
                }, a) => {
                    let r = (0, c.gD)({
                            sessionToken: i
                        }),
                        {
                            data: o,
                            error: t
                        } = await (0, s.getProductDetails)(e, r);
                    return a.dispatch(f(o ? .detailData)), {
                        data: o,
                        error: t
                    }
                }),
                L = (0, r.Z0)({
                    name: "productDetailInfo",
                    initialState: g,
                    reducers: {
                        updateProductDetailLoading: (e, i) => {
                            e.productDetailLoading = i.payload
                        },
                        updateClarityReviewBottomsheet: (e, i) => {
                            e.clarityReviewBottomsheet = i.payload
                        },
                        updateProductDetailData: (e, i) => {
                            e.productDetailData = i.payload
                        },
                        updatePinCodeLoading: (e, i) => {
                            e.pinCodeLoading = i.payload
                        },
                        updatePinCodeData: (e, i) => {
                            e.pinCodeData = i.payload, e.pinCodeError = !1, e.pinCodeErrorMessage = ""
                        },
                        updatePinCodeError: (e, i) => {
                            e.pinCodeLoading = !1, e.pinCodeError = i.payload.error, e.pinCodeErrorMessage = i.payload.message, e.locationLoading = !1, e.pinCodeData = { ...i.payload.pinCodeData,
                                pinCode: i.payload.pinCode
                            }
                        },
                        updateReviewsLoading: (e, i) => {
                            e.reviewsLoading = i.payload
                        },
                        updateViewSimilarLoading: (e, i) => {
                            e.viewSimilar.isLoading = i.payload
                        },
                        updateAdditionalOptionsViewSimilarLoading: (e, i) => {
                            e.additionalOptionViewSimilar.isLoading = i.payload
                        },
                        updateOosLoading: (e, i) => {
                            e.oosSubscription.isLoading = i.payload
                        },
                        updateReviewsData: (e, i) => {
                            e.reviewsData = i.payload
                        },
                        updatePostReviewLoading: (e, i) => {
                            e.reviewLoading = i.payload
                        },
                        resetReviewData: e => {
                            e.reviewMessage = "", e.reviewError = ""
                        },
                        resetViewSimilarData: e => {
                            e.viewSimilar.product_list = []
                        },
                        resetAdditionalViewSimilarData: e => {
                            e.additionalOptionViewSimilar = g.additionalOptionViewSimilar
                        },
                        updateReviewsMoreData: (e, i) => {
                            let a = i.payload,
                                r = [];
                            e.reviewsData ? .reviews && (r = [...e.reviewsData.reviews]), a.reviews && (r = [...r, ...a.reviews]), e.reviewsData = {
                                pageSize: a.pageSize,
                                count: a.count + (e.reviewsData ? .count || 0),
                                pageCount: a.pageCount,
                                reviews: r
                            }
                        },
                        updateReviewsError: (e, i) => {
                            e.reviewLoading = !1, e.reviewError = i.payload.errorMessage
                        },
                        updateLocationLoading: (e, i) => {
                            e.locationLoading = i.payload.isLoading
                        },
                        updateAddressPinCodeDetailLoading: (e, i) => {
                            e.addressPinCodeDetail.AddressPinCodeLoading = i.payload
                        },
                        updateAddressPinCodeDetailError: (e, i) => {
                            e.addressPinCodeDetail.AddressPinCodeLoading = !1, e.addressPinCodeDetail.AddressPinCodeError = i.payload.error, e.addressPinCodeDetail.AddressPinCodeErrorMessage = i.payload.message, e.addressPinCodeDetail.AddressPinCodeData = { ...i.payload.pinCodeData,
                                pinCode: i.payload.pinCode
                            }
                        },
                        updateAddressPinCodeDetailData: (e, i) => {
                            e.addressPinCodeDetail.AddressPinCodeData = i.payload, e.addressPinCodeDetail.AddressPinCodeError = !1, e.addressPinCodeDetail.AddressPinCodeErrorMessage = ""
                        },
                        deletePinCodeData: e => {
                            e.pinCodeData = {}, e.pinCodeError = !1, e.pinCodeErrorMessage = "", e.pinCodeLoading = !1
                        },
                        updateAddressTypeForAddToCart: (e, i) => {
                            e.addressTypeForAddToCart = i.payload
                        },
                        updateMeta: (e, i) => {
                            e.meta = i.payload
                        },
                        updateGalleryBottomPage: (e, i) => {
                            e.galleryBottomPage = i.payload
                        },
                        setARState: (e, i) => {
                            e.arState = i.payload
                        },
                        setIsArOpen: (e, i) => {
                            e.isArOpen = i.payload
                        },
                        setArPlpData: (e, i) => {
                            e.arPlpData = i.payload
                        },
                        updateSelectedViewSimilarProduct(e, i) {
                            e.viewSimilar.viewSimilar2Point0.selectedViewSimilarProduct = i.payload
                        },
                        setIsArViewSimilar(e, i) {
                            e.viewSimilar.viewSimilar2Point0.isArViewSimilar = i.payload
                        },
                        setIsArViewSimilarAnimation(e, i) {
                            e.viewSimilar.viewSimilar2Point0.isArViewSimilarAnimation = i.payload
                        },
                        setIsArViewSimilarRevAnimation(e, i) {
                            e.viewSimilar.viewSimilar2Point0.isArViewSimilarRevAnimation = i.payload
                        },
                        setIsArViewSimilarAnimate(e, i) {
                            e.viewSimilar.viewSimilar2Point0.isArViewSimilarAnimate = i.payload
                        }
                    },
                    extraReducers: e => {
                        e.addCase(m.rejected, (e, i) => {
                            e.reviewLoading = !1, e.reviewError = "Error"
                        }), e.addCase(y.fulfilled, (e, i) => {
                            i.payload ? .error ? .isError ? e.oosSubscription.isError = i.payload ? .error ? .isError : e.oosSubscription.data = i.payload ? .data, e.oosSubscription.isLoading = !1
                        }), e.addCase(y.rejected, e => {
                            e.oosSubscription.isError = !0, e.oosSubscription.isLoading = !1
                        }), e.addCase(m.fulfilled, (e, i) => {
                            let a = i.payload;
                            if (a.error.isError) e.reviewError = "Error";
                            else {
                                let i = [];
                                e.reviewsData ? .reviews && (i = [...e.reviewsData.reviews]), 200 === a.reviews.status && (i = i.concat(a.reviews.result.review.reviews)), e.reviewsData = {
                                    pageSize: a.reqObj.pageSize,
                                    count: a.reviews.result.numberOfReviews,
                                    rating: a.reviews.result.avgRating,
                                    pageCount: parseInt(a.reqObj.nextPage),
                                    reviews: i,
                                    imageReviews: a ? .reviews ? .result
                                }
                            }
                            e.reviewsLoading = !1
                        }), e.addCase(v.rejected, (e, i) => {
                            e.reviewLoading = !1, e.reviewError = "Error"
                        }), e.addCase(v.fulfilled, (e, i) => {
                            e.reviewLoading = !1, e.reviewMessage = "string" != typeof i.payload ? "" : i.payload
                        }), e.addCase(h.rejected, (e, i) => {
                            e.pinCodeError = !0, e.pinCodeErrorMessage = "Something went wrong. Please try again.", e.locationLoading = !1
                        }), e.addCase(h.fulfilled, (e, i) => {}), e.addCase(C.fulfilled, (e, i) => {
                            i.payload.error.isError ? e.viewSimilar.isError = !0 : (e.viewSimilar.product_list = [...e.viewSimilar.product_list, ...i.payload.data.product_list], e.viewSimilar.data = { ...i.payload.data
                            }, e.viewSimilar.viewSimilar2Point0.selectedViewSimilarProduct = e.viewSimilar.product_list.find(e => !!e.arModelMwebUrl)), e.viewSimilar.isLoading = !1
                        }), e.addCase(S.fulfilled, (e, i) => {
                            i.payload.error.isError ? e.additionalOptionViewSimilar.isError = !0 : (e.additionalOptionViewSimilar.product_list = [...e.additionalOptionViewSimilar.product_list, ...i.payload.data.product_list], e.additionalOptionViewSimilar.page_size = i.payload.data.page_size, e.additionalOptionViewSimilar.total_pages = i.payload.data.total_pages, e.additionalOptionViewSimilar.num_of_products = i.payload.data.num_of_products, i.payload.frameSize && (e.additionalOptionViewSimilar.frameSizeId = i.payload.frameSize)), e.additionalOptionViewSimilar.isLoading = !1
                        })
                    }
                }),
                {
                    updateProductDetailLoading: E,
                    updatePinCodeLoading: V,
                    updateReviewsLoading: _,
                    updateProductDetailData: f,
                    updatePinCodeData: R,
                    updatePinCodeError: I,
                    updateReviewsData: T,
                    updateReviewsMoreData: z,
                    updateReviewsError: O,
                    resetReviewData: k,
                    updateOosLoading: b,
                    updatePostReviewLoading: M,
                    updateLocationLoading: j,
                    updateViewSimilarLoading: F,
                    updateClarityReviewBottomsheet: N,
                    updateAddressPinCodeDetailLoading: X,
                    updateAddressPinCodeDetailError: B,
                    updateAddressPinCodeDetailData: G,
                    deletePinCodeData: H,
                    updateAddressTypeForAddToCart: W,
                    updateMeta: x,
                    updateGalleryBottomPage: q,
                    resetViewSimilarData: Z,
                    updateAdditionalOptionsViewSimilarLoading: K,
                    resetAdditionalViewSimilarData: Q,
                    setARState: U,
                    setIsArOpen: Y,
                    setArPlpData: J,
                    updateSelectedViewSimilarProduct: $,
                    setIsArViewSimilar: ee,
                    setIsArViewSimilarAnimation: ei,
                    setIsArViewSimilarRevAnimation: ea,
                    setIsArViewSimilarAnimate: er
                } = L.actions,
                eo = L.reducer
        }
    }
]);