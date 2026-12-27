import { auth as Jt, db as Te } from "../firebase-config.js";
import { loadComponents as Wo } from "../common-ui.js";
import { onAuthStateChanged as Yo } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
import { getDocs as Et, collection as Be, query as xt, where as Cn, orderBy as Kn, addDoc as qo, onSnapshot as Vo, updateDoc as Zn, doc as Qn, deleteDoc as Xo } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";
/*! @license DOMPurify 3.5.2 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.5.2/LICENSE */
function In(n, t) {
  (t == null || t > n.length) && (t = n.length);
  for (var r = 0, i = Array(t); r < t; r++) i[r] = n[r];
  return i;
}
function Ko(n, t) {
  var r = n == null ? null : typeof Symbol < "u" && n[Symbol.iterator] || n["@@iterator"];
  if (Array.isArray(n) && (r == null || r === (typeof Symbol < "u" && [][Symbol.iterator]) || r === []["@@iterator"])) return n;
  if (r != null) {
    var i, c, f, E, x = [], Q = !0, M = !1;
    try {
      if (f = (r = r.call(n)).next, t !== 0) for (; !(Q = (i = f.call(r)).done) && (x.push(i.value), x.length !== t); Q = !0) ;
    } catch (B) {
      M = !0, c = B;
    } finally {
      try {
        if (!Q && (E = r.return) != null && (E = E.call(r), Object(E) !== E)) return;
      } finally {
        if (M) throw c;
      }
    }
    return x;
  }
}
function Zo() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */
function Qo(n, t) {
  return Ko(n, t) || Jo(n, t) || Zo();
}
function Jo(n, t) {
  if (n) {
    if (typeof n == "string") return In(n, t);
    var r = {}.toString.call(n).slice(8, -1);
    return r === "Object" && n.constructor && (r = n.constructor.name), r === "Map" || r === "Set" ? Array.from(n) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? In(n, t) : void 0;
  }
}
const er = Object.entries, tr = Object.keys, nr = Object.setPrototypeOf, Jn = Object.getPrototypeOf, eo = Object.getOwnPropertyDescriptor, F = Object.freeze, D = Object.seal, Oe = Object.create, to = Reflect.apply, or = Reflect.construct, v = {
  element: 1,
  text: 3,
  processingInstruction: 7,
  comment: 8,
  document: 9,
  documentFragment: 11
}, z = w(Array.prototype.forEach), rr = w(Array.prototype.lastIndexOf), kn = w(Array.prototype.pop), Me = w(Array.prototype.push), en = w(Array.prototype.slice), ar = w(Array.prototype.splice), $e = Array.isArray, _t = on(Set), At = w(Set.prototype.add), He = w(Set.prototype.has), ir = w(Set.prototype.delete), sr = on(Map), Pn = w(Map.prototype.get), zn = w(Map.prototype.set), J = w(String.prototype.toLowerCase), Yt = w(String.prototype.toString), lr = w(String.prototype.match), Ue = w(String.prototype.replace), $ = w(String.prototype.indexOf), cr = w(String.prototype.trim), ur = w(Number.prototype.toString), dr = w(Boolean.prototype.toString), Fn = typeof BigInt > "u" ? null : w(BigInt.prototype.toString), Un = typeof Symbol > "u" ? null : w(Symbol.prototype.toString), j = w(Object.prototype.hasOwnProperty), Ze = w(Object.prototype.toString), fr = RegExp.prototype.test, I = function(t, r) {
  return t instanceof RegExp && (t.lastIndex = 0), to(fr, t, [r]);
}, le = on(TypeError);
function w(n) {
  return function(t) {
    for (var r = arguments.length, i = new Array(r > 1 ? r - 1 : 0), c = 1; c < r; c++) i[c - 1] = arguments[c];
    return to(n, t, i);
  };
}
function on(n) {
  return function() {
    for (var t = arguments.length, r = new Array(t), i = 0; i < t; i++) r[i] = arguments[i];
    return or(n, r);
  };
}
function _(n, t) {
  let r = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : J;
  if (nr(n, null), !$e(t)) return n;
  let i = t.length;
  for (; i--; ) {
    const c = t[i];
    n[typeof c == "string" ? r(c) : c] = !0;
  }
  return n;
}
function mr(n) {
  const t = [];
  for (let r = 0; r < n.length; r++) t[r] = j(n, r) ? n[r] : null;
  return t;
}
function St(n) {
  const t = Oe(null);
  for (const i of er(n)) {
    var r = Qo(i, 2);
    const c = r[0], f = r[1];
    $e(f) ? t[c] = mr(f) : f && typeof f == "object" && f.constructor === Object ? t[c] = St(f) : t[c] = f;
  }
  return t;
}
function Qe(n) {
  const t = Oe(null), r = tr(n);
  let i = r.length;
  for (; i--; ) t[r[i]] = n[r[i]];
  return t;
}
function pr(n) {
  switch (typeof n) {
    case "string":
      return n;
    case "number":
      return ur(n);
    case "boolean":
      return dr(n);
    case "bigint":
      return Fn ? Fn(n) : "0";
    case "symbol":
      return Un ? Un(n) : "Symbol()";
    case "undefined":
      return Ze(n);
    case "function":
    case "object": {
      if (n === null) return Ze(n);
      const t = n, r = ee(t, "toString");
      if (typeof r == "function") {
        const i = r(t);
        return typeof i == "string" ? i : Ze(i);
      }
      return Ze(n);
    }
    default:
      return Ze(n);
  }
}
function ee(n, t) {
  for (; n !== null; ) {
    const i = eo(n, t);
    if (i) {
      if (i.get) return w(i.get);
      if (typeof i.value == "function") return w(i.value);
    }
    n = Jn(n);
  }
  function r() {
    return null;
  }
  return r;
}
function hr(n, t) {
  for (; n !== null; ) {
    const r = eo(n, t);
    if (r) return r.get ? w(r.get) : null;
    n = Jn(n);
  }
  return null;
}
function gr(n) {
  if (!n) return !1;
  try {
    return I(n, ""), !0;
  } catch {
    return !1;
  }
}
const Hn = F([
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
]), qt = F([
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
]), Vt = F([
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
]), br = F([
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
]), Xt = F([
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
]), yr = F([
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
]), Bn = F(["#text"]), $n = F([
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
]), Kt = F([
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
]), jn = F([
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
]), Tt = F([
  "xlink:href",
  "xml:id",
  "xlink:title",
  "xml:space",
  "xmlns:xlink"
]), Tr = D(/{{[\w\W]*|^[\w\W]*}}/g), Er = D(/<%[\w\W]*|^[\w\W]*%>/g), _r = D(/\${[\w\W]*/g), Gn = D(/{{|}}|\${|<%|%>/), Ar = D(/[{}%$<]+$/g), xr = D(/[^\t\n\f\r ]/), Wn = D(/\u0000/g), Sr = D(/^data-[\-\w.\u00B7-\uFFFF]+$/), vr = D(/^aria-[\-\w]+$/), Yn = D(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i), wr = D(/^(?:\w+script|data):/i), Lr = D(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g), Rr = D(/^html$/i), Or = D(/^[a-z][.\w]*(-[.\w]+)+$/i), Zt = D(/<[/\w!]/g), Mr = D(/<[/\w]/g), Dr = D(/<[/\w]|^-?>|--!?>|<!-$/g), Nr = D(/<\/no(script|embed|frames)/i), qn = D(/\/>/i), Cr = D(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i), Ir = D(/^[\r\n\t ]+/);
function kr(n) {
  const t = n.getAttributes, r = n.getChildNodes, i = n.getParentNode, c = n.getShadowRoot, f = n.removeChild, E = n.MutationObserver, x = n.readNodeType, Q = n.readNodeName, M = n.isDocumentFragment, B = n.stripAttributeNode, W = n.isPatchLinkageAttribute, V = n.transformCase, Lt = n.isAllowedAttribute, Rt = n.isSafeForXml, et = n.getRemoved, de = n.createNodeIterator, te = n.sanitizeNode, Ge = n.runShadowNodeHooks;
  let X = null, K = null;
  const re = function() {
    return {
      visitedNodes: X,
      returnCounts: K
    };
  }, tt = function() {
    X = _t(), K = sr();
  }, ne = function(m) {
    X = m.visitedNodes, K = m.returnCounts;
  }, Y = function(m, p) {
    let A = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !1;
    const T = [m];
    for (; T.length > 0; ) {
      const U = T.pop();
      if (p(U) === !1) continue;
      if (A && x(U) === v.element) {
        const ae = c(U);
        M(ae) && T.push(ae);
      }
      const N = r(U);
      if (N) for (let ae = N.length - 1; ae >= 0; --ae) T.push(N[ae]);
    }
  }, Ee = function(m, p) {
    const A = t(m);
    if (A)
      for (let T = A.length - 1; T >= 0; --T) {
        const U = A[T], N = U && U.name;
        typeof N == "string" && !(p && Lt(N)) && B(m, U, N);
      }
  }, _e = function(m) {
    Y(m, (p) => {
      x(p) === v.element && Ee(p, !0);
    });
  }, nt = function(m) {
    _e(m);
    const p = r(m);
    p && z(en(p), (A) => {
      try {
        f(m, A);
      } catch {
      }
    }), x(m) === v.element && Ee(m, !1);
  }, fe = function(m) {
    const p = [];
    return Y(m, (A) => {
      p.push(A);
    }, !0), p;
  }, Ot = function(m) {
    let p = null;
    return E && z(m, (A) => {
      x(A) === v.element && V(Q(A)) === "selectedcontent" && (p = p || new E(() => {
      }), p.observe(A, { childList: !0 }));
    }), p;
  }, q = function(m) {
    z(m.takeRecords(), (p) => {
      z(p.addedNodes, _e), z(p.removedNodes, _e);
    }), m.disconnect();
  }, me = function(m, p) {
    const A = _t();
    z(fe(m), (T) => {
      x(T) === v.element && At(A, T);
    }), z(p, (T) => {
      x(T) === v.element && !He(A, T) && Ee(T, !0);
    });
  }, De = function(m, p) {
    let A = !1;
    return z(et(), (T) => {
      T.element && (A = A || T.element === m, _e(T.element));
    }), me(m, p), A;
  }, ot = function(m, p) {
    nt(m), De(m, p);
  }, Ne = 8, rt = "the tree kept changing during in-place sanitization; refusing to return it", at = function(m) {
    if (!X) return;
    At(X, m);
    const p = Pn(K, m);
    if (p !== void 0) {
      if (p >= Ne) throw le(rt);
      zn(K, m, p + 1);
    }
  }, Ae = function(m) {
    X && (ir(X, m), Pn(K, m) === void 0 && zn(K, m, 0));
  }, Mt = function(m, p, A, T) {
    const U = de(m);
    let N;
    for (; N = U.nextNode(); )
      !He(T, N) || He(X, N) || (p && Ge(N), te(N, A));
  };
  return {
    saveTracking: re,
    startTracking: tt,
    restoreTracking: ne,
    markVisited: at,
    unmarkVisited: Ae,
    neutralizeSubtree: _e,
    neutralizePatchLinkage: function(m) {
      Rt() && Y(m, (p) => {
        const A = x(p);
        if (A === v.processingInstruction || A === v.comment && I(Mr, p.data)) {
          const T = p === m ? null : i(p);
          return T && (Me(et(), { element: p }), f(T, p)), !1;
        }
        if (A === v.element) {
          const T = p, U = V(Q(p));
          try {
            T.hasAttribute && T.hasAttribute("patchsrc") && T.removeAttribute("patchsrc"), T.hasAttribute && T.hasAttribute("for") && W("for", U) && T.removeAttribute("for");
          } catch {
          }
        }
        return !0;
      });
    },
    collectLiveNodes: fe,
    observeMirrorTargets: Ot,
    neutralizeMirrorCopies: q,
    sanitizeUnvisitedNodes: function(m, p) {
      const A = X;
      let T = null;
      const U = () => (T || (T = _t(), z(p, (N) => {
        At(T, N);
      })), T);
      for (let N = 0; ; N++) {
        const ae = fe(m), R = [m];
        let We = !1;
        if (z(ae, (pe) => {
          x(pe) === v.documentFragment ? Me(R, pe) : !We && !He(A, pe) && (We = He(U(), pe));
        }), !We) return;
        if (N >= Ne) throw le(rt);
        z(R, (pe, Dt) => {
          Mt(pe, Dt > 0, m, U());
        });
      }
    },
    neutralizeDiscarded: De,
    failClosed: ot
  };
}
const Pr = F(_({}, [
  "style",
  "script",
  "xmp",
  "iframe",
  "noembed",
  "noframes",
  "plaintext",
  "noscript"
])), zr = F(_({}, ["textarea", "title"])), Fr = F(_({}, [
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
])), Ur = function() {
  return typeof window > "u" ? null : window;
}, Hr = function(t, r) {
  if (typeof t != "object" || typeof t.createPolicy != "function") return null;
  let i = null;
  const c = "data-tt-policy-suffix";
  r && r.hasAttribute(c) && (i = r.getAttribute(c));
  const f = "dompurify" + (i ? "#" + i : "");
  try {
    return t.createPolicy(f, {
      createHTML(E) {
        return E;
      },
      createScriptURL(E) {
        return E;
      }
    });
  } catch {
    return console.warn("TrustedTypes policy " + f + " could not be created."), null;
  }
}, Vn = function() {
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
}, ye = function(t, r, i, c) {
  return j(t, r) && $e(t[r]) ? _(c.base ? Qe(c.base) : {}, t[r], c.transform) : i;
}, Qt = function(t, r, i) {
  const c = j(t, r) ? t[r] : void 0;
  return c && typeof c == "object" ? St(c) : i;
};
function no() {
  let n = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : Ur();
  const t = (l) => no(l);
  if (t.version = "3.5.2", t.removed = [], !n || !n.document || n.document.nodeType !== v.document || !n.Element)
    return t.isSupported = !1, t;
  let r = n.document;
  const i = r, c = n.HTMLTemplateElement, f = n.Node, E = n.Element, x = n.NodeFilter, Q = n.DOMParser, M = n.MutationObserver, B = n.trustedTypes, W = E.prototype, V = ee(W, "removeChild"), Lt = ee(W, "removeAttributeNode"), Rt = ee(W, "nextSibling"), et = ee(W, "closest"), de = ee(W, "childNodes"), te = ee(W, "parentNode"), Ge = ee(W, "shadowRoot"), X = ee(W, "attributes"), K = f && f.prototype ? ee(f.prototype, "nodeType") : null, re = f && f.prototype ? ee(f.prototype, "nodeName") : null, tt = f && f.prototype ? ee(f.prototype, "ownerDocument") : null, ne = function(e) {
    return K ? K(e) : e.nodeType;
  }, Y = function(e) {
    return re ? re(e) : e.nodeName;
  }, Ee = i.currentScript, _e = Ee && re && J(re(Ee)) === "script" ? Ee : null, nt = hr(W, "namespaceURI"), fe = function(e) {
    return nt ? nt(e) : e.namespaceURI;
  }, Ot = function(e) {
    return ne(e) === v.element ? X(e) : null;
  };
  if (typeof c == "function") {
    const l = r.createElement("template");
    l.content && l.content.ownerDocument && (r = l.content.ownerDocument);
  }
  let q, me = "", De, ot = !1, Ne = 0;
  const rt = function() {
    if (Ne > 0) throw le('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.');
  }, at = function(e, o) {
    rt(), Ne++;
    try {
      return q[e](o);
    } finally {
      Ne--;
    }
  }, Ae = function(e) {
    return at("createHTML", e);
  }, Mt = function(e) {
    return at("createScriptURL", e);
  }, k = function(e) {
    return q && zt ? Ae(e) : e;
  }, m = function() {
    return ot || (De = Hr(B, _e), ot = !0), De;
  }, p = r, A = p.implementation, T = p.createNodeIterator, U = p.createDocumentFragment, N = p.getElementsByTagName, ae = i.importNode;
  let R = Vn();
  t.isSupported = !!A && typeof A.createDocument == "function";
  const We = Tr, pe = Er, Dt = _r, co = Sr, uo = vr, fo = wr, mo = Lr, po = Or;
  let sn = Yn, L = null;
  const Nt = _({}, [
    ...Hn,
    ...qt,
    ...Vt,
    ...Xt,
    ...Bn
  ]);
  let O = null;
  const Ct = _({}, [
    ...$n,
    ...Kt,
    ...jn,
    ...Tt
  ]);
  let ie = null, Ye = null, ln = null, qe = null, it = null, cn = !0, It = !0, un = !1, kt = !0, ce = !1, xe = !0, Se = !1, st = !1, lt = null, ct = null, Pt = !1, Ce = !1, ut = !1, zt = !1, dn = !0, fn = !1;
  const mn = "user-content-";
  let Ft = !0, Ut = !1, ve = null, Ie = !1, we = null;
  const pn = _({}, [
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
  let hn = null;
  const gn = _({}, [
    "audio",
    "video",
    "img",
    "source",
    "image",
    "track"
  ]);
  let bn = null;
  const yn = _({}, [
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
  ]), dt = "http://www.w3.org/1998/Math/MathML", ft = "http://www.w3.org/2000/svg", oe = "http://www.w3.org/1999/xhtml";
  let ke = oe, Tn = null;
  const ho = _({}, [
    dt,
    ft,
    oe
  ], Yt), go = F(_({}, [
    "mi",
    "mo",
    "mn",
    "ms",
    "mtext"
  ]));
  let Ht = null;
  const bo = F(_({}, ["annotation-xml"]));
  let Bt = null;
  const yo = F(Oe(null)), To = _({}, [
    "title",
    "style",
    "font",
    "a",
    "script"
  ]);
  let Le = null;
  const Eo = ["application/xhtml+xml", "text/html"], _o = "text/html";
  let C = null, Ve = null, mt = null;
  const Ao = r.createElement("form"), En = function(e) {
    return e instanceof RegExp || e instanceof Function;
  }, pt = function() {
    let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    (!e || typeof e != "object") && (e = {}), e = St(e), Le = Eo.indexOf(e.PARSER_MEDIA_TYPE) === -1 ? _o : e.PARSER_MEDIA_TYPE, C = Le === "application/xhtml+xml" ? Yt : J, L = ye(e, "ALLOWED_TAGS", Nt, { transform: C }), O = ye(e, "ALLOWED_ATTR", Ct, { transform: C }), Tn = ye(e, "ALLOWED_NAMESPACES", ho, { transform: Yt }), bn = ye(e, "ADD_URI_SAFE_ATTR", yn, {
      transform: C,
      base: yn
    }), hn = ye(e, "ADD_DATA_URI_TAGS", gn, {
      transform: C,
      base: gn
    }), we = ye(e, "FORBID_CONTENTS", pn, { transform: C }), Ye = ye(e, "FORBID_TAGS", Oe(null), { transform: C }), ln = ye(e, "FORBID_ATTR", Oe(null), { transform: C }), Ie = j(e, "USE_PROFILES") ? e.USE_PROFILES && typeof e.USE_PROFILES == "object" ? St(e.USE_PROFILES) : e.USE_PROFILES : !1, cn = e.ALLOW_ARIA_ATTR !== !1, It = e.ALLOW_DATA_ATTR !== !1, un = e.ALLOW_UNKNOWN_PROTOCOLS || !1, kt = e.ALLOW_SELF_CLOSE_IN_ATTR !== !1, ce = e.SAFE_FOR_TEMPLATES || !1, xe = e.SAFE_FOR_XML !== !1, Se = e.WHOLE_DOCUMENT || !1, Ce = e.RETURN_DOM || !1, ut = e.RETURN_DOM_FRAGMENT || !1, zt = e.RETURN_TRUSTED_TYPE || !1, Pt = e.FORCE_BODY || !1, dn = e.SANITIZE_DOM !== !1, fn = e.SANITIZE_NAMED_PROPS || !1, Ft = e.KEEP_CONTENT !== !1, Ut = e.IN_PLACE || !1, sn = gr(e.ALLOWED_URI_REGEXP) ? e.ALLOWED_URI_REGEXP : Yn, ke = typeof e.NAMESPACE == "string" ? e.NAMESPACE : oe, Ht = Qt(e, "MATHML_TEXT_INTEGRATION_POINTS", go), Bt = Qt(e, "HTML_INTEGRATION_POINTS", bo);
    const o = Qt(e, "CUSTOM_ELEMENT_HANDLING", yo);
    if (ie = Oe(null), j(o, "tagNameCheck") && En(o.tagNameCheck) && (ie.tagNameCheck = o.tagNameCheck), j(o, "attributeNameCheck") && En(o.attributeNameCheck) && (ie.attributeNameCheck = o.attributeNameCheck), j(o, "allowCustomizedBuiltInElements") && typeof o.allowCustomizedBuiltInElements == "boolean" && (ie.allowCustomizedBuiltInElements = o.allowCustomizedBuiltInElements), D(ie), ce && (It = !1), ut && (Ce = !0), Ie && ((j(e, "ALLOWED_TAGS") || j(e, "ALLOWED_ATTR")) && typeof console < "u" && typeof console.warn == "function" && console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together."), L = _({}, Bn), O = Oe(null), Ie.html === !0 && (_(L, Hn), _(O, $n)), Ie.svg === !0 && (_(L, qt), _(O, Kt), _(O, Tt)), Ie.svgFilters === !0 && (_(L, Vt), _(O, Kt), _(O, Tt)), Ie.mathMl === !0 && (_(L, Xt), _(O, jn), _(O, Tt))), qe = null, it = null, j(e, "ADD_TAGS") && (typeof e.ADD_TAGS == "function" ? qe = e.ADD_TAGS : $e(e.ADD_TAGS) && (L === Nt && (L = Qe(L)), _(L, e.ADD_TAGS, C))), j(e, "ADD_ATTR") && (typeof e.ADD_ATTR == "function" ? it = e.ADD_ATTR : $e(e.ADD_ATTR) && (O === Ct && (O = Qe(O)), _(O, e.ADD_ATTR, C))), j(e, "ADD_FORBID_CONTENTS") && $e(e.ADD_FORBID_CONTENTS) && (we === pn && (we = Qe(we)), _(we, e.ADD_FORBID_CONTENTS, C)), Ft && (L["#text"] = !0), Se && _(L, [
      "html",
      "head",
      "body"
    ]), L.table && (L.tbody = !0, delete Ye.tbody), e.TRUSTED_TYPES_POLICY) {
      if (typeof e.TRUSTED_TYPES_POLICY.createHTML != "function") throw le('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
      if (typeof e.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw le('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
      const a = q;
      q = e.TRUSTED_TYPES_POLICY;
      try {
        me = Ae("");
      } catch (s) {
        throw q = a, s;
      }
    } else e.TRUSTED_TYPES_POLICY === null ? (q = void 0, me = "") : (q === void 0 && (q = m()), q && typeof me == "string" && (me = Ae("")));
    Ve = F(e);
  }, _n = _({}, [
    ...qt,
    ...Vt,
    ...br
  ]), An = _({}, [...Xt, ...yr]), xo = function(e, o, a) {
    return o === oe ? e === "svg" : o === dt ? e === "svg" && (a === "annotation-xml" || Ht[a]) : !!_n[e];
  }, So = function(e, o, a) {
    return o === oe ? e === "math" : o === ft ? e === "math" && Bt[a] : !!An[e];
  }, vo = function(e, o, a) {
    return o === ft && !Bt[a] || o === dt && !Ht[a] ? !1 : !An[e] && (To[e] || !_n[e]);
  }, wo = function(e) {
    const o = fe(e), a = J(Y(e)), s = te(e);
    let h = ke, g = "template";
    return s && ne(s) === v.element && (h = fe(s), g = J(Y(s))), Tn[o] ? o === ft ? xo(a, h, g) : o === dt ? So(a, h, g) : o === oe ? vo(a, h, g) : Le === "application/xhtml+xml" : !1;
  }, he = function(e) {
    Me(t.removed, { element: e }), H.unmarkVisited(e);
    const o = e ? te(e) : null;
    if (!o) throw le("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
    V(o, e);
  }, xn = function(e, o, a) {
    try {
      Lt(e, o);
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
    if (Me(t.removed, {
      attribute: a || null,
      from: o
    }), a) xn(o, a, e);
    else try {
      o.removeAttribute(e);
    } catch {
    }
    if (e === "is")
      if (Ce || ut) try {
        he(o);
      } catch {
      }
      else try {
        o.setAttribute(e, "");
      } catch {
      }
  }, Sn = function(e, o) {
    return xe ? e === "patchsrc" ? !0 : e === "for" && o !== "label" && o !== "output" : !1;
  }, H = kr({
    getAttributes: X,
    getChildNodes: de,
    getParentNode: te,
    getShadowRoot: Ge,
    removeChild: V,
    MutationObserver: M,
    readNodeType: ne,
    readNodeName: Y,
    isDocumentFragment: (l) => ze(l),
    stripAttributeNode: xn,
    isPatchLinkageAttribute: Sn,
    transformCase: (l) => C(l),
    isAllowedAttribute: (l) => !!O[C(l)],
    isSafeForXml: () => xe,
    getRemoved: () => t.removed,
    createNodeIterator: (l) => Xe(l),
    sanitizeNode(l, e) {
      yt(l, e);
    },
    runShadowNodeHooks(l) {
      se(R.uponSanitizeShadowNode, l, null);
    }
  }), Lo = function(e) {
    const o = de(e)[0];
    o && J(Y(o)) === "remove" && he(o);
  }, vn = function(e) {
    let o = null, a = null;
    if (Pt) e = "<remove></remove>" + e;
    else {
      const g = lr(e, Ir);
      a = g && g[0];
    }
    Le === "application/xhtml+xml" && ke === oe && (e = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + e + "</body></html>");
    const s = q ? Ae(e) : e;
    if (ke === oe) try {
      o = new Q().parseFromString(s, Le);
    } catch {
    }
    if (!o || !o.documentElement) {
      o = A.createDocument(ke, "template", null);
      try {
        o.documentElement.innerHTML = s;
      } catch {
      }
    }
    const h = o.body || o.documentElement;
    return Pt && Lo(h), e && a && h.insertBefore(r.createTextNode(a), h.childNodes[0] || null), ke === oe ? N.call(o, Se ? "html" : "body")[0] : Se ? o.documentElement : h;
  }, Xe = function(e) {
    let o = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
    const a = tt ? tt(e) : e.ownerDocument;
    return T.call(a || e, e, (o ? 0 : x.SHOW_ELEMENT) | x.SHOW_COMMENT | x.SHOW_TEXT | x.SHOW_PROCESSING_INSTRUCTION | x.SHOW_CDATA_SECTION, null);
  }, ht = function(e) {
    return e = Ue(e, We, " "), e = Ue(e, pe, " "), e = Ue(e, Dt, " "), e;
  }, $t = function(e) {
    var o;
    jt(e);
    const a = (o = e.querySelectorAll) === null || o === void 0 ? void 0 : o.call(e, "template");
    a && z(a, (s) => {
      ze(s.content) && $t(s.content);
    });
  }, Ro = "table,tbody,thead,tfoot,tr,colgroup", Oo = "caption caption,caption col,caption colgroup,caption tbody,caption td,caption tfoot,caption th,caption thead,caption tr,td caption,td col,td colgroup,td tbody,td td,td tfoot,td th,td thead,td tr,th caption,th col,th colgroup,th tbody,th td,th tfoot,th th,th thead,th tr", Mo = _({}, [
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
  ]), Do = function(e) {
    var o;
    if (Le === "application/xhtml+xml") return;
    const a = (o = e.querySelectorAll) === null || o === void 0 ? void 0 : o.call(e, Ro);
    !a || a.length === 0 || z(a, (s) => {
      z(en(de(s)), (h) => {
        const g = ne(h);
        if (!(g === v.text ? I(xr, h.data) : g === v.element && !Mo[J(Y(h))])) return;
        let d = s;
        for (; d && J(Y(d)) !== "table"; ) d = d === e ? null : te(d);
        const y = d && d !== e ? te(d) : null;
        if (y) try {
          y.insertBefore(h, d);
        } catch {
        }
      });
    });
  }, No = function(e) {
    var o;
    if (Le === "application/xhtml+xml") return !1;
    const a = (o = e.querySelectorAll) === null || o === void 0 ? void 0 : o.call(e, Oo);
    if (!a || a.length === 0) return !1;
    let s = !1;
    return z(a, (h) => {
      if (s) return;
      const g = te(h), d = g && ne(g) === v.element ? et(g, "table,caption,td,th") : null;
      d && J(Y(d)) !== "table" && (s = !0);
    }), s;
  }, Co = "{}%$<", Io = "{}%>", ko = function(e, o) {
    return $(e, "{") !== -1 && $(o, "{") !== -1 || $(e, "}") !== -1 && $(o, "}") !== -1 || $(e, "$") !== -1 && $(o, "{") !== -1 || $(e, "<") !== -1 && $(o, "%") !== -1 || $(e, "%") !== -1 && $(o, ">") !== -1;
  }, jt = function(e) {
    Do(e), e.normalize();
    const o = Xe(e, !0);
    let a = null;
    const s = [];
    let h = "", g = "", d = o.nextNode();
    for (; d; ) {
      let y = d.data;
      if (I(Wn, y) && (y = Ue(y, Wn, ""), d.data = y), I(Gn, y) && (y = ht(y), d.data = y), y && ne(d) === v.text) {
        const ge = y[0], Re = y.slice(-1);
        if ($(Co, Re) !== -1 && (h += Re, Me(s, d)), $(Io, ge) !== -1 && (g += ge), a) {
          const Z = a.data, ue = Z[Z.length - 1] + y[0];
          I(Gn, ue) && (a.data = ht(Z + y[0]));
        }
        a = d;
      }
      d = o.nextNode();
    }
    ko(h, g) && No(e) && z(s, (y) => {
      y.data = Ue(y.data, Ar, "");
    });
  }, gt = function(e) {
    const o = re ? re(e) : null;
    return typeof o != "string" || C(o) !== "form" ? !1 : typeof e.nodeName != "string" || typeof e.textContent != "string" || typeof e.removeChild != "function" || e.attributes !== X(e) || typeof e.removeAttribute != "function" || typeof e.removeAttributeNode != "function" || typeof e.getAttributeNode != "function" || typeof e.setAttribute != "function" || typeof e.namespaceURI != "string" || typeof e.insertBefore != "function" || typeof e.hasChildNodes != "function" || e.nodeType !== K(e) || e.childNodes !== de(e);
  }, wn = function(e) {
    if (!K || typeof e != "object" || e === null) return null;
    try {
      const o = K(e);
      return typeof o == "number" ? o : null;
    } catch {
      return null;
    }
  }, ze = function(e) {
    return wn(e) === v.documentFragment;
  }, Fe = function(e) {
    return wn(e) !== null;
  };
  function se(l, e, o) {
    l.length !== 0 && z(l, (a) => {
      a.call(t, e, o, Ve);
    });
  }
  const Po = function(e, o) {
    const a = !!Fr[o], s = !!Pr[o];
    return !a && !s && !zr[o] || fe(e) !== oe ? !1 : a ? e.hasChildNodes() : Fe(e.firstElementChild) ? !0 : s && typeof e.textContent == "string" && I(Zt, e.textContent);
  }, zo = function(e, o, a, s) {
    return !!(xe && a === v.element && !(o === "body" && te(e) === s) && e.hasChildNodes() && !Fe(e.firstElementChild) && I(Zt, e.textContent) && I(Zt, e.innerHTML) || xe && a === v.element && Po(e, o) || a === v.processingInstruction || xe && a === v.comment && I(Dr, e.data));
  }, bt = function(e, o) {
    if (e instanceof RegExp) return I(e, o);
    if (e instanceof Function) {
      for (var a = arguments.length, s = new Array(a > 2 ? a - 2 : 0), h = 2; h < a; h++) s[h - 2] = arguments[h];
      return !!e(o, ...s);
    }
    return !1;
  }, Fo = function(e, o, a) {
    if (!Ye[o] && On(o) && bt(ie.tagNameCheck, o)) return !1;
    if (Ft && !we[o] && !we[J(o)]) {
      const s = te(e), h = de(e);
      if (h && s && e !== a) {
        const g = h.length;
        for (let d = g - 1; d >= 0; --d) s.insertBefore(h[d], Rt(e));
      }
    }
    return he(e), !0;
  }, Ln = function(e, o, a, s) {
    return e.length === 0 ? o : o === a || o === s ? Qe(o) : o;
  }, Ke = function(e, o) {
    return e === o || te(e) !== null ? !1 : (Ut && H.neutralizeSubtree(e), H.unmarkVisited(e), !0);
  }, Uo = function(e, o) {
    if (H.markVisited(e), se(R.beforeSanitizeElements, e, null), Ke(e, o)) return !0;
    if (gt(e))
      return he(e), !0;
    const a = C(Y(e)), s = ne(e);
    if (L = Ln(R.uponSanitizeElement, L, Nt, lt), se(R.uponSanitizeElement, e, {
      tagName: a,
      allowedTags: L
    }), Ke(e, o)) return !0;
    if (zo(e, a, s, o))
      return he(e), !0;
    if ((Ye[a] || !L[a] && !(qe && qe(a))) && Fo(e, a, o)) return !0;
    if (s === v.element && !wo(e) || (a === "noscript" || a === "noembed" || a === "noframes") && I(Nr, e.innerHTML))
      return he(e), !0;
    if (ce && s === v.text) {
      const h = e.textContent, g = ht(h);
      h !== g && (Me(t.removed, { element: e.cloneNode() }), e.textContent = g);
    }
    return se(R.afterSanitizeElements, e, null), Ke(e, o);
  }, Rn = function(e, o, a) {
    if (ln[o] || Sn(o, e) || dn && (o === "id" || o === "name") && (a in r || a in Ao)) return !1;
    if (It && I(co, o) || cn && I(uo, o)) return !0;
    if (!(O[o] || it && it(o, e))) return On(e) && bt(ie.tagNameCheck, e) && bt(ie.attributeNameCheck, o, e) || o === "is" && ie.allowCustomizedBuiltInElements && bt(ie.tagNameCheck, a);
    if (bn[o]) return !0;
    const s = Ue(a, mo, "");
    return I(sn, s) || (o === "src" || o === "xlink:href" || o === "href") && e !== "script" && $(a, "data:") === 0 && hn[e] || un && !I(fo, s) ? !0 : !a;
  }, Ho = _({}, [
    "annotation-xml",
    "color-profile",
    "font-face",
    "font-face-format",
    "font-face-name",
    "font-face-src",
    "font-face-uri",
    "missing-glyph"
  ]), On = function(e) {
    return !Ho[J(e)] && I(po, e);
  }, Bo = function(e, o, a, s) {
    if (q && typeof B == "object" && typeof B.getAttributeType == "function" && !a) switch (B.getAttributeType(e, o)) {
      case "TrustedHTML":
        return Ae(s);
      case "TrustedScriptURL":
        return Mt(s);
    }
    return s;
  }, $o = function(e, o, a, s) {
    try {
      return a ? e.setAttributeNS(a, o, s) : e.setAttribute(o, s), gt(e) ? (he(e), !1) : !0;
    } catch {
      return Pe(o, e), !1;
    }
  }, Mn = function(e, o) {
    return xe && I(Cr, o) ? !0 : J(e) === "attributename" && $(o, "href") !== -1;
  }, jo = function(e, o) {
    if (se(R.beforeSanitizeAttributes, e, null), Ke(e, o)) return;
    const a = Ot(e);
    if (!a || gt(e)) return;
    O = Ln(R.uponSanitizeAttribute, O, Ct, ct);
    const s = {
      attrName: "",
      attrValue: "",
      keepAttr: !0,
      allowedAttributes: O,
      forceKeepAttr: void 0
    };
    let h = a.length;
    const g = C(Y(e));
    for (; h--; ) {
      const d = a[h];
      if (!d) continue;
      const y = d.name, ge = d.namespaceURI, Re = d.value, Z = C(y), ue = Re;
      let S = y === "value" ? ue : cr(ue), be = !1;
      if (s.attrName = Z, s.attrValue = S, s.keepAttr = !0, s.forceKeepAttr = void 0, se(R.uponSanitizeAttribute, e, s), S = s.attrValue, fn && (Z === "id" || Z === "name") && $(S, mn) !== 0 && (Pe(y, e, d), S = mn + S, be = !0), Mn(y, S)) {
        Pe(y, e, d);
        continue;
      }
      if (!s.forceKeepAttr) {
        if (!s.keepAttr) {
          Pe(y, e, d);
          continue;
        }
        if (!kt && I(qn, S)) {
          Pe(y, e, d);
          continue;
        }
        if (ce && (S = ht(S)), !Rn(g, Z, S)) {
          Pe(y, e, d);
          continue;
        }
        S = Bo(g, Z, ge, S), S !== ue && $o(e, y, ge, S) && be && kn(t.removed);
      }
    }
    se(R.afterSanitizeAttributes, e, null), Ke(e, o);
  }, yt = function(e, o) {
    Uo(e, o), jo(e, o), ze(e.content) && Gt(e.content);
  }, Dn = function(e) {
    var o;
    if (!L.selectedcontent && !qe) return;
    const a = (o = e.querySelectorAll) === null || o === void 0 ? void 0 : o.call(e, "selectedcontent");
    !a || a.length === 0 || z(en(a), (s) => {
      const h = Xe(s);
      let g = h.nextNode();
      for (; g = h.nextNode(); ) yt(g, s);
    });
  }, Nn = function(e) {
    return ve !== null && He(ve, e);
  }, Gt = function(e) {
    ve && At(ve, e);
    let o = null;
    const a = Xe(e);
    for (se(R.beforeSanitizeShadowDOM, e, null); o = a.nextNode(); )
      if (se(R.uponSanitizeShadowNode, o, null), yt(o, e), ne(o) === v.element) {
        const s = Ge(o);
        ze(s) && !Nn(s) && (Wt(s), Gt(s));
      }
    Dn(e), ce && jt(e), se(R.afterSanitizeShadowDOM, e, null);
  }, Wt = function(e) {
    const o = [{
      node: e,
      shadow: null
    }];
    for (; o.length > 0; ) {
      const a = o.pop();
      if (a.shadow) {
        Nn(a.shadow) || Gt(a.shadow);
        continue;
      }
      const s = a.node, h = ne(s) === v.element, g = de(s);
      if (g) for (let d = g.length - 1; d >= 0; --d) o.push({
        node: g[d],
        shadow: null
      });
      if (h) {
        const d = re ? re(s) : null;
        if (typeof d == "string" && C(d) === "template") {
          const y = s.content;
          ze(y) && o.push({
            node: y,
            shadow: null
          });
        }
      }
      if (h) {
        const d = Ge(s);
        ze(d) && o.push({
          node: null,
          shadow: d
        }, {
          node: d,
          shadow: null
        });
      }
    }
  }, Go = function(e) {
    let o = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, a = null, s = null, h = null, g = null;
    if (e || (e = ""), typeof e != "string" && !Fe(e) && (e = pr(e), typeof e != "string"))
      throw le("dirty is not a string, aborting");
    if (!t.isSupported) return e;
    st ? (L = lt, O = ct) : pt(o), mt = Ve, t.removed = [];
    const d = Ut && typeof e != "string" && Fe(e);
    let y = [];
    const ge = H.saveTracking();
    if (ve = Fe(e) ? _t() : null, d) {
      H.neutralizePatchLinkage(e), y = H.collectLiveNodes(e);
      const S = Y(e);
      if (typeof S == "string") {
        const be = C(S);
        if (!L[be] || Ye[be])
          throw H.failClosed(e, y), le("root node is forbidden and cannot be sanitized in-place");
      }
      if (gt(e))
        throw H.failClosed(e, y), le("root node is clobbered and cannot be sanitized in-place");
      H.startTracking();
    } else if (Fe(e)) {
      a = vn("<!---->");
      const S = a.ownerDocument;
      s = S.importNode(e, !0);
      const be = s.nodeType === v.element && fe(s) === oe;
      be && S.body && s.nodeName === "BODY" ? (S.documentElement.replaceChild(s, S.body), a = s) : be && s.nodeName === "HTML" ? (S.replaceChild(s, S.documentElement), a = s) : a.appendChild(s), Wt(a);
    } else {
      if (!Ce && !ce && !Se && e.indexOf("<") === -1) return k(e);
      if (a = vn(e), !a) return Ce ? null : zt ? me : "";
    }
    const Re = d ? e : a;
    let Z = null;
    try {
      d && (Z = H.observeMirrorTargets(y), Wt(e));
      const S = Xe(Re);
      for (; h = S.nextNode(); ) yt(h, Re);
      d ? H.sanitizeUnvisitedNodes(e, y) : Dn(a);
    } catch (S) {
      throw d && H.failClosed(e, y), S;
    } finally {
      Z && H.neutralizeMirrorCopies(Z), H.restoreTracking(ge);
    }
    if (d) {
      if (H.neutralizeDiscarded(e, y)) throw le("a node selected for removal could not be safely returned; refusing to sanitize in place");
      return ce && $t(e), e;
    }
    if (Ce) {
      if (ce && $t(a), ut)
        for (g = U.call(a.ownerDocument); a.firstChild; ) g.appendChild(a.firstChild);
      else g = a;
      return (O.shadowroot || O.shadowrootmode) && (g = ae.call(i, g, !0)), g;
    }
    ce && jt(a);
    let ue = Se ? a.outerHTML : a.innerHTML;
    return Se && L["!doctype"] && a.ownerDocument && a.ownerDocument.doctype && a.ownerDocument.doctype.name && I(Rr, a.ownerDocument.doctype.name) && (ue = "<!DOCTYPE " + a.ownerDocument.doctype.name + `>
` + ue), k(ue);
  };
  return t.sanitize = function(l) {
    let e = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    const o = mt, a = L, s = O, h = t.removed, g = ve;
    mt = null;
    try {
      return Go(l, e);
    } finally {
      mt = o, ve = g, o && (st || pt(o), L = a, O = s, t.removed = h);
    }
  }, t.setConfig = function() {
    let l = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    pt(l), st = !0, lt = L, ct = O;
  }, t.clearConfig = function() {
    Ve = null, st = !1, lt = null, ct = null, q = De, me = "";
  }, t.isValidAttribute = function(l, e, o) {
    Ve || pt({});
    const a = C(l), s = C(e);
    return typeof o == "string" && (Mn(e, o) || !kt && I(qn, o)) ? !1 : Rn(a, s, o);
  }, t.addHook = function(l, e) {
    typeof e == "function" && j(R, l) && Me(R[l], e);
  }, t.removeHook = function(l, e) {
    if (j(R, l)) {
      if (e !== void 0) {
        const o = rr(R[l], e);
        return o === -1 ? void 0 : ar(R[l], o, 1)[0];
      }
      return kn(R[l]);
    }
  }, t.removeHooks = function(l) {
    j(R, l) && (R[l] = []);
  }, t.removeAllHooks = function() {
    R = Vn();
  }, t;
}
var vt = no();
const u = {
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
}, b = (n) => {
  const t = document.getElementById(n);
  if (!t) throw new Error(`Elemento #${n} não encontrado.`);
  return t;
};
function P(n) {
  return n.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function Br(n) {
  if (!n) return "";
  const t = new Date(n);
  if (Number.isNaN(t.getTime())) return "";
  const r = /* @__PURE__ */ new Date();
  return t.getDate() === r.getDate() && t.getMonth() === r.getMonth() && t.getFullYear() === r.getFullYear() ? t.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }) : t.toLocaleDateString("pt-BR", { day: "2-digit", month: "short" });
}
function tn(n) {
  return n < 1024 ? `${n} B` : n < 1024 * 1024 ? `${(n / 1024).toFixed(1)} KB` : `${(n / (1024 * 1024)).toFixed(1)} MB`;
}
function G(n, t = !1) {
  const r = b("wm-status-banner");
  if (!n) {
    r.classList.add("hidden");
    return;
  }
  r.textContent = n, r.className = t ? "px-4 py-2 text-sm bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-200 border-b border-red-200 dark:border-red-800" : "px-4 py-2 text-sm bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200 border-b border-emerald-200 dark:border-emerald-800", window.setTimeout(() => r.classList.add("hidden"), 5e3);
}
function $r() {
  const n = b("wm-mailbox-select");
  if (n.innerHTML = "", u.mailboxes.length === 0) {
    const t = document.createElement("option");
    t.value = "", t.textContent = "Nenhuma caixa vinculada", n.appendChild(t), n.disabled = !0;
    return;
  }
  n.disabled = !1;
  for (const t of u.mailboxes) {
    const r = document.createElement("option");
    r.value = t.address, r.textContent = t.displayName ? `${t.displayName} (${t.address})` : t.address, t.address === u.activeMailbox && (r.selected = !0), n.appendChild(r);
  }
}
function rn() {
  const n = u.messages.filter((r) => r.folder === "inbox" && !r.isRead).length, t = u.messages.filter((r) => r.folder === "drafts").length;
  b("wm-count-inbox").textContent = n > 0 ? String(n) : "", b("wm-count-drafts").textContent = t > 0 ? String(t) : "", document.querySelectorAll("[data-folder]").forEach((r) => {
    r.classList.toggle("active", r.dataset.folder === u.activeFolder);
  });
}
function jr() {
  const n = u.searchQuery.trim().toLowerCase();
  return u.messages.filter((t) => t.folder !== u.activeFolder ? !1 : n ? [
    t.subject,
    t.from?.name || "",
    t.from?.address || "",
    t.snippet || "",
    ...(t.to || []).map((i) => i.address)
  ].join(" ").toLowerCase().includes(n) : !0);
}
function je() {
  const n = b("wm-message-list"), t = jr();
  if (!u.activeMailbox) {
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
    const i = r.id === u.activeMessageId, c = !r.isRead && r.folder === "inbox", f = r.folder === "sent" ? `Para: ${r.to.map((x) => x.address).join(", ")}` : r.from.name || r.from.address, E = r.attachments?.length ? `<i class="fas fa-paperclip text-xs opacity-60 ml-1" title="${r.attachments.length} anexo(s)"></i>` : "";
    return `
        <button
          type="button"
          data-msg-id="${P(r.id || "")}"
          class="webmail-list-item w-full text-left px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-800/70 ${c ? "unread bg-blue-50/40 dark:bg-blue-950/20" : ""} ${i ? "active" : ""}"
        >
          <div class="flex items-center justify-between gap-2 mb-1">
            <span class="truncate text-sm ${c ? "font-bold text-gray-900 dark:text-white" : "font-medium text-gray-700 dark:text-gray-300"}">
              ${P(f)}
            </span>
            <span class="text-xs text-gray-400 shrink-0">${Br(r.receivedAt || r.sentAt || r.createdAt)}</span>
          </div>
          <div class="flex items-center justify-between gap-1">
            <span class="truncate text-sm ${c ? "font-semibold text-gray-900 dark:text-white" : "text-gray-600 dark:text-gray-300"}">
              ${P(r.subject || "(Sem assunto)")}
            </span>
            ${E}
          </div>
          <p class="truncate text-xs text-gray-500 dark:text-gray-400 mt-0.5">${P(r.snippet || "")}</p>
        </button>
      `;
  }).join(""), n.querySelectorAll("[data-msg-id]").forEach((r) => {
    r.addEventListener("click", () => {
      const i = r.dataset.msgId;
      i && Gr(i);
    });
  });
}
function Je() {
  const n = b("wm-reading-pane"), t = u.messages.find((c) => c.id === u.activeMessageId);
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
  const r = t.htmlBody ? vt.sanitize(t.htmlBody, { USE_PROFILES: { html: !0 } }) : "", i = t.attachments?.length ? `
      <div class="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
        <p class="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">
          Anexos (${t.attachments.length})
        </p>
        <div class="flex flex-wrap gap-2">
          ${t.attachments.map(
    (c) => c.downloadUrl ? `<a href="${P(c.downloadUrl)}" target="_blank" rel="noopener noreferrer"
                     class="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 text-xs">
                     <i class="fas fa-paperclip text-blue-500"></i>
                     <span>${P(c.filename)}</span>
                     <span class="text-gray-400">(${tn(c.size)})</span>
                   </a>` : `<span class="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-xs opacity-70">
                     <i class="fas fa-paperclip"></i>
                     <span>${P(c.filename)} (${tn(c.size)})</span>
                   </span>`
  ).join("")}
        </div>
      </div>
    ` : "";
  if (n.innerHTML = `
    <div class="p-6 flex flex-col h-full overflow-y-auto">
      <div class="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-gray-200 dark:border-gray-700">
        <div>
          <h2 class="text-xl font-bold text-gray-900 dark:text-white">${P(t.subject || "(Sem assunto)")}</h2>
          <div class="mt-2 text-sm text-gray-600 dark:text-gray-300 space-y-0.5">
            <p><span class="font-semibold">De:</span> ${P(t.from.name ? `${t.from.name} <${t.from.address}>` : t.from.address)}</p>
            <p><span class="font-semibold">Para:</span> ${P(t.to.map((c) => c.address).join(", "))}</p>
            ${t.cc?.length ? `<p><span class="font-semibold">Cc:</span> ${P(t.cc.map((c) => c.address).join(", "))}</p>` : ""}
            ${t.bcc?.length ? `<p><span class="font-semibold">Cco:</span> ${P(t.bcc.map((c) => c.address).join(", "))}</p>` : ""}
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
        ${r ? '<iframe id="wm-html-frame" class="webmail-iframe" sandbox="allow-popups allow-popups-to-escape-sandbox"></iframe>' : `<pre class="whitespace-pre-wrap font-sans text-sm leading-relaxed text-gray-800 dark:text-gray-200">${P(t.textBody || "")}</pre>`}
      </div>

      ${i}
    </div>
  `, r) {
    const c = document.getElementById("wm-html-frame");
    c && (c.srcdoc = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>body{font-family:Inter,system-ui,sans-serif;font-size:14px;line-height:1.5;color:#1e293b;padding:16px;margin:0;}img{max-width:100%;height:auto;}</style></head><body>${r}</body></html>`);
  }
  document.getElementById("wm-reply-btn")?.addEventListener("click", () => nn("reply", t)), document.getElementById("wm-forward-btn")?.addEventListener("click", () => nn("forward", t)), document.getElementById("wm-trash-btn")?.addEventListener("click", () => void Wr(t));
}
async function Gr(n) {
  u.activeMessageId = n, je(), Je();
  const t = u.messages.find((r) => r.id === n);
  if (t && !t.isRead && u.activeMailbox)
    try {
      await Zn(Qn(Te, "mailboxes", u.activeMailbox, "messages", n), {
        isRead: !0
      });
    } catch (r) {
      console.error("Erro ao marcar como lido:", r);
    }
}
async function Wr(n) {
  if (!u.activeMailbox || !n.id) return;
  const t = Qn(Te, "mailboxes", u.activeMailbox, "messages", n.id);
  try {
    if (n.folder === "trash") {
      if (!window.confirm("Excluir permanentemente esta mensagem?")) return;
      await Xo(t), G("Mensagem excluída permanentemente.");
    } else
      await Zn(t, { folder: "trash" }), G("Mensagem movida para a Lixeira.");
    u.activeMessageId = null, Je();
  } catch (r) {
    console.error(r), G("Erro ao atualizar mensagem.", !0);
  }
}
function oo(n) {
  u.unsubscribeMessages && (u.unsubscribeMessages(), u.unsubscribeMessages = null);
  const t = xt(
    Be(Te, "mailboxes", n, "messages"),
    Kn("createdAt", "desc")
  );
  u.unsubscribeMessages = Vo(
    t,
    (r) => {
      u.messages = r.docs.map((i) => ({ id: i.id, ...i.data() })), rn(), je(), u.activeMessageId && !u.messages.some((i) => i.id === u.activeMessageId) && (u.activeMessageId = null), Je();
    },
    (r) => {
      console.error("Erro ao carregar mensagens:", r), G("Erro ao carregar mensagens da caixa selecionada.", !0);
    }
  );
}
async function ro(n) {
  try {
    const t = /* @__PURE__ */ new Map(), r = n.email.toLowerCase();
    (n.role || "").toLowerCase() === "admin" ? (await Et(Be(Te, "mailboxes"))).forEach((f) => {
      const E = f.data();
      E.active !== !1 && t.set(f.id, { ...E, address: f.id });
    }) : ((await Et(
      xt(Be(Te, "mailboxes"), Cn("owners", "array-contains", n.uid))
    )).forEach((E) => {
      const x = E.data();
      x.active !== !1 && t.set(E.id, { ...x, address: E.id });
    }), (await Et(
      xt(Be(Te, "mailboxes"), Cn("owners", "array-contains", r))
    )).forEach((E) => {
      const x = E.data();
      x.active !== !1 && t.set(E.id, { ...x, address: E.id });
    })), u.mailboxes = Array.from(t.values()).sort(
      (c, f) => c.address.localeCompare(f.address)
    ), !u.activeMailbox && u.mailboxes.length > 0 && (u.activeMailbox = u.mailboxes[0].address), $r(), u.activeMailbox ? oo(u.activeMailbox) : je();
  } catch (t) {
    console.error("Erro ao carregar caixas de e-mail:", t), G("Não foi possível carregar suas caixas de e-mail.", !0);
  }
}
function an() {
  const n = b("wm-compose-attachments-list");
  if (u.pendingAttachments.length === 0) {
    n.innerHTML = "";
    return;
  }
  n.innerHTML = u.pendingAttachments.map(
    (t, r) => `
      <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-gray-100 dark:bg-gray-700 text-xs">
        <i class="fas fa-paperclip text-blue-500"></i>
        ${P(t.filename)} (${tn(t.size)})
        <button type="button" data-remove-att="${r}" class="text-red-500 hover:text-red-700 ml-1">&times;</button>
      </span>
    `
  ).join(""), n.querySelectorAll("[data-remove-att]").forEach((t) => {
    t.addEventListener("click", () => {
      const r = Number(t.dataset.removeAtt);
      u.pendingAttachments.splice(r, 1), an();
    });
  });
}
function ao() {
  const n = b("wm-compose-visual"), t = b("wm-compose-body");
  return u.editorMode === "html" ? t.value : u.editorMode === "preview" && t.value || n.innerHTML;
}
function io(n) {
  const t = document.createElement("div");
  return t.innerHTML = n, (t.textContent || t.innerText || "").trim();
}
function so(n) {
  const t = u.mailboxes.find((i) => i.address === u.activeMailbox), r = t?.signatureHtml ? `<br><br>${t.signatureHtml}` : "";
  return n + r;
}
function lo(n) {
  const t = b("wm-compose-visual"), r = b("wm-compose-body"), i = b("wm-compose-preview"), c = b("wm-rich-toolbar");
  if (u.editorMode === "visual" && n !== "visual" ? r.value = t.innerHTML : u.editorMode === "html" && n === "visual" && (t.innerHTML = vt.sanitize(r.value, { USE_PROFILES: { html: !0 } })), u.editorMode = n, document.querySelectorAll("[data-editor-mode]").forEach((f) => {
    f.classList.toggle("active", f.dataset.editorMode === n);
  }), t.classList.toggle("hidden", n !== "visual"), r.classList.toggle("hidden", n !== "html"), i.classList.toggle("hidden", n !== "preview"), c.classList.toggle("hidden", n !== "visual"), n === "preview") {
    const f = vt.sanitize(so(r.value || t.innerHTML), {
      USE_PROFILES: { html: !0 }
    });
    i.srcdoc = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>body{font-family:Inter,system-ui,sans-serif;font-size:14px;line-height:1.5;color:#1e293b;padding:16px;margin:0;}img{max-width:100%;height:auto;}</style></head><body>${f}</body></html>`;
  }
}
function nn(n = "new", t) {
  if (!u.activeMailbox) {
    G("Nenhuma caixa de e-mail vinculada para enviar.", !0);
    return;
  }
  u.pendingAttachments = [], an(), u.replyContext = null;
  const r = b("wm-compose-to"), i = b("wm-compose-cc"), c = b("wm-compose-bcc"), f = b("wm-compose-subject"), E = b("wm-compose-visual"), x = b("wm-compose-body"), Q = b("wm-compose-from");
  Q.textContent = u.activeMailbox, i.value = "", c.value = "";
  let M = "";
  if (n === "reply" && t) {
    r.value = t.from.address, f.value = /^re:/i.test(t.subject) ? t.subject : `Re: ${t.subject}`;
    const V = P(t.textBody || "").replace(/\n/g, "<br>");
    M = `<p><br></p><blockquote style="border-left:3px solid #cbd5e1;padding-left:12px;color:#64748b;margin:12px 0;">Em ${new Date(t.createdAt).toLocaleString("pt-BR")}, ${P(t.from.address)} escreveu:<br>${V}</blockquote>`, u.replyContext = {
      inReplyTo: t.messageIdHeader,
      threadId: t.threadId,
      references: [...t.references ?? [], ...t.messageIdHeader ? [t.messageIdHeader] : []]
    };
  } else if (n === "forward" && t) {
    r.value = "", f.value = /^fwd:/i.test(t.subject) ? t.subject : `Fwd: ${t.subject}`;
    const V = t.htmlBody ? vt.sanitize(t.htmlBody, { USE_PROFILES: { html: !0 } }) : P(t.textBody || "").replace(/\n/g, "<br>");
    M = `<p><br></p><div style="border-top:1px solid #cbd5e1;padding-top:10px;color:#475569;"><strong>Mensagem encaminhada</strong><br>De: ${P(t.from.address)}<br>Assunto: ${P(t.subject)}<br><br>${V}</div>`;
  } else
    r.value = "", f.value = "";
  E.innerHTML = M, x.value = M, lo("visual");
  const B = b("wm-compose-modal");
  b("wm-compose-backdrop").classList.add("open"), B.classList.add("open"), B.setAttribute("aria-hidden", "false");
}
function wt() {
  const n = b("wm-compose-modal");
  b("wm-compose-backdrop").classList.remove("open"), n.classList.remove("open"), n.setAttribute("aria-hidden", "true");
}
function Yr(n) {
  return new Promise((t, r) => {
    const i = new FileReader();
    i.onload = () => {
      const c = String(i.result || ""), f = c.indexOf(",");
      t(f >= 0 ? c.slice(f + 1) : c);
    }, i.onerror = () => r(i.error), i.readAsDataURL(n);
  });
}
async function qr(n) {
  if (n.preventDefault(), !u.activeMailbox || !Jt.currentUser) {
    G("Sessão inválida. Faça login novamente.", !0);
    return;
  }
  const t = b("wm-send-btn"), r = b("wm-compose-to").value.split(/[,;\s]+/).map((M) => M.trim()).filter(Boolean), i = b("wm-compose-cc").value.split(/[,;\s]+/).map((M) => M.trim()).filter(Boolean), c = b("wm-compose-bcc").value.split(/[,;\s]+/).map((M) => M.trim()).filter(Boolean), f = b("wm-compose-subject").value.trim(), E = ao(), x = io(E);
  if (r.length === 0) {
    G("Informe ao menos um destinatário.", !0);
    return;
  }
  const Q = so(E);
  t.disabled = !0, t.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i> Enviando...';
  try {
    const M = await Jt.currentUser.getIdToken(), B = await fetch("/api/email-send", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${M}`
      },
      body: JSON.stringify({
        fromAddress: u.activeMailbox,
        to: r,
        ...i.length ? { cc: i } : {},
        ...c.length ? { bcc: c } : {},
        subject: f || "(Sem assunto)",
        text: x,
        html: Q,
        ...u.replyContext?.inReplyTo ? { inReplyTo: u.replyContext.inReplyTo } : {},
        ...u.replyContext?.threadId ? { threadId: u.replyContext.threadId } : {},
        ...u.replyContext?.references?.length ? { references: u.replyContext.references } : {},
        ...u.pendingAttachments.length ? {
          attachments: u.pendingAttachments.map((V) => ({
            filename: V.filename,
            contentType: V.contentType,
            contentBase64: V.contentBase64
          }))
        } : {}
      })
    }), W = await B.json();
    if (!B.ok)
      throw new Error(W.error || `Erro HTTP ${B.status}`);
    wt(), G("E-mail enviado com sucesso!");
  } catch (M) {
    console.error("Erro ao enviar:", M), G(M instanceof Error ? M.message : "Erro ao enviar e-mail.", !0);
  } finally {
    t.disabled = !1, t.innerHTML = '<i class="fas fa-paper-plane mr-1"></i> Enviar';
  }
}
async function Vr() {
  if (!u.activeMailbox) return;
  const n = b("wm-compose-to").value.split(/[,;\s]+/).map((c) => c.trim()).filter(Boolean).map((c) => ({ address: c })), t = b("wm-compose-subject").value.trim(), r = ao(), i = io(r);
  try {
    await qo(Be(Te, "mailboxes", u.activeMailbox, "messages"), {
      mailbox: u.activeMailbox,
      folder: "drafts",
      from: { address: u.activeMailbox },
      to: n,
      subject: t || "(Rascunho sem assunto)",
      snippet: i.slice(0, 140),
      textBody: i,
      htmlBody: r,
      attachments: [],
      isRead: !0,
      threadId: `draft_${Date.now()}`,
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    }), wt(), G("Rascunho salvo.");
  } catch (c) {
    console.error(c), G("Erro ao salvar rascunho.", !0);
  }
}
async function Xr() {
  if (!u.user) return;
  const n = b("wm-refresh-btn"), t = b("wm-refresh-icon");
  n.disabled = !0, t.classList.add("fa-spin");
  try {
    if (await ro(u.user), u.activeMailbox) {
      const r = xt(
        Be(Te, "mailboxes", u.activeMailbox, "messages"),
        Kn("createdAt", "desc")
      ), i = await Et(r);
      u.messages = i.docs.map((c) => ({
        id: c.id,
        ...c.data()
      })), rn(), je(), Je();
    }
    G("Caixa atualizada.");
  } catch (r) {
    console.error("Erro ao atualizar caixa:", r), G("Erro ao atualizar a caixa de e-mail.", !0);
  } finally {
    window.setTimeout(() => {
      t.classList.remove("fa-spin"), n.disabled = !1;
    }, 350);
  }
}
function Kr() {
  b("wm-compose-btn").addEventListener("click", () => nn("new")), b("wm-refresh-btn").addEventListener("click", () => void Xr()), b("wm-compose-close").addEventListener("click", wt), b("wm-compose-backdrop").addEventListener("click", wt), b("wm-save-draft-btn").addEventListener("click", () => void Vr()), b("wm-compose-form").addEventListener("submit", (n) => void qr(n)), document.querySelectorAll("[data-editor-mode]").forEach((n) => {
    n.addEventListener("click", () => {
      const t = n.dataset.editorMode;
      t && lo(t);
    });
  }), document.querySelectorAll("[data-cmd]").forEach((n) => {
    n.addEventListener("click", () => {
      const t = n.dataset.cmd;
      if (t)
        if (b("wm-compose-visual").focus(), t === "createLink") {
          const r = window.prompt("Digite a URL do link (ex.: https://southsea.com.br):");
          r && document.execCommand("createLink", !1, r);
        } else
          document.execCommand(t, !1);
    });
  }), b("wm-mailbox-select").addEventListener("change", (n) => {
    const t = n.target;
    t.value && (u.activeMailbox = t.value, u.activeMessageId = null, oo(t.value));
  }), b("wm-search-input").addEventListener("input", (n) => {
    u.searchQuery = n.target.value, je();
  }), document.querySelectorAll("[data-folder]").forEach((n) => {
    n.addEventListener("click", () => {
      const t = n.dataset.folder;
      t && (u.activeFolder = t, u.activeMessageId = null, rn(), je(), Je());
    });
  }), b("wm-compose-files").addEventListener("change", async (n) => {
    const t = n.target, r = Array.from(t.files || []);
    for (const i of r) {
      if (i.size > 5 * 1024 * 1024) {
        G(`Arquivo "${i.name}" excede 5 MB.`, !0);
        continue;
      }
      const c = await Yr(i);
      u.pendingAttachments.push({
        filename: i.name,
        contentType: i.type || "application/octet-stream",
        size: i.size,
        contentBase64: c
      });
    }
    t.value = "", an();
  });
}
function Xn() {
  Wo(() => {
    Kr();
    const n = sessionStorage.getItem("currentUser"), t = n ? JSON.parse(n) : null;
    Yo(Jt, async (r) => {
      const i = r?.email || t?.email || "";
      if (!r && !t) {
        window.location.href = "login.html";
        return;
      }
      u.user = {
        uid: r?.uid || t?.uid || i,
        email: i,
        name: t?.name,
        role: t?.role
      }, await ro(u.user);
    });
  });
}
document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", Xn) : Xn();
