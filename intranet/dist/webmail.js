import { auth as en, db as Te } from "../firebase-config.js";
import { loadComponents as Xo } from "../common-ui.js";
import { onAuthStateChanged as Ko } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
import { getDocs as At, collection as $e, query as vt, where as kn, orderBy as Zn, addDoc as Zo, onSnapshot as Qo, updateDoc as Qn, doc as Jn, deleteDoc as Jo } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";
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
    var i, u, f, x, E = [], R = !0, b = !1;
    try {
      if (f = (r = r.call(n)).next, t !== 0) for (; !(R = (i = f.call(r)).done) && (E.push(i.value), E.length !== t); R = !0) ;
    } catch (S) {
      b = !0, u = S;
    } finally {
      try {
        if (!R && (x = r.return) != null && (x = x.call(r), Object(x) !== x)) return;
      } finally {
        if (b) throw u;
      }
    }
    return E;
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
const rr = Object.entries, ar = Object.keys, ir = Object.setPrototypeOf, eo = Object.getPrototypeOf, to = Object.getOwnPropertyDescriptor, $ = Object.freeze, k = Object.seal, Me = Object.create, no = Reflect.apply, sr = Reflect.construct, L = {
  element: 1,
  text: 3,
  processingInstruction: 7,
  comment: 8,
  document: 9,
  documentFragment: 11
}, H = M(Array.prototype.forEach), lr = M(Array.prototype.lastIndexOf), Pn = M(Array.prototype.pop), Oe = M(Array.prototype.push), tn = M(Array.prototype.slice), cr = M(Array.prototype.splice), Be = Array.isArray, xt = rn(Set), _t = M(Set.prototype.add), He = M(Set.prototype.has), ur = M(Set.prototype.delete), dr = rn(Map), zn = M(Map.prototype.get), Fn = M(Map.prototype.set), J = M(String.prototype.toLowerCase), qt = M(String.prototype.toString), fr = M(String.prototype.match), Ue = M(String.prototype.replace), G = M(String.prototype.indexOf), mr = M(String.prototype.trim), pr = M(Number.prototype.toString), hr = M(Boolean.prototype.toString), Un = typeof BigInt > "u" ? null : M(BigInt.prototype.toString), Hn = typeof Symbol > "u" ? null : M(Symbol.prototype.toString), W = M(Object.prototype.hasOwnProperty), Qe = M(Object.prototype.toString), gr = RegExp.prototype.test, z = function(t, r) {
  return t instanceof RegExp && (t.lastIndex = 0), no(gr, t, [r]);
}, le = rn(TypeError);
function M(n) {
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
function _(n, t) {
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
    const u = r[0], f = r[1];
    Be(f) ? t[u] = br(f) : f && typeof f == "object" && f.constructor === Object ? t[u] = wt(f) : t[u] = f;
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
      return Un ? Un(n) : "0";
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
      if (i.get) return M(i.get);
      if (typeof i.value == "function") return M(i.value);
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
    if (r) return r.get ? M(r.get) : null;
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
]), Ar = $([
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
]), xr = $([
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
]), _r = k(/{{[\w\W]*|^[\w\W]*}}/g), vr = k(/<%[\w\W]*|^[\w\W]*%>/g), wr = k(/\${[\w\W]*/g), Wn = k(/{{|}}|\${|<%|%>/), Sr = k(/[{}%$<]+$/g), Lr = k(/[^\t\n\f\r ]/), Yn = k(/\u0000/g), Rr = k(/^data-[\-\w.\u00B7-\uFFFF]+$/), Mr = k(/^aria-[\-\w]+$/), qn = k(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i), Or = k(/^(?:\w+script|data):/i), Dr = k(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g), Cr = k(/^html$/i), Nr = k(/^[a-z][.\w]*(-[.\w]+)+$/i), Qt = k(/<[/\w!]/g), kr = k(/<[/\w]/g), Ir = k(/<[/\w]|^-?>|--!?>|<!-$/g), Pr = k(/<\/no(script|embed|frames)/i), Vn = k(/\/>/i), zr = k(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i), Fr = k(/^[\r\n\t ]+/);
function Ur(n) {
  const t = n.getAttributes, r = n.getChildNodes, i = n.getParentNode, u = n.getShadowRoot, f = n.removeChild, x = n.MutationObserver, E = n.readNodeType, R = n.readNodeName, b = n.isDocumentFragment, S = n.stripAttributeNode, U = n.isPatchLinkageAttribute, X = n.transformCase, Rt = n.isAllowedAttribute, Mt = n.isSafeForXml, tt = n.getRemoved, de = n.createNodeIterator, te = n.sanitizeNode, We = n.runShadowNodeHooks;
  let K = null, Z = null;
  const re = function() {
    return {
      visitedNodes: K,
      returnCounts: Z
    };
  }, nt = function() {
    K = xt(), Z = dr();
  }, ne = function(m) {
    K = m.visitedNodes, Z = m.returnCounts;
  }, q = function(m, p) {
    let v = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !1;
    const A = [m];
    for (; A.length > 0; ) {
      const B = A.pop();
      if (p(B) === !1) continue;
      if (v && E(B) === L.element) {
        const ae = u(B);
        b(ae) && A.push(ae);
      }
      const I = r(B);
      if (I) for (let ae = I.length - 1; ae >= 0; --ae) A.push(I[ae]);
    }
  }, Ee = function(m, p) {
    const v = t(m);
    if (v)
      for (let A = v.length - 1; A >= 0; --A) {
        const B = v[A], I = B && B.name;
        typeof I == "string" && !(p && Rt(I)) && S(m, B, I);
      }
  }, Ae = function(m) {
    q(m, (p) => {
      E(p) === L.element && Ee(p, !0);
    });
  }, ot = function(m) {
    Ae(m);
    const p = r(m);
    p && H(tn(p), (v) => {
      try {
        f(m, v);
      } catch {
      }
    }), E(m) === L.element && Ee(m, !1);
  }, fe = function(m) {
    const p = [];
    return q(m, (v) => {
      p.push(v);
    }, !0), p;
  }, Ot = function(m) {
    let p = null;
    return x && H(m, (v) => {
      E(v) === L.element && X(R(v)) === "selectedcontent" && (p = p || new x(() => {
      }), p.observe(v, { childList: !0 }));
    }), p;
  }, V = function(m) {
    H(m.takeRecords(), (p) => {
      H(p.addedNodes, Ae), H(p.removedNodes, Ae);
    }), m.disconnect();
  }, me = function(m, p) {
    const v = xt();
    H(fe(m), (A) => {
      E(A) === L.element && _t(v, A);
    }), H(p, (A) => {
      E(A) === L.element && !He(v, A) && Ee(A, !0);
    });
  }, De = function(m, p) {
    let v = !1;
    return H(tt(), (A) => {
      A.element && (v = v || A.element === m, Ae(A.element));
    }), me(m, p), v;
  }, rt = function(m, p) {
    ot(m), De(m, p);
  }, Ce = 8, at = "the tree kept changing during in-place sanitization; refusing to return it", it = function(m) {
    if (!K) return;
    _t(K, m);
    const p = zn(Z, m);
    if (p !== void 0) {
      if (p >= Ce) throw le(at);
      Fn(Z, m, p + 1);
    }
  }, xe = function(m) {
    K && (ur(K, m), zn(Z, m) === void 0 && Fn(Z, m, 0));
  }, Dt = function(m, p, v, A) {
    const B = de(m);
    let I;
    for (; I = B.nextNode(); )
      !He(A, I) || He(K, I) || (p && We(I), te(I, v));
  };
  return {
    saveTracking: re,
    startTracking: nt,
    restoreTracking: ne,
    markVisited: it,
    unmarkVisited: xe,
    neutralizeSubtree: Ae,
    neutralizePatchLinkage: function(m) {
      Mt() && q(m, (p) => {
        const v = E(p);
        if (v === L.processingInstruction || v === L.comment && z(kr, p.data)) {
          const A = p === m ? null : i(p);
          return A && (Oe(tt(), { element: p }), f(A, p)), !1;
        }
        if (v === L.element) {
          const A = p, B = X(R(p));
          try {
            A.hasAttribute && A.hasAttribute("patchsrc") && A.removeAttribute("patchsrc"), A.hasAttribute && A.hasAttribute("for") && U("for", B) && A.removeAttribute("for");
          } catch {
          }
        }
        return !0;
      });
    },
    collectLiveNodes: fe,
    observeMirrorTargets: Ot,
    neutralizeMirrorCopies: V,
    sanitizeUnvisitedNodes: function(m, p) {
      const v = K;
      let A = null;
      const B = () => (A || (A = xt(), H(p, (I) => {
        _t(A, I);
      })), A);
      for (let I = 0; ; I++) {
        const ae = fe(m), D = [m];
        let Ye = !1;
        if (H(ae, (pe) => {
          E(pe) === L.documentFragment ? Oe(D, pe) : !Ye && !He(v, pe) && (Ye = He(B(), pe));
        }), !Ye) return;
        if (I >= Ce) throw le(at);
        H(D, (pe, Ct) => {
          Dt(pe, Ct > 0, m, B());
        });
      }
    },
    neutralizeDiscarded: De,
    failClosed: rt
  };
}
const Hr = $(_({}, [
  "style",
  "script",
  "xmp",
  "iframe",
  "noembed",
  "noframes",
  "plaintext",
  "noscript"
])), $r = $(_({}, ["textarea", "title"])), Br = $(_({}, [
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
  const f = "dompurify" + (i ? "#" + i : "");
  try {
    return t.createPolicy(f, {
      createHTML(x) {
        return x;
      },
      createScriptURL(x) {
        return x;
      }
    });
  } catch {
    return console.warn("TrustedTypes policy " + f + " could not be created."), null;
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
  return W(t, r) && Be(t[r]) ? _(u.base ? Je(u.base) : {}, t[r], u.transform) : i;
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
  const i = r, u = n.HTMLTemplateElement, f = n.Node, x = n.Element, E = n.NodeFilter, R = n.DOMParser, b = n.MutationObserver, S = n.trustedTypes, U = x.prototype, X = ee(U, "removeChild"), Rt = ee(U, "removeAttributeNode"), Mt = ee(U, "nextSibling"), tt = ee(U, "closest"), de = ee(U, "childNodes"), te = ee(U, "parentNode"), We = ee(U, "shadowRoot"), K = ee(U, "attributes"), Z = f && f.prototype ? ee(f.prototype, "nodeType") : null, re = f && f.prototype ? ee(f.prototype, "nodeName") : null, nt = f && f.prototype ? ee(f.prototype, "ownerDocument") : null, ne = function(e) {
    return Z ? Z(e) : e.nodeType;
  }, q = function(e) {
    return re ? re(e) : e.nodeName;
  }, Ee = i.currentScript, Ae = Ee && re && J(re(Ee)) === "script" ? Ee : null, ot = Tr(U, "namespaceURI"), fe = function(e) {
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
  }, xe = function(e) {
    return it("createHTML", e);
  }, Dt = function(e) {
    return it("createScriptURL", e);
  }, F = function(e) {
    return V && Ft ? xe(e) : e;
  }, m = function() {
    return rt || (De = Gr(S, Ae), rt = !0), De;
  }, p = r, v = p.implementation, A = p.createNodeIterator, B = p.createDocumentFragment, I = p.getElementsByTagName, ae = i.importNode;
  let D = Xn();
  t.isSupported = !!v && typeof v.createDocument == "function";
  const Ye = _r, pe = vr, Ct = wr, po = Rr, ho = Mr, go = Or, bo = Dr, yo = Nr;
  let ln = qn, O = null;
  const Nt = _({}, [
    ...$n,
    ...Vt,
    ...Xt,
    ...Kt,
    ...Bn
  ]);
  let C = null;
  const kt = _({}, [
    ...jn,
    ...Zt,
    ...Gn,
    ...Et
  ]);
  let ie = null, qe = null, cn = null, Ve = null, st = null, un = !0, It = !0, dn = !1, Pt = !0, ce = !1, _e = !0, ve = !1, lt = !1, ct = null, ut = null, zt = !1, Ne = !1, dt = !1, Ft = !1, fn = !0, mn = !1;
  const pn = "user-content-";
  let Ut = !0, Ht = !1, we = null, ke = !1, Se = null;
  const hn = _({}, [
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
  const bn = _({}, [
    "audio",
    "video",
    "img",
    "source",
    "image",
    "track"
  ]);
  let yn = null;
  const Tn = _({}, [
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
  const To = _({}, [
    ft,
    mt,
    oe
  ], qt), Eo = $(_({}, [
    "mi",
    "mo",
    "mn",
    "ms",
    "mtext"
  ]));
  let $t = null;
  const Ao = $(_({}, ["annotation-xml"]));
  let Bt = null;
  const xo = $(Me(null)), _o = _({}, [
    "title",
    "style",
    "font",
    "a",
    "script"
  ]);
  let Le = null;
  const vo = ["application/xhtml+xml", "text/html"], wo = "text/html";
  let P = null, Xe = null, pt = null;
  const So = r.createElement("form"), An = function(e) {
    return e instanceof RegExp || e instanceof Function;
  }, ht = function() {
    let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    (!e || typeof e != "object") && (e = {}), e = wt(e), Le = vo.indexOf(e.PARSER_MEDIA_TYPE) === -1 ? wo : e.PARSER_MEDIA_TYPE, P = Le === "application/xhtml+xml" ? qt : J, O = ye(e, "ALLOWED_TAGS", Nt, { transform: P }), C = ye(e, "ALLOWED_ATTR", kt, { transform: P }), En = ye(e, "ALLOWED_NAMESPACES", To, { transform: qt }), yn = ye(e, "ADD_URI_SAFE_ATTR", Tn, {
      transform: P,
      base: Tn
    }), gn = ye(e, "ADD_DATA_URI_TAGS", bn, {
      transform: P,
      base: bn
    }), Se = ye(e, "FORBID_CONTENTS", hn, { transform: P }), qe = ye(e, "FORBID_TAGS", Me(null), { transform: P }), cn = ye(e, "FORBID_ATTR", Me(null), { transform: P }), ke = W(e, "USE_PROFILES") ? e.USE_PROFILES && typeof e.USE_PROFILES == "object" ? wt(e.USE_PROFILES) : e.USE_PROFILES : !1, un = e.ALLOW_ARIA_ATTR !== !1, It = e.ALLOW_DATA_ATTR !== !1, dn = e.ALLOW_UNKNOWN_PROTOCOLS || !1, Pt = e.ALLOW_SELF_CLOSE_IN_ATTR !== !1, ce = e.SAFE_FOR_TEMPLATES || !1, _e = e.SAFE_FOR_XML !== !1, ve = e.WHOLE_DOCUMENT || !1, Ne = e.RETURN_DOM || !1, dt = e.RETURN_DOM_FRAGMENT || !1, Ft = e.RETURN_TRUSTED_TYPE || !1, zt = e.FORCE_BODY || !1, fn = e.SANITIZE_DOM !== !1, mn = e.SANITIZE_NAMED_PROPS || !1, Ut = e.KEEP_CONTENT !== !1, Ht = e.IN_PLACE || !1, ln = Er(e.ALLOWED_URI_REGEXP) ? e.ALLOWED_URI_REGEXP : qn, Ie = typeof e.NAMESPACE == "string" ? e.NAMESPACE : oe, $t = Jt(e, "MATHML_TEXT_INTEGRATION_POINTS", Eo), Bt = Jt(e, "HTML_INTEGRATION_POINTS", Ao);
    const o = Jt(e, "CUSTOM_ELEMENT_HANDLING", xo);
    if (ie = Me(null), W(o, "tagNameCheck") && An(o.tagNameCheck) && (ie.tagNameCheck = o.tagNameCheck), W(o, "attributeNameCheck") && An(o.attributeNameCheck) && (ie.attributeNameCheck = o.attributeNameCheck), W(o, "allowCustomizedBuiltInElements") && typeof o.allowCustomizedBuiltInElements == "boolean" && (ie.allowCustomizedBuiltInElements = o.allowCustomizedBuiltInElements), k(ie), ce && (It = !1), dt && (Ne = !0), ke && ((W(e, "ALLOWED_TAGS") || W(e, "ALLOWED_ATTR")) && typeof console < "u" && typeof console.warn == "function" && console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together."), O = _({}, Bn), C = Me(null), ke.html === !0 && (_(O, $n), _(C, jn)), ke.svg === !0 && (_(O, Vt), _(C, Zt), _(C, Et)), ke.svgFilters === !0 && (_(O, Xt), _(C, Zt), _(C, Et)), ke.mathMl === !0 && (_(O, Kt), _(C, Gn), _(C, Et))), Ve = null, st = null, W(e, "ADD_TAGS") && (typeof e.ADD_TAGS == "function" ? Ve = e.ADD_TAGS : Be(e.ADD_TAGS) && (O === Nt && (O = Je(O)), _(O, e.ADD_TAGS, P))), W(e, "ADD_ATTR") && (typeof e.ADD_ATTR == "function" ? st = e.ADD_ATTR : Be(e.ADD_ATTR) && (C === kt && (C = Je(C)), _(C, e.ADD_ATTR, P))), W(e, "ADD_FORBID_CONTENTS") && Be(e.ADD_FORBID_CONTENTS) && (Se === hn && (Se = Je(Se)), _(Se, e.ADD_FORBID_CONTENTS, P)), Ut && (O["#text"] = !0), ve && _(O, [
      "html",
      "head",
      "body"
    ]), O.table && (O.tbody = !0, delete qe.tbody), e.TRUSTED_TYPES_POLICY) {
      if (typeof e.TRUSTED_TYPES_POLICY.createHTML != "function") throw le('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
      if (typeof e.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw le('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
      const a = V;
      V = e.TRUSTED_TYPES_POLICY;
      try {
        me = xe("");
      } catch (s) {
        throw V = a, s;
      }
    } else e.TRUSTED_TYPES_POLICY === null ? (V = void 0, me = "") : (V === void 0 && (V = m()), V && typeof me == "string" && (me = xe("")));
    Xe = $(e);
  }, xn = _({}, [
    ...Vt,
    ...Xt,
    ...Ar
  ]), _n = _({}, [...Kt, ...xr]), Lo = function(e, o, a) {
    return o === oe ? e === "svg" : o === ft ? e === "svg" && (a === "annotation-xml" || $t[a]) : !!xn[e];
  }, Ro = function(e, o, a) {
    return o === oe ? e === "math" : o === mt ? e === "math" && Bt[a] : !!_n[e];
  }, Mo = function(e, o, a) {
    return o === mt && !Bt[a] || o === ft && !$t[a] ? !1 : !_n[e] && (_o[e] || !xn[e]);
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
      if (Ne || dt) try {
        he(o);
      } catch {
      }
      else try {
        o.setAttribute(e, "");
      } catch {
      }
  }, wn = function(e, o) {
    return _e ? e === "patchsrc" ? !0 : e === "for" && o !== "label" && o !== "output" : !1;
  }, j = Ur({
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
    isAllowedAttribute: (c) => !!C[P(c)],
    isSafeForXml: () => _e,
    getRemoved: () => t.removed,
    createNodeIterator: (c) => Ke(c),
    sanitizeNode(c, e) {
      Tt(c, e);
    },
    runShadowNodeHooks(c) {
      se(D.uponSanitizeShadowNode, c, null);
    }
  }), Do = function(e) {
    const o = de(e)[0];
    o && J(q(o)) === "remove" && he(o);
  }, Sn = function(e) {
    let o = null, a = null;
    if (zt) e = "<remove></remove>" + e;
    else {
      const y = fr(e, Fr);
      a = y && y[0];
    }
    Le === "application/xhtml+xml" && Ie === oe && (e = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + e + "</body></html>");
    const s = V ? xe(e) : e;
    if (Ie === oe) try {
      o = new R().parseFromString(s, Le);
    } catch {
    }
    if (!o || !o.documentElement) {
      o = v.createDocument(Ie, "template", null);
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
    return A.call(a || e, e, (o ? 0 : E.SHOW_ELEMENT) | E.SHOW_COMMENT | E.SHOW_TEXT | E.SHOW_PROCESSING_INSTRUCTION | E.SHOW_CDATA_SECTION, null);
  }, gt = function(e) {
    return e = Ue(e, Ye, " "), e = Ue(e, pe, " "), e = Ue(e, Ct, " "), e;
  }, jt = function(e) {
    var o;
    Gt(e);
    const a = (o = e.querySelectorAll) === null || o === void 0 ? void 0 : o.call(e, "template");
    a && H(a, (s) => {
      ze(s.content) && jt(s.content);
    });
  }, Co = "table,tbody,thead,tfoot,tr,colgroup", No = "caption caption,caption col,caption colgroup,caption tbody,caption td,caption tfoot,caption th,caption thead,caption tr,td caption,td col,td colgroup,td tbody,td td,td tfoot,td th,td thead,td tr,th caption,th col,th colgroup,th tbody,th td,th tfoot,th th,th thead,th tr", ko = _({}, [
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
        if (!(y === L.text ? z(Lr, g.data) : y === L.element && !ko[J(q(g))])) return;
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
    const a = (o = e.querySelectorAll) === null || o === void 0 ? void 0 : o.call(e, No);
    if (!a || a.length === 0) return !1;
    let s = !1;
    return H(a, (g) => {
      if (s) return;
      const y = te(g), d = y && ne(y) === L.element ? tt(y, "table,caption,td,th") : null;
      d && J(q(d)) !== "table" && (s = !0);
    }), s;
  }, zo = "{}%$<", Fo = "{}%>", Uo = function(e, o) {
    return G(e, "{") !== -1 && G(o, "{") !== -1 || G(e, "}") !== -1 && G(o, "}") !== -1 || G(e, "$") !== -1 && G(o, "{") !== -1 || G(e, "<") !== -1 && G(o, "%") !== -1 || G(e, "%") !== -1 && G(o, ">") !== -1;
  }, Gt = function(e) {
    Io(e), e.normalize();
    const o = Ke(e, !0);
    let a = null;
    const s = [];
    let g = "", y = "", d = o.nextNode();
    for (; d; ) {
      let T = d.data;
      if (z(Yn, T) && (T = Ue(T, Yn, ""), d.data = T), z(Wn, T) && (T = gt(T), d.data = T), T && ne(d) === L.text) {
        const ge = T[0], Re = T.slice(-1);
        if (G(zo, Re) !== -1 && (g += Re, Oe(s, d)), G(Fo, ge) !== -1 && (y += ge), a) {
          const Q = a.data, ue = Q[Q.length - 1] + T[0];
          z(Wn, ue) && (a.data = gt(Q + T[0]));
        }
        a = d;
      }
      d = o.nextNode();
    }
    Uo(g, y) && Po(e) && H(s, (T) => {
      T.data = Ue(T.data, Sr, "");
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
  }, Fe = function(e) {
    return Ln(e) !== null;
  };
  function se(c, e, o) {
    c.length !== 0 && H(c, (a) => {
      a.call(t, e, o, Xe);
    });
  }
  const Ho = function(e, o) {
    const a = !!Br[o], s = !!Hr[o];
    return !a && !s && !$r[o] || fe(e) !== oe ? !1 : a ? e.hasChildNodes() : Fe(e.firstElementChild) ? !0 : s && typeof e.textContent == "string" && z(Qt, e.textContent);
  }, $o = function(e, o, a, s) {
    return !!(_e && a === L.element && !(o === "body" && te(e) === s) && e.hasChildNodes() && !Fe(e.firstElementChild) && z(Qt, e.textContent) && z(Qt, e.innerHTML) || _e && a === L.element && Ho(e, o) || a === L.processingInstruction || _e && a === L.comment && z(Ir, e.data));
  }, yt = function(e, o) {
    if (e instanceof RegExp) return z(e, o);
    if (e instanceof Function) {
      for (var a = arguments.length, s = new Array(a > 2 ? a - 2 : 0), g = 2; g < a; g++) s[g - 2] = arguments[g];
      return !!e(o, ...s);
    }
    return !1;
  }, Bo = function(e, o, a) {
    if (!qe[o] && On(o) && yt(ie.tagNameCheck, o)) return !1;
    if (Ut && !Se[o] && !Se[J(o)]) {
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
    if (j.markVisited(e), se(D.beforeSanitizeElements, e, null), Ze(e, o)) return !0;
    if (bt(e))
      return he(e), !0;
    const a = P(q(e)), s = ne(e);
    if (O = Rn(D.uponSanitizeElement, O, Nt, ct), se(D.uponSanitizeElement, e, {
      tagName: a,
      allowedTags: O
    }), Ze(e, o)) return !0;
    if ($o(e, a, s, o))
      return he(e), !0;
    if ((qe[a] || !O[a] && !(Ve && Ve(a))) && Bo(e, a, o)) return !0;
    if (s === L.element && !Oo(e) || (a === "noscript" || a === "noembed" || a === "noframes") && z(Pr, e.innerHTML))
      return he(e), !0;
    if (ce && s === L.text) {
      const g = e.textContent, y = gt(g);
      g !== y && (Oe(t.removed, { element: e.cloneNode() }), e.textContent = y);
    }
    return se(D.afterSanitizeElements, e, null), Ze(e, o);
  }, Mn = function(e, o, a) {
    if (cn[o] || wn(o, e) || fn && (o === "id" || o === "name") && (a in r || a in So)) return !1;
    if (It && z(po, o) || un && z(ho, o)) return !0;
    if (!(C[o] || st && st(o, e))) return On(e) && yt(ie.tagNameCheck, e) && yt(ie.attributeNameCheck, o, e) || o === "is" && ie.allowCustomizedBuiltInElements && yt(ie.tagNameCheck, a);
    if (yn[o]) return !0;
    const s = Ue(a, bo, "");
    return z(ln, s) || (o === "src" || o === "xlink:href" || o === "href") && e !== "script" && G(a, "data:") === 0 && gn[e] || dn && !z(go, s) ? !0 : !a;
  }, Go = _({}, [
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
        return xe(s);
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
    if (se(D.beforeSanitizeAttributes, e, null), Ze(e, o)) return;
    const a = Ot(e);
    if (!a || bt(e)) return;
    C = Rn(D.uponSanitizeAttribute, C, kt, ut);
    const s = {
      attrName: "",
      attrValue: "",
      keepAttr: !0,
      allowedAttributes: C,
      forceKeepAttr: void 0
    };
    let g = a.length;
    const y = P(q(e));
    for (; g--; ) {
      const d = a[g];
      if (!d) continue;
      const T = d.name, ge = d.namespaceURI, Re = d.value, Q = P(T), ue = Re;
      let w = T === "value" ? ue : mr(ue), be = !1;
      if (s.attrName = Q, s.attrValue = w, s.keepAttr = !0, s.forceKeepAttr = void 0, se(D.uponSanitizeAttribute, e, s), w = s.attrValue, mn && (Q === "id" || Q === "name") && G(w, pn) !== 0 && (Pe(T, e, d), w = pn + w, be = !0), Dn(T, w)) {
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
    se(D.afterSanitizeAttributes, e, null), Ze(e, o);
  }, Tt = function(e, o) {
    jo(e, o), qo(e, o), ze(e.content) && Wt(e.content);
  }, Cn = function(e) {
    var o;
    if (!O.selectedcontent && !Ve) return;
    const a = (o = e.querySelectorAll) === null || o === void 0 ? void 0 : o.call(e, "selectedcontent");
    !a || a.length === 0 || H(tn(a), (s) => {
      const g = Ke(s);
      let y = g.nextNode();
      for (; y = g.nextNode(); ) Tt(y, s);
    });
  }, Nn = function(e) {
    return we !== null && He(we, e);
  }, Wt = function(e) {
    we && _t(we, e);
    let o = null;
    const a = Ke(e);
    for (se(D.beforeSanitizeShadowDOM, e, null); o = a.nextNode(); )
      if (se(D.uponSanitizeShadowNode, o, null), Tt(o, e), ne(o) === L.element) {
        const s = We(o);
        ze(s) && !Nn(s) && (Yt(s), Wt(s));
      }
    Cn(e), ce && Gt(e), se(D.afterSanitizeShadowDOM, e, null);
  }, Yt = function(e) {
    const o = [{
      node: e,
      shadow: null
    }];
    for (; o.length > 0; ) {
      const a = o.pop();
      if (a.shadow) {
        Nn(a.shadow) || Wt(a.shadow);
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
    if (e || (e = ""), typeof e != "string" && !Fe(e) && (e = yr(e), typeof e != "string"))
      throw le("dirty is not a string, aborting");
    if (!t.isSupported) return e;
    lt ? (O = ct, C = ut) : ht(o), pt = Xe, t.removed = [];
    const d = Ht && typeof e != "string" && Fe(e);
    let T = [];
    const ge = j.saveTracking();
    if (we = Fe(e) ? xt() : null, d) {
      j.neutralizePatchLinkage(e), T = j.collectLiveNodes(e);
      const w = q(e);
      if (typeof w == "string") {
        const be = P(w);
        if (!O[be] || qe[be])
          throw j.failClosed(e, T), le("root node is forbidden and cannot be sanitized in-place");
      }
      if (bt(e))
        throw j.failClosed(e, T), le("root node is clobbered and cannot be sanitized in-place");
      j.startTracking();
    } else if (Fe(e)) {
      a = Sn("<!---->");
      const w = a.ownerDocument;
      s = w.importNode(e, !0);
      const be = s.nodeType === L.element && fe(s) === oe;
      be && w.body && s.nodeName === "BODY" ? (w.documentElement.replaceChild(s, w.body), a = s) : be && s.nodeName === "HTML" ? (w.replaceChild(s, w.documentElement), a = s) : a.appendChild(s), Yt(a);
    } else {
      if (!Ne && !ce && !ve && e.indexOf("<") === -1) return F(e);
      if (a = Sn(e), !a) return Ne ? null : Ft ? me : "";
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
    if (Ne) {
      if (ce && jt(a), dt)
        for (y = B.call(a.ownerDocument); a.firstChild; ) y.appendChild(a.firstChild);
      else y = a;
      return (C.shadowroot || C.shadowrootmode) && (y = ae.call(i, y, !0)), y;
    }
    ce && Gt(a);
    let ue = ve ? a.outerHTML : a.innerHTML;
    return ve && O["!doctype"] && a.ownerDocument && a.ownerDocument.doctype && a.ownerDocument.doctype.name && z(Cr, a.ownerDocument.doctype.name) && (ue = "<!DOCTYPE " + a.ownerDocument.doctype.name + `>
` + ue), F(ue);
  };
  return t.sanitize = function(c) {
    let e = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    const o = pt, a = O, s = C, g = t.removed, y = we;
    pt = null;
    try {
      return Vo(c, e);
    } finally {
      pt = o, we = y, o && (lt || ht(o), O = a, C = s, t.removed = g);
    }
  }, t.setConfig = function() {
    let c = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    ht(c), lt = !0, ct = O, ut = C;
  }, t.clearConfig = function() {
    Xe = null, lt = !1, ct = null, ut = null, V = De, me = "";
  }, t.isValidAttribute = function(c, e, o) {
    Xe || ht({});
    const a = P(c), s = P(e);
    return typeof o == "string" && (Dn(e, o) || !Pt && z(Vn, o)) ? !1 : Mn(a, s, o);
  }, t.addHook = function(c, e) {
    typeof e == "function" && W(D, c) && Oe(D[c], e);
  }, t.removeHook = function(c, e) {
    if (W(D, c)) {
      if (e !== void 0) {
        const o = lr(D[c], e);
        return o === -1 ? void 0 : cr(D[c], o, 1)[0];
      }
      return Pn(D[c]);
    }
  }, t.removeHooks = function(c) {
    W(D, c) && (D[c] = []);
  }, t.removeAllHooks = function() {
    D = Xn();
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
}, h = (n) => {
  const t = document.getElementById(n);
  if (!t) throw new Error(`Elemento #${n} não encontrado.`);
  return t;
};
function N(n) {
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
  const r = document.getElementById("wm-toast-container");
  if (!r || !n) return;
  const i = document.createElement("div");
  i.className = `wm-toast${t ? " is-error" : ""}`, i.setAttribute("role", t ? "alert" : "status");
  const u = document.createElement("i");
  u.className = t ? "fas fa-exclamation-circle text-red-500 text-sm shrink-0" : "fas fa-check-circle text-emerald-500 text-sm shrink-0";
  const f = document.createElement("span");
  f.textContent = n;
  const x = document.createElement("button");
  for (x.type = "button", x.className = "wm-toast-close", x.setAttribute("aria-label", "Fechar notificação"), x.innerHTML = "&times;", i.append(u, f, x), r.appendChild(i); r.children.length > 3; )
    r.firstElementChild?.remove();
  requestAnimationFrame(() => i.classList.add("show"));
  let E = !1;
  const R = () => {
    E || (E = !0, i.classList.remove("show"), window.setTimeout(() => i.remove(), 220));
  };
  x.addEventListener("click", R), window.setTimeout(R, t ? 5e3 : 3e3);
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
  const n = h("wm-mailbox-trigger"), t = h("wm-mailbox-avatar"), r = h("wm-mailbox-name"), i = h("wm-mailbox-address"), u = h("wm-mailbox-chevron"), f = h("wm-mailbox-menu");
  if (l.mailboxes.length === 0) {
    t.textContent = "!", r.textContent = "Sem caixa vinculada", i.textContent = "", u.classList.add("hidden"), n.disabled = !0, f.innerHTML = "";
    return;
  }
  const x = l.mailboxes.find((b) => b.address === l.activeMailbox) || l.mailboxes[0], E = x.displayName || x.address.split("@")[0];
  t.textContent = E.charAt(0).toUpperCase(), r.textContent = E, i.textContent = x.address, n.title = `${E} (${x.address})`;
  const R = l.mailboxes.length > 1;
  if (n.disabled = !R, u.classList.toggle("hidden", !R), !R) {
    f.innerHTML = "", je();
    return;
  }
  f.innerHTML = l.mailboxes.map((b) => {
    const S = b.displayName || b.address.split("@")[0], U = b.address === l.activeMailbox;
    return `
        <button
          type="button"
          role="option"
          aria-selected="${U}"
          data-mailbox-option="${N(b.address)}"
          class="wm-mailbox-option ${U ? "active" : ""}"
        >
          <span class="w-6 h-6 rounded-full ${U ? "bg-slate-900 dark:bg-blue-600 text-white" : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200"} text-[11px] font-bold flex items-center justify-center shrink-0">
            ${N(S.charAt(0).toUpperCase())}
          </span>
          <span class="min-w-0 flex-1">
            <span class="block text-xs font-semibold text-gray-900 dark:text-white truncate">${N(S)}</span>
            <span class="block text-[10px] text-gray-500 dark:text-gray-400 truncate">${N(b.address)}</span>
          </span>
          ${U ? '<i class="fas fa-check text-[10px] text-blue-600 dark:text-blue-400 shrink-0"></i>' : ""}
        </button>
      `;
  }).join(""), f.querySelectorAll("[data-mailbox-option]").forEach((b) => {
    b.addEventListener("click", () => {
      const S = b.dataset.mailboxOption;
      S && qr(S);
    });
  });
}
function an() {
  const n = l.messages.filter((r) => r.folder === "inbox" && !r.isRead).length, t = l.messages.filter((r) => r.folder === "drafts").length;
  h("wm-count-inbox").textContent = n > 0 ? String(n) : "", h("wm-count-drafts").textContent = t > 0 ? String(t) : "", document.querySelectorAll("[data-folder]").forEach((r) => {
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
  const n = h("wm-message-list"), t = Vr();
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
    const i = r.id === l.activeMessageId, u = !r.isRead && r.folder === "inbox", f = r.folder === "sent" ? `Para: ${r.to.map((E) => E.address).join(", ")}` : r.from.name || r.from.address, x = r.attachments?.length ? `<i class="fas fa-paperclip text-xs opacity-60 ml-1" title="${r.attachments.length} anexo(s)"></i>` : "";
    return `
        <button
          type="button"
          data-msg-id="${N(r.id || "")}"
          class="webmail-list-item w-full text-left px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-800/70 ${u ? "unread bg-blue-50/40 dark:bg-blue-950/20" : ""} ${i ? "active" : ""}"
        >
          <div class="flex items-center justify-between gap-2 mb-1">
            <span class="truncate text-sm ${u ? "font-bold text-gray-900 dark:text-white" : "font-medium text-gray-700 dark:text-gray-300"}">
              ${N(f)}
            </span>
            <span class="text-xs text-gray-400 shrink-0">${Wr(r.receivedAt || r.sentAt || r.createdAt)}</span>
          </div>
          <div class="flex items-center justify-between gap-1">
            <span class="truncate text-sm ${u ? "font-semibold text-gray-900 dark:text-white" : "text-gray-600 dark:text-gray-300"}">
              ${N(r.subject || "(Sem assunto)")}
            </span>
            ${x}
          </div>
          <p class="truncate text-xs text-gray-500 dark:text-gray-400 mt-0.5">${N(r.snippet || "")}</p>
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
  const n = h("wm-reading-pane"), t = l.messages.find((u) => u.id === l.activeMessageId);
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
    (u) => u.downloadUrl ? `<a href="${N(u.downloadUrl)}" target="_blank" rel="noopener noreferrer"
                     class="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 text-xs">
                     <i class="fas fa-paperclip text-blue-500"></i>
                     <span>${N(u.filename)}</span>
                     <span class="text-gray-400">(${nn(u.size)})</span>
                   </a>` : `<span class="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-xs opacity-70">
                     <i class="fas fa-paperclip"></i>
                     <span>${N(u.filename)} (${nn(u.size)})</span>
                   </span>`
  ).join("")}
        </div>
      </div>
    ` : "";
  if (n.innerHTML = `
    <div class="p-6 flex flex-col h-full overflow-y-auto">
      <div class="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-gray-200 dark:border-gray-700">
        <div>
          <h2 class="text-xl font-bold text-gray-900 dark:text-white">${N(t.subject || "(Sem assunto)")}</h2>
          <div class="mt-2 text-sm text-gray-600 dark:text-gray-300 space-y-0.5">
            <p><span class="font-semibold">De:</span> ${N(t.from.name ? `${t.from.name} <${t.from.address}>` : t.from.address)}</p>
            <p><span class="font-semibold">Para:</span> ${N(t.to.map((u) => u.address).join(", "))}</p>
            ${t.cc?.length ? `<p><span class="font-semibold">Cc:</span> ${N(t.cc.map((u) => u.address).join(", "))}</p>` : ""}
            ${t.bcc?.length ? `<p><span class="font-semibold">Cco:</span> ${N(t.bcc.map((u) => u.address).join(", "))}</p>` : ""}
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
        ${r ? '<iframe id="wm-html-frame" class="webmail-iframe" sandbox="allow-popups allow-popups-to-escape-sandbox"></iframe>' : `<pre class="whitespace-pre-wrap font-sans text-sm leading-relaxed text-gray-800 dark:text-gray-200">${N(t.textBody || "")}</pre>`}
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
    (n.role || "").toLowerCase() === "admin" ? (await At($e(Te, "mailboxes"))).forEach((R) => {
      const b = R.data();
      b.active !== !1 && t.set(R.id, { ...b, address: R.id });
    }) : ((await At(
      vt($e(Te, "mailboxes"), kn("owners", "array-contains", n.uid))
    )).forEach((b) => {
      const S = b.data();
      S.active !== !1 && t.set(b.id, { ...S, address: b.id });
    }), (await At(
      vt($e(Te, "mailboxes"), kn("owners", "array-contains", r))
    )).forEach((b) => {
      const S = b.data();
      S.active !== !1 && t.set(b.id, { ...S, address: b.id });
    })), l.mailboxes = Array.from(t.values()).sort(
      (E, R) => E.address.localeCompare(R.address)
    );
    const u = Yr(n), f = l.activeMailbox && l.mailboxes.some((E) => E.address === l.activeMailbox), x = u && l.mailboxes.some((E) => E.address === u);
    f || (x && u ? l.activeMailbox = u : l.mailboxes.length > 0 ? (l.activeMailbox = l.mailboxes[0].address, ao(l.activeMailbox)) : l.activeMailbox = null), io(), l.activeMailbox ? so(l.activeMailbox) : Ge();
  } catch (t) {
    console.error("Erro ao carregar caixas de e-mail:", t), Y("Não foi possível carregar suas caixas de e-mail.", !0);
  }
}
function sn() {
  const n = h("wm-compose-attachments-list");
  if (l.pendingAttachments.length === 0) {
    n.innerHTML = "";
    return;
  }
  n.innerHTML = l.pendingAttachments.map(
    (t, r) => `
      <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-gray-100 dark:bg-gray-700 text-xs">
        <i class="fas fa-paperclip text-blue-500"></i>
        ${N(t.filename)} (${nn(t.size)})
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
  const n = h("wm-compose-visual"), t = h("wm-compose-body");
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
  const t = h("wm-compose-visual"), r = h("wm-compose-body"), i = h("wm-compose-preview"), u = h("wm-rich-toolbar");
  if (l.editorMode === "visual" && n !== "visual" ? r.value = t.innerHTML : l.editorMode === "html" && n === "visual" && (t.innerHTML = St.sanitize(r.value, { USE_PROFILES: { html: !0 } })), l.editorMode = n, document.querySelectorAll("[data-editor-mode]").forEach((f) => {
    f.classList.toggle("active", f.dataset.editorMode === n);
  }), t.classList.toggle("hidden", n !== "visual"), r.classList.toggle("hidden", n !== "html"), i.classList.toggle("hidden", n !== "preview"), u.classList.toggle("hidden", n !== "visual"), n === "preview") {
    const f = St.sanitize(fo(r.value || t.innerHTML), {
      USE_PROFILES: { html: !0 }
    });
    i.srcdoc = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>body{font-family:Inter,system-ui,sans-serif;font-size:14px;line-height:1.5;color:#1e293b;padding:16px;margin:0;}img{max-width:100%;height:auto;}</style></head><body>${f}</body></html>`;
  }
}
function on(n = "new", t) {
  if (!l.activeMailbox) {
    Y("Nenhuma caixa de e-mail vinculada para enviar.", !0);
    return;
  }
  l.pendingAttachments = [], sn(), l.replyContext = null;
  const r = h("wm-compose-to"), i = h("wm-compose-cc"), u = h("wm-compose-bcc"), f = h("wm-compose-subject"), x = h("wm-compose-visual"), E = h("wm-compose-body"), R = h("wm-compose-from");
  R.textContent = l.activeMailbox, i.value = "", u.value = "";
  let b = "";
  if (n === "reply" && t) {
    r.value = t.from.address, f.value = /^re:/i.test(t.subject) ? t.subject : `Re: ${t.subject}`;
    const X = N(t.textBody || "").replace(/\n/g, "<br>");
    b = `<p><br></p><blockquote style="border-left:3px solid #cbd5e1;padding-left:12px;color:#64748b;margin:12px 0;">Em ${new Date(t.createdAt).toLocaleString("pt-BR")}, ${N(t.from.address)} escreveu:<br>${X}</blockquote>`, l.replyContext = {
      inReplyTo: t.messageIdHeader,
      threadId: t.threadId,
      references: [...t.references ?? [], ...t.messageIdHeader ? [t.messageIdHeader] : []]
    };
  } else if (n === "forward" && t) {
    r.value = "", f.value = /^fwd:/i.test(t.subject) ? t.subject : `Fwd: ${t.subject}`;
    const X = t.htmlBody ? St.sanitize(t.htmlBody, { USE_PROFILES: { html: !0 } }) : N(t.textBody || "").replace(/\n/g, "<br>");
    b = `<p><br></p><div style="border-top:1px solid #cbd5e1;padding-top:10px;color:#475569;"><strong>Mensagem encaminhada</strong><br>De: ${N(t.from.address)}<br>Assunto: ${N(t.subject)}<br><br>${X}</div>`;
  } else
    r.value = "", f.value = "";
  x.innerHTML = b, E.value = b, mo("visual");
  const S = h("wm-compose-modal");
  h("wm-compose-backdrop").classList.add("open"), S.classList.add("open"), S.setAttribute("aria-hidden", "false");
}
function Lt() {
  const n = h("wm-compose-modal");
  h("wm-compose-backdrop").classList.remove("open"), n.classList.remove("open"), n.setAttribute("aria-hidden", "true");
}
function Zr(n) {
  return new Promise((t, r) => {
    const i = new FileReader();
    i.onload = () => {
      const u = String(i.result || ""), f = u.indexOf(",");
      t(f >= 0 ? u.slice(f + 1) : u);
    }, i.onerror = () => r(i.error), i.readAsDataURL(n);
  });
}
async function Qr(n) {
  if (n.preventDefault(), !l.activeMailbox || !en.currentUser) {
    Y("Sessão inválida. Faça login novamente.", !0);
    return;
  }
  const t = h("wm-send-btn"), r = h("wm-compose-to").value.split(/[,;\s]+/).map((b) => b.trim()).filter(Boolean), i = h("wm-compose-cc").value.split(/[,;\s]+/).map((b) => b.trim()).filter(Boolean), u = h("wm-compose-bcc").value.split(/[,;\s]+/).map((b) => b.trim()).filter(Boolean), f = h("wm-compose-subject").value.trim(), x = co(), E = uo(x);
  if (r.length === 0) {
    Y("Informe ao menos um destinatário.", !0);
    return;
  }
  const R = fo(x);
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
        subject: f || "(Sem assunto)",
        text: E,
        html: R,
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
    }), U = await S.json();
    if (!S.ok)
      throw new Error(U.error || `Erro HTTP ${S.status}`);
    Lt(), Y("E-mail enviado com sucesso!");
  } catch (b) {
    console.error("Erro ao enviar:", b), Y(b instanceof Error ? b.message : "Erro ao enviar e-mail.", !0);
  } finally {
    t.disabled = !1, t.innerHTML = '<i class="fas fa-paper-plane mr-1"></i> Enviar';
  }
}
async function Jr() {
  if (!l.activeMailbox) return;
  const n = h("wm-compose-to").value.split(/[,;\s]+/).map((u) => u.trim()).filter(Boolean).map((u) => ({ address: u })), t = h("wm-compose-subject").value.trim(), r = co(), i = uo(r);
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
  const n = h("wm-refresh-btn"), t = h("wm-refresh-icon");
  n.disabled = !0, t.classList.add("fa-spin");
  try {
    if (await lo(l.user), l.activeMailbox) {
      const r = vt(
        $e(Te, "mailboxes", l.activeMailbox, "messages"),
        Zn("createdAt", "desc")
      ), i = await At(r);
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
  h("wm-compose-btn").addEventListener("click", () => on("new")), h("wm-refresh-btn").addEventListener("click", () => void ea()), h("wm-compose-close").addEventListener("click", Lt), h("wm-compose-backdrop").addEventListener("click", Lt), h("wm-save-draft-btn").addEventListener("click", () => void Jr()), h("wm-compose-form").addEventListener("submit", (n) => void Qr(n)), document.querySelectorAll("[data-editor-mode]").forEach((n) => {
    n.addEventListener("click", () => {
      const t = n.dataset.editorMode;
      t && mo(t);
    });
  }), document.querySelectorAll("[data-cmd]").forEach((n) => {
    n.addEventListener("click", () => {
      const t = n.dataset.cmd;
      if (t)
        if (h("wm-compose-visual").focus(), t === "createLink") {
          const r = window.prompt("Digite a URL do link (ex.: https://southsea.com.br):");
          r && document.execCommand("createLink", !1, r);
        } else
          document.execCommand(t, !1);
    });
  }), h("wm-mailbox-trigger").addEventListener("click", (n) => {
    n.stopPropagation();
    const t = h("wm-mailbox-trigger");
    if (t.disabled) return;
    const r = h("wm-mailbox-menu");
    !r.classList.contains("hidden") ? je() : (t.setAttribute("aria-expanded", "true"), r.classList.remove("hidden"));
  }), document.addEventListener("click", (n) => {
    const t = document.getElementById("wm-mailbox-switcher");
    t && !t.contains(n.target) && je();
  }), document.addEventListener("keydown", (n) => {
    n.key === "Escape" && je();
  }), h("wm-search-input").addEventListener("input", (n) => {
    l.searchQuery = n.target.value, Ge();
  }), document.querySelectorAll("[data-folder]").forEach((n) => {
    n.addEventListener("click", () => {
      const t = n.dataset.folder;
      t && (l.activeFolder = t, l.activeMessageId = null, an(), Ge(), et());
    });
  }), h("wm-compose-files").addEventListener("change", async (n) => {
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
