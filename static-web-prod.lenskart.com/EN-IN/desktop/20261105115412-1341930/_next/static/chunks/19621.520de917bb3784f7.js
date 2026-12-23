(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [19621, 56249], {
        3717: t => {
            "use strict";
            t.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
        },
        4193: (t, e, r) => {
            "use strict";
            Object.defineProperty(e, "__esModule", {
                value: !0
            });
            var n = r(7413),
                o = r(87342);
            r(55982), r(38654), r(99361), r(20719), r(12233), e.agoraVideoCred = async (t, e) => {
                let {
                    data: r,
                    error: a
                } = await n.apiWrapper(o.APIConstants.AGORA_VIDEO_CONNECT, t, !1, e);
                return a.isError ? {
                    data: {},
                    error: a
                } : {
                    data: r,
                    error: {
                        isError: !1,
                        message: ""
                    }
                }
            }
        },
        7818: (t, e, r) => {
            "use strict";
            r.d(e, {
                A: () => j
            });
            var n = r(14232),
                o = r(95062),
                a = r(98477),
                s = r(65364);

            function i(t, e) {
                for (let r = 0, n = t.length; r < n; r++)
                    if (e.apply(e, [t[r], r, t])) return t[r]
            }

            function l(t) {
                return "function" == typeof t || "[object Function]" === Object.prototype.toString.call(t)
            }

            function d(t) {
                return "number" == typeof t && !isNaN(t)
            }

            function p(t) {
                return parseInt(t, 10)
            }

            function u(t, e, r) {
                if (t[e]) return Error(`Invalid prop ${e} passed to ${r} - do not set this, set it on the child.`)
            }
            var c = ["Moz", "Webkit", "O", "ms"];

            function h(t, e) {
                return e ? `${e}${function(t){let e="",r=!0;for(let n=0;n<t.length;n++)r?(e+=t[n].toUpperCase(),r=!1):"-"===t[n]?r=!0:e+=t[n];return e}(t)}` : t
            }
            var g = function(t = "transform") {
                    var e, r;
                    if ("u" < typeof window) return "";
                    let n = null == (r = null == (e = window.document) ? void 0 : e.documentElement) ? void 0 : r.style;
                    if (!n || t in n) return "";
                    for (let e = 0; e < c.length; e++)
                        if (h(t, c[e]) in n) return c[e];
                    return ""
                }(),
                f = "";

            function m(t, e, r) {
                let n = t;
                do {
                    if (function(t, e) {
                            var r;
                            f || (f = null != (r = i(["matches", "webkitMatchesSelector", "mozMatchesSelector", "msMatchesSelector", "oMatchesSelector"], function(e) {
                                return l(t[e])
                            })) ? r : "");
                            let n = t[f];
                            return !!l(n) && !!n.call(t, e)
                        }(n, e)) return !0;
                    if (n === r) break;
                    n = n.parentNode
                } while (n);
                return !1
            }

            function y(t, e, r, n) {
                if (!t) return;
                let o = {
                    capture: !0,
                    ...n
                };
                t.addEventListener ? t.addEventListener(e, r, o) : t.attachEvent ? t.attachEvent("on" + e, r) : t["on" + e] = r
            }

            function b(t, e, r, n) {
                if (!t) return;
                let o = {
                    capture: !0,
                    ...n
                };
                t.removeEventListener ? t.removeEventListener(e, r, o) : t.detachEvent ? t.detachEvent("on" + e, r) : t["on" + e] = null
            }

            function D({
                x: t,
                y: e
            }, r, n) {
                let o = `translate(${t}${n},${e}${n})`;
                if (r) {
                    let t = `${"string"==typeof r.x?r.x:r.x+n}`,
                        e = `${"string"==typeof r.y?r.y:r.y+n}`;
                    o = `translate(${t}, ${e})` + o
                }
                return o
            }

            function v(t) {
                window.requestAnimationFrame ? window.requestAnimationFrame(() => {
                    w(t)
                }) : w(t)
            }

            function w(t) {
                if (t) try {
                    var e, r;
                    t.body && (e = t.body, r = "react-draggable-transparent-selection", e.classList ? e.classList.remove(r) : e.className = e.className.replace(RegExp(`(?:^|\\s)${r}(?!\\S)`, "g"), ""));
                    let n = t.selection;
                    if (n) n.empty();
                    else {
                        let e = (t.defaultView || window).getSelection();
                        e && "Caret" !== e.type && e.removeAllRanges()
                    }
                } catch {}
            }

            function S(t, e, r) {
                return [Math.round(e / t[0]) * t[0], Math.round(r / t[1]) * t[1]]
            }

            function E(t, e, r) {
                var n, o;
                let a, s = "number" == typeof e ? t.targetTouches && i(t.targetTouches, t => e === t.identifier) || t.changedTouches && i(t.changedTouches, t => e === t.identifier) : null;
                if ("number" == typeof e && !s) return null;
                let l = M(r),
                    d = r.props.offsetParent || l.offsetParent || l.ownerDocument.body;
                return n = s || t, o = r.props.scale, a = d === d.ownerDocument.body ? {
                    left: 0,
                    top: 0
                } : d.getBoundingClientRect(), {
                    x: (n.clientX + d.scrollLeft - a.left) / o,
                    y: (n.clientY + d.scrollTop - a.top) / o
                }
            }

            function O(t, e, r) {
                let n = !d(t.lastX),
                    o = M(t);
                return n ? {
                    node: o,
                    deltaX: 0,
                    deltaY: 0,
                    lastX: e,
                    lastY: r,
                    x: e,
                    y: r
                } : {
                    node: o,
                    deltaX: e - t.lastX,
                    deltaY: r - t.lastY,
                    lastX: t.lastX,
                    lastY: t.lastY,
                    x: e,
                    y: r
                }
            }

            function x(t, e) {
                let r = t.props.scale;
                return {
                    node: e.node,
                    x: t.state.x + e.deltaX / r,
                    y: t.state.y + e.deltaY / r,
                    deltaX: e.deltaX / r,
                    deltaY: e.deltaY / r,
                    lastX: t.state.x,
                    lastY: t.state.y
                }
            }

            function M(t) {
                let e = t.findDOMNode();
                if (!e) throw Error("<DraggableCore>: Unmounted during event!");
                return e
            }
            var C = void 0 !== s && s.env.DRAGGABLE_DEBUG ? console.log.bind(console) : function() {},
                T = {
                    start: "touchstart",
                    move: "touchmove",
                    stop: "touchend"
                },
                N = {
                    start: "mousedown",
                    move: "mousemove",
                    stop: "mouseup"
                },
                P = N,
                k = class extends n.Component {
                    constructor() {
                        super(...arguments), this.dragging = !1, this.lastX = 0 / 0, this.lastY = 0 / 0, this.touchIdentifier = null, this.mounted = !1, this.handleDragStart = t => {
                            if (this.props.onMouseDown(t), !this.props.allowAnyClick && ("number" == typeof t.button && 0 !== t.button || t.ctrlKey)) return !1;
                            let e = this.findDOMNode();
                            if (!e || !e.ownerDocument || !e.ownerDocument.body) throw Error("<DraggableCore> not mounted on DragStart!");
                            let {
                                ownerDocument: n
                            } = e;
                            if (this.props.disabled || !(t.target instanceof n.defaultView.Node) || this.props.handle && !m(t.target, this.props.handle, e) || this.props.cancel && m(t.target, this.props.cancel, e)) return;
                            "touchstart" !== t.type || this.props.allowMobileScroll || t.preventDefault();
                            let o = t.targetTouches && t.targetTouches[0] ? t.targetTouches[0].identifier : t.changedTouches && t.changedTouches[0] ? t.changedTouches[0].identifier : void 0;
                            this.touchIdentifier = o;
                            let a = E(t, o, this);
                            if (null == a) return;
                            let {
                                x: s,
                                y: i
                            } = a, l = O(this, s, i);
                            C("DraggableCore: handleDragStart: %j", l), C("calling", this.props.onStart), !1 !== this.props.onStart(t, l) && !1 !== this.mounted && (this.props.enableUserSelectHack && function(t, e) {
                                var n, o;
                                if (!t) return;
                                let a = t.getElementById("react-draggable-style-el");
                                if (!a) {
                                    (a = t.createElement("style")).type = "text/css", a.id = "react-draggable-style-el";
                                    let n = null != e ? e : r.nc;
                                    n && a.setAttribute("nonce", n), a.innerHTML = ".react-draggable-transparent-selection *::-moz-selection {all: inherit;}\n", a.innerHTML += ".react-draggable-transparent-selection *::selection {all: inherit;}\n", t.getElementsByTagName("head")[0].appendChild(a)
                                }
                                t.body && (n = t.body, o = "react-draggable-transparent-selection", n.classList ? n.classList.add(o) : n.className.match(RegExp(`(?:^|\\s)${o}(?!\\S)`)) || (n.className += ` ${o}`))
                            }(n, this.props.nonce), this.dragging = !0, this.lastX = s, this.lastY = i, y(n, P.move, this.handleDrag), y(n, P.stop, this.handleDragStop))
                        }, this.handleDrag = t => {
                            let e = E(t, this.touchIdentifier, this);
                            if (null == e) return;
                            let {
                                x: r,
                                y: n
                            } = e;
                            if (Array.isArray(this.props.grid)) {
                                let t = r - this.lastX,
                                    e = n - this.lastY;
                                if ([t, e] = S(this.props.grid, t, e), !t && !e) return;
                                r = this.lastX + t, n = this.lastY + e
                            }
                            let o = O(this, r, n);
                            if (C("DraggableCore: handleDrag: %j", o), !1 === this.props.onDrag(t, o) || !1 === this.mounted) {
                                try {
                                    this.handleDragStop(new MouseEvent("mouseup"))
                                } catch {
                                    let t = document.createEvent("MouseEvents");
                                    t.initMouseEvent("mouseup", !0, !0, window, 0, 0, 0, 0, 0, !1, !1, !1, !1, 0, null), this.handleDragStop(t)
                                }
                                return
                            }
                            this.lastX = r, this.lastY = n
                        }, this.handleDragStop = t => {
                            if (!this.dragging) return;
                            let e = E(t, this.touchIdentifier, this);
                            if (null == e) return;
                            let {
                                x: r,
                                y: n
                            } = e;
                            if (Array.isArray(this.props.grid)) {
                                let t = r - this.lastX || 0,
                                    e = n - this.lastY || 0;
                                [t, e] = S(this.props.grid, t, e), r = this.lastX + t, n = this.lastY + e
                            }
                            let o = O(this, r, n);
                            if (!1 === this.props.onStop(t, o) || !1 === this.mounted) return !1;
                            let a = this.findDOMNode();
                            a && this.props.enableUserSelectHack && v(a.ownerDocument), C("DraggableCore: handleDragStop: %j", o), this.dragging = !1, this.lastX = 0 / 0, this.lastY = 0 / 0, a && (C("DraggableCore: Removing handlers"), b(a.ownerDocument, P.move, this.handleDrag), b(a.ownerDocument, P.stop, this.handleDragStop))
                        }, this.onMouseDown = t => (P = N, this.handleDragStart(t)), this.onMouseUp = t => (P = N, this.handleDragStop(t)), this.onTouchStart = t => (P = T, this.handleDragStart(t)), this.onTouchEnd = t => (P = T, this.handleDragStop(t))
                    }
                    componentDidMount() {
                        this.mounted = !0;
                        let t = this.findDOMNode();
                        t && y(t, T.start, this.onTouchStart, {
                            passive: !1
                        })
                    }
                    componentWillUnmount() {
                        this.mounted = !1;
                        let t = this.findDOMNode();
                        if (t) {
                            let {
                                ownerDocument: e
                            } = t;
                            b(e, N.move, this.handleDrag), b(e, T.move, this.handleDrag), b(e, N.stop, this.handleDragStop), b(e, T.stop, this.handleDragStop), b(t, T.start, this.onTouchStart, {
                                passive: !1
                            }), this.props.enableUserSelectHack && v(e)
                        }
                    }
                    findDOMNode() {
                        var t;
                        return (null == (t = this.props) ? void 0 : t.nodeRef) ? this.props.nodeRef.current : "function" == typeof a.findDOMNode ? a.findDOMNode(this) : (C("react-draggable: ReactDOM.findDOMNode is not available in React 19+. You must provide a nodeRef prop. See: https://github.com/react-grid-layout/react-draggable#noderef"), null)
                    }
                    render() {
                        return n.cloneElement(n.Children.only(this.props.children), {
                            onMouseDown: this.onMouseDown,
                            onMouseUp: this.onMouseUp,
                            onTouchEnd: this.onTouchEnd
                        })
                    }
                };
            k.displayName = "DraggableCore", k.propTypes = {
                allowAnyClick: o.bool,
                allowMobileScroll: o.bool,
                children: o.node.isRequired,
                disabled: o.bool,
                enableUserSelectHack: o.bool,
                offsetParent: function(t, e) {
                    if (t[e] && 1 !== t[e].nodeType) throw Error("Draggable's offsetParent must be a DOM Node.")
                },
                grid: o.arrayOf(o.number),
                handle: o.string,
                cancel: o.string,
                nodeRef: o.object,
                nonce: o.string,
                onStart: o.func,
                onDrag: o.func,
                onStop: o.func,
                onMouseDown: o.func,
                scale: o.number,
                className: u,
                style: u,
                transform: u
            }, k.defaultProps = {
                allowAnyClick: !1,
                allowMobileScroll: !1,
                disabled: !1,
                enableUserSelectHack: !0,
                onStart: function() {},
                onDrag: function() {},
                onStop: function() {},
                onMouseDown: function() {},
                scale: 1
            };
            var L = class extends n.Component {
                constructor(t) {
                    super(t), this.onDragStart = (t, e) => {
                        if (C("Draggable: onDragStart: %j", e), !1 === this.props.onStart(t, x(this, e))) return !1;
                        this.setState({
                            dragging: !0,
                            dragged: !0
                        })
                    }, this.onDrag = (t, e) => {
                        if (!this.state.dragging) return !1;
                        C("Draggable: onDrag: %j", e);
                        let r = x(this, e),
                            n = {
                                x: r.x,
                                y: r.y,
                                slackX: 0,
                                slackY: 0
                            };
                        if (this.props.bounds) {
                            let {
                                x: t,
                                y: e
                            } = n;
                            n.x += this.state.slackX, n.y += this.state.slackY;
                            let [o, a] = function(t, e, r) {
                                var n;
                                if (!t.props.bounds) return [e, r];
                                let {
                                    bounds: o
                                } = t.props;
                                o = "string" == typeof o ? o : {
                                    left: (n = o).left,
                                    top: n.top,
                                    right: n.right,
                                    bottom: n.bottom
                                };
                                let a = M(t);
                                if ("string" == typeof o) {
                                    let t, e, r, n, s, i, l, d, u, {
                                            ownerDocument: c
                                        } = a,
                                        h = c.defaultView;
                                    if (!h) throw Error("Cannot resolve the owner window of the draggable node.");
                                    if (!((t = "parent" === o ? a.parentNode : a.getRootNode().querySelector(o)) instanceof h.HTMLElement)) throw Error('Bounds selector "' + o + '" could not find an element.');
                                    let g = h.getComputedStyle(a),
                                        f = h.getComputedStyle(t);
                                    o = {
                                        left: -a.offsetLeft + p(f.paddingLeft) + p(g.marginLeft),
                                        top: -a.offsetTop + p(f.paddingTop) + p(g.marginTop),
                                        right: (e = t.clientWidth, e -= p((r = t.ownerDocument.defaultView.getComputedStyle(t)).paddingLeft), (e -= p(r.paddingRight)) - (n = a.clientWidth, n += p((s = a.ownerDocument.defaultView.getComputedStyle(a)).borderLeftWidth), n += p(s.borderRightWidth)) - a.offsetLeft + p(f.paddingRight) - p(g.marginRight)),
                                        bottom: (i = t.clientHeight, i -= p((l = t.ownerDocument.defaultView.getComputedStyle(t)).paddingTop), (i -= p(l.paddingBottom)) - (d = a.clientHeight, d += p((u = a.ownerDocument.defaultView.getComputedStyle(a)).borderTopWidth), d += p(u.borderBottomWidth)) - a.offsetTop + p(f.paddingBottom) - p(g.marginBottom))
                                    }
                                }
                                return d(o.right) && (e = Math.min(e, o.right)), d(o.bottom) && (r = Math.min(r, o.bottom)), d(o.left) && (e = Math.max(e, o.left)), d(o.top) && (r = Math.max(r, o.top)), [e, r]
                            }(this, n.x, n.y);
                            n.x = o, n.y = a, n.slackX = this.state.slackX + (t - n.x), n.slackY = this.state.slackY + (e - n.y), r.x = n.x, r.y = n.y, r.deltaX = n.x - this.state.x, r.deltaY = n.y - this.state.y
                        }
                        if (!1 === this.props.onDrag(t, r)) return !1;
                        this.setState(n)
                    }, this.onDragStop = (t, e) => {
                        if (!this.state.dragging || !1 === this.props.onStop(t, x(this, e))) return !1;
                        C("Draggable: onDragStop: %j", e);
                        let r = {
                            dragging: !1,
                            slackX: 0,
                            slackY: 0
                        };
                        if (this.props.position) {
                            let {
                                x: t,
                                y: e
                            } = this.props.position;
                            r.x = t, r.y = e
                        }
                        this.setState(r)
                    }, this.state = {
                        dragging: !1,
                        dragged: !1,
                        x: t.position ? t.position.x : t.defaultPosition.x,
                        y: t.position ? t.position.y : t.defaultPosition.y,
                        prevPropsPosition: { ...t.position
                        },
                        slackX: 0,
                        slackY: 0,
                        isElementSVG: !1
                    }, t.position && !(t.onDrag || t.onStop) && console.warn("A `position` was applied to this <Draggable>, without drag handlers. This will make this component effectively undraggable. Please attach `onDrag` or `onStop` handlers so you can adjust the `position` of this element.")
                }
                static getDerivedStateFromProps({
                    position: t
                }, {
                    prevPropsPosition: e
                }) {
                    return t && (!e || t.x !== e.x || t.y !== e.y) ? (C("Draggable: getDerivedStateFromProps %j", {
                        position: t,
                        prevPropsPosition: e
                    }), {
                        x: t.x,
                        y: t.y,
                        prevPropsPosition: { ...t
                        }
                    }) : null
                }
                componentDidMount() {
                    void 0 !== window.SVGElement && this.findDOMNode() instanceof window.SVGElement && this.setState({
                        isElementSVG: !0
                    })
                }
                componentWillUnmount() {
                    this.state.dragging && this.setState({
                        dragging: !1
                    })
                }
                findDOMNode() {
                    var t;
                    return (null == (t = this.props) ? void 0 : t.nodeRef) ? this.props.nodeRef.current : "function" == typeof a.findDOMNode ? a.findDOMNode(this) : null
                }
                render() {
                    let {
                        axis: t,
                        bounds: e,
                        children: r,
                        defaultPosition: o,
                        defaultClassName: a,
                        defaultClassNameDragging: s,
                        defaultClassNameDragged: i,
                        position: l,
                        positionOffset: d,
                        scale: p,
                        ...u
                    } = this.props, c = {}, f = null, m = !l || this.state.dragging, y = l || o, b = {
                        x: ("both" === this.props.axis || "x" === this.props.axis) && m ? this.state.x : y.x,
                        y: ("both" === this.props.axis || "y" === this.props.axis) && m ? this.state.y : y.y
                    };
                    if (this.state.isElementSVG) f = D(b, d, "");
                    else {
                        let t;
                        t = D(b, d, "px"), c = {
                            [h("transform", g)]: t
                        }
                    }
                    let v = n.Children.only(r),
                        w = function() {
                            for (var t, e, r = 0, n = "", o = arguments.length; r < o; r++)(t = arguments[r]) && (e = function t(e) {
                                var r, n, o = "";
                                if ("string" == typeof e || "number" == typeof e) o += e;
                                else if ("object" == typeof e)
                                    if (Array.isArray(e)) {
                                        var a = e.length;
                                        for (r = 0; r < a; r++) e[r] && (n = t(e[r])) && (o && (o += " "), o += n)
                                    } else
                                        for (n in e) e[n] && (o && (o += " "), o += n);
                                return o
                            }(t)) && (n && (n += " "), n += e);
                            return n
                        }(v.props.className || "", a, {
                            [s]: this.state.dragging,
                            [i]: this.state.dragged
                        });
                    return n.createElement(k, { ...u,
                        onStart: this.onDragStart,
                        onDrag: this.onDrag,
                        onStop: this.onDragStop
                    }, n.cloneElement(v, {
                        className: w,
                        style: { ...v.props.style,
                            ...c
                        },
                        transform: f
                    }))
                }
            };
            L.displayName = "Draggable", L.propTypes = { ...k.propTypes,
                axis: o.oneOf(["both", "x", "y", "none"]),
                bounds: o.oneOfType([o.shape({
                    left: o.number,
                    right: o.number,
                    top: o.number,
                    bottom: o.number
                }), o.string, o.oneOf([!1])]),
                defaultClassName: o.string,
                defaultClassNameDragging: o.string,
                defaultClassNameDragged: o.string,
                defaultPosition: o.shape({
                    x: o.number,
                    y: o.number
                }),
                positionOffset: o.shape({
                    x: o.oneOfType([o.number, o.string]),
                    y: o.oneOfType([o.number, o.string])
                }),
                position: o.shape({
                    x: o.number,
                    y: o.number
                }),
                className: u,
                style: u,
                transform: u
            }, L.defaultProps = { ...k.defaultProps,
                axis: "both",
                bounds: !1,
                defaultClassName: "react-draggable",
                defaultClassNameDragging: "react-draggable-dragging",
                defaultClassNameDragged: "react-draggable-dragged",
                defaultPosition: {
                    x: 0,
                    y: 0
                },
                scale: 1
            };
            var j = L
        },
        11564: (t, e, r) => {
            "use strict";
            var n, o, a = r(12096),
                s = (n = r(14232), o = Object.create(null), n && Object.keys(n).forEach(function(t) {
                    if ("default" !== t) {
                        var e = Object.getOwnPropertyDescriptor(n, t);
                        Object.defineProperty(o, t, e.get ? e : {
                            enumerable: !0,
                            get: function() {
                                return n[t]
                            }
                        })
                    }
                }), o.default = n, Object.freeze(o));
            t.exports = t => {
                var {
                    title: e,
                    titleId: r
                } = t, n = a.__rest(t, ["title", "titleId"]);
                return s.createElement("svg", Object.assign({
                    width: "1em",
                    height: "1em",
                    viewBox: "0 0 19 19",
                    fill: "none",
                    xmlns: "http://www.w3.org/2000/svg",
                    "aria-labelledby": r
                }, n), e ? s.createElement("title", {
                    id: r
                }, e) : null, s.createElement("path", {
                    d: "M1.06393 18.5925L9.19661 10.4788L17.3267 18.5925L18.334 17.5875L10.2013 9.4739L18.334 1.36284L17.3267 0.35791L9.19661 8.47153L1.06393 0.35791L0.0566406 1.36284L8.18932 9.4739L0.0566406 17.5875L1.06393 18.5925Z",
                    fill: "currentColor"
                }))
            }
        },
        12096: (t, e) => {
            "use strict";
            "function" == typeof SuppressedError && SuppressedError, e.__rest = function(t, e) {
                var r = {};
                for (var n in t) Object.prototype.hasOwnProperty.call(t, n) && 0 > e.indexOf(n) && (r[n] = t[n]);
                if (null != t && "function" == typeof Object.getOwnPropertySymbols) {
                    var o = 0;
                    for (n = Object.getOwnPropertySymbols(t); o < n.length; o++) 0 > e.indexOf(n[o]) && Object.prototype.propertyIsEnumerable.call(t, n[o]) && (r[n[o]] = t[n[o]])
                }
                return r
            }
        },
        57060: (t, e, r) => {
            "use strict";
            Object.defineProperty(e, "__esModule", {
                value: !0
            });
            var n = r(7413),
                o = r(87342);
            r(55982), r(38654), r(99361), r(20719), r(12233), e.agoraChatCred = async (t, e) => {
                let {
                    data: r,
                    error: a
                } = await n.apiWrapper(o.APIConstants.AGORA_CHAT_CONNECT, t, !1, e);
                return a.isError ? {
                    data: {},
                    error: a
                } : {
                    data: r,
                    error: {
                        isError: !1,
                        message: ""
                    }
                }
            }
        },
        79706: (t, e, r) => {
            "use strict";
            var n = r(3717);

            function o() {}

            function a() {}
            a.resetWarningCache = o, t.exports = function() {
                function t(t, e, r, o, a, s) {
                    if (s !== n) {
                        var i = Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
                        throw i.name = "Invariant Violation", i
                    }
                }

                function e() {
                    return t
                }
                t.isRequired = t;
                var r = {
                    array: t,
                    bigint: t,
                    bool: t,
                    func: t,
                    number: t,
                    object: t,
                    string: t,
                    symbol: t,
                    any: t,
                    arrayOf: e,
                    element: t,
                    elementType: t,
                    instanceOf: e,
                    node: t,
                    objectOf: e,
                    oneOf: e,
                    oneOfType: e,
                    shape: e,
                    exact: e,
                    checkPropTypes: a,
                    resetWarningCache: o
                };
                return r.PropTypes = r, r
            }
        },
        95062: (t, e, r) => {
            t.exports = r(79706)()
        },
        96940: (t, e, r) => {
            "use strict";
            var n, o, a = r(12096),
                s = (n = r(14232), o = Object.create(null), n && Object.keys(n).forEach(function(t) {
                    if ("default" !== t) {
                        var e = Object.getOwnPropertyDescriptor(n, t);
                        Object.defineProperty(o, t, e.get ? e : {
                            enumerable: !0,
                            get: function() {
                                return n[t]
                            }
                        })
                    }
                }), o.default = n, Object.freeze(o));
            t.exports = t => {
                var {
                    title: e,
                    titleId: r
                } = t, n = a.__rest(t, ["title", "titleId"]);
                return s.createElement("svg", Object.assign({
                    xmlns: "http://www.w3.org/2000/svg",
                    width: "1em",
                    height: "1em",
                    viewBox: "0 0 24 24",
                    "aria-labelledby": r
                }, n), e ? s.createElement("title", {
                    id: r
                }, e) : null, s.createElement("path", {
                    d: "M12 .587l3.668 7.568 8.332 1.151-6.064 5.828 1.48 8.279-7.416-3.967-7.417 3.967 1.481-8.279-6.064-5.828 8.332-1.151z"
                }))
            }
        }
    }
]);