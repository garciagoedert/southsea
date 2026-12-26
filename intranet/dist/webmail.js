import { auth as Qt, db as Oe } from "../firebase-config.js";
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
    var s, c, p, _, x = [], M = !0, Y = !1;
    try {
      if (p = (r = r.call(n)).next, t !== 0) for (; !(M = (s = p.call(r)).done) && (x.push(s.value), x.length !== t); M = !0) ;
    } catch (J) {
      Y = !0, c = J;
    } finally {
      try {
        if (!M && (_ = r.return) != null && (_ = _.call(r), Object(_) !== _)) return;
      } finally {
        if (Y) throw c;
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
const Jo = Object.entries, er = Object.keys, tr = Object.setPrototypeOf, Zn = Object.getPrototypeOf, Qn = Object.getOwnPropertyDescriptor, U = Object.freeze, D = Object.seal, Le = Object.create, Jn = Reflect.apply, nr = Reflect.construct, v = {
  element: 1,
  text: 3,
  processingInstruction: 7,
  comment: 8,
  document: 9,
  documentFragment: 11
}, z = w(Array.prototype.forEach), or = w(Array.prototype.lastIndexOf), In = w(Array.prototype.pop), Re = w(Array.prototype.push), en = w(Array.prototype.slice), rr = w(Array.prototype.splice), He = Array.isArray, Tt = on(Set), Et = w(Set.prototype.add), Ue = w(Set.prototype.has), ar = w(Set.prototype.delete), ir = on(Map), kn = w(Map.prototype.get), Pn = w(Map.prototype.set), Z = w(String.prototype.toLowerCase), Wt = w(String.prototype.toString), sr = w(String.prototype.match), Fe = w(String.prototype.replace), $ = w(String.prototype.indexOf), lr = w(String.prototype.trim), cr = w(Number.prototype.toString), ur = w(Boolean.prototype.toString), zn = typeof BigInt > "u" ? null : w(BigInt.prototype.toString), Fn = typeof Symbol > "u" ? null : w(Symbol.prototype.toString), j = w(Object.prototype.hasOwnProperty), Xe = w(Object.prototype.toString), dr = RegExp.prototype.test, I = function(t, r) {
  return t instanceof RegExp && (t.lastIndex = 0), Jn(dr, t, [r]);
}, se = on(TypeError);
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
function E(n, t) {
  let r = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : Z;
  if (tr(n, null), !He(t)) return n;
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
  const t = Le(null);
  for (const s of Jo(n)) {
    var r = Zo(s, 2);
    const c = r[0], p = r[1];
    He(p) ? t[c] = fr(p) : p && typeof p == "object" && p.constructor === Object ? t[c] = _t(p) : t[c] = p;
  }
  return t;
}
function Ke(n) {
  const t = Le(null), r = er(n);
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
      const t = n, r = Q(t, "toString");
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
function Q(n, t) {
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
const Un = U([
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
]), Yt = U([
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
]), qt = U([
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
]), gr = U([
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
]), Vt = U([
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
]), br = U([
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
]), Hn = U(["#text"]), Bn = U([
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
]), Xt = U([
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
]), $n = U([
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
]), yt = U([
  "xlink:href",
  "xml:id",
  "xlink:title",
  "xml:space",
  "xmlns:xlink"
]), yr = D(/{{[\w\W]*|^[\w\W]*}}/g), Tr = D(/<%[\w\W]*|^[\w\W]*%>/g), Er = D(/\${[\w\W]*/g), jn = D(/{{|}}|\${|<%|%>/), _r = D(/[{}%$<]+$/g), Ar = D(/[^\t\n\f\r ]/), Gn = D(/\u0000/g), xr = D(/^data-[\-\w.\u00B7-\uFFFF]+$/), Sr = D(/^aria-[\-\w]+$/), Wn = D(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i), vr = D(/^(?:\w+script|data):/i), wr = D(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g), Lr = D(/^html$/i), Rr = D(/^[a-z][.\w]*(-[.\w]+)+$/i), Kt = D(/<[/\w!]/g), Or = D(/<[/\w]/g), Mr = D(/<[/\w]|^-?>|--!?>|<!-$/g), Dr = D(/<\/no(script|embed|frames)/i), Yn = D(/\/>/i), Nr = D(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i), Cr = D(/^[\r\n\t ]+/);
function Ir(n) {
  const t = n.getAttributes, r = n.getChildNodes, s = n.getParentNode, c = n.getShadowRoot, p = n.removeChild, _ = n.MutationObserver, x = n.readNodeType, M = n.readNodeName, Y = n.isDocumentFragment, J = n.stripAttributeNode, P = n.isPatchLinkageAttribute, Be = n.transformCase, vt = n.isAllowedAttribute, wt = n.isSafeForXml, Je = n.getRemoved, ue = n.createNodeIterator, ee = n.sanitizeNode, $e = n.runShadowNodeHooks;
  let q = null, V = null;
  const oe = function() {
    return {
      visitedNodes: q,
      returnCounts: V
    };
  }, et = function() {
    q = Tt(), V = ir();
  }, te = function(f) {
    q = f.visitedNodes, V = f.returnCounts;
  }, G = function(f, m) {
    let A = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !1;
    const y = [f];
    for (; y.length > 0; ) {
      const H = y.pop();
      if (m(H) === !1) continue;
      if (A && x(H) === v.element) {
        const re = c(H);
        Y(re) && y.push(re);
      }
      const N = r(H);
      if (N) for (let re = N.length - 1; re >= 0; --re) y.push(N[re]);
    }
  }, ye = function(f, m) {
    const A = t(f);
    if (A)
      for (let y = A.length - 1; y >= 0; --y) {
        const H = A[y], N = H && H.name;
        typeof N == "string" && !(m && vt(N)) && J(f, H, N);
      }
  }, Te = function(f) {
    G(f, (m) => {
      x(m) === v.element && ye(m, !0);
    });
  }, tt = function(f) {
    Te(f);
    const m = r(f);
    m && z(en(m), (A) => {
      try {
        p(f, A);
      } catch {
      }
    }), x(f) === v.element && ye(f, !1);
  }, de = function(f) {
    const m = [];
    return G(f, (A) => {
      m.push(A);
    }, !0), m;
  }, Lt = function(f) {
    let m = null;
    return _ && z(f, (A) => {
      x(A) === v.element && Be(M(A)) === "selectedcontent" && (m = m || new _(() => {
      }), m.observe(A, { childList: !0 }));
    }), m;
  }, W = function(f) {
    z(f.takeRecords(), (m) => {
      z(m.addedNodes, Te), z(m.removedNodes, Te);
    }), f.disconnect();
  }, fe = function(f, m) {
    const A = Tt();
    z(de(f), (y) => {
      x(y) === v.element && Et(A, y);
    }), z(m, (y) => {
      x(y) === v.element && !Ue(A, y) && ye(y, !0);
    });
  }, Me = function(f, m) {
    let A = !1;
    return z(Je(), (y) => {
      y.element && (A = A || y.element === f, Te(y.element));
    }), fe(f, m), A;
  }, nt = function(f, m) {
    tt(f), Me(f, m);
  }, De = 8, ot = "the tree kept changing during in-place sanitization; refusing to return it", rt = function(f) {
    if (!q) return;
    Et(q, f);
    const m = kn(V, f);
    if (m !== void 0) {
      if (m >= De) throw se(ot);
      Pn(V, f, m + 1);
    }
  }, Ee = function(f) {
    q && (ar(q, f), kn(V, f) === void 0 && Pn(V, f, 0));
  }, Rt = function(f, m, A, y) {
    const H = ue(f);
    let N;
    for (; N = H.nextNode(); )
      !Ue(y, N) || Ue(q, N) || (m && $e(N), ee(N, A));
  };
  return {
    saveTracking: oe,
    startTracking: et,
    restoreTracking: te,
    markVisited: rt,
    unmarkVisited: Ee,
    neutralizeSubtree: Te,
    neutralizePatchLinkage: function(f) {
      wt() && G(f, (m) => {
        const A = x(m);
        if (A === v.processingInstruction || A === v.comment && I(Or, m.data)) {
          const y = m === f ? null : s(m);
          return y && (Re(Je(), { element: m }), p(y, m)), !1;
        }
        if (A === v.element) {
          const y = m, H = Be(M(m));
          try {
            y.hasAttribute && y.hasAttribute("patchsrc") && y.removeAttribute("patchsrc"), y.hasAttribute && y.hasAttribute("for") && P("for", H) && y.removeAttribute("for");
          } catch {
          }
        }
        return !0;
      });
    },
    collectLiveNodes: de,
    observeMirrorTargets: Lt,
    neutralizeMirrorCopies: W,
    sanitizeUnvisitedNodes: function(f, m) {
      const A = q;
      let y = null;
      const H = () => (y || (y = Tt(), z(m, (N) => {
        Et(y, N);
      })), y);
      for (let N = 0; ; N++) {
        const re = de(f), R = [f];
        let je = !1;
        if (z(re, (me) => {
          x(me) === v.documentFragment ? Re(R, me) : !je && !Ue(A, me) && (je = Ue(H(), me));
        }), !je) return;
        if (N >= De) throw se(ot);
        z(R, (me, Ot) => {
          Rt(me, Ot > 0, f, H());
        });
      }
    },
    neutralizeDiscarded: Me,
    failClosed: nt
  };
}
const kr = U(E({}, [
  "style",
  "script",
  "xmp",
  "iframe",
  "noembed",
  "noframes",
  "plaintext",
  "noscript"
])), Pr = U(E({}, ["textarea", "title"])), zr = U(E({}, [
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
  const p = "dompurify" + (s ? "#" + s : "");
  try {
    return t.createPolicy(p, {
      createHTML(_) {
        return _;
      },
      createScriptURL(_) {
        return _;
      }
    });
  } catch {
    return console.warn("TrustedTypes policy " + p + " could not be created."), null;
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
}, be = function(t, r, s, c) {
  return j(t, r) && He(t[r]) ? E(c.base ? Ke(c.base) : {}, t[r], c.transform) : s;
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
  const s = r, c = n.HTMLTemplateElement, p = n.Node, _ = n.Element, x = n.NodeFilter, M = n.DOMParser, Y = n.MutationObserver, J = n.trustedTypes, P = _.prototype, Be = Q(P, "removeChild"), vt = Q(P, "removeAttributeNode"), wt = Q(P, "nextSibling"), Je = Q(P, "closest"), ue = Q(P, "childNodes"), ee = Q(P, "parentNode"), $e = Q(P, "shadowRoot"), q = Q(P, "attributes"), V = p && p.prototype ? Q(p.prototype, "nodeType") : null, oe = p && p.prototype ? Q(p.prototype, "nodeName") : null, et = p && p.prototype ? Q(p.prototype, "ownerDocument") : null, te = function(e) {
    return V ? V(e) : e.nodeType;
  }, G = function(e) {
    return oe ? oe(e) : e.nodeName;
  }, ye = s.currentScript, Te = ye && oe && Z(oe(ye)) === "script" ? ye : null, tt = pr(P, "namespaceURI"), de = function(e) {
    return tt ? tt(e) : e.namespaceURI;
  }, Lt = function(e) {
    return te(e) === v.element ? q(e) : null;
  };
  if (typeof c == "function") {
    const l = r.createElement("template");
    l.content && l.content.ownerDocument && (r = l.content.ownerDocument);
  }
  let W, fe = "", Me, nt = !1, De = 0;
  const ot = function() {
    if (De > 0) throw se('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.');
  }, rt = function(e, o) {
    ot(), De++;
    try {
      return W[e](o);
    } finally {
      De--;
    }
  }, Ee = function(e) {
    return rt("createHTML", e);
  }, Rt = function(e) {
    return rt("createScriptURL", e);
  }, k = function(e) {
    return W && kt ? Ee(e) : e;
  }, f = function() {
    return nt || (Me = Ur(J, Te), nt = !0), Me;
  }, m = r, A = m.implementation, y = m.createNodeIterator, H = m.createDocumentFragment, N = m.getElementsByTagName, re = s.importNode;
  let R = qn();
  t.isSupported = !!A && typeof A.createDocument == "function";
  const je = yr, me = Tr, Ot = Er, so = xr, lo = Sr, co = vr, uo = wr, fo = Rr;
  let an = Wn, L = null;
  const Mt = E({}, [
    ...Un,
    ...Yt,
    ...qt,
    ...Vt,
    ...Hn
  ]);
  let O = null;
  const Dt = E({}, [
    ...Bn,
    ...Xt,
    ...$n,
    ...yt
  ]);
  let ae = null, Ge = null, sn = null, We = null, at = null, ln = !0, Nt = !0, cn = !1, Ct = !0, le = !1, _e = !0, Ae = !1, it = !1, st = null, lt = null, It = !1, Ne = !1, ct = !1, kt = !1, un = !0, dn = !1;
  const fn = "user-content-";
  let Pt = !0, zt = !1, xe = null, Ce = !1, Se = null;
  const mn = E({}, [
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
  const hn = E({}, [
    "audio",
    "video",
    "img",
    "source",
    "image",
    "track"
  ]);
  let gn = null;
  const bn = E({}, [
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
  ]), ut = "http://www.w3.org/1998/Math/MathML", dt = "http://www.w3.org/2000/svg", ne = "http://www.w3.org/1999/xhtml";
  let Ie = ne, yn = null;
  const mo = E({}, [
    ut,
    dt,
    ne
  ], Wt), po = U(E({}, [
    "mi",
    "mo",
    "mn",
    "ms",
    "mtext"
  ]));
  let Ft = null;
  const ho = U(E({}, ["annotation-xml"]));
  let Ut = null;
  const go = U(Le(null)), bo = E({}, [
    "title",
    "style",
    "font",
    "a",
    "script"
  ]);
  let ve = null;
  const yo = ["application/xhtml+xml", "text/html"], To = "text/html";
  let C = null, Ye = null, ft = null;
  const Eo = r.createElement("form"), Tn = function(e) {
    return e instanceof RegExp || e instanceof Function;
  }, mt = function() {
    let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    (!e || typeof e != "object") && (e = {}), e = _t(e), ve = yo.indexOf(e.PARSER_MEDIA_TYPE) === -1 ? To : e.PARSER_MEDIA_TYPE, C = ve === "application/xhtml+xml" ? Wt : Z, L = be(e, "ALLOWED_TAGS", Mt, { transform: C }), O = be(e, "ALLOWED_ATTR", Dt, { transform: C }), yn = be(e, "ALLOWED_NAMESPACES", mo, { transform: Wt }), gn = be(e, "ADD_URI_SAFE_ATTR", bn, {
      transform: C,
      base: bn
    }), pn = be(e, "ADD_DATA_URI_TAGS", hn, {
      transform: C,
      base: hn
    }), Se = be(e, "FORBID_CONTENTS", mn, { transform: C }), Ge = be(e, "FORBID_TAGS", Le(null), { transform: C }), sn = be(e, "FORBID_ATTR", Le(null), { transform: C }), Ce = j(e, "USE_PROFILES") ? e.USE_PROFILES && typeof e.USE_PROFILES == "object" ? _t(e.USE_PROFILES) : e.USE_PROFILES : !1, ln = e.ALLOW_ARIA_ATTR !== !1, Nt = e.ALLOW_DATA_ATTR !== !1, cn = e.ALLOW_UNKNOWN_PROTOCOLS || !1, Ct = e.ALLOW_SELF_CLOSE_IN_ATTR !== !1, le = e.SAFE_FOR_TEMPLATES || !1, _e = e.SAFE_FOR_XML !== !1, Ae = e.WHOLE_DOCUMENT || !1, Ne = e.RETURN_DOM || !1, ct = e.RETURN_DOM_FRAGMENT || !1, kt = e.RETURN_TRUSTED_TYPE || !1, It = e.FORCE_BODY || !1, un = e.SANITIZE_DOM !== !1, dn = e.SANITIZE_NAMED_PROPS || !1, Pt = e.KEEP_CONTENT !== !1, zt = e.IN_PLACE || !1, an = hr(e.ALLOWED_URI_REGEXP) ? e.ALLOWED_URI_REGEXP : Wn, Ie = typeof e.NAMESPACE == "string" ? e.NAMESPACE : ne, Ft = Zt(e, "MATHML_TEXT_INTEGRATION_POINTS", po), Ut = Zt(e, "HTML_INTEGRATION_POINTS", ho);
    const o = Zt(e, "CUSTOM_ELEMENT_HANDLING", go);
    if (ae = Le(null), j(o, "tagNameCheck") && Tn(o.tagNameCheck) && (ae.tagNameCheck = o.tagNameCheck), j(o, "attributeNameCheck") && Tn(o.attributeNameCheck) && (ae.attributeNameCheck = o.attributeNameCheck), j(o, "allowCustomizedBuiltInElements") && typeof o.allowCustomizedBuiltInElements == "boolean" && (ae.allowCustomizedBuiltInElements = o.allowCustomizedBuiltInElements), D(ae), le && (Nt = !1), ct && (Ne = !0), Ce && ((j(e, "ALLOWED_TAGS") || j(e, "ALLOWED_ATTR")) && typeof console < "u" && typeof console.warn == "function" && console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together."), L = E({}, Hn), O = Le(null), Ce.html === !0 && (E(L, Un), E(O, Bn)), Ce.svg === !0 && (E(L, Yt), E(O, Xt), E(O, yt)), Ce.svgFilters === !0 && (E(L, qt), E(O, Xt), E(O, yt)), Ce.mathMl === !0 && (E(L, Vt), E(O, $n), E(O, yt))), We = null, at = null, j(e, "ADD_TAGS") && (typeof e.ADD_TAGS == "function" ? We = e.ADD_TAGS : He(e.ADD_TAGS) && (L === Mt && (L = Ke(L)), E(L, e.ADD_TAGS, C))), j(e, "ADD_ATTR") && (typeof e.ADD_ATTR == "function" ? at = e.ADD_ATTR : He(e.ADD_ATTR) && (O === Dt && (O = Ke(O)), E(O, e.ADD_ATTR, C))), j(e, "ADD_FORBID_CONTENTS") && He(e.ADD_FORBID_CONTENTS) && (Se === mn && (Se = Ke(Se)), E(Se, e.ADD_FORBID_CONTENTS, C)), Pt && (L["#text"] = !0), Ae && E(L, [
      "html",
      "head",
      "body"
    ]), L.table && (L.tbody = !0, delete Ge.tbody), e.TRUSTED_TYPES_POLICY) {
      if (typeof e.TRUSTED_TYPES_POLICY.createHTML != "function") throw se('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
      if (typeof e.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw se('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
      const a = W;
      W = e.TRUSTED_TYPES_POLICY;
      try {
        fe = Ee("");
      } catch (i) {
        throw W = a, i;
      }
    } else e.TRUSTED_TYPES_POLICY === null ? (W = void 0, fe = "") : (W === void 0 && (W = f()), W && typeof fe == "string" && (fe = Ee("")));
    Ye = U(e);
  }, En = E({}, [
    ...Yt,
    ...qt,
    ...gr
  ]), _n = E({}, [...Vt, ...br]), _o = function(e, o, a) {
    return o === ne ? e === "svg" : o === ut ? e === "svg" && (a === "annotation-xml" || Ft[a]) : !!En[e];
  }, Ao = function(e, o, a) {
    return o === ne ? e === "math" : o === dt ? e === "math" && Ut[a] : !!_n[e];
  }, xo = function(e, o, a) {
    return o === dt && !Ut[a] || o === ut && !Ft[a] ? !1 : !_n[e] && (bo[e] || !En[e]);
  }, So = function(e) {
    const o = de(e), a = Z(G(e)), i = ee(e);
    let h = Ie, g = "template";
    return i && te(i) === v.element && (h = de(i), g = Z(G(i))), yn[o] ? o === dt ? _o(a, h, g) : o === ut ? Ao(a, h, g) : o === ne ? xo(a, h, g) : ve === "application/xhtml+xml" : !1;
  }, pe = function(e) {
    Re(t.removed, { element: e }), B.unmarkVisited(e);
    const o = e ? ee(e) : null;
    if (!o) throw se("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
    Be(o, e);
  }, An = function(e, o, a) {
    try {
      vt(e, o);
    } catch {
      try {
        e.removeAttribute(a);
      } catch {
      }
    }
  }, ke = function(e, o, a) {
    if (!a) try {
      a = o.getAttributeNode(e);
    } catch {
      a = null;
    }
    if (Re(t.removed, {
      attribute: a || null,
      from: o
    }), a) An(o, a, e);
    else try {
      o.removeAttribute(e);
    } catch {
    }
    if (e === "is")
      if (Ne || ct) try {
        pe(o);
      } catch {
      }
      else try {
        o.setAttribute(e, "");
      } catch {
      }
  }, xn = function(e, o) {
    return _e ? e === "patchsrc" ? !0 : e === "for" && o !== "label" && o !== "output" : !1;
  }, B = Ir({
    getAttributes: q,
    getChildNodes: ue,
    getParentNode: ee,
    getShadowRoot: $e,
    removeChild: Be,
    MutationObserver: Y,
    readNodeType: te,
    readNodeName: G,
    isDocumentFragment: (l) => Pe(l),
    stripAttributeNode: An,
    isPatchLinkageAttribute: xn,
    transformCase: (l) => C(l),
    isAllowedAttribute: (l) => !!O[C(l)],
    isSafeForXml: () => _e,
    getRemoved: () => t.removed,
    createNodeIterator: (l) => qe(l),
    sanitizeNode(l, e) {
      bt(l, e);
    },
    runShadowNodeHooks(l) {
      ie(R.uponSanitizeShadowNode, l, null);
    }
  }), vo = function(e) {
    const o = ue(e)[0];
    o && Z(G(o)) === "remove" && pe(o);
  }, Sn = function(e) {
    let o = null, a = null;
    if (It) e = "<remove></remove>" + e;
    else {
      const g = sr(e, Cr);
      a = g && g[0];
    }
    ve === "application/xhtml+xml" && Ie === ne && (e = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + e + "</body></html>");
    const i = W ? Ee(e) : e;
    if (Ie === ne) try {
      o = new M().parseFromString(i, ve);
    } catch {
    }
    if (!o || !o.documentElement) {
      o = A.createDocument(Ie, "template", null);
      try {
        o.documentElement.innerHTML = i;
      } catch {
      }
    }
    const h = o.body || o.documentElement;
    return It && vo(h), e && a && h.insertBefore(r.createTextNode(a), h.childNodes[0] || null), Ie === ne ? N.call(o, Ae ? "html" : "body")[0] : Ae ? o.documentElement : h;
  }, qe = function(e) {
    let o = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
    const a = et ? et(e) : e.ownerDocument;
    return y.call(a || e, e, (o ? 0 : x.SHOW_ELEMENT) | x.SHOW_COMMENT | x.SHOW_TEXT | x.SHOW_PROCESSING_INSTRUCTION | x.SHOW_CDATA_SECTION, null);
  }, pt = function(e) {
    return e = Fe(e, je, " "), e = Fe(e, me, " "), e = Fe(e, Ot, " "), e;
  }, Ht = function(e) {
    var o;
    Bt(e);
    const a = (o = e.querySelectorAll) === null || o === void 0 ? void 0 : o.call(e, "template");
    a && z(a, (i) => {
      Pe(i.content) && Ht(i.content);
    });
  }, wo = "table,tbody,thead,tfoot,tr,colgroup", Lo = "caption caption,caption col,caption colgroup,caption tbody,caption td,caption tfoot,caption th,caption thead,caption tr,td caption,td col,td colgroup,td tbody,td td,td tfoot,td th,td thead,td tr,th caption,th col,th colgroup,th tbody,th td,th tfoot,th th,th thead,th tr", Ro = E({}, [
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
    if (ve === "application/xhtml+xml") return;
    const a = (o = e.querySelectorAll) === null || o === void 0 ? void 0 : o.call(e, wo);
    !a || a.length === 0 || z(a, (i) => {
      z(en(ue(i)), (h) => {
        const g = te(h);
        if (!(g === v.text ? I(Ar, h.data) : g === v.element && !Ro[Z(G(h))])) return;
        let d = i;
        for (; d && Z(G(d)) !== "table"; ) d = d === e ? null : ee(d);
        const b = d && d !== e ? ee(d) : null;
        if (b) try {
          b.insertBefore(h, d);
        } catch {
        }
      });
    });
  }, Mo = function(e) {
    var o;
    if (ve === "application/xhtml+xml") return !1;
    const a = (o = e.querySelectorAll) === null || o === void 0 ? void 0 : o.call(e, Lo);
    if (!a || a.length === 0) return !1;
    let i = !1;
    return z(a, (h) => {
      if (i) return;
      const g = ee(h), d = g && te(g) === v.element ? Je(g, "table,caption,td,th") : null;
      d && Z(G(d)) !== "table" && (i = !0);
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
      if (I(Gn, b) && (b = Fe(b, Gn, ""), d.data = b), I(jn, b) && (b = pt(b), d.data = b), b && te(d) === v.text) {
        const he = b[0], we = b.slice(-1);
        if ($(Do, we) !== -1 && (h += we, Re(i, d)), $(No, he) !== -1 && (g += he), a) {
          const X = a.data, ce = X[X.length - 1] + b[0];
          I(jn, ce) && (a.data = pt(X + b[0]));
        }
        a = d;
      }
      d = o.nextNode();
    }
    Co(h, g) && Mo(e) && z(i, (b) => {
      b.data = Fe(b.data, _r, "");
    });
  }, ht = function(e) {
    const o = oe ? oe(e) : null;
    return typeof o != "string" || C(o) !== "form" ? !1 : typeof e.nodeName != "string" || typeof e.textContent != "string" || typeof e.removeChild != "function" || e.attributes !== q(e) || typeof e.removeAttribute != "function" || typeof e.removeAttributeNode != "function" || typeof e.getAttributeNode != "function" || typeof e.setAttribute != "function" || typeof e.namespaceURI != "string" || typeof e.insertBefore != "function" || typeof e.hasChildNodes != "function" || e.nodeType !== V(e) || e.childNodes !== ue(e);
  }, vn = function(e) {
    if (!V || typeof e != "object" || e === null) return null;
    try {
      const o = V(e);
      return typeof o == "number" ? o : null;
    } catch {
      return null;
    }
  }, Pe = function(e) {
    return vn(e) === v.documentFragment;
  }, ze = function(e) {
    return vn(e) !== null;
  };
  function ie(l, e, o) {
    l.length !== 0 && z(l, (a) => {
      a.call(t, e, o, Ye);
    });
  }
  const Io = function(e, o) {
    const a = !!zr[o], i = !!kr[o];
    return !a && !i && !Pr[o] || de(e) !== ne ? !1 : a ? e.hasChildNodes() : ze(e.firstElementChild) ? !0 : i && typeof e.textContent == "string" && I(Kt, e.textContent);
  }, ko = function(e, o, a, i) {
    return !!(_e && a === v.element && !(o === "body" && ee(e) === i) && e.hasChildNodes() && !ze(e.firstElementChild) && I(Kt, e.textContent) && I(Kt, e.innerHTML) || _e && a === v.element && Io(e, o) || a === v.processingInstruction || _e && a === v.comment && I(Mr, e.data));
  }, gt = function(e, o) {
    if (e instanceof RegExp) return I(e, o);
    if (e instanceof Function) {
      for (var a = arguments.length, i = new Array(a > 2 ? a - 2 : 0), h = 2; h < a; h++) i[h - 2] = arguments[h];
      return !!e(o, ...i);
    }
    return !1;
  }, Po = function(e, o, a) {
    if (!Ge[o] && Rn(o) && gt(ae.tagNameCheck, o)) return !1;
    if (Pt && !Se[o] && !Se[Z(o)]) {
      const i = ee(e), h = ue(e);
      if (h && i && e !== a) {
        const g = h.length;
        for (let d = g - 1; d >= 0; --d) i.insertBefore(h[d], wt(e));
      }
    }
    return pe(e), !0;
  }, wn = function(e, o, a, i) {
    return e.length === 0 ? o : o === a || o === i ? Ke(o) : o;
  }, Ve = function(e, o) {
    return e === o || ee(e) !== null ? !1 : (zt && B.neutralizeSubtree(e), B.unmarkVisited(e), !0);
  }, zo = function(e, o) {
    if (B.markVisited(e), ie(R.beforeSanitizeElements, e, null), Ve(e, o)) return !0;
    if (ht(e))
      return pe(e), !0;
    const a = C(G(e)), i = te(e);
    if (L = wn(R.uponSanitizeElement, L, Mt, st), ie(R.uponSanitizeElement, e, {
      tagName: a,
      allowedTags: L
    }), Ve(e, o)) return !0;
    if (ko(e, a, i, o))
      return pe(e), !0;
    if ((Ge[a] || !L[a] && !(We && We(a))) && Po(e, a, o)) return !0;
    if (i === v.element && !So(e) || (a === "noscript" || a === "noembed" || a === "noframes") && I(Dr, e.innerHTML))
      return pe(e), !0;
    if (le && i === v.text) {
      const h = e.textContent, g = pt(h);
      h !== g && (Re(t.removed, { element: e.cloneNode() }), e.textContent = g);
    }
    return ie(R.afterSanitizeElements, e, null), Ve(e, o);
  }, Ln = function(e, o, a) {
    if (sn[o] || xn(o, e) || un && (o === "id" || o === "name") && (a in r || a in Eo)) return !1;
    if (Nt && I(so, o) || ln && I(lo, o)) return !0;
    if (!(O[o] || at && at(o, e))) return Rn(e) && gt(ae.tagNameCheck, e) && gt(ae.attributeNameCheck, o, e) || o === "is" && ae.allowCustomizedBuiltInElements && gt(ae.tagNameCheck, a);
    if (gn[o]) return !0;
    const i = Fe(a, uo, "");
    return I(an, i) || (o === "src" || o === "xlink:href" || o === "href") && e !== "script" && $(a, "data:") === 0 && pn[e] || cn && !I(co, i) ? !0 : !a;
  }, Fo = E({}, [
    "annotation-xml",
    "color-profile",
    "font-face",
    "font-face-format",
    "font-face-name",
    "font-face-src",
    "font-face-uri",
    "missing-glyph"
  ]), Rn = function(e) {
    return !Fo[Z(e)] && I(fo, e);
  }, Uo = function(e, o, a, i) {
    if (W && typeof J == "object" && typeof J.getAttributeType == "function" && !a) switch (J.getAttributeType(e, o)) {
      case "TrustedHTML":
        return Ee(i);
      case "TrustedScriptURL":
        return Rt(i);
    }
    return i;
  }, Ho = function(e, o, a, i) {
    try {
      return a ? e.setAttributeNS(a, o, i) : e.setAttribute(o, i), ht(e) ? (pe(e), !1) : !0;
    } catch {
      return ke(o, e), !1;
    }
  }, On = function(e, o) {
    return _e && I(Nr, o) ? !0 : Z(e) === "attributename" && $(o, "href") !== -1;
  }, Bo = function(e, o) {
    if (ie(R.beforeSanitizeAttributes, e, null), Ve(e, o)) return;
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
    const g = C(G(e));
    for (; h--; ) {
      const d = a[h];
      if (!d) continue;
      const b = d.name, he = d.namespaceURI, we = d.value, X = C(b), ce = we;
      let S = b === "value" ? ce : lr(ce), ge = !1;
      if (i.attrName = X, i.attrValue = S, i.keepAttr = !0, i.forceKeepAttr = void 0, ie(R.uponSanitizeAttribute, e, i), S = i.attrValue, dn && (X === "id" || X === "name") && $(S, fn) !== 0 && (ke(b, e, d), S = fn + S, ge = !0), On(b, S)) {
        ke(b, e, d);
        continue;
      }
      if (!i.forceKeepAttr) {
        if (!i.keepAttr) {
          ke(b, e, d);
          continue;
        }
        if (!Ct && I(Yn, S)) {
          ke(b, e, d);
          continue;
        }
        if (le && (S = pt(S)), !Ln(g, X, S)) {
          ke(b, e, d);
          continue;
        }
        S = Uo(g, X, he, S), S !== ce && Ho(e, b, he, S) && ge && In(t.removed);
      }
    }
    ie(R.afterSanitizeAttributes, e, null), Ve(e, o);
  }, bt = function(e, o) {
    zo(e, o), Bo(e, o), Pe(e.content) && $t(e.content);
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
    return xe !== null && Ue(xe, e);
  }, $t = function(e) {
    xe && Et(xe, e);
    let o = null;
    const a = qe(e);
    for (ie(R.beforeSanitizeShadowDOM, e, null); o = a.nextNode(); )
      if (ie(R.uponSanitizeShadowNode, o, null), bt(o, e), te(o) === v.element) {
        const i = $e(o);
        Pe(i) && !Dn(i) && (jt(i), $t(i));
      }
    Mn(e), le && Bt(e), ie(R.afterSanitizeShadowDOM, e, null);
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
      const i = a.node, h = te(i) === v.element, g = ue(i);
      if (g) for (let d = g.length - 1; d >= 0; --d) o.push({
        node: g[d],
        shadow: null
      });
      if (h) {
        const d = oe ? oe(i) : null;
        if (typeof d == "string" && C(d) === "template") {
          const b = i.content;
          Pe(b) && o.push({
            node: b,
            shadow: null
          });
        }
      }
      if (h) {
        const d = $e(i);
        Pe(d) && o.push({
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
    if (e || (e = ""), typeof e != "string" && !ze(e) && (e = mr(e), typeof e != "string"))
      throw se("dirty is not a string, aborting");
    if (!t.isSupported) return e;
    it ? (L = st, O = lt) : mt(o), ft = Ye, t.removed = [];
    const d = zt && typeof e != "string" && ze(e);
    let b = [];
    const he = B.saveTracking();
    if (xe = ze(e) ? Tt() : null, d) {
      B.neutralizePatchLinkage(e), b = B.collectLiveNodes(e);
      const S = G(e);
      if (typeof S == "string") {
        const ge = C(S);
        if (!L[ge] || Ge[ge])
          throw B.failClosed(e, b), se("root node is forbidden and cannot be sanitized in-place");
      }
      if (ht(e))
        throw B.failClosed(e, b), se("root node is clobbered and cannot be sanitized in-place");
      B.startTracking();
    } else if (ze(e)) {
      a = Sn("<!---->");
      const S = a.ownerDocument;
      i = S.importNode(e, !0);
      const ge = i.nodeType === v.element && de(i) === ne;
      ge && S.body && i.nodeName === "BODY" ? (S.documentElement.replaceChild(i, S.body), a = i) : ge && i.nodeName === "HTML" ? (S.replaceChild(i, S.documentElement), a = i) : a.appendChild(i), jt(a);
    } else {
      if (!Ne && !le && !Ae && e.indexOf("<") === -1) return k(e);
      if (a = Sn(e), !a) return Ne ? null : kt ? fe : "";
    }
    const we = d ? e : a;
    let X = null;
    try {
      d && (X = B.observeMirrorTargets(b), jt(e));
      const S = qe(we);
      for (; h = S.nextNode(); ) bt(h, we);
      d ? B.sanitizeUnvisitedNodes(e, b) : Mn(a);
    } catch (S) {
      throw d && B.failClosed(e, b), S;
    } finally {
      X && B.neutralizeMirrorCopies(X), B.restoreTracking(he);
    }
    if (d) {
      if (B.neutralizeDiscarded(e, b)) throw se("a node selected for removal could not be safely returned; refusing to sanitize in place");
      return le && Ht(e), e;
    }
    if (Ne) {
      if (le && Ht(a), ct)
        for (g = H.call(a.ownerDocument); a.firstChild; ) g.appendChild(a.firstChild);
      else g = a;
      return (O.shadowroot || O.shadowrootmode) && (g = re.call(s, g, !0)), g;
    }
    le && Bt(a);
    let ce = Ae ? a.outerHTML : a.innerHTML;
    return Ae && L["!doctype"] && a.ownerDocument && a.ownerDocument.doctype && a.ownerDocument.doctype.name && I(Lr, a.ownerDocument.doctype.name) && (ce = "<!DOCTYPE " + a.ownerDocument.doctype.name + `>
` + ce), k(ce);
  };
  return t.sanitize = function(l) {
    let e = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    const o = ft, a = L, i = O, h = t.removed, g = xe;
    ft = null;
    try {
      return $o(l, e);
    } finally {
      ft = o, xe = g, o && (it || mt(o), L = a, O = i, t.removed = h);
    }
  }, t.setConfig = function() {
    let l = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    mt(l), it = !0, st = L, lt = O;
  }, t.clearConfig = function() {
    Ye = null, it = !1, st = null, lt = null, W = Me, fe = "";
  }, t.isValidAttribute = function(l, e, o) {
    Ye || mt({});
    const a = C(l), i = C(e);
    return typeof o == "string" && (On(e, o) || !Ct && I(Yn, o)) ? !1 : Ln(a, i, o);
  }, t.addHook = function(l, e) {
    typeof e == "function" && j(R, l) && Re(R[l], e);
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
}, T = (n) => {
  const t = document.getElementById(n);
  if (!t) throw new Error(`Elemento #${n} não encontrado.`);
  return t;
};
function F(n) {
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
function K(n, t = !1) {
  const r = T("wm-status-banner");
  if (!n) {
    r.classList.add("hidden");
    return;
  }
  r.textContent = n, r.className = t ? "px-4 py-2 text-sm bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-200 border-b border-red-200 dark:border-red-800" : "px-4 py-2 text-sm bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200 border-b border-emerald-200 dark:border-emerald-800", window.setTimeout(() => r.classList.add("hidden"), 5e3);
}
function Br() {
  const n = T("wm-mailbox-select");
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
  T("wm-count-inbox").textContent = n > 0 ? String(n) : "", T("wm-count-drafts").textContent = t > 0 ? String(t) : "", document.querySelectorAll("[data-folder]").forEach((r) => {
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
  const n = T("wm-message-list"), t = $r();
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
    const s = r.id === u.activeMessageId, c = !r.isRead && r.folder === "inbox", p = r.folder === "sent" ? `Para: ${r.to.map((x) => x.address).join(", ")}` : r.from.name || r.from.address, _ = r.attachments?.length ? `<i class="fas fa-paperclip text-xs opacity-60 ml-1" title="${r.attachments.length} anexo(s)"></i>` : "";
    return `
        <button
          type="button"
          data-msg-id="${F(r.id || "")}"
          class="webmail-list-item w-full text-left px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-800/70 ${c ? "unread bg-blue-50/40 dark:bg-blue-950/20" : ""} ${s ? "active" : ""}"
        >
          <div class="flex items-center justify-between gap-2 mb-1">
            <span class="truncate text-sm ${c ? "font-bold text-gray-900 dark:text-white" : "font-medium text-gray-700 dark:text-gray-300"}">
              ${F(p)}
            </span>
            <span class="text-xs text-gray-400 shrink-0">${Hr(r.receivedAt || r.sentAt || r.createdAt)}</span>
          </div>
          <div class="flex items-center justify-between gap-1">
            <span class="truncate text-sm ${c ? "font-semibold text-gray-900 dark:text-white" : "text-gray-600 dark:text-gray-300"}">
              ${F(r.subject || "(Sem assunto)")}
            </span>
            ${_}
          </div>
          <p class="truncate text-xs text-gray-500 dark:text-gray-400 mt-0.5">${F(r.snippet || "")}</p>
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
  const n = T("wm-reading-pane"), t = u.messages.find((c) => c.id === u.activeMessageId);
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
    (c) => c.downloadUrl ? `<a href="${F(c.downloadUrl)}" target="_blank" rel="noopener noreferrer"
                     class="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 text-xs">
                     <i class="fas fa-paperclip text-blue-500"></i>
                     <span>${F(c.filename)}</span>
                     <span class="text-gray-400">(${tn(c.size)})</span>
                   </a>` : `<span class="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-xs opacity-70">
                     <i class="fas fa-paperclip"></i>
                     <span>${F(c.filename)} (${tn(c.size)})</span>
                   </span>`
  ).join("")}
        </div>
      </div>
    ` : "";
  if (n.innerHTML = `
    <div class="p-6 flex flex-col h-full overflow-y-auto">
      <div class="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-gray-200 dark:border-gray-700">
        <div>
          <h2 class="text-xl font-bold text-gray-900 dark:text-white">${F(t.subject || "(Sem assunto)")}</h2>
          <div class="mt-2 text-sm text-gray-600 dark:text-gray-300 space-y-0.5">
            <p><span class="font-semibold">De:</span> ${F(t.from.name ? `${t.from.name} <${t.from.address}>` : t.from.address)}</p>
            <p><span class="font-semibold">Para:</span> ${F(t.to.map((c) => c.address).join(", "))}</p>
            ${t.cc?.length ? `<p><span class="font-semibold">Cc:</span> ${F(t.cc.map((c) => c.address).join(", "))}</p>` : ""}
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
        ${r ? '<iframe id="wm-html-frame" class="webmail-iframe" sandbox="allow-popups allow-popups-to-escape-sandbox"></iframe>' : `<pre class="whitespace-pre-wrap font-sans text-sm leading-relaxed text-gray-800 dark:text-gray-200">${F(t.textBody || "")}</pre>`}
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
      await Xn(Kn(Oe, "mailboxes", u.activeMailbox, "messages", n), {
        isRead: !0
      });
    } catch (r) {
      console.error("Erro ao marcar como lido:", r);
    }
}
async function Gr(n) {
  if (!u.activeMailbox || !n.id) return;
  const t = Kn(Oe, "mailboxes", u.activeMailbox, "messages", n.id);
  try {
    if (n.folder === "trash") {
      if (!window.confirm("Excluir permanentemente esta mensagem?")) return;
      await Vo(t), K("Mensagem excluída permanentemente.");
    } else
      await Xn(t, { folder: "trash" }), K("Mensagem movida para a Lixeira.");
    u.activeMessageId = null, St();
  } catch (r) {
    console.error(r), K("Erro ao atualizar mensagem.", !0);
  }
}
function no(n) {
  u.unsubscribeMessages && (u.unsubscribeMessages(), u.unsubscribeMessages = null);
  const t = Jt(
    Ze(Oe, "mailboxes", n, "messages"),
    Yo("createdAt", "desc")
  );
  u.unsubscribeMessages = qo(
    t,
    (r) => {
      u.messages = r.docs.map((s) => ({ id: s.id, ...s.data() })), to(), Qe(), u.activeMessageId && !u.messages.some((s) => s.id === u.activeMessageId) && (u.activeMessageId = null), St();
    },
    (r) => {
      console.error("Erro ao carregar mensagens:", r), K("Erro ao carregar mensagens da caixa selecionada.", !0);
    }
  );
}
async function Wr(n) {
  try {
    const t = /* @__PURE__ */ new Map(), r = n.email.toLowerCase();
    (n.role || "").toLowerCase() === "admin" ? (await Gt(Ze(Oe, "mailboxes"))).forEach((p) => {
      const _ = p.data();
      _.active !== !1 && t.set(p.id, { ..._, address: p.id });
    }) : ((await Gt(
      Jt(Ze(Oe, "mailboxes"), Nn("owners", "array-contains", n.uid))
    )).forEach((_) => {
      const x = _.data();
      x.active !== !1 && t.set(_.id, { ...x, address: _.id });
    }), (await Gt(
      Jt(Ze(Oe, "mailboxes"), Nn("owners", "array-contains", r))
    )).forEach((_) => {
      const x = _.data();
      x.active !== !1 && t.set(_.id, { ...x, address: _.id });
    })), u.mailboxes = Array.from(t.values()).sort(
      (c, p) => c.address.localeCompare(p.address)
    ), !u.activeMailbox && u.mailboxes.length > 0 && (u.activeMailbox = u.mailboxes[0].address), Br(), u.activeMailbox ? no(u.activeMailbox) : Qe();
  } catch (t) {
    console.error("Erro ao carregar caixas de e-mail:", t), K("Não foi possível carregar suas caixas de e-mail.", !0);
  }
}
function rn() {
  const n = T("wm-compose-attachments-list");
  if (u.pendingAttachments.length === 0) {
    n.innerHTML = "";
    return;
  }
  n.innerHTML = u.pendingAttachments.map(
    (t, r) => `
      <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-gray-100 dark:bg-gray-700 text-xs">
        <i class="fas fa-paperclip text-blue-500"></i>
        ${F(t.filename)} (${tn(t.size)})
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
  const n = T("wm-compose-visual"), t = T("wm-compose-body");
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
  const t = T("wm-compose-visual"), r = T("wm-compose-body"), s = T("wm-compose-preview"), c = T("wm-rich-toolbar");
  if (u.editorMode === "visual" && n !== "visual" ? r.value = t.innerHTML : u.editorMode === "html" && n === "visual" && (t.innerHTML = At.sanitize(r.value, { USE_PROFILES: { html: !0 } })), u.editorMode = n, document.querySelectorAll("[data-editor-mode]").forEach((p) => {
    p.classList.toggle("active", p.dataset.editorMode === n);
  }), t.classList.toggle("hidden", n !== "visual"), r.classList.toggle("hidden", n !== "html"), s.classList.toggle("hidden", n !== "preview"), c.classList.toggle("hidden", n !== "visual"), n === "preview") {
    const p = At.sanitize(ao(r.value || t.innerHTML), {
      USE_PROFILES: { html: !0 }
    });
    s.srcdoc = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>body{font-family:Inter,system-ui,sans-serif;font-size:14px;line-height:1.5;color:#1e293b;padding:16px;margin:0;}img{max-width:100%;height:auto;}</style></head><body>${p}</body></html>`;
  }
}
function nn(n = "new", t) {
  if (!u.activeMailbox) {
    K("Nenhuma caixa de e-mail vinculada para enviar.", !0);
    return;
  }
  u.pendingAttachments = [], rn(), u.replyContext = null;
  const r = T("wm-compose-to"), s = T("wm-compose-cc"), c = T("wm-compose-subject"), p = T("wm-compose-visual"), _ = T("wm-compose-body"), x = T("wm-compose-from");
  x.textContent = u.activeMailbox, s.value = "";
  let M = "";
  if (n === "reply" && t) {
    r.value = t.from.address, c.value = /^re:/i.test(t.subject) ? t.subject : `Re: ${t.subject}`;
    const P = F(t.textBody || "").replace(/\n/g, "<br>");
    M = `<p><br></p><blockquote style="border-left:3px solid #cbd5e1;padding-left:12px;color:#64748b;margin:12px 0;">Em ${new Date(t.createdAt).toLocaleString("pt-BR")}, ${F(t.from.address)} escreveu:<br>${P}</blockquote>`, u.replyContext = {
      inReplyTo: t.messageIdHeader,
      threadId: t.threadId,
      references: [...t.references ?? [], ...t.messageIdHeader ? [t.messageIdHeader] : []]
    };
  } else if (n === "forward" && t) {
    r.value = "", c.value = /^fwd:/i.test(t.subject) ? t.subject : `Fwd: ${t.subject}`;
    const P = t.htmlBody ? At.sanitize(t.htmlBody, { USE_PROFILES: { html: !0 } }) : F(t.textBody || "").replace(/\n/g, "<br>");
    M = `<p><br></p><div style="border-top:1px solid #cbd5e1;padding-top:10px;color:#475569;"><strong>Mensagem encaminhada</strong><br>De: ${F(t.from.address)}<br>Assunto: ${F(t.subject)}<br><br>${P}</div>`;
  } else
    r.value = "", c.value = "";
  p.innerHTML = M, _.value = M, io("visual");
  const Y = T("wm-compose-modal");
  T("wm-compose-backdrop").classList.add("open"), Y.classList.add("open"), Y.setAttribute("aria-hidden", "false");
}
function xt() {
  const n = T("wm-compose-modal");
  T("wm-compose-backdrop").classList.remove("open"), n.classList.remove("open"), n.setAttribute("aria-hidden", "true");
}
function Yr(n) {
  return new Promise((t, r) => {
    const s = new FileReader();
    s.onload = () => {
      const c = String(s.result || ""), p = c.indexOf(",");
      t(p >= 0 ? c.slice(p + 1) : c);
    }, s.onerror = () => r(s.error), s.readAsDataURL(n);
  });
}
async function qr(n) {
  if (n.preventDefault(), !u.activeMailbox || !Qt.currentUser) {
    K("Sessão inválida. Faça login novamente.", !0);
    return;
  }
  const t = T("wm-send-btn"), r = T("wm-compose-to").value.split(/[,;\s]+/).map((M) => M.trim()).filter(Boolean), s = T("wm-compose-cc").value.split(/[,;\s]+/).map((M) => M.trim()).filter(Boolean), c = T("wm-compose-subject").value.trim(), p = oo(), _ = ro(p);
  if (r.length === 0) {
    K("Informe ao menos um destinatário.", !0);
    return;
  }
  const x = ao(p);
  t.disabled = !0, t.innerHTML = '<i class="fas fa-spinner fa-spin mr-1"></i> Enviando...';
  try {
    const M = await Qt.currentUser.getIdToken(), Y = await fetch("/api/email-send", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${M}`
      },
      body: JSON.stringify({
        fromAddress: u.activeMailbox,
        to: r,
        ...s.length ? { cc: s } : {},
        subject: c || "(Sem assunto)",
        text: _,
        html: x,
        ...u.replyContext?.inReplyTo ? { inReplyTo: u.replyContext.inReplyTo } : {},
        ...u.replyContext?.threadId ? { threadId: u.replyContext.threadId } : {},
        ...u.replyContext?.references?.length ? { references: u.replyContext.references } : {},
        ...u.pendingAttachments.length ? {
          attachments: u.pendingAttachments.map((P) => ({
            filename: P.filename,
            contentType: P.contentType,
            contentBase64: P.contentBase64
          }))
        } : {}
      })
    }), J = await Y.json();
    if (!Y.ok)
      throw new Error(J.error || `Erro HTTP ${Y.status}`);
    xt(), K("E-mail enviado com sucesso!");
  } catch (M) {
    console.error("Erro ao enviar:", M), K(M instanceof Error ? M.message : "Erro ao enviar e-mail.", !0);
  } finally {
    t.disabled = !1, t.innerHTML = '<i class="fas fa-paper-plane mr-1"></i> Enviar';
  }
}
async function Vr() {
  if (!u.activeMailbox) return;
  const n = T("wm-compose-to").value.split(/[,;\s]+/).map((c) => c.trim()).filter(Boolean).map((c) => ({ address: c })), t = T("wm-compose-subject").value.trim(), r = oo(), s = ro(r);
  try {
    await Wo(Ze(Oe, "mailboxes", u.activeMailbox, "messages"), {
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
    }), xt(), K("Rascunho salvo.");
  } catch (c) {
    console.error(c), K("Erro ao salvar rascunho.", !0);
  }
}
function Xr() {
  T("wm-compose-btn").addEventListener("click", () => nn("new")), T("wm-compose-close").addEventListener("click", xt), T("wm-compose-backdrop").addEventListener("click", xt), T("wm-save-draft-btn").addEventListener("click", () => void Vr()), T("wm-compose-form").addEventListener("submit", (n) => void qr(n)), document.querySelectorAll("[data-editor-mode]").forEach((n) => {
    n.addEventListener("click", () => {
      const t = n.dataset.editorMode;
      t && io(t);
    });
  }), document.querySelectorAll("[data-cmd]").forEach((n) => {
    n.addEventListener("click", () => {
      const t = n.dataset.cmd;
      if (t)
        if (T("wm-compose-visual").focus(), t === "createLink") {
          const r = window.prompt("Digite a URL do link (ex.: https://southsea.com.br):");
          r && document.execCommand("createLink", !1, r);
        } else
          document.execCommand(t, !1);
    });
  }), T("wm-mailbox-select").addEventListener("change", (n) => {
    const t = n.target;
    t.value && (u.activeMailbox = t.value, u.activeMessageId = null, no(t.value));
  }), T("wm-search-input").addEventListener("input", (n) => {
    u.searchQuery = n.target.value, Qe();
  }), document.querySelectorAll("[data-folder]").forEach((n) => {
    n.addEventListener("click", () => {
      const t = n.dataset.folder;
      t && (u.activeFolder = t, u.activeMessageId = null, to(), Qe(), St());
    });
  }), T("wm-compose-files").addEventListener("change", async (n) => {
    const t = n.target, r = Array.from(t.files || []);
    for (const s of r) {
      if (s.size > 5 * 1024 * 1024) {
        K(`Arquivo "${s.name}" excede 5 MB.`, !0);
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
