"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [85452], {
        85452: (e, r, a) => {
            a.d(r, {
                $z: () => A,
                Av: () => I,
                CI: () => F,
                Cf: () => G,
                FF: () => O,
                FJ: () => n,
                G2: () => g,
                H3: () => q,
                HU: () => K,
                Hj: () => J,
                J4: () => L,
                Jc: () => T,
                Jf: () => Y,
                L6: () => P,
                Lh: () => E,
                Lo: () => i,
                MJ: () => B,
                NC: () => M,
                NF: () => m,
                NU: () => S,
                Rc: () => _,
                To: () => w,
                X$: () => R,
                Xd: () => k,
                YP: () => V,
                Y_: () => U,
                _G: () => j,
                a4: () => W,
                av: () => l,
                fn: () => v,
                h8: () => X,
                hd: () => N,
                kU: () => y,
                lc: () => u,
                m9: () => d,
                pY: () => Q,
                qL: () => f,
                qN: () => $,
                t2: () => z,
                v0: () => C,
                wT: () => c,
                wi: () => H,
                x5: () => h,
                xY: () => p,
                z1: () => b,
                zS: () => D,
                zo: () => o
            });
            let t = {
                    value: "Select",
                    selected: !1
                },
                s = {
                    value: "1",
                    selected: !0
                },
                o = () => ({
                    sph: {
                        left: { ...t
                        },
                        right: { ...t
                        },
                        both: { ...t
                        }
                    },
                    cyl: {
                        left: { ...t
                        },
                        right: { ...t
                        },
                        both: { ...t
                        }
                    },
                    axis: {
                        left: { ...t
                        },
                        right: { ...t
                        },
                        both: { ...t
                        }
                    },
                    ap: {
                        left: { ...t
                        },
                        right: { ...t
                        },
                        both: { ...t
                        }
                    },
                    boxes: {
                        left: { ...s
                        },
                        right: { ...s
                        },
                        both: { ...s
                        }
                    }
                }),
                i = {
                    currentStep: 1,
                    step1: {
                        powerMode: "withPower",
                        powerEntryMethod: "manual",
                        manualValidationAttempted: !1,
                        eyesChecked: {
                            left: !0,
                            right: !0
                        },
                        toggleBothEyes: !1,
                        prescriptionData: o(),
                        selectedSavedPower: {
                            data: null,
                            selected: !1
                        },
                        canCallValidateApi: {
                            left: !1,
                            right: !1
                        }
                    },
                    step2: {
                        status: "idle",
                        data: null,
                        selectedOption: null,
                        selectedDeliveryEstimate: null,
                        error: "",
                        clViewSimilarCount: 0,
                        useDefaultOosTitle: !1,
                        leftQuantityError: "",
                        rightQuantityError: "",
                        latestRequestId: ""
                    },
                    step3: {
                        status: "idle",
                        data: null,
                        error: "",
                        lastRequestPayload: null
                    },
                    scheduleBottomSheet: {
                        isOpen: !1,
                        status: "idle",
                        data: null,
                        error: ""
                    },
                    chooseHowToBuyBottomSheet: {
                        isOpen: !1
                    },
                    knowMoreBottomSheet: {
                        isOpen: !1
                    }
                },
                n = {
                    isLoading: !1,
                    isError: !1,
                    errorMessage: "",
                    addonsData: {
                        data: {},
                        isLoading: !1,
                        isError: !1,
                        errorMessage: ""
                    },
                    error: "",
                    selectedAddons: [],
                    selectedAddonImages: [],
                    totalPrice: 0
                },
                d = {
                    client: null,
                    isConnected: !1,
                    token: null,
                    channel: null,
                    username: null,
                    error: null,
                    isFloaterVisible: !0,
                    tokenGeneration: {
                        isLoading: !1,
                        data: null,
                        type: null
                    },
                    chatTokenGeneration: {
                        isLoading: !1,
                        data: null,
                        type: null,
                        error: !1
                    },
                    assistanceConfigData: {},
                    isOfferStrip: !0,
                    feedbackOptions: null,
                    isLocalBAssistMounted: !1,
                    localBAssistProps: null
                },
                l = {
                    data: null,
                    loading: !1,
                    error: null
                },
                c = {
                    selectedCharmBits: [],
                    charmListBottomSheet: !1,
                    isBitsCharmPresent: !1,
                    selectedCharmBitImages: []
                },
                g = {
                    isLoading: !0,
                    isError: !1,
                    errorMessage: "",
                    data: []
                },
                u = {
                    isLoading: !0,
                    isError: !1,
                    errorMessage: "",
                    data: [],
                    storeCreditOrderList: [],
                    storeCreditOrderHistoryList: [],
                    getStoreCreditCodeBySms: "",
                    getStoreCreditCodeBySmsCode: void 0,
                    numOfOrders: 0
                },
                p = {
                    isLoading: !1,
                    isError: !1,
                    errorMessage: "",
                    currentScreen: "LIST",
                    isCtaLoading: !1,
                    userCurrentLocation: {
                        isError: !1,
                        errorMessage: "",
                        isLoading: !1,
                        data: {
                            title: "",
                            body: "",
                            coordinates: {
                                lat: 0,
                                lng: 0
                            },
                            pincode: "",
                            administrativeState: ""
                        }
                    },
                    userLocationState: {
                        isError: !1,
                        errorMessage: "",
                        data: {
                            title: "",
                            body: "",
                            pincode: "",
                            coordinates: {
                                lat: 0,
                                lng: 0
                            }
                        }
                    },
                    mapScreenData: {
                        isLocationNotServicable: !1
                    },
                    mapCenterCoordinateSearch: !1,
                    mapCenterCoordinates: {
                        lat: 0,
                        lng: 0
                    },
                    previouslySearchedLocations: [],
                    formConfig: {
                        viewsConfigClarity: null,
                        isLoading: !1
                    },
                    formDefaultValues: [],
                    isManualAddressForm: !1,
                    isEditingAddress: !1,
                    shippingAndDeliveryData: {
                        isLoading: !1,
                        errorMessage: "",
                        data: {}
                    },
                    savedAddressList: [],
                    pincodeAutoCompleteData: {
                        data: [],
                        isLoading: !1,
                        isError: !1,
                        errorMessage: ""
                    },
                    checkPinCodeData: {
                        isError: !1,
                        errorMessage: "",
                        data: {}
                    },
                    deleteAddressState: {
                        isOpen: !1,
                        addressId: void 0
                    },
                    onMapthroughEditAddress: !1,
                    clarityAddressScreenAnimationState: {
                        SEARCH: "LEFT",
                        MAP: "LEFT",
                        FORM: "LEFT",
                        LIST: "LEFT",
                        STUDIO_STORE_SELECTION: "LEFT",
                        STUDIO_USER_INFO_FORM: "LEFT"
                    },
                    autoFillAddress: {
                        addressLine: "",
                        city: "",
                        country: ""
                    },
                    studioFlow: {
                        storeList: [],
                        isAvailable: !1,
                        studioStoreMessage: "",
                        fetchingStoreList: !1,
                        currentSelectedStore: {}
                    },
                    selectedDraggedAddress: {
                        lat: 0,
                        lng: 0
                    },
                    onMapAfterDraggingCurrentLocation: !1,
                    userMapAddress: {
                        city: "",
                        state: ""
                    }
                },
                m = {
                    isLoading: !1,
                    isLoadingText: "",
                    refetchApiCount: 0,
                    error: {
                        isError: !1,
                        errorMessage: ""
                    },
                    paymentMethods: {},
                    currentSelectedPaymentCategory: "",
                    currentSelectedPaymentCode: "",
                    currentSelectedGatewayId: "",
                    currentSelectedPaymentLabel: "",
                    cartDataPaymentPage: {
                        isLoading: !1,
                        data: null,
                        error: {
                            isError: !1,
                            message: ""
                        }
                    },
                    isUserCartEmpty: !1,
                    cartItemsString: "",
                    cartTotalAmount: null,
                    isZeroOrderPayment: !1,
                    applyGVError: {
                        isError: !1,
                        message: ""
                    },
                    couponListBottomsheetOpen: !1,
                    couponAppliedSuccessfully: !1,
                    removeGvConfirmationBottomsheetOpen: !1,
                    manualCouponError: !1,
                    isBillDetailsOpen: !1,
                    orderDataPaymentPage: {
                        isLoading: !1,
                        data: null,
                        error: {
                            isError: !1,
                            message: ""
                        }
                    },
                    isPaymentCompletedForOrder: !1,
                    orderItemsString: "",
                    isPaymentProcessing: !1,
                    orderPaymentDetails: {
                        order: {},
                        payment: {}
                    },
                    orderPaymentError: {
                        isError: !1,
                        message: ""
                    },
                    cod: {
                        codError: !1,
                        userCaptcha: "",
                        captcha: "",
                        codErrorMessage: ""
                    },
                    isGvAppliedSuccessModalOpen: !1,
                    userInfo: {
                        isLoading: !1,
                        data: null,
                        error: {
                            isError: !1,
                            message: ""
                        }
                    },
                    clickToPayPaymentTriggered: !1
                },
                y = {
                    verificationType: "",
                    verificationFlow: "",
                    isVerificationFlowActive: !1,
                    verificationScreenState: {
                        inputScreen: !1,
                        otpScreen: !1
                    },
                    displayProfilePhoto: null,
                    successModal: {
                        active: !1,
                        message: ""
                    },
                    toast: {
                        active: !1,
                        message: "",
                        color: ""
                    }
                },
                E = {
                    isExpressLoading: null,
                    isExpressCheckout: !1,
                    expressAddressAndPayment: {}
                },
                S = {
                    isExpressLoading: !0,
                    pinCode: "",
                    deliveryPincode: "",
                    isPincodeAddedManually: !1,
                    expressError: {
                        isError: !1,
                        errorMessage: "",
                        isPincodeAddedManuallyError: !1
                    },
                    expressDeliveryData: {},
                    nearByStoresData: {
                        isLoading: !1,
                        errorMessage: "",
                        storesList: null
                    }
                },
                C = {
                    errorMessage: "",
                    isError: !1,
                    isLoading: !1,
                    frameRemoval: null,
                    eyewearType: null,
                    faceMask: null,
                    isFaceMaskApplied: !1,
                    chatBotText: "",
                    faceStraightQueue: !1,
                    isFaceMaskGenerated: !1,
                    isNoGlassesFound: !1,
                    isRemovedFrameLoading: !1,
                    isComeFromFrameSize: !1,
                    glassDetectionCall: !1
                },
                L = {
                    isLoading: !1,
                    isError: !1,
                    productBottomSheetData: {
                        isOos: !1,
                        heading: {
                            label: ""
                        },
                        title: {
                            label: "",
                            textColor: ""
                        },
                        iconUrl: "",
                        oosDetails: {
                            label: "",
                            bgColor: "",
                            textColor: ""
                        },
                        ctas: [{
                            id: "",
                            label: "",
                            url: "",
                            webUrl: ""
                        }]
                    },
                    error: {
                        isError: !1,
                        errorMessage: ""
                    }
                },
                h = {
                    isLoading: !1,
                    isError: !1,
                    errorMessage: "",
                    giftCardBalance: {
                        data: {},
                        isLoading: !1,
                        isError: !1,
                        errorMessage: ""
                    },
                    giftCardTransaction: {
                        data: {
                            transactions: [],
                            page: 0,
                            pageSize: 0,
                            totalCount: 0
                        },
                        isLoading: !1,
                        isError: !1,
                        errorMessage: ""
                    },
                    giftCardClaimData: {
                        data: {},
                        isLoading: !1,
                        isError: !1,
                        errorMessage: {
                            giftCodeError: "",
                            pinCodeError: ""
                        }
                    },
                    dracoData: {
                        authToken: "",
                        expiresIn: 0,
                        error: !1
                    },
                    giftCardConfigData: null,
                    giftCardSuccessfullyClaimed: !1
                },
                P = {
                    viewPrescriptionOpen: !1,
                    viewPrescriptionInfo: {
                        id: 0,
                        powerType: "",
                        relationship: {
                            name: "",
                            telephone: "",
                            phoneCode: "",
                            gender: "",
                            yearOfBirth: ""
                        },
                        left: {
                            sph: "",
                            cyl: "",
                            axis: "",
                            ap: "",
                            pd: "",
                            dbl: "",
                            bottomDistance: "",
                            effectiveDia: ""
                        },
                        right: {
                            sph: "",
                            cyl: "",
                            axis: "",
                            ap: "",
                            pd: "",
                            dbl: "",
                            bottomDistance: "",
                            effectiveDia: ""
                        },
                        userName: "",
                        optomId: "",
                        recordedAt: 0,
                        source: "",
                        showPd: !1,
                        updatedAt: 0,
                        isApplicable: !1
                    },
                    purchaseDate: ""
                },
                f = {
                    isLoading: !1,
                    isError: !1,
                    errorMessage: "",
                    error: "",
                    errorTitle: "",
                    isInsuranceApplied: !1,
                    nudgeText: "",
                    partners: {
                        data: [],
                        isLoading: !1,
                        isError: !1,
                        errorMessage: ""
                    },
                    benefits: {
                        data: [],
                        isLoading: !1,
                        isError: !1,
                        errorMessage: ""
                    },
                    benefitsApply: {
                        data: [],
                        isLoading: !1,
                        isError: !1,
                        errorMessage: "",
                        error: "",
                        errorTitle: ""
                    },
                    removePartners: {
                        data: [],
                        isLoading: !1,
                        isError: !1,
                        errorMessage: ""
                    },
                    currentScreen: "PROVIDERS"
                },
                M = {
                    isLoading: !1,
                    clientToken: "",
                    customerId: "",
                    error: {
                        isError: !1,
                        errorMessage: ""
                    },
                    juspayCreditCardPaymentTriggered: !1,
                    creditCardErrors: {
                        name_on_card: "",
                        card_number: "",
                        card_exp_month: "",
                        card_exp_year: "",
                        security_code: ""
                    },
                    juspaySavedCardPaymentTriggered: !1,
                    savedCardErrors: [],
                    creditCardDetails: {
                        number: "",
                        storeCard: !0
                    },
                    savedCardDetails: {
                        cardToken: "",
                        cardBin: ""
                    },
                    juspayQRCodeData: {
                        code: "",
                        amount: null,
                        authenticationUrl: ""
                    },
                    juspayQRCodeTimerElapsed: !1,
                    clickToPayPaymentMethod: "",
                    clickToPaymentPaymentMethodEnabled: !1,
                    clickToPaySavedCardDetails: {
                        cardBin: "",
                        cardBrand: ""
                    },
                    isPaymentDoneThroughClickToPay: !1
                },
                D = {
                    isLoading: !0,
                    isError: !1,
                    errorMessage: "",
                    data: []
                },
                v = {
                    isLoading: !1,
                    isError: !1,
                    errorMessage: "",
                    data: {},
                    status: null,
                    resetPassword: {
                        error: "",
                        success: ""
                    }
                },
                b = {
                    isLoading: !1,
                    isError: !1,
                    errorMessage: "",
                    updateShippingAddress: {
                        isSuccess: !1
                    },
                    orderData: {},
                    errorInV4Api: !1
                },
                I = {
                    currentSelectedPaymentCategory: "",
                    paymentCode: "",
                    paymentMethods: {},
                    paymentMethodApiFailed: !1,
                    savedCards: [],
                    cardData: {
                        cardNumber: "",
                        nameOnCard: "",
                        expiryMonth: "",
                        expiryYear: "",
                        cvv: "",
                        fullDate: "",
                        storeCard: !0
                    },
                    cardError: {
                        nameError: "",
                        cvvError: "",
                        expiryError: "",
                        numberError: ""
                    },
                    netBanking: {
                        bankCode: ""
                    },
                    storeCredit: {
                        amount: "",
                        modalStatus: {
                            modal: !1
                        }
                    },
                    cod: {
                        captcha: "",
                        codError: !1,
                        userCaptcha: "",
                        codErrorMessage: ""
                    },
                    savedCardsData: {
                        savedCardCVV: "",
                        error: !1,
                        errorMsg: ""
                    },
                    currentSelectedSavedCard: {
                        cardBrand: "",
                        cardMode: "",
                        cardToken: "",
                        cardType: "",
                        expired: !1,
                        expiryMonth: "",
                        expiryYear: "",
                        nameOnCard: "",
                        number: "",
                        storeCard: !0,
                        cardBin: "",
                        offer: {
                            bannerImage: "",
                            description: "",
                            endDate: void 0,
                            id: "",
                            label: "",
                            logoImage: "",
                            longDescription: "",
                            providerName: "",
                            startDate: void 0,
                            termsAndConditions: "",
                            title: ""
                        }
                    },
                    isLoading: !1,
                    vpaPaymentLoading: !1,
                    errorMessage: "",
                    paymentDetails: {
                        order: {},
                        payment: {
                            actionInfo: {
                                action: "",
                                redirectUrl: ""
                            }
                        }
                    },
                    isError: !1,
                    upiData: {
                        currentSelectedUpiMode: "",
                        customUpiValue: {
                            upiValue: "",
                            consent: !0
                        },
                        error: {
                            isError: !1,
                            errorMessage: ""
                        },
                        currentgatewayId: ""
                    },
                    recommendedUpiPaymentGateway: "",
                    nbPreviousState: "",
                    nbPreviousCategoryState: "",
                    defaultSelectedPaymentMethod: "",
                    defaultSelectedPaymentCategory: "",
                    isValidVpa: !1,
                    upiTransactionStatus: "",
                    fetchPaymentRetryCount: 0,
                    orderPaymentError: {
                        isError: !1,
                        errMessage: ""
                    },
                    retryBottomSheetOpen: !1,
                    rbiBottomSheet: !1,
                    scrollToTop: !1,
                    netBankingSheet: {
                        error: ""
                    },
                    paymentOffersIsLoading: !1,
                    isOfferApplied: !1,
                    isRetryBinFlow: !1,
                    cardOfferText: "",
                    newCardsApiFailed: !1,
                    savedCardsApiFired: !1,
                    originalSavedCardOfferText: "",
                    recommendedSavedCards: [],
                    currentCardOfferToken: "",
                    offerTermsAndConditionsBS: !1,
                    offerTermsAndConditionsURL: "",
                    offerTermsAndConditionsTitle: "",
                    userClConsent: {
                        isLoading: !1,
                        isAgreed: !1,
                        errorMessage: ""
                    },
                    showGiftCardModal: !1,
                    goldUserStates: [],
                    shippingChargesApplied: !1,
                    openNetBankingSheet: !1,
                    showTimerScreen: !1,
                    isVpaVerificationLoading: !1,
                    isCvvBottomSheetOpen: !1,
                    isCODBottomSheetOpen: !1,
                    juspaySavedCardPaymentTriggered: !1,
                    savedCardError: {
                        isError: !1,
                        errorMessage: "",
                        cardToken: "",
                        cardBin: ""
                    },
                    expressCheckoutLoader: !1,
                    paymentOffers: []
                },
                A = {
                    isLoading: !1,
                    isError: !1,
                    errorMessage: "",
                    modularNudgeData: {
                        data: {},
                        isLoading: !1,
                        isError: !1,
                        errorMessage: ""
                    },
                    error: ""
                },
                T = {
                    primaryReasonId: "",
                    secondaryReasonId: "",
                    completeReturnReasons: [],
                    returnResponseResult: "",
                    orderDetailInvResult: "",
                    eligibilityInfo: "",
                    secondaryReasons: "",
                    selectedReturnMethod: "",
                    cartItems: "",
                    returnMethods: null,
                    storeList: {
                        isLoading: !1,
                        isError: "",
                        storeList: ""
                    },
                    userAddresses: "",
                    currentReturnItem: "",
                    shippingAddressData: null,
                    cartInfo: null,
                    cartInfoWallet: null,
                    returnEligibilityDetailsArr: [],
                    returnMethod: null
                },
                k = {
                    id: null,
                    label: null,
                    sortBy: "PRICE",
                    packagesLoading: !1,
                    packagesError: !1,
                    packageSkuLoading: !1,
                    packagesSkuError: !1,
                    steps: [],
                    prescription: !0,
                    packages: null,
                    framePrice: null,
                    clarityPackages: null,
                    packageSkuData: null,
                    htoOrderFlow: {
                        htoEyePowerConfig: [],
                        meta: {}
                    },
                    reOrderGetDataLoading: !1,
                    reOrderGetDataError: !1,
                    reOrderData: {
                        items: []
                    },
                    reOrderLoadData: !1,
                    reOrderItem: null,
                    reOrderItemDataLoading: !1,
                    reOrderItemDataError: !1,
                    reOrderPackagesDataLoading: !1,
                    reOrderPackagesDataError: !1,
                    reOrderPackageData: {
                        items: []
                    },
                    prescriptionStepperData: null,
                    prescriptionStepperLoading: !1,
                    prescriptionStepperError: !1
                },
                O = {
                    isLoading: !0,
                    isError: !1,
                    errorMessage: "",
                    payment: [],
                    deliveryOptions: [],
                    shippingAddress: [],
                    paymentDetails: {
                        order: {},
                        payment: {
                            actionInfo: {
                                action: "",
                                redirectUrl: ""
                            }
                        }
                    },
                    jusPayInitiated: void 0,
                    jusPayData: void 0,
                    jusPaymentStatusLoading: !1,
                    jusPaymentStatusData: void 0,
                    isValidVpa: "",
                    vpaPaymentLoading: !1,
                    upiTransactionStatus: "",
                    validateCodOtpInfo: {
                        isLoading: !1,
                        isError: "",
                        successData: null
                    },
                    paymentMethods: {},
                    savedCards: [],
                    disableAllExceptQr: !1,
                    qrCodeData: {
                        data: {
                            code: "",
                            amount: 0
                        },
                        qrDataLoading: !1,
                        error: {
                            isError: !1,
                            errorMsg: ""
                        }
                    },
                    goldUserStates: [],
                    shippingChargesApplied: !1
                },
                w = {
                    searchModifyPdpIsLoading: !1,
                    searchModifyPdpdata: {},
                    searchModifyPdpError: {
                        isError: !1,
                        message: ""
                    },
                    selectedChip: null,
                    hasPowerError: !1,
                    pdpPowerTypeData: null
                },
                R = {
                    isLoading: !0,
                    isError: !1,
                    errorMessage: "",
                    data: [],
                    isProductScanned: !1
                },
                B = {
                    isLoading: !0,
                    isError: !1,
                    errorMessage: "",
                    data: [],
                    groupedPrescriptions: {
                        pageNumber: 0,
                        pageSize: 10,
                        totalElements: 0,
                        totalPages: 0,
                        groups: []
                    },
                    updatePrescriptionDataAdded: !1,
                    userName: "",
                    fetchPowerData: {
                        isLoading: !1,
                        result: null,
                        error: !1,
                        errorMessage: ""
                    },
                    uploadImage: {
                        imageUrl: "",
                        error: "",
                        pdImageURL: ""
                    },
                    prescriptionFile: null,
                    updatePrescriptionDataInfo: {
                        prescriptionSavedManual: null,
                        isLoading: !1,
                        isError: !1,
                        errorMessage: ""
                    },
                    storeSlots: {
                        storePage: "1",
                        isLoading: !1,
                        isError: !1,
                        errorMessage: "",
                        data: null
                    },
                    bookSlot: {
                        isLoading: !1,
                        isError: !1,
                        data: null
                    },
                    clPrescriptionData: {
                        quantity: 0,
                        eye: "",
                        clValidateSuccessful: !1,
                        validateCLError: {
                            error: !1,
                            isLoading: !1,
                            errMessage: "",
                            clViewSimilarCount: "",
                            apiFail: !1,
                            errorData: {
                                left: null,
                                right: null
                            },
                            status: null
                        },
                        validateCartApiFail: !1,
                        validateCLBadRequest: !1,
                        warningMessage: "",
                        prescription: {},
                        subscriptionsData: {
                            isLoading: !1,
                            isError: !1,
                            data: null
                        },
                        subscriptionDiscountData: {
                            isLoading: !1,
                            isError: !1,
                            data: null
                        },
                        clSolutionsData: {
                            isLoading: !1,
                            isError: !1,
                            data: null
                        },
                        oosStateViewSimilar: {
                            isLoading: !1,
                            isError: !1,
                            product_list: [],
                            num_of_products: 0,
                            num_of_products_current_page: 0,
                            page_number: 0,
                            page_size: 0,
                            total_pages: 0
                        },
                        addOn: {
                            isLoading: !1,
                            isError: !1,
                            data: null
                        }
                    },
                    selectedPrescriptionOption: "Enter power Manually",
                    savedPrescription: {
                        isLoading: !1,
                        errorMsg: "",
                        page: 0,
                        pageSize: 10,
                        totalPages: 1,
                        savedPrescriptionData: [],
                        totalElements: 0
                    },
                    fetchCLPowerData: {
                        isLoading: !1,
                        result: null,
                        errorMessage: "",
                        pid: 0
                    },
                    similarProducts: {
                        isLoading: !1,
                        isError: !1,
                        data: null
                    },
                    prescriptionPage: "SUBMIT_PRESCRIPTION",
                    uploadPrescription: {
                        result: null,
                        timeStamp: "",
                        isLoading: !1,
                        isError: !1,
                        error: null,
                        openCamera: !1,
                        modal: {
                            open: !1,
                            heading: "",
                            subHeading: "",
                            key: ""
                        }
                    },
                    activeChip: null,
                    showOosChipViewSimilar: !1,
                    prevPrescriptionPage: "",
                    prescriptionPageStatus: !1,
                    callbackRequested: !1,
                    viewSimilarCtaHit: !1,
                    miniAddToCartCounter: 0,
                    clPowerTypeCheckForErrors: !1,
                    getPrescriptionView: null,
                    activePower: null,
                    prescriptionPageData: {
                        isLoading: !1,
                        result: null,
                        error: !1,
                        errorMessage: ""
                    },
                    deliveryEstimate: []
                };
            var x, F = ((x = {}).REVIEW = "REVIEW", x.SCANNING = "SCANNING", x.SCANNED = "SCANNED", x.ERROR = "ERROR", x.VIEW_IMAGE = "VIEW_IMAGE", x.ADD_PD = "ADD_PD", x);
            let N = {
                    screen: "REVIEW",
                    previousScreen: "SCANNED",
                    scan: {
                        isLoading: !1,
                        error: "",
                        scanId: "",
                        status: "",
                        displayCase: "",
                        powerType: "",
                        detectedPowerType: null,
                        recommendedPowerType: null,
                        productId: null,
                        overview: null,
                        description: null,
                        right: null,
                        left: null,
                        confidenceScore: null
                    }
                },
                U = {
                    isLoading: !1,
                    isPrimerActive: !0,
                    isScriptAdded: !1,
                    token: "",
                    paymentMethods: null,
                    error: {
                        isError: !1,
                        message: ""
                    },
                    status: {
                        orderId: "",
                        status: ""
                    }
                },
                _ = {
                    isLoading: !1,
                    isLoadingText: "",
                    isPaymentProcessing: !1,
                    paymentProcessingText: "",
                    clientToken: "",
                    paymentMethods: {},
                    error: {
                        isError: !1,
                        message: ""
                    },
                    currentSelectedPaymentCode: "",
                    currentSelectedPaymentCategory: "",
                    currentSelectedPaymentLabel: "",
                    paymentDetails: {
                        order: {},
                        payment: {
                            actionInfo: {
                                action: "",
                                redirectUrl: ""
                            }
                        }
                    },
                    orderPaymentError: {
                        isError: !1,
                        message: ""
                    },
                    primerPaymentStatus: {
                        isError: !1,
                        status: "",
                        errorMessage: ""
                    },
                    refetchApiCount: 0,
                    paymentType: null,
                    cartData: {
                        isLoading: !1,
                        data: null,
                        error: {
                            isError: !1,
                            message: ""
                        }
                    },
                    orderData: {
                        isLoading: !1,
                        data: null,
                        error: {
                            isError: !1,
                            message: ""
                        }
                    },
                    isPaymentCompletedForOrder: !1,
                    isUserCartEmpty: !1,
                    creditCardInputValues: {
                        name: "",
                        number: "",
                        cvv: "",
                        expiry: "",
                        consent: !0
                    },
                    creditCardErrors: {
                        name: "",
                        number: "",
                        cvv: "",
                        expiry: ""
                    },
                    ccPaymentTriggered: !1,
                    userInfo: {
                        isLoading: !1,
                        data: null,
                        error: {
                            isError: !1,
                            message: ""
                        }
                    },
                    cartItemsString: "",
                    orderItemsString: "",
                    applyGVError: {
                        isError: !1,
                        message: ""
                    },
                    manualCouponError: !1,
                    couponAppliedSuccessfully: !1,
                    removeGvConfirmationBottomsheetOpen: !1,
                    couponListBottomsheetOpen: !1,
                    primerPaymentMethodsOnAvailablePaymentMethodsLoad: [],
                    ntucLinkingBottomsheetOpen: !1,
                    ntuc: {
                        linking: {
                            linkingLoader: !1,
                            linkingError: !1,
                            linkingSuccess: !1,
                            statusCode: void 0,
                            linkingErrorMessage: ""
                        }
                    }
                },
                V = {
                    isLoading: !1,
                    isLoadingText: "",
                    clientToken: "",
                    error: {
                        isError: !1,
                        message: ""
                    },
                    primerPaymentMethodsOnAvailablePaymentMethodsLoad: "",
                    primerPaymentProcessing: !1,
                    primerPaymentProcessingText: "",
                    primerPaymentStatus: {
                        isError: !1,
                        status: "",
                        errorMessage: ""
                    },
                    showPrimerRedirectPrompt: !1,
                    creditCardInputValues: {
                        name: "",
                        number: "",
                        cvv: "",
                        expiry: "",
                        consent: !0
                    },
                    creditCardErrors: {
                        name: "",
                        number: "",
                        cvv: "",
                        expiry: ""
                    },
                    ccPaymentTriggered: !1
                },
                G = {
                    isLoading: !1,
                    error: {
                        isError: !1,
                        errorMessage: ""
                    },
                    stepNumber: 0,
                    stepId: "",
                    masterData: {},
                    updatedStepperData: [],
                    selections: {},
                    prefetchData: {},
                    questionsLoading: !1
                },
                q = {
                    placeHolderImage: "",
                    reviewFormData: {
                        productDetails: {
                            productId: 0,
                            productUrl: "",
                            title: "",
                            image: "",
                            name: "",
                            frameSize: "",
                            gradient: {
                                label: "",
                                startColor: "",
                                endColor: ""
                            }
                        },
                        reviewDetails: {
                            reviewText: "",
                            offerText: "",
                            offerTextColor: "",
                            offerIconUrl: ""
                        },
                        isReviewTitleMandatory: !1,
                        isReviewMediaMandatory: !1,
                        isReviewDescriptionMandatory: !1,
                        reviewTncUrl: "",
                        reviewPrivacyUrl: "",
                        ratingStarsDesign: {},
                        status: ""
                    },
                    imageUpload: {
                        isLoading: !1,
                        errorMessage: "",
                        imgUrls: []
                    },
                    submitReview: {
                        isLoading: !1,
                        errorMessage: "",
                        offerText: ""
                    },
                    pendingOrders: {
                        isLoading: !1,
                        errorMessage: "",
                        thanksPageData: {
                            items: [],
                            reviewedItemWidgetHeadline: "",
                            offerText: "",
                            ratingStarsDesign: {}
                        }
                    }
                },
                z = {
                    isLoading: !0,
                    isError: !1,
                    errorMessage: "",
                    data: [],
                    isDeletedSavedCardSuccess: !1
                },
                H = {
                    isLoading: !1,
                    isError: !1,
                    errorMessage: "",
                    balanceData: null,
                    orderList: [],
                    orderHistory: [],
                    smsStatus: "",
                    smsStatusCode: void 0,
                    smsResult: !1,
                    totalOrders: 0
                },
                j = {
                    isLoading: !1,
                    stores: [],
                    searchResults: [],
                    userInfo: {
                        firstName: "",
                        lastName: "",
                        email: "",
                        gender: "",
                        phone: "",
                        phoneCode: ""
                    },
                    error: {
                        isError: !1,
                        message: "",
                        status: 1
                    },
                    timeSlots: {
                        loading: !0,
                        timeSlotData: {
                            result: {},
                            error: {
                                isError: !1
                            }
                        },
                        isError: !1,
                        errorMessage: ""
                    },
                    bookSlotData: {
                        bookSlotLoading: !1,
                        bookSlotData: {
                            result: {},
                            error: {
                                isError: !1
                            }
                        },
                        bookSlotError: !1,
                        bookSlotErrorMessage: ""
                    },
                    bookAppointment: {
                        bookAppointmentLoading: !1,
                        bookAppointmentData: {
                            result: {},
                            error: {
                                isError: !1
                            }
                        },
                        bookAppointmentError: !1,
                        bookAppointmentErrorMessage: ""
                    },
                    searchValue: "",
                    isAvailable: !1,
                    selectedStore: null,
                    isStoreSelected: !1,
                    updateShippingAddress: {
                        isError: !1,
                        errorMsg: ""
                    }
                },
                W = {
                    isLoading: !1,
                    isError: !1,
                    errorMessage: "",
                    powertypeList: [],
                    prescriptionSavedManual: {}
                },
                Q = {
                    numOfProducts: 0,
                    pageNumber: 0,
                    totalPages: 0,
                    productsData: [],
                    pageSize: 0,
                    numOfProductsOnCurrentPage: 0,
                    viewSimilarDataIsLoading: !0,
                    viewSimilarDataIsError: !1,
                    viewSimilarDataErrorMessage: ""
                },
                Y = {
                    isSelectPhoto: !1,
                    selectedImageUrl: "",
                    isPhotoUploadCancel: !1,
                    noResultFound: !1
                },
                J = {
                    loading: !0,
                    balance: {
                        loading: !0,
                        total: 0,
                        currencyCode: "INR",
                        pendingBalance: 0,
                        wallets: {
                            lenskart: {
                                balance: 0,
                                code: "lenskart",
                                currencyCode: "INR",
                                name: "LK Cash",
                                pendingBalance: 0
                            },
                            lenskartplus: {
                                balance: 0,
                                code: "lenskartplus",
                                currencyCode: "INR",
                                name: "LK Cash+",
                                pendingBalance: 0
                            }
                        },
                        error: {
                            isError: !1,
                            message: ""
                        }
                    },
                    tabsData: {
                        loading: !1,
                        error: {
                            isError: !1,
                            message: ""
                        }
                    },
                    bottomSheet: {
                        loading: !1,
                        meta: {},
                        error: {
                            isError: !1,
                            message: ""
                        }
                    }
                },
                K = {
                    phoneNumber: "",
                    orderData: [],
                    currentOrder: {},
                    isLoading: !1,
                    activateWarrantyState: {
                        success: !1,
                        failure: !1
                    },
                    warrantyResponse: {
                        success: !1,
                        failure: !1
                    },
                    sharePdfLoader: !1,
                    marketPlace: {
                        products: [],
                        stores: [],
                        isLoading: !1,
                        formSubmissionLoading: !1,
                        formSuccess: !1,
                        toastErrorMsg: "",
                        phoneErrorMessage: "",
                        dateErrorMessage: ""
                    },
                    diwaliCouponCode: "",
                    diwaliCouponUrl: "",
                    isRetryLimitExhausted: !1,
                    otpSent: !1,
                    marketPlaceOtpError: {
                        status: !1,
                        error: ""
                    },
                    marketPlaceOtpIsLoading: !1
                },
                X = {
                    stepNumber: 0,
                    imageSelected: {
                        selectedImageUrl: void 0,
                        isSelectPhoto: !1,
                        imageOrientation: "",
                        isLoading: !1
                    },
                    questionNumber: 1,
                    imageSelectedError: !1,
                    nearbyStoresLoading: !1,
                    nearByStores: [],
                    requestsLoading: !1,
                    requestsError: !1,
                    requests: [],
                    questionType: {
                        questions: [],
                        isLoading: !1
                    },
                    retryWithOtherFrameLoader: !1,
                    successData: {
                        imageUrl: "",
                        date: "",
                        requestId: "",
                        imageOrientation: "",
                        couponAmount: "",
                        userMobileNumber: "",
                        imageStatus: ""
                    },
                    submitQuestion: {
                        success: !1,
                        isLoading: !1
                    },
                    submitImageUrl: {
                        success: !1,
                        isLoading: !1
                    },
                    getSuccessDataById: {
                        success: !1,
                        isLoading: !1
                    },
                    getSuccessDataByIdApiError: !1,
                    locationHomeServiceable: !1,
                    htoLoader: !1
                },
                $ = {
                    isLoading: !1,
                    optionsList: {},
                    selectedOptions: {
                        Shape: "",
                        Frame: "",
                        Size: "",
                        Tints: ""
                    },
                    selectedTabInStore: "",
                    headerBackClickFunctionalityChange: !1,
                    openBottomSheetOnBackClick: !1,
                    isError: !1,
                    tintsData: {},
                    openCartBottomsheet: !0,
                    frameProductId: void 0,
                    prescriptionData: []
                }
        }
    }
]);