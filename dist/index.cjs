"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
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

// src/index.ts
var index_exports = {};
__export(index_exports, {
  Accordion: () => Accordion4,
  Button: () => Button2,
  ButtonBlock: () => ButtonBlock,
  Carousel: () => Carousel2,
  Carousel1: () => Carousel1,
  Carousel2: () => Carousel22,
  CarouselBlock: () => CarouselBlock,
  CarouselContent: () => CarouselContent,
  CarouselItem: () => CarouselItem,
  CarouselNext: () => CarouselNext,
  CarouselPrevious: () => CarouselPrevious,
  Columns: () => Columns,
  Container: () => Container,
  DEFAULT_PRESETS: () => DEFAULT_PRESETS,
  Divider: () => Divider,
  GoogleMaps: () => GoogleMaps,
  Heading: () => Heading,
  List: () => List,
  Spacer: () => Spacer,
  TEXT_COLOR_PRESETS: () => TEXT_COLOR_PRESETS,
  Tabs: () => Tabs4,
  UIAccordion: () => Accordion3,
  UIAccordionContent: () => AccordionContent3,
  UIAccordionItem: () => AccordionItem3,
  UIAccordionTrigger: () => AccordionTrigger3,
  UIButton: () => Button,
  UICarousel: () => Carousel,
  buttonVariants: () => buttonVariants,
  createColorPickerField: () => createColorPickerField,
  createImageUploadField: () => createImageUploadField,
  createMapsLocationField: () => createMapsLocationField,
  initialPuckData: () => initialPuckData,
  mapEmbedQuery: () => mapEmbedQuery,
  parseMapsLocation: () => parseMapsLocation,
  puckConfig: () => puckConfig
});
module.exports = __toCommonJS(index_exports);

// src/components/spacer.tsx
var import_jsx_runtime = require("react/jsx-runtime");
var Spacer = {
  label: "Spacer",
  fields: {
    size: {
      type: "select",
      label: "Height",
      options: [
        { label: "Extra Small", value: "xs" },
        { label: "Small", value: "sm" },
        { label: "Medium", value: "md" },
        { label: "Large", value: "lg" },
        { label: "Extra Large", value: "xl" },
        { label: "Huge", value: "2xl" },
        { label: "Section Break", value: "3xl" }
      ]
    },
    divider: {
      type: "select",
      label: "Divider Line",
      options: [
        { label: "None (Empty Space)", value: "none" },
        { label: "Solid Line", value: "solid" },
        { label: "Dashed Line", value: "dashed" },
        { label: "Gradient Glow", value: "gradient" }
      ]
    },
    dividerWidth: {
      type: "select",
      label: "Divider Width",
      options: [
        { label: "Standard Width", value: "content" },
        { label: "Full Width", value: "full" },
        { label: "Compact", value: "compact" }
      ]
    }
  },
  defaultProps: {
    size: "md",
    divider: "none",
    dividerWidth: "content"
  },
  render: ({ size = "md", divider = "none", dividerWidth = "content" }) => {
    const heightMap = {
      "xs": "min-h-[8px] py-1",
      "sm": "min-h-[16px] py-2",
      "md": "min-h-[32px] py-4",
      "lg": "min-h-[48px] py-6",
      "xl": "min-h-[64px] py-8",
      "2xl": "min-h-[96px] py-12",
      "3xl": "min-h-[128px] py-16"
    };
    const widthMap = {
      content: "max-w-7xl mx-auto px-6",
      full: "w-full px-0",
      compact: "max-w-xs mx-auto px-4"
    };
    const currentHeight = heightMap[size] || heightMap.md;
    const currentWidth = widthMap[dividerWidth] || widthMap.content;
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "div",
      {
        className: `w-full flex items-center justify-center transition-all ${currentHeight}`,
        "aria-hidden": "true",
        children: [
          divider === "none" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full h-full pointer-events-none" }),
          divider === "solid" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `w-full ${currentWidth}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full border-t border-border/60" }) }),
          divider === "dashed" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `w-full ${currentWidth}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full border-t border-dashed border-border/80" }) }),
          divider === "gradient" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `w-full ${currentWidth}`, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-full h-px bg-gradient-to-r from-transparent via-lime-500/50 to-transparent" }) })
        ]
      }
    );
  }
};

// src/components/columns.tsx
var import_puck = require("@measured/puck");
var import_jsx_runtime2 = require("react/jsx-runtime");
var Columns = {
  fields: {
    title: {
      type: "text",
      label: "Section Title"
    },
    subtitle: {
      type: "text",
      label: "Subtitle (Optional)"
    },
    headerAlign: {
      type: "radio",
      label: "Title Alignment",
      options: [
        { label: "Left", value: "left" },
        { label: "Center", value: "center" }
      ]
    },
    columns: {
      type: "select",
      label: "Layout",
      options: [
        { label: "1 Column", value: "1" },
        { label: "2 Columns", value: "2" },
        { label: "3 Columns", value: "3" },
        { label: "4 Columns", value: "4" },
        { label: "2 Columns (Wide Left)", value: "split-left-wide" },
        { label: "2 Columns (Wide Right)", value: "split-right-wide" }
      ]
    },
    gap: {
      type: "select",
      label: "Column Gap",
      options: [
        { label: "None", value: "0" },
        { label: "Small", value: "4" },
        { label: "Medium", value: "6" },
        { label: "Large", value: "8" },
        { label: "Extra Large", value: "12" }
      ]
    },
    verticalAlign: {
      type: "select",
      label: "Vertical Alignment",
      options: [
        { label: "Top", value: "start" },
        { label: "Center", value: "center" },
        { label: "Bottom", value: "end" },
        { label: "Stretch", value: "stretch" }
      ]
    },
    paddingY: {
      type: "select",
      label: "Vertical Padding",
      options: [
        { label: "None", value: "none" },
        { label: "Small", value: "sm" },
        { label: "Medium", value: "md" },
        { label: "Large", value: "lg" }
      ]
    },
    maxWidth: {
      type: "select",
      label: "Container Width",
      options: [
        { label: "Standard", value: "6xl" },
        { label: "Wide", value: "7xl" },
        { label: "Compact", value: "4xl" },
        { label: "Full Width", value: "full" }
      ]
    },
    background: {
      type: "select",
      label: "Background",
      options: [
        { label: "Transparent", value: "transparent" },
        { label: "Subtle Card", value: "muted" },
        { label: "Dark Slate", value: "slate" },
        { label: "Dashed Outline", value: "bordered" }
      ]
    }
  },
  defaultProps: {
    title: "",
    subtitle: "",
    headerAlign: "left",
    columns: "3",
    gap: "6",
    verticalAlign: "start",
    paddingY: "md",
    maxWidth: "6xl",
    background: "transparent"
  },
  render: ({
    title,
    subtitle,
    headerAlign = "left",
    columns = "3",
    gap = "6",
    verticalAlign = "start",
    paddingY = "md",
    maxWidth = "6xl",
    background = "transparent"
  }) => {
    const gridColsClass = {
      "1": "grid grid-cols-1",
      "2": "grid grid-cols-1 md:grid-cols-2",
      "3": "grid grid-cols-1 md:grid-cols-3",
      "4": "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
      "split-left-wide": "grid grid-cols-1 md:grid-cols-3",
      "split-right-wide": "grid grid-cols-1 md:grid-cols-3"
    }[columns] || "grid grid-cols-1 md:grid-cols-3";
    const gapClass = {
      "0": "gap-0",
      "4": "gap-4",
      "6": "gap-6",
      "8": "gap-8",
      "12": "gap-12"
    }[gap] || "gap-6";
    const alignClass = {
      "start": "items-start",
      "center": "items-center",
      "end": "items-end",
      "stretch": "items-stretch"
    }[verticalAlign] || "items-start";
    const pyClass = {
      "none": "py-0",
      "sm": "py-4",
      "md": "py-8",
      "lg": "py-16"
    }[paddingY] || "py-8";
    const maxWClass = {
      "6xl": "max-w-7xl",
      "7xl": "max-w-7xl",
      "4xl": "max-w-4xl",
      "full": "max-w-full"
    }[maxWidth] || "max-w-7xl";
    const bgClass = {
      "transparent": "",
      "muted": "bg-muted/40 rounded-sm p-6 sm:p-8 border border-border/40",
      "slate": "bg-[#021024]/80 text-white rounded-sm p-6 sm:p-8 border border-white/10 shadow-xl",
      "bordered": "rounded-sm p-6 sm:p-8 border-2 border-dashed border-border/80"
    }[background] || "";
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      "div",
      {
        className: `w-full mx-auto px-6 ${maxWClass} ${pyClass} [&_[data-puck-dropzone]_.puck-container]:px-0 [&_[data-puck-dropzone]_.puck-container]:py-1 [&_[data-puck-dropzone]_.puck-container]:max-w-full`,
        children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: `${bgClass}`, children: [
          (title || subtitle) && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
            "div",
            {
              className: `mb-8 ${headerAlign === "center" ? "text-center" : "text-left"}`,
              children: [
                title && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h2", { className: "text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground", children: title }),
                subtitle && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { className: "mt-2 text-sm sm:text-base text-muted-foreground max-w-2xl", children: subtitle })
              ]
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: `${gridColsClass} ${gapClass} ${alignClass} w-full`, children: [
            columns === "1" && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "w-full min-w-0", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_puck.DropZone, { zone: "column-1", disallow: ["Hero", "Columns"] }) }),
            columns === "2" && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "w-full min-w-0", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_puck.DropZone, { zone: "column-1", disallow: ["Hero", "Columns"] }) }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "w-full min-w-0", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_puck.DropZone, { zone: "column-2", disallow: ["Hero", "Columns"] }) })
            ] }),
            columns === "3" && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "w-full min-w-0", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_puck.DropZone, { zone: "column-1", disallow: ["Hero", "Columns"] }) }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "w-full min-w-0", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_puck.DropZone, { zone: "column-2", disallow: ["Hero", "Columns"] }) }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "w-full min-w-0", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_puck.DropZone, { zone: "column-3", disallow: ["Hero", "Columns"] }) })
            ] }),
            columns === "4" && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "w-full min-w-0", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_puck.DropZone, { zone: "column-1", disallow: ["Hero", "Columns"] }) }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "w-full min-w-0", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_puck.DropZone, { zone: "column-2", disallow: ["Hero", "Columns"] }) }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "w-full min-w-0", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_puck.DropZone, { zone: "column-3", disallow: ["Hero", "Columns"] }) }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "w-full min-w-0", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_puck.DropZone, { zone: "column-4", disallow: ["Hero", "Columns"] }) })
            ] }),
            columns === "split-left-wide" && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "w-full min-w-0 md:col-span-2", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_puck.DropZone, { zone: "column-1", disallow: ["Hero", "Columns"] }) }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "w-full min-w-0 md:col-span-1", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_puck.DropZone, { zone: "column-2", disallow: ["Hero", "Columns"] }) })
            ] }),
            columns === "split-right-wide" && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "w-full min-w-0 md:col-span-1", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_puck.DropZone, { zone: "column-1", disallow: ["Hero", "Columns"] }) }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "w-full min-w-0 md:col-span-2", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_puck.DropZone, { zone: "column-2", disallow: ["Hero", "Columns"] }) })
            ] })
          ] })
        ] })
      }
    );
  }
};

// src/components/container.tsx
var import_puck4 = require("@measured/puck");

// src/fields/color-picker-field.tsx
var import_puck2 = require("@measured/puck");

// node_modules/lucide-react/dist/esm/createLucideIcon.mjs
var import_react3 = require("react");

// node_modules/lucide-react/dist/esm/shared/src/utils/toKebabCase.mjs
var toKebabCase = (string) => string?.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();

// node_modules/lucide-react/dist/esm/shared/src/utils/toLucideIconData.mjs
function toLucideIconData(iconName, iconNode, aliases = []) {
  if (iconNode == null) {
    throw new Error("[lucide]: iconNode is required when icon name is used");
  }
  return {
    name: toKebabCase(iconName),
    size: 24,
    node: iconNode,
    ...aliases.length > 0 ? { aliases } : {}
  };
}

// node_modules/lucide-react/dist/esm/shared/src/utils/toCamelCase.mjs
var toCamelCase = (string) => {
  let out = "";
  let upperNext = false;
  for (const ch of string) {
    if (ch === "-" || ch === "_" || ch <= " ") {
      upperNext = out.length > 0;
      continue;
    }
    if (out.length === 0) {
      out += ch.toLowerCase();
    } else {
      out += upperNext ? ch.toUpperCase() : ch;
    }
    upperNext = false;
  }
  return out;
};

// node_modules/lucide-react/dist/esm/shared/src/utils/toPascalCase.mjs
var toPascalCase = (string) => {
  const camelCase = toCamelCase(string);
  return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
};

// node_modules/lucide-react/dist/esm/Icon.mjs
var import_react2 = require("react");

// node_modules/lucide-react/dist/esm/shared/src/utils/mergeClasses.mjs
var mergeClasses = (...classes) => classes.filter((className, index, array) => {
  return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
}).join(" ").trim();

// node_modules/lucide-react/dist/esm/shared/src/build/defaultAttributes.mjs
var defaultAttributes = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": 2,
  "stroke-linecap": "round",
  "stroke-linejoin": "round"
};

// node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconNode.mjs
function isDefined(value) {
  return value !== null && value !== void 0;
}
function buildLucideIconNode(icon, params = {}) {
  const attributeNames = params.attributeNames ?? {};
  const getAttributeName = (attributeName) => attributeNames[attributeName] ?? attributeName;
  const viewBoxWidth = icon.size ?? icon.width ?? defaultAttributes["width"];
  const viewBoxHeight = icon.size ?? icon.height ?? defaultAttributes["height"];
  const aliasClassNames = icon.aliases?.filter((alias) => typeof alias === "string" && alias.trim() !== "").map((alias) => `lucide-${alias}`) ?? [];
  const iconClassNames = [...icon.name ? [`lucide-${icon.name}`] : [], ...aliasClassNames];
  const classNamesFromClassName = params.className?.split(" ").filter(Boolean) ?? [];
  const className = params.includeDefaultClasses === false ? mergeClasses(...classNamesFromClassName) : mergeClasses("lucide", ...iconClassNames, ...classNamesFromClassName);
  const calculatedStrokeWidth = params.absoluteStrokeWidth ? Number(params.strokeWidth ?? defaultAttributes["stroke-width"]) * Number(icon.size ?? icon.width ?? defaultAttributes["width"]) / Number(params.size ?? params.width ?? defaultAttributes["width"]) : params.strokeWidth ?? defaultAttributes["stroke-width"];
  const attributes = {
    ...Object.entries(defaultAttributes).reduce((attrs, [attrName, value]) => {
      attrs[getAttributeName(attrName)] = value;
      return attrs;
    }, {}),
    ..."color" in params && params.color && {
      [getAttributeName("stroke")]: params.color
    },
    ..."size" in params && isDefined(params.size) && {
      [getAttributeName("width")]: params.size,
      [getAttributeName("height")]: params.size
    },
    ..."width" in params && isDefined(params.width) && {
      [getAttributeName("width")]: params.width
    },
    ..."height" in params && isDefined(params.height) && {
      [getAttributeName("height")]: params.height
    },
    [getAttributeName("stroke-width")]: calculatedStrokeWidth,
    ...className && {
      [getAttributeName("class")]: className
    },
    [getAttributeName("viewBox")]: `0 0 ${viewBoxWidth} ${viewBoxHeight}`,
    ...params.hasA11yProp === false ? {
      [getAttributeName("aria-hidden")]: "true"
    } : {},
    ..."attributes" in params && params.attributes
  };
  return [
    "svg",
    attributes,
    icon.node.map((child) => {
      const [name, attrs, children] = child;
      const nextAttrs = params.nonScalingStroke ? { [getAttributeName("vector-effect")]: "non-scaling-stroke", ...attrs } : attrs;
      return children ? [name, nextAttrs, children] : [name, nextAttrs];
    })
  ];
}

// node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconForReact.mjs
function buildLucideIconForReact(icon, params = {}) {
  return buildLucideIconNode(icon, {
    ...params,
    attributeNames: {
      ...params.attributeNames,
      class: "className",
      "stroke-width": "strokeWidth",
      "stroke-linecap": "strokeLinecap",
      "stroke-linejoin": "strokeLinejoin",
      "vector-effect": "vectorEffect"
    }
  });
}

// node_modules/lucide-react/dist/esm/shared/src/utils/hasA11yProp.mjs
var hasA11yProp = (props) => {
  for (const prop in props) {
    if (prop.startsWith("aria-") || prop === "role" || prop === "title") {
      return true;
    }
  }
  return false;
};

// node_modules/lucide-react/dist/esm/context.mjs
var import_react = require("react");
var LucideContext = (0, import_react.createContext)({});
var useLucideContext = () => (0, import_react.useContext)(LucideContext);

// node_modules/lucide-react/dist/esm/Icon.mjs
var Icon = (0, import_react2.forwardRef)(
  ({
    color,
    size,
    width,
    height,
    strokeWidth,
    absoluteStrokeWidth,
    nonScalingStroke,
    className = "",
    children,
    iconNode = [],
    icon = {
      node: iconNode,
      aliases: [],
      size: 24
    },
    ...rest
  }, ref) => {
    const {
      size: contextSize = 24,
      strokeWidth: contextStrokeWidth = 2,
      absoluteStrokeWidth: contextAbsoluteStrokeWidth = false,
      nonScalingStroke: contextNonScalingStroke = false,
      color: contextColor = "currentColor",
      className: contextClass = ""
    } = useLucideContext() ?? {};
    const hasAccessibleProp = Boolean(children) || hasA11yProp(rest);
    const [name, svgAttributes, builtIconNode = []] = buildLucideIconForReact(icon, {
      color: color ?? contextColor,
      width: width ?? size ?? contextSize,
      height: height ?? size ?? contextSize,
      strokeWidth: strokeWidth ?? contextStrokeWidth,
      absoluteStrokeWidth: absoluteStrokeWidth ?? contextAbsoluteStrokeWidth,
      nonScalingStroke: nonScalingStroke ?? contextNonScalingStroke,
      className: mergeClasses(contextClass, className),
      hasA11yProp: hasAccessibleProp,
      attributes: rest
    });
    return (0, import_react2.createElement)(
      name,
      {
        ref,
        ...svgAttributes
      },
      [
        ...builtIconNode.map(([tag, attrs]) => (0, import_react2.createElement)(tag, attrs)),
        ...Array.isArray(children) ? children : [children]
      ]
    );
  }
);

// node_modules/lucide-react/dist/esm/createLucideIcon.mjs
function createLucideIcon(iconDataOrName, iconNode = [], aliases = []) {
  const iconData = typeof iconDataOrName === "string" ? toLucideIconData(iconDataOrName, iconNode, aliases) : iconDataOrName;
  const Component = (0, import_react3.forwardRef)(
    ({ className, ...props }, ref) => (0, import_react3.createElement)(Icon, {
      ref,
      icon: iconData,
      className,
      ...props
    })
  );
  if (iconData.name) {
    Component.displayName = toPascalCase(iconData.name);
  }
  return Component;
}

// node_modules/lucide-react/dist/esm/icons/arrow-left.mjs
var __iconData = {
  name: "arrow-left",
  size: 24,
  node: [
    ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
    ["path", { d: "M19 12H5", key: "x3x0zl" }]
  ]
};
__iconData.node;
var ArrowLeft = createLucideIcon(__iconData);

// node_modules/lucide-react/dist/esm/icons/arrow-right.mjs
var __iconData2 = {
  name: "arrow-right",
  size: 24,
  node: [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
  ]
};
__iconData2.node;
var ArrowRight = createLucideIcon(__iconData2);

// node_modules/lucide-react/dist/esm/icons/check.mjs
var __iconData3 = {
  name: "check",
  size: 24,
  node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
};
__iconData3.node;
var Check = createLucideIcon(__iconData3);

// node_modules/lucide-react/dist/esm/icons/chevron-down.mjs
var __iconData4 = {
  name: "chevron-down",
  size: 24,
  node: [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]
};
__iconData4.node;
var ChevronDown = createLucideIcon(__iconData4);

// node_modules/lucide-react/dist/esm/icons/chevron-right.mjs
var __iconData5 = {
  name: "chevron-right",
  size: 24,
  node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]
};
__iconData5.node;
var ChevronRight = createLucideIcon(__iconData5);

// node_modules/lucide-react/dist/esm/icons/external-link.mjs
var __iconData6 = {
  name: "external-link",
  size: 24,
  node: [
    ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
    ["path", { d: "M10 14 21 3", key: "gplh6r" }],
    ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
  ]
};
__iconData6.node;
var ExternalLink = createLucideIcon(__iconData6);

// node_modules/lucide-react/dist/esm/icons/image.mjs
var __iconData7 = {
  name: "image",
  size: 24,
  node: [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
    ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }],
    ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }]
  ]
};
__iconData7.node;
var Image = createLucideIcon(__iconData7);

// node_modules/lucide-react/dist/esm/icons/map-pin.mjs
var __iconData8 = {
  name: "map-pin",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
        key: "1r0f0z"
      }
    ],
    ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }]
  ]
};
__iconData8.node;
var MapPin = createLucideIcon(__iconData8);

// node_modules/lucide-react/dist/esm/icons/map-pinned.mjs
var __iconData9 = {
  name: "map-pinned",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M18 8c0 3.613-3.869 7.429-5.393 8.795a1 1 0 01-1.214 0C9.87 15.429 6 11.613 6 8a6 6 0 0112 0",
        key: "61byd1"
      }
    ],
    [
      "path",
      {
        d: "M4.474 15h-.197a1 1 0 00-.969.753l-1.097 4.35a1.5 1.5 0 001.444 1.898L20.344 22a1.5 1.5 0 001.446-1.897l-1.098-4.35a1 1 0 00-.969-.753h-.197",
        key: "1m5apm"
      }
    ],
    ["circle", { cx: "12", cy: "8", r: "2", key: "1822b1" }]
  ]
};
__iconData9.node;
var MapPinned = createLucideIcon(__iconData9);

// node_modules/lucide-react/dist/esm/icons/palette.mjs
var __iconData10 = {
  name: "palette",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z",
        key: "e79jfc"
      }
    ],
    ["circle", { cx: "13.5", cy: "6.5", r: ".5", fill: "currentColor", key: "1okk4w" }],
    ["circle", { cx: "17.5", cy: "10.5", r: ".5", fill: "currentColor", key: "f64h9f" }],
    ["circle", { cx: "6.5", cy: "12.5", r: ".5", fill: "currentColor", key: "qy21gx" }],
    ["circle", { cx: "8.5", cy: "7.5", r: ".5", fill: "currentColor", key: "fotxhn" }]
  ]
};
__iconData10.node;
var Palette = createLucideIcon(__iconData10);

// node_modules/lucide-react/dist/esm/icons/plus.mjs
var __iconData11 = {
  name: "plus",
  size: 24,
  node: [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "M12 5v14", key: "s699le" }]
  ]
};
__iconData11.node;
var Plus = createLucideIcon(__iconData11);

// node_modules/lucide-react/dist/esm/icons/rotate-ccw.mjs
var __iconData12 = {
  name: "rotate-ccw",
  size: 24,
  node: [
    ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
    ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
  ]
};
__iconData12.node;
var RotateCcw = createLucideIcon(__iconData12);

// node_modules/lucide-react/dist/esm/icons/search.mjs
var __iconData13 = {
  name: "search",
  size: 24,
  node: [
    ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
    ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
  ]
};
__iconData13.node;
var Search = createLucideIcon(__iconData13);

// node_modules/lucide-react/dist/esm/icons/trash.mjs
var __iconData14 = {
  name: "trash",
  size: 24,
  node: [
    ["path", { d: "M10 11v6", key: "nco0om" }],
    ["path", { d: "M14 11v6", key: "outv1u" }],
    ["path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6", key: "miytrc" }],
    ["path", { d: "M3 6h18", key: "d0wm0j" }],
    ["path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2", key: "e791ji" }]
  ],
  aliases: ["trash-2"]
};
__iconData14.node;
var Trash = createLucideIcon(__iconData14);

// node_modules/lucide-react/dist/esm/icons/triangle-alert.mjs
var __iconData15 = {
  name: "triangle-alert",
  size: 24,
  node: [
    [
      "path",
      {
        d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
        key: "wmoenq"
      }
    ],
    ["path", { d: "M12 9v4", key: "juzpu7" }],
    ["path", { d: "M12 17h.01", key: "p32p05" }]
  ],
  aliases: ["alert-triangle"]
};
__iconData15.node;
var TriangleAlert = createLucideIcon(__iconData15);

// node_modules/lucide-react/dist/esm/icons/x.mjs
var __iconData16 = {
  name: "x",
  size: 24,
  node: [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
  ]
};
__iconData16.node;
var X = createLucideIcon(__iconData16);

// src/fields/color-picker-field.tsx
var import_react4 = require("react");

// src/ui/input.tsx
var React = __toESM(require("react"), 1);

// src/utils.ts
var import_clsx = require("clsx");
var import_tailwind_merge = require("tailwind-merge");
function cn(...inputs) {
  return (0, import_tailwind_merge.twMerge)((0, import_clsx.clsx)(inputs));
}

// src/ui/input.tsx
var import_jsx_runtime3 = require("react/jsx-runtime");
var Input = React.forwardRef(
  ({ className, type, ...props }, ref) => {
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
      "input",
      {
        type,
        className: cn(
          "flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-base shadow-xs transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
          className
        ),
        ref,
        ...props
      }
    );
  }
);
Input.displayName = "Input";

// src/fields/color-picker-field.tsx
var import_jsx_runtime4 = require("react/jsx-runtime");
var DEFAULT_PRESETS = [
  { label: "Transparent", value: "transparent" },
  { label: "Pure White", value: "#ffffff" },
  { label: "Light Muted", value: "#f8fafc" },
  { label: "Cool Gray", value: "#e2e8f0" },
  { label: "Lime Dark", value: "#062c2b" },
  { label: "Emerald Dark", value: "#022c22" },
  { label: "Navy Slate", value: "#021024" },
  { label: "Slate Dark", value: "#0f172a" },
  { label: "Zinc Dark", value: "#18181b" },
  { label: "Deep Black", value: "#000000" }
];
var TEXT_COLOR_PRESETS = [
  { label: "Default", value: "" },
  { label: "White", value: "#ffffff" },
  { label: "Black", value: "#000000" },
  { label: "Muted Gray", value: "#64748b" },
  { label: "Dark Slate", value: "#1e293b" },
  { label: "Lime Accent", value: "#84cc16" },
  { label: "Emerald Green", value: "#10b981" },
  { label: "Cyan Blue", value: "#06b6d4" },
  { label: "Amber Yellow", value: "#f59e0b" }
];
function ColorPickerFieldRender({
  value,
  onChange,
  label = "Background Color",
  description = "Pick a color from the palette or enter a HEX code.",
  presets = DEFAULT_PRESETS
}) {
  const colorInputRef = (0, import_react4.useRef)(null);
  const currentColor = value || "transparent";
  const isTransparent = currentColor === "transparent" || !currentColor;
  const pickerColor = isTransparent || !currentColor.startsWith("#") || currentColor.length !== 7 ? "#ffffff" : currentColor;
  const handleHexChange = (e) => {
    onChange(e.target.value);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_puck2.FieldLabel, { label, icon: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Palette, { className: "w-3.5 h-3.5" }), children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "space-y-2.5 pt-1", children: [
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "relative shrink-0", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
          "button",
          {
            type: "button",
            onClick: () => colorInputRef.current?.click(),
            className: "w-9 h-9 rounded-lg border-2 border-border/80 shadow-xs flex items-center justify-center overflow-hidden cursor-pointer transition-colors relative",
            title: "Click to open color picker",
            style: {
              backgroundColor: isTransparent ? "#ffffff" : currentColor,
              backgroundImage: isTransparent ? "linear-gradient(45deg, #e5e7eb 25%, transparent 25%), linear-gradient(-45deg, #e5e7eb 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #e5e7eb 75%), linear-gradient(-45deg, transparent 75%, #e5e7eb 75%)" : "none",
              backgroundSize: "8px 8px",
              backgroundPosition: "0 0, 0 4px, 4px -4px, -4px 0px"
            },
            children: isTransparent ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "w-full h-0.5 bg-red-500 rotate-45 transform" }) : null
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
          "input",
          {
            ref: colorInputRef,
            type: "color",
            value: pickerColor,
            onChange: (e) => onChange(e.target.value),
            className: "absolute inset-0 opacity-0 pointer-events-none w-0 h-0"
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "flex-1 relative", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
        Input,
        {
          type: "text",
          value: currentColor,
          onChange: handleHexChange,
          placeholder: "#ffffff or transparent",
          className: "h-9 text-xs font-mono bg-background"
        }
      ) }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
        "button",
        {
          type: "button",
          onClick: () => onChange("transparent"),
          className: "h-9 px-2.5 rounded-lg border border-border bg-muted/40 hover:bg-muted text-muted-foreground hover:text-foreground text-xs flex items-center gap-1 cursor-pointer transition-colors",
          title: "Reset to transparent",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(RotateCcw, { className: "w-3.5 h-3.5" }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "text-[11px]", children: "Reset" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "space-y-1", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "text-[10px] font-medium text-muted-foreground block", children: "Color Presets:" }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "flex flex-wrap items-center gap-1.5 pt-0.5", children: presets.map((preset) => {
        const active = currentColor === preset.value;
        const presetTransparent = preset.value === "transparent";
        return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
          "button",
          {
            type: "button",
            onClick: () => onChange(preset.value),
            className: `w-6 h-6 rounded-md border flex items-center justify-center transition-all cursor-pointer relative ${active ? " ring-1 scale-110 shadow-xs" : "border-border/70 hover:scale-105 hover:border-foreground/40"}`,
            style: {
              backgroundColor: presetTransparent ? "#ffffff" : preset.value,
              backgroundImage: presetTransparent ? "linear-gradient(45deg, #cbd5e1 25%, transparent 25%), linear-gradient(-45deg, #cbd5e1 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #cbd5e1 75%), linear-gradient(-45deg, transparent 75%, #cbd5e1 75%)" : "none",
              backgroundSize: "6px 6px",
              backgroundPosition: "0 0, 0 3px, 3px -3px, -3px 0px"
            },
            title: preset.label,
            children: [
              presetTransparent && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "w-full h-0.5 bg-red-400 rotate-45 transform" }),
              active && !presetTransparent && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                Check,
                {
                  className: `w-3.5 h-3.5 stroke-3 ${preset.value === "#ffffff" || preset.value === "#f8fafc" || preset.value === "#e2e8f0" ? "text-black" : "text-white"}`
                }
              )
            ]
          },
          preset.value
        );
      }) })
    ] }),
    description && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: "text-[10px] text-muted-foreground/75 leading-tight", children: description })
  ] }) });
}
function createColorPickerField(options = {}) {
  const {
    label = "Background Color",
    description = "Pick a color from the palette or enter a HEX code.",
    presets = DEFAULT_PRESETS
  } = options;
  return {
    type: "custom",
    label,
    render: ({ value, onChange }) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
      ColorPickerFieldRender,
      {
        value,
        onChange,
        label,
        description,
        presets
      }
    )
  };
}

// src/fields/image-upload-field.tsx
var import_puck3 = require("@measured/puck");

// src/ui/button.tsx
var React2 = __toESM(require("react"), 1);
var import_class_variance_authority = require("class-variance-authority");
var import_jsx_runtime5 = require("react/jsx-runtime");
var buttonVariants = (0, import_class_variance_authority.cva)(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 cursor-pointer",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
        outline: "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline"
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-sm px-3 text-xs",
        lg: "h-10 rounded-sm px-8",
        xl: "h-18 rounded-sm px-8",
        icon: "h-9 w-9"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);
var Button = React2.forwardRef(
  ({ className, variant, size, asChild = false, children, ...props }, ref) => {
    const combinedClassName = cn(buttonVariants({ variant, size, className }));
    if (asChild && React2.isValidElement(children)) {
      const child = children;
      return React2.cloneElement(child, {
        ...props,
        ...child.props,
        className: cn(combinedClassName, child.props.className),
        ref
      });
    }
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { className: combinedClassName, ref, ...props, children });
  }
);
Button.displayName = "Button";

// src/fields/image-upload-field.tsx
var import_jsx_runtime6 = require("react/jsx-runtime");
function ImageUploadFieldRender({
  value,
  onChange,
  label = "Image",
  description = "Supports WebP, JPG, PNG, SVG image URLs.",
  placeholder = "https://... or /uploads/..."
}) {
  const handleClear = () => {
    onChange("");
  };
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_puck3.FieldLabel, { label, icon: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Image, { className: "w-3.5 h-3.5" }), children: /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "space-y-3 pt-1", children: [
    value ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "rounded-lg border border-border/80 bg-muted/30 p-2.5 space-y-2.5 shadow-xs", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "relative aspect-video w-full rounded-md overflow-hidden bg-black/10 dark:bg-black/40 border border-border/60 flex items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        "img",
        {
          src: value,
          alt: "Preview",
          className: "w-full h-full object-cover",
          onError: (e) => {
            ;
            e.target.style.opacity = "0.3";
          }
        }
      ) }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "flex items-center justify-between pt-0.5", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
          "a",
          {
            href: value,
            target: "_blank",
            rel: "noreferrer",
            className: "text-[11px] text-primary hover:underline inline-flex items-center gap-1 font-medium truncate max-w-[180px]",
            children: [
              "View full image ",
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(ExternalLink, { className: "w-3 h-3 shrink-0" })
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
          Button,
          {
            type: "button",
            variant: "ghost",
            size: "sm",
            onClick: handleClear,
            className: "h-7 px-2 text-xs text-destructive hover:bg-destructive/10 hover:text-destructive cursor-pointer shrink-0",
            title: "Remove image",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Trash, { className: "w-3.5 h-3.5 mr-1" }),
              "Remove"
            ]
          }
        )
      ] })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "rounded-lg border-2 border-dashed border-border/80 p-3 text-center bg-muted/20 space-y-1", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "w-8 h-8 mx-auto rounded-full  flex items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Image, { className: "w-4 h-4" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "text-xs font-medium text-foreground", children: "No Image Selected" }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "text-[11px] text-muted-foreground", children: "Paste an image link" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "space-y-1.5", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        Input,
        {
          type: "text",
          value: value || "",
          onChange: (e) => onChange(e.target.value),
          placeholder,
          className: "h-8 text-xs bg-background"
        }
      ),
      description && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: "text-[10px] text-muted-foreground/75 leading-tight", children: description })
    ] })
  ] }) });
}
function createImageUploadField(options = {}) {
  const {
    label = "Image",
    description = "Supports WebP, JPG, PNG, SVG image URLs.",
    placeholder = "https://... or /uploads/..."
  } = options;
  return {
    type: "custom",
    label,
    render: ({ value, onChange }) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
      ImageUploadFieldRender,
      {
        value,
        onChange,
        label,
        description,
        placeholder
      }
    )
  };
}

// src/components/container.tsx
var import_jsx_runtime7 = require("react/jsx-runtime");
var getResponsiveGridClass = (cols, mobileCols = "1") => {
  const m = mobileCols === "2" ? "grid-cols-2" : "grid-cols-1";
  switch (cols) {
    case 1:
      return "grid-cols-1";
    case 2:
      return `${m} sm:grid-cols-2`;
    case 3:
      return `${m} sm:grid-cols-2 md:grid-cols-3`;
    case 4:
      return `${m} sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4`;
    case 5:
      return `${m} sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5`;
    case 6:
      return `${m} sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6`;
    case 7:
      return `${m} sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-7`;
    case 8:
      return `${m} sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8`;
    case 9:
      return `${m} sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-9`;
    case 10:
      return `${m} sm:grid-cols-2 md:grid-cols-5 lg:grid-cols-8 xl:grid-cols-10`;
    case 11:
      return `${m} sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-8 xl:grid-cols-11`;
    case 12:
      return `${m} sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-12`;
    default:
      return `${m} sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4`;
  }
};
var Container = {
  fields: {
    widthMode: {
      type: "radio",
      label: "Container Style",
      options: [
        { label: "Full", value: "full-bleed" },
        { label: "Card", value: "contained" }
      ]
    },
    maxWidth: {
      type: "select",
      label: "Maximum Width",
      options: [
        { label: "Full Width", value: "full" },
        { label: "Extra Wide", value: "7xl" },
        { label: "Standard", value: "6xl" },
        { label: "Medium", value: "4xl" },
        { label: "Compact", value: "2xl" }
      ]
    },
    display: {
      type: "radio",
      label: "Layout Display",
      options: [
        { label: "Vertical Stack", value: "block" },
        { label: "Flexible Row", value: "flex" },
        { label: "Grid Columns", value: "grid" }
      ]
    },
    gridColumns: {
      type: "number",
      label: "Desktop Columns",
      min: 1,
      max: 12,
      step: 1
    },
    gridColumnsMobile: {
      type: "radio",
      label: "Mobile Columns",
      options: [
        { label: "1 Column", value: "1" },
        { label: "2 Columns", value: "2" },
        { label: "Same as Desktop", value: "same" }
      ]
    },
    flexDirection: {
      type: "select",
      label: "Direction (Desktop)",
      options: [
        { label: "Horizontal Row", value: "row" },
        { label: "Vertical Column", value: "column" }
      ]
    },
    flexDirectionMobile: {
      type: "radio",
      label: "Direction (Mobile)",
      options: [
        { label: "Vertical Stack (Column)", value: "column" },
        { label: "Horizontal Row", value: "row" },
        { label: "Same as Desktop", value: "same" }
      ]
    },
    reverseOnMobile: {
      type: "radio",
      label: "Reverse Order on Mobile",
      options: [
        { label: "Normal Order", value: false },
        { label: "Reverse Order", value: true }
      ]
    },
    visibility: {
      type: "radio",
      label: "Device Visibility",
      options: [
        { label: "All Devices", value: "all" },
        { label: "Hide on Mobile", value: "hide-mobile" },
        { label: "Hide on Desktop", value: "hide-desktop" }
      ]
    },
    flexWrap: {
      type: "radio",
      label: "Wrap Items",
      options: [
        { label: "Wrap", value: "wrap" },
        { label: "No Wrap", value: "nowrap" }
      ]
    },
    justifyContent: {
      type: "select",
      label: "Horizontal Alignment",
      options: [
        { label: "Left", value: "start" },
        { label: "Center", value: "center" },
        { label: "Right", value: "end" },
        { label: "Space Between", value: "between" }
      ]
    },
    alignItems: {
      type: "select",
      label: "Vertical Alignment",
      options: [
        { label: "Top", value: "start" },
        { label: "Center", value: "center" },
        { label: "Bottom", value: "end" },
        { label: "Stretch", value: "stretch" }
      ]
    },
    gap: {
      type: "select",
      label: "Item Gap",
      options: [
        { label: "None", value: "0" },
        { label: "Extra Small", value: "2" },
        { label: "Small", value: "4" },
        { label: "Medium", value: "6" },
        { label: "Large", value: "8" },
        { label: "Extra Large", value: "12" }
      ]
    },
    backgroundColor: createColorPickerField({
      label: "Background Color"
    }),
    backgroundImage: createImageUploadField({
      label: "Background Image",
      folder: "media"
    }),
    backgroundOverlay: {
      type: "select",
      label: "Image Overlay",
      options: [
        { label: "None", value: "none" },
        { label: "Light (20%)", value: "black-20" },
        { label: "Medium (40%)", value: "black-40" },
        { label: "Dark (60%)", value: "black-60" },
        { label: "Very Dark (80%)", value: "black-80" },
        { label: "Gradient Dark", value: "gradient-luxury" }
      ]
    },
    backgroundSize: {
      type: "select",
      label: "Image Size",
      options: [
        { label: "Cover", value: "cover" },
        { label: "Contain", value: "contain" },
        { label: "Auto", value: "auto" }
      ]
    },
    backgroundPosition: {
      type: "select",
      label: "Image Position",
      options: [
        { label: "Center", value: "center" },
        { label: "Top", value: "top" },
        { label: "Bottom", value: "bottom" }
      ]
    },
    background: {
      type: "select",
      label: "Preset Style",
      options: [
        { label: "None", value: "transparent" },
        { label: "Bordered", value: "bordered" },
        { label: "Dashed Border", value: "dashed" },
        { label: "Subtle Surface", value: "muted" },
        { label: "Card Surface", value: "white" },
        { label: "Dark Slate", value: "slate" },
        { label: "Lime Luxury Gradient", value: "gradient-lime" }
      ]
    },
    paddingY: {
      type: "select",
      label: "Vertical Padding",
      options: [
        { label: "None", value: "none" },
        { label: "Small", value: "sm" },
        { label: "Medium", value: "md" },
        { label: "Large", value: "lg" },
        { label: "Extra Large", value: "xl" }
      ]
    },
    paddingX: {
      type: "select",
      label: "Horizontal Padding",
      options: [
        { label: "None", value: "none" },
        { label: "Small", value: "sm" },
        { label: "Medium", value: "md" },
        { label: "Large", value: "lg" }
      ]
    },
    borderRadius: {
      type: "select",
      label: "Corner Radius",
      options: [
        { label: "Square", value: "none" },
        { label: "Small", value: "sm" },
        { label: "Medium", value: "md" },
        { label: "Large", value: "xl" },
        { label: "Extra Large", value: "2xl" }
      ]
    },
    shadow: {
      type: "select",
      label: "Drop Shadow",
      options: [
        { label: "None", value: "none" },
        { label: "Subtle", value: "sm" },
        { label: "Medium", value: "md" },
        { label: "Floating", value: "xl" }
      ]
    },
    contentAlign: {
      type: "radio",
      label: "Text Alignment",
      options: [
        { label: "Left", value: "left" },
        { label: "Center", value: "center" },
        { label: "Right", value: "right" }
      ]
    }
  },
  resolveFields: (data, { fields }) => {
    const display = data.props.display || "block";
    const resolved = { ...fields };
    if (display === "block") {
      delete resolved.gridColumns;
      delete resolved.gridColumnsMobile;
      delete resolved.flexDirection;
      delete resolved.flexDirectionMobile;
      delete resolved.reverseOnMobile;
      delete resolved.flexWrap;
      delete resolved.justifyContent;
      delete resolved.alignItems;
      delete resolved.gap;
    } else if (display === "grid") {
      delete resolved.flexDirection;
      delete resolved.flexDirectionMobile;
      delete resolved.flexWrap;
      delete resolved.justifyContent;
      delete resolved.alignItems;
    } else if (display === "flex") {
      delete resolved.gridColumns;
      delete resolved.gridColumnsMobile;
    }
    return resolved;
  },
  defaultProps: {
    widthMode: "full-bleed",
    maxWidth: "7xl",
    display: "block",
    gridColumns: 3,
    gridColumnsMobile: "1",
    flexDirection: "row",
    flexDirectionMobile: "column",
    reverseOnMobile: false,
    visibility: "all",
    flexWrap: "wrap",
    justifyContent: "start",
    alignItems: "stretch",
    gap: "6",
    backgroundColor: "transparent",
    backgroundImage: "",
    backgroundOverlay: "none",
    backgroundSize: "cover",
    backgroundPosition: "center",
    background: "transparent",
    paddingY: "md",
    paddingX: "md",
    borderRadius: "none",
    shadow: "none",
    contentAlign: "left"
  },
  render: ({
    widthMode = "full-bleed",
    maxWidth = "7xl",
    display = "block",
    gridColumns = 3,
    gridColumnsMobile = "1",
    flexDirection = "row",
    flexDirectionMobile = "column",
    reverseOnMobile = false,
    visibility = "all",
    flexWrap = "wrap",
    justifyContent = "start",
    alignItems = "stretch",
    gap = "6",
    backgroundColor = "transparent",
    backgroundImage = "",
    backgroundOverlay = "none",
    backgroundSize = "cover",
    backgroundPosition = "center",
    background = "transparent",
    paddingY = "md",
    paddingX = "md",
    borderRadius = "none",
    shadow = "none",
    contentAlign = "left"
  }) => {
    const maxWClass = {
      "full": "max-w-full",
      "7xl": "max-w-7xl",
      "6xl": "max-w-6xl",
      "4xl": "max-w-4xl",
      "2xl": "max-w-2xl"
    }[maxWidth] || "max-w-7xl";
    const pyClass = {
      "none": "py-0",
      "sm": "py-2 sm:py-3 md:py-4",
      "md": "py-6 sm:py-8 md:py-10 lg:py-12",
      "lg": "py-10 sm:py-12 md:py-16 lg:py-20 xl:py-24",
      "xl": "py-12 sm:py-16 md:py-20 lg:py-24 xl:py-32"
    }[paddingY] || "py-6 sm:py-8 md:py-10";
    const pxClass = {
      "none": "px-0",
      "sm": "px-3 sm:px-4 md:px-5",
      "md": "px-4 sm:px-6 md:px-8 lg:px-10",
      "lg": "px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20"
    }[paddingX] || "px-4 sm:px-6 md:px-8";
    const visibilityClass = {
      "all": "",
      "hide-mobile": "hidden md:block",
      "hide-desktop": "block md:hidden"
    }[visibility] || "";
    const borderPresetClass = {
      "transparent": "",
      "muted": "bg-muted/40 text-foreground border border-border/40",
      "white": "bg-card text-card-foreground border border-border/80",
      "slate": "bg-[#021024]/90 text-white border border-white/10 backdrop-blur-md shadow-xl",
      "gradient-lime": "bg-linear-to-br from-[#062c2b] to-[#041f1e] text-white border border-lime-500/20 shadow-xl",
      "bordered": "border border-border/80",
      "dashed": "border-2 border-dashed border-border/80"
    }[background] || "";
    const radiusClass = {
      "none": "rounded-none",
      "sm": "rounded-sm",
      "md": "rounded-md",
      "xl": "rounded-xl",
      "2xl": "rounded-2xl"
    }[borderRadius] || "rounded-none";
    const shadowClass = {
      "none": "",
      "sm": "shadow-xs",
      "md": "shadow-md",
      "xl": "shadow-xl"
    }[shadow] || "";
    const alignClass = {
      "left": "text-left",
      "center": "text-center",
      "right": "text-right"
    }[contentAlign] || "text-left";
    const overlayClass = {
      "none": "",
      "black-20": "bg-black/20",
      "black-40": "bg-black/40",
      "black-60": "bg-black/60",
      "black-80": "bg-black/80",
      "gradient-luxury": "bg-linear-to-t from-black/85 via-black/40 to-black/20"
    }[backgroundOverlay] || "";
    const customStyle = {};
    if (backgroundColor && backgroundColor !== "transparent") {
      customStyle.backgroundColor = backgroundColor;
    }
    if (backgroundImage) {
      customStyle.backgroundImage = `url("${backgroundImage}")`;
      customStyle.backgroundSize = backgroundSize || "cover";
      customStyle.backgroundPosition = backgroundPosition || "center";
      customStyle.backgroundRepeat = "no-repeat";
    }
    const gapClass = {
      "0": "gap-0",
      "2": "gap-2",
      "4": "gap-3 sm:gap-4",
      "6": "gap-4 sm:gap-6 md:gap-8",
      "8": "gap-6 sm:gap-8 md:gap-10",
      "12": "gap-8 sm:gap-12 md:gap-16"
    }[gap] || "gap-4 sm:gap-6";
    const flexWrapClass = flexWrap === "nowrap" ? "flex-nowrap" : "flex-wrap";
    const justifyClass = {
      "start": "justify-start",
      "center": "justify-center",
      "end": "justify-end",
      "between": "justify-between"
    }[justifyContent] || "justify-start";
    const itemsAlignClass = {
      "start": "items-start",
      "center": "items-center",
      "end": "items-end",
      "stretch": "items-stretch"
    }[alignItems] || "items-stretch";
    let layoutClass = "w-full";
    const dropZoneStyle = {};
    if (display === "grid") {
      const cols = Math.max(1, Math.min(12, Number(gridColumns) || 3));
      if (gridColumnsMobile === "same") {
        layoutClass = `grid w-full ${gapClass}`;
        dropZoneStyle.gridTemplateColumns = `repeat(${cols}, minmax(0, 1fr))`;
      } else {
        const responsiveGridClass = getResponsiveGridClass(cols, gridColumnsMobile === "2" ? "2" : "1");
        layoutClass = `grid w-full ${responsiveGridClass} ${gapClass}`;
      }
    } else if (display === "flex") {
      const isDesktopRow = flexDirection === "row";
      const mobDir = flexDirectionMobile === "same" ? flexDirection : flexDirectionMobile;
      let mobileDirClass = mobDir === "column" ? reverseOnMobile ? "flex-col-reverse" : "flex-col" : reverseOnMobile ? "flex-row-reverse" : "flex-row";
      let desktopDirClass = isDesktopRow ? "md:flex-row" : "md:flex-col";
      layoutClass = `flex ${mobileDirClass} ${desktopDirClass} ${flexWrapClass} ${justifyClass} ${itemsAlignClass} ${gapClass} w-full`;
    }
    const resetInnerClass = "[&_[data-puck-dropzone]_.puck-container]:px-0 [&_[data-puck-dropzone]_.puck-container]:py-1 [&_[data-puck-dropzone]_.puck-container]:max-w-full [&_[data-puck-dropzone]]:w-full [&_[data-puck-dropzone]>*]:min-w-0";
    if (widthMode === "contained") {
      return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: `w-full mx-auto px-4 sm:px-6 ${pyClass} ${visibilityClass}`, children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
        "div",
        {
          style: customStyle,
          className: `w-full mx-auto relative overflow-hidden ${maxWClass} ${borderPresetClass} ${pxClass} ${pyClass} ${radiusClass} ${shadowClass} ${alignClass} ${resetInnerClass} transition-all`,
          children: [
            backgroundImage && overlayClass && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: `absolute inset-0 z-0 pointer-events-none ${overlayClass}` }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "relative z-1 w-full", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
              import_puck4.DropZone,
              {
                zone: "default",
                disallow: ["Hero"],
                className: layoutClass,
                style: dropZoneStyle
              }
            ) })
          ]
        }
      ) });
    }
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
      "section",
      {
        style: customStyle,
        className: `w-full relative overflow-hidden ${borderPresetClass} ${pyClass} ${radiusClass} ${shadowClass} ${visibilityClass} transition-all`,
        children: [
          backgroundImage && overlayClass && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: `absolute inset-0 z-0 pointer-events-none ${overlayClass}` }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
            "div",
            {
              className: `w-full mx-auto relative z-1 ${maxWClass} ${pxClass} ${alignClass} ${resetInnerClass}`,
              children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
                import_puck4.DropZone,
                {
                  zone: "default",
                  disallow: ["Hero"],
                  className: layoutClass,
                  style: dropZoneStyle
                }
              )
            }
          )
        ]
      }
    );
  }
};

// src/components/heading.tsx
var import_jsx_runtime8 = require("react/jsx-runtime");
var Heading = {
  label: "Heading",
  fields: {
    text: {
      type: "textarea",
      label: "Heading Text"
    },
    level: {
      type: "select",
      label: "Heading Level",
      options: [
        { label: "H1 - Page Title", value: "h1" },
        { label: "H2 - Section Title", value: "h2" },
        { label: "H3 - Subtitle", value: "h3" },
        { label: "H4 - Small Heading", value: "h4" },
        { label: "H5", value: "h5" },
        { label: "H6", value: "h6" }
      ]
    },
    color: createColorPickerField({
      label: "Text Color",
      description: "Choose a text color or enter a custom HEX value.",
      presets: TEXT_COLOR_PRESETS
    }),
    align: {
      type: "radio",
      label: "Text Alignment",
      options: [
        { label: "Left", value: "left" },
        { label: "Center", value: "center" },
        { label: "Right", value: "right" }
      ]
    },
    style: {
      type: "select",
      label: "Visual Style",
      options: [
        { label: "Default", value: "default" },
        { label: "Lime Luxury Gradient", value: "gradient-lime" },
        { label: "Outline", value: "outline" },
        { label: "Muted Gray", value: "muted" }
      ]
    },
    accentBar: {
      type: "select",
      label: "Accent Bar",
      options: [
        { label: "None", value: "none" },
        { label: "Gradient Accent Bar", value: "gradient" },
        { label: "Solid Accent Bar", value: "solid" }
      ]
    },
    maxWidth: {
      type: "select",
      label: "Maximum Width",
      options: [
        { label: "Full", value: "full" },
        { label: "Extra Wide", value: "5xl" },
        { label: "Wide", value: "4xl" },
        { label: "Medium", value: "3xl" },
        { label: "Compact", value: "2xl" }
      ]
    },
    paddingY: {
      type: "select",
      label: "Vertical Spacing",
      options: [
        { label: "None", value: "none" },
        { label: "Small", value: "sm" },
        { label: "Medium", value: "md" },
        { label: "Large", value: "lg" }
      ]
    }
  },
  defaultProps: {
    text: "A Stunning Heading",
    level: "h2",
    color: "",
    align: "center",
    style: "default",
    accentBar: "gradient",
    maxWidth: "4xl",
    paddingY: "md"
  },
  render: ({
    text,
    title,
    level = "h2",
    size,
    color = "",
    align = "center",
    style = "default",
    accentBar = "gradient",
    maxWidth = "4xl",
    paddingY = "md"
  }) => {
    const headingText = text || title || "A Stunning Heading";
    const currentLevel = level || (size === "display" ? "h1" : size) || "h2";
    const headingTagMap = {
      h1: "h1",
      h2: "h2",
      h3: "h3",
      h4: "h4",
      h5: "h5",
      h6: "h6"
    };
    const HeadingTag = headingTagMap[currentLevel] || "h2";
    const headingSizeClass = {
      h1: "text-4xl sm:text-5xl md:text-6xl lg:text-7xl",
      h2: "text-3xl sm:text-4xl md:text-5xl",
      h3: "text-2xl sm:text-3xl md:text-4xl",
      h4: "text-xl sm:text-2xl md:text-3xl",
      h5: "text-lg sm:text-xl md:text-2xl",
      h6: "text-base sm:text-lg md:text-xl"
    };
    const isCustomColor = Boolean(color && color !== "transparent");
    const customTextStyle = isCustomColor ? { color } : {};
    const headingStyleClass = {
      "default": isCustomColor ? "font-bold tracking-tight" : "text-foreground font-bold tracking-tight",
      "gradient-lime": isCustomColor ? "font-bold tracking-tight" : "text-transparent bg-clip-text bg-gradient-to-r from-slate-900 via-lime-600 to-lime-500 dark:from-white dark:via-lime-200 dark:to-lime-500 font-bold tracking-tight",
      "outline": "text-transparent font-extrabold tracking-tight [-webkit-text-stroke:2px_var(--color-lime-500)]",
      "muted": isCustomColor ? "font-semibold tracking-tight" : "text-muted-foreground font-semibold tracking-tight"
    };
    const alignClass = {
      left: "text-left",
      center: "text-center",
      right: "text-right"
    };
    const alignBarClass = {
      left: "mr-auto",
      center: "mx-auto",
      right: "ml-auto"
    };
    const maxWClass = {
      full: "max-w-full",
      "5xl": "max-w-5xl",
      "4xl": "max-w-4xl",
      "3xl": "max-w-3xl",
      "2xl": "max-w-2xl"
    };
    const pyClass = {
      none: "py-0",
      sm: "py-2 sm:py-3",
      md: "py-4 sm:py-6",
      lg: "py-8 sm:py-12"
    };
    const selectedSizeClass = headingSizeClass[currentLevel] || "text-3xl sm:text-4xl md:text-5xl";
    const selectedStyleClass = headingStyleClass[style] || "text-foreground font-bold tracking-tight";
    const selectedAlignClass = alignClass[align] || "text-center";
    const selectedAlignBarClass = alignBarClass[align] || "mx-auto";
    const selectedMaxWClass = maxWClass[maxWidth] || "max-w-4xl";
    const selectedPyClass = pyClass[paddingY] || "py-4 sm:py-6";
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: `w-full ${selectedPyClass}`, children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: `mx-auto px-4 sm:px-6 ${selectedMaxWClass} ${selectedAlignClass}`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
        HeadingTag,
        {
          style: customTextStyle,
          className: `${selectedSizeClass} ${selectedStyleClass} transition-all`,
          children: headingText
        }
      ),
      accentBar !== "none" && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
        "div",
        {
          className: `mt-4 h-1 max-w-xs rounded-full ${accentBar === "gradient" ? "bg-gradient-to-r from-transparent via-lime-500 to-transparent" : "bg-lime-500"} ${selectedAlignBarClass}`,
          "aria-hidden": "true"
        }
      )
    ] }) });
  }
};

// src/components/button.tsx
var import_jsx_runtime9 = require("react/jsx-runtime");
var Button2 = {
  label: "Button",
  fields: {
    label: {
      type: "text",
      label: "Button Label"
    },
    href: {
      type: "text",
      label: "Link URL (href)"
    },
    targetBlank: {
      type: "radio",
      label: "Open In",
      options: [
        { label: "Same Window", value: false },
        { label: "New Tab (_blank)", value: true }
      ]
    },
    variant: {
      type: "select",
      label: "Visual Style",
      options: [
        { label: "Primary (Default)", value: "default" },
        { label: "Secondary", value: "secondary" },
        { label: "Outline", value: "outline" },
        { label: "Ghost", value: "ghost" },
        { label: "Destructive", value: "destructive" },
        { label: "Link", value: "link" }
      ]
    },
    size: {
      type: "select",
      label: "Button Size",
      options: [
        { label: "Small", value: "sm" },
        { label: "Standard (Default)", value: "default" },
        { label: "Large", value: "lg" },
        { label: "Extra Large", value: "xl" }
      ]
    },
    align: {
      type: "radio",
      label: "Alignment",
      options: [
        { label: "Left", value: "left" },
        { label: "Center", value: "center" },
        { label: "Right", value: "right" },
        { label: "Full Width", value: "full" }
      ]
    },
    paddingY: {
      type: "select",
      label: "Vertical Padding",
      options: [
        { label: "None", value: "none" },
        { label: "Small", value: "sm" },
        { label: "Medium", value: "md" },
        { label: "Large", value: "lg" }
      ]
    },
    customColor: createColorPickerField({
      label: "Custom Background Color"
    }),
    textColor: createColorPickerField({
      label: "Custom Text Color"
    })
  },
  defaultProps: {
    label: "Click Here",
    href: "#",
    targetBlank: false,
    align: "left",
    variant: "default",
    size: "default",
    paddingY: "sm"
  },
  render: ({
    label = "Click Here",
    href = "#",
    targetBlank = false,
    align = "left",
    variant = "default",
    size = "default",
    customColor,
    textColor,
    paddingY = "sm"
  }) => {
    const isFull = align === "full";
    const alignClasses = {
      left: "justify-start",
      center: "justify-center",
      right: "justify-end",
      full: "justify-center"
    };
    const paddingClasses4 = {
      none: "py-0",
      sm: "py-2",
      md: "py-4",
      lg: "py-8",
      xl: "py-8"
    };
    const customStyle = {
      ...customColor ? { backgroundColor: customColor } : {},
      ...textColor ? { color: textColor } : {}
    };
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
      "div",
      {
        className: cn(
          "w-full flex",
          alignClasses[align] || "justify-start",
          paddingClasses4[paddingY] || "py-2"
        ),
        children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
          Button,
          {
            variant,
            size,
            asChild: true,
            style: customStyle,
            className: cn(isFull && "w-full"),
            children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
              "a",
              {
                href: href || "#",
                target: targetBlank ? "_blank" : void 0,
                rel: targetBlank ? "noreferrer noopener" : void 0,
                children: label
              }
            )
          }
        )
      }
    );
  }
};
var ButtonBlock = Button2;

// src/components/divider.tsx
var import_jsx_runtime10 = require("react/jsx-runtime");
var Divider = {
  label: "Divider",
  fields: {
    style: {
      type: "select",
      label: "Line Style",
      options: [
        { label: "Solid Line", value: "solid" },
        { label: "Dashed Line", value: "dashed" },
        { label: "Dotted Line", value: "dotted" },
        { label: "Gradient Glow", value: "gradient" }
      ]
    },
    thickness: {
      type: "select",
      label: "Thickness",
      options: [
        { label: "Thin (1px)", value: "thin" },
        { label: "Medium (2px)", value: "medium" },
        { label: "Thick (4px)", value: "thick" }
      ]
    },
    width: {
      type: "select",
      label: "Width",
      options: [
        { label: "Full Width (100%)", value: "full" },
        { label: "Wide (75%)", value: "wide" },
        { label: "Medium (50%)", value: "medium" },
        { label: "Narrow (25%)", value: "narrow" }
      ]
    },
    align: {
      type: "radio",
      label: "Alignment",
      options: [
        { label: "Left", value: "left" },
        { label: "Center", value: "center" },
        { label: "Right", value: "right" }
      ]
    },
    spacing: {
      type: "select",
      label: "Vertical Spacing",
      options: [
        { label: "None", value: "none" },
        { label: "Small", value: "sm" },
        { label: "Standard", value: "md" },
        { label: "Large", value: "lg" },
        { label: "Extra Large", value: "xl" }
      ]
    },
    label: {
      type: "text",
      label: "Badge / Text Label (Optional)"
    },
    color: createColorPickerField({
      label: "Line Color"
    })
  },
  defaultProps: {
    style: "solid",
    thickness: "thin",
    width: "full",
    align: "center",
    spacing: "md",
    label: ""
  },
  render: ({
    style = "solid",
    thickness = "thin",
    width = "full",
    align = "center",
    spacing = "md",
    color,
    label
  }) => {
    const widthClasses = {
      full: "w-full",
      wide: "w-3/4",
      medium: "w-1/2",
      narrow: "w-1/4"
    };
    const alignClasses = {
      left: "mr-auto",
      center: "mx-auto",
      right: "ml-auto"
    };
    const spacingClasses = {
      none: "py-0",
      sm: "py-2",
      md: "py-4",
      lg: "py-8",
      xl: "py-12"
    };
    const borderStyleClasses = {
      solid: "border-solid",
      dashed: "border-dashed",
      dotted: "border-dotted"
    };
    const thicknessClasses = {
      thin: "border-t",
      medium: "border-t-2",
      thick: "border-t-4"
    };
    const hasBadge = Boolean(label && label.trim().length > 0);
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: cn("w-full", spacingClasses[spacing] || "py-4"), children: hasBadge ? /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
      "div",
      {
        className: cn(
          "relative flex items-center",
          widthClasses[width] || "w-full",
          alignClasses[align] || "mx-auto"
        ),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
            "div",
            {
              className: cn(
                "grow",
                thicknessClasses[thickness] || "border-t",
                borderStyleClasses[style] || "border-solid",
                !color && "border-border"
              ),
              style: color ? { borderColor: color } : void 0
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "shrink-0 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground select-none", children: label }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
            "div",
            {
              className: cn(
                "grow",
                thicknessClasses[thickness] || "border-t",
                borderStyleClasses[style] || "border-solid",
                !color && "border-border"
              ),
              style: color ? { borderColor: color } : void 0
            }
          )
        ]
      }
    ) : style === "gradient" ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
      "div",
      {
        className: cn(
          "h-[2px] rounded-full",
          widthClasses[width] || "w-full",
          alignClasses[align] || "mx-auto",
          !color && "bg-gradient-to-r from-transparent via-border to-transparent"
        ),
        style: color ? {
          background: `linear-gradient(to right, transparent, ${color}, transparent)`
        } : void 0
      }
    ) : /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
      "div",
      {
        className: cn(
          widthClasses[width] || "w-full",
          alignClasses[align] || "mx-auto",
          thicknessClasses[thickness] || "border-t",
          borderStyleClasses[style] || "border-solid",
          !color && "border-border"
        ),
        style: color ? { borderColor: color } : void 0
      }
    ) });
  }
};

// src/fields/maps-location-field.tsx
var import_puck5 = require("@measured/puck");
var import_jsx_runtime11 = require("react/jsx-runtime");
var COORDS_PAIR = /^\s*(-?\d{1,3}\.\d+)\s*,\s*(-?\d{1,3}\.\d+)\s*$/;
var AT_COORDS = /\/@(-?\d{1,3}\.\d+),(-?\d{1,3}\.\d+)(?:,(\d+)[zZ])?/;
var DATA_COORDS = /!3d(-?\d{1,3}\.\d+)!4d(-?\d{1,3}\.\d+)/;
var LL_PARAM = /[?&](?:ll|center|sll)=(-?\d{1,3}\.\d+),(-?\d{1,3}\.\d+)/;
var Q_PARAM = /[?&](?:q|query|destination|daddr)=([^&#]+)/;
var PLACE_NAME = /maps\/place\/([^/?#@]+)/;
var IS_URL = /^https?:\/\//i;
function coords(rawLat, rawLng) {
  return {
    kind: "coords",
    lat: rawLat,
    lng: rawLng,
    label: `${rawLat}, ${rawLng}`
  };
}
function parseMapsLocation(input) {
  const trimmed = (input || "").trim();
  if (!trimmed) {
    return { kind: "unparsed", label: "" };
  }
  const pair = trimmed.match(COORDS_PAIR);
  if (pair) {
    return coords(pair[1], pair[2]);
  }
  if (!IS_URL.test(trimmed)) {
    return { kind: "query", query: trimmed, label: trimmed };
  }
  if (/maps\.app\.goo\.gl|^(https?:\/\/)?(?:www\.)?goo\.gl/i.test(trimmed)) {
    return { kind: "unparsed", label: trimmed };
  }
  const dataCoords = trimmed.match(DATA_COORDS);
  if (dataCoords) {
    return coords(dataCoords[1], dataCoords[2]);
  }
  const ll = trimmed.match(LL_PARAM);
  if (ll) {
    return coords(ll[1], ll[2]);
  }
  const q = trimmed.match(Q_PARAM);
  if (q) {
    let params;
    try {
      params = new URLSearchParams(`q=${q[1]}`);
    } catch {
      params = new URLSearchParams();
    }
    const qValue = params.get("q") || decodeURIComponent(q[1]);
    const qPair = qValue.match(COORDS_PAIR);
    if (qPair) {
      return coords(qPair[1], qPair[2]);
    }
    return { kind: "query", query: qValue, label: qValue };
  }
  const at2 = trimmed.match(AT_COORDS);
  if (at2) {
    return coords(at2[1], at2[2]);
  }
  const place = trimmed.match(PLACE_NAME);
  if (place) {
    const name = decodeURIComponent(place[1]).replace(/\+/g, " ").trim();
    return { kind: "query", query: name, label: name };
  }
  return { kind: "unparsed", label: trimmed };
}
var mapEmbedQuery = (loc) => {
  if (loc.kind === "coords" && loc.lat && loc.lng) return `${loc.lat},${loc.lng}`;
  if (loc.kind === "query" && loc.query) return loc.query;
  return (loc.label || "").trim();
};
function MapsLocationFieldRender({
  value,
  onChange,
  label = "Location",
  description = "Type an address, paste coordinates (lat,lng), or paste a Google Maps share link."
}) {
  const loc = parseMapsLocation(value || "");
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_puck5.FieldLabel, { label, icon: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(MapPin, { className: "w-3.5 h-3.5" }), children: /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "space-y-2 pt-1", children: [
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
      Input,
      {
        type: "text",
        value: value || "",
        onChange: (e) => onChange(e.target.value),
        placeholder: "e.g. Monas, Jakarta / -6.175392,106.827153 / paste Maps URL",
        className: "h-9 text-xs bg-background"
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
      "div",
      {
        className: `flex items-start gap-1.5 rounded-md border px-2 py-1.5 text-[11px] leading-tight ${loc.kind === "coords" ? "border-primary/30 bg-primary/5 text-primary" : loc.kind === "query" ? "border-border/70 bg-muted/50 text-muted-foreground" : value ? "border-destructive/30 bg-destructive/5 text-destructive" : "border-border/50 bg-muted/30 text-muted-foreground/70"}`,
        children: [
          loc.kind === "coords" ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(MapPinned, { className: "w-3.5 h-3.5 shrink-0 mt-0.5" }) : loc.kind === "query" ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Search, { className: "w-3.5 h-3.5 shrink-0 mt-0.5" }) : /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(TriangleAlert, { className: "w-3.5 h-3.5 shrink-0 mt-0.5" }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "min-w-0 break-words", children: loc.kind === "coords" ? /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [
            "Exact pin at ",
            loc.label
          ] }) : loc.kind === "query" ? /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [
            'Search query: "',
            loc.label,
            '" \u2014 if the name is ambiguous, paste a Maps link or coordinates instead'
          ] }) : value ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_jsx_runtime11.Fragment, { children: "Could not parse this link (or short link). Open it in Google Maps, right-click the place, and copy the full URL or coordinates." }) : "No location set yet." })
        ]
      }
    ),
    description && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { className: "text-[10px] text-muted-foreground/75 leading-tight", children: description })
  ] }) });
}
function createMapsLocationField(options = {}) {
  const { label = "Location", description } = options;
  return {
    type: "custom",
    label,
    render: ({ value, onChange }) => /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
      MapsLocationFieldRender,
      {
        value,
        onChange,
        label,
        description
      }
    )
  };
}

// src/components/google-maps.tsx
var import_jsx_runtime12 = require("react/jsx-runtime");
var heightClasses = {
  sm: "h-64",
  md: "h-96",
  lg: "h-[32rem]",
  xl: "h-[40rem]",
  "2xl": "h-[48rem]"
};
var maxWidthClasses = {
  full: "max-w-full",
  "5xl": "max-w-5xl",
  "4xl": "max-w-4xl",
  "3xl": "max-w-3xl",
  "2xl": "max-w-2xl"
};
var paddingClasses = {
  none: "py-0",
  sm: "py-4",
  md: "py-8",
  lg: "py-12"
};
var radiusClasses = {
  none: "rounded-none",
  sm: "rounded-sm",
  md: "rounded-md",
  xl: "rounded-xl",
  full: "rounded-2xl"
};
function buildEmbedUrl(embedQuery, zoom) {
  return `https://maps.google.com/maps?q=${encodeURIComponent(
    embedQuery
  )}&z=${encodeURIComponent(zoom)}&output=embed&hl=en`;
}
function GoogleMapsRender({
  address = "",
  zoom = "14",
  height = "md",
  maxWidth = "full",
  paddingY = "md",
  rounded = "md"
}) {
  const safeAddress = (address || "").trim();
  const loc = parseMapsLocation(safeAddress);
  const embedQuery = mapEmbedQuery(loc);
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
    "div",
    {
      className: cn(
        "w-full mx-auto px-4 sm:px-6",
        maxWidthClasses[maxWidth] || "max-w-full",
        paddingClasses[paddingY] || "py-8"
      ),
      children: embedQuery ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
        "iframe",
        {
          src: buildEmbedUrl(embedQuery, zoom || "14"),
          title: `Google Maps - ${loc.label || safeAddress}`,
          loading: "lazy",
          referrerPolicy: "no-referrer-when-downgrade",
          allowFullScreen: true,
          className: cn(
            "w-full border-0 overflow-hidden bg-muted",
            heightClasses[height] || "h-96",
            radiusClasses[rounded] || "rounded-md"
          )
        }
      ) : /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
        "div",
        {
          className: cn(
            "w-full flex flex-col items-center justify-center gap-2 bg-muted border border-dashed rounded-sm",
            heightClasses[height] || "h-96"
          ),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(MapPin, { className: "size-6 text-muted-foreground" }),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "text-sm text-muted-foreground", children: "Enter an address, coordinates (lat,lng), or paste a Google Maps link." })
          ]
        }
      )
    }
  );
}
var GoogleMaps = {
  label: "Google Maps",
  fields: {
    address: createMapsLocationField({
      label: "Address / Place",
      description: "Accepts a place name, coordinates (lat,lng), or a full Google Maps share link for an exact pin."
    }),
    zoom: {
      type: "select",
      label: "Zoom Level",
      options: [
        { label: "World (3)", value: "3" },
        { label: "Country (5)", value: "5" },
        { label: "City (9)", value: "9" },
        { label: "Street (13)", value: "13" },
        { label: "Building (15)", value: "15" },
        { label: "Detail (17)", value: "17" },
        { label: "Max (20)", value: "20" }
      ]
    },
    height: {
      type: "select",
      label: "Map Height",
      options: [
        { label: "Small", value: "sm" },
        { label: "Medium (default)", value: "md" },
        { label: "Large", value: "lg" },
        { label: "Extra Large", value: "xl" },
        { label: "Full Screen", value: "2xl" }
      ]
    },
    maxWidth: {
      type: "select",
      label: "Container Width",
      options: [
        { label: "Full Width", value: "full" },
        { label: "Extra Large", value: "5xl" },
        { label: "Large", value: "4xl" },
        { label: "Medium", value: "3xl" },
        { label: "Compact", value: "2xl" }
      ]
    },
    paddingY: {
      type: "select",
      label: "Vertical Padding",
      options: [
        { label: "None", value: "none" },
        { label: "Small", value: "sm" },
        { label: "Standard", value: "md" },
        { label: "Large", value: "lg" }
      ]
    },
    rounded: {
      type: "select",
      label: "Corner Radius",
      options: [
        { label: "None", value: "none" },
        { label: "Small", value: "sm" },
        { label: "Medium", value: "md" },
        { label: "Large", value: "xl" },
        { label: "Full", value: "full" }
      ]
    }
  },
  defaultProps: {
    address: "Monas, Jakarta, Indonesia",
    zoom: "15",
    height: "md",
    maxWidth: "full",
    paddingY: "md",
    rounded: "md"
  },
  render: GoogleMapsRender
};

// src/components/accordion.tsx
var React20 = __toESM(require("react"), 1);

// node_modules/@radix-ui/react-primitive/dist/index.mjs
var React5 = __toESM(require("react"), 1);
var ReactDOM = __toESM(require("react-dom"), 1);

// node_modules/@radix-ui/react-slot/dist/index.mjs
var React4 = __toESM(require("react"), 1);

// node_modules/@radix-ui/react-compose-refs/dist/index.mjs
var React3 = __toESM(require("react"), 1);
var __defProp2 = Object.defineProperty;
var __name = (target, value) => __defProp2(target, "name", { value, configurable: true });
function setRef(ref, value) {
  if (typeof ref === "function") {
    return ref(value);
  } else if (ref !== null && ref !== void 0) {
    ref.current = value;
  }
}
__name(setRef, "setRef");
function composeRefs(...refs) {
  return (node) => {
    let hasCleanup = false;
    const cleanups = refs.map((ref) => {
      const cleanup = setRef(ref, node);
      if (!hasCleanup && typeof cleanup == "function") {
        hasCleanup = true;
      }
      return cleanup;
    });
    if (hasCleanup) {
      return () => {
        for (let i = 0; i < cleanups.length; i++) {
          const cleanup = cleanups[i];
          if (typeof cleanup == "function") {
            cleanup();
          } else {
            setRef(refs[i], null);
          }
        }
      };
    }
  };
}
__name(composeRefs, "composeRefs");
function useComposedRefs(...refs) {
  return React3.useCallback(composeRefs(...refs), refs);
}
__name(useComposedRefs, "useComposedRefs");

// node_modules/@radix-ui/react-slot/dist/index.mjs
var __defProp3 = Object.defineProperty;
var __name2 = (target, value) => __defProp3(target, "name", { value, configurable: true });
// @__NO_SIDE_EFFECTS__
function createSlot(ownerName) {
  const Slot2 = React4.forwardRef((props, forwardedRef) => {
    let { children, ...slotProps } = props;
    let slottableElement = null;
    let hasSlottable = false;
    const newChildren = [];
    children = useUnwrappedLazy(children);
    React4.Children.forEach(children, (maybeSlottable) => {
      if (isSlottable(maybeSlottable)) {
        hasSlottable = true;
        const slottable = maybeSlottable;
        let child = "child" in slottable.props ? slottable.props.child : slottable.props.children;
        while (isLazyComponent(child) && typeof use === "function") {
          child = use(child._payload);
        }
        slottableElement = getSlottableElementFromSlottable(slottable, child);
        newChildren.push(slottableElement?.props?.children);
      } else {
        newChildren.push(maybeSlottable);
      }
    });
    if (slottableElement) {
      slottableElement = React4.cloneElement(slottableElement, void 0, newChildren);
    } else if (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !hasSlottable && React4.Children.count(children) === 1 && React4.isValidElement(children)
    ) {
      slottableElement = children;
    }
    const slottableElementRef = slottableElement ? getElementRef(slottableElement) : void 0;
    const composedRef = useComposedRefs(forwardedRef, slottableElementRef);
    if (!slottableElement) {
      if (children || children === 0) {
        throw new Error(
          hasSlottable ? createSlottableError(ownerName) : createSlotError(ownerName)
        );
      }
      return children;
    }
    const mergedProps = mergeProps(slotProps, slottableElement.props ?? {});
    if (slottableElement.type !== React4.Fragment) {
      mergedProps.ref = forwardedRef ? composedRef : slottableElementRef;
    }
    return React4.cloneElement(slottableElement, mergedProps);
  });
  Slot2.displayName = `${ownerName}.Slot`;
  return Slot2;
}
__name2(createSlot, "createSlot");
var SLOTTABLE_IDENTIFIER = /* @__PURE__ */ Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function createSlottable(ownerName) {
  const Slottable2 = /* @__PURE__ */ __name2((props) => "child" in props ? props.children(props.child) : props.children, "Slottable");
  Slottable2.displayName = `${ownerName}.Slottable`;
  Slottable2.__radixId = SLOTTABLE_IDENTIFIER;
  return Slottable2;
}
__name2(createSlottable, "createSlottable");
var getSlottableElementFromSlottable = /* @__PURE__ */ __name2((slottable, child) => {
  if ("child" in slottable.props) {
    if (!React4.isValidElement(child)) return null;
    return React4.cloneElement(child, void 0, slottable.props.children(child.props.children));
  }
  return React4.isValidElement(child) ? child : null;
}, "getSlottableElementFromSlottable");
function mergeProps(slotProps, childProps) {
  const overrideProps = { ...childProps };
  for (const propName in childProps) {
    const slotPropValue = slotProps[propName];
    const childPropValue = childProps[propName];
    const isHandler = /^on[A-Z]/.test(propName);
    if (isHandler) {
      if (slotPropValue && childPropValue) {
        overrideProps[propName] = (...args) => {
          const result = childPropValue(...args);
          slotPropValue(...args);
          return result;
        };
      } else if (slotPropValue) {
        overrideProps[propName] = slotPropValue;
      }
    } else if (propName === "style") {
      overrideProps[propName] = { ...slotPropValue, ...childPropValue };
    } else if (propName === "className") {
      overrideProps[propName] = [slotPropValue, childPropValue].filter(Boolean).join(" ");
    } else if (propName === "aria-describedby") {
      overrideProps[propName] = concatAriaDescribedby(childPropValue, slotPropValue);
    }
  }
  return { ...slotProps, ...overrideProps };
}
__name2(mergeProps, "mergeProps");
function getElementRef(element) {
  let getter = Object.getOwnPropertyDescriptor(element.props, "ref")?.get;
  let mayWarn = getter && "isReactWarning" in getter && getter.isReactWarning;
  if (mayWarn) {
    return element.ref;
  }
  getter = Object.getOwnPropertyDescriptor(element, "ref")?.get;
  mayWarn = getter && "isReactWarning" in getter && getter.isReactWarning;
  if (mayWarn) {
    return element.props.ref;
  }
  return element.props.ref || element.ref;
}
__name2(getElementRef, "getElementRef");
function isSlottable(child) {
  return React4.isValidElement(child) && typeof child.type === "function" && "__radixId" in child.type && child.type.__radixId === SLOTTABLE_IDENTIFIER;
}
__name2(isSlottable, "isSlottable");
var REACT_LAZY_TYPE = /* @__PURE__ */ Symbol.for("react.lazy");
function isLazyComponent(element) {
  return element != null && typeof element === "object" && "$$typeof" in element && element.$$typeof === REACT_LAZY_TYPE && "_payload" in element && isPromiseLike(element._payload);
}
__name2(isLazyComponent, "isLazyComponent");
function isPromiseLike(value) {
  return typeof value === "object" && value !== null && "then" in value;
}
__name2(isPromiseLike, "isPromiseLike");
function useUnwrappedLazy(value) {
  let unwrapped = value;
  while (isLazyComponent(unwrapped) && typeof use === "function") {
    unwrapped = use(unwrapped._payload);
  }
  return unwrapped;
}
__name2(useUnwrappedLazy, "useUnwrappedLazy");
function concatAriaDescribedby(...values) {
  const ids = /* @__PURE__ */ new Set();
  for (const value of values) {
    if (typeof value !== "string") continue;
    for (const id of String(value).trim().split(/\s+/)) {
      if (id) ids.add(id);
    }
  }
  return ids.size > 0 ? Array.from(ids).join(" ") : void 0;
}
__name2(concatAriaDescribedby, "concatAriaDescribedby");
var createSlotError = /* @__PURE__ */ __name2((ownerName) => {
  return `${ownerName} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`;
}, "createSlotError");
var createSlottableError = /* @__PURE__ */ __name2((ownerName) => {
  return `${ownerName} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`;
}, "createSlottableError");
var use = React4[" use ".trim().toString()];

// node_modules/@radix-ui/react-primitive/dist/index.mjs
var import_jsx_runtime13 = require("react/jsx-runtime");
var __defProp4 = Object.defineProperty;
var __name3 = (target, value) => __defProp4(target, "name", { value, configurable: true });
var NODES = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
];
var Primitive = NODES.reduce((primitive, node) => {
  const Slot = createSlot(`Primitive.${node}`);
  const Node2 = React5.forwardRef((props, forwardedRef) => {
    const { asChild, ...primitiveProps } = props;
    const Comp = asChild ? Slot : node;
    if (typeof window !== "undefined") {
      window[/* @__PURE__ */ Symbol.for("radix-ui")] = true;
    }
    return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Comp, { ...primitiveProps, ref: forwardedRef });
  });
  Node2.displayName = `Primitive.${node}`;
  return { ...primitive, [node]: Node2 };
}, {});
function dispatchDiscreteCustomEvent(target, event) {
  if (target) ReactDOM.flushSync(() => target.dispatchEvent(event));
}
__name3(dispatchDiscreteCustomEvent, "dispatchDiscreteCustomEvent");

// node_modules/@radix-ui/react-accordion/dist/index.mjs
var dist_exports = {};
__export(dist_exports, {
  Accordion: () => Accordion,
  AccordionContent: () => AccordionContent,
  AccordionHeader: () => AccordionHeader,
  AccordionItem: () => AccordionItem,
  AccordionTrigger: () => AccordionTrigger,
  Content: () => AccordionContent,
  Header: () => AccordionHeader,
  Item: () => AccordionItem,
  Root: () => Accordion,
  Trigger: () => AccordionTrigger,
  createAccordionScope: () => createAccordionScope
});
var React15 = __toESM(require("react"), 1);

// node_modules/@radix-ui/react-context/dist/index.mjs
var React6 = __toESM(require("react"), 1);
var import_jsx_runtime14 = require("react/jsx-runtime");
var __defProp5 = Object.defineProperty;
var __name4 = (target, value) => __defProp5(target, "name", { value, configurable: true });
// @__NO_SIDE_EFFECTS__
function createContext22(rootComponentName, defaultContext) {
  const Context = React6.createContext(defaultContext);
  Context.displayName = rootComponentName + "Context";
  const Provider = /* @__PURE__ */ __name4((props) => {
    const { children, ...context } = props;
    const value = React6.useMemo(() => context, Object.values(context));
    return /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Context.Provider, { value, children });
  }, "Provider");
  Provider.displayName = rootComponentName + "Provider";
  function useContext22(consumerName, options = {}) {
    const { optional = false } = options;
    const context = React6.useContext(Context);
    if (context) return context;
    if (defaultContext !== void 0) return defaultContext;
    if (optional) return void 0;
    throw new Error(`\`${consumerName}\` must be used within \`${rootComponentName}\``);
  }
  __name4(useContext22, "useContext");
  return [Provider, useContext22];
}
__name4(createContext22, "createContext");
// @__NO_SIDE_EFFECTS__
function createContextScope(scopeName, createContextScopeDeps = []) {
  let defaultContexts = [];
  function createContext32(rootComponentName, defaultContext) {
    const BaseContext = React6.createContext(defaultContext);
    BaseContext.displayName = rootComponentName + "Context";
    const index = defaultContexts.length;
    defaultContexts = [...defaultContexts, defaultContext];
    const Provider = /* @__PURE__ */ __name4((props) => {
      const { scope, children, ...context } = props;
      const Context = scope?.[scopeName]?.[index] || BaseContext;
      const value = React6.useMemo(() => context, Object.values(context));
      return /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Context.Provider, { value, children });
    }, "Provider");
    Provider.displayName = rootComponentName + "Provider";
    function useContext22(consumerName, scope, options = {}) {
      const { optional = false } = options;
      const Context = scope?.[scopeName]?.[index] || BaseContext;
      const context = React6.useContext(Context);
      if (context) return context;
      if (defaultContext !== void 0) return defaultContext;
      if (optional) return void 0;
      throw new Error(`\`${consumerName}\` must be used within \`${rootComponentName}\``);
    }
    __name4(useContext22, "useContext");
    return [Provider, useContext22];
  }
  __name4(createContext32, "createContext");
  const createScope = /* @__PURE__ */ __name4(() => {
    const scopeContexts = defaultContexts.map((defaultContext) => {
      return React6.createContext(defaultContext);
    });
    return /* @__PURE__ */ __name4(function useScope(scope) {
      const contexts = scope?.[scopeName] || scopeContexts;
      return React6.useMemo(
        () => ({ [`__scope${scopeName}`]: { ...scope, [scopeName]: contexts } }),
        [scope, contexts]
      );
    }, "useScope");
  }, "createScope");
  createScope.scopeName = scopeName;
  return [createContext32, composeContextScopes(createScope, ...createContextScopeDeps)];
}
__name4(createContextScope, "createContextScope");
function composeContextScopes(...scopes) {
  const baseScope = scopes[0];
  if (scopes.length === 1) return baseScope;
  const createScope = /* @__PURE__ */ __name4(() => {
    const scopeHooks = scopes.map((createScope2) => ({
      useScope: createScope2(),
      scopeName: createScope2.scopeName
    }));
    return /* @__PURE__ */ __name4(function useComposedScopes(overrideScopes) {
      const nextScopes = scopeHooks.reduce((nextScopes2, { useScope, scopeName }) => {
        const scopeProps = useScope(overrideScopes);
        const currentScope = scopeProps[`__scope${scopeName}`];
        return { ...nextScopes2, ...currentScope };
      }, {});
      return React6.useMemo(() => ({ [`__scope${baseScope.scopeName}`]: nextScopes }), [nextScopes]);
    }, "useComposedScopes");
  }, "createScope");
  createScope.scopeName = baseScope.scopeName;
  return createScope;
}
__name4(composeContextScopes, "composeContextScopes");

// node_modules/@radix-ui/react-collection/dist/index.mjs
var React8 = __toESM(require("react"), 1);
var import_jsx_runtime15 = require("react/jsx-runtime");
var React22 = __toESM(require("react"), 1);

// node_modules/@radix-ui/react-use-layout-effect/dist/index.mjs
var React7 = __toESM(require("react"), 1);
var useLayoutEffect2 = globalThis?.document ? React7.useLayoutEffect : () => {
};

// node_modules/@radix-ui/react-collection/dist/index.mjs
var import_jsx_runtime16 = require("react/jsx-runtime");
var __defProp6 = Object.defineProperty;
var __name5 = (target, value) => __defProp6(target, "name", { value, configurable: true });
// @__NO_SIDE_EFFECTS__
function createCollection(name) {
  const PROVIDER_NAME = name + "CollectionProvider";
  const [createCollectionContext, createCollectionScope3] = createContextScope(PROVIDER_NAME);
  const [CollectionProviderImpl, useCollectionContext] = createCollectionContext(
    PROVIDER_NAME,
    { collectionRef: { current: null }, itemMap: /* @__PURE__ */ new Map() }
  );
  const CollectionProvider = /* @__PURE__ */ __name5((props) => {
    const { scope, children } = props;
    const ref = React8.useRef(null);
    const itemMap = React8.useRef(/* @__PURE__ */ new Map()).current;
    return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(CollectionProviderImpl, { scope, itemMap, collectionRef: ref, children });
  }, "CollectionProvider");
  CollectionProvider.displayName = PROVIDER_NAME;
  const COLLECTION_SLOT_NAME = name + "CollectionSlot";
  const CollectionSlotImpl = createSlot(COLLECTION_SLOT_NAME);
  const CollectionSlot = React8.forwardRef(
    (props, forwardedRef) => {
      const { scope, children } = props;
      const context = useCollectionContext(COLLECTION_SLOT_NAME, scope);
      const composedRefs = useComposedRefs(forwardedRef, context.collectionRef);
      return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(CollectionSlotImpl, { ref: composedRefs, children });
    }
  );
  CollectionSlot.displayName = COLLECTION_SLOT_NAME;
  const ITEM_SLOT_NAME = name + "CollectionItemSlot";
  const ITEM_DATA_ATTR = "data-radix-collection-item";
  const CollectionItemSlotImpl = createSlot(ITEM_SLOT_NAME);
  const CollectionItemSlot = React8.forwardRef(
    (props, forwardedRef) => {
      const { scope, children, ...itemData } = props;
      const ref = React8.useRef(null);
      const composedRefs = useComposedRefs(forwardedRef, ref);
      const context = useCollectionContext(ITEM_SLOT_NAME, scope);
      React8.useEffect(() => {
        context.itemMap.set(ref, { ref, ...itemData });
        return () => void context.itemMap.delete(ref);
      });
      return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(CollectionItemSlotImpl, { ...{ [ITEM_DATA_ATTR]: "" }, ref: composedRefs, children });
    }
  );
  CollectionItemSlot.displayName = ITEM_SLOT_NAME;
  function useCollection2(scope) {
    const context = useCollectionContext(name + "CollectionConsumer", scope);
    const getItems = React8.useCallback(() => {
      const collectionNode = context.collectionRef.current;
      if (!collectionNode) return [];
      const orderedNodes = Array.from(collectionNode.querySelectorAll(`[${ITEM_DATA_ATTR}]`));
      const items = Array.from(context.itemMap.values());
      const orderedItems = items.sort(
        (a, b) => orderedNodes.indexOf(a.ref.current) - orderedNodes.indexOf(b.ref.current)
      );
      return orderedItems;
    }, [context.collectionRef, context.itemMap]);
    return getItems;
  }
  __name5(useCollection2, "useCollection");
  return [
    { Provider: CollectionProvider, Slot: CollectionSlot, ItemSlot: CollectionItemSlot },
    useCollection2,
    createCollectionScope3
  ];
}
__name5(createCollection, "createCollection");
var __instanciated = /* @__PURE__ */ new WeakMap();
var OrderedDict = class _OrderedDict extends Map {
  static {
    __name5(this, "OrderedDict");
  }
  #keys;
  constructor(entries) {
    super(entries);
    this.#keys = [...super.keys()];
    __instanciated.set(this, true);
  }
  set(key, value) {
    if (__instanciated.get(this) && !this.has(key)) {
      this.#keys.push(key);
    }
    super.set(key, value);
    return this;
  }
  /**
   * Sets a key-value pair so that it ends up at the given index.
   * - Existing keys are moved
   * - Negative indices count from the end of the resulting dictionary, so
   *   inserting at -1 makes the item the last one, -2 the second to last, etc.
   * - Out-of-range indices are clamped
   */
  insert(index, key, value) {
    const has = this.has(key);
    const finalSize = has ? this.size : this.size + 1;
    const relativeIndex = toSafeInteger(index);
    const targetIndex = relativeIndex >= 0 ? Math.min(relativeIndex, finalSize - 1) : Math.max(finalSize + relativeIndex, 0);
    if (has ? this.#keys.indexOf(key) === targetIndex : targetIndex === this.size) {
      this.set(key, value);
      return this;
    }
    const keys = this.#keys.filter((existingKey) => existingKey !== key);
    keys.splice(targetIndex, 0, key);
    const entries = keys.map((entryKey) => [
      entryKey,
      entryKey === key ? value : this.get(entryKey)
    ]);
    this.clear();
    for (const [entryKey, entryValue] of entries) {
      this.set(entryKey, entryValue);
    }
    return this;
  }
  with(index, key, value) {
    const copy = new _OrderedDict(this);
    copy.insert(index, key, value);
    return copy;
  }
  before(key) {
    const index = this.#keys.indexOf(key) - 1;
    if (index < 0) {
      return void 0;
    }
    return this.entryAt(index);
  }
  /**
   * Sets a new key-value pair at the position before the given key.
   */
  setBefore(key, newKey, value) {
    const index = this.#keys.indexOf(key);
    if (index === -1) {
      return this;
    }
    const currentIndex = this.#keys.indexOf(newKey);
    const targetIndex = currentIndex !== -1 && currentIndex < index ? index - 1 : index;
    return this.insert(targetIndex, newKey, value);
  }
  after(key) {
    let index = this.#keys.indexOf(key);
    index = index === -1 || index === this.size - 1 ? -1 : index + 1;
    if (index === -1) {
      return void 0;
    }
    return this.entryAt(index);
  }
  /**
   * Sets a new key-value pair at the position after the given key.
   */
  setAfter(key, newKey, value) {
    const index = this.#keys.indexOf(key);
    if (index === -1) {
      return this;
    }
    const currentIndex = this.#keys.indexOf(newKey);
    const targetIndex = currentIndex !== -1 && currentIndex <= index ? index : index + 1;
    return this.insert(targetIndex, newKey, value);
  }
  first() {
    return this.entryAt(0);
  }
  last() {
    return this.entryAt(-1);
  }
  clear() {
    this.#keys = [];
    return super.clear();
  }
  delete(key) {
    const deleted = super.delete(key);
    if (deleted) {
      this.#keys.splice(this.#keys.indexOf(key), 1);
    }
    return deleted;
  }
  deleteAt(index) {
    const key = this.keyAt(index);
    if (key !== void 0) {
      return this.delete(key);
    }
    return false;
  }
  at(index) {
    const key = at(this.#keys, index);
    if (key !== void 0) {
      return this.get(key);
    }
  }
  entryAt(index) {
    const key = at(this.#keys, index);
    if (key !== void 0) {
      return [key, this.get(key)];
    }
  }
  indexOf(key) {
    return this.#keys.indexOf(key);
  }
  keyAt(index) {
    return at(this.#keys, index);
  }
  from(key, offset) {
    const index = this.indexOf(key);
    if (index === -1) {
      return void 0;
    }
    let dest = index + offset;
    if (dest < 0) dest = 0;
    if (dest >= this.size) dest = this.size - 1;
    return this.at(dest);
  }
  keyFrom(key, offset) {
    const index = this.indexOf(key);
    if (index === -1) {
      return void 0;
    }
    let dest = index + offset;
    if (dest < 0) dest = 0;
    if (dest >= this.size) dest = this.size - 1;
    return this.keyAt(dest);
  }
  find(predicate, thisArg) {
    let index = 0;
    for (const entry of this) {
      if (Reflect.apply(predicate, thisArg, [entry, index, this])) {
        return entry;
      }
      index++;
    }
    return void 0;
  }
  findIndex(predicate, thisArg) {
    let index = 0;
    for (const entry of this) {
      if (Reflect.apply(predicate, thisArg, [entry, index, this])) {
        return index;
      }
      index++;
    }
    return -1;
  }
  filter(predicate, thisArg) {
    const entries = [];
    let index = 0;
    for (const entry of this) {
      if (Reflect.apply(predicate, thisArg, [entry, index, this])) {
        entries.push(entry);
      }
      index++;
    }
    return new _OrderedDict(entries);
  }
  map(callbackfn, thisArg) {
    const entries = [];
    let index = 0;
    for (const entry of this) {
      entries.push([entry[0], Reflect.apply(callbackfn, thisArg, [entry, index, this])]);
      index++;
    }
    return new _OrderedDict(entries);
  }
  reduce(...args) {
    const [callbackfn, initialValue] = args;
    const hasInitialValue = args.length > 1;
    if (!hasInitialValue && this.size === 0) {
      throw new TypeError("Reduce of empty OrderedDict with no initial value");
    }
    let index = 0;
    let accumulator = initialValue;
    for (const entry of this) {
      if (index === 0 && !hasInitialValue) {
        accumulator = entry;
      } else {
        accumulator = Reflect.apply(callbackfn, this, [accumulator, entry, index, this]);
      }
      index++;
    }
    return accumulator;
  }
  reduceRight(...args) {
    const [callbackfn, initialValue] = args;
    const hasInitialValue = args.length > 1;
    if (!hasInitialValue && this.size === 0) {
      throw new TypeError("Reduce of empty OrderedDict with no initial value");
    }
    let accumulator = initialValue;
    for (let index = this.size - 1; index >= 0; index--) {
      const entry = this.entryAt(index);
      if (index === this.size - 1 && !hasInitialValue) {
        accumulator = entry;
      } else {
        accumulator = Reflect.apply(callbackfn, this, [accumulator, entry, index, this]);
      }
    }
    return accumulator;
  }
  /**
   * Sorts the dictionary in place. This method mutates the dictionary and
   * returns a reference to the same object
   *
   * @param compareFn Function used to determine the order of the elements. It
   * is expected to return a negative value if the first argument is less than
   * the second argument, zero if they're equal, and a positive value otherwise.
   */
  sort(compareFn) {
    if (typeof compareFn !== "function") {
      throw new TypeError(`OrderedDict.sort requires a compare function`);
    }
    const entries = [...this.entries()].sort(compareFn);
    this.clear();
    for (const [key, value] of entries) {
      this.set(key, value);
    }
    return this;
  }
  /**
   * Returns a copy of the dictionary with its elements sorted.
   *
   * @param compareFn Function used to determine the order of the elements. It
   * is expected to return a negative value if the first argument is less than
   * the second argument, zero if they're equal, and a positive value otherwise.
   */
  toSorted(compareFn) {
    if (typeof compareFn !== "function") {
      throw new TypeError(`OrderedDict.toSorted requires a compare function`);
    }
    const entries = [...this.entries()].sort(compareFn);
    return new _OrderedDict(entries);
  }
  toReversed() {
    const reversed = new _OrderedDict();
    for (let index = this.size - 1; index >= 0; index--) {
      const key = this.keyAt(index);
      const element = this.get(key);
      reversed.set(key, element);
    }
    return reversed;
  }
  toSpliced(...args) {
    const entries = [...this.entries()];
    entries.splice(...args);
    return new _OrderedDict(entries);
  }
  slice(start, end) {
    const result = new _OrderedDict();
    for (const key of this.#keys.slice(start, end)) {
      result.set(key, this.get(key));
    }
    return result;
  }
  every(predicate, thisArg) {
    let index = 0;
    for (const entry of this) {
      if (!Reflect.apply(predicate, thisArg, [entry, index, this])) {
        return false;
      }
      index++;
    }
    return true;
  }
  some(predicate, thisArg) {
    let index = 0;
    for (const entry of this) {
      if (Reflect.apply(predicate, thisArg, [entry, index, this])) {
        return true;
      }
      index++;
    }
    return false;
  }
};
function at(array, index) {
  if ("at" in Array.prototype) {
    return Array.prototype.at.call(array, index);
  }
  const actualIndex = toSafeIndex(array, index);
  return actualIndex === -1 ? void 0 : array[actualIndex];
}
__name5(at, "at");
function toSafeIndex(array, index) {
  const length = array.length;
  const relativeIndex = toSafeInteger(index);
  const actualIndex = relativeIndex >= 0 ? relativeIndex : length + relativeIndex;
  return actualIndex < 0 || actualIndex >= length ? -1 : actualIndex;
}
__name5(toSafeIndex, "toSafeIndex");
function toSafeInteger(number) {
  return number !== number || number === 0 ? 0 : Math.trunc(number);
}
__name5(toSafeInteger, "toSafeInteger");
// @__NO_SIDE_EFFECTS__
function createCollection2(name) {
  const PROVIDER_NAME = name + "CollectionProvider";
  const [createCollectionContext, createCollectionScope3] = createContextScope(PROVIDER_NAME);
  const [CollectionStableContextProvider, useStableCollectionContext] = createCollectionContext(PROVIDER_NAME);
  CollectionStableContextProvider.displayName = name + "CollectionStableContextProvider";
  const [CollectionStatefulContextProvider, useStatefulCollectionContext] = createCollectionContext(PROVIDER_NAME);
  CollectionStatefulContextProvider.displayName = name + "CollectionStatefulContextProvider";
  const CollectionProvider = /* @__PURE__ */ __name5(({ state, ...props }) => {
    return state ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(CollectionProviderImpl, { ...props, state }) : /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(CollectionInit, { ...props });
  }, "CollectionProvider");
  CollectionProvider.displayName = PROVIDER_NAME;
  const CollectionInit = /* @__PURE__ */ __name5((props) => {
    const state = useInitCollection();
    return /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(CollectionProviderImpl, { ...props, state });
  }, "CollectionInit");
  CollectionInit.displayName = name + "CollectionInit";
  const CollectionProviderImpl = /* @__PURE__ */ __name5((props) => {
    const { scope, children, state } = props;
    const ref = React22.useRef(null);
    const [collectionElement, setCollectionElement] = React22.useState(
      null
    );
    const composeRefs2 = useComposedRefs(ref, setCollectionElement);
    const [collection, setCollection] = state;
    const registryRef = React22.useRef(
      new OrderedDict()
    );
    const getCollection = React22.useCallback(() => {
      const registry = registryRef.current;
      if (!isInDocumentOrder(registry)) {
        registry.sort(sortByDocumentPosition);
      }
      return registry;
    }, []);
    React22.useEffect(() => {
      if (!collectionElement) {
        return;
      }
      const observer = getChildListObserver(() => {
        setCollection((map) => {
          const sorted = map.toSorted(sortByDocumentPosition);
          const orderChanged = sorted.some(([key], index) => map.keyAt(index) !== key);
          return orderChanged ? sorted : map;
        });
      });
      observer.observe(collectionElement, {
        childList: true,
        subtree: true
      });
      return () => {
        observer.disconnect();
      };
    }, [collectionElement, setCollection]);
    return /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
      CollectionStableContextProvider,
      {
        scope,
        collectionElementRef: composeRefs2,
        collectionElementRefObject: ref,
        getCollection,
        setCollection,
        registryRef,
        children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
          CollectionStatefulContextProvider,
          {
            scope,
            collectionElement,
            collection,
            children
          }
        )
      }
    );
  }, "CollectionProviderImpl");
  CollectionProviderImpl.displayName = name + "CollectionProviderImpl";
  const COLLECTION_SLOT_NAME = name + "CollectionSlot";
  const CollectionSlotImpl = createSlot(COLLECTION_SLOT_NAME);
  const CollectionSlot = React22.forwardRef(
    (props, forwardedRef) => {
      const { scope, children } = props;
      const context = useStableCollectionContext(COLLECTION_SLOT_NAME, scope);
      const composedRefs = useComposedRefs(forwardedRef, context.collectionElementRef);
      return /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(CollectionSlotImpl, { ref: composedRefs, children });
    }
  );
  CollectionSlot.displayName = COLLECTION_SLOT_NAME;
  const ITEM_SLOT_NAME = name + "CollectionItemSlot";
  const ITEM_DATA_ATTR = "data-radix-collection-item";
  const CollectionItemSlotImpl = createSlot(ITEM_SLOT_NAME);
  const CollectionItemSlot = React22.forwardRef(
    (props, forwardedRef) => {
      const { scope, children, ...itemData } = props;
      const ref = React22.useRef(null);
      const context = useStableCollectionContext(ITEM_SLOT_NAME, scope);
      const { setCollection, registryRef } = context;
      const itemDataRef = React22.useRef(itemData);
      if (!shallowEqual(itemDataRef.current, itemData)) {
        itemDataRef.current = itemData;
      }
      const memoizedItemData = itemDataRef.current;
      const registerElement = React22.useCallback(
        (node) => {
          const registry = registryRef.current;
          if (node) {
            registry.set(node, {
              ...itemDataRef.current,
              element: node
            });
          } else if (ref.current) {
            registry.delete(ref.current);
          }
        },
        [registryRef]
      );
      const composedRefs = useComposedRefs(forwardedRef, registerElement, ref);
      useLayoutEffect2(() => {
        const node = ref.current;
        const registry = registryRef.current;
        if (node && registry.has(node)) {
          registry.set(node, { ...memoizedItemData, element: node });
        }
      }, [memoizedItemData, registryRef]);
      const registeredRef = React22.useRef(null);
      React22.useEffect(() => {
        const element = ref.current;
        const registered = registeredRef.current;
        if ((registered?.element ?? null) === element && (!element || registered?.itemData === memoizedItemData)) {
          return;
        }
        registeredRef.current = element ? { element, itemData: memoizedItemData } : null;
        setCollection((map) => {
          const next = new OrderedDict(map);
          if (registered && registered.element !== element) {
            next.delete(registered.element);
          }
          if (element) {
            next.set(element, { ...memoizedItemData, element });
          }
          return next.sort(sortByDocumentPosition);
        });
      });
      React22.useEffect(() => {
        return () => {
          const registered = registeredRef.current;
          registeredRef.current = null;
          if (!registered) {
            return;
          }
          setCollection((map) => {
            if (!map.has(registered.element)) {
              return map;
            }
            const next = new OrderedDict(map);
            next.delete(registered.element);
            return next;
          });
        };
      }, [setCollection]);
      return /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(CollectionItemSlotImpl, { ...{ [ITEM_DATA_ATTR]: "" }, ref: composedRefs, children });
    }
  );
  CollectionItemSlot.displayName = ITEM_SLOT_NAME;
  function useInitCollection() {
    return React22.useState(new OrderedDict());
  }
  __name5(useInitCollection, "useInitCollection");
  function useCollection2(scope) {
    const { collection } = useStatefulCollectionContext(name + "CollectionConsumer", scope);
    return collection;
  }
  __name5(useCollection2, "useCollection");
  function useGetCollection2(scope) {
    const { getCollection } = useStableCollectionContext(name + "CollectionConsumer", scope);
    return getCollection;
  }
  __name5(useGetCollection2, "useGetCollection");
  const functions = {
    createCollectionScope: createCollectionScope3,
    useCollection: useCollection2,
    useGetCollection: useGetCollection2,
    useInitCollection
  };
  return [
    { Provider: CollectionProvider, Slot: CollectionSlot, ItemSlot: CollectionItemSlot },
    functions
  ];
}
__name5(createCollection2, "createCollection");
function shallowEqual(a, b) {
  if (a === b) return true;
  if (typeof a !== "object" || typeof b !== "object") return false;
  if (a == null || b == null) return false;
  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;
  for (const key of keysA) {
    if (!Object.prototype.hasOwnProperty.call(b, key)) return false;
    if (a[key] !== b[key]) return false;
  }
  return true;
}
__name5(shallowEqual, "shallowEqual");
function isElementPreceding(a, b) {
  return !!(b.compareDocumentPosition(a) & Node.DOCUMENT_POSITION_PRECEDING);
}
__name5(isElementPreceding, "isElementPreceding");
function isInDocumentOrder(dict) {
  let previous;
  for (const element of dict.keys()) {
    if (previous) {
      const position = previous.compareDocumentPosition(element);
      if (!(position & Node.DOCUMENT_POSITION_DISCONNECTED) && position & Node.DOCUMENT_POSITION_PRECEDING) {
        return false;
      }
    }
    previous = element;
  }
  return true;
}
__name5(isInDocumentOrder, "isInDocumentOrder");
function sortByDocumentPosition(a, b) {
  return !a[1].element || !b[1].element ? 0 : isElementPreceding(a[1].element, b[1].element) ? -1 : 1;
}
__name5(sortByDocumentPosition, "sortByDocumentPosition");
function getChildListObserver(callback) {
  const observer = new MutationObserver((mutationsList) => {
    for (const mutation of mutationsList) {
      if (mutation.type === "childList") {
        callback();
        return;
      }
    }
  });
  return observer;
}
__name5(getChildListObserver, "getChildListObserver");

// node_modules/@radix-ui/primitive/dist/index.mjs
var __defProp7 = Object.defineProperty;
var __name6 = (target, value) => __defProp7(target, "name", { value, configurable: true });
var canUseDOM = !!(typeof window !== "undefined" && window.document && window.document.createElement);
function composeEventHandlers(originalEventHandler, ourEventHandler, { checkForDefaultPrevented = true } = {}) {
  return /* @__PURE__ */ __name6(function handleEvent(event) {
    originalEventHandler?.(event);
    if (checkForDefaultPrevented === false || !event || !event.defaultPrevented) {
      return ourEventHandler?.(event);
    }
  }, "handleEvent");
}
__name6(composeEventHandlers, "composeEventHandlers");
function getOwnerWindow(element) {
  if (!canUseDOM) {
    throw new Error("Cannot access window outside of the DOM");
  }
  return element?.ownerDocument?.defaultView ?? window;
}
__name6(getOwnerWindow, "getOwnerWindow");
function getOwnerDocument(element) {
  if (!canUseDOM) {
    throw new Error("Cannot access document outside of the DOM");
  }
  return element?.ownerDocument ?? document;
}
__name6(getOwnerDocument, "getOwnerDocument");
function getActiveElement(node, activeDescendant = false) {
  const { activeElement } = getOwnerDocument(node);
  if (!activeElement?.nodeName) {
    return null;
  }
  if (isFrame(activeElement) && activeElement.contentDocument) {
    return getActiveElement(activeElement.contentDocument.body, activeDescendant);
  }
  if (activeDescendant) {
    const id = activeElement.getAttribute("aria-activedescendant");
    if (id) {
      const element = getOwnerDocument(activeElement).getElementById(id);
      if (element) {
        return element;
      }
    }
  }
  return activeElement;
}
__name6(getActiveElement, "getActiveElement");
function isFrame(element) {
  return element.tagName === "IFRAME";
}
__name6(isFrame, "isFrame");

// node_modules/@radix-ui/react-use-controllable-state/dist/index.mjs
var React10 = __toESM(require("react"), 1);

// node_modules/@radix-ui/primitive/dist/internal/is-development.false.mjs
var IS_DEVELOPMENT = false;

// node_modules/@radix-ui/react-use-controllable-state/dist/index.mjs
var React23 = __toESM(require("react"), 1);

// node_modules/@radix-ui/react-use-effect-event/dist/index.mjs
var React9 = __toESM(require("react"), 1);
var __defProp8 = Object.defineProperty;
var __name7 = (target, value) => __defProp8(target, "name", { value, configurable: true });
var useReactEffectEvent = React9[" useEffectEvent ".trim().toString()];
var useReactInsertionEffect = React9[" useInsertionEffect ".trim().toString()];
function useEffectEvent(callback) {
  if (typeof useReactEffectEvent === "function") {
    return useReactEffectEvent(callback);
  }
  const ref = React9.useRef(() => {
    throw new Error("Cannot call an event handler while rendering.");
  });
  if (typeof useReactInsertionEffect === "function") {
    useReactInsertionEffect(() => {
      ref.current = callback;
    });
  } else {
    useLayoutEffect2(() => {
      ref.current = callback;
    });
  }
  return React9.useMemo(() => ((...args) => ref.current?.(...args)), []);
}
__name7(useEffectEvent, "useEffectEvent");

// node_modules/@radix-ui/react-use-controllable-state/dist/index.mjs
var __defProp9 = Object.defineProperty;
var __name8 = (target, value) => __defProp9(target, "name", { value, configurable: true });
var useInsertionEffect = React10[" useInsertionEffect ".trim().toString()] || useLayoutEffect2;
function useControllableState({
  prop,
  defaultProp,
  onChange = /* @__PURE__ */ __name8(() => {
  }, "onChange"),
  caller
}) {
  const [uncontrolledProp, setUncontrolledProp, onChangeRef] = useUncontrolledState({
    defaultProp,
    onChange
  });
  const isControlled = prop !== void 0;
  const value = isControlled ? prop : uncontrolledProp;
  if (IS_DEVELOPMENT) {
    const isControlledRef = React10.useRef(prop !== void 0);
    React10.useEffect(() => {
      const wasControlled = isControlledRef.current;
      if (wasControlled !== isControlled) {
        const from = wasControlled ? "controlled" : "uncontrolled";
        const to = isControlled ? "controlled" : "uncontrolled";
        console.warn(
          `${caller} is changing from ${from} to ${to}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`
        );
      }
      isControlledRef.current = isControlled;
    }, [isControlled, caller]);
  }
  const setValue = React10.useCallback(
    (nextValue) => {
      if (isControlled) {
        const value2 = isFunction(nextValue) ? nextValue(prop) : nextValue;
        if (value2 !== prop) {
          onChangeRef.current?.(value2);
        }
      } else {
        setUncontrolledProp(nextValue);
      }
    },
    [isControlled, prop, setUncontrolledProp, onChangeRef]
  );
  return [value, setValue];
}
__name8(useControllableState, "useControllableState");
function useUncontrolledState({
  defaultProp,
  onChange
}) {
  const [value, setValue] = React10.useState(defaultProp);
  const prevValueRef = React10.useRef(value);
  const onChangeRef = React10.useRef(onChange);
  useInsertionEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);
  React10.useEffect(() => {
    if (prevValueRef.current !== value) {
      onChangeRef.current?.(value);
      prevValueRef.current = value;
    }
  }, [value, prevValueRef]);
  return [value, setValue, onChangeRef];
}
__name8(useUncontrolledState, "useUncontrolledState");
function isFunction(value) {
  return typeof value === "function";
}
__name8(isFunction, "isFunction");
var SYNC_STATE = /* @__PURE__ */ Symbol("RADIX:SYNC_STATE");
function useControllableStateReducer(reducer, userArgs, initialArg, init) {
  const { prop: controlledState, defaultProp, onChange: onChangeProp, caller } = userArgs;
  const isControlled = controlledState !== void 0;
  const onChange = useEffectEvent(onChangeProp);
  if (IS_DEVELOPMENT) {
    const isControlledRef = React23.useRef(controlledState !== void 0);
    React23.useEffect(() => {
      const wasControlled = isControlledRef.current;
      if (wasControlled !== isControlled) {
        const from = wasControlled ? "controlled" : "uncontrolled";
        const to = isControlled ? "controlled" : "uncontrolled";
        console.warn(
          `${caller} is changing from ${from} to ${to}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`
        );
      }
      isControlledRef.current = isControlled;
    }, [isControlled, caller]);
  }
  const args = [{ ...initialArg, state: defaultProp }];
  if (init) {
    args.push(init);
  }
  const [internalState, dispatch] = React23.useReducer(
    (state2, action) => {
      if (action.type === SYNC_STATE) {
        return { ...state2, state: action.state };
      }
      const next = reducer(state2, action);
      if (isControlled && !Object.is(next.state, state2.state)) {
        onChange(next.state);
      }
      return next;
    },
    ...args
  );
  const uncontrolledState = internalState.state;
  const prevValueRef = React23.useRef(uncontrolledState);
  React23.useEffect(() => {
    if (prevValueRef.current !== uncontrolledState) {
      prevValueRef.current = uncontrolledState;
      if (!isControlled) {
        onChange(uncontrolledState);
      }
    }
  }, [uncontrolledState, prevValueRef, isControlled]);
  const state = React23.useMemo(() => {
    const isControlled2 = controlledState !== void 0;
    if (isControlled2) {
      return { ...internalState, state: controlledState };
    }
    return internalState;
  }, [internalState, controlledState]);
  React23.useEffect(() => {
    if (isControlled && !Object.is(controlledState, internalState.state)) {
      dispatch({ type: SYNC_STATE, state: controlledState });
    }
  }, [controlledState, internalState.state, isControlled]);
  return [state, dispatch];
}
__name8(useControllableStateReducer, "useControllableStateReducer");

// node_modules/@radix-ui/react-collapsible/dist/index.mjs
var React13 = __toESM(require("react"), 1);

// node_modules/@radix-ui/react-presence/dist/index.mjs
var React24 = __toESM(require("react"), 1);
var React11 = __toESM(require("react"), 1);
var __defProp10 = Object.defineProperty;
var __name9 = (target, value) => __defProp10(target, "name", { value, configurable: true });
function useStateMachine(initialState, machine) {
  return React11.useReducer((state, event) => {
    const nextState = machine[state][event];
    return nextState ?? state;
  }, initialState);
}
__name9(useStateMachine, "useStateMachine");
var Presence = /* @__PURE__ */ __name9((props) => {
  const { present, children } = props;
  const presence = usePresence(present);
  const child = typeof children === "function" ? children({ present: presence.isPresent }) : React24.Children.only(children);
  const ref = useStableComposedRefs(presence.ref, getElementRef2(child));
  const forceMount = typeof children === "function";
  return forceMount || presence.isPresent ? React24.cloneElement(child, { ref }) : null;
}, "Presence");
function usePresence(present) {
  const [node, setNode] = React24.useState();
  const stylesRef = React24.useRef(null);
  const prevPresentRef = React24.useRef(present);
  const prevAnimationNameRef = React24.useRef("none");
  const mountAnimationNameRef = React24.useRef(void 0);
  const initialState = present ? "mounted" : "unmounted";
  const [state, send] = useStateMachine(initialState, {
    mounted: {
      UNMOUNT: "unmounted",
      ANIMATION_OUT: "unmountSuspended"
    },
    unmountSuspended: {
      MOUNT: "mounted",
      ANIMATION_END: "unmounted"
    },
    unmounted: {
      MOUNT: "mounted"
    }
  });
  React24.useEffect(() => {
    if (state === "mounted") {
      prevAnimationNameRef.current = mountAnimationNameRef.current ?? getAnimationName(stylesRef.current);
      mountAnimationNameRef.current = void 0;
    } else {
      prevAnimationNameRef.current = "none";
    }
  }, [state]);
  useLayoutEffect2(() => {
    const styles = stylesRef.current;
    const wasPresent = prevPresentRef.current;
    const hasPresentChanged = wasPresent !== present;
    if (hasPresentChanged) {
      const prevAnimationName = prevAnimationNameRef.current;
      const currentAnimationName = getAnimationName(styles);
      if (present) {
        mountAnimationNameRef.current = currentAnimationName;
        send("MOUNT");
      } else if (currentAnimationName === "none" || styles?.display === "none") {
        send("UNMOUNT");
      } else {
        const isAnimating = prevAnimationName !== currentAnimationName;
        if (wasPresent && isAnimating) {
          send("ANIMATION_OUT");
        } else {
          send("UNMOUNT");
        }
      }
      prevPresentRef.current = present;
    }
  }, [present, send]);
  useLayoutEffect2(() => {
    if (node) {
      let timeoutId;
      const ownerWindow = node.ownerDocument.defaultView ?? window;
      const handleAnimationEnd = /* @__PURE__ */ __name9((event) => {
        const currentAnimationName = getAnimationName(stylesRef.current);
        const isCurrentAnimation = currentAnimationName.includes(CSS.escape(event.animationName));
        if (event.target === node && isCurrentAnimation) {
          send("ANIMATION_END");
          if (!prevPresentRef.current) {
            const currentFillMode = node.style.animationFillMode;
            node.style.animationFillMode = "forwards";
            timeoutId = ownerWindow.setTimeout(() => {
              if (node.style.animationFillMode === "forwards") {
                node.style.animationFillMode = currentFillMode;
              }
            });
          }
        }
      }, "handleAnimationEnd");
      const handleAnimationStart = /* @__PURE__ */ __name9((event) => {
        if (event.target === node) {
          prevAnimationNameRef.current = getAnimationName(stylesRef.current);
        }
      }, "handleAnimationStart");
      node.addEventListener("animationstart", handleAnimationStart);
      node.addEventListener("animationcancel", handleAnimationEnd);
      node.addEventListener("animationend", handleAnimationEnd);
      return () => {
        ownerWindow.clearTimeout(timeoutId);
        node.removeEventListener("animationstart", handleAnimationStart);
        node.removeEventListener("animationcancel", handleAnimationEnd);
        node.removeEventListener("animationend", handleAnimationEnd);
      };
    } else {
      send("ANIMATION_END");
    }
  }, [node, send]);
  return {
    isPresent: ["mounted", "unmountSuspended"].includes(state),
    ref: React24.useCallback((node2) => {
      if (node2) {
        const styles = getComputedStyle(node2);
        stylesRef.current = styles;
        mountAnimationNameRef.current = getAnimationName(styles);
      } else {
        stylesRef.current = null;
      }
      setNode(node2);
    }, [])
  };
}
__name9(usePresence, "usePresence");
function setRef2(ref, value) {
  if (typeof ref === "function") {
    return ref(value);
  } else if (ref !== null && ref !== void 0) {
    ref.current = value;
  }
}
__name9(setRef2, "setRef");
function useStableComposedRefs(...refs) {
  const refsRef = React24.useRef(refs);
  refsRef.current = refs;
  return React24.useCallback((node) => {
    const currentRefs = refsRef.current;
    let hasCleanup = false;
    const cleanups = currentRefs.map((ref) => {
      const cleanup = setRef2(ref, node);
      if (!hasCleanup && typeof cleanup === "function") {
        hasCleanup = true;
      }
      return cleanup;
    });
    if (hasCleanup) {
      return () => {
        for (let i = 0; i < cleanups.length; i++) {
          const cleanup = cleanups[i];
          if (typeof cleanup === "function") {
            cleanup();
          } else {
            setRef2(currentRefs[i], null);
          }
        }
      };
    }
  }, []);
}
__name9(useStableComposedRefs, "useStableComposedRefs");
function getAnimationName(styles) {
  return styles?.animationName || "none";
}
__name9(getAnimationName, "getAnimationName");
function getElementRef2(element) {
  let getter = Object.getOwnPropertyDescriptor(element.props, "ref")?.get;
  let mayWarn = getter && "isReactWarning" in getter && getter.isReactWarning;
  if (mayWarn) {
    return element.ref;
  }
  getter = Object.getOwnPropertyDescriptor(element, "ref")?.get;
  mayWarn = getter && "isReactWarning" in getter && getter.isReactWarning;
  if (mayWarn) {
    return element.props.ref;
  }
  return element.props.ref || element.ref;
}
__name9(getElementRef2, "getElementRef");

// node_modules/@radix-ui/react-id/dist/index.mjs
var React12 = __toESM(require("react"), 1);
var __defProp11 = Object.defineProperty;
var __name10 = (target, value) => __defProp11(target, "name", { value, configurable: true });
var useReactId = React12[" useId ".trim().toString()] || (() => void 0);
var count = 0;
function useId(deterministicId) {
  const [id, setId] = React12.useState(useReactId());
  useLayoutEffect2(() => {
    if (!deterministicId) setId((reactId) => reactId ?? String(count++));
  }, [deterministicId]);
  return deterministicId || (id ? `radix-${id}` : "");
}
__name10(useId, "useId");

// node_modules/@radix-ui/react-collapsible/dist/index.mjs
var import_jsx_runtime17 = require("react/jsx-runtime");
var __defProp12 = Object.defineProperty;
var __name11 = (target, value) => __defProp12(target, "name", { value, configurable: true });
var COLLAPSIBLE_NAME = "Collapsible";
var [createCollapsibleContext, createCollapsibleScope] = createContextScope(COLLAPSIBLE_NAME);
var [CollapsibleProvider, useCollapsibleContext] = createCollapsibleContext(COLLAPSIBLE_NAME);
var Collapsible = /* @__PURE__ */ React13.forwardRef(
  /* @__PURE__ */ __name11(function Collapsible2(props, forwardedRef) {
    const {
      __scopeCollapsible,
      open: openProp,
      defaultOpen,
      disabled,
      onOpenChange,
      ...collapsibleProps
    } = props;
    const [open, setOpen] = useControllableState({
      prop: openProp,
      defaultProp: defaultOpen ?? false,
      onChange: onOpenChange,
      caller: COLLAPSIBLE_NAME
    });
    return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
      CollapsibleProvider,
      {
        scope: __scopeCollapsible,
        disabled,
        contentId: useId(),
        open,
        onOpenToggle: React13.useCallback(() => setOpen((prevOpen) => !prevOpen), [setOpen]),
        children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
          Primitive.div,
          {
            "data-state": getState(open),
            "data-disabled": disabled ? "" : void 0,
            ...collapsibleProps,
            ref: forwardedRef
          }
        )
      }
    );
  }, "Collapsible")
);
var TRIGGER_NAME = "CollapsibleTrigger";
var CollapsibleTrigger = /* @__PURE__ */ React13.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ __name11(function CollapsibleTrigger2(props, forwardedRef) {
    const { __scopeCollapsible, ...triggerProps } = props;
    const context = useCollapsibleContext(TRIGGER_NAME, __scopeCollapsible);
    return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
      Primitive.button,
      {
        type: "button",
        "aria-controls": context.open ? context.contentId : void 0,
        "aria-expanded": context.open || false,
        "data-state": getState(context.open),
        "data-disabled": context.disabled ? "" : void 0,
        disabled: context.disabled,
        ...triggerProps,
        ref: forwardedRef,
        onClick: composeEventHandlers(props.onClick, context.onOpenToggle)
      }
    );
  }, "CollapsibleTrigger")
);
var CONTENT_NAME = "CollapsibleContent";
var CollapsibleContent = /* @__PURE__ */ React13.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ __name11(function CollapsibleContent2(props, forwardedRef) {
    const { forceMount, ...contentProps } = props;
    const context = useCollapsibleContext(CONTENT_NAME, props.__scopeCollapsible);
    return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Presence, { present: forceMount || context.open, children: ({ present }) => /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(CollapsibleContentImpl, { ...contentProps, ref: forwardedRef, present }) });
  }, "CollapsibleContent")
);
var CollapsibleContentImpl = /* @__PURE__ */ React13.forwardRef(/* @__PURE__ */ __name11(function CollapsibleContentImpl2(props, forwardedRef) {
  const { __scopeCollapsible, present, children, ...contentProps } = props;
  const context = useCollapsibleContext(CONTENT_NAME, __scopeCollapsible);
  const [isPresent, setIsPresent] = React13.useState(present);
  const ref = React13.useRef(null);
  const composedRefs = useComposedRefs(forwardedRef, ref);
  const heightRef = React13.useRef(0);
  const height = heightRef.current;
  const widthRef = React13.useRef(0);
  const width = widthRef.current;
  const isOpen = context.open || isPresent;
  const isMountAnimationPreventedRef = React13.useRef(isOpen);
  const originalStylesRef = React13.useRef(void 0);
  React13.useEffect(() => {
    const rAF = requestAnimationFrame(() => isMountAnimationPreventedRef.current = false);
    return () => cancelAnimationFrame(rAF);
  }, []);
  useLayoutEffect2(() => {
    const node = ref.current;
    if (node) {
      originalStylesRef.current = originalStylesRef.current || {
        transitionDuration: node.style.transitionDuration,
        animationName: node.style.animationName
      };
      node.style.transitionDuration = "0s";
      node.style.animationName = "none";
      const rect = node.getBoundingClientRect();
      heightRef.current = rect.height;
      widthRef.current = rect.width;
      if (!isMountAnimationPreventedRef.current) {
        node.style.transitionDuration = originalStylesRef.current.transitionDuration;
        node.style.animationName = originalStylesRef.current.animationName;
      }
      setIsPresent(present);
    }
  }, [context.open, present]);
  return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
    Primitive.div,
    {
      "data-state": getState(context.open),
      "data-disabled": context.disabled ? "" : void 0,
      id: context.contentId,
      hidden: !isOpen,
      ...contentProps,
      ref: composedRefs,
      style: {
        [`--radix-collapsible-content-height`]: height ? `${height}px` : void 0,
        [`--radix-collapsible-content-width`]: width ? `${width}px` : void 0,
        ...props.style
      },
      children: isOpen && children
    }
  );
}, "CollapsibleContentImpl"));
function getState(open) {
  return open ? "open" : "closed";
}
__name11(getState, "getState");

// node_modules/@radix-ui/react-direction/dist/index.mjs
var React14 = __toESM(require("react"), 1);
var import_jsx_runtime18 = require("react/jsx-runtime");
var __defProp13 = Object.defineProperty;
var __name12 = (target, value) => __defProp13(target, "name", { value, configurable: true });
var Direction = {
  LTR: "ltr",
  RTL: "rtl"
};
var DirectionContext = React14.createContext(void 0);
function useDirection(localDir) {
  const globalDir = React14.useContext(DirectionContext);
  return localDir || globalDir || Direction.LTR;
}
__name12(useDirection, "useDirection");

// node_modules/@radix-ui/react-accordion/dist/index.mjs
var import_jsx_runtime19 = require("react/jsx-runtime");
var __defProp14 = Object.defineProperty;
var __name13 = (target, value) => __defProp14(target, "name", { value, configurable: true });
var AccordionType = {
  Single: "single",
  Multiple: "multiple"
};
var Orientation = {
  Vertical: "vertical",
  Horizontal: "horizontal"
};
var Direction2 = {
  LTR: "ltr",
  RTL: "rtl"
};
var ACCORDION_NAME = "Accordion";
var ACCORDION_KEYS = ["Home", "End", "ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight"];
var [Collection, { useGetCollection, createCollectionScope }] = createCollection2(ACCORDION_NAME);
var [createAccordionContext, createAccordionScope] = createContextScope(ACCORDION_NAME, [
  createCollectionScope,
  createCollapsibleScope
]);
var useCollapsibleScope = createCollapsibleScope();
var Accordion = /* @__PURE__ */ React15.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ __name13(function Accordion2(props, forwardedRef) {
    const { type, ...accordionProps } = props;
    const singleProps = accordionProps;
    const multipleProps = accordionProps;
    return /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Collection.Provider, { scope: props.__scopeAccordion, children: type === AccordionType.Multiple ? /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(AccordionImplMultiple, { ...multipleProps, ref: forwardedRef }) : /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(AccordionImplSingle, { ...singleProps, ref: forwardedRef }) });
  }, "Accordion")
);
var [AccordionValueProvider, useAccordionValueContext] = createAccordionContext(ACCORDION_NAME);
var [AccordionCollapsibleProvider, useAccordionCollapsibleContext] = createAccordionContext(
  ACCORDION_NAME,
  { collapsible: false }
);
var AccordionImplSingle = /* @__PURE__ */ React15.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ __name13(function AccordionImplSingle2(props, forwardedRef) {
    const {
      value: valueProp,
      defaultValue,
      onValueChange = /* @__PURE__ */ __name13(() => {
      }, "onValueChange"),
      collapsible = false,
      ...accordionSingleProps
    } = props;
    const [value, setValue] = useControllableState({
      prop: valueProp,
      defaultProp: defaultValue ?? "",
      onChange: onValueChange,
      caller: ACCORDION_NAME
    });
    return /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
      AccordionValueProvider,
      {
        scope: props.__scopeAccordion,
        value: React15.useMemo(() => value ? [value] : [], [value]),
        onItemOpen: setValue,
        onItemClose: React15.useCallback(() => collapsible && setValue(""), [collapsible, setValue]),
        children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(AccordionCollapsibleProvider, { scope: props.__scopeAccordion, collapsible, children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(AccordionImpl, { ...accordionSingleProps, ref: forwardedRef }) })
      }
    );
  }, "AccordionImplSingle")
);
var AccordionImplMultiple = /* @__PURE__ */ React15.forwardRef(/* @__PURE__ */ __name13(function AccordionImplMultiple2(props, forwardedRef) {
  const {
    value: valueProp,
    defaultValue,
    onValueChange = /* @__PURE__ */ __name13(() => {
    }, "onValueChange"),
    ...accordionMultipleProps
  } = props;
  const [value, setValue] = useControllableState({
    prop: valueProp,
    defaultProp: defaultValue ?? [],
    onChange: onValueChange,
    caller: ACCORDION_NAME
  });
  const handleItemOpen = React15.useCallback(
    (itemValue) => setValue((prevValue = []) => [...prevValue, itemValue]),
    [setValue]
  );
  const handleItemClose = React15.useCallback(
    (itemValue) => setValue((prevValue = []) => prevValue.filter((value2) => value2 !== itemValue)),
    [setValue]
  );
  return /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
    AccordionValueProvider,
    {
      scope: props.__scopeAccordion,
      value,
      onItemOpen: handleItemOpen,
      onItemClose: handleItemClose,
      children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(AccordionCollapsibleProvider, { scope: props.__scopeAccordion, collapsible: true, children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(AccordionImpl, { ...accordionMultipleProps, ref: forwardedRef }) })
    }
  );
}, "AccordionImplMultiple"));
var [AccordionImplProvider, useAccordionContext] = createAccordionContext(ACCORDION_NAME);
var AccordionImpl = /* @__PURE__ */ React15.forwardRef(
  /* @__PURE__ */ __name13(function AccordionImpl2(props, forwardedRef) {
    const {
      __scopeAccordion,
      disabled,
      dir,
      orientation = Orientation.Vertical,
      ...accordionProps
    } = props;
    const accordionRef = React15.useRef(null);
    const composedRefs = useComposedRefs(accordionRef, forwardedRef);
    const getCollection = useGetCollection(__scopeAccordion);
    const direction = useDirection(dir);
    const isDirectionLTR = direction === Direction2.LTR;
    const handleKeyDown = composeEventHandlers(props.onKeyDown, (event) => {
      if (!ACCORDION_KEYS.includes(event.key)) {
        return;
      }
      const collection = getCollection();
      const target = event.target;
      const triggerCollection = collection.filter(([, item]) => !item.element.disabled);
      const triggerIndex = triggerCollection.findIndex(([, item]) => item.element === target);
      const triggerCount = triggerCollection.size;
      if (triggerIndex === -1) {
        return;
      }
      event.preventDefault();
      let nextIndex = triggerIndex;
      const homeIndex = 0;
      const endIndex = triggerCount - 1;
      const moveNext = /* @__PURE__ */ __name13(() => {
        nextIndex = triggerIndex + 1;
        if (nextIndex > endIndex) {
          nextIndex = homeIndex;
        }
      }, "moveNext");
      const movePrev = /* @__PURE__ */ __name13(() => {
        nextIndex = triggerIndex - 1;
        if (nextIndex < homeIndex) {
          nextIndex = endIndex;
        }
      }, "movePrev");
      switch (event.key) {
        case "Home":
          nextIndex = homeIndex;
          break;
        case "End":
          nextIndex = endIndex;
          break;
        case "ArrowRight":
          if (orientation === Orientation.Horizontal) {
            if (isDirectionLTR) {
              moveNext();
            } else {
              movePrev();
            }
          }
          break;
        case "ArrowDown":
          if (orientation === Orientation.Vertical) {
            moveNext();
          }
          break;
        case "ArrowLeft":
          if (orientation === Orientation.Horizontal) {
            if (isDirectionLTR) {
              movePrev();
            } else {
              moveNext();
            }
          }
          break;
        case "ArrowUp":
          if (orientation === Orientation.Vertical) {
            movePrev();
          }
          break;
      }
      const clampedIndex = nextIndex % triggerCount;
      triggerCollection.at(clampedIndex)?.element.focus();
    });
    return /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
      AccordionImplProvider,
      {
        scope: __scopeAccordion,
        disabled,
        direction: dir,
        orientation,
        children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Collection.Slot, { scope: __scopeAccordion, children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
          Primitive.div,
          {
            ...accordionProps,
            "data-orientation": orientation,
            ref: composedRefs,
            onKeyDown: disabled ? void 0 : handleKeyDown
          }
        ) })
      }
    );
  }, "AccordionImpl")
);
var ITEM_NAME = "AccordionItem";
var [AccordionItemProvider, useAccordionItemContext] = createAccordionContext(ITEM_NAME);
var AccordionItem = /* @__PURE__ */ React15.forwardRef(
  /* @__PURE__ */ __name13(function AccordionItem2(props, forwardedRef) {
    const { __scopeAccordion, value, ...accordionItemProps } = props;
    const accordionContext = useAccordionContext(ITEM_NAME, __scopeAccordion);
    const valueContext = useAccordionValueContext(ITEM_NAME, __scopeAccordion);
    const collapsibleScope = useCollapsibleScope(__scopeAccordion);
    const triggerId = useId();
    const open = value && valueContext.value.includes(value) || false;
    const disabled = accordionContext.disabled || props.disabled;
    return /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
      AccordionItemProvider,
      {
        scope: __scopeAccordion,
        open,
        disabled,
        triggerId,
        children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
          Collapsible,
          {
            "data-orientation": accordionContext.orientation,
            "data-state": getState2(open),
            ...collapsibleScope,
            ...accordionItemProps,
            ref: forwardedRef,
            disabled,
            open,
            onOpenChange: (open2) => {
              if (open2) {
                valueContext.onItemOpen(value);
              } else {
                valueContext.onItemClose(value);
              }
            }
          }
        )
      }
    );
  }, "AccordionItem")
);
var HEADER_NAME = "AccordionHeader";
var AccordionHeader = /* @__PURE__ */ React15.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ __name13(function AccordionHeader2(props, forwardedRef) {
    const { __scopeAccordion, ...headerProps } = props;
    const accordionContext = useAccordionContext(ACCORDION_NAME, __scopeAccordion);
    const itemContext = useAccordionItemContext(HEADER_NAME, __scopeAccordion);
    return /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
      Primitive.h3,
      {
        "data-orientation": accordionContext.orientation,
        "data-state": getState2(itemContext.open),
        "data-disabled": itemContext.disabled ? "" : void 0,
        ...headerProps,
        ref: forwardedRef
      }
    );
  }, "AccordionHeader")
);
var TRIGGER_NAME2 = "AccordionTrigger";
var AccordionTrigger = /* @__PURE__ */ React15.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ __name13(function AccordionTrigger2(props, forwardedRef) {
    const { __scopeAccordion, ...triggerProps } = props;
    const accordionContext = useAccordionContext(ACCORDION_NAME, __scopeAccordion);
    const itemContext = useAccordionItemContext(TRIGGER_NAME2, __scopeAccordion);
    const collapsibleContext = useAccordionCollapsibleContext(TRIGGER_NAME2, __scopeAccordion);
    const collapsibleScope = useCollapsibleScope(__scopeAccordion);
    return /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Collection.ItemSlot, { scope: __scopeAccordion, children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
      CollapsibleTrigger,
      {
        "aria-disabled": itemContext.open && !collapsibleContext.collapsible || void 0,
        "data-orientation": accordionContext.orientation,
        id: itemContext.triggerId,
        ...collapsibleScope,
        ...triggerProps,
        ref: forwardedRef
      }
    ) });
  }, "AccordionTrigger")
);
var CONTENT_NAME2 = "AccordionContent";
var AccordionContent = /* @__PURE__ */ React15.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ __name13(function AccordionContent2(props, forwardedRef) {
    const { __scopeAccordion, ...contentProps } = props;
    const accordionContext = useAccordionContext(ACCORDION_NAME, __scopeAccordion);
    const itemContext = useAccordionItemContext(CONTENT_NAME2, __scopeAccordion);
    const collapsibleScope = useCollapsibleScope(__scopeAccordion);
    return /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
      CollapsibleContent,
      {
        role: "region",
        "aria-labelledby": itemContext.triggerId,
        "data-orientation": accordionContext.orientation,
        ...collapsibleScope,
        ...contentProps,
        ref: forwardedRef,
        style: {
          "--radix-accordion-content-height": "var(--radix-collapsible-content-height)",
          "--radix-accordion-content-width": "var(--radix-collapsible-content-width)",
          ...props.style
        }
      }
    );
  }, "AccordionContent")
);
function getState2(open) {
  return open ? "open" : "closed";
}
__name13(getState2, "getState");

// node_modules/@radix-ui/react-use-callback-ref/dist/index.mjs
var React16 = __toESM(require("react"), 1);
var __defProp15 = Object.defineProperty;
var __name14 = (target, value) => __defProp15(target, "name", { value, configurable: true });
var useReactInsertionEffect2 = React16[" useInsertionEffect ".trim().toString()];
function useCallbackRef(callback) {
  const callbackRef = React16.useRef(callback);
  if (typeof useReactInsertionEffect2 === "function") {
    useReactInsertionEffect2(() => {
      callbackRef.current = callback;
    });
  } else {
    useLayoutEffect2(() => {
      callbackRef.current = callback;
    });
  }
  return React16.useMemo(() => ((...args) => callbackRef.current?.(...args)), []);
}
__name14(useCallbackRef, "useCallbackRef");

// node_modules/@radix-ui/react-roving-focus/dist/index.mjs
var React18 = __toESM(require("react"), 1);

// node_modules/@radix-ui/react-use-is-hydrated/dist/index.mjs
var React25 = __toESM(require("react"), 1);
var React17 = __toESM(require("react"), 1);
var __defProp16 = Object.defineProperty;
var __name15 = (target, value) => __defProp16(target, "name", { value, configurable: true });
var _isHydrated = false;
function useIsHydrated() {
  const [isHydrated, setIsHydrated] = React17.useState(_isHydrated);
  React17.useEffect(() => {
    if (!_isHydrated) {
      _isHydrated = true;
      setIsHydrated(true);
    }
  }, []);
  return isHydrated;
}
__name15(useIsHydrated, "useIsHydrated");
var useReactSyncExternalStore = React25[" useSyncExternalStore ".trim().toString()];
function subscribe() {
  return () => {
  };
}
__name15(subscribe, "subscribe");
function useIsHydratedModern() {
  return useReactSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );
}
__name15(useIsHydratedModern, "useIsHydratedModern");
var useIsHydrated2 = typeof useReactSyncExternalStore === "function" ? useIsHydratedModern : useIsHydrated;

// node_modules/@radix-ui/react-roving-focus/dist/index.mjs
var import_jsx_runtime20 = require("react/jsx-runtime");
var __defProp17 = Object.defineProperty;
var __name16 = (target, value) => __defProp17(target, "name", { value, configurable: true });
var ENTRY_FOCUS = "rovingFocusGroup.onEntryFocus";
var EVENT_OPTIONS = { bubbles: false, cancelable: true };
var GROUP_NAME = "RovingFocusGroup";
var [Collection2, useCollection, createCollectionScope2] = createCollection(GROUP_NAME);
var [createRovingFocusGroupContext, createRovingFocusGroupScope] = createContextScope(
  GROUP_NAME,
  [createCollectionScope2]
);
var Orientation2 = {
  Vertical: "vertical",
  Horizontal: "horizontal"
};
var Direction3 = {
  LTR: "ltr",
  RTL: "rtl"
};
var [RovingFocusProvider, useRovingFocusContext] = createRovingFocusGroupContext(GROUP_NAME);
var RovingFocusGroup = /* @__PURE__ */ React18.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ __name16(function RovingFocusGroup2(props, forwardedRef) {
    return /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Collection2.Provider, { scope: props.__scopeRovingFocusGroup, children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(Collection2.Slot, { scope: props.__scopeRovingFocusGroup, children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(RovingFocusGroupImpl, { ...props, ref: forwardedRef }) }) });
  }, "RovingFocusGroup")
);
var RovingFocusGroupImpl = /* @__PURE__ */ React18.forwardRef(/* @__PURE__ */ __name16(function RovingFocusGroupImpl2(props, forwardedRef) {
  const {
    __scopeRovingFocusGroup,
    orientation,
    loop = false,
    dir,
    currentTabStopId: currentTabStopIdProp,
    defaultCurrentTabStopId,
    onCurrentTabStopIdChange,
    onEntryFocus,
    preventScrollOnEntryFocus = false,
    ...groupProps
  } = props;
  const ref = React18.useRef(null);
  const composedRefs = useComposedRefs(forwardedRef, ref);
  const direction = useDirection(dir);
  const [currentTabStopId, setCurrentTabStopId] = useControllableState({
    prop: currentTabStopIdProp,
    defaultProp: defaultCurrentTabStopId ?? null,
    onChange: onCurrentTabStopIdChange,
    caller: GROUP_NAME
  });
  const [isTabbingBackOut, setIsTabbingBackOut] = React18.useState(false);
  const handleEntryFocus = useCallbackRef(onEntryFocus);
  const getItems = useCollection(__scopeRovingFocusGroup);
  const isClickFocusRef = React18.useRef(false);
  const [focusableItemsCount, setFocusableItemsCount] = React18.useState(0);
  React18.useEffect(() => {
    const node = ref.current;
    if (node) {
      node.addEventListener(ENTRY_FOCUS, handleEntryFocus);
      return () => node.removeEventListener(ENTRY_FOCUS, handleEntryFocus);
    }
  }, [handleEntryFocus]);
  return /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
    RovingFocusProvider,
    {
      scope: __scopeRovingFocusGroup,
      orientation,
      dir: direction,
      loop,
      currentTabStopId,
      onItemFocus: React18.useCallback(
        (tabStopId) => setCurrentTabStopId(tabStopId),
        [setCurrentTabStopId]
      ),
      onItemShiftTab: React18.useCallback(() => setIsTabbingBackOut(true), []),
      onFocusableItemAdd: React18.useCallback(
        () => setFocusableItemsCount((prevCount) => prevCount + 1),
        []
      ),
      onFocusableItemRemove: React18.useCallback(
        () => setFocusableItemsCount((prevCount) => prevCount - 1),
        []
      ),
      children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
        Primitive.div,
        {
          tabIndex: isTabbingBackOut || focusableItemsCount === 0 ? -1 : 0,
          "data-orientation": orientation,
          ...groupProps,
          ref: composedRefs,
          style: { outline: "none", ...props.style },
          onMouseDown: composeEventHandlers(props.onMouseDown, () => {
            isClickFocusRef.current = true;
          }),
          onFocus: composeEventHandlers(props.onFocus, (event) => {
            const isKeyboardFocus = !isClickFocusRef.current;
            if (event.target === event.currentTarget && isKeyboardFocus && !isTabbingBackOut) {
              const entryFocusEvent = new CustomEvent(ENTRY_FOCUS, EVENT_OPTIONS);
              event.currentTarget.dispatchEvent(entryFocusEvent);
              if (!entryFocusEvent.defaultPrevented) {
                const items = getItems().filter((item) => item.focusable);
                const activeItem = items.find((item) => item.active);
                const currentItem = items.find((item) => item.id === currentTabStopId);
                const candidateItems = [activeItem, currentItem, ...items].filter(
                  Boolean
                );
                const candidateNodes = candidateItems.map((item) => item.ref.current);
                focusFirst(candidateNodes, preventScrollOnEntryFocus);
              }
            }
            isClickFocusRef.current = false;
          }),
          onBlur: composeEventHandlers(props.onBlur, () => setIsTabbingBackOut(false))
        }
      )
    }
  );
}, "RovingFocusGroupImpl"));
var ITEM_NAME2 = "RovingFocusGroupItem";
var RovingFocusGroupItem = /* @__PURE__ */ React18.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ __name16(function RovingFocusGroupItem2(props, forwardedRef) {
    const {
      __scopeRovingFocusGroup,
      focusable = true,
      active = false,
      tabStopId,
      children,
      ...itemProps
    } = props;
    const autoId = useId();
    const id = tabStopId || autoId;
    const context = useRovingFocusContext(ITEM_NAME2, __scopeRovingFocusGroup);
    const isCurrentTabStop = context.currentTabStopId === id;
    const getItems = useCollection(__scopeRovingFocusGroup);
    const { onFocusableItemAdd, onFocusableItemRemove, currentTabStopId } = context;
    const isHydrated = useIsHydrated2();
    useLayoutEffect2(() => {
      if (!isHydrated || !focusable) {
        return;
      }
      onFocusableItemAdd();
      return () => onFocusableItemRemove();
    }, [isHydrated, focusable, onFocusableItemAdd, onFocusableItemRemove]);
    React18.useEffect(() => {
      if (isHydrated || !focusable) {
        return;
      }
      onFocusableItemAdd();
      return () => onFocusableItemRemove();
    }, [isHydrated, focusable, onFocusableItemAdd, onFocusableItemRemove]);
    return /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
      Collection2.ItemSlot,
      {
        scope: __scopeRovingFocusGroup,
        id,
        focusable,
        active,
        children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
          Primitive.span,
          {
            tabIndex: isCurrentTabStop ? 0 : -1,
            "data-orientation": context.orientation,
            ...itemProps,
            ref: forwardedRef,
            onMouseDown: composeEventHandlers(props.onMouseDown, (event) => {
              if (!focusable) event.preventDefault();
              else context.onItemFocus(id);
            }),
            onFocus: composeEventHandlers(props.onFocus, () => context.onItemFocus(id)),
            onKeyDown: composeEventHandlers(props.onKeyDown, (event) => {
              if (event.key === "Tab" && event.shiftKey) {
                context.onItemShiftTab();
                return;
              }
              if (event.target !== event.currentTarget) return;
              const focusIntent = getFocusIntent(event, context.orientation, context.dir);
              if (focusIntent !== void 0) {
                if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
                event.preventDefault();
                const items = getItems().filter((item) => item.focusable);
                let candidateNodes = items.map((item) => item.ref.current);
                if (focusIntent === "last") candidateNodes.reverse();
                else if (focusIntent === "prev" || focusIntent === "next") {
                  if (focusIntent === "prev") candidateNodes.reverse();
                  const currentIndex = candidateNodes.indexOf(event.currentTarget);
                  candidateNodes = context.loop ? wrapArray(candidateNodes, currentIndex + 1) : candidateNodes.slice(currentIndex + 1);
                }
                setTimeout(() => focusFirst(candidateNodes));
              }
            }),
            children: typeof children === "function" ? children({ isCurrentTabStop, hasTabStop: currentTabStopId != null }) : children
          }
        )
      }
    );
  }, "RovingFocusGroupItem")
);
var MAP_KEY_TO_FOCUS_INTENT = {
  ArrowLeft: "prev",
  ArrowUp: "prev",
  ArrowRight: "next",
  ArrowDown: "next",
  PageUp: "first",
  Home: "first",
  PageDown: "last",
  End: "last"
};
function getDirectionAwareKey(key, dir) {
  if (dir !== Direction3.RTL) return key;
  return key === "ArrowLeft" ? "ArrowRight" : key === "ArrowRight" ? "ArrowLeft" : key;
}
__name16(getDirectionAwareKey, "getDirectionAwareKey");
function getFocusIntent(event, orientation, dir) {
  const key = getDirectionAwareKey(event.key, dir);
  if (orientation === Orientation2.Vertical && ["ArrowLeft", "ArrowRight"].includes(key)) {
    return void 0;
  }
  if (orientation === Orientation2.Horizontal && ["ArrowUp", "ArrowDown"].includes(key)) {
    return void 0;
  }
  return MAP_KEY_TO_FOCUS_INTENT[key];
}
__name16(getFocusIntent, "getFocusIntent");
function focusFirst(candidates, preventScroll = false) {
  const PREVIOUSLY_FOCUSED_ELEMENT = document.activeElement;
  for (const candidate of candidates) {
    if (candidate === PREVIOUSLY_FOCUSED_ELEMENT) return;
    candidate.focus({ preventScroll });
    if (document.activeElement !== PREVIOUSLY_FOCUSED_ELEMENT) return;
  }
}
__name16(focusFirst, "focusFirst");
function wrapArray(array, startIndex) {
  return array.map((_, index) => array[(startIndex + index) % array.length]);
}
__name16(wrapArray, "wrapArray");

// node_modules/@radix-ui/react-tabs/dist/index.mjs
var dist_exports3 = {};
__export(dist_exports3, {
  Content: () => TabsContent,
  List: () => TabsList,
  Root: () => Tabs,
  Tabs: () => Tabs,
  TabsContent: () => TabsContent,
  TabsList: () => TabsList,
  TabsTrigger: () => TabsTrigger,
  Trigger: () => TabsTrigger,
  createTabsScope: () => createTabsScope
});
var React19 = __toESM(require("react"), 1);
var import_jsx_runtime21 = require("react/jsx-runtime");
var __defProp18 = Object.defineProperty;
var __name17 = (target, value) => __defProp18(target, "name", { value, configurable: true });
var ActivationMode = {
  Automatic: "automatic",
  Manual: "manual"
};
var TABS_NAME = "Tabs";
var [createTabsContext, createTabsScope] = createContextScope(TABS_NAME, [
  createRovingFocusGroupScope
]);
var useRovingFocusGroupScope = createRovingFocusGroupScope();
var [TabsProvider, useTabsContext] = createTabsContext(TABS_NAME);
var Tabs = /* @__PURE__ */ React19.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ __name17(function Tabs2(props, forwardedRef) {
    const {
      __scopeTabs,
      value: valueProp,
      onValueChange,
      defaultValue,
      orientation = "horizontal",
      dir,
      activationMode = ActivationMode.Automatic,
      ...tabsProps
    } = props;
    const direction = useDirection(dir);
    const [value, setValue] = useControllableState({
      prop: valueProp,
      onChange: onValueChange,
      defaultProp: defaultValue ?? "",
      caller: TABS_NAME
    });
    return /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
      TabsProvider,
      {
        scope: __scopeTabs,
        baseId: useId(),
        value,
        onValueChange: setValue,
        orientation,
        dir: direction,
        activationMode,
        children: /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
          Primitive.div,
          {
            dir: direction,
            "data-orientation": orientation,
            ...tabsProps,
            ref: forwardedRef
          }
        )
      }
    );
  }, "Tabs")
);
var TAB_LIST_NAME = "TabsList";
var TabsList = /* @__PURE__ */ React19.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ __name17(function TabsList2(props, forwardedRef) {
    const { __scopeTabs, loop = true, ...listProps } = props;
    const context = useTabsContext(TAB_LIST_NAME, __scopeTabs);
    const rovingFocusGroupScope = useRovingFocusGroupScope(__scopeTabs);
    return /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
      RovingFocusGroup,
      {
        asChild: true,
        ...rovingFocusGroupScope,
        orientation: context.orientation,
        dir: context.dir,
        loop,
        children: /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
          Primitive.div,
          {
            role: "tablist",
            "aria-orientation": context.orientation,
            ...listProps,
            ref: forwardedRef
          }
        )
      }
    );
  }, "TabsList")
);
var TRIGGER_NAME3 = "TabsTrigger";
var TabsTrigger = /* @__PURE__ */ React19.forwardRef(
  /* @__PURE__ */ __name17(function TabsTrigger2(props, forwardedRef) {
    const { __scopeTabs, value, disabled = false, ...triggerProps } = props;
    const context = useTabsContext(TRIGGER_NAME3, __scopeTabs);
    const rovingFocusGroupScope = useRovingFocusGroupScope(__scopeTabs);
    const triggerId = makeTriggerId(context.baseId, value);
    const contentId = makeContentId(context.baseId, value);
    const isSelected = value === context.value;
    return /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
      RovingFocusGroupItem,
      {
        asChild: true,
        ...rovingFocusGroupScope,
        focusable: !disabled,
        active: isSelected,
        children: /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
          Primitive.button,
          {
            type: "button",
            role: "tab",
            "aria-selected": isSelected,
            "aria-controls": contentId,
            "data-state": isSelected ? "active" : "inactive",
            "data-disabled": disabled ? "" : void 0,
            disabled,
            id: triggerId,
            ...triggerProps,
            ref: forwardedRef,
            onMouseDown: composeEventHandlers(props.onMouseDown, (event) => {
              if (!disabled && event.button === 0 && event.ctrlKey === false) {
                event.currentTarget.focus();
                context.onValueChange(value);
              } else {
                event.preventDefault();
              }
            }),
            onKeyDown: composeEventHandlers(props.onKeyDown, (event) => {
              if (disabled || event.target !== event.currentTarget) {
                return;
              }
              if ([" ", "Enter"].includes(event.key)) {
                context.onValueChange(value);
              }
            }),
            onFocus: composeEventHandlers(props.onFocus, () => {
              const isAutomaticActivation = context.activationMode !== ActivationMode.Manual;
              if (!isSelected && !disabled && isAutomaticActivation) {
                context.onValueChange(value);
              }
            })
          }
        )
      }
    );
  }, "TabsTrigger")
);
var CONTENT_NAME3 = "TabsContent";
var TabsContent = /* @__PURE__ */ React19.forwardRef(
  /* @__PURE__ */ __name17(function TabsContent2(props, forwardedRef) {
    const { __scopeTabs, value, forceMount, children, ...contentProps } = props;
    const context = useTabsContext(CONTENT_NAME3, __scopeTabs);
    const triggerId = makeTriggerId(context.baseId, value);
    const contentId = makeContentId(context.baseId, value);
    const isSelected = value === context.value;
    const isMountAnimationPreventedRef = React19.useRef(isSelected);
    React19.useEffect(() => {
      const rAF = requestAnimationFrame(() => isMountAnimationPreventedRef.current = false);
      return () => cancelAnimationFrame(rAF);
    }, []);
    return /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(Presence, { present: forceMount || isSelected, children: ({ present }) => /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
      Primitive.div,
      {
        "data-state": isSelected ? "active" : "inactive",
        "data-orientation": context.orientation,
        role: "tabpanel",
        "aria-labelledby": triggerId,
        hidden: !present,
        id: contentId,
        tabIndex: 0,
        ...contentProps,
        ref: forwardedRef,
        style: {
          ...props.style,
          animationDuration: isMountAnimationPreventedRef.current ? "0s" : void 0
        },
        children: present && children
      }
    ) });
  }, "TabsContent")
);
function makeTriggerId(baseId, value) {
  return `${baseId}-trigger-${value}`;
}
__name17(makeTriggerId, "makeTriggerId");
function makeContentId(baseId, value) {
  return `${baseId}-content-${value}`;
}
__name17(makeContentId, "makeContentId");

// src/ui/accordion.tsx
var import_jsx_runtime22 = require("react/jsx-runtime");
function Accordion3({
  ...props
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(dist_exports.Root, { "data-slot": "accordion", ...props });
}
function AccordionItem3({
  className,
  ...props
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
    dist_exports.Item,
    {
      "data-slot": "accordion-item",
      className: cn("border-b last:border-b-0", className),
      ...props
    }
  );
}
function AccordionTrigger3({
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(dist_exports.Header, { className: "flex", children: /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)(
    dist_exports.Trigger,
    {
      "data-slot": "accordion-trigger",
      className: cn(
        "flex flex-1 items-start justify-between gap-4 rounded-md py-4 text-left text-sm font-medium transition-all outline-none hover:underline focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 [&[data-state=open]>svg]:rotate-180",
        className
      ),
      ...props,
      children: [
        children,
        /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(ChevronDown, { className: "pointer-events-none size-4 shrink-0 translate-y-0.5 text-muted-foreground transition-transform duration-200" })
      ]
    }
  ) });
}
function AccordionContent3({
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
    dist_exports.Content,
    {
      "data-slot": "accordion-content",
      className: "overflow-hidden text-sm data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down",
      ...props,
      children: /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("div", { className: cn("pt-0 pb-4", className), children })
    }
  );
}

// src/components/accordion.tsx
var import_jsx_runtime23 = require("react/jsx-runtime");
function AccordionRender({
  items = [],
  style = "bordered",
  allowMultiple = false,
  defaultOpenFirst = true,
  iconStyle = "chevron",
  maxWidth = "4xl",
  paddingY = "md"
}) {
  const [openIndexes, setOpenIndexes] = React20.useState(() => {
    return defaultOpenFirst && items.length > 0 ? [0] : [];
  });
  const toggleItem = (index) => {
    setOpenIndexes((prev) => {
      const isOpen = prev.includes(index);
      if (isOpen) {
        return prev.filter((i) => i !== index);
      }
      if (allowMultiple) {
        return [...prev, index];
      }
      return [index];
    });
  };
  const maxWidthClasses4 = {
    full: "max-w-full",
    "5xl": "max-w-5xl",
    "4xl": "max-w-4xl",
    "3xl": "max-w-3xl",
    "2xl": "max-w-2xl"
  };
  const paddingClasses4 = {
    none: "py-0",
    sm: "py-4",
    md: "py-8",
    lg: "py-12"
  };
  const safeItems = items || [];
  if (safeItems.length === 0) {
    return /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { className: "w-full text-center py-6 text-sm text-muted-foreground border border-dashed rounded-lg", children: "No accordion items added yet. Click to add items." });
  }
  if (style === "tabs") {
    const wrapper = cn(
      "w-full mx-auto px-4 sm:px-6",
      maxWidthClasses4[maxWidth] || "max-w-4xl",
      paddingClasses4[paddingY] || "py-8"
    );
    const inner = cn("w-full space-y-2");
    const items2 = safeItems.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(
      AccordionItem3,
      {
        value: `item-${index}`,
        className: "rounded-md border-none px-4 data-[state=open]:bg-secondary",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(AccordionTrigger3, { className: "data-[state=closed]:py-2", children: item.title || `Item ${index + 1}` }),
          /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(AccordionContent3, { className: "whitespace-pre-line leading-relaxed", children: item.content })
        ]
      },
      index
    ));
    if (allowMultiple) {
      return /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { className: wrapper, children: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
        Accordion3,
        {
          className: inner,
          type: "multiple",
          defaultValue: defaultOpenFirst ? ["item-0"] : [],
          children: items2
        }
      ) });
    }
    return /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { className: wrapper, children: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
      Accordion3,
      {
        className: inner,
        type: "single",
        collapsible: true,
        defaultValue: defaultOpenFirst ? "item-0" : "",
        children: items2
      }
    ) });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
    "div",
    {
      className: cn(
        "w-full mx-auto px-4 sm:px-6",
        maxWidthClasses4[maxWidth] || "max-w-4xl",
        paddingClasses4[paddingY] || "py-8"
      ),
      children: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
        "div",
        {
          className: cn(
            style === "bordered" && "border border-border rounded-sm divide-y divide-border bg-card shadow-xs overflow-hidden",
            style === "separated" && "space-y-3",
            style === "minimal" && "divide-y divide-border"
          ),
          children: safeItems.map((item, index) => {
            const isOpen = openIndexes.includes(index);
            return /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(
              "div",
              {
                className: cn(
                  style === "separated" && "border border-border/80 rounded-sm bg-card shadow-xs transition-shadow hover:shadow-sm overflow-hidden"
                ),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(
                    "button",
                    {
                      type: "button",
                      onClick: () => toggleItem(index),
                      "aria-expanded": isOpen,
                      className: cn(
                        "w-full flex items-center justify-between gap-4 text-left font-medium transition-colors cursor-pointer select-none",
                        style === "bordered" && "p-4 sm:p-5 hover:bg-muted/50",
                        style === "separated" && "p-4 sm:p-5 hover:bg-muted/30",
                        style === "minimal" && "py-4 hover:text-primary"
                      ),
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { className: "text-base font-semibold text-foreground", children: item.title || `Item ${index + 1}` }),
                        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { className: "shrink-0 text-muted-foreground", children: iconStyle === "chevron" ? /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
                          ChevronDown,
                          {
                            className: cn(
                              "size-5 transition-transform duration-200 ease-out",
                              isOpen && "rotate-180 text-foreground"
                            )
                          }
                        ) : /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
                          Plus,
                          {
                            className: cn(
                              "size-5 transition-transform duration-200 ease-out",
                              isOpen && "rotate-45 text-foreground"
                            )
                          }
                        ) })
                      ]
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
                    "div",
                    {
                      className: cn(
                        "grid transition-all duration-200 ease-in-out",
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      ),
                      children: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { className: "overflow-hidden", children: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
                        "div",
                        {
                          className: cn(
                            "text-sm text-muted-foreground whitespace-pre-line leading-relaxed",
                            style === "bordered" && "px-4 sm:px-5 pb-5 pt-0",
                            style === "separated" && "px-4 sm:px-5 pb-5 pt-0",
                            style === "minimal" && "pb-4 pt-1"
                          ),
                          children: item.content
                        }
                      ) })
                    }
                  )
                ]
              },
              index
            );
          })
        }
      )
    }
  );
}
var Accordion4 = {
  label: "Accordion",
  fields: {
    items: {
      type: "array",
      label: "Accordion Items",
      getItemSummary: (item, index) => item.title || `Item ${(index ?? 0) + 1}`,
      defaultItemProps: {
        title: "New Question or Header",
        content: "Add detailed explanations, instructions, or answers here. Multi-line text is supported."
      },
      arrayFields: {
        title: {
          type: "text",
          label: "Title / Question"
        },
        content: {
          type: "textarea",
          label: "Content / Answer"
        }
      }
    },
    style: {
      type: "select",
      label: "Card Style",
      options: [
        { label: "Tabs (Open Item Highlighted)", value: "tabs" },
        { label: "Bordered Box (Unified Container)", value: "bordered" },
        { label: "Separated Cards (Individual Floating Cards)", value: "separated" },
        { label: "Minimal (Clean Divider Lines)", value: "minimal" }
      ]
    },
    allowMultiple: {
      type: "radio",
      label: "Open Behavior",
      options: [
        { label: "Single (One open at a time)", value: false },
        { label: "Multiple (Allow multiple open)", value: true }
      ]
    },
    defaultOpenFirst: {
      type: "radio",
      label: "Initial State",
      options: [
        { label: "First Item Open", value: true },
        { label: "All Closed", value: false }
      ]
    },
    iconStyle: {
      type: "radio",
      label: "Icon Style",
      options: [
        { label: "Chevron Arrow", value: "chevron" },
        { label: "Plus / Minus", value: "plus" }
      ]
    },
    maxWidth: {
      type: "select",
      label: "Container Width",
      options: [
        { label: "Full Width", value: "full" },
        { label: "Extra Large", value: "5xl" },
        { label: "Large", value: "4xl" },
        { label: "Medium", value: "3xl" },
        { label: "Compact", value: "2xl" }
      ]
    },
    paddingY: {
      type: "select",
      label: "Vertical Padding",
      options: [
        { label: "None", value: "none" },
        { label: "Small", value: "sm" },
        { label: "Standard", value: "md" },
        { label: "Large", value: "lg" }
      ]
    }
  },
  defaultProps: {
    items: [
      {
        title: "What is this platform about?",
        content: "Our platform provides intuitive tools to build, manage, and scale your web applications with ease."
      },
      {
        title: "How does it work?",
        content: "You can visually arrange blocks, customize colors and typography, and publish changes in real-time."
      },
      {
        title: "Can I customize the design?",
        content: "Yes, full control over themes, styling, and responsive layout is provided right out of the box."
      }
    ],
    style: "bordered",
    allowMultiple: false,
    defaultOpenFirst: true,
    iconStyle: "chevron",
    maxWidth: "4xl",
    paddingY: "md"
  },
  render: AccordionRender
};

// src/components/list.tsx
var import_jsx_runtime24 = require("react/jsx-runtime");
var maxWidthClasses2 = {
  full: "max-w-full",
  "5xl": "max-w-5xl",
  "4xl": "max-w-4xl",
  "3xl": "max-w-3xl",
  "2xl": "max-w-2xl"
};
var paddingClasses2 = {
  none: "py-0",
  sm: "py-4",
  md: "py-8",
  lg: "py-12"
};
function ListMarker({
  listType,
  index
}) {
  if (listType === "numbered") {
    return /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { className: "shrink-0 size-6 rounded-full bg-primary text-primary-foreground text-xs font-semibold flex items-center justify-center mt-0.5", children: index + 1 });
  }
  if (listType === "check") {
    return /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { className: "shrink-0 size-5 rounded-full bg-primary/15 text-primary flex items-center justify-center mt-0.5", children: /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(Check, { className: "size-3.5" }) });
  }
  if (listType === "cross") {
    return /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { className: "shrink-0 size-5 rounded-full bg-destructive/15 text-destructive flex items-center justify-center mt-0.5", children: /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(X, { className: "size-3.5" }) });
  }
  if (listType === "chevron") {
    return /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { className: "shrink-0 text-muted-foreground mt-0.5", children: /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(ChevronRight, { className: "size-4" }) });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { className: "shrink-0 size-1.5 rounded-full bg-foreground/70 mt-2" });
}
function ListRender({
  items = [],
  listType = "bullet",
  columns = "1",
  titleColor,
  descriptionColor,
  maxWidth = "4xl",
  paddingY = "md"
}) {
  const safeItems = items || [];
  return /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
    "div",
    {
      className: cn(
        "w-full mx-auto px-4 sm:px-6",
        maxWidthClasses2[maxWidth] || "max-w-4xl",
        paddingClasses2[paddingY] || "py-8"
      ),
      children: safeItems.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: "w-full text-center py-6 text-sm text-muted-foreground border border-dashed rounded-lg", children: "No list items added yet. Click to add items." }) : /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
        "ul",
        {
          className: cn(
            "grid gap-x-8 gap-y-3",
            columns === "1" && "grid-cols-1",
            columns === "2" && "grid-cols-1 sm:grid-cols-2",
            columns === "3" && "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
          ),
          children: safeItems.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("li", { className: "flex items-start gap-3 py-1", children: [
            /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(ListMarker, { listType, index }),
            /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "min-w-0", children: [
              /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
                "span",
                {
                  className: "font-medium text-foreground leading-relaxed",
                  style: titleColor && titleColor !== "transparent" ? { color: titleColor } : void 0,
                  children: item.title || `Item ${index + 1}`
                }
              ),
              item.description ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
                "p",
                {
                  className: "text-sm whitespace-pre-line leading-relaxed mt-1",
                  style: descriptionColor && descriptionColor !== "transparent" ? { color: descriptionColor } : void 0,
                  children: item.description
                }
              ) : null
            ] })
          ] }, index))
        }
      )
    }
  );
}
var List = {
  label: "List",
  fields: {
    items: {
      type: "array",
      label: "List Items",
      getItemSummary: (item, index) => item.title || `Item ${(index ?? 0) + 1}`,
      defaultItemProps: {
        title: "New List Item",
        description: ""
      },
      arrayFields: {
        title: {
          type: "text",
          label: "Title"
        },
        description: {
          type: "textarea",
          label: "Description (optional)"
        }
      }
    },
    listType: {
      type: "select",
      label: "Marker Style",
      options: [
        { label: "Bullet Dot", value: "bullet" },
        { label: "Numbered", value: "numbered" },
        { label: "Check (\u2713)", value: "check" },
        { label: "Cross (\u2715)", value: "cross" },
        { label: "Chevron (>)", value: "chevron" }
      ]
    },
    columns: {
      type: "select",
      label: "Columns",
      options: [
        { label: "1 Column", value: "1" },
        { label: "2 Columns", value: "2" },
        { label: "3 Columns", value: "3" }
      ]
    },
    titleColor: createColorPickerField({
      label: "Title Color",
      description: "Custom color for the item title. Pick from the palette or enter a HEX code.",
      presets: TEXT_COLOR_PRESETS
    }),
    descriptionColor: createColorPickerField({
      label: "Description Color",
      description: "Custom color for the description text below each item. Pick from the palette or enter a HEX code.",
      presets: TEXT_COLOR_PRESETS
    }),
    maxWidth: {
      type: "select",
      label: "Container Width",
      options: [
        { label: "Full Width", value: "full" },
        { label: "Extra Large", value: "5xl" },
        { label: "Large", value: "4xl" },
        { label: "Medium", value: "3xl" },
        { label: "Compact", value: "2xl" }
      ]
    },
    paddingY: {
      type: "select",
      label: "Vertical Padding",
      options: [
        { label: "None", value: "none" },
        { label: "Small", value: "sm" },
        { label: "Standard", value: "md" },
        { label: "Large", value: "lg" }
      ]
    }
  },
  defaultProps: {
    items: [
      {
        title: "Vision",
        description: "To become the leading platform for building digital experiences."
      },
      {
        title: "Mission",
        description: "Empower everyone to create, publish, and scale web applications with ease."
      },
      {
        title: "Values",
        description: "Simplicity, reliability, and continuous innovation in everything we do."
      }
    ],
    listType: "check",
    columns: "1",
    descriptionColor: "#64748b",
    maxWidth: "4xl",
    paddingY: "md"
  },
  render: ListRender
};

// src/ui/tabs.tsx
var import_class_variance_authority2 = require("class-variance-authority");
var import_jsx_runtime25 = require("react/jsx-runtime");
function Tabs3({
  className,
  orientation = "horizontal",
  ...props
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
    dist_exports3.Root,
    {
      "data-slot": "tabs",
      "data-orientation": orientation,
      orientation,
      className: cn(
        "group/tabs flex flex-col gap-2 data-[orientation=vertical]:flex-row",
        className
      ),
      ...props
    }
  );
}
var tabsListVariants = (0, import_class_variance_authority2.cva)(
  "group/tabs-list inline-flex w-fit items-center justify-center rounded-lg p-[3px] text-muted-foreground group-data-[orientation=horizontal]/tabs:h-9 group-data-[orientation=vertical]/tabs:h-fit group-data-[orientation=vertical]/tabs:flex-col data-[variant=line]:rounded-none",
  {
    variants: {
      variant: {
        default: "bg-muted",
        line: "gap-1 bg-transparent"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);
function TabsList3({
  className,
  variant = "default",
  ...props
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
    dist_exports3.List,
    {
      "data-slot": "tabs-list",
      "data-variant": variant,
      className: cn(tabsListVariants({ variant }), className),
      ...props
    }
  );
}
function TabsTrigger3({
  className,
  ...props
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
    dist_exports3.Trigger,
    {
      "data-slot": "tabs-trigger",
      className: cn(
        "relative inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent px-2 py-1 text-sm font-medium whitespace-nowrap text-foreground/60 transition-all group-data-[orientation=vertical]/tabs:w-full group-data-[orientation=vertical]/tabs:justify-start hover:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 group-data-[variant=default]/tabs-list:data-[state=active]:shadow-sm group-data-[variant=line]/tabs-list:data-[state=active]:shadow-none dark:text-muted-foreground dark:hover:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        "group-data-[variant=line]/tabs-list:bg-transparent group-data-[variant=line]/tabs-list:data-[state=active]:bg-transparent dark:group-data-[variant=line]/tabs-list:data-[state=active]:border-transparent dark:group-data-[variant=line]/tabs-list:data-[state=active]:bg-transparent",
        "data-[state=active]:bg-background data-[state=active]:text-foreground dark:data-[state=active]:border-input dark:data-[state=active]:bg-input/30 dark:data-[state=active]:text-foreground",
        "after:absolute after:bg-foreground after:opacity-0 after:transition-opacity group-data-[orientation=horizontal]/tabs:after:inset-x-0 group-data-[orientation=horizontal]/tabs:after:bottom-[-5px] group-data-[orientation=horizontal]/tabs:after:h-0.5 group-data-[orientation=vertical]/tabs:after:inset-y-0 group-data-[orientation=vertical]/tabs:after:-right-1 group-data-[orientation=vertical]/tabs:after:w-0.5 group-data-[variant=line]/tabs-list:data-[state=active]:after:opacity-100",
        className
      ),
      ...props
    }
  );
}
function TabsContent3({
  className,
  ...props
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
    dist_exports3.Content,
    {
      "data-slot": "tabs-content",
      className: cn("flex-1 outline-none", className),
      ...props
    }
  );
}

// src/components/tabs.tsx
var import_jsx_runtime26 = require("react/jsx-runtime");
var maxWidthClasses3 = {
  full: "max-w-full",
  "5xl": "max-w-5xl",
  "4xl": "max-w-4xl",
  "3xl": "max-w-3xl",
  "2xl": "max-w-2xl"
};
var paddingClasses3 = {
  none: "py-0",
  sm: "py-4",
  md: "py-8",
  lg: "py-12"
};
function TabsRender({
  tabs = [],
  variant = "default",
  maxWidth = "4xl",
  paddingY = "md"
}) {
  const safeTabs = tabs || [];
  return /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
    "div",
    {
      className: cn(
        "w-full mx-auto px-4 sm:px-6",
        maxWidthClasses3[maxWidth] || "max-w-4xl",
        paddingClasses3[paddingY] || "py-8"
      ),
      children: safeTabs.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", { className: "w-full text-center py-6 text-sm text-muted-foreground border border-dashed rounded-lg", children: "No tabs added yet. Click to add tabs." }) : /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(Tabs3, { defaultValue: "tab-0", children: [
        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(TabsList3, { variant, children: safeTabs.map((tab, index) => /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(TabsTrigger3, { value: `tab-${index}`, children: tab.title || `Tab ${index + 1}` }, index)) }),
        safeTabs.map((tab, index) => /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(TabsContent3, { value: `tab-${index}`, children: /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", { className: "text-sm text-muted-foreground whitespace-pre-line leading-relaxed py-4", children: tab.content }) }, index))
      ] })
    }
  );
}
var Tabs4 = {
  label: "Tabs",
  fields: {
    tabs: {
      type: "array",
      label: "Tabs",
      getItemSummary: (item, index) => item.title || `Tab ${(index ?? 0) + 1}`,
      defaultItemProps: {
        title: "New Tab",
        content: "Add detailed explanations, instructions, or content here. Multi-line text is supported."
      },
      arrayFields: {
        title: {
          type: "text",
          label: "Tab Label"
        },
        content: {
          type: "textarea",
          label: "Content"
        }
      }
    },
    variant: {
      type: "select",
      label: "Tab Style",
      options: [
        { label: "Default (Boxed Pills)", value: "default" },
        { label: "Line (Underline)", value: "line" }
      ]
    },
    maxWidth: {
      type: "select",
      label: "Container Width",
      options: [
        { label: "Full Width", value: "full" },
        { label: "Extra Large", value: "5xl" },
        { label: "Large", value: "4xl" },
        { label: "Medium", value: "3xl" },
        { label: "Compact", value: "2xl" }
      ]
    },
    paddingY: {
      type: "select",
      label: "Vertical Padding",
      options: [
        { label: "None", value: "none" },
        { label: "Small", value: "sm" },
        { label: "Standard", value: "md" },
        { label: "Large", value: "lg" }
      ]
    }
  },
  defaultProps: {
    tabs: [
      {
        title: "Overview",
        content: "Our platform provides intuitive tools to build, manage, and scale your web applications with ease."
      },
      {
        title: "Features",
        content: "You can visually arrange blocks, customize colors and typography, and publish changes in real-time."
      },
      {
        title: "Pricing",
        content: "Yes, full control over themes, styling, and responsive layout is provided right out of the box."
      }
    ],
    variant: "default",
    maxWidth: "4xl",
    paddingY: "md"
  },
  render: TabsRender
};

// src/ui/carousel.tsx
var React21 = __toESM(require("react"), 1);

// node_modules/embla-carousel-react/esm/embla-carousel-react.esm.js
var import_react5 = require("react");

// node_modules/embla-carousel-reactive-utils/esm/embla-carousel-reactive-utils.esm.js
function isObject(subject) {
  return Object.prototype.toString.call(subject) === "[object Object]";
}
function isRecord(subject) {
  return isObject(subject) || Array.isArray(subject);
}
function canUseDOM2() {
  return !!(typeof window !== "undefined" && window.document && window.document.createElement);
}
function areOptionsEqual(optionsA, optionsB) {
  const optionsAKeys = Object.keys(optionsA);
  const optionsBKeys = Object.keys(optionsB);
  if (optionsAKeys.length !== optionsBKeys.length) return false;
  const breakpointsA = JSON.stringify(Object.keys(optionsA.breakpoints || {}));
  const breakpointsB = JSON.stringify(Object.keys(optionsB.breakpoints || {}));
  if (breakpointsA !== breakpointsB) return false;
  return optionsAKeys.every((key) => {
    const valueA = optionsA[key];
    const valueB = optionsB[key];
    if (typeof valueA === "function") return `${valueA}` === `${valueB}`;
    if (!isRecord(valueA) || !isRecord(valueB)) return valueA === valueB;
    return areOptionsEqual(valueA, valueB);
  });
}
function sortAndMapPluginToOptions(plugins) {
  return plugins.concat().sort((a, b) => a.name > b.name ? 1 : -1).map((plugin) => plugin.options);
}
function arePluginsEqual(pluginsA, pluginsB) {
  if (pluginsA.length !== pluginsB.length) return false;
  const optionsA = sortAndMapPluginToOptions(pluginsA);
  const optionsB = sortAndMapPluginToOptions(pluginsB);
  return optionsA.every((optionA, index) => {
    const optionB = optionsB[index];
    return areOptionsEqual(optionA, optionB);
  });
}

// node_modules/embla-carousel/esm/embla-carousel.esm.js
function isNumber(subject) {
  return typeof subject === "number";
}
function isString(subject) {
  return typeof subject === "string";
}
function isBoolean(subject) {
  return typeof subject === "boolean";
}
function isObject2(subject) {
  return Object.prototype.toString.call(subject) === "[object Object]";
}
function mathAbs(n) {
  return Math.abs(n);
}
function mathSign(n) {
  return Math.sign(n);
}
function deltaAbs(valueB, valueA) {
  return mathAbs(valueB - valueA);
}
function factorAbs(valueB, valueA) {
  if (valueB === 0 || valueA === 0) return 0;
  if (mathAbs(valueB) <= mathAbs(valueA)) return 0;
  const diff = deltaAbs(mathAbs(valueB), mathAbs(valueA));
  return mathAbs(diff / valueB);
}
function roundToTwoDecimals(num) {
  return Math.round(num * 100) / 100;
}
function arrayKeys(array) {
  return objectKeys(array).map(Number);
}
function arrayLast(array) {
  return array[arrayLastIndex(array)];
}
function arrayLastIndex(array) {
  return Math.max(0, array.length - 1);
}
function arrayIsLastIndex(array, index) {
  return index === arrayLastIndex(array);
}
function arrayFromNumber(n, startAt = 0) {
  return Array.from(Array(n), (_, i) => startAt + i);
}
function objectKeys(object) {
  return Object.keys(object);
}
function objectsMergeDeep(objectA, objectB) {
  return [objectA, objectB].reduce((mergedObjects, currentObject) => {
    objectKeys(currentObject).forEach((key) => {
      const valueA = mergedObjects[key];
      const valueB = currentObject[key];
      const areObjects = isObject2(valueA) && isObject2(valueB);
      mergedObjects[key] = areObjects ? objectsMergeDeep(valueA, valueB) : valueB;
    });
    return mergedObjects;
  }, {});
}
function isMouseEvent(evt, ownerWindow) {
  return typeof ownerWindow.MouseEvent !== "undefined" && evt instanceof ownerWindow.MouseEvent;
}
function Alignment(align, viewSize) {
  const predefined = {
    start,
    center,
    end
  };
  function start() {
    return 0;
  }
  function center(n) {
    return end(n) / 2;
  }
  function end(n) {
    return viewSize - n;
  }
  function measure(n, index) {
    if (isString(align)) return predefined[align](n);
    return align(viewSize, n, index);
  }
  const self = {
    measure
  };
  return self;
}
function EventStore() {
  let listeners = [];
  function add(node, type, handler, options = {
    passive: true
  }) {
    let removeListener;
    if ("addEventListener" in node) {
      node.addEventListener(type, handler, options);
      removeListener = () => node.removeEventListener(type, handler, options);
    } else {
      const legacyMediaQueryList = node;
      legacyMediaQueryList.addListener(handler);
      removeListener = () => legacyMediaQueryList.removeListener(handler);
    }
    listeners.push(removeListener);
    return self;
  }
  function clear() {
    listeners = listeners.filter((remove) => remove());
  }
  const self = {
    add,
    clear
  };
  return self;
}
function Animations(ownerDocument, ownerWindow, update, render) {
  const documentVisibleHandler = EventStore();
  const fixedTimeStep = 1e3 / 60;
  let lastTimeStamp = null;
  let accumulatedTime = 0;
  let animationId = 0;
  function init() {
    documentVisibleHandler.add(ownerDocument, "visibilitychange", () => {
      if (ownerDocument.hidden) reset();
    });
  }
  function destroy() {
    stop();
    documentVisibleHandler.clear();
  }
  function animate(timeStamp) {
    if (!animationId) return;
    if (!lastTimeStamp) {
      lastTimeStamp = timeStamp;
      update();
      update();
    }
    const timeElapsed = timeStamp - lastTimeStamp;
    lastTimeStamp = timeStamp;
    accumulatedTime += timeElapsed;
    while (accumulatedTime >= fixedTimeStep) {
      update();
      accumulatedTime -= fixedTimeStep;
    }
    const alpha = accumulatedTime / fixedTimeStep;
    render(alpha);
    if (animationId) {
      animationId = ownerWindow.requestAnimationFrame(animate);
    }
  }
  function start() {
    if (animationId) return;
    animationId = ownerWindow.requestAnimationFrame(animate);
  }
  function stop() {
    ownerWindow.cancelAnimationFrame(animationId);
    lastTimeStamp = null;
    accumulatedTime = 0;
    animationId = 0;
  }
  function reset() {
    lastTimeStamp = null;
    accumulatedTime = 0;
  }
  const self = {
    init,
    destroy,
    start,
    stop,
    update,
    render
  };
  return self;
}
function Axis(axis, contentDirection) {
  const isRightToLeft = contentDirection === "rtl";
  const isVertical = axis === "y";
  const scroll = isVertical ? "y" : "x";
  const cross = isVertical ? "x" : "y";
  const sign = !isVertical && isRightToLeft ? -1 : 1;
  const startEdge = getStartEdge();
  const endEdge = getEndEdge();
  function measureSize(nodeRect) {
    const {
      height,
      width
    } = nodeRect;
    return isVertical ? height : width;
  }
  function getStartEdge() {
    if (isVertical) return "top";
    return isRightToLeft ? "right" : "left";
  }
  function getEndEdge() {
    if (isVertical) return "bottom";
    return isRightToLeft ? "left" : "right";
  }
  function direction(n) {
    return n * sign;
  }
  const self = {
    scroll,
    cross,
    startEdge,
    endEdge,
    measureSize,
    direction
  };
  return self;
}
function Limit(min = 0, max = 0) {
  const length = mathAbs(min - max);
  function reachedMin(n) {
    return n < min;
  }
  function reachedMax(n) {
    return n > max;
  }
  function reachedAny(n) {
    return reachedMin(n) || reachedMax(n);
  }
  function constrain(n) {
    if (!reachedAny(n)) return n;
    return reachedMin(n) ? min : max;
  }
  function removeOffset(n) {
    if (!length) return n;
    return n - length * Math.ceil((n - max) / length);
  }
  const self = {
    length,
    max,
    min,
    constrain,
    reachedAny,
    reachedMax,
    reachedMin,
    removeOffset
  };
  return self;
}
function Counter(max, start, loop) {
  const {
    constrain
  } = Limit(0, max);
  const loopEnd = max + 1;
  let counter = withinLimit(start);
  function withinLimit(n) {
    return !loop ? constrain(n) : mathAbs((loopEnd + n) % loopEnd);
  }
  function get() {
    return counter;
  }
  function set(n) {
    counter = withinLimit(n);
    return self;
  }
  function add(n) {
    return clone().set(get() + n);
  }
  function clone() {
    return Counter(max, get(), loop);
  }
  const self = {
    get,
    set,
    add,
    clone
  };
  return self;
}
function DragHandler(axis, rootNode, ownerDocument, ownerWindow, target, dragTracker, location, animation, scrollTo, scrollBody, scrollTarget, index, eventHandler, percentOfView, dragFree, dragThreshold, skipSnaps, baseFriction, watchDrag) {
  const {
    cross: crossAxis,
    direction
  } = axis;
  const focusNodes = ["INPUT", "SELECT", "TEXTAREA"];
  const nonPassiveEvent = {
    passive: false
  };
  const initEvents = EventStore();
  const dragEvents = EventStore();
  const goToNextThreshold = Limit(50, 225).constrain(percentOfView.measure(20));
  const snapForceBoost = {
    mouse: 300,
    touch: 400
  };
  const freeForceBoost = {
    mouse: 500,
    touch: 600
  };
  const baseSpeed = dragFree ? 43 : 25;
  let isMoving = false;
  let startScroll = 0;
  let startCross = 0;
  let pointerIsDown = false;
  let preventScroll = false;
  let preventClick = false;
  let isMouse = false;
  function init(emblaApi) {
    if (!watchDrag) return;
    function downIfAllowed(evt) {
      if (isBoolean(watchDrag) || watchDrag(emblaApi, evt)) down(evt);
    }
    const node = rootNode;
    initEvents.add(node, "dragstart", (evt) => evt.preventDefault(), nonPassiveEvent).add(node, "touchmove", () => void 0, nonPassiveEvent).add(node, "touchend", () => void 0).add(node, "touchstart", downIfAllowed).add(node, "mousedown", downIfAllowed).add(node, "touchcancel", up).add(node, "contextmenu", up).add(node, "click", click, true);
  }
  function destroy() {
    initEvents.clear();
    dragEvents.clear();
  }
  function addDragEvents() {
    const node = isMouse ? ownerDocument : rootNode;
    dragEvents.add(node, "touchmove", move, nonPassiveEvent).add(node, "touchend", up).add(node, "mousemove", move, nonPassiveEvent).add(node, "mouseup", up);
  }
  function isFocusNode(node) {
    const nodeName = node.nodeName || "";
    return focusNodes.includes(nodeName);
  }
  function forceBoost() {
    const boost = dragFree ? freeForceBoost : snapForceBoost;
    const type = isMouse ? "mouse" : "touch";
    return boost[type];
  }
  function allowedForce(force, targetChanged) {
    const next = index.add(mathSign(force) * -1);
    const baseForce = scrollTarget.byDistance(force, !dragFree).distance;
    if (dragFree || mathAbs(force) < goToNextThreshold) return baseForce;
    if (skipSnaps && targetChanged) return baseForce * 0.5;
    return scrollTarget.byIndex(next.get(), 0).distance;
  }
  function down(evt) {
    const isMouseEvt = isMouseEvent(evt, ownerWindow);
    isMouse = isMouseEvt;
    preventClick = dragFree && isMouseEvt && !evt.buttons && isMoving;
    isMoving = deltaAbs(target.get(), location.get()) >= 2;
    if (isMouseEvt && evt.button !== 0) return;
    if (isFocusNode(evt.target)) return;
    pointerIsDown = true;
    dragTracker.pointerDown(evt);
    scrollBody.useFriction(0).useDuration(0);
    target.set(location);
    addDragEvents();
    startScroll = dragTracker.readPoint(evt);
    startCross = dragTracker.readPoint(evt, crossAxis);
    eventHandler.emit("pointerDown");
  }
  function move(evt) {
    const isTouchEvt = !isMouseEvent(evt, ownerWindow);
    if (isTouchEvt && evt.touches.length >= 2) return up(evt);
    const lastScroll = dragTracker.readPoint(evt);
    const lastCross = dragTracker.readPoint(evt, crossAxis);
    const diffScroll = deltaAbs(lastScroll, startScroll);
    const diffCross = deltaAbs(lastCross, startCross);
    if (!preventScroll && !isMouse) {
      if (!evt.cancelable) return up(evt);
      preventScroll = diffScroll > diffCross;
      if (!preventScroll) return up(evt);
    }
    const diff = dragTracker.pointerMove(evt);
    if (diffScroll > dragThreshold) preventClick = true;
    scrollBody.useFriction(0.3).useDuration(0.75);
    animation.start();
    target.add(direction(diff));
    evt.preventDefault();
  }
  function up(evt) {
    const currentLocation = scrollTarget.byDistance(0, false);
    const targetChanged = currentLocation.index !== index.get();
    const rawForce = dragTracker.pointerUp(evt) * forceBoost();
    const force = allowedForce(direction(rawForce), targetChanged);
    const forceFactor = factorAbs(rawForce, force);
    const speed = baseSpeed - 10 * forceFactor;
    const friction = baseFriction + forceFactor / 50;
    preventScroll = false;
    pointerIsDown = false;
    dragEvents.clear();
    scrollBody.useDuration(speed).useFriction(friction);
    scrollTo.distance(force, !dragFree);
    isMouse = false;
    eventHandler.emit("pointerUp");
  }
  function click(evt) {
    if (preventClick) {
      evt.stopPropagation();
      evt.preventDefault();
      preventClick = false;
    }
  }
  function pointerDown() {
    return pointerIsDown;
  }
  const self = {
    init,
    destroy,
    pointerDown
  };
  return self;
}
function DragTracker(axis, ownerWindow) {
  const logInterval = 170;
  let startEvent;
  let lastEvent;
  function readTime(evt) {
    return evt.timeStamp;
  }
  function readPoint(evt, evtAxis) {
    const property = evtAxis || axis.scroll;
    const coord = `client${property === "x" ? "X" : "Y"}`;
    return (isMouseEvent(evt, ownerWindow) ? evt : evt.touches[0])[coord];
  }
  function pointerDown(evt) {
    startEvent = evt;
    lastEvent = evt;
    return readPoint(evt);
  }
  function pointerMove(evt) {
    const diff = readPoint(evt) - readPoint(lastEvent);
    const expired = readTime(evt) - readTime(startEvent) > logInterval;
    lastEvent = evt;
    if (expired) startEvent = evt;
    return diff;
  }
  function pointerUp(evt) {
    if (!startEvent || !lastEvent) return 0;
    const diffDrag = readPoint(lastEvent) - readPoint(startEvent);
    const diffTime = readTime(evt) - readTime(startEvent);
    const expired = readTime(evt) - readTime(lastEvent) > logInterval;
    const force = diffDrag / diffTime;
    const isFlick = diffTime && !expired && mathAbs(force) > 0.1;
    return isFlick ? force : 0;
  }
  const self = {
    pointerDown,
    pointerMove,
    pointerUp,
    readPoint
  };
  return self;
}
function NodeRects() {
  function measure(node) {
    const {
      offsetTop,
      offsetLeft,
      offsetWidth,
      offsetHeight
    } = node;
    const offset = {
      top: offsetTop,
      right: offsetLeft + offsetWidth,
      bottom: offsetTop + offsetHeight,
      left: offsetLeft,
      width: offsetWidth,
      height: offsetHeight
    };
    return offset;
  }
  const self = {
    measure
  };
  return self;
}
function PercentOfView(viewSize) {
  function measure(n) {
    return viewSize * (n / 100);
  }
  const self = {
    measure
  };
  return self;
}
function ResizeHandler(container, eventHandler, ownerWindow, slides, axis, watchResize, nodeRects) {
  const observeNodes = [container].concat(slides);
  let resizeObserver;
  let containerSize;
  let slideSizes = [];
  let destroyed = false;
  function readSize(node) {
    return axis.measureSize(nodeRects.measure(node));
  }
  function init(emblaApi) {
    if (!watchResize) return;
    containerSize = readSize(container);
    slideSizes = slides.map(readSize);
    function defaultCallback(entries) {
      for (const entry of entries) {
        if (destroyed) return;
        const isContainer = entry.target === container;
        const slideIndex = slides.indexOf(entry.target);
        const lastSize = isContainer ? containerSize : slideSizes[slideIndex];
        const newSize = readSize(isContainer ? container : slides[slideIndex]);
        const diffSize = mathAbs(newSize - lastSize);
        if (diffSize >= 0.5) {
          emblaApi.reInit();
          eventHandler.emit("resize");
          break;
        }
      }
    }
    resizeObserver = new ResizeObserver((entries) => {
      if (isBoolean(watchResize) || watchResize(emblaApi, entries)) {
        defaultCallback(entries);
      }
    });
    ownerWindow.requestAnimationFrame(() => {
      observeNodes.forEach((node) => resizeObserver.observe(node));
    });
  }
  function destroy() {
    destroyed = true;
    if (resizeObserver) resizeObserver.disconnect();
  }
  const self = {
    init,
    destroy
  };
  return self;
}
function ScrollBody(location, offsetLocation, previousLocation, target, baseDuration, baseFriction) {
  let scrollVelocity = 0;
  let scrollDirection = 0;
  let scrollDuration = baseDuration;
  let scrollFriction = baseFriction;
  let rawLocation = location.get();
  let rawLocationPrevious = 0;
  function seek() {
    const displacement = target.get() - location.get();
    const isInstant = !scrollDuration;
    let scrollDistance = 0;
    if (isInstant) {
      scrollVelocity = 0;
      previousLocation.set(target);
      location.set(target);
      scrollDistance = displacement;
    } else {
      previousLocation.set(location);
      scrollVelocity += displacement / scrollDuration;
      scrollVelocity *= scrollFriction;
      rawLocation += scrollVelocity;
      location.add(scrollVelocity);
      scrollDistance = rawLocation - rawLocationPrevious;
    }
    scrollDirection = mathSign(scrollDistance);
    rawLocationPrevious = rawLocation;
    return self;
  }
  function settled() {
    const diff = target.get() - offsetLocation.get();
    return mathAbs(diff) < 1e-3;
  }
  function duration() {
    return scrollDuration;
  }
  function direction() {
    return scrollDirection;
  }
  function velocity() {
    return scrollVelocity;
  }
  function useBaseDuration() {
    return useDuration(baseDuration);
  }
  function useBaseFriction() {
    return useFriction(baseFriction);
  }
  function useDuration(n) {
    scrollDuration = n;
    return self;
  }
  function useFriction(n) {
    scrollFriction = n;
    return self;
  }
  const self = {
    direction,
    duration,
    velocity,
    seek,
    settled,
    useBaseFriction,
    useBaseDuration,
    useFriction,
    useDuration
  };
  return self;
}
function ScrollBounds(limit, location, target, scrollBody, percentOfView) {
  const pullBackThreshold = percentOfView.measure(10);
  const edgeOffsetTolerance = percentOfView.measure(50);
  const frictionLimit = Limit(0.1, 0.99);
  let disabled = false;
  function shouldConstrain() {
    if (disabled) return false;
    if (!limit.reachedAny(target.get())) return false;
    if (!limit.reachedAny(location.get())) return false;
    return true;
  }
  function constrain(pointerDown) {
    if (!shouldConstrain()) return;
    const edge = limit.reachedMin(location.get()) ? "min" : "max";
    const diffToEdge = mathAbs(limit[edge] - location.get());
    const diffToTarget = target.get() - location.get();
    const friction = frictionLimit.constrain(diffToEdge / edgeOffsetTolerance);
    target.subtract(diffToTarget * friction);
    if (!pointerDown && mathAbs(diffToTarget) < pullBackThreshold) {
      target.set(limit.constrain(target.get()));
      scrollBody.useDuration(25).useBaseFriction();
    }
  }
  function toggleActive(active) {
    disabled = !active;
  }
  const self = {
    shouldConstrain,
    constrain,
    toggleActive
  };
  return self;
}
function ScrollContain(viewSize, contentSize, snapsAligned, containScroll, pixelTolerance) {
  const scrollBounds = Limit(-contentSize + viewSize, 0);
  const snapsBounded = measureBounded();
  const scrollContainLimit = findScrollContainLimit();
  const snapsContained = measureContained();
  function usePixelTolerance(bound, snap) {
    return deltaAbs(bound, snap) <= 1;
  }
  function findScrollContainLimit() {
    const startSnap = snapsBounded[0];
    const endSnap = arrayLast(snapsBounded);
    const min = snapsBounded.lastIndexOf(startSnap);
    const max = snapsBounded.indexOf(endSnap) + 1;
    return Limit(min, max);
  }
  function measureBounded() {
    return snapsAligned.map((snapAligned, index) => {
      const {
        min,
        max
      } = scrollBounds;
      const snap = scrollBounds.constrain(snapAligned);
      const isFirst = !index;
      const isLast = arrayIsLastIndex(snapsAligned, index);
      if (isFirst) return max;
      if (isLast) return min;
      if (usePixelTolerance(min, snap)) return min;
      if (usePixelTolerance(max, snap)) return max;
      return snap;
    }).map((scrollBound) => parseFloat(scrollBound.toFixed(3)));
  }
  function measureContained() {
    if (contentSize <= viewSize + pixelTolerance) return [scrollBounds.max];
    if (containScroll === "keepSnaps") return snapsBounded;
    const {
      min,
      max
    } = scrollContainLimit;
    return snapsBounded.slice(min, max);
  }
  const self = {
    snapsContained,
    scrollContainLimit
  };
  return self;
}
function ScrollLimit(contentSize, scrollSnaps, loop) {
  const max = scrollSnaps[0];
  const min = loop ? max - contentSize : arrayLast(scrollSnaps);
  const limit = Limit(min, max);
  const self = {
    limit
  };
  return self;
}
function ScrollLooper(contentSize, limit, location, vectors) {
  const jointSafety = 0.1;
  const min = limit.min + jointSafety;
  const max = limit.max + jointSafety;
  const {
    reachedMin,
    reachedMax
  } = Limit(min, max);
  function shouldLoop(direction) {
    if (direction === 1) return reachedMax(location.get());
    if (direction === -1) return reachedMin(location.get());
    return false;
  }
  function loop(direction) {
    if (!shouldLoop(direction)) return;
    const loopDistance = contentSize * (direction * -1);
    vectors.forEach((v) => v.add(loopDistance));
  }
  const self = {
    loop
  };
  return self;
}
function ScrollProgress(limit) {
  const {
    max,
    length
  } = limit;
  function get(n) {
    const currentLocation = n - max;
    return length ? currentLocation / -length : 0;
  }
  const self = {
    get
  };
  return self;
}
function ScrollSnaps(axis, alignment, containerRect, slideRects, slidesToScroll) {
  const {
    startEdge,
    endEdge
  } = axis;
  const {
    groupSlides
  } = slidesToScroll;
  const alignments = measureSizes().map(alignment.measure);
  const snaps = measureUnaligned();
  const snapsAligned = measureAligned();
  function measureSizes() {
    return groupSlides(slideRects).map((rects) => arrayLast(rects)[endEdge] - rects[0][startEdge]).map(mathAbs);
  }
  function measureUnaligned() {
    return slideRects.map((rect) => containerRect[startEdge] - rect[startEdge]).map((snap) => -mathAbs(snap));
  }
  function measureAligned() {
    return groupSlides(snaps).map((g) => g[0]).map((snap, index) => snap + alignments[index]);
  }
  const self = {
    snaps,
    snapsAligned
  };
  return self;
}
function SlideRegistry(containSnaps, containScroll, scrollSnaps, scrollContainLimit, slidesToScroll, slideIndexes) {
  const {
    groupSlides
  } = slidesToScroll;
  const {
    min,
    max
  } = scrollContainLimit;
  const slideRegistry = createSlideRegistry();
  function createSlideRegistry() {
    const groupedSlideIndexes = groupSlides(slideIndexes);
    const doNotContain = !containSnaps || containScroll === "keepSnaps";
    if (scrollSnaps.length === 1) return [slideIndexes];
    if (doNotContain) return groupedSlideIndexes;
    return groupedSlideIndexes.slice(min, max).map((group, index, groups) => {
      const isFirst = !index;
      const isLast = arrayIsLastIndex(groups, index);
      if (isFirst) {
        const range = arrayLast(groups[0]) + 1;
        return arrayFromNumber(range);
      }
      if (isLast) {
        const range = arrayLastIndex(slideIndexes) - arrayLast(groups)[0] + 1;
        return arrayFromNumber(range, arrayLast(groups)[0]);
      }
      return group;
    });
  }
  const self = {
    slideRegistry
  };
  return self;
}
function ScrollTarget(loop, scrollSnaps, contentSize, limit, targetVector) {
  const {
    reachedAny,
    removeOffset,
    constrain
  } = limit;
  function minDistance(distances) {
    return distances.concat().sort((a, b) => mathAbs(a) - mathAbs(b))[0];
  }
  function findTargetSnap(target) {
    const distance = loop ? removeOffset(target) : constrain(target);
    const ascDiffsToSnaps = scrollSnaps.map((snap, index2) => ({
      diff: shortcut(snap - distance, 0),
      index: index2
    })).sort((d1, d2) => mathAbs(d1.diff) - mathAbs(d2.diff));
    const {
      index
    } = ascDiffsToSnaps[0];
    return {
      index,
      distance
    };
  }
  function shortcut(target, direction) {
    const targets = [target, target + contentSize, target - contentSize];
    if (!loop) return target;
    if (!direction) return minDistance(targets);
    const matchingTargets = targets.filter((t) => mathSign(t) === direction);
    if (matchingTargets.length) return minDistance(matchingTargets);
    return arrayLast(targets) - contentSize;
  }
  function byIndex(index, direction) {
    const diffToSnap = scrollSnaps[index] - targetVector.get();
    const distance = shortcut(diffToSnap, direction);
    return {
      index,
      distance
    };
  }
  function byDistance(distance, snap) {
    const target = targetVector.get() + distance;
    const {
      index,
      distance: targetSnapDistance
    } = findTargetSnap(target);
    const reachedBound = !loop && reachedAny(target);
    if (!snap || reachedBound) return {
      index,
      distance
    };
    const diffToSnap = scrollSnaps[index] - targetSnapDistance;
    const snapDistance = distance + shortcut(diffToSnap, 0);
    return {
      index,
      distance: snapDistance
    };
  }
  const self = {
    byDistance,
    byIndex,
    shortcut
  };
  return self;
}
function ScrollTo(animation, indexCurrent, indexPrevious, scrollBody, scrollTarget, targetVector, eventHandler) {
  function scrollTo(target) {
    const distanceDiff = target.distance;
    const indexDiff = target.index !== indexCurrent.get();
    targetVector.add(distanceDiff);
    if (distanceDiff) {
      if (scrollBody.duration()) {
        animation.start();
      } else {
        animation.update();
        animation.render(1);
        animation.update();
      }
    }
    if (indexDiff) {
      indexPrevious.set(indexCurrent.get());
      indexCurrent.set(target.index);
      eventHandler.emit("select");
    }
  }
  function distance(n, snap) {
    const target = scrollTarget.byDistance(n, snap);
    scrollTo(target);
  }
  function index(n, direction) {
    const targetIndex = indexCurrent.clone().set(n);
    const target = scrollTarget.byIndex(targetIndex.get(), direction);
    scrollTo(target);
  }
  const self = {
    distance,
    index
  };
  return self;
}
function SlideFocus(root, slides, slideRegistry, scrollTo, scrollBody, eventStore, eventHandler, watchFocus) {
  const focusListenerOptions = {
    passive: true,
    capture: true
  };
  let lastTabPressTime = 0;
  function init(emblaApi) {
    if (!watchFocus) return;
    function defaultCallback(index) {
      const nowTime = (/* @__PURE__ */ new Date()).getTime();
      const diffTime = nowTime - lastTabPressTime;
      if (diffTime > 10) return;
      eventHandler.emit("slideFocusStart");
      root.scrollLeft = 0;
      const group = slideRegistry.findIndex((group2) => group2.includes(index));
      if (!isNumber(group)) return;
      scrollBody.useDuration(0);
      scrollTo.index(group, 0);
      eventHandler.emit("slideFocus");
    }
    eventStore.add(document, "keydown", registerTabPress, false);
    slides.forEach((slide, slideIndex) => {
      eventStore.add(slide, "focus", (evt) => {
        if (isBoolean(watchFocus) || watchFocus(emblaApi, evt)) {
          defaultCallback(slideIndex);
        }
      }, focusListenerOptions);
    });
  }
  function registerTabPress(event) {
    if (event.code === "Tab") lastTabPressTime = (/* @__PURE__ */ new Date()).getTime();
  }
  const self = {
    init
  };
  return self;
}
function Vector1D(initialValue) {
  let value = initialValue;
  function get() {
    return value;
  }
  function set(n) {
    value = normalizeInput(n);
  }
  function add(n) {
    value += normalizeInput(n);
  }
  function subtract(n) {
    value -= normalizeInput(n);
  }
  function normalizeInput(n) {
    return isNumber(n) ? n : n.get();
  }
  const self = {
    get,
    set,
    add,
    subtract
  };
  return self;
}
function Translate(axis, container) {
  const translate = axis.scroll === "x" ? x : y;
  const containerStyle = container.style;
  let previousTarget = null;
  let disabled = false;
  function x(n) {
    return `translate3d(${n}px,0px,0px)`;
  }
  function y(n) {
    return `translate3d(0px,${n}px,0px)`;
  }
  function to(target) {
    if (disabled) return;
    const newTarget = roundToTwoDecimals(axis.direction(target));
    if (newTarget === previousTarget) return;
    containerStyle.transform = translate(newTarget);
    previousTarget = newTarget;
  }
  function toggleActive(active) {
    disabled = !active;
  }
  function clear() {
    if (disabled) return;
    containerStyle.transform = "";
    if (!container.getAttribute("style")) container.removeAttribute("style");
  }
  const self = {
    clear,
    to,
    toggleActive
  };
  return self;
}
function SlideLooper(axis, viewSize, contentSize, slideSizes, slideSizesWithGaps, snaps, scrollSnaps, location, slides) {
  const roundingSafety = 0.5;
  const ascItems = arrayKeys(slideSizesWithGaps);
  const descItems = arrayKeys(slideSizesWithGaps).reverse();
  const loopPoints = startPoints().concat(endPoints());
  function removeSlideSizes(indexes, from) {
    return indexes.reduce((a, i) => {
      return a - slideSizesWithGaps[i];
    }, from);
  }
  function slidesInGap(indexes, gap) {
    return indexes.reduce((a, i) => {
      const remainingGap = removeSlideSizes(a, gap);
      return remainingGap > 0 ? a.concat([i]) : a;
    }, []);
  }
  function findSlideBounds(offset) {
    return snaps.map((snap, index) => ({
      start: snap - slideSizes[index] + roundingSafety + offset,
      end: snap + viewSize - roundingSafety + offset
    }));
  }
  function findLoopPoints(indexes, offset, isEndEdge) {
    const slideBounds = findSlideBounds(offset);
    return indexes.map((index) => {
      const initial = isEndEdge ? 0 : -contentSize;
      const altered = isEndEdge ? contentSize : 0;
      const boundEdge = isEndEdge ? "end" : "start";
      const loopPoint = slideBounds[index][boundEdge];
      return {
        index,
        loopPoint,
        slideLocation: Vector1D(-1),
        translate: Translate(axis, slides[index]),
        target: () => location.get() > loopPoint ? initial : altered
      };
    });
  }
  function startPoints() {
    const gap = scrollSnaps[0];
    const indexes = slidesInGap(descItems, gap);
    return findLoopPoints(indexes, contentSize, false);
  }
  function endPoints() {
    const gap = viewSize - scrollSnaps[0] - 1;
    const indexes = slidesInGap(ascItems, gap);
    return findLoopPoints(indexes, -contentSize, true);
  }
  function canLoop() {
    return loopPoints.every(({
      index
    }) => {
      const otherIndexes = ascItems.filter((i) => i !== index);
      return removeSlideSizes(otherIndexes, viewSize) <= 0.1;
    });
  }
  function loop() {
    loopPoints.forEach((loopPoint) => {
      const {
        target,
        translate,
        slideLocation
      } = loopPoint;
      const shiftLocation = target();
      if (shiftLocation === slideLocation.get()) return;
      translate.to(shiftLocation);
      slideLocation.set(shiftLocation);
    });
  }
  function clear() {
    loopPoints.forEach((loopPoint) => loopPoint.translate.clear());
  }
  const self = {
    canLoop,
    clear,
    loop,
    loopPoints
  };
  return self;
}
function SlidesHandler(container, eventHandler, watchSlides) {
  let mutationObserver;
  let destroyed = false;
  function init(emblaApi) {
    if (!watchSlides) return;
    function defaultCallback(mutations) {
      for (const mutation of mutations) {
        if (mutation.type === "childList") {
          emblaApi.reInit();
          eventHandler.emit("slidesChanged");
          break;
        }
      }
    }
    mutationObserver = new MutationObserver((mutations) => {
      if (destroyed) return;
      if (isBoolean(watchSlides) || watchSlides(emblaApi, mutations)) {
        defaultCallback(mutations);
      }
    });
    mutationObserver.observe(container, {
      childList: true
    });
  }
  function destroy() {
    if (mutationObserver) mutationObserver.disconnect();
    destroyed = true;
  }
  const self = {
    init,
    destroy
  };
  return self;
}
function SlidesInView(container, slides, eventHandler, threshold) {
  const intersectionEntryMap = {};
  let inViewCache = null;
  let notInViewCache = null;
  let intersectionObserver;
  let destroyed = false;
  function init() {
    intersectionObserver = new IntersectionObserver((entries) => {
      if (destroyed) return;
      entries.forEach((entry) => {
        const index = slides.indexOf(entry.target);
        intersectionEntryMap[index] = entry;
      });
      inViewCache = null;
      notInViewCache = null;
      eventHandler.emit("slidesInView");
    }, {
      root: container.parentElement,
      threshold
    });
    slides.forEach((slide) => intersectionObserver.observe(slide));
  }
  function destroy() {
    if (intersectionObserver) intersectionObserver.disconnect();
    destroyed = true;
  }
  function createInViewList(inView) {
    return objectKeys(intersectionEntryMap).reduce((list, slideIndex) => {
      const index = parseInt(slideIndex);
      const {
        isIntersecting
      } = intersectionEntryMap[index];
      const inViewMatch = inView && isIntersecting;
      const notInViewMatch = !inView && !isIntersecting;
      if (inViewMatch || notInViewMatch) list.push(index);
      return list;
    }, []);
  }
  function get(inView = true) {
    if (inView && inViewCache) return inViewCache;
    if (!inView && notInViewCache) return notInViewCache;
    const slideIndexes = createInViewList(inView);
    if (inView) inViewCache = slideIndexes;
    if (!inView) notInViewCache = slideIndexes;
    return slideIndexes;
  }
  const self = {
    init,
    destroy,
    get
  };
  return self;
}
function SlideSizes(axis, containerRect, slideRects, slides, readEdgeGap, ownerWindow) {
  const {
    measureSize,
    startEdge,
    endEdge
  } = axis;
  const withEdgeGap = slideRects[0] && readEdgeGap;
  const startGap = measureStartGap();
  const endGap = measureEndGap();
  const slideSizes = slideRects.map(measureSize);
  const slideSizesWithGaps = measureWithGaps();
  function measureStartGap() {
    if (!withEdgeGap) return 0;
    const slideRect = slideRects[0];
    return mathAbs(containerRect[startEdge] - slideRect[startEdge]);
  }
  function measureEndGap() {
    if (!withEdgeGap) return 0;
    const style = ownerWindow.getComputedStyle(arrayLast(slides));
    return parseFloat(style.getPropertyValue(`margin-${endEdge}`));
  }
  function measureWithGaps() {
    return slideRects.map((rect, index, rects) => {
      const isFirst = !index;
      const isLast = arrayIsLastIndex(rects, index);
      if (isFirst) return slideSizes[index] + startGap;
      if (isLast) return slideSizes[index] + endGap;
      return rects[index + 1][startEdge] - rect[startEdge];
    }).map(mathAbs);
  }
  const self = {
    slideSizes,
    slideSizesWithGaps,
    startGap,
    endGap
  };
  return self;
}
function SlidesToScroll(axis, viewSize, slidesToScroll, loop, containerRect, slideRects, startGap, endGap, pixelTolerance) {
  const {
    startEdge,
    endEdge,
    direction
  } = axis;
  const groupByNumber = isNumber(slidesToScroll);
  function byNumber(array, groupSize) {
    return arrayKeys(array).filter((i) => i % groupSize === 0).map((i) => array.slice(i, i + groupSize));
  }
  function bySize(array) {
    if (!array.length) return [];
    return arrayKeys(array).reduce((groups, rectB, index) => {
      const rectA = arrayLast(groups) || 0;
      const isFirst = rectA === 0;
      const isLast = rectB === arrayLastIndex(array);
      const edgeA = containerRect[startEdge] - slideRects[rectA][startEdge];
      const edgeB = containerRect[startEdge] - slideRects[rectB][endEdge];
      const gapA = !loop && isFirst ? direction(startGap) : 0;
      const gapB = !loop && isLast ? direction(endGap) : 0;
      const chunkSize = mathAbs(edgeB - gapB - (edgeA + gapA));
      if (index && chunkSize > viewSize + pixelTolerance) groups.push(rectB);
      if (isLast) groups.push(array.length);
      return groups;
    }, []).map((currentSize, index, groups) => {
      const previousSize = Math.max(groups[index - 1] || 0);
      return array.slice(previousSize, currentSize);
    });
  }
  function groupSlides(array) {
    return groupByNumber ? byNumber(array, slidesToScroll) : bySize(array);
  }
  const self = {
    groupSlides
  };
  return self;
}
function Engine(root, container, slides, ownerDocument, ownerWindow, options, eventHandler) {
  const {
    align,
    axis: scrollAxis,
    direction,
    startIndex,
    loop,
    duration,
    dragFree,
    dragThreshold,
    inViewThreshold,
    slidesToScroll: groupSlides,
    skipSnaps,
    containScroll,
    watchResize,
    watchSlides,
    watchDrag,
    watchFocus
  } = options;
  const pixelTolerance = 2;
  const nodeRects = NodeRects();
  const containerRect = nodeRects.measure(container);
  const slideRects = slides.map(nodeRects.measure);
  const axis = Axis(scrollAxis, direction);
  const viewSize = axis.measureSize(containerRect);
  const percentOfView = PercentOfView(viewSize);
  const alignment = Alignment(align, viewSize);
  const containSnaps = !loop && !!containScroll;
  const readEdgeGap = loop || !!containScroll;
  const {
    slideSizes,
    slideSizesWithGaps,
    startGap,
    endGap
  } = SlideSizes(axis, containerRect, slideRects, slides, readEdgeGap, ownerWindow);
  const slidesToScroll = SlidesToScroll(axis, viewSize, groupSlides, loop, containerRect, slideRects, startGap, endGap, pixelTolerance);
  const {
    snaps,
    snapsAligned
  } = ScrollSnaps(axis, alignment, containerRect, slideRects, slidesToScroll);
  const contentSize = -arrayLast(snaps) + arrayLast(slideSizesWithGaps);
  const {
    snapsContained,
    scrollContainLimit
  } = ScrollContain(viewSize, contentSize, snapsAligned, containScroll, pixelTolerance);
  const scrollSnaps = containSnaps ? snapsContained : snapsAligned;
  const {
    limit
  } = ScrollLimit(contentSize, scrollSnaps, loop);
  const index = Counter(arrayLastIndex(scrollSnaps), startIndex, loop);
  const indexPrevious = index.clone();
  const slideIndexes = arrayKeys(slides);
  const update = ({
    dragHandler,
    scrollBody: scrollBody2,
    scrollBounds,
    options: {
      loop: loop2
    }
  }) => {
    if (!loop2) scrollBounds.constrain(dragHandler.pointerDown());
    scrollBody2.seek();
  };
  const render = ({
    scrollBody: scrollBody2,
    translate,
    location: location2,
    offsetLocation: offsetLocation2,
    previousLocation: previousLocation2,
    scrollLooper,
    slideLooper,
    dragHandler,
    animation: animation2,
    eventHandler: eventHandler2,
    scrollBounds,
    options: {
      loop: loop2
    }
  }, alpha) => {
    const shouldSettle = scrollBody2.settled();
    const withinBounds = !scrollBounds.shouldConstrain();
    const hasSettled = loop2 ? shouldSettle : shouldSettle && withinBounds;
    const hasSettledAndIdle = hasSettled && !dragHandler.pointerDown();
    if (hasSettledAndIdle) animation2.stop();
    const interpolatedLocation = location2.get() * alpha + previousLocation2.get() * (1 - alpha);
    offsetLocation2.set(interpolatedLocation);
    if (loop2) {
      scrollLooper.loop(scrollBody2.direction());
      slideLooper.loop();
    }
    translate.to(offsetLocation2.get());
    if (hasSettledAndIdle) eventHandler2.emit("settle");
    if (!hasSettled) eventHandler2.emit("scroll");
  };
  const animation = Animations(ownerDocument, ownerWindow, () => update(engine), (alpha) => render(engine, alpha));
  const friction = 0.68;
  const startLocation = scrollSnaps[index.get()];
  const location = Vector1D(startLocation);
  const previousLocation = Vector1D(startLocation);
  const offsetLocation = Vector1D(startLocation);
  const target = Vector1D(startLocation);
  const scrollBody = ScrollBody(location, offsetLocation, previousLocation, target, duration, friction);
  const scrollTarget = ScrollTarget(loop, scrollSnaps, contentSize, limit, target);
  const scrollTo = ScrollTo(animation, index, indexPrevious, scrollBody, scrollTarget, target, eventHandler);
  const scrollProgress = ScrollProgress(limit);
  const eventStore = EventStore();
  const slidesInView = SlidesInView(container, slides, eventHandler, inViewThreshold);
  const {
    slideRegistry
  } = SlideRegistry(containSnaps, containScroll, scrollSnaps, scrollContainLimit, slidesToScroll, slideIndexes);
  const slideFocus = SlideFocus(root, slides, slideRegistry, scrollTo, scrollBody, eventStore, eventHandler, watchFocus);
  const engine = {
    ownerDocument,
    ownerWindow,
    eventHandler,
    containerRect,
    slideRects,
    animation,
    axis,
    dragHandler: DragHandler(axis, root, ownerDocument, ownerWindow, target, DragTracker(axis, ownerWindow), location, animation, scrollTo, scrollBody, scrollTarget, index, eventHandler, percentOfView, dragFree, dragThreshold, skipSnaps, friction, watchDrag),
    eventStore,
    percentOfView,
    index,
    indexPrevious,
    limit,
    location,
    offsetLocation,
    previousLocation,
    options,
    resizeHandler: ResizeHandler(container, eventHandler, ownerWindow, slides, axis, watchResize, nodeRects),
    scrollBody,
    scrollBounds: ScrollBounds(limit, offsetLocation, target, scrollBody, percentOfView),
    scrollLooper: ScrollLooper(contentSize, limit, offsetLocation, [location, offsetLocation, previousLocation, target]),
    scrollProgress,
    scrollSnapList: scrollSnaps.map(scrollProgress.get),
    scrollSnaps,
    scrollTarget,
    scrollTo,
    slideLooper: SlideLooper(axis, viewSize, contentSize, slideSizes, slideSizesWithGaps, snaps, scrollSnaps, offsetLocation, slides),
    slideFocus,
    slidesHandler: SlidesHandler(container, eventHandler, watchSlides),
    slidesInView,
    slideIndexes,
    slideRegistry,
    slidesToScroll,
    target,
    translate: Translate(axis, container)
  };
  return engine;
}
function EventHandler() {
  let listeners = {};
  let api;
  function init(emblaApi) {
    api = emblaApi;
  }
  function getListeners(evt) {
    return listeners[evt] || [];
  }
  function emit(evt) {
    getListeners(evt).forEach((e) => e(api, evt));
    return self;
  }
  function on(evt, cb) {
    listeners[evt] = getListeners(evt).concat([cb]);
    return self;
  }
  function off(evt, cb) {
    listeners[evt] = getListeners(evt).filter((e) => e !== cb);
    return self;
  }
  function clear() {
    listeners = {};
  }
  const self = {
    init,
    emit,
    off,
    on,
    clear
  };
  return self;
}
var defaultOptions = {
  align: "center",
  axis: "x",
  container: null,
  slides: null,
  containScroll: "trimSnaps",
  direction: "ltr",
  slidesToScroll: 1,
  inViewThreshold: 0,
  breakpoints: {},
  dragFree: false,
  dragThreshold: 10,
  loop: false,
  skipSnaps: false,
  duration: 25,
  startIndex: 0,
  active: true,
  watchDrag: true,
  watchResize: true,
  watchSlides: true,
  watchFocus: true
};
function OptionsHandler(ownerWindow) {
  function mergeOptions(optionsA, optionsB) {
    return objectsMergeDeep(optionsA, optionsB || {});
  }
  function optionsAtMedia(options) {
    const optionsAtMedia2 = options.breakpoints || {};
    const matchedMediaOptions = objectKeys(optionsAtMedia2).filter((media) => ownerWindow.matchMedia(media).matches).map((media) => optionsAtMedia2[media]).reduce((a, mediaOption) => mergeOptions(a, mediaOption), {});
    return mergeOptions(options, matchedMediaOptions);
  }
  function optionsMediaQueries(optionsList) {
    return optionsList.map((options) => objectKeys(options.breakpoints || {})).reduce((acc, mediaQueries) => acc.concat(mediaQueries), []).map(ownerWindow.matchMedia);
  }
  const self = {
    mergeOptions,
    optionsAtMedia,
    optionsMediaQueries
  };
  return self;
}
function PluginsHandler(optionsHandler) {
  let activePlugins = [];
  function init(emblaApi, plugins) {
    activePlugins = plugins.filter(({
      options
    }) => optionsHandler.optionsAtMedia(options).active !== false);
    activePlugins.forEach((plugin) => plugin.init(emblaApi, optionsHandler));
    return plugins.reduce((map, plugin) => Object.assign(map, {
      [plugin.name]: plugin
    }), {});
  }
  function destroy() {
    activePlugins = activePlugins.filter((plugin) => plugin.destroy());
  }
  const self = {
    init,
    destroy
  };
  return self;
}
function EmblaCarousel(root, userOptions, userPlugins) {
  const ownerDocument = root.ownerDocument;
  const ownerWindow = ownerDocument.defaultView;
  const optionsHandler = OptionsHandler(ownerWindow);
  const pluginsHandler = PluginsHandler(optionsHandler);
  const mediaHandlers = EventStore();
  const eventHandler = EventHandler();
  const {
    mergeOptions,
    optionsAtMedia,
    optionsMediaQueries
  } = optionsHandler;
  const {
    on,
    off,
    emit
  } = eventHandler;
  const reInit = reActivate;
  let destroyed = false;
  let engine;
  let optionsBase = mergeOptions(defaultOptions, EmblaCarousel.globalOptions);
  let options = mergeOptions(optionsBase);
  let pluginList = [];
  let pluginApis;
  let container;
  let slides;
  function storeElements() {
    const {
      container: userContainer,
      slides: userSlides
    } = options;
    const customContainer = isString(userContainer) ? root.querySelector(userContainer) : userContainer;
    container = customContainer || root.children[0];
    const customSlides = isString(userSlides) ? container.querySelectorAll(userSlides) : userSlides;
    slides = [].slice.call(customSlides || container.children);
  }
  function createEngine(options2) {
    const engine2 = Engine(root, container, slides, ownerDocument, ownerWindow, options2, eventHandler);
    if (options2.loop && !engine2.slideLooper.canLoop()) {
      const optionsWithoutLoop = Object.assign({}, options2, {
        loop: false
      });
      return createEngine(optionsWithoutLoop);
    }
    return engine2;
  }
  function activate(withOptions, withPlugins) {
    if (destroyed) return;
    optionsBase = mergeOptions(optionsBase, withOptions);
    options = optionsAtMedia(optionsBase);
    pluginList = withPlugins || pluginList;
    storeElements();
    engine = createEngine(options);
    optionsMediaQueries([optionsBase, ...pluginList.map(({
      options: options2
    }) => options2)]).forEach((query) => mediaHandlers.add(query, "change", reActivate));
    if (!options.active) return;
    engine.translate.to(engine.location.get());
    engine.animation.init();
    engine.slidesInView.init();
    engine.slideFocus.init(self);
    engine.eventHandler.init(self);
    engine.resizeHandler.init(self);
    engine.slidesHandler.init(self);
    if (engine.options.loop) engine.slideLooper.loop();
    if (container.offsetParent && slides.length) engine.dragHandler.init(self);
    pluginApis = pluginsHandler.init(self, pluginList);
  }
  function reActivate(withOptions, withPlugins) {
    const startIndex = selectedScrollSnap();
    deActivate();
    activate(mergeOptions({
      startIndex
    }, withOptions), withPlugins);
    eventHandler.emit("reInit");
  }
  function deActivate() {
    engine.dragHandler.destroy();
    engine.eventStore.clear();
    engine.translate.clear();
    engine.slideLooper.clear();
    engine.resizeHandler.destroy();
    engine.slidesHandler.destroy();
    engine.slidesInView.destroy();
    engine.animation.destroy();
    pluginsHandler.destroy();
    mediaHandlers.clear();
  }
  function destroy() {
    if (destroyed) return;
    destroyed = true;
    mediaHandlers.clear();
    deActivate();
    eventHandler.emit("destroy");
    eventHandler.clear();
  }
  function scrollTo(index, jump, direction) {
    if (!options.active || destroyed) return;
    engine.scrollBody.useBaseFriction().useDuration(jump === true ? 0 : options.duration);
    engine.scrollTo.index(index, direction || 0);
  }
  function scrollNext(jump) {
    const next = engine.index.add(1).get();
    scrollTo(next, jump, -1);
  }
  function scrollPrev(jump) {
    const prev = engine.index.add(-1).get();
    scrollTo(prev, jump, 1);
  }
  function canScrollNext() {
    const next = engine.index.add(1).get();
    return next !== selectedScrollSnap();
  }
  function canScrollPrev() {
    const prev = engine.index.add(-1).get();
    return prev !== selectedScrollSnap();
  }
  function scrollSnapList() {
    return engine.scrollSnapList;
  }
  function scrollProgress() {
    return engine.scrollProgress.get(engine.offsetLocation.get());
  }
  function selectedScrollSnap() {
    return engine.index.get();
  }
  function previousScrollSnap() {
    return engine.indexPrevious.get();
  }
  function slidesInView() {
    return engine.slidesInView.get();
  }
  function slidesNotInView() {
    return engine.slidesInView.get(false);
  }
  function plugins() {
    return pluginApis;
  }
  function internalEngine() {
    return engine;
  }
  function rootNode() {
    return root;
  }
  function containerNode() {
    return container;
  }
  function slideNodes() {
    return slides;
  }
  const self = {
    canScrollNext,
    canScrollPrev,
    containerNode,
    internalEngine,
    destroy,
    off,
    on,
    emit,
    plugins,
    previousScrollSnap,
    reInit,
    rootNode,
    scrollNext,
    scrollPrev,
    scrollProgress,
    scrollSnapList,
    scrollTo,
    selectedScrollSnap,
    slideNodes,
    slidesInView,
    slidesNotInView
  };
  activate(userOptions, userPlugins);
  setTimeout(() => eventHandler.emit("init"), 0);
  return self;
}
EmblaCarousel.globalOptions = void 0;

// node_modules/embla-carousel-react/esm/embla-carousel-react.esm.js
function useEmblaCarousel(options = {}, plugins = []) {
  const storedOptions = (0, import_react5.useRef)(options);
  const storedPlugins = (0, import_react5.useRef)(plugins);
  const [emblaApi, setEmblaApi] = (0, import_react5.useState)();
  const [viewport, setViewport] = (0, import_react5.useState)();
  const reInit = (0, import_react5.useCallback)(() => {
    if (emblaApi) emblaApi.reInit(storedOptions.current, storedPlugins.current);
  }, [emblaApi]);
  (0, import_react5.useEffect)(() => {
    if (areOptionsEqual(storedOptions.current, options)) return;
    storedOptions.current = options;
    reInit();
  }, [options, reInit]);
  (0, import_react5.useEffect)(() => {
    if (arePluginsEqual(storedPlugins.current, plugins)) return;
    storedPlugins.current = plugins;
    reInit();
  }, [plugins, reInit]);
  (0, import_react5.useEffect)(() => {
    if (canUseDOM2() && viewport) {
      EmblaCarousel.globalOptions = useEmblaCarousel.globalOptions;
      const newEmblaApi = EmblaCarousel(viewport, storedOptions.current, storedPlugins.current);
      setEmblaApi(newEmblaApi);
      return () => newEmblaApi.destroy();
    } else {
      setEmblaApi(void 0);
    }
  }, [viewport, setEmblaApi]);
  return [setViewport, emblaApi];
}
useEmblaCarousel.globalOptions = void 0;

// src/ui/carousel.tsx
var import_jsx_runtime27 = require("react/jsx-runtime");
var CarouselContext = React21.createContext(null);
function useCarousel() {
  const context = React21.useContext(CarouselContext);
  if (!context) {
    throw new Error("useCarousel must be used within a <Carousel />");
  }
  return context;
}
function Carousel({
  orientation = "horizontal",
  opts,
  setApi,
  plugins,
  className,
  children,
  ...props
}) {
  const [carouselRef, api] = useEmblaCarousel(
    {
      ...opts,
      axis: orientation === "horizontal" ? "x" : "y"
    },
    plugins
  );
  const [canScrollPrev, setCanScrollPrev] = React21.useState(false);
  const [canScrollNext, setCanScrollNext] = React21.useState(false);
  const onSelect = React21.useCallback((emblaApi) => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, []);
  const scrollPrev = React21.useCallback(() => {
    api?.scrollPrev();
  }, [api]);
  const scrollNext = React21.useCallback(() => {
    api?.scrollNext();
  }, [api]);
  const handleKeyDown = React21.useCallback(
    (event) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        scrollPrev();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        scrollNext();
      }
    },
    [scrollPrev, scrollNext]
  );
  React21.useEffect(() => {
    if (!api || !setApi) return;
    setApi(api);
  }, [api, setApi]);
  React21.useEffect(() => {
    if (!api) return;
    onSelect(api);
    api.on("reInit", onSelect);
    api.on("select", onSelect);
    return () => {
      api?.off("select", onSelect);
    };
  }, [api, onSelect]);
  return /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
    CarouselContext.Provider,
    {
      value: {
        carouselRef,
        api,
        opts,
        orientation: orientation || (opts?.axis === "y" ? "vertical" : "horizontal"),
        scrollPrev,
        scrollNext,
        canScrollPrev,
        canScrollNext
      },
      children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
        "div",
        {
          onKeyDownCapture: handleKeyDown,
          className: cn("relative", className),
          role: "region",
          "aria-roledescription": "carousel",
          "data-slot": "carousel",
          ...props,
          children
        }
      )
    }
  );
}
function CarouselContent({ className, ...props }) {
  const { carouselRef, orientation } = useCarousel();
  return /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
    "div",
    {
      ref: carouselRef,
      className: "overflow-hidden",
      "data-slot": "carousel-content",
      children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
        "div",
        {
          className: cn(
            "flex",
            orientation === "horizontal" ? "-ml-4" : "-mt-4 flex-col",
            className
          ),
          ...props
        }
      )
    }
  );
}
function CarouselItem({ className, ...props }) {
  const { orientation } = useCarousel();
  return /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
    "div",
    {
      role: "group",
      "aria-roledescription": "slide",
      "data-slot": "carousel-item",
      className: cn(
        "min-w-0 shrink-0 grow-0 basis-full",
        orientation === "horizontal" ? "pl-4" : "pt-4",
        className
      ),
      ...props
    }
  );
}
function CarouselPrevious({
  className,
  variant = "outline",
  size = "icon",
  ...props
}) {
  const { orientation, scrollPrev, canScrollPrev } = useCarousel();
  return /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)(
    Button,
    {
      "data-slot": "carousel-previous",
      variant,
      size,
      className: cn(
        "absolute size-8 rounded-full",
        orientation === "horizontal" ? "top-1/2 -left-12 -translate-y-1/2" : "-top-12 left-1/2 -translate-x-1/2 rotate-90",
        className
      ),
      disabled: !canScrollPrev,
      onClick: scrollPrev,
      ...props,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(ArrowLeft, {}),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "sr-only", children: "Previous slide" })
      ]
    }
  );
}
function CarouselNext({
  className,
  variant = "outline",
  size = "icon",
  ...props
}) {
  const { orientation, scrollNext, canScrollNext } = useCarousel();
  return /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)(
    Button,
    {
      "data-slot": "carousel-next",
      variant,
      size,
      className: cn(
        "absolute size-8 rounded-full",
        orientation === "horizontal" ? "top-1/2 -right-12 -translate-y-1/2" : "-bottom-12 left-1/2 -translate-x-1/2 rotate-90",
        className
      ),
      disabled: !canScrollNext,
      onClick: scrollNext,
      ...props,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(ArrowRight, {}),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "sr-only", children: "Next slide" })
      ]
    }
  );
}

// src/components/carousel.tsx
var import_jsx_runtime28 = require("react/jsx-runtime");
var defaultImages = [
  {
    image: "https://www.fffuel.co/images/dddepth-preview/dddepth-248.jpg",
    alt: "Image 1",
    caption: "Modern Visual Design"
  },
  {
    image: "https://www.fffuel.co/images/dddepth-preview/dddepth-051.jpg",
    alt: "Image 2",
    caption: "High Fidelity Graphics"
  },
  {
    image: "https://www.fffuel.co/images/dddepth-preview/dddepth-029.jpg",
    alt: "Image 3",
    caption: "Dynamic Responsive Layout"
  },
  {
    image: "https://www.fffuel.co/images/dddepth-preview/dddepth-038.jpg",
    alt: "Image 4",
    caption: "Customizable Themes"
  },
  {
    image: "https://www.fffuel.co/images/dddepth-preview/dddepth-012.jpg",
    alt: "Image 5",
    caption: "Fast & Lightweight"
  }
];
var Carousel2 = {
  label: "Carousel",
  fields: {
    variant: {
      type: "select",
      label: "Carousel Style Preset",
      options: [
        { label: "Carousel 01", value: "single" },
        { label: "Carousel 02", value: "multiple" }
      ]
    },
    title: {
      type: "text",
      label: "Section Title (Optional)"
    },
    subtitle: {
      type: "text",
      label: "Section Subtitle (Optional)"
    },
    maxWidth: {
      type: "select",
      label: "Container Max Width",
      options: [
        { label: "Auto (Preset Default)", value: "auto" },
        { label: "Extra Small (320px - Carousel 01 Default)", value: "xs" },
        { label: "Small (384px)", value: "sm" },
        { label: "Medium (448px)", value: "md" },
        { label: "Large (512px)", value: "lg" },
        { label: "Extra Large (576px)", value: "xl" },
        { label: "Wide (672px)", value: "2xl" },
        { label: "Spacious (896px - Carousel 02 Default)", value: "4xl" },
        { label: "Extra Wide (1152px)", value: "6xl" },
        { label: "Full Width (100%)", value: "full" }
      ]
    },
    aspectRatio: {
      type: "select",
      label: "Slide Aspect Ratio",
      options: [
        { label: "Auto (Preset Default)", value: "auto" },
        { label: "14:9 (Widescreen Compact - Carousel 01)", value: "14/9" },
        { label: "1:1 (Square - Carousel 02)", value: "1/1" },
        { label: "16:9 (Landscape Video)", value: "16/9" },
        { label: "4:3 (Standard Photo)", value: "4/3" },
        { label: "21:9 (Ultrawide Cinematic)", value: "21/9" }
      ]
    },
    itemsPerView: {
      type: "radio",
      label: "Slides Per View",
      options: [
        { label: "Auto", value: "auto" },
        { label: "1 Slide ", value: "1" },
        { label: "2 Slides", value: "2" },
        { label: "3 Slides", value: "3" },
        { label: "4 Slides", value: "4" }
      ]
    },
    loop: {
      type: "radio",
      label: "Infinite Loop",
      options: [
        { label: "Enabled", value: "yes" },
        { label: "Disabled", value: "no" }
      ]
    },
    align: {
      type: "radio",
      label: "Carousel Alignment",
      options: [
        { label: "Center", value: "center" },
        { label: "Left", value: "left" },
        { label: "Right", value: "right" }
      ]
    },
    showArrows: {
      type: "radio",
      label: "Navigation Arrows",
      options: [
        { label: "Show Arrows", value: "yes" },
        { label: "Hide Arrows", value: "no" }
      ]
    },
    items: {
      type: "array",
      label: "Slides List",
      getItemSummary: (item, index) => item?.alt || item?.caption || (typeof index === "number" ? `Slide ${index + 1}` : "Slide"),
      defaultItemProps: {
        image: "https://www.fffuel.co/images/dddepth-preview/dddepth-248.jpg",
        alt: "New Slide",
        caption: "Slide Caption",
        link: ""
      },
      arrayFields: {
        image: createImageUploadField({
          label: "Slide Image",
          folder: "media"
        }),
        alt: {
          type: "text",
          label: "Alt Text / Description"
        },
        caption: {
          type: "text",
          label: "Caption (Optional)"
        },
        link: {
          type: "text",
          label: "Link URL (Optional)"
        }
      }
    }
  },
  defaultProps: {
    variant: "single",
    title: "",
    subtitle: "",
    maxWidth: "auto",
    aspectRatio: "auto",
    itemsPerView: "auto",
    loop: "yes",
    align: "center",
    showArrows: "yes",
    items: defaultImages
  },
  render: ({
    variant = "single",
    title,
    subtitle,
    maxWidth = "auto",
    aspectRatio = "auto",
    itemsPerView = "auto",
    loop = "yes",
    align = "center",
    showArrows = "yes",
    items = []
  }) => {
    const isMultiple = variant === "multiple";
    const actualMaxWidth = maxWidth === "auto" || !maxWidth ? isMultiple ? "4xl" : "xs" : maxWidth;
    const actualAspectRatio = aspectRatio === "auto" || !aspectRatio ? isMultiple ? "1/1" : "14/9" : aspectRatio;
    const actualItemsPerView = itemsPerView === "auto" || !itemsPerView ? isMultiple ? "3" : "1" : itemsPerView;
    const maxWidthClasses4 = {
      xs: "w-full sm:max-w-xs",
      sm: "w-full sm:max-w-sm",
      md: "w-full sm:max-w-md",
      lg: "w-full sm:max-w-lg",
      xl: "w-full sm:max-w-xl",
      "2xl": "w-full sm:max-w-2xl",
      "4xl": "w-full sm:max-w-4xl",
      "6xl": "w-full sm:max-w-7xl",
      full: "w-full max-w-full"
    };
    const aspectClasses = {
      "14/9": "aspect-14/9",
      "1/1": "aspect-square",
      "16/9": "aspect-video",
      "4/3": "aspect-4/3",
      "21/9": "aspect-21/9"
    };
    const basisClasses = {
      "1": "basis-full",
      "2": "basis-full sm:basis-1/2",
      "3": "basis-full sm:basis-1/2 lg:basis-1/3",
      "4": "basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/4"
    };
    const alignClasses = {
      center: "mx-auto",
      left: "mr-auto ml-0",
      right: "ml-auto mr-0"
    };
    const textAlignClasses = {
      center: "text-center",
      left: "text-left",
      right: "text-right"
    };
    const maxWidthClass = maxWidthClasses4[actualMaxWidth] || (isMultiple ? "w-full sm:max-w-4xl" : "w-full sm:max-w-xs");
    const aspectClass = aspectClasses[actualAspectRatio] || (isMultiple ? "aspect-square" : "aspect-14/9");
    const basisClass = basisClasses[actualItemsPerView] || (isMultiple ? "basis-full sm:basis-1/2 lg:basis-1/3" : "basis-full");
    const alignClass = alignClasses[align] || "mx-auto";
    const textAlignClass = textAlignClasses[align] || "text-center";
    const safeItems = items || [];
    return /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("section", { className: "py-4 px-4 sm:px-6 max-w-7xl mx-auto", children: [
      (title || subtitle) && /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: `mb-6 ${textAlignClass}`, children: [
        title && /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("h3", { className: "text-2xl font-bold tracking-tight text-foreground", children: title }),
        subtitle && /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("p", { className: "text-sm text-muted-foreground mt-1", children: subtitle })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "relative w-full", children: /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)(
        Carousel,
        {
          opts: {
            align: isMultiple ? "start" : "center",
            loop: loop === "yes"
          },
          className: `w-full ${maxWidthClass} ${alignClass}`,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(CarouselContent, { className: isMultiple ? "-ml-2" : "", children: safeItems.map((item, index) => {
              const slideContent = /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: `${aspectClass} p-0.5 sm:p-1`, children: /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "relative size-full rounded-xl overflow-hidden shadow-xs group bg-muted border border-border/50", children: [
                item.image ? /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
                  "img",
                  {
                    src: item.image,
                    alt: item.alt || `Slide ${index + 1}`,
                    className: "size-full object-cover transition-transform duration-300 group-hover:scale-105"
                  }
                ) : /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "size-full flex items-center justify-center text-xs text-muted-foreground", children: "No image selected" }),
                item.caption && /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-2.5 text-white text-xs font-medium", children: item.caption })
              ] }) });
              return /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
                CarouselItem,
                {
                  className: `${isMultiple ? "pl-2 " : ""}${basisClass}`,
                  children: item.link ? /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
                    "a",
                    {
                      href: item.link,
                      target: "_blank",
                      rel: "noreferrer noopener",
                      className: "block cursor-pointer focus:outline-none",
                      children: slideContent
                    }
                  ) : slideContent
                },
                index
              );
            }) }),
            showArrows === "yes" && safeItems.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)(import_jsx_runtime28.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(CarouselPrevious, { className: "left-2 sm:left-3 top-1/2 -translate-y-1/2 z-20 size-8 sm:size-9 rounded-full bg-background/80 hover:bg-background text-foreground shadow-md backdrop-blur-xs border border-border/80 transition-all opacity-85 hover:opacity-100 disabled:opacity-0 cursor-pointer" }),
              /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(CarouselNext, { className: "right-2 sm:right-3 top-1/2 -translate-y-1/2 z-20 size-8 sm:size-9 rounded-full bg-background/80 hover:bg-background text-foreground shadow-md backdrop-blur-xs border border-border/80 transition-all opacity-85 hover:opacity-100 disabled:opacity-0 cursor-pointer" })
            ] })
          ]
        }
      ) })
    ] });
  }
};
var CarouselBlock = Carousel2;
var Carousel1 = Carousel2;
var Carousel22 = Carousel2;

// src/initial-data.ts
var initialPuckData = {
  content: [
    {
      type: "Hero",
      props: {
        id: "hero-1",
        title: "Page Title - Headline",
        subtitle: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        ctaText: "Get Started",
        ctaLink: "#",
        align: "center"
      }
    },
    {
      type: "CTASection",
      props: {
        id: "cta-1",
        title: "Ready to elevate your digital experience?",
        subtitle: "Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor.",
        buttonText: "Create Your Account",
        buttonLink: "#"
      }
    }
  ],
  root: {
    props: {
      title: "Page Title - Website"
    }
  },
  zones: {}
};

// src/config.tsx
var puckConfig = {
  categories: {
    layout: {
      components: [
        "Container",
        "Columns",
        "Spacer",
        "Divider"
      ]
    },
    typography: {
      components: ["Heading"]
    },
    elements: {
      components: [
        "Button",
        "Accordion",
        "List",
        "Tabs",
        "GoogleMaps",
        "Carousel"
      ]
    }
  },
  components: {
    Container,
    Columns,
    Spacer,
    Heading,
    Button: Button2,
    ButtonBlock,
    Divider,
    GoogleMaps,
    Accordion: Accordion4,
    List,
    Tabs: Tabs4,
    Carousel: Carousel2,
    CarouselBlock,
    Carousel1,
    Carousel2: Carousel22
  }
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  Accordion,
  Button,
  ButtonBlock,
  Carousel,
  Carousel1,
  Carousel2,
  CarouselBlock,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  Columns,
  Container,
  DEFAULT_PRESETS,
  Divider,
  GoogleMaps,
  Heading,
  List,
  Spacer,
  TEXT_COLOR_PRESETS,
  Tabs,
  UIAccordion,
  UIAccordionContent,
  UIAccordionItem,
  UIAccordionTrigger,
  UIButton,
  UICarousel,
  buttonVariants,
  createColorPickerField,
  createImageUploadField,
  createMapsLocationField,
  initialPuckData,
  mapEmbedQuery,
  parseMapsLocation,
  puckConfig
});
/*! Bundled license information:

lucide-react/dist/esm/shared/src/utils/toKebabCase.mjs:
lucide-react/dist/esm/shared/src/utils/toLucideIconData.mjs:
lucide-react/dist/esm/shared/src/utils/toCamelCase.mjs:
lucide-react/dist/esm/shared/src/utils/toPascalCase.mjs:
lucide-react/dist/esm/shared/src/utils/mergeClasses.mjs:
lucide-react/dist/esm/shared/src/build/defaultAttributes.mjs:
lucide-react/dist/esm/shared/src/build/buildLucideIconNode.mjs:
lucide-react/dist/esm/shared/src/build/buildLucideIconForReact.mjs:
lucide-react/dist/esm/shared/src/utils/hasA11yProp.mjs:
lucide-react/dist/esm/context.mjs:
lucide-react/dist/esm/Icon.mjs:
lucide-react/dist/esm/createLucideIcon.mjs:
lucide-react/dist/esm/icons/arrow-left.mjs:
lucide-react/dist/esm/icons/arrow-right.mjs:
lucide-react/dist/esm/icons/check.mjs:
lucide-react/dist/esm/icons/chevron-down.mjs:
lucide-react/dist/esm/icons/chevron-right.mjs:
lucide-react/dist/esm/icons/external-link.mjs:
lucide-react/dist/esm/icons/image.mjs:
lucide-react/dist/esm/icons/map-pin.mjs:
lucide-react/dist/esm/icons/map-pinned.mjs:
lucide-react/dist/esm/icons/palette.mjs:
lucide-react/dist/esm/icons/plus.mjs:
lucide-react/dist/esm/icons/rotate-ccw.mjs:
lucide-react/dist/esm/icons/search.mjs:
lucide-react/dist/esm/icons/trash.mjs:
lucide-react/dist/esm/icons/triangle-alert.mjs:
lucide-react/dist/esm/icons/x.mjs:
lucide-react/dist/esm/lucide-react.mjs:
  (**
   * @license lucide-react v1.66.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/
//# sourceMappingURL=index.cjs.map