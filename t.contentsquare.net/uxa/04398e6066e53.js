//15.284.4-es2019 (04398e6066e53)
(function bootGuard(projectId) {
    var _a, _b;
    if (typeof window === "undefined") return;
    var w2 = window;
    var pid = projectId != null ? projectId : (_a = w2.CS_CONF_BASE) == null ? void 0 : _a.projectId;
    var mobilePid = readMobilePid();
    var reason = "";
    if (mobilePid !== null) {
        if (mobilePid !== String(pid)) reason = "the SDK injected tag " + mobilePid
    } else if (typeof w2.CS_CONF !== "undefined") {
        var otherPid = (_b = w2.CS_CONF) == null ? void 0 : _b.projectId;
        reason = "another Contentsquare tag already runs" + (otherPid != null ? " for projectId " + otherPid : "")
    }
    if (reason) {
        w2.CSQ_TAGS = (w2.CSQ_TAGS || []).concat(pid);
        var tagName = ("Contentsquare tag " + (pid != null ? pid : "")).trim();
        throw new Error(tagName + " skipped: " + reason)
    }

    function readMobilePid() {
        var _a2, _b2, _c;
        const p2 = w2.CS_mobilePid || typeof((_a2 = w2.CSJavascriptBridge) == null ? void 0 : _a2.getMobilePid) === "function" && w2.CSJavascriptBridge.getMobilePid() || ((_c = /CS_mobilePid=([^\s;]+)/.exec(((_b2 = w2.navigator) == null ? void 0 : _b2.userAgent) || "")) == null ? void 0 : _c[1]);
        return p2 ? String(p2) : null
    }
})(55792);
var CS_CONF = {
    "projectId": 55792,
    "status": 1,
    "hostnames": ["lenskart.com"],
    "collectionEnabled": true,
    "useLambdaBuild": true,
    "useBootstrapFile": true,
    "isLegacyHJ": false,
    "useHotjarDNS": false,
    "trackerDomain": "c.az.contentsquare.net",
    "ed": "l.contentsquare.net/log/web",
    "uxaDomain": "app.contentsquare.com",
    "tagDomain": "t.contentsquare.net",
    "dynamicConfDomain": "t.contentsquare.net/settings",
    "settingsFileUri": "https://t.contentsquare.net/settings/04398e6066e53.json",
    "tagVerificationDomain": "tcvsapi.contentsquare.com",
    "tagVerificationEnabled": true,
    "useMalkaPipeline": 1,
    "malkaUrlEnabled": 0,
    "malkaEtrEnabled": 0,
    "malkaRecordingDomain": "k-us1.az.contentsquare.net",
    "malkaQuotaServiceDomain": "q-us1.az.contentsquare.net",
    "useStaticResourceManager": 1,
    "staticResourceManagerDomain": "srm.af.contentsquare.net",
    "sampleRate": 100,
    "replayRecordingRate": 100,
    "validationRate": 10,
    "lastTrackingDraw": null,
    "visitorCookieTimeout": 34164000000,
    "crossDomainTracking": 0,
    "crossDomainSingleIframeTracking": 0,
    "consentRequired": 1,
    "allowSubdomains": 1,
    "secureCookiesEnabled": 0,
    "cookielessTrackingEnabled": 0,
    "iframesTracking": 0,
    "eMerchandisingEnabled": 0,
    "accessibilityEnabled": 0,
    "textVisibilityEnabled": 0,
    "webviewsTrackingEnabled": 0,
    "eventsApiEnabled": 0,
    "collectHierarchy": 0,
    "collectSubmit": 0,
    "collectTargetText": 0,
    "startMode": 1,
    "customHashIdEnabled": 0,
    "dynamicIdRegex": null,
    "whitelistedAttributes": null,
    "urlBlacklist": null,
    "mouseMoveHeatmapEnabled": 1,
    "jsErrorsEnabled": 1,
    "jsCustomErrorsEnabled": 0,
    "customErrorsEnabled": 1,
    "apiErrorsEnabled": 1,
    "apiErrors": {
        "collectStandardHeaders": 0,
        "collectionRules": [{
            "url": "graphql",
            "statusCode": 200,
            "bodyContent": "errors\":",
            "bodyAttributePaths": [{
                "path": "errors[0].message",
                "type": "response",
                "encrypted": 0,
                "primary": 0
            }],
            "collectQueryParam": 0,
            "collectRequestBody": 0,
            "collectResponseBody": 0,
            "customHeaders": []
        }, {
            "bodyAttributePaths": [],
            "collectQueryParam": 0,
            "collectRequestBody": 0,
            "collectResponseBody": 0,
            "customHeaders": [{
                "headerName": "cf-cache-status",
                "type": "request",
                "encrypted": 0
            }, {
                "headerName": "cf-ray",
                "type": "request",
                "encrypted": 0
            }, {
                "headerName": "x-cache-enabled",
                "type": "request",
                "encrypted": 0
            }, {
                "headerName": "x-cache",
                "type": "request",
                "encrypted": 0
            }, {
                "headerName": "x-amz-cf-id",
                "type": "request",
                "encrypted": 0
            }, {
                "headerName": "x-ray",
                "type": "request",
                "encrypted": 0
            }, {
                "headerName": "upgrade",
                "type": "request",
                "encrypted": 0
            }, {
                "headerName": "X-Request-Id",
                "type": "request",
                "encrypted": 0
            }, {
                "headerName": "x-wix-request-id",
                "type": "request",
                "encrypted": 0
            }, {
                "headerName": "X-Pass-Why",
                "type": "request",
                "encrypted": 0
            }, {
                "headerName": "x-nginx-cache-status",
                "type": "request",
                "encrypted": 0
            }, {
                "headerName": "trace-id",
                "type": "request",
                "encrypted": 0
            }, {
                "headerName": "traceparent",
                "type": "request",
                "encrypted": 0
            }, {
                "headerName": "X-NewRelic-Transaction",
                "type": "request",
                "encrypted": 0
            }, {
                "headerName": "X-Datadog-Trace-ID",
                "type": "request",
                "encrypted": 0
            }]
        }]
    },
    "replayConsentRequiredForSession": 0,
    "recordingEncryptionEnabled": 0,
    "recordingEncryptionPublicKey": null,
    "recordingEncryptionPublicKeyId": 0,
    "anonymisationMethod": "replayRecordingUnmaskedUrlRegexRules",
    "anonymizeDigits": null,
    "maskMedia": false,
    "replayRecordingUnmaskedUrlRegex": null,
    "replayRecordingMaskedUrlRegex": null,
    "replayRecordingUnmaskedUrlRegexRules": [],
    "replayRecordingMaskedUrlRegexRules": [],
    "tagDeploymentMode": "CONTENTSQUARE",
    "experimental": null,
    "pathComputationRules": null,
    "performanceTimingOptions": {
        "withResource": false,
        "withNavigation": false
    },
    "migrateHeapMetadata": false,
    "experiments": {
        "list": [],
        "geo": {
            "country": "IN"
        }
    },
    "trackingCodeVerified": true,
    "embedSingleBundleInTag": false,
    "batchGroup": "stable",
    "customVersion": null
};
CS_CONF.tagHost = (function(s) {
    var h = /^[a-z][a-z0-9+.-]*:\/\/([^\/?#:]+)/i.exec(s);
    h = h ? h[1].toLowerCase() : "";
    return /(^|\.)contentsquare\.net$/.test(h) ? "contentsquare" : /(^|\.)clicktale\.net$/.test(h) ? "clicktale" : "self"
})((self.document && document.currentScript || {}).src || "");

function injectTag(stable, candidate, share) {
    const d2 = document;
    const hasParent = d2.head || d2.documentElement;
    if (typeof CS_CONF === "undefined" || !hasParent) {
        return
    }
    const logUrl = `https://${CS_CONF.ed}`;
    const pid = CS_CONF.projectId;
    const w2 = window;
    const injectedPids = w2.CS_TAG_PIDS = w2.CS_TAG_PIDS || {};
    const injected = injectedPids[String(pid)];
    if (injected) {
        if (injected !== 1) CS_CONF.rollout = injected.rollout;
        return
    }
    const n2 = navigator;
    const isBot = n2.webdriver === true || /bot[/;-]|\bbot\b|spider|crawl|slurp|headlesschrome|lighthouse|prerender|google-inspectiontool|facebookexternalhit|mediapartners/i.test(n2.userAgent || "");
    const rollout = candidate && share && !isBot ? {
        arm: Math.random() < share ? "candidate" : "stable",
        share
    } : null;
    CS_CONF.rollout = rollout;
    injectedPids[String(pid)] = {
        rollout
    };

    function log2(message2, level = "critical") {
        const page = location.origin + location.pathname;
        const msg = `${logUrl}?a=uxa&l=${level}&m=${encodeURIComponent(message2)}&pid=${pid}&p=${encodeURIComponent(page)}`;
        fetch(msg, {
            mode: "cors",
            credentials: "omit",
            keepalive: true
        }).catch(() => {
            const image = new Image;
            image.crossOrigin = "anonymous";
            image.src = msg
        })
    }
    const currentScript = document.currentScript;
    const hjHosts = ["static-integration.hotjar.com", "static.hotjar.com"];
    const scriptHost = (currentScript == null ? void 0 : currentScript.src) ? new URL(currentScript.src, location.href).hostname : "";
    const hjHost = hjHosts.find(host => host === scriptHost);
    const origin = hjHost ? `https://${hjHost}` : "https://t.contentsquare.net";
    const path2 = (rollout == null ? void 0 : rollout.arm) === "candidate" && candidate ? candidate : stable;
    const expectedSrc = new URL(`${origin}/${path2}`).href;
    const element = d2.createElement("script");
    let stopped = false;
    let errorTimer;
    const observer = new MutationObserver(records => checkAttributes(records));

    function cleanup() {
        stopped = true;
        clearTimeout(errorTimer);
        observer.disconnect();
        d2.removeEventListener("securitypolicyviolation", onCsp);
        element.onload = null;
        element.onerror = null
    }

    function report(cause) {
        log2(`Bootstrap error: ${cause}`)
    }

    function checkAttributes(records = observer.takeRecords()) {
        if (stopped) return true;
        for (const attribute of ["src", "type"]) {
            const expected = attribute === "src" ? expectedSrc : null;
            const observed = element.getAttribute(attribute);
            if (attribute === "src" && element.src !== expectedSrc || observed !== expected || records.some(record => record.attributeName === attribute && record.oldValue !== expected)) {
                cleanup();
                report(`${attribute} changed observed=${JSON.stringify(observed)}`);
                return true
            }
        }
        return false
    }

    function onCsp(event) {
        if (stopped || !event.isTrusted || event.disposition !== "enforce" || !["script-src", "script-src-elem"].includes(event.effectiveDirective) || event.blockedURI !== expectedSrc && !(event.target === element && event.blockedURI === origin)) {
            return
        }
        if (checkAttributes()) return;
        cleanup();
        report(`csp blocked directive=${event.effectiveDirective} blockedURI=${event.blockedURI}`)
    }
    d2.addEventListener("securitypolicyviolation", onCsp);
    element.onload = () => {
        if (!checkAttributes()) cleanup()
    };
    element.onerror = () => {
        if (checkAttributes() || errorTimer !== void 0) return;
        errorTimer = setTimeout(() => {
            if (checkAttributes()) return;
            cleanup();
            report("others")
        }, 0)
    };
    try {
        element.src = expectedSrc;
        element.async = true;
        element.fetchPriority = "high";
        element.crossOrigin = "anonymous";
        if (!checkAttributes()) {
            observer.observe(element, {
                attributes: true,
                attributeFilter: ["src", "type"],
                attributeOldValue: true
            })
        }(d2.head || d2.documentElement).appendChild(element);
        checkAttributes()
    } catch (error2) {
        cleanup();
        delete injectedPids[String(pid)];
        throw error2
    }
}
injectTag("releases/15.284.4/es2019/1f00004-7372a8d6.js");

// signature-3ab6f487517e873a26e0290fabd0f4a4b9c1c01cc4155c24d7a99055df5181a3