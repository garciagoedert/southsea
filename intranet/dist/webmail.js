import { auth as en, db as Te } from "../firebase-config.js";
import { loadComponents as Xo } from "../common-ui.js";
import { onAuthStateChanged as Ko } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
import { getDocs as xt, collection as $e, query as vt, where as Nn, orderBy as Zn, addDoc as Zo, onSnapshot as Qo, updateDoc as Qn, doc as Jn, deleteDoc as Jo } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";
/*! @license DOMPurify 3.5.2 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.5.2/LICENSE */
function In(n, t) {
  (t == null || t > n.length) && (t = n.length);
  for (var r = 0, i = Array(t); r < t; r++) i[r] = n[r];
  return i;
}
function er(n, t) {
  var r = n == null ? null : typeof Symbol < "u" && n[Symbol.iterator] || n["@@iterator"];
  if (Array.isArray(n) && (r == null || r === (typeof Symbol < "u" && [][Symbol.iterator]) || r === []["@@iterator"])) return n;
  if (r != null) {
    var i, u, m, v, x = [], C = !0, b = !1;
    try {
      if (m = (r = r.call(n)).next, t !== 0) for (; !(C = (i = m.call(r)).done) && (x.push(i.value), x.length !== t); C = !0) ;
    } catch (S) {
      b = !0, u = S;
    } finally {
      try {
        if (!C && (v = r.return) != null && (v = v.call(r), Object(v) !== v)) return;
      } finally {
        if (b) throw u;
      }
    }
    return x;
  }
}
function tr() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */
function nr(n, t) {
  return er(n, t) || or(n, t) || tr();
}
function or(n, t) {
  if (n) {
    if (typeof n == "string") return In(n, t);
    var r = {}.toString.call(n).slice(8, -1);
    return r === "Object" && n.constructor && (r = n.constructor.name), r === "Map" || r === "Set" ? Array.from(n) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? In(n, t) : void 0;
  }
}
const rr = Object.entries, ar = Object.keys, ir = Object.setPrototypeOf, eo = Object.getPrototypeOf, to = Object.getOwnPropertyDescriptor, $ = Object.freeze, N = Object.seal, Me = Object.create, no = Reflect.apply, sr = Reflect.construct, L = {
  element: 1,
  text: 3,
  processingInstruction: 7,
  comment: 8,
  document: 9,
  documentFragment: 11
}, H = R(Array.prototype.forEach), lr = R(Array.prototype.lastIndexOf), Pn = R(Array.prototype.pop), Oe = R(Array.prototype.push), tn = R(Array.prototype.slice), cr = R(Array.prototype.splice), Be = Array.isArray, At = rn(Set), _t = R(Set.prototype.add), He = R(Set.prototype.has), ur = R(Set.prototype.delete), dr = rn(Map), zn = R(Map.prototype.get), Un = R(Map.prototype.set), J = R(String.prototype.toLowerCase), qt = R(String.prototype.toString), fr = R(String.prototype.match), Fe = R(String.prototype.replace), G = R(String.prototype.indexOf), mr = R(String.prototype.trim), pr = R(Number.prototype.toString), hr = R(Boolean.prototype.toString), Fn = typeof BigInt > "u" ? null : R(BigInt.prototype.toString), Hn = typeof Symbol > "u" ? null : R(Symbol.prototype.toString), W = R(Object.prototype.hasOwnProperty), Qe = R(Object.prototype.toString), gr = RegExp.prototype.test, z = function(t, r) {
  return t instanceof RegExp && (t.lastIndex = 0), no(gr, t, [r]);
}, le = rn(TypeError);
function R(n) {
  return function(t) {
    for (var r = arguments.length, i = new Array(r > 1 ? r - 1 : 0), u = 1; u < r; u++) i[u - 1] = arguments[u];
    return no(n, t, i);
  };
}
function rn(n) {
  return function() {
    for (var t = arguments.length, r = new Array(t), i = 0; i < t; i++) r[i] = arguments[i];
    return sr(n, r);
  };
}
function A(n, t) {
  let r = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : J;
  if (ir(n, null), !Be(t)) return n;
  let i = t.length;
  for (; i--; ) {
    const u = t[i];
    n[typeof u == "string" ? r(u) : u] = !0;
  }
  return n;
}
function br(n) {
  const t = [];
  for (let r = 0; r < n.length; r++) t[r] = W(n, r) ? n[r] : null;
  return t;
}
function wt(n) {
  const t = Me(null);
  for (const i of rr(n)) {
    var r = nr(i, 2);
    const u = r[0], m = r[1];
    Be(m) ? t[u] = br(m) : m && typeof m == "object" && m.constructor === Object ? t[u] = wt(m) : t[u] = m;
  }
  return t;
}
function Je(n) {
  const t = Me(null), r = ar(n);
  let i = r.length;
  for (; i--; ) t[r[i]] = n[r[i]];
  return t;
}
function yr(n) {
  switch (typeof n) {
    case "string":
      return n;
    case "number":
      return pr(n);
    case "boolean":
      return hr(n);
    case "bigint":
      return Fn ? Fn(n) : "0";
    case "symbol":
      return Hn ? Hn(n) : "Symbol()";
    case "undefined":
      return Qe(n);
    case "function":
    case "object": {
      if (n === null) return Qe(n);
      const t = n, r = ee(t, "toString");
      if (typeof r == "function") {
        const i = r(t);
        return typeof i == "string" ? i : Qe(i);
      }
      return Qe(n);
    }
    default:
      return Qe(n);
  }
}
function ee(n, t) {
  for (; n !== null; ) {
    const i = to(n, t);
    if (i) {
      if (i.get) return R(i.get);
      if (typeof i.value == "function") return R(i.value);
    }
    n = eo(n);
  }
  function r() {
    return null;
  }
  return r;
}
function Tr(n, t) {
  for (; n !== null; ) {
    const r = to(n, t);
    if (r) return r.get ? R(r.get) : null;
    n = eo(n);
  }
  return null;
}
function Er(n) {
  if (!n) return !1;
  try {
    return z(n, ""), !0;
  } catch {
    return !1;
  }
}
const $n = $([
  "a",
  "abbr",
  "acronym",
  "address",
  "area",
  "article",
  "aside",
  "audio",
  "b",
  "bdi",
  "bdo",
  "big",
  "blink",
  "blockquote",
  "body",
  "br",
  "button",
  "canvas",
  "caption",
  "center",
  "cite",
  "code",
  "col",
  "colgroup",
  "content",
  "data",
  "datalist",
  "dd",
  "decorator",
  "del",
  "details",
  "dfn",
  "dialog",
  "dir",
  "div",
  "dl",
  "dt",
  "element",
  "em",
  "fieldset",
  "figcaption",
  "figure",
  "font",
  "footer",
  "form",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "head",
  "header",
  "hgroup",
  "hr",
  "html",
  "i",
  "img",
  "input",
  "ins",
  "kbd",
  "label",
  "legend",
  "li",
  "main",
  "map",
  "mark",
  "marquee",
  "menu",
  "menuitem",
  "meter",
  "nav",
  "nobr",
  "ol",
  "optgroup",
  "option",
  "output",
  "p",
  "picture",
  "pre",
  "progress",
  "q",
  "rp",
  "rt",
  "ruby",
  "s",
  "samp",
  "search",
  "section",
  "select",
  "shadow",
  "slot",
  "small",
  "source",
  "spacer",
  "span",
  "strike",
  "strong",
  "style",
  "sub",
  "summary",
  "sup",
  "table",
  "tbody",
  "td",
  "template",
  "textarea",
  "tfoot",
  "th",
  "thead",
  "time",
  "tr",
  "track",
  "tt",
  "u",
  "ul",
  "var",
  "video",
  "wbr"
]), Vt = $([
  "svg",
  "a",
  "altglyph",
  "altglyphdef",
  "altglyphitem",
  "animatecolor",
  "animatemotion",
  "animatetransform",
  "circle",
  "clippath",
  "defs",
  "desc",
  "ellipse",
  "filter",
  "font",
  "g",
  "glyph",
  "glyphref",
  "hkern",
  "image",
  "line",
  "lineargradient",
  "marker",
  "mask",
  "metadata",
  "mpath",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "radialgradient",
  "rect",
  "stop",
  "style",
  "switch",
  "symbol",
  "text",
  "textpath",
  "title",
  "tref",
  "tspan",
  "view",
  "vkern"
]), Xt = $([
  "feBlend",
  "feColorMatrix",
  "feComponentTransfer",
  "feComposite",
  "feConvolveMatrix",
  "feDiffuseLighting",
  "feDisplacementMap",
  "feDistantLight",
  "feDropShadow",
  "feFlood",
  "feFuncA",
  "feFuncB",
  "feFuncG",
  "feFuncR",
  "feGaussianBlur",
  "feImage",
  "feMerge",
  "feMergeNode",
  "feMorphology",
  "feOffset",
  "fePointLight",
  "feSpecularLighting",
  "feSpotLight",
  "feTile",
  "feTurbulence"
]), xr = $([
  "animate",
  "color-profile",
  "cursor",
  "discard",
  "font-face",
  "font-face-format",
  "font-face-name",
  "font-face-src",
  "font-face-uri",
  "foreignobject",
  "hatch",
  "hatchpath",
  "mesh",
  "meshgradient",
  "meshpatch",
  "meshrow",
  "missing-glyph",
  "script",
  "set",
  "solidcolor",
  "unknown",
  "use"
]), Kt = $([
  "math",
  "menclose",
  "merror",
  "mfenced",
  "mfrac",
  "mglyph",
  "mi",
  "mlabeledtr",
  "mmultiscripts",
  "mn",
  "mo",
  "mover",
  "mpadded",
  "mphantom",
  "mroot",
  "mrow",
  "ms",
  "mspace",
  "msqrt",
  "mstyle",
  "msub",
  "msup",
  "msubsup",
  "mtable",
  "mtd",
  "mtext",
  "mtr",
  "munder",
  "munderover",
  "mprescripts"
]), Ar = $([
  "maction",
  "maligngroup",
  "malignmark",
  "mlongdiv",
  "mscarries",
  "mscarry",
  "msgroup",
  "mstack",
  "msline",
  "msrow",
  "semantics",
  "annotation",
  "annotation-xml",
  "none"
]), Bn = $(["#text"]), jn = $([
  "accept",
  "action",
  "align",
  "alt",
  "autocapitalize",
  "autocomplete",
  "autopictureinpicture",
  "autoplay",
  "background",
  "bgcolor",
  "border",
  "capture",
  "cellpadding",
  "cellspacing",
  "checked",
  "cite",
  "class",
  "clear",
  "color",
  "cols",
  "colspan",
  "command",
  "commandfor",
  "controls",
  "controlslist",
  "coords",
  "crossorigin",
  "datetime",
  "decoding",
  "default",
  "dir",
  "disabled",
  "disablepictureinpicture",
  "disableremoteplayback",
  "download",
  "draggable",
  "enctype",
  "enterkeyhint",
  "exportparts",
  "face",
  "for",
  "headers",
  "height",
  "hidden",
  "high",
  "href",
  "hreflang",
  "id",
  "inert",
  "inputmode",
  "integrity",
  "ismap",
  "kind",
  "label",
  "lang",
  "list",
  "loading",
  "loop",
  "low",
  "max",
  "maxlength",
  "media",
  "method",
  "min",
  "minlength",
  "multiple",
  "muted",
  "name",
  "nonce",
  "noshade",
  "novalidate",
  "nowrap",
  "open",
  "optimum",
  "part",
  "pattern",
  "placeholder",
  "playsinline",
  "popover",
  "popovertarget",
  "popovertargetaction",
  "poster",
  "preload",
  "pubdate",
  "radiogroup",
  "readonly",
  "rel",
  "required",
  "rev",
  "reversed",
  "role",
  "rows",
  "rowspan",
  "spellcheck",
  "scope",
  "selected",
  "shape",
  "size",
  "sizes",
  "slot",
  "span",
  "srclang",
  "start",
  "src",
  "srcset",
  "step",
  "style",
  "summary",
  "tabindex",
  "title",
  "translate",
  "type",
  "usemap",
  "valign",
  "value",
  "width",
  "wrap",
  "xmlns"
]), Zt = $([
  "accent-height",
  "accumulate",
  "additive",
  "alignment-baseline",
  "amplitude",
  "ascent",
  "attributename",
  "attributetype",
  "azimuth",
  "basefrequency",
  "baseline-shift",
  "begin",
  "bias",
  "by",
  "class",
  "clip",
  "clippathunits",
  "clip-path",
  "clip-rule",
  "color",
  "color-interpolation",
  "color-interpolation-filters",
  "color-profile",
  "color-rendering",
  "cx",
  "cy",
  "d",
  "dx",
  "dy",
  "diffuseconstant",
  "direction",
  "display",
  "divisor",
  "dominant-baseline",
  "dur",
  "edgemode",
  "elevation",
  "end",
  "exponent",
  "fill",
  "fill-opacity",
  "fill-rule",
  "filter",
  "filterunits",
  "flood-color",
  "flood-opacity",
  "font-family",
  "font-size",
  "font-size-adjust",
  "font-stretch",
  "font-style",
  "font-variant",
  "font-weight",
  "fx",
  "fy",
  "g1",
  "g2",
  "glyph-name",
  "glyphref",
  "gradientunits",
  "gradienttransform",
  "height",
  "href",
  "id",
  "image-rendering",
  "in",
  "in2",
  "intercept",
  "k",
  "k1",
  "k2",
  "k3",
  "k4",
  "kerning",
  "keypoints",
  "keysplines",
  "keytimes",
  "lang",
  "lengthadjust",
  "letter-spacing",
  "kernelmatrix",
  "kernelunitlength",
  "lighting-color",
  "local",
  "marker-end",
  "marker-mid",
  "marker-start",
  "markerheight",
  "markerunits",
  "markerwidth",
  "maskcontentunits",
  "maskunits",
  "max",
  "mask",
  "mask-type",
  "media",
  "method",
  "mode",
  "min",
  "name",
  "numoctaves",
  "offset",
  "operator",
  "opacity",
  "order",
  "orient",
  "orientation",
  "origin",
  "overflow",
  "paint-order",
  "path",
  "pathlength",
  "patterncontentunits",
  "patterntransform",
  "patternunits",
  "pointer-events",
  "points",
  "preservealpha",
  "preserveaspectratio",
  "primitiveunits",
  "r",
  "rx",
  "ry",
  "radius",
  "refx",
  "refy",
  "repeatcount",
  "repeatdur",
  "restart",
  "result",
  "rotate",
  "scale",
  "seed",
  "shape-rendering",
  "slope",
  "specularconstant",
  "specularexponent",
  "spreadmethod",
  "startoffset",
  "stddeviation",
  "stitchtiles",
  "stop-color",
  "stop-opacity",
  "stroke-dasharray",
  "stroke-dashoffset",
  "stroke-linecap",
  "stroke-linejoin",
  "stroke-miterlimit",
  "stroke-opacity",
  "stroke",
  "stroke-width",
  "style",
  "surfacescale",
  "systemlanguage",
  "tabindex",
  "tablevalues",
  "targetx",
  "targety",
  "transform",
  "transform-origin",
  "text-anchor",
  "text-decoration",
  "text-orientation",
  "text-rendering",
  "textlength",
  "type",
  "u1",
  "u2",
  "unicode",
  "values",
  "vector-effect",
  "viewbox",
  "visibility",
  "version",
  "vert-adv-y",
  "vert-origin-x",
  "vert-origin-y",
  "width",
  "word-spacing",
  "wrap",
  "writing-mode",
  "xchannelselector",
  "ychannelselector",
  "x",
  "x1",
  "x2",
  "xmlns",
  "y",
  "y1",
  "y2",
  "z",
  "zoomandpan"
]), Gn = $([
  "accent",
  "accentunder",
  "align",
  "bevelled",
  "close",
  "columnalign",
  "columnlines",
  "columnspacing",
  "columnspan",
  "denomalign",
  "depth",
  "dir",
  "display",
  "displaystyle",
  "encoding",
  "fence",
  "frame",
  "height",
  "href",
  "id",
  "largeop",
  "length",
  "linethickness",
  "lquote",
  "lspace",
  "mathbackground",
  "mathcolor",
  "mathsize",
  "mathvariant",
  "maxsize",
  "minsize",
  "movablelimits",
  "notation",
  "numalign",
  "open",
  "rowalign",
  "rowlines",
  "rowspacing",
  "rowspan",
  "rspace",
  "rquote",
  "scriptlevel",
  "scriptminsize",
  "scriptsizemultiplier",
  "selection",
  "separator",
  "separators",
  "stretchy",
  "subscriptshift",
  "supscriptshift",
  "symmetric",
  "voffset",
  "width",
  "xmlns"
]), Et = $([
  "xlink:href",
  "xml:id",
  "xlink:title",
  "xml:space",
  "xmlns:xlink"
]), _r = N(/{{[\w\W]*|^[\w\W]*}}/g), vr = N(/<%[\w\W]*|^[\w\W]*%>/g), wr = N(/\${[\w\W]*/g), Wn = N(/{{|}}|\${|<%|%>/), Sr = N(/[{}%$<]+$/g), Lr = N(/[^\t\n\f\r ]/), Yn = N(/\u0000/g), Rr = N(/^data-[\-\w.\u00B7-\uFFFF]+$/), Mr = N(/^aria-[\-\w]+$/), qn = N(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i), Or = N(/^(?:\w+script|data):/i), Dr = N(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g), Cr = N(/^html$/i), kr = N(/^[a-z][.\w]*(-[.\w]+)+$/i), Qt = N(/<[/\w!]/g), Nr = N(/<[/\w]/g), Ir = N(/<[/\w]|^-?>|--!?>|<!-$/g), Pr = N(/<\/no(script|embed|frames)/i), Vn = N(/\/>/i), zr = N(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i), Ur = N(/^[\r\n\t ]+/);
function Fr(n) {
  const t = n.getAttributes, r = n.getChildNodes, i = n.getParentNode, u = n.getShadowRoot, m = n.removeChild, v = n.MutationObserver, x = n.readNodeType, C = n.readNodeName, b = n.isDocumentFragment, S = n.stripAttributeNode, F = n.isPatchLinkageAttribute, X = n.transformCase, Rt = n.isAllowedAttribute, Mt = n.isSafeForXml, tt = n.getRemoved, de = n.createNodeIterator, te = n.sanitizeNode, We = n.runShadowNodeHooks;
  let K = null, Z = null;
  const re = function() {
    return {
      visitedNodes: K,
      returnCounts: Z
    };
  }, nt = function() {
    K = At(), Z = dr();
  }, ne = function(p) {
    K = p.visitedNodes, Z = p.returnCounts;
  }, q = function(p, h) {
    let _ = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !1;
    const E = [p];
    for (; E.length > 0; ) {
      const B = E.pop();
      if (h(B) === !1) continue;
      if (_ && x(B) === L.element) {
        const ae = u(B);
        b(ae) && E.push(ae);
      }
      const I = r(B);
      if (I) for (let ae = I.length - 1; ae >= 0; --ae) E.push(I[ae]);
    }
  }, Ee = function(p, h) {
    const _ = t(p);
    if (_)
      for (let E = _.length - 1; E >= 0; --E) {
        const B = _[E], I = B && B.name;
        typeof I == "string" && !(h && Rt(I)) && S(p, B, I);
      }
  }, xe = function(p) {
    q(p, (h) => {
      x(h) === L.element && Ee(h, !0);
    });
  }, ot = function(p) {
    xe(p);
    const h = r(p);
    h && H(tn(h), (_) => {
      try {
        m(p, _);
      } catch {
      }
    }), x(p) === L.element && Ee(p, !1);
  }, fe = function(p) {
    const h = [];
    return q(p, (_) => {
      h.push(_);
    }, !0), h;
  }, Ot = function(p) {
    let h = null;
    return v && H(p, (_) => {
      x(_) === L.element && X(C(_)) === "selectedcontent" && (h = h || new v(() => {
      }), h.observe(_, { childList: !0 }));
    }), h;
  }, V = function(p) {
    H(p.takeRecords(), (h) => {
      H(h.addedNodes, xe), H(h.removedNodes, xe);
    }), p.disconnect();
  }, me = function(p, h) {
    const _ = At();
    H(fe(p), (E) => {
      x(E) === L.element && _t(_, E);
    }), H(h, (E) => {
      x(E) === L.element && !He(_, E) && Ee(E, !0);
    });
  }, De = function(p, h) {
    let _ = !1;
    return H(tt(), (E) => {
      E.element && (_ = _ || E.element === p, xe(E.element));
    }), me(p, h), _;
  }, rt = function(p, h) {
    ot(p), De(p, h);
  }, Ce = 8, at = "the tree kept changing during in-place sanitization; refusing to return it", it = function(p) {
    if (!K) return;
    _t(K, p);
    const h = zn(Z, p);
    if (h !== void 0) {
      if (h >= Ce) throw le(at);
      Un(Z, p, h + 1);
    }
  }, Ae = function(p) {
    K && (ur(K, p), zn(Z, p) === void 0 && Un(Z, p, 0));
  }, Dt = function(p, h, _, E) {
    const B = de(p);
    let I;
    for (; I = B.nextNode(); )
      !He(E, I) || He(K, I) || (h && We(I), te(I, _));
  };
  return {
    saveTracking: re,
    startTracking: nt,
    restoreTracking: ne,
    markVisited: it,
    unmarkVisited: Ae,
    neutralizeSubtree: xe,
    neutralizePatchLinkage: function(p) {
      Mt() && q(p, (h) => {
        const _ = x(h);
        if (_ === L.processingInstruction || _ === L.comment && z(Nr, h.data)) {
          const E = h === p ? null : i(h);
          return E && (Oe(tt(), { element: h }), m(E, h)), !1;
        }
        if (_ === L.element) {
          const E = h, B = X(C(h));
          try {
            E.hasAttribute && E.hasAttribute("patchsrc") && E.removeAttribute("patchsrc"), E.hasAttribute && E.hasAttribute("for") && F("for", B) && E.removeAttribute("for");
          } catch {
          }
        }
        return !0;
      });
    },
    collectLiveNodes: fe,
    observeMirrorTargets: Ot,
    neutralizeMirrorCopies: V,
    sanitizeUnvisitedNodes: function(p, h) {
      const _ = K;
      let E = null;
      const B = () => (E || (E = At(), H(h, (I) => {
        _t(E, I);
      })), E);
      for (let I = 0; ; I++) {
        const ae = fe(p), O = [p];
        let Ye = !1;
        if (H(ae, (pe) => {
          x(pe) === L.documentFragment ? Oe(O, pe) : !Ye && !He(_, pe) && (Ye = He(B(), pe));
        }), !Ye) return;
        if (I >= Ce) throw le(at);
        H(O, (pe, Ct) => {
          Dt(pe, Ct > 0, p, B());
        });
      }
    },
    neutralizeDiscarded: De,
    failClosed: rt
  };
}
const Hr = $(A({}, [
  "style",
  "script",
  "xmp",
  "iframe",
  "noembed",
  "noframes",
  "plaintext",
  "noscript"
])), $r = $(A({}, ["textarea", "title"])), Br = $(A({}, [
  "area",
  "base",
  "basefont",
  "bgsound",
  "br",
  "col",
  "embed",
  "frame",
  "hr",
  "img",
  "input",
  "keygen",
  "link",
  "meta",
  "param",
  "source",
  "track",
  "wbr"
])), jr = function() {
  return typeof window > "u" ? null : window;
}, Gr = function(t, r) {
  if (typeof t != "object" || typeof t.createPolicy != "function") return null;
  let i = null;
  const u = "data-tt-policy-suffix";
  r && r.hasAttribute(u) && (i = r.getAttribute(u));
  const m = "dompurify" + (i ? "#" + i : "");
  try {
    return t.createPolicy(m, {
      createHTML(v) {
        return v;
      },
      createScriptURL(v) {
        return v;
      }
    });
  } catch {
    return console.warn("TrustedTypes policy " + m + " could not be created."), null;
  }
}, Xn = function() {
  return {
    afterSanitizeAttributes: [],
    afterSanitizeElements: [],
    afterSanitizeShadowDOM: [],
    beforeSanitizeAttributes: [],
    beforeSanitizeElements: [],
    beforeSanitizeShadowDOM: [],
    uponSanitizeAttribute: [],
    uponSanitizeElement: [],
    uponSanitizeShadowNode: []
  };
}, ye = function(t, r, i, u) {
  return W(t, r) && Be(t[r]) ? A(u.base ? Je(u.base) : {}, t[r], u.transform) : i;
}, Jt = function(t, r, i) {
  const u = W(t, r) ? t[r] : void 0;
  return u && typeof u == "object" ? wt(u) : i;
};
function oo() {
  let n = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : jr();
  const t = (c) => oo(c);
  if (t.version = "3.5.2", t.removed = [], !n || !n.document || n.document.nodeType !== L.document || !n.Element)
    return t.isSupported = !1, t;
  let r = n.document;
  const i = r, u = n.HTMLTemplateElement, m = n.Node, v = n.Element, x = n.NodeFilter, C = n.DOMParser, b = n.MutationObserver, S = n.trustedTypes, F = v.prototype, X = ee(F, "removeChild"), Rt = ee(F, "removeAttributeNode"), Mt = ee(F, "nextSibling"), tt = ee(F, "closest"), de = ee(F, "childNodes"), te = ee(F, "parentNode"), We = ee(F, "shadowRoot"), K = ee(F, "attributes"), Z = m && m.prototype ? ee(m.prototype, "nodeType") : null, re = m && m.prototype ? ee(m.prototype, "nodeName") : null, nt = m && m.prototype ? ee(m.prototype, "ownerDocument") : null, ne = function(e) {
    return Z ? Z(e) : e.nodeType;
  }, q = function(e) {
    return re ? re(e) : e.nodeName;
  }, Ee = i.currentScript, xe = Ee && re && J(re(Ee)) === "script" ? Ee : null, ot = Tr(F, "namespaceURI"), fe = function(e) {
    return ot ? ot(e) : e.namespaceURI;
  }, Ot = function(e) {
    return ne(e) === L.element ? K(e) : null;
  };
  if (typeof u == "function") {
    const c = r.createElement("template");
    c.content && c.content.ownerDocument && (r = c.content.ownerDocument);
  }
  let V, me = "", De, rt = !1, Ce = 0;
  const at = function() {
    if (Ce > 0) throw le('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.');
  }, it = function(e, o) {
    at(), Ce++;
    try {
      return V[e](o);
    } finally {
      Ce--;
    }
  }, Ae = function(e) {
    return it("createHTML", e);
  }, Dt = function(e) {
    return it("createScriptURL", e);
  }, U = function(e) {
    return V && Ut ? Ae(e) : e;
  }, p = function() {
    return rt || (De = Gr(S, xe), rt = !0), De;
  }, h = r, _ = h.implementation, E = h.createNodeIterator, B = h.createDocumentFragment, I = h.getElementsByTagName, ae = i.importNode;
  let O = Xn();
  t.isSupported = !!_ && typeof _.createDocument == "function";
  const Ye = _r, pe = vr, Ct = wr, po = Rr, ho = Mr, go = Or, bo = Dr, yo = kr;
  let ln = qn, M = null;
  const kt = A({}, [
    ...$n,
    ...Vt,
    ...Xt,
    ...Kt,
    ...Bn
  ]);
  let D = null;
  const Nt = A({}, [
    ...jn,
    ...Zt,
    ...Gn,
    ...Et
  ]);
  let ie = null, qe = null, cn = null, Ve = null, st = null, un = !0, It = !0, dn = !1, Pt = !0, ce = !1, _e = !0, ve = !1, lt = !1, ct = null, ut = null, zt = !1, ke = !1, dt = !1, Ut = !1, fn = !0, mn = !1;
  const pn = "user-content-";
  let Ft = !0, Ht = !1, we = null, Ne = !1, Se = null;
  const hn = A({}, [
    "annotation-xml",
    "audio",
    "colgroup",
    "desc",
    "foreignobject",
    "head",
    "iframe",
    "math",
    "mi",
    "mn",
    "mo",
    "ms",
    "mtext",
    "noembed",
    "noframes",
    "noscript",
    "plaintext",
    "script",
    "selectedcontent",
    "style",
    "svg",
    "template",
    "thead",
    "title",
    "video",
    "xmp"
  ]);
  let gn = null;
  const bn = A({}, [
    "audio",
    "video",
    "img",
    "source",
    "image",
    "track"
  ]);
  let yn = null;
  const Tn = A({}, [
    "alt",
    "class",
    "for",
    "id",
    "label",
    "name",
    "pattern",
    "placeholder",
    "role",
    "summary",
    "title",
    "value",
    "style",
    "xmlns"
  ]), ft = "http://www.w3.org/1998/Math/MathML", mt = "http://www.w3.org/2000/svg", oe = "http://www.w3.org/1999/xhtml";
  let Ie = oe, En = null;
  const To = A({}, [
    ft,
    mt,
    oe
  ], qt), Eo = $(A({}, [
    "mi",
    "mo",
    "mn",
    "ms",
    "mtext"
  ]));
  let $t = null;
  const xo = $(A({}, ["annotation-xml"]));
  let Bt = null;
  const Ao = $(Me(null)), _o = A({}, [
    "title",
    "style",
    "font",
    "a",
    "script"
  ]);
  let Le = null;
  const vo = ["application/xhtml+xml", "text/html"], wo = "text/html";
  let P = null, Xe = null, pt = null;
  const So = r.createElement("form"), xn = function(e) {
    return e instanceof RegExp || e instanceof Function;
  }, ht = function() {
    let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    (!e || typeof e != "object") && (e = {}), e = wt(e), Le = vo.indexOf(e.PARSER_MEDIA_TYPE) === -1 ? wo : e.PARSER_MEDIA_TYPE, P = Le === "application/xhtml+xml" ? qt : J, M = ye(e, "ALLOWED_TAGS", kt, { transform: P }), D = ye(e, "ALLOWED_ATTR", Nt, { transform: P }), En = ye(e, "ALLOWED_NAMESPACES", To, { transform: qt }), yn = ye(e, "ADD_URI_SAFE_ATTR", Tn, {
      transform: P,
      base: Tn
    }), gn = ye(e, "ADD_DATA_URI_TAGS", bn, {
      transform: P,
      base: bn
    }), Se = ye(e, "FORBID_CONTENTS", hn, { transform: P }), qe = ye(e, "FORBID_TAGS", Me(null), { transform: P }), cn = ye(e, "FORBID_ATTR", Me(null), { transform: P }), Ne = W(e, "USE_PROFILES") ? e.USE_PROFILES && typeof e.USE_PROFILES == "object" ? wt(e.USE_PROFILES) : e.USE_PROFILES : !1, un = e.ALLOW_ARIA_ATTR !== !1, It = e.ALLOW_DATA_ATTR !== !1, dn = e.ALLOW_UNKNOWN_PROTOCOLS || !1, Pt = e.ALLOW_SELF_CLOSE_IN_ATTR !== !1, ce = e.SAFE_FOR_TEMPLATES || !1, _e = e.SAFE_FOR_XML !== !1, ve = e.WHOLE_DOCUMENT || !1, ke = e.RETURN_DOM || !1, dt = e.RETURN_DOM_FRAGMENT || !1, Ut = e.RETURN_TRUSTED_TYPE || !1, zt = e.FORCE_BODY || !1, fn = e.SANITIZE_DOM !== !1, mn = e.SANITIZE_NAMED_PROPS || !1, Ft = e.KEEP_CONTENT !== !1, Ht = e.IN_PLACE || !1, ln = Er(e.ALLOWED_URI_REGEXP) ? e.ALLOWED_URI_REGEXP : qn, Ie = typeof e.NAMESPACE == "string" ? e.NAMESPACE : oe, $t = Jt(e, "MATHML_TEXT_INTEGRATION_POINTS", Eo), Bt = Jt(e, "HTML_INTEGRATION_POINTS", xo);
    const o = Jt(e, "CUSTOM_ELEMENT_HANDLING", Ao);
    if (ie = Me(null), W(o, "tagNameCheck") && xn(o.tagNameCheck) && (ie.tagNameCheck = o.tagNameCheck), W(o, "attributeNameCheck") && xn(o.attributeNameCheck) && (ie.attributeNameCheck = o.attributeNameCheck), W(o, "allowCustomizedBuiltInElements") && typeof o.allowCustomizedBuiltInElements == "boolean" && (ie.allowCustomizedBuiltInElements = o.allowCustomizedBuiltInElements), N(ie), ce && (It = !1), dt && (ke = !0), Ne && ((W(e, "ALLOWED_TAGS") || W(e, "ALLOWED_ATTR")) && typeof console < "u" && typeof console.warn == "function" && console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together."), M = A({}, Bn), D = Me(null), Ne.html === !0 && (A(M, $n), A(D, jn)), Ne.svg === !0 && (A(M, Vt), A(D, Zt), A(D, Et)), Ne.svgFilters === !0 && (A(M, Xt), A(D, Zt), A(D, Et)), Ne.mathMl === !0 && (A(M, Kt), A(D, Gn), A(D, Et))), Ve = null, st = null, W(e, "ADD_TAGS") && (typeof e.ADD_TAGS == "function" ? Ve = e.ADD_TAGS : Be(e.ADD_TAGS) && (M === kt && (M = Je(M)), A(M, e.ADD_TAGS, P))), W(e, "ADD_ATTR") && (typeof e.ADD_ATTR == "function" ? st = e.ADD_ATTR : Be(e.ADD_ATTR) && (D === Nt && (D = Je(D)), A(D, e.ADD_ATTR, P))), W(e, "ADD_FORBID_CONTENTS") && Be(e.ADD_FORBID_CONTENTS) && (Se === hn && (Se = Je(Se)), A(Se, e.ADD_FORBID_CONTENTS, P)), Ft && (M["#text"] = !0), ve && A(M, [
      "html",
      "head",
      "body"
    ]), M.table && (M.tbody = !0, delete qe.tbody), e.TRUSTED_TYPES_POLICY) {
      if (typeof e.TRUSTED_TYPES_POLICY.createHTML != "function") throw le('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
      if (typeof e.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw le('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
      const a = V;
      V = e.TRUSTED_TYPES_POLICY;
      try {
        me = Ae("");
      } catch (s) {
        throw V = a, s;
      }
    } else e.TRUSTED_TYPES_POLICY === null ? (V = void 0, me = "") : (V === void 0 && (V = p()), V && typeof me == "string" && (me = Ae("")));
    Xe = $(e);
  }, An = A({}, [
    ...Vt,
    ...Xt,
    ...xr
  ]), _n = A({}, [...Kt, ...Ar]), Lo = function(e, o, a) {
    return o === oe ? e === "svg" : o === ft ? e === "svg" && (a === "annotation-xml" || $t[a]) : !!An[e];
  }, Ro = function(e, o, a) {
    return o === oe ? e === "math" : o === mt ? e === "math" && Bt[a] : !!_n[e];
  }, Mo = function(e, o, a) {
    return o === mt && !Bt[a] || o === ft && !$t[a] ? !1 : !_n[e] && (_o[e] || !An[e]);
  }, Oo = function(e) {
    const o = fe(e), a = J(q(e)), s = te(e);
    let g = Ie, y = "template";
    return s && ne(s) === L.element && (g = fe(s), y = J(q(s))), En[o] ? o === mt ? Lo(a, g, y) : o === ft ? Ro(a, g, y) : o === oe ? Mo(a, g, y) : Le === "application/xhtml+xml" : !1;
  }, he = function(e) {
    Oe(t.removed, { element: e }), j.unmarkVisited(e);
    const o = e ? te(e) : null;
    if (!o) throw le("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
    X(o, e);
  }, vn = function(e, o, a) {
    try {
      Rt(e, o);
    } catch {
      try {
        e.removeAttribute(a);
      } catch {
      }
    }
  }, Pe = function(e, o, a) {
    if (!a) try {
      a = o.getAttributeNode(e);
    } catch {
      a = null;
    }
    if (Oe(t.removed, {
      attribute: a || null,
      from: o
    }), a) vn(o, a, e);
    else try {
      o.removeAttribute(e);
    } catch {
    }
    if (e === "is")
      if (ke || dt) try {
        he(o);
      } catch {
      }
      else try {
        o.setAttribute(e, "");
      } catch {
      }
  }, wn = function(e, o) {
    return _e ? e === "patchsrc" ? !0 : e === "for" && o !== "label" && o !== "output" : !1;
  }, j = Fr({
    getAttributes: K,
    getChildNodes: de,
    getParentNode: te,
    getShadowRoot: We,
    removeChild: X,
    MutationObserver: b,
    readNodeType: ne,
    readNodeName: q,
    isDocumentFragment: (c) => ze(c),
    stripAttributeNode: vn,
    isPatchLinkageAttribute: wn,
    transformCase: (c) => P(c),
    isAllowedAttribute: (c) => !!D[P(c)],
    isSafeForXml: () => _e,
    getRemoved: () => t.removed,
    createNodeIterator: (c) => Ke(c),
    sanitizeNode(c, e) {
      Tt(c, e);
    },
    runShadowNodeHooks(c) {
      se(O.uponSanitizeShadowNode, c, null);
    }
  }), Do = function(e) {
    const o = de(e)[0];
    o && J(q(o)) === "remove" && he(o);
  }, Sn = function(e) {
    let o = null, a = null;
    if (zt) e = "<remove></remove>" + e;
    else {
      const y = fr(e, Ur);
      a = y && y[0];
    }
    Le === "application/xhtml+xml" && Ie === oe && (e = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + e + "</body></html>");
    const s = V ? Ae(e) : e;
    if (Ie === oe) try {
      o = new C().parseFromString(s, Le);
    } catch {
    }
    if (!o || !o.documentElement) {
      o = _.createDocument(Ie, "template", null);
      try {
        o.documentElement.innerHTML = s;
      } catch {
      }
    }
    const g = o.body || o.documentElement;
    return zt && Do(g), e && a && g.insertBefore(r.createTextNode(a), g.childNodes[0] || null), Ie === oe ? I.call(o, ve ? "html" : "body")[0] : ve ? o.documentElement : g;
  }, Ke = function(e) {
    let o = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
    const a = nt ? nt(e) : e.ownerDocument;
    return E.call(a || e, e, (o ? 0 : x.SHOW_ELEMENT) | x.SHOW_COMMENT | x.SHOW_TEXT | x.SHOW_PROCESSING_INSTRUCTION | x.SHOW_CDATA_SECTION, null);
  }, gt = function(e) {
    return e = Fe(e, Ye, " "), e = Fe(e, pe, " "), e = Fe(e, Ct, " "), e;
  }, jt = function(e) {
    var o;
    Gt(e);
    const a = (o = e.querySelectorAll) === null || o === void 0 ? void 0 : o.call(e, "template");
    a && H(a, (s) => {
      ze(s.content) && jt(s.content);
    });
  }, Co = "table,tbody,thead,tfoot,tr,colgroup", ko = "caption caption,caption col,caption colgroup,caption tbody,caption td,caption tfoot,caption th,caption thead,caption tr,td caption,td col,td colgroup,td tbody,td td,td tfoot,td th,td thead,td tr,th caption,th col,th colgroup,th tbody,th td,th tfoot,th th,th thead,th tr", No = A({}, [
    "caption",
    "colgroup",
    "col",
    "thead",
    "tbody",
    "tfoot",
    "tr",
    "td",
    "th",
    "style",
    "script",
    "template"
  ]), Io = function(e) {
    var o;
    if (Le === "application/xhtml+xml") return;
    const a = (o = e.querySelectorAll) === null || o === void 0 ? void 0 : o.call(e, Co);
    !a || a.length === 0 || H(a, (s) => {
      H(tn(de(s)), (g) => {
        const y = ne(g);
        if (!(y === L.text ? z(Lr, g.data) : y === L.element && !No[J(q(g))])) return;
        let d = s;
        for (; d && J(q(d)) !== "table"; ) d = d === e ? null : te(d);
        const T = d && d !== e ? te(d) : null;
        if (T) try {
          T.insertBefore(g, d);
        } catch {
        }
      });
    });
  }, Po = function(e) {
    var o;
    if (Le === "application/xhtml+xml") return !1;
    const a = (o = e.querySelectorAll) === null || o === void 0 ? void 0 : o.call(e, ko);
    if (!a || a.length === 0) return !1;
    let s = !1;
    return H(a, (g) => {
      if (s) return;
      const y = te(g), d = y && ne(y) === L.element ? tt(y, "table,caption,td,th") : null;
      d && J(q(d)) !== "table" && (s = !0);
    }), s;
  }, zo = "{}%$<", Uo = "{}%>", Fo = function(e, o) {
    return G(e, "{") !== -1 && G(o, "{") !== -1 || G(e, "}") !== -1 && G(o, "}") !== -1 || G(e, "$") !== -1 && G(o, "{") !== -1 || G(e, "<") !== -1 && G(o, "%") !== -1 || G(e, "%") !== -1 && G(o, ">") !== -1;
  }, Gt = function(e) {
    Io(e), e.normalize();
    const o = Ke(e, !0);
    let a = null;
    const s = [];
    let g = "", y = "", d = o.nextNode();
    for (; d; ) {
      let T = d.data;
      if (z(Yn, T) && (T = Fe(T, Yn, ""), d.data = T), z(Wn, T) && (T = gt(T), d.data = T), T && ne(d) === L.text) {
        const ge = T[0], Re = T.slice(-1);
        if (G(zo, Re) !== -1 && (g += Re, Oe(s, d)), G(Uo, ge) !== -1 && (y += ge), a) {
          const Q = a.data, ue = Q[Q.length - 1] + T[0];
          z(Wn, ue) && (a.data = gt(Q + T[0]));
        }
        a = d;
      }
      d = o.nextNode();
    }
    Fo(g, y) && Po(e) && H(s, (T) => {
      T.data = Fe(T.data, Sr, "");
    });
  }, bt = function(e) {
    const o = re ? re(e) : null;
    return typeof o != "string" || P(o) !== "form" ? !1 : typeof e.nodeName != "string" || typeof e.textContent != "string" || typeof e.removeChild != "function" || e.attributes !== K(e) || typeof e.removeAttribute != "function" || typeof e.removeAttributeNode != "function" || typeof e.getAttributeNode != "function" || typeof e.setAttribute != "function" || typeof e.namespaceURI != "string" || typeof e.insertBefore != "function" || typeof e.hasChildNodes != "function" || e.nodeType !== Z(e) || e.childNodes !== de(e);
  }, Ln = function(e) {
    if (!Z || typeof e != "object" || e === null) return null;
    try {
      const o = Z(e);
      return typeof o == "number" ? o : null;
    } catch {
      return null;
    }
  }, ze = function(e) {
    return Ln(e) === L.documentFragment;
  }, Ue = function(e) {
    return Ln(e) !== null;
  };
  function se(c, e, o) {
    c.length !== 0 && H(c, (a) => {
      a.call(t, e, o, Xe);
    });
  }
  const Ho = function(e, o) {
    const a = !!Br[o], s = !!Hr[o];
    return !a && !s && !$r[o] || fe(e) !== oe ? !1 : a ? e.hasChildNodes() : Ue(e.firstElementChild) ? !0 : s && typeof e.textContent == "string" && z(Qt, e.textContent);
  }, $o = function(e, o, a, s) {
    return !!(_e && a === L.element && !(o === "body" && te(e) === s) && e.hasChildNodes() && !Ue(e.firstElementChild) && z(Qt, e.textContent) && z(Qt, e.innerHTML) || _e && a === L.element && Ho(e, o) || a === L.processingInstruction || _e && a === L.comment && z(Ir, e.data));
  }, yt = function(e, o) {
    if (e instanceof RegExp) return z(e, o);
    if (e instanceof Function) {
      for (var a = arguments.length, s = new Array(a > 2 ? a - 2 : 0), g = 2; g < a; g++) s[g - 2] = arguments[g];
      return !!e(o, ...s);
    }
    return !1;
  }, Bo = function(e, o, a) {
    if (!qe[o] && On(o) && yt(ie.tagNameCheck, o)) return !1;
    if (Ft && !Se[o] && !Se[J(o)]) {
      const s = te(e), g = de(e);
      if (g && s && e !== a) {
        const y = g.length;
        for (let d = y - 1; d >= 0; --d) s.insertBefore(g[d], Mt(e));
      }
    }
    return he(e), !0;
  }, Rn = function(e, o, a, s) {
    return e.length === 0 ? o : o === a || o === s ? Je(o) : o;
  }, Ze = function(e, o) {
    return e === o || te(e) !== null ? !1 : (Ht && j.neutralizeSubtree(e), j.unmarkVisited(e), !0);
  }, jo = function(e, o) {
    if (j.markVisited(e), se(O.beforeSanitizeElements, e, null), Ze(e, o)) return !0;
    if (bt(e))
      return he(e), !0;
    const a = P(q(e)), s = ne(e);
    if (M = Rn(O.uponSanitizeElement, M, kt, ct), se(O.uponSanitizeElement, e, {
      tagName: a,
      allowedTags: M
    }), Ze(e, o)) return !0;
    if ($o(e, a, s, o))
      return he(e), !0;
    if ((qe[a] || !M[a] && !(Ve && Ve(a))) && Bo(e, a, o)) return !0;
    if (s === L.element && !Oo(e) || (a === "noscript" || a === "noembed" || a === "noframes") && z(Pr, e.innerHTML))
      return he(e), !0;
    if (ce && s === L.text) {
      const g = e.textContent, y = gt(g);
      g !== y && (Oe(t.removed, { element: e.cloneNode() }), e.textContent = y);
    }
    return se(O.afterSanitizeElements, e, null), Ze(e, o);
  }, Mn = function(e, o, a) {
    if (cn[o] || wn(o, e) || fn && (o === "id" || o === "name") && (a in r || a in So)) return !1;
    if (It && z(po, o) || un && z(ho, o)) return !0;
    if (!(D[o] || st && st(o, e))) return On(e) && yt(ie.tagNameCheck, e) && yt(ie.attributeNameCheck, o, e) || o === "is" && ie.allowCustomizedBuiltInElements && yt(ie.tagNameCheck, a);
    if (yn[o]) return !0;
    const s = Fe(a, bo, "");
    return z(ln, s) || (o === "src" || o === "xlink:href" || o === "href") && e !== "script" && G(a, "data:") === 0 && gn[e] || dn && !z(go, s) ? !0 : !a;
  }, Go = A({}, [
    "annotation-xml",
    "color-profile",
    "font-face",
    "font-face-format",
    "font-face-name",
    "font-face-src",
    "font-face-uri",
    "missing-glyph"
  ]), On = function(e) {
    return !Go[J(e)] && z(yo, e);
  }, Wo = function(e, o, a, s) {
    if (V && typeof S == "object" && typeof S.getAttributeType == "function" && !a) switch (S.getAttributeType(e, o)) {
      case "TrustedHTML":
        return Ae(s);
      case "TrustedScriptURL":
        return Dt(s);
    }
    return s;
  }, Yo = function(e, o, a, s) {
    try {
      return a ? e.setAttributeNS(a, o, s) : e.setAttribute(o, s), bt(e) ? (he(e), !1) : !0;
    } catch {
      return Pe(o, e), !1;
    }
  }, Dn = function(e, o) {
    return _e && z(zr, o) ? !0 : J(e) === "attributename" && G(o, "href") !== -1;
  }, qo = function(e, o) {
    if (se(O.beforeSanitizeAttributes, e, null), Ze(e, o)) return;
    const a = Ot(e);
    if (!a || bt(e)) return;
    D = Rn(O.uponSanitizeAttribute, D, Nt, ut);
    const s = {
      attrName: "",
      attrValue: "",
      keepAttr: !0,
      allowedAttributes: D,
      forceKeepAttr: void 0
    };
    let g = a.length;
    const y = P(q(e));
    for (; g--; ) {
      const d = a[g];
      if (!d) continue;
      const T = d.name, ge = d.namespaceURI, Re = d.value, Q = P(T), ue = Re;
      let w = T === "value" ? ue : mr(ue), be = !1;
      if (s.attrName = Q, s.attrValue = w, s.keepAttr = !0, s.forceKeepAttr = void 0, se(O.uponSanitizeAttribute, e, s), w = s.attrValue, mn && (Q === "id" || Q === "name") && G(w, pn) !== 0 && (Pe(T, e, d), w = pn + w, be = !0), Dn(T, w)) {
        Pe(T, e, d);
        continue;
      }
      if (!s.forceKeepAttr) {
        if (!s.keepAttr) {
          Pe(T, e, d);
          continue;
        }
        if (!Pt && z(Vn, w)) {
          Pe(T, e, d);
          continue;
        }
        if (ce && (w = gt(w)), !Mn(y, Q, w)) {
          Pe(T, e, d);
          continue;
        }
        w = Wo(y, Q, ge, w), w !== ue && Yo(e, T, ge, w) && be && Pn(t.removed);
      }
    }
    se(O.afterSanitizeAttributes, e, null), Ze(e, o);
  }, Tt = function(e, o) {
    jo(e, o), qo(e, o), ze(e.content) && Wt(e.content);
  }, Cn = function(e) {
    var o;
    if (!M.selectedcontent && !Ve) return;
    const a = (o = e.querySelectorAll) === null || o === void 0 ? void 0 : o.call(e, "selectedcontent");
    !a || a.length === 0 || H(tn(a), (s) => {
      const g = Ke(s);
      let y = g.nextNode();
      for (; y = g.nextNode(); ) Tt(y, s);
    });
  }, kn = function(e) {
    return we !== null && He(we, e);
  }, Wt = function(e) {
    we && _t(we, e);
    let o = null;
    const a = Ke(e);
    for (se(O.beforeSanitizeShadowDOM, e, null); o = a.nextNode(); )
      if (se(O.uponSanitizeShadowNode, o, null), Tt(o, e), ne(o) === L.element) {
        const s = We(o);
        ze(s) && !kn(s) && (Yt(s), Wt(s));
      }
    Cn(e), ce && Gt(e), se(O.afterSanitizeShadowDOM, e, null);
  }, Yt = function(e) {
    const o = [{
      node: e,
      shadow: null
    }];
    for (; o.length > 0; ) {
      const a = o.pop();
      if (a.shadow) {
        kn(a.shadow) || Wt(a.shadow);
        continue;
      }
      const s = a.node, g = ne(s) === L.element, y = de(s);
      if (y) for (let d = y.length - 1; d >= 0; --d) o.push({
        node: y[d],
        shadow: null
      });
      if (g) {
        const d = re ? re(s) : null;
        if (typeof d == "string" && P(d) === "template") {
          const T = s.content;
          ze(T) && o.push({
            node: T,
            shadow: null
          });
        }
      }
      if (g) {
        const d = We(s);
        ze(d) && o.push({
          node: null,
          shadow: d
        }, {
          node: d,
          shadow: null
        });
      }
    }
  }, Vo = function(e) {
    let o = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, a = null, s = null, g = null, y = null;
    if (e || (e = ""), typeof e != "string" && !Ue(e) && (e = yr(e), typeof e != "string"))
      throw le("dirty is not a string, aborting");
    if (!t.isSupported) return e;
    lt ? (M = ct, D = ut) : ht(o), pt = Xe, t.removed = [];
    const d = Ht && typeof e != "string" && Ue(e);
    let T = [];
    const ge = j.saveTracking();
    if (we = Ue(e) ? At() : null, d) {
      j.neutralizePatchLinkage(e), T = j.collectLiveNodes(e);
      const w = q(e);
      if (typeof w == "string") {
        const be = P(w);
        if (!M[be] || qe[be])
          throw j.failClosed(e, T), le("root node is forbidden and cannot be sanitized in-place");
      }
      if (bt(e))
        throw j.failClosed(e, T), le("root node is clobbered and cannot be sanitized in-place");
      j.startTracking();
    } else if (Ue(e)) {
      a = Sn("<!---->");
      const w = a.ownerDocument;
      s = w.importNode(e, !0);
      const be = s.nodeType === L.element && fe(s) === oe;
      be && w.body && s.nodeName === "BODY" ? (w.documentElement.replaceChild(s, w.body), a = s) : be && s.nodeName === "HTML" ? (w.replaceChild(s, w.documentElement), a = s) : a.appendChild(s), Yt(a);
    } else {
      if (!ke && !ce && !ve && e.indexOf("<") === -1) return U(e);
      if (a = Sn(e), !a) return ke ? null : Ut ? me : "";
    }
    const Re = d ? e : a;
    let Q = null;
    try {
      d && (Q = j.observeMirrorTargets(T), Yt(e));
      const w = Ke(Re);
      for (; g = w.nextNode(); ) Tt(g, Re);
      d ? j.sanitizeUnvisitedNodes(e, T) : Cn(a);
    } catch (w) {
      throw d && j.failClosed(e, T), w;
    } finally {
      Q && j.neutralizeMirrorCopies(Q), j.restoreTracking(ge);
    }
    if (d) {
      if (j.neutralizeDiscarded(e, T)) throw le("a node selected for removal could not be safely returned; refusing to sanitize in place");
      return ce && jt(e), e;
    }
    if (ke) {
      if (ce && jt(a), dt)
        for (y = B.call(a.ownerDocument); a.firstChild; ) y.appendChild(a.firstChild);
      else y = a;
      return (D.shadowroot || D.shadowrootmode) && (y = ae.call(i, y, !0)), y;
    }
    ce && Gt(a);
    let ue = ve ? a.outerHTML : a.innerHTML;
    return ve && M["!doctype"] && a.ownerDocument && a.ownerDocument.doctype && a.ownerDocument.doctype.name && z(Cr, a.ownerDocument.doctype.name) && (ue = "<!DOCTYPE " + a.ownerDocument.doctype.name + `>
` + ue), U(ue);
  };
  return t.sanitize = function(c) {
    let e = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    const o = pt, a = M, s = D, g = t.removed, y = we;
    pt = null;
    try {
      return Vo(c, e);
    } finally {
      pt = o, we = y, o && (lt || ht(o), M = a, D = s, t.removed = g);
    }
  }, t.setConfig = function() {
    let c = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    ht(c), lt = !0, ct = M, ut = D;
  }, t.clearConfig = function() {
    Xe = null, lt = !1, ct = null, ut = null, V = De, me = "";
  }, t.isValidAttribute = function(c, e, o) {
    Xe || ht({});
    const a = P(c), s = P(e);
    return typeof o == "string" && (Dn(e, o) || !Pt && z(Vn, o)) ? !1 : Mn(a, s, o);
  }, t.addHook = function(c, e) {
    typeof e == "function" && W(O, c) && Oe(O[c], e);
  }, t.removeHook = function(c, e) {
    if (W(O, c)) {
      if (e !== void 0) {
        const o = lr(O[c], e);
        return o === -1 ? void 0 : cr(O[c], o, 1)[0];
      }
      return Pn(O[c]);
    }
  }, t.removeHooks = function(c) {
    W(O, c) && (O[c] = []);
  }, t.removeAllHooks = function() {
    O = Xn();
  }, t;
}
var St = oo();
const l = {
  user: null,
  mailboxes: [],
  activeMailbox: null,
  activeFolder: "inbox",
  messages: [],
  activeMessageId: null,
  searchQuery: "",
  editorMode: "visual",
  unsubscribeMessages: null,
  replyContext: null,
  pendingAttachments: []
}, f = (n) => {
  const t = document.getElementById(n);
  if (!t) throw new Error(`Elemento #${n} não encontrado.`);
  return t;
};
function k(n) {
  return n.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function Wr(n) {
  if (!n) return "";
  const t = new Date(n);
  if (Number.isNaN(t.getTime())) return "";
  const r = /* @__PURE__ */ new Date();
  return t.getDate() === r.getDate() && t.getMonth() === r.getMonth() && t.getFullYear() === r.getFullYear() ? t.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }) : t.toLocaleDateString("pt-BR", { day: "2-digit", month: "short" });
}
function nn(n) {
  return n < 1024 ? `${n} B` : n < 1024 * 1024 ? `${(n / 1024).toFixed(1)} KB` : `${(n / (1024 * 1024)).toFixed(1)} MB`;
}
function Y(n, t = !1) {
  const r = f("wm-status-banner");
  if (!n) {
    r.classList.add("hidden");
    return;
  }
  r.textContent = n, r.className = t ? "px-4 py-2 text-sm bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-200 border-b border-red-200 dark:border-red-800" : "px-4 py-2 text-sm bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200 border-b border-emerald-200 dark:border-emerald-800", window.setTimeout(() => r.classList.add("hidden"), 5e3);
}
function ro(n) {
  return `southsea:webmail:activeMailbox:${n.email.toLowerCase()}`;
}
function Yr(n) {
  try {
    return localStorage.getItem(ro(n));
  } catch {
    return null;
  }
}
function ao(n) {
  if (l.user)
    try {
      localStorage.setItem(ro(l.user), n);
    } catch {
    }
}
function je() {
  const n = document.getElementById("wm-mailbox-trigger"), t = document.getElementById("wm-mailbox-menu");
  n && n.setAttribute("aria-expanded", "false"), t && t.classList.add("hidden");
}
function qr(n) {
  if (!n || n === l.activeMailbox) {
    je();
    return;
  }
  l.activeMailbox = n, l.activeMessageId = null, ao(n), io(), je(), so(n);
}
function io() {
  const n = f("wm-mailbox-trigger"), t = f("wm-mailbox-avatar"), r = f("wm-mailbox-name"), i = f("wm-mailbox-address"), u = f("wm-mailbox-chevron"), m = f("wm-mailbox-menu");
  if (l.mailboxes.length === 0) {
    t.textContent = "!", r.textContent = "Sem caixa vinculada", i.textContent = "", u.classList.add("hidden"), n.disabled = !0, m.innerHTML = "";
    return;
  }
  const v = l.mailboxes.find((b) => b.address === l.activeMailbox) || l.mailboxes[0], x = v.displayName || v.address.split("@")[0];
  t.textContent = x.charAt(0).toUpperCase(), r.textContent = x, i.textContent = v.address, n.title = `${x} (${v.address})`;
  const C = l.mailboxes.length > 1;
  if (n.disabled = !C, u.classList.toggle("hidden", !C), !C) {
    m.innerHTML = "", je();
    return;
  }
  m.innerHTML = l.mailboxes.map((b) => {
    const S = b.displayName || b.address.split("@")[0], F = b.address === l.activeMailbox;
    return `
        <button
          type="button"
          role="option"
          aria-selected="${F}"
          data-mailbox-option="${k(b.address)}"
          class="wm-mailbox-option ${F ? "active" : ""}"
        >
          <span class="w-6 h-6 rounded-full ${F ? "bg-slate-900 dark:bg-blue-600 text-white" : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200"} text-[11px] font-bold flex items-center justify-center shrink-0">
            ${k(S.charAt(0).toUpperCase())}
          </span>
          <span class="min-w-0 flex-1">
            <span class="block text-xs font-semibold text-gray-900 dark:text-white truncate">${k(S)}</span>
            <span class="block text-[10px] text-gray-500 dark:text-gray-400 truncate">${k(b.address)}</span>
          </span>
          ${F ? '<i class="fas fa-check text-[10px] text-blue-600 dark:text-blue-400 shrink-0"></i>' : ""}
        </button>
      `;
  }).join(""), m.querySelectorAll("[data-mailbox-option]").forEach((b) => {
    b.addEventListener("click", () => {
      const S = b.dataset.mailboxOption;
      S && qr(S);
    });
  });
}
function an() {
  const n = l.messages.filter((r) => r.folder === "inbox" && !r.isRead).length, t = l.messages.filter((r) => r.folder === "drafts").length;
  f("wm-count-inbox").textContent = n > 0 ? String(n) : "", f("wm-count-drafts").textContent = t > 0 ? String(t) : "", document.querySelectorAll("[data-folder]").forEach((r) => {
    r.classList.toggle("active", r.dataset.folder === l.activeFolder);
  });
}
function Vr() {
  const n = l.searchQuery.trim().toLowerCase();
  return l.messages.filter((t) => t.folder !== l.activeFolder ? !1 : n ? [
    t.subject,
    t.from?.name || "",
    t.from?.address || "",
    t.snippet || "",
    ...(t.to || []).map((i) => i.address)
  ].join(" ").toLowerCase().includes(n) : !0);
}
function Ge() {
  const n = f("wm-message-list"), t = Vr();
  if (!l.activeMailbox) {
    n.innerHTML = `
      <div class="p-6 text-center text-sm text-gray-500 dark:text-gray-400">
        <i class="fas fa-envelope-open-text text-3xl mb-3 opacity-40"></i>
        <p class="font-semibold mb-1">Nenhuma caixa @southsea.com.br vinculada.</p>
        <p>Peça ao administrador para criar e vincular um endereço em <strong>Admin → Caixas de E-mail</strong>.</p>
      </div>
    `;
    return;
  }
  if (t.length === 0) {
    n.innerHTML = `
      <div class="p-6 text-center text-sm text-gray-500 dark:text-gray-400">
        <i class="fas fa-inbox text-2xl mb-2 opacity-40"></i>
        <p>Nenhuma mensagem nesta pasta.</p>
      </div>
    `;
    return;
  }
  n.innerHTML = t.map((r) => {
    const i = r.id === l.activeMessageId, u = !r.isRead && r.folder === "inbox", m = r.folder === "sent" ? `Para: ${r.to.map((x) => x.address).join(", ")}` : r.from.name || r.from.address, v = r.attachments?.length ? `<i class="fas fa-paperclip text-xs opacity-60 ml-1" title="${r.attachments.length} anexo(s)"></i>` : "";
    return `
        <button
          type="button"
          data-msg-id="${k(r.id || "")}"
          class="webmail-list-item w-full text-left px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-800/70 ${u ? "unread bg-blue-50/40 dark:bg-blue-950/20" : ""} ${i ? "active" : ""}"
        >
          <div class="flex items-center justify-between gap-2 mb-1">
            <span class="truncate text-sm ${u ? "font-bold text-gray-900 dark:text-white" : "font-medium text-gray-700 dark:text-gray-300"}">
              ${k(m)}
            </span>
            <span class="text-xs text-gray-400 shrink-0">${Wr(r.receivedAt || r.sentAt || r.createdAt)}</span>
          </div>
          <div class="flex items-center justify-between gap-1">
            <span class="truncate text-sm ${u ? "font-semibold text-gray-900 dark:text-white" : "text-gray-600 dark:text-gray-300"}">
              ${k(r.subject || "(Sem assunto)")}
            </span>
            ${v}
          </div>
          <p class="truncate text-xs text-gray-500 dark:text-gray-400 mt-0.5">${k(r.snippet || "")}</p>
        </button>
      `;
  }).join(""), n.querySelectorAll("[data-msg-id]").forEach((r) => {
    r.addEventListener("click", () => {
      const i = r.dataset.msgId;
      i && Xr(i);
    });
  });
}
function et() {
  const n = f("wm-reading-pane"), t = l.messages.find((u) => u.id === l.activeMessageId);
  if (!t) {
    n.innerHTML = `
      <div class="h-full flex flex-col items-center justify-center text-gray-400 dark:text-gray-500 p-8 text-center">
        <i class="fas fa-envelope text-5xl mb-4 opacity-30"></i>
        <p class="text-base font-medium">Selecione uma mensagem para ler</p>
        <p class="text-sm mt-1">Ou clique em <strong>Novo E-mail</strong> para enviar uma mensagem.</p>
      </div>
    `;
    return;
  }
  const r = t.htmlBody ? St.sanitize(t.htmlBody, { USE_PROFILES: { html: !0 } }) : "", i = t.attachments?.length ? `
      <div class="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
        <p class="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">
          Anexos (${t.attachments.length})
        </p>
        <div class="flex flex-wrap gap-2">
          ${t.attachments.map(
    (u) => u.downloadUrl ? `<a href="${k(u.downloadUrl)}" target="_blank" rel="noopener noreferrer"
                     class="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 text-xs">
                     <i class="fas fa-paperclip text-blue-500"></i>
                     <span>${k(u.filename)}</span>
                     <span class="text-gray-400">(${nn(u.size)})</span>
                   </a>` : `<span class="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-xs opacity-70">
                     <i class="fas fa-paperclip"></i>
                     <span>${k(u.filename)} (${nn(u.size)})</span>
                   </span>`
  ).join("")}
        </div>
      </div>
    ` : "";
  if (n.innerHTML = `
    <div class="p-6 flex flex-col h-full overflow-y-auto">
      <div class="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-gray-200 dark:border-gray-700">
        <div>
          <h2 class="text-xl font-bold text-gray-900 dark:text-white">${k(t.subject || "(Sem assunto)")}</h2>
          <div class="mt-2 text-sm text-gray-600 dark:text-gray-300 space-y-0.5">
            <p><span class="font-semibold">De:</span> ${k(t.from.name ? `${t.from.name} <${t.from.address}>` : t.from.address)}</p>
            <p><span class="font-semibold">Para:</span> ${k(t.to.map((u) => u.address).join(", "))}</p>
            ${t.cc?.length ? `<p><span class="font-semibold">Cc:</span> ${k(t.cc.map((u) => u.address).join(", "))}</p>` : ""}
            ${t.bcc?.length ? `<p><span class="font-semibold">Cco:</span> ${k(t.bcc.map((u) => u.address).join(", "))}</p>` : ""}
            <p class="text-xs text-gray-400">${new Date(t.receivedAt || t.sentAt || t.createdAt).toLocaleString("pt-BR")}</p>
          </div>
        </div>
        <div class="flex items-center gap-2">
          <button id="wm-reply-btn" class="px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-blue-600 text-white text-xs font-semibold hover:opacity-90">
            <i class="fas fa-reply mr-1"></i> Responder
          </button>
          <button id="wm-forward-btn" class="px-3 py-1.5 rounded-lg border border-gray-300 dark:border-gray-600 text-xs font-semibold hover:bg-gray-100 dark:hover:bg-gray-800">
            <i class="fas fa-share mr-1"></i> Encaminhar
          </button>
          <button id="wm-trash-btn" class="px-3 py-1.5 rounded-lg border border-red-300 dark:border-red-800 text-red-600 dark:text-red-400 text-xs font-semibold hover:bg-red-50 dark:hover:bg-red-900/30">
            <i class="fas fa-trash mr-1"></i> ${t.folder === "trash" ? "Excluir" : "Lixeira"}
          </button>
        </div>
      </div>

      <div class="mt-5 flex-1 flex flex-col min-h-0">
        ${r ? '<iframe id="wm-html-frame" class="webmail-iframe" sandbox="allow-popups allow-popups-to-escape-sandbox"></iframe>' : `<pre class="whitespace-pre-wrap font-sans text-sm leading-relaxed text-gray-800 dark:text-gray-200">${k(t.textBody || "")}</pre>`}
      </div>

      ${i}
    </div>
  `, r) {
    const u = document.getElementById("wm-html-frame");
    u && (u.srcdoc = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>body{font-family:Inter,system-ui,sans-serif;font-size:14px;line-height:1.5;color:#1e293b;padding:16px;margin:0;}img{max-width:100%;height:auto;}</style></head><body>${r}</body></html>`);
  }
  document.getElementById("wm-reply-btn")?.addEventListener("click", () => on("reply", t)), document.getElementById("wm-forward-btn")?.addEventListener("click", () => on("forward", t)), document.getElementById("wm-trash-btn")?.addEventListener("click", () => void Kr(t));
}
async function Xr(n) {
  l.activeMessageId = n, Ge(), et();
  const t = l.messages.find((r) => r.id === n);
  if (t && !t.isRead && l.activeMailbox)
    try {
      await Qn(Jn(Te, "mailboxes", l.activeMailbox, "messages", n), {
        isRead: !0
      });
    } catch (r) {
      console.error("Erro ao marcar como lido:", r);
    }
}
async function Kr(n) {
  if (!l.activeMailbox || !n.id) return;
  const t = Jn(Te, "mailboxes", l.activeMailbox, "messages", n.id);
  try {
    if (n.folder === "trash") {
      if (!window.confirm("Excluir permanentemente esta mensagem?")) return;
      await Jo(t), Y("Mensagem excluída permanentemente.");
    } else
      await Qn(t, { folder: "trash" }), Y("Mensagem movida para a Lixeira.");
    l.activeMessageId = null, et();
  } catch (r) {
    console.error(r), Y("Erro ao atualizar mensagem.", !0);
  }
}
function so(n) {
  l.unsubscribeMessages && (l.unsubscribeMessages(), l.unsubscribeMessages = null);
  const t = vt(
    $e(Te, "mailboxes", n, "messages"),
    Zn("createdAt", "desc")
  );
  l.unsubscribeMessages = Qo(
    t,
    (r) => {
      l.messages = r.docs.map((i) => ({ id: i.id, ...i.data() })), an(), Ge(), l.activeMessageId && !l.messages.some((i) => i.id === l.activeMessageId) && (l.activeMessageId = null), et();
    },
    (r) => {
      console.error("Erro ao carregar mensagens:", r), Y("Erro ao carregar mensagens da caixa selecionada.", !0);
    }
  );
}
async function lo(n) {
  try {
    const t = /* @__PURE__ */ new Map(), r = n.email.toLowerCase();
    (n.role || "").toLowerCase() === "admin" ? (await xt($e(Te, "mailboxes"))).forEach((C) => {
      const b = C.data();
      b.active !== !1 && t.set(C.id, { ...b, address: C.id });
    }) : ((await xt(
      vt($e(Te, "mailboxes"), Nn("owners", "array-contains", n.uid))
    )).forEach((b) => {
      const S = b.data();
      S.active !== !1 && t.set(b.id, { ...S, address: b.id });
    }), (await xt(
      vt($e(Te, "mailboxes"), Nn("owners", "array-contains", r))
    )).forEach((b) => {
      const S = b.data();
      S.active !== !1 && t.set(b.id, { ...S, address: b.id });
    })), l.mailboxes = Array.from(t.values()).sort(
      (x, C) => x.address.localeCompare(C.address)
    );
    const u = Yr(n), m = l.activeMailbox && l.mailboxes.some((x) => x.address === l.activeMailbox), v = u && l.mailboxes.some((x) => x.address === u);
    m || (v && u ? l.activeMailbox = u : l.mailboxes.length > 0 ? (l.activeMailbox = l.mailboxes[0].address, ao(l.activeMailbox)) : l.activeMailbox = null), io(), l.activeMailbox ? so(l.activeMailbox) : Ge();
  } catch (t) {
    console.error("Erro ao carregar caixas de e-mail:", t), Y("Não foi possível carregar suas caixas de e-mail.", !0);
  }
}
function sn() {
  const n = f("wm-compose-attachments-list");
  if (l.pendingAttachments.length === 0) {
    n.innerHTML = "";
    return;
  }
  n.innerHTML = l.pendingAttachments.map(
    (t, r) => `
      <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-gray-100 dark:bg-gray-700 text-xs">
        <i class="fas fa-paperclip text-blue-500"></i>
        ${k(t.filename)} (${nn(t.size)})
        <button type="button" data-remove-att="${r}" class="text-red-500 hover:text-red-700 ml-1">&times;</button>
      </span>
    `
  ).join(""), n.querySelectorAll("[data-remove-att]").forEach((t) => {
    t.addEventListener("click", () => {
      const r = Number(t.dataset.removeAtt);
      l.pendingAttachments.splice(r, 1), sn();
    });
  });
}
function co() {
  const n = f("wm-compose-visual"), t = f("wm-compose-body");
  return l.editorMode === "html" ? t.value : l.editorMode === "preview" && t.value || n.innerHTML;
}
function uo(n) {
  const t = document.createElement("div");
  return t.innerHTML = n, (t.textContent || t.innerText || "").trim();
}
function fo(n) {
  const t = l.mailboxes.find((i) => i.address === l.activeMailbox), r = t?.signatureHtml ? `<br><br>${t.signatureHtml}` : "";
  return n + r;
}
function mo(n) {
  const t = f("wm-compose-visual"), r = f("wm-compose-body"), i = f("wm-compose-preview"), u = f("wm-rich-toolbar");
  if (l.editorMode === "visual" && n !== "visual" ? r.value = t.innerHTML : l.editorMode === "html" && n === "visual" && (t.innerHTML = St.sanitize(r.value, { USE_PROFILES: { html: !0 } })), l.editorMode = n, document.querySelectorAll("[data-editor-mode]").forEach((m) => {
    m.classList.toggle("active", m.dataset.editorMode === n);
  }), t.classList.toggle("hidden", n !== "visual"), r.classList.toggle("hidden", n !== "html"), i.classList.toggle("hidden", n !== "preview"), u.classList.toggle("hidden", n !== "visual"), n === "preview") {
    const m = St.sanitize(fo(r.value || t.innerHTML), {
      USE_PROFILES: { html: !0 }
    });
    i.srcdoc = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>body{font-family:Inter,system-ui,sans-serif;font-size:14px;line-height:1.5;color:#1e293b;padding:16px;margin:0;}img{max-width:100%;height:auto;}</style></head><body>${m}</body></html>`;
  }
}
function on(n = "new", t) {
  if (!l.activeMailbox) {
    Y("Nenhuma caixa de e-mail vinculada para enviar.", !0);
    return;
  }
  l.pendingAttachments = [], sn(), l.replyContext = null;
  const r = f("wm-compose-to"), i = f("wm-compose-cc"), u = f("wm-compose-bcc"), m = f("wm-compose-subject"), v = f("wm-compose-visual"), x = f("wm-compose-body"), C = f("wm-compose-from");
  C.textContent = l.activeMailbox, i.value = "", u.value = "";
  let b = "";
  if (n === "reply" && t) {
    r.value = t.from.address, m.value = /^re:/i.test(t.subject) ? t.subject : `Re: ${t.subject}`;
    const X = k(t.textBody || "").replace(/\n/g, "<br>");
    b = `<p><br></p><blockquote style="border-left:3px solid #cbd5e1;padding-left:12px;color:#64748b;margin:12px 0;">Em ${new Date(t.createdAt).toLocaleString("pt-BR")}, ${k(t.from.address)} escreveu:<br>${X}</blockquote>`, l.replyContext = {
      inReplyTo: t.messageIdHeader,
      threadId: t.threadId,
      references: [...t.references ?? [], ...t.messageIdHeader ? [t.messageIdHeader] : []]
    };
  } else if (n === "forward" && t) {
    r.value = "", m.value = /^fwd:/i.test(t.subject) ? t.subject : `Fwd: ${t.subject}`;
    const X = t.htmlBody ? St.sanitize(t.htmlBody, { USE_PROFILES: { html: !0 } }) : k(t.textBody || "").replace(/\n/g, "<br>");
    b = `<p><br></p><div style="border-top:1px solid #cbd5e1;padding-top:10px;color:#475569;"><strong>Mensagem encaminhada</strong><br>De: ${k(t.from.address)}<br>Assunto: ${k(t.subject)}<br><br>${X}</div>`;
  } else
    r.value = "", m.value = "";
  v.innerHTML = b, x.value = b, mo("visual");
  const S = f("wm-compose-modal");
  f("wm-compose-backdrop").classList.add("open"), S.classList.add("open"), S.setAttribute("aria-hidden", "false");
}
function Lt() {
  const n = f("wm-compose-modal");
  f("wm-compose-backdrop").classList.remove("open"), n.classList.remove("open"), n.setAttribute("aria-hidden", "true");
}
function Zr(n) {
  return new Promise((t, r) => {
    const i = new FileReader();
    i.onload = () => {
      const u = String(i.result || ""), m = u.indexOf(",");
      t(m >= 0 ? u.slice(m + 1) : u);
    }, i.onerror = () => r(i.error), i.readAsDataURL(n);
  });
}
async function Qr(n) {
  if (n.preventDefault(), !l.activeMailbox || !en.currentUser) {
    Y("Sessão inválida. Faça login novamente.", !0);
    return;
  }
  const t = f("wm-send-btn"), r = f("wm-compose-to").value.split(/[,;\s]+/).map((b) => b.trim()).filter(Boolean), i = f("wm-compose-cc").value.split(/[,;\s]+/).map((b) => b.trim()).filter(Boolean), u = f("wm-compose-bcc").value.split(/[,;\s]+/).map((b) => b.trim()).filter(Boolean), m = f("wm-compose-subject").value.trim(), v = co(), x = uo(v);
  if (r.length === 0) {
    Y("Informe ao menos um destinatário.", !0);
    return;
  }
  const C = fo(v);
  t.disabled = !0, t.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i> Enviando...';
  try {
    const b = await en.currentUser.getIdToken(), S = await fetch("/api/email-send", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${b}`
      },
      body: JSON.stringify({
        fromAddress: l.activeMailbox,
        to: r,
        ...i.length ? { cc: i } : {},
        ...u.length ? { bcc: u } : {},
        subject: m || "(Sem assunto)",
        text: x,
        html: C,
        ...l.replyContext?.inReplyTo ? { inReplyTo: l.replyContext.inReplyTo } : {},
        ...l.replyContext?.threadId ? { threadId: l.replyContext.threadId } : {},
        ...l.replyContext?.references?.length ? { references: l.replyContext.references } : {},
        ...l.pendingAttachments.length ? {
          attachments: l.pendingAttachments.map((X) => ({
            filename: X.filename,
            contentType: X.contentType,
            contentBase64: X.contentBase64
          }))
        } : {}
      })
    }), F = await S.json();
    if (!S.ok)
      throw new Error(F.error || `Erro HTTP ${S.status}`);
    Lt(), Y("E-mail enviado com sucesso!");
  } catch (b) {
    console.error("Erro ao enviar:", b), Y(b instanceof Error ? b.message : "Erro ao enviar e-mail.", !0);
  } finally {
    t.disabled = !1, t.innerHTML = '<i class="fas fa-paper-plane mr-1"></i> Enviar';
  }
}
async function Jr() {
  if (!l.activeMailbox) return;
  const n = f("wm-compose-to").value.split(/[,;\s]+/).map((u) => u.trim()).filter(Boolean).map((u) => ({ address: u })), t = f("wm-compose-subject").value.trim(), r = co(), i = uo(r);
  try {
    await Zo($e(Te, "mailboxes", l.activeMailbox, "messages"), {
      mailbox: l.activeMailbox,
      folder: "drafts",
      from: { address: l.activeMailbox },
      to: n,
      subject: t || "(Rascunho sem assunto)",
      snippet: i.slice(0, 140),
      textBody: i,
      htmlBody: r,
      attachments: [],
      isRead: !0,
      threadId: `draft_${Date.now()}`,
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    }), Lt(), Y("Rascunho salvo.");
  } catch (u) {
    console.error(u), Y("Erro ao salvar rascunho.", !0);
  }
}
async function ea() {
  if (!l.user) return;
  const n = f("wm-refresh-btn"), t = f("wm-refresh-icon");
  n.disabled = !0, t.classList.add("fa-spin");
  try {
    if (await lo(l.user), l.activeMailbox) {
      const r = vt(
        $e(Te, "mailboxes", l.activeMailbox, "messages"),
        Zn("createdAt", "desc")
      ), i = await xt(r);
      l.messages = i.docs.map((u) => ({
        id: u.id,
        ...u.data()
      })), an(), Ge(), et();
    }
    Y("Caixa atualizada.");
  } catch (r) {
    console.error("Erro ao atualizar caixa:", r), Y("Erro ao atualizar a caixa de e-mail.", !0);
  } finally {
    window.setTimeout(() => {
      t.classList.remove("fa-spin"), n.disabled = !1;
    }, 350);
  }
}
function ta() {
  f("wm-compose-btn").addEventListener("click", () => on("new")), f("wm-refresh-btn").addEventListener("click", () => void ea()), f("wm-compose-close").addEventListener("click", Lt), f("wm-compose-backdrop").addEventListener("click", Lt), f("wm-save-draft-btn").addEventListener("click", () => void Jr()), f("wm-compose-form").addEventListener("submit", (n) => void Qr(n)), document.querySelectorAll("[data-editor-mode]").forEach((n) => {
    n.addEventListener("click", () => {
      const t = n.dataset.editorMode;
      t && mo(t);
    });
  }), document.querySelectorAll("[data-cmd]").forEach((n) => {
    n.addEventListener("click", () => {
      const t = n.dataset.cmd;
      if (t)
        if (f("wm-compose-visual").focus(), t === "createLink") {
          const r = window.prompt("Digite a URL do link (ex.: https://southsea.com.br):");
          r && document.execCommand("createLink", !1, r);
        } else
          document.execCommand(t, !1);
    });
  }), f("wm-mailbox-trigger").addEventListener("click", (n) => {
    n.stopPropagation();
    const t = f("wm-mailbox-trigger");
    if (t.disabled) return;
    const r = f("wm-mailbox-menu");
    !r.classList.contains("hidden") ? je() : (t.setAttribute("aria-expanded", "true"), r.classList.remove("hidden"));
  }), document.addEventListener("click", (n) => {
    const t = document.getElementById("wm-mailbox-switcher");
    t && !t.contains(n.target) && je();
  }), document.addEventListener("keydown", (n) => {
    n.key === "Escape" && je();
  }), f("wm-search-input").addEventListener("input", (n) => {
    l.searchQuery = n.target.value, Ge();
  }), document.querySelectorAll("[data-folder]").forEach((n) => {
    n.addEventListener("click", () => {
      const t = n.dataset.folder;
      t && (l.activeFolder = t, l.activeMessageId = null, an(), Ge(), et());
    });
  }), f("wm-compose-files").addEventListener("change", async (n) => {
    const t = n.target, r = Array.from(t.files || []);
    for (const i of r) {
      if (i.size > 5 * 1024 * 1024) {
        Y(`Arquivo "${i.name}" excede 5 MB.`, !0);
        continue;
      }
      const u = await Zr(i);
      l.pendingAttachments.push({
        filename: i.name,
        contentType: i.type || "application/octet-stream",
        size: i.size,
        contentBase64: u
      });
    }
    t.value = "", sn();
  });
}
function Kn() {
  Xo(() => {
    ta();
    const n = sessionStorage.getItem("currentUser"), t = n ? JSON.parse(n) : null;
    Ko(en, async (r) => {
      const i = r?.email || t?.email || "";
      if (!r && !t) {
        window.location.href = "login.html";
        return;
      }
      l.user = {
        uid: r?.uid || t?.uid || i,
        email: i,
        name: t?.name,
        role: t?.role
      }, await lo(l.user);
    });
  });
}
document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", Kn) : Kn();
