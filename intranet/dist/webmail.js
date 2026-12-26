import { auth as Kt, db as De } from "../firebase-config.js";
import { loadComponents as Fo } from "../common-ui.js";
import { onAuthStateChanged as Uo } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
import { getDocs as $t, collection as Ze, query as Zt, where as Nn, addDoc as Ho, orderBy as Bo, onSnapshot as $o, updateDoc as qn, doc as Xn, deleteDoc as jo } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";
/*! @license DOMPurify 3.5.2 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.5.2/LICENSE */
function Mn(n, t) {
  (t == null || t > n.length) && (t = n.length);
  for (var r = 0, i = Array(t); r < t; r++) i[r] = n[r];
  return i;
}
function Go(n, t) {
  var r = n == null ? null : typeof Symbol < "u" && n[Symbol.iterator] || n["@@iterator"];
  if (Array.isArray(n) && (r == null || r === (typeof Symbol < "u" && [][Symbol.iterator]) || r === []["@@iterator"])) return n;
  if (r != null) {
    var i, u, h, T, x = [], ne = !0, k = !1;
    try {
      if (h = (r = r.call(n)).next, t !== 0) for (; !(ne = (i = h.call(r)).done) && (x.push(i.value), x.length !== t); ne = !0) ;
    } catch (K) {
      k = !0, u = K;
    } finally {
      try {
        if (!ne && (T = r.return) != null && (T = T.call(r), Object(T) !== T)) return;
      } finally {
        if (k) throw u;
      }
    }
    return x;
  }
}
function Wo() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */
function Yo(n, t) {
  return Go(n, t) || Vo(n, t) || Wo();
}
function Vo(n, t) {
  if (n) {
    if (typeof n == "string") return Mn(n, t);
    var r = {}.toString.call(n).slice(8, -1);
    return r === "Object" && n.constructor && (r = n.constructor.name), r === "Map" || r === "Set" ? Array.from(n) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? Mn(n, t) : void 0;
  }
}
const qo = Object.entries, Xo = Object.keys, Ko = Object.setPrototypeOf, Kn = Object.getPrototypeOf, Zn = Object.getOwnPropertyDescriptor, z = Object.freeze, D = Object.seal, Re = Object.create, Qn = Reflect.apply, Zo = Reflect.construct, v = {
  element: 1,
  text: 3,
  processingInstruction: 7,
  comment: 8,
  document: 9,
  documentFragment: 11
}, P = w(Array.prototype.forEach), Qo = w(Array.prototype.lastIndexOf), In = w(Array.prototype.pop), Oe = w(Array.prototype.push), Qt = w(Array.prototype.slice), Jo = w(Array.prototype.splice), Be = Array.isArray, Tt = tn(Set), _t = w(Set.prototype.add), He = w(Set.prototype.has), er = w(Set.prototype.delete), tr = tn(Map), Cn = w(Map.prototype.get), kn = w(Map.prototype.set), Z = w(String.prototype.toLowerCase), jt = w(String.prototype.toString), nr = w(String.prototype.match), Ue = w(String.prototype.replace), H = w(String.prototype.indexOf), or = w(String.prototype.trim), rr = w(Number.prototype.toString), ar = w(Boolean.prototype.toString), Pn = typeof BigInt > "u" ? null : w(BigInt.prototype.toString), zn = typeof Symbol > "u" ? null : w(Symbol.prototype.toString), B = w(Object.prototype.hasOwnProperty), Xe = w(Object.prototype.toString), sr = RegExp.prototype.test, I = function(t, r) {
  return t instanceof RegExp && (t.lastIndex = 0), Qn(sr, t, [r]);
}, ie = tn(TypeError);
function w(n) {
  return function(t) {
    for (var r = arguments.length, i = new Array(r > 1 ? r - 1 : 0), u = 1; u < r; u++) i[u - 1] = arguments[u];
    return Qn(n, t, i);
  };
}
function tn(n) {
  return function() {
    for (var t = arguments.length, r = new Array(t), i = 0; i < t; i++) r[i] = arguments[i];
    return Zo(n, r);
  };
}
function _(n, t) {
  let r = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : Z;
  if (Ko(n, null), !Be(t)) return n;
  let i = t.length;
  for (; i--; ) {
    const u = t[i];
    n[typeof u == "string" ? r(u) : u] = !0;
  }
  return n;
}
function ir(n) {
  const t = [];
  for (let r = 0; r < n.length; r++) t[r] = B(n, r) ? n[r] : null;
  return t;
}
function Et(n) {
  const t = Re(null);
  for (const i of qo(n)) {
    var r = Yo(i, 2);
    const u = r[0], h = r[1];
    Be(h) ? t[u] = ir(h) : h && typeof h == "object" && h.constructor === Object ? t[u] = Et(h) : t[u] = h;
  }
  return t;
}
function Ke(n) {
  const t = Re(null), r = Xo(n);
  let i = r.length;
  for (; i--; ) t[r[i]] = n[r[i]];
  return t;
}
function lr(n) {
  switch (typeof n) {
    case "string":
      return n;
    case "number":
      return rr(n);
    case "boolean":
      return ar(n);
    case "bigint":
      return Pn ? Pn(n) : "0";
    case "symbol":
      return zn ? zn(n) : "Symbol()";
    case "undefined":
      return Xe(n);
    case "function":
    case "object": {
      if (n === null) return Xe(n);
      const t = n, r = Q(t, "toString");
      if (typeof r == "function") {
        const i = r(t);
        return typeof i == "string" ? i : Xe(i);
      }
      return Xe(n);
    }
    default:
      return Xe(n);
  }
}
function Q(n, t) {
  for (; n !== null; ) {
    const i = Zn(n, t);
    if (i) {
      if (i.get) return w(i.get);
      if (typeof i.value == "function") return w(i.value);
    }
    n = Kn(n);
  }
  function r() {
    return null;
  }
  return r;
}
function cr(n, t) {
  for (; n !== null; ) {
    const r = Zn(n, t);
    if (r) return r.get ? w(r.get) : null;
    n = Kn(n);
  }
  return null;
}
function ur(n) {
  if (!n) return !1;
  try {
    return I(n, ""), !0;
  } catch {
    return !1;
  }
}
const Fn = z([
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
]), Gt = z([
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
]), Wt = z([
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
]), dr = z([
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
]), Yt = z([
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
]), fr = z([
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
]), Un = z(["#text"]), Hn = z([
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
]), Vt = z([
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
]), Bn = z([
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
]), yt = z([
  "xlink:href",
  "xml:id",
  "xlink:title",
  "xml:space",
  "xmlns:xlink"
]), mr = D(/{{[\w\W]*|^[\w\W]*}}/g), pr = D(/<%[\w\W]*|^[\w\W]*%>/g), hr = D(/\${[\w\W]*/g), $n = D(/{{|}}|\${|<%|%>/), gr = D(/[{}%$<]+$/g), br = D(/[^\t\n\f\r ]/), jn = D(/\u0000/g), yr = D(/^data-[\-\w.\u00B7-\uFFFF]+$/), Tr = D(/^aria-[\-\w]+$/), Gn = D(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i), _r = D(/^(?:\w+script|data):/i), Er = D(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g), Ar = D(/^html$/i), xr = D(/^[a-z][.\w]*(-[.\w]+)+$/i), qt = D(/<[/\w!]/g), Sr = D(/<[/\w]/g), vr = D(/<[/\w]|^-?>|--!?>|<!-$/g), wr = D(/<\/no(script|embed|frames)/i), Wn = D(/\/>/i), Lr = D(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i), Rr = D(/^[\r\n\t ]+/);
function Or(n) {
  const t = n.getAttributes, r = n.getChildNodes, i = n.getParentNode, u = n.getShadowRoot, h = n.removeChild, T = n.MutationObserver, x = n.readNodeType, ne = n.readNodeName, k = n.isDocumentFragment, K = n.stripAttributeNode, W = n.isPatchLinkageAttribute, le = n.transformCase, xt = n.isAllowedAttribute, St = n.isSafeForXml, Je = n.getRemoved, de = n.createNodeIterator, J = n.sanitizeNode, $e = n.runShadowNodeHooks;
  let Y = null, V = null;
  const oe = function() {
    return {
      visitedNodes: Y,
      returnCounts: V
    };
  }, et = function() {
    Y = Tt(), V = tr();
  }, ee = function(f) {
    Y = f.visitedNodes, V = f.returnCounts;
  }, $ = function(f, m) {
    let E = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !1;
    const y = [f];
    for (; y.length > 0; ) {
      const F = y.pop();
      if (m(F) === !1) continue;
      if (E && x(F) === v.element) {
        const re = u(F);
        k(re) && y.push(re);
      }
      const N = r(F);
      if (N) for (let re = N.length - 1; re >= 0; --re) y.push(N[re]);
    }
  }, Te = function(f, m) {
    const E = t(f);
    if (E)
      for (let y = E.length - 1; y >= 0; --y) {
        const F = E[y], N = F && F.name;
        typeof N == "string" && !(m && xt(N)) && K(f, F, N);
      }
  }, _e = function(f) {
    $(f, (m) => {
      x(m) === v.element && Te(m, !0);
    });
  }, tt = function(f) {
    _e(f);
    const m = r(f);
    m && P(Qt(m), (E) => {
      try {
        h(f, E);
      } catch {
      }
    }), x(f) === v.element && Te(f, !1);
  }, fe = function(f) {
    const m = [];
    return $(f, (E) => {
      m.push(E);
    }, !0), m;
  }, vt = function(f) {
    let m = null;
    return T && P(f, (E) => {
      x(E) === v.element && le(ne(E)) === "selectedcontent" && (m = m || new T(() => {
      }), m.observe(E, { childList: !0 }));
    }), m;
  }, j = function(f) {
    P(f.takeRecords(), (m) => {
      P(m.addedNodes, _e), P(m.removedNodes, _e);
    }), f.disconnect();
  }, me = function(f, m) {
    const E = Tt();
    P(fe(f), (y) => {
      x(y) === v.element && _t(E, y);
    }), P(m, (y) => {
      x(y) === v.element && !He(E, y) && Te(y, !0);
    });
  }, Ne = function(f, m) {
    let E = !1;
    return P(Je(), (y) => {
      y.element && (E = E || y.element === f, _e(y.element));
    }), me(f, m), E;
  }, nt = function(f, m) {
    tt(f), Ne(f, m);
  }, Me = 8, ot = "the tree kept changing during in-place sanitization; refusing to return it", rt = function(f) {
    if (!Y) return;
    _t(Y, f);
    const m = Cn(V, f);
    if (m !== void 0) {
      if (m >= Me) throw ie(ot);
      kn(V, f, m + 1);
    }
  }, Ee = function(f) {
    Y && (er(Y, f), Cn(V, f) === void 0 && kn(V, f, 0));
  }, wt = function(f, m, E, y) {
    const F = de(f);
    let N;
    for (; N = F.nextNode(); )
      !He(y, N) || He(Y, N) || (m && $e(N), J(N, E));
  };
  return {
    saveTracking: oe,
    startTracking: et,
    restoreTracking: ee,
    markVisited: rt,
    unmarkVisited: Ee,
    neutralizeSubtree: _e,
    neutralizePatchLinkage: function(f) {
      St() && $(f, (m) => {
        const E = x(m);
        if (E === v.processingInstruction || E === v.comment && I(Sr, m.data)) {
          const y = m === f ? null : i(m);
          return y && (Oe(Je(), { element: m }), h(y, m)), !1;
        }
        if (E === v.element) {
          const y = m, F = le(ne(m));
          try {
            y.hasAttribute && y.hasAttribute("patchsrc") && y.removeAttribute("patchsrc"), y.hasAttribute && y.hasAttribute("for") && W("for", F) && y.removeAttribute("for");
          } catch {
          }
        }
        return !0;
      });
    },
    collectLiveNodes: fe,
    observeMirrorTargets: vt,
    neutralizeMirrorCopies: j,
    sanitizeUnvisitedNodes: function(f, m) {
      const E = Y;
      let y = null;
      const F = () => (y || (y = Tt(), P(m, (N) => {
        _t(y, N);
      })), y);
      for (let N = 0; ; N++) {
        const re = fe(f), R = [f];
        let je = !1;
        if (P(re, (pe) => {
          x(pe) === v.documentFragment ? Oe(R, pe) : !je && !He(E, pe) && (je = He(F(), pe));
        }), !je) return;
        if (N >= Me) throw ie(ot);
        P(R, (pe, Lt) => {
          wt(pe, Lt > 0, f, F());
        });
      }
    },
    neutralizeDiscarded: Ne,
    failClosed: nt
  };
}
const Dr = z(_({}, [
  "style",
  "script",
  "xmp",
  "iframe",
  "noembed",
  "noframes",
  "plaintext",
  "noscript"
])), Nr = z(_({}, ["textarea", "title"])), Mr = z(_({}, [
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
])), Ir = function() {
  return typeof window > "u" ? null : window;
}, Cr = function(t, r) {
  if (typeof t != "object" || typeof t.createPolicy != "function") return null;
  let i = null;
  const u = "data-tt-policy-suffix";
  r && r.hasAttribute(u) && (i = r.getAttribute(u));
  const h = "dompurify" + (i ? "#" + i : "");
  try {
    return t.createPolicy(h, {
      createHTML(T) {
        return T;
      },
      createScriptURL(T) {
        return T;
      }
    });
  } catch {
    return console.warn("TrustedTypes policy " + h + " could not be created."), null;
  }
}, Yn = function() {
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
  return B(t, r) && Be(t[r]) ? _(u.base ? Ke(u.base) : {}, t[r], u.transform) : i;
}, Xt = function(t, r, i) {
  const u = B(t, r) ? t[r] : void 0;
  return u && typeof u == "object" ? Et(u) : i;
};
function Jn() {
  let n = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : Ir();
  const t = (l) => Jn(l);
  if (t.version = "3.5.2", t.removed = [], !n || !n.document || n.document.nodeType !== v.document || !n.Element)
    return t.isSupported = !1, t;
  let r = n.document;
  const i = r, u = n.HTMLTemplateElement, h = n.Node, T = n.Element, x = n.NodeFilter, ne = n.DOMParser, k = n.MutationObserver, K = n.trustedTypes, W = T.prototype, le = Q(W, "removeChild"), xt = Q(W, "removeAttributeNode"), St = Q(W, "nextSibling"), Je = Q(W, "closest"), de = Q(W, "childNodes"), J = Q(W, "parentNode"), $e = Q(W, "shadowRoot"), Y = Q(W, "attributes"), V = h && h.prototype ? Q(h.prototype, "nodeType") : null, oe = h && h.prototype ? Q(h.prototype, "nodeName") : null, et = h && h.prototype ? Q(h.prototype, "ownerDocument") : null, ee = function(e) {
    return V ? V(e) : e.nodeType;
  }, $ = function(e) {
    return oe ? oe(e) : e.nodeName;
  }, Te = i.currentScript, _e = Te && oe && Z(oe(Te)) === "script" ? Te : null, tt = cr(W, "namespaceURI"), fe = function(e) {
    return tt ? tt(e) : e.namespaceURI;
  }, vt = function(e) {
    return ee(e) === v.element ? Y(e) : null;
  };
  if (typeof u == "function") {
    const l = r.createElement("template");
    l.content && l.content.ownerDocument && (r = l.content.ownerDocument);
  }
  let j, me = "", Ne, nt = !1, Me = 0;
  const ot = function() {
    if (Me > 0) throw ie('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.');
  }, rt = function(e, o) {
    ot(), Me++;
    try {
      return j[e](o);
    } finally {
      Me--;
    }
  }, Ee = function(e) {
    return rt("createHTML", e);
  }, wt = function(e) {
    return rt("createScriptURL", e);
  }, C = function(e) {
    return j && It ? Ee(e) : e;
  }, f = function() {
    return nt || (Ne = Cr(K, _e), nt = !0), Ne;
  }, m = r, E = m.implementation, y = m.createNodeIterator, F = m.createDocumentFragment, N = m.getElementsByTagName, re = i.importNode;
  let R = Yn();
  t.isSupported = !!E && typeof E.createDocument == "function";
  const je = mr, pe = pr, Lt = hr, no = yr, oo = Tr, ro = _r, ao = Er, so = xr;
  let rn = Gn, L = null;
  const Rt = _({}, [
    ...Fn,
    ...Gt,
    ...Wt,
    ...Yt,
    ...Un
  ]);
  let O = null;
  const Ot = _({}, [
    ...Hn,
    ...Vt,
    ...Bn,
    ...yt
  ]);
  let ae = null, Ge = null, an = null, We = null, at = null, sn = !0, Dt = !0, ln = !1, Nt = !0, ce = !1, Ae = !0, xe = !1, st = !1, it = null, lt = null, Mt = !1, Ie = !1, ct = !1, It = !1, cn = !0, un = !1;
  const dn = "user-content-";
  let Ct = !0, kt = !1, Se = null, Ce = !1, ve = null;
  const fn = _({}, [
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
  let mn = null;
  const pn = _({}, [
    "audio",
    "video",
    "img",
    "source",
    "image",
    "track"
  ]);
  let hn = null;
  const gn = _({}, [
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
  ]), ut = "http://www.w3.org/1998/Math/MathML", dt = "http://www.w3.org/2000/svg", te = "http://www.w3.org/1999/xhtml";
  let ke = te, bn = null;
  const io = _({}, [
    ut,
    dt,
    te
  ], jt), lo = z(_({}, [
    "mi",
    "mo",
    "mn",
    "ms",
    "mtext"
  ]));
  let Pt = null;
  const co = z(_({}, ["annotation-xml"]));
  let zt = null;
  const uo = z(Re(null)), fo = _({}, [
    "title",
    "style",
    "font",
    "a",
    "script"
  ]);
  let we = null;
  const mo = ["application/xhtml+xml", "text/html"], po = "text/html";
  let M = null, Ye = null, ft = null;
  const ho = r.createElement("form"), yn = function(e) {
    return e instanceof RegExp || e instanceof Function;
  }, mt = function() {
    let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    (!e || typeof e != "object") && (e = {}), e = Et(e), we = mo.indexOf(e.PARSER_MEDIA_TYPE) === -1 ? po : e.PARSER_MEDIA_TYPE, M = we === "application/xhtml+xml" ? jt : Z, L = ye(e, "ALLOWED_TAGS", Rt, { transform: M }), O = ye(e, "ALLOWED_ATTR", Ot, { transform: M }), bn = ye(e, "ALLOWED_NAMESPACES", io, { transform: jt }), hn = ye(e, "ADD_URI_SAFE_ATTR", gn, {
      transform: M,
      base: gn
    }), mn = ye(e, "ADD_DATA_URI_TAGS", pn, {
      transform: M,
      base: pn
    }), ve = ye(e, "FORBID_CONTENTS", fn, { transform: M }), Ge = ye(e, "FORBID_TAGS", Re(null), { transform: M }), an = ye(e, "FORBID_ATTR", Re(null), { transform: M }), Ce = B(e, "USE_PROFILES") ? e.USE_PROFILES && typeof e.USE_PROFILES == "object" ? Et(e.USE_PROFILES) : e.USE_PROFILES : !1, sn = e.ALLOW_ARIA_ATTR !== !1, Dt = e.ALLOW_DATA_ATTR !== !1, ln = e.ALLOW_UNKNOWN_PROTOCOLS || !1, Nt = e.ALLOW_SELF_CLOSE_IN_ATTR !== !1, ce = e.SAFE_FOR_TEMPLATES || !1, Ae = e.SAFE_FOR_XML !== !1, xe = e.WHOLE_DOCUMENT || !1, Ie = e.RETURN_DOM || !1, ct = e.RETURN_DOM_FRAGMENT || !1, It = e.RETURN_TRUSTED_TYPE || !1, Mt = e.FORCE_BODY || !1, cn = e.SANITIZE_DOM !== !1, un = e.SANITIZE_NAMED_PROPS || !1, Ct = e.KEEP_CONTENT !== !1, kt = e.IN_PLACE || !1, rn = ur(e.ALLOWED_URI_REGEXP) ? e.ALLOWED_URI_REGEXP : Gn, ke = typeof e.NAMESPACE == "string" ? e.NAMESPACE : te, Pt = Xt(e, "MATHML_TEXT_INTEGRATION_POINTS", lo), zt = Xt(e, "HTML_INTEGRATION_POINTS", co);
    const o = Xt(e, "CUSTOM_ELEMENT_HANDLING", uo);
    if (ae = Re(null), B(o, "tagNameCheck") && yn(o.tagNameCheck) && (ae.tagNameCheck = o.tagNameCheck), B(o, "attributeNameCheck") && yn(o.attributeNameCheck) && (ae.attributeNameCheck = o.attributeNameCheck), B(o, "allowCustomizedBuiltInElements") && typeof o.allowCustomizedBuiltInElements == "boolean" && (ae.allowCustomizedBuiltInElements = o.allowCustomizedBuiltInElements), D(ae), ce && (Dt = !1), ct && (Ie = !0), Ce && ((B(e, "ALLOWED_TAGS") || B(e, "ALLOWED_ATTR")) && typeof console < "u" && typeof console.warn == "function" && console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together."), L = _({}, Un), O = Re(null), Ce.html === !0 && (_(L, Fn), _(O, Hn)), Ce.svg === !0 && (_(L, Gt), _(O, Vt), _(O, yt)), Ce.svgFilters === !0 && (_(L, Wt), _(O, Vt), _(O, yt)), Ce.mathMl === !0 && (_(L, Yt), _(O, Bn), _(O, yt))), We = null, at = null, B(e, "ADD_TAGS") && (typeof e.ADD_TAGS == "function" ? We = e.ADD_TAGS : Be(e.ADD_TAGS) && (L === Rt && (L = Ke(L)), _(L, e.ADD_TAGS, M))), B(e, "ADD_ATTR") && (typeof e.ADD_ATTR == "function" ? at = e.ADD_ATTR : Be(e.ADD_ATTR) && (O === Ot && (O = Ke(O)), _(O, e.ADD_ATTR, M))), B(e, "ADD_FORBID_CONTENTS") && Be(e.ADD_FORBID_CONTENTS) && (ve === fn && (ve = Ke(ve)), _(ve, e.ADD_FORBID_CONTENTS, M)), Ct && (L["#text"] = !0), xe && _(L, [
      "html",
      "head",
      "body"
    ]), L.table && (L.tbody = !0, delete Ge.tbody), e.TRUSTED_TYPES_POLICY) {
      if (typeof e.TRUSTED_TYPES_POLICY.createHTML != "function") throw ie('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
      if (typeof e.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw ie('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
      const a = j;
      j = e.TRUSTED_TYPES_POLICY;
      try {
        me = Ee("");
      } catch (s) {
        throw j = a, s;
      }
    } else e.TRUSTED_TYPES_POLICY === null ? (j = void 0, me = "") : (j === void 0 && (j = f()), j && typeof me == "string" && (me = Ee("")));
    Ye = z(e);
  }, Tn = _({}, [
    ...Gt,
    ...Wt,
    ...dr
  ]), _n = _({}, [...Yt, ...fr]), go = function(e, o, a) {
    return o === te ? e === "svg" : o === ut ? e === "svg" && (a === "annotation-xml" || Pt[a]) : !!Tn[e];
  }, bo = function(e, o, a) {
    return o === te ? e === "math" : o === dt ? e === "math" && zt[a] : !!_n[e];
  }, yo = function(e, o, a) {
    return o === dt && !zt[a] || o === ut && !Pt[a] ? !1 : !_n[e] && (fo[e] || !Tn[e]);
  }, To = function(e) {
    const o = fe(e), a = Z($(e)), s = J(e);
    let p = ke, g = "template";
    return s && ee(s) === v.element && (p = fe(s), g = Z($(s))), bn[o] ? o === dt ? go(a, p, g) : o === ut ? bo(a, p, g) : o === te ? yo(a, p, g) : we === "application/xhtml+xml" : !1;
  }, he = function(e) {
    Oe(t.removed, { element: e }), U.unmarkVisited(e);
    const o = e ? J(e) : null;
    if (!o) throw ie("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
    le(o, e);
  }, En = function(e, o, a) {
    try {
      xt(e, o);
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
    }), a) En(o, a, e);
    else try {
      o.removeAttribute(e);
    } catch {
    }
    if (e === "is")
      if (Ie || ct) try {
        he(o);
      } catch {
      }
      else try {
        o.setAttribute(e, "");
      } catch {
      }
  }, An = function(e, o) {
    return Ae ? e === "patchsrc" ? !0 : e === "for" && o !== "label" && o !== "output" : !1;
  }, U = Or({
    getAttributes: Y,
    getChildNodes: de,
    getParentNode: J,
    getShadowRoot: $e,
    removeChild: le,
    MutationObserver: k,
    readNodeType: ee,
    readNodeName: $,
    isDocumentFragment: (l) => ze(l),
    stripAttributeNode: En,
    isPatchLinkageAttribute: An,
    transformCase: (l) => M(l),
    isAllowedAttribute: (l) => !!O[M(l)],
    isSafeForXml: () => Ae,
    getRemoved: () => t.removed,
    createNodeIterator: (l) => Ve(l),
    sanitizeNode(l, e) {
      bt(l, e);
    },
    runShadowNodeHooks(l) {
      se(R.uponSanitizeShadowNode, l, null);
    }
  }), _o = function(e) {
    const o = de(e)[0];
    o && Z($(o)) === "remove" && he(o);
  }, xn = function(e) {
    let o = null, a = null;
    if (Mt) e = "<remove></remove>" + e;
    else {
      const g = nr(e, Rr);
      a = g && g[0];
    }
    we === "application/xhtml+xml" && ke === te && (e = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + e + "</body></html>");
    const s = j ? Ee(e) : e;
    if (ke === te) try {
      o = new ne().parseFromString(s, we);
    } catch {
    }
    if (!o || !o.documentElement) {
      o = E.createDocument(ke, "template", null);
      try {
        o.documentElement.innerHTML = s;
      } catch {
      }
    }
    const p = o.body || o.documentElement;
    return Mt && _o(p), e && a && p.insertBefore(r.createTextNode(a), p.childNodes[0] || null), ke === te ? N.call(o, xe ? "html" : "body")[0] : xe ? o.documentElement : p;
  }, Ve = function(e) {
    let o = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
    const a = et ? et(e) : e.ownerDocument;
    return y.call(a || e, e, (o ? 0 : x.SHOW_ELEMENT) | x.SHOW_COMMENT | x.SHOW_TEXT | x.SHOW_PROCESSING_INSTRUCTION | x.SHOW_CDATA_SECTION, null);
  }, pt = function(e) {
    return e = Ue(e, je, " "), e = Ue(e, pe, " "), e = Ue(e, Lt, " "), e;
  }, Ft = function(e) {
    var o;
    Ut(e);
    const a = (o = e.querySelectorAll) === null || o === void 0 ? void 0 : o.call(e, "template");
    a && P(a, (s) => {
      ze(s.content) && Ft(s.content);
    });
  }, Eo = "table,tbody,thead,tfoot,tr,colgroup", Ao = "caption caption,caption col,caption colgroup,caption tbody,caption td,caption tfoot,caption th,caption thead,caption tr,td caption,td col,td colgroup,td tbody,td td,td tfoot,td th,td thead,td tr,th caption,th col,th colgroup,th tbody,th td,th tfoot,th th,th thead,th tr", xo = _({}, [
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
  ]), So = function(e) {
    var o;
    if (we === "application/xhtml+xml") return;
    const a = (o = e.querySelectorAll) === null || o === void 0 ? void 0 : o.call(e, Eo);
    !a || a.length === 0 || P(a, (s) => {
      P(Qt(de(s)), (p) => {
        const g = ee(p);
        if (!(g === v.text ? I(br, p.data) : g === v.element && !xo[Z($(p))])) return;
        let d = s;
        for (; d && Z($(d)) !== "table"; ) d = d === e ? null : J(d);
        const b = d && d !== e ? J(d) : null;
        if (b) try {
          b.insertBefore(p, d);
        } catch {
        }
      });
    });
  }, vo = function(e) {
    var o;
    if (we === "application/xhtml+xml") return !1;
    const a = (o = e.querySelectorAll) === null || o === void 0 ? void 0 : o.call(e, Ao);
    if (!a || a.length === 0) return !1;
    let s = !1;
    return P(a, (p) => {
      if (s) return;
      const g = J(p), d = g && ee(g) === v.element ? Je(g, "table,caption,td,th") : null;
      d && Z($(d)) !== "table" && (s = !0);
    }), s;
  }, wo = "{}%$<", Lo = "{}%>", Ro = function(e, o) {
    return H(e, "{") !== -1 && H(o, "{") !== -1 || H(e, "}") !== -1 && H(o, "}") !== -1 || H(e, "$") !== -1 && H(o, "{") !== -1 || H(e, "<") !== -1 && H(o, "%") !== -1 || H(e, "%") !== -1 && H(o, ">") !== -1;
  }, Ut = function(e) {
    So(e), e.normalize();
    const o = Ve(e, !0);
    let a = null;
    const s = [];
    let p = "", g = "", d = o.nextNode();
    for (; d; ) {
      let b = d.data;
      if (I(jn, b) && (b = Ue(b, jn, ""), d.data = b), I($n, b) && (b = pt(b), d.data = b), b && ee(d) === v.text) {
        const ge = b[0], Le = b.slice(-1);
        if (H(wo, Le) !== -1 && (p += Le, Oe(s, d)), H(Lo, ge) !== -1 && (g += ge), a) {
          const q = a.data, ue = q[q.length - 1] + b[0];
          I($n, ue) && (a.data = pt(q + b[0]));
        }
        a = d;
      }
      d = o.nextNode();
    }
    Ro(p, g) && vo(e) && P(s, (b) => {
      b.data = Ue(b.data, gr, "");
    });
  }, ht = function(e) {
    const o = oe ? oe(e) : null;
    return typeof o != "string" || M(o) !== "form" ? !1 : typeof e.nodeName != "string" || typeof e.textContent != "string" || typeof e.removeChild != "function" || e.attributes !== Y(e) || typeof e.removeAttribute != "function" || typeof e.removeAttributeNode != "function" || typeof e.getAttributeNode != "function" || typeof e.setAttribute != "function" || typeof e.namespaceURI != "string" || typeof e.insertBefore != "function" || typeof e.hasChildNodes != "function" || e.nodeType !== V(e) || e.childNodes !== de(e);
  }, Sn = function(e) {
    if (!V || typeof e != "object" || e === null) return null;
    try {
      const o = V(e);
      return typeof o == "number" ? o : null;
    } catch {
      return null;
    }
  }, ze = function(e) {
    return Sn(e) === v.documentFragment;
  }, Fe = function(e) {
    return Sn(e) !== null;
  };
  function se(l, e, o) {
    l.length !== 0 && P(l, (a) => {
      a.call(t, e, o, Ye);
    });
  }
  const Oo = function(e, o) {
    const a = !!Mr[o], s = !!Dr[o];
    return !a && !s && !Nr[o] || fe(e) !== te ? !1 : a ? e.hasChildNodes() : Fe(e.firstElementChild) ? !0 : s && typeof e.textContent == "string" && I(qt, e.textContent);
  }, Do = function(e, o, a, s) {
    return !!(Ae && a === v.element && !(o === "body" && J(e) === s) && e.hasChildNodes() && !Fe(e.firstElementChild) && I(qt, e.textContent) && I(qt, e.innerHTML) || Ae && a === v.element && Oo(e, o) || a === v.processingInstruction || Ae && a === v.comment && I(vr, e.data));
  }, gt = function(e, o) {
    if (e instanceof RegExp) return I(e, o);
    if (e instanceof Function) {
      for (var a = arguments.length, s = new Array(a > 2 ? a - 2 : 0), p = 2; p < a; p++) s[p - 2] = arguments[p];
      return !!e(o, ...s);
    }
    return !1;
  }, No = function(e, o, a) {
    if (!Ge[o] && Ln(o) && gt(ae.tagNameCheck, o)) return !1;
    if (Ct && !ve[o] && !ve[Z(o)]) {
      const s = J(e), p = de(e);
      if (p && s && e !== a) {
        const g = p.length;
        for (let d = g - 1; d >= 0; --d) s.insertBefore(p[d], St(e));
      }
    }
    return he(e), !0;
  }, vn = function(e, o, a, s) {
    return e.length === 0 ? o : o === a || o === s ? Ke(o) : o;
  }, qe = function(e, o) {
    return e === o || J(e) !== null ? !1 : (kt && U.neutralizeSubtree(e), U.unmarkVisited(e), !0);
  }, Mo = function(e, o) {
    if (U.markVisited(e), se(R.beforeSanitizeElements, e, null), qe(e, o)) return !0;
    if (ht(e))
      return he(e), !0;
    const a = M($(e)), s = ee(e);
    if (L = vn(R.uponSanitizeElement, L, Rt, it), se(R.uponSanitizeElement, e, {
      tagName: a,
      allowedTags: L
    }), qe(e, o)) return !0;
    if (Do(e, a, s, o))
      return he(e), !0;
    if ((Ge[a] || !L[a] && !(We && We(a))) && No(e, a, o)) return !0;
    if (s === v.element && !To(e) || (a === "noscript" || a === "noembed" || a === "noframes") && I(wr, e.innerHTML))
      return he(e), !0;
    if (ce && s === v.text) {
      const p = e.textContent, g = pt(p);
      p !== g && (Oe(t.removed, { element: e.cloneNode() }), e.textContent = g);
    }
    return se(R.afterSanitizeElements, e, null), qe(e, o);
  }, wn = function(e, o, a) {
    if (an[o] || An(o, e) || cn && (o === "id" || o === "name") && (a in r || a in ho)) return !1;
    if (Dt && I(no, o) || sn && I(oo, o)) return !0;
    if (!(O[o] || at && at(o, e))) return Ln(e) && gt(ae.tagNameCheck, e) && gt(ae.attributeNameCheck, o, e) || o === "is" && ae.allowCustomizedBuiltInElements && gt(ae.tagNameCheck, a);
    if (hn[o]) return !0;
    const s = Ue(a, ao, "");
    return I(rn, s) || (o === "src" || o === "xlink:href" || o === "href") && e !== "script" && H(a, "data:") === 0 && mn[e] || ln && !I(ro, s) ? !0 : !a;
  }, Io = _({}, [
    "annotation-xml",
    "color-profile",
    "font-face",
    "font-face-format",
    "font-face-name",
    "font-face-src",
    "font-face-uri",
    "missing-glyph"
  ]), Ln = function(e) {
    return !Io[Z(e)] && I(so, e);
  }, Co = function(e, o, a, s) {
    if (j && typeof K == "object" && typeof K.getAttributeType == "function" && !a) switch (K.getAttributeType(e, o)) {
      case "TrustedHTML":
        return Ee(s);
      case "TrustedScriptURL":
        return wt(s);
    }
    return s;
  }, ko = function(e, o, a, s) {
    try {
      return a ? e.setAttributeNS(a, o, s) : e.setAttribute(o, s), ht(e) ? (he(e), !1) : !0;
    } catch {
      return Pe(o, e), !1;
    }
  }, Rn = function(e, o) {
    return Ae && I(Lr, o) ? !0 : Z(e) === "attributename" && H(o, "href") !== -1;
  }, Po = function(e, o) {
    if (se(R.beforeSanitizeAttributes, e, null), qe(e, o)) return;
    const a = vt(e);
    if (!a || ht(e)) return;
    O = vn(R.uponSanitizeAttribute, O, Ot, lt);
    const s = {
      attrName: "",
      attrValue: "",
      keepAttr: !0,
      allowedAttributes: O,
      forceKeepAttr: void 0
    };
    let p = a.length;
    const g = M($(e));
    for (; p--; ) {
      const d = a[p];
      if (!d) continue;
      const b = d.name, ge = d.namespaceURI, Le = d.value, q = M(b), ue = Le;
      let S = b === "value" ? ue : or(ue), be = !1;
      if (s.attrName = q, s.attrValue = S, s.keepAttr = !0, s.forceKeepAttr = void 0, se(R.uponSanitizeAttribute, e, s), S = s.attrValue, un && (q === "id" || q === "name") && H(S, dn) !== 0 && (Pe(b, e, d), S = dn + S, be = !0), Rn(b, S)) {
        Pe(b, e, d);
        continue;
      }
      if (!s.forceKeepAttr) {
        if (!s.keepAttr) {
          Pe(b, e, d);
          continue;
        }
        if (!Nt && I(Wn, S)) {
          Pe(b, e, d);
          continue;
        }
        if (ce && (S = pt(S)), !wn(g, q, S)) {
          Pe(b, e, d);
          continue;
        }
        S = Co(g, q, ge, S), S !== ue && ko(e, b, ge, S) && be && In(t.removed);
      }
    }
    se(R.afterSanitizeAttributes, e, null), qe(e, o);
  }, bt = function(e, o) {
    Mo(e, o), Po(e, o), ze(e.content) && Ht(e.content);
  }, On = function(e) {
    var o;
    if (!L.selectedcontent && !We) return;
    const a = (o = e.querySelectorAll) === null || o === void 0 ? void 0 : o.call(e, "selectedcontent");
    !a || a.length === 0 || P(Qt(a), (s) => {
      const p = Ve(s);
      let g = p.nextNode();
      for (; g = p.nextNode(); ) bt(g, s);
    });
  }, Dn = function(e) {
    return Se !== null && He(Se, e);
  }, Ht = function(e) {
    Se && _t(Se, e);
    let o = null;
    const a = Ve(e);
    for (se(R.beforeSanitizeShadowDOM, e, null); o = a.nextNode(); )
      if (se(R.uponSanitizeShadowNode, o, null), bt(o, e), ee(o) === v.element) {
        const s = $e(o);
        ze(s) && !Dn(s) && (Bt(s), Ht(s));
      }
    On(e), ce && Ut(e), se(R.afterSanitizeShadowDOM, e, null);
  }, Bt = function(e) {
    const o = [{
      node: e,
      shadow: null
    }];
    for (; o.length > 0; ) {
      const a = o.pop();
      if (a.shadow) {
        Dn(a.shadow) || Ht(a.shadow);
        continue;
      }
      const s = a.node, p = ee(s) === v.element, g = de(s);
      if (g) for (let d = g.length - 1; d >= 0; --d) o.push({
        node: g[d],
        shadow: null
      });
      if (p) {
        const d = oe ? oe(s) : null;
        if (typeof d == "string" && M(d) === "template") {
          const b = s.content;
          ze(b) && o.push({
            node: b,
            shadow: null
          });
        }
      }
      if (p) {
        const d = $e(s);
        ze(d) && o.push({
          node: null,
          shadow: d
        }, {
          node: d,
          shadow: null
        });
      }
    }
  }, zo = function(e) {
    let o = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, a = null, s = null, p = null, g = null;
    if (e || (e = ""), typeof e != "string" && !Fe(e) && (e = lr(e), typeof e != "string"))
      throw ie("dirty is not a string, aborting");
    if (!t.isSupported) return e;
    st ? (L = it, O = lt) : mt(o), ft = Ye, t.removed = [];
    const d = kt && typeof e != "string" && Fe(e);
    let b = [];
    const ge = U.saveTracking();
    if (Se = Fe(e) ? Tt() : null, d) {
      U.neutralizePatchLinkage(e), b = U.collectLiveNodes(e);
      const S = $(e);
      if (typeof S == "string") {
        const be = M(S);
        if (!L[be] || Ge[be])
          throw U.failClosed(e, b), ie("root node is forbidden and cannot be sanitized in-place");
      }
      if (ht(e))
        throw U.failClosed(e, b), ie("root node is clobbered and cannot be sanitized in-place");
      U.startTracking();
    } else if (Fe(e)) {
      a = xn("<!---->");
      const S = a.ownerDocument;
      s = S.importNode(e, !0);
      const be = s.nodeType === v.element && fe(s) === te;
      be && S.body && s.nodeName === "BODY" ? (S.documentElement.replaceChild(s, S.body), a = s) : be && s.nodeName === "HTML" ? (S.replaceChild(s, S.documentElement), a = s) : a.appendChild(s), Bt(a);
    } else {
      if (!Ie && !ce && !xe && e.indexOf("<") === -1) return C(e);
      if (a = xn(e), !a) return Ie ? null : It ? me : "";
    }
    const Le = d ? e : a;
    let q = null;
    try {
      d && (q = U.observeMirrorTargets(b), Bt(e));
      const S = Ve(Le);
      for (; p = S.nextNode(); ) bt(p, Le);
      d ? U.sanitizeUnvisitedNodes(e, b) : On(a);
    } catch (S) {
      throw d && U.failClosed(e, b), S;
    } finally {
      q && U.neutralizeMirrorCopies(q), U.restoreTracking(ge);
    }
    if (d) {
      if (U.neutralizeDiscarded(e, b)) throw ie("a node selected for removal could not be safely returned; refusing to sanitize in place");
      return ce && Ft(e), e;
    }
    if (Ie) {
      if (ce && Ft(a), ct)
        for (g = F.call(a.ownerDocument); a.firstChild; ) g.appendChild(a.firstChild);
      else g = a;
      return (O.shadowroot || O.shadowrootmode) && (g = re.call(i, g, !0)), g;
    }
    ce && Ut(a);
    let ue = xe ? a.outerHTML : a.innerHTML;
    return xe && L["!doctype"] && a.ownerDocument && a.ownerDocument.doctype && a.ownerDocument.doctype.name && I(Ar, a.ownerDocument.doctype.name) && (ue = "<!DOCTYPE " + a.ownerDocument.doctype.name + `>
` + ue), C(ue);
  };
  return t.sanitize = function(l) {
    let e = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    const o = ft, a = L, s = O, p = t.removed, g = Se;
    ft = null;
    try {
      return zo(l, e);
    } finally {
      ft = o, Se = g, o && (st || mt(o), L = a, O = s, t.removed = p);
    }
  }, t.setConfig = function() {
    let l = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    mt(l), st = !0, it = L, lt = O;
  }, t.clearConfig = function() {
    Ye = null, st = !1, it = null, lt = null, j = Ne, me = "";
  }, t.isValidAttribute = function(l, e, o) {
    Ye || mt({});
    const a = M(l), s = M(e);
    return typeof o == "string" && (Rn(e, o) || !Nt && I(Wn, o)) ? !1 : wn(a, s, o);
  }, t.addHook = function(l, e) {
    typeof e == "function" && B(R, l) && Oe(R[l], e);
  }, t.removeHook = function(l, e) {
    if (B(R, l)) {
      if (e !== void 0) {
        const o = Qo(R[l], e);
        return o === -1 ? void 0 : Jo(R[l], o, 1)[0];
      }
      return In(R[l]);
    }
  }, t.removeHooks = function(l) {
    B(R, l) && (R[l] = []);
  }, t.removeAllHooks = function() {
    R = Yn();
  }, t;
}
var kr = Jn();
const c = {
  user: null,
  mailboxes: [],
  activeMailbox: null,
  activeFolder: "inbox",
  messages: [],
  activeMessageId: null,
  searchQuery: "",
  unsubscribeMessages: null,
  replyContext: null,
  pendingAttachments: []
}, A = (n) => {
  const t = document.getElementById(n);
  if (!t) throw new Error(`Elemento #${n} não encontrado.`);
  return t;
};
function G(n) {
  return n.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function Pr(n) {
  if (!n) return "";
  const t = new Date(n);
  if (Number.isNaN(t.getTime())) return "";
  const r = /* @__PURE__ */ new Date();
  return t.getDate() === r.getDate() && t.getMonth() === r.getMonth() && t.getFullYear() === r.getFullYear() ? t.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }) : t.toLocaleDateString("pt-BR", { day: "2-digit", month: "short" });
}
function Jt(n) {
  return n < 1024 ? `${n} B` : n < 1024 * 1024 ? `${(n / 1024).toFixed(1)} KB` : `${(n / (1024 * 1024)).toFixed(1)} MB`;
}
function X(n, t = !1) {
  const r = A("wm-status-banner");
  if (!n) {
    r.classList.add("hidden");
    return;
  }
  r.textContent = n, r.className = t ? "px-4 py-2 text-sm bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-200 border-b border-red-200 dark:border-red-800" : "px-4 py-2 text-sm bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200 border-b border-emerald-200 dark:border-emerald-800", window.setTimeout(() => r.classList.add("hidden"), 5e3);
}
function zr() {
  const n = A("wm-mailbox-select");
  if (n.innerHTML = "", c.mailboxes.length === 0) {
    const t = document.createElement("option");
    t.value = "", t.textContent = "Nenhuma caixa vinculada", n.appendChild(t), n.disabled = !0;
    return;
  }
  n.disabled = !1;
  for (const t of c.mailboxes) {
    const r = document.createElement("option");
    r.value = t.address, r.textContent = t.displayName ? `${t.displayName} (${t.address})` : t.address, t.address === c.activeMailbox && (r.selected = !0), n.appendChild(r);
  }
}
function eo() {
  const n = c.messages.filter((r) => r.folder === "inbox" && !r.isRead).length, t = c.messages.filter((r) => r.folder === "drafts").length;
  A("wm-count-inbox").textContent = n > 0 ? String(n) : "", A("wm-count-drafts").textContent = t > 0 ? String(t) : "", document.querySelectorAll("[data-folder]").forEach((r) => {
    r.classList.toggle("active", r.dataset.folder === c.activeFolder);
  });
}
function Fr() {
  const n = c.searchQuery.trim().toLowerCase();
  return c.messages.filter((t) => t.folder !== c.activeFolder ? !1 : n ? [
    t.subject,
    t.from?.name || "",
    t.from?.address || "",
    t.snippet || "",
    ...(t.to || []).map((i) => i.address)
  ].join(" ").toLowerCase().includes(n) : !0);
}
function Qe() {
  const n = A("wm-message-list"), t = Fr();
  if (!c.activeMailbox) {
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
    const i = r.id === c.activeMessageId, u = !r.isRead && r.folder === "inbox", h = r.folder === "sent" ? `Para: ${r.to.map((x) => x.address).join(", ")}` : r.from.name || r.from.address, T = r.attachments?.length ? `<i class="fas fa-paperclip text-xs opacity-60 ml-1" title="${r.attachments.length} anexo(s)"></i>` : "";
    return `
        <button
          type="button"
          data-msg-id="${G(r.id || "")}"
          class="webmail-list-item w-full text-left px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-800/70 ${u ? "unread bg-blue-50/40 dark:bg-blue-950/20" : ""} ${i ? "active" : ""}"
        >
          <div class="flex items-center justify-between gap-2 mb-1">
            <span class="truncate text-sm ${u ? "font-bold text-gray-900 dark:text-white" : "font-medium text-gray-700 dark:text-gray-300"}">
              ${G(h)}
            </span>
            <span class="text-xs text-gray-400 shrink-0">${Pr(r.receivedAt || r.sentAt || r.createdAt)}</span>
          </div>
          <div class="flex items-center justify-between gap-1">
            <span class="truncate text-sm ${u ? "font-semibold text-gray-900 dark:text-white" : "text-gray-600 dark:text-gray-300"}">
              ${G(r.subject || "(Sem assunto)")}
            </span>
            ${T}
          </div>
          <p class="truncate text-xs text-gray-500 dark:text-gray-400 mt-0.5">${G(r.snippet || "")}</p>
        </button>
      `;
  }).join(""), n.querySelectorAll("[data-msg-id]").forEach((r) => {
    r.addEventListener("click", () => {
      const i = r.dataset.msgId;
      i && Ur(i);
    });
  });
}
function At() {
  const n = A("wm-reading-pane"), t = c.messages.find((u) => u.id === c.activeMessageId);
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
  const r = t.htmlBody ? kr.sanitize(t.htmlBody, { USE_PROFILES: { html: !0 } }) : "", i = t.attachments?.length ? `
      <div class="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
        <p class="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">
          Anexos (${t.attachments.length})
        </p>
        <div class="flex flex-wrap gap-2">
          ${t.attachments.map(
    (u) => u.downloadUrl ? `<a href="${G(u.downloadUrl)}" target="_blank" rel="noopener noreferrer"
                     class="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 text-xs">
                     <i class="fas fa-paperclip text-blue-500"></i>
                     <span>${G(u.filename)}</span>
                     <span class="text-gray-400">(${Jt(u.size)})</span>
                   </a>` : `<span class="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-xs opacity-70">
                     <i class="fas fa-paperclip"></i>
                     <span>${G(u.filename)} (${Jt(u.size)})</span>
                   </span>`
  ).join("")}
        </div>
      </div>
    ` : "";
  if (n.innerHTML = `
    <div class="p-6 flex flex-col h-full overflow-y-auto">
      <div class="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-gray-200 dark:border-gray-700">
        <div>
          <h2 class="text-xl font-bold text-gray-900 dark:text-white">${G(t.subject || "(Sem assunto)")}</h2>
          <div class="mt-2 text-sm text-gray-600 dark:text-gray-300 space-y-0.5">
            <p><span class="font-semibold">De:</span> ${G(t.from.name ? `${t.from.name} <${t.from.address}>` : t.from.address)}</p>
            <p><span class="font-semibold">Para:</span> ${G(t.to.map((u) => u.address).join(", "))}</p>
            ${t.cc?.length ? `<p><span class="font-semibold">Cc:</span> ${G(t.cc.map((u) => u.address).join(", "))}</p>` : ""}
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

      <div class="mt-5 flex-1">
        ${r ? '<iframe id="wm-html-frame" class="webmail-iframe" sandbox="allow-popups allow-popups-to-escape-sandbox"></iframe>' : `<pre class="whitespace-pre-wrap font-sans text-sm leading-relaxed text-gray-800 dark:text-gray-200">${G(t.textBody || "")}</pre>`}
      </div>

      ${i}
    </div>
  `, r) {
    const u = document.getElementById("wm-html-frame");
    u && (u.srcdoc = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>body{font-family:Inter,system-ui,sans-serif;font-size:14px;line-height:1.5;color:#1e293b;padding:16px;margin:0;}img{max-width:100%;height:auto;}</style></head><body>${r}</body></html>`);
  }
  document.getElementById("wm-reply-btn")?.addEventListener("click", () => en("reply", t)), document.getElementById("wm-forward-btn")?.addEventListener("click", () => en("forward", t)), document.getElementById("wm-trash-btn")?.addEventListener("click", () => void Hr(t));
}
async function Ur(n) {
  c.activeMessageId = n, Qe(), At();
  const t = c.messages.find((r) => r.id === n);
  if (t && !t.isRead && c.activeMailbox)
    try {
      await qn(Xn(De, "mailboxes", c.activeMailbox, "messages", n), {
        isRead: !0
      });
    } catch (r) {
      console.error("Erro ao marcar como lido:", r);
    }
}
async function Hr(n) {
  if (!c.activeMailbox || !n.id) return;
  const t = Xn(De, "mailboxes", c.activeMailbox, "messages", n.id);
  try {
    if (n.folder === "trash") {
      if (!window.confirm("Excluir permanentemente esta mensagem?")) return;
      await jo(t), X("Mensagem excluída permanentemente.");
    } else
      await qn(t, { folder: "trash" }), X("Mensagem movida para a Lixeira.");
    c.activeMessageId = null, At();
  } catch (r) {
    console.error(r), X("Erro ao atualizar mensagem.", !0);
  }
}
function to(n) {
  c.unsubscribeMessages && (c.unsubscribeMessages(), c.unsubscribeMessages = null);
  const t = Zt(
    Ze(De, "mailboxes", n, "messages"),
    Bo("createdAt", "desc")
  );
  c.unsubscribeMessages = $o(
    t,
    (r) => {
      c.messages = r.docs.map((i) => ({ id: i.id, ...i.data() })), eo(), Qe(), c.activeMessageId && !c.messages.some((i) => i.id === c.activeMessageId) && (c.activeMessageId = null), At();
    },
    (r) => {
      console.error("Erro ao carregar mensagens:", r), X("Erro ao carregar mensagens da caixa selecionada.", !0);
    }
  );
}
async function Br(n) {
  try {
    const t = /* @__PURE__ */ new Map(), r = n.email.toLowerCase();
    (n.role || "").toLowerCase() === "admin" ? (await $t(Ze(De, "mailboxes"))).forEach((h) => {
      const T = h.data();
      T.active !== !1 && t.set(h.id, { ...T, address: h.id });
    }) : ((await $t(
      Zt(Ze(De, "mailboxes"), Nn("owners", "array-contains", n.uid))
    )).forEach((T) => {
      const x = T.data();
      x.active !== !1 && t.set(T.id, { ...x, address: T.id });
    }), (await $t(
      Zt(Ze(De, "mailboxes"), Nn("owners", "array-contains", r))
    )).forEach((T) => {
      const x = T.data();
      x.active !== !1 && t.set(T.id, { ...x, address: T.id });
    })), c.mailboxes = Array.from(t.values()).sort(
      (u, h) => u.address.localeCompare(h.address)
    ), !c.activeMailbox && c.mailboxes.length > 0 && (c.activeMailbox = c.mailboxes[0].address), zr(), c.activeMailbox ? to(c.activeMailbox) : Qe();
  } catch (t) {
    console.error("Erro ao carregar caixas de e-mail:", t), X("Não foi possível carregar suas caixas de e-mail.", !0);
  }
}
function nn() {
  const n = A("wm-compose-attachments-list");
  if (c.pendingAttachments.length === 0) {
    n.innerHTML = "";
    return;
  }
  n.innerHTML = c.pendingAttachments.map(
    (t, r) => `
      <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-gray-100 dark:bg-gray-700 text-xs">
        <i class="fas fa-paperclip text-blue-500"></i>
        ${G(t.filename)} (${Jt(t.size)})
        <button type="button" data-remove-att="${r}" class="text-red-500 hover:text-red-700 ml-1">&times;</button>
      </span>
    `
  ).join(""), n.querySelectorAll("[data-remove-att]").forEach((t) => {
    t.addEventListener("click", () => {
      const r = Number(t.dataset.removeAtt);
      c.pendingAttachments.splice(r, 1), nn();
    });
  });
}
function en(n = "new", t) {
  if (!c.activeMailbox) {
    X("Nenhuma caixa de e-mail vinculada para enviar.", !0);
    return;
  }
  c.pendingAttachments = [], nn(), c.replyContext = null;
  const r = A("wm-compose-to"), i = A("wm-compose-cc"), u = A("wm-compose-subject"), h = A("wm-compose-body"), T = A("wm-compose-from");
  T.textContent = c.activeMailbox, i.value = "", n === "reply" && t ? (r.value = t.from.address, u.value = /^re:/i.test(t.subject) ? t.subject : `Re: ${t.subject}`, h.value = `

--- Em ${new Date(t.createdAt).toLocaleString("pt-BR")}, ${t.from.address} escreveu: ---
${t.textBody || ""}`, c.replyContext = {
    inReplyTo: t.messageIdHeader,
    threadId: t.threadId,
    references: [...t.references ?? [], ...t.messageIdHeader ? [t.messageIdHeader] : []]
  }) : n === "forward" && t ? (r.value = "", u.value = /^fwd:/i.test(t.subject) ? t.subject : `Fwd: ${t.subject}`, h.value = `

--- Mensagem encaminhada ---
De: ${t.from.address}
Assunto: ${t.subject}

${t.textBody || ""}`) : (r.value = "", u.value = "", h.value = ""), A("wm-compose-modal").classList.remove("hidden"), A("wm-compose-modal").classList.add("flex");
}
function on() {
  const n = A("wm-compose-modal");
  n.classList.add("hidden"), n.classList.remove("flex");
}
function $r(n) {
  return new Promise((t, r) => {
    const i = new FileReader();
    i.onload = () => {
      const u = String(i.result || ""), h = u.indexOf(",");
      t(h >= 0 ? u.slice(h + 1) : u);
    }, i.onerror = () => r(i.error), i.readAsDataURL(n);
  });
}
async function jr(n) {
  if (n.preventDefault(), !c.activeMailbox || !Kt.currentUser) {
    X("Sessão inválida. Faça login novamente.", !0);
    return;
  }
  const t = A("wm-send-btn"), r = A("wm-compose-to").value.split(/[,;\s]+/).map((k) => k.trim()).filter(Boolean), i = A("wm-compose-cc").value.split(/[,;\s]+/).map((k) => k.trim()).filter(Boolean), u = A("wm-compose-subject").value.trim(), h = A("wm-compose-body").value;
  if (r.length === 0) {
    X("Informe ao menos um destinatário.", !0);
    return;
  }
  const T = c.mailboxes.find((k) => k.address === c.activeMailbox), x = G(h).replace(/\n/g, "<br>"), ne = T?.signatureHtml ? `<div style="font-family:Inter,sans-serif;font-size:14px;">${x}<br><br>${T.signatureHtml}</div>` : `<div style="font-family:Inter,sans-serif;font-size:14px;">${x}</div>`;
  t.disabled = !0, t.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i> Enviando...';
  try {
    const k = await Kt.currentUser.getIdToken(), K = await fetch("/api/email-send", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${k}`
      },
      body: JSON.stringify({
        fromAddress: c.activeMailbox,
        to: r,
        ...i.length ? { cc: i } : {},
        subject: u || "(Sem assunto)",
        text: h,
        html: ne,
        ...c.replyContext?.inReplyTo ? { inReplyTo: c.replyContext.inReplyTo } : {},
        ...c.replyContext?.threadId ? { threadId: c.replyContext.threadId } : {},
        ...c.replyContext?.references?.length ? { references: c.replyContext.references } : {},
        ...c.pendingAttachments.length ? {
          attachments: c.pendingAttachments.map((le) => ({
            filename: le.filename,
            contentType: le.contentType,
            contentBase64: le.contentBase64
          }))
        } : {}
      })
    }), W = await K.json();
    if (!K.ok)
      throw new Error(W.error || `Erro HTTP ${K.status}`);
    on(), X("E-mail enviado com sucesso!");
  } catch (k) {
    console.error("Erro ao enviar:", k), X(k instanceof Error ? k.message : "Erro ao enviar e-mail.", !0);
  } finally {
    t.disabled = !1, t.innerHTML = '<i class="fas fa-paper-plane mr-1"></i> Enviar';
  }
}
async function Gr() {
  if (!c.activeMailbox) return;
  const n = A("wm-compose-to").value.split(/[,;\s]+/).map((i) => i.trim()).filter(Boolean).map((i) => ({ address: i })), t = A("wm-compose-subject").value.trim(), r = A("wm-compose-body").value;
  try {
    await Ho(Ze(De, "mailboxes", c.activeMailbox, "messages"), {
      mailbox: c.activeMailbox,
      folder: "drafts",
      from: { address: c.activeMailbox },
      to: n,
      subject: t || "(Rascunho sem assunto)",
      snippet: r.slice(0, 140),
      textBody: r,
      attachments: [],
      isRead: !0,
      threadId: `draft_${Date.now()}`,
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    }), on(), X("Rascunho salvo.");
  } catch (i) {
    console.error(i), X("Erro ao salvar rascunho.", !0);
  }
}
function Wr() {
  A("wm-compose-btn").addEventListener("click", () => en("new")), A("wm-compose-close").addEventListener("click", on), A("wm-save-draft-btn").addEventListener("click", () => void Gr()), A("wm-compose-form").addEventListener("submit", (n) => void jr(n)), A("wm-mailbox-select").addEventListener("change", (n) => {
    const t = n.target;
    t.value && (c.activeMailbox = t.value, c.activeMessageId = null, to(t.value));
  }), A("wm-search-input").addEventListener("input", (n) => {
    c.searchQuery = n.target.value, Qe();
  }), document.querySelectorAll("[data-folder]").forEach((n) => {
    n.addEventListener("click", () => {
      const t = n.dataset.folder;
      t && (c.activeFolder = t, c.activeMessageId = null, eo(), Qe(), At());
    });
  }), A("wm-compose-files").addEventListener("change", async (n) => {
    const t = n.target, r = Array.from(t.files || []);
    for (const i of r) {
      if (i.size > 5 * 1024 * 1024) {
        X(`Arquivo "${i.name}" excede 5 MB.`, !0);
        continue;
      }
      const u = await $r(i);
      c.pendingAttachments.push({
        filename: i.name,
        contentType: i.type || "application/octet-stream",
        size: i.size,
        contentBase64: u
      });
    }
    t.value = "", nn();
  });
}
function Vn() {
  Fo(() => {
    Wr();
    const n = sessionStorage.getItem("currentUser"), t = n ? JSON.parse(n) : null;
    Uo(Kt, async (r) => {
      const i = r?.email || t?.email || "";
      if (!r && !t) {
        window.location.href = "login.html";
        return;
      }
      c.user = {
        uid: r?.uid || t?.uid || i,
        email: i,
        name: t?.name,
        role: t?.role
      }, await Br(c.user);
    });
  });
}
document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", Vn) : Vn();
