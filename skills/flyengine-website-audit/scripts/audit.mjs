var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/fast-xml-parser/lib/fxp.cjs
var require_fxp = __commonJS({
  "node_modules/fast-xml-parser/lib/fxp.cjs"(exports, module) {
    (() => {
      "use strict";
      var t = { d: (e2, i2) => {
        for (var n2 in i2) t.o(i2, n2) && !t.o(e2, n2) && Object.defineProperty(e2, n2, { enumerable: true, get: i2[n2] });
      }, o: (t2, e2) => Object.prototype.hasOwnProperty.call(t2, e2), r: (t2) => {
        "undefined" != typeof Symbol && Symbol.toStringTag && Object.defineProperty(t2, Symbol.toStringTag, { value: "Module" }), Object.defineProperty(t2, "__esModule", { value: true });
      } }, e = {};
      t.r(e), t.d(e, { XMLBuilder: () => $e, XMLParser: () => ie, XMLValidator: () => Pe });
      const i = ":A-Za-z_\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD", n = new RegExp("^[" + i + "][" + i + "\\-.\\d\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), r = function(t2) {
        return !(null == n.exec(t2));
      }, s = ["hasOwnProperty", "toString", "valueOf", "__defineGetter__", "__defineSetter__", "__lookupGetter__", "__lookupSetter__"], o = ["__proto__", "constructor", "prototype"], a = { allowBooleanAttributes: false, unpairedTags: [] };
      function l(t2, e2) {
        e2 = Object.assign({}, a, e2);
        const i2 = [];
        let n2 = false, r2 = false;
        "\uFEFF" === t2[0] && (t2 = t2.substr(1));
        for (let s2 = 0; s2 < t2.length; s2++) if ("<" === t2[s2] && "?" === t2[s2 + 1]) {
          if (s2 += 2, s2 = c(t2, s2), s2.err) return s2;
        } else {
          if ("<" !== t2[s2]) {
            if (p(t2[s2])) continue;
            return x("InvalidChar", "char '" + t2[s2] + "' is not expected.", N(t2, s2));
          }
          {
            let o2 = s2;
            if (s2++, "!" === t2[s2]) {
              s2 = h(t2, s2);
              continue;
            }
            {
              let a2 = false;
              "/" === t2[s2] && (a2 = true, s2++);
              let l2 = "";
              for (; s2 < t2.length && ">" !== t2[s2] && " " !== t2[s2] && "	" !== t2[s2] && "\n" !== t2[s2] && "\r" !== t2[s2]; s2++) l2 += t2[s2];
              if (l2 = l2.trim(), "/" === l2[l2.length - 1] && (l2 = l2.substring(0, l2.length - 1), s2--), !y(l2)) {
                let e3;
                return e3 = 0 === l2.trim().length ? "Invalid space after '<'." : "Tag '" + l2 + "' is an invalid name.", x("InvalidTag", e3, N(t2, s2));
              }
              const d2 = f(t2, s2);
              if (false === d2) return x("InvalidAttr", "Attributes for '" + l2 + "' have open quote.", N(t2, s2));
              let u2 = d2.value;
              if (s2 = d2.index, "/" === u2[u2.length - 1]) {
                const i3 = s2 - u2.length;
                u2 = u2.substring(0, u2.length - 1);
                const r3 = g(u2, e2);
                if (true !== r3) return x(r3.err.code, r3.err.msg, N(t2, i3 + r3.err.line));
                n2 = true;
              } else if (a2) {
                if (!d2.tagClosed) return x("InvalidTag", "Closing tag '" + l2 + "' doesn't have proper closing.", N(t2, s2));
                if (u2.trim().length > 0) return x("InvalidTag", "Closing tag '" + l2 + "' can't have attributes or invalid starting.", N(t2, o2));
                if (0 === i2.length) return x("InvalidTag", "Closing tag '" + l2 + "' has not been opened.", N(t2, o2));
                {
                  const e3 = i2.pop();
                  if (l2 !== e3.tagName) {
                    let i3 = N(t2, e3.tagStartPos);
                    return x("InvalidTag", "Expected closing tag '" + e3.tagName + "' (opened in line " + i3.line + ", col " + i3.col + ") instead of closing tag '" + l2 + "'.", N(t2, o2));
                  }
                  0 == i2.length && (r2 = true);
                }
              } else {
                const a3 = g(u2, e2);
                if (true !== a3) return x(a3.err.code, a3.err.msg, N(t2, s2 - u2.length + a3.err.line));
                if (true === r2) return x("InvalidXml", "Multiple possible root nodes found.", N(t2, s2));
                -1 !== e2.unpairedTags.indexOf(l2) || i2.push({ tagName: l2, tagStartPos: o2 }), n2 = true;
              }
              for (s2++; s2 < t2.length; s2++) if ("<" === t2[s2]) {
                if ("!" === t2[s2 + 1]) {
                  s2++, s2 = h(t2, s2);
                  continue;
                }
                if ("?" !== t2[s2 + 1]) break;
                if (s2 = c(t2, ++s2), s2.err) return s2;
              } else if ("&" === t2[s2]) {
                const e3 = m(t2, s2);
                if (-1 == e3) return x("InvalidChar", "char '&' is not expected.", N(t2, s2));
                s2 = e3;
              } else if (true === r2 && !p(t2[s2])) return x("InvalidXml", "Extra text at the end", N(t2, s2));
              "<" === t2[s2] && s2--;
            }
          }
        }
        return n2 ? 1 == i2.length ? x("InvalidTag", "Unclosed tag '" + i2[0].tagName + "'.", N(t2, i2[0].tagStartPos)) : !(i2.length > 0) || x("InvalidXml", "Invalid '" + JSON.stringify(i2.map((t3) => t3.tagName), null, 4).replace(/\r?\n/g, "") + "' found.", { line: 1, col: 1 }) : x("InvalidXml", "Start tag expected.", 1);
      }
      function p(t2) {
        return " " === t2 || "	" === t2 || "\n" === t2 || "\r" === t2;
      }
      function c(t2, e2) {
        const i2 = e2;
        for (; e2 < t2.length; e2++) if ("?" == t2[e2] || " " == t2[e2]) {
          const n2 = t2.substr(i2, e2 - i2);
          if (e2 > 5 && "xml" === n2) return x("InvalidXml", "XML declaration allowed only at the start of the document.", N(t2, e2));
          if ("?" == t2[e2] && ">" == t2[e2 + 1]) {
            e2++;
            break;
          }
          continue;
        }
        return e2;
      }
      function h(t2, e2) {
        if (t2.length > e2 + 5 && "-" === t2[e2 + 1] && "-" === t2[e2 + 2]) {
          for (e2 += 3; e2 < t2.length; e2++) if ("-" === t2[e2] && "-" === t2[e2 + 1] && ">" === t2[e2 + 2]) {
            e2 += 2;
            break;
          }
        } else if (t2.length > e2 + 8 && "D" === t2[e2 + 1] && "O" === t2[e2 + 2] && "C" === t2[e2 + 3] && "T" === t2[e2 + 4] && "Y" === t2[e2 + 5] && "P" === t2[e2 + 6] && "E" === t2[e2 + 7]) {
          let i2 = 1;
          for (e2 += 8; e2 < t2.length; e2++) if ("<" === t2[e2]) i2++;
          else if (">" === t2[e2] && (i2--, 0 === i2)) break;
        } else if (t2.length > e2 + 9 && "[" === t2[e2 + 1] && "C" === t2[e2 + 2] && "D" === t2[e2 + 3] && "A" === t2[e2 + 4] && "T" === t2[e2 + 5] && "A" === t2[e2 + 6] && "[" === t2[e2 + 7]) {
          for (e2 += 8; e2 < t2.length; e2++) if ("]" === t2[e2] && "]" === t2[e2 + 1] && ">" === t2[e2 + 2]) {
            e2 += 2;
            break;
          }
        }
        return e2;
      }
      const d = '"', u = "'";
      function f(t2, e2) {
        let i2 = "", n2 = "", r2 = false;
        for (; e2 < t2.length; e2++) {
          if (t2[e2] === d || t2[e2] === u) "" === n2 ? n2 = t2[e2] : n2 !== t2[e2] || (n2 = "");
          else if (">" === t2[e2] && "" === n2) {
            r2 = true;
            break;
          }
          i2 += t2[e2];
        }
        return "" === n2 && { value: i2, index: e2, tagClosed: r2 };
      }
      function g(t2, e2) {
        const i2 = (function(t3) {
          const e3 = [], i3 = t3.length;
          let n3 = 0;
          for (; n3 < i3; ) {
            const r2 = n3;
            for (; n3 < i3 && p(t3[n3]); ) n3++;
            if (n3 >= i3) break;
            if ("=" === t3[n3]) {
              n3 = r2 + 1;
              continue;
            }
            const s2 = t3.slice(r2, n3), o2 = n3;
            for (; n3 < i3 && !p(t3[n3]) && "=" !== t3[n3]; ) n3++;
            const a2 = t3.slice(o2, n3);
            let l2, c2, h2, d2 = n3;
            for (; d2 < i3 && p(t3[d2]); ) d2++;
            d2 < i3 && "=" === t3[d2] && (l2 = t3.slice(n3, d2 + 1), n3 = d2 + 1);
            let u2 = n3;
            for (; u2 < i3 && p(t3[u2]); ) u2++;
            if (u2 < i3 && ('"' === t3[u2] || "'" === t3[u2])) {
              const e4 = u2 + 1, i4 = t3.indexOf(t3[u2], e4);
              -1 !== i4 && (c2 = t3[u2], h2 = t3.slice(e4, i4), n3 = i4 + 1);
            }
            const f2 = { startIndex: r2 };
            f2[1] = s2, f2[2] = a2, f2[3] = l2, f2[4] = void 0 !== c2 || void 0, f2[5] = c2, f2[6] = h2, e3.push(f2);
          }
          return e3;
        })(t2), n2 = {};
        for (let t3 = 0; t3 < i2.length; t3++) {
          if (0 === i2[t3][1].length) return x("InvalidAttr", "Attribute '" + i2[t3][2] + "' has no space in starting.", E(i2[t3]));
          if (void 0 !== i2[t3][3] && void 0 === i2[t3][4]) return x("InvalidAttr", "Attribute '" + i2[t3][2] + "' is without value.", E(i2[t3]));
          if (void 0 === i2[t3][3] && !e2.allowBooleanAttributes) return x("InvalidAttr", "boolean attribute '" + i2[t3][2] + "' is not allowed.", E(i2[t3]));
          const r2 = i2[t3][2];
          if (!b(r2)) return x("InvalidAttr", "Attribute '" + r2 + "' is an invalid name.", E(i2[t3]));
          if (Object.prototype.hasOwnProperty.call(n2, r2)) return x("InvalidAttr", "Attribute '" + r2 + "' is repeated.", E(i2[t3]));
          n2[r2] = 1;
        }
        return true;
      }
      function m(t2, e2) {
        if (";" === t2[++e2]) return -1;
        if ("#" === t2[e2]) return (function(t3, e3) {
          let i3 = /\d/;
          for ("x" === t3[e3] && (e3++, i3 = /[\da-fA-F]/); e3 < t3.length; e3++) {
            if (";" === t3[e3]) return e3;
            if (!t3[e3].match(i3)) break;
          }
          return -1;
        })(t2, ++e2);
        let i2 = 0;
        for (; e2 < t2.length; e2++, i2++) if (!(t2[e2].match(/\w/) && i2 < 20)) {
          if (";" === t2[e2]) break;
          return -1;
        }
        return e2;
      }
      function x(t2, e2, i2) {
        return { err: { code: t2, msg: e2, line: i2.line || i2, col: i2.col } };
      }
      function b(t2) {
        return r(t2);
      }
      function y(t2) {
        return r(t2);
      }
      function N(t2, e2) {
        const i2 = t2.substring(0, e2).split(/\r?\n/);
        return { line: i2.length, col: i2[i2.length - 1].length + 1 };
      }
      function E(t2) {
        return t2.startIndex + t2[1].length;
      }
      const w = (t2) => s.includes(t2) ? "__" + t2 : t2, v = { preserveOrder: false, attributeNamePrefix: "@_", attributesGroupName: false, textNodeName: "#text", ignoreAttributes: true, removeNSPrefix: false, allowBooleanAttributes: false, parseTagValue: true, parseAttributeValue: false, trimValues: true, cdataPropName: false, numberParseOptions: { hex: true, leadingZeros: true, eNotation: true, unicode: false }, tagValueProcessor: function(t2, e2) {
        return e2;
      }, attributeValueProcessor: function(t2, e2) {
        return e2;
      }, stopNodes: [], alwaysCreateTextNode: false, isArray: () => false, commentPropName: false, unpairedTags: [], processEntities: true, htmlEntities: false, entityDecoder: null, ignoreDeclaration: false, ignorePiTags: false, transformTagName: false, transformAttributeName: false, updateTag: function(t2, e2, i2) {
        return t2;
      }, captureMetaData: false, maxNestedTags: 100, strictReservedNames: true, jPath: true, onDangerousProperty: w };
      function S(t2, e2) {
        if ("string" != typeof t2) return;
        const i2 = t2.toLowerCase();
        if (s.some((t3) => i2 === t3.toLowerCase())) throw new Error(`[SECURITY] Invalid ${e2}: "${t2}" is a reserved JavaScript keyword that could cause prototype pollution`);
        if (o.some((t3) => i2 === t3.toLowerCase())) throw new Error(`[SECURITY] Invalid ${e2}: "${t2}" is a reserved JavaScript keyword that could cause prototype pollution`);
      }
      function A(t2, e2) {
        return "boolean" == typeof t2 ? { enabled: t2, maxEntitySize: 1e4, maxExpansionDepth: 1e4, maxTotalExpansions: 1 / 0, maxExpandedLength: 1e5, maxEntityCount: 1e3, allowedTags: null, tagFilter: null, appliesTo: "all" } : "object" == typeof t2 && null !== t2 ? { enabled: false !== t2.enabled, maxEntitySize: Math.max(1, t2.maxEntitySize ?? 1e4), maxExpansionDepth: Math.max(1, t2.maxExpansionDepth ?? 1e4), maxTotalExpansions: Math.max(1, t2.maxTotalExpansions ?? 1 / 0), maxExpandedLength: Math.max(1, t2.maxExpandedLength ?? 1e5), maxEntityCount: Math.max(1, t2.maxEntityCount ?? 1e3), allowedTags: t2.allowedTags ?? null, tagFilter: t2.tagFilter ?? null, appliesTo: t2.appliesTo ?? "all" } : A(true);
      }
      const T = function(t2) {
        const e2 = Object.assign({}, v, t2), i2 = [{ value: e2.attributeNamePrefix, name: "attributeNamePrefix" }, { value: e2.attributesGroupName, name: "attributesGroupName" }, { value: e2.textNodeName, name: "textNodeName" }, { value: e2.cdataPropName, name: "cdataPropName" }, { value: e2.commentPropName, name: "commentPropName" }];
        for (const { value: t3, name: e3 } of i2) t3 && S(t3, e3);
        return null === e2.onDangerousProperty && (e2.onDangerousProperty = w), e2.processEntities = A(e2.processEntities, e2.htmlEntities), e2.unpairedTagsSet = new Set(e2.unpairedTags), e2.stopNodes && Array.isArray(e2.stopNodes) && (e2.stopNodes = e2.stopNodes.map((t3) => "string" == typeof t3 && t3.startsWith("*.") ? ".." + t3.substring(2) : t3)), e2;
      };
      let _;
      _ = "function" != typeof Symbol ? "@@xmlMetadata" : /* @__PURE__ */ Symbol("XML Node Metadata");
      class C {
        constructor(t2) {
          this.tagname = t2, this.child = [], this[":@"] = /* @__PURE__ */ Object.create(null);
        }
        add(t2, e2) {
          "__proto__" === t2 && (t2 = "#__proto__"), this.child.push({ [t2]: e2 });
        }
        addChild(t2, e2) {
          "__proto__" === t2.tagname && (t2.tagname = "#__proto__"), t2[":@"] && Object.keys(t2[":@"]).length > 0 ? this.child.push({ [t2.tagname]: t2.child, ":@": t2[":@"] }) : this.child.push({ [t2.tagname]: t2.child }), this.addStartIndex(e2);
        }
        addStartIndex(t2) {
          void 0 !== t2 && (this.child[this.child.length - 1][_] = { startIndex: t2 });
        }
        addEndIndex(t2) {
          const e2 = this.child[this.child.length - 1];
          void 0 !== e2 && void 0 !== e2[_] && void 0 === e2[_].endIndex && (e2[_].endIndex = t2);
        }
        static getMetaDataSymbol() {
          return _;
        }
      }
      const $2 = ":A-Za-z_\xC0-\xD6\xD8-\xF6\xF8-\u02FF\u0370-\u037D\u037F-\u0486\u0488-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD", P = ":A-Za-z_\xC0-\u02FF\u0370-\u037D\u037F-\u0486\u0488-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\u{10000}-\u{EFFFF}", O = P + "\\-\\.\\d\xB7\u0300-\u036F\u0487\u203F-\u2040", I = (t2, e2, i2 = "") => {
        const n2 = `[${t2.replace(":", "")}][${e2.replace(":", "")}]*`;
        return { name: new RegExp(`^[${t2}][${e2}]*$`, i2), ncName: new RegExp(`^${n2}$`, i2), qName: new RegExp(`^${n2}(?::${n2})?$`, i2), nmToken: new RegExp(`^[${e2}]+$`, i2), nmTokens: new RegExp(`^[${e2}]+(?:\\s+[${e2}]+)*$`, i2) };
      }, j = I($2, $2 + "\\-\\.\\d\xB7\u0300-\u036F\u203F-\u2040"), k = I(P, O, "u"), L = ":A-Za-z_", D = I(L, L + "\\-\\.\\d"), R = (t2, { xmlVersion: e2 = "1.0", asciiOnly: i2 = false } = {}) => (/* @__PURE__ */ ((t3 = "1.0", e3 = false) => e3 ? D : "1.1" === t3 ? k : j)(e2, i2)).qName.test(t2);
      class M {
        constructor(t2, e2) {
          this.suppressValidationErr = !t2, this.options = t2, this.xmlVersion = e2 || 1;
        }
        setXmlVersion(t2 = 1) {
          this.xmlVersion = t2;
        }
        readDocType(t2, e2) {
          const i2 = /* @__PURE__ */ Object.create(null);
          let n2 = 0;
          if ("O" !== t2[e2 + 3] || "C" !== t2[e2 + 4] || "T" !== t2[e2 + 5] || "Y" !== t2[e2 + 6] || "P" !== t2[e2 + 7] || "E" !== t2[e2 + 8]) throw new Error("Invalid Tag instead of DOCTYPE");
          {
            e2 += 9;
            let r2 = 1, s2 = false, o2 = false, a2 = null, l2 = "";
            for (; e2 < t2.length; e2++) if (null === a2) if (s2 || o2 || '"' !== t2[e2] && "'" !== t2[e2]) if ("<" !== t2[e2] || o2) if (">" === t2[e2]) {
              if (o2 ? "-" === t2[e2 - 1] && "-" === t2[e2 - 2] && (o2 = false, r2--) : r2--, 0 === r2) break;
            } else "[" === t2[e2] ? s2 = true : l2 += t2[e2];
            else {
              if (s2 && q(t2, "!ENTITY", e2)) {
                let r3, s3;
                if (e2 += 7, [r3, s3, e2] = this.readEntityExp(t2, e2 + 1, this.suppressValidationErr), -1 === s3.indexOf("&")) {
                  if (false !== this.options.enabled && null != this.options.maxEntityCount && n2 >= this.options.maxEntityCount) throw new Error(`Entity count (${n2 + 1}) exceeds maximum allowed (${this.options.maxEntityCount})`);
                  i2[r3] = s3, n2++;
                }
              } else if (s2 && q(t2, "!ELEMENT", e2)) {
                e2 += 8;
                const { index: i3 } = this.readElementExp(t2, e2 + 1);
                e2 = i3;
              } else if (s2 && q(t2, "!ATTLIST", e2)) e2 += 8;
              else if (s2 && q(t2, "!NOTATION", e2)) {
                e2 += 9;
                const { index: i3 } = this.readNotationExp(t2, e2 + 1, this.suppressValidationErr);
                e2 = i3;
              } else {
                if (!q(t2, "!--", e2)) throw new Error("Invalid DOCTYPE");
                o2 = true;
              }
              r2++, l2 = "";
            }
            else a2 = t2[e2], l2 += t2[e2];
            else t2[e2] === a2 && (a2 = null), l2 += t2[e2];
            if (null !== a2 || 0 !== r2) throw new Error("Unclosed DOCTYPE");
          }
          return { entities: i2, i: e2 };
        }
        readEntityExp(t2, e2) {
          const i2 = e2 = V(t2, e2);
          for (; e2 < t2.length && !/\s/.test(t2[e2]) && '"' !== t2[e2] && "'" !== t2[e2]; ) e2++;
          let n2 = t2.substring(i2, e2);
          if (F(n2, { xmlVersion: this.xmlVersion }), e2 = V(t2, e2), !this.suppressValidationErr) {
            if ("SYSTEM" === t2.substring(e2, e2 + 6).toUpperCase()) throw new Error("External entities are not supported");
            if ("%" === t2[e2]) throw new Error("Parameter entities are not supported");
          }
          let r2 = "";
          if ([e2, r2] = this.readIdentifierVal(t2, e2, "entity"), false !== this.options.enabled && null != this.options.maxEntitySize && r2.length > this.options.maxEntitySize) throw new Error(`Entity "${n2}" size (${r2.length}) exceeds maximum allowed size (${this.options.maxEntitySize})`);
          return [n2, r2, --e2];
        }
        readNotationExp(t2, e2) {
          const i2 = e2 = V(t2, e2);
          for (; e2 < t2.length && !/\s/.test(t2[e2]); ) e2++;
          let n2 = t2.substring(i2, e2);
          !this.suppressValidationErr && F(n2, { xmlVersion: this.xmlVersion }), e2 = V(t2, e2);
          const r2 = t2.substring(e2, e2 + 6).toUpperCase();
          if (!this.suppressValidationErr && "SYSTEM" !== r2 && "PUBLIC" !== r2) throw new Error(`Expected SYSTEM or PUBLIC, found "${r2}"`);
          e2 += r2.length, e2 = V(t2, e2);
          let s2 = null, o2 = null;
          if ("PUBLIC" === r2) [e2, s2] = this.readIdentifierVal(t2, e2, "publicIdentifier"), '"' !== t2[e2 = V(t2, e2)] && "'" !== t2[e2] || ([e2, o2] = this.readIdentifierVal(t2, e2, "systemIdentifier"));
          else if ("SYSTEM" === r2 && ([e2, o2] = this.readIdentifierVal(t2, e2, "systemIdentifier"), !this.suppressValidationErr && !o2)) throw new Error("Missing mandatory system identifier for SYSTEM notation");
          return { notationName: n2, publicIdentifier: s2, systemIdentifier: o2, index: --e2 };
        }
        readIdentifierVal(t2, e2, i2) {
          let n2 = "";
          const r2 = t2[e2];
          if ('"' !== r2 && "'" !== r2) throw new Error(`Expected quoted string, found "${r2}"`);
          const s2 = ++e2;
          for (; e2 < t2.length && t2[e2] !== r2; ) e2++;
          if (n2 = t2.substring(s2, e2), t2[e2] !== r2) throw new Error(`Unterminated ${i2} value`);
          return [++e2, n2];
        }
        readElementExp(t2, e2) {
          const i2 = e2 = V(t2, e2);
          for (; e2 < t2.length && !/\s/.test(t2[e2]); ) e2++;
          let n2 = t2.substring(i2, e2);
          if (!this.suppressValidationErr && !R(n2, { xmlVersion: this.xmlVersion })) throw new Error(`Invalid element name: "${n2}"`);
          let r2 = "";
          if ("E" === t2[e2 = V(t2, e2)] && q(t2, "MPTY", e2)) e2 += 4;
          else if ("A" === t2[e2] && q(t2, "NY", e2)) e2 += 2;
          else if ("(" === t2[e2]) {
            const i3 = ++e2;
            for (; e2 < t2.length && ")" !== t2[e2]; ) e2++;
            if (r2 = t2.substring(i3, e2), ")" !== t2[e2]) throw new Error("Unterminated content model");
          } else if (!this.suppressValidationErr) throw new Error(`Invalid Element Expression, found "${t2[e2]}"`);
          return { elementName: n2, contentModel: r2.trim(), index: e2 };
        }
        readAttlistExp(t2, e2) {
          let i2 = e2 = V(t2, e2);
          for (; e2 < t2.length && !/\s/.test(t2[e2]); ) e2++;
          let n2 = t2.substring(i2, e2);
          for (F(n2, { xmlVersion: this.xmlVersion }), i2 = e2 = V(t2, e2); e2 < t2.length && !/\s/.test(t2[e2]); ) e2++;
          let r2 = t2.substring(i2, e2);
          if (!F(r2, { xmlVersion: this.xmlVersion })) throw new Error(`Invalid attribute name: "${r2}"`);
          e2 = V(t2, e2);
          let s2 = "";
          if ("NOTATION" === t2.substring(e2, e2 + 8).toUpperCase()) {
            if (s2 = "NOTATION", "(" !== t2[e2 = V(t2, e2 += 8)]) throw new Error(`Expected '(', found "${t2[e2]}"`);
            e2++;
            let i3 = [];
            for (; e2 < t2.length && ")" !== t2[e2]; ) {
              const n3 = e2;
              for (; e2 < t2.length && "|" !== t2[e2] && ")" !== t2[e2]; ) e2++;
              let r3 = t2.substring(n3, e2);
              if (r3 = r3.trim(), !F(r3, { xmlVersion: this.xmlVersion })) throw new Error(`Invalid notation name: "${r3}"`);
              i3.push(r3), "|" === t2[e2] && (e2++, e2 = V(t2, e2));
            }
            if (")" !== t2[e2]) throw new Error("Unterminated list of notations");
            e2++, s2 += " (" + i3.join("|") + ")";
          } else {
            const i3 = e2;
            for (; e2 < t2.length && !/\s/.test(t2[e2]); ) e2++;
            s2 += t2.substring(i3, e2);
            const n3 = ["CDATA", "ID", "IDREF", "IDREFS", "ENTITY", "ENTITIES", "NMTOKEN", "NMTOKENS"];
            if (!this.suppressValidationErr && !n3.includes(s2.toUpperCase())) throw new Error(`Invalid attribute type: "${s2}"`);
          }
          e2 = V(t2, e2);
          let o2 = "";
          return "#REQUIRED" === t2.substring(e2, e2 + 8).toUpperCase() ? (o2 = "#REQUIRED", e2 += 8) : "#IMPLIED" === t2.substring(e2, e2 + 7).toUpperCase() ? (o2 = "#IMPLIED", e2 += 7) : [e2, o2] = this.readIdentifierVal(t2, e2, "ATTLIST"), { elementName: n2, attributeName: r2, attributeType: s2, defaultValue: o2, index: e2 };
        }
      }
      const V = (t2, e2) => {
        for (; e2 < t2.length && /\s/.test(t2[e2]); ) e2++;
        return e2;
      };
      function q(t2, e2, i2) {
        for (let n2 = 0; n2 < e2.length; n2++) if (e2[n2] !== t2[i2 + n2 + 1]) return false;
        return true;
      }
      function F(t2, e2) {
        if (R(t2, { xmlVersion: e2 })) return t2;
        throw new Error(`Invalid entity name ${t2}`);
      }
      const U = [48, 1632, 1776, 2406, 2534, 2662, 2790, 2918, 3046, 3174, 3302, 3430, 3558, 3664, 3792, 3872, 4160, 4240, 6112, 6160, 6470, 6608, 6784, 6800, 6992, 7088, 7232, 7248, 65296, 120782, 120792, 120802, 120812, 120822, 66720, 68912, 69734, 69872, 69942, 70096, 70384, 70736, 70864, 71248, 71360, 71472, 71904, 72016, 72688, 72784, 73040, 73120, 73552, 92768, 92864, 93008, 123200, 123632, 124144, 125264, 130032], B = /* @__PURE__ */ new Map(), G = 1632, X = new Uint8Array(63904).fill(255);
      for (const t2 of U) for (let e2 = 0; e2 < 10; e2++) {
        const i2 = t2 + e2;
        i2 <= 65535 ? X[i2 - G] = e2 : B.set(i2, e2);
      }
      const W = /* @__PURE__ */ new Set([8722, 65293, 65123]), z = /^[-+]?0x[a-fA-F0-9]+$/, Y = /^0b[01]+$/, H = /^0o[0-7]+$/, Q = /^([\-\+])?(0*)([0-9]*(\.[0-9]*)?)$/, J = { hex: true, binary: false, octal: false, leadingZeros: true, decimalPoint: ".", eNotation: true, infinity: "original", unicode: false };
      function Z(t2, e2 = {}) {
        if (e2 = Object.assign({}, J, e2), !t2 || "string" != typeof t2) return t2;
        let i2 = t2.trim();
        if (0 === i2.length) return t2;
        if (void 0 !== e2.skipLike && e2.skipLike.test(i2)) return t2;
        if ("0" === i2) return 0;
        if (e2.unicode && (i2 = (function(t3) {
          if ("string" != typeof t3) return t3;
          const e3 = t3.length;
          if (0 === e3) return t3;
          let i3 = -1;
          for (let n3 = 0; n3 < e3; n3++) {
            const r2 = t3.charCodeAt(n3);
            if (!(r2 >= 48 && r2 <= 57 || 45 === r2)) {
              if (r2 < G) {
                if (W.has(r2)) {
                  i3 = n3;
                  break;
                }
              } else if (r2 >= 55296 && r2 <= 56319) {
                if (n3 + 1 < e3) {
                  const e4 = t3.charCodeAt(n3 + 1);
                  if (e4 >= 56320 && e4 <= 57343) {
                    const t4 = 65536 + (r2 - 55296 << 10) + (e4 - 56320);
                    if (B.has(t4)) {
                      i3 = n3;
                      break;
                    }
                  }
                }
              } else if (255 !== X[r2 - G] || W.has(r2)) {
                i3 = n3;
                break;
              }
            }
          }
          if (-1 === i3) return t3;
          const n2 = [];
          i3 > 0 && n2.push(t3.slice(0, i3));
          for (let r2 = i3; r2 < e3; r2++) {
            const i4 = t3.charCodeAt(r2);
            if (i4 >= 48 && i4 <= 57 || 45 === i4) {
              n2.push(t3[r2]);
              continue;
            }
            if (i4 < G) {
              n2.push(W.has(i4) ? "-" : t3[r2]);
              continue;
            }
            if (i4 >= 55296 && i4 <= 56319) {
              if (r2 + 1 < e3) {
                const e4 = t3.charCodeAt(r2 + 1);
                if (e4 >= 56320 && e4 <= 57343) {
                  const t4 = 65536 + (i4 - 55296 << 10) + (e4 - 56320), s3 = B.get(t4);
                  if (void 0 !== s3) {
                    n2.push(String.fromCharCode(s3 + 48)), r2++;
                    continue;
                  }
                }
              }
              n2.push(t3[r2]);
              continue;
            }
            if (W.has(i4)) {
              n2.push("-");
              continue;
            }
            const s2 = X[i4 - G];
            n2.push(255 !== s2 ? String.fromCharCode(s2 + 48) : t3[r2]);
          }
          return n2.join("");
        })(i2), "0" === i2)) return 0;
        if (e2.hex && z.test(i2)) return tt(i2, 16);
        if (e2.binary && Y.test(i2)) return tt(i2, 2);
        if (e2.octal && H.test(i2)) return tt(i2, 8);
        if (isFinite(i2)) {
          if (i2.includes("e") || i2.includes("E")) return (function(t3, e3, i3) {
            if (!i3.eNotation) return t3;
            const n2 = e3.match(K);
            if (n2) {
              let r2 = n2[1] || "";
              const s2 = -1 === n2[3].indexOf("e") ? "E" : "e", o2 = n2[2], a2 = r2 ? t3[o2.length + 1] === s2 : t3[o2.length] === s2;
              return o2.length > 1 && a2 ? t3 : (1 !== o2.length || !n2[3].startsWith(`.${s2}`) && n2[3][0] !== s2) && o2.length > 0 ? i3.leadingZeros && !a2 ? (e3 = (n2[1] || "") + n2[3], Number(e3)) : t3 : Number(e3);
            }
            return t3;
          })(t2, i2, e2);
          {
            const n2 = Q.exec(i2);
            if (n2) {
              const r2 = n2[1] || "", s2 = n2[2];
              let o2 = (function(t3) {
                if (t3 && -1 !== t3.indexOf(".")) {
                  let e3 = t3.length;
                  for (; e3 > 0 && 48 === t3.charCodeAt(e3 - 1); ) e3--;
                  return "." === (t3 = t3.slice(0, e3)) ? t3 = "0" : "." === t3[0] ? t3 = "0" + t3 : "." === t3[t3.length - 1] && (t3 = t3.substring(0, t3.length - 1)), t3;
                }
                return t3;
              })(n2[3]);
              const a2 = r2 ? "." === t2[s2.length + 1] : "." === t2[s2.length];
              if (!e2.leadingZeros && (s2.length > 1 || 1 === s2.length && !a2)) return t2;
              {
                const n3 = Number(i2), a3 = String(n3);
                if (0 === n3) return n3;
                if (-1 !== a3.search(/[eE]/)) return e2.eNotation ? n3 : t2;
                if (-1 !== i2.indexOf(".")) return "0" === a3 || a3 === o2 || a3 === `${r2}${o2}` ? n3 : t2;
                let l2 = s2 ? o2 : i2;
                return s2 ? l2 === a3 || r2 + l2 === a3 ? n3 : t2 : l2 === a3 || l2 === r2 + a3 ? n3 : t2;
              }
            }
            return t2;
          }
        }
        return (function(t3, e3, i3) {
          const n2 = e3 === 1 / 0;
          switch (i3.infinity.toLowerCase()) {
            case "null":
              return null;
            case "infinity":
              return e3;
            case "string":
              return n2 ? "Infinity" : "-Infinity";
            default:
              return t3;
          }
        })(t2, Number(i2), e2);
      }
      const K = /^([-+])?(0*)(\d*(\.\d*)?[eE][-\+]?\d+)$/;
      function tt(t2, e2) {
        const i2 = t2.trim();
        if (2 !== e2 && 8 !== e2 || (t2 = i2.substring(2)), parseInt) return parseInt(t2, e2);
        if (Number.parseInt) return Number.parseInt(t2, e2);
        if (window && window.parseInt) return window.parseInt(t2, e2);
        throw new Error("parseInt, Number.parseInt, window.parseInt are not supported");
      }
      class et {
        constructor(t2) {
          this._matcher = t2;
        }
        get separator() {
          return this._matcher.separator;
        }
        getCurrentTag() {
          const t2 = this._matcher.path;
          return t2.length > 0 ? t2[t2.length - 1].tag : void 0;
        }
        getCurrentNamespace() {
          const t2 = this._matcher.path;
          return t2.length > 0 ? t2[t2.length - 1].namespace : void 0;
        }
        getAttrValue(t2) {
          const e2 = this._matcher.path;
          if (0 !== e2.length) return e2[e2.length - 1].values?.[t2];
        }
        hasAttr(t2) {
          const e2 = this._matcher.path;
          if (0 === e2.length) return false;
          const i2 = e2[e2.length - 1];
          return void 0 !== i2.values && t2 in i2.values;
        }
        getAnyParentAttr(t2) {
          return this._matcher.getAnyParentAttr(t2);
        }
        hasAnyParentAttr(t2) {
          return this._matcher.hasAnyParentAttr(t2);
        }
        getPosition() {
          const t2 = this._matcher.path;
          return 0 === t2.length ? -1 : t2[t2.length - 1].position ?? 0;
        }
        getCounter() {
          const t2 = this._matcher.path;
          return 0 === t2.length ? -1 : t2[t2.length - 1].counter ?? 0;
        }
        getIndex() {
          return this.getPosition();
        }
        getDepth() {
          return this._matcher.path.length;
        }
        toString(t2, e2 = true) {
          return this._matcher.toString(t2, e2);
        }
        toArray() {
          return this._matcher.path.map((t2) => t2.tag);
        }
        matches(t2) {
          return this._matcher.matches(t2);
        }
        matchesAny(t2) {
          return t2.matchesAny(this._matcher);
        }
      }
      class it {
        constructor(t2 = {}) {
          this.separator = t2.separator || ".", this.path = [], this.siblingStacks = [], this._pathStringCache = null, this._view = new et(this), this._keptAttrs = [];
        }
        push(t2, e2 = null, i2 = null, n2 = null) {
          this._pathStringCache = null, this.path.length > 0 && (this.path[this.path.length - 1].values = void 0);
          const r2 = this.path.length;
          let s2 = this.siblingStacks[r2];
          s2 || (s2 = { counts: /* @__PURE__ */ new Map(), total: 0 }, this.siblingStacks[r2] = s2);
          const o2 = i2 ? `${i2}:${t2}` : t2, a2 = s2.counts.get(o2) || 0, l2 = s2.total;
          s2.counts.set(o2, a2 + 1), s2.total++;
          const p2 = { tag: t2, position: l2, counter: a2 };
          null != i2 && (p2.namespace = i2), null != e2 && (p2.values = e2), this.path.push(p2);
          const c2 = this.path.length, h2 = null !== n2 ? n2.keep : null;
          if (null != h2 && h2.length > 0 && e2) for (let t3 = 0; t3 < h2.length; t3++) {
            const i3 = h2[t3];
            void 0 !== e2[i3] && this._keptAttrs.push({ depth: c2, name: i3, value: e2[i3] });
          }
        }
        pop() {
          if (0 === this.path.length) return;
          this._pathStringCache = null;
          const t2 = this.path.pop();
          this.siblingStacks.length > this.path.length + 1 && (this.siblingStacks.length = this.path.length + 1);
          const e2 = this.path.length + 1;
          for (; this._keptAttrs.length > 0 && this._keptAttrs[this._keptAttrs.length - 1].depth >= e2; ) this._keptAttrs.pop();
          return t2;
        }
        updateCurrent(t2) {
          if (this.path.length > 0) {
            const e2 = this.path[this.path.length - 1];
            null != t2 && (e2.values = t2);
          }
        }
        getCurrentTag() {
          return this.path.length > 0 ? this.path[this.path.length - 1].tag : void 0;
        }
        getCurrentNamespace() {
          return this.path.length > 0 ? this.path[this.path.length - 1].namespace : void 0;
        }
        getAttrValue(t2) {
          if (0 !== this.path.length) return this.path[this.path.length - 1].values?.[t2];
        }
        hasAttr(t2) {
          if (0 === this.path.length) return false;
          const e2 = this.path[this.path.length - 1];
          return void 0 !== e2.values && t2 in e2.values;
        }
        getAnyParentAttr(t2) {
          const e2 = this._keptAttrs;
          for (let i2 = e2.length - 1; i2 >= 0; i2--) if (e2[i2].name === t2) return e2[i2].value;
        }
        hasAnyParentAttr(t2) {
          const e2 = this._keptAttrs;
          for (let i2 = e2.length - 1; i2 >= 0; i2--) if (e2[i2].name === t2) return true;
          return false;
        }
        getPosition() {
          return 0 === this.path.length ? -1 : this.path[this.path.length - 1].position ?? 0;
        }
        getCounter() {
          return 0 === this.path.length ? -1 : this.path[this.path.length - 1].counter ?? 0;
        }
        getIndex() {
          return this.getPosition();
        }
        getDepth() {
          return this.path.length;
        }
        toString(t2, e2 = true) {
          const i2 = t2 || this.separator;
          if (i2 === this.separator && true === e2) {
            if (null !== this._pathStringCache) return this._pathStringCache;
            const t3 = this.path.map((t4) => t4.namespace ? `${t4.namespace}:${t4.tag}` : t4.tag).join(i2);
            return this._pathStringCache = t3, t3;
          }
          return this.path.map((t3) => e2 && t3.namespace ? `${t3.namespace}:${t3.tag}` : t3.tag).join(i2);
        }
        toArray() {
          return this.path.map((t2) => t2.tag);
        }
        reset() {
          this._pathStringCache = null, this.path = [], this.siblingStacks = [], this._keptAttrs = [];
        }
        matches(t2) {
          const e2 = t2.segments;
          return 0 !== e2.length && (t2.hasDeepWildcard() ? this._matchWithDeepWildcard(e2) : this._matchSimple(e2));
        }
        _matchSimple(t2) {
          if (this.path.length !== t2.length) return false;
          for (let e2 = 0; e2 < t2.length; e2++) if (!this._matchSegment(t2[e2], this.path[e2], e2 === this.path.length - 1)) return false;
          return true;
        }
        _matchWithDeepWildcard(t2) {
          let e2 = this.path.length - 1, i2 = t2.length - 1;
          for (; i2 >= 0 && e2 >= 0; ) {
            const n2 = t2[i2];
            if ("deep-wildcard" === n2.type) {
              if (i2--, i2 < 0) return true;
              const n3 = t2[i2];
              let r2 = false;
              for (let t3 = e2; t3 >= 0; t3--) if (this._matchSegment(n3, this.path[t3], t3 === this.path.length - 1)) {
                e2 = t3 - 1, i2--, r2 = true;
                break;
              }
              if (!r2) return false;
            } else {
              if (!this._matchSegment(n2, this.path[e2], e2 === this.path.length - 1)) return false;
              e2--, i2--;
            }
          }
          return i2 < 0;
        }
        _matchSegment(t2, e2, i2) {
          if ("*" !== t2.tag && t2.tag !== e2.tag) return false;
          if (void 0 !== t2.namespace && "*" !== t2.namespace && t2.namespace !== e2.namespace) return false;
          if (void 0 !== t2.attrName) {
            if (!i2) return false;
            if (!e2.values || !(t2.attrName in e2.values)) return false;
            if (void 0 !== t2.attrValue && String(e2.values[t2.attrName]) !== String(t2.attrValue)) return false;
          }
          if (void 0 !== t2.position) {
            if (!i2) return false;
            const n2 = e2.counter ?? 0;
            if ("first" === t2.position && 0 !== n2) return false;
            if ("odd" === t2.position && n2 % 2 != 1) return false;
            if ("even" === t2.position && n2 % 2 != 0) return false;
            if ("nth" === t2.position && n2 !== t2.positionValue) return false;
          }
          return true;
        }
        matchesAny(t2) {
          return t2.matchesAny(this);
        }
        snapshot() {
          return { path: this.path.map((t2) => ({ ...t2 })), siblingStacks: this.siblingStacks.map((t2) => t2 ? { counts: new Map(t2.counts), total: t2.total } : t2), keptAttrs: this._keptAttrs.map((t2) => ({ ...t2 })) };
        }
        restore(t2) {
          this._pathStringCache = null, this.path = t2.path.map((t3) => ({ ...t3 })), this.siblingStacks = t2.siblingStacks.map((t3) => t3 ? { counts: new Map(t3.counts), total: t3.total } : t3), this._keptAttrs = (t2.keptAttrs || []).map((t3) => ({ ...t3 }));
        }
        readOnly() {
          return this._view;
        }
      }
      class nt {
        constructor(t2, e2 = {}, i2) {
          this.pattern = t2, this.separator = e2.separator || ".", this.segments = this._parse(t2), this.data = i2, this._hasDeepWildcard = this.segments.some((t3) => "deep-wildcard" === t3.type), this._hasAttributeCondition = this.segments.some((t3) => void 0 !== t3.attrName), this._hasPositionSelector = this.segments.some((t3) => void 0 !== t3.position);
        }
        _parse(t2) {
          const e2 = [];
          let i2 = 0, n2 = "";
          for (; i2 < t2.length; ) t2[i2] === this.separator ? i2 + 1 < t2.length && t2[i2 + 1] === this.separator ? (n2.trim() && (e2.push(this._parseSegment(n2.trim())), n2 = ""), e2.push({ type: "deep-wildcard" }), i2 += 2) : (n2.trim() && e2.push(this._parseSegment(n2.trim())), n2 = "", i2++) : (n2 += t2[i2], i2++);
          return n2.trim() && e2.push(this._parseSegment(n2.trim())), e2;
        }
        _parseSegment(t2) {
          const e2 = { type: "tag" };
          let i2 = null, n2 = t2;
          const r2 = t2.match(/^([^\[]+)(\[[^\]]*\])(.*)$/);
          if (r2 && (n2 = r2[1] + r2[3], r2[2])) {
            const t3 = r2[2].slice(1, -1);
            t3 && (i2 = t3);
          }
          let s2, o2, a2 = n2;
          if (n2.includes("::")) {
            const e3 = n2.indexOf("::");
            if (s2 = n2.substring(0, e3).trim(), a2 = n2.substring(e3 + 2).trim(), !s2) throw new Error(`Invalid namespace in pattern: ${t2}`);
          }
          let l2 = null;
          if (a2.includes(":")) {
            const t3 = a2.lastIndexOf(":"), e3 = a2.substring(0, t3).trim(), i3 = a2.substring(t3 + 1).trim();
            ["first", "last", "odd", "even"].includes(i3) || /^nth\(\d+\)$/.test(i3) ? (o2 = e3, l2 = i3) : o2 = a2;
          } else o2 = a2;
          if (!o2) throw new Error(`Invalid segment pattern: ${t2}`);
          if (e2.tag = o2, s2 && (e2.namespace = s2), i2) if (i2.includes("=")) {
            const t3 = i2.indexOf("=");
            e2.attrName = i2.substring(0, t3).trim(), e2.attrValue = i2.substring(t3 + 1).trim();
          } else e2.attrName = i2.trim();
          if (l2) {
            const t3 = l2.match(/^nth\((\d+)\)$/);
            t3 ? (e2.position = "nth", e2.positionValue = parseInt(t3[1], 10)) : e2.position = l2;
          }
          return e2;
        }
        get length() {
          return this.segments.length;
        }
        hasDeepWildcard() {
          return this._hasDeepWildcard;
        }
        hasAttributeCondition() {
          return this._hasAttributeCondition;
        }
        hasPositionSelector() {
          return this._hasPositionSelector;
        }
        toString() {
          return this.pattern;
        }
      }
      class rt {
        constructor() {
          this._byDepthAndTag = /* @__PURE__ */ new Map(), this._wildcardByDepth = /* @__PURE__ */ new Map(), this._deepWildcards = [], this._deepByTerminalTag = /* @__PURE__ */ new Map(), this._patterns = /* @__PURE__ */ new Set(), this._sealed = false;
        }
        add(t2) {
          if (this._sealed) throw new TypeError("ExpressionSet is sealed. Create a new ExpressionSet to add more expressions.");
          if (this._patterns.has(t2.pattern)) return this;
          if (this._patterns.add(t2.pattern), t2.hasDeepWildcard()) {
            const e3 = t2.segments[t2.segments.length - 1];
            if (e3 && "deep-wildcard" !== e3.type && "*" !== e3.tag) {
              const i3 = e3.tag;
              this._deepByTerminalTag.has(i3) || this._deepByTerminalTag.set(i3, []), this._deepByTerminalTag.get(i3).push(t2);
            } else this._deepWildcards.push(t2);
            return this;
          }
          const e2 = t2.length, i2 = t2.segments[t2.segments.length - 1], n2 = i2?.tag;
          if (n2 && "*" !== n2) {
            const i3 = `${e2}:${n2}`;
            this._byDepthAndTag.has(i3) || this._byDepthAndTag.set(i3, []), this._byDepthAndTag.get(i3).push(t2);
          } else this._wildcardByDepth.has(e2) || this._wildcardByDepth.set(e2, []), this._wildcardByDepth.get(e2).push(t2);
          return this;
        }
        addAll(t2) {
          for (const e2 of t2) this.add(e2);
          return this;
        }
        has(t2) {
          return this._patterns.has(t2.pattern);
        }
        get size() {
          return this._patterns.size;
        }
        seal() {
          return this._sealed = true, this;
        }
        get isSealed() {
          return this._sealed;
        }
        matchesAny(t2) {
          return null !== this.findMatch(t2);
        }
        findMatch(t2) {
          const e2 = t2.getDepth(), i2 = t2.getCurrentTag(), n2 = `${e2}:${i2}`, r2 = this._byDepthAndTag.get(n2);
          if (r2) {
            for (let e3 = 0; e3 < r2.length; e3++) if (t2.matches(r2[e3])) return r2[e3];
          }
          const s2 = this._wildcardByDepth.get(e2);
          if (s2) {
            for (let e3 = 0; e3 < s2.length; e3++) if (t2.matches(s2[e3])) return s2[e3];
          }
          const o2 = this._deepByTerminalTag.get(i2);
          if (o2) {
            for (let e3 = 0; e3 < o2.length; e3++) if (t2.matches(o2[e3])) return o2[e3];
          }
          for (let e3 = 0; e3 < this._deepWildcards.length; e3++) if (t2.matches(this._deepWildcards[e3])) return this._deepWildcards[e3];
          return null;
        }
      }
      const st = { cent: "\xA2", pound: "\xA3", curren: "\xA4", yen: "\xA5", euro: "\u20AC", dollar: "$", fnof: "\u0192", inr: "\u20B9", af: "\u060B", birr: "\u1265\u122D", peso: "\u20B1", rub: "\u20BD", won: "\u20A9", yuan: "\xA5", cedil: "\xB8" }, ot = { amp: "&", apos: "'", gt: ">", lt: "<", quot: '"' }, at = { nbsp: "\xA0", copy: "\xA9", reg: "\xAE", trade: "\u2122", mdash: "\u2014", ndash: "\u2013", hellip: "\u2026", laquo: "\xAB", raquo: "\xBB", lsquo: "\u2018", rsquo: "\u2019", ldquo: "\u201C", rdquo: "\u201D", bull: "\u2022", para: "\xB6", sect: "\xA7", deg: "\xB0", frac12: "\xBD", frac14: "\xBC", frac34: "\xBE" }, lt = Object.freeze({ ALLOW: "allow", BLOCK: "block", THROW: "throw" }), pt = new Set("!?\\\\/[]$%{}^&*()<>|+");
      function ct(t2) {
        if ("#" === t2[0]) throw new Error(`[EntityReplacer] Invalid character '#' in entity name: "${t2}"`);
        for (const e2 of t2) if (pt.has(e2)) throw new Error(`[EntityReplacer] Invalid character '${e2}' in entity name: "${t2}"`);
        return t2;
      }
      function ht(...t2) {
        const e2 = /* @__PURE__ */ Object.create(null);
        for (const i2 of t2) if (i2) for (const t3 of Object.keys(i2)) {
          const n2 = i2[t3];
          if ("string" == typeof n2) e2[t3] = n2;
          else if (n2 && "object" == typeof n2 && void 0 !== n2.val) {
            const i3 = n2.val;
            "string" == typeof i3 && (e2[t3] = i3);
          }
        }
        return e2;
      }
      const dt = "external", ut = "base", ft = "all", gt = Object.freeze({ allow: 0, leave: 1, remove: 2, throw: 3 }), mt = /* @__PURE__ */ new Set([9, 10, 13]);
      class xt {
        constructor(t2 = {}) {
          var e2;
          this._limit = t2.limit || {}, this._maxTotalExpansions = this._limit.maxTotalExpansions || 0, this._maxExpandedLength = this._limit.maxExpandedLength || 0, this._postCheck = "function" == typeof t2.postCheck ? t2.postCheck : (t3) => t3, this._limitTiers = (e2 = this._limit.applyLimitsTo ?? dt) && e2 !== dt ? e2 === ft ? /* @__PURE__ */ new Set([ft]) : e2 === ut ? /* @__PURE__ */ new Set([ut]) : Array.isArray(e2) ? new Set(e2) : /* @__PURE__ */ new Set([dt]) : /* @__PURE__ */ new Set([dt]), this._numericAllowed = t2.numericAllowed ?? true, this._baseMap = ht(ot, t2.namedEntities || null), this._externalMap = /* @__PURE__ */ Object.create(null), this._inputMap = /* @__PURE__ */ Object.create(null), this._totalExpansions = 0, this._expandedLength = 0, this._removeSet = new Set(t2.remove && Array.isArray(t2.remove) ? t2.remove : []), this._leaveSet = new Set(t2.leave && Array.isArray(t2.leave) ? t2.leave : []);
          const i2 = (function(t3) {
            if (!t3) return { xmlVersion: 1, onLevel: gt.allow, nullLevel: gt.remove };
            const e3 = 1.1 === t3.xmlVersion ? 1.1 : 1, i3 = gt[t3.onNCR] ?? gt.allow, n2 = gt[t3.nullNCR] ?? gt.remove;
            return { xmlVersion: e3, onLevel: i3, nullLevel: Math.max(n2, gt.remove) };
          })(t2.ncr);
          this._ncrXmlVersion = i2.xmlVersion, this._ncrOnLevel = i2.onLevel, this._ncrNullLevel = i2.nullLevel, this._onExternalEntity = "function" == typeof t2.onExternalEntity ? t2.onExternalEntity : null, this._onInputEntity = "function" == typeof t2.onInputEntity ? t2.onInputEntity : null;
        }
        _applyRegistrationHook(t2, e2, i2, n2) {
          if (!t2) return true;
          const r2 = t2(e2, i2);
          if (r2 === lt.BLOCK) return false;
          if (r2 === lt.THROW) throw new Error(`[EntityDecoder] Registration of ${n2} entity "&${e2};" was rejected by hook`);
          return true;
        }
        setExternalEntities(t2) {
          if (t2) for (const e3 of Object.keys(t2)) ct(e3);
          if (!this._onExternalEntity) return void (this._externalMap = ht(t2));
          const e2 = ht(t2), i2 = /* @__PURE__ */ Object.create(null);
          for (const [t3, n2] of Object.entries(e2)) this._applyRegistrationHook(this._onExternalEntity, t3, n2, "external") && (i2[t3] = n2);
          this._externalMap = i2;
        }
        addExternalEntity(t2, e2) {
          ct(t2), "string" == typeof e2 && -1 === e2.indexOf("&") && this._applyRegistrationHook(this._onExternalEntity, t2, e2, "external") && (this._externalMap[t2] = e2);
        }
        addInputEntities(t2) {
          if (this._totalExpansions = 0, this._expandedLength = 0, !this._onInputEntity) return void (this._inputMap = ht(t2));
          const e2 = ht(t2), i2 = /* @__PURE__ */ Object.create(null);
          for (const [t3, n2] of Object.entries(e2)) this._applyRegistrationHook(this._onInputEntity, t3, n2, "input") && (i2[t3] = n2);
          this._inputMap = i2;
        }
        reset() {
          return this._inputMap = /* @__PURE__ */ Object.create(null), this._totalExpansions = 0, this._expandedLength = 0, this;
        }
        setXmlVersion(t2) {
          this._ncrXmlVersion = 1.1 === t2 ? 1.1 : 1;
        }
        decode(t2) {
          if ("string" != typeof t2 || 0 === t2.length) return t2;
          if (-1 === t2.indexOf("&")) return t2;
          const e2 = t2, i2 = [], n2 = t2.length;
          let r2 = 0, s2 = 0;
          const o2 = this._maxTotalExpansions > 0, a2 = this._maxExpandedLength > 0, l2 = o2 || a2;
          for (; s2 < n2; ) {
            if (38 !== t2.charCodeAt(s2)) {
              s2++;
              continue;
            }
            let e3 = s2 + 1;
            for (; e3 < n2 && 59 !== t2.charCodeAt(e3) && e3 - s2 <= 32; ) e3++;
            if (e3 >= n2 || 59 !== t2.charCodeAt(e3)) {
              s2++;
              continue;
            }
            const p3 = t2.slice(s2 + 1, e3);
            if (0 === p3.length) {
              s2++;
              continue;
            }
            let c2, h2;
            if (this._removeSet.has(p3)) c2 = "", void 0 === h2 && (h2 = dt);
            else {
              if (this._leaveSet.has(p3)) {
                s2++;
                continue;
              }
              if (35 === p3.charCodeAt(0)) {
                const t3 = this._resolveNCR(p3);
                if (void 0 === t3) {
                  s2++;
                  continue;
                }
                c2 = t3, h2 = ut;
              } else {
                const t3 = this._resolveName(p3);
                c2 = t3?.value, h2 = t3?.tier;
              }
            }
            if (void 0 !== c2) {
              if (s2 > r2 && i2.push(t2.slice(r2, s2)), i2.push(c2), r2 = e3 + 1, s2 = r2, l2 && this._tierCounts(h2)) {
                if (o2 && (this._totalExpansions++, this._totalExpansions > this._maxTotalExpansions)) throw new Error(`[EntityReplacer] Entity expansion count limit exceeded: ${this._totalExpansions} > ${this._maxTotalExpansions}`);
                if (a2) {
                  const t3 = c2.length - (p3.length + 2);
                  if (t3 > 0 && (this._expandedLength += t3, this._expandedLength > this._maxExpandedLength)) throw new Error(`[EntityReplacer] Expanded content length limit exceeded: ${this._expandedLength} > ${this._maxExpandedLength}`);
                }
              }
            } else s2++;
          }
          r2 < n2 && i2.push(t2.slice(r2));
          const p2 = 0 === i2.length ? t2 : i2.join("");
          return this._postCheck(p2, e2);
        }
        _tierCounts(t2) {
          return !!this._limitTiers.has(ft) || this._limitTiers.has(t2);
        }
        _resolveName(t2) {
          return t2 in this._inputMap ? { value: this._inputMap[t2], tier: dt } : t2 in this._externalMap ? { value: this._externalMap[t2], tier: dt } : t2 in this._baseMap ? { value: this._baseMap[t2], tier: ut } : void 0;
        }
        _classifyNCR(t2) {
          return 0 === t2 ? this._ncrNullLevel : t2 >= 55296 && t2 <= 57343 || 1 === this._ncrXmlVersion && t2 >= 1 && t2 <= 31 && !mt.has(t2) ? gt.remove : -1;
        }
        _applyNCRAction(t2, e2, i2) {
          switch (t2) {
            case gt.allow:
              return String.fromCodePoint(i2);
            case gt.remove:
              return "";
            case gt.leave:
              return;
            case gt.throw:
              throw new Error(`[EntityDecoder] Prohibited numeric character reference &${e2}; (U+${i2.toString(16).toUpperCase().padStart(4, "0")})`);
            default:
              return String.fromCodePoint(i2);
          }
        }
        _resolveNCR(t2) {
          const e2 = t2.charCodeAt(1);
          let i2;
          if (i2 = 120 === e2 || 88 === e2 ? parseInt(t2.slice(2), 16) : parseInt(t2.slice(1), 10), Number.isNaN(i2) || i2 < 0 || i2 > 1114111) return;
          const n2 = this._classifyNCR(i2);
          if (!this._numericAllowed && n2 < gt.remove) return;
          const r2 = -1 === n2 ? this._ncrOnLevel : Math.max(this._ncrOnLevel, n2);
          return this._applyNCRAction(r2, t2, i2);
        }
      }
      const bt = [{ id: "sql-block-comment-open", description: "SQL block comment open: /* ... */ \u2014 unusual in legitimate user text", pattern: /\/\*/ }, { id: "sql-union-select", description: "UNION SELECT \u2014 most common SQL injection aggregation attack", pattern: /\bUNION\s{1,20}(?:ALL\s{1,20})?SELECT\b/i }, { id: "sql-drop-table", description: "DROP TABLE \u2014 destructive DDL injection", pattern: /\bDROP\s{1,20}TABLE\b/i }, { id: "sql-drop-database", description: "DROP DATABASE \u2014 destructive DDL injection", pattern: /\bDROP\s{1,20}DATABASE\b/i }, { id: "sql-insert-into", description: "INSERT INTO \u2014 data injection", pattern: /\bINSERT\s{1,20}INTO\b/i }, { id: "sql-delete-from", description: "DELETE FROM \u2014 data deletion injection", pattern: /\bDELETE\s{1,20}FROM\b/i }, { id: "sql-update-set", description: "UPDATE ... SET \u2014 data modification injection", pattern: /\bUPDATE\b[\s\S]{1,60}\bSET\b/i }, { id: "sql-exec-xp", description: "EXEC xp_ \u2014 MSSQL extended stored procedure execution", pattern: /\bEXEC(?:UTE)?\s{1,20}xp_/i }, { id: "sql-tautology-string", description: `Classic string tautology: ' OR '1'='1 or " OR "1"="1"`, pattern: /'\s{0,10}OR\s{0,10}'[^']{0,20}'\s*=\s*'[^']{0,20}/i }, { id: "sql-tautology-numeric", description: "Numeric tautology: OR 1=1", pattern: /\bOR\s{1,10}1\s*=\s*1\b/i }, { id: "sql-always-true-zero", description: "Numeric tautology: OR 0=0", pattern: /\bOR\s{1,10}0\s*=\s*0\b/i }, { id: "sql-sleep-benchmark", description: "Time-based blind injection: SLEEP() or BENCHMARK()", pattern: /\b(?:SLEEP|BENCHMARK)\s*\(/i }, { id: "sql-waitfor-delay", description: "MSSQL time-based blind injection: WAITFOR DELAY", pattern: /\bWAITFOR\s{1,20}DELAY\b/i }, { id: "sql-char-function", description: "CHAR() function \u2014 used to obfuscate injected strings", pattern: /\bCHAR\s*\(\s*\d{1,3}/i }, { id: "sql-information-schema", description: "INFORMATION_SCHEMA \u2014 reconnaissance query for table/column enumeration", pattern: /\bINFORMATION_SCHEMA\b/i }], yt = [...bt, { id: "sql-line-comment", description: "SQL line comment: -- followed by whitespace or end of string", pattern: /--(?:\s|$)/ }, { id: "sql-stacked-query", description: "Stacked queries: semicolon immediately followed by a SQL keyword", pattern: /;\s{0,10}(?:SELECT|INSERT|UPDATE|DELETE|DROP|CREATE|ALTER|EXEC)\b/i }, { id: "sql-hex-encoding", description: "Hex-encoded string injection: 0x41414141 style (MySQL)", pattern: /\b0x[0-9a-f]{4,}/i }], Nt = [{ id: "html-script-open", description: "<script opening tag", pattern: /<script[\s>/]/i }, { id: "html-script-close", description: "</script closing tag", pattern: /<\/script[\s>]/i }, { id: "html-javascript-protocol", description: "javascript: URI scheme (with optional whitespace/encoding)", pattern: /j[\t\n\r ]*a[\t\n\r ]*v[\t\n\r ]*a[\t\n\r ]*s[\t\n\r ]*c[\t\n\r ]*r[\t\n\r ]*i[\t\n\r ]*p[\t\n\r ]*t[\t\n\r ]*:/i }, { id: "html-vbscript-protocol", description: "vbscript: URI scheme", pattern: /vbscript[\t\n\r ]*:/i }, { id: "html-data-html", description: "data:text/html URI \u2014 can execute scripts in browsers", pattern: /data[\t\n\r ]*:[\t\n\r ]*text\/html/i }, { id: "html-data-xhtml", description: "data:application/xhtml+xml URI", pattern: /data[\t\n\r ]*:[\t\n\r ]*application\/xhtml/i }, { id: "html-data-svg", description: "data:image/svg+xml URI \u2014 can execute scripts", pattern: /data[\t\n\r ]*:[\t\n\r ]*image\/svg\+xml/i }, { id: "html-inline-event-handler", description: "Inline event handler attributes: onclick=, onerror=, onload=, etc.", pattern: /\bon\w{1,30}\s*=/i }, { id: "html-entity-obfuscated-script", description: "HTML-entity-encoded <script (e.g. &#x3C;script or &lt;script)", pattern: /(?:&#x0*3[Cc];?|&#0*60;?|&lt;)\s*script/i }, { id: "html-entity-obfuscated-javascript", description: 'HTML-entity-encoded javascript: (partial \u2014 catches common &#106; or &#x6a; for "j")', pattern: /(?:&#x0*6[Aa];?|&#0*106;?)\s*(?:&#x0*61;?|a)[\s\S]{0,80}script\s*:/i }, { id: "html-style-expression", description: "CSS expression() \u2014 IE-era code execution in style attributes", pattern: /style[\s\S]{0,20}expression\s*\(/i }, { id: "html-object-embed", description: "<object or <embed tags that can load active content", pattern: /<(?:object|embed)[\s>/]/i }, { id: "html-base-tag", description: "<base href= \u2014 can hijack all relative URLs on a page", pattern: /<base[\s>]/i }, { id: "html-meta-refresh", description: '<meta http-equiv="refresh" \u2014 can redirect users', pattern: /<meta[\s\S]{0,40}http-equiv[\s\S]{0,20}refresh/i }, { id: "html-srcdoc", description: "srcdoc= attribute on iframes \u2014 embeds HTML that can run scripts", pattern: /srcdoc\s*=/i }, { id: "html-iframe", description: "<iframe tag", pattern: /<iframe[\s>/]/i }, { id: "html-form", description: "<form tag \u2014 can be used for phishing / credential harvesting injection", pattern: /<form[\s>/]/i }], Et = [{ id: "xml-cdata-injection", description: "CDATA section injection: <![CDATA[ breaks out of text node context", pattern: /<!\[CDATA\[/i }, { id: "xml-cdata-close", description: "CDATA close sequence: ]]> can terminate an enclosing CDATA section", pattern: /\]\]>/ }, { id: "xml-processing-instruction", description: "XML processing instruction: <?xml-stylesheet or <?php etc.", pattern: /<\?(?:xml[\- ]|php|asp)/i }, { id: "xml-doctype-injection", description: "DOCTYPE declaration embedded in content \u2014 can define entities", pattern: /<!DOCTYPE(?:[\s[]|$)/i }, { id: "xml-entity-system", description: "SYSTEM keyword \u2014 used in external entity declarations (XXE)", pattern: /\bSYSTEM\s+["']/i }, { id: "xml-entity-public", description: "PUBLIC keyword \u2014 used in external entity declarations (XXE)", pattern: /\bPUBLIC\s+["']/i }, { id: "xml-entity-declaration", description: "<!ENTITY declaration \u2014 defines entities, potential XXE or entity expansion", pattern: /<!ENTITY[\s%]/i }, { id: "xml-billion-laughs", description: "Entity reference chaining / billion laughs: repeated &eX; style references", pattern: /(?:&\w{1,20};){3,}/ }, { id: "xml-namespace-confusion", description: "xmlns: attribute injection \u2014 can redefine namespaces to confuse parsers", pattern: /\bxmlns\s*(?::\w{1,40})?\s*=/i }, { id: "xml-comment-injection", description: "<!-- comment injection \u2014 can hide content from some parsers", pattern: /<!--/ }, { id: "xml-comment-close", description: "--> closes an enclosing XML comment", pattern: /-->/ }, { id: "xml-pi-close", description: "?> closes an enclosing processing instruction", pattern: /\?>/ }], wt = [{ id: "svg-script-element", description: "<script element inside SVG executes JavaScript", pattern: /<script[\s>/]/i }, { id: "svg-xlink-href-javascript", description: "xlink:href with javascript: \u2014 classic SVG XSS via <a> or <use>", pattern: /xlink\s*:\s*href\s*=\s*["']?\s*javascript\s*:/i }, { id: "svg-href-javascript", description: "href= with javascript: in SVG context (<a>, <animate>, etc.)", pattern: /href\s*=\s*["']?\s*javascript\s*:/i }, { id: "svg-foreignobject", description: "<foreignObject embeds HTML inside SVG \u2014 can execute scripts", pattern: /<foreignObject[\s>/]/i }, { id: "svg-use-external", description: "<use xlink:href or href pointing to external resource (non-fragment URL)", pattern: /<use[\s\S]{0,60}(?:xlink\s*:\s*)?href\s*=\s*(?:["'][^#]|[^"'#\s>])/i }, { id: "svg-animate-href", description: '<animate attributeName="href" \u2014 can dynamically change href to javascript:', pattern: /<animate[\s\S]{0,80}attributeName\s*=\s*["'][\s]*href["']/i }, { id: "svg-animate-xlinkhref", description: '<animate attributeName="xlink:href"', pattern: /<animate[\s\S]{0,80}attributeName\s*=\s*["'][\s]*xlink\s*:\s*href["']/i }, { id: "svg-set-javascript", description: '<set to="javascript:..." \u2014 sets an attribute to a javascript: URI', pattern: /<set[\s\S]{0,80}to\s*=\s*["']?\s*javascript\s*:/i }, { id: "svg-event-handler", description: "SVG-specific event handler attributes: onload=, onerror=, onactivate=, etc.", pattern: /\bon(?:load|error|activate|begin|end|repeat|focus|blur|click|mouse\w{1,20}|key\w{1,20})\s*=/i }, { id: "svg-handler-generic", description: "Generic on* handler catch-all for SVG attributes", pattern: /\bon\w{1,30}\s*=/i }, { id: "svg-filter-feimage", description: "<feImage href= \u2014 filter primitive that can load external resources", pattern: /<feImage[\s\S]{0,80}(?:xlink\s*:\s*)?href\s*=/i }, { id: "svg-image-external", description: "<image xlink:href with http/https or javascript protocol", pattern: /<image[\s\S]{0,80}(?:xlink\s*:\s*)?href\s*=\s*["']?\s*(?:https?|javascript)\s*:/i }, { id: "svg-style-javascript", description: "style= attribute containing javascript: (e.g. background:url(javascript:...))", pattern: /style\s*=[\s\S]{0,60}javascript\s*:/i }], vt = [{ id: "shell-path-traversal-unix", description: "Unix path traversal: ../  \u2014 climbing the directory tree", pattern: /\.\.\// }, { id: "shell-path-traversal-windows", description: "Windows path traversal: ..\\ \u2014 climbing the directory tree", pattern: /\.\.\\/ }, { id: "shell-path-traversal-encoded", description: "URL-encoded path traversal: %2e%2e or %2f variants", pattern: /%2e%2e|%2f\.\.|\.\.%2f/i }, { id: "shell-null-byte", description: "Null byte injection: \\x00 or %00 \u2014 truncates strings in C-backed functions", pattern: /\x00|%00/ }, { id: "shell-semicolon", description: "Semicolon command separator: cmd1; cmd2", pattern: /;/ }, { id: "shell-pipe", description: "Pipe operator: cmd1 | cmd2", pattern: /\|/ }, { id: "shell-and-operator", description: "AND operator: cmd1 && cmd2", pattern: /&&/ }, { id: "shell-or-operator", description: "OR operator: cmd1 || cmd2", pattern: /\|\|/ }, { id: "shell-backtick", description: "Backtick command substitution: `cmd`", pattern: /`/ }, { id: "shell-dollar-paren", description: "Dollar-paren command substitution: $(cmd)", pattern: /\$\(/ }, { id: "shell-dollar-brace", description: "Dollar-brace variable expansion: ${var} \u2014 can be abused for injection", pattern: /\$\{/ }, { id: "shell-redirect-out", description: "Output redirection: cmd > file or cmd >> file", pattern: />{1,2}/ }, { id: "shell-redirect-in", description: "Input redirection: cmd < file", pattern: /</ }, { id: "shell-newline-injection", description: "Newline injection: \\n or \\r \u2014 can inject new shell commands", pattern: /[\n\r]/ }, { id: "shell-glob-star", description: "Glob expansion: * or ? \u2014 can expand to unintended files", pattern: /[/\\][*?]/ }, { id: "shell-absolute-root", description: "Absolute root path injection: string starting with / or \\ (Windows UNC)", pattern: /^(?:\/|\\\\)/ }, { id: "shell-windows-drive", description: "Windows drive letter path injection: C:\\ or D:/", pattern: /^[a-zA-Z]:[/\\]/ }, { id: "shell-curl-wget", description: "curl/wget with URL or flags \u2014 can exfiltrate data or download payloads", pattern: /\b(?:curl|wget)\s+(?:https?:\/\/|ftp:\/\/|-)/i }], St = [{ id: "redos-nested-quantifier-plus", description: "Nested + quantifier inside a group with outer quantifier: (a+)+, (.+b)*, etc.", pattern: /\([^)]*\+[^)]*\)[+*]/ }, { id: "redos-nested-quantifier-star", description: "Nested * quantifier: (a*)* or (a*)+ \u2014 catastrophic backtracking", pattern: /\([^)]*\*[^)]*\)[*+]/ }, { id: "redos-nested-groups", description: "Doubly nested quantified groups: ((a+)+) \u2014 guaranteed catastrophic", pattern: /\(\([^)]{0,40}\)[+*]\)[+*]/ }, { id: "redos-alternation-overlap", description: "Overlapping alternation under quantifier: (a|a)+ \u2014 ambiguous NFA paths", pattern: /\(([^|()]{1,20})\|(?:\1)(?:\|[^|()]{1,20}){0,5}\)[+*?]{1,2}/ }, { id: "redos-star-plus-concat", description: "(x*x)+ pattern \u2014 triggers super-linear backtracking", pattern: /\([^)]{0,10}\*[^)]{0,10}\)[+*]/ }, { id: "redos-dot-star-greedy", description: "(.*){n,} or (.+){n,} \u2014 repeated greedy dot quantifiers", pattern: /\(\.[*+]\)\{?\d/ }, { id: "redos-large-repetition", description: "Very large fixed or range repetition count {1000,} or {1000,n} \u2014 denial of service via backtracking", pattern: /\{\d{4,}(?:,\d*)?\}/ }, { id: "redos-catastrophic-alternation", description: "Long alternation with many similar branches \u2014 polynomial backtracking risk", pattern: /\([^)]{0,200}(?:\|[^|)]{0,50}){9,}\)/ }], At = `["'\\s]*:`, Tt = [{ id: "nosql-where-operator", description: "$where \u2014 executes arbitrary JavaScript server-side in MongoDB", pattern: new RegExp(`\\$where${At}`, "i") }, { id: "nosql-ne-operator", description: '$ne \u2014 "not equal" operator used to bypass equality checks', pattern: new RegExp(`\\$ne${At}`, "i") }, { id: "nosql-gt-operator", description: '$gt \u2014 "greater than" used to bypass password/value checks', pattern: new RegExp(`\\$gte?${At}`, "i") }, { id: "nosql-lt-operator", description: '$lt / $lte \u2014 "less than" bypass variants', pattern: new RegExp(`\\$lte?${At}`, "i") }, { id: "nosql-regex-operator", description: "$regex \u2014 can be used to extract data character by character (blind injection)", pattern: new RegExp(`\\$regex${At}`, "i") }, { id: "nosql-or-operator", description: "$or \u2014 logical OR; used to create always-true conditions", pattern: new RegExp(`\\$or${At}\\s*\\[`, "i") }, { id: "nosql-and-operator", description: "$and \u2014 logical AND operator injection", pattern: new RegExp(`\\$and${At}\\s*\\[`, "i") }, { id: "nosql-nor-operator", description: "$nor \u2014 logical NOR operator injection", pattern: new RegExp(`\\$nor${At}\\s*\\[`, "i") }, { id: "nosql-exists-operator", description: "$exists \u2014 can enumerate fields to determine schema", pattern: new RegExp(`\\$exists${At}`, "i") }, { id: "nosql-in-operator", description: "$in \u2014 matches any value in a list; can enumerate values", pattern: new RegExp(`\\$in${At}\\s*\\[`, "i") }, { id: "nosql-expr-operator", description: "$expr \u2014 allows aggregation expressions in queries (MongoDB 3.6+)", pattern: new RegExp(`\\$expr${At}`, "i") }, { id: "nosql-function-operator", description: "$function \u2014 executes arbitrary JavaScript in MongoDB 4.4+", pattern: new RegExp(`\\$function${At}`, "i") }, { id: "nosql-accumulator-operator", description: "$accumulator \u2014 custom aggregation with arbitrary JS execution", pattern: new RegExp(`\\$accumulator${At}`, "i") }, { id: "nosql-proto-pollution", description: "__proto__ \u2014 prototype pollution via object key injection", pattern: /__proto__/ }, { id: "nosql-constructor-prototype", description: "constructor.prototype \u2014 alternative prototype pollution vector (dot notation or JSON key)", pattern: /constructor[\s"':.,{\[]*prototype/i }, { id: "nosql-proto-bracket", description: '["__proto__"] \u2014 bracket-notation prototype pollution', pattern: /\[["']__proto__["']\]/ }], _t = [{ id: "log-crlf-injection", description: "CRLF injection: literal \\r or \\n embeds fake log lines", pattern: /[\r\n]/ }, { id: "log-url-encoded-crlf", description: "URL-encoded CRLF: %0d, %0a, %0D, %0A \u2014 decoded by some log parsers", pattern: /%0[dDaA]/ }, { id: "log-unicode-newline", description: "Unicode newline variants: U+2028 (line separator), U+2029 (paragraph separator)", pattern: /[\u2028\u2029]/ }, { id: "log-log4shell-jndi", description: "Log4Shell: ${jndi:...} triggers remote code execution in Apache Log4j", pattern: /\$\{jndi\s*:/i }, { id: "log-log4shell-obfuscated", description: "Obfuscated Log4Shell: ${::-j}... lookup-bypass prefix used to evade WAF detection", pattern: /\$\{::-/ }, { id: "log-log4j-lookup", description: "Log4j lookup syntax: ${env:...}, ${sys:...}, ${ctx:...} \u2014 data exfiltration", pattern: /\$\{(?:env|sys|ctx|main|map|sd|web|docker|k8s|spring)\s*:/i }, { id: "log-ssti-double-brace", description: "SSTI double-brace: {{expression}} \u2014 Jinja2, Twig, Handlebars, etc.", pattern: /\{\{[\s\S]{0,80}\}\}/ }, { id: "log-ssti-hash-brace", description: "SSTI hash-brace: #{expression} \u2014 Thymeleaf, Velocity, Ruby ERB", pattern: /#\{[\s\S]{0,80}\}/ }, { id: "log-ssti-dollar-brace", description: "SSTI/EL injection: ${expression with operators or method calls} \u2014 JSP EL, Freemarker, SpEL", pattern: /\$\{[^}]*(?:\.|\(|\*|\+|\bclass\b|\bruntime\b|\bprocess\b|\bexec\b)[^}]{0,80}\}/i }, { id: "log-ssti-percent-tag", description: "SSTI ERB/ASP tag: <%= expression %> \u2014 Ruby ERB, ASP", pattern: /<%=[\s\S]{0,80}%>/ }, { id: "log-null-byte", description: "Null byte: \\x00 or %00 \u2014 can truncate log entries in C-backed loggers", pattern: /\x00|%00/ }, { id: "log-ansi-escape", description: "ANSI escape sequence: ESC[ \u2014 can manipulate terminal output when logs are tailed", pattern: /\x1b\[/ }];
      function Ct(t2, e2) {
        const i2 = e2.label ?? "CUSTOM";
        for (const n2 of e2) if (n2.pattern.test(t2)) return { context: i2, id: n2.id, description: n2.description, pattern: n2.pattern };
        return null;
      }
      function $t(t2, e2) {
        (function(t3) {
          if ("string" != typeof t3) throw new TypeError("is-unsafe: first argument must be a string, got " + typeof t3);
        })(t2), (function(t3) {
          if (!(t3 instanceof RegExp)) {
            if (!Array.isArray(t3)) throw new TypeError("is-unsafe: second argument must be a PatternList (e.g. HTML), an array of PatternLists (e.g. [HTML, XML]), or a RegExp. Got: " + typeof t3);
            if (0 === t3.length) throw new TypeError("is-unsafe: context must not be an empty array");
            if (Array.isArray(t3[0])) {
              for (const e3 of t3) if (!Array.isArray(e3) || 0 === e3.length) throw new TypeError("is-unsafe: each context in the array must be a non-empty pattern array (PatternList)");
            }
          }
        })(e2);
        const { lists: i2, regex: n2 } = (function(t3) {
          return t3 instanceof RegExp ? { lists: null, regex: t3 } : Array.isArray(t3[0]) ? { lists: t3, regex: null } : { lists: [t3], regex: null };
        })(e2);
        if (n2) return n2.test(t2);
        for (const e3 of i2) if (null !== Ct(t2, e3)) return true;
        return false;
      }
      function Pt(t2, e2) {
        if (!t2) return {};
        const i2 = e2.attributesGroupName ? t2[e2.attributesGroupName] : t2;
        if (!i2) return {};
        const n2 = {};
        for (const t3 in i2) t3.startsWith(e2.attributeNamePrefix) ? n2[t3.substring(e2.attributeNamePrefix.length)] = i2[t3] : n2[t3] = i2[t3];
        return n2;
      }
      function Ot(t2) {
        if (!t2 || "string" != typeof t2) return;
        const e2 = t2.indexOf(":");
        if (-1 !== e2 && e2 > 0) {
          const i2 = t2.substring(0, e2);
          if ("xmlns" !== i2) return i2;
        }
      }
      Nt.label = "HTML", Et.label = "XML", wt.label = "SVG", bt.label = "SQL", yt.label = "SQL-STRICT", vt.label = "SHELL", St.label = "REDOS", Tt.label = "NOSQL", _t.label = "LOG", Object.freeze({ HTML: Nt, XML: Et, SVG: wt, SQL: bt, "SQL-STRICT": yt, SHELL: vt, REDOS: St, NOSQL: Tt, LOG: _t });
      class It {
        constructor(t2, e2) {
          var i2;
          this.options = t2, this.currentNode = null, this.tagsNodeStack = [], this.parseXml = Rt, this.parseTextData = jt, this.resolveNameSpace = kt, this.buildAttributesMap = Dt, this.isItStopNode = Ft, this.replaceEntitiesValue = Vt, this.readStopNodeData = Xt, this.saveTextToParentTag = qt, this.addChild = Mt, this.ignoreAttributesFn = "function" == typeof (i2 = this.options.ignoreAttributes) ? i2 : Array.isArray(i2) ? (t3) => {
            for (const e3 of i2) {
              if ("string" == typeof e3 && t3 === e3) return true;
              if (e3 instanceof RegExp && e3.test(t3)) return true;
            }
          } : () => false, this.entityExpansionCount = 0, this.currentExpandedLength = 0, this.doctypefound = false;
          let n2 = { ...ot };
          this.options.entityDecoder ? this.entityDecoder = this.options.entityDecoder : ("object" == typeof this.options.htmlEntities ? n2 = this.options.htmlEntities : true === this.options.htmlEntities && (n2 = { ...at, ...st }), this.entityDecoder = new xt({ namedEntities: { ...n2, ...e2 }, numericAllowed: this.options.htmlEntities, limit: { maxTotalExpansions: this.options.processEntities.maxTotalExpansions, maxExpandedLength: this.options.processEntities.maxExpandedLength, applyLimitsTo: this.options.processEntities.appliesTo }, onInputEntity: (t3, e3) => $t(e3, [Nt, Et]) ? lt.BLOCK : lt.ALLOW })), this.matcher = new it(), this.readonlyMatcher = this.matcher.readOnly(), this.isCurrentNodeStopNode = false, this.stopNodeExpressionsSet = new rt();
          const r2 = this.options.stopNodes;
          if (r2 && r2.length > 0) {
            for (let t3 = 0; t3 < r2.length; t3++) {
              const e3 = r2[t3];
              "string" == typeof e3 ? this.stopNodeExpressionsSet.add(new nt(e3)) : e3 instanceof nt && this.stopNodeExpressionsSet.add(e3);
            }
            this.stopNodeExpressionsSet.seal();
          }
        }
      }
      function jt(t2, e2, i2, n2, r2, s2, o2) {
        const a2 = this.options;
        if (void 0 !== t2 && (a2.trimValues && !n2 && (t2 = t2.trim()), t2.length > 0)) {
          o2 || (t2 = this.replaceEntitiesValue(t2, e2, i2));
          const n3 = a2.jPath ? i2.toString() : i2, l2 = a2.tagValueProcessor(e2, t2, n3, r2, s2);
          return null == l2 ? t2 : typeof l2 != typeof t2 || l2 !== t2 ? l2 : a2.trimValues || t2.trim() === t2 ? Wt(t2, a2.parseTagValue, a2.numberParseOptions) : t2;
        }
      }
      function kt(t2) {
        if (this.options.removeNSPrefix) {
          const e2 = t2.split(":"), i2 = "/" === t2.charAt(0) ? "/" : "";
          if ("xmlns" === e2[0]) return "";
          2 === e2.length && (t2 = i2 + e2[1]);
        }
        return t2;
      }
      const Lt = new RegExp(`([^\\s=]+)\\s*(=\\s*(['"])([\\s\\S]*?)\\3)?`, "gm");
      function Dt(t2, e2, i2, n2 = false) {
        const r2 = this.options;
        if (true === n2 || true !== r2.ignoreAttributes && "string" == typeof t2) {
          const n3 = (function(t3, e3) {
            const i3 = [];
            let n4 = e3.exec(t3);
            for (; n4; ) {
              const r3 = [];
              r3.startIndex = e3.lastIndex - n4[0].length;
              const s3 = n4.length;
              for (let t4 = 0; t4 < s3; t4++) r3.push(n4[t4]);
              i3.push(r3), n4 = e3.exec(t3);
            }
            return i3;
          })(t2, Lt), s2 = n3.length, o2 = {}, a2 = new Array(s2);
          let l2 = false;
          const p2 = {};
          for (let t3 = 0; t3 < s2; t3++) {
            const e3 = this.resolveNameSpace(n3[t3][1]), s3 = n3[t3][4];
            if (e3.length && void 0 !== s3) {
              let n4 = s3;
              r2.trimValues && (n4 = n4.trim()), n4 = this.replaceEntitiesValue(n4, i2, this.readonlyMatcher), a2[t3] = n4, p2[e3] = n4, l2 = true;
            }
          }
          l2 && "object" == typeof e2 && e2.updateCurrent && e2.updateCurrent(p2);
          const c2 = r2.jPath ? e2.toString() : this.readonlyMatcher;
          let h2 = false;
          for (let t3 = 0; t3 < s2; t3++) {
            const e3 = this.resolveNameSpace(n3[t3][1]);
            if (this.ignoreAttributesFn(e3, c2)) continue;
            let i3 = r2.attributeNamePrefix + e3;
            if (e3.length) if (r2.transformAttributeName && (i3 = r2.transformAttributeName(i3)), i3 = Yt(i3, r2), void 0 !== n3[t3][4]) {
              const n4 = a2[t3], s3 = r2.attributeValueProcessor(e3, n4, c2);
              o2[i3] = null == s3 ? n4 : typeof s3 != typeof n4 || s3 !== n4 ? s3 : Wt(n4, r2.parseAttributeValue, r2.numberParseOptions), h2 = true;
            } else r2.allowBooleanAttributes && (o2[i3] = true, h2 = true);
          }
          if (!h2) return;
          if (r2.attributesGroupName && !r2.preserveOrder) {
            const t3 = {};
            return t3[r2.attributesGroupName] = o2, t3;
          }
          return o2;
        }
      }
      const Rt = function(t2) {
        t2 = t2.replace(/\r\n?/g, "\n");
        const e2 = new C("!xml");
        let i2 = e2, n2 = "";
        this.matcher.reset(), this.entityDecoder.reset(), this.entityExpansionCount = 0, this.currentExpandedLength = 0, this.doctypefound = false;
        const r2 = this.options, s2 = new M(r2.processEntities), o2 = t2.length;
        for (let a2 = 0; a2 < o2; a2++) if ("<" === t2[a2]) {
          const l2 = t2.charCodeAt(a2 + 1);
          if (47 === l2) {
            const s3 = Ut(t2, ">", a2, "Closing Tag is not closed.");
            let o3 = t2.substring(a2 + 2, s3).trim();
            if (r2.removeNSPrefix) {
              const t3 = o3.indexOf(":");
              -1 !== t3 && (o3 = o3.substr(t3 + 1));
            }
            o3 = zt(r2.transformTagName, o3, "", r2).tagName, i2 && (n2 = this.saveTextToParentTag(n2, i2, this.readonlyMatcher));
            const l3 = this.matcher.getCurrentTag();
            if (o3 && r2.unpairedTagsSet.has(o3)) throw new Error(`Unpaired tag can not be used as closing tag: </${o3}>`);
            l3 && r2.unpairedTagsSet.has(l3) && (this.matcher.pop(), this.tagsNodeStack.pop()), this.matcher.pop(), this.isCurrentNodeStopNode = false, i2 = this.tagsNodeStack.pop() || e2, r2.captureMetaData && i2 && i2.addEndIndex(s3 + 1), n2 = "", a2 = s3;
          } else if (63 === l2) {
            let e3 = Gt(t2, a2, false, "?>");
            if (!e3) throw new Error("Pi Tag is not closed.");
            n2 = this.saveTextToParentTag(n2, i2, this.readonlyMatcher);
            const o3 = this.buildAttributesMap(e3.tagExp, this.matcher, e3.tagName, true);
            if (o3) {
              const t3 = o3[this.options.attributeNamePrefix + "version"];
              this.entityDecoder.setXmlVersion(Number(t3) || 1), s2.setXmlVersion(Number(t3) || 1);
            }
            if (r2.ignoreDeclaration && "?xml" === e3.tagName || r2.ignorePiTags) ;
            else {
              const t3 = new C(e3.tagName);
              t3.add(r2.textNodeName, ""), e3.tagName !== e3.tagExp && e3.attrExpPresent && true !== r2.ignoreAttributes && (t3[":@"] = o3), this.addChild(i2, t3, this.readonlyMatcher, a2), r2.captureMetaData && i2.addEndIndex(e3.closeIndex + 2);
            }
            a2 = e3.closeIndex + 1;
          } else if (33 === l2 && 45 === t2.charCodeAt(a2 + 2) && 45 === t2.charCodeAt(a2 + 3)) {
            const e3 = Ut(t2, "-->", a2 + 4, "Comment is not closed.");
            if (r2.commentPropName) {
              const s3 = t2.substring(a2 + 4, e3 - 2);
              n2 = this.saveTextToParentTag(n2, i2, this.readonlyMatcher), i2.add(r2.commentPropName, [{ [r2.textNodeName]: s3 }]);
            }
            a2 = e3;
          } else if (33 === l2 && 68 === t2.charCodeAt(a2 + 2)) {
            if (this.doctypefound) throw new Error("Multiple DOCTYPE declarations found.");
            this.doctypefound = true;
            const e3 = s2.readDocType(t2, a2);
            this.entityDecoder.addInputEntities(e3.entities), a2 = e3.i;
          } else if (33 === l2 && 91 === t2.charCodeAt(a2 + 2)) {
            const e3 = Ut(t2, "]]>", a2, "CDATA is not closed.") - 2, s3 = t2.substring(a2 + 9, e3);
            n2 = this.saveTextToParentTag(n2, i2, this.readonlyMatcher);
            let o3 = this.parseTextData(s3, i2.tagname, this.readonlyMatcher, true, false, true, true);
            null == o3 && (o3 = ""), r2.cdataPropName ? i2.add(r2.cdataPropName, [{ [r2.textNodeName]: s3 }]) : i2.add(r2.textNodeName, o3), a2 = e3 + 2;
          } else {
            let s3 = Gt(t2, a2, r2.removeNSPrefix);
            if (!s3) {
              const e3 = t2.substring(Math.max(0, a2 - 50), Math.min(o2, a2 + 50));
              throw new Error(`readTagExp returned undefined at position ${a2}. Context: "${e3}"`);
            }
            let l3 = s3.tagName;
            const p2 = s3.rawTagName;
            let c2 = s3.tagExp, h2 = s3.attrExpPresent, d2 = s3.closeIndex;
            if ({ tagName: l3, tagExp: c2 } = zt(r2.transformTagName, l3, c2, r2), r2.strictReservedNames && (l3 === r2.commentPropName || l3 === r2.cdataPropName || l3 === r2.textNodeName || l3 === r2.attributesGroupName)) throw new Error(`Invalid tag name: ${l3}`);
            i2 && n2 && "!xml" !== i2.tagname && (n2 = this.saveTextToParentTag(n2, i2, this.readonlyMatcher, false));
            const u2 = i2;
            u2 && r2.unpairedTagsSet.has(u2.tagname) && (i2 = this.tagsNodeStack.pop(), this.matcher.pop());
            let f2 = false;
            c2.length > 0 && c2.lastIndexOf("/") === c2.length - 1 && (f2 = true, "/" === l3[l3.length - 1] ? (l3 = l3.substr(0, l3.length - 1), c2 = l3) : c2 = c2.substr(0, c2.length - 1), h2 = l3 !== c2);
            let g2, m2 = null, x2 = {};
            g2 = Ot(p2), l3 !== e2.tagname && this.matcher.push(l3, {}, g2), l3 !== c2 && h2 && (m2 = this.buildAttributesMap(c2, this.matcher, l3), m2 && (x2 = Pt(m2, r2))), l3 !== e2.tagname && (this.isCurrentNodeStopNode = this.isItStopNode());
            const b2 = a2;
            if (this.isCurrentNodeStopNode) {
              let e3 = "";
              if (f2) a2 = s3.closeIndex;
              else if (r2.unpairedTagsSet.has(l3)) a2 = s3.closeIndex;
              else {
                const i3 = this.readStopNodeData(t2, p2, d2 + 1);
                if (!i3) throw new Error(`Unexpected end of ${p2}`);
                a2 = i3.i, e3 = i3.tagContent;
              }
              const n3 = new C(l3);
              m2 && (n3[":@"] = m2), n3.add(r2.textNodeName, e3), this.matcher.pop(), this.isCurrentNodeStopNode = false, this.addChild(i2, n3, this.readonlyMatcher, b2), r2.captureMetaData && i2.addEndIndex(a2 + 1);
            } else {
              if (f2) {
                ({ tagName: l3, tagExp: c2 } = zt(r2.transformTagName, l3, c2, r2));
                const t3 = new C(l3);
                m2 && (t3[":@"] = m2), this.addChild(i2, t3, this.readonlyMatcher, b2), r2.captureMetaData && i2.addEndIndex(d2 + 1), this.matcher.pop(), this.isCurrentNodeStopNode = false;
              } else {
                if (r2.unpairedTagsSet.has(l3)) {
                  const t3 = new C(l3);
                  m2 && (t3[":@"] = m2), this.addChild(i2, t3, this.readonlyMatcher, b2), r2.captureMetaData && i2.addEndIndex(s3.closeIndex + 1), this.matcher.pop(), this.isCurrentNodeStopNode = false, a2 = s3.closeIndex;
                  continue;
                }
                {
                  const t3 = new C(l3);
                  if (this.tagsNodeStack.length > r2.maxNestedTags) throw new Error("Maximum nested tags exceeded");
                  this.tagsNodeStack.push(i2), m2 && (t3[":@"] = m2), this.addChild(i2, t3, this.readonlyMatcher, b2), i2 = t3;
                }
              }
              n2 = "", a2 = d2;
            }
          }
        } else n2 += t2[a2];
        return e2.child;
      };
      function Mt(t2, e2, i2, n2) {
        this.options.captureMetaData || (n2 = void 0);
        const r2 = this.options.jPath ? i2.toString() : i2, s2 = this.options.updateTag(e2.tagname, r2, e2[":@"]);
        false === s2 || ("string" == typeof s2 ? (e2.tagname = s2, t2.addChild(e2, n2)) : t2.addChild(e2, n2));
      }
      function Vt(t2, e2, i2) {
        const n2 = this.options.processEntities;
        if (!n2 || !n2.enabled) return t2;
        if (n2.allowedTags) {
          const r2 = this.options.jPath ? i2.toString() : i2;
          if (!(Array.isArray(n2.allowedTags) ? n2.allowedTags.includes(e2) : n2.allowedTags(e2, r2))) return t2;
        }
        if (n2.tagFilter) {
          const r2 = this.options.jPath ? i2.toString() : i2;
          if (!n2.tagFilter(e2, r2)) return t2;
        }
        return this.entityDecoder.decode(t2);
      }
      function qt(t2, e2, i2, n2) {
        return t2 && (void 0 === n2 && (n2 = 0 === e2.child.length), void 0 !== (t2 = this.parseTextData(t2, e2.tagname, i2, false, !!e2[":@"] && 0 !== Object.keys(e2[":@"]).length, n2)) && "" !== t2 && e2.add(this.options.textNodeName, t2), t2 = ""), t2;
      }
      function Ft() {
        return 0 !== this.stopNodeExpressionsSet.size && this.matcher.matchesAny(this.stopNodeExpressionsSet);
      }
      function Ut(t2, e2, i2, n2) {
        const r2 = t2.indexOf(e2, i2);
        if (-1 === r2) throw new Error(n2);
        return r2 + e2.length - 1;
      }
      function Bt(t2, e2, i2, n2) {
        const r2 = t2.indexOf(e2, i2);
        if (-1 === r2) throw new Error(n2);
        return r2;
      }
      function Gt(t2, e2, i2, n2 = ">") {
        const r2 = (function(t3, e3, i3 = ">") {
          let n3 = 0;
          const r3 = t3.length, s3 = i3.charCodeAt(0), o3 = i3.length > 1 ? i3.charCodeAt(1) : -1;
          let a3 = "", l3 = e3;
          for (let i4 = e3; i4 < r3; i4++) {
            const e4 = t3.charCodeAt(i4);
            if (n3) e4 === n3 && (n3 = 0);
            else if (34 === e4 || 39 === e4) n3 = e4;
            else if (e4 === s3) {
              if (-1 === o3) return a3 += t3.substring(l3, i4), { data: a3, index: i4 };
              if (t3.charCodeAt(i4 + 1) === o3) return a3 += t3.substring(l3, i4), { data: a3, index: i4 };
            } else 9 !== e4 || n3 || (a3 += t3.substring(l3, i4) + " ", l3 = i4 + 1);
          }
        })(t2, e2 + 1, n2);
        if (!r2) return;
        let s2 = r2.data;
        const o2 = r2.index, a2 = s2.search(/\s/);
        let l2 = s2, p2 = true;
        -1 !== a2 && (l2 = s2.substring(0, a2), s2 = s2.substring(a2 + 1).trimStart());
        const c2 = l2;
        if (i2) {
          const t3 = l2.indexOf(":");
          -1 !== t3 && (l2 = l2.substr(t3 + 1), p2 = l2 !== r2.data.substr(t3 + 1));
        }
        return { tagName: l2, tagExp: s2, closeIndex: o2, attrExpPresent: p2, rawTagName: c2 };
      }
      function Xt(t2, e2, i2) {
        const n2 = i2;
        let r2 = 1;
        const s2 = t2.length;
        for (; i2 < s2; i2++) if ("<" === t2[i2]) {
          const s3 = t2.charCodeAt(i2 + 1);
          if (47 === s3) {
            const s4 = Bt(t2, ">", i2, `${e2} is not closed`);
            if (t2.substring(i2 + 2, s4).trim() === e2 && (r2--, 0 === r2)) return { tagContent: t2.substring(n2, i2), i: s4 };
            i2 = s4;
          } else if (63 === s3) i2 = Ut(t2, "?>", i2 + 1, "StopNode is not closed.");
          else if (33 === s3 && 45 === t2.charCodeAt(i2 + 2) && 45 === t2.charCodeAt(i2 + 3)) i2 = Ut(t2, "-->", i2 + 3, "StopNode is not closed.");
          else if (33 === s3 && 91 === t2.charCodeAt(i2 + 2)) i2 = Ut(t2, "]]>", i2, "StopNode is not closed.") - 2;
          else {
            const n3 = Gt(t2, i2, false);
            n3 && ((n3 && n3.tagName) === e2 && "/" !== n3.tagExp[n3.tagExp.length - 1] && r2++, i2 = n3.closeIndex);
          }
        }
      }
      function Wt(t2, e2, i2) {
        if (e2 && "string" == typeof t2) {
          const e3 = t2.trim();
          return "true" === e3 || "false" !== e3 && Z(t2, i2);
        }
        return void 0 !== t2 ? t2 : "";
      }
      function zt(t2, e2, i2, n2) {
        if (t2) {
          const n3 = t2(e2);
          i2 === e2 && (i2 = n3), e2 = n3;
        }
        return { tagName: e2 = Yt(e2, n2), tagExp: i2 };
      }
      function Yt(t2, e2) {
        if (o.includes(t2)) throw new Error(`[SECURITY] Invalid name: "${t2}" is a reserved JavaScript keyword that could cause prototype pollution`);
        return s.includes(t2) ? e2.onDangerousProperty(t2) : t2;
      }
      const Ht = C.getMetaDataSymbol();
      function Qt(t2, e2) {
        if (!t2 || "object" != typeof t2) return {};
        if (!e2) return t2;
        const i2 = {};
        for (const n2 in t2) n2.startsWith(e2) ? i2[n2.substring(e2.length)] = t2[n2] : i2[n2] = t2[n2];
        return i2;
      }
      function Jt(t2, e2, i2, n2) {
        return Zt(t2, e2, i2, n2);
      }
      function Zt(t2, e2, i2, n2) {
        let r2;
        const s2 = {};
        for (let o2 = 0; o2 < t2.length; o2++) {
          const a2 = t2[o2], l2 = Kt(a2);
          if (void 0 !== l2 && l2 !== e2.textNodeName) {
            const t3 = Qt(a2[":@"] || {}, e2.attributeNamePrefix);
            i2.push(l2, t3);
          }
          if (l2 === e2.textNodeName) void 0 === r2 ? r2 = a2[l2] : r2 += "" + a2[l2];
          else {
            if (void 0 === l2) continue;
            if (a2[l2]) {
              let t3 = Zt(a2[l2], e2, i2, n2);
              const r3 = ee(t3, e2);
              if (0 === Object.keys(t3).length && e2.alwaysCreateTextNode && (t3[e2.textNodeName] = ""), a2[":@"] ? te(t3, a2[":@"], n2, e2) : 1 !== Object.keys(t3).length || void 0 === t3[e2.textNodeName] || e2.alwaysCreateTextNode ? 0 === Object.keys(t3).length && (e2.alwaysCreateTextNode ? t3[e2.textNodeName] = "" : t3 = "") : t3 = t3[e2.textNodeName], void 0 !== a2[Ht] && "object" == typeof t3 && null !== t3 && (t3[Ht] = a2[Ht]), void 0 !== s2[l2] && Object.prototype.hasOwnProperty.call(s2, l2)) Array.isArray(s2[l2]) || (s2[l2] = [s2[l2]]), s2[l2].push(t3);
              else {
                const i3 = e2.jPath ? n2.toString() : n2;
                e2.isArray(l2, i3, r3) ? s2[l2] = [t3] : s2[l2] = t3;
              }
              void 0 !== l2 && l2 !== e2.textNodeName && i2.pop();
            }
          }
        }
        return "string" == typeof r2 ? r2.length > 0 && (s2[e2.textNodeName] = r2) : void 0 !== r2 && (s2[e2.textNodeName] = r2), s2;
      }
      function Kt(t2) {
        const e2 = Object.keys(t2);
        for (let t3 = 0; t3 < e2.length; t3++) {
          const i2 = e2[t3];
          if (":@" !== i2) return i2;
        }
      }
      function te(t2, e2, i2, n2) {
        if (e2) {
          const r2 = Object.keys(e2), s2 = r2.length;
          for (let o2 = 0; o2 < s2; o2++) {
            const s3 = r2[o2], a2 = s3.startsWith(n2.attributeNamePrefix) ? s3.substring(n2.attributeNamePrefix.length) : s3, l2 = n2.jPath ? i2.toString() + "." + a2 : i2;
            n2.isArray(s3, l2, true, true) ? t2[s3] = [e2[s3]] : t2[s3] = e2[s3];
          }
        }
      }
      function ee(t2, e2) {
        const { textNodeName: i2 } = e2, n2 = Object.keys(t2).length;
        return 0 === n2 || !(1 !== n2 || !t2[i2] && "boolean" != typeof t2[i2] && 0 !== t2[i2]);
      }
      class ie {
        constructor(t2) {
          this.externalEntities = {}, this.options = T(t2);
        }
        parse(t2, e2) {
          if ("string" != typeof t2 && t2.toString) t2 = t2.toString();
          else if ("string" != typeof t2) throw new Error("XML data is accepted in String or Bytes[] form.");
          if (e2) {
            true === e2 && (e2 = {});
            const i3 = l(t2, e2);
            if (true !== i3) throw Error(`${i3.err.msg}:${i3.err.line}:${i3.err.col}`);
          }
          const i2 = new It(this.options, this.externalEntities), n2 = i2.parseXml(t2);
          return this.options.preserveOrder || void 0 === n2 ? n2 : Jt(n2, this.options, i2.matcher, i2.readonlyMatcher);
        }
        addEntity(t2, e2) {
          if (-1 !== e2.indexOf("&")) throw new Error("Entity value can't have '&'");
          if (-1 !== t2.indexOf("&") || -1 !== t2.indexOf(";")) throw new Error("An entity must be set without '&' and ';'. Eg. use '#xD' for '&#xD;'");
          if ("&" === e2) throw new Error("An entity with value '&' is not permitted");
          this.externalEntities[t2] = e2;
        }
        static getMetaDataSymbol() {
          return C.getMetaDataSymbol();
        }
      }
      function ne(t2) {
        return String(t2).replace(/--/g, "- -").replace(/--/g, "- -").replace(/-$/, "- ");
      }
      function re(t2) {
        return String(t2).replace(/\]\]>/g, "]]]]><![CDATA[>");
      }
      function se(t2) {
        return String(t2).replace(/"/g, "&quot;").replace(/'/g, "&apos;");
      }
      const oe = ":A-Za-z_\xC0-\xD6\xD8-\xF6\xF8-\u02FF\u0370-\u037D\u037F-\u0486\u0488-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD", ae = ":A-Za-z_\xC0-\u02FF\u0370-\u037D\u037F-\u0486\u0488-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\u{10000}-\u{EFFFF}", le = ae + "\\-\\.\\d\xB7\u0300-\u036F\u0487\u203F-\u2040", pe = (t2, e2, i2 = "") => {
        const n2 = `[${t2.replace(":", "")}][${e2.replace(":", "")}]*`;
        return { name: new RegExp(`^[${t2}][${e2}]*$`, i2), ncName: new RegExp(`^${n2}$`, i2), qName: new RegExp(`^${n2}(?::${n2})?$`, i2), nmToken: new RegExp(`^[${e2}]+$`, i2), nmTokens: new RegExp(`^[${e2}]+(?:\\s+[${e2}]+)*$`, i2) };
      }, ce = pe(oe, oe + "\\-\\.\\d\xB7\u0300-\u036F\u203F-\u2040"), he = pe(ae, le, "u"), de = (t2, { xmlVersion: e2 = "1.0" } = {}) => (/* @__PURE__ */ ((t3 = "1.0") => "1.1" === t3 ? he : ce)(e2)).qName.test(t2);
      function ue(t2, e2, i2, n2, r2) {
        return i2.sanitizeName ? de(t2, { xmlVersion: r2 }) ? t2 : i2.sanitizeName(t2, { isAttribute: e2, matcher: n2.readOnly() }) : t2;
      }
      function fe(t2, e2) {
        let i2 = "";
        e2.format && (i2 = "\n");
        const n2 = [];
        if (e2.stopNodes && Array.isArray(e2.stopNodes)) for (let t3 = 0; t3 < e2.stopNodes.length; t3++) {
          const i3 = e2.stopNodes[t3];
          "string" == typeof i3 ? n2.push(new nt(i3)) : i3 instanceof nt && n2.push(i3);
        }
        const r2 = (function(t3, e3) {
          if (!Array.isArray(t3) || 0 === t3.length) return "1.0";
          const i3 = t3[0];
          if ("?xml" === ye(i3)) {
            const t4 = i3[":@"];
            if (t4) {
              const i4 = e3.attributeNamePrefix + "version";
              if (t4[i4]) return t4[i4];
            }
          }
          return "1.0";
        })(t2, e2);
        return ge(t2, e2, i2, new it(), n2, r2);
      }
      function ge(t2, e2, i2, n2, r2, s2) {
        let o2 = "", a2 = false;
        if (e2.maxNestedTags && n2.getDepth() > e2.maxNestedTags) throw new Error("Maximum nested tags exceeded");
        if (!Array.isArray(t2)) {
          if (null != t2) {
            let i3 = t2.toString();
            return i3 = we(i3, e2), i3;
          }
          return "";
        }
        for (let l2 = 0; l2 < t2.length; l2++) {
          const p2 = t2[l2], c2 = ye(p2);
          if (void 0 === c2) continue;
          const h2 = c2 === e2.textNodeName || c2 === e2.cdataPropName || c2 === e2.commentPropName || "?" === c2[0] ? c2 : ue(c2, false, e2, n2, s2), d2 = me(p2[":@"], e2);
          n2.push(h2, d2);
          const u2 = Ee(n2, r2);
          if (h2 === e2.textNodeName) {
            let t3 = p2[c2];
            u2 || (t3 = e2.tagValueProcessor(h2, t3), t3 = we(t3, e2)), a2 && (o2 += i2), o2 += t3, a2 = false, n2.pop();
            continue;
          }
          if (h2 === e2.cdataPropName) {
            a2 && (o2 += i2), o2 += `<![CDATA[${re(p2[c2][0][e2.textNodeName])}]]>`, a2 = false, n2.pop();
            continue;
          }
          if (h2 === e2.commentPropName) {
            o2 += i2 + `<!--${ne(p2[c2][0][e2.textNodeName])}-->`, a2 = true, n2.pop();
            continue;
          }
          if ("?" === h2[0]) {
            o2 += ("?xml" === h2 ? "" : i2) + `<${h2}${Ne(p2[":@"], e2, u2, n2, s2)}?>`, a2 = true, n2.pop();
            continue;
          }
          let f2 = i2;
          "" !== f2 && (f2 += e2.indentBy);
          const g2 = i2 + `<${h2}${Ne(p2[":@"], e2, u2, n2, s2)}`;
          let m2;
          m2 = u2 ? xe(p2[c2], e2) : ge(p2[c2], e2, f2, n2, r2, s2), -1 !== e2.unpairedTags.indexOf(h2) ? e2.suppressUnpairedNode ? o2 += g2 + ">" : o2 += g2 + "/>" : m2 && 0 !== m2.length || !e2.suppressEmptyNode ? m2 && m2.endsWith(">") ? o2 += g2 + `>${m2}${i2}</${h2}>` : (o2 += g2 + ">", m2 && "" !== i2 && (m2.includes("/>") || m2.includes("</")) ? o2 += i2 + e2.indentBy + m2 + i2 : o2 += m2, o2 += `</${h2}>`) : o2 += g2 + "/>", a2 = true, n2.pop();
        }
        return o2;
      }
      function me(t2, e2) {
        if (!t2 || e2.ignoreAttributes) return null;
        const i2 = {};
        let n2 = false;
        for (let r2 in t2) Object.prototype.hasOwnProperty.call(t2, r2) && (i2[r2.startsWith(e2.attributeNamePrefix) ? r2.substr(e2.attributeNamePrefix.length) : r2] = se(t2[r2]), n2 = true);
        return n2 ? i2 : null;
      }
      function xe(t2, e2) {
        if (!Array.isArray(t2)) return null != t2 ? t2.toString() : "";
        let i2 = "";
        for (let n2 = 0; n2 < t2.length; n2++) {
          const r2 = t2[n2], s2 = ye(r2);
          if (s2 === e2.textNodeName) i2 += r2[s2];
          else if (s2 === e2.cdataPropName) i2 += r2[s2][0][e2.textNodeName];
          else if (s2 === e2.commentPropName) i2 += r2[s2][0][e2.textNodeName];
          else {
            if (s2 && "?" === s2[0]) continue;
            if (s2) {
              const t3 = be(r2[":@"], e2), n3 = xe(r2[s2], e2);
              n3 && 0 !== n3.length ? i2 += `<${s2}${t3}>${n3}</${s2}>` : i2 += `<${s2}${t3}/>`;
            }
          }
        }
        return i2;
      }
      function be(t2, e2) {
        let i2 = "";
        if (t2 && !e2.ignoreAttributes) for (let n2 in t2) {
          if (!Object.prototype.hasOwnProperty.call(t2, n2)) continue;
          let r2 = t2[n2];
          true === r2 && e2.suppressBooleanAttributes ? i2 += ` ${n2.substr(e2.attributeNamePrefix.length)}` : i2 += ` ${n2.substr(e2.attributeNamePrefix.length)}="${se(r2)}"`;
        }
        return i2;
      }
      function ye(t2) {
        const e2 = Object.keys(t2);
        for (let i2 = 0; i2 < e2.length; i2++) {
          const n2 = e2[i2];
          if (Object.prototype.hasOwnProperty.call(t2, n2) && ":@" !== n2) return n2;
        }
      }
      function Ne(t2, e2, i2, n2, r2) {
        let s2 = "";
        if (t2 && !e2.ignoreAttributes) for (let o2 in t2) {
          if (!Object.prototype.hasOwnProperty.call(t2, o2)) continue;
          const a2 = o2.substr(e2.attributeNamePrefix.length), l2 = i2 ? a2 : ue(a2, true, e2, n2, r2);
          let p2;
          i2 ? p2 = t2[o2] : (p2 = e2.attributeValueProcessor(o2, t2[o2]), p2 = we(p2, e2)), true === p2 && e2.suppressBooleanAttributes ? s2 += ` ${l2}` : s2 += ` ${l2}="${se(p2)}"`;
        }
        return s2;
      }
      function Ee(t2, e2) {
        if (!e2 || 0 === e2.length) return false;
        for (let i2 = 0; i2 < e2.length; i2++) if (t2.matches(e2[i2])) return true;
        return false;
      }
      function we(t2, e2) {
        if (t2 && t2.length > 0 && e2.processEntities) for (let i2 = 0; i2 < e2.entities.length; i2++) {
          const n2 = e2.entities[i2];
          t2 = t2.replace(n2.regex, n2.val);
        }
        return t2;
      }
      const ve = { attributeNamePrefix: "@_", attributesGroupName: false, textNodeName: "#text", ignoreAttributes: true, cdataPropName: false, format: false, indentBy: "  ", suppressEmptyNode: false, suppressUnpairedNode: true, suppressBooleanAttributes: true, tagValueProcessor: function(t2, e2) {
        return e2;
      }, attributeValueProcessor: function(t2, e2) {
        return e2;
      }, preserveOrder: false, commentPropName: false, unpairedTags: [], entities: [{ regex: new RegExp("&", "g"), val: "&amp;" }, { regex: new RegExp(">", "g"), val: "&gt;" }, { regex: new RegExp("<", "g"), val: "&lt;" }, { regex: new RegExp("'", "g"), val: "&apos;" }, { regex: new RegExp('"', "g"), val: "&quot;" }], processEntities: true, stopNodes: [], oneListGroup: false, maxNestedTags: 100, jPath: true, sanitizeName: false };
      function Se(t2) {
        if (this.options = Object.assign({}, ve, t2), this.options.stopNodes && Array.isArray(this.options.stopNodes) && (this.options.stopNodes = this.options.stopNodes.map((t3) => "string" == typeof t3 && t3.startsWith("*.") ? ".." + t3.substring(2) : t3)), this.stopNodeExpressions = [], this.options.stopNodes && Array.isArray(this.options.stopNodes)) for (let t3 = 0; t3 < this.options.stopNodes.length; t3++) {
          const e3 = this.options.stopNodes[t3];
          "string" == typeof e3 ? this.stopNodeExpressions.push(new nt(e3)) : e3 instanceof nt && this.stopNodeExpressions.push(e3);
        }
        var e2;
        true === this.options.ignoreAttributes || this.options.attributesGroupName ? this.isAttribute = function() {
          return false;
        } : (this.ignoreAttributesFn = "function" == typeof (e2 = this.options.ignoreAttributes) ? e2 : Array.isArray(e2) ? (t3) => {
          for (const i2 of e2) {
            if ("string" == typeof i2 && t3 === i2) return true;
            if (i2 instanceof RegExp && i2.test(t3)) return true;
          }
        } : () => false, this.attrPrefixLen = this.options.attributeNamePrefix.length, this.isAttribute = Ce), this.processTextOrObjNode = Te, this.options.format ? (this.indentate = _e, this.tagEndChar = ">\n", this.newLine = "\n") : (this.indentate = function() {
          return "";
        }, this.tagEndChar = ">", this.newLine = "");
      }
      function Ae(t2, e2, i2, n2, r2) {
        return i2.sanitizeName ? de(t2, { xmlVersion: r2 }) ? t2 : i2.sanitizeName(t2, { isAttribute: e2, matcher: n2.readOnly() }) : t2;
      }
      function Te(t2, e2, i2, n2, r2) {
        const s2 = this.extractAttributes(t2);
        if (n2.push(e2, s2), this.checkStopNode(n2)) {
          const r3 = this.buildRawContent(t2), s3 = this.buildAttributesForStopNode(t2);
          return n2.pop(), this.buildObjectNode(r3, e2, s3, i2);
        }
        const o2 = this.j2x(t2, i2 + 1, n2, r2);
        return n2.pop(), "?" === e2[0] ? this.buildTextValNode("", e2, o2.attrStr, i2, n2) : void 0 !== t2[this.options.textNodeName] && 1 === Object.keys(t2).length ? this.buildTextValNode(t2[this.options.textNodeName], e2, o2.attrStr, i2, n2) : this.buildObjectNode(o2.val, e2, o2.attrStr, i2);
      }
      function _e(t2) {
        return this.options.indentBy.repeat(t2);
      }
      function Ce(t2) {
        return !(!t2.startsWith(this.options.attributeNamePrefix) || t2 === this.options.textNodeName) && t2.substr(this.attrPrefixLen);
      }
      Se.prototype.build = function(t2) {
        if (this.options.preserveOrder) return fe(t2, this.options);
        {
          Array.isArray(t2) && this.options.arrayNodeName && this.options.arrayNodeName.length > 1 && (t2 = { [this.options.arrayNodeName]: t2 });
          const e2 = new it(), i2 = (function(t3, e3) {
            const i3 = t3["?xml"];
            if (i3 && "object" == typeof i3) {
              if (e3.attributesGroupName && i3[e3.attributesGroupName]) {
                const t5 = i3[e3.attributesGroupName][e3.attributeNamePrefix + "version"];
                if (t5) return t5;
              }
              const t4 = i3[e3.attributeNamePrefix + "version"];
              if (t4) return t4;
            }
            return "1.0";
          })(t2, this.options);
          return this.j2x(t2, 0, e2, i2).val;
        }
      }, Se.prototype.j2x = function(t2, e2, i2, n2) {
        let r2 = "", s2 = "";
        if (this.options.maxNestedTags && i2.getDepth() >= this.options.maxNestedTags) throw new Error("Maximum nested tags exceeded");
        const o2 = this.options.jPath ? i2.toString() : i2, a2 = this.checkStopNode(i2);
        for (let l2 in t2) {
          if (!Object.prototype.hasOwnProperty.call(t2, l2)) continue;
          const p2 = l2 === this.options.textNodeName || l2 === this.options.cdataPropName || l2 === this.options.commentPropName || this.options.attributesGroupName && l2 === this.options.attributesGroupName || this.isAttribute(l2) || "?" === l2[0] ? l2 : Ae(l2, false, this.options, i2, n2);
          if (void 0 === t2[l2]) this.isAttribute(l2) && (s2 += "");
          else if (null === t2[l2]) this.isAttribute(l2) || p2 === this.options.cdataPropName || p2 === this.options.commentPropName ? s2 += "" : "?" === p2[0] ? s2 += this.indentate(e2) + "<" + p2 + "?" + this.tagEndChar : s2 += this.indentate(e2) + "<" + p2 + "/" + this.tagEndChar;
          else if (t2[l2] instanceof Date) s2 += this.buildTextValNode(t2[l2], p2, "", e2, i2);
          else if ("object" != typeof t2[l2]) {
            const c2 = this.isAttribute(l2);
            if (c2 && !this.ignoreAttributesFn(c2, o2)) {
              const e3 = Ae(c2, true, this.options, i2, n2);
              r2 += this.buildAttrPairStr(e3, "" + t2[l2], a2);
            } else if (!c2) if (l2 === this.options.textNodeName) {
              let e3 = this.options.tagValueProcessor(l2, "" + t2[l2]);
              s2 += this.replaceEntitiesValue(e3);
            } else {
              i2.push(p2);
              const n3 = this.checkStopNode(i2);
              if (i2.pop(), n3) {
                const i3 = "" + t2[l2];
                s2 += "" === i3 ? this.indentate(e2) + "<" + p2 + this.closeTag(p2) + this.tagEndChar : this.indentate(e2) + "<" + p2 + ">" + i3 + "</" + p2 + this.tagEndChar;
              } else s2 += this.buildTextValNode(t2[l2], p2, "", e2, i2);
            }
          } else if (Array.isArray(t2[l2])) {
            const r3 = t2[l2].length;
            let o3 = "", a3 = "";
            for (let c2 = 0; c2 < r3; c2++) {
              const r4 = t2[l2][c2];
              if (void 0 === r4) ;
              else if (null === r4) "?" === p2[0] ? s2 += this.indentate(e2) + "<" + p2 + "?" + this.tagEndChar : s2 += this.indentate(e2) + "<" + p2 + "/" + this.tagEndChar;
              else if ("object" == typeof r4) if (this.options.oneListGroup) {
                i2.push(p2);
                const t3 = this.j2x(r4, e2 + 1, i2, n2);
                i2.pop(), o3 += t3.val, this.options.attributesGroupName && r4.hasOwnProperty(this.options.attributesGroupName) && (a3 += t3.attrStr);
              } else o3 += this.processTextOrObjNode(r4, p2, e2, i2, n2);
              else if (this.options.oneListGroup) {
                let t3 = this.options.tagValueProcessor(p2, r4);
                t3 = this.replaceEntitiesValue(t3), o3 += t3;
              } else {
                i2.push(p2);
                const t3 = this.checkStopNode(i2);
                if (i2.pop(), t3) {
                  const t4 = "" + r4;
                  o3 += "" === t4 ? this.indentate(e2) + "<" + p2 + this.closeTag(p2) + this.tagEndChar : this.indentate(e2) + "<" + p2 + ">" + t4 + "</" + p2 + this.tagEndChar;
                } else o3 += this.buildTextValNode(r4, p2, "", e2, i2);
              }
            }
            this.options.oneListGroup && (o3 = this.buildObjectNode(o3, p2, a3, e2)), s2 += o3;
          } else if (this.options.attributesGroupName && l2 === this.options.attributesGroupName) {
            const e3 = Object.keys(t2[l2]), s3 = e3.length;
            for (let o3 = 0; o3 < s3; o3++) {
              const s4 = Ae(e3[o3], true, this.options, i2, n2);
              r2 += this.buildAttrPairStr(s4, "" + t2[l2][e3[o3]], a2);
            }
          } else s2 += this.processTextOrObjNode(t2[l2], p2, e2, i2, n2);
        }
        return { attrStr: r2, val: s2 };
      }, Se.prototype.buildAttrPairStr = function(t2, e2, i2) {
        return i2 || (e2 = this.options.attributeValueProcessor(t2, "" + e2), e2 = this.replaceEntitiesValue(e2)), this.options.suppressBooleanAttributes && "true" === e2 ? " " + t2 : " " + t2 + '="' + se(e2) + '"';
      }, Se.prototype.extractAttributes = function(t2) {
        if (!t2 || "object" != typeof t2) return null;
        const e2 = {};
        let i2 = false;
        if (this.options.attributesGroupName && t2[this.options.attributesGroupName]) {
          const n2 = t2[this.options.attributesGroupName];
          for (let t3 in n2) Object.prototype.hasOwnProperty.call(n2, t3) && (e2[t3.startsWith(this.options.attributeNamePrefix) ? t3.substring(this.options.attributeNamePrefix.length) : t3] = se(n2[t3]), i2 = true);
        } else for (let n2 in t2) {
          if (!Object.prototype.hasOwnProperty.call(t2, n2)) continue;
          const r2 = this.isAttribute(n2);
          r2 && (e2[r2] = se(t2[n2]), i2 = true);
        }
        return i2 ? e2 : null;
      }, Se.prototype.buildRawContent = function(t2) {
        if ("string" == typeof t2) return t2;
        if ("object" != typeof t2 || null === t2) return String(t2);
        if (void 0 !== t2[this.options.textNodeName]) return t2[this.options.textNodeName];
        let e2 = "";
        for (let i2 in t2) {
          if (!Object.prototype.hasOwnProperty.call(t2, i2)) continue;
          if (this.isAttribute(i2)) continue;
          if (this.options.attributesGroupName && i2 === this.options.attributesGroupName) continue;
          const n2 = t2[i2];
          if (i2 === this.options.textNodeName) e2 += n2;
          else if (Array.isArray(n2)) {
            for (let t3 of n2) if ("string" == typeof t3 || "number" == typeof t3) e2 += `<${i2}>${t3}</${i2}>`;
            else if ("object" == typeof t3 && null !== t3) {
              const n3 = this.buildRawContent(t3), r2 = this.buildAttributesForStopNode(t3);
              e2 += "" === n3 ? `<${i2}${r2}/>` : `<${i2}${r2}>${n3}</${i2}>`;
            }
          } else if ("object" == typeof n2 && null !== n2) {
            const t3 = this.buildRawContent(n2), r2 = this.buildAttributesForStopNode(n2);
            e2 += "" === t3 ? `<${i2}${r2}/>` : `<${i2}${r2}>${t3}</${i2}>`;
          } else e2 += `<${i2}>${n2}</${i2}>`;
        }
        return e2;
      }, Se.prototype.buildAttributesForStopNode = function(t2) {
        if (!t2 || "object" != typeof t2) return "";
        let e2 = "";
        if (this.options.attributesGroupName && t2[this.options.attributesGroupName]) {
          const i2 = t2[this.options.attributesGroupName];
          for (let t3 in i2) {
            if (!Object.prototype.hasOwnProperty.call(i2, t3)) continue;
            const n2 = t3.startsWith(this.options.attributeNamePrefix) ? t3.substring(this.options.attributeNamePrefix.length) : t3, r2 = i2[t3];
            true === r2 && this.options.suppressBooleanAttributes ? e2 += " " + n2 : e2 += " " + n2 + '="' + r2 + '"';
          }
        } else for (let i2 in t2) {
          if (!Object.prototype.hasOwnProperty.call(t2, i2)) continue;
          const n2 = this.isAttribute(i2);
          if (n2) {
            const r2 = t2[i2];
            true === r2 && this.options.suppressBooleanAttributes ? e2 += " " + n2 : e2 += " " + n2 + '="' + r2 + '"';
          }
        }
        return e2;
      }, Se.prototype.buildObjectNode = function(t2, e2, i2, n2) {
        if ("" === t2) return "?" === e2[0] ? this.indentate(n2) + "<" + e2 + i2 + "?" + this.tagEndChar : this.indentate(n2) + "<" + e2 + i2 + this.closeTag(e2) + this.tagEndChar;
        if ("?" === e2[0]) return this.indentate(n2) + "<" + e2 + i2 + "?" + this.tagEndChar;
        {
          let r2 = "</" + e2 + this.tagEndChar, s2 = "";
          return "?" === e2[0] && (s2 = "?", r2 = ""), !i2 && "" !== i2 || -1 !== t2.indexOf("<") ? false !== this.options.commentPropName && e2 === this.options.commentPropName && 0 === s2.length ? this.indentate(n2) + `<!--${t2}-->` + this.newLine : this.indentate(n2) + "<" + e2 + i2 + s2 + this.tagEndChar + t2 + this.indentate(n2) + r2 : this.indentate(n2) + "<" + e2 + i2 + s2 + ">" + t2 + r2;
        }
      }, Se.prototype.closeTag = function(t2) {
        let e2 = "";
        return -1 !== this.options.unpairedTags.indexOf(t2) ? this.options.suppressUnpairedNode || (e2 = "/") : e2 = this.options.suppressEmptyNode ? "/" : `></${t2}`, e2;
      }, Se.prototype.checkStopNode = function(t2) {
        if (!this.stopNodeExpressions || 0 === this.stopNodeExpressions.length) return false;
        for (let e2 = 0; e2 < this.stopNodeExpressions.length; e2++) if (t2.matches(this.stopNodeExpressions[e2])) return true;
        return false;
      }, Se.prototype.buildTextValNode = function(t2, e2, i2, n2, r2) {
        if (false !== this.options.cdataPropName && e2 === this.options.cdataPropName) {
          const e3 = re(t2);
          return this.indentate(n2) + `<![CDATA[${e3}]]>` + this.newLine;
        }
        if (false !== this.options.commentPropName && e2 === this.options.commentPropName) {
          const e3 = ne(t2);
          return this.indentate(n2) + `<!--${e3}-->` + this.newLine;
        }
        if ("?" === e2[0]) return this.indentate(n2) + "<" + e2 + i2 + "?" + this.tagEndChar;
        {
          let r3 = this.options.tagValueProcessor(e2, t2);
          return r3 = this.replaceEntitiesValue(r3), "" === r3 ? this.indentate(n2) + "<" + e2 + i2 + this.closeTag(e2) + this.tagEndChar : this.indentate(n2) + "<" + e2 + i2 + ">" + r3 + "</" + e2 + this.tagEndChar;
        }
      }, Se.prototype.replaceEntitiesValue = function(t2) {
        if (t2 && t2.length > 0 && this.options.processEntities) for (let e2 = 0; e2 < this.options.entities.length; e2++) {
          const i2 = this.options.entities[e2];
          t2 = t2.replace(i2.regex, i2.val);
        }
        return t2;
      };
      const $e = Se, Pe = { validate: l };
      module.exports = e;
    })();
  }
});

// src/cli.mjs
import { mkdir, readFile as readFile2 } from "node:fs/promises";
import { dirname, join as join2, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// src/audit.mjs
var import_fast_xml_parser = __toESM(require_fxp(), 1);
import { randomUUID } from "node:crypto";

// src/http.mjs
import http from "node:http";
import https from "node:https";
import { lookup } from "node:dns/promises";
import { BlockList, isIP } from "node:net";
import { performance } from "node:perf_hooks";
import { brotliDecompressSync, gunzipSync, inflateSync } from "node:zlib";

// src/security.mjs
var REFERRER_VALUES = /* @__PURE__ */ new Set(["no-referrer", "no-referrer-when-downgrade", "origin", "origin-when-cross-origin", "same-origin", "strict-origin", "strict-origin-when-cross-origin", "unsafe-url"]);
function cookieMetadata(lines = []) {
  return [lines].flat().map((line) => {
    const [pair, ...parts] = String(line).split(";");
    const equals = pair.indexOf("=");
    const candidate = equals > 0 ? pair.slice(0, equals).trim() : "";
    const name = /^[!#$%&'*+.^_`|~\da-z-]+$/iu.test(candidate) ? candidate : "[\u65E0\u6548\u540D\u79F0]";
    const attributes = /* @__PURE__ */ new Map();
    const duplicates = [];
    for (const part of parts) {
      const separator = part.indexOf("=");
      const key = (separator < 0 ? part : part.slice(0, separator)).trim().toLowerCase();
      if (attributes.has(key)) {
        duplicates.push(key);
      }
      attributes.set(key, separator < 0 ? "" : part.slice(separator + 1).trim());
    }
    return {
      name,
      secure: attributes.has("secure"),
      httpOnly: attributes.has("httponly"),
      sameSite: attributes.get("samesite")?.toLowerCase() ?? null,
      domain: attributes.get("domain") ?? null,
      path: attributes.get("path") ?? null,
      partitioned: attributes.has("partitioned"),
      duplicates,
      valueRedacted: true
    };
  });
}
function policies(raw) {
  return String(raw ?? "").split(",").filter((value) => value.trim()).map((value) => {
    const directives = [];
    const duplicates = [];
    const seen = /* @__PURE__ */ new Set();
    for (const segment of value.split(";")) {
      const tokens = segment.trim().split(/\s+/u);
      const name = tokens.shift()?.toLowerCase();
      if (!name) {
        continue;
      }
      if (seen.has(name)) {
        duplicates.push(name);
      }
      seen.add(name);
      directives.push({ name, values: tokens });
    }
    return { directives, duplicates };
  });
}
function headerSecurity(page) {
  const headers = page.headers;
  const secure = new URL(page.finalUrl).protocol === "https:";
  const hstsRaw = headers["strict-transport-security"] ?? null;
  const hstsParts = String(hstsRaw ?? "").split(";").map((value) => value.trim());
  const maxAge = hstsParts.filter((value) => /^max-age\s*=/iu.test(value));
  const maxAgeMatch = maxAge.length === 1 ? /^max-age\s*=\s*(?:"(\d+)"|(\d+))$/iu.exec(maxAge[0]) : null;
  const maxAgeValue = maxAgeMatch ? maxAgeMatch[1] ?? maxAgeMatch[2] : null;
  const hsts = {
    raw: hstsRaw,
    secureResponse: secure,
    maxAge: maxAgeValue !== null && maxAgeValue !== void 0 && Number.isSafeInteger(Number(maxAgeValue)) ? Number(maxAgeValue) : null,
    includeSubDomains: hstsParts.some((value) => /^includesubdomains$/iu.test(value)),
    preloadDeclared: hstsParts.some((value) => /^preload$/iu.test(value)),
    note: "preload \u4EC5\u4E3A\u58F0\u660E\uFF0C\u4E0D\u4EE3\u8868\u5DF2\u52A0\u5165\u6D4F\u89C8\u5668\u5217\u8868\uFF1BHTTP \u4E0A\u7684 HSTS \u4E0D\u751F\u6548\uFF0C\u5B50\u57DF\u662F\u5426\u9002\u5408\u8986\u76D6\u9700\u786E\u8BA4"
  };
  const enforced = policies(headers["content-security-policy"]);
  const reportOnly = policies(headers["content-security-policy-report-only"]);
  const frameAncestors = enforced.map((policy) => policy.directives.find((directive) => directive.name === "frame-ancestors")).filter(Boolean);
  const xFrameOptions = String(headers["x-frame-options"] ?? "").trim();
  const xFrameValid = /^(deny|sameorigin)$/iu.test(xFrameOptions);
  const csp = {
    enforced,
    reportOnly,
    riskyTokens: enforced.flatMap((policy) => policy.directives.filter((directive) => ["script-src", "default-src"].includes(directive.name)).flatMap((directive) => directive.values.filter((value) => ["*", "'unsafe-inline'", "'unsafe-eval'"].includes(value)).map((token) => ({ directive: directive.name, token })))),
    note: "\u4EC5\u8BB0\u5F55\u7B56\u7565\u53CA\u5BBD\u6CDB\u6765\u6E90\u7EBF\u7D22\uFF0C\u4E0D\u5C55\u5F00\u5B8C\u6574 CSP \u7B97\u6CD5\u3001\u4E0D\u52A0\u8F7D\u8D44\u6E90\u3001\u4E0D\u5224\u5B9A\u5B9E\u9645\u62E6\u622A\u6216\u6F0F\u6D1E\uFF1Bnonce/hash \u7B49\u7EC4\u5408\u53EF\u80FD\u6539\u53D8\u6548\u679C"
  };
  const referrerTokens = String(headers["referrer-policy"] ?? "").split(",").map((value) => value.trim().toLowerCase()).filter(Boolean);
  return {
    ruleVersion: "security-headers-1",
    hsts,
    csp,
    frame: {
      xFrameOptions: xFrameOptions || null,
      xFrameValid,
      frameAncestors,
      reportOnlyAncestors: reportOnly.flatMap((policy) => policy.directives.filter((directive) => directive.name === "frame-ancestors")),
      note: "\u6709\u6548\u4E14\u53D7\u652F\u6301\u7684\u5F3A\u5236 frame-ancestors \u4F18\u5148\u4E8E X-Frame-Options\uFF1Breport-only \u4E0D\u6784\u6210\u5B9E\u9645\u9632\u62A4\uFF1B\u4E0D\u9A8C\u8BC1\u6D4F\u89C8\u5668\u884C\u4E3A\u53CA\u5B8C\u6574\u6765\u6E90\u8BED\u6CD5"
    },
    mime: { raw: headers["x-content-type-options"] ?? null, recognized: String(headers["x-content-type-options"] ?? "").trim().toLowerCase() === "nosniff" },
    referrer: { raw: headers["referrer-policy"] ?? null, tokens: referrerTokens, effectiveRecognized: referrerTokens.filter((value) => REFERRER_VALUES.has(value)).at(-1) ?? null, unknown: referrerTokens.filter((value) => !REFERRER_VALUES.has(value)) }
  };
}
function upgradeCheck(primary, probe) {
  const response = probe ?? primary;
  const chain = response.redirects ?? [];
  let downgrade = false;
  for (let index = 1; index < chain.length; index += 1) {
    if (chain[index - 1].url.startsWith("https:") && chain[index].url.startsWith("http:")) {
      downgrade = true;
    }
  }
  const completed = !response.error && response.status >= 200 && response.status < 300;
  const upgraded = completed && response.finalUrl.startsWith("https:") && chain.length > 1;
  return {
    id: "A07",
    title: "HTTP \u9996\u9875\u52A0\u5BC6\u8DF3\u8F6C",
    pageUrl: primary.finalUrl,
    status: !completed || response.skipped ? "unverified" : upgraded && !downgrade ? "pass" : "advice",
    evidence: {
      ruleVersion: "http-upgrade-1",
      requestedUrl: response.requestedUrl,
      finalUrl: response.finalUrl,
      redirects: chain,
      status: response.status,
      error: response.error ?? null,
      skipped: response.skipped ?? null,
      upgraded,
      downgrade,
      scope: "\u4EC5 HTTP \u9996\u9875\u5165\u53E3\u53CA\u5176\u6B63\u5E38\u8DF3\u8F6C\uFF1B\u4E0D\u9A8C\u8BC1\u4EFB\u610F\u8DEF\u5F84\u53C2\u6570\u4FDD\u7559\u3001\u7F13\u5B58 HSTS\u3001\u6D4F\u89C8\u5668\u884C\u4E3A\u6216\u7528\u6237\u8EAB\u4EFD"
    },
    recommendation: "\u6839\u636E\u5B9E\u9645\u8DF3\u8F6C\u94FE\u8BF4\u660E\u662F\u5426\u5347\u7EA7\u3001\u662F\u5426\u7ECF\u8FC7\u660E\u6587\u56DE\u9000\uFF0C\u672A\u5B8C\u6210\u8BF7\u6C42\u65F6\u4FDD\u7559\u672A\u9A8C\u8BC1\u3002"
  };
}
function securityChecks(page) {
  if (page.error || !page.status) {
    return ["A11-DETAIL", "A12-DETAIL", "A13", "A14-DETAIL", "A15", "A10"].map((id) => ({ id, title: "\u9996\u9875\u5B89\u5168\u914D\u7F6E", status: "unverified", pageUrl: page.finalUrl, evidence: { error: page.error }, recommendation: "" }));
  }
  const headerEvidence = headerSecurity(page);
  const cookies = page.cookies ?? [];
  const cookieIssues = cookies.flatMap((cookie) => {
    const problems = [];
    if (cookie.sameSite === "none" && !cookie.secure) {
      problems.push("SameSite=None \u672A\u58F0\u660E Secure");
    }
    if (cookie.sameSite && !["strict", "lax", "none"].includes(cookie.sameSite)) {
      problems.push("SameSite \u503C\u672A\u8BC6\u522B");
    }
    if (cookie.partitioned && !cookie.secure) {
      problems.push("Partitioned \u672A\u58F0\u660E Secure");
    }
    if (cookie.name.startsWith("__Secure-") && !cookie.secure) {
      problems.push("__Secure- \u524D\u7F00\u7F3A\u5C11 Secure");
    }
    if (cookie.name.startsWith("__Host-") && (!cookie.secure || cookie.domain !== null || cookie.path !== "/")) {
      problems.push("__Host- \u524D\u7F00\u4E0D\u6EE1\u8DB3 Secure\u3001Path=/\u3001\u65E0 Domain \u7684\u58F0\u660E\u6761\u4EF6");
    }
    return problems.map((reason) => ({ name: cookie.name, reason }));
  });
  const forms = page.parsed?.securityForms ?? [];
  const hsts = headerEvidence.hsts;
  return [
    { id: "A11-DETAIL", title: "HSTS \u914D\u7F6E\u503C", status: hsts.raw && hsts.maxAge !== null && hsts.maxAge > 0 && hsts.secureResponse ? "pass" : "advice", evidence: headerEvidence },
    { id: "A12-DETAIL", title: "CSP \u5F3A\u5236\u4E0E\u62A5\u544A\u7B56\u7565", status: "advice", evidence: headerEvidence },
    { id: "A13", title: "\u9875\u9762\u5D4C\u5165\u9632\u62A4\u58F0\u660E", status: "advice", evidence: headerEvidence },
    { id: "A14-DETAIL", title: "MIME \u4E0E\u6765\u6E90\u7B56\u7565\u914D\u7F6E\u503C", status: "advice", evidence: headerEvidence },
    { id: "A15", title: "\u516C\u5F00\u54CD\u5E94 Cookie \u5C5E\u6027", status: cookies.length ? "advice" : "unverified", evidence: { ruleVersion: "cookie-attributes-1", cookies, cookieIssues, scope: "\u4EC5\u672C\u6B21\u6700\u7EC8\u54CD\u5E94\u7684 Cookie \u540D\u79F0\u53CA\u5C5E\u6027\uFF0C\u503C\u5DF2\u79FB\u9664\uFF1B\u65E0 Cookie \u4E0D\u4EE3\u8868\u6CA1\u6709\u4F1A\u8BDD\uFF1B\u7528\u9014\u3001JS Cookie\u3001\u63A5\u53D7\u4E0E\u53D1\u9001\u884C\u4E3A\u672A\u9A8C\u8BC1\uFF0C\u7F3A\u5C11 HttpOnly \u4E0D\u81EA\u52A8\u5224\u6F0F\u6D1E" } },
    { id: "A10", title: "\u9996\u9875\u8868\u5355\u4F20\u8F93\u58F0\u660E", status: page.parsed ? forms.length ? "advice" : "pass" : "unverified", evidence: { ruleVersion: "form-transport-1", forms, truncated: page.parsed?.securityFormsTruncated ?? false, scope: "\u4EC5 form\u3001\u663E\u5F0F form \u5173\u8054\u63A7\u4EF6\u53CA\u63D0\u4EA4\u6309\u94AE\u7684\u9759\u6001\u58F0\u660E\uFF1B\u4E0D\u63D0\u4EA4\u3001\u4E0D\u6267\u884C JS\uFF0C\u4E0D\u8BC1\u660E\u5B9E\u9645\u4F20\u8F93\u3001\u9001\u8FBE\u6216\u65E0\u9690\u85CF\u8868\u5355\uFF1Bdisabled\u3001\u6309\u94AE\u7C7B\u578B\u548C CSP \u53EF\u80FD\u6539\u53D8\u884C\u4E3A" } }
  ].map((check) => ({ ...check, pageUrl: page.finalUrl, recommendation: "\u7ED3\u5408\u914D\u7F6E\u539F\u503C\u3001\u7F51\u7AD9\u7528\u9014\u548C\u5DF2\u9A8C\u8BC1\u8303\u56F4\u5206\u6790\uFF0C\u533A\u5206\u660E\u786E\u5F02\u5E38\u3001\u6761\u4EF6\u5EFA\u8BAE\u53CA\u672A\u77E5\u90E8\u5206\uFF1B\u5408\u7406\u73B0\u72B6\u65E0\u9700\u5F3A\u884C\u4FEE\u6539\u3002" }));
}

// src/http.mjs
var blockedIpv4 = new BlockList();
var blockedIpv6 = new BlockList();
for (const [address, prefix] of [
  ["0.0.0.0", 8],
  ["10.0.0.0", 8],
  ["100.64.0.0", 10],
  ["127.0.0.0", 8],
  ["169.254.0.0", 16],
  ["172.16.0.0", 12],
  ["192.0.0.0", 24],
  ["192.0.2.0", 24],
  ["192.168.0.0", 16],
  ["192.88.99.0", 24],
  ["198.18.0.0", 15],
  ["198.51.100.0", 24],
  ["203.0.113.0", 24],
  ["224.0.0.0", 4],
  ["240.0.0.0", 4]
]) blockedIpv4.addSubnet(address, prefix, "ipv4");
for (const [address, prefix] of [
  ["::", 96],
  ["::ffff:0:0", 96],
  ["64:ff9b::", 96],
  ["64:ff9b:1::", 48],
  ["100::", 64],
  ["2001::", 23],
  ["2001:db8::", 32],
  ["2002::", 16],
  ["fc00::", 7],
  ["fe80::", 10],
  ["ff00::", 8]
]) blockedIpv6.addSubnet(address, prefix, "ipv6");
function normalizeUrl(input, base) {
  const value = base || /^[a-z][a-z\d+.-]*:/i.test(input) ? input : `https://${input}`;
  const url = new URL(value, base);
  if (!["http:", "https:"].includes(url.protocol)) throw new Error("\u4EC5\u652F\u6301 HTTP \u548C HTTPS \u7F51\u5740");
  if (url.username || url.password) throw new Error("\u7F51\u5740\u4E0D\u80FD\u5305\u542B\u767B\u5F55\u51ED\u636E");
  url.hash = "";
  return url.href;
}
function isPublicAddress(address) {
  const family = isIP(address);
  if (!family) return false;
  if (family === 6 && !/^[23][0-9a-f]{3}:/i.test(address)) return false;
  if (family === 4) return !blockedIpv4.check(address, "ipv4");
  return !blockedIpv6.check(address, "ipv6");
}
async function resolveAddresses(hostname, signal) {
  signal.throwIfAborted();
  return await new Promise((resolve2, reject) => {
    const abort = () => reject(signal.reason);
    signal.addEventListener("abort", abort, { once: true });
    lookup(hostname, { all: true }).then(resolve2, reject).finally(() => {
      signal.removeEventListener("abort", abort);
    });
  });
}
function decodeBody(buffer, headers, maxBytes) {
  const encoding = String(headers["content-encoding"] ?? "").toLowerCase();
  let decoded = buffer;
  const options = { maxOutputLength: maxBytes };
  if (encoding === "gzip") decoded = gunzipSync(buffer, options);
  else if (encoding === "br") decoded = brotliDecompressSync(buffer, options);
  else if (encoding === "deflate") decoded = inflateSync(buffer, options);
  else if (encoding && encoding !== "identity") throw new Error(`\u4E0D\u652F\u6301\u7684\u538B\u7F29\u7F16\u7801 ${encoding}`);
  const charset = /charset\s*=\s*["']?([^\s;"']+)/i.exec(String(headers["content-type"] ?? ""))?.[1];
  const head = decoded.subarray(0, 2048).toString("ascii");
  const htmlCharset = /<meta[^>]+charset\s*=\s*["']?([^\s;"'/>]+)/i.exec(head)?.[1];
  return new TextDecoder(charset ?? htmlCharset ?? "utf-8").decode(decoded);
}
async function requestOnce(url, options) {
  const hostname = url.hostname.replace(/^\[|\]$/g, "");
  const records = await resolveAddresses(hostname, options.signal);
  options.signal.throwIfAborted();
  if (!records.length) throw new Error("\u57DF\u540D\u672A\u89E3\u6790\u5230\u5730\u5740");
  if (!options.allowLocal && records.some((record2) => !isPublicAddress(record2.address))) {
    throw new Error("\u4EC5\u5141\u8BB8\u8BBF\u95EE\u516C\u5F00\u7F51\u7EDC\u5730\u5740");
  }
  const record = records[0];
  const start = performance.now();
  return await new Promise((resolve2, reject) => {
    const transport = url.protocol === "https:" ? https : http;
    const request = transport.get(url, {
      agent: false,
      signal: options.signal,
      headers: {
        "user-agent": "FlyengineWebsiteAudit/0.1 (+website-audit)",
        accept: "text/html,application/xml,text/xml,text/plain;q=0.9,*/*;q=0.1",
        "accept-encoding": "identity"
      },
      lookup(_hostname, lookupOptions, callback) {
        if (lookupOptions.all) callback(null, [record]);
        else callback(null, record.address, record.family);
      }
    }, (response) => {
      const headers = { ...response.headers };
      const cookies = cookieMetadata(headers["set-cookie"] ?? []);
      delete headers["set-cookie"];
      const xRobotsTags = [];
      for (let index = 0; index < response.rawHeaders.length; index += 2) {
        if (response.rawHeaders[index].toLowerCase() === "x-robots-tag") {
          xRobotsTags.push(response.rawHeaders[index + 1]);
        }
      }
      const status = response.statusCode ?? 0;
      const certificate = response.socket.getPeerCertificate?.();
      const tls = url.protocol === "https:" ? {
        authorized: response.socket.authorized === true,
        validFrom: certificate?.valid_from,
        validTo: certificate?.valid_to
      } : null;
      const headerMs = Math.round(performance.now() - start);
      if ([301, 302, 303, 307, 308].includes(status) && headers.location) {
        response.destroy();
        resolve2({ status, headers, text: "", tls, headerMs, bytes: 0, cookies });
        return;
      }
      const chunks = [];
      let bytes = 0;
      response.on("data", (chunk) => {
        bytes += chunk.length;
        if (bytes > options.maxBytes) {
          response.destroy(new Error("\u54CD\u5E94\u8D85\u8FC7 2 MiB \u9650\u5236"));
          return;
        }
        chunks.push(chunk);
      });
      response.on("error", reject);
      response.on("end", () => {
        try {
          const text3 = decodeBody(Buffer.concat(chunks), headers, options.maxBytes);
          resolve2({ status, headers, text: text3, tls, headerMs, bytes, xRobotsTags, cookies });
        } catch (error) {
          reject(error);
        }
      });
    });
    request.on("error", reject);
  });
}
async function fetchDocument(input, options = {}) {
  const started = performance.now();
  const redirects = [];
  const visited = /* @__PURE__ */ new Set();
  let current = input;
  const timeout = AbortSignal.timeout(options.timeoutMs ?? 15e3);
  const signal = options.signal ? AbortSignal.any([timeout, options.signal]) : timeout;
  try {
    for (let step = 0; step <= 5; step += 1) {
      current = normalizeUrl(current);
      if (visited.has(current)) throw new Error("\u91CD\u5B9A\u5411\u5FAA\u73AF");
      visited.add(current);
      signal.throwIfAborted();
      const response = await requestOnce(new URL(current), {
        signal,
        maxBytes: 2 * 1024 * 1024,
        allowLocal: options.allowLocal === true
      });
      redirects.push({ url: current, status: response.status });
      if ([301, 302, 303, 307, 308].includes(response.status) && response.headers.location) {
        current = normalizeUrl(response.headers.location, current);
        continue;
      }
      return {
        requestedUrl: input,
        finalUrl: current,
        ...response,
        redirects,
        elapsedMs: Math.round(performance.now() - started),
        error: null
      };
    }
    throw new Error("\u91CD\u5B9A\u5411\u8D85\u8FC7\u4E94\u6B21");
  } catch (error) {
    return {
      requestedUrl: input,
      finalUrl: current,
      redirects,
      status: null,
      text: "",
      headers: {},
      elapsedMs: Math.round(performance.now() - started),
      error: `${error.code ?? error.name}: ${error.message}`
    };
  }
}

// node_modules/parse5/dist/common/unicode.js
var UNDEFINED_CODE_POINTS = /* @__PURE__ */ new Set([
  65534,
  65535,
  131070,
  131071,
  196606,
  196607,
  262142,
  262143,
  327678,
  327679,
  393214,
  393215,
  458750,
  458751,
  524286,
  524287,
  589822,
  589823,
  655358,
  655359,
  720894,
  720895,
  786430,
  786431,
  851966,
  851967,
  917502,
  917503,
  983038,
  983039,
  1048574,
  1048575,
  1114110,
  1114111
]);
var REPLACEMENT_CHARACTER = "\uFFFD";
var CODE_POINTS;
(function(CODE_POINTS2) {
  CODE_POINTS2[CODE_POINTS2["EOF"] = -1] = "EOF";
  CODE_POINTS2[CODE_POINTS2["NULL"] = 0] = "NULL";
  CODE_POINTS2[CODE_POINTS2["TABULATION"] = 9] = "TABULATION";
  CODE_POINTS2[CODE_POINTS2["CARRIAGE_RETURN"] = 13] = "CARRIAGE_RETURN";
  CODE_POINTS2[CODE_POINTS2["LINE_FEED"] = 10] = "LINE_FEED";
  CODE_POINTS2[CODE_POINTS2["FORM_FEED"] = 12] = "FORM_FEED";
  CODE_POINTS2[CODE_POINTS2["SPACE"] = 32] = "SPACE";
  CODE_POINTS2[CODE_POINTS2["EXCLAMATION_MARK"] = 33] = "EXCLAMATION_MARK";
  CODE_POINTS2[CODE_POINTS2["QUOTATION_MARK"] = 34] = "QUOTATION_MARK";
  CODE_POINTS2[CODE_POINTS2["AMPERSAND"] = 38] = "AMPERSAND";
  CODE_POINTS2[CODE_POINTS2["APOSTROPHE"] = 39] = "APOSTROPHE";
  CODE_POINTS2[CODE_POINTS2["HYPHEN_MINUS"] = 45] = "HYPHEN_MINUS";
  CODE_POINTS2[CODE_POINTS2["SOLIDUS"] = 47] = "SOLIDUS";
  CODE_POINTS2[CODE_POINTS2["DIGIT_0"] = 48] = "DIGIT_0";
  CODE_POINTS2[CODE_POINTS2["DIGIT_9"] = 57] = "DIGIT_9";
  CODE_POINTS2[CODE_POINTS2["SEMICOLON"] = 59] = "SEMICOLON";
  CODE_POINTS2[CODE_POINTS2["LESS_THAN_SIGN"] = 60] = "LESS_THAN_SIGN";
  CODE_POINTS2[CODE_POINTS2["EQUALS_SIGN"] = 61] = "EQUALS_SIGN";
  CODE_POINTS2[CODE_POINTS2["GREATER_THAN_SIGN"] = 62] = "GREATER_THAN_SIGN";
  CODE_POINTS2[CODE_POINTS2["QUESTION_MARK"] = 63] = "QUESTION_MARK";
  CODE_POINTS2[CODE_POINTS2["LATIN_CAPITAL_A"] = 65] = "LATIN_CAPITAL_A";
  CODE_POINTS2[CODE_POINTS2["LATIN_CAPITAL_Z"] = 90] = "LATIN_CAPITAL_Z";
  CODE_POINTS2[CODE_POINTS2["RIGHT_SQUARE_BRACKET"] = 93] = "RIGHT_SQUARE_BRACKET";
  CODE_POINTS2[CODE_POINTS2["GRAVE_ACCENT"] = 96] = "GRAVE_ACCENT";
  CODE_POINTS2[CODE_POINTS2["LATIN_SMALL_A"] = 97] = "LATIN_SMALL_A";
  CODE_POINTS2[CODE_POINTS2["LATIN_SMALL_Z"] = 122] = "LATIN_SMALL_Z";
})(CODE_POINTS || (CODE_POINTS = {}));
var SEQUENCES = {
  DASH_DASH: "--",
  CDATA_START: "[CDATA[",
  DOCTYPE: "doctype",
  SCRIPT: "script",
  PUBLIC: "public",
  SYSTEM: "system"
};
function isSurrogate(cp) {
  return cp >= 55296 && cp <= 57343;
}
function isSurrogatePair(cp) {
  return cp >= 56320 && cp <= 57343;
}
function getSurrogatePairCodePoint(cp1, cp2) {
  return (cp1 - 55296) * 1024 + 9216 + cp2;
}
function isControlCodePoint(cp) {
  return cp !== 32 && cp !== 10 && cp !== 13 && cp !== 9 && cp !== 12 && cp >= 1 && cp <= 31 || cp >= 127 && cp <= 159;
}
function isUndefinedCodePoint(cp) {
  return cp >= 64976 && cp <= 65007 || UNDEFINED_CODE_POINTS.has(cp);
}

// node_modules/parse5/dist/common/error-codes.js
var ERR;
(function(ERR2) {
  ERR2["controlCharacterInInputStream"] = "control-character-in-input-stream";
  ERR2["noncharacterInInputStream"] = "noncharacter-in-input-stream";
  ERR2["surrogateInInputStream"] = "surrogate-in-input-stream";
  ERR2["nonVoidHtmlElementStartTagWithTrailingSolidus"] = "non-void-html-element-start-tag-with-trailing-solidus";
  ERR2["endTagWithAttributes"] = "end-tag-with-attributes";
  ERR2["endTagWithTrailingSolidus"] = "end-tag-with-trailing-solidus";
  ERR2["unexpectedSolidusInTag"] = "unexpected-solidus-in-tag";
  ERR2["unexpectedNullCharacter"] = "unexpected-null-character";
  ERR2["unexpectedQuestionMarkInsteadOfTagName"] = "unexpected-question-mark-instead-of-tag-name";
  ERR2["invalidFirstCharacterOfTagName"] = "invalid-first-character-of-tag-name";
  ERR2["unexpectedEqualsSignBeforeAttributeName"] = "unexpected-equals-sign-before-attribute-name";
  ERR2["missingEndTagName"] = "missing-end-tag-name";
  ERR2["unexpectedCharacterInAttributeName"] = "unexpected-character-in-attribute-name";
  ERR2["unknownNamedCharacterReference"] = "unknown-named-character-reference";
  ERR2["missingSemicolonAfterCharacterReference"] = "missing-semicolon-after-character-reference";
  ERR2["unexpectedCharacterAfterDoctypeSystemIdentifier"] = "unexpected-character-after-doctype-system-identifier";
  ERR2["unexpectedCharacterInUnquotedAttributeValue"] = "unexpected-character-in-unquoted-attribute-value";
  ERR2["eofBeforeTagName"] = "eof-before-tag-name";
  ERR2["eofInTag"] = "eof-in-tag";
  ERR2["missingAttributeValue"] = "missing-attribute-value";
  ERR2["missingWhitespaceBetweenAttributes"] = "missing-whitespace-between-attributes";
  ERR2["missingWhitespaceAfterDoctypePublicKeyword"] = "missing-whitespace-after-doctype-public-keyword";
  ERR2["missingWhitespaceBetweenDoctypePublicAndSystemIdentifiers"] = "missing-whitespace-between-doctype-public-and-system-identifiers";
  ERR2["missingWhitespaceAfterDoctypeSystemKeyword"] = "missing-whitespace-after-doctype-system-keyword";
  ERR2["missingQuoteBeforeDoctypePublicIdentifier"] = "missing-quote-before-doctype-public-identifier";
  ERR2["missingQuoteBeforeDoctypeSystemIdentifier"] = "missing-quote-before-doctype-system-identifier";
  ERR2["missingDoctypePublicIdentifier"] = "missing-doctype-public-identifier";
  ERR2["missingDoctypeSystemIdentifier"] = "missing-doctype-system-identifier";
  ERR2["abruptDoctypePublicIdentifier"] = "abrupt-doctype-public-identifier";
  ERR2["abruptDoctypeSystemIdentifier"] = "abrupt-doctype-system-identifier";
  ERR2["cdataInHtmlContent"] = "cdata-in-html-content";
  ERR2["incorrectlyOpenedComment"] = "incorrectly-opened-comment";
  ERR2["eofInScriptHtmlCommentLikeText"] = "eof-in-script-html-comment-like-text";
  ERR2["eofInDoctype"] = "eof-in-doctype";
  ERR2["nestedComment"] = "nested-comment";
  ERR2["abruptClosingOfEmptyComment"] = "abrupt-closing-of-empty-comment";
  ERR2["eofInComment"] = "eof-in-comment";
  ERR2["incorrectlyClosedComment"] = "incorrectly-closed-comment";
  ERR2["eofInCdata"] = "eof-in-cdata";
  ERR2["absenceOfDigitsInNumericCharacterReference"] = "absence-of-digits-in-numeric-character-reference";
  ERR2["nullCharacterReference"] = "null-character-reference";
  ERR2["surrogateCharacterReference"] = "surrogate-character-reference";
  ERR2["characterReferenceOutsideUnicodeRange"] = "character-reference-outside-unicode-range";
  ERR2["controlCharacterReference"] = "control-character-reference";
  ERR2["noncharacterCharacterReference"] = "noncharacter-character-reference";
  ERR2["missingWhitespaceBeforeDoctypeName"] = "missing-whitespace-before-doctype-name";
  ERR2["missingDoctypeName"] = "missing-doctype-name";
  ERR2["invalidCharacterSequenceAfterDoctypeName"] = "invalid-character-sequence-after-doctype-name";
  ERR2["duplicateAttribute"] = "duplicate-attribute";
  ERR2["nonConformingDoctype"] = "non-conforming-doctype";
  ERR2["missingDoctype"] = "missing-doctype";
  ERR2["misplacedDoctype"] = "misplaced-doctype";
  ERR2["endTagWithoutMatchingOpenElement"] = "end-tag-without-matching-open-element";
  ERR2["closingOfElementWithOpenChildElements"] = "closing-of-element-with-open-child-elements";
  ERR2["disallowedContentInNoscriptInHead"] = "disallowed-content-in-noscript-in-head";
  ERR2["openElementsLeftAfterEof"] = "open-elements-left-after-eof";
  ERR2["abandonedHeadElementChild"] = "abandoned-head-element-child";
  ERR2["misplacedStartTagForHeadElement"] = "misplaced-start-tag-for-head-element";
  ERR2["nestedNoscriptInHead"] = "nested-noscript-in-head";
  ERR2["eofInElementThatCanContainOnlyText"] = "eof-in-element-that-can-contain-only-text";
})(ERR || (ERR = {}));

// node_modules/parse5/dist/tokenizer/preprocessor.js
var DEFAULT_BUFFER_WATERLINE = 1 << 16;
var Preprocessor = class {
  constructor(handler) {
    this.handler = handler;
    this.html = "";
    this.pos = -1;
    this.lastGapPos = -2;
    this.gapStack = [];
    this.skipNextNewLine = false;
    this.lastChunkWritten = false;
    this.endOfChunkHit = false;
    this.bufferWaterline = DEFAULT_BUFFER_WATERLINE;
    this.isEol = false;
    this.lineStartPos = 0;
    this.droppedBufferSize = 0;
    this.line = 1;
    this.lastErrOffset = -1;
  }
  /** The column on the current line. If we just saw a gap (eg. a surrogate pair), return the index before. */
  get col() {
    return this.pos - this.lineStartPos + Number(this.lastGapPos !== this.pos);
  }
  get offset() {
    return this.droppedBufferSize + this.pos;
  }
  getError(code, cpOffset) {
    const { line, col, offset } = this;
    const startCol = col + cpOffset;
    const startOffset = offset + cpOffset;
    return {
      code,
      startLine: line,
      endLine: line,
      startCol,
      endCol: startCol,
      startOffset,
      endOffset: startOffset
    };
  }
  _err(code) {
    if (this.handler.onParseError && this.lastErrOffset !== this.offset) {
      this.lastErrOffset = this.offset;
      this.handler.onParseError(this.getError(code, 0));
    }
  }
  _addGap() {
    this.gapStack.push(this.lastGapPos);
    this.lastGapPos = this.pos;
  }
  _processSurrogate(cp) {
    if (this.pos !== this.html.length - 1) {
      const nextCp = this.html.charCodeAt(this.pos + 1);
      if (isSurrogatePair(nextCp)) {
        this.pos++;
        this._addGap();
        return getSurrogatePairCodePoint(cp, nextCp);
      }
    } else if (!this.lastChunkWritten) {
      this.endOfChunkHit = true;
      return CODE_POINTS.EOF;
    }
    this._err(ERR.surrogateInInputStream);
    return cp;
  }
  willDropParsedChunk() {
    return this.pos > this.bufferWaterline;
  }
  dropParsedChunk() {
    if (this.willDropParsedChunk()) {
      this.html = this.html.substring(this.pos);
      this.lineStartPos -= this.pos;
      this.droppedBufferSize += this.pos;
      this.pos = 0;
      this.lastGapPos = -2;
      this.gapStack.length = 0;
    }
  }
  write(chunk, isLastChunk) {
    if (this.html.length > 0) {
      this.html += chunk;
    } else {
      this.html = chunk;
    }
    this.endOfChunkHit = false;
    this.lastChunkWritten = isLastChunk;
  }
  insertHtmlAtCurrentPos(chunk) {
    this.html = this.html.substring(0, this.pos + 1) + chunk + this.html.substring(this.pos + 1);
    this.endOfChunkHit = false;
  }
  startsWith(pattern, caseSensitive) {
    if (this.pos + pattern.length > this.html.length) {
      this.endOfChunkHit = !this.lastChunkWritten;
      return false;
    }
    if (caseSensitive) {
      return this.html.startsWith(pattern, this.pos);
    }
    for (let i = 0; i < pattern.length; i++) {
      const cp = this.html.charCodeAt(this.pos + i) | 32;
      if (cp !== pattern.charCodeAt(i)) {
        return false;
      }
    }
    return true;
  }
  peek(offset) {
    const pos = this.pos + offset;
    if (pos >= this.html.length) {
      this.endOfChunkHit = !this.lastChunkWritten;
      return CODE_POINTS.EOF;
    }
    const code = this.html.charCodeAt(pos);
    return code === CODE_POINTS.CARRIAGE_RETURN ? CODE_POINTS.LINE_FEED : code;
  }
  advance() {
    this.pos++;
    if (this.isEol) {
      this.isEol = false;
      this.line++;
      this.lineStartPos = this.pos;
    }
    if (this.pos >= this.html.length) {
      this.endOfChunkHit = !this.lastChunkWritten;
      return CODE_POINTS.EOF;
    }
    let cp = this.html.charCodeAt(this.pos);
    if (cp === CODE_POINTS.CARRIAGE_RETURN) {
      this.isEol = true;
      this.skipNextNewLine = true;
      return CODE_POINTS.LINE_FEED;
    }
    if (cp === CODE_POINTS.LINE_FEED) {
      this.isEol = true;
      if (this.skipNextNewLine) {
        this.line--;
        this.skipNextNewLine = false;
        this._addGap();
        return this.advance();
      }
    }
    this.skipNextNewLine = false;
    if (isSurrogate(cp)) {
      cp = this._processSurrogate(cp);
    }
    const isCommonValidRange = this.handler.onParseError === null || cp > 31 && cp < 127 || cp === CODE_POINTS.LINE_FEED || cp === CODE_POINTS.CARRIAGE_RETURN || cp > 159 && cp < 64976;
    if (!isCommonValidRange) {
      this._checkForProblematicCharacters(cp);
    }
    return cp;
  }
  _checkForProblematicCharacters(cp) {
    if (isControlCodePoint(cp)) {
      this._err(ERR.controlCharacterInInputStream);
    } else if (isUndefinedCodePoint(cp)) {
      this._err(ERR.noncharacterInInputStream);
    }
  }
  retreat(count) {
    this.pos -= count;
    while (this.pos < this.lastGapPos) {
      this.lastGapPos = this.gapStack.pop();
      this.pos--;
    }
    this.isEol = false;
  }
};

// node_modules/parse5/dist/common/token.js
var TokenType;
(function(TokenType2) {
  TokenType2[TokenType2["CHARACTER"] = 0] = "CHARACTER";
  TokenType2[TokenType2["NULL_CHARACTER"] = 1] = "NULL_CHARACTER";
  TokenType2[TokenType2["WHITESPACE_CHARACTER"] = 2] = "WHITESPACE_CHARACTER";
  TokenType2[TokenType2["START_TAG"] = 3] = "START_TAG";
  TokenType2[TokenType2["END_TAG"] = 4] = "END_TAG";
  TokenType2[TokenType2["COMMENT"] = 5] = "COMMENT";
  TokenType2[TokenType2["DOCTYPE"] = 6] = "DOCTYPE";
  TokenType2[TokenType2["EOF"] = 7] = "EOF";
  TokenType2[TokenType2["HIBERNATION"] = 8] = "HIBERNATION";
})(TokenType || (TokenType = {}));
function getTokenAttr(token, attrName) {
  for (let i = token.attrs.length - 1; i >= 0; i--) {
    if (token.attrs[i].name === attrName) {
      return token.attrs[i].value;
    }
  }
  return null;
}

// node_modules/entities/dist/decode-codepoint.js
var decodeMap = /* @__PURE__ */ new Map([
  [0, 65533],
  // C1 Unicode control character reference replacements
  [128, 8364],
  [130, 8218],
  [131, 402],
  [132, 8222],
  [133, 8230],
  [134, 8224],
  [135, 8225],
  [136, 710],
  [137, 8240],
  [138, 352],
  [139, 8249],
  [140, 338],
  [142, 381],
  [145, 8216],
  [146, 8217],
  [147, 8220],
  [148, 8221],
  [149, 8226],
  [150, 8211],
  [151, 8212],
  [152, 732],
  [153, 8482],
  [154, 353],
  [155, 8250],
  [156, 339],
  [158, 382],
  [159, 376]
]);
function replaceCodePoint(codePoint) {
  if (codePoint >= 55296 && codePoint <= 57343 || codePoint > 1114111) {
    return 65533;
  }
  return decodeMap.get(codePoint) ?? codePoint;
}

// node_modules/entities/dist/internal/decode-shared.js
function decodeBase64(input) {
  const binary = atob(input);
  const evenLength = binary.length & ~1;
  const out = new Uint16Array(evenLength / 2);
  for (let index = 0, outIndex = 0; index < evenLength; index += 2) {
    const lo = binary.charCodeAt(index);
    const hi = binary.charCodeAt(index + 1);
    out[outIndex++] = lo | hi << 8;
  }
  return out;
}

// node_modules/entities/dist/generated/decode-data-html.js
var htmlDecodeTree = /* @__PURE__ */ decodeBase64("QR08ALkAAgH6AYsDNQR2BO0EPgXZBQEGLAbdBxMISQrvCmQLfQurDKQNLw4fD4YPpA+6D/IPAAAAAAAAAAAAAAAAKhBMEY8TmxUWF2EYLBkxGuAa3RsJHDscWR8YIC8jSCSIJcMl6ie3Ku8rEC0CLjoupS7kLgAIRU1hYmNmZ2xtbm9wcnN0dVQAWgBeAGUAaQBzAHcAfgCBAIQAhwCSAJoAoACsALMAbABpAGcAO4DGAMZAUAA7gCYAJkBjAHUAdABlADuAwQDBQHIiZXZlAAJhAAFpeW0AcgByAGMAO4DCAMJAEGRyAADgNdgE3XIAYQB2AGUAO4DAAMBA8CFoYZFj4SFjcgBhZAAAoFMqAAFncIsAjgBvAG4ABGFmAADgNdg43fAlbHlGdW5jdGlvbgCgYSBpAG4AZwA7gMUAxUAAAWNzpACoAHIAAOA12Jzc6SFnbgCgVCJpAGwAZABlADuAwwDDQG0AbAA7gMQAxEAABGFjZWZvcnN1xQDYANoA7QDxAPYA+QD8AAABY3LJAM8AayNzbGFzaAAAoBYidgHTANUAAKDnKmUAZAAAoAYjeQARZIABY3J0AOAA5QDrAGEidXNlAACgNSLuI291bGxpcwCgLCFhAJJjcgAA4DXYBd1wAGYAAOA12Dnd5SF2ZdhiYwDyAOoAbSJwZXEAAKBOIgAHSE9hY2RlZmhpbG9yc3UXARoBHwE6AVIBVQFiAWQBZgGCAakB6QHtAfIBYwB5ACdkUABZADuAqQCpQIABY3B5ACUBKAE1AfUhdGUGYWmg0iJ0KGFsRGlmZmVyZW50aWFsRAAAoEUhbCJleXMAAKAtIQACYWVpb0EBRAFKAU0B8iFvbgxhZABpAGwAO4DHAMdAcgBjAAhhbiJpbnQAAKAwIm8AdAAKYQABZG5ZAV0BaSJsbGEAuGB0I2VyRG90ALdg8gA5AWkAp2NyImNsZQAAAkRNUFRwAXQBeQF9AW8AdAAAoJkiaSJudXMAAKCWIuwhdXMAoJUiaSJtZXMAAKCXIm8AAAFjc4cBlAFrKndpc2VDb250b3VySW50ZWdyYWwAAKAyImUjQ3VybHkAAAFEUZwBpAFvJXVibGVRdW90ZQAAoB0gdSJvdGUAAKAZIAACbG5wdbABtgHNAdgBbwBuAGWgNyIAoHQqgAFnaXQAvAHBAcUB8iJ1ZW50AKBhIm4AdAAAoC8i7yV1ckludGVncmFsAKAuIgABZnLRAdMBAKACIe8iZHVjdACgECJuLnRlckNsb2Nrd2lzZUNvbnRvdXJJbnRlZ3JhbAAAoDMi7yFzcwCgLypjAHIAAOA12J7ccABDoNMiYQBwAACgTSKABURKU1phY2VmaW9zAAsCEgIVAhgCGwIsAjQCOQI9AnMCfwNvoEUh9CJyYWhkAKARKWMAeQACZGMAeQAFZGMAeQAPZIABZ3JzACECJQIoAuchZXIAoCEgcgAAoKEhaAB2AACg5CoAAWF5MAIzAvIhb24OYRRkbAB0oAciYQCUY3IAAOA12AfdAAFhZkECawIAAWNtRQJnAvIjaXRpY2FsAAJBREdUUAJUAl8CYwJjInV0ZQC0YG8AdAFZAloC2WJiJGxlQWN1dGUA3WJyImF2ZQBgYGkibGRlANxi7yFuZACgxCJmJWVyZW50aWFsRAAAoEYhcAR9AgAAAAAAAIECjgIAABoDZgAA4DXYO91EoagAhQKJAm8AdAAAoNwgcSJ1YWwAAKBQIuIhbGUAA0NETFJVVpkCqAK1Au8C/wIRA28AbgB0AG8AdQByAEkAbgB0AGUAZwByAGEA7ADEAW8AdAKvAgAAAACwAqhgbiNBcnJvdwAAoNMhAAFlb7kC0AJmAHQAgAFBUlQAwQLGAs0CciJyb3cAAKDQIekkZ2h0QXJyb3cAoNQhZQDlACsCbgBnAAABTFLWAugC5SFmdAABQVLcAuECciJyb3cAAKD4J+kkZ2h0QXJyb3cAoPon6SRnaHRBcnJvdwCg+SdpImdodAAAAUFU9gL7AnIicm93AACg0iFlAGUAAKCoInAAQQIGAwAAAAALA3Iicm93AACg0SFvJHduQXJyb3cAAKDVIWUlcnRpY2FsQmFyAACgJSJuAAADQUJMUlRhJAM2AzoDWgNxA3oDciJyb3cAAKGTIUJVLAMwA2EAcgAAoBMpcCNBcnJvdwAAoPUhciJldmUAEWPlIWZ00gJDAwAASwMAAFIDaSVnaHRWZWN0b3IAAKBQKWUkZVZlY3RvcgAAoF4p5SJjdG9yQqC9IWEAcgAAoFYpaSJnaHQA1AFiAwAAaQNlJGVWZWN0b3IAAKBfKeUiY3RvckKgwSFhAHIAAKBXKWUAZQBBoKQiciJyb3cAAKCnIXIAcgBvAPcAtAIAAWN0gwOHA3IAAOA12J/c8iFvaxBhAAhOVGFjZGZnbG1vcHFzdHV4owOlA6kDsAO/A8IDxgPNA9ID8gP9AwEEFAQeBCAEJQRHAEphSAA7gNAA0EBjAHUAdABlADuAyQDJQIABYWl5ALYDuQO+A/Ihb24aYXIAYwA7gMoAykAtZG8AdAAWYXIAAOA12AjdcgBhAHYAZQA7gMgAyEDlIm1lbnQAoAgiAAFhcNYD2QNjAHIAEmF0AHkAUwLhAwAAAADpA20lYWxsU3F1YXJlAACg+yVlJ3J5U21hbGxTcXVhcmUAAKCrJQABZ3D2A/kDbwBuABhhZgAA4DXYPN3zImlsb26VY3UAAAFhaQYEDgRsAFSgdSppImxkZQAAoEIi7CNpYnJpdW0AoMwhAAFjaRgEGwRyAACgMCFtAACgcyphAJdjbQBsADuAywDLQAABaXApBC0E8yF0cwCgAyLvJG5lbnRpYWxFAKBHIYACY2Zpb3MAPQQ/BEMEXQRyBHkAJGRyAADgNdgJ3WwibGVkAFMCTAQAAAAAVARtJWFsbFNxdWFyZQAAoPwlZSdyeVNtYWxsU3F1YXJlAACgqiVwA2UEAABpBAAAAABtBGYAAOA12D3dwSFsbACgACLyI2llcnRyZgCgMSFjAPIAcQQABkpUYWJjZGZnb3JzdIgEiwSOBJMElwSkBKcEqwStBLIE5QTqBGMAeQADZDuAPgA+QO0hbWFkoJMD3GNyImV2ZQAeYYABZWl5AJ0EoASjBOQhaWwiYXIAYwAcYRNkbwB0ACBhcgAA4DXYCt0AoNkicABmAADgNdg+3eUiYXRlcgADRUZHTFNUvwTIBM8E1QTZBOAEcSJ1YWwATKBlIuUhc3MAoNsidSRsbEVxdWFsAACgZyJyI2VhdGVyAACgoirlIXNzAKB3IuwkYW50RXF1YWwAoH4qaSJsZGUAAKBzImMAcgAA4DXYotwAoGsiAARBYWNmaW9zdfkE/QQFBQgFCwUTBSIFKwVSIkRjeQAqZAABY3QBBQQFZQBrAMdiXmDpIXJjJGFyAACgDCFsJWJlcnRTcGFjZQAAoAsh8AEYBQAAGwVmAACgDSHpJXpvbnRhbExpbmUAoAAlAAFjdCYFKAXyABIF8iFvayZhbQBwAEQBMQU5BW8AdwBuAEgAdQBtAPAAAAFxInVhbAAAoE8iAAdFSk9hY2RmZ21ub3N0dVMFVgVZBVwFYwVtBXAFcwV6BZAFtgXFBckFzQVjAHkAFWTsIWlnMmFjAHkAAWRjAHUAdABlADuAzQDNQAABaXlnBWwFcgBjADuAzgDOQBhkbwB0ADBhcgAAoBEhcgBhAHYAZQA7gMwAzEAAoREhYXB/BYsFAAFjZ4MFhQVyACphaSNuYXJ5SQAAoEghbABpAGUA8wD6AvQBlQUAAKUFZaAsIgABZ3KaBZ4F8iFhbACgKyLzI2VjdGlvbgCgwiJpI3NpYmxlAAABQ1SsBbEFbyJtbWEAAKBjIGkibWVzAACgYiCAAWdwdAC8Bb8FwwVvAG4ALmFmAADgNdhA3WEAmWNjAHIAAKAQIWkibGRlAChh6wHSBQAA1QVjAHkABmRsADuAzwDPQIACY2Zvc3UA4QXpBe0F8gX9BQABaXnlBegFcgBjADRhGWRyAADgNdgN3XAAZgAA4DXYQd3jAfcFAAD7BXIAAOA12KXc8iFjeQhk6yFjeQRkgANISmFjZm9zAAwGDwYSBhUGHQYhBiYGYwB5ACVkYwB5AAxk8CFwYZpjAAFleRkGHAbkIWlsNmEaZHIAAOA12A7dcABmAADgNdhC3WMAcgAA4DXYptyABUpUYWNlZmxtb3N0AD0GQAZDBl4GawZkB2gHcAd0B80H2gdjAHkACWQ7gDwAPECAAmNtbnByAEwGTwZSBlUGWwb1IXRlOWHiIWRhm2NnAACg6ifsI2FjZXRyZgCgEiFyAACgniGAAWFleQBkBmcGagbyIW9uPWHkIWlsO2EbZAABZnNvBjQHdAAABUFDREZSVFVWYXKABp4GpAbGBssG3AYDByEHwQIqBwABbnKEBowGZyVsZUJyYWNrZXQAAKDoJ/Ihb3cAoZAhQlKTBpcGYQByAACg5CHpJGdodEFycm93AKDGIWUjaWxpbmcAAKAII28A9QGqBgAAsgZiJWxlQnJhY2tldAAAoOYnbgDUAbcGAAC+BmUkZVZlY3RvcgAAoGEp5SJjdG9yQqDDIWEAcgAAoFkpbCJvb3IAAKAKI2kiZ2h0AAABQVbSBtcGciJyb3cAAKCUIeUiY3RvcgCgTikAAWVy4AbwBmUAAKGjIkFW5gbrBnIicm93AACgpCHlImN0b3IAoFopaSNhbmdsZQBCorIi+wYAAAAA/wZhAHIAAKDPKXEidWFsAACgtCJwAIABRFRWAAoHEQcYB+8kd25WZWN0b3IAoFEpZSRlVmVjdG9yAACgYCnlImN0b3JCoL8hYQByAACgWCnlImN0b3JCoLwhYQByAACgUilpAGcAaAB0AGEAcgByAG8A9wDMAnMAAANFRkdMU1Q/B0cHTgdUB1gHXwfxJXVhbEdyZWF0ZXIAoNoidSRsbEVxdWFsAACgZiJyI2VhdGVyAACgdiLlIXNzAKChKuwkYW50RXF1YWwAoH0qaSJsZGUAAKByInIAAOA12A/dZaDYIuYjdGFycm93AKDaIWkiZG90AD9hgAFucHcAege1B7kHZwAAAkxSbHKCB5QHmwerB+UhZnQAAUFSiAeNB3Iicm93AACg9SfpJGdodEFycm93AKD3J+kkZ2h0QXJyb3cAoPYn5SFmdAABYXLcAqEHaQBnAGgAdABhAHIAcgBvAPcA5wJpAGcAaAB0AGEAcgByAG8A9wDuAmYAAOA12EPdZQByAAABTFK/B8YHZSRmdEFycm93AACgmSHpJGdodEFycm93AKCYIYABY2h0ANMH1QfXB/IAWgYAoLAh8iFva0FhAKBqIgAEYWNlZmlvc3XpB+wH7gf/BwMICQgOCBEIcAAAoAUpeQAcZAABZGzyB/kHaSR1bVNwYWNlAACgXyBsI2ludHJmAACgMyFyAADgNdgQ3e4jdXNQbHVzAKATInAAZgAA4DXYRN1jAPIA/gecY4AESmFjZWZvc3R1ACEIJAgoCDUIgQiFCDsKQApHCmMAeQAKZGMidXRlAENhgAFhZXkALggxCDQI8iFvbkdh5CFpbEVhHWSAAWdzdwA7CGEIfQjhInRpdmWAAU1UVgBECEwIWQhlJWRpdW1TcGFjZQAAoAsgaABpAAABY25SCFMIawBTAHAAYQBjAOUASwhlAHIAeQBUAGgAaQDuAFQI9CFlZAABR0xnCHUIcgBlAGEAdABlAHIARwByAGUAYQB0AGUA8gDrBGUAcwBzAEwAZQBzAPMA2wdMImluZQAKYHIAAOA12BHdAAJCbnB0jAiRCJkInAhyImVhawAAoGAgwiZyZWFraW5nU3BhY2WgYGYAAKAVIUOq7CqzCMIIzQgAAOcIGwkAAAAAAAAtCQAAbwkAAIcJAACdCcAJGQoAADQKAAFvdbYIvAjuI2dydWVudACgYiJwIkNhcAAAoG0ibyh1YmxlVmVydGljYWxCYXIAAKAmIoABbHF4ANII1wjhCOUibWVudACgCSL1IWFsVKBgImkibGRlAADgQiI4A2kic3RzAACgBCJyI2VhdGVyAACjbyJFRkdMU1T1CPoIAgkJCQ0JFQlxInVhbAAAoHEidSRsbEVxdWFsAADgZyI4A3IjZWF0ZXIAAOBrIjgD5SFzcwCgeSLsJGFudEVxdWFsAOB+KjgDaSJsZGUAAKB1IvUhbXBEASAJJwnvI3duSHVtcADgTiI4A3EidWFsAADgTyI4A2UAAAFmczEJRgn0JFRyaWFuZ2xlQqLqIj0JAAAAAEIJYQByAADgzyk4A3EidWFsAACg7CJzAICibiJFR0xTVABRCVYJXAlhCWkJcSJ1YWwAAKBwInIjZWF0ZXIAAKB4IuUhc3MA4GoiOAPsJGFudEVxdWFsAOB9KjgDaSJsZGUAAKB0IuUic3RlZAABR0x1CX8J8iZlYXRlckdyZWF0ZXIA4KIqOAPlI3NzTGVzcwDgoSo4A/IjZWNlZGVzAKGAIkVTjwmVCXEidWFsAADgryo4A+wkYW50RXF1YWwAoOAiAAFlaaAJqQl2JmVyc2VFbGVtZW50AACgDCLnJWh0VHJpYW5nbGVCousitgkAAAAAuwlhAHIAAODQKTgDcSJ1YWwAAKDtIgABcXXDCeAJdSNhcmVTdQAAAWJwywnVCfMhZXRF4I8iOANxInVhbAAAoOIi5SJyc2V0ReCQIjgDcSJ1YWwAAKDjIoABYmNwAOYJ8AkNCvMhZXRF4IIi0iBxInVhbAAAoIgi4yJlZWRzgKGBIkVTVAD6CQAKBwpxInVhbAAA4LAqOAPsJGFudEVxdWFsAKDhImkibGRlAADgfyI4A+UicnNldEXggyLSIHEidWFsAACgiSJpImxkZQCAoUEiRUZUACIKJwouCnEidWFsAACgRCJ1JGxsRXF1YWwAAKBHImkibGRlAACgSSJlJXJ0aWNhbEJhcgAAoCQiYwByAADgNdip3GkAbABkAGUAO4DRANFAnWMAB0VhY2RmZ21vcHJzdHV2XgphCmgKcgp2CnoKgQqRCpYKqwqtCrsKyArNCuwhaWdSYWMAdQB0AGUAO4DTANNAAAFpeWwKcQpyAGMAO4DUANRAHmRiImxhYwBQYXIAAOA12BLdcgBhAHYAZQA7gNIA0kCAAWFlaQCHCooKjQpjAHIATGFnAGEAqWNjInJvbgCfY3AAZgAA4DXYRt3lI25DdXJseQABRFGeCqYKbyV1YmxlUXVvdGUAAKAcIHUib3RlAACgGCAAoFQqAAFjbLEKtQpyAADgNdiq3GEAcwBoADuA2ADYQGkAbAHACsUKZABlADuA1QDVQGUAcwAAoDcqbQBsADuA1gDWQGUAcgAAAUJQ0wrmCgABYXLXCtoKcgAAoD4gYQBjAAABZWvgCuIKAKDeI2UAdAAAoLQjYSVyZW50aGVzaXMAAKDcI4AEYWNmaGlsb3JzAP0KAwsFCwkLCwsMCxELIwtaC3IjdGlhbEQAAKACInkAH2RyAADgNdgT3WkApmOgY/Ujc01pbnVzsWAAAWlwFQsgC24AYwBhAHIAZQBwAGwAYQBuAOUACgVmAACgGSGAobsqZWlvACoLRQtJC+MiZWRlc4CheiJFU1QANAs5C0ALcSJ1YWwAAKCvKuwkYW50RXF1YWwAoHwiaSJsZGUAAKB+Im0AZQAAoDMgAAFkcE0LUQv1IWN0AKAPIm8jcnRpb24AYaA3ImwAAKAdIgABY2leC2ILcgAA4DXYq9yoYwACVWZvc2oLbwtzC3cLTwBUADuAIgAiQHIAAOA12BTdcABmAACgGiFjAHIAAOA12KzcAAZCRWFjZWZoaW9yc3WPC5MLlwupC7YL2AvbC90LhQyTDJoMowzhIXJyAKAQKUcAO4CuAK5AgAFjbnIAnQugC6ML9SF0ZVRhZwAAoOsncgB0oKAhbAAAoBYpgAFhZXkArwuyC7UL8iFvblhh5CFpbFZhIGR2oBwhZSJyc2UAAAFFVb8LzwsAAWxxwwvIC+UibWVudACgCyL1JGlsaWJyaXVtAKDLIXAmRXF1aWxpYnJpdW0AAKBvKXIAAKAcIW8AoWPnIWh0AARBQ0RGVFVWYewLCgwQDDIMNwxeDHwM9gIAAW5y8Av4C2clbGVCcmFja2V0AACg6SfyIW93AKGSIUJM/wsDDGEAcgAAoOUhZSRmdEFycm93AACgxCFlI2lsaW5nAACgCSNvAPUBFgwAAB4MYiVsZUJyYWNrZXQAAKDnJ24A1AEjDAAAKgxlJGVWZWN0b3IAAKBdKeUiY3RvckKgwiFhAHIAAKBVKWwib29yAACgCyMAAWVyOwxLDGUAAKGiIkFWQQxGDHIicm93AACgpiHlImN0b3IAoFspaSNhbmdsZQBCorMiVgwAAAAAWgxhAHIAAKDQKXEidWFsAACgtSJwAIABRFRWAGUMbAxzDO8kd25WZWN0b3IAoE8pZSRlVmVjdG9yAACgXCnlImN0b3JCoL4hYQByAACgVCnlImN0b3JCoMAhYQByAACgUykAAXB1iQyMDGYAAKAdIe4kZEltcGxpZXMAoHAp6SRnaHRhcnJvdwCg2yEAAWNongyhDHIAAKAbIQCgsSHsJGVEZWxheWVkAKD0KYAGSE9hY2ZoaW1vcXN0dQC/DMgMzAzQDOIM5gwKDQ0NFA0ZDU8NVA1YDQABQ2PDDMYMyCFjeSlkeQAoZEYiVGN5ACxkYyJ1dGUAWmEAorwqYWVpedgM2wzeDOEM8iFvbmBh5CFpbF5hcgBjAFxhIWRyAADgNdgW3e8hcnQAAkRMUlXvDPYM/QwEDW8kd25BcnJvdwAAoJMhZSRmdEFycm93AACgkCHpJGdodEFycm93AKCSIXAjQXJyb3cAAKCRIechbWGjY+EkbGxDaXJjbGUAoBgicABmAADgNdhK3XICHw0AAAAAIg10AACgGiLhIXJlgKGhJUlTVQAqDTINSg3uJXRlcnNlY3Rpb24AoJMidQAAAWJwNw1ADfMhZXRFoI8icSJ1YWwAAKCRIuUicnNldEWgkCJxInVhbAAAoJIibiJpb24AAKCUImMAcgAA4DXYrtxhAHIAAKDGIgACYmNtcF8Nag2ODZANc6DQImUAdABFoNAicSJ1YWwAAKCGIgABY2huDYkNZSJlZHMAgKF7IkVTVAB4DX0NhA1xInVhbAAAoLAq7CRhbnRFcXVhbACgfSJpImxkZQAAoH8iVABoAGEA9ADHCwCgESIAodEiZXOVDZ8NciJzZXQARaCDInEidWFsAACghyJlAHQAAKDRIoAFSFJTYWNmaGlvcnMAtQ27Db8NyA3ODdsN3w3+DRgOHQ4jDk8AUgBOADuA3gDeQMEhREUAoCIhAAFIY8MNxg1jAHkAC2R5ACZkAAFidcwNzQ0JYKRjgAFhZXkA1A3XDdoN8iFvbmRh5CFpbGJhImRyAADgNdgX3QABZWnjDe4N8gHoDQAA7Q3lImZvcmUAoDQiYQCYYwABY27yDfkNayNTcGFjZQAA4F8gCiDTInBhY2UAoAkg7CFkZYChPCJFRlQABw4MDhMOcSJ1YWwAAKBDInUkbGxFcXVhbAAAoEUiaSJsZGUAAKBIInAAZgAA4DXYS93pI3BsZURvdACg2yAAAWN0Jw4rDnIAAOA12K/c8iFva2Zh4QpFDlYOYA5qDgAAbg5yDgAAAAAAAAAAAAB5DnwOqA6zDgAADg8RDxYPGg8AAWNySA5ODnUAdABlADuA2gDaQHIAb6CfIeMhaXIAoEkpcgDjAVsOAABdDnkADmR2AGUAbGEAAWl5Yw5oDnIAYwA7gNsA20AjZGIibGFjAHBhcgAA4DXYGN1yAGEAdgBlADuA2QDZQOEhY3JqYQABZGl/Dp8OZQByAAABQlCFDpcOAAFhcokOiw5yAF9gYQBjAAABZWuRDpMOAKDfI2UAdAAAoLUjYSVyZW50aGVzaXMAAKDdI28AbgBQoMMi7CF1cwCgjiIAAWdwqw6uDm8AbgByYWYAAOA12EzdAARBREVUYWRwc78O0g7ZDuEOBQPqDvMOBw9yInJvdwDCoZEhyA4AAMwOYQByAACgEilvJHduQXJyb3cAAKDFIW8kd25BcnJvdwAAoJUhcSV1aWxpYnJpdW0AAKBuKWUAZQBBoKUiciJyb3cAAKClIW8AdwBuAGEAcgByAG8A9wAQA2UAcgAAAUxS+Q4AD2UkZnRBcnJvdwAAoJYh6SRnaHRBcnJvdwCglyFpAGyg0gNvAG4ApWPpIW5nbmFjAHIAAOA12LDcaSJsZGUAaGFtAGwAO4DcANxAgAREYmNkZWZvc3YALQ8xDzUPNw89D3IPdg97D4AP4SFzaACgqyJhAHIAAKDrKnkAEmThIXNobKCpIgCg5ioAAWVyQQ9DDwCgwSKAAWJ0eQBJD00Paw9hAHIAAKAWIGmgFiDjIWFsAAJCTFNUWA9cD18PZg9hAHIAAKAjIukhbmV8YGUkcGFyYXRvcgAAoFgnaSJsZGUAAKBAItQkaGluU3BhY2UAoAogcgAA4DXYGd1wAGYAAOA12E3dYwByAADgNdix3GQiYXNoAACgqiKAAmNlZm9zAI4PkQ+VD5kPng/pIXJjdGHkIWdlAKDAInIAAOA12BrdcABmAADgNdhO3WMAcgAA4DXYstwAAmZpb3OqD64Prw+0D3IAAOA12BvdnmNwAGYAAOA12E/dYwByAADgNdiz3IAEQUlVYWNmb3N1AMgPyw/OD9EP2A/gD+QP6Q/uD2MAeQAvZGMAeQAHZGMAeQAuZGMAdQB0AGUAO4DdAN1AAAFpedwP3w9yAGMAdmErZHIAAOA12BzdcABmAADgNdhQ3WMAcgAA4DXYtNxtAGwAeGEABEhhY2RlZm9z/g8BEAUQDRAQEB0QIBAkEGMAeQAWZGMidXRlAHlhAAFheQkQDBDyIW9ufWEXZG8AdAB7YfIBFRAAABwQbwBXAGkAZAB0AOgAVAhhAJZjcgAAoCghcABmAACgJCFjAHIAAOA12LXc4QtCEEkQTRAAAGcQbRByEAAAAAAAAAAAeRCKEJcQ8hD9EAAAGxEhETIROREAAD4RYwB1AHQAZQA7gOEA4UByImV2ZQADYYCiPiJFZGl1eQBWEFkQWxBgEGUQAOA+IjMDAKA/InIAYwA7gOIA4kB0AGUAO4C0ALRAMGRsAGkAZwA7gOYA5kByoGEgAOA12B7dcgBhAHYAZQA7gOAA4EAAAWVwfBCGEAABZnCAEIQQ8yF5bQCgNSHoAIMQaABhALFjAAFhcI0QWwAAAWNskRCTEHIAAWFnAACgPypkApwQAAAAALEQAKInImFkc3ajEKcQqRCuEG4AZAAAoFUqAKBcKmwib3BlAACgWCoAoFoqAKMgImVsbXJzersQvRDAEN0Q5RDtEACgpCllAACgICJzAGQAYaAhImEEzhDQENIQ1BDWENgQ2hDcEACgqCkAoKkpAKCqKQCgqykAoKwpAKCtKQCgrikAoK8pdAB2oB8iYgBkoL4iAKCdKQABcHTpEOwQaAAAoCIixWDhIXJyAKB8IwABZ3D1EPgQbwBuAAVhZgAA4DXYUt0Ao0giRWFlaW9wBxEJEQ0RDxESERQRAKBwKuMhaXIAoG8qAKBKImQAAKBLInMAJ2DyIW94ZaBIIvEADhFpAG4AZwA7gOUA5UCAAWN0eQAmESoRKxFyAADgNdi23CpgbQBwAGWgSCLxAPgBaQBsAGQAZQA7gOMA40BtAGwAO4DkAORAAAFjaUERRxFvAG4AaQBuAPQA6AFuAHQAAKARKgAITmFiY2RlZmlrbG5vcHJzdWQRaBGXEZ8RpxGrEdIR1hErEjASexKKEn0RThNbE3oTbwB0AACg7SoAAWNybBGJEWsAAAJjZXBzdBF4EX0RghHvIW5nAKBMInAjc2lsb24A9mNyImltZQAAoDUgaQBtAGWgPSJxAACgzSJ2AY0RkRFlAGUAAKC9ImUAZABnoAUjZQAAoAUjcgBrAHSgtSPiIXJrAKC2IwABb3mjEaYRbgDnAHcRMWTxIXVvAKAeIIACY21wcnQAtBG5Eb4RwRHFEeEhdXPloDUi5ABwInR5dgAAoLApcwDpAH0RbgBvAPUA6gCAAWFodwDLEcwRzhGyYwCgNiHlIWVuAKBsInIAAOA12B/dZwCAA2Nvc3R1dncA4xHyEQUSEhIhEiYSKRKAAWFpdQDpEesR7xHwAKMFcgBjAACg7yVwAACgwyKAAWRwdAD4EfwRABJvAHQAAKAAKuwhdXMAoAEqaSJtZXMAAKACKnECCxIAAAAADxLjIXVwAKAGKmEAcgAAoAUm8iNpYW5nbGUAAWR1GhIeEu8hd24AoL0lcAAAoLMlcCJsdXMAAKAEKmUA5QBCD+UAkg9hInJvdwAAoA0pgAFha28ANhJoEncSAAFjbjoSZRJrAIABbHN0AEESRxJNEm8jemVuZ2UAAKDrKXEAdQBhAHIA5QBcBPIjaWFuZ2xlgKG0JWRscgBYElwSYBLvIXduAKC+JeUhZnQAoMIlaSJnaHQAAKC4JWsAAKAjJLEBbRIAAHUSsgFxEgAAcxIAoJIlAKCRJTQAAKCTJWMAawAAoIglAAFlb38ShxJx4D0A5SD1IWl2AOBhIuUgdAAAoBAjAAJwdHd4kRKVEpsSnxJmAADgNdhT3XSgpSJvAG0AAKClIvQhaWUAoMgiAAZESFVWYmRobXB0dXayEsES0RLgEvcS+xIKExoTHxMjEygTNxMAAkxSbHK5ErsSvRK/EgCgVyUAoFQlAKBWJQCgUyUAolAlRFVkdckSyxLNEs8SAKBmJQCgaSUAoGQlAKBnJQACTFJsctgS2hLcEt4SAKBdJQCgWiUAoFwlAKBZJQCjUSVITFJobHLrEu0S7xLxEvMS9RIAoGwlAKBjJQCgYCUAoGslAKBiJQCgXyVvAHgAAKDJKQACTFJscgITBBMGEwgTAKBVJQCgUiUAoBAlAKAMJQCiACVEVWR1EhMUExYTGBMAoGUlAKBoJQCgLCUAoDQlaSJudXMAAKCfIuwhdXMAoJ4iaSJtZXMAAKCgIgACTFJsci8TMRMzEzUTAKBbJQCgWCUAoBglAKAUJQCjAiVITFJobHJCE0QTRhNIE0oTTBMAoGolAKBhJQCgXiUAoDwlAKAkJQCgHCUAAWV2UhNVE3YA5QD5AGIAYQByADuApgCmQAACY2Vpb2ITZhNqE24TcgAA4DXYt9xtAGkAAKBPIG0A5aA9IogRbAAAoVwAYmh0E3YTAKDFKfMhdWIAoMgnbAF+E4QTbABloCIgdAAAoCIgcAAAoU4iRWWJE4sTAKCuKvGgTyI8BeEMqRMAAN8TABQDFB8UAAAjFDQUAAAAAIUUAAAAAI0UAAAAANcU4xT3FPsUAACIFQAAlhWAAWNwcgCuE7ET1RP1IXRlB2GAoikiYWJjZHMAuxO/E8QTzhPSE24AZAAAoEQqciJjdXAAAKBJKgABYXXIE8sTcAAAoEsqcAAAoEcqbwB0AACgQCoA4CkiAP4AAWVv2RPcE3QAAKBBIO4ABAUAAmFlaXXlE+8T9RP4E/AB6hMAAO0TcwAAoE0qbwBuAA1hZABpAGwAO4DnAOdAcgBjAAlhcABzAHOgTCptAACgUCpvAHQAC2GAAWRtbgAIFA0UEhRpAGwAO4C4ALhAcCJ0eXYAAKCyKXQAAIGiADtlGBQZFKJAcgBkAG8A9ABiAXIAAOA12CDdgAFjZWkAKBQqFDIUeQBHZGMAawBtoBMn4SFyawCgEyfHY3IAAKPLJUVjZWZtcz8UQRRHFHcUfBSAFACgwykAocYCZWxGFEkUcQAAoFciZQBhAlAUAAAAAGAUciJyb3cAAAFsclYUWhTlIWZ0AKC6IWkiZ2h0AACguyGAAlJTYWNkAGgUaRRrFG8UcxSuYACgyCRzAHQAAKCbIukhcmMAoJoi4SFzaACgnSJuImludAAAoBAqaQBkAACg7yrjIWlyAKDCKfUhYnN1oGMmaQB0AACgYybsApMUmhS2FAAAwxRvAG4AZaA6APGgVCKrAG0CnxQAAAAAoxRhAHSgLABAYAChASJmbKcUqRTuABMNZQAAAW14rhSyFOUhbnQAoAEiZQDzANIB5wG6FAAAwBRkoEUibwB0AACgbSpuAPQAzAGAAWZyeQDIFMsUzhQA4DXYVN1vAOQA1wEAgakAO3MeAdMUcgAAoBchAAFhb9oU3hRyAHIAAKC1IXMAcwAAoBcnAAFjdeYU6hRyAADgNdi43AABYnDuFPIUZaDPKgCg0SploNAqAKDSKuQhb3QAoO8igANkZWxwcnZ3AAYVEBUbFSEVRBVlFYQV4SFycgABbHIMFQ4VAKA4KQCgNSlwAhYVAAAAABkVcgAAoN4iYwAAoN8i4SFycnCgtiEAoD0pgKIqImJjZG9zACsVMBU6FT4VQRVyImNhcAAAoEgqAAFhdTQVNxVwAACgRipwAACgSipvAHQAAKCNInIAAKBFKgDgKiIA/gACYWxydksVURVuFXMVcgByAG2gtyEAoDwpeQCAAWV2dwBYFWUVaRVxAHACXxUAAAAAYxVyAGUA4wAXFXUA4wAZFWUAZQAAoM4iZSJkZ2UAAKDPImUAbgA7gKQApEBlI2Fycm93AAABbHJ7FX8V5SFmdACgtiFpImdodAAAoLchZQDkAG0VAAFjaYsVkRVvAG4AaQBuAPQAkwFuAHQAAKAxImwiY3R5AACgLSOACUFIYWJjZGVmaGlqbG9yc3R1d3oAuBW7Fb8V1RXgFegV+RUKFhUWHxZUFlcWZRbFFtsW7xb7FgUXChdyAPIAtAJhAHIAAKBlKQACZ2xyc8YVyhXOFdAV5yFlcgCgICDlIXRoAKA4IfIA9QxoAHagECAAoKMiawHZFd4VYSJyb3cAAKAPKWEA4wBfAgABYXnkFecV8iFvbg9hNGQAoUYhYW/tFfQVAAFnciEC8RVyAACgyiF0InNlcQAAoHcqgAFnbG0A/xUCFgUWO4CwALBAdABhALRjcCJ0eXYAAKCxKQABaXIOFhIW8yFodACgfykA4DXYId1hAHIAAAFschsWHRYAoMMhAKDCIYACYWVnc3YAKBauAjYWOhY+Fm0AAKHEIm9zLhY0Fm4AZABzoMQi9SFpdACgZiZhIm1tYQDdY2kAbgAAoPIiAKH3AGlvQxZRFmQAZQAAgfcAO29KFksW90BuI3RpbWVzAACgxyJuAPgAUBZjAHkAUmRjAG8CXhYAAAAAYhZyAG4AAKAeI28AcAAAoA0jgAJscHR1dwBuFnEWdRaSFp4W7CFhciRgZgAA4DXYVd0AotkCZW1wc30WhBaJFo0WcQBkoFAibwB0AACgUSJpIm51cwAAoDgi7CF1cwCgFCLxInVhcmUAoKEiYgBsAGUAYgBhAHIAdwBlAGQAZwDlANcAbgCAAWFkaAClFqoWtBZyAHIAbwD3APUMbwB3AG4AYQByAHIAbwB3APMA8xVhI3Jwb29uAAABbHK8FsAWZQBmAPQAHBZpAGcAaAD0AB4WYgHJFs8WawBhAHIAbwD3AJILbwLUFgAAAADYFnIAbgAAoB8jbwBwAACgDCOAAWNvdADhFukW7BYAAXJ55RboFgDgNdi53FVkbAAAoPYp8iFvaxFhAAFkcvMW9xZvAHQAAKDxImkA5qC/JVsSAAFhaP8WAhdyAPIANQNhAPIA1wvhIm5nbGUAoKYpAAFjaQ4XEBd5AF9k5yJyYXJyAKD/JwAJRGFjZGVmZ2xtbm9wcXJzdHV4MRc4F0YXWxcyBF4XaRd5F40XrBe0F78X2RcVGCEYLRg1GEAYAAFEbzUXgRZvAPQA+BUAAWNzPBdCF3UAdABlADuA6QDpQPQhZXIAoG4qAAJhaW95TRdQF1YXWhfyIW9uG2FyAGOgViI7gOoA6kDsIW9uAKBVIk1kbwB0ABdhAAFEcmIXZhdvAHQAAKBSIgDgNdgi3XKhmipuF3QXYQB2AGUAO4DoAOhAZKCWKm8AdAAAoJgqgKGZKmlscwCAF4UXhxfuInRlcnMAoOcjAKATIWSglSpvAHQAAKCXKoABYXBzAJMXlheiF2MAcgATYXQAeQBzogUinxcAAAAAoRdlAHQAAKAFInAAMaADIDMBqRerFwCgBCAAoAUgAAFnc7AXsRdLYXAAAKACIAABZ3C4F7sXbwBuABlhZgAA4DXYVt2AAWFscwDFF8sXzxdyAHOg1SJsAACg4yl1AHMAAKBxKmkAAKG1A2x21RfYF28AbgC1Y/VjAAJjc3V24BfoF/0XEBgAAWlv5BdWF3IAYwAAoFYiaQLuFwAAAADwF+0ADQThIW50AAFnbPUX+Rd0AHIAAKCWKuUhc3MAoJUqgAFhZWkAAxgGGAoYbABzAD1gcwB0AACgXyJ2AESgYSJEAACgeCrwImFyc2wAoOUpAAFEYRkYHRhvAHQAAKBTInIAcgAAoHEpgAFjZGkAJxgqGO0XcgAAoC8hbwD0AIwCAAFhaDEYMhi3YzuA8ADwQAABbXI5GD0YbAA7gOsA60BvAACgrCCAAWNpcABGGEgYSxhsACFgcwD0ACwEAAFlb08YVxhjAHQAYQB0AGkAbwDuABoEbgBlAG4AdABpAGEAbADlADME4Ql1GAAAgRgAAIMYiBgAAAAAoRilGAAAqhgAALsYvhjRGAAA1xgnGWwAbABpAG4AZwBkAG8AdABzAGUA8QBlF3kARGRtImFsZQAAoEAmgAFpbHIAjRiRGJ0Y7CFpZwCgA/tpApcYAAAAAJoYZwAAoAD7aQBnAACgBPsA4DXYI93sIWlnAKAB++whaWcA4GYAagCAAWFsdACvGLIYthh0AACgbSZpAGcAAKAC+24AcwAAoLElbwBmAJJh8AHCGAAAxhhmAADgNdhX3QABYWvJGMwYbADsAGsEdqDUIgCg2SphI3J0aW50AACgDSoAAWFv2hgiGQABY3PeGB8ZsQPnGP0YBRkSGRUZAAAdGbID7xjyGPQY9xj5GAAA+xg7gL0AvUAAoFMhO4C8ALxAAKBVIQCgWSEAoFshswEBGQAAAxkAoFQhAKBWIbQCCxkOGQAAAAAQGTuAvgC+QACgVyEAoFwhNQAAoFghtgEZGQAAGxkAoFohAKBdITgAAKBeIWwAAKBEIHcAbgAAoCIjYwByAADgNdi73IAIRWFiY2RlZmdpamxub3JzdHYARhlKGVoZXhlmGWkZkhmWGZkZnRmgGa0ZxhnLGc8Z4BkjGmygZyIAoIwqgAFjbXAAUBlTGVgZ9SF0ZfVhbQBhAOSgswM6FgCghipyImV2ZQAfYQABaXliGWUZcgBjAB1hM2RvAHQAIWGAoWUibHFzAMYEcBl6GfGhZSLOBAAAdhlsAGEAbgD0AN8EgKF+KmNkbACBGYQZjBljAACgqSpvAHQAb6CAKmyggioAoIQqZeDbIgD+cwAAoJQqcgAA4DXYJN3noGsirATtIWVsAKA3IWMAeQBTZIChdyJFYWoApxmpGasZAKCSKgCgpSoAoKQqAAJFYWVztBm2Gb0ZwhkAoGkicABwoIoq8iFveACgiipxoIgq8aCIKrUZaQBtAACg5yJwAGYAAOA12FjdYQB2AOUAYwIAAWNp0xnWGXIAAKAKIW0AAKFzImVs3BneGQCgjioAoJAqAIM+ADtjZGxxco0E6xn0GfgZ/BkBGgABY2nvGfEZAKCnKnIAAKB6Km8AdAAAoNci0CFhcgCglSl1ImVzdAAAoHwqgAJhZGVscwAKGvQZFhrVBCAa8AEPGgAAFBpwAHIAbwD4AFkZcgAAoHgpcQAAAWxxxAQbGmwAZQBzAPMASRlpAO0A5AQAAWVuJxouGnIjdG5lcXEAAOBpIgD+xQAsGgAFQWFiY2Vma29zeUAaQxpmGmoabRqDGocalhrCGtMacgDyAMwCAAJpbG1yShpOGlAaVBpyAHMA8ABxD2YAvWBpAGwA9AASBQABZHJYGlsaYwB5AEpkAKGUIWN3YBpkGmkAcgAAoEgpAKCtIWEAcgAAoA8h6SFyYyVhgAFhbHIAcxp7Gn8a8iF0c3WgZSZpAHQAAKBlJuwhaXAAoCYg4yFvbgCguSJyAADgNdgl3XMAAAFld4wakRphInJvdwAAoCUpYSJyb3cAAKAmKYACYW1vcHIAnxqjGqcauhq+GnIAcgAAoP8h9CFodACgOyJrAAABbHKsGrMaZSRmdGFycm93AACgqSHpJGdodGFycm93AKCqIWYAAOA12Fnd4iFhcgCgFSCAAWNsdADIGswa0BpyAADgNdi93GEAcwDoAGka8iFvaydhAAFicNca2xr1IWxsAKBDIOghZW4AoBAg4Qr2GgAA/RoAAAgbExsaGwAAIRs7GwAAAAA+G2IbmRuVG6sbAACyG80b0htjAHUAdABlADuA7QDtQAChYyBpeQEbBhtyAGMAO4DuAO5AOGQAAWN4CxsNG3kANWRjAGwAO4ChAKFAAAFmcssCFhsA4DXYJt1yAGEAdgBlADuA7ADsQIChSCFpbm8AJxsyGzYbAAFpbisbLxtuAHQAAKAMKnQAAKAtIuYhaW4AoNwpdABhAACgKSHsIWlnM2GAAWFvcABDG1sbXhuAAWNndABJG0sbWRtyACthgAFlbHAAcQVRG1UbaQBuAOUAyAVhAHIA9AByBWgAMWFmAACgtyJlAGQAtWEAoggiY2ZvdGkbbRt1G3kb4SFyZQCgBSFpAG4AdKAeImkAZQAAoN0pZABvAPQAWxsAoisiY2VscIEbhRuPG5QbYQBsAACguiIAAWdyiRuNG2UAcgDzACMQ4wCCG2EicmhrAACgFyryIW9kAKA8KgACY2dwdJ8boRukG6gbeQBRZG8AbgAvYWYAAOA12FrdYQC5Y3UAZQBzAHQAO4C/AL9AAAFjabUbuRtyAADgNdi+3G4AAKIIIkVkc3bCG8QbyBvQAwCg+SJvAHQAAKD1Inag9CIAoPMiaaBiIOwhZGUpYesB1hsAANkbYwB5AFZkbAA7gO8A70AAA2NmbW9zdeYb7hvyG/Ub+hsFHAABaXnqG+0bcgBjADVhOWRyAADgNdgn3eEhdGg3YnAAZgAA4DXYW93jAf8bAAADHHIAAOA12L/c8iFjeVhk6yFjeVRkAARhY2ZnaGpvcxUcGhwiHCYcKhwtHDAcNRzwIXBhdqC6A/BjAAFleR4cIRzkIWlsN2E6ZHIAAOA12CjdciJlZW4AOGFjAHkARWRjAHkAXGRwAGYAAOA12FzdYwByAADgNdjA3IALQUJFSGFiY2RlZmdoamxtbm9wcnN0dXYAXhxtHHEcdRx5HN8cBx0dHTwd3B3tHfEdAR4EHh0eLB5FHrwewx7hHgkfPR9LH4ABYXJ0AGQcZxxpHHIA8gBvB/IAxQLhIWlsAKAbKeEhcnIAoA4pZ6BmIgCgiyphAHIAAKBiKWMJjRwAAJAcAACVHAAAAAAAAAAAAACZHJwcAACmHKgcrRwAANIc9SF0ZTph7SJwdHl2AKC0KXIAYQDuAFoG4iFkYbtjZwAAoegnZGyhHKMcAKCRKeUAiwYAoIUqdQBvADuAqwCrQHIAgKOQIWJmaGxwc3QAuhy/HMIcxBzHHMoczhxmoOQhcwAAoB8pcwAAoB0p6wCyGnAAAKCrIWwAAKA5KWkAbQAAoHMpbAAAoKIhAKGrKmFl1hzaHGkAbAAAoBkpc6CtKgDgrSoA/oABYWJyAOUc6RztHHIAcgAAoAwpcgBrAACgcicAAWFr8Rz4HGMAAAFla/Yc9xx7YFtgAAFlc/wc/hwAoIspbAAAAWR1Ax0FHQCgjykAoI0pAAJhZXV5Dh0RHRodHB3yIW9uPmEAAWRpFR0YHWkAbAA8YewAowbiAPccO2QAAmNxcnMkHScdLB05HWEAAKA2KXUAbwDyoBwgqhEAAWR1MB00HeghYXIAoGcpcyJoYXIAAKBLKWgAAKCyIQCiZCJmZ3FzRB1FB5Qdnh10AIACYWhscnQATh1WHWUdbB2NHXIicm93AHSgkCFhAOkAzxxhI3Jwb29uAAABZHVeHWId7yF3bgCgvSFwAACgvCHlJGZ0YXJyb3dzAKDHIWkiZ2h0AIABYWhzAHUdex2DHXIicm93APOglCGdBmEAcgBwAG8AbwBuAPMAzgtxAHUAaQBnAGEAcgByAG8A9wBlGugkcmVldGltZXMAoMsi8aFkIk0HAACaHWwAYQBuAPQAXgcAon0qY2Rnc6YdqR2xHbcdYwAAoKgqbwB0AG+gfypyoIEqAKCDKmXg2iIA/nMAAKCTKoACYWRlZ3MAwB3GHcod1h3ZHXAAcAByAG8A+ACmHG8AdAAAoNYicQAAAWdxzx3SHXQA8gBGB2cAdADyAHQcdADyAFMHaQDtAGMHgAFpbHIA4h3mHeod8yFodACgfClvAG8A8gDKBgDgNdgp3UWgdiIAoJEqYQH1Hf4dcgAAAWR1YB35HWygvCEAoGopbABrAACghCVjAHkAWWQAomoiYWNodAweDx4VHhkecgDyAGsdbwByAG4AZQDyAGAW4SFyZACgaylyAGkAAKD6JQABaW8hHiQe5CFvdEBh9SFzdGGgsCPjIWhlAKCwIwACRWFlczMeNR48HkEeAKBoInAAcKCJKvIhb3gAoIkqcaCHKvGghyo0HmkAbQAAoOYiAARhYm5vcHR3elIeXB5fHoUelh6mHqsetB4AAW5yVh5ZHmcAAKDsJ3IAAKD9IXIA6wCwBmcAgAFsbXIAZh52Hnse5SFmdAABYXKIB2weaQBnAGgAdABhAHIAcgBvAPcAkwfhInBzdG8AoPwnaQBnAGgAdABhAHIAcgBvAPcAmgdwI2Fycm93AAABbHKNHpEeZQBmAPQAxhxpImdodAAAoKwhgAFhZmwAnB6fHqIecgAAoIUpAOA12F3ddQBzAACgLSppIm1lcwAAoDQqYQGvHrMecwB0AACgFyLhAIoOZaHKJbkeRhLuIWdlAKDKJWEAcgBsoCgAdAAAoJMpgAJhY2htdADMHs8e1R7bHt0ecgDyAJ0GbwByAG4AZQDyANYWYQByAGSgyyEAoG0pAKAOIHIAaQAAoL8iAANhY2hpcXTrHu8e1QfzHv0eBh/xIXVvAKA5IHIAAOA12MHcbQDloXIi+h4AAPweAKCNKgCgjyoAAWJ19xwBH28AcqAYIACgGiDyIW9rQmEAhDwAO2NkaGlscXJCBhcfxh0gHyQfKB8sHzEfAAFjaRsfHR8AoKYqcgAAoHkqcgBlAOUAkx3tIWVzAKDJIuEhcnIAoHYpdSJlc3QAAKB7KgABUGk1HzkfYQByAACglillocMlAgdfEnIAAAFkdUIfRx9zImhhcgAAoEop6CFhcgCgZikAAWVuTx9WH3IjdG5lcXEAAOBoIgD+xQBUHwAHRGFjZGVmaGlsbm9wc3VuH3Ifoh+rH68ftx+7H74f5h/uH/MfBwj/HwsgxCFvdACgOiIAAmNscHJ5H30fiR+eH3IAO4CvAK9AAAFldIEfgx8AoEImZaAgJ3MAZQAAoCAnc6CmIXQAbwCAoaYhZGx1AJQfmB+cH28AdwDuAHkDZQBmAPQA6gbwAOkO6yFlcgCgriUAAW95ph+qH+0hbWEAoCkqPGThIXNoAKAUIOElc3VyZWRhbmdsZQCgISJyAADgNdgq3W8AAKAnIYABY2RuAMQfyR/bH3IAbwA7gLUAtUBhoiMi0B8AANMf1x9zAPQAKxFpAHIAAKDwKm8AdAA7gLcAt0B1AHMA4qESIh4TAADjH3WgOCIAoCoqYwHqH+0fcAAAoNsq8gB+GnAAbAB1APMACAgAAWRw9x/7H+UhbHMAoKciZgAA4DXYXt0AAWN0AyAHIHIAAOA12MLc8CFvcwCgPiJsobwDECAVIPQiaW1hcACguCJhAPAAEyAADEdMUlZhYmNkZWZnaGlqbG1vcHJzdHV2dzwgRyBmIG0geSCqILgg2iDeIBEhFSEyIUMhTSFQIZwhnyHSIQAiIyKLIrEivyIUIwABZ3RAIEMgAODZIjgD9uBrItIgBwmAAWVsdABNIF8gYiBmAHQAAAFhclMgWCByInJvdwAAoM0h6SRnaHRhcnJvdwCgziEA4NgiOAP24Goi0iBfCekkZ2h0YXJyb3cAoM8hAAFEZHEgdSDhIXNoAKCvIuEhc2gAoK4igAJiY25wdACCIIYgiSCNIKIgbABhAACgByL1IXRlRGFnAADgICLSIACiSSJFaW9wlSCYIJwgniAA4HAqOANkAADgSyI4A3MASWFyAG8A+AAyCnUAcgBhoG4mbADzoG4mmwjzAa8gAACzIHAAO4CgAKBAbQBwAOXgTiI4AyoJgAJhZW91eQDBIMogzSDWINkg8AHGIAAAyCAAoEMqbwBuAEhh5CFpbEZhbgBnAGSgRyJvAHQAAOBtKjgDcAAAoEIqPWThIXNoAKATIACjYCJBYWRxc3jpIO0g+SD+IAIhDCFyAHIAAKDXIXIAAAFocvIg9SBrAACgJClvoJch9wAGD28AdAAA4FAiOAN1AGkA9gC7CAABZWkGIQohYQByAACgKCntAN8I6SFzdPOgBCLlCHIAAOA12CvdAAJFZXN0/wgcISshLiHxoXEiIiEAABMJ8aFxIgAJAAAnIWwAYQBuAPQAEwlpAO0AGQlyoG8iAKBvIoABQWFwADghOyE/IXIA8gBeIHIAcgAAoK4hYQByAACg8ipzogsiSiEAAAAAxwtkoPwiAKD6ImMAeQBaZIADQUVhZGVzdABcIV8hYiFmIWkhkyGWIXIA8gBXIADgZiI4A3IAcgAAoJohcgAAoCUggKFwImZxcwBwIYQhjiF0AAABYXJ1IXohcgByAG8A9wBlIWkAZwBoAHQAYQByAHIAbwD3AD4h8aFwImAhAACKIWwAYQBuAPQAZwlz4H0qOAMAoG4iaQDtAG0JcqBuImkA5aDqIkUJaQDkADoKAAFwdKMhpyFmAADgNdhf3YCBrAA7aW4AriGvIcchrEBuAIChCSJFZHYAtyG6Ib8hAOD5IjgDbwB0AADg9SI4A+EB1gjEIcYhAKD3IgCg9iJpAHagDCLhAagJzyHRIQCg/iIAoP0igAFhb3IA2CHsIfEhcgCAoSYiYXN0AOAh5SHpIWwAbABlAOwAywhsAADg/SrlIADgAiI4A2wiaW50AACgFCrjoYAi9yEAAPohdQDlAJsJY+CvKjgDZaCAIvEAkwkAAkFhaXQHIgoiFyIeInIA8gBsIHIAcgAAoZshY3cRIhQiAOAzKTgDAOCdITgDZyRodGFycm93AACgmyFyAGkA5aDrIr4JgANjaGltcHF1AC8iPCJHIpwhTSJQIloigKGBImNlcgA2Iv0JOSJ1AOUABgoA4DXYw9zvIXJ0bQKdIQAAAABEImEAcgDhAOEhbQBloEEi8aBEIiYKYQDyAMsIcwB1AAABYnBWIlgi5QDUCeUA3wmAAWJjcABgInMieCKAoYQiRWVzAGci7glqIgDgxSo4A2UAdABl4IIi0iBxAPGgiCJoImMAZaCBIvEA/gmAoYUiRWVzAH8iFgqCIgDgxio4A2UAdABl4IMi0iBxAPGgiSKAIgACZ2lscpIilCKaIpwi7AAMCWwAZABlADuA8QDxQOcAWwlpI2FuZ2xlAAABbHKkIqoi5SFmdGWg6iLxAEUJaSJnaHQAZaDrIvEAvgltoL0DAKEjAGVzuCK8InIAbwAAoBYhcAAAoAcggARESGFkZ2lscnMAziLSItYi2iLeIugi7SICIw8j4SFzaACgrSLhIXJyAKAEKXAAAOBNItIg4SFzaACgrCIAAWV04iLlIgDgZSLSIADgPgDSIG4iZmluAACg3imAAUFldADzIvci+iJyAHIAAKACKQDgZCLSIHLgPADSIGkAZQAA4LQi0iAAAUF0BiMKI3IAcgAAoAMp8iFpZQDgtSLSIGkAbQAA4Dwi0iCAAUFhbgAaIx4jKiNyAHIAAKDWIXIAAAFociMjJiNrAACgIylvoJYh9wD/DuUhYXIAoCcpUxJqFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAVCMAAF4jaSN/I4IjjSOeI8AUAAAAAKYjwCMAANoj3yMAAO8jHiQvJD8kRCQAAWNzVyNsFHUAdABlADuA8wDzQAABaXlhI2cjcgBjoJoiO4D0APRAPmSAAmFiaW9zAHEjdCN3I3EBeiNzAOgAdhTsIWFjUWF2AACgOCrvIWxkAKC8KewhaWdTYQABY3KFI4kjaQByAACgvykA4DXYLN1vA5QjAAAAAJYjAACcI24A22JhAHYAZQA7gPIA8kAAoMEpAAFibaEjjAphAHIAAKC1KQACYWNpdKwjryO6I70jcgDyAFkUAAFpcrMjtiNyAACgvinvIXNzAKC7KW4A5QDZCgCgwCmAAWFlaQDFI8gjyyNjAHIATWFnAGEAyWOAAWNkbgDRI9Qj1iPyIW9uv2MAoLYpdQDzAHgBcABmAADgNdhg3YABYWVsAOQj5yPrI3IAAKC3KXIAcAAAoLkpdQDzAHwBAKMoImFkaW9zdvkj/CMPJBMkFiQbJHIA8gBeFIChXSplZm0AAyQJJAwkcgBvoDQhZgAAoDQhO4CqAKpAO4C6ALpA5yFvZgCgtiJyAACgVipsIm9wZQAAoFcqAKBbKoABY2xvACMkJSQrJPIACCRhAHMAaAA7gPgA+EBsAACgmCJpAGwBMyQ4JGQAZQA7gPUA9UBlAHMAYaCXInMAAKA2Km0AbAA7gPYA9kDiIWFyAKA9I+EKXiQAAHokAAB8JJQkAACYJKkkAAAAALUkEQsAAPAkAAAAAAQleiUAAIMlcgCAoSUiYXN0AGUkbyQBCwCBtgA7bGokayS2QGwAZQDsABgDaQJ1JAAAAAB4JG0AAKDzKgCg/Sp5AD9kcgCAAmNpbXB0AIUkiCSLJJkSjyRuAHQAJWBvAGQALmBpAGwAAKAwIOUhbmsAoDEgcgAA4DXYLd2AAWltbwCdJKAkpCR2oMYD1WNtAGEA9AD+B24AZQAAoA4m9KHAA64kAAC0JGMjaGZvcmsAAKDUItZjAAFhdbgkxCRuAAABY2u9JMIkawBooA8hAKAOIfYAaRpzAACkKwBhYmNkZW1zdNMkIRPXJNsk4STjJOck6yTjIWlyAKAjKmkAcgAAoCIqAAFvdYsW3yQAoCUqAKByKm4AO4CxALFAaQBtAACgJip3AG8AAKAnKoABaXB1APUk+iT+JO4idGludACgFSpmAADgNdhh3W4AZAA7gKMAo0CApHoiRWFjZWlub3N1ABMlFSUYJRslTCVRJVklSSV1JQCgsypwAACgtyp1AOUAPwtjoK8qgKJ6ImFjZW5zACclLSU0JTYlSSVwAHAAcgBvAPgAFyV1AHIAbAB5AGUA8QA/C/EAOAuAAWFlcwA8JUElRSXwInByb3gAoLkqcQBxAACgtSppAG0AAKDoImkA7QBEC20AZQDzoDIgIguAAUVhcwBDJVclRSXwAEAlgAFkZnAATwtfJXElgAFhbHMAZSVpJW0l7CFhcgCgLiPpIW5lAKASI/UhcmYAoBMjdKAdIu8AWQvyIWVsAKCwIgABY2l9JYElcgAA4DXYxdzIY24iY3NwAACgCCAAA2Zpb3BzdZElKxuVJZolnyWkJXIAAOA12C7dcABmAADgNdhi3XIiaW1lAACgVyBjAHIAAOA12MbcgAFhZW8AqiW6JcAldAAAAWVpryW2JXIAbgBpAG8AbgDzABkFbgB0AACgFipzAHQAZaA/APEACRj0AG0LgApBQkhhYmNkZWZoaWxtbm9wcnN0dXgA4yXyJfYl+iVpJpAmpia9JtUm5ib4JlonaCdxJ3UnnietJ7EnyCfiJ+cngAFhcnQA6SXsJe4lcgDyAJkM8gD6AuEhaWwAoBwpYQByAPIA3BVhAHIAAKBkKYADY2RlbnFydAAGJhAmEyYYJiYmKyZaJgABZXUKJg0mAOA9IjEDdABlAFVhaQDjACAN7SJwdHl2AKCzKWcAgKHpJ2RlbAAgJiImJCYAoJIpAKClKeUA9wt1AG8AO4C7ALtAcgAApZIhYWJjZmhscHN0dz0mQCZFJkcmSiZMJk4mUSZVJlgmcAAAoHUpZqDlIXMAAKAgKQCgMylzAACgHinrALka8ACVHmwAAKBFKWkAbQAAoHQpbAAAoKMhAKCdIQABYWleJmImaQBsAACgGilvAG6gNiJhAGwA8wB2C4ABYWJyAG8mciZ2JnIA8gAvEnIAawAAoHMnAAFha3omgSZjAAABZWt/JoAmfWBdYAABZXOFJocmAKCMKWwAAAFkdYwmjiYAoI4pAKCQKQACYWV1eZcmmiajJqUm8iFvbllhAAFkaZ4moSZpAGwAV2HsAA8M4gCAJkBkAAJjbHFzrSawJrUmuiZhAACgNylkImhhcgAAoGkpdQBvAPKgHSCjAWgAAKCzIYABYWNnAMMm0iaUC2wAgKEcIWlwcwDLJs4migxuAOUAoAxhAHIA9ADaC3QAAKCtJYABaWxyANsm3ybjJvMhaHQAoH0pbwBvAPIANgwA4DXYL90AAWFv6ib1JnIAAAFkde8m8SYAoMEhbKDAIQCgbCl2oMED8WOAAWducwD+Jk4nUCdoAHQAAANhaGxyc3QKJxInISc1Jz0nRydyInJvdwB0oJIhYQDpAFYmYSNycG9vbgAAAWR1GiceJ28AdwDuAPAmcAAAoMAh5SFmdAABYWgnJy0ncgByAG8AdwDzAAkMYQByAHAAbwBvAG4A8wATBGklZ2h0YXJyb3dzAACgySFxAHUAaQBnAGEAcgByAG8A9wBZJugkcmVldGltZXMAoMwiZwDaYmkAbgBnAGQAbwB0AHMAZQDxABwYgAFhaG0AYCdjJ2YncgDyAAkMYQDyABMEAKAPIG8idXN0AGGgsSPjIWhlAKCxI+0haWQAoO4qAAJhYnB0fCeGJ4knmScAAW5ygCeDJ2cAAKDtJ3IAAKD+IXIA6wAcDIABYWZsAI8nkieVJ3IAAKCGKQDgNdhj3XUAcwAAoC4qaSJtZXMAAKA1KgABYXCiJ6gncgBnoCkAdAAAoJQp7yJsaW50AKASKmEAcgDyADwnAAJhY2hxuCe8J6EMwCfxIXVvAKA6IHIAAOA12MfcAAFidYAmxCdvAPKgGSCoAYABaGlyAM4n0ifWJ3IAZQDlAE0n7SFlcwCgyiJpAIChuSVlZmwAXAxjEt4n9CFyaQCgzinsInVoYXIAoGgpAKAeIWENBSgJKA0oSyhVKIYoAACLKLAoAAAAAOMo5ygAABApJCkxKW0pcSmHKaYpAACYKgAAAACxKmMidXRlAFthcQB1AO8ABR+ApHsiRWFjZWlucHN5ABwoHignKCooLygyKEEoRihJKACgtCrwASMoAAAlKACguCpvAG4AYWF1AOUAgw1koLAqaQBsAF9hcgBjAF1hgAFFYXMAOCg6KD0oAKC2KnAAAKC6KmkAbQAAoOki7yJsaW50AKATKmkA7QCIDUFkbwB0AGKixSKRFgAAAABTKACgZiqAA0FhY21zdHgAYChkKG8ocyh1KHkogihyAHIAAKDYIXIAAAFocmkoayjrAJAab6CYIfcAzAd0ADuApwCnQGkAO2D3IWFyAKApKW0AAAFpbn4ozQBuAHUA8wDOAHQAAKA2J3IA7+A12DDdIxkAAmFjb3mRKJUonSisKHIAcAAAoG8mAAFoeZkonChjAHkASWRIZHIAdABtAqUoAAAAAKgoaQDkAFsPYQByAGEA7ABsJDuArQCtQAABZ22zKLsobQBhAAChwwNmdroouijCY4CjPCJkZWdsbnByAMgozCjPKNMo1yjaKN4obwB0AACgairxoEMiCw5FoJ4qAKCgKkWgnSoAoJ8qZQAAoEYi7CF1cwCgJCrhIXJyAKByKWEAcgDyAPwMAAJhZWl07Sj8KAEpCCkAAWxz8Sj4KGwAcwBlAHQAbQDpAH8oaABwAACgMyrwImFyc2wAoOQpAAFkbFoPBSllAACgIyNloKoqc6CsKgDgrCoA/oABZmxwABUpGCkfKfQhY3lMZGKgLwBhoMQpcgAAoD8jZgAA4DXYZN1hAAABZHIoKRcDZQBzAHWgYCZpAHQAAKBgJoABY3N1ADYpRilhKQABYXU6KUApcABzoJMiAOCTIgD+cABzoJQiAOCUIgD+dQAAAWJwSylWKQChjyJlcz4NUCllAHQAZaCPIvEAPw0AoZAiZXNIDVspZQB0AGWgkCLxAEkNAKGhJWFmZilbBHIAZQFrKVwEAKChJWEAcgDyAAMNAAJjZW10dyl7KX8pgilyAADgNdjI3HQAbQDuAM4AaQDsAAYpYQByAOYAVw0AAWFyiimOKXIA5qAGJhESAAFhbpIpoylpImdodAAAAWVwmSmgKXAAcwBpAGwAbwDuANkXaADpAKAkcwCvYIACYmNtbnAArin8KY4NJSooKgCkgiJFZGVtbnByc7wpvinCKcgpzCnUKdgp3CkAoMUqbwB0AACgvSpkoIYibwB0AACgwyr1IWx0AKDBKgABRWXQKdIpAKDLKgCgiiLsIXVzAKC/KuEhcnIAoHkpgAFlaXUA4inxKfQpdAAAoYIiZW7oKewpcQDxoIYivSllAHEA8aCKItEpbQAAoMcqAAFicPgp+ikAoNUqAKDTKmMAgKJ7ImFjZW5zAAcqDSoUKhYqRihwAHAAcgBvAPgAIyh1AHIAbAB5AGUA8QCDDfEAfA2AAWFlcwAcKiIqPShwAHAAcgBvAPgAPChxAPEAOShnAACgaiYApoMiMTIzRWRlaGxtbnBzPCo/KkIqRSpHKlIqWCpjKmcqaypzKncqO4C5ALlAO4CyALJAO4CzALNAAKDGKgABb3NLKk4qdAAAoL4qdQBiAACg2CpkoIcibwB0AACgxCpzAAABb3VdKmAqbAAAoMknYgAAoNcq4SFycgCgeyn1IWx0AKDCKgABRWVvKnEqAKDMKgCgiyLsIXVzAKDAKoABZWl1AH0qjCqPKnQAAKGDImVugyqHKnEA8aCHIkYqZQBxAPGgiyJwKm0AAKDIKgABYnCTKpUqAKDUKgCg1iqAAUFhbgCdKqEqrCpyAHIAAKDZIXIAAAFocqYqqCrrAJUab6CZIfcAxQf3IWFyAKAqKWwAaQBnADuA3wDfQOELzyrZKtwq6SrsKvEqAAD1KjQrAAAAAAAAAAAAAEwrbCsAAHErvSsAAAAAAADRK3IC1CoAAAAA2CrnIWV0AKAWI8RjcgDrAOUKgAFhZXkA4SrkKucq8iFvbmVh5CFpbGNhQmRvAPQAIg5sInJlYwAAoBUjcgAA4DXYMd0AAmVpa2/7KhIrKCsuK/IBACsAAAkrZQAAATRm6g0EK28AcgDlAOsNYQBzorgDECsAAAAAEit5AG0A0WMAAWNuFislK2sAAAFhcxsrIStwAHAAcgBvAPgAFw5pAG0AAKA8InMA8AD9DQABYXMsKyEr8AAXDnIAbgA7gP4A/kDsATgrOyswG2QA5QBnAmUAcwCAgdcAO2JkAEMrRCtJK9dAYaCgInIAAKAxKgCgMCqAAWVwcwBRK1MraSvhAAkh4qKkIlsrXysAAAAAYytvAHQAAKA2I2kAcgAAoPEqb+A12GXdcgBrAACg2irhAHgociJpbWUAAKA0IIABYWlwAHYreSu3K2QA5QC+DYADYWRlbXBzdACFK6MrmiunK6wrsCuzK24iZ2xlAACitSVkbHFykCuUK5ornCvvIXduAKC/JeUhZnRloMMl8QACBwCgXCJpImdodABloLkl8QBdDG8AdAAAoOwlaSJudXMAAKA6KuwhdXMAoDkqYgAAoM0p6SFtZQCgOyrlInppdW0AoOIjgAFjaHQAwivKK80rAAFyecYrySsA4DXYydxGZGMAeQBbZPIhb2tnYQABaW/UK9creAD0ANERaCJlYWQAAAFsct4r5ytlAGYAdABhAHIAcgBvAPcAXQbpJGdodGFycm93AKCgIQAJQUhhYmNkZmdobG1vcHJzdHV3CiwNLBEsHSwnLDEsQCxLLFIsYix6LIQsjyzLLOgs7Sz/LAotcgDyAAkDYQByAACgYykAAWNyFSwbLHUAdABlADuA+gD6QPIACQ1yAOMBIywAACUseQBeZHYAZQBtYQABaXkrLDAscgBjADuA+wD7QENkgAFhYmgANyw6LD0scgDyANEO7CFhY3FhYQDyAOAOAAFpckQsSCzzIWh0AKB+KQDgNdgy3XIAYQB2AGUAO4D5APlAYQFWLF8scgAAAWxyWixcLACgvyEAoL4hbABrAACggCUAAWN0Zix2LG8CbCwAAAAAcyxyAG4AZaAcI3IAAKAcI28AcAAAoA8jcgBpAACg+CUAAWFsfiyBLGMAcgBrYTuAqACoQAABZ3CILIssbwBuAHNhZgAA4DXYZt0AA2FkaGxzdZksniynLLgsuyzFLHIAcgBvAPcACQ1vAHcAbgBhAHIAcgBvAPcA2A5hI3Jwb29uAAABbHKvLLMsZQBmAPQAWyxpAGcAaAD0AF0sdQDzAKYOaQAAocUDaGzBLMIs0mNvAG4AxWPwI2Fycm93cwCgyCGAAWNpdADRLOEs5CxvAtcsAAAAAN4scgBuAGWgHSNyAACgHSNvAHAAAKAOI24AZwBvYXIAaQAAoPklYwByAADgNdjK3IABZGlyAPMs9yz6LG8AdAAAoPAi7CFkZWlhaQBmoLUlAKC0JQABYW0DLQYtcgDyAMosbAA7gPwA/EDhIm5nbGUAoKcpgAdBQkRhY2RlZmxub3Byc3oAJy0qLTAtNC2bLZ0toS2/LcMtxy3TLdgt3C3gLfwtcgDyABADYQByAHag6CoAoOkqYQBzAOgA/gIAAW5yOC08LechcnQAoJwpgANla25wcnN0AJkpSC1NLVQtXi1iLYItYQBwAHAA4QAaHG8AdABoAGkAbgDnAKEXgAFoaXIAoSmzJFotbwBwAPQAdCVooJUh7wD4JgABaXVmLWotZwBtAOEAuygAAWJwbi14LXMjZXRuZXEAceCKIgD+AODLKgD+cyNldG5lcQBx4IsiAP4A4MwqAP4AAWhyhi2KLWUAdADhABIraSNhbmdsZQAAAWxyki2WLeUhZnQAoLIiaSJnaHQAAKCzInkAMmThIXNoAKCiIoABZWxyAKcttC24LWKiKCKuLQAAAACyLWEAcgAAoLsicQAAoFoi7CFpcACg7iIAAWJ0vC1eD2EA8gBfD3IAAOA12DPddAByAOkAlS1zAHUAAAFicM0t0C0A4IIi0iAA4IMi0iBwAGYAAOA12GfdcgBvAPAAWQt0AHIA6QCaLQABY3XkLegtcgAA4DXYy9wAAWJw7C30LW4AAAFFZXUt8S0A4IoiAP5uAAABRWV/LfktAOCLIgD+6SJnemFnAKCaKYADY2Vmb3BycwANLhAuJS4pLiMuLi40LukhcmN1YQABZGkULiEuAAFiZxguHC5hAHIAAKBfKmUAcaAnIgCgWSLlIXJwAKAYIXIAAOA12DTdcABmAADgNdho3WWgQCJhAHQA6ABqD2MAcgAA4DXYzNzjCuQRUC4AAFQuAABYLmIuAAAAAGMubS5wLnQuAAAAAIguki4AAJouJxIqEnQAcgDpAB0ScgAA4DXYNd0AAUFhWy5eLnIA8gDnAnIA8gCTB75jAAFBYWYuaS5yAPIA4AJyAPIAjAdhAPAAeh5pAHMAAKD7IoABZHB0APgReS6DLgABZmx9LoAuAOA12GnddQDzAP8RaQBtAOUABBIAAUFhiy6OLnIA8gDuAnIA8gCaBwABY3GVLgoScgAA4DXYzdwAAXB0nS6hLmwAdQDzACUScgDpACASAARhY2VmaW9zdbEuvC7ELsguzC7PLtQu2S5jAAABdXm2LrsudABlADuA/QD9QE9kAAFpecAuwy5yAGMAd2FLZG4AO4ClAKVAcgAA4DXYNt1jAHkAV2RwAGYAAOA12GrdYwByAADgNdjO3AABY23dLt8ueQBOZGwAO4D/AP9AAAVhY2RlZmhpb3N38y73Lv8uAi8MLxAvEy8YLx0vIi9jInV0ZQB6YQABYXn7Lv4u8iFvbn5hN2RvAHQAfGEAAWV0Bi8KL3QAcgDmAB8QYQC2Y3IAAOA12DfdYwB5ADZk5yJyYXJyAKDdIXAAZgAA4DXYa91jAHIAAOA12M/cAAFqbiYvKC8AoA0gagAAoAwg");

// node_modules/entities/dist/internal/bin-trie-flags.js
var BinTrieFlags;
(function(BinTrieFlags2) {
  BinTrieFlags2[BinTrieFlags2["VALUE_LENGTH"] = 49152] = "VALUE_LENGTH";
  BinTrieFlags2[BinTrieFlags2["FLAG13"] = 8192] = "FLAG13";
  BinTrieFlags2[BinTrieFlags2["BRANCH_LENGTH"] = 8064] = "BRANCH_LENGTH";
  BinTrieFlags2[BinTrieFlags2["JUMP_TABLE"] = 127] = "JUMP_TABLE";
})(BinTrieFlags || (BinTrieFlags = {}));

// node_modules/entities/dist/decode.js
var CharCodes;
(function(CharCodes2) {
  CharCodes2[CharCodes2["NUM"] = 35] = "NUM";
  CharCodes2[CharCodes2["SEMI"] = 59] = "SEMI";
  CharCodes2[CharCodes2["EQUALS"] = 61] = "EQUALS";
  CharCodes2[CharCodes2["ZERO"] = 48] = "ZERO";
  CharCodes2[CharCodes2["NINE"] = 57] = "NINE";
  CharCodes2[CharCodes2["LOWER_A"] = 97] = "LOWER_A";
  CharCodes2[CharCodes2["LOWER_F"] = 102] = "LOWER_F";
  CharCodes2[CharCodes2["LOWER_X"] = 120] = "LOWER_X";
  CharCodes2[CharCodes2["LOWER_Z"] = 122] = "LOWER_Z";
  CharCodes2[CharCodes2["UPPER_A"] = 65] = "UPPER_A";
  CharCodes2[CharCodes2["UPPER_F"] = 70] = "UPPER_F";
  CharCodes2[CharCodes2["UPPER_Z"] = 90] = "UPPER_Z";
})(CharCodes || (CharCodes = {}));
var TO_LOWER_BIT = 32;
function isNumber(code) {
  return code >= CharCodes.ZERO && code <= CharCodes.NINE;
}
function isHexadecimalCharacter(code) {
  return code >= CharCodes.UPPER_A && code <= CharCodes.UPPER_F || code >= CharCodes.LOWER_A && code <= CharCodes.LOWER_F;
}
function isAsciiAlphaNumeric(code) {
  return code >= CharCodes.UPPER_A && code <= CharCodes.UPPER_Z || code >= CharCodes.LOWER_A && code <= CharCodes.LOWER_Z || isNumber(code);
}
function isEntityInAttributeInvalidEnd(code) {
  return code === CharCodes.EQUALS || isAsciiAlphaNumeric(code);
}
var EntityDecoderState;
(function(EntityDecoderState2) {
  EntityDecoderState2[EntityDecoderState2["EntityStart"] = 0] = "EntityStart";
  EntityDecoderState2[EntityDecoderState2["NumericStart"] = 1] = "NumericStart";
  EntityDecoderState2[EntityDecoderState2["NumericDecimal"] = 2] = "NumericDecimal";
  EntityDecoderState2[EntityDecoderState2["NumericHex"] = 3] = "NumericHex";
  EntityDecoderState2[EntityDecoderState2["NamedEntity"] = 4] = "NamedEntity";
})(EntityDecoderState || (EntityDecoderState = {}));
var DecodingMode;
(function(DecodingMode2) {
  DecodingMode2[DecodingMode2["Legacy"] = 0] = "Legacy";
  DecodingMode2[DecodingMode2["Strict"] = 1] = "Strict";
  DecodingMode2[DecodingMode2["Attribute"] = 2] = "Attribute";
})(DecodingMode || (DecodingMode = {}));
var EntityDecoder = class {
  decodeTree;
  emitCodePoint;
  errors;
  constructor(decodeTree, emitCodePoint, errors) {
    this.decodeTree = decodeTree;
    this.emitCodePoint = emitCodePoint;
    this.errors = errors;
  }
  /** The current state of the decoder. */
  state = EntityDecoderState.EntityStart;
  /** Characters that were consumed while parsing an entity. */
  consumed = 1;
  /**
   * The result of the entity.
   *
   * Either the result index of a numeric entity, or the codepoint of a
   * numeric entity.
   */
  result = 0;
  /** The current index in the decode tree. */
  treeIndex = 0;
  /** The number of characters that were consumed in excess. */
  excess = 1;
  /** The mode in which the decoder is operating. */
  decodeMode = DecodingMode.Strict;
  /** The number of characters that have been consumed in the current run. */
  runConsumed = 0;
  /**
   * Resets the instance to make it reusable.
   * @param decodeMode Entity decoding mode to use.
   */
  startEntity(decodeMode) {
    this.decodeMode = decodeMode;
    this.state = EntityDecoderState.EntityStart;
    this.result = 0;
    this.treeIndex = 0;
    this.excess = 1;
    this.consumed = 1;
    this.runConsumed = 0;
  }
  /**
   * Write an entity to the decoder. This can be called multiple times with partial entities.
   * If the entity is incomplete, the decoder will return -1.
   *
   * Mirrors the implementation of `getDecoder`, but with the ability to stop decoding if the
   * entity is incomplete, and resume when the next string is written.
   * @param input The string containing the entity (or a continuation of the entity).
   * @param offset The offset at which the entity begins. Should be 0 if this is not the first call.
   * @returns The number of characters that were consumed, or -1 if the entity is incomplete.
   */
  write(input, offset) {
    switch (this.state) {
      case EntityDecoderState.EntityStart: {
        if (input.charCodeAt(offset) === CharCodes.NUM) {
          this.state = EntityDecoderState.NumericStart;
          this.consumed += 1;
          return this.stateNumericStart(input, offset + 1);
        }
        this.state = EntityDecoderState.NamedEntity;
        return this.stateNamedEntity(input, offset);
      }
      case EntityDecoderState.NumericStart: {
        return this.stateNumericStart(input, offset);
      }
      case EntityDecoderState.NumericDecimal: {
        return this.stateNumericDecimal(input, offset);
      }
      case EntityDecoderState.NumericHex: {
        return this.stateNumericHex(input, offset);
      }
      case EntityDecoderState.NamedEntity: {
        return this.stateNamedEntity(input, offset);
      }
    }
  }
  /**
   * Switches between the numeric decimal and hexadecimal states.
   *
   * Equivalent to the `Numeric character reference state` in the HTML spec.
   * @param input The string containing the entity (or a continuation of the entity).
   * @param offset The current offset.
   * @returns The number of characters that were consumed, or -1 if the entity is incomplete.
   */
  stateNumericStart(input, offset) {
    if (offset >= input.length) {
      return -1;
    }
    if ((input.charCodeAt(offset) | TO_LOWER_BIT) === CharCodes.LOWER_X) {
      this.state = EntityDecoderState.NumericHex;
      this.consumed += 1;
      return this.stateNumericHex(input, offset + 1);
    }
    this.state = EntityDecoderState.NumericDecimal;
    return this.stateNumericDecimal(input, offset);
  }
  /**
   * Parses a hexadecimal numeric entity.
   *
   * Equivalent to the `Hexademical character reference state` in the HTML spec.
   * @param input The string containing the entity (or a continuation of the entity).
   * @param offset The current offset.
   * @returns The number of characters that were consumed, or -1 if the entity is incomplete.
   */
  stateNumericHex(input, offset) {
    while (offset < input.length) {
      const char = input.charCodeAt(offset);
      if (isNumber(char) || isHexadecimalCharacter(char)) {
        const digit = char <= CharCodes.NINE ? char - CharCodes.ZERO : (char | TO_LOWER_BIT) - CharCodes.LOWER_A + 10;
        this.result = this.result * 16 + digit;
        this.consumed++;
        offset++;
      } else {
        return this.emitNumericEntity(char, 3);
      }
    }
    return -1;
  }
  /**
   * Parses a decimal numeric entity.
   *
   * Equivalent to the `Decimal character reference state` in the HTML spec.
   * @param input The string containing the entity (or a continuation of the entity).
   * @param offset The current offset.
   * @returns The number of characters that were consumed, or -1 if the entity is incomplete.
   */
  stateNumericDecimal(input, offset) {
    while (offset < input.length) {
      const char = input.charCodeAt(offset);
      if (isNumber(char)) {
        this.result = this.result * 10 + (char - CharCodes.ZERO);
        this.consumed++;
        offset++;
      } else {
        return this.emitNumericEntity(char, 2);
      }
    }
    return -1;
  }
  /**
   * Validate and emit a numeric entity.
   *
   * Implements the logic from the `Hexademical character reference start
   * state` and `Numeric character reference end state` in the HTML spec.
   * @param lastCp The last code point of the entity. Used to see if the
   *               entity was terminated with a semicolon.
   * @param expectedLength The minimum number of characters that should be
   *                       consumed. Used to validate that at least one digit
   *                       was consumed.
   * @returns The number of characters that were consumed.
   */
  emitNumericEntity(lastCp, expectedLength) {
    if (this.consumed <= expectedLength) {
      this.errors?.absenceOfDigitsInNumericCharacterReference(this.consumed);
      return 0;
    }
    if (lastCp === CharCodes.SEMI) {
      this.consumed += 1;
    } else if (this.decodeMode === DecodingMode.Strict) {
      return 0;
    }
    this.emitCodePoint(replaceCodePoint(this.result), this.consumed);
    if (this.errors) {
      if (lastCp !== CharCodes.SEMI) {
        this.errors.missingSemicolonAfterCharacterReference();
      }
      this.errors.validateNumericCharacterReference(this.result);
    }
    return this.consumed;
  }
  /**
   * Parses a named entity.
   *
   * Equivalent to the `Named character reference state` in the HTML spec.
   * @param input The string containing the entity (or a continuation of the entity).
   * @param offset The current offset.
   * @returns The number of characters that were consumed, or -1 if the entity is incomplete.
   */
  stateNamedEntity(input, offset) {
    const { decodeTree } = this;
    let current = decodeTree[this.treeIndex];
    let valueLength = (current & BinTrieFlags.VALUE_LENGTH) >> 14;
    while (offset < input.length) {
      if (valueLength === 0 && (current & BinTrieFlags.FLAG13) !== 0) {
        const runLength = (current & BinTrieFlags.BRANCH_LENGTH) >> 7;
        if (this.runConsumed === 0) {
          const firstChar = current & BinTrieFlags.JUMP_TABLE;
          if (input.charCodeAt(offset) !== firstChar) {
            return this.result === 0 ? 0 : this.emitNotTerminatedNamedEntity();
          }
          offset++;
          this.excess++;
          this.runConsumed++;
        }
        while (this.runConsumed < runLength) {
          if (offset >= input.length) {
            return -1;
          }
          const charIndexInPacked = this.runConsumed - 1;
          const packedWord = decodeTree[this.treeIndex + 1 + (charIndexInPacked >> 1)];
          const expectedChar = charIndexInPacked % 2 === 0 ? packedWord & 255 : packedWord >> 8 & 255;
          if (input.charCodeAt(offset) !== expectedChar) {
            this.runConsumed = 0;
            return this.result === 0 ? 0 : this.emitNotTerminatedNamedEntity();
          }
          offset++;
          this.excess++;
          this.runConsumed++;
        }
        this.runConsumed = 0;
        this.treeIndex += 1 + (runLength >> 1);
        current = decodeTree[this.treeIndex];
        valueLength = (current & BinTrieFlags.VALUE_LENGTH) >> 14;
      }
      if (offset >= input.length)
        break;
      const char = input.charCodeAt(offset);
      if (char === CharCodes.SEMI && valueLength !== 0 && (current & BinTrieFlags.FLAG13) !== 0) {
        return this.emitNamedEntityData(this.treeIndex, valueLength, this.consumed + this.excess);
      }
      this.treeIndex = determineBranch(decodeTree, current, this.treeIndex + Math.max(1, valueLength), char);
      if (this.treeIndex < 0) {
        return this.result === 0 || // If we are parsing an attribute
        this.decodeMode === DecodingMode.Attribute && // We shouldn't have consumed any characters after the entity,
        (valueLength === 0 || // And there should be no invalid characters.
        isEntityInAttributeInvalidEnd(char)) ? 0 : this.emitNotTerminatedNamedEntity();
      }
      current = decodeTree[this.treeIndex];
      valueLength = (current & BinTrieFlags.VALUE_LENGTH) >> 14;
      if (valueLength !== 0) {
        if (char === CharCodes.SEMI) {
          return this.emitNamedEntityData(this.treeIndex, valueLength, this.consumed + this.excess);
        }
        if (this.decodeMode !== DecodingMode.Strict && (current & BinTrieFlags.FLAG13) === 0) {
          this.result = this.treeIndex;
          this.consumed += this.excess;
          this.excess = 0;
        }
      }
      offset++;
      this.excess++;
    }
    return -1;
  }
  /**
   * Emit a named entity that was not terminated with a semicolon.
   * @returns The number of characters consumed.
   */
  emitNotTerminatedNamedEntity() {
    const { result, decodeTree } = this;
    const valueLength = (decodeTree[result] & BinTrieFlags.VALUE_LENGTH) >> 14;
    this.emitNamedEntityData(result, valueLength, this.consumed);
    this.errors?.missingSemicolonAfterCharacterReference();
    return this.consumed;
  }
  /**
   * Emit a named entity.
   * @param result The index of the entity in the decode tree.
   * @param valueLength The number of bytes in the entity.
   * @param consumed The number of characters consumed.
   * @returns The number of characters consumed.
   */
  emitNamedEntityData(result, valueLength, consumed) {
    const { decodeTree } = this;
    this.emitCodePoint(valueLength === 1 ? decodeTree[result] & ~(BinTrieFlags.VALUE_LENGTH | BinTrieFlags.FLAG13) : decodeTree[result + 1], consumed);
    if (valueLength === 3) {
      this.emitCodePoint(decodeTree[result + 2], consumed);
    }
    return consumed;
  }
  /**
   * Signal to the parser that the end of the input was reached.
   *
   * Remaining data will be emitted and relevant errors will be produced.
   * @returns The number of characters consumed.
   */
  end() {
    switch (this.state) {
      case EntityDecoderState.NamedEntity: {
        return this.result !== 0 && (this.decodeMode !== DecodingMode.Attribute || this.result === this.treeIndex) ? this.emitNotTerminatedNamedEntity() : 0;
      }
      // Otherwise, emit a numeric entity if we have one.
      case EntityDecoderState.NumericDecimal: {
        return this.emitNumericEntity(0, 2);
      }
      case EntityDecoderState.NumericHex: {
        return this.emitNumericEntity(0, 3);
      }
      case EntityDecoderState.NumericStart: {
        this.errors?.absenceOfDigitsInNumericCharacterReference(this.consumed);
        return 0;
      }
      case EntityDecoderState.EntityStart: {
        return 0;
      }
    }
  }
};
function determineBranch(decodeTree, current, nodeIndex, char) {
  const branchCount = (current & BinTrieFlags.BRANCH_LENGTH) >> 7;
  const jumpOffset = current & BinTrieFlags.JUMP_TABLE;
  if (branchCount === 0) {
    return jumpOffset !== 0 && char === jumpOffset ? nodeIndex : -1;
  }
  if (jumpOffset) {
    const value = char - jumpOffset;
    return value < 0 || value >= branchCount ? -1 : decodeTree[nodeIndex + value] - 1;
  }
  const packedKeySlots = branchCount + 1 >> 1;
  let lo = 0;
  let hi = branchCount - 1;
  while (lo <= hi) {
    const mid = lo + hi >>> 1;
    const slot = mid >> 1;
    const packed = decodeTree[nodeIndex + slot];
    const midKey = packed >> (mid & 1) * 8 & 255;
    if (midKey < char) {
      lo = mid + 1;
    } else if (midKey > char) {
      hi = mid - 1;
    } else {
      return decodeTree[nodeIndex + packedKeySlots + mid];
    }
  }
  return -1;
}

// node_modules/parse5/dist/common/html.js
var NS;
(function(NS2) {
  NS2["HTML"] = "http://www.w3.org/1999/xhtml";
  NS2["MATHML"] = "http://www.w3.org/1998/Math/MathML";
  NS2["SVG"] = "http://www.w3.org/2000/svg";
  NS2["XLINK"] = "http://www.w3.org/1999/xlink";
  NS2["XML"] = "http://www.w3.org/XML/1998/namespace";
  NS2["XMLNS"] = "http://www.w3.org/2000/xmlns/";
})(NS || (NS = {}));
var ATTRS;
(function(ATTRS2) {
  ATTRS2["TYPE"] = "type";
  ATTRS2["ACTION"] = "action";
  ATTRS2["ENCODING"] = "encoding";
  ATTRS2["PROMPT"] = "prompt";
  ATTRS2["NAME"] = "name";
  ATTRS2["COLOR"] = "color";
  ATTRS2["FACE"] = "face";
  ATTRS2["SIZE"] = "size";
})(ATTRS || (ATTRS = {}));
var DOCUMENT_MODE;
(function(DOCUMENT_MODE2) {
  DOCUMENT_MODE2["NO_QUIRKS"] = "no-quirks";
  DOCUMENT_MODE2["QUIRKS"] = "quirks";
  DOCUMENT_MODE2["LIMITED_QUIRKS"] = "limited-quirks";
})(DOCUMENT_MODE || (DOCUMENT_MODE = {}));
var TAG_NAMES;
(function(TAG_NAMES2) {
  TAG_NAMES2["A"] = "a";
  TAG_NAMES2["ADDRESS"] = "address";
  TAG_NAMES2["ANNOTATION_XML"] = "annotation-xml";
  TAG_NAMES2["APPLET"] = "applet";
  TAG_NAMES2["AREA"] = "area";
  TAG_NAMES2["ARTICLE"] = "article";
  TAG_NAMES2["ASIDE"] = "aside";
  TAG_NAMES2["B"] = "b";
  TAG_NAMES2["BASE"] = "base";
  TAG_NAMES2["BASEFONT"] = "basefont";
  TAG_NAMES2["BGSOUND"] = "bgsound";
  TAG_NAMES2["BIG"] = "big";
  TAG_NAMES2["BLOCKQUOTE"] = "blockquote";
  TAG_NAMES2["BODY"] = "body";
  TAG_NAMES2["BR"] = "br";
  TAG_NAMES2["BUTTON"] = "button";
  TAG_NAMES2["CAPTION"] = "caption";
  TAG_NAMES2["CENTER"] = "center";
  TAG_NAMES2["CODE"] = "code";
  TAG_NAMES2["COL"] = "col";
  TAG_NAMES2["COLGROUP"] = "colgroup";
  TAG_NAMES2["DD"] = "dd";
  TAG_NAMES2["DESC"] = "desc";
  TAG_NAMES2["DETAILS"] = "details";
  TAG_NAMES2["DIALOG"] = "dialog";
  TAG_NAMES2["DIR"] = "dir";
  TAG_NAMES2["DIV"] = "div";
  TAG_NAMES2["DL"] = "dl";
  TAG_NAMES2["DT"] = "dt";
  TAG_NAMES2["EM"] = "em";
  TAG_NAMES2["EMBED"] = "embed";
  TAG_NAMES2["FIELDSET"] = "fieldset";
  TAG_NAMES2["FIGCAPTION"] = "figcaption";
  TAG_NAMES2["FIGURE"] = "figure";
  TAG_NAMES2["FONT"] = "font";
  TAG_NAMES2["FOOTER"] = "footer";
  TAG_NAMES2["FOREIGN_OBJECT"] = "foreignObject";
  TAG_NAMES2["FORM"] = "form";
  TAG_NAMES2["FRAME"] = "frame";
  TAG_NAMES2["FRAMESET"] = "frameset";
  TAG_NAMES2["H1"] = "h1";
  TAG_NAMES2["H2"] = "h2";
  TAG_NAMES2["H3"] = "h3";
  TAG_NAMES2["H4"] = "h4";
  TAG_NAMES2["H5"] = "h5";
  TAG_NAMES2["H6"] = "h6";
  TAG_NAMES2["HEAD"] = "head";
  TAG_NAMES2["HEADER"] = "header";
  TAG_NAMES2["HGROUP"] = "hgroup";
  TAG_NAMES2["HR"] = "hr";
  TAG_NAMES2["HTML"] = "html";
  TAG_NAMES2["I"] = "i";
  TAG_NAMES2["IMG"] = "img";
  TAG_NAMES2["IMAGE"] = "image";
  TAG_NAMES2["INPUT"] = "input";
  TAG_NAMES2["IFRAME"] = "iframe";
  TAG_NAMES2["KEYGEN"] = "keygen";
  TAG_NAMES2["LABEL"] = "label";
  TAG_NAMES2["LI"] = "li";
  TAG_NAMES2["LINK"] = "link";
  TAG_NAMES2["LISTING"] = "listing";
  TAG_NAMES2["MAIN"] = "main";
  TAG_NAMES2["MALIGNMARK"] = "malignmark";
  TAG_NAMES2["MARQUEE"] = "marquee";
  TAG_NAMES2["MATH"] = "math";
  TAG_NAMES2["MENU"] = "menu";
  TAG_NAMES2["META"] = "meta";
  TAG_NAMES2["MGLYPH"] = "mglyph";
  TAG_NAMES2["MI"] = "mi";
  TAG_NAMES2["MO"] = "mo";
  TAG_NAMES2["MN"] = "mn";
  TAG_NAMES2["MS"] = "ms";
  TAG_NAMES2["MTEXT"] = "mtext";
  TAG_NAMES2["NAV"] = "nav";
  TAG_NAMES2["NOBR"] = "nobr";
  TAG_NAMES2["NOFRAMES"] = "noframes";
  TAG_NAMES2["NOEMBED"] = "noembed";
  TAG_NAMES2["NOSCRIPT"] = "noscript";
  TAG_NAMES2["OBJECT"] = "object";
  TAG_NAMES2["OL"] = "ol";
  TAG_NAMES2["OPTGROUP"] = "optgroup";
  TAG_NAMES2["OPTION"] = "option";
  TAG_NAMES2["P"] = "p";
  TAG_NAMES2["PARAM"] = "param";
  TAG_NAMES2["PLAINTEXT"] = "plaintext";
  TAG_NAMES2["PRE"] = "pre";
  TAG_NAMES2["RB"] = "rb";
  TAG_NAMES2["RP"] = "rp";
  TAG_NAMES2["RT"] = "rt";
  TAG_NAMES2["RTC"] = "rtc";
  TAG_NAMES2["RUBY"] = "ruby";
  TAG_NAMES2["S"] = "s";
  TAG_NAMES2["SCRIPT"] = "script";
  TAG_NAMES2["SEARCH"] = "search";
  TAG_NAMES2["SECTION"] = "section";
  TAG_NAMES2["SELECT"] = "select";
  TAG_NAMES2["SOURCE"] = "source";
  TAG_NAMES2["SMALL"] = "small";
  TAG_NAMES2["SPAN"] = "span";
  TAG_NAMES2["STRIKE"] = "strike";
  TAG_NAMES2["STRONG"] = "strong";
  TAG_NAMES2["STYLE"] = "style";
  TAG_NAMES2["SUB"] = "sub";
  TAG_NAMES2["SUMMARY"] = "summary";
  TAG_NAMES2["SUP"] = "sup";
  TAG_NAMES2["TABLE"] = "table";
  TAG_NAMES2["TBODY"] = "tbody";
  TAG_NAMES2["TEMPLATE"] = "template";
  TAG_NAMES2["TEXTAREA"] = "textarea";
  TAG_NAMES2["TFOOT"] = "tfoot";
  TAG_NAMES2["TD"] = "td";
  TAG_NAMES2["TH"] = "th";
  TAG_NAMES2["THEAD"] = "thead";
  TAG_NAMES2["TITLE"] = "title";
  TAG_NAMES2["TR"] = "tr";
  TAG_NAMES2["TRACK"] = "track";
  TAG_NAMES2["TT"] = "tt";
  TAG_NAMES2["U"] = "u";
  TAG_NAMES2["UL"] = "ul";
  TAG_NAMES2["SVG"] = "svg";
  TAG_NAMES2["VAR"] = "var";
  TAG_NAMES2["WBR"] = "wbr";
  TAG_NAMES2["XMP"] = "xmp";
})(TAG_NAMES || (TAG_NAMES = {}));
var TAG_ID;
(function(TAG_ID2) {
  TAG_ID2[TAG_ID2["UNKNOWN"] = 0] = "UNKNOWN";
  TAG_ID2[TAG_ID2["A"] = 1] = "A";
  TAG_ID2[TAG_ID2["ADDRESS"] = 2] = "ADDRESS";
  TAG_ID2[TAG_ID2["ANNOTATION_XML"] = 3] = "ANNOTATION_XML";
  TAG_ID2[TAG_ID2["APPLET"] = 4] = "APPLET";
  TAG_ID2[TAG_ID2["AREA"] = 5] = "AREA";
  TAG_ID2[TAG_ID2["ARTICLE"] = 6] = "ARTICLE";
  TAG_ID2[TAG_ID2["ASIDE"] = 7] = "ASIDE";
  TAG_ID2[TAG_ID2["B"] = 8] = "B";
  TAG_ID2[TAG_ID2["BASE"] = 9] = "BASE";
  TAG_ID2[TAG_ID2["BASEFONT"] = 10] = "BASEFONT";
  TAG_ID2[TAG_ID2["BGSOUND"] = 11] = "BGSOUND";
  TAG_ID2[TAG_ID2["BIG"] = 12] = "BIG";
  TAG_ID2[TAG_ID2["BLOCKQUOTE"] = 13] = "BLOCKQUOTE";
  TAG_ID2[TAG_ID2["BODY"] = 14] = "BODY";
  TAG_ID2[TAG_ID2["BR"] = 15] = "BR";
  TAG_ID2[TAG_ID2["BUTTON"] = 16] = "BUTTON";
  TAG_ID2[TAG_ID2["CAPTION"] = 17] = "CAPTION";
  TAG_ID2[TAG_ID2["CENTER"] = 18] = "CENTER";
  TAG_ID2[TAG_ID2["CODE"] = 19] = "CODE";
  TAG_ID2[TAG_ID2["COL"] = 20] = "COL";
  TAG_ID2[TAG_ID2["COLGROUP"] = 21] = "COLGROUP";
  TAG_ID2[TAG_ID2["DD"] = 22] = "DD";
  TAG_ID2[TAG_ID2["DESC"] = 23] = "DESC";
  TAG_ID2[TAG_ID2["DETAILS"] = 24] = "DETAILS";
  TAG_ID2[TAG_ID2["DIALOG"] = 25] = "DIALOG";
  TAG_ID2[TAG_ID2["DIR"] = 26] = "DIR";
  TAG_ID2[TAG_ID2["DIV"] = 27] = "DIV";
  TAG_ID2[TAG_ID2["DL"] = 28] = "DL";
  TAG_ID2[TAG_ID2["DT"] = 29] = "DT";
  TAG_ID2[TAG_ID2["EM"] = 30] = "EM";
  TAG_ID2[TAG_ID2["EMBED"] = 31] = "EMBED";
  TAG_ID2[TAG_ID2["FIELDSET"] = 32] = "FIELDSET";
  TAG_ID2[TAG_ID2["FIGCAPTION"] = 33] = "FIGCAPTION";
  TAG_ID2[TAG_ID2["FIGURE"] = 34] = "FIGURE";
  TAG_ID2[TAG_ID2["FONT"] = 35] = "FONT";
  TAG_ID2[TAG_ID2["FOOTER"] = 36] = "FOOTER";
  TAG_ID2[TAG_ID2["FOREIGN_OBJECT"] = 37] = "FOREIGN_OBJECT";
  TAG_ID2[TAG_ID2["FORM"] = 38] = "FORM";
  TAG_ID2[TAG_ID2["FRAME"] = 39] = "FRAME";
  TAG_ID2[TAG_ID2["FRAMESET"] = 40] = "FRAMESET";
  TAG_ID2[TAG_ID2["H1"] = 41] = "H1";
  TAG_ID2[TAG_ID2["H2"] = 42] = "H2";
  TAG_ID2[TAG_ID2["H3"] = 43] = "H3";
  TAG_ID2[TAG_ID2["H4"] = 44] = "H4";
  TAG_ID2[TAG_ID2["H5"] = 45] = "H5";
  TAG_ID2[TAG_ID2["H6"] = 46] = "H6";
  TAG_ID2[TAG_ID2["HEAD"] = 47] = "HEAD";
  TAG_ID2[TAG_ID2["HEADER"] = 48] = "HEADER";
  TAG_ID2[TAG_ID2["HGROUP"] = 49] = "HGROUP";
  TAG_ID2[TAG_ID2["HR"] = 50] = "HR";
  TAG_ID2[TAG_ID2["HTML"] = 51] = "HTML";
  TAG_ID2[TAG_ID2["I"] = 52] = "I";
  TAG_ID2[TAG_ID2["IMG"] = 53] = "IMG";
  TAG_ID2[TAG_ID2["IMAGE"] = 54] = "IMAGE";
  TAG_ID2[TAG_ID2["INPUT"] = 55] = "INPUT";
  TAG_ID2[TAG_ID2["IFRAME"] = 56] = "IFRAME";
  TAG_ID2[TAG_ID2["KEYGEN"] = 57] = "KEYGEN";
  TAG_ID2[TAG_ID2["LABEL"] = 58] = "LABEL";
  TAG_ID2[TAG_ID2["LI"] = 59] = "LI";
  TAG_ID2[TAG_ID2["LINK"] = 60] = "LINK";
  TAG_ID2[TAG_ID2["LISTING"] = 61] = "LISTING";
  TAG_ID2[TAG_ID2["MAIN"] = 62] = "MAIN";
  TAG_ID2[TAG_ID2["MALIGNMARK"] = 63] = "MALIGNMARK";
  TAG_ID2[TAG_ID2["MARQUEE"] = 64] = "MARQUEE";
  TAG_ID2[TAG_ID2["MATH"] = 65] = "MATH";
  TAG_ID2[TAG_ID2["MENU"] = 66] = "MENU";
  TAG_ID2[TAG_ID2["META"] = 67] = "META";
  TAG_ID2[TAG_ID2["MGLYPH"] = 68] = "MGLYPH";
  TAG_ID2[TAG_ID2["MI"] = 69] = "MI";
  TAG_ID2[TAG_ID2["MO"] = 70] = "MO";
  TAG_ID2[TAG_ID2["MN"] = 71] = "MN";
  TAG_ID2[TAG_ID2["MS"] = 72] = "MS";
  TAG_ID2[TAG_ID2["MTEXT"] = 73] = "MTEXT";
  TAG_ID2[TAG_ID2["NAV"] = 74] = "NAV";
  TAG_ID2[TAG_ID2["NOBR"] = 75] = "NOBR";
  TAG_ID2[TAG_ID2["NOFRAMES"] = 76] = "NOFRAMES";
  TAG_ID2[TAG_ID2["NOEMBED"] = 77] = "NOEMBED";
  TAG_ID2[TAG_ID2["NOSCRIPT"] = 78] = "NOSCRIPT";
  TAG_ID2[TAG_ID2["OBJECT"] = 79] = "OBJECT";
  TAG_ID2[TAG_ID2["OL"] = 80] = "OL";
  TAG_ID2[TAG_ID2["OPTGROUP"] = 81] = "OPTGROUP";
  TAG_ID2[TAG_ID2["OPTION"] = 82] = "OPTION";
  TAG_ID2[TAG_ID2["P"] = 83] = "P";
  TAG_ID2[TAG_ID2["PARAM"] = 84] = "PARAM";
  TAG_ID2[TAG_ID2["PLAINTEXT"] = 85] = "PLAINTEXT";
  TAG_ID2[TAG_ID2["PRE"] = 86] = "PRE";
  TAG_ID2[TAG_ID2["RB"] = 87] = "RB";
  TAG_ID2[TAG_ID2["RP"] = 88] = "RP";
  TAG_ID2[TAG_ID2["RT"] = 89] = "RT";
  TAG_ID2[TAG_ID2["RTC"] = 90] = "RTC";
  TAG_ID2[TAG_ID2["RUBY"] = 91] = "RUBY";
  TAG_ID2[TAG_ID2["S"] = 92] = "S";
  TAG_ID2[TAG_ID2["SCRIPT"] = 93] = "SCRIPT";
  TAG_ID2[TAG_ID2["SEARCH"] = 94] = "SEARCH";
  TAG_ID2[TAG_ID2["SECTION"] = 95] = "SECTION";
  TAG_ID2[TAG_ID2["SELECT"] = 96] = "SELECT";
  TAG_ID2[TAG_ID2["SOURCE"] = 97] = "SOURCE";
  TAG_ID2[TAG_ID2["SMALL"] = 98] = "SMALL";
  TAG_ID2[TAG_ID2["SPAN"] = 99] = "SPAN";
  TAG_ID2[TAG_ID2["STRIKE"] = 100] = "STRIKE";
  TAG_ID2[TAG_ID2["STRONG"] = 101] = "STRONG";
  TAG_ID2[TAG_ID2["STYLE"] = 102] = "STYLE";
  TAG_ID2[TAG_ID2["SUB"] = 103] = "SUB";
  TAG_ID2[TAG_ID2["SUMMARY"] = 104] = "SUMMARY";
  TAG_ID2[TAG_ID2["SUP"] = 105] = "SUP";
  TAG_ID2[TAG_ID2["TABLE"] = 106] = "TABLE";
  TAG_ID2[TAG_ID2["TBODY"] = 107] = "TBODY";
  TAG_ID2[TAG_ID2["TEMPLATE"] = 108] = "TEMPLATE";
  TAG_ID2[TAG_ID2["TEXTAREA"] = 109] = "TEXTAREA";
  TAG_ID2[TAG_ID2["TFOOT"] = 110] = "TFOOT";
  TAG_ID2[TAG_ID2["TD"] = 111] = "TD";
  TAG_ID2[TAG_ID2["TH"] = 112] = "TH";
  TAG_ID2[TAG_ID2["THEAD"] = 113] = "THEAD";
  TAG_ID2[TAG_ID2["TITLE"] = 114] = "TITLE";
  TAG_ID2[TAG_ID2["TR"] = 115] = "TR";
  TAG_ID2[TAG_ID2["TRACK"] = 116] = "TRACK";
  TAG_ID2[TAG_ID2["TT"] = 117] = "TT";
  TAG_ID2[TAG_ID2["U"] = 118] = "U";
  TAG_ID2[TAG_ID2["UL"] = 119] = "UL";
  TAG_ID2[TAG_ID2["SVG"] = 120] = "SVG";
  TAG_ID2[TAG_ID2["VAR"] = 121] = "VAR";
  TAG_ID2[TAG_ID2["WBR"] = 122] = "WBR";
  TAG_ID2[TAG_ID2["XMP"] = 123] = "XMP";
})(TAG_ID || (TAG_ID = {}));
var TAG_NAME_TO_ID = /* @__PURE__ */ new Map([
  [TAG_NAMES.A, TAG_ID.A],
  [TAG_NAMES.ADDRESS, TAG_ID.ADDRESS],
  [TAG_NAMES.ANNOTATION_XML, TAG_ID.ANNOTATION_XML],
  [TAG_NAMES.APPLET, TAG_ID.APPLET],
  [TAG_NAMES.AREA, TAG_ID.AREA],
  [TAG_NAMES.ARTICLE, TAG_ID.ARTICLE],
  [TAG_NAMES.ASIDE, TAG_ID.ASIDE],
  [TAG_NAMES.B, TAG_ID.B],
  [TAG_NAMES.BASE, TAG_ID.BASE],
  [TAG_NAMES.BASEFONT, TAG_ID.BASEFONT],
  [TAG_NAMES.BGSOUND, TAG_ID.BGSOUND],
  [TAG_NAMES.BIG, TAG_ID.BIG],
  [TAG_NAMES.BLOCKQUOTE, TAG_ID.BLOCKQUOTE],
  [TAG_NAMES.BODY, TAG_ID.BODY],
  [TAG_NAMES.BR, TAG_ID.BR],
  [TAG_NAMES.BUTTON, TAG_ID.BUTTON],
  [TAG_NAMES.CAPTION, TAG_ID.CAPTION],
  [TAG_NAMES.CENTER, TAG_ID.CENTER],
  [TAG_NAMES.CODE, TAG_ID.CODE],
  [TAG_NAMES.COL, TAG_ID.COL],
  [TAG_NAMES.COLGROUP, TAG_ID.COLGROUP],
  [TAG_NAMES.DD, TAG_ID.DD],
  [TAG_NAMES.DESC, TAG_ID.DESC],
  [TAG_NAMES.DETAILS, TAG_ID.DETAILS],
  [TAG_NAMES.DIALOG, TAG_ID.DIALOG],
  [TAG_NAMES.DIR, TAG_ID.DIR],
  [TAG_NAMES.DIV, TAG_ID.DIV],
  [TAG_NAMES.DL, TAG_ID.DL],
  [TAG_NAMES.DT, TAG_ID.DT],
  [TAG_NAMES.EM, TAG_ID.EM],
  [TAG_NAMES.EMBED, TAG_ID.EMBED],
  [TAG_NAMES.FIELDSET, TAG_ID.FIELDSET],
  [TAG_NAMES.FIGCAPTION, TAG_ID.FIGCAPTION],
  [TAG_NAMES.FIGURE, TAG_ID.FIGURE],
  [TAG_NAMES.FONT, TAG_ID.FONT],
  [TAG_NAMES.FOOTER, TAG_ID.FOOTER],
  [TAG_NAMES.FOREIGN_OBJECT, TAG_ID.FOREIGN_OBJECT],
  [TAG_NAMES.FORM, TAG_ID.FORM],
  [TAG_NAMES.FRAME, TAG_ID.FRAME],
  [TAG_NAMES.FRAMESET, TAG_ID.FRAMESET],
  [TAG_NAMES.H1, TAG_ID.H1],
  [TAG_NAMES.H2, TAG_ID.H2],
  [TAG_NAMES.H3, TAG_ID.H3],
  [TAG_NAMES.H4, TAG_ID.H4],
  [TAG_NAMES.H5, TAG_ID.H5],
  [TAG_NAMES.H6, TAG_ID.H6],
  [TAG_NAMES.HEAD, TAG_ID.HEAD],
  [TAG_NAMES.HEADER, TAG_ID.HEADER],
  [TAG_NAMES.HGROUP, TAG_ID.HGROUP],
  [TAG_NAMES.HR, TAG_ID.HR],
  [TAG_NAMES.HTML, TAG_ID.HTML],
  [TAG_NAMES.I, TAG_ID.I],
  [TAG_NAMES.IMG, TAG_ID.IMG],
  [TAG_NAMES.IMAGE, TAG_ID.IMAGE],
  [TAG_NAMES.INPUT, TAG_ID.INPUT],
  [TAG_NAMES.IFRAME, TAG_ID.IFRAME],
  [TAG_NAMES.KEYGEN, TAG_ID.KEYGEN],
  [TAG_NAMES.LABEL, TAG_ID.LABEL],
  [TAG_NAMES.LI, TAG_ID.LI],
  [TAG_NAMES.LINK, TAG_ID.LINK],
  [TAG_NAMES.LISTING, TAG_ID.LISTING],
  [TAG_NAMES.MAIN, TAG_ID.MAIN],
  [TAG_NAMES.MALIGNMARK, TAG_ID.MALIGNMARK],
  [TAG_NAMES.MARQUEE, TAG_ID.MARQUEE],
  [TAG_NAMES.MATH, TAG_ID.MATH],
  [TAG_NAMES.MENU, TAG_ID.MENU],
  [TAG_NAMES.META, TAG_ID.META],
  [TAG_NAMES.MGLYPH, TAG_ID.MGLYPH],
  [TAG_NAMES.MI, TAG_ID.MI],
  [TAG_NAMES.MO, TAG_ID.MO],
  [TAG_NAMES.MN, TAG_ID.MN],
  [TAG_NAMES.MS, TAG_ID.MS],
  [TAG_NAMES.MTEXT, TAG_ID.MTEXT],
  [TAG_NAMES.NAV, TAG_ID.NAV],
  [TAG_NAMES.NOBR, TAG_ID.NOBR],
  [TAG_NAMES.NOFRAMES, TAG_ID.NOFRAMES],
  [TAG_NAMES.NOEMBED, TAG_ID.NOEMBED],
  [TAG_NAMES.NOSCRIPT, TAG_ID.NOSCRIPT],
  [TAG_NAMES.OBJECT, TAG_ID.OBJECT],
  [TAG_NAMES.OL, TAG_ID.OL],
  [TAG_NAMES.OPTGROUP, TAG_ID.OPTGROUP],
  [TAG_NAMES.OPTION, TAG_ID.OPTION],
  [TAG_NAMES.P, TAG_ID.P],
  [TAG_NAMES.PARAM, TAG_ID.PARAM],
  [TAG_NAMES.PLAINTEXT, TAG_ID.PLAINTEXT],
  [TAG_NAMES.PRE, TAG_ID.PRE],
  [TAG_NAMES.RB, TAG_ID.RB],
  [TAG_NAMES.RP, TAG_ID.RP],
  [TAG_NAMES.RT, TAG_ID.RT],
  [TAG_NAMES.RTC, TAG_ID.RTC],
  [TAG_NAMES.RUBY, TAG_ID.RUBY],
  [TAG_NAMES.S, TAG_ID.S],
  [TAG_NAMES.SCRIPT, TAG_ID.SCRIPT],
  [TAG_NAMES.SEARCH, TAG_ID.SEARCH],
  [TAG_NAMES.SECTION, TAG_ID.SECTION],
  [TAG_NAMES.SELECT, TAG_ID.SELECT],
  [TAG_NAMES.SOURCE, TAG_ID.SOURCE],
  [TAG_NAMES.SMALL, TAG_ID.SMALL],
  [TAG_NAMES.SPAN, TAG_ID.SPAN],
  [TAG_NAMES.STRIKE, TAG_ID.STRIKE],
  [TAG_NAMES.STRONG, TAG_ID.STRONG],
  [TAG_NAMES.STYLE, TAG_ID.STYLE],
  [TAG_NAMES.SUB, TAG_ID.SUB],
  [TAG_NAMES.SUMMARY, TAG_ID.SUMMARY],
  [TAG_NAMES.SUP, TAG_ID.SUP],
  [TAG_NAMES.TABLE, TAG_ID.TABLE],
  [TAG_NAMES.TBODY, TAG_ID.TBODY],
  [TAG_NAMES.TEMPLATE, TAG_ID.TEMPLATE],
  [TAG_NAMES.TEXTAREA, TAG_ID.TEXTAREA],
  [TAG_NAMES.TFOOT, TAG_ID.TFOOT],
  [TAG_NAMES.TD, TAG_ID.TD],
  [TAG_NAMES.TH, TAG_ID.TH],
  [TAG_NAMES.THEAD, TAG_ID.THEAD],
  [TAG_NAMES.TITLE, TAG_ID.TITLE],
  [TAG_NAMES.TR, TAG_ID.TR],
  [TAG_NAMES.TRACK, TAG_ID.TRACK],
  [TAG_NAMES.TT, TAG_ID.TT],
  [TAG_NAMES.U, TAG_ID.U],
  [TAG_NAMES.UL, TAG_ID.UL],
  [TAG_NAMES.SVG, TAG_ID.SVG],
  [TAG_NAMES.VAR, TAG_ID.VAR],
  [TAG_NAMES.WBR, TAG_ID.WBR],
  [TAG_NAMES.XMP, TAG_ID.XMP]
]);
function getTagID(tagName) {
  var _a;
  return (_a = TAG_NAME_TO_ID.get(tagName)) !== null && _a !== void 0 ? _a : TAG_ID.UNKNOWN;
}
var $ = TAG_ID;
var SPECIAL_ELEMENTS = {
  [NS.HTML]: /* @__PURE__ */ new Set([
    $.ADDRESS,
    $.APPLET,
    $.AREA,
    $.ARTICLE,
    $.ASIDE,
    $.BASE,
    $.BASEFONT,
    $.BGSOUND,
    $.BLOCKQUOTE,
    $.BODY,
    $.BR,
    $.BUTTON,
    $.CAPTION,
    $.CENTER,
    $.COL,
    $.COLGROUP,
    $.DD,
    $.DETAILS,
    $.DIR,
    $.DIV,
    $.DL,
    $.DT,
    $.EMBED,
    $.FIELDSET,
    $.FIGCAPTION,
    $.FIGURE,
    $.FOOTER,
    $.FORM,
    $.FRAME,
    $.FRAMESET,
    $.H1,
    $.H2,
    $.H3,
    $.H4,
    $.H5,
    $.H6,
    $.HEAD,
    $.HEADER,
    $.HGROUP,
    $.HR,
    $.HTML,
    $.IFRAME,
    $.IMG,
    $.INPUT,
    $.LI,
    $.LINK,
    $.LISTING,
    $.MAIN,
    $.MARQUEE,
    $.MENU,
    $.META,
    $.NAV,
    $.NOEMBED,
    $.NOFRAMES,
    $.NOSCRIPT,
    $.OBJECT,
    $.OL,
    $.P,
    $.PARAM,
    $.PLAINTEXT,
    $.PRE,
    $.SCRIPT,
    $.SECTION,
    $.SELECT,
    $.SOURCE,
    $.STYLE,
    $.SUMMARY,
    $.TABLE,
    $.TBODY,
    $.TD,
    $.TEMPLATE,
    $.TEXTAREA,
    $.TFOOT,
    $.TH,
    $.THEAD,
    $.TITLE,
    $.TR,
    $.TRACK,
    $.UL,
    $.WBR,
    $.XMP
  ]),
  [NS.MATHML]: /* @__PURE__ */ new Set([$.MI, $.MO, $.MN, $.MS, $.MTEXT, $.ANNOTATION_XML]),
  [NS.SVG]: /* @__PURE__ */ new Set([$.TITLE, $.FOREIGN_OBJECT, $.DESC]),
  [NS.XLINK]: /* @__PURE__ */ new Set(),
  [NS.XML]: /* @__PURE__ */ new Set(),
  [NS.XMLNS]: /* @__PURE__ */ new Set()
};
var NUMBERED_HEADERS = /* @__PURE__ */ new Set([$.H1, $.H2, $.H3, $.H4, $.H5, $.H6]);
var UNESCAPED_TEXT = /* @__PURE__ */ new Set([
  TAG_NAMES.STYLE,
  TAG_NAMES.SCRIPT,
  TAG_NAMES.XMP,
  TAG_NAMES.IFRAME,
  TAG_NAMES.NOEMBED,
  TAG_NAMES.NOFRAMES,
  TAG_NAMES.PLAINTEXT
]);

// node_modules/parse5/dist/tokenizer/index.js
var State;
(function(State2) {
  State2[State2["DATA"] = 0] = "DATA";
  State2[State2["RCDATA"] = 1] = "RCDATA";
  State2[State2["RAWTEXT"] = 2] = "RAWTEXT";
  State2[State2["SCRIPT_DATA"] = 3] = "SCRIPT_DATA";
  State2[State2["PLAINTEXT"] = 4] = "PLAINTEXT";
  State2[State2["TAG_OPEN"] = 5] = "TAG_OPEN";
  State2[State2["END_TAG_OPEN"] = 6] = "END_TAG_OPEN";
  State2[State2["TAG_NAME"] = 7] = "TAG_NAME";
  State2[State2["RCDATA_LESS_THAN_SIGN"] = 8] = "RCDATA_LESS_THAN_SIGN";
  State2[State2["RCDATA_END_TAG_OPEN"] = 9] = "RCDATA_END_TAG_OPEN";
  State2[State2["RCDATA_END_TAG_NAME"] = 10] = "RCDATA_END_TAG_NAME";
  State2[State2["RAWTEXT_LESS_THAN_SIGN"] = 11] = "RAWTEXT_LESS_THAN_SIGN";
  State2[State2["RAWTEXT_END_TAG_OPEN"] = 12] = "RAWTEXT_END_TAG_OPEN";
  State2[State2["RAWTEXT_END_TAG_NAME"] = 13] = "RAWTEXT_END_TAG_NAME";
  State2[State2["SCRIPT_DATA_LESS_THAN_SIGN"] = 14] = "SCRIPT_DATA_LESS_THAN_SIGN";
  State2[State2["SCRIPT_DATA_END_TAG_OPEN"] = 15] = "SCRIPT_DATA_END_TAG_OPEN";
  State2[State2["SCRIPT_DATA_END_TAG_NAME"] = 16] = "SCRIPT_DATA_END_TAG_NAME";
  State2[State2["SCRIPT_DATA_ESCAPE_START"] = 17] = "SCRIPT_DATA_ESCAPE_START";
  State2[State2["SCRIPT_DATA_ESCAPE_START_DASH"] = 18] = "SCRIPT_DATA_ESCAPE_START_DASH";
  State2[State2["SCRIPT_DATA_ESCAPED"] = 19] = "SCRIPT_DATA_ESCAPED";
  State2[State2["SCRIPT_DATA_ESCAPED_DASH"] = 20] = "SCRIPT_DATA_ESCAPED_DASH";
  State2[State2["SCRIPT_DATA_ESCAPED_DASH_DASH"] = 21] = "SCRIPT_DATA_ESCAPED_DASH_DASH";
  State2[State2["SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN"] = 22] = "SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN";
  State2[State2["SCRIPT_DATA_ESCAPED_END_TAG_OPEN"] = 23] = "SCRIPT_DATA_ESCAPED_END_TAG_OPEN";
  State2[State2["SCRIPT_DATA_ESCAPED_END_TAG_NAME"] = 24] = "SCRIPT_DATA_ESCAPED_END_TAG_NAME";
  State2[State2["SCRIPT_DATA_DOUBLE_ESCAPE_START"] = 25] = "SCRIPT_DATA_DOUBLE_ESCAPE_START";
  State2[State2["SCRIPT_DATA_DOUBLE_ESCAPED"] = 26] = "SCRIPT_DATA_DOUBLE_ESCAPED";
  State2[State2["SCRIPT_DATA_DOUBLE_ESCAPED_DASH"] = 27] = "SCRIPT_DATA_DOUBLE_ESCAPED_DASH";
  State2[State2["SCRIPT_DATA_DOUBLE_ESCAPED_DASH_DASH"] = 28] = "SCRIPT_DATA_DOUBLE_ESCAPED_DASH_DASH";
  State2[State2["SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN"] = 29] = "SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN";
  State2[State2["SCRIPT_DATA_DOUBLE_ESCAPE_END"] = 30] = "SCRIPT_DATA_DOUBLE_ESCAPE_END";
  State2[State2["BEFORE_ATTRIBUTE_NAME"] = 31] = "BEFORE_ATTRIBUTE_NAME";
  State2[State2["ATTRIBUTE_NAME"] = 32] = "ATTRIBUTE_NAME";
  State2[State2["AFTER_ATTRIBUTE_NAME"] = 33] = "AFTER_ATTRIBUTE_NAME";
  State2[State2["BEFORE_ATTRIBUTE_VALUE"] = 34] = "BEFORE_ATTRIBUTE_VALUE";
  State2[State2["ATTRIBUTE_VALUE_DOUBLE_QUOTED"] = 35] = "ATTRIBUTE_VALUE_DOUBLE_QUOTED";
  State2[State2["ATTRIBUTE_VALUE_SINGLE_QUOTED"] = 36] = "ATTRIBUTE_VALUE_SINGLE_QUOTED";
  State2[State2["ATTRIBUTE_VALUE_UNQUOTED"] = 37] = "ATTRIBUTE_VALUE_UNQUOTED";
  State2[State2["AFTER_ATTRIBUTE_VALUE_QUOTED"] = 38] = "AFTER_ATTRIBUTE_VALUE_QUOTED";
  State2[State2["SELF_CLOSING_START_TAG"] = 39] = "SELF_CLOSING_START_TAG";
  State2[State2["BOGUS_COMMENT"] = 40] = "BOGUS_COMMENT";
  State2[State2["MARKUP_DECLARATION_OPEN"] = 41] = "MARKUP_DECLARATION_OPEN";
  State2[State2["COMMENT_START"] = 42] = "COMMENT_START";
  State2[State2["COMMENT_START_DASH"] = 43] = "COMMENT_START_DASH";
  State2[State2["COMMENT"] = 44] = "COMMENT";
  State2[State2["COMMENT_LESS_THAN_SIGN"] = 45] = "COMMENT_LESS_THAN_SIGN";
  State2[State2["COMMENT_LESS_THAN_SIGN_BANG"] = 46] = "COMMENT_LESS_THAN_SIGN_BANG";
  State2[State2["COMMENT_LESS_THAN_SIGN_BANG_DASH"] = 47] = "COMMENT_LESS_THAN_SIGN_BANG_DASH";
  State2[State2["COMMENT_LESS_THAN_SIGN_BANG_DASH_DASH"] = 48] = "COMMENT_LESS_THAN_SIGN_BANG_DASH_DASH";
  State2[State2["COMMENT_END_DASH"] = 49] = "COMMENT_END_DASH";
  State2[State2["COMMENT_END"] = 50] = "COMMENT_END";
  State2[State2["COMMENT_END_BANG"] = 51] = "COMMENT_END_BANG";
  State2[State2["DOCTYPE"] = 52] = "DOCTYPE";
  State2[State2["BEFORE_DOCTYPE_NAME"] = 53] = "BEFORE_DOCTYPE_NAME";
  State2[State2["DOCTYPE_NAME"] = 54] = "DOCTYPE_NAME";
  State2[State2["AFTER_DOCTYPE_NAME"] = 55] = "AFTER_DOCTYPE_NAME";
  State2[State2["AFTER_DOCTYPE_PUBLIC_KEYWORD"] = 56] = "AFTER_DOCTYPE_PUBLIC_KEYWORD";
  State2[State2["BEFORE_DOCTYPE_PUBLIC_IDENTIFIER"] = 57] = "BEFORE_DOCTYPE_PUBLIC_IDENTIFIER";
  State2[State2["DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED"] = 58] = "DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED";
  State2[State2["DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED"] = 59] = "DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED";
  State2[State2["AFTER_DOCTYPE_PUBLIC_IDENTIFIER"] = 60] = "AFTER_DOCTYPE_PUBLIC_IDENTIFIER";
  State2[State2["BETWEEN_DOCTYPE_PUBLIC_AND_SYSTEM_IDENTIFIERS"] = 61] = "BETWEEN_DOCTYPE_PUBLIC_AND_SYSTEM_IDENTIFIERS";
  State2[State2["AFTER_DOCTYPE_SYSTEM_KEYWORD"] = 62] = "AFTER_DOCTYPE_SYSTEM_KEYWORD";
  State2[State2["BEFORE_DOCTYPE_SYSTEM_IDENTIFIER"] = 63] = "BEFORE_DOCTYPE_SYSTEM_IDENTIFIER";
  State2[State2["DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED"] = 64] = "DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED";
  State2[State2["DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED"] = 65] = "DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED";
  State2[State2["AFTER_DOCTYPE_SYSTEM_IDENTIFIER"] = 66] = "AFTER_DOCTYPE_SYSTEM_IDENTIFIER";
  State2[State2["BOGUS_DOCTYPE"] = 67] = "BOGUS_DOCTYPE";
  State2[State2["CDATA_SECTION"] = 68] = "CDATA_SECTION";
  State2[State2["CDATA_SECTION_BRACKET"] = 69] = "CDATA_SECTION_BRACKET";
  State2[State2["CDATA_SECTION_END"] = 70] = "CDATA_SECTION_END";
  State2[State2["CHARACTER_REFERENCE"] = 71] = "CHARACTER_REFERENCE";
  State2[State2["AMBIGUOUS_AMPERSAND"] = 72] = "AMBIGUOUS_AMPERSAND";
})(State || (State = {}));
var TokenizerMode = {
  DATA: State.DATA,
  RCDATA: State.RCDATA,
  RAWTEXT: State.RAWTEXT,
  SCRIPT_DATA: State.SCRIPT_DATA,
  PLAINTEXT: State.PLAINTEXT,
  CDATA_SECTION: State.CDATA_SECTION
};
function isAsciiDigit(cp) {
  return cp >= CODE_POINTS.DIGIT_0 && cp <= CODE_POINTS.DIGIT_9;
}
function isAsciiUpper(cp) {
  return cp >= CODE_POINTS.LATIN_CAPITAL_A && cp <= CODE_POINTS.LATIN_CAPITAL_Z;
}
function isAsciiLower(cp) {
  return cp >= CODE_POINTS.LATIN_SMALL_A && cp <= CODE_POINTS.LATIN_SMALL_Z;
}
function isAsciiLetter(cp) {
  return isAsciiLower(cp) || isAsciiUpper(cp);
}
function isAsciiAlphaNumeric2(cp) {
  return isAsciiLetter(cp) || isAsciiDigit(cp);
}
function toAsciiLower(cp) {
  return cp + 32;
}
function isWhitespace(cp) {
  return cp === CODE_POINTS.SPACE || cp === CODE_POINTS.LINE_FEED || cp === CODE_POINTS.TABULATION || cp === CODE_POINTS.FORM_FEED;
}
function isScriptDataDoubleEscapeSequenceEnd(cp) {
  return isWhitespace(cp) || cp === CODE_POINTS.SOLIDUS || cp === CODE_POINTS.GREATER_THAN_SIGN;
}
function getErrorForNumericCharacterReference(code) {
  if (code === CODE_POINTS.NULL) {
    return ERR.nullCharacterReference;
  } else if (code > 1114111) {
    return ERR.characterReferenceOutsideUnicodeRange;
  } else if (isSurrogate(code)) {
    return ERR.surrogateCharacterReference;
  } else if (isUndefinedCodePoint(code)) {
    return ERR.noncharacterCharacterReference;
  } else if (isControlCodePoint(code) || code === CODE_POINTS.CARRIAGE_RETURN) {
    return ERR.controlCharacterReference;
  }
  return null;
}
var Tokenizer = class {
  constructor(options, handler) {
    this.options = options;
    this.handler = handler;
    this.paused = false;
    this.inLoop = false;
    this.inForeignNode = false;
    this.lastStartTagName = "";
    this.active = false;
    this.state = State.DATA;
    this.returnState = State.DATA;
    this.entityStartPos = 0;
    this.consumedAfterSnapshot = -1;
    this.currentCharacterToken = null;
    this.currentToken = null;
    this.currentAttr = { name: "", value: "" };
    this.preprocessor = new Preprocessor(handler);
    this.currentLocation = this.getCurrentLocation(-1);
    this.entityDecoder = new EntityDecoder(htmlDecodeTree, (cp, consumed) => {
      this.preprocessor.pos = this.entityStartPos + consumed - 1;
      this._flushCodePointConsumedAsCharacterReference(cp);
    }, handler.onParseError ? {
      missingSemicolonAfterCharacterReference: () => {
        this._err(ERR.missingSemicolonAfterCharacterReference, 1);
      },
      absenceOfDigitsInNumericCharacterReference: (consumed) => {
        this._err(ERR.absenceOfDigitsInNumericCharacterReference, this.entityStartPos - this.preprocessor.pos + consumed);
      },
      validateNumericCharacterReference: (code) => {
        const error = getErrorForNumericCharacterReference(code);
        if (error)
          this._err(error, 1);
      }
    } : void 0);
  }
  //Errors
  _err(code, cpOffset = 0) {
    var _a, _b;
    (_b = (_a = this.handler).onParseError) === null || _b === void 0 ? void 0 : _b.call(_a, this.preprocessor.getError(code, cpOffset));
  }
  // NOTE: `offset` may never run across line boundaries.
  getCurrentLocation(offset) {
    if (!this.options.sourceCodeLocationInfo) {
      return null;
    }
    return {
      startLine: this.preprocessor.line,
      startCol: this.preprocessor.col - offset,
      startOffset: this.preprocessor.offset - offset,
      endLine: -1,
      endCol: -1,
      endOffset: -1
    };
  }
  _runParsingLoop() {
    if (this.inLoop)
      return;
    this.inLoop = true;
    while (this.active && !this.paused) {
      this.consumedAfterSnapshot = 0;
      const cp = this._consume();
      if (!this._ensureHibernation()) {
        this._callState(cp);
      }
    }
    this.inLoop = false;
  }
  //API
  pause() {
    this.paused = true;
  }
  resume(writeCallback) {
    if (!this.paused) {
      throw new Error("Parser was already resumed");
    }
    this.paused = false;
    if (this.inLoop)
      return;
    this._runParsingLoop();
    if (!this.paused) {
      writeCallback === null || writeCallback === void 0 ? void 0 : writeCallback();
    }
  }
  write(chunk, isLastChunk, writeCallback) {
    this.active = true;
    this.preprocessor.write(chunk, isLastChunk);
    this._runParsingLoop();
    if (!this.paused) {
      writeCallback === null || writeCallback === void 0 ? void 0 : writeCallback();
    }
  }
  insertHtmlAtCurrentPos(chunk) {
    this.active = true;
    this.preprocessor.insertHtmlAtCurrentPos(chunk);
    this._runParsingLoop();
  }
  //Hibernation
  _ensureHibernation() {
    if (this.preprocessor.endOfChunkHit) {
      this.preprocessor.retreat(this.consumedAfterSnapshot);
      this.consumedAfterSnapshot = 0;
      this.active = false;
      return true;
    }
    return false;
  }
  //Consumption
  _consume() {
    this.consumedAfterSnapshot++;
    return this.preprocessor.advance();
  }
  _advanceBy(count) {
    this.consumedAfterSnapshot += count;
    for (let i = 0; i < count; i++) {
      this.preprocessor.advance();
    }
  }
  _consumeSequenceIfMatch(pattern, caseSensitive) {
    if (this.preprocessor.startsWith(pattern, caseSensitive)) {
      this._advanceBy(pattern.length - 1);
      return true;
    }
    return false;
  }
  //Token creation
  _createStartTagToken() {
    this.currentToken = {
      type: TokenType.START_TAG,
      tagName: "",
      tagID: TAG_ID.UNKNOWN,
      selfClosing: false,
      ackSelfClosing: false,
      attrs: [],
      location: this.getCurrentLocation(1)
    };
  }
  _createEndTagToken() {
    this.currentToken = {
      type: TokenType.END_TAG,
      tagName: "",
      tagID: TAG_ID.UNKNOWN,
      selfClosing: false,
      ackSelfClosing: false,
      attrs: [],
      location: this.getCurrentLocation(2)
    };
  }
  _createCommentToken(offset) {
    this.currentToken = {
      type: TokenType.COMMENT,
      data: "",
      location: this.getCurrentLocation(offset)
    };
  }
  _createDoctypeToken(initialName) {
    this.currentToken = {
      type: TokenType.DOCTYPE,
      name: initialName,
      forceQuirks: false,
      publicId: null,
      systemId: null,
      location: this.currentLocation
    };
  }
  _createCharacterToken(type, chars) {
    this.currentCharacterToken = {
      type,
      chars,
      location: this.currentLocation
    };
  }
  //Tag attributes
  _createAttr(attrNameFirstCh) {
    this.currentAttr = {
      name: attrNameFirstCh,
      value: ""
    };
    this.currentLocation = this.getCurrentLocation(0);
  }
  _leaveAttrName() {
    var _a;
    var _b;
    const token = this.currentToken;
    if (getTokenAttr(token, this.currentAttr.name) === null) {
      token.attrs.push(this.currentAttr);
      if (token.location && this.currentLocation) {
        const attrLocations = (_a = (_b = token.location).attrs) !== null && _a !== void 0 ? _a : _b.attrs = /* @__PURE__ */ Object.create(null);
        attrLocations[this.currentAttr.name] = this.currentLocation;
        this._leaveAttrValue();
      }
    } else {
      this._err(ERR.duplicateAttribute);
    }
  }
  _leaveAttrValue() {
    if (this.currentLocation) {
      this.currentLocation.endLine = this.preprocessor.line;
      this.currentLocation.endCol = this.preprocessor.col;
      this.currentLocation.endOffset = this.preprocessor.offset;
    }
  }
  //Token emission
  prepareToken(ct) {
    this._emitCurrentCharacterToken(ct.location);
    this.currentToken = null;
    if (ct.location) {
      ct.location.endLine = this.preprocessor.line;
      ct.location.endCol = this.preprocessor.col + 1;
      ct.location.endOffset = this.preprocessor.offset + 1;
    }
    this.currentLocation = this.getCurrentLocation(-1);
  }
  emitCurrentTagToken() {
    const ct = this.currentToken;
    this.prepareToken(ct);
    ct.tagID = getTagID(ct.tagName);
    if (ct.type === TokenType.START_TAG) {
      this.lastStartTagName = ct.tagName;
      this.handler.onStartTag(ct);
    } else {
      if (ct.attrs.length > 0) {
        this._err(ERR.endTagWithAttributes);
      }
      if (ct.selfClosing) {
        this._err(ERR.endTagWithTrailingSolidus);
      }
      this.handler.onEndTag(ct);
    }
    this.preprocessor.dropParsedChunk();
  }
  emitCurrentComment(ct) {
    this.prepareToken(ct);
    this.handler.onComment(ct);
    this.preprocessor.dropParsedChunk();
  }
  emitCurrentDoctype(ct) {
    this.prepareToken(ct);
    this.handler.onDoctype(ct);
    this.preprocessor.dropParsedChunk();
  }
  _emitCurrentCharacterToken(nextLocation) {
    if (this.currentCharacterToken) {
      if (nextLocation && this.currentCharacterToken.location) {
        this.currentCharacterToken.location.endLine = nextLocation.startLine;
        this.currentCharacterToken.location.endCol = nextLocation.startCol;
        this.currentCharacterToken.location.endOffset = nextLocation.startOffset;
      }
      switch (this.currentCharacterToken.type) {
        case TokenType.CHARACTER: {
          this.handler.onCharacter(this.currentCharacterToken);
          break;
        }
        case TokenType.NULL_CHARACTER: {
          this.handler.onNullCharacter(this.currentCharacterToken);
          break;
        }
        case TokenType.WHITESPACE_CHARACTER: {
          this.handler.onWhitespaceCharacter(this.currentCharacterToken);
          break;
        }
      }
      this.currentCharacterToken = null;
    }
  }
  _emitEOFToken() {
    const location = this.getCurrentLocation(0);
    if (location) {
      location.endLine = location.startLine;
      location.endCol = location.startCol;
      location.endOffset = location.startOffset;
    }
    this._emitCurrentCharacterToken(location);
    this.handler.onEof({ type: TokenType.EOF, location });
    this.active = false;
  }
  //Characters emission
  //OPTIMIZATION: The specification uses only one type of character token (one token per character).
  //This causes a huge memory overhead and a lot of unnecessary parser loops. parse5 uses 3 groups of characters.
  //If we have a sequence of characters that belong to the same group, the parser can process it
  //as a single solid character token.
  //So, there are 3 types of character tokens in parse5:
  //1)TokenType.NULL_CHARACTER - \u0000-character sequences (e.g. '\u0000\u0000\u0000')
  //2)TokenType.WHITESPACE_CHARACTER - any whitespace/new-line character sequences (e.g. '\n  \r\t   \f')
  //3)TokenType.CHARACTER - any character sequence which don't belong to groups 1 and 2 (e.g. 'abcdef1234@@#$%^')
  _appendCharToCurrentCharacterToken(type, ch) {
    if (this.currentCharacterToken) {
      if (this.currentCharacterToken.type === type) {
        this.currentCharacterToken.chars += ch;
        return;
      } else {
        this.currentLocation = this.getCurrentLocation(0);
        this._emitCurrentCharacterToken(this.currentLocation);
        this.preprocessor.dropParsedChunk();
      }
    }
    this._createCharacterToken(type, ch);
  }
  _emitCodePoint(cp) {
    const type = isWhitespace(cp) ? TokenType.WHITESPACE_CHARACTER : cp === CODE_POINTS.NULL ? TokenType.NULL_CHARACTER : TokenType.CHARACTER;
    this._appendCharToCurrentCharacterToken(type, cp < 65536 ? String.fromCharCode(cp) : String.fromCodePoint(cp));
  }
  //NOTE: used when we emit characters explicitly.
  //This is always for non-whitespace and non-null characters, which allows us to avoid additional checks.
  _emitChars(ch) {
    this._appendCharToCurrentCharacterToken(TokenType.CHARACTER, ch);
  }
  // Character reference helpers
  _startCharacterReference() {
    this.returnState = this.state;
    this.state = State.CHARACTER_REFERENCE;
    this.entityStartPos = this.preprocessor.pos;
    this.entityDecoder.startEntity(this._isCharacterReferenceInAttribute() ? DecodingMode.Attribute : DecodingMode.Legacy);
  }
  _isCharacterReferenceInAttribute() {
    return this.returnState === State.ATTRIBUTE_VALUE_DOUBLE_QUOTED || this.returnState === State.ATTRIBUTE_VALUE_SINGLE_QUOTED || this.returnState === State.ATTRIBUTE_VALUE_UNQUOTED;
  }
  _flushCodePointConsumedAsCharacterReference(cp) {
    if (this._isCharacterReferenceInAttribute()) {
      this.currentAttr.value += String.fromCodePoint(cp);
    } else {
      this._emitCodePoint(cp);
    }
  }
  // Calling states this way turns out to be much faster than any other approach.
  _callState(cp) {
    switch (this.state) {
      case State.DATA: {
        this._stateData(cp);
        break;
      }
      case State.RCDATA: {
        this._stateRcdata(cp);
        break;
      }
      case State.RAWTEXT: {
        this._stateRawtext(cp);
        break;
      }
      case State.SCRIPT_DATA: {
        this._stateScriptData(cp);
        break;
      }
      case State.PLAINTEXT: {
        this._statePlaintext(cp);
        break;
      }
      case State.TAG_OPEN: {
        this._stateTagOpen(cp);
        break;
      }
      case State.END_TAG_OPEN: {
        this._stateEndTagOpen(cp);
        break;
      }
      case State.TAG_NAME: {
        this._stateTagName(cp);
        break;
      }
      case State.RCDATA_LESS_THAN_SIGN: {
        this._stateRcdataLessThanSign(cp);
        break;
      }
      case State.RCDATA_END_TAG_OPEN: {
        this._stateRcdataEndTagOpen(cp);
        break;
      }
      case State.RCDATA_END_TAG_NAME: {
        this._stateRcdataEndTagName(cp);
        break;
      }
      case State.RAWTEXT_LESS_THAN_SIGN: {
        this._stateRawtextLessThanSign(cp);
        break;
      }
      case State.RAWTEXT_END_TAG_OPEN: {
        this._stateRawtextEndTagOpen(cp);
        break;
      }
      case State.RAWTEXT_END_TAG_NAME: {
        this._stateRawtextEndTagName(cp);
        break;
      }
      case State.SCRIPT_DATA_LESS_THAN_SIGN: {
        this._stateScriptDataLessThanSign(cp);
        break;
      }
      case State.SCRIPT_DATA_END_TAG_OPEN: {
        this._stateScriptDataEndTagOpen(cp);
        break;
      }
      case State.SCRIPT_DATA_END_TAG_NAME: {
        this._stateScriptDataEndTagName(cp);
        break;
      }
      case State.SCRIPT_DATA_ESCAPE_START: {
        this._stateScriptDataEscapeStart(cp);
        break;
      }
      case State.SCRIPT_DATA_ESCAPE_START_DASH: {
        this._stateScriptDataEscapeStartDash(cp);
        break;
      }
      case State.SCRIPT_DATA_ESCAPED: {
        this._stateScriptDataEscaped(cp);
        break;
      }
      case State.SCRIPT_DATA_ESCAPED_DASH: {
        this._stateScriptDataEscapedDash(cp);
        break;
      }
      case State.SCRIPT_DATA_ESCAPED_DASH_DASH: {
        this._stateScriptDataEscapedDashDash(cp);
        break;
      }
      case State.SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN: {
        this._stateScriptDataEscapedLessThanSign(cp);
        break;
      }
      case State.SCRIPT_DATA_ESCAPED_END_TAG_OPEN: {
        this._stateScriptDataEscapedEndTagOpen(cp);
        break;
      }
      case State.SCRIPT_DATA_ESCAPED_END_TAG_NAME: {
        this._stateScriptDataEscapedEndTagName(cp);
        break;
      }
      case State.SCRIPT_DATA_DOUBLE_ESCAPE_START: {
        this._stateScriptDataDoubleEscapeStart(cp);
        break;
      }
      case State.SCRIPT_DATA_DOUBLE_ESCAPED: {
        this._stateScriptDataDoubleEscaped(cp);
        break;
      }
      case State.SCRIPT_DATA_DOUBLE_ESCAPED_DASH: {
        this._stateScriptDataDoubleEscapedDash(cp);
        break;
      }
      case State.SCRIPT_DATA_DOUBLE_ESCAPED_DASH_DASH: {
        this._stateScriptDataDoubleEscapedDashDash(cp);
        break;
      }
      case State.SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN: {
        this._stateScriptDataDoubleEscapedLessThanSign(cp);
        break;
      }
      case State.SCRIPT_DATA_DOUBLE_ESCAPE_END: {
        this._stateScriptDataDoubleEscapeEnd(cp);
        break;
      }
      case State.BEFORE_ATTRIBUTE_NAME: {
        this._stateBeforeAttributeName(cp);
        break;
      }
      case State.ATTRIBUTE_NAME: {
        this._stateAttributeName(cp);
        break;
      }
      case State.AFTER_ATTRIBUTE_NAME: {
        this._stateAfterAttributeName(cp);
        break;
      }
      case State.BEFORE_ATTRIBUTE_VALUE: {
        this._stateBeforeAttributeValue(cp);
        break;
      }
      case State.ATTRIBUTE_VALUE_DOUBLE_QUOTED: {
        this._stateAttributeValueDoubleQuoted(cp);
        break;
      }
      case State.ATTRIBUTE_VALUE_SINGLE_QUOTED: {
        this._stateAttributeValueSingleQuoted(cp);
        break;
      }
      case State.ATTRIBUTE_VALUE_UNQUOTED: {
        this._stateAttributeValueUnquoted(cp);
        break;
      }
      case State.AFTER_ATTRIBUTE_VALUE_QUOTED: {
        this._stateAfterAttributeValueQuoted(cp);
        break;
      }
      case State.SELF_CLOSING_START_TAG: {
        this._stateSelfClosingStartTag(cp);
        break;
      }
      case State.BOGUS_COMMENT: {
        this._stateBogusComment(cp);
        break;
      }
      case State.MARKUP_DECLARATION_OPEN: {
        this._stateMarkupDeclarationOpen(cp);
        break;
      }
      case State.COMMENT_START: {
        this._stateCommentStart(cp);
        break;
      }
      case State.COMMENT_START_DASH: {
        this._stateCommentStartDash(cp);
        break;
      }
      case State.COMMENT: {
        this._stateComment(cp);
        break;
      }
      case State.COMMENT_LESS_THAN_SIGN: {
        this._stateCommentLessThanSign(cp);
        break;
      }
      case State.COMMENT_LESS_THAN_SIGN_BANG: {
        this._stateCommentLessThanSignBang(cp);
        break;
      }
      case State.COMMENT_LESS_THAN_SIGN_BANG_DASH: {
        this._stateCommentLessThanSignBangDash(cp);
        break;
      }
      case State.COMMENT_LESS_THAN_SIGN_BANG_DASH_DASH: {
        this._stateCommentLessThanSignBangDashDash(cp);
        break;
      }
      case State.COMMENT_END_DASH: {
        this._stateCommentEndDash(cp);
        break;
      }
      case State.COMMENT_END: {
        this._stateCommentEnd(cp);
        break;
      }
      case State.COMMENT_END_BANG: {
        this._stateCommentEndBang(cp);
        break;
      }
      case State.DOCTYPE: {
        this._stateDoctype(cp);
        break;
      }
      case State.BEFORE_DOCTYPE_NAME: {
        this._stateBeforeDoctypeName(cp);
        break;
      }
      case State.DOCTYPE_NAME: {
        this._stateDoctypeName(cp);
        break;
      }
      case State.AFTER_DOCTYPE_NAME: {
        this._stateAfterDoctypeName(cp);
        break;
      }
      case State.AFTER_DOCTYPE_PUBLIC_KEYWORD: {
        this._stateAfterDoctypePublicKeyword(cp);
        break;
      }
      case State.BEFORE_DOCTYPE_PUBLIC_IDENTIFIER: {
        this._stateBeforeDoctypePublicIdentifier(cp);
        break;
      }
      case State.DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED: {
        this._stateDoctypePublicIdentifierDoubleQuoted(cp);
        break;
      }
      case State.DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED: {
        this._stateDoctypePublicIdentifierSingleQuoted(cp);
        break;
      }
      case State.AFTER_DOCTYPE_PUBLIC_IDENTIFIER: {
        this._stateAfterDoctypePublicIdentifier(cp);
        break;
      }
      case State.BETWEEN_DOCTYPE_PUBLIC_AND_SYSTEM_IDENTIFIERS: {
        this._stateBetweenDoctypePublicAndSystemIdentifiers(cp);
        break;
      }
      case State.AFTER_DOCTYPE_SYSTEM_KEYWORD: {
        this._stateAfterDoctypeSystemKeyword(cp);
        break;
      }
      case State.BEFORE_DOCTYPE_SYSTEM_IDENTIFIER: {
        this._stateBeforeDoctypeSystemIdentifier(cp);
        break;
      }
      case State.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED: {
        this._stateDoctypeSystemIdentifierDoubleQuoted(cp);
        break;
      }
      case State.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED: {
        this._stateDoctypeSystemIdentifierSingleQuoted(cp);
        break;
      }
      case State.AFTER_DOCTYPE_SYSTEM_IDENTIFIER: {
        this._stateAfterDoctypeSystemIdentifier(cp);
        break;
      }
      case State.BOGUS_DOCTYPE: {
        this._stateBogusDoctype(cp);
        break;
      }
      case State.CDATA_SECTION: {
        this._stateCdataSection(cp);
        break;
      }
      case State.CDATA_SECTION_BRACKET: {
        this._stateCdataSectionBracket(cp);
        break;
      }
      case State.CDATA_SECTION_END: {
        this._stateCdataSectionEnd(cp);
        break;
      }
      case State.CHARACTER_REFERENCE: {
        this._stateCharacterReference();
        break;
      }
      case State.AMBIGUOUS_AMPERSAND: {
        this._stateAmbiguousAmpersand(cp);
        break;
      }
      default: {
        throw new Error("Unknown state");
      }
    }
  }
  // State machine
  // Data state
  //------------------------------------------------------------------
  _stateData(cp) {
    switch (cp) {
      case CODE_POINTS.LESS_THAN_SIGN: {
        this.state = State.TAG_OPEN;
        break;
      }
      case CODE_POINTS.AMPERSAND: {
        this._startCharacterReference();
        break;
      }
      case CODE_POINTS.NULL: {
        this._err(ERR.unexpectedNullCharacter);
        this._emitCodePoint(cp);
        break;
      }
      case CODE_POINTS.EOF: {
        this._emitEOFToken();
        break;
      }
      default: {
        this._emitCodePoint(cp);
      }
    }
  }
  //  RCDATA state
  //------------------------------------------------------------------
  _stateRcdata(cp) {
    switch (cp) {
      case CODE_POINTS.AMPERSAND: {
        this._startCharacterReference();
        break;
      }
      case CODE_POINTS.LESS_THAN_SIGN: {
        this.state = State.RCDATA_LESS_THAN_SIGN;
        break;
      }
      case CODE_POINTS.NULL: {
        this._err(ERR.unexpectedNullCharacter);
        this._emitChars(REPLACEMENT_CHARACTER);
        break;
      }
      case CODE_POINTS.EOF: {
        this._emitEOFToken();
        break;
      }
      default: {
        this._emitCodePoint(cp);
      }
    }
  }
  // RAWTEXT state
  //------------------------------------------------------------------
  _stateRawtext(cp) {
    switch (cp) {
      case CODE_POINTS.LESS_THAN_SIGN: {
        this.state = State.RAWTEXT_LESS_THAN_SIGN;
        break;
      }
      case CODE_POINTS.NULL: {
        this._err(ERR.unexpectedNullCharacter);
        this._emitChars(REPLACEMENT_CHARACTER);
        break;
      }
      case CODE_POINTS.EOF: {
        this._emitEOFToken();
        break;
      }
      default: {
        this._emitCodePoint(cp);
      }
    }
  }
  // Script data state
  //------------------------------------------------------------------
  _stateScriptData(cp) {
    switch (cp) {
      case CODE_POINTS.LESS_THAN_SIGN: {
        this.state = State.SCRIPT_DATA_LESS_THAN_SIGN;
        break;
      }
      case CODE_POINTS.NULL: {
        this._err(ERR.unexpectedNullCharacter);
        this._emitChars(REPLACEMENT_CHARACTER);
        break;
      }
      case CODE_POINTS.EOF: {
        this._emitEOFToken();
        break;
      }
      default: {
        this._emitCodePoint(cp);
      }
    }
  }
  // PLAINTEXT state
  //------------------------------------------------------------------
  _statePlaintext(cp) {
    switch (cp) {
      case CODE_POINTS.NULL: {
        this._err(ERR.unexpectedNullCharacter);
        this._emitChars(REPLACEMENT_CHARACTER);
        break;
      }
      case CODE_POINTS.EOF: {
        this._emitEOFToken();
        break;
      }
      default: {
        this._emitCodePoint(cp);
      }
    }
  }
  // Tag open state
  //------------------------------------------------------------------
  _stateTagOpen(cp) {
    if (isAsciiLetter(cp)) {
      this._createStartTagToken();
      this.state = State.TAG_NAME;
      this._stateTagName(cp);
    } else
      switch (cp) {
        case CODE_POINTS.EXCLAMATION_MARK: {
          this.state = State.MARKUP_DECLARATION_OPEN;
          break;
        }
        case CODE_POINTS.SOLIDUS: {
          this.state = State.END_TAG_OPEN;
          break;
        }
        case CODE_POINTS.QUESTION_MARK: {
          this._err(ERR.unexpectedQuestionMarkInsteadOfTagName);
          this._createCommentToken(1);
          this.state = State.BOGUS_COMMENT;
          this._stateBogusComment(cp);
          break;
        }
        case CODE_POINTS.EOF: {
          this._err(ERR.eofBeforeTagName);
          this._emitChars("<");
          this._emitEOFToken();
          break;
        }
        default: {
          this._err(ERR.invalidFirstCharacterOfTagName);
          this._emitChars("<");
          this.state = State.DATA;
          this._stateData(cp);
        }
      }
  }
  // End tag open state
  //------------------------------------------------------------------
  _stateEndTagOpen(cp) {
    if (isAsciiLetter(cp)) {
      this._createEndTagToken();
      this.state = State.TAG_NAME;
      this._stateTagName(cp);
    } else
      switch (cp) {
        case CODE_POINTS.GREATER_THAN_SIGN: {
          this._err(ERR.missingEndTagName);
          this.state = State.DATA;
          break;
        }
        case CODE_POINTS.EOF: {
          this._err(ERR.eofBeforeTagName);
          this._emitChars("</");
          this._emitEOFToken();
          break;
        }
        default: {
          this._err(ERR.invalidFirstCharacterOfTagName);
          this._createCommentToken(2);
          this.state = State.BOGUS_COMMENT;
          this._stateBogusComment(cp);
        }
      }
  }
  // Tag name state
  //------------------------------------------------------------------
  _stateTagName(cp) {
    const token = this.currentToken;
    switch (cp) {
      case CODE_POINTS.SPACE:
      case CODE_POINTS.LINE_FEED:
      case CODE_POINTS.TABULATION:
      case CODE_POINTS.FORM_FEED: {
        this.state = State.BEFORE_ATTRIBUTE_NAME;
        break;
      }
      case CODE_POINTS.SOLIDUS: {
        this.state = State.SELF_CLOSING_START_TAG;
        break;
      }
      case CODE_POINTS.GREATER_THAN_SIGN: {
        this.state = State.DATA;
        this.emitCurrentTagToken();
        break;
      }
      case CODE_POINTS.NULL: {
        this._err(ERR.unexpectedNullCharacter);
        token.tagName += REPLACEMENT_CHARACTER;
        break;
      }
      case CODE_POINTS.EOF: {
        this._err(ERR.eofInTag);
        this._emitEOFToken();
        break;
      }
      default: {
        token.tagName += String.fromCodePoint(isAsciiUpper(cp) ? toAsciiLower(cp) : cp);
      }
    }
  }
  // RCDATA less-than sign state
  //------------------------------------------------------------------
  _stateRcdataLessThanSign(cp) {
    if (cp === CODE_POINTS.SOLIDUS) {
      this.state = State.RCDATA_END_TAG_OPEN;
    } else {
      this._emitChars("<");
      this.state = State.RCDATA;
      this._stateRcdata(cp);
    }
  }
  // RCDATA end tag open state
  //------------------------------------------------------------------
  _stateRcdataEndTagOpen(cp) {
    if (isAsciiLetter(cp)) {
      this.state = State.RCDATA_END_TAG_NAME;
      this._stateRcdataEndTagName(cp);
    } else {
      this._emitChars("</");
      this.state = State.RCDATA;
      this._stateRcdata(cp);
    }
  }
  handleSpecialEndTag(_cp) {
    if (!this.preprocessor.startsWith(this.lastStartTagName, false)) {
      return !this._ensureHibernation();
    }
    this._createEndTagToken();
    const token = this.currentToken;
    token.tagName = this.lastStartTagName;
    const cp = this.preprocessor.peek(this.lastStartTagName.length);
    switch (cp) {
      case CODE_POINTS.SPACE:
      case CODE_POINTS.LINE_FEED:
      case CODE_POINTS.TABULATION:
      case CODE_POINTS.FORM_FEED: {
        this._advanceBy(this.lastStartTagName.length);
        this.state = State.BEFORE_ATTRIBUTE_NAME;
        return false;
      }
      case CODE_POINTS.SOLIDUS: {
        this._advanceBy(this.lastStartTagName.length);
        this.state = State.SELF_CLOSING_START_TAG;
        return false;
      }
      case CODE_POINTS.GREATER_THAN_SIGN: {
        this._advanceBy(this.lastStartTagName.length);
        this.emitCurrentTagToken();
        this.state = State.DATA;
        return false;
      }
      default: {
        return !this._ensureHibernation();
      }
    }
  }
  // RCDATA end tag name state
  //------------------------------------------------------------------
  _stateRcdataEndTagName(cp) {
    if (this.handleSpecialEndTag(cp)) {
      this._emitChars("</");
      this.state = State.RCDATA;
      this._stateRcdata(cp);
    }
  }
  // RAWTEXT less-than sign state
  //------------------------------------------------------------------
  _stateRawtextLessThanSign(cp) {
    if (cp === CODE_POINTS.SOLIDUS) {
      this.state = State.RAWTEXT_END_TAG_OPEN;
    } else {
      this._emitChars("<");
      this.state = State.RAWTEXT;
      this._stateRawtext(cp);
    }
  }
  // RAWTEXT end tag open state
  //------------------------------------------------------------------
  _stateRawtextEndTagOpen(cp) {
    if (isAsciiLetter(cp)) {
      this.state = State.RAWTEXT_END_TAG_NAME;
      this._stateRawtextEndTagName(cp);
    } else {
      this._emitChars("</");
      this.state = State.RAWTEXT;
      this._stateRawtext(cp);
    }
  }
  // RAWTEXT end tag name state
  //------------------------------------------------------------------
  _stateRawtextEndTagName(cp) {
    if (this.handleSpecialEndTag(cp)) {
      this._emitChars("</");
      this.state = State.RAWTEXT;
      this._stateRawtext(cp);
    }
  }
  // Script data less-than sign state
  //------------------------------------------------------------------
  _stateScriptDataLessThanSign(cp) {
    switch (cp) {
      case CODE_POINTS.SOLIDUS: {
        this.state = State.SCRIPT_DATA_END_TAG_OPEN;
        break;
      }
      case CODE_POINTS.EXCLAMATION_MARK: {
        this.state = State.SCRIPT_DATA_ESCAPE_START;
        this._emitChars("<!");
        break;
      }
      default: {
        this._emitChars("<");
        this.state = State.SCRIPT_DATA;
        this._stateScriptData(cp);
      }
    }
  }
  // Script data end tag open state
  //------------------------------------------------------------------
  _stateScriptDataEndTagOpen(cp) {
    if (isAsciiLetter(cp)) {
      this.state = State.SCRIPT_DATA_END_TAG_NAME;
      this._stateScriptDataEndTagName(cp);
    } else {
      this._emitChars("</");
      this.state = State.SCRIPT_DATA;
      this._stateScriptData(cp);
    }
  }
  // Script data end tag name state
  //------------------------------------------------------------------
  _stateScriptDataEndTagName(cp) {
    if (this.handleSpecialEndTag(cp)) {
      this._emitChars("</");
      this.state = State.SCRIPT_DATA;
      this._stateScriptData(cp);
    }
  }
  // Script data escape start state
  //------------------------------------------------------------------
  _stateScriptDataEscapeStart(cp) {
    if (cp === CODE_POINTS.HYPHEN_MINUS) {
      this.state = State.SCRIPT_DATA_ESCAPE_START_DASH;
      this._emitChars("-");
    } else {
      this.state = State.SCRIPT_DATA;
      this._stateScriptData(cp);
    }
  }
  // Script data escape start dash state
  //------------------------------------------------------------------
  _stateScriptDataEscapeStartDash(cp) {
    if (cp === CODE_POINTS.HYPHEN_MINUS) {
      this.state = State.SCRIPT_DATA_ESCAPED_DASH_DASH;
      this._emitChars("-");
    } else {
      this.state = State.SCRIPT_DATA;
      this._stateScriptData(cp);
    }
  }
  // Script data escaped state
  //------------------------------------------------------------------
  _stateScriptDataEscaped(cp) {
    switch (cp) {
      case CODE_POINTS.HYPHEN_MINUS: {
        this.state = State.SCRIPT_DATA_ESCAPED_DASH;
        this._emitChars("-");
        break;
      }
      case CODE_POINTS.LESS_THAN_SIGN: {
        this.state = State.SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN;
        break;
      }
      case CODE_POINTS.NULL: {
        this._err(ERR.unexpectedNullCharacter);
        this._emitChars(REPLACEMENT_CHARACTER);
        break;
      }
      case CODE_POINTS.EOF: {
        this._err(ERR.eofInScriptHtmlCommentLikeText);
        this._emitEOFToken();
        break;
      }
      default: {
        this._emitCodePoint(cp);
      }
    }
  }
  // Script data escaped dash state
  //------------------------------------------------------------------
  _stateScriptDataEscapedDash(cp) {
    switch (cp) {
      case CODE_POINTS.HYPHEN_MINUS: {
        this.state = State.SCRIPT_DATA_ESCAPED_DASH_DASH;
        this._emitChars("-");
        break;
      }
      case CODE_POINTS.LESS_THAN_SIGN: {
        this.state = State.SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN;
        break;
      }
      case CODE_POINTS.NULL: {
        this._err(ERR.unexpectedNullCharacter);
        this.state = State.SCRIPT_DATA_ESCAPED;
        this._emitChars(REPLACEMENT_CHARACTER);
        break;
      }
      case CODE_POINTS.EOF: {
        this._err(ERR.eofInScriptHtmlCommentLikeText);
        this._emitEOFToken();
        break;
      }
      default: {
        this.state = State.SCRIPT_DATA_ESCAPED;
        this._emitCodePoint(cp);
      }
    }
  }
  // Script data escaped dash dash state
  //------------------------------------------------------------------
  _stateScriptDataEscapedDashDash(cp) {
    switch (cp) {
      case CODE_POINTS.HYPHEN_MINUS: {
        this._emitChars("-");
        break;
      }
      case CODE_POINTS.LESS_THAN_SIGN: {
        this.state = State.SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN;
        break;
      }
      case CODE_POINTS.GREATER_THAN_SIGN: {
        this.state = State.SCRIPT_DATA;
        this._emitChars(">");
        break;
      }
      case CODE_POINTS.NULL: {
        this._err(ERR.unexpectedNullCharacter);
        this.state = State.SCRIPT_DATA_ESCAPED;
        this._emitChars(REPLACEMENT_CHARACTER);
        break;
      }
      case CODE_POINTS.EOF: {
        this._err(ERR.eofInScriptHtmlCommentLikeText);
        this._emitEOFToken();
        break;
      }
      default: {
        this.state = State.SCRIPT_DATA_ESCAPED;
        this._emitCodePoint(cp);
      }
    }
  }
  // Script data escaped less-than sign state
  //------------------------------------------------------------------
  _stateScriptDataEscapedLessThanSign(cp) {
    if (cp === CODE_POINTS.SOLIDUS) {
      this.state = State.SCRIPT_DATA_ESCAPED_END_TAG_OPEN;
    } else if (isAsciiLetter(cp)) {
      this._emitChars("<");
      this.state = State.SCRIPT_DATA_DOUBLE_ESCAPE_START;
      this._stateScriptDataDoubleEscapeStart(cp);
    } else {
      this._emitChars("<");
      this.state = State.SCRIPT_DATA_ESCAPED;
      this._stateScriptDataEscaped(cp);
    }
  }
  // Script data escaped end tag open state
  //------------------------------------------------------------------
  _stateScriptDataEscapedEndTagOpen(cp) {
    if (isAsciiLetter(cp)) {
      this.state = State.SCRIPT_DATA_ESCAPED_END_TAG_NAME;
      this._stateScriptDataEscapedEndTagName(cp);
    } else {
      this._emitChars("</");
      this.state = State.SCRIPT_DATA_ESCAPED;
      this._stateScriptDataEscaped(cp);
    }
  }
  // Script data escaped end tag name state
  //------------------------------------------------------------------
  _stateScriptDataEscapedEndTagName(cp) {
    if (this.handleSpecialEndTag(cp)) {
      this._emitChars("</");
      this.state = State.SCRIPT_DATA_ESCAPED;
      this._stateScriptDataEscaped(cp);
    }
  }
  // Script data double escape start state
  //------------------------------------------------------------------
  _stateScriptDataDoubleEscapeStart(cp) {
    if (this.preprocessor.startsWith(SEQUENCES.SCRIPT, false) && isScriptDataDoubleEscapeSequenceEnd(this.preprocessor.peek(SEQUENCES.SCRIPT.length))) {
      this._emitCodePoint(cp);
      for (let i = 0; i < SEQUENCES.SCRIPT.length; i++) {
        this._emitCodePoint(this._consume());
      }
      this.state = State.SCRIPT_DATA_DOUBLE_ESCAPED;
    } else if (!this._ensureHibernation()) {
      this.state = State.SCRIPT_DATA_ESCAPED;
      this._stateScriptDataEscaped(cp);
    }
  }
  // Script data double escaped state
  //------------------------------------------------------------------
  _stateScriptDataDoubleEscaped(cp) {
    switch (cp) {
      case CODE_POINTS.HYPHEN_MINUS: {
        this.state = State.SCRIPT_DATA_DOUBLE_ESCAPED_DASH;
        this._emitChars("-");
        break;
      }
      case CODE_POINTS.LESS_THAN_SIGN: {
        this.state = State.SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN;
        this._emitChars("<");
        break;
      }
      case CODE_POINTS.NULL: {
        this._err(ERR.unexpectedNullCharacter);
        this._emitChars(REPLACEMENT_CHARACTER);
        break;
      }
      case CODE_POINTS.EOF: {
        this._err(ERR.eofInScriptHtmlCommentLikeText);
        this._emitEOFToken();
        break;
      }
      default: {
        this._emitCodePoint(cp);
      }
    }
  }
  // Script data double escaped dash state
  //------------------------------------------------------------------
  _stateScriptDataDoubleEscapedDash(cp) {
    switch (cp) {
      case CODE_POINTS.HYPHEN_MINUS: {
        this.state = State.SCRIPT_DATA_DOUBLE_ESCAPED_DASH_DASH;
        this._emitChars("-");
        break;
      }
      case CODE_POINTS.LESS_THAN_SIGN: {
        this.state = State.SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN;
        this._emitChars("<");
        break;
      }
      case CODE_POINTS.NULL: {
        this._err(ERR.unexpectedNullCharacter);
        this.state = State.SCRIPT_DATA_DOUBLE_ESCAPED;
        this._emitChars(REPLACEMENT_CHARACTER);
        break;
      }
      case CODE_POINTS.EOF: {
        this._err(ERR.eofInScriptHtmlCommentLikeText);
        this._emitEOFToken();
        break;
      }
      default: {
        this.state = State.SCRIPT_DATA_DOUBLE_ESCAPED;
        this._emitCodePoint(cp);
      }
    }
  }
  // Script data double escaped dash dash state
  //------------------------------------------------------------------
  _stateScriptDataDoubleEscapedDashDash(cp) {
    switch (cp) {
      case CODE_POINTS.HYPHEN_MINUS: {
        this._emitChars("-");
        break;
      }
      case CODE_POINTS.LESS_THAN_SIGN: {
        this.state = State.SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN;
        this._emitChars("<");
        break;
      }
      case CODE_POINTS.GREATER_THAN_SIGN: {
        this.state = State.SCRIPT_DATA;
        this._emitChars(">");
        break;
      }
      case CODE_POINTS.NULL: {
        this._err(ERR.unexpectedNullCharacter);
        this.state = State.SCRIPT_DATA_DOUBLE_ESCAPED;
        this._emitChars(REPLACEMENT_CHARACTER);
        break;
      }
      case CODE_POINTS.EOF: {
        this._err(ERR.eofInScriptHtmlCommentLikeText);
        this._emitEOFToken();
        break;
      }
      default: {
        this.state = State.SCRIPT_DATA_DOUBLE_ESCAPED;
        this._emitCodePoint(cp);
      }
    }
  }
  // Script data double escaped less-than sign state
  //------------------------------------------------------------------
  _stateScriptDataDoubleEscapedLessThanSign(cp) {
    if (cp === CODE_POINTS.SOLIDUS) {
      this.state = State.SCRIPT_DATA_DOUBLE_ESCAPE_END;
      this._emitChars("/");
    } else {
      this.state = State.SCRIPT_DATA_DOUBLE_ESCAPED;
      this._stateScriptDataDoubleEscaped(cp);
    }
  }
  // Script data double escape end state
  //------------------------------------------------------------------
  _stateScriptDataDoubleEscapeEnd(cp) {
    if (this.preprocessor.startsWith(SEQUENCES.SCRIPT, false) && isScriptDataDoubleEscapeSequenceEnd(this.preprocessor.peek(SEQUENCES.SCRIPT.length))) {
      this._emitCodePoint(cp);
      for (let i = 0; i < SEQUENCES.SCRIPT.length; i++) {
        this._emitCodePoint(this._consume());
      }
      this.state = State.SCRIPT_DATA_ESCAPED;
    } else if (!this._ensureHibernation()) {
      this.state = State.SCRIPT_DATA_DOUBLE_ESCAPED;
      this._stateScriptDataDoubleEscaped(cp);
    }
  }
  // Before attribute name state
  //------------------------------------------------------------------
  _stateBeforeAttributeName(cp) {
    switch (cp) {
      case CODE_POINTS.SPACE:
      case CODE_POINTS.LINE_FEED:
      case CODE_POINTS.TABULATION:
      case CODE_POINTS.FORM_FEED: {
        break;
      }
      case CODE_POINTS.SOLIDUS:
      case CODE_POINTS.GREATER_THAN_SIGN:
      case CODE_POINTS.EOF: {
        this.state = State.AFTER_ATTRIBUTE_NAME;
        this._stateAfterAttributeName(cp);
        break;
      }
      case CODE_POINTS.EQUALS_SIGN: {
        this._err(ERR.unexpectedEqualsSignBeforeAttributeName);
        this._createAttr("=");
        this.state = State.ATTRIBUTE_NAME;
        break;
      }
      default: {
        this._createAttr("");
        this.state = State.ATTRIBUTE_NAME;
        this._stateAttributeName(cp);
      }
    }
  }
  // Attribute name state
  //------------------------------------------------------------------
  _stateAttributeName(cp) {
    switch (cp) {
      case CODE_POINTS.SPACE:
      case CODE_POINTS.LINE_FEED:
      case CODE_POINTS.TABULATION:
      case CODE_POINTS.FORM_FEED:
      case CODE_POINTS.SOLIDUS:
      case CODE_POINTS.GREATER_THAN_SIGN:
      case CODE_POINTS.EOF: {
        this._leaveAttrName();
        this.state = State.AFTER_ATTRIBUTE_NAME;
        this._stateAfterAttributeName(cp);
        break;
      }
      case CODE_POINTS.EQUALS_SIGN: {
        this._leaveAttrName();
        this.state = State.BEFORE_ATTRIBUTE_VALUE;
        break;
      }
      case CODE_POINTS.QUOTATION_MARK:
      case CODE_POINTS.APOSTROPHE:
      case CODE_POINTS.LESS_THAN_SIGN: {
        this._err(ERR.unexpectedCharacterInAttributeName);
        this.currentAttr.name += String.fromCodePoint(cp);
        break;
      }
      case CODE_POINTS.NULL: {
        this._err(ERR.unexpectedNullCharacter);
        this.currentAttr.name += REPLACEMENT_CHARACTER;
        break;
      }
      default: {
        this.currentAttr.name += String.fromCodePoint(isAsciiUpper(cp) ? toAsciiLower(cp) : cp);
      }
    }
  }
  // After attribute name state
  //------------------------------------------------------------------
  _stateAfterAttributeName(cp) {
    switch (cp) {
      case CODE_POINTS.SPACE:
      case CODE_POINTS.LINE_FEED:
      case CODE_POINTS.TABULATION:
      case CODE_POINTS.FORM_FEED: {
        break;
      }
      case CODE_POINTS.SOLIDUS: {
        this.state = State.SELF_CLOSING_START_TAG;
        break;
      }
      case CODE_POINTS.EQUALS_SIGN: {
        this.state = State.BEFORE_ATTRIBUTE_VALUE;
        break;
      }
      case CODE_POINTS.GREATER_THAN_SIGN: {
        this.state = State.DATA;
        this.emitCurrentTagToken();
        break;
      }
      case CODE_POINTS.EOF: {
        this._err(ERR.eofInTag);
        this._emitEOFToken();
        break;
      }
      default: {
        this._createAttr("");
        this.state = State.ATTRIBUTE_NAME;
        this._stateAttributeName(cp);
      }
    }
  }
  // Before attribute value state
  //------------------------------------------------------------------
  _stateBeforeAttributeValue(cp) {
    switch (cp) {
      case CODE_POINTS.SPACE:
      case CODE_POINTS.LINE_FEED:
      case CODE_POINTS.TABULATION:
      case CODE_POINTS.FORM_FEED: {
        break;
      }
      case CODE_POINTS.QUOTATION_MARK: {
        this.state = State.ATTRIBUTE_VALUE_DOUBLE_QUOTED;
        break;
      }
      case CODE_POINTS.APOSTROPHE: {
        this.state = State.ATTRIBUTE_VALUE_SINGLE_QUOTED;
        break;
      }
      case CODE_POINTS.GREATER_THAN_SIGN: {
        this._err(ERR.missingAttributeValue);
        this.state = State.DATA;
        this.emitCurrentTagToken();
        break;
      }
      default: {
        this.state = State.ATTRIBUTE_VALUE_UNQUOTED;
        this._stateAttributeValueUnquoted(cp);
      }
    }
  }
  // Attribute value (double-quoted) state
  //------------------------------------------------------------------
  _stateAttributeValueDoubleQuoted(cp) {
    switch (cp) {
      case CODE_POINTS.QUOTATION_MARK: {
        this.state = State.AFTER_ATTRIBUTE_VALUE_QUOTED;
        break;
      }
      case CODE_POINTS.AMPERSAND: {
        this._startCharacterReference();
        break;
      }
      case CODE_POINTS.NULL: {
        this._err(ERR.unexpectedNullCharacter);
        this.currentAttr.value += REPLACEMENT_CHARACTER;
        break;
      }
      case CODE_POINTS.EOF: {
        this._err(ERR.eofInTag);
        this._emitEOFToken();
        break;
      }
      default: {
        this.currentAttr.value += String.fromCodePoint(cp);
      }
    }
  }
  // Attribute value (single-quoted) state
  //------------------------------------------------------------------
  _stateAttributeValueSingleQuoted(cp) {
    switch (cp) {
      case CODE_POINTS.APOSTROPHE: {
        this.state = State.AFTER_ATTRIBUTE_VALUE_QUOTED;
        break;
      }
      case CODE_POINTS.AMPERSAND: {
        this._startCharacterReference();
        break;
      }
      case CODE_POINTS.NULL: {
        this._err(ERR.unexpectedNullCharacter);
        this.currentAttr.value += REPLACEMENT_CHARACTER;
        break;
      }
      case CODE_POINTS.EOF: {
        this._err(ERR.eofInTag);
        this._emitEOFToken();
        break;
      }
      default: {
        this.currentAttr.value += String.fromCodePoint(cp);
      }
    }
  }
  // Attribute value (unquoted) state
  //------------------------------------------------------------------
  _stateAttributeValueUnquoted(cp) {
    switch (cp) {
      case CODE_POINTS.SPACE:
      case CODE_POINTS.LINE_FEED:
      case CODE_POINTS.TABULATION:
      case CODE_POINTS.FORM_FEED: {
        this._leaveAttrValue();
        this.state = State.BEFORE_ATTRIBUTE_NAME;
        break;
      }
      case CODE_POINTS.AMPERSAND: {
        this._startCharacterReference();
        break;
      }
      case CODE_POINTS.GREATER_THAN_SIGN: {
        this._leaveAttrValue();
        this.state = State.DATA;
        this.emitCurrentTagToken();
        break;
      }
      case CODE_POINTS.NULL: {
        this._err(ERR.unexpectedNullCharacter);
        this.currentAttr.value += REPLACEMENT_CHARACTER;
        break;
      }
      case CODE_POINTS.QUOTATION_MARK:
      case CODE_POINTS.APOSTROPHE:
      case CODE_POINTS.LESS_THAN_SIGN:
      case CODE_POINTS.EQUALS_SIGN:
      case CODE_POINTS.GRAVE_ACCENT: {
        this._err(ERR.unexpectedCharacterInUnquotedAttributeValue);
        this.currentAttr.value += String.fromCodePoint(cp);
        break;
      }
      case CODE_POINTS.EOF: {
        this._err(ERR.eofInTag);
        this._emitEOFToken();
        break;
      }
      default: {
        this.currentAttr.value += String.fromCodePoint(cp);
      }
    }
  }
  // After attribute value (quoted) state
  //------------------------------------------------------------------
  _stateAfterAttributeValueQuoted(cp) {
    switch (cp) {
      case CODE_POINTS.SPACE:
      case CODE_POINTS.LINE_FEED:
      case CODE_POINTS.TABULATION:
      case CODE_POINTS.FORM_FEED: {
        this._leaveAttrValue();
        this.state = State.BEFORE_ATTRIBUTE_NAME;
        break;
      }
      case CODE_POINTS.SOLIDUS: {
        this._leaveAttrValue();
        this.state = State.SELF_CLOSING_START_TAG;
        break;
      }
      case CODE_POINTS.GREATER_THAN_SIGN: {
        this._leaveAttrValue();
        this.state = State.DATA;
        this.emitCurrentTagToken();
        break;
      }
      case CODE_POINTS.EOF: {
        this._err(ERR.eofInTag);
        this._emitEOFToken();
        break;
      }
      default: {
        this._err(ERR.missingWhitespaceBetweenAttributes);
        this.state = State.BEFORE_ATTRIBUTE_NAME;
        this._stateBeforeAttributeName(cp);
      }
    }
  }
  // Self-closing start tag state
  //------------------------------------------------------------------
  _stateSelfClosingStartTag(cp) {
    switch (cp) {
      case CODE_POINTS.GREATER_THAN_SIGN: {
        const token = this.currentToken;
        token.selfClosing = true;
        this.state = State.DATA;
        this.emitCurrentTagToken();
        break;
      }
      case CODE_POINTS.EOF: {
        this._err(ERR.eofInTag);
        this._emitEOFToken();
        break;
      }
      default: {
        this._err(ERR.unexpectedSolidusInTag);
        this.state = State.BEFORE_ATTRIBUTE_NAME;
        this._stateBeforeAttributeName(cp);
      }
    }
  }
  // Bogus comment state
  //------------------------------------------------------------------
  _stateBogusComment(cp) {
    const token = this.currentToken;
    switch (cp) {
      case CODE_POINTS.GREATER_THAN_SIGN: {
        this.state = State.DATA;
        this.emitCurrentComment(token);
        break;
      }
      case CODE_POINTS.EOF: {
        this.emitCurrentComment(token);
        this._emitEOFToken();
        break;
      }
      case CODE_POINTS.NULL: {
        this._err(ERR.unexpectedNullCharacter);
        token.data += REPLACEMENT_CHARACTER;
        break;
      }
      default: {
        token.data += String.fromCodePoint(cp);
      }
    }
  }
  // Markup declaration open state
  //------------------------------------------------------------------
  _stateMarkupDeclarationOpen(cp) {
    if (this._consumeSequenceIfMatch(SEQUENCES.DASH_DASH, true)) {
      this._createCommentToken(SEQUENCES.DASH_DASH.length + 1);
      this.state = State.COMMENT_START;
    } else if (this._consumeSequenceIfMatch(SEQUENCES.DOCTYPE, false)) {
      this.currentLocation = this.getCurrentLocation(SEQUENCES.DOCTYPE.length + 1);
      this.state = State.DOCTYPE;
    } else if (this._consumeSequenceIfMatch(SEQUENCES.CDATA_START, true)) {
      if (this.inForeignNode) {
        this.state = State.CDATA_SECTION;
      } else {
        this._err(ERR.cdataInHtmlContent);
        this._createCommentToken(SEQUENCES.CDATA_START.length + 1);
        this.currentToken.data = "[CDATA[";
        this.state = State.BOGUS_COMMENT;
      }
    } else if (!this._ensureHibernation()) {
      this._err(ERR.incorrectlyOpenedComment);
      this._createCommentToken(2);
      this.state = State.BOGUS_COMMENT;
      this._stateBogusComment(cp);
    }
  }
  // Comment start state
  //------------------------------------------------------------------
  _stateCommentStart(cp) {
    switch (cp) {
      case CODE_POINTS.HYPHEN_MINUS: {
        this.state = State.COMMENT_START_DASH;
        break;
      }
      case CODE_POINTS.GREATER_THAN_SIGN: {
        this._err(ERR.abruptClosingOfEmptyComment);
        this.state = State.DATA;
        const token = this.currentToken;
        this.emitCurrentComment(token);
        break;
      }
      default: {
        this.state = State.COMMENT;
        this._stateComment(cp);
      }
    }
  }
  // Comment start dash state
  //------------------------------------------------------------------
  _stateCommentStartDash(cp) {
    const token = this.currentToken;
    switch (cp) {
      case CODE_POINTS.HYPHEN_MINUS: {
        this.state = State.COMMENT_END;
        break;
      }
      case CODE_POINTS.GREATER_THAN_SIGN: {
        this._err(ERR.abruptClosingOfEmptyComment);
        this.state = State.DATA;
        this.emitCurrentComment(token);
        break;
      }
      case CODE_POINTS.EOF: {
        this._err(ERR.eofInComment);
        this.emitCurrentComment(token);
        this._emitEOFToken();
        break;
      }
      default: {
        token.data += "-";
        this.state = State.COMMENT;
        this._stateComment(cp);
      }
    }
  }
  // Comment state
  //------------------------------------------------------------------
  _stateComment(cp) {
    const token = this.currentToken;
    switch (cp) {
      case CODE_POINTS.HYPHEN_MINUS: {
        this.state = State.COMMENT_END_DASH;
        break;
      }
      case CODE_POINTS.LESS_THAN_SIGN: {
        token.data += "<";
        this.state = State.COMMENT_LESS_THAN_SIGN;
        break;
      }
      case CODE_POINTS.NULL: {
        this._err(ERR.unexpectedNullCharacter);
        token.data += REPLACEMENT_CHARACTER;
        break;
      }
      case CODE_POINTS.EOF: {
        this._err(ERR.eofInComment);
        this.emitCurrentComment(token);
        this._emitEOFToken();
        break;
      }
      default: {
        token.data += String.fromCodePoint(cp);
      }
    }
  }
  // Comment less-than sign state
  //------------------------------------------------------------------
  _stateCommentLessThanSign(cp) {
    const token = this.currentToken;
    switch (cp) {
      case CODE_POINTS.EXCLAMATION_MARK: {
        token.data += "!";
        this.state = State.COMMENT_LESS_THAN_SIGN_BANG;
        break;
      }
      case CODE_POINTS.LESS_THAN_SIGN: {
        token.data += "<";
        break;
      }
      default: {
        this.state = State.COMMENT;
        this._stateComment(cp);
      }
    }
  }
  // Comment less-than sign bang state
  //------------------------------------------------------------------
  _stateCommentLessThanSignBang(cp) {
    if (cp === CODE_POINTS.HYPHEN_MINUS) {
      this.state = State.COMMENT_LESS_THAN_SIGN_BANG_DASH;
    } else {
      this.state = State.COMMENT;
      this._stateComment(cp);
    }
  }
  // Comment less-than sign bang dash state
  //------------------------------------------------------------------
  _stateCommentLessThanSignBangDash(cp) {
    if (cp === CODE_POINTS.HYPHEN_MINUS) {
      this.state = State.COMMENT_LESS_THAN_SIGN_BANG_DASH_DASH;
    } else {
      this.state = State.COMMENT_END_DASH;
      this._stateCommentEndDash(cp);
    }
  }
  // Comment less-than sign bang dash dash state
  //------------------------------------------------------------------
  _stateCommentLessThanSignBangDashDash(cp) {
    if (cp !== CODE_POINTS.GREATER_THAN_SIGN && cp !== CODE_POINTS.EOF) {
      this._err(ERR.nestedComment);
    }
    this.state = State.COMMENT_END;
    this._stateCommentEnd(cp);
  }
  // Comment end dash state
  //------------------------------------------------------------------
  _stateCommentEndDash(cp) {
    const token = this.currentToken;
    switch (cp) {
      case CODE_POINTS.HYPHEN_MINUS: {
        this.state = State.COMMENT_END;
        break;
      }
      case CODE_POINTS.EOF: {
        this._err(ERR.eofInComment);
        this.emitCurrentComment(token);
        this._emitEOFToken();
        break;
      }
      default: {
        token.data += "-";
        this.state = State.COMMENT;
        this._stateComment(cp);
      }
    }
  }
  // Comment end state
  //------------------------------------------------------------------
  _stateCommentEnd(cp) {
    const token = this.currentToken;
    switch (cp) {
      case CODE_POINTS.GREATER_THAN_SIGN: {
        this.state = State.DATA;
        this.emitCurrentComment(token);
        break;
      }
      case CODE_POINTS.EXCLAMATION_MARK: {
        this.state = State.COMMENT_END_BANG;
        break;
      }
      case CODE_POINTS.HYPHEN_MINUS: {
        token.data += "-";
        break;
      }
      case CODE_POINTS.EOF: {
        this._err(ERR.eofInComment);
        this.emitCurrentComment(token);
        this._emitEOFToken();
        break;
      }
      default: {
        token.data += "--";
        this.state = State.COMMENT;
        this._stateComment(cp);
      }
    }
  }
  // Comment end bang state
  //------------------------------------------------------------------
  _stateCommentEndBang(cp) {
    const token = this.currentToken;
    switch (cp) {
      case CODE_POINTS.HYPHEN_MINUS: {
        token.data += "--!";
        this.state = State.COMMENT_END_DASH;
        break;
      }
      case CODE_POINTS.GREATER_THAN_SIGN: {
        this._err(ERR.incorrectlyClosedComment);
        this.state = State.DATA;
        this.emitCurrentComment(token);
        break;
      }
      case CODE_POINTS.EOF: {
        this._err(ERR.eofInComment);
        this.emitCurrentComment(token);
        this._emitEOFToken();
        break;
      }
      default: {
        token.data += "--!";
        this.state = State.COMMENT;
        this._stateComment(cp);
      }
    }
  }
  // DOCTYPE state
  //------------------------------------------------------------------
  _stateDoctype(cp) {
    switch (cp) {
      case CODE_POINTS.SPACE:
      case CODE_POINTS.LINE_FEED:
      case CODE_POINTS.TABULATION:
      case CODE_POINTS.FORM_FEED: {
        this.state = State.BEFORE_DOCTYPE_NAME;
        break;
      }
      case CODE_POINTS.GREATER_THAN_SIGN: {
        this.state = State.BEFORE_DOCTYPE_NAME;
        this._stateBeforeDoctypeName(cp);
        break;
      }
      case CODE_POINTS.EOF: {
        this._err(ERR.eofInDoctype);
        this._createDoctypeToken(null);
        const token = this.currentToken;
        token.forceQuirks = true;
        this.emitCurrentDoctype(token);
        this._emitEOFToken();
        break;
      }
      default: {
        this._err(ERR.missingWhitespaceBeforeDoctypeName);
        this.state = State.BEFORE_DOCTYPE_NAME;
        this._stateBeforeDoctypeName(cp);
      }
    }
  }
  // Before DOCTYPE name state
  //------------------------------------------------------------------
  _stateBeforeDoctypeName(cp) {
    if (isAsciiUpper(cp)) {
      this._createDoctypeToken(String.fromCharCode(toAsciiLower(cp)));
      this.state = State.DOCTYPE_NAME;
    } else
      switch (cp) {
        case CODE_POINTS.SPACE:
        case CODE_POINTS.LINE_FEED:
        case CODE_POINTS.TABULATION:
        case CODE_POINTS.FORM_FEED: {
          break;
        }
        case CODE_POINTS.NULL: {
          this._err(ERR.unexpectedNullCharacter);
          this._createDoctypeToken(REPLACEMENT_CHARACTER);
          this.state = State.DOCTYPE_NAME;
          break;
        }
        case CODE_POINTS.GREATER_THAN_SIGN: {
          this._err(ERR.missingDoctypeName);
          this._createDoctypeToken(null);
          const token = this.currentToken;
          token.forceQuirks = true;
          this.emitCurrentDoctype(token);
          this.state = State.DATA;
          break;
        }
        case CODE_POINTS.EOF: {
          this._err(ERR.eofInDoctype);
          this._createDoctypeToken(null);
          const token = this.currentToken;
          token.forceQuirks = true;
          this.emitCurrentDoctype(token);
          this._emitEOFToken();
          break;
        }
        default: {
          this._createDoctypeToken(String.fromCodePoint(cp));
          this.state = State.DOCTYPE_NAME;
        }
      }
  }
  // DOCTYPE name state
  //------------------------------------------------------------------
  _stateDoctypeName(cp) {
    const token = this.currentToken;
    switch (cp) {
      case CODE_POINTS.SPACE:
      case CODE_POINTS.LINE_FEED:
      case CODE_POINTS.TABULATION:
      case CODE_POINTS.FORM_FEED: {
        this.state = State.AFTER_DOCTYPE_NAME;
        break;
      }
      case CODE_POINTS.GREATER_THAN_SIGN: {
        this.state = State.DATA;
        this.emitCurrentDoctype(token);
        break;
      }
      case CODE_POINTS.NULL: {
        this._err(ERR.unexpectedNullCharacter);
        token.name += REPLACEMENT_CHARACTER;
        break;
      }
      case CODE_POINTS.EOF: {
        this._err(ERR.eofInDoctype);
        token.forceQuirks = true;
        this.emitCurrentDoctype(token);
        this._emitEOFToken();
        break;
      }
      default: {
        token.name += String.fromCodePoint(isAsciiUpper(cp) ? toAsciiLower(cp) : cp);
      }
    }
  }
  // After DOCTYPE name state
  //------------------------------------------------------------------
  _stateAfterDoctypeName(cp) {
    const token = this.currentToken;
    switch (cp) {
      case CODE_POINTS.SPACE:
      case CODE_POINTS.LINE_FEED:
      case CODE_POINTS.TABULATION:
      case CODE_POINTS.FORM_FEED: {
        break;
      }
      case CODE_POINTS.GREATER_THAN_SIGN: {
        this.state = State.DATA;
        this.emitCurrentDoctype(token);
        break;
      }
      case CODE_POINTS.EOF: {
        this._err(ERR.eofInDoctype);
        token.forceQuirks = true;
        this.emitCurrentDoctype(token);
        this._emitEOFToken();
        break;
      }
      default: {
        if (this._consumeSequenceIfMatch(SEQUENCES.PUBLIC, false)) {
          this.state = State.AFTER_DOCTYPE_PUBLIC_KEYWORD;
        } else if (this._consumeSequenceIfMatch(SEQUENCES.SYSTEM, false)) {
          this.state = State.AFTER_DOCTYPE_SYSTEM_KEYWORD;
        } else if (!this._ensureHibernation()) {
          this._err(ERR.invalidCharacterSequenceAfterDoctypeName);
          token.forceQuirks = true;
          this.state = State.BOGUS_DOCTYPE;
          this._stateBogusDoctype(cp);
        }
      }
    }
  }
  // After DOCTYPE public keyword state
  //------------------------------------------------------------------
  _stateAfterDoctypePublicKeyword(cp) {
    const token = this.currentToken;
    switch (cp) {
      case CODE_POINTS.SPACE:
      case CODE_POINTS.LINE_FEED:
      case CODE_POINTS.TABULATION:
      case CODE_POINTS.FORM_FEED: {
        this.state = State.BEFORE_DOCTYPE_PUBLIC_IDENTIFIER;
        break;
      }
      case CODE_POINTS.QUOTATION_MARK: {
        this._err(ERR.missingWhitespaceAfterDoctypePublicKeyword);
        token.publicId = "";
        this.state = State.DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED;
        break;
      }
      case CODE_POINTS.APOSTROPHE: {
        this._err(ERR.missingWhitespaceAfterDoctypePublicKeyword);
        token.publicId = "";
        this.state = State.DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED;
        break;
      }
      case CODE_POINTS.GREATER_THAN_SIGN: {
        this._err(ERR.missingDoctypePublicIdentifier);
        token.forceQuirks = true;
        this.state = State.DATA;
        this.emitCurrentDoctype(token);
        break;
      }
      case CODE_POINTS.EOF: {
        this._err(ERR.eofInDoctype);
        token.forceQuirks = true;
        this.emitCurrentDoctype(token);
        this._emitEOFToken();
        break;
      }
      default: {
        this._err(ERR.missingQuoteBeforeDoctypePublicIdentifier);
        token.forceQuirks = true;
        this.state = State.BOGUS_DOCTYPE;
        this._stateBogusDoctype(cp);
      }
    }
  }
  // Before DOCTYPE public identifier state
  //------------------------------------------------------------------
  _stateBeforeDoctypePublicIdentifier(cp) {
    const token = this.currentToken;
    switch (cp) {
      case CODE_POINTS.SPACE:
      case CODE_POINTS.LINE_FEED:
      case CODE_POINTS.TABULATION:
      case CODE_POINTS.FORM_FEED: {
        break;
      }
      case CODE_POINTS.QUOTATION_MARK: {
        token.publicId = "";
        this.state = State.DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED;
        break;
      }
      case CODE_POINTS.APOSTROPHE: {
        token.publicId = "";
        this.state = State.DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED;
        break;
      }
      case CODE_POINTS.GREATER_THAN_SIGN: {
        this._err(ERR.missingDoctypePublicIdentifier);
        token.forceQuirks = true;
        this.state = State.DATA;
        this.emitCurrentDoctype(token);
        break;
      }
      case CODE_POINTS.EOF: {
        this._err(ERR.eofInDoctype);
        token.forceQuirks = true;
        this.emitCurrentDoctype(token);
        this._emitEOFToken();
        break;
      }
      default: {
        this._err(ERR.missingQuoteBeforeDoctypePublicIdentifier);
        token.forceQuirks = true;
        this.state = State.BOGUS_DOCTYPE;
        this._stateBogusDoctype(cp);
      }
    }
  }
  // DOCTYPE public identifier (double-quoted) state
  //------------------------------------------------------------------
  _stateDoctypePublicIdentifierDoubleQuoted(cp) {
    const token = this.currentToken;
    switch (cp) {
      case CODE_POINTS.QUOTATION_MARK: {
        this.state = State.AFTER_DOCTYPE_PUBLIC_IDENTIFIER;
        break;
      }
      case CODE_POINTS.NULL: {
        this._err(ERR.unexpectedNullCharacter);
        token.publicId += REPLACEMENT_CHARACTER;
        break;
      }
      case CODE_POINTS.GREATER_THAN_SIGN: {
        this._err(ERR.abruptDoctypePublicIdentifier);
        token.forceQuirks = true;
        this.emitCurrentDoctype(token);
        this.state = State.DATA;
        break;
      }
      case CODE_POINTS.EOF: {
        this._err(ERR.eofInDoctype);
        token.forceQuirks = true;
        this.emitCurrentDoctype(token);
        this._emitEOFToken();
        break;
      }
      default: {
        token.publicId += String.fromCodePoint(cp);
      }
    }
  }
  // DOCTYPE public identifier (single-quoted) state
  //------------------------------------------------------------------
  _stateDoctypePublicIdentifierSingleQuoted(cp) {
    const token = this.currentToken;
    switch (cp) {
      case CODE_POINTS.APOSTROPHE: {
        this.state = State.AFTER_DOCTYPE_PUBLIC_IDENTIFIER;
        break;
      }
      case CODE_POINTS.NULL: {
        this._err(ERR.unexpectedNullCharacter);
        token.publicId += REPLACEMENT_CHARACTER;
        break;
      }
      case CODE_POINTS.GREATER_THAN_SIGN: {
        this._err(ERR.abruptDoctypePublicIdentifier);
        token.forceQuirks = true;
        this.emitCurrentDoctype(token);
        this.state = State.DATA;
        break;
      }
      case CODE_POINTS.EOF: {
        this._err(ERR.eofInDoctype);
        token.forceQuirks = true;
        this.emitCurrentDoctype(token);
        this._emitEOFToken();
        break;
      }
      default: {
        token.publicId += String.fromCodePoint(cp);
      }
    }
  }
  // After DOCTYPE public identifier state
  //------------------------------------------------------------------
  _stateAfterDoctypePublicIdentifier(cp) {
    const token = this.currentToken;
    switch (cp) {
      case CODE_POINTS.SPACE:
      case CODE_POINTS.LINE_FEED:
      case CODE_POINTS.TABULATION:
      case CODE_POINTS.FORM_FEED: {
        this.state = State.BETWEEN_DOCTYPE_PUBLIC_AND_SYSTEM_IDENTIFIERS;
        break;
      }
      case CODE_POINTS.GREATER_THAN_SIGN: {
        this.state = State.DATA;
        this.emitCurrentDoctype(token);
        break;
      }
      case CODE_POINTS.QUOTATION_MARK: {
        this._err(ERR.missingWhitespaceBetweenDoctypePublicAndSystemIdentifiers);
        token.systemId = "";
        this.state = State.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED;
        break;
      }
      case CODE_POINTS.APOSTROPHE: {
        this._err(ERR.missingWhitespaceBetweenDoctypePublicAndSystemIdentifiers);
        token.systemId = "";
        this.state = State.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED;
        break;
      }
      case CODE_POINTS.EOF: {
        this._err(ERR.eofInDoctype);
        token.forceQuirks = true;
        this.emitCurrentDoctype(token);
        this._emitEOFToken();
        break;
      }
      default: {
        this._err(ERR.missingQuoteBeforeDoctypeSystemIdentifier);
        token.forceQuirks = true;
        this.state = State.BOGUS_DOCTYPE;
        this._stateBogusDoctype(cp);
      }
    }
  }
  // Between DOCTYPE public and system identifiers state
  //------------------------------------------------------------------
  _stateBetweenDoctypePublicAndSystemIdentifiers(cp) {
    const token = this.currentToken;
    switch (cp) {
      case CODE_POINTS.SPACE:
      case CODE_POINTS.LINE_FEED:
      case CODE_POINTS.TABULATION:
      case CODE_POINTS.FORM_FEED: {
        break;
      }
      case CODE_POINTS.GREATER_THAN_SIGN: {
        this.emitCurrentDoctype(token);
        this.state = State.DATA;
        break;
      }
      case CODE_POINTS.QUOTATION_MARK: {
        token.systemId = "";
        this.state = State.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED;
        break;
      }
      case CODE_POINTS.APOSTROPHE: {
        token.systemId = "";
        this.state = State.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED;
        break;
      }
      case CODE_POINTS.EOF: {
        this._err(ERR.eofInDoctype);
        token.forceQuirks = true;
        this.emitCurrentDoctype(token);
        this._emitEOFToken();
        break;
      }
      default: {
        this._err(ERR.missingQuoteBeforeDoctypeSystemIdentifier);
        token.forceQuirks = true;
        this.state = State.BOGUS_DOCTYPE;
        this._stateBogusDoctype(cp);
      }
    }
  }
  // After DOCTYPE system keyword state
  //------------------------------------------------------------------
  _stateAfterDoctypeSystemKeyword(cp) {
    const token = this.currentToken;
    switch (cp) {
      case CODE_POINTS.SPACE:
      case CODE_POINTS.LINE_FEED:
      case CODE_POINTS.TABULATION:
      case CODE_POINTS.FORM_FEED: {
        this.state = State.BEFORE_DOCTYPE_SYSTEM_IDENTIFIER;
        break;
      }
      case CODE_POINTS.QUOTATION_MARK: {
        this._err(ERR.missingWhitespaceAfterDoctypeSystemKeyword);
        token.systemId = "";
        this.state = State.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED;
        break;
      }
      case CODE_POINTS.APOSTROPHE: {
        this._err(ERR.missingWhitespaceAfterDoctypeSystemKeyword);
        token.systemId = "";
        this.state = State.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED;
        break;
      }
      case CODE_POINTS.GREATER_THAN_SIGN: {
        this._err(ERR.missingDoctypeSystemIdentifier);
        token.forceQuirks = true;
        this.state = State.DATA;
        this.emitCurrentDoctype(token);
        break;
      }
      case CODE_POINTS.EOF: {
        this._err(ERR.eofInDoctype);
        token.forceQuirks = true;
        this.emitCurrentDoctype(token);
        this._emitEOFToken();
        break;
      }
      default: {
        this._err(ERR.missingQuoteBeforeDoctypeSystemIdentifier);
        token.forceQuirks = true;
        this.state = State.BOGUS_DOCTYPE;
        this._stateBogusDoctype(cp);
      }
    }
  }
  // Before DOCTYPE system identifier state
  //------------------------------------------------------------------
  _stateBeforeDoctypeSystemIdentifier(cp) {
    const token = this.currentToken;
    switch (cp) {
      case CODE_POINTS.SPACE:
      case CODE_POINTS.LINE_FEED:
      case CODE_POINTS.TABULATION:
      case CODE_POINTS.FORM_FEED: {
        break;
      }
      case CODE_POINTS.QUOTATION_MARK: {
        token.systemId = "";
        this.state = State.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED;
        break;
      }
      case CODE_POINTS.APOSTROPHE: {
        token.systemId = "";
        this.state = State.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED;
        break;
      }
      case CODE_POINTS.GREATER_THAN_SIGN: {
        this._err(ERR.missingDoctypeSystemIdentifier);
        token.forceQuirks = true;
        this.state = State.DATA;
        this.emitCurrentDoctype(token);
        break;
      }
      case CODE_POINTS.EOF: {
        this._err(ERR.eofInDoctype);
        token.forceQuirks = true;
        this.emitCurrentDoctype(token);
        this._emitEOFToken();
        break;
      }
      default: {
        this._err(ERR.missingQuoteBeforeDoctypeSystemIdentifier);
        token.forceQuirks = true;
        this.state = State.BOGUS_DOCTYPE;
        this._stateBogusDoctype(cp);
      }
    }
  }
  // DOCTYPE system identifier (double-quoted) state
  //------------------------------------------------------------------
  _stateDoctypeSystemIdentifierDoubleQuoted(cp) {
    const token = this.currentToken;
    switch (cp) {
      case CODE_POINTS.QUOTATION_MARK: {
        this.state = State.AFTER_DOCTYPE_SYSTEM_IDENTIFIER;
        break;
      }
      case CODE_POINTS.NULL: {
        this._err(ERR.unexpectedNullCharacter);
        token.systemId += REPLACEMENT_CHARACTER;
        break;
      }
      case CODE_POINTS.GREATER_THAN_SIGN: {
        this._err(ERR.abruptDoctypeSystemIdentifier);
        token.forceQuirks = true;
        this.emitCurrentDoctype(token);
        this.state = State.DATA;
        break;
      }
      case CODE_POINTS.EOF: {
        this._err(ERR.eofInDoctype);
        token.forceQuirks = true;
        this.emitCurrentDoctype(token);
        this._emitEOFToken();
        break;
      }
      default: {
        token.systemId += String.fromCodePoint(cp);
      }
    }
  }
  // DOCTYPE system identifier (single-quoted) state
  //------------------------------------------------------------------
  _stateDoctypeSystemIdentifierSingleQuoted(cp) {
    const token = this.currentToken;
    switch (cp) {
      case CODE_POINTS.APOSTROPHE: {
        this.state = State.AFTER_DOCTYPE_SYSTEM_IDENTIFIER;
        break;
      }
      case CODE_POINTS.NULL: {
        this._err(ERR.unexpectedNullCharacter);
        token.systemId += REPLACEMENT_CHARACTER;
        break;
      }
      case CODE_POINTS.GREATER_THAN_SIGN: {
        this._err(ERR.abruptDoctypeSystemIdentifier);
        token.forceQuirks = true;
        this.emitCurrentDoctype(token);
        this.state = State.DATA;
        break;
      }
      case CODE_POINTS.EOF: {
        this._err(ERR.eofInDoctype);
        token.forceQuirks = true;
        this.emitCurrentDoctype(token);
        this._emitEOFToken();
        break;
      }
      default: {
        token.systemId += String.fromCodePoint(cp);
      }
    }
  }
  // After DOCTYPE system identifier state
  //------------------------------------------------------------------
  _stateAfterDoctypeSystemIdentifier(cp) {
    const token = this.currentToken;
    switch (cp) {
      case CODE_POINTS.SPACE:
      case CODE_POINTS.LINE_FEED:
      case CODE_POINTS.TABULATION:
      case CODE_POINTS.FORM_FEED: {
        break;
      }
      case CODE_POINTS.GREATER_THAN_SIGN: {
        this.emitCurrentDoctype(token);
        this.state = State.DATA;
        break;
      }
      case CODE_POINTS.EOF: {
        this._err(ERR.eofInDoctype);
        token.forceQuirks = true;
        this.emitCurrentDoctype(token);
        this._emitEOFToken();
        break;
      }
      default: {
        this._err(ERR.unexpectedCharacterAfterDoctypeSystemIdentifier);
        this.state = State.BOGUS_DOCTYPE;
        this._stateBogusDoctype(cp);
      }
    }
  }
  // Bogus DOCTYPE state
  //------------------------------------------------------------------
  _stateBogusDoctype(cp) {
    const token = this.currentToken;
    switch (cp) {
      case CODE_POINTS.GREATER_THAN_SIGN: {
        this.emitCurrentDoctype(token);
        this.state = State.DATA;
        break;
      }
      case CODE_POINTS.NULL: {
        this._err(ERR.unexpectedNullCharacter);
        break;
      }
      case CODE_POINTS.EOF: {
        this.emitCurrentDoctype(token);
        this._emitEOFToken();
        break;
      }
      default:
    }
  }
  // CDATA section state
  //------------------------------------------------------------------
  _stateCdataSection(cp) {
    switch (cp) {
      case CODE_POINTS.RIGHT_SQUARE_BRACKET: {
        this.state = State.CDATA_SECTION_BRACKET;
        break;
      }
      case CODE_POINTS.EOF: {
        this._err(ERR.eofInCdata);
        this._emitEOFToken();
        break;
      }
      default: {
        this._emitCodePoint(cp);
      }
    }
  }
  // CDATA section bracket state
  //------------------------------------------------------------------
  _stateCdataSectionBracket(cp) {
    if (cp === CODE_POINTS.RIGHT_SQUARE_BRACKET) {
      this.state = State.CDATA_SECTION_END;
    } else {
      this._emitChars("]");
      this.state = State.CDATA_SECTION;
      this._stateCdataSection(cp);
    }
  }
  // CDATA section end state
  //------------------------------------------------------------------
  _stateCdataSectionEnd(cp) {
    switch (cp) {
      case CODE_POINTS.GREATER_THAN_SIGN: {
        this.state = State.DATA;
        break;
      }
      case CODE_POINTS.RIGHT_SQUARE_BRACKET: {
        this._emitChars("]");
        break;
      }
      default: {
        this._emitChars("]]");
        this.state = State.CDATA_SECTION;
        this._stateCdataSection(cp);
      }
    }
  }
  // Character reference state
  //------------------------------------------------------------------
  _stateCharacterReference() {
    let length = this.entityDecoder.write(this.preprocessor.html, this.preprocessor.pos);
    if (length < 0) {
      if (this.preprocessor.lastChunkWritten) {
        length = this.entityDecoder.end();
      } else {
        this.active = false;
        this.preprocessor.pos = this.preprocessor.html.length - 1;
        this.consumedAfterSnapshot = 0;
        this.preprocessor.endOfChunkHit = true;
        return;
      }
    }
    if (length === 0) {
      this.preprocessor.pos = this.entityStartPos;
      this._flushCodePointConsumedAsCharacterReference(CODE_POINTS.AMPERSAND);
      this.state = !this._isCharacterReferenceInAttribute() && isAsciiAlphaNumeric2(this.preprocessor.peek(1)) ? State.AMBIGUOUS_AMPERSAND : this.returnState;
    } else {
      this.state = this.returnState;
    }
  }
  // Ambiguos ampersand state
  //------------------------------------------------------------------
  _stateAmbiguousAmpersand(cp) {
    if (isAsciiAlphaNumeric2(cp)) {
      this._flushCodePointConsumedAsCharacterReference(cp);
    } else {
      if (cp === CODE_POINTS.SEMICOLON) {
        this._err(ERR.unknownNamedCharacterReference);
      }
      this.state = this.returnState;
      this._callState(cp);
    }
  }
};

// node_modules/parse5/dist/parser/open-element-stack.js
var IMPLICIT_END_TAG_REQUIRED = /* @__PURE__ */ new Set([TAG_ID.DD, TAG_ID.DT, TAG_ID.LI, TAG_ID.OPTGROUP, TAG_ID.OPTION, TAG_ID.P, TAG_ID.RB, TAG_ID.RP, TAG_ID.RT, TAG_ID.RTC]);
var IMPLICIT_END_TAG_REQUIRED_THOROUGHLY = /* @__PURE__ */ new Set([
  ...IMPLICIT_END_TAG_REQUIRED,
  TAG_ID.CAPTION,
  TAG_ID.COLGROUP,
  TAG_ID.TBODY,
  TAG_ID.TD,
  TAG_ID.TFOOT,
  TAG_ID.TH,
  TAG_ID.THEAD,
  TAG_ID.TR
]);
var SCOPING_ELEMENTS_HTML = /* @__PURE__ */ new Set([
  TAG_ID.APPLET,
  TAG_ID.CAPTION,
  TAG_ID.HTML,
  TAG_ID.MARQUEE,
  TAG_ID.OBJECT,
  TAG_ID.TABLE,
  TAG_ID.TD,
  TAG_ID.TEMPLATE,
  TAG_ID.TH
]);
var SCOPING_ELEMENTS_HTML_LIST = /* @__PURE__ */ new Set([...SCOPING_ELEMENTS_HTML, TAG_ID.OL, TAG_ID.UL]);
var SCOPING_ELEMENTS_HTML_BUTTON = /* @__PURE__ */ new Set([...SCOPING_ELEMENTS_HTML, TAG_ID.BUTTON]);
var SCOPING_ELEMENTS_MATHML = /* @__PURE__ */ new Set([TAG_ID.ANNOTATION_XML, TAG_ID.MI, TAG_ID.MN, TAG_ID.MO, TAG_ID.MS, TAG_ID.MTEXT]);
var SCOPING_ELEMENTS_SVG = /* @__PURE__ */ new Set([TAG_ID.DESC, TAG_ID.FOREIGN_OBJECT, TAG_ID.TITLE]);
var TABLE_ROW_CONTEXT = /* @__PURE__ */ new Set([TAG_ID.TR, TAG_ID.TEMPLATE, TAG_ID.HTML]);
var TABLE_BODY_CONTEXT = /* @__PURE__ */ new Set([TAG_ID.TBODY, TAG_ID.TFOOT, TAG_ID.THEAD, TAG_ID.TEMPLATE, TAG_ID.HTML]);
var TABLE_CONTEXT = /* @__PURE__ */ new Set([TAG_ID.TABLE, TAG_ID.TEMPLATE, TAG_ID.HTML]);
var TABLE_CELLS = /* @__PURE__ */ new Set([TAG_ID.TD, TAG_ID.TH]);
var OpenElementStack = class {
  get currentTmplContentOrNode() {
    return this._isInTemplate() ? this.treeAdapter.getTemplateContent(this.current) : this.current;
  }
  constructor(document, treeAdapter, handler) {
    this.treeAdapter = treeAdapter;
    this.handler = handler;
    this.items = [];
    this.tagIDs = [];
    this.stackTop = -1;
    this.tmplCount = 0;
    this.currentTagId = TAG_ID.UNKNOWN;
    this.current = document;
  }
  //Index of element
  _indexOf(element) {
    return this.items.lastIndexOf(element, this.stackTop);
  }
  //Update current element
  _isInTemplate() {
    return this.currentTagId === TAG_ID.TEMPLATE && this.treeAdapter.getNamespaceURI(this.current) === NS.HTML;
  }
  _updateCurrentElement() {
    this.current = this.items[this.stackTop];
    this.currentTagId = this.tagIDs[this.stackTop];
  }
  //Mutations
  push(element, tagID) {
    this.stackTop++;
    this.items[this.stackTop] = element;
    this.current = element;
    this.tagIDs[this.stackTop] = tagID;
    this.currentTagId = tagID;
    if (this._isInTemplate()) {
      this.tmplCount++;
    }
    this.handler.onItemPush(element, tagID, true);
  }
  pop() {
    const popped = this.current;
    if (this.tmplCount > 0 && this._isInTemplate()) {
      this.tmplCount--;
    }
    this.stackTop--;
    this._updateCurrentElement();
    this.handler.onItemPop(popped, true);
  }
  replace(oldElement, newElement) {
    const idx = this._indexOf(oldElement);
    this.items[idx] = newElement;
    if (idx === this.stackTop) {
      this.current = newElement;
    }
  }
  insertAfter(referenceElement, newElement, newElementID) {
    const insertionIdx = this._indexOf(referenceElement) + 1;
    this.items.splice(insertionIdx, 0, newElement);
    this.tagIDs.splice(insertionIdx, 0, newElementID);
    this.stackTop++;
    if (insertionIdx === this.stackTop) {
      this._updateCurrentElement();
    }
    if (this.current && this.currentTagId !== void 0) {
      this.handler.onItemPush(this.current, this.currentTagId, insertionIdx === this.stackTop);
    }
  }
  popUntilTagNamePopped(tagName) {
    let targetIdx = this.stackTop + 1;
    do {
      targetIdx = this.tagIDs.lastIndexOf(tagName, targetIdx - 1);
    } while (targetIdx > 0 && this.treeAdapter.getNamespaceURI(this.items[targetIdx]) !== NS.HTML);
    this.shortenToLength(Math.max(targetIdx, 0));
  }
  shortenToLength(idx) {
    while (this.stackTop >= idx) {
      const popped = this.current;
      if (this.tmplCount > 0 && this._isInTemplate()) {
        this.tmplCount -= 1;
      }
      this.stackTop--;
      this._updateCurrentElement();
      this.handler.onItemPop(popped, this.stackTop < idx);
    }
  }
  popUntilElementPopped(element) {
    const idx = this._indexOf(element);
    this.shortenToLength(Math.max(idx, 0));
  }
  popUntilPopped(tagNames, targetNS) {
    const idx = this._indexOfTagNames(tagNames, targetNS);
    this.shortenToLength(Math.max(idx, 0));
  }
  popUntilNumberedHeaderPopped() {
    this.popUntilPopped(NUMBERED_HEADERS, NS.HTML);
  }
  popUntilTableCellPopped() {
    this.popUntilPopped(TABLE_CELLS, NS.HTML);
  }
  popAllUpToHtmlElement() {
    this.tmplCount = 0;
    this.shortenToLength(1);
  }
  _indexOfTagNames(tagNames, namespace) {
    for (let i = this.stackTop; i >= 0; i--) {
      if (tagNames.has(this.tagIDs[i]) && this.treeAdapter.getNamespaceURI(this.items[i]) === namespace) {
        return i;
      }
    }
    return -1;
  }
  clearBackTo(tagNames, targetNS) {
    const idx = this._indexOfTagNames(tagNames, targetNS);
    this.shortenToLength(idx + 1);
  }
  clearBackToTableContext() {
    this.clearBackTo(TABLE_CONTEXT, NS.HTML);
  }
  clearBackToTableBodyContext() {
    this.clearBackTo(TABLE_BODY_CONTEXT, NS.HTML);
  }
  clearBackToTableRowContext() {
    this.clearBackTo(TABLE_ROW_CONTEXT, NS.HTML);
  }
  remove(element) {
    const idx = this._indexOf(element);
    if (idx >= 0) {
      if (idx === this.stackTop) {
        this.pop();
      } else {
        this.items.splice(idx, 1);
        this.tagIDs.splice(idx, 1);
        this.stackTop--;
        this._updateCurrentElement();
        this.handler.onItemPop(element, false);
      }
    }
  }
  //Search
  tryPeekProperlyNestedBodyElement() {
    return this.stackTop >= 1 && this.tagIDs[1] === TAG_ID.BODY ? this.items[1] : null;
  }
  contains(element) {
    return this._indexOf(element) > -1;
  }
  getCommonAncestor(element) {
    const elementIdx = this._indexOf(element) - 1;
    return elementIdx >= 0 ? this.items[elementIdx] : null;
  }
  isRootHtmlElementCurrent() {
    return this.stackTop === 0 && this.tagIDs[0] === TAG_ID.HTML;
  }
  //Element in scope
  hasInDynamicScope(tagName, htmlScope) {
    for (let i = this.stackTop; i >= 0; i--) {
      const tn = this.tagIDs[i];
      switch (this.treeAdapter.getNamespaceURI(this.items[i])) {
        case NS.HTML: {
          if (tn === tagName)
            return true;
          if (htmlScope.has(tn))
            return false;
          break;
        }
        case NS.SVG: {
          if (SCOPING_ELEMENTS_SVG.has(tn))
            return false;
          break;
        }
        case NS.MATHML: {
          if (SCOPING_ELEMENTS_MATHML.has(tn))
            return false;
          break;
        }
      }
    }
    return true;
  }
  hasInScope(tagName) {
    return this.hasInDynamicScope(tagName, SCOPING_ELEMENTS_HTML);
  }
  hasInListItemScope(tagName) {
    return this.hasInDynamicScope(tagName, SCOPING_ELEMENTS_HTML_LIST);
  }
  hasInButtonScope(tagName) {
    return this.hasInDynamicScope(tagName, SCOPING_ELEMENTS_HTML_BUTTON);
  }
  hasNumberedHeaderInScope() {
    for (let i = this.stackTop; i >= 0; i--) {
      const tn = this.tagIDs[i];
      switch (this.treeAdapter.getNamespaceURI(this.items[i])) {
        case NS.HTML: {
          if (NUMBERED_HEADERS.has(tn))
            return true;
          if (SCOPING_ELEMENTS_HTML.has(tn))
            return false;
          break;
        }
        case NS.SVG: {
          if (SCOPING_ELEMENTS_SVG.has(tn))
            return false;
          break;
        }
        case NS.MATHML: {
          if (SCOPING_ELEMENTS_MATHML.has(tn))
            return false;
          break;
        }
      }
    }
    return true;
  }
  hasInTableScope(tagName) {
    for (let i = this.stackTop; i >= 0; i--) {
      if (this.treeAdapter.getNamespaceURI(this.items[i]) !== NS.HTML) {
        continue;
      }
      switch (this.tagIDs[i]) {
        case tagName: {
          return true;
        }
        case TAG_ID.TABLE:
        case TAG_ID.HTML: {
          return false;
        }
      }
    }
    return true;
  }
  hasTableBodyContextInTableScope() {
    for (let i = this.stackTop; i >= 0; i--) {
      if (this.treeAdapter.getNamespaceURI(this.items[i]) !== NS.HTML) {
        continue;
      }
      switch (this.tagIDs[i]) {
        case TAG_ID.TBODY:
        case TAG_ID.THEAD:
        case TAG_ID.TFOOT: {
          return true;
        }
        case TAG_ID.TABLE:
        case TAG_ID.HTML: {
          return false;
        }
      }
    }
    return true;
  }
  hasInSelectScope(tagName) {
    for (let i = this.stackTop; i >= 0; i--) {
      if (this.treeAdapter.getNamespaceURI(this.items[i]) !== NS.HTML) {
        continue;
      }
      switch (this.tagIDs[i]) {
        case tagName: {
          return true;
        }
        case TAG_ID.OPTION:
        case TAG_ID.OPTGROUP: {
          break;
        }
        default: {
          return false;
        }
      }
    }
    return true;
  }
  //Implied end tags
  generateImpliedEndTags() {
    while (this.currentTagId !== void 0 && IMPLICIT_END_TAG_REQUIRED.has(this.currentTagId)) {
      this.pop();
    }
  }
  generateImpliedEndTagsThoroughly() {
    while (this.currentTagId !== void 0 && IMPLICIT_END_TAG_REQUIRED_THOROUGHLY.has(this.currentTagId)) {
      this.pop();
    }
  }
  generateImpliedEndTagsWithExclusion(exclusionId) {
    while (this.currentTagId !== void 0 && this.currentTagId !== exclusionId && IMPLICIT_END_TAG_REQUIRED_THOROUGHLY.has(this.currentTagId)) {
      this.pop();
    }
  }
};

// node_modules/parse5/dist/parser/formatting-element-list.js
var NOAH_ARK_CAPACITY = 3;
var EntryType;
(function(EntryType2) {
  EntryType2[EntryType2["Marker"] = 0] = "Marker";
  EntryType2[EntryType2["Element"] = 1] = "Element";
})(EntryType || (EntryType = {}));
var MARKER = { type: EntryType.Marker };
var FormattingElementList = class {
  constructor(treeAdapter) {
    this.treeAdapter = treeAdapter;
    this.entries = [];
    this.bookmark = null;
  }
  //Noah Ark's condition
  //OPTIMIZATION: at first we try to find possible candidates for exclusion using
  //lightweight heuristics without thorough attributes check.
  _getNoahArkConditionCandidates(newElement, neAttrs) {
    const candidates = [];
    const neAttrsLength = neAttrs.length;
    const neTagName = this.treeAdapter.getTagName(newElement);
    const neNamespaceURI = this.treeAdapter.getNamespaceURI(newElement);
    for (let i = 0; i < this.entries.length; i++) {
      const entry = this.entries[i];
      if (entry.type === EntryType.Marker) {
        break;
      }
      const { element } = entry;
      if (this.treeAdapter.getTagName(element) === neTagName && this.treeAdapter.getNamespaceURI(element) === neNamespaceURI) {
        const elementAttrs = this.treeAdapter.getAttrList(element);
        if (elementAttrs.length === neAttrsLength) {
          candidates.push({ idx: i, attrs: elementAttrs });
        }
      }
    }
    return candidates;
  }
  _ensureNoahArkCondition(newElement) {
    if (this.entries.length < NOAH_ARK_CAPACITY)
      return;
    const neAttrs = this.treeAdapter.getAttrList(newElement);
    const candidates = this._getNoahArkConditionCandidates(newElement, neAttrs);
    if (candidates.length < NOAH_ARK_CAPACITY)
      return;
    const neAttrsMap = new Map(neAttrs.map((neAttr) => [neAttr.name, neAttr.value]));
    let validCandidates = 0;
    for (let i = 0; i < candidates.length; i++) {
      const candidate = candidates[i];
      if (candidate.attrs.every((cAttr) => neAttrsMap.get(cAttr.name) === cAttr.value)) {
        validCandidates += 1;
        if (validCandidates >= NOAH_ARK_CAPACITY) {
          this.entries.splice(candidate.idx, 1);
        }
      }
    }
  }
  //Mutations
  insertMarker() {
    this.entries.unshift(MARKER);
  }
  pushElement(element, token) {
    this._ensureNoahArkCondition(element);
    this.entries.unshift({
      type: EntryType.Element,
      element,
      token
    });
  }
  insertElementAfterBookmark(element, token) {
    const bookmarkIdx = this.entries.indexOf(this.bookmark);
    this.entries.splice(bookmarkIdx, 0, {
      type: EntryType.Element,
      element,
      token
    });
  }
  removeEntry(entry) {
    const entryIndex = this.entries.indexOf(entry);
    if (entryIndex !== -1) {
      this.entries.splice(entryIndex, 1);
    }
  }
  /**
   * Clears the list of formatting elements up to the last marker.
   *
   * @see https://html.spec.whatwg.org/multipage/parsing.html#clear-the-list-of-active-formatting-elements-up-to-the-last-marker
   */
  clearToLastMarker() {
    const markerIdx = this.entries.indexOf(MARKER);
    if (markerIdx === -1) {
      this.entries.length = 0;
    } else {
      this.entries.splice(0, markerIdx + 1);
    }
  }
  //Search
  getElementEntryInScopeWithTagName(tagName) {
    const entry = this.entries.find((entry2) => entry2.type === EntryType.Marker || this.treeAdapter.getTagName(entry2.element) === tagName);
    return entry && entry.type === EntryType.Element ? entry : null;
  }
  getElementEntry(element) {
    return this.entries.find((entry) => entry.type === EntryType.Element && entry.element === element);
  }
};

// node_modules/parse5/dist/tree-adapters/default.js
var defaultTreeAdapter = {
  //Node construction
  createDocument() {
    return {
      nodeName: "#document",
      mode: DOCUMENT_MODE.NO_QUIRKS,
      childNodes: []
    };
  },
  createDocumentFragment() {
    return {
      nodeName: "#document-fragment",
      childNodes: []
    };
  },
  createElement(tagName, namespaceURI, attrs) {
    return {
      nodeName: tagName,
      tagName,
      attrs,
      namespaceURI,
      childNodes: [],
      parentNode: null
    };
  },
  createCommentNode(data) {
    return {
      nodeName: "#comment",
      data,
      parentNode: null
    };
  },
  createTextNode(value) {
    return {
      nodeName: "#text",
      value,
      parentNode: null
    };
  },
  //Tree mutation
  appendChild(parentNode, newNode) {
    parentNode.childNodes.push(newNode);
    newNode.parentNode = parentNode;
  },
  insertBefore(parentNode, newNode, referenceNode) {
    const insertionIdx = parentNode.childNodes.indexOf(referenceNode);
    parentNode.childNodes.splice(insertionIdx, 0, newNode);
    newNode.parentNode = parentNode;
  },
  setTemplateContent(templateElement, contentElement) {
    templateElement.content = contentElement;
  },
  getTemplateContent(templateElement) {
    return templateElement.content;
  },
  setDocumentType(document, name, publicId, systemId) {
    const doctypeNode = document.childNodes.find((node) => node.nodeName === "#documentType");
    if (doctypeNode) {
      doctypeNode.name = name;
      doctypeNode.publicId = publicId;
      doctypeNode.systemId = systemId;
    } else {
      const node = {
        nodeName: "#documentType",
        name,
        publicId,
        systemId,
        parentNode: null
      };
      defaultTreeAdapter.appendChild(document, node);
    }
  },
  setDocumentMode(document, mode) {
    document.mode = mode;
  },
  getDocumentMode(document) {
    return document.mode;
  },
  detachNode(node) {
    if (node.parentNode) {
      const idx = node.parentNode.childNodes.indexOf(node);
      node.parentNode.childNodes.splice(idx, 1);
      node.parentNode = null;
    }
  },
  insertText(parentNode, text3) {
    if (parentNode.childNodes.length > 0) {
      const prevNode = parentNode.childNodes[parentNode.childNodes.length - 1];
      if (defaultTreeAdapter.isTextNode(prevNode)) {
        prevNode.value += text3;
        return;
      }
    }
    defaultTreeAdapter.appendChild(parentNode, defaultTreeAdapter.createTextNode(text3));
  },
  insertTextBefore(parentNode, text3, referenceNode) {
    const prevNode = parentNode.childNodes[parentNode.childNodes.indexOf(referenceNode) - 1];
    if (prevNode && defaultTreeAdapter.isTextNode(prevNode)) {
      prevNode.value += text3;
    } else {
      defaultTreeAdapter.insertBefore(parentNode, defaultTreeAdapter.createTextNode(text3), referenceNode);
    }
  },
  adoptAttributes(recipient, attrs) {
    const recipientAttrsMap = new Set(recipient.attrs.map((attr4) => attr4.name));
    for (let j = 0; j < attrs.length; j++) {
      if (!recipientAttrsMap.has(attrs[j].name)) {
        recipient.attrs.push(attrs[j]);
      }
    }
  },
  //Tree traversing
  getFirstChild(node) {
    return node.childNodes[0];
  },
  getChildNodes(node) {
    return node.childNodes;
  },
  getParentNode(node) {
    return node.parentNode;
  },
  getAttrList(element) {
    return element.attrs;
  },
  //Node data
  getTagName(element) {
    return element.tagName;
  },
  getNamespaceURI(element) {
    return element.namespaceURI;
  },
  getTextNodeContent(textNode) {
    return textNode.value;
  },
  getCommentNodeContent(commentNode) {
    return commentNode.data;
  },
  getDocumentTypeNodeName(doctypeNode) {
    return doctypeNode.name;
  },
  getDocumentTypeNodePublicId(doctypeNode) {
    return doctypeNode.publicId;
  },
  getDocumentTypeNodeSystemId(doctypeNode) {
    return doctypeNode.systemId;
  },
  //Node types
  isTextNode(node) {
    return node.nodeName === "#text";
  },
  isCommentNode(node) {
    return node.nodeName === "#comment";
  },
  isDocumentTypeNode(node) {
    return node.nodeName === "#documentType";
  },
  isElementNode(node) {
    return Object.prototype.hasOwnProperty.call(node, "tagName");
  },
  // Source code location
  setNodeSourceCodeLocation(node, location) {
    node.sourceCodeLocation = location;
  },
  getNodeSourceCodeLocation(node) {
    return node.sourceCodeLocation;
  },
  updateNodeSourceCodeLocation(node, endLocation) {
    node.sourceCodeLocation = { ...node.sourceCodeLocation, ...endLocation };
  }
};

// node_modules/parse5/dist/common/doctype.js
var VALID_DOCTYPE_NAME = "html";
var VALID_SYSTEM_ID = "about:legacy-compat";
var QUIRKS_MODE_SYSTEM_ID = "http://www.ibm.com/data/dtd/v11/ibmxhtml1-transitional.dtd";
var QUIRKS_MODE_PUBLIC_ID_PREFIXES = [
  "+//silmaril//dtd html pro v0r11 19970101//",
  "-//as//dtd html 3.0 aswedit + extensions//",
  "-//advasoft ltd//dtd html 3.0 aswedit + extensions//",
  "-//ietf//dtd html 2.0 level 1//",
  "-//ietf//dtd html 2.0 level 2//",
  "-//ietf//dtd html 2.0 strict level 1//",
  "-//ietf//dtd html 2.0 strict level 2//",
  "-//ietf//dtd html 2.0 strict//",
  "-//ietf//dtd html 2.0//",
  "-//ietf//dtd html 2.1e//",
  "-//ietf//dtd html 3.0//",
  "-//ietf//dtd html 3.2 final//",
  "-//ietf//dtd html 3.2//",
  "-//ietf//dtd html 3//",
  "-//ietf//dtd html level 0//",
  "-//ietf//dtd html level 1//",
  "-//ietf//dtd html level 2//",
  "-//ietf//dtd html level 3//",
  "-//ietf//dtd html strict level 0//",
  "-//ietf//dtd html strict level 1//",
  "-//ietf//dtd html strict level 2//",
  "-//ietf//dtd html strict level 3//",
  "-//ietf//dtd html strict//",
  "-//ietf//dtd html//",
  "-//metrius//dtd metrius presentational//",
  "-//microsoft//dtd internet explorer 2.0 html strict//",
  "-//microsoft//dtd internet explorer 2.0 html//",
  "-//microsoft//dtd internet explorer 2.0 tables//",
  "-//microsoft//dtd internet explorer 3.0 html strict//",
  "-//microsoft//dtd internet explorer 3.0 html//",
  "-//microsoft//dtd internet explorer 3.0 tables//",
  "-//netscape comm. corp.//dtd html//",
  "-//netscape comm. corp.//dtd strict html//",
  "-//o'reilly and associates//dtd html 2.0//",
  "-//o'reilly and associates//dtd html extended 1.0//",
  "-//o'reilly and associates//dtd html extended relaxed 1.0//",
  "-//sq//dtd html 2.0 hotmetal + extensions//",
  "-//softquad software//dtd hotmetal pro 6.0::19990601::extensions to html 4.0//",
  "-//softquad//dtd hotmetal pro 4.0::19971010::extensions to html 4.0//",
  "-//spyglass//dtd html 2.0 extended//",
  "-//sun microsystems corp.//dtd hotjava html//",
  "-//sun microsystems corp.//dtd hotjava strict html//",
  "-//w3c//dtd html 3 1995-03-24//",
  "-//w3c//dtd html 3.2 draft//",
  "-//w3c//dtd html 3.2 final//",
  "-//w3c//dtd html 3.2//",
  "-//w3c//dtd html 3.2s draft//",
  "-//w3c//dtd html 4.0 frameset//",
  "-//w3c//dtd html 4.0 transitional//",
  "-//w3c//dtd html experimental 19960712//",
  "-//w3c//dtd html experimental 970421//",
  "-//w3c//dtd w3 html//",
  "-//w3o//dtd w3 html 3.0//",
  "-//webtechs//dtd mozilla html 2.0//",
  "-//webtechs//dtd mozilla html//"
];
var QUIRKS_MODE_NO_SYSTEM_ID_PUBLIC_ID_PREFIXES = [
  ...QUIRKS_MODE_PUBLIC_ID_PREFIXES,
  "-//w3c//dtd html 4.01 frameset//",
  "-//w3c//dtd html 4.01 transitional//"
];
var QUIRKS_MODE_PUBLIC_IDS = /* @__PURE__ */ new Set([
  "-//w3o//dtd w3 html strict 3.0//en//",
  "-/w3c/dtd html 4.0 transitional/en",
  "html"
]);
var LIMITED_QUIRKS_PUBLIC_ID_PREFIXES = ["-//w3c//dtd xhtml 1.0 frameset//", "-//w3c//dtd xhtml 1.0 transitional//"];
var LIMITED_QUIRKS_WITH_SYSTEM_ID_PUBLIC_ID_PREFIXES = [
  ...LIMITED_QUIRKS_PUBLIC_ID_PREFIXES,
  "-//w3c//dtd html 4.01 frameset//",
  "-//w3c//dtd html 4.01 transitional//"
];
function hasPrefix(publicId, prefixes) {
  return prefixes.some((prefix) => publicId.startsWith(prefix));
}
function isConforming(token) {
  return token.name === VALID_DOCTYPE_NAME && token.publicId === null && (token.systemId === null || token.systemId === VALID_SYSTEM_ID);
}
function getDocumentMode(token) {
  if (token.name !== VALID_DOCTYPE_NAME) {
    return DOCUMENT_MODE.QUIRKS;
  }
  const { systemId } = token;
  if (systemId && systemId.toLowerCase() === QUIRKS_MODE_SYSTEM_ID) {
    return DOCUMENT_MODE.QUIRKS;
  }
  let { publicId } = token;
  if (publicId !== null) {
    publicId = publicId.toLowerCase();
    if (QUIRKS_MODE_PUBLIC_IDS.has(publicId)) {
      return DOCUMENT_MODE.QUIRKS;
    }
    let prefixes = systemId === null ? QUIRKS_MODE_NO_SYSTEM_ID_PUBLIC_ID_PREFIXES : QUIRKS_MODE_PUBLIC_ID_PREFIXES;
    if (hasPrefix(publicId, prefixes)) {
      return DOCUMENT_MODE.QUIRKS;
    }
    prefixes = systemId === null ? LIMITED_QUIRKS_PUBLIC_ID_PREFIXES : LIMITED_QUIRKS_WITH_SYSTEM_ID_PUBLIC_ID_PREFIXES;
    if (hasPrefix(publicId, prefixes)) {
      return DOCUMENT_MODE.LIMITED_QUIRKS;
    }
  }
  return DOCUMENT_MODE.NO_QUIRKS;
}

// node_modules/parse5/dist/common/foreign-content.js
var MIME_TYPES = {
  TEXT_HTML: "text/html",
  APPLICATION_XML: "application/xhtml+xml"
};
var DEFINITION_URL_ATTR = "definitionurl";
var ADJUSTED_DEFINITION_URL_ATTR = "definitionURL";
var SVG_ATTRS_ADJUSTMENT_MAP = new Map([
  "attributeName",
  "attributeType",
  "baseFrequency",
  "baseProfile",
  "calcMode",
  "clipPathUnits",
  "diffuseConstant",
  "edgeMode",
  "filterUnits",
  "glyphRef",
  "gradientTransform",
  "gradientUnits",
  "kernelMatrix",
  "kernelUnitLength",
  "keyPoints",
  "keySplines",
  "keyTimes",
  "lengthAdjust",
  "limitingConeAngle",
  "markerHeight",
  "markerUnits",
  "markerWidth",
  "maskContentUnits",
  "maskUnits",
  "numOctaves",
  "pathLength",
  "patternContentUnits",
  "patternTransform",
  "patternUnits",
  "pointsAtX",
  "pointsAtY",
  "pointsAtZ",
  "preserveAlpha",
  "preserveAspectRatio",
  "primitiveUnits",
  "refX",
  "refY",
  "repeatCount",
  "repeatDur",
  "requiredExtensions",
  "requiredFeatures",
  "specularConstant",
  "specularExponent",
  "spreadMethod",
  "startOffset",
  "stdDeviation",
  "stitchTiles",
  "surfaceScale",
  "systemLanguage",
  "tableValues",
  "targetX",
  "targetY",
  "textLength",
  "viewBox",
  "viewTarget",
  "xChannelSelector",
  "yChannelSelector",
  "zoomAndPan"
].map((attr4) => [attr4.toLowerCase(), attr4]));
var XML_ATTRS_ADJUSTMENT_MAP = /* @__PURE__ */ new Map([
  ["xlink:actuate", { prefix: "xlink", name: "actuate", namespace: NS.XLINK }],
  ["xlink:arcrole", { prefix: "xlink", name: "arcrole", namespace: NS.XLINK }],
  ["xlink:href", { prefix: "xlink", name: "href", namespace: NS.XLINK }],
  ["xlink:role", { prefix: "xlink", name: "role", namespace: NS.XLINK }],
  ["xlink:show", { prefix: "xlink", name: "show", namespace: NS.XLINK }],
  ["xlink:title", { prefix: "xlink", name: "title", namespace: NS.XLINK }],
  ["xlink:type", { prefix: "xlink", name: "type", namespace: NS.XLINK }],
  ["xml:lang", { prefix: "xml", name: "lang", namespace: NS.XML }],
  ["xml:space", { prefix: "xml", name: "space", namespace: NS.XML }],
  ["xmlns", { prefix: "", name: "xmlns", namespace: NS.XMLNS }],
  ["xmlns:xlink", { prefix: "xmlns", name: "xlink", namespace: NS.XMLNS }]
]);
var SVG_TAG_NAMES_ADJUSTMENT_MAP = new Map([
  "altGlyph",
  "altGlyphDef",
  "altGlyphItem",
  "animateColor",
  "animateMotion",
  "animateTransform",
  "clipPath",
  "feBlend",
  "feColorMatrix",
  "feComponentTransfer",
  "feComposite",
  "feConvolveMatrix",
  "feDiffuseLighting",
  "feDisplacementMap",
  "feDistantLight",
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
  "feTurbulence",
  "foreignObject",
  "glyphRef",
  "linearGradient",
  "radialGradient",
  "textPath"
].map((tn) => [tn.toLowerCase(), tn]));
var EXITS_FOREIGN_CONTENT = /* @__PURE__ */ new Set([
  TAG_ID.B,
  TAG_ID.BIG,
  TAG_ID.BLOCKQUOTE,
  TAG_ID.BODY,
  TAG_ID.BR,
  TAG_ID.CENTER,
  TAG_ID.CODE,
  TAG_ID.DD,
  TAG_ID.DIV,
  TAG_ID.DL,
  TAG_ID.DT,
  TAG_ID.EM,
  TAG_ID.EMBED,
  TAG_ID.H1,
  TAG_ID.H2,
  TAG_ID.H3,
  TAG_ID.H4,
  TAG_ID.H5,
  TAG_ID.H6,
  TAG_ID.HEAD,
  TAG_ID.HR,
  TAG_ID.I,
  TAG_ID.IMG,
  TAG_ID.LI,
  TAG_ID.LISTING,
  TAG_ID.MENU,
  TAG_ID.META,
  TAG_ID.NOBR,
  TAG_ID.OL,
  TAG_ID.P,
  TAG_ID.PRE,
  TAG_ID.RUBY,
  TAG_ID.S,
  TAG_ID.SMALL,
  TAG_ID.SPAN,
  TAG_ID.STRONG,
  TAG_ID.STRIKE,
  TAG_ID.SUB,
  TAG_ID.SUP,
  TAG_ID.TABLE,
  TAG_ID.TT,
  TAG_ID.U,
  TAG_ID.UL,
  TAG_ID.VAR
]);
function causesExit(startTagToken) {
  const tn = startTagToken.tagID;
  const isFontWithAttrs = tn === TAG_ID.FONT && startTagToken.attrs.some(({ name }) => name === ATTRS.COLOR || name === ATTRS.SIZE || name === ATTRS.FACE);
  return isFontWithAttrs || EXITS_FOREIGN_CONTENT.has(tn);
}
function adjustTokenMathMLAttrs(token) {
  for (let i = 0; i < token.attrs.length; i++) {
    if (token.attrs[i].name === DEFINITION_URL_ATTR) {
      token.attrs[i].name = ADJUSTED_DEFINITION_URL_ATTR;
      break;
    }
  }
}
function adjustTokenSVGAttrs(token) {
  for (let i = 0; i < token.attrs.length; i++) {
    const adjustedAttrName = SVG_ATTRS_ADJUSTMENT_MAP.get(token.attrs[i].name);
    if (adjustedAttrName != null) {
      token.attrs[i].name = adjustedAttrName;
    }
  }
}
function adjustTokenXMLAttrs(token) {
  for (let i = 0; i < token.attrs.length; i++) {
    const adjustedAttrEntry = XML_ATTRS_ADJUSTMENT_MAP.get(token.attrs[i].name);
    if (adjustedAttrEntry) {
      token.attrs[i].prefix = adjustedAttrEntry.prefix;
      token.attrs[i].name = adjustedAttrEntry.name;
      token.attrs[i].namespace = adjustedAttrEntry.namespace;
    }
  }
}
function adjustTokenSVGTagName(token) {
  const adjustedTagName = SVG_TAG_NAMES_ADJUSTMENT_MAP.get(token.tagName);
  if (adjustedTagName != null) {
    token.tagName = adjustedTagName;
    token.tagID = getTagID(token.tagName);
  }
}
function isMathMLTextIntegrationPoint(tn, ns) {
  return ns === NS.MATHML && (tn === TAG_ID.MI || tn === TAG_ID.MO || tn === TAG_ID.MN || tn === TAG_ID.MS || tn === TAG_ID.MTEXT);
}
function isHtmlIntegrationPoint(tn, ns, attrs) {
  if (ns === NS.MATHML && tn === TAG_ID.ANNOTATION_XML) {
    for (let i = 0; i < attrs.length; i++) {
      if (attrs[i].name === ATTRS.ENCODING) {
        const value = attrs[i].value.toLowerCase();
        return value === MIME_TYPES.TEXT_HTML || value === MIME_TYPES.APPLICATION_XML;
      }
    }
  }
  return ns === NS.SVG && (tn === TAG_ID.FOREIGN_OBJECT || tn === TAG_ID.DESC || tn === TAG_ID.TITLE);
}
function isIntegrationPoint(tn, ns, attrs, foreignNS) {
  return (!foreignNS || foreignNS === NS.HTML) && isHtmlIntegrationPoint(tn, ns, attrs) || (!foreignNS || foreignNS === NS.MATHML) && isMathMLTextIntegrationPoint(tn, ns);
}

// node_modules/parse5/dist/parser/index.js
var HIDDEN_INPUT_TYPE = "hidden";
var AA_OUTER_LOOP_ITER = 8;
var AA_INNER_LOOP_ITER = 3;
var InsertionMode;
(function(InsertionMode2) {
  InsertionMode2[InsertionMode2["INITIAL"] = 0] = "INITIAL";
  InsertionMode2[InsertionMode2["BEFORE_HTML"] = 1] = "BEFORE_HTML";
  InsertionMode2[InsertionMode2["BEFORE_HEAD"] = 2] = "BEFORE_HEAD";
  InsertionMode2[InsertionMode2["IN_HEAD"] = 3] = "IN_HEAD";
  InsertionMode2[InsertionMode2["IN_HEAD_NO_SCRIPT"] = 4] = "IN_HEAD_NO_SCRIPT";
  InsertionMode2[InsertionMode2["AFTER_HEAD"] = 5] = "AFTER_HEAD";
  InsertionMode2[InsertionMode2["IN_BODY"] = 6] = "IN_BODY";
  InsertionMode2[InsertionMode2["TEXT"] = 7] = "TEXT";
  InsertionMode2[InsertionMode2["IN_TABLE"] = 8] = "IN_TABLE";
  InsertionMode2[InsertionMode2["IN_TABLE_TEXT"] = 9] = "IN_TABLE_TEXT";
  InsertionMode2[InsertionMode2["IN_CAPTION"] = 10] = "IN_CAPTION";
  InsertionMode2[InsertionMode2["IN_COLUMN_GROUP"] = 11] = "IN_COLUMN_GROUP";
  InsertionMode2[InsertionMode2["IN_TABLE_BODY"] = 12] = "IN_TABLE_BODY";
  InsertionMode2[InsertionMode2["IN_ROW"] = 13] = "IN_ROW";
  InsertionMode2[InsertionMode2["IN_CELL"] = 14] = "IN_CELL";
  InsertionMode2[InsertionMode2["IN_SELECT"] = 15] = "IN_SELECT";
  InsertionMode2[InsertionMode2["IN_SELECT_IN_TABLE"] = 16] = "IN_SELECT_IN_TABLE";
  InsertionMode2[InsertionMode2["IN_TEMPLATE"] = 17] = "IN_TEMPLATE";
  InsertionMode2[InsertionMode2["AFTER_BODY"] = 18] = "AFTER_BODY";
  InsertionMode2[InsertionMode2["IN_FRAMESET"] = 19] = "IN_FRAMESET";
  InsertionMode2[InsertionMode2["AFTER_FRAMESET"] = 20] = "AFTER_FRAMESET";
  InsertionMode2[InsertionMode2["AFTER_AFTER_BODY"] = 21] = "AFTER_AFTER_BODY";
  InsertionMode2[InsertionMode2["AFTER_AFTER_FRAMESET"] = 22] = "AFTER_AFTER_FRAMESET";
})(InsertionMode || (InsertionMode = {}));
var BASE_LOC = {
  startLine: -1,
  startCol: -1,
  startOffset: -1,
  endLine: -1,
  endCol: -1,
  endOffset: -1
};
var TABLE_STRUCTURE_TAGS = /* @__PURE__ */ new Set([TAG_ID.TABLE, TAG_ID.TBODY, TAG_ID.TFOOT, TAG_ID.THEAD, TAG_ID.TR]);
var defaultParserOptions = {
  scriptingEnabled: true,
  sourceCodeLocationInfo: false,
  treeAdapter: defaultTreeAdapter,
  onParseError: null
};
var Parser = class {
  constructor(options, document, fragmentContext = null, scriptHandler = null) {
    this.fragmentContext = fragmentContext;
    this.scriptHandler = scriptHandler;
    this.currentToken = null;
    this.stopped = false;
    this.insertionMode = InsertionMode.INITIAL;
    this.originalInsertionMode = InsertionMode.INITIAL;
    this.headElement = null;
    this.formElement = null;
    this.currentNotInHTML = false;
    this.tmplInsertionModeStack = [];
    this.pendingCharacterTokens = [];
    this.hasNonWhitespacePendingCharacterToken = false;
    this.framesetOk = true;
    this.skipNextNewLine = false;
    this.fosterParentingEnabled = false;
    this.options = {
      ...defaultParserOptions,
      ...options
    };
    this.treeAdapter = this.options.treeAdapter;
    this.onParseError = this.options.onParseError;
    if (this.onParseError) {
      this.options.sourceCodeLocationInfo = true;
    }
    this.document = document !== null && document !== void 0 ? document : this.treeAdapter.createDocument();
    this.tokenizer = new Tokenizer(this.options, this);
    this.activeFormattingElements = new FormattingElementList(this.treeAdapter);
    this.fragmentContextID = fragmentContext ? getTagID(this.treeAdapter.getTagName(fragmentContext)) : TAG_ID.UNKNOWN;
    this._setContextModes(fragmentContext !== null && fragmentContext !== void 0 ? fragmentContext : this.document, this.fragmentContextID);
    this.openElements = new OpenElementStack(this.document, this.treeAdapter, this);
  }
  // API
  static parse(html, options) {
    const parser = new this(options);
    parser.tokenizer.write(html, true);
    return parser.document;
  }
  static getFragmentParser(fragmentContext, options) {
    const opts = {
      ...defaultParserOptions,
      ...options
    };
    fragmentContext !== null && fragmentContext !== void 0 ? fragmentContext : fragmentContext = opts.treeAdapter.createElement(TAG_NAMES.TEMPLATE, NS.HTML, []);
    const documentMock = opts.treeAdapter.createElement("documentmock", NS.HTML, []);
    const parser = new this(opts, documentMock, fragmentContext);
    if (parser.fragmentContextID === TAG_ID.TEMPLATE) {
      parser.tmplInsertionModeStack.unshift(InsertionMode.IN_TEMPLATE);
    }
    parser._initTokenizerForFragmentParsing();
    parser._insertFakeRootElement();
    parser._resetInsertionMode();
    parser._findFormInFragmentContext();
    return parser;
  }
  getFragment() {
    const rootElement = this.treeAdapter.getFirstChild(this.document);
    const fragment = this.treeAdapter.createDocumentFragment();
    this._adoptNodes(rootElement, fragment);
    return fragment;
  }
  //Errors
  /** @internal */
  _err(token, code, beforeToken) {
    var _a;
    if (!this.onParseError)
      return;
    const loc = (_a = token.location) !== null && _a !== void 0 ? _a : BASE_LOC;
    const err = {
      code,
      startLine: loc.startLine,
      startCol: loc.startCol,
      startOffset: loc.startOffset,
      endLine: beforeToken ? loc.startLine : loc.endLine,
      endCol: beforeToken ? loc.startCol : loc.endCol,
      endOffset: beforeToken ? loc.startOffset : loc.endOffset
    };
    this.onParseError(err);
  }
  //Stack events
  /** @internal */
  onItemPush(node, tid, isTop) {
    var _a, _b;
    (_b = (_a = this.treeAdapter).onItemPush) === null || _b === void 0 ? void 0 : _b.call(_a, node);
    if (isTop && this.openElements.stackTop > 0)
      this._setContextModes(node, tid);
  }
  /** @internal */
  onItemPop(node, isTop) {
    var _a, _b;
    if (this.options.sourceCodeLocationInfo) {
      this._setEndLocation(node, this.currentToken);
    }
    (_b = (_a = this.treeAdapter).onItemPop) === null || _b === void 0 ? void 0 : _b.call(_a, node, this.openElements.current);
    if (isTop) {
      let current;
      let currentTagId;
      if (this.openElements.stackTop === 0 && this.fragmentContext) {
        current = this.fragmentContext;
        currentTagId = this.fragmentContextID;
      } else {
        ({ current, currentTagId } = this.openElements);
      }
      this._setContextModes(current, currentTagId);
    }
  }
  _setContextModes(current, tid) {
    const isHTML = current === this.document || current && this.treeAdapter.getNamespaceURI(current) === NS.HTML;
    this.currentNotInHTML = !isHTML;
    this.tokenizer.inForeignNode = !isHTML && current !== void 0 && tid !== void 0 && !this._isIntegrationPoint(tid, current);
  }
  /** @protected */
  _switchToTextParsing(currentToken, nextTokenizerState) {
    this._insertElement(currentToken, NS.HTML);
    this.tokenizer.state = nextTokenizerState;
    this.originalInsertionMode = this.insertionMode;
    this.insertionMode = InsertionMode.TEXT;
  }
  switchToPlaintextParsing() {
    this.insertionMode = InsertionMode.TEXT;
    this.originalInsertionMode = InsertionMode.IN_BODY;
    this.tokenizer.state = TokenizerMode.PLAINTEXT;
  }
  //Fragment parsing
  /** @protected */
  _getAdjustedCurrentElement() {
    return this.openElements.stackTop === 0 && this.fragmentContext ? this.fragmentContext : this.openElements.current;
  }
  /** @protected */
  _findFormInFragmentContext() {
    let node = this.fragmentContext;
    while (node) {
      if (this.treeAdapter.getTagName(node) === TAG_NAMES.FORM) {
        this.formElement = node;
        break;
      }
      node = this.treeAdapter.getParentNode(node);
    }
  }
  _initTokenizerForFragmentParsing() {
    if (!this.fragmentContext || this.treeAdapter.getNamespaceURI(this.fragmentContext) !== NS.HTML) {
      return;
    }
    switch (this.fragmentContextID) {
      case TAG_ID.TITLE:
      case TAG_ID.TEXTAREA: {
        this.tokenizer.state = TokenizerMode.RCDATA;
        break;
      }
      case TAG_ID.STYLE:
      case TAG_ID.XMP:
      case TAG_ID.IFRAME:
      case TAG_ID.NOEMBED:
      case TAG_ID.NOFRAMES:
      case TAG_ID.NOSCRIPT: {
        this.tokenizer.state = TokenizerMode.RAWTEXT;
        break;
      }
      case TAG_ID.SCRIPT: {
        this.tokenizer.state = TokenizerMode.SCRIPT_DATA;
        break;
      }
      case TAG_ID.PLAINTEXT: {
        this.tokenizer.state = TokenizerMode.PLAINTEXT;
        break;
      }
      default:
    }
  }
  //Tree mutation
  /** @protected */
  _setDocumentType(token) {
    const name = token.name || "";
    const publicId = token.publicId || "";
    const systemId = token.systemId || "";
    this.treeAdapter.setDocumentType(this.document, name, publicId, systemId);
    if (token.location) {
      const documentChildren = this.treeAdapter.getChildNodes(this.document);
      const docTypeNode = documentChildren.find((node) => this.treeAdapter.isDocumentTypeNode(node));
      if (docTypeNode) {
        this.treeAdapter.setNodeSourceCodeLocation(docTypeNode, token.location);
      }
    }
  }
  /** @protected */
  _attachElementToTree(element, location) {
    if (this.options.sourceCodeLocationInfo) {
      const loc = location && {
        ...location,
        startTag: location
      };
      this.treeAdapter.setNodeSourceCodeLocation(element, loc);
    }
    if (this._shouldFosterParentOnInsertion()) {
      this._fosterParentElement(element);
    } else {
      const parent = this.openElements.currentTmplContentOrNode;
      this.treeAdapter.appendChild(parent !== null && parent !== void 0 ? parent : this.document, element);
    }
  }
  /**
   * For self-closing tags. Add an element to the tree, but skip adding it
   * to the stack.
   */
  /** @protected */
  _appendElement(token, namespaceURI) {
    const element = this.treeAdapter.createElement(token.tagName, namespaceURI, token.attrs);
    this._attachElementToTree(element, token.location);
  }
  /** @protected */
  _insertElement(token, namespaceURI) {
    const element = this.treeAdapter.createElement(token.tagName, namespaceURI, token.attrs);
    this._attachElementToTree(element, token.location);
    this.openElements.push(element, token.tagID);
  }
  /** @protected */
  _insertFakeElement(tagName, tagID) {
    const element = this.treeAdapter.createElement(tagName, NS.HTML, []);
    this._attachElementToTree(element, null);
    this.openElements.push(element, tagID);
  }
  /** @protected */
  _insertTemplate(token) {
    const tmpl = this.treeAdapter.createElement(token.tagName, NS.HTML, token.attrs);
    const content = this.treeAdapter.createDocumentFragment();
    this.treeAdapter.setTemplateContent(tmpl, content);
    this._attachElementToTree(tmpl, token.location);
    this.openElements.push(tmpl, token.tagID);
    if (this.options.sourceCodeLocationInfo)
      this.treeAdapter.setNodeSourceCodeLocation(content, null);
  }
  /** @protected */
  _insertFakeRootElement() {
    const element = this.treeAdapter.createElement(TAG_NAMES.HTML, NS.HTML, []);
    if (this.options.sourceCodeLocationInfo)
      this.treeAdapter.setNodeSourceCodeLocation(element, null);
    this.treeAdapter.appendChild(this.openElements.current, element);
    this.openElements.push(element, TAG_ID.HTML);
  }
  /** @protected */
  _appendCommentNode(token, parent) {
    const commentNode = this.treeAdapter.createCommentNode(token.data);
    this.treeAdapter.appendChild(parent, commentNode);
    if (this.options.sourceCodeLocationInfo) {
      this.treeAdapter.setNodeSourceCodeLocation(commentNode, token.location);
    }
  }
  /** @protected */
  _insertCharacters(token) {
    let parent;
    let beforeElement;
    if (this._shouldFosterParentOnInsertion()) {
      ({ parent, beforeElement } = this._findFosterParentingLocation());
      if (beforeElement) {
        this.treeAdapter.insertTextBefore(parent, token.chars, beforeElement);
      } else {
        this.treeAdapter.insertText(parent, token.chars);
      }
    } else {
      parent = this.openElements.currentTmplContentOrNode;
      this.treeAdapter.insertText(parent, token.chars);
    }
    if (!token.location)
      return;
    const siblings = this.treeAdapter.getChildNodes(parent);
    const textNodeIdx = beforeElement ? siblings.lastIndexOf(beforeElement) : siblings.length;
    const textNode = siblings[textNodeIdx - 1];
    const tnLoc = this.treeAdapter.getNodeSourceCodeLocation(textNode);
    if (tnLoc) {
      const { endLine, endCol, endOffset } = token.location;
      this.treeAdapter.updateNodeSourceCodeLocation(textNode, { endLine, endCol, endOffset });
    } else if (this.options.sourceCodeLocationInfo) {
      this.treeAdapter.setNodeSourceCodeLocation(textNode, token.location);
    }
  }
  /** @protected */
  _adoptNodes(donor, recipient) {
    for (let child = this.treeAdapter.getFirstChild(donor); child; child = this.treeAdapter.getFirstChild(donor)) {
      this.treeAdapter.detachNode(child);
      this.treeAdapter.appendChild(recipient, child);
    }
  }
  /** @protected */
  _setEndLocation(element, closingToken) {
    if (this.treeAdapter.getNodeSourceCodeLocation(element) && closingToken.location) {
      const ctLoc = closingToken.location;
      const tn = this.treeAdapter.getTagName(element);
      const endLoc = (
        // NOTE: For cases like <p> <p> </p> - First 'p' closes without a closing
        // tag and for cases like <td> <p> </td> - 'p' closes without a closing tag.
        closingToken.type === TokenType.END_TAG && tn === closingToken.tagName ? {
          endTag: { ...ctLoc },
          endLine: ctLoc.endLine,
          endCol: ctLoc.endCol,
          endOffset: ctLoc.endOffset
        } : {
          endLine: ctLoc.startLine,
          endCol: ctLoc.startCol,
          endOffset: ctLoc.startOffset
        }
      );
      this.treeAdapter.updateNodeSourceCodeLocation(element, endLoc);
    }
  }
  //Token processing
  shouldProcessStartTagTokenInForeignContent(token) {
    if (!this.currentNotInHTML)
      return false;
    let current;
    let currentTagId;
    if (this.openElements.stackTop === 0 && this.fragmentContext) {
      current = this.fragmentContext;
      currentTagId = this.fragmentContextID;
    } else {
      ({ current, currentTagId } = this.openElements);
    }
    if (token.tagID === TAG_ID.SVG && this.treeAdapter.getTagName(current) === TAG_NAMES.ANNOTATION_XML && this.treeAdapter.getNamespaceURI(current) === NS.MATHML) {
      return false;
    }
    return (
      // Check that `current` is not an integration point for HTML or MathML elements.
      this.tokenizer.inForeignNode || // If it _is_ an integration point, then we might have to check that it is not an HTML
      // integration point.
      (token.tagID === TAG_ID.MGLYPH || token.tagID === TAG_ID.MALIGNMARK) && currentTagId !== void 0 && !this._isIntegrationPoint(currentTagId, current, NS.HTML)
    );
  }
  /** @protected */
  _processToken(token) {
    switch (token.type) {
      case TokenType.CHARACTER: {
        this.onCharacter(token);
        break;
      }
      case TokenType.NULL_CHARACTER: {
        this.onNullCharacter(token);
        break;
      }
      case TokenType.COMMENT: {
        this.onComment(token);
        break;
      }
      case TokenType.DOCTYPE: {
        this.onDoctype(token);
        break;
      }
      case TokenType.START_TAG: {
        this._processStartTag(token);
        break;
      }
      case TokenType.END_TAG: {
        this.onEndTag(token);
        break;
      }
      case TokenType.EOF: {
        this.onEof(token);
        break;
      }
      case TokenType.WHITESPACE_CHARACTER: {
        this.onWhitespaceCharacter(token);
        break;
      }
    }
  }
  //Integration points
  /** @protected */
  _isIntegrationPoint(tid, element, foreignNS) {
    const ns = this.treeAdapter.getNamespaceURI(element);
    const attrs = this.treeAdapter.getAttrList(element);
    return isIntegrationPoint(tid, ns, attrs, foreignNS);
  }
  //Active formatting elements reconstruction
  /** @protected */
  _reconstructActiveFormattingElements() {
    const listLength = this.activeFormattingElements.entries.length;
    if (listLength) {
      const endIndex = this.activeFormattingElements.entries.findIndex((entry) => entry.type === EntryType.Marker || this.openElements.contains(entry.element));
      const unopenIdx = endIndex === -1 ? listLength - 1 : endIndex - 1;
      for (let i = unopenIdx; i >= 0; i--) {
        const entry = this.activeFormattingElements.entries[i];
        this._insertElement(entry.token, this.treeAdapter.getNamespaceURI(entry.element));
        entry.element = this.openElements.current;
      }
    }
  }
  //Close elements
  /** @protected */
  _closeTableCell() {
    this.openElements.generateImpliedEndTags();
    this.openElements.popUntilTableCellPopped();
    this.activeFormattingElements.clearToLastMarker();
    this.insertionMode = InsertionMode.IN_ROW;
  }
  /** @protected */
  _closePElement() {
    this.openElements.generateImpliedEndTagsWithExclusion(TAG_ID.P);
    this.openElements.popUntilTagNamePopped(TAG_ID.P);
  }
  //Insertion modes
  /** @protected */
  _resetInsertionMode() {
    for (let i = this.openElements.stackTop; i >= 0; i--) {
      switch (i === 0 && this.fragmentContext ? this.fragmentContextID : this.openElements.tagIDs[i]) {
        case TAG_ID.TR: {
          this.insertionMode = InsertionMode.IN_ROW;
          return;
        }
        case TAG_ID.TBODY:
        case TAG_ID.THEAD:
        case TAG_ID.TFOOT: {
          this.insertionMode = InsertionMode.IN_TABLE_BODY;
          return;
        }
        case TAG_ID.CAPTION: {
          this.insertionMode = InsertionMode.IN_CAPTION;
          return;
        }
        case TAG_ID.COLGROUP: {
          this.insertionMode = InsertionMode.IN_COLUMN_GROUP;
          return;
        }
        case TAG_ID.TABLE: {
          this.insertionMode = InsertionMode.IN_TABLE;
          return;
        }
        case TAG_ID.BODY: {
          this.insertionMode = InsertionMode.IN_BODY;
          return;
        }
        case TAG_ID.FRAMESET: {
          this.insertionMode = InsertionMode.IN_FRAMESET;
          return;
        }
        case TAG_ID.SELECT: {
          this._resetInsertionModeForSelect(i);
          return;
        }
        case TAG_ID.TEMPLATE: {
          this.insertionMode = this.tmplInsertionModeStack[0];
          return;
        }
        case TAG_ID.HTML: {
          this.insertionMode = this.headElement ? InsertionMode.AFTER_HEAD : InsertionMode.BEFORE_HEAD;
          return;
        }
        case TAG_ID.TD:
        case TAG_ID.TH: {
          if (i > 0) {
            this.insertionMode = InsertionMode.IN_CELL;
            return;
          }
          break;
        }
        case TAG_ID.HEAD: {
          if (i > 0) {
            this.insertionMode = InsertionMode.IN_HEAD;
            return;
          }
          break;
        }
      }
    }
    this.insertionMode = InsertionMode.IN_BODY;
  }
  /** @protected */
  _resetInsertionModeForSelect(selectIdx) {
    if (selectIdx > 0) {
      for (let i = selectIdx - 1; i > 0; i--) {
        const tn = this.openElements.tagIDs[i];
        if (tn === TAG_ID.TEMPLATE) {
          break;
        } else if (tn === TAG_ID.TABLE) {
          this.insertionMode = InsertionMode.IN_SELECT_IN_TABLE;
          return;
        }
      }
    }
    this.insertionMode = InsertionMode.IN_SELECT;
  }
  //Foster parenting
  /** @protected */
  _isElementCausesFosterParenting(tn) {
    return TABLE_STRUCTURE_TAGS.has(tn);
  }
  /** @protected */
  _shouldFosterParentOnInsertion() {
    return this.fosterParentingEnabled && this.openElements.currentTagId !== void 0 && this._isElementCausesFosterParenting(this.openElements.currentTagId);
  }
  /** @protected */
  _findFosterParentingLocation() {
    for (let i = this.openElements.stackTop; i >= 0; i--) {
      const openElement = this.openElements.items[i];
      switch (this.openElements.tagIDs[i]) {
        case TAG_ID.TEMPLATE: {
          if (this.treeAdapter.getNamespaceURI(openElement) === NS.HTML) {
            return { parent: this.treeAdapter.getTemplateContent(openElement), beforeElement: null };
          }
          break;
        }
        case TAG_ID.TABLE: {
          const parent = this.treeAdapter.getParentNode(openElement);
          if (parent) {
            return { parent, beforeElement: openElement };
          }
          return { parent: this.openElements.items[i - 1], beforeElement: null };
        }
        default:
      }
    }
    return { parent: this.openElements.items[0], beforeElement: null };
  }
  /** @protected */
  _fosterParentElement(element) {
    const location = this._findFosterParentingLocation();
    if (location.beforeElement) {
      this.treeAdapter.insertBefore(location.parent, element, location.beforeElement);
    } else {
      this.treeAdapter.appendChild(location.parent, element);
    }
  }
  //Special elements
  /** @protected */
  _isSpecialElement(element, id) {
    const ns = this.treeAdapter.getNamespaceURI(element);
    return SPECIAL_ELEMENTS[ns].has(id);
  }
  /** @internal */
  onCharacter(token) {
    this.skipNextNewLine = false;
    if (this.tokenizer.inForeignNode) {
      characterInForeignContent(this, token);
      return;
    }
    switch (this.insertionMode) {
      case InsertionMode.INITIAL: {
        tokenInInitialMode(this, token);
        break;
      }
      case InsertionMode.BEFORE_HTML: {
        tokenBeforeHtml(this, token);
        break;
      }
      case InsertionMode.BEFORE_HEAD: {
        tokenBeforeHead(this, token);
        break;
      }
      case InsertionMode.IN_HEAD: {
        tokenInHead(this, token);
        break;
      }
      case InsertionMode.IN_HEAD_NO_SCRIPT: {
        tokenInHeadNoScript(this, token);
        break;
      }
      case InsertionMode.AFTER_HEAD: {
        tokenAfterHead(this, token);
        break;
      }
      case InsertionMode.IN_BODY:
      case InsertionMode.IN_CAPTION:
      case InsertionMode.IN_CELL:
      case InsertionMode.IN_TEMPLATE: {
        characterInBody(this, token);
        break;
      }
      case InsertionMode.TEXT:
      case InsertionMode.IN_SELECT:
      case InsertionMode.IN_SELECT_IN_TABLE: {
        this._insertCharacters(token);
        break;
      }
      case InsertionMode.IN_TABLE:
      case InsertionMode.IN_TABLE_BODY:
      case InsertionMode.IN_ROW: {
        characterInTable(this, token);
        break;
      }
      case InsertionMode.IN_TABLE_TEXT: {
        characterInTableText(this, token);
        break;
      }
      case InsertionMode.IN_COLUMN_GROUP: {
        tokenInColumnGroup(this, token);
        break;
      }
      case InsertionMode.AFTER_BODY: {
        tokenAfterBody(this, token);
        break;
      }
      case InsertionMode.AFTER_AFTER_BODY: {
        tokenAfterAfterBody(this, token);
        break;
      }
      default:
    }
  }
  /** @internal */
  onNullCharacter(token) {
    this.skipNextNewLine = false;
    if (this.tokenizer.inForeignNode) {
      nullCharacterInForeignContent(this, token);
      return;
    }
    switch (this.insertionMode) {
      case InsertionMode.INITIAL: {
        tokenInInitialMode(this, token);
        break;
      }
      case InsertionMode.BEFORE_HTML: {
        tokenBeforeHtml(this, token);
        break;
      }
      case InsertionMode.BEFORE_HEAD: {
        tokenBeforeHead(this, token);
        break;
      }
      case InsertionMode.IN_HEAD: {
        tokenInHead(this, token);
        break;
      }
      case InsertionMode.IN_HEAD_NO_SCRIPT: {
        tokenInHeadNoScript(this, token);
        break;
      }
      case InsertionMode.AFTER_HEAD: {
        tokenAfterHead(this, token);
        break;
      }
      case InsertionMode.TEXT: {
        this._insertCharacters(token);
        break;
      }
      case InsertionMode.IN_TABLE:
      case InsertionMode.IN_TABLE_BODY:
      case InsertionMode.IN_ROW: {
        characterInTable(this, token);
        break;
      }
      case InsertionMode.IN_COLUMN_GROUP: {
        tokenInColumnGroup(this, token);
        break;
      }
      case InsertionMode.AFTER_BODY: {
        tokenAfterBody(this, token);
        break;
      }
      case InsertionMode.AFTER_AFTER_BODY: {
        tokenAfterAfterBody(this, token);
        break;
      }
      default:
    }
  }
  /** @internal */
  onComment(token) {
    this.skipNextNewLine = false;
    if (this.currentNotInHTML) {
      appendComment(this, token);
      return;
    }
    switch (this.insertionMode) {
      case InsertionMode.INITIAL:
      case InsertionMode.BEFORE_HTML:
      case InsertionMode.BEFORE_HEAD:
      case InsertionMode.IN_HEAD:
      case InsertionMode.IN_HEAD_NO_SCRIPT:
      case InsertionMode.AFTER_HEAD:
      case InsertionMode.IN_BODY:
      case InsertionMode.IN_TABLE:
      case InsertionMode.IN_CAPTION:
      case InsertionMode.IN_COLUMN_GROUP:
      case InsertionMode.IN_TABLE_BODY:
      case InsertionMode.IN_ROW:
      case InsertionMode.IN_CELL:
      case InsertionMode.IN_SELECT:
      case InsertionMode.IN_SELECT_IN_TABLE:
      case InsertionMode.IN_TEMPLATE:
      case InsertionMode.IN_FRAMESET:
      case InsertionMode.AFTER_FRAMESET: {
        appendComment(this, token);
        break;
      }
      case InsertionMode.IN_TABLE_TEXT: {
        tokenInTableText(this, token);
        break;
      }
      case InsertionMode.AFTER_BODY: {
        appendCommentToRootHtmlElement(this, token);
        break;
      }
      case InsertionMode.AFTER_AFTER_BODY:
      case InsertionMode.AFTER_AFTER_FRAMESET: {
        appendCommentToDocument(this, token);
        break;
      }
      default:
    }
  }
  /** @internal */
  onDoctype(token) {
    this.skipNextNewLine = false;
    switch (this.insertionMode) {
      case InsertionMode.INITIAL: {
        doctypeInInitialMode(this, token);
        break;
      }
      case InsertionMode.BEFORE_HEAD:
      case InsertionMode.IN_HEAD:
      case InsertionMode.IN_HEAD_NO_SCRIPT:
      case InsertionMode.AFTER_HEAD: {
        this._err(token, ERR.misplacedDoctype);
        break;
      }
      case InsertionMode.IN_TABLE_TEXT: {
        tokenInTableText(this, token);
        break;
      }
      default:
    }
  }
  /** @internal */
  onStartTag(token) {
    this.skipNextNewLine = false;
    this.currentToken = token;
    this._processStartTag(token);
    if (token.selfClosing && !token.ackSelfClosing) {
      this._err(token, ERR.nonVoidHtmlElementStartTagWithTrailingSolidus);
    }
  }
  /**
   * Processes a given start tag.
   *
   * `onStartTag` checks if a self-closing tag was recognized. When a token
   * is moved inbetween multiple insertion modes, this check for self-closing
   * could lead to false positives. To avoid this, `_processStartTag` is used
   * for nested calls.
   *
   * @param token The token to process.
   * @protected
   */
  _processStartTag(token) {
    if (this.shouldProcessStartTagTokenInForeignContent(token)) {
      startTagInForeignContent(this, token);
    } else {
      this._startTagOutsideForeignContent(token);
    }
  }
  /** @protected */
  _startTagOutsideForeignContent(token) {
    switch (this.insertionMode) {
      case InsertionMode.INITIAL: {
        tokenInInitialMode(this, token);
        break;
      }
      case InsertionMode.BEFORE_HTML: {
        startTagBeforeHtml(this, token);
        break;
      }
      case InsertionMode.BEFORE_HEAD: {
        startTagBeforeHead(this, token);
        break;
      }
      case InsertionMode.IN_HEAD: {
        startTagInHead(this, token);
        break;
      }
      case InsertionMode.IN_HEAD_NO_SCRIPT: {
        startTagInHeadNoScript(this, token);
        break;
      }
      case InsertionMode.AFTER_HEAD: {
        startTagAfterHead(this, token);
        break;
      }
      case InsertionMode.IN_BODY: {
        startTagInBody(this, token);
        break;
      }
      case InsertionMode.IN_TABLE: {
        startTagInTable(this, token);
        break;
      }
      case InsertionMode.IN_TABLE_TEXT: {
        tokenInTableText(this, token);
        break;
      }
      case InsertionMode.IN_CAPTION: {
        startTagInCaption(this, token);
        break;
      }
      case InsertionMode.IN_COLUMN_GROUP: {
        startTagInColumnGroup(this, token);
        break;
      }
      case InsertionMode.IN_TABLE_BODY: {
        startTagInTableBody(this, token);
        break;
      }
      case InsertionMode.IN_ROW: {
        startTagInRow(this, token);
        break;
      }
      case InsertionMode.IN_CELL: {
        startTagInCell(this, token);
        break;
      }
      case InsertionMode.IN_SELECT: {
        startTagInSelect(this, token);
        break;
      }
      case InsertionMode.IN_SELECT_IN_TABLE: {
        startTagInSelectInTable(this, token);
        break;
      }
      case InsertionMode.IN_TEMPLATE: {
        startTagInTemplate(this, token);
        break;
      }
      case InsertionMode.AFTER_BODY: {
        startTagAfterBody(this, token);
        break;
      }
      case InsertionMode.IN_FRAMESET: {
        startTagInFrameset(this, token);
        break;
      }
      case InsertionMode.AFTER_FRAMESET: {
        startTagAfterFrameset(this, token);
        break;
      }
      case InsertionMode.AFTER_AFTER_BODY: {
        startTagAfterAfterBody(this, token);
        break;
      }
      case InsertionMode.AFTER_AFTER_FRAMESET: {
        startTagAfterAfterFrameset(this, token);
        break;
      }
      default:
    }
  }
  /** @internal */
  onEndTag(token) {
    this.skipNextNewLine = false;
    this.currentToken = token;
    if (this.currentNotInHTML) {
      endTagInForeignContent(this, token);
    } else {
      this._endTagOutsideForeignContent(token);
    }
  }
  /** @protected */
  _endTagOutsideForeignContent(token) {
    switch (this.insertionMode) {
      case InsertionMode.INITIAL: {
        tokenInInitialMode(this, token);
        break;
      }
      case InsertionMode.BEFORE_HTML: {
        endTagBeforeHtml(this, token);
        break;
      }
      case InsertionMode.BEFORE_HEAD: {
        endTagBeforeHead(this, token);
        break;
      }
      case InsertionMode.IN_HEAD: {
        endTagInHead(this, token);
        break;
      }
      case InsertionMode.IN_HEAD_NO_SCRIPT: {
        endTagInHeadNoScript(this, token);
        break;
      }
      case InsertionMode.AFTER_HEAD: {
        endTagAfterHead(this, token);
        break;
      }
      case InsertionMode.IN_BODY: {
        endTagInBody(this, token);
        break;
      }
      case InsertionMode.TEXT: {
        endTagInText(this, token);
        break;
      }
      case InsertionMode.IN_TABLE: {
        endTagInTable(this, token);
        break;
      }
      case InsertionMode.IN_TABLE_TEXT: {
        tokenInTableText(this, token);
        break;
      }
      case InsertionMode.IN_CAPTION: {
        endTagInCaption(this, token);
        break;
      }
      case InsertionMode.IN_COLUMN_GROUP: {
        endTagInColumnGroup(this, token);
        break;
      }
      case InsertionMode.IN_TABLE_BODY: {
        endTagInTableBody(this, token);
        break;
      }
      case InsertionMode.IN_ROW: {
        endTagInRow(this, token);
        break;
      }
      case InsertionMode.IN_CELL: {
        endTagInCell(this, token);
        break;
      }
      case InsertionMode.IN_SELECT: {
        endTagInSelect(this, token);
        break;
      }
      case InsertionMode.IN_SELECT_IN_TABLE: {
        endTagInSelectInTable(this, token);
        break;
      }
      case InsertionMode.IN_TEMPLATE: {
        endTagInTemplate(this, token);
        break;
      }
      case InsertionMode.AFTER_BODY: {
        endTagAfterBody(this, token);
        break;
      }
      case InsertionMode.IN_FRAMESET: {
        endTagInFrameset(this, token);
        break;
      }
      case InsertionMode.AFTER_FRAMESET: {
        endTagAfterFrameset(this, token);
        break;
      }
      case InsertionMode.AFTER_AFTER_BODY: {
        tokenAfterAfterBody(this, token);
        break;
      }
      default:
    }
  }
  /** @internal */
  onEof(token) {
    switch (this.insertionMode) {
      case InsertionMode.INITIAL: {
        tokenInInitialMode(this, token);
        break;
      }
      case InsertionMode.BEFORE_HTML: {
        tokenBeforeHtml(this, token);
        break;
      }
      case InsertionMode.BEFORE_HEAD: {
        tokenBeforeHead(this, token);
        break;
      }
      case InsertionMode.IN_HEAD: {
        tokenInHead(this, token);
        break;
      }
      case InsertionMode.IN_HEAD_NO_SCRIPT: {
        tokenInHeadNoScript(this, token);
        break;
      }
      case InsertionMode.AFTER_HEAD: {
        tokenAfterHead(this, token);
        break;
      }
      case InsertionMode.IN_BODY:
      case InsertionMode.IN_TABLE:
      case InsertionMode.IN_CAPTION:
      case InsertionMode.IN_COLUMN_GROUP:
      case InsertionMode.IN_TABLE_BODY:
      case InsertionMode.IN_ROW:
      case InsertionMode.IN_CELL:
      case InsertionMode.IN_SELECT:
      case InsertionMode.IN_SELECT_IN_TABLE: {
        eofInBody(this, token);
        break;
      }
      case InsertionMode.TEXT: {
        eofInText(this, token);
        break;
      }
      case InsertionMode.IN_TABLE_TEXT: {
        tokenInTableText(this, token);
        break;
      }
      case InsertionMode.IN_TEMPLATE: {
        eofInTemplate(this, token);
        break;
      }
      case InsertionMode.AFTER_BODY:
      case InsertionMode.IN_FRAMESET:
      case InsertionMode.AFTER_FRAMESET:
      case InsertionMode.AFTER_AFTER_BODY:
      case InsertionMode.AFTER_AFTER_FRAMESET: {
        stopParsing(this, token);
        break;
      }
      default:
    }
  }
  /** @internal */
  onWhitespaceCharacter(token) {
    if (this.skipNextNewLine) {
      this.skipNextNewLine = false;
      if (token.chars.charCodeAt(0) === CODE_POINTS.LINE_FEED) {
        if (token.chars.length === 1) {
          return;
        }
        token.chars = token.chars.substr(1);
      }
    }
    if (this.tokenizer.inForeignNode) {
      this._insertCharacters(token);
      return;
    }
    switch (this.insertionMode) {
      case InsertionMode.IN_HEAD:
      case InsertionMode.IN_HEAD_NO_SCRIPT:
      case InsertionMode.AFTER_HEAD:
      case InsertionMode.TEXT:
      case InsertionMode.IN_COLUMN_GROUP:
      case InsertionMode.IN_SELECT:
      case InsertionMode.IN_SELECT_IN_TABLE:
      case InsertionMode.IN_FRAMESET:
      case InsertionMode.AFTER_FRAMESET: {
        this._insertCharacters(token);
        break;
      }
      case InsertionMode.IN_BODY:
      case InsertionMode.IN_CAPTION:
      case InsertionMode.IN_CELL:
      case InsertionMode.IN_TEMPLATE:
      case InsertionMode.AFTER_BODY:
      case InsertionMode.AFTER_AFTER_BODY:
      case InsertionMode.AFTER_AFTER_FRAMESET: {
        whitespaceCharacterInBody(this, token);
        break;
      }
      case InsertionMode.IN_TABLE:
      case InsertionMode.IN_TABLE_BODY:
      case InsertionMode.IN_ROW: {
        characterInTable(this, token);
        break;
      }
      case InsertionMode.IN_TABLE_TEXT: {
        whitespaceCharacterInTableText(this, token);
        break;
      }
      default:
    }
  }
};
function aaObtainFormattingElementEntry(p, token) {
  let formattingElementEntry = p.activeFormattingElements.getElementEntryInScopeWithTagName(token.tagName);
  if (formattingElementEntry) {
    if (!p.openElements.contains(formattingElementEntry.element)) {
      p.activeFormattingElements.removeEntry(formattingElementEntry);
      formattingElementEntry = null;
    } else if (!p.openElements.hasInScope(token.tagID)) {
      formattingElementEntry = null;
    }
  } else {
    genericEndTagInBody(p, token);
  }
  return formattingElementEntry;
}
function aaObtainFurthestBlock(p, formattingElementEntry) {
  let furthestBlock = null;
  let idx = p.openElements.stackTop;
  for (; idx >= 0; idx--) {
    const element = p.openElements.items[idx];
    if (element === formattingElementEntry.element) {
      break;
    }
    if (p._isSpecialElement(element, p.openElements.tagIDs[idx])) {
      furthestBlock = element;
    }
  }
  if (!furthestBlock) {
    p.openElements.shortenToLength(Math.max(idx, 0));
    p.activeFormattingElements.removeEntry(formattingElementEntry);
  }
  return furthestBlock;
}
function aaInnerLoop(p, furthestBlock, formattingElement) {
  let lastElement = furthestBlock;
  let nextElement = p.openElements.getCommonAncestor(furthestBlock);
  for (let i = 0, element = nextElement; element !== formattingElement; i++, element = nextElement) {
    nextElement = p.openElements.getCommonAncestor(element);
    const elementEntry = p.activeFormattingElements.getElementEntry(element);
    const counterOverflow = elementEntry && i >= AA_INNER_LOOP_ITER;
    const shouldRemoveFromOpenElements = !elementEntry || counterOverflow;
    if (shouldRemoveFromOpenElements) {
      if (counterOverflow) {
        p.activeFormattingElements.removeEntry(elementEntry);
      }
      p.openElements.remove(element);
    } else {
      element = aaRecreateElementFromEntry(p, elementEntry);
      if (lastElement === furthestBlock) {
        p.activeFormattingElements.bookmark = elementEntry;
      }
      p.treeAdapter.detachNode(lastElement);
      p.treeAdapter.appendChild(element, lastElement);
      lastElement = element;
    }
  }
  return lastElement;
}
function aaRecreateElementFromEntry(p, elementEntry) {
  const ns = p.treeAdapter.getNamespaceURI(elementEntry.element);
  const newElement = p.treeAdapter.createElement(elementEntry.token.tagName, ns, elementEntry.token.attrs);
  p.openElements.replace(elementEntry.element, newElement);
  elementEntry.element = newElement;
  return newElement;
}
function aaInsertLastNodeInCommonAncestor(p, commonAncestor, lastElement) {
  const tn = p.treeAdapter.getTagName(commonAncestor);
  const tid = getTagID(tn);
  if (p._isElementCausesFosterParenting(tid)) {
    p._fosterParentElement(lastElement);
  } else {
    const ns = p.treeAdapter.getNamespaceURI(commonAncestor);
    if (tid === TAG_ID.TEMPLATE && ns === NS.HTML) {
      commonAncestor = p.treeAdapter.getTemplateContent(commonAncestor);
    }
    p.treeAdapter.appendChild(commonAncestor, lastElement);
  }
}
function aaReplaceFormattingElement(p, furthestBlock, formattingElementEntry) {
  const ns = p.treeAdapter.getNamespaceURI(formattingElementEntry.element);
  const { token } = formattingElementEntry;
  const newElement = p.treeAdapter.createElement(token.tagName, ns, token.attrs);
  p._adoptNodes(furthestBlock, newElement);
  p.treeAdapter.appendChild(furthestBlock, newElement);
  p.activeFormattingElements.insertElementAfterBookmark(newElement, token);
  p.activeFormattingElements.removeEntry(formattingElementEntry);
  p.openElements.remove(formattingElementEntry.element);
  p.openElements.insertAfter(furthestBlock, newElement, token.tagID);
}
function callAdoptionAgency(p, token) {
  for (let i = 0; i < AA_OUTER_LOOP_ITER; i++) {
    const formattingElementEntry = aaObtainFormattingElementEntry(p, token);
    if (!formattingElementEntry) {
      break;
    }
    const furthestBlock = aaObtainFurthestBlock(p, formattingElementEntry);
    if (!furthestBlock) {
      break;
    }
    p.activeFormattingElements.bookmark = formattingElementEntry;
    const lastElement = aaInnerLoop(p, furthestBlock, formattingElementEntry.element);
    const commonAncestor = p.openElements.getCommonAncestor(formattingElementEntry.element);
    p.treeAdapter.detachNode(lastElement);
    if (commonAncestor)
      aaInsertLastNodeInCommonAncestor(p, commonAncestor, lastElement);
    aaReplaceFormattingElement(p, furthestBlock, formattingElementEntry);
  }
}
function appendComment(p, token) {
  p._appendCommentNode(token, p.openElements.currentTmplContentOrNode);
}
function appendCommentToRootHtmlElement(p, token) {
  p._appendCommentNode(token, p.openElements.items[0]);
}
function appendCommentToDocument(p, token) {
  p._appendCommentNode(token, p.document);
}
function stopParsing(p, token) {
  p.stopped = true;
  if (token.location) {
    const target = p.fragmentContext ? 0 : 2;
    for (let i = p.openElements.stackTop; i >= target; i--) {
      p._setEndLocation(p.openElements.items[i], token);
    }
    if (!p.fragmentContext && p.openElements.stackTop >= 0) {
      const htmlElement = p.openElements.items[0];
      const htmlLocation = p.treeAdapter.getNodeSourceCodeLocation(htmlElement);
      if (htmlLocation && !htmlLocation.endTag) {
        p._setEndLocation(htmlElement, token);
        if (p.openElements.stackTop >= 1) {
          const bodyElement = p.openElements.items[1];
          const bodyLocation = p.treeAdapter.getNodeSourceCodeLocation(bodyElement);
          if (bodyLocation && !bodyLocation.endTag) {
            p._setEndLocation(bodyElement, token);
          }
        }
      }
    }
  }
}
function doctypeInInitialMode(p, token) {
  p._setDocumentType(token);
  const mode = token.forceQuirks ? DOCUMENT_MODE.QUIRKS : getDocumentMode(token);
  if (!isConforming(token)) {
    p._err(token, ERR.nonConformingDoctype);
  }
  p.treeAdapter.setDocumentMode(p.document, mode);
  p.insertionMode = InsertionMode.BEFORE_HTML;
}
function tokenInInitialMode(p, token) {
  p._err(token, ERR.missingDoctype, true);
  p.treeAdapter.setDocumentMode(p.document, DOCUMENT_MODE.QUIRKS);
  p.insertionMode = InsertionMode.BEFORE_HTML;
  p._processToken(token);
}
function startTagBeforeHtml(p, token) {
  if (token.tagID === TAG_ID.HTML) {
    p._insertElement(token, NS.HTML);
    p.insertionMode = InsertionMode.BEFORE_HEAD;
  } else {
    tokenBeforeHtml(p, token);
  }
}
function endTagBeforeHtml(p, token) {
  const tn = token.tagID;
  if (tn === TAG_ID.HTML || tn === TAG_ID.HEAD || tn === TAG_ID.BODY || tn === TAG_ID.BR) {
    tokenBeforeHtml(p, token);
  }
}
function tokenBeforeHtml(p, token) {
  p._insertFakeRootElement();
  p.insertionMode = InsertionMode.BEFORE_HEAD;
  p._processToken(token);
}
function startTagBeforeHead(p, token) {
  switch (token.tagID) {
    case TAG_ID.HTML: {
      startTagInBody(p, token);
      break;
    }
    case TAG_ID.HEAD: {
      p._insertElement(token, NS.HTML);
      p.headElement = p.openElements.current;
      p.insertionMode = InsertionMode.IN_HEAD;
      break;
    }
    default: {
      tokenBeforeHead(p, token);
    }
  }
}
function endTagBeforeHead(p, token) {
  const tn = token.tagID;
  if (tn === TAG_ID.HEAD || tn === TAG_ID.BODY || tn === TAG_ID.HTML || tn === TAG_ID.BR) {
    tokenBeforeHead(p, token);
  } else {
    p._err(token, ERR.endTagWithoutMatchingOpenElement);
  }
}
function tokenBeforeHead(p, token) {
  p._insertFakeElement(TAG_NAMES.HEAD, TAG_ID.HEAD);
  p.headElement = p.openElements.current;
  p.insertionMode = InsertionMode.IN_HEAD;
  p._processToken(token);
}
function startTagInHead(p, token) {
  switch (token.tagID) {
    case TAG_ID.HTML: {
      startTagInBody(p, token);
      break;
    }
    case TAG_ID.BASE:
    case TAG_ID.BASEFONT:
    case TAG_ID.BGSOUND:
    case TAG_ID.LINK:
    case TAG_ID.META: {
      p._appendElement(token, NS.HTML);
      token.ackSelfClosing = true;
      break;
    }
    case TAG_ID.TITLE: {
      p._switchToTextParsing(token, TokenizerMode.RCDATA);
      break;
    }
    case TAG_ID.NOSCRIPT: {
      if (p.options.scriptingEnabled) {
        p._switchToTextParsing(token, TokenizerMode.RAWTEXT);
      } else {
        p._insertElement(token, NS.HTML);
        p.insertionMode = InsertionMode.IN_HEAD_NO_SCRIPT;
      }
      break;
    }
    case TAG_ID.NOFRAMES:
    case TAG_ID.STYLE: {
      p._switchToTextParsing(token, TokenizerMode.RAWTEXT);
      break;
    }
    case TAG_ID.SCRIPT: {
      p._switchToTextParsing(token, TokenizerMode.SCRIPT_DATA);
      break;
    }
    case TAG_ID.TEMPLATE: {
      p._insertTemplate(token);
      p.activeFormattingElements.insertMarker();
      p.framesetOk = false;
      p.insertionMode = InsertionMode.IN_TEMPLATE;
      p.tmplInsertionModeStack.unshift(InsertionMode.IN_TEMPLATE);
      break;
    }
    case TAG_ID.HEAD: {
      p._err(token, ERR.misplacedStartTagForHeadElement);
      break;
    }
    default: {
      tokenInHead(p, token);
    }
  }
}
function endTagInHead(p, token) {
  switch (token.tagID) {
    case TAG_ID.HEAD: {
      p.openElements.pop();
      p.insertionMode = InsertionMode.AFTER_HEAD;
      break;
    }
    case TAG_ID.BODY:
    case TAG_ID.BR:
    case TAG_ID.HTML: {
      tokenInHead(p, token);
      break;
    }
    case TAG_ID.TEMPLATE: {
      templateEndTagInHead(p, token);
      break;
    }
    default: {
      p._err(token, ERR.endTagWithoutMatchingOpenElement);
    }
  }
}
function templateEndTagInHead(p, token) {
  if (p.openElements.tmplCount > 0) {
    p.openElements.generateImpliedEndTagsThoroughly();
    if (p.openElements.currentTagId !== TAG_ID.TEMPLATE) {
      p._err(token, ERR.closingOfElementWithOpenChildElements);
    }
    p.openElements.popUntilTagNamePopped(TAG_ID.TEMPLATE);
    p.activeFormattingElements.clearToLastMarker();
    p.tmplInsertionModeStack.shift();
    p._resetInsertionMode();
  } else {
    p._err(token, ERR.endTagWithoutMatchingOpenElement);
  }
}
function tokenInHead(p, token) {
  p.openElements.pop();
  p.insertionMode = InsertionMode.AFTER_HEAD;
  p._processToken(token);
}
function startTagInHeadNoScript(p, token) {
  switch (token.tagID) {
    case TAG_ID.HTML: {
      startTagInBody(p, token);
      break;
    }
    case TAG_ID.BASEFONT:
    case TAG_ID.BGSOUND:
    case TAG_ID.HEAD:
    case TAG_ID.LINK:
    case TAG_ID.META:
    case TAG_ID.NOFRAMES:
    case TAG_ID.STYLE: {
      startTagInHead(p, token);
      break;
    }
    case TAG_ID.NOSCRIPT: {
      p._err(token, ERR.nestedNoscriptInHead);
      break;
    }
    default: {
      tokenInHeadNoScript(p, token);
    }
  }
}
function endTagInHeadNoScript(p, token) {
  switch (token.tagID) {
    case TAG_ID.NOSCRIPT: {
      p.openElements.pop();
      p.insertionMode = InsertionMode.IN_HEAD;
      break;
    }
    case TAG_ID.BR: {
      tokenInHeadNoScript(p, token);
      break;
    }
    default: {
      p._err(token, ERR.endTagWithoutMatchingOpenElement);
    }
  }
}
function tokenInHeadNoScript(p, token) {
  const errCode = token.type === TokenType.EOF ? ERR.openElementsLeftAfterEof : ERR.disallowedContentInNoscriptInHead;
  p._err(token, errCode);
  p.openElements.pop();
  p.insertionMode = InsertionMode.IN_HEAD;
  p._processToken(token);
}
function startTagAfterHead(p, token) {
  switch (token.tagID) {
    case TAG_ID.HTML: {
      startTagInBody(p, token);
      break;
    }
    case TAG_ID.BODY: {
      p._insertElement(token, NS.HTML);
      p.framesetOk = false;
      p.insertionMode = InsertionMode.IN_BODY;
      break;
    }
    case TAG_ID.FRAMESET: {
      p._insertElement(token, NS.HTML);
      p.insertionMode = InsertionMode.IN_FRAMESET;
      break;
    }
    case TAG_ID.BASE:
    case TAG_ID.BASEFONT:
    case TAG_ID.BGSOUND:
    case TAG_ID.LINK:
    case TAG_ID.META:
    case TAG_ID.NOFRAMES:
    case TAG_ID.SCRIPT:
    case TAG_ID.STYLE:
    case TAG_ID.TEMPLATE:
    case TAG_ID.TITLE: {
      p._err(token, ERR.abandonedHeadElementChild);
      p.openElements.push(p.headElement, TAG_ID.HEAD);
      startTagInHead(p, token);
      p.openElements.remove(p.headElement);
      break;
    }
    case TAG_ID.HEAD: {
      p._err(token, ERR.misplacedStartTagForHeadElement);
      break;
    }
    default: {
      tokenAfterHead(p, token);
    }
  }
}
function endTagAfterHead(p, token) {
  switch (token.tagID) {
    case TAG_ID.BODY:
    case TAG_ID.HTML:
    case TAG_ID.BR: {
      tokenAfterHead(p, token);
      break;
    }
    case TAG_ID.TEMPLATE: {
      templateEndTagInHead(p, token);
      break;
    }
    default: {
      p._err(token, ERR.endTagWithoutMatchingOpenElement);
    }
  }
}
function tokenAfterHead(p, token) {
  p._insertFakeElement(TAG_NAMES.BODY, TAG_ID.BODY);
  p.insertionMode = InsertionMode.IN_BODY;
  modeInBody(p, token);
}
function modeInBody(p, token) {
  switch (token.type) {
    case TokenType.CHARACTER: {
      characterInBody(p, token);
      break;
    }
    case TokenType.WHITESPACE_CHARACTER: {
      whitespaceCharacterInBody(p, token);
      break;
    }
    case TokenType.COMMENT: {
      appendComment(p, token);
      break;
    }
    case TokenType.START_TAG: {
      startTagInBody(p, token);
      break;
    }
    case TokenType.END_TAG: {
      endTagInBody(p, token);
      break;
    }
    case TokenType.EOF: {
      eofInBody(p, token);
      break;
    }
    default:
  }
}
function whitespaceCharacterInBody(p, token) {
  p._reconstructActiveFormattingElements();
  p._insertCharacters(token);
}
function characterInBody(p, token) {
  p._reconstructActiveFormattingElements();
  p._insertCharacters(token);
  p.framesetOk = false;
}
function htmlStartTagInBody(p, token) {
  if (p.openElements.tmplCount === 0) {
    p.treeAdapter.adoptAttributes(p.openElements.items[0], token.attrs);
  }
}
function bodyStartTagInBody(p, token) {
  const bodyElement = p.openElements.tryPeekProperlyNestedBodyElement();
  if (bodyElement && p.openElements.tmplCount === 0) {
    p.framesetOk = false;
    p.treeAdapter.adoptAttributes(bodyElement, token.attrs);
  }
}
function framesetStartTagInBody(p, token) {
  const bodyElement = p.openElements.tryPeekProperlyNestedBodyElement();
  if (p.framesetOk && bodyElement) {
    p.treeAdapter.detachNode(bodyElement);
    p.openElements.popAllUpToHtmlElement();
    p._insertElement(token, NS.HTML);
    p.insertionMode = InsertionMode.IN_FRAMESET;
  }
}
function addressStartTagInBody(p, token) {
  if (p.openElements.hasInButtonScope(TAG_ID.P)) {
    p._closePElement();
  }
  p._insertElement(token, NS.HTML);
}
function numberedHeaderStartTagInBody(p, token) {
  if (p.openElements.hasInButtonScope(TAG_ID.P)) {
    p._closePElement();
  }
  if (p.openElements.currentTagId !== void 0 && NUMBERED_HEADERS.has(p.openElements.currentTagId)) {
    p.openElements.pop();
  }
  p._insertElement(token, NS.HTML);
}
function preStartTagInBody(p, token) {
  if (p.openElements.hasInButtonScope(TAG_ID.P)) {
    p._closePElement();
  }
  p._insertElement(token, NS.HTML);
  p.skipNextNewLine = true;
  p.framesetOk = false;
}
function formStartTagInBody(p, token) {
  const inTemplate = p.openElements.tmplCount > 0;
  if (!p.formElement || inTemplate) {
    if (p.openElements.hasInButtonScope(TAG_ID.P)) {
      p._closePElement();
    }
    p._insertElement(token, NS.HTML);
    if (!inTemplate) {
      p.formElement = p.openElements.current;
    }
  }
}
function listItemStartTagInBody(p, token) {
  p.framesetOk = false;
  const tn = token.tagID;
  for (let i = p.openElements.stackTop; i >= 0; i--) {
    const elementId = p.openElements.tagIDs[i];
    if (tn === TAG_ID.LI && elementId === TAG_ID.LI || (tn === TAG_ID.DD || tn === TAG_ID.DT) && (elementId === TAG_ID.DD || elementId === TAG_ID.DT)) {
      p.openElements.generateImpliedEndTagsWithExclusion(elementId);
      p.openElements.popUntilTagNamePopped(elementId);
      break;
    }
    if (elementId !== TAG_ID.ADDRESS && elementId !== TAG_ID.DIV && elementId !== TAG_ID.P && p._isSpecialElement(p.openElements.items[i], elementId)) {
      break;
    }
  }
  if (p.openElements.hasInButtonScope(TAG_ID.P)) {
    p._closePElement();
  }
  p._insertElement(token, NS.HTML);
}
function plaintextStartTagInBody(p, token) {
  if (p.openElements.hasInButtonScope(TAG_ID.P)) {
    p._closePElement();
  }
  p._insertElement(token, NS.HTML);
  p.tokenizer.state = TokenizerMode.PLAINTEXT;
}
function buttonStartTagInBody(p, token) {
  if (p.openElements.hasInScope(TAG_ID.BUTTON)) {
    p.openElements.generateImpliedEndTags();
    p.openElements.popUntilTagNamePopped(TAG_ID.BUTTON);
  }
  p._reconstructActiveFormattingElements();
  p._insertElement(token, NS.HTML);
  p.framesetOk = false;
}
function aStartTagInBody(p, token) {
  const activeElementEntry = p.activeFormattingElements.getElementEntryInScopeWithTagName(TAG_NAMES.A);
  if (activeElementEntry) {
    callAdoptionAgency(p, token);
    p.openElements.remove(activeElementEntry.element);
    p.activeFormattingElements.removeEntry(activeElementEntry);
  }
  p._reconstructActiveFormattingElements();
  p._insertElement(token, NS.HTML);
  p.activeFormattingElements.pushElement(p.openElements.current, token);
}
function bStartTagInBody(p, token) {
  p._reconstructActiveFormattingElements();
  p._insertElement(token, NS.HTML);
  p.activeFormattingElements.pushElement(p.openElements.current, token);
}
function nobrStartTagInBody(p, token) {
  p._reconstructActiveFormattingElements();
  if (p.openElements.hasInScope(TAG_ID.NOBR)) {
    callAdoptionAgency(p, token);
    p._reconstructActiveFormattingElements();
  }
  p._insertElement(token, NS.HTML);
  p.activeFormattingElements.pushElement(p.openElements.current, token);
}
function appletStartTagInBody(p, token) {
  p._reconstructActiveFormattingElements();
  p._insertElement(token, NS.HTML);
  p.activeFormattingElements.insertMarker();
  p.framesetOk = false;
}
function tableStartTagInBody(p, token) {
  if (p.treeAdapter.getDocumentMode(p.document) !== DOCUMENT_MODE.QUIRKS && p.openElements.hasInButtonScope(TAG_ID.P)) {
    p._closePElement();
  }
  p._insertElement(token, NS.HTML);
  p.framesetOk = false;
  p.insertionMode = InsertionMode.IN_TABLE;
}
function areaStartTagInBody(p, token) {
  p._reconstructActiveFormattingElements();
  p._appendElement(token, NS.HTML);
  p.framesetOk = false;
  token.ackSelfClosing = true;
}
function isHiddenInput(token) {
  const inputType = getTokenAttr(token, ATTRS.TYPE);
  return inputType != null && inputType.toLowerCase() === HIDDEN_INPUT_TYPE;
}
function inputStartTagInBody(p, token) {
  p._reconstructActiveFormattingElements();
  p._appendElement(token, NS.HTML);
  if (!isHiddenInput(token)) {
    p.framesetOk = false;
  }
  token.ackSelfClosing = true;
}
function paramStartTagInBody(p, token) {
  p._appendElement(token, NS.HTML);
  token.ackSelfClosing = true;
}
function hrStartTagInBody(p, token) {
  if (p.openElements.hasInButtonScope(TAG_ID.P)) {
    p._closePElement();
  }
  p._appendElement(token, NS.HTML);
  p.framesetOk = false;
  token.ackSelfClosing = true;
}
function imageStartTagInBody(p, token) {
  token.tagName = TAG_NAMES.IMG;
  token.tagID = TAG_ID.IMG;
  areaStartTagInBody(p, token);
}
function textareaStartTagInBody(p, token) {
  p._insertElement(token, NS.HTML);
  p.skipNextNewLine = true;
  p.tokenizer.state = TokenizerMode.RCDATA;
  p.originalInsertionMode = p.insertionMode;
  p.framesetOk = false;
  p.insertionMode = InsertionMode.TEXT;
}
function xmpStartTagInBody(p, token) {
  if (p.openElements.hasInButtonScope(TAG_ID.P)) {
    p._closePElement();
  }
  p._reconstructActiveFormattingElements();
  p.framesetOk = false;
  p._switchToTextParsing(token, TokenizerMode.RAWTEXT);
}
function iframeStartTagInBody(p, token) {
  p.framesetOk = false;
  p._switchToTextParsing(token, TokenizerMode.RAWTEXT);
}
function rawTextStartTagInBody(p, token) {
  p._switchToTextParsing(token, TokenizerMode.RAWTEXT);
}
function selectStartTagInBody(p, token) {
  p._reconstructActiveFormattingElements();
  p._insertElement(token, NS.HTML);
  p.framesetOk = false;
  p.insertionMode = p.insertionMode === InsertionMode.IN_TABLE || p.insertionMode === InsertionMode.IN_CAPTION || p.insertionMode === InsertionMode.IN_TABLE_BODY || p.insertionMode === InsertionMode.IN_ROW || p.insertionMode === InsertionMode.IN_CELL ? InsertionMode.IN_SELECT_IN_TABLE : InsertionMode.IN_SELECT;
}
function optgroupStartTagInBody(p, token) {
  if (p.openElements.currentTagId === TAG_ID.OPTION) {
    p.openElements.pop();
  }
  p._reconstructActiveFormattingElements();
  p._insertElement(token, NS.HTML);
}
function rbStartTagInBody(p, token) {
  if (p.openElements.hasInScope(TAG_ID.RUBY)) {
    p.openElements.generateImpliedEndTags();
  }
  p._insertElement(token, NS.HTML);
}
function rtStartTagInBody(p, token) {
  if (p.openElements.hasInScope(TAG_ID.RUBY)) {
    p.openElements.generateImpliedEndTagsWithExclusion(TAG_ID.RTC);
  }
  p._insertElement(token, NS.HTML);
}
function mathStartTagInBody(p, token) {
  p._reconstructActiveFormattingElements();
  adjustTokenMathMLAttrs(token);
  adjustTokenXMLAttrs(token);
  if (token.selfClosing) {
    p._appendElement(token, NS.MATHML);
  } else {
    p._insertElement(token, NS.MATHML);
  }
  token.ackSelfClosing = true;
}
function svgStartTagInBody(p, token) {
  p._reconstructActiveFormattingElements();
  adjustTokenSVGAttrs(token);
  adjustTokenXMLAttrs(token);
  if (token.selfClosing) {
    p._appendElement(token, NS.SVG);
  } else {
    p._insertElement(token, NS.SVG);
  }
  token.ackSelfClosing = true;
}
function genericStartTagInBody(p, token) {
  p._reconstructActiveFormattingElements();
  p._insertElement(token, NS.HTML);
}
function startTagInBody(p, token) {
  switch (token.tagID) {
    case TAG_ID.I:
    case TAG_ID.S:
    case TAG_ID.B:
    case TAG_ID.U:
    case TAG_ID.EM:
    case TAG_ID.TT:
    case TAG_ID.BIG:
    case TAG_ID.CODE:
    case TAG_ID.FONT:
    case TAG_ID.SMALL:
    case TAG_ID.STRIKE:
    case TAG_ID.STRONG: {
      bStartTagInBody(p, token);
      break;
    }
    case TAG_ID.A: {
      aStartTagInBody(p, token);
      break;
    }
    case TAG_ID.H1:
    case TAG_ID.H2:
    case TAG_ID.H3:
    case TAG_ID.H4:
    case TAG_ID.H5:
    case TAG_ID.H6: {
      numberedHeaderStartTagInBody(p, token);
      break;
    }
    case TAG_ID.P:
    case TAG_ID.DL:
    case TAG_ID.OL:
    case TAG_ID.UL:
    case TAG_ID.DIV:
    case TAG_ID.DIR:
    case TAG_ID.NAV:
    case TAG_ID.MAIN:
    case TAG_ID.MENU:
    case TAG_ID.ASIDE:
    case TAG_ID.CENTER:
    case TAG_ID.FIGURE:
    case TAG_ID.FOOTER:
    case TAG_ID.HEADER:
    case TAG_ID.HGROUP:
    case TAG_ID.DIALOG:
    case TAG_ID.DETAILS:
    case TAG_ID.ADDRESS:
    case TAG_ID.ARTICLE:
    case TAG_ID.SEARCH:
    case TAG_ID.SECTION:
    case TAG_ID.SUMMARY:
    case TAG_ID.FIELDSET:
    case TAG_ID.BLOCKQUOTE:
    case TAG_ID.FIGCAPTION: {
      addressStartTagInBody(p, token);
      break;
    }
    case TAG_ID.LI:
    case TAG_ID.DD:
    case TAG_ID.DT: {
      listItemStartTagInBody(p, token);
      break;
    }
    case TAG_ID.BR:
    case TAG_ID.IMG:
    case TAG_ID.WBR:
    case TAG_ID.AREA:
    case TAG_ID.EMBED:
    case TAG_ID.KEYGEN: {
      areaStartTagInBody(p, token);
      break;
    }
    case TAG_ID.HR: {
      hrStartTagInBody(p, token);
      break;
    }
    case TAG_ID.RB:
    case TAG_ID.RTC: {
      rbStartTagInBody(p, token);
      break;
    }
    case TAG_ID.RT:
    case TAG_ID.RP: {
      rtStartTagInBody(p, token);
      break;
    }
    case TAG_ID.PRE:
    case TAG_ID.LISTING: {
      preStartTagInBody(p, token);
      break;
    }
    case TAG_ID.XMP: {
      xmpStartTagInBody(p, token);
      break;
    }
    case TAG_ID.SVG: {
      svgStartTagInBody(p, token);
      break;
    }
    case TAG_ID.HTML: {
      htmlStartTagInBody(p, token);
      break;
    }
    case TAG_ID.BASE:
    case TAG_ID.LINK:
    case TAG_ID.META:
    case TAG_ID.STYLE:
    case TAG_ID.TITLE:
    case TAG_ID.SCRIPT:
    case TAG_ID.BGSOUND:
    case TAG_ID.BASEFONT:
    case TAG_ID.TEMPLATE: {
      startTagInHead(p, token);
      break;
    }
    case TAG_ID.BODY: {
      bodyStartTagInBody(p, token);
      break;
    }
    case TAG_ID.FORM: {
      formStartTagInBody(p, token);
      break;
    }
    case TAG_ID.NOBR: {
      nobrStartTagInBody(p, token);
      break;
    }
    case TAG_ID.MATH: {
      mathStartTagInBody(p, token);
      break;
    }
    case TAG_ID.TABLE: {
      tableStartTagInBody(p, token);
      break;
    }
    case TAG_ID.INPUT: {
      inputStartTagInBody(p, token);
      break;
    }
    case TAG_ID.PARAM:
    case TAG_ID.TRACK:
    case TAG_ID.SOURCE: {
      paramStartTagInBody(p, token);
      break;
    }
    case TAG_ID.IMAGE: {
      imageStartTagInBody(p, token);
      break;
    }
    case TAG_ID.BUTTON: {
      buttonStartTagInBody(p, token);
      break;
    }
    case TAG_ID.APPLET:
    case TAG_ID.OBJECT:
    case TAG_ID.MARQUEE: {
      appletStartTagInBody(p, token);
      break;
    }
    case TAG_ID.IFRAME: {
      iframeStartTagInBody(p, token);
      break;
    }
    case TAG_ID.SELECT: {
      selectStartTagInBody(p, token);
      break;
    }
    case TAG_ID.OPTION:
    case TAG_ID.OPTGROUP: {
      optgroupStartTagInBody(p, token);
      break;
    }
    case TAG_ID.NOEMBED:
    case TAG_ID.NOFRAMES: {
      rawTextStartTagInBody(p, token);
      break;
    }
    case TAG_ID.FRAMESET: {
      framesetStartTagInBody(p, token);
      break;
    }
    case TAG_ID.TEXTAREA: {
      textareaStartTagInBody(p, token);
      break;
    }
    case TAG_ID.NOSCRIPT: {
      if (p.options.scriptingEnabled) {
        rawTextStartTagInBody(p, token);
      } else {
        genericStartTagInBody(p, token);
      }
      break;
    }
    case TAG_ID.PLAINTEXT: {
      plaintextStartTagInBody(p, token);
      break;
    }
    case TAG_ID.COL:
    case TAG_ID.TH:
    case TAG_ID.TD:
    case TAG_ID.TR:
    case TAG_ID.HEAD:
    case TAG_ID.FRAME:
    case TAG_ID.TBODY:
    case TAG_ID.TFOOT:
    case TAG_ID.THEAD:
    case TAG_ID.CAPTION:
    case TAG_ID.COLGROUP: {
      break;
    }
    default: {
      genericStartTagInBody(p, token);
    }
  }
}
function bodyEndTagInBody(p, token) {
  if (p.openElements.hasInScope(TAG_ID.BODY)) {
    p.insertionMode = InsertionMode.AFTER_BODY;
    if (p.options.sourceCodeLocationInfo) {
      const bodyElement = p.openElements.tryPeekProperlyNestedBodyElement();
      if (bodyElement) {
        p._setEndLocation(bodyElement, token);
      }
    }
  }
}
function htmlEndTagInBody(p, token) {
  if (p.openElements.hasInScope(TAG_ID.BODY)) {
    p.insertionMode = InsertionMode.AFTER_BODY;
    endTagAfterBody(p, token);
  }
}
function addressEndTagInBody(p, token) {
  const tn = token.tagID;
  if (p.openElements.hasInScope(tn)) {
    p.openElements.generateImpliedEndTags();
    p.openElements.popUntilTagNamePopped(tn);
  }
}
function formEndTagInBody(p) {
  const inTemplate = p.openElements.tmplCount > 0;
  const { formElement } = p;
  if (!inTemplate) {
    p.formElement = null;
  }
  if ((formElement || inTemplate) && p.openElements.hasInScope(TAG_ID.FORM)) {
    p.openElements.generateImpliedEndTags();
    if (inTemplate) {
      p.openElements.popUntilTagNamePopped(TAG_ID.FORM);
    } else if (formElement) {
      p.openElements.remove(formElement);
    }
  }
}
function pEndTagInBody(p) {
  if (!p.openElements.hasInButtonScope(TAG_ID.P)) {
    p._insertFakeElement(TAG_NAMES.P, TAG_ID.P);
  }
  p._closePElement();
}
function liEndTagInBody(p) {
  if (p.openElements.hasInListItemScope(TAG_ID.LI)) {
    p.openElements.generateImpliedEndTagsWithExclusion(TAG_ID.LI);
    p.openElements.popUntilTagNamePopped(TAG_ID.LI);
  }
}
function ddEndTagInBody(p, token) {
  const tn = token.tagID;
  if (p.openElements.hasInScope(tn)) {
    p.openElements.generateImpliedEndTagsWithExclusion(tn);
    p.openElements.popUntilTagNamePopped(tn);
  }
}
function numberedHeaderEndTagInBody(p) {
  if (p.openElements.hasNumberedHeaderInScope()) {
    p.openElements.generateImpliedEndTags();
    p.openElements.popUntilNumberedHeaderPopped();
  }
}
function appletEndTagInBody(p, token) {
  const tn = token.tagID;
  if (p.openElements.hasInScope(tn)) {
    p.openElements.generateImpliedEndTags();
    p.openElements.popUntilTagNamePopped(tn);
    p.activeFormattingElements.clearToLastMarker();
  }
}
function brEndTagInBody(p) {
  p._reconstructActiveFormattingElements();
  p._insertFakeElement(TAG_NAMES.BR, TAG_ID.BR);
  p.openElements.pop();
  p.framesetOk = false;
}
function genericEndTagInBody(p, token) {
  const tn = token.tagName;
  const tid = token.tagID;
  for (let i = p.openElements.stackTop; i > 0; i--) {
    const element = p.openElements.items[i];
    const elementId = p.openElements.tagIDs[i];
    if (tid === elementId && (tid !== TAG_ID.UNKNOWN || p.treeAdapter.getTagName(element) === tn)) {
      p.openElements.generateImpliedEndTagsWithExclusion(tid);
      if (p.openElements.stackTop >= i)
        p.openElements.shortenToLength(i);
      break;
    }
    if (p._isSpecialElement(element, elementId)) {
      break;
    }
  }
}
function endTagInBody(p, token) {
  switch (token.tagID) {
    case TAG_ID.A:
    case TAG_ID.B:
    case TAG_ID.I:
    case TAG_ID.S:
    case TAG_ID.U:
    case TAG_ID.EM:
    case TAG_ID.TT:
    case TAG_ID.BIG:
    case TAG_ID.CODE:
    case TAG_ID.FONT:
    case TAG_ID.NOBR:
    case TAG_ID.SMALL:
    case TAG_ID.STRIKE:
    case TAG_ID.STRONG: {
      callAdoptionAgency(p, token);
      break;
    }
    case TAG_ID.P: {
      pEndTagInBody(p);
      break;
    }
    case TAG_ID.DL:
    case TAG_ID.UL:
    case TAG_ID.OL:
    case TAG_ID.DIR:
    case TAG_ID.DIV:
    case TAG_ID.NAV:
    case TAG_ID.PRE:
    case TAG_ID.MAIN:
    case TAG_ID.MENU:
    case TAG_ID.ASIDE:
    case TAG_ID.BUTTON:
    case TAG_ID.CENTER:
    case TAG_ID.FIGURE:
    case TAG_ID.FOOTER:
    case TAG_ID.HEADER:
    case TAG_ID.HGROUP:
    case TAG_ID.DIALOG:
    case TAG_ID.ADDRESS:
    case TAG_ID.ARTICLE:
    case TAG_ID.DETAILS:
    case TAG_ID.SEARCH:
    case TAG_ID.SECTION:
    case TAG_ID.SUMMARY:
    case TAG_ID.LISTING:
    case TAG_ID.FIELDSET:
    case TAG_ID.BLOCKQUOTE:
    case TAG_ID.FIGCAPTION: {
      addressEndTagInBody(p, token);
      break;
    }
    case TAG_ID.LI: {
      liEndTagInBody(p);
      break;
    }
    case TAG_ID.DD:
    case TAG_ID.DT: {
      ddEndTagInBody(p, token);
      break;
    }
    case TAG_ID.H1:
    case TAG_ID.H2:
    case TAG_ID.H3:
    case TAG_ID.H4:
    case TAG_ID.H5:
    case TAG_ID.H6: {
      numberedHeaderEndTagInBody(p);
      break;
    }
    case TAG_ID.BR: {
      brEndTagInBody(p);
      break;
    }
    case TAG_ID.BODY: {
      bodyEndTagInBody(p, token);
      break;
    }
    case TAG_ID.HTML: {
      htmlEndTagInBody(p, token);
      break;
    }
    case TAG_ID.FORM: {
      formEndTagInBody(p);
      break;
    }
    case TAG_ID.APPLET:
    case TAG_ID.OBJECT:
    case TAG_ID.MARQUEE: {
      appletEndTagInBody(p, token);
      break;
    }
    case TAG_ID.TEMPLATE: {
      templateEndTagInHead(p, token);
      break;
    }
    default: {
      genericEndTagInBody(p, token);
    }
  }
}
function eofInBody(p, token) {
  if (p.tmplInsertionModeStack.length > 0) {
    eofInTemplate(p, token);
  } else {
    stopParsing(p, token);
  }
}
function endTagInText(p, token) {
  var _a;
  if (token.tagID === TAG_ID.SCRIPT) {
    (_a = p.scriptHandler) === null || _a === void 0 ? void 0 : _a.call(p, p.openElements.current);
  }
  p.openElements.pop();
  p.insertionMode = p.originalInsertionMode;
}
function eofInText(p, token) {
  p._err(token, ERR.eofInElementThatCanContainOnlyText);
  p.openElements.pop();
  p.insertionMode = p.originalInsertionMode;
  p.onEof(token);
}
function characterInTable(p, token) {
  if (p.openElements.currentTagId !== void 0 && TABLE_STRUCTURE_TAGS.has(p.openElements.currentTagId)) {
    p.pendingCharacterTokens.length = 0;
    p.hasNonWhitespacePendingCharacterToken = false;
    p.originalInsertionMode = p.insertionMode;
    p.insertionMode = InsertionMode.IN_TABLE_TEXT;
    switch (token.type) {
      case TokenType.CHARACTER: {
        characterInTableText(p, token);
        break;
      }
      case TokenType.WHITESPACE_CHARACTER: {
        whitespaceCharacterInTableText(p, token);
        break;
      }
    }
  } else {
    tokenInTable(p, token);
  }
}
function captionStartTagInTable(p, token) {
  p.openElements.clearBackToTableContext();
  p.activeFormattingElements.insertMarker();
  p._insertElement(token, NS.HTML);
  p.insertionMode = InsertionMode.IN_CAPTION;
}
function colgroupStartTagInTable(p, token) {
  p.openElements.clearBackToTableContext();
  p._insertElement(token, NS.HTML);
  p.insertionMode = InsertionMode.IN_COLUMN_GROUP;
}
function colStartTagInTable(p, token) {
  p.openElements.clearBackToTableContext();
  p._insertFakeElement(TAG_NAMES.COLGROUP, TAG_ID.COLGROUP);
  p.insertionMode = InsertionMode.IN_COLUMN_GROUP;
  startTagInColumnGroup(p, token);
}
function tbodyStartTagInTable(p, token) {
  p.openElements.clearBackToTableContext();
  p._insertElement(token, NS.HTML);
  p.insertionMode = InsertionMode.IN_TABLE_BODY;
}
function tdStartTagInTable(p, token) {
  p.openElements.clearBackToTableContext();
  p._insertFakeElement(TAG_NAMES.TBODY, TAG_ID.TBODY);
  p.insertionMode = InsertionMode.IN_TABLE_BODY;
  startTagInTableBody(p, token);
}
function tableStartTagInTable(p, token) {
  if (p.openElements.hasInTableScope(TAG_ID.TABLE)) {
    p.openElements.popUntilTagNamePopped(TAG_ID.TABLE);
    p._resetInsertionMode();
    p._processStartTag(token);
  }
}
function inputStartTagInTable(p, token) {
  if (isHiddenInput(token)) {
    p._appendElement(token, NS.HTML);
  } else {
    tokenInTable(p, token);
  }
  token.ackSelfClosing = true;
}
function formStartTagInTable(p, token) {
  if (!p.formElement && p.openElements.tmplCount === 0) {
    p._insertElement(token, NS.HTML);
    p.formElement = p.openElements.current;
    p.openElements.pop();
  }
}
function startTagInTable(p, token) {
  switch (token.tagID) {
    case TAG_ID.TD:
    case TAG_ID.TH:
    case TAG_ID.TR: {
      tdStartTagInTable(p, token);
      break;
    }
    case TAG_ID.STYLE:
    case TAG_ID.SCRIPT:
    case TAG_ID.TEMPLATE: {
      startTagInHead(p, token);
      break;
    }
    case TAG_ID.COL: {
      colStartTagInTable(p, token);
      break;
    }
    case TAG_ID.FORM: {
      formStartTagInTable(p, token);
      break;
    }
    case TAG_ID.TABLE: {
      tableStartTagInTable(p, token);
      break;
    }
    case TAG_ID.TBODY:
    case TAG_ID.TFOOT:
    case TAG_ID.THEAD: {
      tbodyStartTagInTable(p, token);
      break;
    }
    case TAG_ID.INPUT: {
      inputStartTagInTable(p, token);
      break;
    }
    case TAG_ID.CAPTION: {
      captionStartTagInTable(p, token);
      break;
    }
    case TAG_ID.COLGROUP: {
      colgroupStartTagInTable(p, token);
      break;
    }
    default: {
      tokenInTable(p, token);
    }
  }
}
function endTagInTable(p, token) {
  switch (token.tagID) {
    case TAG_ID.TABLE: {
      if (p.openElements.hasInTableScope(TAG_ID.TABLE)) {
        p.openElements.popUntilTagNamePopped(TAG_ID.TABLE);
        p._resetInsertionMode();
      }
      break;
    }
    case TAG_ID.TEMPLATE: {
      templateEndTagInHead(p, token);
      break;
    }
    case TAG_ID.BODY:
    case TAG_ID.CAPTION:
    case TAG_ID.COL:
    case TAG_ID.COLGROUP:
    case TAG_ID.HTML:
    case TAG_ID.TBODY:
    case TAG_ID.TD:
    case TAG_ID.TFOOT:
    case TAG_ID.TH:
    case TAG_ID.THEAD:
    case TAG_ID.TR: {
      break;
    }
    default: {
      tokenInTable(p, token);
    }
  }
}
function tokenInTable(p, token) {
  const savedFosterParentingState = p.fosterParentingEnabled;
  p.fosterParentingEnabled = true;
  modeInBody(p, token);
  p.fosterParentingEnabled = savedFosterParentingState;
}
function whitespaceCharacterInTableText(p, token) {
  p.pendingCharacterTokens.push(token);
}
function characterInTableText(p, token) {
  p.pendingCharacterTokens.push(token);
  p.hasNonWhitespacePendingCharacterToken = true;
}
function tokenInTableText(p, token) {
  let i = 0;
  if (p.hasNonWhitespacePendingCharacterToken) {
    for (; i < p.pendingCharacterTokens.length; i++) {
      tokenInTable(p, p.pendingCharacterTokens[i]);
    }
  } else {
    for (; i < p.pendingCharacterTokens.length; i++) {
      p._insertCharacters(p.pendingCharacterTokens[i]);
    }
  }
  p.insertionMode = p.originalInsertionMode;
  p._processToken(token);
}
var TABLE_VOID_ELEMENTS = /* @__PURE__ */ new Set([TAG_ID.CAPTION, TAG_ID.COL, TAG_ID.COLGROUP, TAG_ID.TBODY, TAG_ID.TD, TAG_ID.TFOOT, TAG_ID.TH, TAG_ID.THEAD, TAG_ID.TR]);
function startTagInCaption(p, token) {
  const tn = token.tagID;
  if (TABLE_VOID_ELEMENTS.has(tn)) {
    if (p.openElements.hasInTableScope(TAG_ID.CAPTION)) {
      p.openElements.generateImpliedEndTags();
      p.openElements.popUntilTagNamePopped(TAG_ID.CAPTION);
      p.activeFormattingElements.clearToLastMarker();
      p.insertionMode = InsertionMode.IN_TABLE;
      startTagInTable(p, token);
    }
  } else {
    startTagInBody(p, token);
  }
}
function endTagInCaption(p, token) {
  const tn = token.tagID;
  switch (tn) {
    case TAG_ID.CAPTION:
    case TAG_ID.TABLE: {
      if (p.openElements.hasInTableScope(TAG_ID.CAPTION)) {
        p.openElements.generateImpliedEndTags();
        p.openElements.popUntilTagNamePopped(TAG_ID.CAPTION);
        p.activeFormattingElements.clearToLastMarker();
        p.insertionMode = InsertionMode.IN_TABLE;
        if (tn === TAG_ID.TABLE) {
          endTagInTable(p, token);
        }
      }
      break;
    }
    case TAG_ID.BODY:
    case TAG_ID.COL:
    case TAG_ID.COLGROUP:
    case TAG_ID.HTML:
    case TAG_ID.TBODY:
    case TAG_ID.TD:
    case TAG_ID.TFOOT:
    case TAG_ID.TH:
    case TAG_ID.THEAD:
    case TAG_ID.TR: {
      break;
    }
    default: {
      endTagInBody(p, token);
    }
  }
}
function startTagInColumnGroup(p, token) {
  switch (token.tagID) {
    case TAG_ID.HTML: {
      startTagInBody(p, token);
      break;
    }
    case TAG_ID.COL: {
      p._appendElement(token, NS.HTML);
      token.ackSelfClosing = true;
      break;
    }
    case TAG_ID.TEMPLATE: {
      startTagInHead(p, token);
      break;
    }
    default: {
      tokenInColumnGroup(p, token);
    }
  }
}
function endTagInColumnGroup(p, token) {
  switch (token.tagID) {
    case TAG_ID.COLGROUP: {
      if (p.openElements.currentTagId === TAG_ID.COLGROUP) {
        p.openElements.pop();
        p.insertionMode = InsertionMode.IN_TABLE;
      }
      break;
    }
    case TAG_ID.TEMPLATE: {
      templateEndTagInHead(p, token);
      break;
    }
    case TAG_ID.COL: {
      break;
    }
    default: {
      tokenInColumnGroup(p, token);
    }
  }
}
function tokenInColumnGroup(p, token) {
  if (p.openElements.currentTagId === TAG_ID.COLGROUP) {
    p.openElements.pop();
    p.insertionMode = InsertionMode.IN_TABLE;
    p._processToken(token);
  }
}
function startTagInTableBody(p, token) {
  switch (token.tagID) {
    case TAG_ID.TR: {
      p.openElements.clearBackToTableBodyContext();
      p._insertElement(token, NS.HTML);
      p.insertionMode = InsertionMode.IN_ROW;
      break;
    }
    case TAG_ID.TH:
    case TAG_ID.TD: {
      p.openElements.clearBackToTableBodyContext();
      p._insertFakeElement(TAG_NAMES.TR, TAG_ID.TR);
      p.insertionMode = InsertionMode.IN_ROW;
      startTagInRow(p, token);
      break;
    }
    case TAG_ID.CAPTION:
    case TAG_ID.COL:
    case TAG_ID.COLGROUP:
    case TAG_ID.TBODY:
    case TAG_ID.TFOOT:
    case TAG_ID.THEAD: {
      if (p.openElements.hasTableBodyContextInTableScope()) {
        p.openElements.clearBackToTableBodyContext();
        p.openElements.pop();
        p.insertionMode = InsertionMode.IN_TABLE;
        startTagInTable(p, token);
      }
      break;
    }
    default: {
      startTagInTable(p, token);
    }
  }
}
function endTagInTableBody(p, token) {
  const tn = token.tagID;
  switch (token.tagID) {
    case TAG_ID.TBODY:
    case TAG_ID.TFOOT:
    case TAG_ID.THEAD: {
      if (p.openElements.hasInTableScope(tn)) {
        p.openElements.clearBackToTableBodyContext();
        p.openElements.pop();
        p.insertionMode = InsertionMode.IN_TABLE;
      }
      break;
    }
    case TAG_ID.TABLE: {
      if (p.openElements.hasTableBodyContextInTableScope()) {
        p.openElements.clearBackToTableBodyContext();
        p.openElements.pop();
        p.insertionMode = InsertionMode.IN_TABLE;
        endTagInTable(p, token);
      }
      break;
    }
    case TAG_ID.BODY:
    case TAG_ID.CAPTION:
    case TAG_ID.COL:
    case TAG_ID.COLGROUP:
    case TAG_ID.HTML:
    case TAG_ID.TD:
    case TAG_ID.TH:
    case TAG_ID.TR: {
      break;
    }
    default: {
      endTagInTable(p, token);
    }
  }
}
function startTagInRow(p, token) {
  switch (token.tagID) {
    case TAG_ID.TH:
    case TAG_ID.TD: {
      p.openElements.clearBackToTableRowContext();
      p._insertElement(token, NS.HTML);
      p.insertionMode = InsertionMode.IN_CELL;
      p.activeFormattingElements.insertMarker();
      break;
    }
    case TAG_ID.CAPTION:
    case TAG_ID.COL:
    case TAG_ID.COLGROUP:
    case TAG_ID.TBODY:
    case TAG_ID.TFOOT:
    case TAG_ID.THEAD:
    case TAG_ID.TR: {
      if (p.openElements.hasInTableScope(TAG_ID.TR)) {
        p.openElements.clearBackToTableRowContext();
        p.openElements.pop();
        p.insertionMode = InsertionMode.IN_TABLE_BODY;
        startTagInTableBody(p, token);
      }
      break;
    }
    default: {
      startTagInTable(p, token);
    }
  }
}
function endTagInRow(p, token) {
  switch (token.tagID) {
    case TAG_ID.TR: {
      if (p.openElements.hasInTableScope(TAG_ID.TR)) {
        p.openElements.clearBackToTableRowContext();
        p.openElements.pop();
        p.insertionMode = InsertionMode.IN_TABLE_BODY;
      }
      break;
    }
    case TAG_ID.TABLE: {
      if (p.openElements.hasInTableScope(TAG_ID.TR)) {
        p.openElements.clearBackToTableRowContext();
        p.openElements.pop();
        p.insertionMode = InsertionMode.IN_TABLE_BODY;
        endTagInTableBody(p, token);
      }
      break;
    }
    case TAG_ID.TBODY:
    case TAG_ID.TFOOT:
    case TAG_ID.THEAD: {
      if (p.openElements.hasInTableScope(token.tagID) || p.openElements.hasInTableScope(TAG_ID.TR)) {
        p.openElements.clearBackToTableRowContext();
        p.openElements.pop();
        p.insertionMode = InsertionMode.IN_TABLE_BODY;
        endTagInTableBody(p, token);
      }
      break;
    }
    case TAG_ID.BODY:
    case TAG_ID.CAPTION:
    case TAG_ID.COL:
    case TAG_ID.COLGROUP:
    case TAG_ID.HTML:
    case TAG_ID.TD:
    case TAG_ID.TH: {
      break;
    }
    default: {
      endTagInTable(p, token);
    }
  }
}
function startTagInCell(p, token) {
  const tn = token.tagID;
  if (TABLE_VOID_ELEMENTS.has(tn)) {
    if (p.openElements.hasInTableScope(TAG_ID.TD) || p.openElements.hasInTableScope(TAG_ID.TH)) {
      p._closeTableCell();
      startTagInRow(p, token);
    }
  } else {
    startTagInBody(p, token);
  }
}
function endTagInCell(p, token) {
  const tn = token.tagID;
  switch (tn) {
    case TAG_ID.TD:
    case TAG_ID.TH: {
      if (p.openElements.hasInTableScope(tn)) {
        p.openElements.generateImpliedEndTags();
        p.openElements.popUntilTagNamePopped(tn);
        p.activeFormattingElements.clearToLastMarker();
        p.insertionMode = InsertionMode.IN_ROW;
      }
      break;
    }
    case TAG_ID.TABLE:
    case TAG_ID.TBODY:
    case TAG_ID.TFOOT:
    case TAG_ID.THEAD:
    case TAG_ID.TR: {
      if (p.openElements.hasInTableScope(tn)) {
        p._closeTableCell();
        endTagInRow(p, token);
      }
      break;
    }
    case TAG_ID.BODY:
    case TAG_ID.CAPTION:
    case TAG_ID.COL:
    case TAG_ID.COLGROUP:
    case TAG_ID.HTML: {
      break;
    }
    default: {
      endTagInBody(p, token);
    }
  }
}
function startTagInSelect(p, token) {
  switch (token.tagID) {
    case TAG_ID.HTML: {
      startTagInBody(p, token);
      break;
    }
    case TAG_ID.OPTION: {
      if (p.openElements.currentTagId === TAG_ID.OPTION) {
        p.openElements.pop();
      }
      p._insertElement(token, NS.HTML);
      break;
    }
    case TAG_ID.OPTGROUP: {
      if (p.openElements.currentTagId === TAG_ID.OPTION) {
        p.openElements.pop();
      }
      if (p.openElements.currentTagId === TAG_ID.OPTGROUP) {
        p.openElements.pop();
      }
      p._insertElement(token, NS.HTML);
      break;
    }
    case TAG_ID.HR: {
      if (p.openElements.currentTagId === TAG_ID.OPTION) {
        p.openElements.pop();
      }
      if (p.openElements.currentTagId === TAG_ID.OPTGROUP) {
        p.openElements.pop();
      }
      p._appendElement(token, NS.HTML);
      token.ackSelfClosing = true;
      break;
    }
    case TAG_ID.INPUT:
    case TAG_ID.KEYGEN:
    case TAG_ID.TEXTAREA:
    case TAG_ID.SELECT: {
      if (p.openElements.hasInSelectScope(TAG_ID.SELECT)) {
        p.openElements.popUntilTagNamePopped(TAG_ID.SELECT);
        p._resetInsertionMode();
        if (token.tagID !== TAG_ID.SELECT) {
          p._processStartTag(token);
        }
      }
      break;
    }
    case TAG_ID.SCRIPT:
    case TAG_ID.TEMPLATE: {
      startTagInHead(p, token);
      break;
    }
    default:
  }
}
function endTagInSelect(p, token) {
  switch (token.tagID) {
    case TAG_ID.OPTGROUP: {
      if (p.openElements.stackTop > 0 && p.openElements.currentTagId === TAG_ID.OPTION && p.openElements.tagIDs[p.openElements.stackTop - 1] === TAG_ID.OPTGROUP) {
        p.openElements.pop();
      }
      if (p.openElements.currentTagId === TAG_ID.OPTGROUP) {
        p.openElements.pop();
      }
      break;
    }
    case TAG_ID.OPTION: {
      if (p.openElements.currentTagId === TAG_ID.OPTION) {
        p.openElements.pop();
      }
      break;
    }
    case TAG_ID.SELECT: {
      if (p.openElements.hasInSelectScope(TAG_ID.SELECT)) {
        p.openElements.popUntilTagNamePopped(TAG_ID.SELECT);
        p._resetInsertionMode();
      }
      break;
    }
    case TAG_ID.TEMPLATE: {
      templateEndTagInHead(p, token);
      break;
    }
    default:
  }
}
function startTagInSelectInTable(p, token) {
  const tn = token.tagID;
  if (tn === TAG_ID.CAPTION || tn === TAG_ID.TABLE || tn === TAG_ID.TBODY || tn === TAG_ID.TFOOT || tn === TAG_ID.THEAD || tn === TAG_ID.TR || tn === TAG_ID.TD || tn === TAG_ID.TH) {
    p.openElements.popUntilTagNamePopped(TAG_ID.SELECT);
    p._resetInsertionMode();
    p._processStartTag(token);
  } else {
    startTagInSelect(p, token);
  }
}
function endTagInSelectInTable(p, token) {
  const tn = token.tagID;
  if (tn === TAG_ID.CAPTION || tn === TAG_ID.TABLE || tn === TAG_ID.TBODY || tn === TAG_ID.TFOOT || tn === TAG_ID.THEAD || tn === TAG_ID.TR || tn === TAG_ID.TD || tn === TAG_ID.TH) {
    if (p.openElements.hasInTableScope(tn)) {
      p.openElements.popUntilTagNamePopped(TAG_ID.SELECT);
      p._resetInsertionMode();
      p.onEndTag(token);
    }
  } else {
    endTagInSelect(p, token);
  }
}
function startTagInTemplate(p, token) {
  switch (token.tagID) {
    // First, handle tags that can start without a mode change
    case TAG_ID.BASE:
    case TAG_ID.BASEFONT:
    case TAG_ID.BGSOUND:
    case TAG_ID.LINK:
    case TAG_ID.META:
    case TAG_ID.NOFRAMES:
    case TAG_ID.SCRIPT:
    case TAG_ID.STYLE:
    case TAG_ID.TEMPLATE:
    case TAG_ID.TITLE: {
      startTagInHead(p, token);
      break;
    }
    // Re-process the token in the appropriate mode
    case TAG_ID.CAPTION:
    case TAG_ID.COLGROUP:
    case TAG_ID.TBODY:
    case TAG_ID.TFOOT:
    case TAG_ID.THEAD: {
      p.tmplInsertionModeStack[0] = InsertionMode.IN_TABLE;
      p.insertionMode = InsertionMode.IN_TABLE;
      startTagInTable(p, token);
      break;
    }
    case TAG_ID.COL: {
      p.tmplInsertionModeStack[0] = InsertionMode.IN_COLUMN_GROUP;
      p.insertionMode = InsertionMode.IN_COLUMN_GROUP;
      startTagInColumnGroup(p, token);
      break;
    }
    case TAG_ID.TR: {
      p.tmplInsertionModeStack[0] = InsertionMode.IN_TABLE_BODY;
      p.insertionMode = InsertionMode.IN_TABLE_BODY;
      startTagInTableBody(p, token);
      break;
    }
    case TAG_ID.TD:
    case TAG_ID.TH: {
      p.tmplInsertionModeStack[0] = InsertionMode.IN_ROW;
      p.insertionMode = InsertionMode.IN_ROW;
      startTagInRow(p, token);
      break;
    }
    default: {
      p.tmplInsertionModeStack[0] = InsertionMode.IN_BODY;
      p.insertionMode = InsertionMode.IN_BODY;
      startTagInBody(p, token);
    }
  }
}
function endTagInTemplate(p, token) {
  if (token.tagID === TAG_ID.TEMPLATE) {
    templateEndTagInHead(p, token);
  }
}
function eofInTemplate(p, token) {
  if (p.openElements.tmplCount > 0) {
    p.openElements.popUntilTagNamePopped(TAG_ID.TEMPLATE);
    p.activeFormattingElements.clearToLastMarker();
    p.tmplInsertionModeStack.shift();
    p._resetInsertionMode();
    p.onEof(token);
  } else {
    stopParsing(p, token);
  }
}
function startTagAfterBody(p, token) {
  if (token.tagID === TAG_ID.HTML) {
    startTagInBody(p, token);
  } else {
    tokenAfterBody(p, token);
  }
}
function endTagAfterBody(p, token) {
  var _a;
  if (token.tagID === TAG_ID.HTML) {
    if (!p.fragmentContext) {
      p.insertionMode = InsertionMode.AFTER_AFTER_BODY;
    }
    if (p.options.sourceCodeLocationInfo && p.openElements.tagIDs[0] === TAG_ID.HTML) {
      p._setEndLocation(p.openElements.items[0], token);
      const bodyElement = p.openElements.items[1];
      if (bodyElement && !((_a = p.treeAdapter.getNodeSourceCodeLocation(bodyElement)) === null || _a === void 0 ? void 0 : _a.endTag)) {
        p._setEndLocation(bodyElement, token);
      }
    }
  } else {
    tokenAfterBody(p, token);
  }
}
function tokenAfterBody(p, token) {
  p.insertionMode = InsertionMode.IN_BODY;
  modeInBody(p, token);
}
function startTagInFrameset(p, token) {
  switch (token.tagID) {
    case TAG_ID.HTML: {
      startTagInBody(p, token);
      break;
    }
    case TAG_ID.FRAMESET: {
      p._insertElement(token, NS.HTML);
      break;
    }
    case TAG_ID.FRAME: {
      p._appendElement(token, NS.HTML);
      token.ackSelfClosing = true;
      break;
    }
    case TAG_ID.NOFRAMES: {
      startTagInHead(p, token);
      break;
    }
    default:
  }
}
function endTagInFrameset(p, token) {
  if (token.tagID === TAG_ID.FRAMESET && !p.openElements.isRootHtmlElementCurrent()) {
    p.openElements.pop();
    if (!p.fragmentContext && p.openElements.currentTagId !== TAG_ID.FRAMESET) {
      p.insertionMode = InsertionMode.AFTER_FRAMESET;
    }
  }
}
function startTagAfterFrameset(p, token) {
  switch (token.tagID) {
    case TAG_ID.HTML: {
      startTagInBody(p, token);
      break;
    }
    case TAG_ID.NOFRAMES: {
      startTagInHead(p, token);
      break;
    }
    default:
  }
}
function endTagAfterFrameset(p, token) {
  if (token.tagID === TAG_ID.HTML) {
    p.insertionMode = InsertionMode.AFTER_AFTER_FRAMESET;
  }
}
function startTagAfterAfterBody(p, token) {
  if (token.tagID === TAG_ID.HTML) {
    startTagInBody(p, token);
  } else {
    tokenAfterAfterBody(p, token);
  }
}
function tokenAfterAfterBody(p, token) {
  p.insertionMode = InsertionMode.IN_BODY;
  modeInBody(p, token);
}
function startTagAfterAfterFrameset(p, token) {
  switch (token.tagID) {
    case TAG_ID.HTML: {
      startTagInBody(p, token);
      break;
    }
    case TAG_ID.NOFRAMES: {
      startTagInHead(p, token);
      break;
    }
    default:
  }
}
function nullCharacterInForeignContent(p, token) {
  token.chars = REPLACEMENT_CHARACTER;
  p._insertCharacters(token);
}
function characterInForeignContent(p, token) {
  p._insertCharacters(token);
  p.framesetOk = false;
}
function popUntilHtmlOrIntegrationPoint(p) {
  while (p.treeAdapter.getNamespaceURI(p.openElements.current) !== NS.HTML && p.openElements.currentTagId !== void 0 && !p._isIntegrationPoint(p.openElements.currentTagId, p.openElements.current)) {
    p.openElements.pop();
  }
}
function startTagInForeignContent(p, token) {
  if (causesExit(token)) {
    popUntilHtmlOrIntegrationPoint(p);
    p._startTagOutsideForeignContent(token);
  } else {
    const current = p._getAdjustedCurrentElement();
    const currentNs = p.treeAdapter.getNamespaceURI(current);
    if (currentNs === NS.MATHML) {
      adjustTokenMathMLAttrs(token);
    } else if (currentNs === NS.SVG) {
      adjustTokenSVGTagName(token);
      adjustTokenSVGAttrs(token);
    }
    adjustTokenXMLAttrs(token);
    if (token.selfClosing) {
      p._appendElement(token, currentNs);
    } else {
      p._insertElement(token, currentNs);
    }
    token.ackSelfClosing = true;
  }
}
function endTagInForeignContent(p, token) {
  if (token.tagID === TAG_ID.P || token.tagID === TAG_ID.BR) {
    popUntilHtmlOrIntegrationPoint(p);
    p._endTagOutsideForeignContent(token);
    return;
  }
  for (let i = p.openElements.stackTop; i > 0; i--) {
    const element = p.openElements.items[i];
    if (p.treeAdapter.getNamespaceURI(element) === NS.HTML) {
      p._endTagOutsideForeignContent(token);
      break;
    }
    const tagName = p.treeAdapter.getTagName(element);
    if (tagName.toLowerCase() === token.tagName) {
      token.tagName = tagName;
      p.openElements.shortenToLength(i);
      break;
    }
  }
}

// node_modules/parse5/dist/serializer/index.js
var VOID_ELEMENTS = /* @__PURE__ */ new Set([
  TAG_NAMES.AREA,
  TAG_NAMES.BASE,
  TAG_NAMES.BASEFONT,
  TAG_NAMES.BGSOUND,
  TAG_NAMES.BR,
  TAG_NAMES.COL,
  TAG_NAMES.EMBED,
  TAG_NAMES.FRAME,
  TAG_NAMES.HR,
  TAG_NAMES.IMG,
  TAG_NAMES.INPUT,
  TAG_NAMES.KEYGEN,
  TAG_NAMES.LINK,
  TAG_NAMES.META,
  TAG_NAMES.PARAM,
  TAG_NAMES.SOURCE,
  TAG_NAMES.TRACK,
  TAG_NAMES.WBR
]);

// node_modules/parse5/dist/index.js
function parse(html, options) {
  return Parser.parse(html, options);
}

// src/schema-checks.mjs
var SOURCES = {
  Organization: "https://developers.google.com/search/docs/appearance/structured-data/organization",
  Article: "https://developers.google.com/search/docs/appearance/structured-data/article",
  Product: "https://developers.google.com/search/docs/appearance/structured-data/product-snippet"
};
var RECOMMENDED = {
  Organization: ["name", "url", "logo", "address", "telephone", "sameAs"],
  Article: ["headline", "author", "datePublished", "dateModified", "image"],
  Product: ["image", "description", "brand"]
};
function valueAt(page, path) {
  return path.split("/").slice(3).reduce((value, part) => value[part.replace(/~1/g, "/").replace(/~0/g, "~")], page);
}
function hasValue(value) {
  if (value === null || value === void 0) {
    return false;
  }
  if (typeof value === "string") {
    return Boolean(value.trim());
  }
  return Array.isArray(value) ? value.some(hasValue) : true;
}
function schemaChecks(page, inventory) {
  const profiles = [];
  const fields = [];
  const ids = [];
  const references = [];
  const issues = [];
  const candidates = [];
  const skipped = [];
  const dateFields = /* @__PURE__ */ new Set(["datePublished", "dateModified", "foundingDate"]);
  const urlFields = /* @__PURE__ */ new Set(["url", "sameAs", "image", "logo"]);
  for (const node of inventory.nodes) {
    const data = valueAt(page, node.path);
    const scriptPath = node.path.split("/").slice(0, 6).join("/");
    const contexts = inventory.contexts.filter((context) => context.path.startsWith(`${scriptPath}/`));
    const supported = contexts.length > 0 && contexts.every((context) => typeof context.value === "string" && /^https?:\/\/schema\.org\/?$/u.test(context.value));
    if (!supported) {
      skipped.push({ path: node.path, reason: "\u4E0A\u4E0B\u6587\u7F3A\u5931\u6216\u542B\u81EA\u5B9A\u4E49\u5B9A\u4E49\uFF0C\u672A\u6267\u884C Schema \u5B57\u6BB5\u89C4\u5219" });
      continue;
    }
    const types = [data["@type"] ?? []].flat().filter((type) => typeof type === "string").map((type) => type.replace(/^https?:\/\/schema\.org\//u, ""));
    for (const type of types) {
      const profile = ["BlogPosting", "NewsArticle"].includes(type) ? "Article" : type;
      if (!Object.hasOwn(SOURCES, profile)) {
        continue;
      }
      const missingRequired = profile === "Product" && !hasValue(data.name) ? ["name"] : [];
      if (profile === "Product" && !["offers", "review", "aggregateRating"].some((key) => hasValue(data[key]))) {
        missingRequired.push("offers | review | aggregateRating\uFF08\u81F3\u5C11\u4E00\u9879\uFF09");
      }
      profiles.push({
        path: node.path,
        type,
        source: SOURCES[profile],
        ruleVersion: "google-schema-basic-2026-11-11",
        condition: profile === "Product" ? "\u4EC5\u5728\u5E0C\u671B\u83B7\u5F97 Google \u5546\u54C1\u6458\u8981\u4E14\u9875\u9762\u9002\u7528\u65F6\u53C2\u8003\uFF0C\u4E0D\u662F Schema \u901A\u7528\u5FC5\u586B\u89C4\u5219" : "Google \u5BF9\u5E94\u7C7B\u578B\u6307\u5357\u6CA1\u6709\u7EDF\u4E00\u5FC5\u586B\u5B57\u6BB5\uFF1B\u63A8\u8350\u5B57\u6BB5\u6309\u4E1A\u52A1\u91C7\u7528",
        missingRequired,
        missingRecommended: RECOMMENDED[profile].filter((key) => !hasValue(data[key])),
        recommendationBasis: profile === "Product" ? "image\u3001description\u3001brand \u662F\u672C\u4EA7\u54C1\u7684\u4E1A\u52A1\u5B8C\u5584\u89C2\u5BDF\uFF0C\u4E0D\u5192\u5145 Google \u5546\u54C1\u6458\u8981\u63A8\u8350\u5B57\u6BB5\u5168\u96C6" : "\u9009\u53D6\u5B98\u65B9\u6307\u5357\u4E2D\u7684\u90E8\u5206\u63A8\u8350\u5B57\u6BB5\uFF0C\u6309\u4E1A\u52A1\u9700\u8981\u91C7\u7528",
        scope: "\u4EC5\u5B57\u6BB5\u5B58\u5728\u6027\uFF0C\u4E0D\u4EE3\u8868\u5D4C\u5957\u5B9E\u4F53\u3001\u503C\u6216\u5C55\u793A\u8D44\u683C\u5DF2\u901A\u8FC7\u9A8C\u8BC1"
      });
    }
    if (typeof data["@id"] === "string") {
      try {
        const id = data["@id"].startsWith("_:") ? data["@id"] : new URL(data["@id"], page.finalUrl).href;
        const record = { path: node.path, id, name: typeof data.name === "string" ? data.name : null };
        if (Object.keys(data).every((key) => key === "@id" || key === "@context")) {
          references.push(record);
        } else {
          ids.push(record);
        }
      } catch {
        issues.push({ path: `${node.path}/@id`, field: "@id", value: data["@id"], error: "\u6807\u8BC6\u65E0\u6CD5\u6309\u9996\u9875\u5730\u5740\u89E3\u6790\uFF0C\u9700\u7ED3\u5408\u4E0A\u4E0B\u6587\u786E\u8BA4" });
      }
    }
    for (const property of node.properties) {
      const key = property.name;
      if (!dateFields.has(key) && !urlFields.has(key)) {
        continue;
      }
      const values = [data[key]].flat();
      for (const value of values) {
        if (typeof value !== "string" || !value.trim()) {
          fields.push({ path: property.path, field: key, outcome: "\u672A\u6309\u5B57\u7B26\u4E32\u89C4\u5219\u9A8C\u8BC1", value });
          continue;
        }
        let error = null;
        if (urlFields.has(key)) {
          try {
            const url = new URL(value, page.finalUrl);
            if (!["http:", "https:"].includes(url.protocol)) {
              error = "\u7F51\u7AD9\u8D44\u6E90\u6216\u9875\u9762\u5730\u5740\u4E0D\u662F HTTP/HTTPS \u5730\u5740\uFF0C\u9700\u786E\u8BA4\u7528\u9014";
            }
          } catch {
            error = "\u65E0\u6CD5\u6309\u9996\u9875\u5730\u5740\u89E3\u6790 URL";
          }
        } else {
          const match = /^(\d{4})-(\d{2})-(\d{2})(?:T.*)?$/u.exec(value);
          if (match) {
            const day = `${match[1]}-${match[2]}-${match[3]}`;
            const parsed = /* @__PURE__ */ new Date(`${day}T00:00:00Z`);
            if (!Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== day || !Number.isFinite(Date.parse(value))) {
              error = "\u65E5\u671F\u6216\u65E5\u671F\u65F6\u95F4\u65E0\u6CD5\u89E3\u6790\uFF0C\u6216\u65E5\u5386\u65E5\u671F\u4E0D\u5B58\u5728";
            }
          } else {
            fields.push({ path: property.path, field: key, outcome: "\u975E\u5F53\u524D\u5B8C\u6574\u65E5\u671F\u68C0\u67E5\u683C\u5F0F\uFF0C\u9700\u7ED3\u5408\u7C7B\u578B\u786E\u8BA4", value });
            continue;
          }
        }
        const record = { path: property.path, field: key, value, error };
        fields.push(record);
        if (error) {
          issues.push(record);
        }
      }
    }
  }
  const groups = /* @__PURE__ */ new Map();
  for (const entity of ids) {
    if (!groups.has(entity.id)) {
      groups.set(entity.id, []);
    }
    groups.get(entity.id).push(entity);
  }
  for (const [id, entities] of groups) {
    if (new Set(entities.map((entity) => entity.name).filter(Boolean)).size > 1) {
      candidates.push({ id, paths: entities.map((entity) => entity.path), reason: "\u540C\u4E00\u6807\u8BC6\u5B58\u5728\u4E0D\u540C\u540D\u79F0\uFF1B\u53EF\u80FD\u4E3A\u522B\u540D\u6216\u51B2\u7A81\uFF0C\u4EA4\u7ED9\u6A21\u578B\u7ED3\u5408\u9875\u9762\u5224\u65AD" });
    }
  }
  const unresolved = references.filter((reference) => reference.id.startsWith(`${page.finalUrl.split("#")[0]}#`) && !ids.some((entity) => entity.id === reference.id));
  const available = inventory.nodes.length > 0;
  const evidence = {
    ruleVersion: "schema-homepage-1",
    profiles,
    fields,
    issues,
    ids,
    references,
    unresolved,
    candidates,
    skipped,
    inventoryLimited: inventory.truncated || inventory.skippedScripts.length > 0,
    homepage: { title: "/pages/0/parsed/title", text: "/pages/0/parsed/text", descriptions: "/pages/0/parsed/descriptions" },
    scope: "\u4EC5\u9996\u9875\u539F\u59CB HTML\uFF1B\u4E0D\u52A0\u8F7D\u4E0A\u4E0B\u6587\u6216\u5F15\u7528\u8D44\u6E90\uFF0C\u4E0D\u8BC1\u660E\u4F01\u4E1A\u4E8B\u5B9E\u771F\u5B9E\uFF0C\u4E5F\u4E0D\u8BC1\u660E\u641C\u7D22\u5C55\u793A\u8D44\u683C"
  };
  return [
    ["D05", "\u7ED3\u6784\u5316\u7C7B\u578B\u4E0E\u9996\u9875\u7528\u9014", available ? "advice" : "unverified"],
    ["D06", "\u9002\u7528\u89C4\u5219\u4E0B\u7684\u5FC5\u586B\u5B57\u6BB5\u89C2\u5BDF", profiles.length ? "advice" : "unverified"],
    ["D07", "\u7ED3\u6784\u5316\u63A8\u8350\u4FE1\u606F", profiles.length ? "advice" : "unverified"],
    ["D08", "\u7ED3\u6784\u5316\u5730\u5740\u4E0E\u65E5\u671F\u683C\u5F0F", issues.length ? "advice" : fields.length ? "advice" : "unverified"],
    ["D09", "\u7ED3\u6784\u5316\u4FE1\u606F\u4E0E\u9996\u9875\u4E00\u81F4\u6027", available ? "advice" : "unverified"],
    ["D10", "\u5B9E\u4F53\u6807\u8BC6\u4E0E\u672C\u9875\u5F15\u7528", ids.length || references.length ? "advice" : "unverified"],
    ["D11", "\u91CD\u590D\u5B9E\u4F53\u4E0E\u51B2\u7A81\u7EBF\u7D22", available ? "advice" : "unverified"],
    ["D14", "\u9002\u5408\u9996\u9875\u7684\u7ED3\u6784\u5316\u7C7B\u578B\u5EFA\u8BAE", "advice"],
    ["D15", "\u7ED3\u6784\u5316\u4FEE\u6539\u8349\u7A3F", "advice"]
  ].map(([id, title, status]) => ({
    id,
    title,
    status,
    pageUrl: page.finalUrl,
    evidence,
    recommendation: "\u4F9D\u636E\u5DF2\u53D6\u8BC1\u7684\u9996\u9875\u4E0E\u7ED3\u6784\u5316\u5B57\u6BB5\u5206\u6790\uFF0C\u533A\u5206\u660E\u786E\u9519\u8BEF\u3001\u6761\u4EF6\u5EFA\u8BAE\u53CA\u672A\u77E5\u8303\u56F4\uFF1B\u65E0\u9700\u8C03\u6574\u65F6\u53EF\u4EE5\u76F4\u63A5\u80AF\u5B9A\u3002"
  }));
}

// src/jsonld.mjs
var RULE_VERSION = "jsonld-shape-1";
function pointerPart(value) {
  return String(value).replace(/~/g, "~0").replace(/\//g, "~1");
}
function valueType(value) {
  if (value === null) {
    return "null";
  }
  return Array.isArray(value) ? "array" : typeof value;
}
function inspectJsonLd(scripts) {
  const nodes = [];
  const contexts = [];
  const issues = [];
  const skippedScripts = [];
  let truncated = false;
  let visited = 0;
  for (let index = 0; index < scripts.length; index += 1) {
    const script = scripts[index];
    if (!script.validJson) {
      skippedScripts.push(index);
      continue;
    }
    const rootPath = `/pages/0/parsed/jsonLd/${index}/data`;
    const stack = [{ value: script.data, path: rootPath, depth: 0, requireNode: true }];
    while (stack.length) {
      const current = stack.pop();
      const value = current.value;
      visited += 1;
      if (visited > 2e3 || current.depth > 64) {
        truncated = true;
        continue;
      }
      if (Array.isArray(value)) {
        for (let item = value.length - 1; item >= 0; item -= 1) {
          stack.push({ value: value[item], path: `${current.path}/${item}`, depth: current.depth + 1, requireNode: current.requireNode });
        }
        continue;
      }
      if (!value || typeof value !== "object") {
        if (current.requireNode) {
          issues.push({ path: current.path, code: "node-shape", message: "\u6587\u6863\u6839\u6216 @graph \u6210\u5458\u5E94\u4E3A\u5BF9\u8C61", actualType: valueType(value) });
        }
        continue;
      }
      const keys = Object.keys(value);
      const isValue = Object.hasOwn(value, "@value");
      if (!isValue) {
        nodes.push({
          path: current.path,
          id: value["@id"] ?? null,
          types: value["@type"] ?? null,
          properties: keys.slice(0, 100).map((name) => ({ name, valueType: valueType(value[name]), path: `${current.path}/${pointerPart(name)}` })),
          propertiesTruncated: keys.length > 100
        });
      }
      if (Object.hasOwn(value, "@context")) {
        contexts.push({ path: `${current.path}/@context`, value: value["@context"] });
      }
      if (Object.hasOwn(value, "@id") && typeof value["@id"] !== "string") {
        issues.push({ path: `${current.path}/@id`, code: "id-shape", message: "@id \u5E94\u4E3A\u5B57\u7B26\u4E32", actualType: valueType(value["@id"]) });
      }
      if (!isValue && Object.hasOwn(value, "@type")) {
        const types = Array.isArray(value["@type"]) ? value["@type"] : [value["@type"]];
        if (!types.every((type) => typeof type === "string")) {
          issues.push({ path: `${current.path}/@type`, code: "type-shape", message: "\u8282\u70B9 @type \u5E94\u4E3A\u5B57\u7B26\u4E32\u6216\u5B57\u7B26\u4E32\u6570\u7EC4", actualType: valueType(value["@type"]) });
        }
      }
      for (const key of keys.reverse()) {
        if (key === "@context" || key === "@value") {
          continue;
        }
        const child = value[key];
        if (child && typeof child === "object" || key === "@graph") {
          stack.push({ value: child, path: `${current.path}/${pointerPart(key)}`, depth: current.depth + 1, requireNode: key === "@graph" });
        }
      }
    }
  }
  return {
    ruleVersion: RULE_VERSION,
    source: "https://www.w3.org/TR/2020/REC-json-ld11-20200716/",
    nodes,
    contexts,
    issues,
    skippedScripts,
    truncated,
    scope: "\u4EC5\u68C0\u67E5\u539F\u59CB JSON \u7684\u8282\u70B9\u5F62\u72B6\u3001\u5B57\u9762 @type/@id/@graph\uFF1B\u4E0D\u5C55\u5F00\u4E0A\u4E0B\u6587\u3001\u4E0D\u9A8C\u8BC1\u8BCD\u6C47\u3001\u5FC5\u586B\u5C5E\u6027\u6216\u5BCC\u5A92\u4F53\u8D44\u683C"
  };
}
function jsonLdChecks(page) {
  const scripts = page.parsed.jsonLd;
  const evidence = inspectJsonLd(scripts);
  const available = scripts.some((script) => script.validJson);
  const limited = !available || evidence.truncated || evidence.skippedScripts.length > 0;
  return [
    {
      id: "D03",
      pageUrl: page.finalUrl,
      title: "JSON-LD \u7C7B\u578B\u58F0\u660E\u89C2\u5BDF",
      status: available ? "advice" : "unverified",
      evidence,
      recommendation: "\u7ED3\u5408\u5B9E\u9645\u7C7B\u578B\u3001\u4E0A\u4E0B\u6587\u4E0E\u9996\u9875\u7528\u9014\u5206\u6790\uFF1B\u7C7B\u578B\u540D\u79F0\u88AB\u63D0\u53D6\u4E0D\u4EE3\u8868\u8BCD\u6C47\u6709\u6548\u6216\u9002\u7528\u3002"
    },
    {
      id: "D04",
      pageUrl: page.finalUrl,
      title: "JSON-LD \u57FA\u7840\u8282\u70B9\u7ED3\u6784",
      status: evidence.issues.length ? "issue" : limited ? "unverified" : "pass",
      evidence,
      recommendation: evidence.issues.length ? "\u6839\u636E\u5177\u4F53\u5B57\u6BB5\u8DEF\u5F84\u4FEE\u6B63\u8282\u70B9\u7ED3\u6784\uFF0C\u518D\u91CD\u65B0\u68C0\u6D4B\u3002" : "\u672C\u6B21\u4EC5\u8986\u76D6\u5DF2\u5217\u51FA\u7684\u57FA\u7840\u5F62\u72B6\u89C4\u5219\uFF0C\u5B8C\u6574 JSON-LD \u8BED\u4E49\u4ECD\u9700\u8FDB\u4E00\u6B65\u9A8C\u8BC1\u3002"
    },
    ...schemaChecks(page, evidence)
  ];
}

// src/static-page.mjs
function attr(node, name) {
  return node.attrs?.find((item) => item.name === name)?.value ?? "";
}
function has(node, name) {
  return Boolean(node.attrs?.some((item) => item.name === name));
}
function text(node) {
  if (node.nodeName === "#text") {
    return node.value;
  }
  if (["script", "style", "template", "noscript", "input", "textarea", "select"].includes(node.tagName)) {
    return "";
  }
  return (node.childNodes ?? []).map(text).join(" ");
}
function compact(value) {
  return value.replace(/\s+/gu, " ").trim().slice(0, 500);
}
function staticPageFacts(nodes, url, base) {
  const ids = /* @__PURE__ */ new Map();
  for (const node of nodes) {
    const id = attr(node, "id");
    if (id && !ids.has(id)) {
      ids.set(id, node);
    }
  }
  function address(raw) {
    try {
      const result = new URL(raw, base);
      return raw && ["http:", "https:"].includes(result.protocol) ? result.href : null;
    } catch {
      return null;
    }
  }
  const metas = nodes.filter((node) => node.tagName === "meta");
  const viewport = metas.filter((node) => attr(node, "name").toLowerCase() === "viewport").map((node) => {
    const raw = attr(node, "content");
    const parts = raw.split(/[,;]/u).map((value) => {
      const index = value.indexOf("=");
      return { name: (index < 0 ? value : value.slice(0, index)).trim().toLowerCase(), value: index < 0 ? null : value.slice(index + 1).trim().toLowerCase() };
    }).filter((part) => part.name);
    return { raw, parts };
  });
  const html = nodes.find((node) => node.tagName === "html");
  const alternateNodes = nodes.filter((node) => node.tagName === "link" && attr(node, "rel").toLowerCase().split(/\s+/u).includes("alternate") && has(node, "hreflang"));
  const language = { lang: html ? attr(html, "lang") : "", declared: html ? has(html, "lang") : false, dir: html ? attr(html, "dir") : "", alternates: alternateNodes.slice(0, 100).map((node) => ({ language: attr(node, "hreflang"), raw: attr(node, "href"), url: address(attr(node, "href")) })), alternatesTruncated: alternateNodes.length > 100 };
  const sharing = metas.map((node) => ({ key: (attr(node, "property") || attr(node, "name")).toLowerCase(), content: attr(node, "content") })).filter((item) => /^(?:og:|twitter:)/u.test(item.key)).slice(0, 100).map((item) => ({ ...item, url: ["og:url", "og:image", "og:image:url", "og:image:secure_url", "twitter:image", "twitter:image:src"].includes(item.key) ? address(item.content) : void 0 }));
  const imageNodes = nodes.filter((node) => node.tagName === "img");
  const images = imageNodes.slice(0, 400).map((node, index) => {
    let parent = node.parentNode;
    let container = null;
    while (parent) {
      if (["a", "button"].includes(parent.tagName)) {
        container = { tag: parent.tagName, text: compact(text(parent)), ariaLabel: attr(parent, "aria-label") };
        break;
      }
      parent = parent.parentNode;
    }
    const picture = node.parentNode?.tagName === "picture" ? node.parentNode : null;
    return {
      index,
      src: attr(node, "src"),
      url: address(attr(node, "src")),
      srcset: attr(node, "srcset"),
      sizes: attr(node, "sizes"),
      altPresent: has(node, "alt"),
      alt: attr(node, "alt"),
      role: attr(node, "role"),
      ariaHidden: attr(node, "aria-hidden"),
      ariaLabel: attr(node, "aria-label"),
      title: attr(node, "title"),
      width: has(node, "width") ? attr(node, "width") : null,
      height: has(node, "height") ? attr(node, "height") : null,
      style: attr(node, "style").slice(0, 1e3),
      loading: attr(node, "loading"),
      decoding: attr(node, "decoding"),
      fetchPriority: attr(node, "fetchpriority"),
      pictureSources: picture ? (picture.childNodes ?? []).filter((child) => child.tagName === "source").slice(0, 20).map((child) => ({ srcset: attr(child, "srcset"), sizes: attr(child, "sizes"), media: attr(child, "media"), type: attr(child, "type") })) : [],
      container
    };
  });
  const isLabelable = (node) => ["button", "select", "textarea", "meter", "output", "progress"].includes(node.tagName) || node.tagName === "input" && attr(node, "type").toLowerCase() !== "hidden";
  const labels = /* @__PURE__ */ new Map();
  for (const label of nodes.filter((node) => node.tagName === "label")) {
    let owner;
    if (has(label, "for")) {
      const target = ids.get(attr(label, "for"));
      owner = target && isLabelable(target) ? target : null;
    } else {
      const stack = [...label.childNodes ?? []].reverse();
      while (stack.length) {
        const child = stack.pop();
        if (isLabelable(child)) {
          owner = child;
          break;
        }
        stack.push(...[...child.childNodes ?? []].reverse());
      }
    }
    if (owner) {
      if (!labels.has(owner)) {
        labels.set(owner, []);
      }
      labels.get(owner).push(compact(text(label)));
    }
  }
  const controlNodes = nodes.filter((node) => ["input", "button", "select", "textarea"].includes(node.tagName) && !(node.tagName === "input" && attr(node, "type").toLowerCase() === "hidden"));
  const controls = controlNodes.slice(0, 400).map((node, index) => {
    const labelledBy = attr(node, "aria-labelledby").trim().split(/\s+/u).filter(Boolean);
    return {
      index,
      tag: node.tagName,
      type: attr(node, "type").toLowerCase(),
      id: attr(node, "id"),
      name: attr(node, "name"),
      labels: labels.get(node) ?? [],
      ariaLabel: attr(node, "aria-label"),
      labelledBy: labelledBy.slice(0, 50).map((id) => ({ id, found: ids.has(id), text: ids.has(id) ? compact(text(ids.get(id))) : null })),
      labelledByTruncated: labelledBy.length > 50,
      text: node.tagName === "button" ? compact(text(node)) : "",
      imageAlternatives: node.tagName === "button" ? (node.childNodes ?? []).filter((child) => child.tagName === "img").map((child) => attr(child, "alt")) : [],
      alt: node.tagName === "input" && attr(node, "type").toLowerCase() === "image" ? attr(node, "alt") : null,
      title: attr(node, "title"),
      placeholder: attr(node, "placeholder"),
      required: has(node, "required"),
      disabled: has(node, "disabled"),
      nativeValueNameUninspected: node.tagName === "input" && ["button", "submit", "reset"].includes(attr(node, "type").toLowerCase())
    };
  });
  return {
    ruleVersion: "static-homepage-1",
    viewport,
    language,
    sharing,
    images,
    controls,
    homepage: url,
    counts: { images: imageNodes.length, controls: controlNodes.length },
    imagesTruncated: imageNodes.length > 400,
    controlsTruncated: controlNodes.length > 400,
    sharingTruncated: metas.filter((node) => /^(?:og:|twitter:)/u.test((attr(node, "property") || attr(node, "name")).toLowerCase())).length > 100,
    scope: "\u4EC5\u539F\u59CB HTML \u9759\u6001\u58F0\u660E\uFF1B\u4E0D\u52A0\u8F7D\u56FE\u7247\u3001CSS\u3001\u5B57\u4F53\u6216\u5185\u9875\uFF0C\u4E0D\u8BA1\u7B97\u5E03\u5C40\u548C\u5B8C\u6574\u53EF\u8BBF\u95EE\u540D\u79F0\uFF0C\u4E0D\u6267\u884C\u4EA4\u4E92\uFF0C\u4E0D\u91C7\u96C6\u63A7\u4EF6 value \u5C5E\u6027"
  };
}
function staticChecks(page) {
  const facts = page.parsed?.staticFacts;
  const ids = [
    ["U01", "\u79FB\u52A8\u7AEF\u9002\u914D\u58F0\u660E"],
    ["E17-LANG", "\u9996\u9875\u8BED\u8A00\u58F0\u660E"],
    ["U11", "\u56FE\u7247\u66FF\u4EE3\u6587\u672C"],
    ["U10", "\u8868\u5355\u6807\u7B7E\u4E0E\u63A7\u4EF6\u540D\u79F0\u7EBF\u7D22"]
  ];
  return ids.map(([id, title]) => {
    let evidence;
    if (!facts) {
      evidence = { error: page.error ?? "\u672A\u53D6\u5F97\u53EF\u89E3\u6790\u9996\u9875" };
    } else {
      const base = {
        ruleVersion: facts.ruleVersion,
        homepage: facts.homepage,
        scope: facts.scope
      };
      if (id === "U01") {
        evidence = { ...base, viewport: facts.viewport, counts: facts.counts };
      } else if (id === "E17-LANG") {
        evidence = { ...base, language: facts.language };
      } else if (id === "U11") {
        evidence = {
          ...base,
          imagesPath: "/pages/0/parsed/staticFacts/images",
          total: facts.counts?.images ?? null,
          sampled: facts.images?.length ?? 0,
          truncated: facts.imagesTruncated === true
        };
      } else {
        evidence = {
          ...base,
          controls: facts.controls,
          total: facts.counts?.controls ?? null,
          sampled: facts.controls?.length ?? 0,
          truncated: facts.controlsTruncated === true
        };
      }
    }
    return {
      id,
      title,
      pageUrl: page.finalUrl,
      status: facts ? "advice" : "unverified",
      evidence,
      recommendation: "\u7ED3\u5408\u5B9E\u9645\u58F0\u660E\u53CA\u9875\u9762\u7528\u9014\u5206\u6790\uFF1B\u7A7A alt\u3001\u7F3A\u5C11\u53EF\u9009\u6807\u7B7E\u6216\u9759\u6001\u5C3A\u5BF8\u4E0D\u81EA\u52A8\u5224\u9519\uFF0C\u5E03\u5C40\u3001\u8D44\u6E90\u4E0E\u4EA4\u4E92\u6548\u679C\u5C1A\u672A\u9A8C\u8BC1\u3002"
    };
  });
}

// src/content.mjs
function attr2(node, name) {
  return node.attrs?.find((item) => item.name === name)?.value ?? "";
}
function excerpt(root, limit) {
  const stack = [root];
  let content = "";
  let truncated = false;
  while (stack.length) {
    const node = stack.pop();
    if (["script", "style", "template", "noscript", "input", "textarea", "select"].includes(node.tagName)) {
      continue;
    }
    if (node.nodeName === "#text") {
      content += ` ${node.value}`;
      if (content.length > limit) {
        truncated = true;
        content = content.slice(0, limit);
        break;
      }
    } else {
      stack.push(...[...node.childNodes ?? []].reverse());
    }
  }
  return { text: content.replace(/\s+/gu, " ").trim(), truncated };
}
function contentEvidence(nodes, url, base) {
  const locator = (node) => ({ tag: node.tagName, id: attr2(node, "id") || null, sourceIndex: nodes.indexOf(node) });
  const roots = nodes.filter((node) => ["header", "nav", "main", "footer", "article"].includes(node.tagName) || ["banner", "navigation", "main", "contentinfo"].includes(attr2(node, "role")));
  if (!roots.length) {
    const body = nodes.find((node) => node.tagName === "body");
    if (body) {
      roots.push(body);
    }
  }
  let remaining = 3e4;
  const regions = roots.slice(0, 30).map((node) => {
    const extracted = excerpt(node, Math.min(8e3, Math.max(0, remaining)));
    remaining -= extracted.text.length;
    return { ...locator(node), role: attr2(node, "role"), ...extracted };
  });
  const paragraphNodes = nodes.filter((node) => /^(?:h[1-6]|p|li|dt|dd|figcaption)$/u.test(node.tagName));
  const paragraphs = paragraphNodes.slice(0, 160).map((node) => ({ ...locator(node), ...excerpt(node, 600) }));
  const linkNodes = nodes.filter((node) => node.tagName === "a");
  const links = linkNodes.slice(0, 200).map((node) => {
    const raw = attr2(node, "href");
    let target = null;
    let kind = "unsupported";
    try {
      const address = new URL(raw, base);
      if (raw && !address.username && !address.password) {
        if (["http:", "https:"].includes(address.protocol)) {
          kind = "web";
          target = address.href;
        } else if (["tel:", "mailto:"].includes(address.protocol)) {
          kind = address.protocol === "tel:" ? "phone" : "email";
          target = address.href;
        }
      }
    } catch {
    }
    return { ...locator(node), raw, target, kind, label: excerpt(node, 300).text, ariaLabel: attr2(node, "aria-label") };
  });
  const buttonNodes = nodes.filter((node) => node.tagName === "button" || attr2(node, "role") === "button");
  const buttons = buttonNodes.slice(0, 80).map((node) => ({ ...locator(node), label: excerpt(node, 300).text, ariaLabel: attr2(node, "aria-label"), type: attr2(node, "type") }));
  const sampledText = regions.map((region) => region.text).join(" ");
  const title = nodes.find((node) => node.tagName === "title");
  const clueText = `${title ? excerpt(title, 500).text : ""} ${sampledText}`.toLowerCase();
  return {
    ruleVersion: "homepage-content-1",
    homepage: url,
    regions,
    paragraphs,
    links,
    buttons,
    accessClues: {
      emptyRegionText: !sampledText.trim(),
      challengeTerms: ["captcha", "verify you are human", "checking your browser", "\u9A8C\u8BC1\u7801", "\u8BBF\u95EE\u9A8C\u8BC1"].filter((term) => clueText.includes(term)),
      note: "\u4EC5\u539F\u6587\u8BCD\u8BED\u7EBF\u7D22\uFF0C\u4E5F\u53EF\u80FD\u51FA\u73B0\u5728\u6B63\u5E38\u4E1A\u52A1\u8BF4\u660E\u4E2D\uFF1B\u662F\u5426\u53D7\u9650\u7531\u6A21\u578B\u7ED3\u5408\u5B8C\u6574\u9875\u9762\u5224\u65AD\uFF0C\u4E0D\u51ED\u5173\u952E\u8BCD\u76F4\u63A5\u8BA4\u5B9A"
    },
    limits: { regions: roots.length > 30 || remaining <= 0 || regions.some((region) => region.truncated), paragraphs: paragraphNodes.length > 160 || paragraphs.some((paragraph) => paragraph.truncated), links: linkNodes.length > 200, buttons: buttonNodes.length > 80 },
    scope: "DOM \u6807\u7B7E\u3001ID \u548C\u6E90\u987A\u5E8F\u662F\u53D6\u8BC1\u4F4D\u7F6E\uFF0C\u4E0D\u662F\u5C4F\u5E55\u5750\u6807\uFF1B\u9875\u5934\u9875\u811A\u3001\u6B63\u6587\u3001\u94FE\u63A5\u4E0E\u6309\u94AE\u4EC5\u4E3A\u9759\u6001\u58F0\u660E\uFF0C\u4E0D\u6267\u884C\u4EA4\u4E92\uFF0C\u4E0D\u4FDD\u5B58\u63A7\u4EF6 value \u5C5E\u6027"
  };
}
function llmsEvidence(response, kind = "index") {
  const readable = !response.error && response.status === 200 && Boolean(response.text.trim()) && !/html/iu.test(String(response.headers?.["content-type"] ?? "")) && !/^\s*(?:<!doctype\s+html|<html)/iu.test(response.text);
  const value = readable ? response.text.slice(0, 3e4) : "";
  const lines = value.split(/\r?\n/u);
  const headings = [];
  const links = [];
  for (let index = 0; index < lines.length; index += 1) {
    const heading = /^(#{1,6})\s+(.+)$/u.exec(lines[index]);
    if (heading && headings.length < 60) {
      headings.push({ line: index + 1, level: heading[1].length, text: heading[2] });
    }
    for (const match of lines[index].matchAll(/\[([^\]]*)\]\(([^\s)]+)\)([^\n]*)/gu)) {
      if (links.length >= 200) {
        break;
      }
      let url = null;
      try {
        const address = new URL(match[2], response.finalUrl);
        if (["http:", "https:"].includes(address.protocol) && !address.username && !address.password) {
          url = address.href;
        }
      } catch {
      }
      links.push({ line: index + 1, label: match[1], raw: match[2], url, description: match[3].trim().slice(0, 500) });
    }
  }
  return { ruleVersion: "llms-content-1", kind, status: response.status, error: response.error ?? null, readable, textLength: response.text.length, inspectedLength: value.length, textTruncated: readable && response.text.length > 3e4, headings, links, excerpt: value.slice(0, 6e3), truncated: response.text.length > 3e4 || links.length >= 200 || headings.length >= 60, scope: "\u4EC5\u5F53\u524D\u6587\u4EF6\u5DF2\u4FDD\u5B58\u7684\u6587\u672C\u4E0E\u9996\u9875\u5BF9\u7167\uFF1B\u6B63\u6587\u6700\u591A\u4FDD\u5B58 30000 \u5B57\u7B26\uFF0C\u8D85\u9650\u4EC5\u5206\u6790\u7247\u6BB5\uFF1B\u4E0D\u8BF7\u6C42\u94FE\u63A5\uFF0C\u4E0D\u8BC1\u660E\u5185\u9875\u8986\u76D6\u3001\u5185\u5BB9\u771F\u5B9E\u6027\u6216 AI \u91C7\u7528" };
}
function contentChecks(page, llms, llmsFull) {
  const available = Boolean(page.parsed?.contentEvidence);
  const homepage = "/pages/0/parsed/contentEvidence";
  return [
    ["C-DECISION", "\u5BA2\u6237\u51B3\u7B56\u4FE1\u606F\u4E0E\u4FE1\u4EFB\u8868\u8FBE", available],
    ["B-ACTION", "\u54A8\u8BE2\u4E0E\u4E0B\u4E00\u6B65\u64CD\u4F5C\u8DEF\u5F84", available],
    ["G-READINESS", "AI \u5185\u5BB9\u7406\u89E3\u4E0E\u5F15\u7528\u51C6\u5907", available],
    ["T-CONTENT", "AI \u5185\u5BB9\u5BFC\u822A\u8D28\u91CF\u4E0E\u5EFA\u8BAE", available || llms.readable || Boolean(llmsFull?.readable)]
  ].map(([id, title, ready]) => ({ id, title, pageUrl: page.finalUrl, status: ready ? "advice" : "unverified", evidence: { homepage, ...id === "T-CONTENT" ? { llms, ...llmsFull ? { llmsFull } : {} } : {}, scope: "\u7EC4\u5408\u8BC4\u4EF7\u5165\u53E3\uFF0C\u7A0B\u5E8F\u4E0D\u66FF\u6A21\u578B\u5224\u65AD\u5185\u5BB9\u8D28\u91CF\uFF1B\u5148\u8BC6\u522B\u9875\u9762\u7528\u9014\uFF0C\u5217\u8868\u4E0D\u6309\u6587\u7AE0\u6DF1\u5EA6\u8BC4\u4EF7\uFF1B\u590D\u7528\u5DF2\u6709 C01/C02/B01/G05\uFF0C\u907F\u514D\u540C\u56E0\u91CD\u590D\u5EFA\u8BAE" }, recommendation: "\u7ED3\u5408\u5F53\u524D\u9875\u9762\u7528\u9014\u3001\u9996\u9875\u539F\u6587\u548C\u5DF2\u53D6\u8BC1\u8D44\u6599\u5224\u65AD\uFF1B\u73B0\u72B6\u5408\u7406\u53EF\u76F4\u63A5\u80AF\u5B9A\uFF0C\u4E0D\u63A8\u65AD\u672A\u8BFB\u53D6\u5185\u9875\u8D28\u91CF\uFF0C\u4E0D\u628A\u7F3A\u5C11\u8BC1\u660E\u5199\u6210\u4E8B\u5B9E\u9519\u8BEF\u3002" }));
}

// src/experience.mjs
function attr3(node, name) {
  return node.attrs?.find((item) => item.name === name)?.value ?? "";
}
function has2(node, name) {
  return Boolean(node.attrs?.some((item) => item.name === name));
}
function sourceText(node) {
  return (node.childNodes ?? []).map((child) => child.value ?? "").join("");
}
function experienceFacts(nodes, html, base) {
  function address(raw) {
    try {
      const url = new URL(raw, base);
      return raw && ["http:", "https:"].includes(url.protocol) && !url.username && !url.password ? url.href : null;
    } catch {
      return null;
    }
  }
  const scriptNodes = nodes.filter((node) => node.tagName === "script");
  const stylesheetNodes = nodes.filter((node) => node.tagName === "link" && attr3(node, "rel").toLowerCase().split(/\s+/u).includes("stylesheet"));
  const styleNodes = nodes.filter((node) => node.tagName === "style");
  const scripts = scriptNodes.slice(0, 200).map((node, index) => {
    const type = attr3(node, "type").toLowerCase().split(";")[0].trim();
    const classic = ["", "text/javascript", "application/javascript", "text/ecmascript", "application/ecmascript"].includes(type);
    const src = attr3(node, "src");
    let parent = node.parentNode;
    let inHead = false;
    while (parent) {
      if (parent.tagName === "head") {
        inHead = true;
        break;
      }
      parent = parent.parentNode;
    }
    return {
      index,
      src,
      url: address(src),
      type,
      async: has2(node, "async"),
      defer: has2(node, "defer"),
      noModule: has2(node, "nomodule"),
      inHead,
      inlineUtf8Bytes: src ? 0 : Buffer.byteLength(sourceText(node), "utf8"),
      parserBlockingCandidate: classic && !has2(node, "nomodule") && (!src || !has2(node, "async") && !has2(node, "defer"))
    };
  });
  const stylesheets = stylesheetNodes.slice(0, 200).map((node, index) => ({ index, href: attr3(node, "href"), url: address(attr3(node, "href")), media: attr3(node, "media"), disabled: has2(node, "disabled") }));
  const inlineLayoutNodes = nodes.filter((node) => /(?:^|;)\s*(?:font-size|width|min-width|max-width|aspect-ratio)\s*:/iu.test(attr3(node, "style")));
  const inlineLayout = inlineLayoutNodes.slice(0, 100).map((node) => ({ tag: node.tagName, id: attr3(node, "id"), style: attr3(node, "style").slice(0, 1e3) }));
  return {
    ruleVersion: "experience-static-1",
    documentUtf8Bytes: Buffer.byteLength(html, "utf8"),
    scripts,
    stylesheets,
    inlineLayout,
    counts: { scriptDeclarations: scriptNodes.length, stylesheetDeclarations: stylesheetNodes.length },
    inlineStyleElementUtf8Bytes: styleNodes.reduce((sum, node) => sum + Buffer.byteLength(sourceText(node), "utf8"), 0),
    inlineStyleAttributeUtf8Bytes: nodes.reduce((sum, node) => sum + Buffer.byteLength(attr3(node, "style"), "utf8"), 0),
    mediaQueryHint: styleNodes.some((node) => /@media\b/iu.test(sourceText(node))),
    truncated: { scripts: scriptNodes.length > 200, stylesheets: stylesheetNodes.length > 200, inlineLayout: inlineLayoutNodes.length > 100 },
    scope: "\u4EC5\u76F4\u63A5 HTML \u5F15\u7528\u548C\u58F0\u660E\uFF1BUTF-8 \u91CD\u7F16\u7801\u5B57\u8282\u4E0D\u662F\u538B\u7F29\u4F20\u8F93\u4F53\u79EF\u3002\u811A\u672C\u4E3A\u89E3\u6790\u963B\u585E\u5019\u9009\uFF0C\u4E0D\u8BC1\u660E\u5B9E\u9645\u6E32\u67D3\u963B\u585E\uFF1B\u4E0D\u8BFB\u53D6\u5916\u90E8 CSS\u3001JS \u6216\u8D44\u6E90\uFF0C\u4E0D\u8BA1\u7B97\u6837\u5F0F\u6216\u52A0\u8F7D\u65F6\u5E8F\u3002"
  };
}
function experienceChecks(page) {
  const facts = page.parsed?.experienceFacts;
  const images = page.parsed?.staticFacts;
  return [
    {
      id: "P-IMAGES",
      title: "\u56FE\u7247\u4F7F\u7528\u4E0E\u4F18\u5316\u5EFA\u8BAE",
      pageUrl: page.finalUrl,
      status: images ? "advice" : "unverified",
      evidence: { ruleVersion: "experience-static-1", images: images?.images ?? [], total: images?.counts?.images ?? null, truncated: images?.imagesTruncated ?? false, scope: "\u4EC5\u91C7\u6837\u58F0\u660E\u3001\u66FF\u4EE3\u6587\u672C\u3001picture/srcset\uFF1B\u4E0D\u80FD\u4ECE\u6269\u5C55\u540D\u8BA4\u5B9A\u5B9E\u9645\u7F16\u7801\u6216\u4F53\u79EF\uFF0C\u4E0D\u80FD\u4ECE\u7F3A\u5C3A\u5BF8\u6216 lazy \u8BA4\u5B9A\u7F3A\u9677\uFF0C\u4E0D\u786E\u5B9A\u9996\u5C4F/LCP \u4F4D\u7F6E\u3002" },
      recommendation: "\u7ED3\u5408\u56FE\u7247\u7528\u9014\u5F62\u6210\u4E00\u9879\u7EFC\u5408\u5EFA\u8BAE\uFF1B\u6709\u8BC1\u636E\u624D\u5EFA\u8BAE\uFF0C\u5408\u7406\u73B0\u72B6\u4E0D\u5F3A\u884C\u4FEE\u6539\uFF0C\u4E0D\u4E00\u5F8B\u8981\u6C42\u6539\u683C\u5F0F\u3001\u61D2\u52A0\u8F7D\u6216\u6DFB\u52A0\u5BBD\u9AD8\u3002"
    },
    {
      id: "P-PERFORMANCE",
      title: "\u52A0\u8F7D\u6027\u80FD\u57FA\u7840\u89C2\u5BDF",
      pageUrl: page.finalUrl,
      status: "unverified",
      evidence: {
        ruleVersion: "experience-static-1",
        declarations: facts ?? null,
        transferBytes: page.bytes ?? null,
        responseHeaderWaitMs: page.headerMs ?? null,
        singleRequestElapsedMs: page.elapsedMs ?? null,
        scope: "\u4E00\u6B21\u5F53\u524D\u7F51\u7EDC\u73AF\u5883\u7684\u6587\u6863\u8BF7\u6C42\u53C2\u8003\uFF0C\u4E0D\u662F\u7528\u6237\u5B8C\u6574\u52A0\u8F7D\u901F\u5EA6\u3001\u5B8C\u6574 TTFB \u6216 Core Web Vitals\uFF1B\u4E0D\u5305\u542B\u56FE\u7247/CSS/JS \u8BF7\u6C42\u548C\u6267\u884C\u3002"
      },
      recommendation: "\u53EA\u89E3\u91CA\u786E\u6709\u8BC1\u636E\u7684\u6587\u6863\u548C\u8D44\u6E90\u5F15\u7528\u7EBF\u7D22\uFF0C\u4E0D\u56E0 HTML \u5927\u5C0F\u6216\u811A\u672C\u6570\u91CF\u76F4\u63A5\u5224\u52A0\u8F7D\u6162\uFF1B\u672A\u6D4B\u5B9E\u9645\u6027\u80FD\u65F6\u8BF4\u660E\u8303\u56F4\uFF0C\u4E0D\u51D1\u4F18\u5316\u95EE\u9898\u3002"
    }
  ];
}

// src/page.mjs
function textContent(node) {
  if (node.nodeName === "#text") return node.value;
  if (["script", "style", "template", "noscript"].includes(node.tagName)) return "";
  return (node.childNodes ?? []).map(textContent).join(" ");
}
function compact2(value) {
  return value.replace(/\s+/g, " ").trim();
}
function parsePage(html, url) {
  const document = parse(html);
  const nodes = [];
  function walk(node) {
    if (node.tagName) nodes.push(node);
    for (const child of node.childNodes ?? []) walk(child);
  }
  walk(document);
  const attr4 = (node, name) => node.attrs?.find((item) => item.name === name)?.value ?? "";
  const find = (tag) => nodes.filter((node) => node.tagName === tag);
  let base = url;
  const declaredBase = find("base")[0];
  if (declaredBase) {
    try {
      base = normalizeUrl(attr4(declaredBase, "href"), url);
    } catch {
    }
  }
  function address(value) {
    if (!value) return null;
    try {
      return normalizeUrl(value, base);
    } catch {
      return null;
    }
  }
  const metas = find("meta");
  const meta = (name) => metas.filter((node) => attr4(node, "name").toLowerCase() === name).map((node) => attr4(node, "content"));
  const canonicals = find("link").filter((node) => attr4(node, "rel").toLowerCase().split(/\s+/).includes("canonical")).map((node) => ({ raw: attr4(node, "href"), url: address(attr4(node, "href")) }));
  const links = [];
  const seen = /* @__PURE__ */ new Set();
  for (const node of find("a")) {
    const href = address(attr4(node, "href"));
    if (!href || seen.has(href)) continue;
    seen.add(href);
    links.push({ url: href, text: compact2(textContent(node)).slice(0, 160) });
  }
  const jsonLd = find("script").filter((node) => attr4(node, "type").toLowerCase().split(";")[0].trim() === "application/ld+json").map((node, index) => {
    const source = (node.childNodes ?? []).map((child) => child.value ?? "").join("");
    try {
      let collect = function(value) {
        if (!value || typeof value !== "object") return;
        if (value["@type"]) types.push(...[value["@type"]].flat().map(String));
        for (const child of Object.values(value)) {
          if (Array.isArray(child)) child.forEach(collect);
          else collect(child);
        }
      };
      const data = JSON.parse(source);
      const types = [];
      collect(data);
      return { index, validJson: true, types: [...new Set(types)], data, error: null };
    } catch (error) {
      return { index, validJson: false, types: [], source: source.slice(0, 4e3), error: error.message };
    }
  });
  const resourceNodes = nodes.filter((node) => ["img", "script", "iframe", "link"].includes(node.tagName));
  const insecureResources = [];
  for (const node of resourceNodes) {
    if (node.tagName === "link" && !attr4(node, "rel").toLowerCase().split(/\s+/).includes("stylesheet")) continue;
    const target2 = address(attr4(node, node.tagName === "link" ? "href" : "src"));
    if (target2?.startsWith("http:")) insecureResources.push({ tag: node.tagName, url: target2 });
  }
  const contentRoot = find("main")[0] ?? find("article")[0] ?? find("body")[0] ?? document;
  const body = compact2(textContent(contentRoot));
  const formNodes = find("form");
  const formsById = /* @__PURE__ */ new Map();
  for (const form of formNodes) {
    const id = attr4(form, "id");
    if (id && !formsById.has(id)) {
      formsById.set(id, form);
    }
  }
  const hasAttr = (node, name) => Boolean(node.attrs?.some((item) => item.name === name));
  function target(raw) {
    try {
      const resolved = new URL(raw || url, raw ? base : url);
      return { raw, url: resolved.href, protocol: resolved.protocol, network: ["http:", "https:"].includes(resolved.protocol) };
    } catch {
      return { raw, url: null, protocol: null, network: null };
    }
  }
  function formOwner(node) {
    if (hasAttr(node, "form")) {
      const id = attr4(node, "form");
      return id ? formsById.get(id) : null;
    }
    let parent = node.parentNode;
    while (parent) {
      if (parent.tagName === "form") {
        return parent;
      }
      parent = parent.parentNode;
    }
    return null;
  }
  const controls = nodes.filter((node) => ["input", "button", "select", "textarea"].includes(node.tagName));
  const controlsByForm = /* @__PURE__ */ new Map();
  for (const node of controls) {
    const owner = formOwner(node);
    if (owner) {
      if (!controlsByForm.has(owner)) {
        controlsByForm.set(owner, []);
      }
      controlsByForm.get(owner).push(node);
    }
  }
  const securityForms = formNodes.slice(0, 100).map((form, index) => {
    const owned = controlsByForm.get(form) ?? [];
    const fields = owned.slice(0, 200).map((node) => ({
      tag: node.tagName,
      type: attr4(node, "type").toLowerCase() || (node.tagName === "button" ? "submit" : "text"),
      name: attr4(node, "name"),
      disabled: hasAttr(node, "disabled")
    }));
    const method = attr4(form, "method").toLowerCase();
    return {
      index,
      id: attr4(form, "id"),
      target: target(attr4(form, "action")),
      method: ["get", "post", "dialog"].includes(method) ? method : "get",
      rawMethod: method,
      fields,
      fieldsTruncated: owned.length > 200,
      passwordDeclared: fields.some((field) => field.type === "password"),
      submitOverrides: owned.filter((node) => node.tagName === "button" && !["button", "reset"].includes(attr4(node, "type").toLowerCase()) || node.tagName === "input" && ["submit", "image"].includes(attr4(node, "type").toLowerCase())).filter((node) => hasAttr(node, "formaction") || hasAttr(node, "formmethod")).slice(0, 200).map((node) => ({ type: attr4(node, "type") || "submit", disabled: hasAttr(node, "disabled"), target: hasAttr(node, "formaction") ? target(attr4(node, "formaction")) : null, method: hasAttr(node, "formmethod") ? attr4(node, "formmethod").toLowerCase() : null }))
    };
  });
  return {
    title: compact2(textContent(find("title")[0] ?? {})),
    descriptions: meta("description"),
    keywords: meta("keywords"),
    robots: meta("robots"),
    crawlerRobots: metas.filter((node) => ["googlebot", "googlebot-news"].includes(attr4(node, "name").toLowerCase())).map((node) => ({ name: attr4(node, "name").toLowerCase(), content: attr4(node, "content") })),
    headings: nodes.filter((node) => /^h[1-6]$/.test(node.tagName)).map((node) => ({ level: Number(node.tagName[1]), text: compact2(textContent(node)).slice(0, 500) })),
    canonicals,
    links: links.slice(0, 200),
    linksTruncated: links.length > 200,
    jsonLd,
    insecureResources,
    forms: find("form").map((node) => ({
      action: address(attr4(node, "action")) ?? url,
      method: attr4(node, "method") || "get"
    })),
    securityForms,
    securityFormsTruncated: formNodes.length > 100,
    staticFacts: staticPageFacts(nodes, url, base),
    contentEvidence: contentEvidence(nodes, url, base),
    experienceFacts: experienceFacts(nodes, html, base),
    text: body.slice(0, 3e4),
    textTruncated: body.length > 3e4
  };
}
function pageChecks(page) {
  const checks = [];
  const add = (id, status, title, evidence, recommendation = "") => {
    checks.push({ id, pageUrl: page.finalUrl, status, title, evidence, recommendation });
  };
  if (page.error) {
    add("A02", "unverified", "\u9875\u9762\u8BBF\u95EE\u672A\u5B8C\u6210", page.error, "\u786E\u8BA4\u7F51\u5740\u4E0E\u7F51\u7EDC\u72B6\u6001\u540E\u91CD\u65B0\u68C0\u6D4B\u3002");
    return checks;
  }
  add("A02", page.status >= 200 && page.status < 300 ? "pass" : "issue", "\u9875\u9762\u54CD\u5E94\u72B6\u6001", {
    status: page.status,
    redirects: page.redirects,
    elapsedMs: page.elapsedMs
  }, page.status >= 400 ? "\u68C0\u67E5\u8BE5\u5730\u5740\u5BF9\u5E94\u7684\u9875\u9762\u53CA\u8BBF\u95EE\u9650\u5236\u3002" : "");
  const secure = new URL(page.finalUrl).protocol === "https:";
  add(
    "A05",
    secure ? "pass" : "issue",
    "HTTPS \u8FDE\u63A5",
    page.tls ?? "\u5F53\u524D\u843D\u5730\u9875\u4F7F\u7528 HTTP",
    secure ? "" : "\u4E3A\u7F51\u7AD9\u914D\u7F6E\u6709\u6548 HTTPS\uFF0C\u5E76\u68C0\u67E5 HTTP \u5230 HTTPS \u7684\u8DF3\u8F6C\u3002"
  );
  if (page.tls?.validTo) {
    const remainingDays = Math.floor((Date.parse(page.tls.validTo) - Date.now()) / 864e5);
    add("A06", remainingDays <= 30 ? "advice" : "pass", "\u8BC1\u4E66\u6709\u6548\u671F", {
      validTo: page.tls.validTo,
      remainingDays
    }, remainingDays <= 30 ? "\u8BC1\u4E66\u8DDD\u79BB\u5230\u671F\u4E0D\u8DB3\u6216\u7B49\u4E8E 30 \u5929\uFF0C\u8BF7\u68C0\u67E5\u7EED\u671F\u914D\u7F6E\u3002" : "");
  }
  for (const [id, header, title] of [
    ["A11", "strict-transport-security", "HSTS \u914D\u7F6E\u89C2\u5BDF"],
    ["A12", "content-security-policy", "CSP \u914D\u7F6E\u89C2\u5BDF"],
    ["A14-MIME", "x-content-type-options", "MIME \u9632\u55C5\u63A2\u914D\u7F6E\u89C2\u5BDF"],
    ["A14-REF", "referrer-policy", "\u6765\u6E90\u4FE1\u606F\u7B56\u7565\u89C2\u5BDF"]
  ]) {
    add(
      id,
      "advice",
      title,
      page.headers[header] ?? "\u672C\u6B21\u54CD\u5E94\u672A\u58F0\u660E",
      "\u7ED3\u5408\u7AD9\u70B9\u7528\u9014\u8BC4\u4F30\u914D\u7F6E\u3002\u8BE5\u9879\u4EC5\u8BB0\u5F55\u54CD\u5E94\u503C\uFF0C\u7B56\u7565\u6709\u6548\u6027\u5C1A\u672A\u9A8C\u8BC1\u3002"
    );
  }
  if (!page.parsed) {
    add("PAGE", "unverified", "\u4E1A\u52A1\u9875\u9762\u89E3\u6790", "\u672A\u53D6\u5F97\u6210\u529F\u7684 HTML \u9875\u9762", "\u786E\u8BA4\u9875\u9762\u7C7B\u578B\u4E0E\u8BBF\u95EE\u72B6\u6001\u3002");
    return checks;
  }
  const data = page.parsed;
  add(
    "E10",
    data.title ? "pass" : "advice",
    "\u9875\u9762\u6807\u9898\u5B58\u5728\u6027",
    data.title || "\u672A\u627E\u5230\u6709\u6548\u6807\u9898",
    data.title ? "" : "\u8865\u5145\u80FD\u8BF4\u660E\u5F53\u524D\u9875\u9762\u4E1A\u52A1\u4E3B\u9898\u7684\u6807\u9898\u3002"
  );
  const descriptions = data.descriptions.filter((value) => value.trim());
  add(
    "E11",
    descriptions.length === 1 ? "pass" : "advice",
    "\u9875\u9762\u63CF\u8FF0\u5B58\u5728\u6027",
    descriptions,
    descriptions.length === 1 ? "" : "\u4E3A\u5F53\u524D\u9875\u9762\u63D0\u4F9B\u4E00\u4EFD\u6709\u6548\u3001\u6E05\u6670\u7684\u63CF\u8FF0\u3002"
  );
  const keywordTags = data.keywords ?? [];
  const keywordItems = keywordTags.flatMap((value) => value.split(/[,，;；、\n]+/u)).map((value) => compact2(value.normalize("NFKC"))).filter(Boolean);
  const keywordCounts = /* @__PURE__ */ new Map();
  for (const item of keywordItems) {
    const key = item.toLowerCase();
    keywordCounts.set(key, (keywordCounts.get(key) ?? 0) + 1);
  }
  const uniqueKeywords = [...new Map(keywordItems.map((item) => [item.toLowerCase(), item])).values()];
  const duplicates = [...keywordCounts].filter(([, count]) => count > 1).map(([keyword, count]) => ({ keyword, count }));
  const excessive = keywordItems.length > 20 || duplicates.some((item) => item.count >= 3);
  add(
    "E21",
    !keywordItems.length || duplicates.length || keywordTags.length > 1 || excessive ? "advice" : "pass",
    "\u5173\u952E\u8BCD\u6807\u7B7E\u57FA\u7840\u68C0\u67E5",
    {
      tagCount: keywordTags.length,
      keywords: uniqueKeywords.slice(0, 50),
      totalCount: keywordItems.length,
      duplicates: duplicates.slice(0, 50),
      excessive,
      truncated: uniqueKeywords.length > 50
    },
    "\u5173\u952E\u8BCD\u6807\u7B7E\u7F3A\u5931\u4E0D\u76F4\u63A5\u6263\u5206\u3002\u91CD\u590D\u4E09\u6B21\u6216\u6761\u76EE\u8D85\u8FC7\u4E8C\u5341\u9879\u4EC5\u4F5C\u672C\u4EA7\u54C1\u7684\u8FC7\u5EA6\u914D\u7F6E\u63D0\u793A\uFF0C\u8BF7\u7ED3\u5408\u4E3B\u8425\u4E1A\u52A1\u7CBE\u7B80\u3002"
  );
  const locations = {
    title: data.title,
    description: descriptions.join(" "),
    heading: data.headings.filter((item) => item.level <= 2).map((item) => item.text).join(" "),
    body: data.text
  };
  const usage = uniqueKeywords.slice(0, 50).map((keyword) => ({
    keyword,
    foundIn: Object.entries(locations).filter(([, text3]) => String(text3 ?? "").normalize("NFKC").toLowerCase().includes(keyword.toLowerCase())).map(([name]) => name)
  }));
  add("E22", "advice", "\u9996\u9875\u5173\u952E\u8BCD\u8868\u8FBE\u89C2\u5BDF", {
    usage,
    title: data.title,
    mainHeadings: data.headings.filter((item) => item.level === 1).map((item) => item.text),
    bodyTruncated: data.textTruncated,
    method: "\u4EC5\u68C0\u67E5\u5DF2\u58F0\u660E\u5173\u952E\u8BCD\u7684\u6587\u672C\u51FA\u73B0\u4F4D\u7F6E\uFF0C\u4E0D\u5224\u65AD\u641C\u7D22\u91CF\u3001\u6392\u540D\u6216\u8BED\u4E49\u76F8\u5173\u6027"
  }, "\u7ED3\u5408\u9996\u9875\u6807\u9898\u3001\u4E3B\u6807\u9898\u548C\u5B9E\u9645\u4E1A\u52A1\u786E\u8BA4\u6838\u5FC3\u8BCD\u3002\u5173\u952E\u8BCD\u65E0\u9700\u51FA\u73B0\u5728\u6BCF\u4E2A\u4F4D\u7F6E\uFF0C\u540C\u4E49\u8BCD\u3001\u54C1\u724C\u8BCD\u548C\u672A\u51FA\u73B0\u7684\u8BCD\u9700\u7ED3\u5408\u5185\u5BB9\u4EBA\u5DE5\u6216 AI \u786E\u8BA4\u3002");
  add(
    "E13",
    data.headings.some((item) => item.level === 1) ? "pass" : "advice",
    "\u9875\u9762\u4E3B\u6807\u9898\u89C2\u5BDF",
    data.headings,
    "\u7ED3\u5408\u9875\u9762\u7528\u9014\u786E\u8BA4\u4E3B\u6807\u9898\u53CA\u5C42\u7EA7\u80FD\u5426\u6E05\u695A\u8868\u8FBE\u4E3B\u9898\uFF1B\u4E0D\u673A\u68B0\u8981\u6C42\u552F\u4E00 H1 \u6216\u7EDD\u4E0D\u8DF3\u7EA7\uFF0C\u6807\u7B7E\u6570\u91CF\u4E0D\u8BC1\u660E\u89C6\u89C9\u5C42\u7EA7\u3002"
  );
  const targets = new Set(data.canonicals.map((item) => item.url));
  let canonicalStatus = "advice";
  if (data.canonicals.length && !targets.has(null) && targets.size === 1) canonicalStatus = "pass";
  if (targets.has(null) || targets.size > 1) canonicalStatus = "issue";
  add(
    "E08",
    canonicalStatus,
    "HTML Canonical \u58F0\u660E",
    data.canonicals,
    "\u786E\u8BA4\u89C4\u8303\u5730\u5740\u4E0E\u5F53\u524D\u9875\u9762\u7528\u9014\u4E00\u81F4\u3002\u672C\u6B21\u4EC5\u6821\u9A8C HTML \u58F0\u660E\u683C\u5F0F\u548C\u51B2\u7A81\u3002"
  );
  const directives = [...data.robots, String(page.headers["x-robots-tag"] ?? "")].filter(Boolean);
  add(
    "E04",
    directives.some((value) => /\bnoindex\b/i.test(value)) ? "advice" : "pass",
    "\u901A\u7528\u7D22\u5F15\u9650\u5236\u89C2\u5BDF",
    directives,
    "\u7ED3\u5408\u516C\u5F00\u5C55\u793A\u610F\u56FE\u5224\u65AD\u58F0\u660E\uFF1B\u672A\u53D1\u73B0 noindex \u4E0D\u4EE3\u8868\u53EF\u6B63\u5E38\u7D22\u5F15\u6216\u5DF2\u6536\u5F55\uFF0Cnofollow \u4E0E\u7981\u6B62\u7D22\u5F15\u5206\u522B\u89E3\u91CA\u3002"
  );
  const invalid = data.jsonLd.filter((item) => !item.validJson);
  let jsonStatus = "pass";
  if (!data.jsonLd.length) jsonStatus = "advice";
  if (invalid.length) jsonStatus = "issue";
  add("D01-D02", jsonStatus, "JSON-LD \u5B58\u5728\u4E0E JSON \u8BED\u6CD5", {
    count: data.jsonLd.length,
    types: data.jsonLd.flatMap((item) => item.types),
    errors: invalid.map((item) => ({ index: item.index, error: item.error }))
  }, data.jsonLd.length ? "JSON \u8BED\u6CD5\u4E4B\u5916\u7684 Schema \u7C7B\u578B\u53CA\u5C5E\u6027\u5B8C\u6574\u6027\u5F85\u8FDB\u4E00\u6B65\u6821\u9A8C\u3002" : "\u6839\u636E\u4F01\u4E1A\u3001\u4EA7\u54C1\u6216\u6587\u7AE0\u7B49\u5B9E\u9645\u9875\u9762\u7528\u9014\uFF0C\u8BC4\u4F30\u6DFB\u52A0\u9002\u7528\u7684\u7ED3\u6784\u5316\u6570\u636E\u3002");
  if (secure) add(
    "A09",
    data.insecureResources.length ? "advice" : "pass",
    "\u539F\u59CB HTML \u6DF7\u5408\u8D44\u6E90\u58F0\u660E",
    data.insecureResources,
    "\u4EC5\u68C0\u67E5\u539F\u59CB HTML \u4E2D\u5DF2\u8BC6\u522B\u7684 HTTP \u8D44\u6E90\u58F0\u660E\uFF0C\u4E0D\u8986\u76D6\u52A8\u6001\u8BF7\u6C42\uFF1B\u6D4F\u89C8\u5668\u5B9E\u9645\u52A0\u8F7D\u6216\u62E6\u622A\u5C1A\u672A\u9A8C\u8BC1\uFF0C\u4E0D\u636E\u6B64\u8BA4\u8BC1\u9875\u9762\u5B89\u5168\u3002"
  );
  checks.push(...jsonLdChecks(page));
  return checks;
}

// src/robots.mjs
function octets(value) {
  return value.replace(/[^\x00-\x7F]/gu, (character) => encodeURIComponent(character)).replace(/%([0-9a-f]{2})/giu, (match, hex) => {
    const character = String.fromCharCode(parseInt(hex, 16));
    return /[a-z0-9._~-]/iu.test(character) ? character : match.toUpperCase();
  });
}
function parseRobots(text3) {
  const groups = [];
  const warnings = [];
  const sitemaps = [];
  let group = null;
  let hasRules = false;
  const lines = text3.replace(/^\uFEFF/u, "").split(/\r?\n/u);
  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index].split("#")[0].trim();
    if (!line) {
      continue;
    }
    const match = /^([^:]+):\s*(.*)$/u.exec(line);
    if (!match) {
      warnings.push({ line: index + 1, reason: "\u672A\u8BC6\u522B\u7684\u8BB0\u5F55\u683C\u5F0F" });
      continue;
    }
    const name = match[1].trim().toLowerCase();
    const value = match[2].trim();
    if (name === "sitemap") {
      sitemaps.push({ line: index + 1, value });
      continue;
    }
    if (name === "user-agent") {
      if (!group || hasRules) {
        group = { agents: [], rules: [] };
        groups.push(group);
        hasRules = false;
      }
      if (/^(?:\*|[a-z_-]+)$/iu.test(value)) {
        group.agents.push(value.toLowerCase());
      } else {
        warnings.push({ line: index + 1, reason: "User-agent \u4E0D\u662F\u652F\u6301\u7684\u4EA7\u54C1\u4EE4\u724C" });
      }
      continue;
    }
    if (!["allow", "disallow"].includes(name)) {
      continue;
    }
    hasRules = true;
    if (!group?.agents.length) {
      warnings.push({ line: index + 1, reason: "\u89C4\u5219\u524D\u6CA1\u6709\u6709\u6548 User-agent" });
      continue;
    }
    if (!value) {
      continue;
    }
    if (!value.startsWith("/") || /%(?![0-9a-f]{2})/iu.test(value)) {
      warnings.push({ line: index + 1, reason: "\u8DEF\u5F84\u672A\u4EE5 / \u5F00\u5934\u6216\u542B\u65E0\u6548\u767E\u5206\u53F7\u7F16\u7801\uFF0C\u672A\u6C42\u503C" });
      continue;
    }
    group.rules.push({ kind: name, pattern: value, line: index + 1 });
  }
  return { groups, warnings, sitemaps };
}
function evaluateRobots(parsed, address, agent = "googlebot") {
  const url = new URL(address);
  const path = octets(`${url.pathname}${url.search}`);
  const token = agent.toLowerCase();
  const specificity = (group) => Math.max(0, ...group.agents.filter((value) => value !== "*" && token.includes(value)).map((value) => value.length));
  const best = Math.max(0, ...parsed.groups.map(specificity));
  const groups = parsed.groups.filter((group) => best ? specificity(group) === best : group.agents.includes("*"));
  const matches = [];
  for (const group of groups) {
    for (const rule of group.rules) {
      const normalized = octets(rule.pattern);
      const anchored = normalized.endsWith("$");
      const body = anchored ? normalized.slice(0, -1) : normalized;
      if (globMatches(path, anchored ? body : `${body}*`)) {
        const length = body.replace(/\*/gu, "").replace(/%[0-9A-F]{2}/gu, "x").length;
        matches.push({ ...rule, length });
      }
    }
  }
  matches.sort((a, b) => b.length - a.length || (a.kind === b.kind ? 0 : a.kind === "allow" ? -1 : 1));
  return { agent, url: address, path, allowed: matches[0]?.kind !== "disallow", selectedAgents: groups.map((group) => group.agents), matchedRules: matches, decisiveRule: matches[0] ?? null };
}
function globMatches(value, pattern) {
  let input = 0;
  let position = 0;
  let star = -1;
  let retry = 0;
  while (input < value.length) {
    if (pattern[position] === "*") {
      star = position;
      position += 1;
      retry = input;
    } else if (pattern[position] === value[input]) {
      input += 1;
      position += 1;
    } else if (star >= 0) {
      retry += 1;
      input = retry;
      position = star + 1;
    } else {
      return false;
    }
  }
  while (pattern[position] === "*") {
    position += 1;
  }
  return position === pattern.length;
}
function robotsChecks(page, response) {
  const readable = !response.error && response.status === 200 && !/html/iu.test(String(response.headers?.["content-type"] ?? "")) && !/^\s*(?:<!doctype\s+html|<html)/iu.test(response.text);
  const truncated = response.text.length > 3e4;
  const parsed = readable ? parseRobots(response.text.slice(0, 3e4)) : null;
  const decisions = readable && !truncated ? ["*", "googlebot"].map((agent) => evaluateRobots(parsed, page.finalUrl, agent)) : [];
  const limited = !readable || truncated || parsed.warnings.length > 0;
  const evidence = {
    ruleVersion: "robots-homepage-1",
    sources: ["https://www.rfc-editor.org/rfc/rfc9309.html", "https://developers.google.com/crawling/docs/robots-txt/robots-txt-spec"],
    parsed,
    decisions,
    truncated,
    status: response.status,
    error: response.error,
    scope: "\u4EC5\u9996\u9875\u6700\u7EC8\u5730\u5740\u7684\u5F53\u524D\u58F0\u660E\uFF1B\u672A\u6A21\u62DF\u722C\u866B\u7F51\u7EDC\u3001\u7F13\u5B58\u548C\u9519\u8BEF\u6062\u590D\uFF0C\u4E0D\u4EE3\u8868\u5B9E\u9645\u6536\u5F55\uFF1B\u5176\u4ED6\u4EA7\u54C1\u4EE4\u724C\u548C AI \u722C\u866B\u672A\u9A8C\u8BC1"
  };
  return [
    { id: "E02", title: "robots \u5206\u7EC4\u4E0E\u8DEF\u5F84\u89C4\u5219", status: limited ? "unverified" : "pass" },
    { id: "E03", title: "\u9996\u9875\u641C\u7D22\u6293\u53D6\u89C4\u5219", status: limited ? "unverified" : decisions.some((decision) => !decision.allowed) ? "advice" : "pass" }
  ].map((check) => ({ ...check, pageUrl: page.finalUrl, evidence, recommendation: "\u533A\u5206\u914D\u7F6E\u5141\u8BB8\u3001\u7981\u6B62\u53CA\u672A\u9A8C\u8BC1\uFF0C\u7ED3\u5408\u516C\u5F00\u5C55\u793A\u610F\u56FE\u8BF4\u660E\uFF0C\u4E0D\u628A\u5141\u8BB8\u58F0\u660E\u5F53\u6210\u5DF2\u6536\u5F55\u3002" }));
}

// src/search-checks.mjs
var DIRECTIVES = /* @__PURE__ */ new Set(["index", "noindex", "follow", "nofollow", "none", "all", "nosnippet", "noarchive", "nocache", "notranslate", "noimageindex", "indexifembedded", "max-snippet", "max-image-preview", "max-video-preview", "unavailable_after"]);
function indexDirectives(page) {
  const records = [];
  function consume(raw, scope, source, header) {
    let agent = scope;
    for (const part of raw.split(",")) {
      let value = part.trim().toLowerCase();
      const scoped = /^([\w-]+):\s*(.*)$/u.exec(value);
      if (header && scoped && !DIRECTIVES.has(scoped[1])) {
        agent = scoped[1];
        value = scoped[2];
      }
      const directive = /^([\w-]+)(?:\s*:\s*(.*))?$/u.exec(value);
      if (directive) {
        records.push({ agent, name: directive[1], value: directive[2] ?? null, recognized: DIRECTIVES.has(directive[1]), source, raw: part });
      } else if (value) {
        records.push({ agent, name: null, recognized: false, source, raw: part });
      }
    }
  }
  for (const raw of page.parsed.robots) {
    consume(raw, "*", "meta robots", false);
  }
  for (const meta of page.parsed.crawlerRobots ?? []) {
    consume(meta.content, meta.name, `meta ${meta.name}`, false);
  }
  for (const raw of page.xRobotsTags ?? [page.headers["x-robots-tag"] ?? []].flat()) {
    consume(String(raw), "*", "X-Robots-Tag", true);
  }
  const applicable = records.filter((record) => ["*", "googlebot"].includes(record.agent));
  const names = applicable.map((record) => record.name);
  const snippetValues = applicable.filter((record) => record.name === "max-snippet" && /^-?\d+$/u.test(record.value ?? "")).map((record) => Number(record.value)).filter((value) => value >= -1);
  return {
    ruleVersion: "index-directives-1",
    records,
    googlebot: {
      noindex: names.includes("noindex") || names.includes("none"),
      nofollow: names.includes("nofollow") || names.includes("none"),
      nosnippet: names.includes("nosnippet") || snippetValues.includes(0),
      maxSnippet: snippetValues.some((value) => value >= 0) ? Math.min(...snippetValues.filter((value) => value >= 0)) : snippetValues.length ? -1 : null,
      indexifembedded: names.includes("indexifembedded")
    },
    scope: "\u6309 Google \u9875\u9762\u6307\u4EE4\u8BED\u4E49\u8BB0\u5F55\u6700\u4E25\u683C\u9650\u5236\uFF1B\u8FC7\u671F\u65F6\u95F4\u3001\u5176\u4ED6\u722C\u866B\u8BED\u4E49\u3001\u6BB5\u843D data-nosnippet \u548C\u5B9E\u9645\u7D22\u5F15\u672A\u9A8C\u8BC1"
  };
}
function canonicalDeclarations(page) {
  const declarations = (page.parsed.canonicals ?? []).map((item) => ({ ...item, source: "HTML" }));
  const parts = [];
  let part = "";
  let quoted = false;
  let angled = false;
  let escaped = false;
  for (const character of String(page.headers.link ?? "")) {
    if (character === "," && !quoted && !angled) {
      parts.push(part);
      part = "";
      continue;
    }
    part += character;
    if (escaped) {
      escaped = false;
    } else if (character === "\\" && quoted) {
      escaped = true;
    } else if (character === '"') {
      quoted = !quoted;
    } else if (!quoted && character === "<") {
      angled = true;
    } else if (!quoted && character === ">") {
      angled = false;
    }
  }
  parts.push(part);
  for (const value of parts) {
    const match = /^\s*<([^>]+)>(.*)$/u.exec(value);
    const rel = match && /;\s*rel\s*=\s*(?:"([^"]*)"|([^;\s]+))/iu.exec(match[2]);
    if (!rel || !(rel[1] ?? rel[2]).toLowerCase().split(/\s+/u).includes("canonical")) {
      continue;
    }
    let url = null;
    try {
      const resolved = new URL(match[1], page.finalUrl);
      if (["http:", "https:"].includes(resolved.protocol) && !resolved.username && !resolved.password) {
        url = resolved.href;
      }
    } catch {
    }
    declarations.push({ raw: match[1], url, source: "HTTP Link" });
  }
  const targets = [...new Set(declarations.map((item) => item.url).filter(Boolean))];
  return {
    ruleVersion: "canonical-homepage-1",
    declarations,
    targets,
    conflict: targets.length > 1 || declarations.some((item) => !item.url),
    differsFromHomepage: targets.filter((target) => target !== page.finalUrl),
    scope: "\u4EC5\u58F0\u660E\u53CA\u5DF2\u89C2\u5BDF\u9996\u9875\u5730\u5740\uFF0C\u4E0D\u8BBF\u95EE\u89C4\u8303\u76EE\u6807\uFF1B\u4E0D\u540C\u5730\u5740\u6216\u8DE8\u57DF\u4E0D\u81EA\u52A8\u7B49\u4E8E\u9519\u8BEF"
  };
}
function sitemapEntries(response, { XMLParser: XMLParser2, XMLValidator: XMLValidator2 }) {
  const unavailable = { rows: [], issues: [], available: false, truncated: false, scope: "\u672A\u53D6\u5F97\u53EF\u89E3\u6790\u7684 Sitemap\uFF1B\u672A\u8BF7\u6C42\u5730\u56FE\u6761\u76EE" };
  if (response.error || response.status !== 200 || /html/iu.test(String(response.headers?.["content-type"] ?? "")) || /<!DOCTYPE|<!ENTITY/iu.test(response.text) || XMLValidator2.validate(response.text) !== true) {
    return unavailable;
  }
  let parsed;
  try {
    parsed = new XMLParser2({ processEntities: true, parseTagValue: false, removeNSPrefix: true }).parse(response.text);
  } catch {
    return unavailable;
  }
  const type = Object.hasOwn(parsed, "urlset") ? "urlset" : "sitemapindex";
  const root = parsed[type];
  if (!root || typeof root !== "object") {
    return unavailable;
  }
  const entries = [root[type === "urlset" ? "url" : "sitemap"] ?? []].flat();
  const rows = [];
  const issues = [];
  for (let index = 0; index < Math.min(entries.length, 300); index += 1) {
    const entry = entries[index];
    const loc = entry?.loc;
    const lastmod = entry?.lastmod;
    const row = { index, loc: loc ?? null, lastmod: lastmod ?? null };
    try {
      const url = new URL(typeof loc === "string" ? loc : "");
      if (!["http:", "https:"].includes(url.protocol) || url.hash || url.username || url.password || loc.length >= 2048 || /[\s<>]/u.test(loc) || /%(?![0-9a-f]{2})/iu.test(loc)) {
        throw new Error("\u5730\u5740\u4E0D\u662F\u65E0\u7247\u6BB5\u548C\u51ED\u636E\u7684 HTTP/HTTPS \u7EDD\u5BF9\u5730\u5740\uFF0C\u6216\u957F\u5EA6\u8D85\u9650");
      }
      row.url = url.href;
    } catch {
      issues.push({ index, field: "loc", value: loc ?? null, reason: "\u7F3A\u5C11\u5355\u4E00\u6709\u6548\u7EDD\u5BF9\u5730\u5740\uFF0C\u6216\u5730\u5740\u683C\u5F0F\u5F02\u5E38" });
    }
    if (lastmod !== void 0) {
      const match = typeof lastmod === "string" && /^(\d{4}-\d{2}-\d{2})(?:T.*)?$/u.exec(lastmod);
      const date = match && /* @__PURE__ */ new Date(`${match[1]}T00:00:00Z`);
      if (!date || !Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== match[1] || !Number.isFinite(Date.parse(lastmod))) {
        issues.push({ index, field: "lastmod", value: lastmod, reason: "\u4E0D\u7B26\u5408\u672C\u6B21\u652F\u6301\u7684\u5B8C\u6574\u65E5\u671F\u6216\u65E5\u671F\u65F6\u95F4\u683C\u5F0F\uFF0C\u9700\u7ED3\u5408\u534F\u8BAE\u786E\u8BA4" });
      }
    }
    rows.push(row);
  }
  return { ruleVersion: "sitemap-fields-1", available: true, type, count: entries.length, rows, issues, truncated: entries.length > 300, scope: "\u4EC5\u68C0\u67E5\u524D 300 \u4E2A\u6761\u76EE\u7684 loc \u548C lastmod\uFF1B\u4E0D\u8BF7\u6C42\u6761\u76EE\uFF0C\u4E0D\u63A8\u65AD\u771F\u5B9E\u66F4\u65B0\u65F6\u95F4\u3001\u7D22\u5F15\u6216\u5168\u7AD9\u8986\u76D6" };
}
function searchChecks(page, sitemap, xml) {
  const entries = sitemapEntries(sitemap, xml);
  const checks = [
    { id: "E05-ENTRIES", title: "Sitemap \u6761\u76EE\u5730\u5740\u683C\u5F0F", status: !entries.available || !entries.rows.length ? "unverified" : entries.issues.some((issue) => issue.field === "loc") ? "advice" : "pass", evidence: entries },
    { id: "E07", title: "Sitemap \u66F4\u65B0\u65F6\u95F4\u58F0\u660E", status: entries.available && entries.rows.some((row) => row.lastmod !== null) ? "advice" : "unverified", evidence: entries }
  ];
  if (page.parsed) {
    const directives = indexDirectives(page);
    const canonical = canonicalDeclarations(page);
    checks.push(
      { id: "E04-DETAIL", title: "\u641C\u7D22\u7D22\u5F15\u4E0E\u6458\u8981\u6307\u4EE4", status: "advice", evidence: directives },
      { id: "E08-HEADER", title: "HTML \u4E0E HTTP \u89C4\u8303\u5730\u5740\u58F0\u660E", status: canonical.conflict ? "issue" : canonical.declarations.length ? "pass" : "advice", evidence: canonical },
      { id: "E09", title: "\u9996\u9875\u4E0E\u89C4\u8303\u5730\u5740\u5173\u7CFB", status: canonical.conflict ? "issue" : canonical.differsFromHomepage.length ? "advice" : canonical.declarations.length ? "pass" : "unverified", evidence: { ...canonical, homepage: page.finalUrl, sitemapHomepageMatches: entries.rows.filter((row) => row.url === page.finalUrl), sitemapSampleOnly: entries.truncated, ruleVersion: "canonical-homepage-1" } }
    );
  }
  return checks.map((check) => ({ ...check, pageUrl: page.finalUrl, recommendation: "\u6839\u636E\u4FDD\u5B58\u7684\u89C4\u5219\u3001\u58F0\u660E\u53CA\u8303\u56F4\u89E3\u91CA\u5B9E\u9645\u5F71\u54CD\uFF0C\u533A\u5206\u914D\u7F6E\u6761\u4EF6\u4E0E\u641C\u7D22\u5F15\u64CE\u5B9E\u9645\u6536\u5F55\u3002" }));
}

// src/consolidate.mjs
var RETIRED = /* @__PURE__ */ new Set(["E18", "P13-DECLARED", "P11-DECLARED"]);
function consolidateChecks(observations) {
  const remaining = new Map(observations.filter((check) => !RETIRED.has(check.id)).map((check) => [check.id, check]));
  const observationIndex = new Map(observations.map((check, index) => [check.id, index]));
  const result = [];
  function group(id, title, ids, preferred = ids[0], note = "") {
    const parts = ids.map((key) => remaining.get(key)).filter(Boolean);
    if (!parts.length) {
      return;
    }
    for (const key of ids) {
      remaining.delete(key);
    }
    const anchor = parts.find((check) => check.id === preferred) ?? parts[0];
    const status = ["A11", "E08"].includes(id) ? anchor.status : parts.some((check) => check.status === "issue") ? "issue" : parts.some((check) => check.status === "advice") ? "advice" : parts.some((check) => check.status === "pass") ? "pass" : "unverified";
    const combined = {
      id,
      title,
      status,
      pageUrl: anchor.pageUrl,
      sourceIds: parts.map((check) => check.id),
      evidence: {
        ...anchor.evidence && typeof anchor.evidence === "object" && !Array.isArray(anchor.evidence) ? anchor.evidence : {},
        // 来源检查只保留定位信息，完整证据仍保存在 observations 原路径，避免整份重复复制。
        components: parts.map((part) => ({
          id: part.id,
          title: part.title,
          status: part.status,
          pageUrl: part.pageUrl,
          evidencePath: observationIndex.has(part.id) ? `/observations/${observationIndex.get(part.id)}/evidence` : null
        })),
        note
      },
      recommendation: "\u6839\u636E\u5B9E\u9645\u8BC1\u636E\u5F62\u6210\u4E00\u6761\u6709\u4EF7\u503C\u7684\u8BC4\u4EF7\uFF0C\u5408\u5E76\u540C\u56E0\u5EFA\u8BAE\uFF1B\u672A\u6267\u884C\u7684\u5B50\u68C0\u67E5\u4EC5\u8BF4\u660E\u8303\u56F4\uFF0C\u4E0D\u5F53\u4F5C\u72EC\u7ACB\u95EE\u9898\u3002"
    };
    result.push(combined);
    return combined;
  }
  group("A05", "\u8BBF\u95EE\u52A0\u5BC6\u4E0E\u8BC1\u4E66", ["A05", "A06", "A07"], "A05", "\u6C47\u603B\u5B9E\u9645 HTTPS\u3001\u8BC1\u4E66\u548C HTTP \u5165\u53E3\u8DF3\u8F6C\u8BC1\u636E\uFF0C\u672A\u77E5\u5B50\u9A8C\u8BC1\u4E0D\u7B49\u4E8E\u5168\u90E8\u901A\u8FC7\uFF0C\u4E0D\u91CD\u590D\u5217\u591A\u4E2A\u6B63\u5E38\u6216\u540C\u56E0\u5F02\u5E38\u3002");
  group("A11", "\u6301\u7EED\u52A0\u5BC6\u8BBF\u95EE\u914D\u7F6E", ["A11", "A11-DETAIL"], "A11-DETAIL", "includeSubDomains \u548C preload \u4E0D\u662F\u6240\u6709\u7F51\u7AD9\u7684\u5F3A\u5236\u9879\uFF0C\u4E0D\u56E0\u7F3A\u5C11\u5C31\u81EA\u52A8\u8981\u6C42\u6539\u52A8\u3002");
  group("A12", "\u5185\u5BB9\u52A0\u8F7D\u5B89\u5168\u7B56\u7565", ["A12", "A12-DETAIL"], "A12-DETAIL");
  const details = remaining.get("A14-DETAIL");
  remaining.delete("A14-DETAIL");
  for (const [id, title, field] of [["A14-MIME", "\u8D44\u6E90\u7C7B\u578B\u8BC6\u522B\u4FDD\u62A4", "mime"], ["A14-REF", "\u8BBF\u95EE\u6765\u6E90\u4FE1\u606F\u7B56\u7565", "referrer"]]) {
    const original = remaining.get(id);
    if (original) {
      remaining.set(id, { ...original, title, evidence: { original: original.evidence, details: details?.evidence?.[field] ?? null } });
    }
  }
  group("E01", "\u641C\u7D22\u6293\u53D6\u89C4\u5219", ["E01", "E02", "E03"], "E03");
  group("E04", "\u7D22\u5F15\u4E0E\u6458\u8981\u5C55\u793A\u58F0\u660E", ["E04", "E04-DETAIL"], "E04-DETAIL");
  const sitemap = group("E05", "\u7AD9\u70B9\u5730\u56FE", ["E05", "E05-ENTRIES", "E07"], "E05", "\u6587\u4EF6\u4E0D\u5B58\u5728\u6216\u4E0D\u53EF\u89E3\u6790\u65F6\uFF0C\u53EA\u8BF4\u660E\u4E00\u6B21\uFF0C\u6761\u76EE\u548C\u66F4\u65B0\u65F6\u95F4\u68C0\u67E5\u968F\u4E4B\u8DF3\u8FC7\uFF0C\u4E0D\u8981\u6C42\u8865\u9F50 lastmod\u3002");
  if (sitemap && !observations.find((check) => check.id === "E05-ENTRIES")?.evidence?.available) {
    sitemap.evidence.components = sitemap.evidence.components.filter((check) => check.id === "E05");
  }
  const canonical = group("E08", "\u9875\u9762\u89C4\u8303\u5730\u5740", ["E08", "E08-HEADER", "E09"], "E08-HEADER", "\u89C4\u8303\u58F0\u660E\u7F3A\u5931\u4E0D\u7B49\u4E8E\u9519\u8BEF\uFF0C\u4E5F\u4E0D\u8981\u6C42\u5148\u8865 Sitemap \u624D\u80FD\u8BC4\u4EF7 Canonical\u3002\u6CA1\u6709\u58F0\u660E\u65F6\u4E0D\u518D\u5217\u4E00\u4E2A\u65E0\u5173\u7CFB\u53EF\u5BF9\u7167\u7684\u95EE\u9898\u3002");
  if (canonical && Array.isArray(canonical.evidence.declarations) && !canonical.evidence.declarations.length) {
    canonical.evidence.components = canonical.evidence.components.filter((check) => check.id === "E08-HEADER");
  }
  group("E21", "\u5173\u952E\u8BCD\u4E0E\u9996\u9875\u4E3B\u9898\u8868\u8FBE", ["E21", "E22"], "E21", "\u5173\u952E\u8BCD\u6807\u7B7E\u7F3A\u5931\u672C\u8EAB\u4E0D\u76F4\u63A5\u6263\u5206\uFF0C\u7ED3\u5408\u5B9E\u9645\u4E3B\u9898\u4E0E\u81EA\u7136\u8868\u8FBE\u8BC4\u4EF7\u3002");
  const structure = observations.find((check) => check.id === "D03")?.evidence;
  const structuredIds = ["D01-D02", "D03", "D04", "D05", "D06", "D07", "D08", "D09", "D10", "D11", "D14", "D15"];
  if (!structure?.nodes?.length) {
    const structureGroup = group("D-STRUCTURE", "\u7ED3\u6784\u5316\u4FE1\u606F\u4E0E\u9002\u7528\u5EFA\u8BAE", structuredIds, "D01-D02", "\u6CA1\u6709\u53EF\u7528\u8282\u70B9\u65F6\u5408\u6210\u4E00\u9879\u3002\u53EA\u8BF4\u672C\u6B21\u539F\u59CB HTML \u672A\u53D1\u73B0\u6216\u672A\u80FD\u89E3\u6790 JSON-LD\uFF0C\u4E0D\u5916\u63A8\u6CA1\u6709 Microdata/RDFa\u3002\u4E0D\u5217\u4E00\u4E32\u65E0\u5B57\u6BB5\u53EF\u67E5\uFF1B\u9700\u8981\u65F6\u9644\u540C\u9879\u8349\u7A3F\uFF0C\u8349\u7A3F\u4E0D\u7B97\u7EBF\u4E0A\u901A\u8FC7\u3002");
    if (structureGroup) {
      structureGroup.evidence.components = structureGroup.evidence.components.filter((check) => check.id === "D01-D02" || check.id === "D04" && check.status === "issue");
    }
  } else {
    group("D-SYNTAX", "\u7ED3\u6784\u5316\u8BED\u6CD5\u4E0E\u57FA\u7840\u7ED3\u6784", ["D01-D02", "D03", "D04"], "D04");
    group("D-TYPE", "\u7ED3\u6784\u5316\u7C7B\u578B\u4E0E\u5B57\u6BB5\u9002\u7528\u6027", ["D05", "D06", "D07", "D08", "D14", "D15"], "D06", "\u533A\u5206\u7C7B\u578B\u9009\u62E9\u3001\u6761\u4EF6\u5FC5\u586B\u4E0E\u63A8\u8350\u4FE1\u606F\uFF0C\u9644\u8349\u7A3F\u4E0D\u5355\u5217\u95EE\u9898\u6216\u901A\u8FC7\u9879\u3002");
    group("D-CONSISTENCY", "\u7ED3\u6784\u5316\u5185\u5BB9\u4E0E\u5B9E\u4F53\u4E00\u81F4\u6027", ["D09", "D10", "D11"], "D09", "\u4E0E\u8BED\u6CD5\u6B63\u786E\u662F\u4E0D\u540C\u5224\u65AD\uFF1B\u6307\u51FA\u786E\u6709\u8BC1\u636E\u7684\u77DB\u76FE\uFF0C\u4E0D\u628A\u522B\u540D\u5F53\u51B2\u7A81\u3002");
  }
  group("T-CONTENT", "AI \u5185\u5BB9\u5BFC\u822A\u4E0E\u91C7\u7528\u5EFA\u8BAE", ["T01-T03", "T-CONTENT"], "T-CONTENT", "llms.txt \u4E0E llms-full.txt \u90FD\u662F\u53EF\u9009\u8865\u5145\u3002\u76EE\u5F55\u4E0E\u5168\u6587\u6587\u4EF6\u5728\u540C\u9879\u8BC4\u4EF7\uFF1B\u7F3A\u5C11\u4E0D\u6263\u5206\u3001\u4E0D\u7B49\u4E8E AI \u6CA1\u6709\u5165\u53E3\u6216\u4E0D\u88AB\u6536\u5F55\u3002\u5168\u6587\u4E0D\u5F3A\u5236\u5957\u76EE\u5F55\u683C\u5F0F\uFF0C\u8349\u7A3F\u4ECD\u4EC5\u9488\u5BF9 llms.txt\uFF0C\u4E0D\u91CD\u590D\u8BA1\u95EE\u9898\u3002");
  if (remaining.has("P-IMAGES")) {
    group("P-IMAGES", "\u56FE\u7247\u4F7F\u7528\u4E0E\u4F18\u5316\u5EFA\u8BAE", ["P-IMAGES", "U11"], "P-IMAGES", "\u66FF\u4EE3\u6587\u672C\u548C\u56FE\u7247\u58F0\u660E\u4F5C\u4E3A\u540C\u4E00\u56FE\u7247\u4F7F\u7528\u95EE\u9898\u8BC4\u4EF7\uFF0C\u4E0D\u91CD\u590D\u5217 alt \u9879\uFF1B\u7F3A\u5C11\u5BBD\u9AD8\u3001\u73B0\u4EE3\u683C\u5F0F\u6216 lazy \u4E0D\u662F\u7F3A\u9677\u7684\u5145\u5206\u8BC1\u636E\u3002");
  }
  const mobile = remaining.get("U01");
  if (mobile) {
    remaining.set("U01", { ...mobile, evidence: { ...mobile.evidence, layout: observations.find((check) => check.id === "P-PERFORMANCE")?.evidence?.declarations ?? null, note: "\u4EC5\u79FB\u52A8\u9002\u914D\u58F0\u660E\u4E0E\u6709\u9650\u5185\u8054\u6837\u5F0F\u7EBF\u7D22\uFF0C\u4E0D\u7B49\u4E8E\u5B9E\u9645\u54CD\u5E94\u5F0F\u5E03\u5C40\uFF1B\u65E0\u5185\u8054\u5B57\u53F7\u4E0D\u80FD\u63A8\u65AD\u9ED8\u8BA4 16px\uFF0C\u65E0\u9759\u6001\u56FA\u5B9A\u5BBD\u5EA6\u4E0D\u80FD\u8BC1\u660E\u6CA1\u6709\u6EA2\u51FA\u3002" } });
  }
  result.push(...remaining.values());
  return result;
}

// src/audit.mjs
var VERSION = "0.14.0";
var UNAVAILABLE = [
  "\u6D4F\u89C8\u5668\u6E32\u67D3\u3001\u7535\u8111\u4E0E\u624B\u673A\u622A\u56FE\u3001\u906E\u6321\u4E0E\u79FB\u52A8\u9002\u914D",
  "Core Web Vitals \u4E0E\u771F\u5B9E\u7528\u6237\u6027\u80FD\u6570\u636E",
  "\u8D44\u6E90\u8BF7\u6C42\u7EA7\u6027\u80FD\u5206\u6790\u548C\u5B8C\u6574\u6B7B\u94FE\u626B\u63CF",
  "\u9664\u901A\u7528\u53CA Googlebot \u4EE5\u5916\u7684\u722C\u866B\u89C4\u5219\u3001\u7F13\u5B58\u4E0E\u9519\u8BEF\u6062\u590D\u884C\u4E3A\u3001\u5B8C\u6574\u7D22\u5F15\u6307\u4EE4\u53CA\u5B9E\u9645\u6536\u5F55",
  "Microdata/RDFa \u4E0E\u5B8C\u6574 Schema \u7C7B\u578B\u3001\u5C5E\u6027\u3001\u5B9E\u4F53\u4E00\u81F4\u6027\u6821\u9A8C",
  "AI \u5B9E\u9645\u54C1\u724C\u63D0\u53CA\u4E0E\u5F15\u7528\u3001\u7F51\u7AD9\u5B8C\u6574\u7EFC\u5408\u8BC4\u5206"
];
function summarizeResponse(response) {
  const { text: text3, ...metadata } = response;
  return metadata;
}
function isHtml(response) {
  const contentType = String(response.headers["content-type"] ?? "");
  if (contentType) return /(?:text\/html|application\/xhtml\+xml)/i.test(contentType);
  return /^\s*(?:<!doctype\s+html|<html)/i.test(response.text);
}
function fileCheck(response, id, title, inspect) {
  const check = { id, pageUrl: response.requestedUrl, title, recommendation: "" };
  if (response.error) return { ...check, status: "unverified", evidence: response.error };
  if (response.status === 404 || response.status === 410) {
    return { ...check, status: "advice", evidence: `HTTP ${response.status}\uFF0C\u672A\u627E\u5230\u6587\u4EF6`, recommendation: "\u6839\u636E\u7F51\u7AD9\u7528\u9014\u8BC4\u4F30\u8865\u5145\u3002" };
  }
  if (response.status < 200 || response.status >= 300) {
    return { ...check, status: "unverified", evidence: `HTTP ${response.status}\uFF0C\u6587\u4EF6\u4E0D\u53EF\u8BFB\u53D6` };
  }
  if (isHtml(response) || !response.text.trim()) {
    return { ...check, status: "issue", evidence: "\u8FD4\u56DE HTML \u6216\u7A7A\u5185\u5BB9\uFF0C\u672A\u53D6\u5F97\u9884\u671F\u6587\u4EF6", recommendation: "\u68C0\u67E5\u6587\u4EF6\u8DEF\u7531\uFF0C\u907F\u514D\u8FD4\u56DE\u9996\u9875\u6216\u9519\u8BEF\u9875\u3002" };
  }
  return { ...check, ...inspect(response.text) };
}
function inspectSitemap(text3) {
  if (/<!DOCTYPE|<!ENTITY/i.test(text3)) return { status: "unverified", evidence: "\u6587\u4EF6\u5305\u542B DTD \u6216\u5B9E\u4F53\u58F0\u660E\uFF0C\u672C\u7248\u4E0D\u89E3\u6790\u6B64\u7C7B XML" };
  const validation = import_fast_xml_parser.XMLValidator.validate(text3);
  if (validation !== true) return { status: "issue", evidence: validation.err };
  const parser = new import_fast_xml_parser.XMLParser({ processEntities: false, parseTagValue: false, removeNSPrefix: true });
  const parsed = parser.parse(text3);
  const root = parsed.urlset ?? parsed.sitemapindex;
  if (!root || typeof root !== "object") return { status: "issue", evidence: "\u672A\u8BC6\u522B\u5230\u6709\u6548 urlset \u6216 sitemapindex" };
  const items = root.url ?? root.sitemap ?? [];
  const entries = [items].flat().filter(Boolean);
  return {
    status: "pass",
    evidence: {
      type: parsed.urlset ? "urlset" : "sitemapindex",
      count: entries.length,
      sample: entries.slice(0, 20).map((item) => item.loc ?? null),
      scope: "\u4EC5\u9A8C\u8BC1 XML \u548C\u6839\u7ED3\u6784\uFF0C\u6761\u76EE\u6709\u6548\u6027\u53CA\u76EE\u6807\u53EF\u8FBE\u6027\u5F85\u68C0\u6D4B"
    }
  };
}
async function auditWebsite(input, options = {}) {
  if (options.maxPages !== void 0 && options.maxPages !== 1 || options.extraPages?.length) {
    throw new Error("\u7B2C\u4E00\u7248\u4EC5\u68C0\u6D4B\u9996\u9875\uFF0C\u4E0D\u652F\u6301\u5185\u9875\u68C0\u6D4B");
  }
  const url = new URL(normalizeUrl(input)).origin + "/";
  const startedAt = (/* @__PURE__ */ new Date()).toISOString();
  const signal = AbortSignal.timeout(options.deadlineMs ?? 9e4);
  const requestOptions = { signal, timeoutMs: options.timeoutMs, allowLocal: options.allowLocal };
  const progress = options.progress ?? (() => {
  });
  progress(`\u6B63\u5728\u8BFB\u53D6\u7F51\u7AD9\u9996\u9875 ${url}`);
  const response = await fetchDocument(url, requestOptions);
  const page = { ...summarizeResponse(response), parsed: null };
  if (!response.error && response.status >= 200 && response.status < 300 && isHtml(response)) {
    page.parsed = parsePage(response.text, response.finalUrl);
  }
  const pages = [page];
  const checks = pageChecks(page);
  const root = new URL(response.finalUrl).origin;
  progress("\u6B63\u5728\u68C0\u67E5 robots.txt\u3001Sitemap\u3001llms.txt \u548C llms-full.txt");
  const httpEntry = new URL(url);
  let probe;
  if (httpEntry.protocol === "https:" && httpEntry.port) {
    probe = Promise.resolve({ requestedUrl: null, finalUrl: null, status: null, redirects: [], skipped: "HTTPS \u4F7F\u7528\u975E\u9ED8\u8BA4\u7AEF\u53E3\uFF0C\u65E0\u6CD5\u53EF\u9760\u63A8\u5B9A HTTP \u5165\u53E3\u7AEF\u53E3" });
  } else if (httpEntry.protocol === "https:") {
    httpEntry.protocol = "http:";
    probe = fetchDocument(httpEntry.href, requestOptions);
  } else {
    probe = Promise.resolve(response);
  }
  const [robots, llms, llmsFull, httpProbe] = await Promise.all([
    fetchDocument(`${root}/robots.txt`, requestOptions),
    fetchDocument(`${root}/llms.txt`, requestOptions),
    fetchDocument(`${root}/llms-full.txt`, requestOptions),
    probe
  ]);
  const declarations = robots.status === 200 && !isHtml(robots) ? [...robots.text.matchAll(/^\s*Sitemap:\s*(\S+)/gim)].map((match) => match[1]) : [];
  let sitemapUrl = `${root}/sitemap.xml`;
  if (declarations.length) {
    try {
      sitemapUrl = normalizeUrl(declarations[0], root);
    } catch {
    }
  }
  const sitemap = await fetchDocument(sitemapUrl, requestOptions);
  checks.push(fileCheck(robots, "E01", "robots.txt \u6587\u4EF6\u8BFB\u53D6", (text3) => ({
    status: "pass",
    evidence: { sitemapDeclarations: declarations, excerpt: text3.slice(0, 6e3) },
    recommendation: "\u672C\u6B21\u786E\u8BA4\u6587\u4EF6\u53EF\u8BFB\uFF0C\u5177\u4F53\u722C\u866B\u6743\u9650\u5C1A\u672A\u6C42\u503C\u3002"
  })));
  checks.push(fileCheck(sitemap, "E05", "Sitemap XML \u4E0E\u6839\u7ED3\u6784", inspectSitemap));
  checks.push(fileCheck(llms, "T01-T03", "llms.txt \u6587\u4EF6\u4E0E\u57FA\u7840\u7ED3\u6784", (text3) => {
    const title = /^#\s+(.+)$/m.exec(text3)?.[1];
    const linkCount = [...text3.matchAll(/\[[^\]]+\]\(https?:\/\/[^\s)]+\)/g)].length;
    return {
      status: title ? "pass" : "advice",
      evidence: { title: title ?? null, linkCount, excerpt: text3.slice(0, 6e3) },
      recommendation: "\u672C\u6B21\u4EC5\u89C2\u5BDF\u6587\u4EF6\u53CA\u4E00\u7EA7\u6807\u9898\uFF0C\u5185\u5BB9\u8986\u76D6\u4E0E\u94FE\u63A5\u6709\u6548\u6027\u5C1A\u672A\u9A8C\u8BC1\u3002"
    };
  }));
  checks.push(...robotsChecks(page, robots), ...searchChecks(page, sitemap, { XMLParser: import_fast_xml_parser.XMLParser, XMLValidator: import_fast_xml_parser.XMLValidator }));
  checks.push(upgradeCheck(page, httpProbe), ...securityChecks(page));
  checks.push(...staticChecks(page));
  checks.push(...experienceChecks(page));
  const llmsContent = llmsEvidence(llms);
  const llmsFullContent = llmsEvidence(llmsFull, "full");
  checks.push(...contentChecks(page, llmsContent, llmsFullContent));
  const consolidated = consolidateChecks(checks);
  const counts = { pass: 0, issue: 0, advice: 0, unverified: 0 };
  for (const check of consolidated) counts[check.status] += 1;
  return {
    schemaVersion: 1,
    toolVersion: VERSION,
    id: randomUUID(),
    inputUrl: url,
    startedAt,
    finishedAt: (/* @__PURE__ */ new Date()).toISOString(),
    coverage: {
      mode: "\u539F\u59CB HTML \u57FA\u7840\u68C0\u6D4B",
      requestedPages: 1,
      fetchedPages: pages.length,
      parsedPages: pages.filter((page2) => page2.parsed).length,
      localTest: options.allowLocal === true,
      unavailable: UNAVAILABLE
    },
    counts,
    pages,
    files: Object.fromEntries(Object.entries({ robots, sitemap, llms, llmsFull }).map(([key, value]) => [key, {
      ...summarizeResponse(value),
      text: key === "llmsFull" && !llmsFullContent.readable ? "" : value.text.slice(0, 3e4),
      textTruncated: key === "llmsFull" && !llmsFullContent.readable ? false : value.text.length > 3e4,
      ...key === "llmsFull" ? { textOmitted: !llmsFullContent.readable } : {}
    }])),
    presentationVersion: "consolidated-v1",
    observations: checks,
    checks: consolidated
  };
}

// src/report.mjs
import { readFile, writeFile, rename, rm } from "node:fs/promises";
import { createHash, randomUUID as randomUUID2 } from "node:crypto";

// src/scoring-display.mjs
var SCORE_DIMENSIONS = {
  website: [
    ["\u8BBF\u95EE\u4E0E\u57FA\u7840\u5B89\u5168", 15],
    ["\u52A0\u8F7D\u6027\u80FD\u4E0E\u8D44\u6E90\u8D28\u91CF", 15],
    ["\u624B\u673A\u9002\u914D\u4E0E\u53EF\u7528\u6027", 15],
    ["SEO \u4E0E\u641C\u7D22\u57FA\u7840", 15],
    ["\u7AD9\u70B9\u7ED3\u6784\u4E0E\u94FE\u63A5", 10],
    ["\u5185\u5BB9\u8868\u8FBE\u4E0E\u4F01\u4E1A\u4FE1\u4EFB", 15],
    ["\u8054\u7CFB\u4E0E\u8F6C\u5316\u8DEF\u5F84", 15]
  ],
  ai: [
    ["\u53EF\u8BBF\u95EE\u4E0E\u53EF\u63D0\u53D6", 30],
    ["\u53EF\u53D1\u73B0\u4E0E\u89C4\u8303\u6027", 20],
    ["\u5185\u5BB9\u53EF\u56DE\u7B54\u6027", 25],
    ["\u4E3B\u4F53\u8868\u8FBE\u4E0E\u8BC1\u636E", 15],
    ["\u53EF\u5F15\u7528\u4E0E\u53EF\u8FFD\u6EAF", 10]
  ]
};
function gradeForScore(score) {
  if (!Number.isFinite(score) || score < 0 || score > 100) throw new Error("\u65E0\u6548\u8BC4\u5206");
  const value = Math.floor(score);
  const levels2 = [[95, "SSR", "\u5353\u8D8A"], [90, "SS", "\u4F18\u79C0"], [80, "S", "\u826F\u597D"], [70, "A", "\u5C1A\u53EF"], [60, "B", "\u5F85\u63D0\u5347"], [0, "C", "\u9700\u91CD\u70B9\u6539\u5584"]];
  const [, grade, label] = levels2.find(([minimum]) => value >= minimum);
  return { value, grade, label };
}
function scorePresentation(scoring, kind) {
  const definitions = SCORE_DIMENSIONS[kind];
  const source = scoring?.[kind];
  const dimensions = definitions.map(([name, weight]) => {
    const match = source?.dimensions?.find((item) => item.name === name);
    const valid = Number.isFinite(match?.score) && match.score >= 0 && match.score <= 100 && Number.isFinite(match?.coverage) && match.coverage >= 0.8 && match.coverage <= 1;
    return { name, weight, score: valid ? match.score : null };
  });
  const ready = source?.status === "ready" && typeof source.ruleVersion === "string" && source.ruleVersion.trim().length > 0 && dimensions.every((item) => item.score !== null);
  if (!ready) return { ready: false, dimensions };
  const total = dimensions.reduce((sum, item) => sum + item.score * item.weight / 100, 0);
  return { ready: true, dimensions, ruleVersion: source.ruleVersion, ...gradeForScore(total) };
}

// src/bento-report.mjs
var levels = {
  fix: { label: "\u4F18\u5148\u5904\u7406", color: "urgent" },
  verify: { label: "\u6838\u67E5\u540E\u5904\u7406", color: "amber" },
  improve: { label: "\u5EFA\u8BAE\u6539\u5584", color: "blue" },
  optional: { label: "\u6309\u9700\u5B8C\u5584", color: "gray" }
};
var statuses = {
  pass: { label: "\u901A\u8FC7", css: "s-pass" },
  issue: { label: "\u9700\u5904\u7406", css: "s-issue" },
  advice: { label: "\u5EFA\u8BAE\u6539\u5584", css: "s-advice" },
  unverified: { label: "\u672A\u9A8C\u8BC1", css: "s-unverified" }
};
var overviewLabels = {
  access: "\u80FD\u5426\u6B63\u5E38\u8BBF\u95EE",
  content: "\u80FD\u5426\u770B\u61C2\u5185\u5BB9",
  identity: "\u80FD\u5426\u8BC6\u522B\u7F51\u7AD9\u4E3B\u4F53",
  action: "\u4E0B\u4E00\u6B65\u5165\u53E3\u662F\u5426\u6E05\u695A"
};
var dimensionLabels = {
  "\u53EF\u8BBF\u95EE\u4E0E\u53EF\u63D0\u53D6": "\u80FD\u5426\u6253\u5F00\u5E76\u8BFB\u53D6\u9996\u9875",
  "\u53EF\u53D1\u73B0\u4E0E\u89C4\u8303\u6027": "\u80FD\u5426\u627E\u5230\u9996\u9875",
  "\u5185\u5BB9\u53EF\u56DE\u7B54\u6027": "\u5185\u5BB9\u80FD\u5426\u56DE\u7B54\u5E38\u89C1\u95EE\u9898",
  "\u4E3B\u4F53\u8868\u8FBE\u4E0E\u8BC1\u636E": "\u4F01\u4E1A\u8EAB\u4EFD\u548C\u4FE1\u606F\u6765\u6E90\u662F\u5426\u6E05\u695A",
  "\u53EF\u5F15\u7528\u4E0E\u53EF\u8FFD\u6EAF": "\u5185\u5BB9\u662F\u5426\u4FBF\u4E8E\u5F15\u7528\u548C\u6838\u5BF9"
};
var siteTypes = {
  enterprise: "\u4F01\u4E1A\u7F51\u7AD9",
  blog: "\u535A\u5BA2",
  personal: "\u4E2A\u4EBA\u7F51\u7AD9",
  portfolio: "\u4F5C\u54C1\u96C6"
};
function hostFor(result) {
  try {
    return new URL(result.inputUrl).host;
  } catch {
    return result.inputUrl;
  }
}
function reportTitle(result) {
  const name = result.pages[0]?.parsed?.title?.trim() || hostFor(result);
  return `${name.slice(0, 120)} \xB7 \u7F51\u7AD9\u4F53\u68C0\u62A5\u544A`;
}
function noScoreReason(result, analysis) {
  const page = result.pages[0];
  if (!page || page.error || !(page.status >= 200 && page.status < 300)) return "\u7F51\u7AD9\u672A\u80FD\u6B63\u5E38\u8BBF\u95EE\uFF0C\u672C\u6B21\u672A\u751F\u6210\u8BC4\u5206\u3002";
  if (!analysis) return "\u91C7\u96C6\u5DF2\u5B8C\u6210\uFF0C\u7B49\u5F85\u5206\u6790\u540E\u751F\u6210\u8BC4\u5206\u3002";
  if (analysis.readiness?.access === "limited") return "\u9875\u9762\u8BBF\u95EE\u53D7\u9650\uFF0C\u672C\u6B21\u672A\u751F\u6210\u8BC4\u5206\u3002";
  if (!page.parsed?.text?.trim() || analysis.readiness?.access === "unknown") return "\u672C\u6B21\u83B7\u53D6\u7684\u9875\u9762\u5185\u5BB9\u4E0D\u8DB3\uFF0C\u672A\u751F\u6210\u8BC4\u5206\u3002";
  return "\u90E8\u5206\u8BC4\u5206\u7EF4\u5EA6\u4F9D\u636E\u4E0D\u8DB3\uFF0C\u672C\u6B21\u672A\u751F\u6210\u8BC4\u5206\u3002";
}
function tasksFor(analysis, checks) {
  if (!analysis) return [];
  if (analysis.tasks) return analysis.tasks;
  const byId = new Map(checks.map((check) => [check.id, check]));
  const ids = analysis.priorityIds ?? checks.filter((check) => ["issue", "advice"].includes(check.status)).map((check) => check.id);
  return ids.slice(0, 5).map((id) => byId.get(id)).filter(Boolean).map((check) => ({
    priority: check.status === "issue" ? "fix" : "improve",
    checkIds: [check.id],
    title: check.modelAnalysis.title,
    finding: check.modelAnalysis.finding,
    action: check.modelAnalysis.recommendation
  }));
}
function draftsFor(check, esc) {
  const item = check.modelAnalysis;
  const drafts = [
    item?.draft && { title: "\u67E5\u770B\u7ED3\u6784\u5316\u4FE1\u606F\u8349\u7A3F", body: JSON.stringify(item.draft.data, null, 2), missing: item.draft.missingFacts },
    item?.textDraft && { title: "\u67E5\u770B llms.txt \u8349\u7A3F", body: item.textDraft.content, missing: item.textDraft.missingFacts }
  ].filter(Boolean);
  return drafts.map((draft) => `<details><summary>${draft.title}</summary><div class="codebox">
    <div class="codehead"><b>\u5F85\u786E\u8BA4\u3001\u672A\u90E8\u7F72</b><button type="button" class="copy">\u590D\u5236\u8349\u7A3F</button></div>
    <pre>${esc(draft.body)}</pre>
    ${draft.missing.length ? `<div class="missing"><b>\u9700\u8981\u8865\u5145\u7684\u4FE1\u606F</b><ul>${draft.missing.map((value) => `<li>${esc(value)}</li>`).join("")}</ul></div>` : ""}
  </div></details>`).join("");
}
function renderWebsiteReport(result, checks, scoring, { esc, link: link2, explain: explain2 }) {
  const analysis = result.analysis;
  const ai = scorePresentation(scoring, "ai");
  const date = new Date(result.finishedAt ?? result.startedAt);
  const dateText = Number.isNaN(date.getTime()) ? "" : new Intl.DateTimeFormat("zh-CN", {
    timeZone: "Asia/Shanghai",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(date);
  const sections = [["overview", "\u5148\u770B\u7ED3\u8BBA"]];
  const byId = new Map(checks.map((check) => [check.id, check]));
  const tasks = tasksFor(analysis, checks);
  const passed = checks.filter((check) => check.status === "pass");
  if (tasks.length) sections.push(["tasks", "\u5177\u4F53\u600E\u4E48\u6539"]);
  if (passed.length) sections.push(["foundation", "\u68C0\u67E5\u901A\u8FC7"]);
  sections.push(["evidence", "\u67E5\u770B\u68C0\u67E5\u660E\u7EC6"]);
  const score = ai.ready ? `<div class="verdict-score" aria-label="\u5F97\u5206 ${ai.value} \u5206\uFF0C${esc(ai.grade)} \u7EA7"><b>${ai.value}</b><span class="vs-den">/ 100</span><span class="vs-grade">${esc(ai.grade)} \xB7 ${esc(ai.label)}</span></div>` : `<span>${noScoreReason(result, analysis)}</span>`;
  const priority = tasks.filter((task) => task.priority !== "optional").slice(0, 3);
  const next = priority.map((task, index) => `<a class="action-link" href="#task-${tasks.indexOf(task) + 1}">
    <span class="number">${String(index + 1).padStart(2, "0")}</span><div><strong>${esc(task.title)}</strong>
    ${task.owner ? `<p>\u5EFA\u8BAE\u4EA4\u7ED9${esc(task.owner)}</p>` : ""}</div><span class="arrow" aria-hidden="true">\u2197</span></a>`).join("");
  const cards = Object.entries(overviewLabels).flatMap(([key, label]) => {
    const item = analysis?.overview?.[key];
    return item ? [`<div><h3>${label}</h3><strong>${esc(item.title)}</strong><p>${esc(item.finding)}</p></div>`] : [];
  }).join("");
  const counts = Object.entries(statuses).map(([key, status]) => {
    const count = checks.filter((check) => check.status === key).length;
    return count ? `${count} \u9879${status.label}` : "";
  }).filter(Boolean).join(" \xB7 ");
  const ownerSummary = Object.entries(levels).map(([key, level]) => {
    const count = tasks.filter((task) => task.priority === key).length;
    return count ? `<span>${level.label} ${count} \u9879</span>` : "";
  }).join("");
  return `<a class="skip" href="#overview">\u8DF3\u5230\u62A5\u544A\u5185\u5BB9</a>
  <header><div class="top"><div class="brand"><span class="brand-mark" aria-hidden="true"></span>\u4E58\u98CEAI</div><div class="top-title">\u7F51\u7AD9\u4F53\u68C0\u62A5\u544A</div>
  <div class="top-meta"><time>${esc(dateText)}</time></div></div></header>
  <div class="layout"><nav class="side" aria-label="\u62A5\u544A\u76EE\u5F55"><p class="side-title">\u672C\u6B21\u7F51\u7AD9\u4F53\u68C0</p>
  ${sections.map(([id, title], index) => `<a href="#${id}"${index === 0 ? ' class="current"' : ""}><small>${String(index + 1).padStart(2, "0")}</small>${title}</a>`).join("")}
  </nav><main>
  <section id="overview">
    <div class="heading"><div><h1>${esc(reportTitle(result))}</h1>
    <p class="site-url">${link2(result.inputUrl, hostFor(result))}${siteTypes[analysis?.readiness?.siteType] ? `\u3000\u7F51\u7AD9\u7528\u9014\uFF1A${siteTypes[analysis.readiness.siteType]}` : ""}</p></div>
    <button class="print" id="print" type="button">\u6253\u5370</button></div>
    <div class="summary-card"><div class="verdict"><div class="verdict-head"><div class="verdict-label"><span class="dot"></span>${analysis ? "\u672C\u6B21\u7ED3\u8BBA" : "\u57FA\u7840\u91C7\u96C6\u7ED3\u679C"}</div>${score}</div>
    <h2>${esc(analysis?.headline ?? (analysis ? "\u672C\u6B21\u7F51\u7AD9\u68C0\u67E5\u7ED3\u8BBA" : "\u5DF2\u8BB0\u5F55\u672C\u6B21\u7F51\u7AD9\u68C0\u67E5\u7ED3\u679C\u3002"))}</h2>
    ${analysis?.summary.split(/\r?\n/u).map((line) => line.trim()).filter(Boolean).map((line) => `<p>${esc(line)}</p>`).join("") ?? ""}
    </div>
    ${ownerSummary ? `<div class="owner-summary">${ownerSummary}</div>` : ""}
    ${next ? `<div class="next"><h3>\u5EFA\u8BAE\u4F18\u5148\u5B89\u6392</h3>${next}</div>` : ""}
    <div class="scope"><b>\u68C0\u6D4B\u8303\u56F4</b><span>\u672C\u62A5\u544A\u57FA\u4E8E\u7F51\u7AD9\u9996\u9875\u53CA\u76F8\u5173\u516C\u5F00\u914D\u7F6E\u6587\u4EF6\u751F\u6210\u3002</span></div>
    </div>
    ${cards ? `<div class="health" aria-label="\u7F51\u7AD9\u68C0\u67E5\u6982\u89C8">${cards}</div>` : ""}
    ${ai.ready ? `<details class="score-strip score-explanation"><summary>\u67E5\u770B\u8BC4\u5206\u4F9D\u636E</summary><dl>${ai.dimensions.map((dimension) => `<div><dt>${esc(dimensionLabels[dimension.name] ?? dimension.name)}</dt><dd>${Math.round(dimension.score * 10) / 10} \u5206</dd></div>`).join("")}</dl><p class="ss-note">\u5206\u6570\u6765\u81EA\u672C\u6B21\u9996\u9875\u68C0\u67E5\u3002AI \u5B9E\u9645\u6709\u6CA1\u6709\u6536\u5F55\u6216\u5F15\u7528\u8FD9\u4E2A\u7F51\u7AD9\uFF0C\u9700\u8981\u53E6\u5916\u6838\u5B9E\u3002</p></details>` : ""}
  </section>
  ${tasks.length ? `<section class="section" id="tasks"><div class="section-head"><h2>\u5177\u4F53\u95EE\u9898\u4E0E\u4FEE\u6539\u5EFA\u8BAE</h2><p>\u6839\u636E ${checks.length} \u9879\u68C0\u67E5\u6574\u7406\u51FA ${tasks.length} \u9879\u884C\u52A8\u5EFA\u8BAE</p></div>
  ${tasks.map((task, index) => {
    const level = levels[task.priority];
    const related = task.checkIds.map((id) => byId.get(id)).filter(Boolean);
    return `<article class="task" id="task-${index + 1}" data-level="${level.label}">
    <div class="task-top"><span class="badge ${level.color}">${level.label}</span><span class="task-no">${String(index + 1).padStart(2, "0")}</span></div>
    <h3>${esc(task.title)}</h3><p class="task-desc">${esc(task.finding)}</p>
    ${task.impact ? `<div class="impact"><b>\u53EF\u80FD\u5F71\u54CD</b><p>${esc(task.impact)}</p></div>` : ""}
    <div class="plain-action"><b>\u5EFA\u8BAE\u600E\u4E48\u505A</b><p>${esc(task.action)}</p>${task.owner ? `<p class="owner">\u5EFA\u8BAE\u4EA4\u7ED9${esc(task.owner)}</p>` : ""}</div>
    <details class="tech"${index === 0 ? " open" : ""}><summary>\u67E5\u770B\u68C0\u6D4B\u4F9D\u636E\u4E0E\u5B8C\u6210\u6807\u51C6 <span aria-hidden="true">\uFF0B</span></summary><div class="task-detail">
    <div><h4>\u9010\u9879\u8BF4\u660E</h4><ol class="check-steps">${related.map((check) => {
      const item = explain2(check);
      const action = ["issue", "advice"].includes(check.status) && item.action;
      return `<li class="check-step"><h5><a href="#check-${checks.indexOf(check) + 1}">${esc(item.title)}</a></h5>
      <dl><dt>\u68C0\u67E5\u53D1\u73B0</dt><dd>${esc(item.finding)}</dd>
      ${action ? `<dt>\u600E\u4E48\u6539</dt><dd>${esc(action)}</dd>` : ""}</dl></li>`;
    }).join("")}</ol></div>
    ${task.acceptance ? `<div class="accept"><h4>\u5B8C\u6210\u6807\u51C6</h4><p>${esc(task.acceptance)}</p></div>` : ""}
    ${related.map((check) => draftsFor(check, esc)).join("")}
    </div></details></article>`;
  }).join("")}</section>` : ""}
  ${passed.length ? `<section class="section" id="foundation"><div class="section-head"><h2>\u68C0\u67E5\u901A\u8FC7</h2></div>
  <div class="base-grid">${passed.slice(0, 4).map((check) => {
    const item = explain2(check);
    return `<div class="base-card"><h3><span>\u2713</span>${esc(item.title)}</h3><p>${esc(item.finding)}</p></div>`;
  }).join("")}</div></section>` : ""}
  <section class="section" id="evidence"><div class="section-head"><h2>\u68C0\u67E5\u660E\u7EC6</h2></div>
  <p class="source-intro">\u5171 ${checks.length} \u9879\u68C0\u67E5${counts ? `\uFF1A<b>${counts}</b>` : ""}\u3002</p>
  ${checks.length ? `<div class="check-panel">
<details class="appendix" id="check-list"><summary>\u67E5\u770B\u5168\u90E8 ${checks.length} \u9879\u68C0\u67E5\u7ED3\u679C <span class="check-list-open">\u5C55\u5F00</span><span class="check-list-close">\u6536\u8D77</span></summary>
  ${checks.map((check, index) => {
    const item = explain2(check);
    const status = statuses[check.status];
    return `<details class="record ${status.css}" id="check-${index + 1}"><summary><code>${esc(check.id)}</code><span>${esc(item.title)}</span><span class="record-status">${status.label}</span></summary>
      <p>${esc(item.finding)}</p>${item.action && ["issue", "advice"].includes(check.status) ? `<p>${esc(item.action)}</p>` : ""}
      ${check.pageUrl ? `<p>\u76F8\u5173\u9875\u9762\uFF1A${link2(check.pageUrl)}</p>` : ""}${draftsFor(check, esc)}</details>`;
  }).join("")}</details>
  <button class="check-toggle" id="check-toggle" type="button" aria-controls="check-list">\u5168\u90E8\u5C55\u5F00</button></div>` : ""}
  </section>
  <footer class="footer"><span>\u7F51\u7AD9\u4F53\u68C0\u62A5\u544A</span><span>${esc(hostFor(result))} \xB7 ${esc(dateText)}</span></footer></main></div>
  <div class="toast" role="status" hidden></div>`;
}

// src/readiness.mjs
var READINESS_RULES = [
  { id: "accessible", dimension: 0, weight: 0.5, source: "program", meaning: "\u672C\u6B21\u9996\u9875\u6210\u529F\u8FD4\u56DE\u53EF\u89E3\u6790 HTML" },
  { id: "extractable", dimension: 0, weight: 0.5, source: "program", meaning: "\u539F\u59CB HTML \u53EF\u63D0\u53D6\u5B9E\u9645\u6587\u672C\uFF0C\u4E0D\u4EE3\u8868\u5DF2\u9A8C\u8BC1 JS \u9875\u9762\u5B8C\u6574\u6027" },
  { id: "indexDeclaration", dimension: 1, weight: 0.5, source: "program", meaning: "\u672C\u6B21\u901A\u7528/Googlebot \u9875\u9762\u6307\u4EE4\u53CA\u53EF\u5224\u65AD\u7684 robots \u58F0\u660E\u6CA1\u6709\u663E\u5F0F\u963B\u65AD\u9996\u9875\uFF0C\u6587\u4EF6 404/410 \u4E3A\u672A\u58F0\u660E\u89C4\u5219\uFF1B\u4E0D\u4EE3\u8868\u5B9E\u9645\u5DF2\u6536\u5F55\u6216\u6240\u6709 AI \u722C\u866B\u83B7\u51C6\u8BBF\u95EE" },
  { id: "topic", dimension: 1, weight: 0.5, source: "model", meaning: "\u6807\u9898\u4E0E\u9996\u9875\u4E3B\u9898\u548C\u5B9E\u9645\u7528\u9014\u4E00\u81F4\u3001\u660E\u786E\uFF0C\u6CA1\u6709\u660E\u663E\u5806\u780C\u6216\u5938\u5927" },
  { id: "audience", dimension: 2, weight: 0.4, source: "model", meaning: "\u80FD\u7406\u89E3\u9762\u5411\u8C01\u3001\u89E3\u51B3\u4EC0\u4E48\u9700\u6C42\uFF1B\u4E2A\u4EBA\u7AD9\u6309\u8BFB\u8005\u76EE\u7684\u5224\u65AD" },
  { id: "offer", dimension: 2, weight: 0.3, source: "model", meaning: "\u6309\u5F53\u524D\u9875\u9762\u7528\u9014\u5224\u65AD\u6838\u5FC3\u670D\u52A1\u3001\u4EA7\u54C1\u3001\u5185\u5BB9\u8303\u56F4\u6216\u4F5C\u54C1\u662F\u5426\u8BF4\u660E\u6E05\u695A\uFF1B\u5217\u8868\u4E0D\u8981\u6C42\u6587\u7AE0\u5168\u6587" },
  { id: "questions", dimension: 2, weight: 0.3, source: "model", meaning: "\u56DE\u7B54\u4E0E\u672C\u7AD9\u76EE\u6807\u76F8\u5173\u7684\u9009\u62E9\u3001\u4F7F\u7528\u6216\u4E0B\u4E00\u6B65\u95EE\u9898\uFF0C\u4E0D\u5F3A\u5236 FAQ \u5F62\u5F0F" },
  { id: "identity", dimension: 3, weight: 0.6, source: "model", meaning: "\u4F01\u4E1A/\u54C1\u724C/\u4F5C\u8005\u7B49\u4E3B\u4F53\u53CA\u5176\u4E1A\u52A1\u5173\u7CFB\u6E05\u695A\uFF0C\u4E0D\u8981\u6C42\u4E2A\u4EBA\u7AD9\u5177\u5907\u4F01\u4E1A\u8D44\u8D28" },
  { id: "support", dimension: 3, weight: 0.4, source: "model", meaning: "\u91CD\u8981\u4E3B\u5F20\u6709\u9002\u5408\u8BE5\u7AD9\u7684\u8BF4\u660E\u6216\u53EF\u89C1\u4F9D\u636E\uFF0C\u4E0D\u6838\u9A8C\u7ECF\u8425\u6216\u6750\u6599\u771F\u5B9E\u6027" },
  { id: "specificFacts", dimension: 4, weight: 0.5, source: "model", meaning: "\u6709\u9002\u5408\u5F53\u524D\u7528\u9014\u7684\u5177\u4F53\u8BF4\u660E\u3001\u4E8B\u5B9E\u6216\u6761\u4EF6\uFF1B\u5217\u8868\u53EF\u4F9D\u636E\u5185\u5BB9\u63CF\u8FF0\u548C\u6458\u8981\uFF0C\u4E0D\u63A8\u65AD\u672A\u8BFB\u53D6\u6587\u7AE0\u8D28\u91CF\uFF0C\u4E0D\u5F3A\u5236\u516C\u5F00\u4EF7\u683C\u548C\u4FDD\u5BC6\u53C2\u6570" },
  { id: "traceability", dimension: 4, weight: 0.5, source: "model", meaning: "\u5F53\u524D\u53EF\u89C1\u8BF4\u660E\u80FD\u5B9A\u4F4D\u5230\u4E3B\u4F53\u3001\u6BB5\u843D\u6216\u6E05\u695A\u7684\u5185\u5BB9\u5165\u53E3\uFF0C\u65F6\u6548\u4E3B\u5F20\u6709\u5FC5\u8981\u65E5\u671F\u6216\u51FA\u5904\uFF1B\u5165\u53E3\u5B58\u5728\u4E0D\u8BC1\u660E\u5185\u9875\u5185\u5BB9\u771F\u5B9E" }
];
function computeReadiness(result, analysis) {
  const page = result.pages[0];
  const content = page?.parsed?.contentEvidence;
  const contextReady = analysis?.readiness?.access === "content" && Boolean(content) && Boolean(page.parsed) && !page.error && page.status >= 200 && page.status < 300;
  const model = new Map((analysis?.readiness?.criteria ?? []).map((criterion) => [criterion.id, criterion]));
  const converted = { met: 1, partial: 0.5, notMet: 0, unknown: null };
  const source = result.observations ?? result.checks;
  const sourceKey = result.observations ? "observations" : "checks";
  const detail = source.find((check) => check.id === "E04-DETAIL");
  const robots = source.find((check) => check.id === "E03");
  const criteria = READINESS_RULES.map((rule) => {
    let value = null;
    let evidence = [];
    let finding = "\u8BC1\u636E\u6216\u4E0A\u4E0B\u6587\u4E0D\u8DB3\uFF0C\u672A\u8BC4\u5206";
    if (contextReady && rule.source === "program") {
      if (rule.id === "accessible") {
        value = page.status >= 200 && page.status < 300 && !page.error ? 1 : null;
        evidence = [{ path: "/pages/0/status" }];
        finding = "\u4F9D\u636E\u672C\u6B21\u9996\u9875\u54CD\u5E94\uFF0C\u4E0D\u4EE3\u8868\u6D4F\u89C8\u5668\u6216\u771F\u5B9E\u722C\u866B\u8BBF\u95EE";
      } else if (rule.id === "extractable") {
        value = content.regions.some((region) => region.text.trim()) || page.parsed.text?.trim() ? 1 : null;
        evidence = [{ path: "/pages/0/parsed/contentEvidence/regions" }];
        finding = "\u4EC5\u4F9D\u636E\u539F\u59CB HTML \u6587\u672C\u53EF\u63D0\u53D6\u6027\uFF0C\u4E0D\u8BC1\u660E\u9875\u9762\u6E32\u67D3\u5B8C\u6574";
      } else if (detail?.evidence?.googlebot) {
        const decision = robots?.evidence?.decisions?.find((decision2) => decision2.agent === "googlebot");
        const readable = robots && robots.status !== "unverified" && decision;
        const absent = robots && !robots.evidence.error && [404, 410].includes(robots.evidence.status);
        value = detail.evidence.googlebot.noindex ? 0 : readable ? decision.allowed ? 1 : 0 : absent ? 1 : null;
        evidence = [{ path: `/${sourceKey}/${source.indexOf(detail)}/evidence` }];
        if (robots) {
          evidence.push({ path: `/${sourceKey}/${source.indexOf(robots)}/evidence` });
        }
        finding = "\u53EA\u8BC4\u4EF7\u9996\u9875\u663E\u5F0F\u963B\u65AD\u7EBF\u7D22\uFF1Brobots \u7F3A\u5931\u4E0D\u81EA\u52A8\u6263\u5206\uFF0C\u9519\u8BEF\u6216\u4E0D\u5B8C\u6574\u89C4\u5219\u4FDD\u7559\u672A\u77E5\uFF0C\u4E0D\u7B49\u4E8E\u5DF2\u9A8C\u8BC1\u722C\u866B\u6216 AI \u5F15\u7528";
      }
    } else if (contextReady && rule.source === "model") {
      const supplied = model.get(rule.id);
      if (supplied) {
        value = converted[supplied.status];
        evidence = supplied.evidence;
        finding = supplied.finding;
      }
    }
    return { ...rule, value, evidence, finding };
  });
  const dimensions = SCORE_DIMENSIONS.ai.map(([name], index) => {
    const rules = criteria.filter((criterion) => criterion.dimension === index);
    const known = rules.filter((criterion) => criterion.value !== null);
    const coverage = known.reduce((sum, criterion) => sum + criterion.weight, 0);
    const score = coverage >= 0.8 ? known.reduce((sum, criterion) => sum + criterion.value * criterion.weight * 100, 0) / coverage : null;
    return { name, score, coverage };
  });
  return {
    status: contextReady && dimensions.every((dimension) => dimension.score !== null) ? "ready" : "pending",
    ruleVersion: "ai-readiness-homepage-v1",
    scope: "\u9996\u9875\u9759\u6001\u4E0E\u5185\u5BB9\u51C6\u5907\u5EA6\uFF0C\u4E0D\u662F\u5B9E\u9645 AI \u6536\u5F55\u7387\u6216\u5F15\u7528\u6982\u7387",
    dimensions,
    criteria
  };
}

// src/analysis.mjs
var STATUSES = /* @__PURE__ */ new Set(["pass", "issue", "advice", "unverified"]);
var CONTENT_CHECKS = /* @__PURE__ */ new Set(["C01", "C02", "B01", "G05"]);
function text2(value, field, limit) {
  if (typeof value !== "string" || !value.trim() || value.length > limit) {
    throw new Error(`${field} \u9700\u8981\u975E\u7A7A\u6587\u672C\uFF0C\u6700\u591A ${limit} \u5B57\u7B26`);
  }
  return value.trim();
}
function evidenceAt(result, pointer) {
  if (typeof pointer !== "string" || !/^\/(pages|files|checks|observations)\//u.test(pointer)) {
    throw new Error("\u8BC1\u636E\u5FC5\u987B\u6307\u5411\u539F\u59CB pages\u3001files\u3001checks \u6216 observations \u6570\u636E");
  }
  let value = result;
  for (const encoded of pointer.slice(1).split("/")) {
    const key = encoded.replace(/~1/g, "/").replace(/~0/g, "~");
    if (!value || typeof value !== "object" || !Object.hasOwn(value, key)) {
      throw new Error(`\u8BC1\u636E\u8DEF\u5F84\u4E0D\u5B58\u5728 ${pointer}`);
    }
    value = value[key];
  }
  return value;
}
function validateAnalysis(result, input) {
  if (input?.schemaVersion !== 1 || input.resultId !== result.id) {
    throw new Error("\u5206\u6790\u5FC5\u987B\u5BF9\u5E94\u5F53\u524D\u68C0\u6D4B\u7F16\u53F7\u53CA\u683C\u5F0F\u7248\u672C");
  }
  const summary = text2(input.summary, "summary", 1500);
  if (!Array.isArray(input.items) || input.items.length > 100) {
    throw new Error("items \u9700\u8981\u6700\u591A\u4E00\u767E\u9879\u7684\u6570\u7EC4");
  }
  const checkIds = new Set(result.checks.map((check) => check.id));
  const seen = /* @__PURE__ */ new Set();
  const items = input.items.map((item) => {
    if (!item || typeof item !== "object") {
      throw new Error("\u5206\u6790\u9879\u76EE\u5FC5\u987B\u4E3A\u5BF9\u8C61");
    }
    const checkId = text2(item.checkId, "checkId", 50);
    if (result.presentationVersion === "consolidated-v1" && !checkIds.has(checkId)) {
      throw new Error("\u65B0\u7248\u672C\u53EA\u5206\u6790 checks \u4E2D\u7684\u5408\u5E76\u9879\u76EE\uFF0C\u4E0D\u518D\u8FFD\u52A0\u91CD\u590D\u7684\u65E7\u53EF\u9009\u8BC4\u4EF7");
    }
    if (!checkIds.has(checkId) && !CONTENT_CHECKS.has(checkId) || seen.has(checkId)) {
      throw new Error(`\u672A\u77E5\u6216\u91CD\u590D\u7684\u5206\u6790\u9879 ${checkId}`);
    }
    seen.add(checkId);
    if (!STATUSES.has(item.status)) {
      throw new Error(`\u65E0\u6548\u5206\u6790\u72B6\u6001 ${checkId}`);
    }
    const needsChange = item.status === "unverified" ? null : item.status !== "pass";
    if (item.needsChange !== needsChange) {
      throw new Error(`\u662F\u5426\u8C03\u6574\u4E0E\u5206\u6790\u72B6\u6001\u4E0D\u4E00\u81F4 ${checkId}`);
    }
    if (!Array.isArray(item.evidence) || !item.evidence.length || item.evidence.length > 8) {
      throw new Error(`\u6BCF\u9879\u5206\u6790\u9700\u8981\u4E00\u81F3\u516B\u6761\u8BC1\u636E ${checkId}`);
    }
    const evidence = item.evidence.map((reference) => {
      const value = evidenceAt(result, reference?.path);
      if (reference.quote === void 0) {
        return { path: reference.path };
      }
      const quote = text2(reference.quote, "quote", 2e3);
      const content = typeof value === "string" ? value : JSON.stringify(value);
      if (!content.includes(quote)) {
        throw new Error(`\u8BC1\u636E\u6458\u5F55\u4E0E\u8D44\u6599\u4E0D\u4E00\u81F4 ${checkId}`);
      }
      return { path: reference.path, quote };
    });
    const recommendation = item.recommendation ?? "";
    if (typeof recommendation !== "string" || recommendation.length > 3e3) {
      throw new Error("\u5EFA\u8BAE\u6587\u672C\u6700\u591A\u4E09\u5343\u5B57\u7B26");
    }
    if (["issue", "advice"].includes(item.status) && !recommendation.trim()) {
      throw new Error(`\u6539\u5584\u9879\u9700\u8981\u5177\u4F53\u5EFA\u8BAE ${checkId}`);
    }
    let draft;
    if (item.draft !== void 0) {
      if (!["D15", "D-STRUCTURE", "D-TYPE"].includes(checkId) || !item.draft || typeof item.draft !== "object") {
        throw new Error("\u7ED3\u6784\u5316\u8349\u7A3F\u53EA\u5141\u8BB8\u7528\u4E8E\u7ED3\u6784\u5316\u9002\u7528\u5EFA\u8BAE\u9879");
      }
      const serialized = JSON.stringify(item.draft.data);
      if (!serialized || serialized.length > 16e3 || !item.draft.data || typeof item.draft.data !== "object") {
        throw new Error("\u8349\u7A3F\u9700\u8981\u4E0D\u8D85\u8FC7 16000 \u5B57\u7B26\u7684 JSON \u5BF9\u8C61\u6216\u5BF9\u8C61\u6570\u7EC4");
      }
      const inspected = inspectJsonLd([{ validJson: true, data: item.draft.data }]);
      if (inspected.issues.length || inspected.truncated) {
        throw new Error("\u8349\u7A3F\u5B58\u5728\u57FA\u7840\u7ED3\u6784\u5F02\u5E38\u6216\u8D85\u51FA\u68C0\u67E5\u8303\u56F4");
      }
      if (!Array.isArray(item.draft.missingFacts) || item.draft.missingFacts.length > 20) {
        throw new Error("\u8349\u7A3F missingFacts \u9700\u8981\u6700\u591A\u4E8C\u5341\u9879\u7684\u6570\u7EC4");
      }
      draft = {
        data: item.draft.data,
        missingFacts: item.draft.missingFacts.map((value) => text2(value, "missingFacts", 300)),
        status: "pending-confirmation",
        validation: "\u4EC5\u9A8C\u8BC1 JSON \u548C\u57FA\u7840\u8282\u70B9\u5F62\u72B6\uFF0C\u4E8B\u5B9E\u3001\u9002\u7528\u6027\u53CA\u5B8C\u6574\u5C5E\u6027\u9700\u786E\u8BA4\uFF1B\u5C1A\u672A\u90E8\u7F72"
      };
    }
    return {
      checkId,
      status: item.status,
      needsChange,
      title: text2(item.title, "title", 120),
      finding: text2(item.finding, "finding", 3e3),
      recommendation: recommendation.trim(),
      evidence,
      ...draft ? { draft } : {}
    };
  });
  for (const id of checkIds) {
    if (!seen.has(id)) {
      throw new Error(`\u5206\u6790\u9057\u6F0F\u5DF2\u91C7\u96C6\u68C0\u67E5 ${id}`);
    }
  }
  const normalized = { schemaVersion: 1, resultId: result.id, summary, items };
  if (input.headline !== void 0) {
    const headline = text2(input.headline, "headline", 160);
    if (/[\r\n]/u.test(headline)) throw new Error("\u4E00\u53E5\u8BDD\u7ED3\u8BBA\u9700\u8981\u5355\u884C\u6587\u672C");
    normalized.headline = headline;
  }
  if (input.tasks !== void 0) {
    if (!Array.isArray(input.tasks) || input.tasks.length > 12) {
      throw new Error("\u6574\u6539\u4EFB\u52A1\u9700\u8981\u6700\u591A\u5341\u4E8C\u9879\u7684\u6570\u7EC4");
    }
    const statusById = new Map(items.map((item) => [item.checkId, item.status]));
    const used = /* @__PURE__ */ new Set();
    normalized.tasks = input.tasks.map((task, taskIndex) => {
      const taskLabel = `\u7B2C ${taskIndex + 1} \u4E2A\u6574\u6539\u4EFB\u52A1`;
      if (!task || !["fix", "verify", "improve", "optional"].includes(task.priority)) {
        throw new Error(`${taskLabel}\u9700\u8981\u6709\u6548\u4F18\u5148\u7EA7`);
      }
      if (!Array.isArray(task.checkIds) || !task.checkIds.length || task.checkIds.length > 12) {
        throw new Error(`${taskLabel}\u9700\u8981\u5F15\u7528\u672C\u6B21\u4E00\u81F3\u5341\u4E8C\u6761\u4E0D\u540C\u7684\u68C0\u67E5`);
      }
      const unknown = task.checkIds.filter((id) => !statusById.has(id));
      if (unknown.length) {
        throw new Error(`${taskLabel}\u5F15\u7528\u672C\u6B21\u672A\u5206\u6790\u7684\u68C0\u67E5 ${unknown.join(", ")}`);
      }
      const duplicated = task.checkIds.filter((id, index) => task.checkIds.indexOf(id) !== index);
      if (duplicated.length) {
        throw new Error(`${taskLabel}\u5F15\u7528\u4E86\u91CD\u590D\u7684\u68C0\u67E5 ${[...new Set(duplicated)].join(", ")}`);
      }
      const actionable = task.checkIds.filter((id) => ["issue", "advice"].includes(statusById.get(id)));
      const relevant = task.priority === "verify" ? task.checkIds.filter((id) => statusById.get(id) !== "pass") : actionable;
      if (!relevant.length) {
        throw new Error(`${taskLabel}\u6CA1\u6709\u53EF\u5904\u7406\u6216\u5F85\u6838\u67E5\u7684\u68C0\u67E5\uFF08${task.checkIds.join(", ")} \u5F53\u524D\u4E3A pass\uFF1Bverify \u9700\u8981\u975E pass\uFF09`);
      }
      const reused = relevant.filter((id) => used.has(id));
      if (reused.length) {
        throw new Error(`${taskLabel}\u91CD\u590D\u4EA4\u529E ${reused.join(", ")}\uFF1B\u540C\u4E00\u68C0\u67E5\u53EA\u80FD\u51FA\u73B0\u5728\u4E00\u4E2A\u4EFB\u52A1\u4E2D`);
      }
      relevant.forEach((id) => used.add(id));
      return {
        priority: task.priority,
        checkIds: task.checkIds,
        title: text2(task.title, "\u4EFB\u52A1\u6807\u9898", 120),
        finding: text2(task.finding, "\u4EFB\u52A1\u53D1\u73B0", 600),
        impact: text2(task.impact, "\u4EFB\u52A1\u5F71\u54CD", 600),
        action: text2(task.action, "\u4EFB\u52A1\u5EFA\u8BAE", 800),
        owner: text2(task.owner, "\u5EFA\u8BAE\u6267\u884C\u89D2\u8272", 80),
        acceptance: text2(task.acceptance, "\u4EFB\u52A1\u5B8C\u6210\u6807\u51C6", 800)
      };
    });
  }
  if (input.overview !== void 0) {
    const keys = ["access", "content", "identity", "action"];
    if (!input.overview || typeof input.overview !== "object" || Array.isArray(input.overview) || Object.keys(input.overview).some((key) => !keys.includes(key))) {
      throw new Error("\u62A5\u544A\u6982\u89C8\u5305\u542B\u65E0\u6548\u680F\u76EE");
    }
    normalized.overview = Object.fromEntries(Object.entries(input.overview).map(([key, entry]) => {
      if (!entry || !Array.isArray(entry.checkIds) || !entry.checkIds.length || entry.checkIds.length > 8 || entry.checkIds.some((id) => !seen.has(id))) {
        throw new Error("\u62A5\u544A\u6982\u89C8\u9700\u8981\u5F15\u7528\u672C\u6B21\u4E00\u81F3\u516B\u6761\u68C0\u67E5");
      }
      return [key, {
        title: text2(entry.title, "\u6982\u89C8\u7ED3\u8BBA", 90),
        finding: text2(entry.finding, "\u6982\u89C8\u8BF4\u660E", 240),
        checkIds: entry.checkIds
      }];
    }));
  }
  if (input.priorityIds !== void 0) {
    if (!Array.isArray(input.priorityIds) || input.priorityIds.length > 5 || new Set(input.priorityIds).size !== input.priorityIds.length) {
      throw new Error("priorityIds \u9700\u8981\u6700\u591A\u4E94\u4E2A\u4E0D\u91CD\u590D\u7684\u68C0\u67E5\u7F16\u53F7");
    }
    for (const id of input.priorityIds) {
      if (!items.some((item) => item.checkId === id && ["issue", "advice"].includes(item.status))) {
        throw new Error("\u4F18\u5148\u5EFA\u8BAE\u5FC5\u987B\u5F15\u7528\u672C\u6B21\u5DF2\u4FDD\u5B58\u7684\u6539\u5584\u9879");
      }
    }
    normalized.priorityIds = input.priorityIds;
  }
  if (input.readiness !== void 0) {
    const readiness = input.readiness;
    if (!readiness || !["enterprise", "personal", "blog", "portfolio", "unknown"].includes(readiness.siteType) || !["content", "limited", "unknown"].includes(readiness.access)) {
      throw new Error("readiness \u9700\u8981\u6709\u6548\u7F51\u7AD9\u7C7B\u578B\u548C\u53EF\u8BFB\u8303\u56F4");
    }
    const modelIds = new Set(READINESS_RULES.filter((rule) => rule.source === "model").map((rule) => rule.id));
    const seenCriteria = /* @__PURE__ */ new Set();
    if (!Array.isArray(readiness.criteria) || readiness.criteria.length > modelIds.size) {
      throw new Error("readiness.criteria \u8D85\u51FA\u5F53\u524D\u8BC4\u5206\u89C4\u5219\u8303\u56F4");
    }
    const criteria = readiness.criteria.map((criterion) => {
      if (!criterion || !modelIds.has(criterion.id) || seenCriteria.has(criterion.id) || !["met", "partial", "notMet", "unknown"].includes(criterion.status)) {
        throw new Error("\u65E0\u6548\u6216\u91CD\u590D\u7684\u8BC4\u5206\u51C6\u5219\uFF0C\u7A0B\u5E8F\u4E8B\u5B9E\u51C6\u5219\u4E0D\u80FD\u7531\u6A21\u578B\u63D0\u4F9B");
      }
      seenCriteria.add(criterion.id);
      return { id: criterion.id, status: criterion.status, finding: text2(criterion.finding, "\u51C6\u5219 finding", 2e3), evidence: supportingEvidence(result, criterion.evidence) };
    });
    normalized.readiness = {
      siteType: readiness.siteType,
      access: readiness.access,
      finding: text2(readiness.finding, "\u4E0A\u4E0B\u6587 finding", 2e3),
      evidence: supportingEvidence(result, readiness.evidence),
      criteria
    };
  }
  const llmsItem = input.items.find((item) => item.checkId === "T-CONTENT");
  if (llmsItem?.textDraft !== void 0) {
    const content = text2(llmsItem.textDraft?.content, "llms.txt \u8349\u7A3F", 2e4);
    if (!/^#\s+\S/mu.test(content) || !Array.isArray(llmsItem.textDraft.missingFacts) || llmsItem.textDraft.missingFacts.length > 20) {
      throw new Error("llms \u8349\u7A3F\u9700\u6709\u6807\u9898\u548C\u6700\u591A\u4E8C\u5341\u9879\u5F85\u8865\u8D44\u6599");
    }
    const allowed = /* @__PURE__ */ new Set([result.inputUrl, ...result.pages.map((page) => page.finalUrl), ...result.pages.flatMap((page) => page.parsed?.links?.map((link2) => link2.url) ?? []), ...result.pages.flatMap((page) => page.parsed?.contentEvidence?.links?.filter((link2) => link2.kind === "web").map((link2) => link2.target) ?? [])]);
    for (const check of result.checks) {
      if (check.id === "T-CONTENT") {
        for (const link2 of [...check.evidence?.llms?.links ?? [], ...check.evidence?.llmsFull?.links ?? []]) {
          allowed.add(link2.url);
        }
      }
    }
    for (const link2 of content.matchAll(/\[[^\]]*\]\(([^\s)]+)\)/gu)) {
      if (!allowed.has(link2[1])) {
        throw new Error("llms \u8349\u7A3F\u5F15\u7528\u4E86\u672A\u53D6\u5F97\u58F0\u660E\u4F9D\u636E\u7684\u94FE\u63A5");
      }
    }
    normalized.items.find((item) => item.checkId === "T-CONTENT").textDraft = {
      content,
      missingFacts: llmsItem.textDraft.missingFacts.map((value) => text2(value, "\u5F85\u8865\u8D44\u6599", 300)),
      status: "pending-confirmation",
      validation: "\u4EC5\u6821\u9A8C\u6807\u9898\u3001\u5927\u5C0F\u53CA Markdown \u94FE\u63A5\u6765\u81EA\u5DF2\u53D6\u8BC1\u58F0\u660E\uFF0C\u4E8B\u5B9E\u548C\u5185\u5BB9\u4ECD\u5F85\u786E\u8BA4\uFF1B\u5C1A\u672A\u90E8\u7F72"
    };
  }
  return normalized;
}
function supportingEvidence(result, references) {
  if (!Array.isArray(references) || !references.length || references.length > 8) {
    throw new Error("\u4E0A\u4E0B\u6587\u53CA\u8BC4\u5206\u51C6\u5219\u9700\u8981\u4E00\u81F3\u516B\u6761\u771F\u5B9E\u8BC1\u636E");
  }
  return references.map((reference) => {
    const value = evidenceAt(result, reference?.path);
    if (reference.quote === void 0) {
      return { path: reference.path };
    }
    const quote = text2(reference.quote, "quote", 2e3);
    const source = typeof value === "string" ? value : JSON.stringify(value);
    if (!source.includes(quote)) {
      throw new Error("\u8BC4\u5206\u8BC1\u636E\u6458\u5F55\u4E0E\u8D44\u6599\u4E0D\u4E00\u81F4");
    }
    return { path: reference.path, quote };
  });
}
function reportChecks(result) {
  if (!result.analysis) {
    return result.checks;
  }
  const analysis = validateAnalysis(result, result.analysis);
  const original = new Map(result.checks.map((check) => [check.id, check]));
  return analysis.items.map((item) => ({
    ...original.get(item.checkId),
    id: item.checkId,
    pageUrl: original.get(item.checkId)?.pageUrl ?? result.pages[0]?.finalUrl ?? result.inputUrl,
    title: item.title,
    status: item.status,
    modelAnalysis: item
  }));
}

// src/report.mjs
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}
function link(value, label = value) {
  try {
    const url = new URL(value);
    if (!["http:", "https:"].includes(url.protocol)) return escapeHtml(label);
    return `<a href="${escapeHtml(url.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)}</a>`;
  } catch {
    return escapeHtml(label);
  }
}
function statusCounts(checks) {
  const counts = { pass: 0, issue: 0, advice: 0, unverified: 0 };
  for (const check of checks) {
    if (!Object.hasOwn(counts, check.status)) throw new Error("\u68C0\u6D4B\u7ED3\u679C\u5305\u542B\u672A\u77E5\u72B6\u6001");
    counts[check.status] += 1;
  }
  return counts;
}
function explain(check) {
  if (check.modelAnalysis) return { title: check.modelAnalysis.title, finding: check.modelAnalysis.finding, action: check.modelAnalysis.recommendation };
  const data = check.evidence ?? {};
  const present = check.status === "pass";
  const unavailable = check.status === "unverified";
  if (check.id === "P-PERFORMANCE") {
    return { title: check.title, finding: "\u5DF2\u53D6\u5F97\u5355\u6B21\u6587\u6863\u8BF7\u6C42\u53CA\u76F4\u63A5\u8D44\u6E90\u58F0\u660E\uFF0C\u9875\u9762\u5B9E\u9645\u52A0\u8F7D\u4E0E\u6E32\u67D3\u6027\u80FD\u5C1A\u672A\u6D4B\u91CF\u3002", action: "" };
  }
  if (check.sourceIds) {
    return { title: check.title, finding: check.evidence?.note || "\u672C\u6B21\u5DF2\u8BB0\u5F55\u76F8\u5173\u58F0\u660E\u53CA\u68C0\u67E5\u8303\u56F4\uFF0C\u5F85\u7ED3\u5408\u7F51\u7AD9\u7528\u9014\u5206\u6790\u3002", action: "" };
  }
  if (["E02", "E03", "E04-DETAIL", "E05-ENTRIES", "E07", "E08-HEADER", "E09", "A07", "A10", "A11-DETAIL", "A12-DETAIL", "A13", "A14-DETAIL", "A15", "U01", "E17-LANG", "E18", "U11", "P13-DECLARED", "P11-DECLARED", "U10", "C-DECISION", "B-ACTION", "G-READINESS", "T-CONTENT"].includes(check.id)) {
    return {
      title: check.title,
      finding: unavailable ? "\u73B0\u6709\u8BC1\u636E\u4E0D\u8DB3\u4EE5\u5B8C\u6210\u8FD9\u9879\u5224\u65AD\uFF0C\u7F3A\u5931\u6216\u53D7\u9650\u60C5\u51B5\u5DF2\u8BB0\u5F55\u3002" : "\u5DF2\u8BB0\u5F55\u672C\u6B21\u9996\u9875\u548C\u6587\u4EF6\u4E2D\u7684\u5B9E\u9645\u89C4\u5219\u6216\u58F0\u660E\uFF0C\u5F85\u7ED3\u5408\u7F51\u7AD9\u7528\u9014\u5206\u6790\u3002",
      action: ""
    };
  }
  if (unavailable) return { title: check.title, finding: "\u672C\u6B21\u672A\u80FD\u5B8C\u6210\u8FD9\u9879\u68C0\u67E5\uFF0C\u5F53\u524D\u8BC1\u636E\u4E0D\u8DB3\u4EE5\u5224\u65AD\u3002", action: "\u8BF7\u786E\u8BA4\u7F51\u7AD9\u53EF\u4EE5\u516C\u5F00\u8BBF\u95EE\uFF0C\u7A0D\u540E\u91CD\u65B0\u68C0\u6D4B\u3002" };
  switch (check.id) {
    case "D03":
      return { title: "\u7ED3\u6784\u5316\u7C7B\u578B\u58F0\u660E", finding: `\u5DF2\u6574\u7406 ${data.nodes?.length ?? 0} \u4E2A\u7ED3\u6784\u5316\u5BF9\u8C61\u53CA\u4E0A\u4E0B\u6587\uFF0C\u8BCD\u6C47\u6709\u6548\u6027\u548C\u9875\u9762\u9002\u7528\u6027\u5C1A\u5F85\u5206\u6790\u3002`, action: "\u6839\u636E\u5B9E\u9645\u58F0\u660E\u53CA\u9996\u9875\u5185\u5BB9\u8BC4\u4EF7\u7C7B\u578B\u7528\u9014\uFF0C\u4E0D\u628A\u7C7B\u578B\u540D\u79F0\u5B58\u5728\u89C6\u4E3A\u9A8C\u8BC1\u901A\u8FC7\u3002" };
    case "D04":
      return { title: "\u7ED3\u6784\u5316\u57FA\u7840\u8282\u70B9\u7ED3\u6784", finding: data.issues?.length ? `\u53D1\u73B0 ${data.issues.length} \u5904\u57FA\u7840\u8282\u70B9\u5F62\u72B6\u5F02\u5E38\uFF0C\u5177\u4F53\u5B57\u6BB5\u8DEF\u5F84\u5DF2\u4FDD\u5B58\u3002` : "\u5DF2\u68C0\u67E5\u672C\u6B21\u53EF\u8BFB\u53D6\u6570\u636E\u7684\u57FA\u7840\u8282\u70B9\u5F62\u72B6\uFF0C\u5B8C\u6574\u8BED\u4E49\u9A8C\u8BC1\u5C1A\u672A\u6267\u884C\u3002", action: data.issues?.length ? "\u6309\u8BC1\u636E\u4E2D\u7684\u5B57\u6BB5\u8DEF\u5F84\u4FEE\u6B63\u5F02\u5E38\uFF0C\u518D\u91CD\u65B0\u68C0\u6D4B\u3002" : "" };
    case "A11":
      return { title: "\u52A0\u5BC6\u8BBF\u95EE\u7684\u6301\u7EED\u4FDD\u62A4", finding: "\u5DF2\u8BB0\u5F55\u7F51\u7AD9\u5BF9\u540E\u7EED\u52A0\u5BC6\u8BBF\u95EE\u7684\u4FDD\u62A4\u914D\u7F6E\u3002", action: "\u8BF7\u7EF4\u62A4\u4EBA\u5458\u786E\u8BA4\u6D4F\u89C8\u5668\u80FD\u6301\u7EED\u4F18\u5148\u4F7F\u7528\u5B89\u5168\u8FDE\u63A5\uFF0C\u5177\u4F53\u7B56\u7565\u6709\u6548\u6027\u5C1A\u5F85\u9A8C\u8BC1\u3002" };
    case "A12":
      return { title: "\u9875\u9762\u5185\u5BB9\u52A0\u8F7D\u4FDD\u62A4", finding: "\u5DF2\u8BB0\u5F55\u7F51\u7AD9\u5BF9\u811A\u672C\u3001\u56FE\u7247\u7B49\u5185\u5BB9\u52A0\u8F7D\u6765\u6E90\u7684\u9650\u5236\u914D\u7F6E\u3002", action: "\u8BF7\u7EF4\u62A4\u4EBA\u5458\u7ED3\u5408\u7B2C\u4E09\u65B9\u7EC4\u4EF6\u8BC4\u4F30\u4FDD\u62A4\u7B56\u7565\uFF0C\u907F\u514D\u5F71\u54CD\u6B63\u5E38\u4E1A\u52A1\u529F\u80FD\u3002" };
    case "A14-MIME":
      return { title: "\u6587\u4EF6\u7C7B\u578B\u5B89\u5168\u4FDD\u62A4", finding: "\u5DF2\u8BB0\u5F55\u7F51\u7AD9\u5BF9\u6D4F\u89C8\u5668\u8BC6\u522B\u6587\u4EF6\u7C7B\u578B\u7684\u4FDD\u62A4\u914D\u7F6E\u3002", action: "\u8BF7\u7EF4\u62A4\u4EBA\u5458\u68C0\u67E5\u76F8\u5173\u4FDD\u62A4\u8BBE\u7F6E\u53CA\u8D44\u6E90\u7C7B\u578B\uFF0C\u5F53\u524D\u5C1A\u672A\u9A8C\u8BC1\u914D\u7F6E\u6709\u6548\u6027\u3002" };
    case "A14-REF":
      return { title: "\u8BBF\u95EE\u6765\u6E90\u4FE1\u606F\u4FDD\u62A4", finding: "\u5DF2\u8BB0\u5F55\u7F51\u7AD9\u5BF9\u5916\u90E8\u8BF7\u6C42\u643A\u5E26\u8BBF\u95EE\u6765\u6E90\u4FE1\u606F\u7684\u914D\u7F6E\u3002", action: "\u8BF7\u7EF4\u62A4\u4EBA\u5458\u7ED3\u5408\u9690\u79C1\u9700\u6C42\u548C\u7EDF\u8BA1\u529F\u80FD\u8BC4\u4F30\u6765\u6E90\u4FE1\u606F\u7B56\u7565\u3002" };
    case "A02":
      return { title: "\u7F51\u7AD9\u80FD\u5426\u6B63\u5E38\u6253\u5F00", finding: present ? "\u672C\u6B21\u8BBF\u95EE\u5DF2\u6210\u529F\u6253\u5F00\u9875\u9762\u3002" : "\u672C\u6B21\u8BBF\u95EE\u6536\u5230\u5F02\u5E38\u54CD\u5E94\uFF0C\u53EF\u80FD\u5F71\u54CD\u8BBF\u5BA2\u67E5\u770B\u5185\u5BB9\u3002", action: present ? "\u7EE7\u7EED\u4FDD\u6301\u9875\u9762\u7A33\u5B9A\u53EF\u8BBF\u95EE\u3002" : "\u8BF7\u7F51\u7AD9\u7EF4\u62A4\u4EBA\u5458\u68C0\u67E5\u8BE5\u9875\u9762\u662F\u5426\u5B58\u5728\u3001\u8BBF\u95EE\u9650\u5236\u53CA\u670D\u52A1\u5668\u72B6\u6001\u3002" };
    case "A05":
      return { title: "\u8BBF\u95EE\u8FDE\u63A5\u662F\u5426\u52A0\u5BC6", finding: present ? "\u9875\u9762\u4F7F\u7528\u6709\u6548\u7684 HTTPS \u52A0\u5BC6\u8FDE\u63A5\u3002" : "\u9875\u9762\u5F53\u524D\u4F7F\u7528\u672A\u52A0\u5BC6\u7684 HTTP \u8FDE\u63A5\u3002", action: present ? "\u4FDD\u6301\u8BC1\u4E66\u81EA\u52A8\u7EED\u671F\uFF0C\u5E76\u786E\u4FDD\u91CD\u8981\u9875\u9762\u4F7F\u7528\u52A0\u5BC6\u8FDE\u63A5\u3002" : "\u914D\u7F6E HTTPS\uFF0C\u8BA9\u8BBF\u5BA2\u901A\u8FC7\u52A0\u5BC6\u8FDE\u63A5\u8BBF\u95EE\u7F51\u7AD9\u3002" };
    case "A06":
      return { title: "\u5B89\u5168\u8BC1\u4E66\u662F\u5426\u6709\u6548", finding: `\u672C\u6B21\u53D6\u5F97\u7684\u8BC1\u4E66\u8DDD\u79BB\u5230\u671F\u7EA6 ${Number(data.remainingDays)} \u5929\u3002`, action: present ? "\u4FDD\u7559\u81EA\u52A8\u7EED\u671F\u673A\u5236\uFF0C\u5B9A\u671F\u5173\u6CE8\u8BC1\u4E66\u72B6\u6001\u3002" : "\u8BF7\u7EF4\u62A4\u4EBA\u5458\u68C0\u67E5\u8BC1\u4E66\u7EED\u671F\uFF0C\u907F\u514D\u5230\u671F\u540E\u51FA\u73B0\u8BBF\u95EE\u8B66\u544A\u3002" };
    case "A09":
      return { title: "\u9875\u9762\u8D44\u6E90\u7684\u52A0\u5BC6\u58F0\u660E", finding: present ? "\u672C\u6B21\u8BFB\u53D6\u7684\u9875\u9762\u4E2D\uFF0C\u672A\u53D1\u73B0\u660E\u786E\u4F7F\u7528\u975E\u52A0\u5BC6\u5730\u5740\u7684\u5DF2\u68C0\u67E5\u8D44\u6E90\u3002" : `\u53D1\u73B0 ${Array.isArray(data) ? data.length : "\u90E8\u5206"} \u4E2A\u8D44\u6E90\u58F0\u660E\u4F7F\u7528\u975E\u52A0\u5BC6\u5730\u5740\u3002`, action: "\u7EDF\u4E00\u56FE\u7247\u3001\u811A\u672C\u7B49\u8D44\u6E90\u7684\u52A0\u5BC6\u8BBF\u95EE\u5730\u5740\uFF0C\u6D4F\u89C8\u5668\u5B9E\u9645\u52A0\u8F7D\u60C5\u51B5\u9700\u53E6\u884C\u9A8C\u8BC1\u3002" };
    case "E10":
      return { title: "\u9875\u9762\u6807\u9898", finding: present ? `\u5F53\u524D\u6807\u9898\u4E3A\u201C${String(data)}\u201D\u3002` : "\u5F53\u524D\u9875\u9762\u7F3A\u5C11\u6709\u6548\u6807\u9898\u3002", action: present ? "\u7ED3\u5408\u4E1A\u52A1\u786E\u8BA4\u6807\u9898\u80FD\u51C6\u786E\u8868\u8FBE\u5F53\u524D\u9875\u9762\u4E3B\u9898\u3002" : "\u8865\u5145\u54C1\u724C\u4E0E\u672C\u9875\u4E1A\u52A1\u4E3B\u9898\uFF0C\u8BA9\u8BBF\u5BA2\u548C\u641C\u7D22\u5DE5\u5177\u66F4\u5BB9\u6613\u7406\u89E3\u9875\u9762\u3002" };
    case "E11":
      return { title: "\u9875\u9762\u7B80\u4ECB", finding: present ? `\u5F53\u524D\u7B80\u4ECB\u4E3A\u201C${data[0]}\u201D\u3002` : "\u5F53\u524D\u9875\u9762\u7F3A\u5C11\u6709\u6548\u7B80\u4ECB\uFF0C\u6216\u5B58\u5728\u591A\u4EFD\u9700\u8981\u786E\u8BA4\u7684\u7B80\u4ECB\u3002", action: "\u7528\u7B80\u6D01\u3001\u5177\u4F53\u7684\u6587\u5B57\u6982\u62EC\u672C\u9875\u63D0\u4F9B\u7684\u4EA7\u54C1\u3001\u670D\u52A1\u6216\u5185\u5BB9\u3002" };
    case "E21":
      return {
        title: "\u5173\u952E\u8BCD\u6807\u7B7E",
        finding: data.totalCount ? `\u9996\u9875\u8BBE\u7F6E\u4E86 ${Number(data.totalCount)} \u4E2A\u5173\u952E\u8BCD\u6761\u76EE\uFF0C\u4F8B\u5982\u201C${(data.keywords ?? []).slice(0, 6).join("\u3001")}\u201D\u3002${data.duplicates?.length ? "\u5176\u4E2D\u6709\u91CD\u590D\u6761\u76EE\u3002" : ""}${data.tagCount > 1 ? "\u9875\u9762\u5B58\u5728\u591A\u4EFD\u5173\u952E\u8BCD\u6807\u7B7E\u3002" : ""}${data.excessive ? "\u914D\u7F6E\u8F83\u591A\u6216\u91CD\u590D\u8F83\u660E\u663E\uFF0C\u5EFA\u8BAE\u786E\u8BA4\u662F\u5426\u9700\u8981\u7CBE\u7B80\u3002" : ""}` : "\u9996\u9875\u672A\u8BBE\u7F6E\u6709\u6548\u7684\u5173\u952E\u8BCD\u6807\u7B7E\u3002",
        action: "\u7ED3\u5408\u4E3B\u8425\u4EA7\u54C1\u3001\u670D\u52A1\u548C\u5730\u533A\u4FDD\u7559\u6709\u610F\u4E49\u7684\u8BCD\uFF0C\u907F\u514D\u91CD\u590D\u5806\u780C\u3002\u7F3A\u5C11\u8BE5\u6807\u7B7E\u672C\u8EAB\u4E0D\u76F4\u63A5\u5F71\u54CD\u672C\u62A5\u544A\u8BC4\u5206\u3002"
      };
    case "E22": {
      const locationNames = { title: "\u6807\u9898", description: "\u7B80\u4ECB", heading: "\u4E3B\u8981\u6807\u9898", body: "\u5DF2\u63D0\u53D6\u6B63\u6587" };
      const samples = (data.usage ?? []).slice(0, 5).map((item) => `\u201C${item.keyword}\u201D${item.foundIn.length ? `\u51FA\u73B0\u5728${item.foundIn.map((name) => locationNames[name]).join("\u3001")}` : "\u5728\u5DF2\u68C0\u67E5\u7684\u6807\u9898\u3001\u7B80\u4ECB\u3001\u4E3B\u8981\u6807\u9898\u548C\u6B63\u6587\u4E2D\u672A\u627E\u5230\u539F\u8BCD"}`);
      return {
        title: "\u9996\u9875\u5173\u952E\u8BCD\u8868\u8FBE",
        finding: samples.length ? `${samples.join("\uFF1B")}\u3002` : `\u53EF\u4ECE\u5F53\u524D\u6807\u9898\u201C${data.title || "\u672A\u8BBE\u7F6E"}\u201D\u53CA\u9996\u9875\u4E3B\u6807\u9898\u68B3\u7406\u4E1A\u52A1\u6838\u5FC3\u8BCD\u3002`,
        action: "\u4F18\u5148\u8BA9\u6807\u9898\u548C\u6B63\u6587\u81EA\u7136\u8868\u8FBE\u4E3B\u8425\u4E1A\u52A1\u3002\u8FD9\u91CC\u53EA\u89C2\u5BDF\u539F\u8BCD\u51FA\u73B0\u4F4D\u7F6E\uFF0C\u540C\u4E49\u8868\u8FBE\u548C\u4E1A\u52A1\u76F8\u5173\u6027\u8FD8\u9700\u7ED3\u5408\u5B9E\u9645\u5185\u5BB9\u786E\u8BA4\u3002"
      };
    }
    case "E13":
      return { title: "\u4E3B\u8981\u5185\u5BB9\u6807\u9898", finding: present ? "\u9875\u9762\u5DF2\u63D0\u4F9B\u4E3B\u8981\u6807\u9898\uFF0C\u4FBF\u4E8E\u8BC6\u522B\u5185\u5BB9\u4E3B\u9898\u3002" : "\u5F53\u524D\u672A\u53D1\u73B0\u6E05\u6670\u7684\u4E00\u7EA7\u4E3B\u6807\u9898\u3002", action: "\u786E\u8BA4\u4E3B\u8981\u6807\u9898\u4E0E\u5B9E\u9645\u4E1A\u52A1\u4E00\u81F4\uFF0C\u5E76\u7528\u5408\u7406\u7684\u5C0F\u6807\u9898\u7EC4\u7EC7\u5185\u5BB9\u3002" };
    case "E08":
      return { title: "\u9875\u9762\u89C4\u8303\u5730\u5740", finding: present ? "\u9875\u9762\u5DF2\u58F0\u660E\u683C\u5F0F\u4E00\u81F4\u7684\u89C4\u8303\u5730\u5740\u3002" : check.status === "issue" ? "\u53D1\u73B0\u65E0\u6548\u6216\u4E92\u76F8\u51B2\u7A81\u7684\u89C4\u8303\u5730\u5740\u58F0\u660E\u3002" : "\u5F53\u524D\u672A\u53D1\u73B0\u89C4\u8303\u5730\u5740\u58F0\u660E\u3002", action: "\u8BF7\u7EF4\u62A4\u4EBA\u5458\u6839\u636E\u9875\u9762\u662F\u5426\u5B58\u5728\u591A\u4E2A\u8BBF\u95EE\u5730\u5740\uFF0C\u786E\u8BA4\u89C4\u8303\u5730\u5740\u914D\u7F6E\u3002" };
    case "E04":
      return { title: "\u641C\u7D22\u5C55\u793A\u9650\u5236", finding: present ? "\u672C\u6B21\u68C0\u67E5\u7684\u901A\u7528\u6307\u4EE4\u4E2D\uFF0C\u672A\u53D1\u73B0\u7981\u6B62\u7D22\u5F15\u7684\u58F0\u660E\u3002" : "\u9875\u9762\u58F0\u660E\u4E86\u7981\u6B62\u641C\u7D22\u7D22\u5F15\uFF0C\u9700\u8981\u786E\u8BA4\u662F\u5426\u7B26\u5408\u9884\u671F\u3002", action: "\u516C\u5F00\u5C55\u793A\u9875\u53EF\u8BF7\u7EF4\u62A4\u4EBA\u5458\u786E\u8BA4\u7D22\u5F15\u8BBE\u7F6E\uFF0C\u79C1\u6709\u9875\u9762\u6309\u5B9E\u9645\u9700\u8981\u4FDD\u7559\u9650\u5236\u3002" };
    case "D01-D02":
      return { title: "\u7ED3\u6784\u5316\u4FE1\u606F", finding: present ? `\u53D1\u73B0 ${Number(data.count)} \u4EFD\u53EF\u89E3\u6790\u7684 JSON-LD \u6807\u8BB0\u3002` : check.status === "issue" ? "\u9875\u9762\u5DF2\u6709\u7ED3\u6784\u5316\u4FE1\u606F\uFF0C\u4F46\u5176\u4E2D\u5B58\u5728\u8BED\u6CD5\u9519\u8BEF\u3002" : "\u5F53\u524D\u9875\u9762\u672A\u53D1\u73B0 JSON-LD \u7ED3\u6784\u5316\u4FE1\u606F\u3002", action: present ? "\u7EE7\u7EED\u6838\u5BF9\u6807\u8BB0\u7C7B\u578B\u3001\u5B57\u6BB5\u53CA\u9875\u9762\u4E8B\u5B9E\u662F\u5426\u4E00\u81F4\uFF0C\u5B8C\u6574\u5C5E\u6027\u9A8C\u8BC1\u5C1A\u672A\u6267\u884C\u3002" : "\u7ED3\u5408\u4F01\u4E1A\u4ECB\u7ECD\u3001\u4EA7\u54C1\u6216\u6587\u7AE0\u7528\u9014\uFF0C\u8865\u5145\u6216\u4FEE\u6B63\u5BF9\u5E94\u7684\u7ED3\u6784\u5316\u4FE1\u606F\u3002" };
    case "E01":
      return { title: "\u641C\u7D22\u8BBF\u95EE\u89C4\u5219\u6587\u4EF6", finding: present ? "\u5DF2\u53D6\u5F97\u7F51\u7AD9\u7684 robots.txt \u6587\u4EF6\u3002" : check.status === "issue" ? "\u8BBF\u95EE\u89C4\u5219\u6587\u4EF6\u8FD4\u56DE\u4E86\u5F02\u5E38\u5185\u5BB9\u3002" : "\u5F53\u524D\u672A\u627E\u5230\u7F51\u7AD9\u7684 robots.txt \u6587\u4EF6\u3002", action: "\u6839\u636E\u9700\u8981\u914D\u7F6E\u641C\u7D22\u6293\u53D6\u89C4\u5219\uFF1B\u5177\u4F53\u722C\u866B\u80FD\u5426\u8BBF\u95EE\u8FD8\u9700\u8FDB\u4E00\u6B65\u68C0\u67E5\u3002" };
    case "E05":
      return { title: "\u7F51\u7AD9\u5185\u5BB9\u5730\u56FE", finding: present ? `\u5DF2\u53D6\u5F97\u53EF\u89E3\u6790\u7684\u7AD9\u70B9\u5730\u56FE\uFF0C\u5176\u4E2D\u5305\u542B ${Number(data.count)} \u4E2A\u6761\u76EE\u3002` : check.status === "issue" ? "\u7AD9\u70B9\u5730\u56FE\u5185\u5BB9\u5B58\u5728\u683C\u5F0F\u6216\u7ED3\u6784\u95EE\u9898\u3002" : "\u5F53\u524D\u672A\u627E\u5230\u7AD9\u70B9\u5730\u56FE\u3002", action: "\u5185\u5BB9\u8F83\u591A\u7684\u7F51\u7AD9\u53EF\u7EF4\u62A4\u7AD9\u70B9\u5730\u56FE\uFF0C\u5E2E\u52A9\u641C\u7D22\u5DE5\u5177\u53D1\u73B0\u91CD\u8981\u9875\u9762\u3002" };
    case "T01-T03":
      return { title: "AI \u5185\u5BB9\u5BFC\u822A\u6587\u4EF6", finding: present ? "\u5DF2\u53D6\u5F97 llms.txt\uFF0C\u5E76\u8BC6\u522B\u5230\u7F51\u7AD9\u4ECB\u7ECD\u6807\u9898\u3002" : check.status === "issue" ? "AI \u5185\u5BB9\u5BFC\u822A\u6587\u4EF6\u8FD4\u56DE\u4E86\u5F02\u5E38\u5185\u5BB9\u3002" : "\u5F53\u524D\u672A\u627E\u5230\u5B8C\u6574\u7684 llms.txt \u5185\u5BB9\u5BFC\u822A\u6587\u4EF6\u3002", action: "\u53EF\u6309\u9700\u8981\u6574\u7406\u4F01\u4E1A\u7B80\u4ECB\u4E0E\u91CD\u8981\u5185\u5BB9\u94FE\u63A5\u3002\u6587\u4EF6\u7684\u5B58\u5728\u4E0E AI \u5B9E\u9645\u5F15\u7528\u5206\u522B\u9A8C\u8BC1\u3002" };
    default:
      return { title: check.title, finding: "\u672C\u6B21\u5DF2\u8BB0\u5F55\u8BE5\u9879\u914D\u7F6E\uFF0C\u662F\u5426\u9700\u8981\u8C03\u6574\u53D6\u51B3\u4E8E\u7F51\u7AD9\u7528\u9014\u3002", action: "\u8BF7\u7EF4\u62A4\u4EBA\u5458\u7ED3\u5408\u73B0\u6709\u529F\u80FD\u8BC4\u4F30\u914D\u7F6E\uFF0C\u5F53\u524D\u5C1A\u672A\u5B8C\u6210\u7B56\u7565\u6709\u6548\u6027\u9A8C\u8BC1\u3002" };
  }
}
async function renderReport(result, templatePath) {
  if (result.schemaVersion !== 1 || !Array.isArray(result.checks) || !Array.isArray(result.pages)) throw new Error("\u4E0D\u652F\u6301\u7684\u68C0\u6D4B\u7ED3\u679C\u683C\u5F0F");
  const template = await readFile(templatePath, "utf8");
  const checks = reportChecks(result);
  const scoring = result.scoring?.ai?.ruleVersion === "ai-readiness-homepage-v1" ? { ...result.scoring, ai: computeReadiness(result, result.analysis) } : result.scoring;
  statusCounts(checks);
  const content = renderWebsiteReport(result, checks, scoring, { esc: escapeHtml, link, explain });
  const controls = /<script id="report-controls">([\s\S]*?)<\/script>/u.exec(template)?.[1];
  if (controls === void 0) throw new Error("\u62A5\u544A\u6A21\u677F\u7F3A\u5C11\u4EA4\u4E92\u811A\u672C");
  const scriptHash = createHash("sha256").update(controls.replace(/\r\n?/gu, "\n")).digest("base64");
  const slots = { SCRIPT_HASH: scriptHash, TITLE: escapeHtml(reportTitle(result)), CONTENT: content };
  return template.replace(/\{\{(SCRIPT_HASH|TITLE|CONTENT)\}\}/gu, (_, key) => slots[key]);
}
async function writeAtomic(path, content) {
  const temporary = `${path}.${randomUUID2()}.tmp`;
  try {
    await writeFile(temporary, content, { flag: "wx" });
    await rename(temporary, path);
  } finally {
    await rm(temporary, { force: true });
  }
}

// src/cli.mjs
import { randomUUID as randomUUID3 } from "node:crypto";

// src/brief.mjs
import { join } from "node:path";
var BRIEF_VERSION = 1;
var OPTIONAL_CONTENT_CHECKS = ["C01", "C02", "B01", "G05"];
function clip(value, limit = 300) {
  if (typeof value !== "string") return value;
  return value.length > limit ? `${value.slice(0, limit)}\u2026` : value;
}
function compact3(value, depth = 0, options = {}) {
  const {
    arrayLimit = 6,
    keyLimit = 20,
    stringLimit = 400,
    maxDepth = 4
  } = options;
  if (value === null || value === void 0) return value;
  const type = typeof value;
  if (type === "string") return clip(value, stringLimit);
  if (type !== "object") return value;
  if (depth >= maxDepth) {
    return Array.isArray(value) ? `[\u6570\u7EC4\uFF0C\u5171 ${value.length} \u9879]` : "[\u5BF9\u8C61]";
  }
  if (Array.isArray(value)) {
    const limit = depth === 0 ? arrayLimit + 2 : arrayLimit;
    const items = value.slice(0, limit).map((item) => compact3(item, depth + 1, options));
    if (value.length > limit) items.push({ truncated: true, total: value.length });
    return items;
  }
  const entries = Object.entries(value);
  const result = {};
  for (const [key, item] of entries.slice(0, keyLimit)) {
    if (key === "components" && Array.isArray(item)) {
      result.components = item.map((part) => ({
        id: part?.id ?? null,
        title: part?.title ?? null,
        status: part?.status ?? null
      }));
      continue;
    }
    result[key] = compact3(item, depth + 1, options);
  }
  if (entries.length > keyLimit) result.truncatedKeys = entries.length - keyLimit;
  return result;
}
function projectImage(image) {
  return {
    index: image?.index,
    src: clip(image?.src, 300),
    url: clip(image?.url, 300),
    altPresent: image?.altPresent,
    alt: clip(image?.alt, 200),
    role: image?.role,
    ariaHidden: image?.ariaHidden,
    ariaLabel: clip(image?.ariaLabel, 200),
    title: clip(image?.title, 200),
    width: image?.width,
    height: image?.height,
    style: clip(image?.style, 300),
    loading: image?.loading,
    decoding: image?.decoding,
    fetchPriority: image?.fetchPriority,
    pictureSources: image?.pictureSources?.length ?? 0,
    container: image?.container ? {
      tag: image.container.tag,
      text: clip(image.container.text, 200),
      ariaLabel: clip(image.container.ariaLabel, 200)
    } : null
  };
}
function projectControl(control) {
  return {
    index: control?.index,
    tag: control?.tag,
    type: control?.type,
    id: control?.id,
    name: control?.name,
    labels: (control?.labels ?? []).slice(0, 5).map((label) => clip(label, 200)),
    ariaLabel: clip(control?.ariaLabel, 200),
    labelledBy: (control?.labelledBy ?? []).slice(0, 5).map((item) => ({
      id: item.id,
      found: item.found,
      text: clip(item.text, 200)
    })),
    text: clip(control?.text, 200),
    alt: clip(control?.alt, 200),
    title: clip(control?.title, 200),
    placeholder: clip(control?.placeholder, 200),
    required: control?.required,
    disabled: control?.disabled,
    nativeValueNameUninspected: control?.nativeValueNameUninspected
  };
}
function staticSummary(facts) {
  if (!facts || typeof facts !== "object") return null;
  const images = Array.isArray(facts.images) ? facts.images : [];
  const controls = Array.isArray(facts.controls) ? facts.controls : [];
  return {
    sourcePath: "/pages/0/parsed/staticFacts",
    imagesPath: "/pages/0/parsed/staticFacts/images",
    controlsPath: "/pages/0/parsed/staticFacts/controls",
    ruleVersion: facts.ruleVersion,
    viewport: compact3(facts.viewport, 0, { arrayLimit: 6, keyLimit: 20, stringLimit: 300 }),
    language: compact3(facts.language, 0, { arrayLimit: 6, keyLimit: 20, stringLimit: 300 }),
    sharing: (facts.sharing ?? []).slice(0, 10).map((item) => ({
      key: item.key,
      content: clip(item.content, 300),
      url: clip(item.url, 300)
    })),
    counts: facts.counts,
    images: {
      total: facts.counts?.images ?? images.length,
      sampled: images.length,
      truncated: facts.imagesTruncated === true,
      altMissingInSampled: images.filter((image) => !image.altPresent).length,
      altEmptyInSampled: images.filter((image) => image.altPresent && !String(image.alt ?? "").trim()).length,
      sample: images.slice(0, 3).map(projectImage)
    },
    controls: {
      total: facts.counts?.controls ?? controls.length,
      sampled: controls.length,
      truncated: facts.controlsTruncated === true,
      sample: controls.slice(0, 3).map(projectControl)
    },
    scope: facts.scope
  };
}
function contentSummary(evidence) {
  if (!evidence || typeof evidence !== "object") return null;
  const links = Array.isArray(evidence.links) ? evidence.links : [];
  const contacts = links.filter((link2) => ["phone", "email"].includes(link2.kind)).slice(0, 20);
  const web = links.filter((link2) => link2.kind === "web").slice(0, 30);
  const other = links.filter((link2) => !["phone", "email", "web"].includes(link2.kind)).slice(0, 20);
  return {
    sourcePath: "/pages/0/parsed/contentEvidence",
    paragraphsPath: "/pages/0/parsed/contentEvidence/paragraphs",
    linksPath: "/pages/0/parsed/contentEvidence/links",
    ruleVersion: evidence.ruleVersion,
    regions: (evidence.regions ?? []).slice(0, 3).map((region) => ({
      tag: region.tag,
      id: region.id,
      role: region.role,
      text: clip(region.text, 600),
      truncated: region.truncated
    })),
    paragraphs: (evidence.paragraphs ?? []).slice(0, 24).map((paragraph) => ({
      tag: paragraph.tag,
      id: paragraph.id,
      text: clip(paragraph.text, 200),
      truncated: paragraph.truncated
    })),
    paragraphCount: (evidence.paragraphs ?? []).length,
    linkSummary: {
      total: links.length,
      web: links.filter((link2) => link2.kind === "web").length,
      phone: links.filter((link2) => link2.kind === "phone").length,
      email: links.filter((link2) => link2.kind === "email").length,
      unsupported: links.filter((link2) => !["phone", "email", "web"].includes(link2.kind)).length
    },
    links: [...contacts, ...web, ...other].slice(0, 30).map((link2) => ({
      tag: link2.tag,
      id: link2.id,
      kind: link2.kind,
      target: clip(link2.target, 300),
      label: clip(link2.label, 160),
      ariaLabel: clip(link2.ariaLabel, 200)
    })),
    buttons: (evidence.buttons ?? []).slice(0, 16).map((button) => ({
      tag: button.tag,
      id: button.id,
      type: button.type,
      label: clip(button.label, 160),
      ariaLabel: clip(button.ariaLabel, 200)
    })),
    accessClues: evidence.accessClues,
    limits: evidence.limits,
    scope: evidence.scope
  };
}
function experienceSummary(facts) {
  if (!facts || typeof facts !== "object") return null;
  const scripts = Array.isArray(facts.scripts) ? facts.scripts : [];
  const stylesheets = Array.isArray(facts.stylesheets) ? facts.stylesheets : [];
  return {
    sourcePath: "/pages/0/parsed/experienceFacts",
    ruleVersion: facts.ruleVersion,
    documentUtf8Bytes: facts.documentUtf8Bytes,
    counts: facts.counts,
    scripts: {
      total: scripts.length,
      parserBlocking: scripts.filter((script) => script.parserBlockingCandidate).length,
      external: scripts.filter((script) => Boolean(script.src)).length,
      inline: scripts.filter((script) => !script.src).length,
      inHead: scripts.filter((script) => script.inHead).length,
      sample: scripts.slice(0, 10).map((script) => ({
        index: script.index,
        src: clip(script.src, 300),
        type: script.type,
        async: script.async,
        defer: script.defer,
        noModule: script.noModule,
        inHead: script.inHead,
        parserBlockingCandidate: script.parserBlockingCandidate,
        inlineUtf8Bytes: script.inlineUtf8Bytes
      }))
    },
    stylesheets: {
      total: stylesheets.length,
      sample: stylesheets.slice(0, 5).map((sheet) => ({
        index: sheet.index,
        href: clip(sheet.href, 300),
        url: clip(sheet.url, 300),
        media: sheet.media
      }))
    },
    inlineLayout: (facts.inlineLayout ?? []).slice(0, 10).map((item) => ({
      tag: item.tag,
      id: item.id,
      style: clip(item.style, 300)
    })),
    inlineStyleElementUtf8Bytes: facts.inlineStyleElementUtf8Bytes,
    inlineStyleAttributeUtf8Bytes: facts.inlineStyleAttributeUtf8Bytes,
    mediaQueryHint: facts.mediaQueryHint,
    truncated: facts.truncated,
    scope: facts.scope
  };
}
function jsonLdSummary(scripts) {
  const list = Array.isArray(scripts) ? scripts : [];
  const types = /* @__PURE__ */ new Set();
  for (const script of list) {
    for (const type of script?.types ?? []) types.add(type);
  }
  return {
    total: list.length,
    validJson: list.filter((script) => script.validJson).length,
    invalid: list.filter((script) => !script.validJson).map((script) => ({
      index: script.index,
      error: clip(script.error, 300)
    })),
    types: [...types].slice(0, 30),
    sample: list.slice(0, 3).map((script) => ({
      index: script.index,
      validJson: script.validJson,
      types: script.types
    }))
  };
}
function pageSummary(page) {
  if (!page || typeof page !== "object") return null;
  const parsed = page.parsed ?? null;
  return {
    requestedUrl: page.requestedUrl,
    finalUrl: page.finalUrl,
    status: page.status,
    error: page.error ?? null,
    headerMs: page.headerMs,
    elapsedMs: page.elapsedMs,
    bytes: page.bytes,
    headers: compact3(page.headers, 0, { arrayLimit: 6, keyLimit: 60, stringLimit: 1e3 }),
    tls: compact3(page.tls, 0, { arrayLimit: 6, keyLimit: 20, stringLimit: 300 }),
    cookies: (page.cookies ?? []).slice(0, 20).map((cookie) => compact3(cookie, 0, { arrayLimit: 4, keyLimit: 20, stringLimit: 200 })),
    redirects: (page.redirects ?? []).slice(0, 20),
    parsed: parsed ? {
      title: parsed.title,
      descriptions: (parsed.descriptions ?? []).slice(0, 5).map((value) => clip(value, 500)),
      keywords: (parsed.keywords ?? []).slice(0, 5).map((value) => clip(value, 500)),
      robots: parsed.robots,
      crawlerRobots: parsed.crawlerRobots,
      headingsPath: "/pages/0/parsed/headings",
      headings: (parsed.headings ?? []).slice(0, 35).map((heading) => ({
        level: heading.level,
        text: clip(heading.text, 200)
      })),
      headingCount: (parsed.headings ?? []).length,
      canonicals: parsed.canonicals,
      linksPath: "/pages/0/parsed/links",
      links: {
        total: (parsed.links ?? []).length,
        truncated: parsed.linksTruncated,
        sample: (parsed.links ?? []).slice(0, 10).map((link2) => ({
          url: clip(link2.url, 300),
          text: clip(link2.text, 200)
        }))
      },
      jsonLd: jsonLdSummary(parsed.jsonLd),
      jsonLdSourcePath: "/pages/0/parsed/jsonLd",
      insecureResources: (parsed.insecureResources ?? []).slice(0, 5),
      forms: (parsed.forms ?? []).slice(0, 10),
      securityForms: {
        total: (parsed.securityForms ?? []).length,
        truncated: parsed.securityFormsTruncated,
        sample: (parsed.securityForms ?? []).slice(0, 2).map((form) => ({
          index: form.index,
          id: form.id,
          method: form.method,
          rawMethod: form.rawMethod,
          target: form.target,
          passwordDeclared: form.passwordDeclared,
          fields: (form.fields ?? []).slice(0, 6),
          fieldsTruncated: form.fieldsTruncated,
          submitOverrides: (form.submitOverrides ?? []).slice(0, 5)
        }))
      },
      staticFacts: staticSummary(parsed.staticFacts),
      contentEvidence: contentSummary(parsed.contentEvidence),
      experienceFacts: experienceSummary(parsed.experienceFacts),
      textPath: "/pages/0/parsed/text",
      text: clip(parsed.text, 4e3),
      textLength: typeof parsed.text === "string" ? parsed.text.length : 0,
      textTruncated: parsed.textTruncated
    } : null
  };
}
function filesSummary(files) {
  if (!files || typeof files !== "object") return null;
  return Object.fromEntries(Object.entries(files).map(([key, file]) => {
    const text3 = typeof file?.text === "string" ? file.text : "";
    return [key, {
      status: file?.status,
      requestedUrl: file?.requestedUrl,
      finalUrl: file?.finalUrl,
      error: file?.error ?? null,
      bytes: file?.bytes,
      elapsedMs: file?.elapsedMs,
      headers: compact3(file?.headers, 0, { arrayLimit: 6, keyLimit: 20, stringLimit: 500 }),
      textPath: `/files/${key}/text`,
      textLength: text3.length,
      text: clip(text3, 700),
      textTruncated: file?.textTruncated,
      textOmitted: file?.textOmitted
    }];
  }));
}
function buildAnalysisBrief(result) {
  const observationIndex = new Map((result.observations ?? []).map((check, index) => [check.id, index]));
  const checks = (result.checks ?? []).map((check, index) => {
    const sourcePaths = (check.sourceIds ?? []).map((id) => observationIndex.has(id) ? `/observations/${observationIndex.get(id)}/evidence` : null).filter(Boolean);
    return {
      id: check.id,
      title: check.title,
      status: check.status,
      pageUrl: check.pageUrl,
      sourceIds: check.sourceIds ?? [],
      sourceEvidencePaths: sourcePaths,
      evidencePath: `/checks/${index}/evidence`,
      evidence: compact3(check.evidence, 0, { arrayLimit: 1, keyLimit: 6, stringLimit: 140, maxDepth: 2 }),
      recommendation: clip(check.recommendation, 200)
    };
  });
  return {
    briefVersion: BRIEF_VERSION,
    generatedAt: (/* @__PURE__ */ new Date()).toISOString(),
    resultId: result.id,
    toolVersion: result.toolVersion,
    presentationVersion: result.presentationVersion,
    inputUrl: result.inputUrl,
    startedAt: result.startedAt,
    finishedAt: result.finishedAt,
    counts: result.counts,
    coverage: result.coverage,
    page: pageSummary(result.pages?.[0]),
    files: filesSummary(result.files),
    checks,
    checkIds: checks.map((check) => check.id),
    optionalContentChecks: OPTIONAL_CONTENT_CHECKS,
    optionalEvidencePaths: {
      C01: "/pages/0/parsed/title",
      C02: "/pages/0/parsed/text",
      B01: "/pages/0/parsed/contentEvidence/links",
      G05: "/pages/0/parsed/text"
    },
    observationCount: (result.observations ?? []).length,
    scoring: result.scoring ? compact3(result.scoring, 0, { arrayLimit: 4, keyLimit: 20, stringLimit: 300, maxDepth: 4 }) : void 0,
    analysis: result.analysis ? {
      summary: clip(result.analysis.summary, 1500),
      itemCount: result.analysis.items?.length ?? 0,
      taskCount: result.analysis.tasks?.length ?? 0,
      headline: clip(result.analysis.headline, 160)
    } : void 0,
    notes: [
      "brief \u662F\u672C\u6B21\u8BC1\u636E\u7684\u5BFC\u822A\u4E0E\u6458\u8981\uFF1B\u5B8C\u6574\u8BC1\u636E\u4ECD\u5728 result.json \u7684 evidencePath \u6307\u5411\u5904\u3002",
      "checks.status \u662F\u91C7\u96C6\u9636\u6BB5\u7684\u521D\u6B65\u72B6\u6001\uFF0C\u6700\u7EC8\u8BC4\u4EF7\u4ECD\u7531\u6A21\u578B\u6309\u672C\u6B21\u89C4\u5219\u548C\u8BC1\u636E\u5F62\u6210\uFF0C\u4E0D\u80FD\u76F4\u63A5\u7167\u6284\u3002",
      "\u5224\u65AD\u4F9D\u636E\u4E0D\u8DB3\u65F6\u6309 evidencePath \u6216 brief \u4E2D\u7684 *Path \u56DE\u8BFB\u539F\u59CB\u8BC1\u636E\uFF0C\u6BCF\u9879\u6700\u591A\u4E00\u6B21\uFF1B\u4E0D\u8981\u901A\u8BFB\u5B8C\u6574 result.json\u3002",
      "\u4E0D\u8981\u636E\u6B64\u63A8\u65AD\u672A\u91C7\u96C6\u7684\u5185\u9875\u3001\u6D4F\u89C8\u5668\u6E32\u67D3\u3001\u5B9E\u9645\u6027\u80FD\u6216 AI \u6536\u5F55\u3002"
    ]
  };
}
async function writeAnalysisBrief(result, directory) {
  const briefPath = join(directory, "analysis-brief.json");
  await writeAtomic(briefPath, `${JSON.stringify(buildAnalysisBrief(result), null, 2)}
`);
  return briefPath;
}

// src/cli.mjs
var HELP = `\u7F51\u7AD9\u57FA\u7840\u6D4B\u8BC4\uFF08Node.js 22+\uFF09
  node scripts/audit.mjs audit <\u7F51\u5740> --output <\u76EE\u5F55> [--pages 1]
  node scripts/audit.mjs brief <result.json>
  node scripts/audit.mjs evidence <result.json> <JSON Pointer> [--output <\u6587\u4EF6>]
  node scripts/audit.mjs init-analysis <result.json> <analysis.json>
  node scripts/audit.mjs validate <result.json> <analysis.json>
  node scripts/audit.mjs analyze <result.json> <analysis.json>
  node scripts/audit.mjs render <result.json>
  --allow-local  \u4EC5\u7528\u4E8E\u660E\u786E\u8981\u6C42\u68C0\u6D4B\u672C\u5730\u7F51\u7AD9\u7684\u60C5\u51B5
\u8F93\u51FA\u72EC\u7ACB\u76EE\u5F55\u4E2D\u7684 report.html\u3001result.json \u4E0E analysis-brief.json\u3002\u4EC5\u68C0\u6D4B\u9996\u9875\u53CA\u7AD9\u70B9\u6587\u4EF6\uFF0C\u4EFB\u52A1\u6700\u591A 90 \u79D2\u3002`;
async function readResult(path) {
  const result = JSON.parse(await readFile2(path, "utf8"));
  if (result.schemaVersion !== 1 || !Array.isArray(result.checks) || !Array.isArray(result.pages)) {
    throw new Error("\u4E0D\u652F\u6301\u7684\u68C0\u6D4B\u7ED3\u679C\u683C\u5F0F");
  }
  return result;
}
function analysisSkeleton(result) {
  return {
    schemaVersion: 1,
    resultId: result.id,
    summary: "",
    items: result.checks.map((check, index) => ({
      checkId: check.id,
      status: check.status,
      needsChange: check.status === "unverified" ? null : check.status !== "pass",
      title: check.title,
      finding: "",
      recommendation: "",
      evidence: [{ path: `/checks/${index}/evidence` }]
    })),
    tasks: []
  };
}
async function saveReport(result, directory, templatePath) {
  const html = await renderReport(result, templatePath);
  await mkdir(directory, { recursive: true });
  const jsonPath = join2(directory, "result.json");
  const htmlPath = join2(directory, "report.html");
  const counts = { pass: 0, issue: 0, advice: 0, unverified: 0 };
  for (const check of reportChecks(result)) counts[check.status] += 1;
  await writeAtomic(jsonPath, `${JSON.stringify(result, null, 2)}
`);
  await writeAtomic(htmlPath, html);
  const navigationDraft = result.analysis?.items.find((item) => item.checkId === "T-CONTENT")?.textDraft;
  if (navigationDraft) {
    await writeAtomic(join2(directory, "llms-suggested.txt"), `${navigationDraft.content}
`);
  }
  let briefPath;
  let briefError;
  try {
    briefPath = await writeAnalysisBrief(result, directory);
  } catch (error) {
    briefError = error.message;
  }
  console.log(JSON.stringify({
    id: result.id,
    htmlPath,
    jsonPath,
    briefPath,
    counts,
    analysisApplied: Boolean(result.analysis),
    aiScoreStatus: result.scoring?.ai?.status ?? "pending",
    ...navigationDraft ? { llmsDraftPath: join2(directory, "llms-suggested.txt") } : {},
    ...briefError ? { briefError } : {}
  }));
}
async function main() {
  const [command, input, ...args] = process.argv.slice(2);
  if (!command || ["--help", "-h"].includes(command)) {
    console.log(HELP);
    return;
  }
  if (!input) throw new Error("\u9700\u8981\u63D0\u4F9B\u7F51\u5740\u6216\u7ED3\u679C\u6587\u4EF6\u8DEF\u5F84");
  const templatePath = fileURLToPath(new URL("../assets/report.html", import.meta.url));
  if (command === "analyze") {
    if (args.length !== 1) throw new Error("analyze \u9700\u8981\u68C0\u6D4B\u7ED3\u679C\u548C\u6A21\u578B\u5206\u6790\u4E24\u4E2A JSON \u6587\u4EF6");
    const sourcePath = resolve(input);
    const result2 = await readResult(sourcePath);
    const draft = JSON.parse(await readFile2(resolve(args[0]), "utf8"));
    const analysis = validateAnalysis(result2, draft);
    const analyzed = { ...result2, analysis, analysisAppliedAt: (/* @__PURE__ */ new Date()).toISOString() };
    if (result2.pages[0]?.parsed?.contentEvidence) {
      analyzed.scoring = { ...result2.scoring, ai: computeReadiness(result2, analysis) };
    }
    await saveReport(analyzed, join2(dirname(sourcePath), `analysis-${randomUUID3()}`), templatePath);
    return;
  }
  if (command === "brief") {
    if (args.length) throw new Error("brief \u4E0D\u63A5\u53D7\u989D\u5916\u53C2\u6570");
    const jsonPath = resolve(input);
    const result2 = await readResult(jsonPath);
    const briefPath = await writeAnalysisBrief(result2, dirname(jsonPath));
    console.log(JSON.stringify({ id: result2.id, briefPath, jsonPath }));
    return;
  }
  if (command === "evidence") {
    if (args.length !== 1 && args.length !== 3) {
      throw new Error("evidence \u9700\u8981\u7ED3\u679C\u6587\u4EF6\u3001JSON Pointer\uFF0C\u53EF\u9009 --output \u6587\u4EF6\u8DEF\u5F84");
    }
    const result2 = await readResult(resolve(input));
    const pointer = args[0];
    let outputPath;
    if (args.length === 3) {
      if (args[1] !== "--output") throw new Error("evidence \u53EA\u63A5\u53D7 --output \u53C2\u6570");
      outputPath = resolve(args[2]);
    }
    const value = evidenceAt(result2, pointer);
    const text3 = `${JSON.stringify(value, null, 2)}
`;
    if (outputPath) {
      await mkdir(dirname(outputPath), { recursive: true });
      await writeAtomic(outputPath, text3);
      console.log(JSON.stringify({ id: result2.id, pointer, evidencePath: outputPath, bytes: Buffer.byteLength(text3) }));
    } else {
      console.log(text3.trimEnd());
    }
    return;
  }
  if (command === "init-analysis") {
    if (args.length !== 1) throw new Error("init-analysis \u9700\u8981\u68C0\u6D4B\u7ED3\u679C\u548C\u5206\u6790\u6587\u4EF6\u4E24\u4E2A JSON \u8DEF\u5F84");
    const sourcePath = resolve(input);
    const result2 = await readResult(sourcePath);
    const analysisPath = resolve(args[0]);
    await mkdir(dirname(analysisPath), { recursive: true });
    await writeAtomic(analysisPath, `${JSON.stringify(analysisSkeleton(result2), null, 2)}
`);
    console.log(JSON.stringify({ id: result2.id, analysisPath, checkIds: result2.checks.map((check) => check.id) }));
    return;
  }
  if (command === "validate") {
    if (args.length !== 1) throw new Error("validate \u9700\u8981\u68C0\u6D4B\u7ED3\u679C\u548C\u5206\u6790\u6587\u4EF6\u4E24\u4E2A JSON \u8DEF\u5F84");
    const result2 = await readResult(resolve(input));
    const draft = JSON.parse(await readFile2(resolve(args[0]), "utf8"));
    try {
      const analysis = validateAnalysis(result2, draft);
      const score = result2.pages[0]?.parsed?.contentEvidence ? computeReadiness(result2, analysis) : null;
      console.log(JSON.stringify({
        valid: true,
        id: result2.id,
        items: analysis.items.length,
        tasks: analysis.tasks?.length ?? 0,
        aiScoreStatus: score?.status ?? "pending"
      }));
    } catch (error) {
      console.log(JSON.stringify({ valid: false, id: result2.id, error: error.message }));
      process.exitCode = 1;
    }
    return;
  }
  if (command === "render") {
    if (args.length) throw new Error("render \u4E0D\u63A5\u53D7\u989D\u5916\u53C2\u6570");
    const jsonPath = resolve(input);
    const result2 = JSON.parse(await readFile2(jsonPath, "utf8"));
    const htmlPath = join2(dirname(jsonPath), "report.html");
    await writeAtomic(htmlPath, await renderReport(result2, templatePath));
    console.log(JSON.stringify({ id: result2.id, htmlPath, jsonPath }));
    return;
  }
  if (command !== "audit") throw new Error("\u672A\u77E5\u547D\u4EE4\uFF0C\u8BF7\u4F7F\u7528 --help \u67E5\u770B\u7528\u6CD5");
  let output;
  let maxPages = 1;
  let allowLocal = false;
  const extraPages = [];
  for (let index = 0; index < args.length; index += 1) {
    const flag = args[index];
    if (flag === "--allow-local") {
      allowLocal = true;
      continue;
    }
    if (!["--output", "--pages", "--page"].includes(flag)) throw new Error(`\u672A\u77E5\u53C2\u6570 ${flag}`);
    const value = args[index + 1];
    if (!value || value.startsWith("--")) throw new Error(`${flag} \u7F3A\u5C11\u53C2\u6570\u503C`);
    index += 1;
    if (flag === "--output") output = resolve(value);
    if (flag === "--pages") maxPages = Number(value);
    if (flag === "--page") extraPages.push(value);
  }
  if (!output) throw new Error("\u5FC5\u987B\u7528 --output \u6307\u5B9A\u62A5\u544A\u4FDD\u5B58\u76EE\u5F55");
  if (maxPages !== 1 || extraPages.length) throw new Error("\u7B2C\u4E00\u7248\u4EC5\u68C0\u6D4B\u9996\u9875\uFF0C\u4E0D\u652F\u6301\u5185\u9875\u68C0\u6D4B");
  const result = await auditWebsite(input, {
    maxPages,
    allowLocal,
    extraPages,
    progress: (message) => console.error(message)
  });
  const directory = join2(output, `${result.startedAt.replace(/[:.]/g, "-")}-${result.id}`);
  await saveReport(result, directory, templatePath);
}
main().catch((error) => {
  console.error(`\u6D4B\u8BC4\u5931\u8D25\uFF1A${error.message}`);
  process.exitCode = 1;
});
