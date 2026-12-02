/* @ds-bundle: {"namespace":"ATWorksUI","components":[{"name":"AtworksRoot","sourcePath":"components/general/AtworksRoot/AtworksRoot.jsx"},{"name":"Avatar","sourcePath":"components/general/Avatar/Avatar.jsx"},{"name":"Button","sourcePath":"components/general/Button/Button.jsx"},{"name":"Chip","sourcePath":"components/general/Chip/Chip.jsx"},{"name":"ChoiceChip","sourcePath":"components/general/ChoiceChip/ChoiceChip.jsx"},{"name":"DisplayHeading","sourcePath":"components/general/DisplayHeading/DisplayHeading.jsx"},{"name":"Eyebrow","sourcePath":"components/general/Eyebrow/Eyebrow.jsx"},{"name":"MemberCard","sourcePath":"components/general/MemberCard/MemberCard.jsx"},{"name":"ProjectCard","sourcePath":"components/general/ProjectCard/ProjectCard.jsx"},{"name":"Section","sourcePath":"components/general/Section/Section.jsx"},{"name":"SelectField","sourcePath":"components/general/SelectField/SelectField.jsx"},{"name":"ServiceCard","sourcePath":"components/general/ServiceCard/ServiceCard.jsx"},{"name":"Tag","sourcePath":"components/general/Tag/Tag.jsx"},{"name":"TagList","sourcePath":"components/general/TagList/TagList.jsx"},{"name":"Terminal","sourcePath":"components/general/Terminal/Terminal.jsx"},{"name":"TextArea","sourcePath":"components/general/TextArea/TextArea.jsx"},{"name":"TextField","sourcePath":"components/general/TextField/TextField.jsx"},{"name":"Timeline","sourcePath":"components/general/Timeline/Timeline.jsx"},{"name":"Window","sourcePath":"components/general/Window/Window.jsx"}],"sourceHashes":{"components/general/AtworksRoot/AtworksRoot.jsx":"222a01d167c9","components/general/AtworksRoot/AtworksRoot.d.ts":"084d8668d9b7","components/general/AtworksRoot/AtworksRoot.prompt.md":"6f3cda186305","components/general/Avatar/Avatar.jsx":"9dec2a33d0c6","components/general/Avatar/Avatar.d.ts":"6a5e7e17d4f8","components/general/Avatar/Avatar.prompt.md":"ebfc02de71d8","components/general/Button/Button.jsx":"cec41d9cb517","components/general/Button/Button.d.ts":"4370b4657dc2","components/general/Button/Button.prompt.md":"8253cac9e243","components/general/Chip/Chip.jsx":"319f0c7beb05","components/general/Chip/Chip.d.ts":"942b8999e320","components/general/Chip/Chip.prompt.md":"cd6f79d89d9e","components/general/ChoiceChip/ChoiceChip.jsx":"4afcc87eee69","components/general/ChoiceChip/ChoiceChip.d.ts":"7340f3895eda","components/general/ChoiceChip/ChoiceChip.prompt.md":"1da8a9c946a8","components/general/DisplayHeading/DisplayHeading.jsx":"b4c561bb8746","components/general/DisplayHeading/DisplayHeading.d.ts":"f1c6f6c5d9b5","components/general/DisplayHeading/DisplayHeading.prompt.md":"c8628d44053f","components/general/Eyebrow/Eyebrow.jsx":"e01710631008","components/general/Eyebrow/Eyebrow.d.ts":"505c3c42ec3f","components/general/Eyebrow/Eyebrow.prompt.md":"14dc4294dd9e","components/general/MemberCard/MemberCard.jsx":"2b8d66f8645e","components/general/MemberCard/MemberCard.d.ts":"a90069ccfa86","components/general/MemberCard/MemberCard.prompt.md":"7d5bc81b2542","components/general/ProjectCard/ProjectCard.jsx":"129871ddc63a","components/general/ProjectCard/ProjectCard.d.ts":"b6170367a4e1","components/general/ProjectCard/ProjectCard.prompt.md":"a7af73fd57b4","components/general/Section/Section.jsx":"687e5c38065a","components/general/Section/Section.d.ts":"627057d88237","components/general/Section/Section.prompt.md":"1382654831ef","components/general/SelectField/SelectField.jsx":"c6500da31f76","components/general/SelectField/SelectField.d.ts":"6a9784d3d467","components/general/SelectField/SelectField.prompt.md":"1631f317aed0","components/general/ServiceCard/ServiceCard.jsx":"60460de1b267","components/general/ServiceCard/ServiceCard.d.ts":"ceb16b4bb967","components/general/ServiceCard/ServiceCard.prompt.md":"8ab01646e39e","components/general/Tag/Tag.jsx":"85f01812ee84","components/general/Tag/Tag.d.ts":"31a6e1ca98ec","components/general/Tag/Tag.prompt.md":"df64e6a08d9d","components/general/TagList/TagList.jsx":"0001dd66bf35","components/general/TagList/TagList.d.ts":"5d739a4525e0","components/general/TagList/TagList.prompt.md":"42fabe027c12","components/general/Terminal/Terminal.jsx":"4d630fc97274","components/general/Terminal/Terminal.d.ts":"bbbab0ba891c","components/general/Terminal/Terminal.prompt.md":"2468ee0a30b5","components/general/TextArea/TextArea.jsx":"3a1330bfb03d","components/general/TextArea/TextArea.d.ts":"f3a847a58b3f","components/general/TextArea/TextArea.prompt.md":"ef7158b58e78","components/general/TextField/TextField.jsx":"baa95c4e2a4b","components/general/TextField/TextField.d.ts":"ae0195b425ac","components/general/TextField/TextField.prompt.md":"b6dc73e1c31f","components/general/Timeline/Timeline.jsx":"00389ba649fd","components/general/Timeline/Timeline.d.ts":"f8c0fb272ab2","components/general/Timeline/Timeline.prompt.md":"9a5243bda129","components/general/Window/Window.jsx":"bc97ca854ef3","components/general/Window/Window.d.ts":"33822e457e9d","components/general/Window/Window.prompt.md":"335e114d67eb"},"inlinedExternals":[],"builtBy":"cc-design-sync"} */
"use strict";
var ATWorksUI = (() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __esm = (fn, res, err) => function __init() {
    if (err) throw err[0];
    try {
      return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
    } catch (e) {
      throw err = [e], e;
    }
  };
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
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
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // <define:import.meta.env>
  var init_define_import_meta_env = __esm({
    "<define:import.meta.env>"() {
    }
  });

  // shim:react-shim
  var require_react_shim = __commonJS({
    "shim:react-shim"(exports, module) {
      init_define_import_meta_env();
      var R = window.React;
      function np(p, k) {
        var o = {};
        for (var x in p) if (x !== "children") o[x] = p[x];
        if (k !== void 0) o.key = k;
        return o;
      }
      function jsx19(t, p, k) {
        var c = p && p.children;
        return c === void 0 ? R.createElement(t, np(p, k)) : R.createElement(t, np(p, k), c);
      }
      function jsxs12(t, p, k) {
        return R.createElement.apply(R, [t, np(p, k)].concat(p.children));
      }
      module.exports = R;
      module.exports.jsx = jsx19;
      module.exports.jsxs = jsxs12;
      module.exports.jsxDEV = function(t, p, k, s) {
        return (s ? jsxs12 : jsx19)(t, p, k);
      };
      module.exports.Fragment = R.Fragment;
    }
  });

  // ui/dist/index.js
  var index_exports = {};
  __export(index_exports, {
    AtworksRoot: () => AtworksRoot,
    Avatar: () => Avatar,
    Button: () => Button,
    Chip: () => Chip,
    ChoiceChip: () => ChoiceChip,
    DisplayHeading: () => DisplayHeading,
    Eyebrow: () => Eyebrow,
    MemberCard: () => MemberCard,
    ProjectCard: () => ProjectCard,
    Section: () => Section,
    SelectField: () => SelectField,
    ServiceCard: () => ServiceCard,
    Tag: () => Tag,
    TagList: () => TagList,
    Terminal: () => Terminal,
    TextArea: () => TextArea,
    TextField: () => TextField,
    Timeline: () => Timeline,
    Window: () => Window
  });
  init_define_import_meta_env();
  var import_jsx_runtime = __toESM(require_react_shim(), 1);
  var import_jsx_runtime2 = __toESM(require_react_shim(), 1);
  var import_react = __toESM(require_react_shim(), 1);
  var import_jsx_runtime3 = __toESM(require_react_shim(), 1);
  var import_jsx_runtime4 = __toESM(require_react_shim(), 1);
  var import_jsx_runtime5 = __toESM(require_react_shim(), 1);
  var import_jsx_runtime6 = __toESM(require_react_shim(), 1);
  var import_jsx_runtime7 = __toESM(require_react_shim(), 1);
  var import_jsx_runtime8 = __toESM(require_react_shim(), 1);
  var import_jsx_runtime9 = __toESM(require_react_shim(), 1);
  var import_react2 = __toESM(require_react_shim(), 1);
  var import_jsx_runtime10 = __toESM(require_react_shim(), 1);
  var import_react3 = __toESM(require_react_shim(), 1);
  var import_jsx_runtime11 = __toESM(require_react_shim(), 1);
  var import_react4 = __toESM(require_react_shim(), 1);
  var import_jsx_runtime12 = __toESM(require_react_shim(), 1);
  var import_react5 = __toESM(require_react_shim(), 1);
  var import_jsx_runtime13 = __toESM(require_react_shim(), 1);
  var import_jsx_runtime14 = __toESM(require_react_shim(), 1);
  var import_jsx_runtime15 = __toESM(require_react_shim(), 1);
  var import_jsx_runtime16 = __toESM(require_react_shim(), 1);
  var import_jsx_runtime17 = __toESM(require_react_shim(), 1);
  var import_jsx_runtime18 = __toESM(require_react_shim(), 1);
  var cx = (...parts) => parts.filter(Boolean).join(" ");
  function AtworksRoot({ background = true, className, style, ...rest }) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: cx("atw-root", className), style: background ? style : { background: "transparent", ...style }, ...rest });
  }
  function Button({ variant = "primary", size = "md", icon, children, className, ...rest }) {
    const cls = cx("atw-btn", variant === "secondary" && "atw-btn--secondary", size === "sm" && "atw-btn--sm", className);
    const content = /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
      children,
      icon
    ] });
    if ("href" in rest && rest.href !== void 0) return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { className: cls, ...rest, children: content });
    const { type = "button", ...btn } = rest;
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type, className: cls, ...btn, children: content });
  }
  function Window({ title, variant = "paper", dashed, tilt, actions, flush, children, className, onPointerMove, onPointerLeave, ...rest }) {
    const ref = (0, import_react.useRef)(null);
    const move = (e) => {
      onPointerMove?.(e);
      const el = ref.current;
      if (!tilt || !el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--atw-ry", ((e.clientX - r.left) / r.width - 0.5) * 14 + "deg");
      el.style.setProperty("--atw-rx", ((e.clientY - r.top) / r.height - 0.5) * -14 + "deg");
    };
    const leave = (e) => {
      onPointerLeave?.(e);
      ref.current?.style.setProperty("--atw-rx", "0deg");
      ref.current?.style.setProperty("--atw-ry", "0deg");
    };
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
      "div",
      {
        ref,
        className: cx("atw-win", variant === "blue" && "atw-win--blue", dashed && "atw-win--dashed", tilt && "atw-tilt", className),
        onPointerMove: move,
        onPointerLeave: leave,
        ...rest,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "atw-win__bar", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("i", { className: "atw-win__light", "aria-hidden": "true" }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("i", { className: "atw-win__light", "aria-hidden": "true" }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("i", { className: "atw-win__light", "aria-hidden": "true" }),
            title != null && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("b", { className: "atw-win__title", children: title }),
            actions && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "atw-win__actions", children: actions })
          ] }),
          flush ? children : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "atw-win__body", children })
        ]
      }
    );
  }
  function DisplayHeading({ as: Tag2 = "h2", size = "lg", className, ...rest }) {
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Tag2, { className: cx("atw-display", `atw-display--${size}`, className), ...rest });
  }
  function Eyebrow({ onDark, className, ...rest }) {
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: cx("atw-eyebrow", onDark && "atw-eyebrow--onDark", className), ...rest });
  }
  function Chip({ selected = false, className, type = "button", ...rest }) {
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type, "aria-pressed": selected, className: cx("atw-chip", className), ...rest });
  }
  function Tag({ className, ...rest }) {
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: cx("atw-tag", className), ...rest });
  }
  function TagList({ tags, className, ...rest }) {
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: cx("atw-tags", className), ...rest, children: tags.map((t) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Tag, { children: t }, t)) });
  }
  function ChoiceChip({ label, type = "checkbox", className, ...rest }) {
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("label", { className: cx("atw-choice", className), children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("input", { type, className: "atw-choice__input", ...rest }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "atw-choice__label", children: label })
    ] });
  }
  function Avatar({ initials, size = "md", className, ...rest }) {
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { "aria-hidden": "true", className: cx("atw-avatar", `atw-avatar--${size}`, className), ...rest, children: initials });
  }
  function TextField({ label, hint, error, className, id, ...rest }) {
    const auto = (0, import_react2.useId)(), fid = id ?? auto, eid = `${fid}-err`;
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("label", { className: cx("atw-field", !!error && "atw-field--invalid", className), htmlFor: fid, children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("span", { children: [
        label,
        hint && /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "atw-field__hint", children: hint })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("input", { id: fid, className: "atw-field__control", "aria-invalid": !!error || void 0, "aria-describedby": error ? eid : void 0, ...rest }),
      error && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { id: eid, className: "atw-field__error", children: error })
    ] });
  }
  function TextArea({ label, hint, error, className, id, ...rest }) {
    const auto = (0, import_react3.useId)(), fid = id ?? auto, eid = `${fid}-err`;
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("label", { className: cx("atw-field", !!error && "atw-field--invalid", className), htmlFor: fid, children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("span", { children: [
        label,
        hint && /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "atw-field__hint", children: hint })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("textarea", { id: fid, className: "atw-field__control", "aria-invalid": !!error || void 0, "aria-describedby": error ? eid : void 0, ...rest }),
      error && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { id: eid, className: "atw-field__error", children: error })
    ] });
  }
  function SelectField({ label, options, hint, className, id, ...rest }) {
    const auto = (0, import_react4.useId)(), fid = id ?? auto;
    return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("label", { className: cx("atw-field", className), htmlFor: fid, children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", { children: [
        label,
        hint && /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(import_jsx_runtime12.Fragment, { children: [
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: "atw-field__hint", children: hint })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("select", { id: fid, className: "atw-field__control", ...rest, children: options.map((o) => typeof o === "string" ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("option", { children: o }, o) : /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("option", { value: o.value, children: o.label }, o.value)) })
    ] });
  }
  function Terminal({ lines, typing = false, speed = 38, className, style, ...rest }) {
    const [text, setText] = (0, import_react5.useState)(typing ? "" : lines.join("\n"));
    (0, import_react5.useEffect)(() => {
      if (!typing || matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setText(lines.join("\n"));
        return;
      }
      let alive = true;
      const wait = (ms) => new Promise((r) => setTimeout(r, ms));
      (async () => {
        while (alive) {
          let out = "";
          for (const line of lines) {
            for (const ch of line) {
              if (!alive) return;
              out += ch;
              setText(out);
              await wait(speed);
            }
            out += "\n";
            setText(out);
            await wait(speed * 10);
          }
          await wait(2600);
        }
      })();
      return () => {
        alive = false;
      };
    }, [typing, speed, lines.join("\n")]);
    return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("pre", { className: cx("atw-term", className), style: { height: `${lines.length * 1.5}em`, boxSizing: "content-box", ...style }, ...rest, children: text });
  }
  function Timeline({ steps, className, style, ...rest }) {
    return /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("ol", { className: cx("atw-timeline", className), style: { "--atw-steps": steps.length, ...style }, ...rest, children: steps.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("li", { className: "atw-timeline__step", children: [
      s.label && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { className: "atw-timeline__label", children: s.label }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("h3", { className: "atw-timeline__title", children: s.title }),
      s.text && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { className: "atw-timeline__text", children: s.text })
    ] }, i)) });
  }
  function ServiceCard({ icon, title, description, action, className, ...rest }) {
    return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(Window, { className: cx("atw-service", className), ...rest, children: [
      icon && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "atw-service__icon", "aria-hidden": "true", children: icon }),
      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(DisplayHeading, { as: "h3", size: "md", children: title }),
      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "atw-service__text", children: description }),
      action && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { children: action })
    ] });
  }
  function ProjectCard({ title, year, summary, tags = [], image, className, type = "button", ...rest }) {
    return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("button", { type, className: cx("atw-win atw-project", className), "aria-label": `Open ${title}`, ...rest, children: [
      /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "atw-win__bar", children: [
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("i", { className: "atw-win__light", "aria-hidden": "true" }),
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("i", { className: "atw-win__light", "aria-hidden": "true" }),
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("i", { className: "atw-win__light", "aria-hidden": "true" }),
        year != null && /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("b", { className: "atw-win__title", children: year })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "atw-project__thumb", children: image ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("img", { src: image, alt: "", loading: "lazy" }) : /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { className: "atw-project__placeholder", children: title.split(" ")[0] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "atw-win__body", children: [
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(DisplayHeading, { as: "h3", size: "md", children: title }),
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("p", { className: "atw-project__summary", children: summary }),
        tags.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(TagList, { tags })
      ] })
    ] });
  }
  function MemberCard({ name, role, initials, className, ...rest }) {
    return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(Window, { title: `${name.toUpperCase()}.EXE`, className: cx("atw-member", className), ...rest, children: [
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Avatar, { initials: initials ?? name.charAt(0), size: "lg" }),
      /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(DisplayHeading, { as: "h3", size: "md", children: name }),
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "atw-member__role", children: role })
      ] })
    ] });
  }
  function Section({ eyebrow, title, intro, tone = "light", children, className, ...rest }) {
    return /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("section", { className: cx("atw-section", tone === "dark" && "atw-section--dark", className), ...rest, children: /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { className: "atw-section__inner", children: [
      (eyebrow || title || intro) && /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("header", { className: "atw-section__header", children: [
        eyebrow && /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(Eyebrow, { onDark: tone === "dark", children: eyebrow }),
        title && /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(DisplayHeading, { children: title }),
        intro && /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("p", { className: "atw-section__intro", children: intro })
      ] }),
      children
    ] }) });
  }
  return __toCommonJS(index_exports);
})();
window.ATWorksUI=ATWorksUI.__dsMainNs?Object.assign({},ATWorksUI,ATWorksUI.__dsMainNs,{__dsMainNs:undefined}):ATWorksUI;
