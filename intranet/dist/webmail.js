import { auth as Qt, db as Me } from "../firebase-config.js";
import { loadComponents as jo } from "../common-ui.js";
import { onAuthStateChanged as Go } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
import { getDocs as Gt, collection as Ze, query as Jt, where as Nn, addDoc as Wo, orderBy as Yo, onSnapshot as qo, updateDoc as Xn, doc as Kn, deleteDoc as Vo } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";
/*! @license DOMPurify 3.5.2 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.5.2/LICENSE */
function Cn(n, t) {
  (t == null || t > n.length) && (t = n.length);
  for (var r = 0, s = Array(t); r < t; r++) s[r] = n[r];
  return s;
}
function Xo(n, t) {
  var r = n == null ? null : typeof Symbol < "u" && n[Symbol.iterator] || n["@@iterator"];
  if (Array.isArray(n) && (r == null || r === (typeof Symbol < "u" && [][Symbol.iterator]) || r === []["@@iterator"])) return n;
  if (r != null) {
    var s, c, f, E, x = [], Q = !0, M = !1;
    try {
      if (f = (r = r.call(n)).next, t !== 0) for (; !(Q = (s = f.call(r)).done) && (x.push(s.value), x.length !== t); Q = !0) ;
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
function Ko() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */
function Zo(n, t) {
  return Xo(n, t) || Qo(n, t) || Ko();
}
function Qo(n, t) {
  if (n) {
    if (typeof n == "string") return Cn(n, t);
    var r = {}.toString.call(n).slice(8, -1);
    return r === "Object" && n.constructor && (r = n.constructor.name), r === "Map" || r === "Set" ? Array.from(n) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? Cn(n, t) : void 0;
  }
}
const Jo = Object.entries, er = Object.keys, tr = Object.setPrototypeOf, Zn = Object.getPrototypeOf, Qn = Object.getOwnPropertyDescriptor, F = Object.freeze, D = Object.seal, Re = Object.create, Jn = Reflect.apply, nr = Reflect.construct, v = {
  element: 1,
  text: 3,
  processingInstruction: 7,
  comment: 8,
  document: 9,
  documentFragment: 11
}, z = w(Array.prototype.forEach), or = w(Array.prototype.lastIndexOf), In = w(Array.prototype.pop), Oe = w(Array.prototype.push), en = w(Array.prototype.slice), rr = w(Array.prototype.splice), Be = Array.isArray, Tt = on(Set), Et = w(Set.prototype.add), He = w(Set.prototype.has), ar = w(Set.prototype.delete), ir = on(Map), kn = w(Map.prototype.get), Pn = w(Map.prototype.set), J = w(String.prototype.toLowerCase), Wt = w(String.prototype.toString), sr = w(String.prototype.match), Ue = w(String.prototype.replace), $ = w(String.prototype.indexOf), lr = w(String.prototype.trim), cr = w(Number.prototype.toString), ur = w(Boolean.prototype.toString), zn = typeof BigInt > "u" ? null : w(BigInt.prototype.toString), Fn = typeof Symbol > "u" ? null : w(Symbol.prototype.toString), j = w(Object.prototype.hasOwnProperty), Xe = w(Object.prototype.toString), dr = RegExp.prototype.test, I = function(t, r) {
  return t instanceof RegExp && (t.lastIndex = 0), Jn(dr, t, [r]);
}, le = on(TypeError);
function w(n) {
  return function(t) {
    for (var r = arguments.length, s = new Array(r > 1 ? r - 1 : 0), c = 1; c < r; c++) s[c - 1] = arguments[c];
    return Jn(n, t, s);
  };
}
function on(n) {
  return function() {
    for (var t = arguments.length, r = new Array(t), s = 0; s < t; s++) r[s] = arguments[s];
    return nr(n, r);
  };
}
function _(n, t) {
  let r = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : J;
  if (tr(n, null), !Be(t)) return n;
  let s = t.length;
  for (; s--; ) {
    const c = t[s];
    n[typeof c == "string" ? r(c) : c] = !0;
  }
  return n;
}
function fr(n) {
  const t = [];
  for (let r = 0; r < n.length; r++) t[r] = j(n, r) ? n[r] : null;
  return t;
}
function _t(n) {
  const t = Re(null);
  for (const s of Jo(n)) {
    var r = Zo(s, 2);
    const c = r[0], f = r[1];
    Be(f) ? t[c] = fr(f) : f && typeof f == "object" && f.constructor === Object ? t[c] = _t(f) : t[c] = f;
  }
  return t;
}
function Ke(n) {
  const t = Re(null), r = er(n);
  let s = r.length;
  for (; s--; ) t[r[s]] = n[r[s]];
  return t;
}
function mr(n) {
  switch (typeof n) {
    case "string":
      return n;
    case "number":
      return cr(n);
    case "boolean":
      return ur(n);
    case "bigint":
      return zn ? zn(n) : "0";
    case "symbol":
      return Fn ? Fn(n) : "Symbol()";
    case "undefined":
      return Xe(n);
    case "function":
    case "object": {
      if (n === null) return Xe(n);
      const t = n, r = ee(t, "toString");
      if (typeof r == "function") {
        const s = r(t);
        return typeof s == "string" ? s : Xe(s);
      }
      return Xe(n);
    }
    default:
      return Xe(n);
  }
}
function ee(n, t) {
  for (; n !== null; ) {
    const s = Qn(n, t);
    if (s) {
      if (s.get) return w(s.get);
      if (typeof s.value == "function") return w(s.value);
    }
    n = Zn(n);
  }
  function r() {
    return null;
  }
  return r;
}
function pr(n, t) {
  for (; n !== null; ) {
    const r = Qn(n, t);
    if (r) return r.get ? w(r.get) : null;
    n = Zn(n);
  }
  return null;
}
function hr(n) {
  if (!n) return !1;
  try {
    return I(n, ""), !0;
  } catch {
    return !1;
  }
}
const Un = F([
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
]), Yt = F([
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
]), qt = F([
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
]), gr = F([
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
]), Vt = F([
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
]), br = F([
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
]), Hn = F(["#text"]), Bn = F([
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
]), Xt = F([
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
]), $n = F([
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
]), yt = F([
  "xlink:href",
  "xml:id",
  "xlink:title",
  "xml:space",
  "xmlns:xlink"
]), yr = D(/{{[\w\W]*|^[\w\W]*}}/g), Tr = D(/<%[\w\W]*|^[\w\W]*%>/g), Er = D(/\${[\w\W]*/g), jn = D(/{{|}}|\${|<%|%>/), _r = D(/[{}%$<]+$/g), Ar = D(/[^\t\n\f\r ]/), Gn = D(/\u0000/g), xr = D(/^data-[\-\w.\u00B7-\uFFFF]+$/), Sr = D(/^aria-[\-\w]+$/), Wn = D(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i), vr = D(/^(?:\w+script|data):/i), wr = D(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g), Lr = D(/^html$/i), Rr = D(/^[a-z][.\w]*(-[.\w]+)+$/i), Kt = D(/<[/\w!]/g), Or = D(/<[/\w]/g), Mr = D(/<[/\w]|^-?>|--!?>|<!-$/g), Dr = D(/<\/no(script|embed|frames)/i), Yn = D(/\/>/i), Nr = D(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i), Cr = D(/^[\r\n\t ]+/);
function Ir(n) {
  const t = n.getAttributes, r = n.getChildNodes, s = n.getParentNode, c = n.getShadowRoot, f = n.removeChild, E = n.MutationObserver, x = n.readNodeType, Q = n.readNodeName, M = n.isDocumentFragment, B = n.stripAttributeNode, G = n.isPatchLinkageAttribute, q = n.transformCase, vt = n.isAllowedAttribute, wt = n.isSafeForXml, Je = n.getRemoved, de = n.createNodeIterator, te = n.sanitizeNode, $e = n.runShadowNodeHooks;
  let V = null, X = null;
  const re = function() {
    return {
      visitedNodes: V,
      returnCounts: X
    };
  }, et = function() {
    V = Tt(), X = ir();
  }, ne = function(m) {
    V = m.visitedNodes, X = m.returnCounts;
  }, W = function(m, p) {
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
  }, Te = function(m, p) {
    const A = t(m);
    if (A)
      for (let T = A.length - 1; T >= 0; --T) {
        const U = A[T], N = U && U.name;
        typeof N == "string" && !(p && vt(N)) && B(m, U, N);
      }
  }, Ee = function(m) {
    W(m, (p) => {
      x(p) === v.element && Te(p, !0);
    });
  }, tt = function(m) {
    Ee(m);
    const p = r(m);
    p && z(en(p), (A) => {
      try {
        f(m, A);
      } catch {
      }
    }), x(m) === v.element && Te(m, !1);
  }, fe = function(m) {
    const p = [];
    return W(m, (A) => {
      p.push(A);
    }, !0), p;
  }, Lt = function(m) {
    let p = null;
    return E && z(m, (A) => {
      x(A) === v.element && q(Q(A)) === "selectedcontent" && (p = p || new E(() => {
      }), p.observe(A, { childList: !0 }));
    }), p;
  }, Y = function(m) {
    z(m.takeRecords(), (p) => {
      z(p.addedNodes, Ee), z(p.removedNodes, Ee);
    }), m.disconnect();
  }, me = function(m, p) {
    const A = Tt();
    z(fe(m), (T) => {
      x(T) === v.element && Et(A, T);
    }), z(p, (T) => {
      x(T) === v.element && !He(A, T) && Te(T, !0);
    });
  }, De = function(m, p) {
    let A = !1;
    return z(Je(), (T) => {
      T.element && (A = A || T.element === m, Ee(T.element));
    }), me(m, p), A;
  }, nt = function(m, p) {
    tt(m), De(m, p);
  }, Ne = 8, ot = "the tree kept changing during in-place sanitization; refusing to return it", rt = function(m) {
    if (!V) return;
    Et(V, m);
    const p = kn(X, m);
    if (p !== void 0) {
      if (p >= Ne) throw le(ot);
      Pn(X, m, p + 1);
    }
  }, _e = function(m) {
    V && (ar(V, m), kn(X, m) === void 0 && Pn(X, m, 0));
  }, Rt = function(m, p, A, T) {
    const U = de(m);
    let N;
    for (; N = U.nextNode(); )
      !He(T, N) || He(V, N) || (p && $e(N), te(N, A));
  };
  return {
    saveTracking: re,
    startTracking: et,
    restoreTracking: ne,
    markVisited: rt,
    unmarkVisited: _e,
    neutralizeSubtree: Ee,
    neutralizePatchLinkage: function(m) {
      wt() && W(m, (p) => {
        const A = x(p);
        if (A === v.processingInstruction || A === v.comment && I(Or, p.data)) {
          const T = p === m ? null : s(p);
          return T && (Oe(Je(), { element: p }), f(T, p)), !1;
        }
        if (A === v.element) {
          const T = p, U = q(Q(p));
          try {
            T.hasAttribute && T.hasAttribute("patchsrc") && T.removeAttribute("patchsrc"), T.hasAttribute && T.hasAttribute("for") && G("for", U) && T.removeAttribute("for");
          } catch {
          }
        }
        return !0;
      });
    },
    collectLiveNodes: fe,
    observeMirrorTargets: Lt,
    neutralizeMirrorCopies: Y,
    sanitizeUnvisitedNodes: function(m, p) {
      const A = V;
      let T = null;
      const U = () => (T || (T = Tt(), z(p, (N) => {
        Et(T, N);
      })), T);
      for (let N = 0; ; N++) {
        const ae = fe(m), R = [m];
        let je = !1;
        if (z(ae, (pe) => {
          x(pe) === v.documentFragment ? Oe(R, pe) : !je && !He(A, pe) && (je = He(U(), pe));
        }), !je) return;
        if (N >= Ne) throw le(ot);
        z(R, (pe, Ot) => {
          Rt(pe, Ot > 0, m, U());
        });
      }
    },
    neutralizeDiscarded: De,
    failClosed: nt
  };
}
const kr = F(_({}, [
  "style",
  "script",
  "xmp",
  "iframe",
  "noembed",
  "noframes",
  "plaintext",
  "noscript"
])), Pr = F(_({}, ["textarea", "title"])), zr = F(_({}, [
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
])), Fr = function() {
  return typeof window > "u" ? null : window;
}, Ur = function(t, r) {
  if (typeof t != "object" || typeof t.createPolicy != "function") return null;
  let s = null;
  const c = "data-tt-policy-suffix";
  r && r.hasAttribute(c) && (s = r.getAttribute(c));
  const f = "dompurify" + (s ? "#" + s : "");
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
}, qn = function() {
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
}, ye = function(t, r, s, c) {
  return j(t, r) && Be(t[r]) ? _(c.base ? Ke(c.base) : {}, t[r], c.transform) : s;
}, Zt = function(t, r, s) {
  const c = j(t, r) ? t[r] : void 0;
  return c && typeof c == "object" ? _t(c) : s;
};
function eo() {
  let n = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : Fr();
  const t = (l) => eo(l);
  if (t.version = "3.5.2", t.removed = [], !n || !n.document || n.document.nodeType !== v.document || !n.Element)
    return t.isSupported = !1, t;
  let r = n.document;
  const s = r, c = n.HTMLTemplateElement, f = n.Node, E = n.Element, x = n.NodeFilter, Q = n.DOMParser, M = n.MutationObserver, B = n.trustedTypes, G = E.prototype, q = ee(G, "removeChild"), vt = ee(G, "removeAttributeNode"), wt = ee(G, "nextSibling"), Je = ee(G, "closest"), de = ee(G, "childNodes"), te = ee(G, "parentNode"), $e = ee(G, "shadowRoot"), V = ee(G, "attributes"), X = f && f.prototype ? ee(f.prototype, "nodeType") : null, re = f && f.prototype ? ee(f.prototype, "nodeName") : null, et = f && f.prototype ? ee(f.prototype, "ownerDocument") : null, ne = function(e) {
    return X ? X(e) : e.nodeType;
  }, W = function(e) {
    return re ? re(e) : e.nodeName;
  }, Te = s.currentScript, Ee = Te && re && J(re(Te)) === "script" ? Te : null, tt = pr(G, "namespaceURI"), fe = function(e) {
    return tt ? tt(e) : e.namespaceURI;
  }, Lt = function(e) {
    return ne(e) === v.element ? V(e) : null;
  };
  if (typeof c == "function") {
    const l = r.createElement("template");
    l.content && l.content.ownerDocument && (r = l.content.ownerDocument);
  }
  let Y, me = "", De, nt = !1, Ne = 0;
  const ot = function() {
    if (Ne > 0) throw le('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.');
  }, rt = function(e, o) {
    ot(), Ne++;
    try {
      return Y[e](o);
    } finally {
      Ne--;
    }
  }, _e = function(e) {
    return rt("createHTML", e);
  }, Rt = function(e) {
    return rt("createScriptURL", e);
  }, k = function(e) {
    return Y && kt ? _e(e) : e;
  }, m = function() {
    return nt || (De = Ur(B, Ee), nt = !0), De;
  }, p = r, A = p.implementation, T = p.createNodeIterator, U = p.createDocumentFragment, N = p.getElementsByTagName, ae = s.importNode;
  let R = qn();
  t.isSupported = !!A && typeof A.createDocument == "function";
  const je = yr, pe = Tr, Ot = Er, so = xr, lo = Sr, co = vr, uo = wr, fo = Rr;
  let an = Wn, L = null;
  const Mt = _({}, [
    ...Un,
    ...Yt,
    ...qt,
    ...Vt,
    ...Hn
  ]);
  let O = null;
  const Dt = _({}, [
    ...Bn,
    ...Xt,
    ...$n,
    ...yt
  ]);
  let ie = null, Ge = null, sn = null, We = null, at = null, ln = !0, Nt = !0, cn = !1, Ct = !0, ce = !1, Ae = !0, xe = !1, it = !1, st = null, lt = null, It = !1, Ce = !1, ct = !1, kt = !1, un = !0, dn = !1;
  const fn = "user-content-";
  let Pt = !0, zt = !1, Se = null, Ie = !1, ve = null;
  const mn = _({}, [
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
  let pn = null;
  const hn = _({}, [
    "audio",
    "video",
    "img",
    "source",
    "image",
    "track"
  ]);
  let gn = null;
  const bn = _({}, [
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
  ]), ut = "http://www.w3.org/1998/Math/MathML", dt = "http://www.w3.org/2000/svg", oe = "http://www.w3.org/1999/xhtml";
  let ke = oe, yn = null;
  const mo = _({}, [
    ut,
    dt,
    oe
  ], Wt), po = F(_({}, [
    "mi",
    "mo",
    "mn",
    "ms",
    "mtext"
  ]));
  let Ft = null;
  const ho = F(_({}, ["annotation-xml"]));
  let Ut = null;
  const go = F(Re(null)), bo = _({}, [
    "title",
    "style",
    "font",
    "a",
    "script"
  ]);
  let we = null;
  const yo = ["application/xhtml+xml", "text/html"], To = "text/html";
  let C = null, Ye = null, ft = null;
  const Eo = r.createElement("form"), Tn = function(e) {
    return e instanceof RegExp || e instanceof Function;
  }, mt = function() {
    let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    (!e || typeof e != "object") && (e = {}), e = _t(e), we = yo.indexOf(e.PARSER_MEDIA_TYPE) === -1 ? To : e.PARSER_MEDIA_TYPE, C = we === "application/xhtml+xml" ? Wt : J, L = ye(e, "ALLOWED_TAGS", Mt, { transform: C }), O = ye(e, "ALLOWED_ATTR", Dt, { transform: C }), yn = ye(e, "ALLOWED_NAMESPACES", mo, { transform: Wt }), gn = ye(e, "ADD_URI_SAFE_ATTR", bn, {
      transform: C,
      base: bn
    }), pn = ye(e, "ADD_DATA_URI_TAGS", hn, {
      transform: C,
      base: hn
    }), ve = ye(e, "FORBID_CONTENTS", mn, { transform: C }), Ge = ye(e, "FORBID_TAGS", Re(null), { transform: C }), sn = ye(e, "FORBID_ATTR", Re(null), { transform: C }), Ie = j(e, "USE_PROFILES") ? e.USE_PROFILES && typeof e.USE_PROFILES == "object" ? _t(e.USE_PROFILES) : e.USE_PROFILES : !1, ln = e.ALLOW_ARIA_ATTR !== !1, Nt = e.ALLOW_DATA_ATTR !== !1, cn = e.ALLOW_UNKNOWN_PROTOCOLS || !1, Ct = e.ALLOW_SELF_CLOSE_IN_ATTR !== !1, ce = e.SAFE_FOR_TEMPLATES || !1, Ae = e.SAFE_FOR_XML !== !1, xe = e.WHOLE_DOCUMENT || !1, Ce = e.RETURN_DOM || !1, ct = e.RETURN_DOM_FRAGMENT || !1, kt = e.RETURN_TRUSTED_TYPE || !1, It = e.FORCE_BODY || !1, un = e.SANITIZE_DOM !== !1, dn = e.SANITIZE_NAMED_PROPS || !1, Pt = e.KEEP_CONTENT !== !1, zt = e.IN_PLACE || !1, an = hr(e.ALLOWED_URI_REGEXP) ? e.ALLOWED_URI_REGEXP : Wn, ke = typeof e.NAMESPACE == "string" ? e.NAMESPACE : oe, Ft = Zt(e, "MATHML_TEXT_INTEGRATION_POINTS", po), Ut = Zt(e, "HTML_INTEGRATION_POINTS", ho);
    const o = Zt(e, "CUSTOM_ELEMENT_HANDLING", go);
    if (ie = Re(null), j(o, "tagNameCheck") && Tn(o.tagNameCheck) && (ie.tagNameCheck = o.tagNameCheck), j(o, "attributeNameCheck") && Tn(o.attributeNameCheck) && (ie.attributeNameCheck = o.attributeNameCheck), j(o, "allowCustomizedBuiltInElements") && typeof o.allowCustomizedBuiltInElements == "boolean" && (ie.allowCustomizedBuiltInElements = o.allowCustomizedBuiltInElements), D(ie), ce && (Nt = !1), ct && (Ce = !0), Ie && ((j(e, "ALLOWED_TAGS") || j(e, "ALLOWED_ATTR")) && typeof console < "u" && typeof console.warn == "function" && console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together."), L = _({}, Hn), O = Re(null), Ie.html === !0 && (_(L, Un), _(O, Bn)), Ie.svg === !0 && (_(L, Yt), _(O, Xt), _(O, yt)), Ie.svgFilters === !0 && (_(L, qt), _(O, Xt), _(O, yt)), Ie.mathMl === !0 && (_(L, Vt), _(O, $n), _(O, yt))), We = null, at = null, j(e, "ADD_TAGS") && (typeof e.ADD_TAGS == "function" ? We = e.ADD_TAGS : Be(e.ADD_TAGS) && (L === Mt && (L = Ke(L)), _(L, e.ADD_TAGS, C))), j(e, "ADD_ATTR") && (typeof e.ADD_ATTR == "function" ? at = e.ADD_ATTR : Be(e.ADD_ATTR) && (O === Dt && (O = Ke(O)), _(O, e.ADD_ATTR, C))), j(e, "ADD_FORBID_CONTENTS") && Be(e.ADD_FORBID_CONTENTS) && (ve === mn && (ve = Ke(ve)), _(ve, e.ADD_FORBID_CONTENTS, C)), Pt && (L["#text"] = !0), xe && _(L, [
      "html",
      "head",
      "body"
    ]), L.table && (L.tbody = !0, delete Ge.tbody), e.TRUSTED_TYPES_POLICY) {
      if (typeof e.TRUSTED_TYPES_POLICY.createHTML != "function") throw le('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
      if (typeof e.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw le('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
      const a = Y;
      Y = e.TRUSTED_TYPES_POLICY;
      try {
        me = _e("");
      } catch (i) {
        throw Y = a, i;
      }
    } else e.TRUSTED_TYPES_POLICY === null ? (Y = void 0, me = "") : (Y === void 0 && (Y = m()), Y && typeof me == "string" && (me = _e("")));
    Ye = F(e);
  }, En = _({}, [
    ...Yt,
    ...qt,
    ...gr
  ]), _n = _({}, [...Vt, ...br]), _o = function(e, o, a) {
    return o === oe ? e === "svg" : o === ut ? e === "svg" && (a === "annotation-xml" || Ft[a]) : !!En[e];
  }, Ao = function(e, o, a) {
    return o === oe ? e === "math" : o === dt ? e === "math" && Ut[a] : !!_n[e];
  }, xo = function(e, o, a) {
    return o === dt && !Ut[a] || o === ut && !Ft[a] ? !1 : !_n[e] && (bo[e] || !En[e]);
  }, So = function(e) {
    const o = fe(e), a = J(W(e)), i = te(e);
    let h = ke, g = "template";
    return i && ne(i) === v.element && (h = fe(i), g = J(W(i))), yn[o] ? o === dt ? _o(a, h, g) : o === ut ? Ao(a, h, g) : o === oe ? xo(a, h, g) : we === "application/xhtml+xml" : !1;
  }, he = function(e) {
    Oe(t.removed, { element: e }), H.unmarkVisited(e);
    const o = e ? te(e) : null;
    if (!o) throw le("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
    q(o, e);
  }, An = function(e, o, a) {
    try {
      vt(e, o);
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
    }), a) An(o, a, e);
    else try {
      o.removeAttribute(e);
    } catch {
    }
    if (e === "is")
      if (Ce || ct) try {
        he(o);
      } catch {
      }
      else try {
        o.setAttribute(e, "");
      } catch {
      }
  }, xn = function(e, o) {
    return Ae ? e === "patchsrc" ? !0 : e === "for" && o !== "label" && o !== "output" : !1;
  }, H = Ir({
    getAttributes: V,
    getChildNodes: de,
    getParentNode: te,
    getShadowRoot: $e,
    removeChild: q,
    MutationObserver: M,
    readNodeType: ne,
    readNodeName: W,
    isDocumentFragment: (l) => ze(l),
    stripAttributeNode: An,
    isPatchLinkageAttribute: xn,
    transformCase: (l) => C(l),
    isAllowedAttribute: (l) => !!O[C(l)],
    isSafeForXml: () => Ae,
    getRemoved: () => t.removed,
    createNodeIterator: (l) => qe(l),
    sanitizeNode(l, e) {
      bt(l, e);
    },
    runShadowNodeHooks(l) {
      se(R.uponSanitizeShadowNode, l, null);
    }
  }), vo = function(e) {
    const o = de(e)[0];
    o && J(W(o)) === "remove" && he(o);
  }, Sn = function(e) {
    let o = null, a = null;
    if (It) e = "<remove></remove>" + e;
    else {
      const g = sr(e, Cr);
      a = g && g[0];
    }
    we === "application/xhtml+xml" && ke === oe && (e = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + e + "</body></html>");
    const i = Y ? _e(e) : e;
    if (ke === oe) try {
      o = new Q().parseFromString(i, we);
    } catch {
    }
    if (!o || !o.documentElement) {
      o = A.createDocument(ke, "template", null);
      try {
        o.documentElement.innerHTML = i;
      } catch {
      }
    }
    const h = o.body || o.documentElement;
    return It && vo(h), e && a && h.insertBefore(r.createTextNode(a), h.childNodes[0] || null), ke === oe ? N.call(o, xe ? "html" : "body")[0] : xe ? o.documentElement : h;
  }, qe = function(e) {
    let o = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
    const a = et ? et(e) : e.ownerDocument;
    return T.call(a || e, e, (o ? 0 : x.SHOW_ELEMENT) | x.SHOW_COMMENT | x.SHOW_TEXT | x.SHOW_PROCESSING_INSTRUCTION | x.SHOW_CDATA_SECTION, null);
  }, pt = function(e) {
    return e = Ue(e, je, " "), e = Ue(e, pe, " "), e = Ue(e, Ot, " "), e;
  }, Ht = function(e) {
    var o;
    Bt(e);
    const a = (o = e.querySelectorAll) === null || o === void 0 ? void 0 : o.call(e, "template");
    a && z(a, (i) => {
      ze(i.content) && Ht(i.content);
    });
  }, wo = "table,tbody,thead,tfoot,tr,colgroup", Lo = "caption caption,caption col,caption colgroup,caption tbody,caption td,caption tfoot,caption th,caption thead,caption tr,td caption,td col,td colgroup,td tbody,td td,td tfoot,td th,td thead,td tr,th caption,th col,th colgroup,th tbody,th td,th tfoot,th th,th thead,th tr", Ro = _({}, [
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
  ]), Oo = function(e) {
    var o;
    if (we === "application/xhtml+xml") return;
    const a = (o = e.querySelectorAll) === null || o === void 0 ? void 0 : o.call(e, wo);
    !a || a.length === 0 || z(a, (i) => {
      z(en(de(i)), (h) => {
        const g = ne(h);
        if (!(g === v.text ? I(Ar, h.data) : g === v.element && !Ro[J(W(h))])) return;
        let d = i;
        for (; d && J(W(d)) !== "table"; ) d = d === e ? null : te(d);
        const b = d && d !== e ? te(d) : null;
        if (b) try {
          b.insertBefore(h, d);
        } catch {
        }
      });
    });
  }, Mo = function(e) {
    var o;
    if (we === "application/xhtml+xml") return !1;
    const a = (o = e.querySelectorAll) === null || o === void 0 ? void 0 : o.call(e, Lo);
    if (!a || a.length === 0) return !1;
    let i = !1;
    return z(a, (h) => {
      if (i) return;
      const g = te(h), d = g && ne(g) === v.element ? Je(g, "table,caption,td,th") : null;
      d && J(W(d)) !== "table" && (i = !0);
    }), i;
  }, Do = "{}%$<", No = "{}%>", Co = function(e, o) {
    return $(e, "{") !== -1 && $(o, "{") !== -1 || $(e, "}") !== -1 && $(o, "}") !== -1 || $(e, "$") !== -1 && $(o, "{") !== -1 || $(e, "<") !== -1 && $(o, "%") !== -1 || $(e, "%") !== -1 && $(o, ">") !== -1;
  }, Bt = function(e) {
    Oo(e), e.normalize();
    const o = qe(e, !0);
    let a = null;
    const i = [];
    let h = "", g = "", d = o.nextNode();
    for (; d; ) {
      let b = d.data;
      if (I(Gn, b) && (b = Ue(b, Gn, ""), d.data = b), I(jn, b) && (b = pt(b), d.data = b), b && ne(d) === v.text) {
        const ge = b[0], Le = b.slice(-1);
        if ($(Do, Le) !== -1 && (h += Le, Oe(i, d)), $(No, ge) !== -1 && (g += ge), a) {
          const K = a.data, ue = K[K.length - 1] + b[0];
          I(jn, ue) && (a.data = pt(K + b[0]));
        }
        a = d;
      }
      d = o.nextNode();
    }
    Co(h, g) && Mo(e) && z(i, (b) => {
      b.data = Ue(b.data, _r, "");
    });
  }, ht = function(e) {
    const o = re ? re(e) : null;
    return typeof o != "string" || C(o) !== "form" ? !1 : typeof e.nodeName != "string" || typeof e.textContent != "string" || typeof e.removeChild != "function" || e.attributes !== V(e) || typeof e.removeAttribute != "function" || typeof e.removeAttributeNode != "function" || typeof e.getAttributeNode != "function" || typeof e.setAttribute != "function" || typeof e.namespaceURI != "string" || typeof e.insertBefore != "function" || typeof e.hasChildNodes != "function" || e.nodeType !== X(e) || e.childNodes !== de(e);
  }, vn = function(e) {
    if (!X || typeof e != "object" || e === null) return null;
    try {
      const o = X(e);
      return typeof o == "number" ? o : null;
    } catch {
      return null;
    }
  }, ze = function(e) {
    return vn(e) === v.documentFragment;
  }, Fe = function(e) {
    return vn(e) !== null;
  };
  function se(l, e, o) {
    l.length !== 0 && z(l, (a) => {
      a.call(t, e, o, Ye);
    });
  }
  const Io = function(e, o) {
    const a = !!zr[o], i = !!kr[o];
    return !a && !i && !Pr[o] || fe(e) !== oe ? !1 : a ? e.hasChildNodes() : Fe(e.firstElementChild) ? !0 : i && typeof e.textContent == "string" && I(Kt, e.textContent);
  }, ko = function(e, o, a, i) {
    return !!(Ae && a === v.element && !(o === "body" && te(e) === i) && e.hasChildNodes() && !Fe(e.firstElementChild) && I(Kt, e.textContent) && I(Kt, e.innerHTML) || Ae && a === v.element && Io(e, o) || a === v.processingInstruction || Ae && a === v.comment && I(Mr, e.data));
  }, gt = function(e, o) {
    if (e instanceof RegExp) return I(e, o);
    if (e instanceof Function) {
      for (var a = arguments.length, i = new Array(a > 2 ? a - 2 : 0), h = 2; h < a; h++) i[h - 2] = arguments[h];
      return !!e(o, ...i);
    }
    return !1;
  }, Po = function(e, o, a) {
    if (!Ge[o] && Rn(o) && gt(ie.tagNameCheck, o)) return !1;
    if (Pt && !ve[o] && !ve[J(o)]) {
      const i = te(e), h = de(e);
      if (h && i && e !== a) {
        const g = h.length;
        for (let d = g - 1; d >= 0; --d) i.insertBefore(h[d], wt(e));
      }
    }
    return he(e), !0;
  }, wn = function(e, o, a, i) {
    return e.length === 0 ? o : o === a || o === i ? Ke(o) : o;
  }, Ve = function(e, o) {
    return e === o || te(e) !== null ? !1 : (zt && H.neutralizeSubtree(e), H.unmarkVisited(e), !0);
  }, zo = function(e, o) {
    if (H.markVisited(e), se(R.beforeSanitizeElements, e, null), Ve(e, o)) return !0;
    if (ht(e))
      return he(e), !0;
    const a = C(W(e)), i = ne(e);
    if (L = wn(R.uponSanitizeElement, L, Mt, st), se(R.uponSanitizeElement, e, {
      tagName: a,
      allowedTags: L
    }), Ve(e, o)) return !0;
    if (ko(e, a, i, o))
      return he(e), !0;
    if ((Ge[a] || !L[a] && !(We && We(a))) && Po(e, a, o)) return !0;
    if (i === v.element && !So(e) || (a === "noscript" || a === "noembed" || a === "noframes") && I(Dr, e.innerHTML))
      return he(e), !0;
    if (ce && i === v.text) {
      const h = e.textContent, g = pt(h);
      h !== g && (Oe(t.removed, { element: e.cloneNode() }), e.textContent = g);
    }
    return se(R.afterSanitizeElements, e, null), Ve(e, o);
  }, Ln = function(e, o, a) {
    if (sn[o] || xn(o, e) || un && (o === "id" || o === "name") && (a in r || a in Eo)) return !1;
    if (Nt && I(so, o) || ln && I(lo, o)) return !0;
    if (!(O[o] || at && at(o, e))) return Rn(e) && gt(ie.tagNameCheck, e) && gt(ie.attributeNameCheck, o, e) || o === "is" && ie.allowCustomizedBuiltInElements && gt(ie.tagNameCheck, a);
    if (gn[o]) return !0;
    const i = Ue(a, uo, "");
    return I(an, i) || (o === "src" || o === "xlink:href" || o === "href") && e !== "script" && $(a, "data:") === 0 && pn[e] || cn && !I(co, i) ? !0 : !a;
  }, Fo = _({}, [
    "annotation-xml",
    "color-profile",
    "font-face",
    "font-face-format",
    "font-face-name",
    "font-face-src",
    "font-face-uri",
    "missing-glyph"
  ]), Rn = function(e) {
    return !Fo[J(e)] && I(fo, e);
  }, Uo = function(e, o, a, i) {
    if (Y && typeof B == "object" && typeof B.getAttributeType == "function" && !a) switch (B.getAttributeType(e, o)) {
      case "TrustedHTML":
        return _e(i);
      case "TrustedScriptURL":
        return Rt(i);
    }
    return i;
  }, Ho = function(e, o, a, i) {
    try {
      return a ? e.setAttributeNS(a, o, i) : e.setAttribute(o, i), ht(e) ? (he(e), !1) : !0;
    } catch {
      return Pe(o, e), !1;
    }
  }, On = function(e, o) {
    return Ae && I(Nr, o) ? !0 : J(e) === "attributename" && $(o, "href") !== -1;
  }, Bo = function(e, o) {
    if (se(R.beforeSanitizeAttributes, e, null), Ve(e, o)) return;
    const a = Lt(e);
    if (!a || ht(e)) return;
    O = wn(R.uponSanitizeAttribute, O, Dt, lt);
    const i = {
      attrName: "",
      attrValue: "",
      keepAttr: !0,
      allowedAttributes: O,
      forceKeepAttr: void 0
    };
    let h = a.length;
    const g = C(W(e));
    for (; h--; ) {
      const d = a[h];
      if (!d) continue;
      const b = d.name, ge = d.namespaceURI, Le = d.value, K = C(b), ue = Le;
      let S = b === "value" ? ue : lr(ue), be = !1;
      if (i.attrName = K, i.attrValue = S, i.keepAttr = !0, i.forceKeepAttr = void 0, se(R.uponSanitizeAttribute, e, i), S = i.attrValue, dn && (K === "id" || K === "name") && $(S, fn) !== 0 && (Pe(b, e, d), S = fn + S, be = !0), On(b, S)) {
        Pe(b, e, d);
        continue;
      }
      if (!i.forceKeepAttr) {
        if (!i.keepAttr) {
          Pe(b, e, d);
          continue;
        }
        if (!Ct && I(Yn, S)) {
          Pe(b, e, d);
          continue;
        }
        if (ce && (S = pt(S)), !Ln(g, K, S)) {
          Pe(b, e, d);
          continue;
        }
        S = Uo(g, K, ge, S), S !== ue && Ho(e, b, ge, S) && be && In(t.removed);
      }
    }
    se(R.afterSanitizeAttributes, e, null), Ve(e, o);
  }, bt = function(e, o) {
    zo(e, o), Bo(e, o), ze(e.content) && $t(e.content);
  }, Mn = function(e) {
    var o;
    if (!L.selectedcontent && !We) return;
    const a = (o = e.querySelectorAll) === null || o === void 0 ? void 0 : o.call(e, "selectedcontent");
    !a || a.length === 0 || z(en(a), (i) => {
      const h = qe(i);
      let g = h.nextNode();
      for (; g = h.nextNode(); ) bt(g, i);
    });
  }, Dn = function(e) {
    return Se !== null && He(Se, e);
  }, $t = function(e) {
    Se && Et(Se, e);
    let o = null;
    const a = qe(e);
    for (se(R.beforeSanitizeShadowDOM, e, null); o = a.nextNode(); )
      if (se(R.uponSanitizeShadowNode, o, null), bt(o, e), ne(o) === v.element) {
        const i = $e(o);
        ze(i) && !Dn(i) && (jt(i), $t(i));
      }
    Mn(e), ce && Bt(e), se(R.afterSanitizeShadowDOM, e, null);
  }, jt = function(e) {
    const o = [{
      node: e,
      shadow: null
    }];
    for (; o.length > 0; ) {
      const a = o.pop();
      if (a.shadow) {
        Dn(a.shadow) || $t(a.shadow);
        continue;
      }
      const i = a.node, h = ne(i) === v.element, g = de(i);
      if (g) for (let d = g.length - 1; d >= 0; --d) o.push({
        node: g[d],
        shadow: null
      });
      if (h) {
        const d = re ? re(i) : null;
        if (typeof d == "string" && C(d) === "template") {
          const b = i.content;
          ze(b) && o.push({
            node: b,
            shadow: null
          });
        }
      }
      if (h) {
        const d = $e(i);
        ze(d) && o.push({
          node: null,
          shadow: d
        }, {
          node: d,
          shadow: null
        });
      }
    }
  }, $o = function(e) {
    let o = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, a = null, i = null, h = null, g = null;
    if (e || (e = ""), typeof e != "string" && !Fe(e) && (e = mr(e), typeof e != "string"))
      throw le("dirty is not a string, aborting");
    if (!t.isSupported) return e;
    it ? (L = st, O = lt) : mt(o), ft = Ye, t.removed = [];
    const d = zt && typeof e != "string" && Fe(e);
    let b = [];
    const ge = H.saveTracking();
    if (Se = Fe(e) ? Tt() : null, d) {
      H.neutralizePatchLinkage(e), b = H.collectLiveNodes(e);
      const S = W(e);
      if (typeof S == "string") {
        const be = C(S);
        if (!L[be] || Ge[be])
          throw H.failClosed(e, b), le("root node is forbidden and cannot be sanitized in-place");
      }
      if (ht(e))
        throw H.failClosed(e, b), le("root node is clobbered and cannot be sanitized in-place");
      H.startTracking();
    } else if (Fe(e)) {
      a = Sn("<!---->");
      const S = a.ownerDocument;
      i = S.importNode(e, !0);
      const be = i.nodeType === v.element && fe(i) === oe;
      be && S.body && i.nodeName === "BODY" ? (S.documentElement.replaceChild(i, S.body), a = i) : be && i.nodeName === "HTML" ? (S.replaceChild(i, S.documentElement), a = i) : a.appendChild(i), jt(a);
    } else {
      if (!Ce && !ce && !xe && e.indexOf("<") === -1) return k(e);
      if (a = Sn(e), !a) return Ce ? null : kt ? me : "";
    }
    const Le = d ? e : a;
    let K = null;
    try {
      d && (K = H.observeMirrorTargets(b), jt(e));
      const S = qe(Le);
      for (; h = S.nextNode(); ) bt(h, Le);
      d ? H.sanitizeUnvisitedNodes(e, b) : Mn(a);
    } catch (S) {
      throw d && H.failClosed(e, b), S;
    } finally {
      K && H.neutralizeMirrorCopies(K), H.restoreTracking(ge);
    }
    if (d) {
      if (H.neutralizeDiscarded(e, b)) throw le("a node selected for removal could not be safely returned; refusing to sanitize in place");
      return ce && Ht(e), e;
    }
    if (Ce) {
      if (ce && Ht(a), ct)
        for (g = U.call(a.ownerDocument); a.firstChild; ) g.appendChild(a.firstChild);
      else g = a;
      return (O.shadowroot || O.shadowrootmode) && (g = ae.call(s, g, !0)), g;
    }
    ce && Bt(a);
    let ue = xe ? a.outerHTML : a.innerHTML;
    return xe && L["!doctype"] && a.ownerDocument && a.ownerDocument.doctype && a.ownerDocument.doctype.name && I(Lr, a.ownerDocument.doctype.name) && (ue = "<!DOCTYPE " + a.ownerDocument.doctype.name + `>
` + ue), k(ue);
  };
  return t.sanitize = function(l) {
    let e = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    const o = ft, a = L, i = O, h = t.removed, g = Se;
    ft = null;
    try {
      return $o(l, e);
    } finally {
      ft = o, Se = g, o && (it || mt(o), L = a, O = i, t.removed = h);
    }
  }, t.setConfig = function() {
    let l = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    mt(l), it = !0, st = L, lt = O;
  }, t.clearConfig = function() {
    Ye = null, it = !1, st = null, lt = null, Y = De, me = "";
  }, t.isValidAttribute = function(l, e, o) {
    Ye || mt({});
    const a = C(l), i = C(e);
    return typeof o == "string" && (On(e, o) || !Ct && I(Yn, o)) ? !1 : Ln(a, i, o);
  }, t.addHook = function(l, e) {
    typeof e == "function" && j(R, l) && Oe(R[l], e);
  }, t.removeHook = function(l, e) {
    if (j(R, l)) {
      if (e !== void 0) {
        const o = or(R[l], e);
        return o === -1 ? void 0 : rr(R[l], o, 1)[0];
      }
      return In(R[l]);
    }
  }, t.removeHooks = function(l) {
    j(R, l) && (R[l] = []);
  }, t.removeAllHooks = function() {
    R = qn();
  }, t;
}
var At = eo();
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
}, y = (n) => {
  const t = document.getElementById(n);
  if (!t) throw new Error(`Elemento #${n} não encontrado.`);
  return t;
};
function P(n) {
  return n.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function Hr(n) {
  if (!n) return "";
  const t = new Date(n);
  if (Number.isNaN(t.getTime())) return "";
  const r = /* @__PURE__ */ new Date();
  return t.getDate() === r.getDate() && t.getMonth() === r.getMonth() && t.getFullYear() === r.getFullYear() ? t.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }) : t.toLocaleDateString("pt-BR", { day: "2-digit", month: "short" });
}
function tn(n) {
  return n < 1024 ? `${n} B` : n < 1024 * 1024 ? `${(n / 1024).toFixed(1)} KB` : `${(n / (1024 * 1024)).toFixed(1)} MB`;
}
function Z(n, t = !1) {
  const r = y("wm-status-banner");
  if (!n) {
    r.classList.add("hidden");
    return;
  }
  r.textContent = n, r.className = t ? "px-4 py-2 text-sm bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-200 border-b border-red-200 dark:border-red-800" : "px-4 py-2 text-sm bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200 border-b border-emerald-200 dark:border-emerald-800", window.setTimeout(() => r.classList.add("hidden"), 5e3);
}
function Br() {
  const n = y("wm-mailbox-select");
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
function to() {
  const n = u.messages.filter((r) => r.folder === "inbox" && !r.isRead).length, t = u.messages.filter((r) => r.folder === "drafts").length;
  y("wm-count-inbox").textContent = n > 0 ? String(n) : "", y("wm-count-drafts").textContent = t > 0 ? String(t) : "", document.querySelectorAll("[data-folder]").forEach((r) => {
    r.classList.toggle("active", r.dataset.folder === u.activeFolder);
  });
}
function $r() {
  const n = u.searchQuery.trim().toLowerCase();
  return u.messages.filter((t) => t.folder !== u.activeFolder ? !1 : n ? [
    t.subject,
    t.from?.name || "",
    t.from?.address || "",
    t.snippet || "",
    ...(t.to || []).map((s) => s.address)
  ].join(" ").toLowerCase().includes(n) : !0);
}
function Qe() {
  const n = y("wm-message-list"), t = $r();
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
    const s = r.id === u.activeMessageId, c = !r.isRead && r.folder === "inbox", f = r.folder === "sent" ? `Para: ${r.to.map((x) => x.address).join(", ")}` : r.from.name || r.from.address, E = r.attachments?.length ? `<i class="fas fa-paperclip text-xs opacity-60 ml-1" title="${r.attachments.length} anexo(s)"></i>` : "";
    return `
        <button
          type="button"
          data-msg-id="${P(r.id || "")}"
          class="webmail-list-item w-full text-left px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-800/70 ${c ? "unread bg-blue-50/40 dark:bg-blue-950/20" : ""} ${s ? "active" : ""}"
        >
          <div class="flex items-center justify-between gap-2 mb-1">
            <span class="truncate text-sm ${c ? "font-bold text-gray-900 dark:text-white" : "font-medium text-gray-700 dark:text-gray-300"}">
              ${P(f)}
            </span>
            <span class="text-xs text-gray-400 shrink-0">${Hr(r.receivedAt || r.sentAt || r.createdAt)}</span>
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
      const s = r.dataset.msgId;
      s && jr(s);
    });
  });
}
function St() {
  const n = y("wm-reading-pane"), t = u.messages.find((c) => c.id === u.activeMessageId);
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
  const r = t.htmlBody ? At.sanitize(t.htmlBody, { USE_PROFILES: { html: !0 } }) : "", s = t.attachments?.length ? `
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

      ${s}
    </div>
  `, r) {
    const c = document.getElementById("wm-html-frame");
    c && (c.srcdoc = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>body{font-family:Inter,system-ui,sans-serif;font-size:14px;line-height:1.5;color:#1e293b;padding:16px;margin:0;}img{max-width:100%;height:auto;}</style></head><body>${r}</body></html>`);
  }
  document.getElementById("wm-reply-btn")?.addEventListener("click", () => nn("reply", t)), document.getElementById("wm-forward-btn")?.addEventListener("click", () => nn("forward", t)), document.getElementById("wm-trash-btn")?.addEventListener("click", () => void Gr(t));
}
async function jr(n) {
  u.activeMessageId = n, Qe(), St();
  const t = u.messages.find((r) => r.id === n);
  if (t && !t.isRead && u.activeMailbox)
    try {
      await Xn(Kn(Me, "mailboxes", u.activeMailbox, "messages", n), {
        isRead: !0
      });
    } catch (r) {
      console.error("Erro ao marcar como lido:", r);
    }
}
async function Gr(n) {
  if (!u.activeMailbox || !n.id) return;
  const t = Kn(Me, "mailboxes", u.activeMailbox, "messages", n.id);
  try {
    if (n.folder === "trash") {
      if (!window.confirm("Excluir permanentemente esta mensagem?")) return;
      await Vo(t), Z("Mensagem excluída permanentemente.");
    } else
      await Xn(t, { folder: "trash" }), Z("Mensagem movida para a Lixeira.");
    u.activeMessageId = null, St();
  } catch (r) {
    console.error(r), Z("Erro ao atualizar mensagem.", !0);
  }
}
function no(n) {
  u.unsubscribeMessages && (u.unsubscribeMessages(), u.unsubscribeMessages = null);
  const t = Jt(
    Ze(Me, "mailboxes", n, "messages"),
    Yo("createdAt", "desc")
  );
  u.unsubscribeMessages = qo(
    t,
    (r) => {
      u.messages = r.docs.map((s) => ({ id: s.id, ...s.data() })), to(), Qe(), u.activeMessageId && !u.messages.some((s) => s.id === u.activeMessageId) && (u.activeMessageId = null), St();
    },
    (r) => {
      console.error("Erro ao carregar mensagens:", r), Z("Erro ao carregar mensagens da caixa selecionada.", !0);
    }
  );
}
async function Wr(n) {
  try {
    const t = /* @__PURE__ */ new Map(), r = n.email.toLowerCase();
    (n.role || "").toLowerCase() === "admin" ? (await Gt(Ze(Me, "mailboxes"))).forEach((f) => {
      const E = f.data();
      E.active !== !1 && t.set(f.id, { ...E, address: f.id });
    }) : ((await Gt(
      Jt(Ze(Me, "mailboxes"), Nn("owners", "array-contains", n.uid))
    )).forEach((E) => {
      const x = E.data();
      x.active !== !1 && t.set(E.id, { ...x, address: E.id });
    }), (await Gt(
      Jt(Ze(Me, "mailboxes"), Nn("owners", "array-contains", r))
    )).forEach((E) => {
      const x = E.data();
      x.active !== !1 && t.set(E.id, { ...x, address: E.id });
    })), u.mailboxes = Array.from(t.values()).sort(
      (c, f) => c.address.localeCompare(f.address)
    ), !u.activeMailbox && u.mailboxes.length > 0 && (u.activeMailbox = u.mailboxes[0].address), Br(), u.activeMailbox ? no(u.activeMailbox) : Qe();
  } catch (t) {
    console.error("Erro ao carregar caixas de e-mail:", t), Z("Não foi possível carregar suas caixas de e-mail.", !0);
  }
}
function rn() {
  const n = y("wm-compose-attachments-list");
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
      u.pendingAttachments.splice(r, 1), rn();
    });
  });
}
function oo() {
  const n = y("wm-compose-visual"), t = y("wm-compose-body");
  return u.editorMode === "html" ? t.value : u.editorMode === "preview" && t.value || n.innerHTML;
}
function ro(n) {
  const t = document.createElement("div");
  return t.innerHTML = n, (t.textContent || t.innerText || "").trim();
}
function ao(n) {
  const t = u.mailboxes.find((s) => s.address === u.activeMailbox), r = t?.signatureHtml ? `<br><br>${t.signatureHtml}` : "";
  return n + r;
}
function io(n) {
  const t = y("wm-compose-visual"), r = y("wm-compose-body"), s = y("wm-compose-preview"), c = y("wm-rich-toolbar");
  if (u.editorMode === "visual" && n !== "visual" ? r.value = t.innerHTML : u.editorMode === "html" && n === "visual" && (t.innerHTML = At.sanitize(r.value, { USE_PROFILES: { html: !0 } })), u.editorMode = n, document.querySelectorAll("[data-editor-mode]").forEach((f) => {
    f.classList.toggle("active", f.dataset.editorMode === n);
  }), t.classList.toggle("hidden", n !== "visual"), r.classList.toggle("hidden", n !== "html"), s.classList.toggle("hidden", n !== "preview"), c.classList.toggle("hidden", n !== "visual"), n === "preview") {
    const f = At.sanitize(ao(r.value || t.innerHTML), {
      USE_PROFILES: { html: !0 }
    });
    s.srcdoc = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>body{font-family:Inter,system-ui,sans-serif;font-size:14px;line-height:1.5;color:#1e293b;padding:16px;margin:0;}img{max-width:100%;height:auto;}</style></head><body>${f}</body></html>`;
  }
}
function nn(n = "new", t) {
  if (!u.activeMailbox) {
    Z("Nenhuma caixa de e-mail vinculada para enviar.", !0);
    return;
  }
  u.pendingAttachments = [], rn(), u.replyContext = null;
  const r = y("wm-compose-to"), s = y("wm-compose-cc"), c = y("wm-compose-bcc"), f = y("wm-compose-subject"), E = y("wm-compose-visual"), x = y("wm-compose-body"), Q = y("wm-compose-from");
  Q.textContent = u.activeMailbox, s.value = "", c.value = "";
  let M = "";
  if (n === "reply" && t) {
    r.value = t.from.address, f.value = /^re:/i.test(t.subject) ? t.subject : `Re: ${t.subject}`;
    const q = P(t.textBody || "").replace(/\n/g, "<br>");
    M = `<p><br></p><blockquote style="border-left:3px solid #cbd5e1;padding-left:12px;color:#64748b;margin:12px 0;">Em ${new Date(t.createdAt).toLocaleString("pt-BR")}, ${P(t.from.address)} escreveu:<br>${q}</blockquote>`, u.replyContext = {
      inReplyTo: t.messageIdHeader,
      threadId: t.threadId,
      references: [...t.references ?? [], ...t.messageIdHeader ? [t.messageIdHeader] : []]
    };
  } else if (n === "forward" && t) {
    r.value = "", f.value = /^fwd:/i.test(t.subject) ? t.subject : `Fwd: ${t.subject}`;
    const q = t.htmlBody ? At.sanitize(t.htmlBody, { USE_PROFILES: { html: !0 } }) : P(t.textBody || "").replace(/\n/g, "<br>");
    M = `<p><br></p><div style="border-top:1px solid #cbd5e1;padding-top:10px;color:#475569;"><strong>Mensagem encaminhada</strong><br>De: ${P(t.from.address)}<br>Assunto: ${P(t.subject)}<br><br>${q}</div>`;
  } else
    r.value = "", f.value = "";
  E.innerHTML = M, x.value = M, io("visual");
  const B = y("wm-compose-modal");
  y("wm-compose-backdrop").classList.add("open"), B.classList.add("open"), B.setAttribute("aria-hidden", "false");
}
function xt() {
  const n = y("wm-compose-modal");
  y("wm-compose-backdrop").classList.remove("open"), n.classList.remove("open"), n.setAttribute("aria-hidden", "true");
}
function Yr(n) {
  return new Promise((t, r) => {
    const s = new FileReader();
    s.onload = () => {
      const c = String(s.result || ""), f = c.indexOf(",");
      t(f >= 0 ? c.slice(f + 1) : c);
    }, s.onerror = () => r(s.error), s.readAsDataURL(n);
  });
}
async function qr(n) {
  if (n.preventDefault(), !u.activeMailbox || !Qt.currentUser) {
    Z("Sessão inválida. Faça login novamente.", !0);
    return;
  }
  const t = y("wm-send-btn"), r = y("wm-compose-to").value.split(/[,;\s]+/).map((M) => M.trim()).filter(Boolean), s = y("wm-compose-cc").value.split(/[,;\s]+/).map((M) => M.trim()).filter(Boolean), c = y("wm-compose-bcc").value.split(/[,;\s]+/).map((M) => M.trim()).filter(Boolean), f = y("wm-compose-subject").value.trim(), E = oo(), x = ro(E);
  if (r.length === 0) {
    Z("Informe ao menos um destinatário.", !0);
    return;
  }
  const Q = ao(E);
  t.disabled = !0, t.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i> Enviando...';
  try {
    const M = await Qt.currentUser.getIdToken(), B = await fetch("/api/email-send", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${M}`
      },
      body: JSON.stringify({
        fromAddress: u.activeMailbox,
        to: r,
        ...s.length ? { cc: s } : {},
        ...c.length ? { bcc: c } : {},
        subject: f || "(Sem assunto)",
        text: x,
        html: Q,
        ...u.replyContext?.inReplyTo ? { inReplyTo: u.replyContext.inReplyTo } : {},
        ...u.replyContext?.threadId ? { threadId: u.replyContext.threadId } : {},
        ...u.replyContext?.references?.length ? { references: u.replyContext.references } : {},
        ...u.pendingAttachments.length ? {
          attachments: u.pendingAttachments.map((q) => ({
            filename: q.filename,
            contentType: q.contentType,
            contentBase64: q.contentBase64
          }))
        } : {}
      })
    }), G = await B.json();
    if (!B.ok)
      throw new Error(G.error || `Erro HTTP ${B.status}`);
    xt(), Z("E-mail enviado com sucesso!");
  } catch (M) {
    console.error("Erro ao enviar:", M), Z(M instanceof Error ? M.message : "Erro ao enviar e-mail.", !0);
  } finally {
    t.disabled = !1, t.innerHTML = '<i class="fas fa-paper-plane mr-1"></i> Enviar';
  }
}
async function Vr() {
  if (!u.activeMailbox) return;
  const n = y("wm-compose-to").value.split(/[,;\s]+/).map((c) => c.trim()).filter(Boolean).map((c) => ({ address: c })), t = y("wm-compose-subject").value.trim(), r = oo(), s = ro(r);
  try {
    await Wo(Ze(Me, "mailboxes", u.activeMailbox, "messages"), {
      mailbox: u.activeMailbox,
      folder: "drafts",
      from: { address: u.activeMailbox },
      to: n,
      subject: t || "(Rascunho sem assunto)",
      snippet: s.slice(0, 140),
      textBody: s,
      htmlBody: r,
      attachments: [],
      isRead: !0,
      threadId: `draft_${Date.now()}`,
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    }), xt(), Z("Rascunho salvo.");
  } catch (c) {
    console.error(c), Z("Erro ao salvar rascunho.", !0);
  }
}
function Xr() {
  y("wm-compose-btn").addEventListener("click", () => nn("new")), y("wm-compose-close").addEventListener("click", xt), y("wm-compose-backdrop").addEventListener("click", xt), y("wm-save-draft-btn").addEventListener("click", () => void Vr()), y("wm-compose-form").addEventListener("submit", (n) => void qr(n)), document.querySelectorAll("[data-editor-mode]").forEach((n) => {
    n.addEventListener("click", () => {
      const t = n.dataset.editorMode;
      t && io(t);
    });
  }), document.querySelectorAll("[data-cmd]").forEach((n) => {
    n.addEventListener("click", () => {
      const t = n.dataset.cmd;
      if (t)
        if (y("wm-compose-visual").focus(), t === "createLink") {
          const r = window.prompt("Digite a URL do link (ex.: https://southsea.com.br):");
          r && document.execCommand("createLink", !1, r);
        } else
          document.execCommand(t, !1);
    });
  }), y("wm-mailbox-select").addEventListener("change", (n) => {
    const t = n.target;
    t.value && (u.activeMailbox = t.value, u.activeMessageId = null, no(t.value));
  }), y("wm-search-input").addEventListener("input", (n) => {
    u.searchQuery = n.target.value, Qe();
  }), document.querySelectorAll("[data-folder]").forEach((n) => {
    n.addEventListener("click", () => {
      const t = n.dataset.folder;
      t && (u.activeFolder = t, u.activeMessageId = null, to(), Qe(), St());
    });
  }), y("wm-compose-files").addEventListener("change", async (n) => {
    const t = n.target, r = Array.from(t.files || []);
    for (const s of r) {
      if (s.size > 5 * 1024 * 1024) {
        Z(`Arquivo "${s.name}" excede 5 MB.`, !0);
        continue;
      }
      const c = await Yr(s);
      u.pendingAttachments.push({
        filename: s.name,
        contentType: s.type || "application/octet-stream",
        size: s.size,
        contentBase64: c
      });
    }
    t.value = "", rn();
  });
}
function Vn() {
  jo(() => {
    Xr();
    const n = sessionStorage.getItem("currentUser"), t = n ? JSON.parse(n) : null;
    Go(Qt, async (r) => {
      const s = r?.email || t?.email || "";
      if (!r && !t) {
        window.location.href = "login.html";
        return;
      }
      u.user = {
        uid: r?.uid || t?.uid || s,
        email: s,
        name: t?.name,
        role: t?.role
      }, await Wr(u.user);
    });
  });
}
document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", Vn) : Vn();
