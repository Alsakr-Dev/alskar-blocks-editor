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
  BREAKPOINTS: () => BREAKPOINTS,
  Badge: () => Badge,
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
  FONT_SIZE_CLASSES: () => FONT_SIZE_CLASSES,
  GoogleMaps: () => GoogleMaps,
  Heading: () => Heading,
  ICON_OPTIONS: () => ICON_OPTIONS,
  Icon: () => Icon2,
  Image: () => Image2,
  List: () => List,
  RichText: () => RichText,
  Spacer: () => Spacer,
  TEXT_COLOR_PRESETS: () => TEXT_COLOR_PRESETS,
  Tabs: () => Tabs4,
  Text: () => Text,
  UIAccordion: () => Accordion3,
  UIAccordionContent: () => AccordionContent3,
  UIAccordionItem: () => AccordionItem3,
  UIAccordionTrigger: () => AccordionTrigger3,
  UIButton: () => Button,
  UICarousel: () => Carousel,
  UISlider: () => Slider3,
  Video: () => Video2,
  buildResponsiveBlockCss: () => buildResponsiveBlockCss,
  buildResponsiveOptionalBlockCss: () => buildResponsiveOptionalBlockCss,
  buildResponsivePropertyCss: () => buildResponsivePropertyCss,
  buttonVariants: () => buttonVariants,
  clampCssNumber: () => clampCssNumber,
  createColorPickerField: () => createColorPickerField,
  createIconPickerField: () => createIconPickerField,
  createImageUploadField: () => createImageUploadField,
  createMapsLocationField: () => createMapsLocationField,
  createResponsiveSelectField: () => createResponsiveSelectField,
  createResponsiveSliderField: () => createResponsiveSliderField,
  createSliderField: () => createSliderField,
  createTypographyField: () => createTypographyField,
  initialPuckData: () => initialPuckData,
  isResponsiveObject: () => isResponsiveObject,
  isResponsiveSelectObject: () => isResponsiveSelectObject,
  isTypographyEmpty: () => isTypographyEmpty,
  mapEmbedQuery: () => mapEmbedQuery,
  parseMapsLocation: () => parseMapsLocation,
  puckConfig: () => puckConfig,
  readResponsiveNumber: () => readResponsiveNumber,
  readResponsiveSelect: () => readResponsiveSelect,
  resetResponsiveDevice: () => resetResponsiveDevice,
  resolveIconOption: () => resolveIconOption,
  responsiveGridColsClass: () => responsiveGridColsClass,
  setResponsiveDevice: () => setResponsiveDevice,
  setResponsiveSelectDevice: () => setResponsiveSelectDevice,
  toInstanceClass: () => toInstanceClass,
  typographyClassNames: () => typographyClassNames,
  typographyFontSizeClass: () => typographyFontSizeClass
});
module.exports = __toCommonJS(index_exports);

// src/components/spacer.tsx
var import_core2 = require("@puckeditor/core");

// src/fields/responsive-slider-field.tsx
var import_react4 = require("react");
var import_core = require("@puckeditor/core");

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
  const Component2 = (0, import_react3.forwardRef)(
    ({ className, ...props }, ref) => (0, import_react3.createElement)(Icon, {
      ref,
      icon: iconData,
      className,
      ...props
    })
  );
  if (iconData.name) {
    Component2.displayName = toPascalCase(iconData.name);
  }
  return Component2;
}

// node_modules/lucide-react/dist/esm/icons/anchor.mjs
var __iconData = {
  name: "anchor",
  size: 24,
  node: [
    ["path", { d: "M12 6v16", key: "nqf5sj" }],
    ["path", { d: "m19 13 2-1a9 9 0 0 1-18 0l2 1", key: "y7qv08" }],
    ["path", { d: "M9 11h6", key: "1fldmi" }],
    ["circle", { cx: "12", cy: "4", r: "2", key: "muu5ef" }]
  ]
};
__iconData.node;
var Anchor = createLucideIcon(__iconData);

// node_modules/lucide-react/dist/esm/icons/arrow-down.mjs
var __iconData2 = {
  name: "arrow-down",
  size: 24,
  node: [
    ["path", { d: "M12 5v14", key: "s699le" }],
    ["path", { d: "m19 12-7 7-7-7", key: "1idqje" }]
  ]
};
__iconData2.node;
var ArrowDown = createLucideIcon(__iconData2);

// node_modules/lucide-react/dist/esm/icons/arrow-left.mjs
var __iconData3 = {
  name: "arrow-left",
  size: 24,
  node: [
    ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
    ["path", { d: "M19 12H5", key: "x3x0zl" }]
  ]
};
__iconData3.node;
var ArrowLeft = createLucideIcon(__iconData3);

// node_modules/lucide-react/dist/esm/icons/arrow-right.mjs
var __iconData4 = {
  name: "arrow-right",
  size: 24,
  node: [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
  ]
};
__iconData4.node;
var ArrowRight = createLucideIcon(__iconData4);

// node_modules/lucide-react/dist/esm/icons/arrow-up-right.mjs
var __iconData5 = {
  name: "arrow-up-right",
  size: 24,
  node: [
    ["path", { d: "M7 7h10v10", key: "1tivn9" }],
    ["path", { d: "M7 17 17 7", key: "1vkiza" }]
  ]
};
__iconData5.node;
var ArrowUpRight = createLucideIcon(__iconData5);

// node_modules/lucide-react/dist/esm/icons/arrow-up.mjs
var __iconData6 = {
  name: "arrow-up",
  size: 24,
  node: [
    ["path", { d: "m5 12 7-7 7 7", key: "hav0vg" }],
    ["path", { d: "M12 19V5", key: "x0mq9r" }]
  ]
};
__iconData6.node;
var ArrowUp = createLucideIcon(__iconData6);

// node_modules/lucide-react/dist/esm/icons/award.mjs
var __iconData7 = {
  name: "award",
  size: 24,
  node: [
    [
      "path",
      {
        d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",
        key: "1yiouv"
      }
    ],
    ["circle", { cx: "12", cy: "8", r: "6", key: "1vp47v" }]
  ]
};
__iconData7.node;
var Award = createLucideIcon(__iconData7);

// node_modules/lucide-react/dist/esm/icons/bell.mjs
var __iconData8 = {
  name: "bell",
  size: 24,
  node: [
    ["path", { d: "M10.268 21a2 2 0 0 0 3.464 0", key: "vwvbt9" }],
    [
      "path",
      {
        d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
        key: "11g9vi"
      }
    ]
  ]
};
__iconData8.node;
var Bell = createLucideIcon(__iconData8);

// node_modules/lucide-react/dist/esm/icons/bike.mjs
var __iconData9 = {
  name: "bike",
  size: 24,
  node: [
    ["circle", { cx: "18.5", cy: "17.5", r: "3.5", key: "15x4ox" }],
    ["circle", { cx: "5.5", cy: "17.5", r: "3.5", key: "1noe27" }],
    ["circle", { cx: "15", cy: "5", r: "1", key: "19l28e" }],
    ["path", { d: "M12 17.5V14l-3-3 4-3 2 3h2", key: "1npguv" }]
  ]
};
__iconData9.node;
var Bike = createLucideIcon(__iconData9);

// node_modules/lucide-react/dist/esm/icons/bird.mjs
var __iconData10 = {
  name: "bird",
  size: 24,
  node: [
    ["path", { d: "M16 7h.01", key: "1kdx03" }],
    ["path", { d: "M3.4 18H12a8 8 0 0 0 8-8V7a4 4 0 0 0-7.28-2.3L2 20", key: "oj1oa8" }],
    ["path", { d: "m20 7 2 .5-2 .5", key: "12nv4d" }],
    ["path", { d: "M10 18v3", key: "1yea0a" }],
    ["path", { d: "M14 17.75V21", key: "1pymcb" }],
    ["path", { d: "M7 18a6 6 0 0 0 3.84-10.61", key: "1npnn0" }]
  ]
};
__iconData10.node;
var Bird = createLucideIcon(__iconData10);

// node_modules/lucide-react/dist/esm/icons/book-open.mjs
var __iconData11 = {
  name: "book-open",
  size: 24,
  node: [
    ["path", { d: "M12 5v16", key: "1f6ucr" }],
    [
      "path",
      {
        d: "M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z",
        key: "1fyvmf"
      }
    ]
  ]
};
__iconData11.node;
var BookOpen = createLucideIcon(__iconData11);

// node_modules/lucide-react/dist/esm/icons/bookmark.mjs
var __iconData12 = {
  name: "bookmark",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z",
        key: "oz39mx"
      }
    ]
  ]
};
__iconData12.node;
var Bookmark = createLucideIcon(__iconData12);

// node_modules/lucide-react/dist/esm/icons/box.mjs
var __iconData13 = {
  name: "box",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",
        key: "hh9hay"
      }
    ],
    ["path", { d: "m3.3 7 8.7 5 8.7-5", key: "g66t2b" }],
    ["path", { d: "M12 22V12", key: "d0xqtd" }]
  ]
};
__iconData13.node;
var Box = createLucideIcon(__iconData13);

// node_modules/lucide-react/dist/esm/icons/briefcase.mjs
var __iconData14 = {
  name: "briefcase",
  size: 24,
  node: [
    ["path", { d: "M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16", key: "jecpp" }],
    ["rect", { width: "20", height: "14", x: "2", y: "6", rx: "2", key: "i6l2r4" }]
  ]
};
__iconData14.node;
var Briefcase = createLucideIcon(__iconData14);

// node_modules/lucide-react/dist/esm/icons/building-complex.mjs
var __iconData15 = {
  name: "building-complex",
  size: 24,
  node: [
    ["path", { d: "M10 12h4", key: "a56b0p" }],
    ["path", { d: "M10 8h4", key: "1sr2af" }],
    ["path", { d: "M14 21v-3a2 2 0 0 0-4 0v3", key: "1rgiei" }],
    [
      "path",
      {
        d: "M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2",
        key: "secmi2"
      }
    ],
    ["path", { d: "M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16", key: "16ra0t" }]
  ],
  aliases: ["building-2"]
};
__iconData15.node;
var BuildingComplex = createLucideIcon(__iconData15);

// node_modules/lucide-react/dist/esm/icons/calendar.mjs
var __iconData16 = {
  name: "calendar",
  size: 24,
  node: [
    ["path", { d: "M8 2v3", key: "1ioesn" }],
    ["path", { d: "M16 2v3", key: "otl347" }],
    ["rect", { x: "3", y: "3", width: "18", height: "18", rx: "2", key: "h1oib" }],
    ["path", { d: "M3 9h18", key: "1pudct" }]
  ]
};
__iconData16.node;
var Calendar = createLucideIcon(__iconData16);

// node_modules/lucide-react/dist/esm/icons/camera.mjs
var __iconData17 = {
  name: "camera",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z",
        key: "18u6gg"
      }
    ],
    ["circle", { cx: "12", cy: "13", r: "3", key: "1vg3eu" }]
  ]
};
__iconData17.node;
var Camera = createLucideIcon(__iconData17);

// node_modules/lucide-react/dist/esm/icons/car.mjs
var __iconData18 = {
  name: "car",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2",
        key: "5owen"
      }
    ],
    ["circle", { cx: "7", cy: "17", r: "2", key: "u2ysq9" }],
    ["path", { d: "M9 17h6", key: "r8uit2" }],
    ["circle", { cx: "17", cy: "17", r: "2", key: "axvx0g" }]
  ]
};
__iconData18.node;
var Car = createLucideIcon(__iconData18);

// node_modules/lucide-react/dist/esm/icons/cat.mjs
var __iconData19 = {
  name: "cat",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M12 5c.67 0 1.35.09 2 .26 1.78-2 5.03-2.84 6.42-2.26 1.4.58-.42 7-.42 7 .57 1.07 1 2.24 1 3.44C21 17.9 16.97 21 12 21s-9-3-9-7.56c0-1.25.5-2.4 1-3.44 0 0-1.89-6.42-.5-7 1.39-.58 4.72.23 6.5 2.23A9.04 9.04 0 0 1 12 5Z",
        key: "x6xyqk"
      }
    ],
    ["path", { d: "M8 14v.5", key: "1nzgdb" }],
    ["path", { d: "M16 14v.5", key: "1lajdz" }],
    ["path", { d: "M11.25 16.25h1.5L12 17l-.75-.75Z", key: "12kq1m" }]
  ]
};
__iconData19.node;
var Cat = createLucideIcon(__iconData19);

// node_modules/lucide-react/dist/esm/icons/check.mjs
var __iconData20 = {
  name: "check",
  size: 24,
  node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
};
__iconData20.node;
var Check = createLucideIcon(__iconData20);

// node_modules/lucide-react/dist/esm/icons/chevron-down.mjs
var __iconData21 = {
  name: "chevron-down",
  size: 24,
  node: [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]
};
__iconData21.node;
var ChevronDown = createLucideIcon(__iconData21);

// node_modules/lucide-react/dist/esm/icons/chevron-left.mjs
var __iconData22 = {
  name: "chevron-left",
  size: 24,
  node: [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]]
};
__iconData22.node;
var ChevronLeft = createLucideIcon(__iconData22);

// node_modules/lucide-react/dist/esm/icons/chevron-right.mjs
var __iconData23 = {
  name: "chevron-right",
  size: 24,
  node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]
};
__iconData23.node;
var ChevronRight = createLucideIcon(__iconData23);

// node_modules/lucide-react/dist/esm/icons/chevron-up.mjs
var __iconData24 = {
  name: "chevron-up",
  size: 24,
  node: [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]]
};
__iconData24.node;
var ChevronUp = createLucideIcon(__iconData24);

// node_modules/lucide-react/dist/esm/icons/circle-check-big.mjs
var __iconData25 = {
  name: "circle-check-big",
  size: 24,
  node: [
    ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
    ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
  ],
  aliases: ["check-circle"]
};
__iconData25.node;
var CircleCheckBig = createLucideIcon(__iconData25);

// node_modules/lucide-react/dist/esm/icons/circle-check.mjs
var __iconData26 = {
  name: "circle-check",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m16 9-5.5 5.5L8 12", key: "xofnsj" }]
  ],
  aliases: ["check-circle-2"]
};
__iconData26.node;
var CircleCheck = createLucideIcon(__iconData26);

// node_modules/lucide-react/dist/esm/icons/circle-exclamation-point.mjs
var __iconData27 = {
  name: "circle-exclamation-point",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
    ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
  ],
  aliases: ["alert-circle", "circle-alert"]
};
__iconData27.node;
var CircleExclamationPoint = createLucideIcon(__iconData27);

// node_modules/lucide-react/dist/esm/icons/circle-question-mark.mjs
var __iconData28 = {
  name: "circle-question-mark",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M9 9.5a3 2.5 0 016 0c0 2-2 2-3 3.5", key: "1awbb0" }],
    ["path", { d: "M12 17h.01", key: "p32p05" }]
  ],
  aliases: ["help-circle", "circle-help"]
};
__iconData28.node;
var CircleQuestionMark = createLucideIcon(__iconData28);

// node_modules/lucide-react/dist/esm/icons/circle-x.mjs
var __iconData29 = {
  name: "circle-x",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
    ["path", { d: "m9 9 6 6", key: "z0biqf" }]
  ],
  aliases: ["x-circle"]
};
__iconData29.node;
var CircleX = createLucideIcon(__iconData29);

// node_modules/lucide-react/dist/esm/icons/clipboard.mjs
var __iconData30 = {
  name: "clipboard",
  size: 24,
  node: [
    ["rect", { width: "8", height: "4", x: "8", y: "2", rx: "1", ry: "1", key: "tgr4d6" }],
    [
      "path",
      {
        d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
        key: "116196"
      }
    ]
  ]
};
__iconData30.node;
var Clipboard = createLucideIcon(__iconData30);

// node_modules/lucide-react/dist/esm/icons/clock.mjs
var __iconData31 = {
  name: "clock",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }]
  ]
};
__iconData31.node;
var Clock = createLucideIcon(__iconData31);

// node_modules/lucide-react/dist/esm/icons/cloud.mjs
var __iconData32 = {
  name: "cloud",
  size: 24,
  node: [["path", { d: "M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z", key: "p7xjir" }]]
};
__iconData32.node;
var Cloud = createLucideIcon(__iconData32);

// node_modules/lucide-react/dist/esm/icons/code.mjs
var __iconData33 = {
  name: "code",
  size: 24,
  node: [
    ["path", { d: "m16 18 6-6-6-6", key: "eg8j8" }],
    ["path", { d: "m8 6-6 6 6 6", key: "ppft3o" }]
  ]
};
__iconData33.node;
var Code = createLucideIcon(__iconData33);

// node_modules/lucide-react/dist/esm/icons/compass.mjs
var __iconData34 = {
  name: "compass",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    [
      "path",
      {
        d: "m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",
        key: "9ktpf1"
      }
    ]
  ]
};
__iconData34.node;
var Compass = createLucideIcon(__iconData34);

// node_modules/lucide-react/dist/esm/icons/component.mjs
var __iconData35 = {
  name: "component",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M15.536 11.293a1 1 0 0 0 0 1.414l2.376 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z",
        key: "1uwlt4"
      }
    ],
    [
      "path",
      {
        d: "M2.297 11.293a1 1 0 0 0 0 1.414l2.377 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414L6.088 8.916a1 1 0 0 0-1.414 0z",
        key: "10291m"
      }
    ],
    [
      "path",
      {
        d: "M8.916 17.912a1 1 0 0 0 0 1.415l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.415l-2.377-2.376a1 1 0 0 0-1.414 0z",
        key: "1tqoq1"
      }
    ],
    [
      "path",
      {
        d: "M8.916 4.674a1 1 0 0 0 0 1.414l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z",
        key: "1x6lto"
      }
    ]
  ]
};
__iconData35.node;
var Component = createLucideIcon(__iconData35);

// node_modules/lucide-react/dist/esm/icons/copy.mjs
var __iconData36 = {
  name: "copy",
  size: 24,
  node: [
    ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
    ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
  ]
};
__iconData36.node;
var Copy = createLucideIcon(__iconData36);

// node_modules/lucide-react/dist/esm/icons/cpu.mjs
var __iconData37 = {
  name: "cpu",
  size: 24,
  node: [
    ["path", { d: "M12 20v2", key: "1lh1kg" }],
    ["path", { d: "M12 2v2", key: "tus03m" }],
    ["path", { d: "M17 20v2", key: "1rnc9c" }],
    ["path", { d: "M17 2v2", key: "11trls" }],
    ["path", { d: "M2 12h2", key: "1t8f8n" }],
    ["path", { d: "M2 17h2", key: "7oei6x" }],
    ["path", { d: "M2 7h2", key: "asdhe0" }],
    ["path", { d: "M20 12h2", key: "1q8mjw" }],
    ["path", { d: "M20 17h2", key: "1fpfkl" }],
    ["path", { d: "M20 7h2", key: "1o8tra" }],
    ["path", { d: "M7 20v2", key: "4gnj0m" }],
    ["path", { d: "M7 2v2", key: "1i4yhu" }],
    ["rect", { x: "4", y: "4", width: "16", height: "16", rx: "2", key: "1vbyd7" }],
    ["rect", { x: "8", y: "8", width: "8", height: "8", rx: "1", key: "z9xiuo" }]
  ]
};
__iconData37.node;
var Cpu = createLucideIcon(__iconData37);

// node_modules/lucide-react/dist/esm/icons/credit-card.mjs
var __iconData38 = {
  name: "credit-card",
  size: 24,
  node: [
    ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" }],
    ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }],
    ["path", { d: "M6 14h2", key: "mk7k0u" }]
  ]
};
__iconData38.node;
var CreditCard = createLucideIcon(__iconData38);

// node_modules/lucide-react/dist/esm/icons/crown.mjs
var __iconData39 = {
  name: "crown",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z",
        key: "1vdc57"
      }
    ],
    ["path", { d: "M5 21h14", key: "11awu3" }]
  ]
};
__iconData39.node;
var Crown = createLucideIcon(__iconData39);

// node_modules/lucide-react/dist/esm/icons/database.mjs
var __iconData40 = {
  name: "database",
  size: 24,
  node: [
    ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3", key: "msslwz" }],
    ["path", { d: "M3 5V19A9 3 0 0 0 21 19V5", key: "1wlel7" }],
    ["path", { d: "M3 12A9 3 0 0 0 21 12", key: "mv7ke4" }]
  ]
};
__iconData40.node;
var Database = createLucideIcon(__iconData40);

// node_modules/lucide-react/dist/esm/icons/dog.mjs
var __iconData41 = {
  name: "dog",
  size: 24,
  node: [
    ["path", { d: "M11.25 16.25h1.5L12 17z", key: "w7jh35" }],
    ["path", { d: "M16 14v.5", key: "1lajdz" }],
    [
      "path",
      {
        d: "M4.42 11.247A13.152 13.152 0 0 0 4 14.556C4 18.728 7.582 21 12 21s8-2.272 8-6.444a11.702 11.702 0 0 0-.493-3.309",
        key: "u7s9ue"
      }
    ],
    ["path", { d: "M8 14v.5", key: "1nzgdb" }],
    [
      "path",
      {
        d: "M8.5 8.5c-.384 1.05-1.083 2.028-2.344 2.5-1.931.722-3.576-.297-3.656-1-.113-.994 1.177-6.53 4-7 1.923-.321 3.651.845 3.651 2.235A7.497 7.497 0 0 1 14 5.277c0-1.39 1.844-2.598 3.767-2.277 2.823.47 4.113 6.006 4 7-.08.703-1.725 1.722-3.656 1-1.261-.472-1.855-1.45-2.239-2.5",
        key: "v8hric"
      }
    ]
  ]
};
__iconData41.node;
var Dog = createLucideIcon(__iconData41);

// node_modules/lucide-react/dist/esm/icons/download.mjs
var __iconData42 = {
  name: "download",
  size: 24,
  node: [
    ["path", { d: "M12 15V3", key: "m9g1x1" }],
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
    ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
  ]
};
__iconData42.node;
var Download = createLucideIcon(__iconData42);

// node_modules/lucide-react/dist/esm/icons/dumbbell.mjs
var __iconData43 = {
  name: "dumbbell",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z",
        key: "9m4mmf"
      }
    ],
    ["path", { d: "m2.5 21.5 1.4-1.4", key: "17g3f0" }],
    ["path", { d: "m20.1 3.9 1.4-1.4", key: "1qn309" }],
    [
      "path",
      {
        d: "M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z",
        key: "1t2c92"
      }
    ],
    ["path", { d: "m9.6 14.4 4.8-4.8", key: "6umqxw" }]
  ]
};
__iconData43.node;
var Dumbbell = createLucideIcon(__iconData43);

// node_modules/lucide-react/dist/esm/icons/eighth-notes.mjs
var __iconData44 = {
  name: "eighth-notes",
  size: 24,
  node: [
    ["path", { d: "M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19", key: "uy6ho8" }],
    ["circle", { cx: "18", cy: "16", r: "3", key: "1hluhg" }],
    ["circle", { cx: "6", cy: "19", r: "3", key: "1kj8tv" }]
  ],
  aliases: ["music"]
};
__iconData44.node;
var EighthNotes = createLucideIcon(__iconData44);

// node_modules/lucide-react/dist/esm/icons/external-link.mjs
var __iconData45 = {
  name: "external-link",
  size: 24,
  node: [
    ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
    ["path", { d: "M10 14 21 3", key: "gplh6r" }],
    ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
  ]
};
__iconData45.node;
var ExternalLink = createLucideIcon(__iconData45);

// node_modules/lucide-react/dist/esm/icons/eye.mjs
var __iconData46 = {
  name: "eye",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
        key: "1nclc0"
      }
    ],
    ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
  ]
};
__iconData46.node;
var Eye = createLucideIcon(__iconData46);

// node_modules/lucide-react/dist/esm/icons/file-text.mjs
var __iconData47 = {
  name: "file-text",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",
        key: "1oefj6"
      }
    ],
    ["path", { d: "M14 2v5a1 1 0 0 0 1 1h5", key: "wfsgrz" }],
    ["path", { d: "M10 9H8", key: "b1mrlr" }],
    ["path", { d: "M16 13H8", key: "t4e002" }],
    ["path", { d: "M16 17H8", key: "z1uh3a" }]
  ]
};
__iconData47.node;
var FileText = createLucideIcon(__iconData47);

// node_modules/lucide-react/dist/esm/icons/film.mjs
var __iconData48 = {
  name: "film",
  size: 24,
  node: [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M7 3v18", key: "bbkbws" }],
    ["path", { d: "M3 7.5h4", key: "zfgn84" }],
    ["path", { d: "M3 12h18", key: "1i2n21" }],
    ["path", { d: "M3 16.5h4", key: "1230mu" }],
    ["path", { d: "M17 3v18", key: "in4fa5" }],
    ["path", { d: "M17 7.5h4", key: "myr1c1" }],
    ["path", { d: "M17 16.5h4", key: "go4c1d" }]
  ]
};
__iconData48.node;
var Film = createLucideIcon(__iconData48);

// node_modules/lucide-react/dist/esm/icons/fish.mjs
var __iconData49 = {
  name: "fish",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6Z",
        key: "15baut"
      }
    ],
    ["path", { d: "M18 12v.5", key: "18hhni" }],
    ["path", { d: "M16 17.93a9.77 9.77 0 0 1 0-11.86", key: "16dt7o" }],
    [
      "path",
      {
        d: "M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33",
        key: "l9di03"
      }
    ],
    [
      "path",
      { d: "M10.46 7.26C10.2 5.88 9.17 4.24 8 3h5.8a2 2 0 0 1 1.98 1.67l.23 1.4", key: "1kjonw" }
    ],
    [
      "path",
      { d: "m16.01 17.93-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49-3.98", key: "1zlm23" }
    ]
  ]
};
__iconData49.node;
var Fish = createLucideIcon(__iconData49);

// node_modules/lucide-react/dist/esm/icons/flag.mjs
var __iconData50 = {
  name: "flag",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528",
        key: "1jaruq"
      }
    ]
  ]
};
__iconData50.node;
var Flag = createLucideIcon(__iconData50);

// node_modules/lucide-react/dist/esm/icons/flame.mjs
var __iconData51 = {
  name: "flame",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4",
        key: "1slcih"
      }
    ]
  ]
};
__iconData51.node;
var Flame = createLucideIcon(__iconData51);

// node_modules/lucide-react/dist/esm/icons/folder.mjs
var __iconData52 = {
  name: "folder",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",
        key: "1kt360"
      }
    ]
  ]
};
__iconData52.node;
var Folder = createLucideIcon(__iconData52);

// node_modules/lucide-react/dist/esm/icons/funnel.mjs
var __iconData53 = {
  name: "funnel",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z",
        key: "sc7q7i"
      }
    ]
  ],
  aliases: ["filter"]
};
__iconData53.node;
var Funnel = createLucideIcon(__iconData53);

// node_modules/lucide-react/dist/esm/icons/gem.mjs
var __iconData54 = {
  name: "gem",
  size: 24,
  node: [
    ["path", { d: "M10.5 3 8 9l4 13 4-13-2.5-6", key: "b3dvk1" }],
    [
      "path",
      {
        d: "M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z",
        key: "7w4byz"
      }
    ],
    ["path", { d: "M2 9h20", key: "16fsjt" }]
  ]
};
__iconData54.node;
var Gem = createLucideIcon(__iconData54);

// node_modules/lucide-react/dist/esm/icons/gift.mjs
var __iconData55 = {
  name: "gift",
  size: 24,
  node: [
    ["path", { d: "M12 7v14", key: "1akyts" }],
    ["path", { d: "M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8", key: "1sqzm4" }],
    [
      "path",
      { d: "M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5", key: "kc0143" }
    ],
    ["rect", { x: "3", y: "7", width: "18", height: "4", rx: "1", key: "1hberx" }]
  ]
};
__iconData55.node;
var Gift = createLucideIcon(__iconData55);

// node_modules/lucide-react/dist/esm/icons/globe.mjs
var __iconData56 = {
  name: "globe",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" }],
    ["path", { d: "M2 12h20", key: "9i4pu4" }]
  ]
};
__iconData56.node;
var Globe = createLucideIcon(__iconData56);

// node_modules/lucide-react/dist/esm/icons/graduation-cap.mjs
var __iconData57 = {
  name: "graduation-cap",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",
        key: "j76jl0"
      }
    ],
    ["path", { d: "M22 10v6", key: "1lu8f3" }],
    ["path", { d: "M6 12.5V16a6 3 0 0 0 12 0v-3.5", key: "1r8lef" }]
  ]
};
__iconData57.node;
var GraduationCap = createLucideIcon(__iconData57);

// node_modules/lucide-react/dist/esm/icons/grid-3x3.mjs
var __iconData58 = {
  name: "grid-3x3",
  size: 24,
  node: [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M3 9h18", key: "1pudct" }],
    ["path", { d: "M3 15h18", key: "5xshup" }],
    ["path", { d: "M9 3v18", key: "fh3hqa" }],
    ["path", { d: "M15 3v18", key: "14nvp0" }]
  ],
  aliases: ["grid", "grid-3-x-3"]
};
__iconData58.node;
var Grid3x3 = createLucideIcon(__iconData58);

// node_modules/lucide-react/dist/esm/icons/hammer.mjs
var __iconData59 = {
  name: "hammer",
  size: 24,
  node: [
    ["path", { d: "m15 12-9.373 9.373a1 1 0 0 1-3.001-3L12 9", key: "1hayfq" }],
    ["path", { d: "m18 15 4-4", key: "16gjal" }],
    [
      "path",
      {
        d: "m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172v-.344a2 2 0 0 0-.586-1.414l-1.657-1.657A6 6 0 0 0 12.516 3H9l1.243 1.243A6 6 0 0 1 12 8.485V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5",
        key: "15ts47"
      }
    ]
  ]
};
__iconData59.node;
var Hammer = createLucideIcon(__iconData59);

// node_modules/lucide-react/dist/esm/icons/handshake.mjs
var __iconData60 = {
  name: "handshake",
  size: 24,
  node: [
    ["path", { d: "m11 17 2 2a1 1 0 1 0 3-3", key: "efffak" }],
    [
      "path",
      {
        d: "m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4",
        key: "9pr0kb"
      }
    ],
    ["path", { d: "m21 3 1 11h-2", key: "1tisrp" }],
    ["path", { d: "M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3", key: "1uvwmv" }],
    ["path", { d: "M3 4h8", key: "1ep09j" }]
  ]
};
__iconData60.node;
var Handshake = createLucideIcon(__iconData60);

// node_modules/lucide-react/dist/esm/icons/headphones.mjs
var __iconData61 = {
  name: "headphones",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3",
        key: "1xhozi"
      }
    ]
  ]
};
__iconData61.node;
var Headphones = createLucideIcon(__iconData61);

// node_modules/lucide-react/dist/esm/icons/heart-pulse.mjs
var __iconData62 = {
  name: "heart-pulse",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",
        key: "mvr1a0"
      }
    ],
    ["path", { d: "M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27", key: "auskq0" }]
  ]
};
__iconData62.node;
var HeartPulse = createLucideIcon(__iconData62);

// node_modules/lucide-react/dist/esm/icons/heart.mjs
var __iconData63 = {
  name: "heart",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",
        key: "mvr1a0"
      }
    ]
  ]
};
__iconData63.node;
var Heart = createLucideIcon(__iconData63);

// node_modules/lucide-react/dist/esm/icons/house.mjs
var __iconData64 = {
  name: "house",
  size: 24,
  node: [
    ["path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8", key: "5wwlr5" }],
    [
      "path",
      {
        d: "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
        key: "r6nss1"
      }
    ]
  ],
  aliases: ["home"]
};
__iconData64.node;
var House = createLucideIcon(__iconData64);

// node_modules/lucide-react/dist/esm/icons/image.mjs
var __iconData65 = {
  name: "image",
  size: 24,
  node: [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
    ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }],
    ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }]
  ]
};
__iconData65.node;
var Image = createLucideIcon(__iconData65);

// node_modules/lucide-react/dist/esm/icons/info.mjs
var __iconData66 = {
  name: "info",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 16v-4", key: "1dtifu" }],
    ["path", { d: "M12 8h.01", key: "e9boi3" }]
  ]
};
__iconData66.node;
var Info = createLucideIcon(__iconData66);

// node_modules/lucide-react/dist/esm/icons/key.mjs
var __iconData67 = {
  name: "key",
  size: 24,
  node: [
    ["path", { d: "m2 21 9.6-9.6", key: "9l79m3" }],
    [
      "path",
      { d: "m7.5 15.5 2.3 2.3a1 1 0 0 1 0 1.4l-2.1 2.1a1 1 0 0 1-1.4 0L4 19", key: "fw8biw" }
    ],
    ["circle", { cx: "15.5", cy: "7.5", r: "5.5", key: "4wxmhb" }]
  ]
};
__iconData67.node;
var Key = createLucideIcon(__iconData67);

// node_modules/lucide-react/dist/esm/icons/landmark.mjs
var __iconData68 = {
  name: "landmark",
  size: 24,
  node: [
    ["path", { d: "M10 18v-7", key: "wt116b" }],
    [
      "path",
      {
        d: "M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z",
        key: "yxxwt6"
      }
    ],
    ["path", { d: "M14 18v-7", key: "vav6t3" }],
    ["path", { d: "M18 18v-7", key: "aexdmj" }],
    ["path", { d: "M3 22h18", key: "8prr45" }],
    ["path", { d: "M6 18v-7", key: "1ivflk" }]
  ]
};
__iconData68.node;
var Landmark = createLucideIcon(__iconData68);

// node_modules/lucide-react/dist/esm/icons/laptop.mjs
var __iconData69 = {
  name: "laptop",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z",
        key: "1pdavp"
      }
    ],
    ["path", { d: "M20.054 15.987H3.946", key: "14rxg9" }]
  ]
};
__iconData69.node;
var Laptop = createLucideIcon(__iconData69);

// node_modules/lucide-react/dist/esm/icons/layers.mjs
var __iconData70 = {
  name: "layers",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
        key: "zw3jo"
      }
    ],
    [
      "path",
      {
        d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
        key: "1wduqc"
      }
    ],
    [
      "path",
      {
        d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
        key: "kqbvx6"
      }
    ]
  ],
  aliases: ["layers-3"]
};
__iconData70.node;
var Layers = createLucideIcon(__iconData70);

// node_modules/lucide-react/dist/esm/icons/leaf.mjs
var __iconData71 = {
  name: "leaf",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M11 20a10 10 0 0010-10 25.9 25.9 0 00-1.04-7.281 1 1 0 00-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0011 20",
        key: "1wjnjv"
      }
    ],
    ["path", { d: "M2 21a5 5 0 012.911-4.544C7.613 15.212 8.351 15.24 11 13", key: "c1ejpn" }]
  ]
};
__iconData71.node;
var Leaf = createLucideIcon(__iconData71);

// node_modules/lucide-react/dist/esm/icons/lightbulb.mjs
var __iconData72 = {
  name: "lightbulb",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",
        key: "1gvzjb"
      }
    ],
    ["path", { d: "M9 18h6", key: "x1upvd" }],
    ["path", { d: "M10 22h4", key: "ceow96" }]
  ]
};
__iconData72.node;
var Lightbulb = createLucideIcon(__iconData72);

// node_modules/lucide-react/dist/esm/icons/link-2.mjs
var __iconData73 = {
  name: "link-2",
  size: 24,
  node: [
    ["path", { d: "M9 17H7A5 5 0 0 1 7 7h2", key: "8i5ue5" }],
    ["path", { d: "M15 7h2a5 5 0 1 1 0 10h-2", key: "1b9ql8" }],
    ["line", { x1: "8", x2: "16", y1: "12", y2: "12", key: "1jonct" }]
  ]
};
__iconData73.node;
var Link2 = createLucideIcon(__iconData73);

// node_modules/lucide-react/dist/esm/icons/link.mjs
var __iconData74 = {
  name: "link",
  size: 24,
  node: [
    ["path", { d: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71", key: "1cjeqo" }],
    ["path", { d: "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71", key: "19qd67" }]
  ]
};
__iconData74.node;
var Link = createLucideIcon(__iconData74);

// node_modules/lucide-react/dist/esm/icons/lock-open.mjs
var __iconData75 = {
  name: "lock-open",
  size: 24,
  node: [
    ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
    ["path", { d: "M7 11V7a5 5 0 0 1 9.9-1", key: "1mm8w8" }]
  ],
  aliases: ["unlock"]
};
__iconData75.node;
var LockOpen = createLucideIcon(__iconData75);

// node_modules/lucide-react/dist/esm/icons/lock.mjs
var __iconData76 = {
  name: "lock",
  size: 24,
  node: [
    ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
    ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
  ]
};
__iconData76.node;
var Lock = createLucideIcon(__iconData76);

// node_modules/lucide-react/dist/esm/icons/mail.mjs
var __iconData77 = {
  name: "mail",
  size: 24,
  node: [
    ["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", key: "132q7q" }],
    ["rect", { x: "2", y: "4", width: "20", height: "16", rx: "2", key: "izxlao" }]
  ]
};
__iconData77.node;
var Mail = createLucideIcon(__iconData77);

// node_modules/lucide-react/dist/esm/icons/map-pin.mjs
var __iconData78 = {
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
__iconData78.node;
var MapPin = createLucideIcon(__iconData78);

// node_modules/lucide-react/dist/esm/icons/map-pinned.mjs
var __iconData79 = {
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
__iconData79.node;
var MapPinned = createLucideIcon(__iconData79);

// node_modules/lucide-react/dist/esm/icons/medal.mjs
var __iconData80 = {
  name: "medal",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15",
        key: "143lza"
      }
    ],
    ["path", { d: "M11 12 5.12 2.2", key: "qhuxz6" }],
    ["path", { d: "m13 12 5.88-9.8", key: "hbye0f" }],
    ["path", { d: "M8 7h8", key: "i86dvs" }],
    ["circle", { cx: "12", cy: "17", r: "5", key: "qbz8iq" }],
    ["path", { d: "M12 18v-2h-.5", key: "fawc4q" }]
  ]
};
__iconData80.node;
var Medal = createLucideIcon(__iconData80);

// node_modules/lucide-react/dist/esm/icons/menu.mjs
var __iconData81 = {
  name: "menu",
  size: 24,
  node: [
    ["path", { d: "M4 5h16", key: "1tepv9" }],
    ["path", { d: "M4 12h16", key: "1lakjw" }],
    ["path", { d: "M4 19h16", key: "1djgab" }]
  ]
};
__iconData81.node;
var Menu = createLucideIcon(__iconData81);

// node_modules/lucide-react/dist/esm/icons/message-circle.mjs
var __iconData82 = {
  name: "message-circle",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719",
        key: "1sd12s"
      }
    ]
  ]
};
__iconData82.node;
var MessageCircle = createLucideIcon(__iconData82);

// node_modules/lucide-react/dist/esm/icons/mic.mjs
var __iconData83 = {
  name: "mic",
  size: 24,
  node: [
    ["path", { d: "M12 19v3", key: "npa21l" }],
    ["path", { d: "M19 10v2a7 7 0 0 1-14 0v-2", key: "1vc78b" }],
    ["rect", { x: "9", y: "2", width: "6", height: "13", rx: "3", key: "s6n7sd" }]
  ]
};
__iconData83.node;
var Mic = createLucideIcon(__iconData83);

// node_modules/lucide-react/dist/esm/icons/minus.mjs
var __iconData84 = {
  name: "minus",
  size: 24,
  node: [["path", { d: "M5 12h14", key: "1ays0h" }]]
};
__iconData84.node;
var Minus = createLucideIcon(__iconData84);

// node_modules/lucide-react/dist/esm/icons/monitor.mjs
var __iconData85 = {
  name: "monitor",
  size: 24,
  node: [
    ["rect", { width: "20", height: "14", x: "2", y: "3", rx: "2", key: "48i651" }],
    ["line", { x1: "8", x2: "16", y1: "21", y2: "21", key: "1svkeh" }],
    ["line", { x1: "12", x2: "12", y1: "17", y2: "21", key: "vw1qmm" }]
  ]
};
__iconData85.node;
var Monitor = createLucideIcon(__iconData85);

// node_modules/lucide-react/dist/esm/icons/moon.mjs
var __iconData86 = {
  name: "moon",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",
        key: "kfwtm"
      }
    ]
  ]
};
__iconData86.node;
var Moon = createLucideIcon(__iconData86);

// node_modules/lucide-react/dist/esm/icons/mouse-pointer-click.mjs
var __iconData87 = {
  name: "mouse-pointer-click",
  size: 24,
  node: [
    ["path", { d: "M14 4.1 12 6", key: "ita8i4" }],
    ["path", { d: "m5.1 8-2.9-.8", key: "1go3kf" }],
    ["path", { d: "m6 12-1.9 2", key: "mnht97" }],
    ["path", { d: "M7.2 2.2 8 5.1", key: "1cfko1" }],
    [
      "path",
      {
        d: "M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z",
        key: "s0h3yz"
      }
    ]
  ]
};
__iconData87.node;
var MousePointerClick = createLucideIcon(__iconData87);

// node_modules/lucide-react/dist/esm/icons/package.mjs
var __iconData88 = {
  name: "package",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",
        key: "1a0edw"
      }
    ],
    ["path", { d: "M12 22V12", key: "d0xqtd" }],
    ["polyline", { points: "3.29 7 12 12 20.71 7", key: "ousv84" }],
    ["path", { d: "m7.5 4.27 9 5.15", key: "1c824w" }]
  ]
};
__iconData88.node;
var Package = createLucideIcon(__iconData88);

// node_modules/lucide-react/dist/esm/icons/palette.mjs
var __iconData89 = {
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
__iconData89.node;
var Palette = createLucideIcon(__iconData89);

// node_modules/lucide-react/dist/esm/icons/pause.mjs
var __iconData90 = {
  name: "pause",
  size: 24,
  node: [
    ["rect", { x: "14", y: "3", width: "5", height: "18", rx: "1", key: "kaeet6" }],
    ["rect", { x: "5", y: "3", width: "5", height: "18", rx: "1", key: "1wsw3u" }]
  ]
};
__iconData90.node;
var Pause = createLucideIcon(__iconData90);

// node_modules/lucide-react/dist/esm/icons/pen-tool.mjs
var __iconData91 = {
  name: "pen-tool",
  size: 24,
  node: [
    [
      "path",
      {
        d: "m18 13-.654-4.736a4 4 0 00-2.756-3.266l-9.163-2.9a2 2 0 00-2.017.493l-.82.819a2 2 0 00-.492 2.017l2.9 9.163a4 4 0 003.266 2.756L13 18",
        key: "93nyr4"
      }
    ],
    [
      "path",
      {
        d: "M18.648 12.352a1.205 1.205 0 011.704 0l1.296 1.296a1.205 1.205 0 010 1.704l-6.296 6.296a1.205 1.205 0 01-1.704 0l-1.296-1.296a1.205 1.205 0 010-1.704z",
        key: "lnux7s"
      }
    ],
    ["path", { d: "m3 3 6.586 6.586", key: "1igwcn" }],
    ["circle", { cx: "11", cy: "11", r: "2", key: "xmgehs" }]
  ]
};
__iconData91.node;
var PenTool = createLucideIcon(__iconData91);

// node_modules/lucide-react/dist/esm/icons/pen.mjs
var __iconData92 = {
  name: "pen",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
        key: "1a8usu"
      }
    ]
  ],
  aliases: ["edit-2"]
};
__iconData92.node;
var Pen = createLucideIcon(__iconData92);

// node_modules/lucide-react/dist/esm/icons/percent.mjs
var __iconData93 = {
  name: "percent",
  size: 24,
  node: [
    ["line", { x1: "19", x2: "5", y1: "5", y2: "19", key: "1x9vlm" }],
    ["circle", { cx: "6.5", cy: "6.5", r: "2.5", key: "4mh3h7" }],
    ["circle", { cx: "17.5", cy: "17.5", r: "2.5", key: "1mdrzq" }]
  ]
};
__iconData93.node;
var Percent = createLucideIcon(__iconData93);

// node_modules/lucide-react/dist/esm/icons/phone.mjs
var __iconData94 = {
  name: "phone",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",
        key: "9njp5v"
      }
    ]
  ]
};
__iconData94.node;
var Phone = createLucideIcon(__iconData94);

// node_modules/lucide-react/dist/esm/icons/pin.mjs
var __iconData95 = {
  name: "pin",
  size: 24,
  node: [
    ["path", { d: "M12 17v5", key: "bb1du9" }],
    [
      "path",
      {
        d: "M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z",
        key: "1nkz8b"
      }
    ]
  ]
};
__iconData95.node;
var Pin = createLucideIcon(__iconData95);

// node_modules/lucide-react/dist/esm/icons/plane.mjs
var __iconData96 = {
  name: "plane",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z",
        key: "1v9wt8"
      }
    ]
  ]
};
__iconData96.node;
var Plane = createLucideIcon(__iconData96);

// node_modules/lucide-react/dist/esm/icons/play.mjs
var __iconData97 = {
  name: "play",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
        key: "10ikf1"
      }
    ]
  ]
};
__iconData97.node;
var Play = createLucideIcon(__iconData97);

// node_modules/lucide-react/dist/esm/icons/plus.mjs
var __iconData98 = {
  name: "plus",
  size: 24,
  node: [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "M12 5v14", key: "s699le" }]
  ]
};
__iconData98.node;
var Plus = createLucideIcon(__iconData98);

// node_modules/lucide-react/dist/esm/icons/printer.mjs
var __iconData99 = {
  name: "printer",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",
        key: "143wyd"
      }
    ],
    ["path", { d: "M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6", key: "1itne7" }],
    ["rect", { x: "6", y: "14", width: "12", height: "8", rx: "1", key: "1ue0tg" }]
  ]
};
__iconData99.node;
var Printer = createLucideIcon(__iconData99);

// node_modules/lucide-react/dist/esm/icons/quote.mjs
var __iconData100 = {
  name: "quote",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z",
        key: "rib7q0"
      }
    ],
    [
      "path",
      {
        d: "M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z",
        key: "1ymkrd"
      }
    ]
  ]
};
__iconData100.node;
var Quote = createLucideIcon(__iconData100);

// node_modules/lucide-react/dist/esm/icons/refresh-cw.mjs
var __iconData101 = {
  name: "refresh-cw",
  size: 24,
  node: [
    ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
    ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
    ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
    ["path", { d: "M8 16H3v5", key: "1cv678" }]
  ]
};
__iconData101.node;
var RefreshCw = createLucideIcon(__iconData101);

// node_modules/lucide-react/dist/esm/icons/rocket.mjs
var __iconData102 = {
  name: "rocket",
  size: 24,
  node: [
    ["path", { d: "M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5", key: "qeys4" }],
    [
      "path",
      {
        d: "M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09",
        key: "u4xsad"
      }
    ],
    [
      "path",
      {
        d: "M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z",
        key: "676m9"
      }
    ],
    ["path", { d: "M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05", key: "92ym6u" }]
  ]
};
__iconData102.node;
var Rocket = createLucideIcon(__iconData102);

// node_modules/lucide-react/dist/esm/icons/rotate-ccw.mjs
var __iconData103 = {
  name: "rotate-ccw",
  size: 24,
  node: [
    ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
    ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
  ]
};
__iconData103.node;
var RotateCcw = createLucideIcon(__iconData103);

// node_modules/lucide-react/dist/esm/icons/scissors.mjs
var __iconData104 = {
  name: "scissors",
  size: 24,
  node: [
    ["circle", { cx: "6", cy: "6", r: "3", key: "1lh9wr" }],
    ["path", { d: "M8.12 8.12 12 12", key: "1alkpv" }],
    ["path", { d: "M20 4 8.12 15.88", key: "xgtan2" }],
    ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }],
    ["path", { d: "M14.8 14.8 20 20", key: "ptml3r" }]
  ]
};
__iconData104.node;
var Scissors = createLucideIcon(__iconData104);

// node_modules/lucide-react/dist/esm/icons/search.mjs
var __iconData105 = {
  name: "search",
  size: 24,
  node: [
    ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
    ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
  ]
};
__iconData105.node;
var Search = createLucideIcon(__iconData105);

// node_modules/lucide-react/dist/esm/icons/send.mjs
var __iconData106 = {
  name: "send",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
        key: "1ffxy3"
      }
    ],
    ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
  ]
};
__iconData106.node;
var Send = createLucideIcon(__iconData106);

// node_modules/lucide-react/dist/esm/icons/server.mjs
var __iconData107 = {
  name: "server",
  size: 24,
  node: [
    ["rect", { width: "20", height: "8", x: "2", y: "2", rx: "2", ry: "2", key: "ngkwjq" }],
    ["rect", { width: "20", height: "8", x: "2", y: "14", rx: "2", ry: "2", key: "iecqi9" }],
    ["line", { x1: "6", x2: "6.01", y1: "6", y2: "6", key: "16zg32" }],
    ["line", { x1: "6", x2: "6.01", y1: "18", y2: "18", key: "nzw8ys" }]
  ]
};
__iconData107.node;
var Server = createLucideIcon(__iconData107);

// node_modules/lucide-react/dist/esm/icons/settings.mjs
var __iconData108 = {
  name: "settings",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",
        key: "1i5ecw"
      }
    ],
    ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
  ]
};
__iconData108.node;
var Settings = createLucideIcon(__iconData108);

// node_modules/lucide-react/dist/esm/icons/share-2.mjs
var __iconData109 = {
  name: "share-2",
  size: 24,
  node: [
    ["circle", { cx: "18", cy: "5", r: "3", key: "gq8acd" }],
    ["circle", { cx: "6", cy: "12", r: "3", key: "w7nqdw" }],
    ["circle", { cx: "18", cy: "19", r: "3", key: "1xt0gg" }],
    ["line", { x1: "8.59", x2: "15.42", y1: "13.51", y2: "17.49", key: "47mynk" }],
    ["line", { x1: "15.41", x2: "8.59", y1: "6.51", y2: "10.49", key: "1n3mei" }]
  ]
};
__iconData109.node;
var Share2 = createLucideIcon(__iconData109);

// node_modules/lucide-react/dist/esm/icons/shield-check.mjs
var __iconData110 = {
  name: "shield-check",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
        key: "oel41y"
      }
    ],
    ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
  ]
};
__iconData110.node;
var ShieldCheck = createLucideIcon(__iconData110);

// node_modules/lucide-react/dist/esm/icons/shield.mjs
var __iconData111 = {
  name: "shield",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
        key: "oel41y"
      }
    ]
  ]
};
__iconData111.node;
var Shield = createLucideIcon(__iconData111);

// node_modules/lucide-react/dist/esm/icons/ship.mjs
var __iconData112 = {
  name: "ship",
  size: 24,
  node: [
    ["path", { d: "M12 2v2", key: "tus03m" }],
    ["path", { d: "M12 9.189V13", key: "yp40p3" }],
    ["path", { d: "M19 12V6a2 2 0 00-2-2H7a2 2 0 00-2 2v6", key: "1wcigf" }],
    [
      "path",
      {
        d: "M19.38 19A11.6 11.6 0 0021 13l-8.188-3.639a2 2 0 00-1.624 0L3 13.001a11.6 11.6 0 002.81 7.76",
        key: "1kdp0u"
      }
    ],
    [
      "path",
      {
        d: "M2 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",
        key: "1l8w7g"
      }
    ]
  ]
};
__iconData112.node;
var Ship = createLucideIcon(__iconData112);

// node_modules/lucide-react/dist/esm/icons/shopping-bag.mjs
var __iconData113 = {
  name: "shopping-bag",
  size: 24,
  node: [
    ["path", { d: "M16 10a4 4 0 0 1-8 0", key: "1ltviw" }],
    ["path", { d: "M3.103 6.034h17.794", key: "awc11p" }],
    [
      "path",
      {
        d: "M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z",
        key: "o988cm"
      }
    ]
  ]
};
__iconData113.node;
var ShoppingBag = createLucideIcon(__iconData113);

// node_modules/lucide-react/dist/esm/icons/shopping-cart.mjs
var __iconData114 = {
  name: "shopping-cart",
  size: 24,
  node: [
    [
      "path",
      {
        d: "m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18",
        key: "uebgi3"
      }
    ],
    [
      "path",
      {
        d: "M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25",
        key: "1j7c9p"
      }
    ],
    ["circle", { cx: "18", cy: "20", r: "2", key: "t9985n" }],
    ["circle", { cx: "8", cy: "20", r: "2", key: "ckkr5m" }]
  ]
};
__iconData114.node;
var ShoppingCart = createLucideIcon(__iconData114);

// node_modules/lucide-react/dist/esm/icons/sliders-horizontal.mjs
var __iconData115 = {
  name: "sliders-horizontal",
  size: 24,
  node: [
    ["path", { d: "M10 5H3", key: "1qgfaw" }],
    ["path", { d: "M12 19H3", key: "yhmn1j" }],
    ["path", { d: "M14 3v4", key: "1sua03" }],
    ["path", { d: "M16 17v4", key: "1q0r14" }],
    ["path", { d: "M21 12h-9", key: "1o4lsq" }],
    ["path", { d: "M21 19h-5", key: "1rlt1p" }],
    ["path", { d: "M21 5h-7", key: "1oszz2" }],
    ["path", { d: "M8 10v4", key: "tgpxqk" }],
    ["path", { d: "M8 12H3", key: "a7s4jb" }]
  ]
};
__iconData115.node;
var SlidersHorizontal = createLucideIcon(__iconData115);

// node_modules/lucide-react/dist/esm/icons/smartphone.mjs
var __iconData116 = {
  name: "smartphone",
  size: 24,
  node: [
    ["rect", { width: "14", height: "20", x: "5", y: "2", rx: "2", ry: "2", key: "1yt0o3" }],
    ["path", { d: "M12 18h.01", key: "mhygvu" }]
  ]
};
__iconData116.node;
var Smartphone = createLucideIcon(__iconData116);

// node_modules/lucide-react/dist/esm/icons/sparkles.mjs
var __iconData117 = {
  name: "sparkles",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",
        key: "1s2grr"
      }
    ],
    ["path", { d: "M20 2v4", key: "1rf3ol" }],
    ["path", { d: "M22 4h-4", key: "gwowj6" }],
    ["circle", { cx: "4", cy: "20", r: "2", key: "6kqj1y" }]
  ],
  aliases: ["stars"]
};
__iconData117.node;
var Sparkles = createLucideIcon(__iconData117);

// node_modules/lucide-react/dist/esm/icons/square-pen.mjs
var __iconData118 = {
  name: "square-pen",
  size: 24,
  node: [
    ["path", { d: "M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7", key: "1m0v6g" }],
    [
      "path",
      {
        d: "M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z",
        key: "ohrbg2"
      }
    ]
  ],
  aliases: ["pen-box", "edit", "pen-square"]
};
__iconData118.node;
var SquarePen = createLucideIcon(__iconData118);

// node_modules/lucide-react/dist/esm/icons/star.mjs
var __iconData119 = {
  name: "star",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
        key: "r04s7s"
      }
    ]
  ]
};
__iconData119.node;
var Star = createLucideIcon(__iconData119);

// node_modules/lucide-react/dist/esm/icons/stethoscope.mjs
var __iconData120 = {
  name: "stethoscope",
  size: 24,
  node: [
    ["path", { d: "M11 2v2", key: "1539x4" }],
    ["path", { d: "M5 2v2", key: "1yf1q8" }],
    ["path", { d: "M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1", key: "rb5t3r" }],
    ["path", { d: "M8 15a6 6 0 0 0 12 0v-3", key: "x18d4x" }],
    ["circle", { cx: "20", cy: "10", r: "2", key: "ts1r5v" }]
  ]
};
__iconData120.node;
var Stethoscope = createLucideIcon(__iconData120);

// node_modules/lucide-react/dist/esm/icons/sun.mjs
var __iconData121 = {
  name: "sun",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "4", key: "4exip2" }],
    ["path", { d: "M12 2v2", key: "tus03m" }],
    ["path", { d: "M12 20v2", key: "1lh1kg" }],
    ["path", { d: "m4.93 4.93 1.41 1.41", key: "149t6j" }],
    ["path", { d: "m17.66 17.66 1.41 1.41", key: "ptbguv" }],
    ["path", { d: "M2 12h2", key: "1t8f8n" }],
    ["path", { d: "M20 12h2", key: "1q8mjw" }],
    ["path", { d: "m6.34 17.66-1.41 1.41", key: "1m8zz5" }],
    ["path", { d: "m19.07 4.93-1.41 1.41", key: "1shlcs" }]
  ]
};
__iconData121.node;
var Sun = createLucideIcon(__iconData121);

// node_modules/lucide-react/dist/esm/icons/tablet.mjs
var __iconData122 = {
  name: "tablet",
  size: 24,
  node: [
    ["rect", { width: "16", height: "20", x: "4", y: "2", rx: "2", ry: "2", key: "76otgf" }],
    ["line", { x1: "12", x2: "12.01", y1: "18", y2: "18", key: "1dp563" }]
  ]
};
__iconData122.node;
var Tablet = createLucideIcon(__iconData122);

// node_modules/lucide-react/dist/esm/icons/tag.mjs
var __iconData123 = {
  name: "tag",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",
        key: "vktsd0"
      }
    ],
    ["circle", { cx: "7.5", cy: "7.5", r: ".5", fill: "currentColor", key: "kqv944" }]
  ]
};
__iconData123.node;
var Tag = createLucideIcon(__iconData123);

// node_modules/lucide-react/dist/esm/icons/target.mjs
var __iconData124 = {
  name: "target",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["circle", { cx: "12", cy: "12", r: "6", key: "1vlfrh" }],
    ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }]
  ]
};
__iconData124.node;
var Target = createLucideIcon(__iconData124);

// node_modules/lucide-react/dist/esm/icons/terminal.mjs
var __iconData125 = {
  name: "terminal",
  size: 24,
  node: [
    ["path", { d: "M12 19h8", key: "baeox8" }],
    ["path", { d: "m4 17 6-6-6-6", key: "1yngyt" }]
  ]
};
__iconData125.node;
var Terminal = createLucideIcon(__iconData125);

// node_modules/lucide-react/dist/esm/icons/thumbs-down.mjs
var __iconData126 = {
  name: "thumbs-down",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z",
        key: "m61m77"
      }
    ],
    ["path", { d: "M17 14V2", key: "8ymqnk" }]
  ]
};
__iconData126.node;
var ThumbsDown = createLucideIcon(__iconData126);

// node_modules/lucide-react/dist/esm/icons/thumbs-up.mjs
var __iconData127 = {
  name: "thumbs-up",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z",
        key: "emmmcr"
      }
    ],
    ["path", { d: "M7 10v12", key: "1qc93n" }]
  ]
};
__iconData127.node;
var ThumbsUp = createLucideIcon(__iconData127);

// node_modules/lucide-react/dist/esm/icons/timer.mjs
var __iconData128 = {
  name: "timer",
  size: 24,
  node: [
    ["line", { x1: "10", x2: "14", y1: "2", y2: "2", key: "14vaq8" }],
    ["line", { x1: "12", x2: "15", y1: "14", y2: "11", key: "17fdiu" }],
    ["circle", { cx: "12", cy: "14", r: "8", key: "1e1u0o" }]
  ]
};
__iconData128.node;
var Timer = createLucideIcon(__iconData128);

// node_modules/lucide-react/dist/esm/icons/trash.mjs
var __iconData129 = {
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
__iconData129.node;
var Trash = createLucideIcon(__iconData129);

// node_modules/lucide-react/dist/esm/icons/trending-up.mjs
var __iconData130 = {
  name: "trending-up",
  size: 24,
  node: [
    ["path", { d: "M16 7h6v6", key: "box55l" }],
    ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
  ]
};
__iconData130.node;
var TrendingUp = createLucideIcon(__iconData130);

// node_modules/lucide-react/dist/esm/icons/triangle-exclamation-point.mjs
var __iconData131 = {
  name: "triangle-exclamation-point",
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
  aliases: ["alert-triangle", "triangle-alert"]
};
__iconData131.node;
var TriangleExclamationPoint = createLucideIcon(__iconData131);

// node_modules/lucide-react/dist/esm/icons/trophy.mjs
var __iconData132 = {
  name: "trophy",
  size: 24,
  node: [
    ["path", { d: "M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2", key: "pwuv1l" }],
    ["path", { d: "M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2", key: "1y54w1" }],
    ["path", { d: "M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3", key: "e30mpu" }],
    ["path", { d: "M4 22h16", key: "57wxv0" }],
    ["path", { d: "M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z", key: "1mhfuq" }],
    ["path", { d: "M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3", key: "i0yafy" }]
  ]
};
__iconData132.node;
var Trophy = createLucideIcon(__iconData132);

// node_modules/lucide-react/dist/esm/icons/truck.mjs
var __iconData133 = {
  name: "truck",
  size: 24,
  node: [
    ["path", { d: "M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2", key: "wrbu53" }],
    ["path", { d: "M15 18H9", key: "1lyqi6" }],
    [
      "path",
      {
        d: "M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14",
        key: "lysw3i"
      }
    ],
    ["circle", { cx: "17", cy: "18", r: "2", key: "332jqn" }],
    ["circle", { cx: "7", cy: "18", r: "2", key: "19iecd" }]
  ]
};
__iconData133.node;
var Truck = createLucideIcon(__iconData133);

// node_modules/lucide-react/dist/esm/icons/unlink.mjs
var __iconData134 = {
  name: "unlink",
  size: 24,
  node: [
    [
      "path",
      {
        d: "m18.84 12.25 1.72-1.71h-.02a5.004 5.004 0 0 0-.12-7.07 5.006 5.006 0 0 0-6.95 0l-1.72 1.71",
        key: "yqzxt4"
      }
    ],
    [
      "path",
      {
        d: "m5.17 11.75-1.71 1.71a5.004 5.004 0 0 0 .12 7.07 5.006 5.006 0 0 0 6.95 0l1.71-1.71",
        key: "4qinb0"
      }
    ],
    ["line", { x1: "8", x2: "8", y1: "2", y2: "5", key: "1041cp" }],
    ["line", { x1: "2", x2: "5", y1: "8", y2: "8", key: "14m1p5" }],
    ["line", { x1: "16", x2: "16", y1: "19", y2: "22", key: "rzdirn" }],
    ["line", { x1: "19", x2: "22", y1: "16", y2: "16", key: "ox905f" }]
  ]
};
__iconData134.node;
var Unlink = createLucideIcon(__iconData134);

// node_modules/lucide-react/dist/esm/icons/upload.mjs
var __iconData135 = {
  name: "upload",
  size: 24,
  node: [
    ["path", { d: "M12 3v12", key: "1x0j5s" }],
    ["path", { d: "m17 8-5-5-5 5", key: "7q97r8" }],
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }]
  ]
};
__iconData135.node;
var Upload = createLucideIcon(__iconData135);

// node_modules/lucide-react/dist/esm/icons/user.mjs
var __iconData136 = {
  name: "user",
  size: 24,
  node: [
    ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
    ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
  ]
};
__iconData136.node;
var User = createLucideIcon(__iconData136);

// node_modules/lucide-react/dist/esm/icons/users.mjs
var __iconData137 = {
  name: "users",
  size: 24,
  node: [
    ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
    ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
    ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
    ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
  ]
};
__iconData137.node;
var Users = createLucideIcon(__iconData137);

// node_modules/lucide-react/dist/esm/icons/video.mjs
var __iconData138 = {
  name: "video",
  size: 24,
  node: [
    [
      "path",
      {
        d: "m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5",
        key: "ftymec"
      }
    ],
    ["rect", { x: "2", y: "6", width: "14", height: "12", rx: "2", key: "158x01" }]
  ]
};
__iconData138.node;
var Video = createLucideIcon(__iconData138);

// node_modules/lucide-react/dist/esm/icons/wifi.mjs
var __iconData139 = {
  name: "wifi",
  size: 24,
  node: [
    ["path", { d: "M12 20h.01", key: "zekei9" }],
    ["path", { d: "M2 8.82a15 15 0 0 1 20 0", key: "dnpr2z" }],
    ["path", { d: "M5 12.859a10 10 0 0 1 14 0", key: "1x1e6c" }],
    ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0", key: "1bycff" }]
  ]
};
__iconData139.node;
var Wifi = createLucideIcon(__iconData139);

// node_modules/lucide-react/dist/esm/icons/wrench.mjs
var __iconData140 = {
  name: "wrench",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z",
        key: "1ngwbx"
      }
    ]
  ]
};
__iconData140.node;
var Wrench = createLucideIcon(__iconData140);

// node_modules/lucide-react/dist/esm/icons/x.mjs
var __iconData141 = {
  name: "x",
  size: 24,
  node: [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
  ]
};
__iconData141.node;
var X = createLucideIcon(__iconData141);

// node_modules/lucide-react/dist/esm/icons/zap.mjs
var __iconData142 = {
  name: "zap",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z",
        key: "1v7up4"
      }
    ]
  ]
};
__iconData142.node;
var Zap = createLucideIcon(__iconData142);

// src/utils.ts
var import_clsx = require("clsx");
var import_tailwind_merge = require("tailwind-merge");
function cn(...inputs) {
  return (0, import_tailwind_merge.twMerge)((0, import_clsx.clsx)(inputs));
}
var lightHexColors = /* @__PURE__ */ new Set(["#ffffff", "#f8fafc", "#e2e8f0"]);
function isLightColor(color) {
  return lightHexColors.has(color.toLowerCase());
}
var safeLinkProtocols = /^(https?:|mailto:|tel:|sms:)/i;
var safeMediaProtocols = /^(https?:|data:image\/)/i;
var dangerousProtocols = /^(javascript|data|vbscript|file):/i;
var schemePattern = /^[a-z][a-z0-9+.-]*:/i;
function normalizeLinkHref(value) {
  const href = (value || "").trim();
  if (!href) return "";
  if (safeLinkProtocols.test(href)) return href;
  if (dangerousProtocols.test(href)) return "";
  if (/^(\/\/|\/|#|\?)/.test(href)) return href;
  return `https://${href}`;
}
function sanitizeMediaUrl(value) {
  const url = (value || "").trim();
  if (!url) return "";
  if (safeMediaProtocols.test(url)) return url;
  if (dangerousProtocols.test(url)) return "";
  if (schemePattern.test(url)) return "";
  return url;
}
function sanitizeCssUrl(value) {
  const url = (value || "").trim();
  if (!url) return "";
  if (safeMediaProtocols.test(url)) return url.replace(/["'\\[\r\n]/g, "");
  if (dangerousProtocols.test(url)) return "";
  if (schemePattern.test(url)) return "";
  return url.replace(/["'\\[\r\n]/g, "");
}
var safeColorPattern = /^(#[0-9a-f]{3,8}|rgba?\([\d\s.,%/]+\)|hsla?\([\d\s.,%/]+\)|[a-z]{3,20})$/i;
function isSafeColor(value) {
  return safeColorPattern.test((value || "").trim());
}
function safeColorOr(value, fallback) {
  const color = (value || "").trim();
  return isSafeColor(color) ? color : fallback;
}

// node_modules/@radix-ui/react-primitive/dist/index.mjs
var React3 = __toESM(require("react"), 1);
var ReactDOM = __toESM(require("react-dom"), 1);

// node_modules/@radix-ui/react-slot/dist/index.mjs
var React2 = __toESM(require("react"), 1);

// node_modules/@radix-ui/react-compose-refs/dist/index.mjs
var React = __toESM(require("react"), 1);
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
  return React.useCallback(composeRefs(...refs), refs);
}
__name(useComposedRefs, "useComposedRefs");

// node_modules/@radix-ui/react-slot/dist/index.mjs
var __defProp3 = Object.defineProperty;
var __name2 = (target, value) => __defProp3(target, "name", { value, configurable: true });
// @__NO_SIDE_EFFECTS__
function createSlot(ownerName) {
  const Slot2 = React2.forwardRef((props, forwardedRef) => {
    let { children, ...slotProps } = props;
    let slottableElement = null;
    let hasSlottable = false;
    const newChildren = [];
    children = useUnwrappedLazy(children);
    React2.Children.forEach(children, (maybeSlottable) => {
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
      slottableElement = React2.cloneElement(slottableElement, void 0, newChildren);
    } else if (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !hasSlottable && React2.Children.count(children) === 1 && React2.isValidElement(children)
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
    if (slottableElement.type !== React2.Fragment) {
      mergedProps.ref = forwardedRef ? composedRef : slottableElementRef;
    }
    return React2.cloneElement(slottableElement, mergedProps);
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
    if (!React2.isValidElement(child)) return null;
    return React2.cloneElement(child, void 0, slottable.props.children(child.props.children));
  }
  return React2.isValidElement(child) ? child : null;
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
  return React2.isValidElement(child) && typeof child.type === "function" && "__radixId" in child.type && child.type.__radixId === SLOTTABLE_IDENTIFIER;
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
var use = React2[" use ".trim().toString()];

// node_modules/@radix-ui/react-primitive/dist/index.mjs
var import_jsx_runtime = require("react/jsx-runtime");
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
  const Node2 = React3.forwardRef((props, forwardedRef) => {
    const { asChild, ...primitiveProps } = props;
    const Comp = asChild ? Slot : node;
    if (typeof window !== "undefined") {
      window[/* @__PURE__ */ Symbol.for("radix-ui")] = true;
    }
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Comp, { ...primitiveProps, ref: forwardedRef });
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
var React13 = __toESM(require("react"), 1);

// node_modules/@radix-ui/react-context/dist/index.mjs
var React4 = __toESM(require("react"), 1);
var import_jsx_runtime2 = require("react/jsx-runtime");
var __defProp5 = Object.defineProperty;
var __name4 = (target, value) => __defProp5(target, "name", { value, configurable: true });
// @__NO_SIDE_EFFECTS__
function createContext22(rootComponentName, defaultContext) {
  const Context = React4.createContext(defaultContext);
  Context.displayName = rootComponentName + "Context";
  const Provider = /* @__PURE__ */ __name4((props) => {
    const { children, ...context } = props;
    const value = React4.useMemo(() => context, Object.values(context));
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Context.Provider, { value, children });
  }, "Provider");
  Provider.displayName = rootComponentName + "Provider";
  function useContext22(consumerName, options = {}) {
    const { optional = false } = options;
    const context = React4.useContext(Context);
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
    const BaseContext = React4.createContext(defaultContext);
    BaseContext.displayName = rootComponentName + "Context";
    const index = defaultContexts.length;
    defaultContexts = [...defaultContexts, defaultContext];
    const Provider = /* @__PURE__ */ __name4((props) => {
      const { scope, children, ...context } = props;
      const Context = scope?.[scopeName]?.[index] || BaseContext;
      const value = React4.useMemo(() => context, Object.values(context));
      return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Context.Provider, { value, children });
    }, "Provider");
    Provider.displayName = rootComponentName + "Provider";
    function useContext22(consumerName, scope, options = {}) {
      const { optional = false } = options;
      const Context = scope?.[scopeName]?.[index] || BaseContext;
      const context = React4.useContext(Context);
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
      return React4.createContext(defaultContext);
    });
    return /* @__PURE__ */ __name4(function useScope(scope) {
      const contexts = scope?.[scopeName] || scopeContexts;
      return React4.useMemo(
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
      return React4.useMemo(() => ({ [`__scope${baseScope.scopeName}`]: nextScopes }), [nextScopes]);
    }, "useComposedScopes");
  }, "createScope");
  createScope.scopeName = baseScope.scopeName;
  return createScope;
}
__name4(composeContextScopes, "composeContextScopes");

// node_modules/@radix-ui/react-collection/dist/index.mjs
var React6 = __toESM(require("react"), 1);
var import_jsx_runtime3 = require("react/jsx-runtime");
var React22 = __toESM(require("react"), 1);

// node_modules/@radix-ui/react-use-layout-effect/dist/index.mjs
var React5 = __toESM(require("react"), 1);
var useLayoutEffect2 = globalThis?.document ? React5.useLayoutEffect : () => {
};

// node_modules/@radix-ui/react-collection/dist/index.mjs
var import_jsx_runtime4 = require("react/jsx-runtime");
var __defProp6 = Object.defineProperty;
var __name5 = (target, value) => __defProp6(target, "name", { value, configurable: true });
// @__NO_SIDE_EFFECTS__
function createCollection(name) {
  const PROVIDER_NAME = name + "CollectionProvider";
  const [createCollectionContext, createCollectionScope4] = createContextScope(PROVIDER_NAME);
  const [CollectionProviderImpl, useCollectionContext] = createCollectionContext(
    PROVIDER_NAME,
    { collectionRef: { current: null }, itemMap: /* @__PURE__ */ new Map() }
  );
  const CollectionProvider = /* @__PURE__ */ __name5((props) => {
    const { scope, children } = props;
    const ref = React6.useRef(null);
    const itemMap = React6.useRef(/* @__PURE__ */ new Map()).current;
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(CollectionProviderImpl, { scope, itemMap, collectionRef: ref, children });
  }, "CollectionProvider");
  CollectionProvider.displayName = PROVIDER_NAME;
  const COLLECTION_SLOT_NAME = name + "CollectionSlot";
  const CollectionSlotImpl = createSlot(COLLECTION_SLOT_NAME);
  const CollectionSlot = React6.forwardRef(
    (props, forwardedRef) => {
      const { scope, children } = props;
      const context = useCollectionContext(COLLECTION_SLOT_NAME, scope);
      const composedRefs = useComposedRefs(forwardedRef, context.collectionRef);
      return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(CollectionSlotImpl, { ref: composedRefs, children });
    }
  );
  CollectionSlot.displayName = COLLECTION_SLOT_NAME;
  const ITEM_SLOT_NAME = name + "CollectionItemSlot";
  const ITEM_DATA_ATTR = "data-radix-collection-item";
  const CollectionItemSlotImpl = createSlot(ITEM_SLOT_NAME);
  const CollectionItemSlot = React6.forwardRef(
    (props, forwardedRef) => {
      const { scope, children, ...itemData } = props;
      const ref = React6.useRef(null);
      const composedRefs = useComposedRefs(forwardedRef, ref);
      const context = useCollectionContext(ITEM_SLOT_NAME, scope);
      React6.useEffect(() => {
        context.itemMap.set(ref, { ref, ...itemData });
        return () => void context.itemMap.delete(ref);
      });
      return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(CollectionItemSlotImpl, { ...{ [ITEM_DATA_ATTR]: "" }, ref: composedRefs, children });
    }
  );
  CollectionItemSlot.displayName = ITEM_SLOT_NAME;
  function useCollection3(scope) {
    const context = useCollectionContext(name + "CollectionConsumer", scope);
    const getItems = React6.useCallback(() => {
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
  __name5(useCollection3, "useCollection");
  return [
    { Provider: CollectionProvider, Slot: CollectionSlot, ItemSlot: CollectionItemSlot },
    useCollection3,
    createCollectionScope4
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
  const [createCollectionContext, createCollectionScope4] = createContextScope(PROVIDER_NAME);
  const [CollectionStableContextProvider, useStableCollectionContext] = createCollectionContext(PROVIDER_NAME);
  CollectionStableContextProvider.displayName = name + "CollectionStableContextProvider";
  const [CollectionStatefulContextProvider, useStatefulCollectionContext] = createCollectionContext(PROVIDER_NAME);
  CollectionStatefulContextProvider.displayName = name + "CollectionStatefulContextProvider";
  const CollectionProvider = /* @__PURE__ */ __name5(({ state, ...props }) => {
    return state ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(CollectionProviderImpl, { ...props, state }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(CollectionInit, { ...props });
  }, "CollectionProvider");
  CollectionProvider.displayName = PROVIDER_NAME;
  const CollectionInit = /* @__PURE__ */ __name5((props) => {
    const state = useInitCollection();
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(CollectionProviderImpl, { ...props, state });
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
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
      CollectionStableContextProvider,
      {
        scope,
        collectionElementRef: composeRefs2,
        collectionElementRefObject: ref,
        getCollection,
        setCollection,
        registryRef,
        children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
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
      return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(CollectionSlotImpl, { ref: composedRefs, children });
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
      return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(CollectionItemSlotImpl, { ...{ [ITEM_DATA_ATTR]: "" }, ref: composedRefs, children });
    }
  );
  CollectionItemSlot.displayName = ITEM_SLOT_NAME;
  function useInitCollection() {
    return React22.useState(new OrderedDict());
  }
  __name5(useInitCollection, "useInitCollection");
  function useCollection3(scope) {
    const { collection } = useStatefulCollectionContext(name + "CollectionConsumer", scope);
    return collection;
  }
  __name5(useCollection3, "useCollection");
  function useGetCollection2(scope) {
    const { getCollection } = useStableCollectionContext(name + "CollectionConsumer", scope);
    return getCollection;
  }
  __name5(useGetCollection2, "useGetCollection");
  const functions = {
    createCollectionScope: createCollectionScope4,
    useCollection: useCollection3,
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
var React8 = __toESM(require("react"), 1);

// node_modules/@radix-ui/primitive/dist/internal/is-development.false.mjs
var IS_DEVELOPMENT = false;

// node_modules/@radix-ui/react-use-controllable-state/dist/index.mjs
var React23 = __toESM(require("react"), 1);

// node_modules/@radix-ui/react-use-effect-event/dist/index.mjs
var React7 = __toESM(require("react"), 1);
var __defProp8 = Object.defineProperty;
var __name7 = (target, value) => __defProp8(target, "name", { value, configurable: true });
var useReactEffectEvent = React7[" useEffectEvent ".trim().toString()];
var useReactInsertionEffect = React7[" useInsertionEffect ".trim().toString()];
function useEffectEvent(callback) {
  if (typeof useReactEffectEvent === "function") {
    return useReactEffectEvent(callback);
  }
  const ref = React7.useRef(() => {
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
  return React7.useMemo(() => ((...args) => ref.current?.(...args)), []);
}
__name7(useEffectEvent, "useEffectEvent");

// node_modules/@radix-ui/react-use-controllable-state/dist/index.mjs
var __defProp9 = Object.defineProperty;
var __name8 = (target, value) => __defProp9(target, "name", { value, configurable: true });
var useInsertionEffect = React8[" useInsertionEffect ".trim().toString()] || useLayoutEffect2;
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
    const isControlledRef = React8.useRef(prop !== void 0);
    React8.useEffect(() => {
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
  const setValue = React8.useCallback(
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
  const [value, setValue] = React8.useState(defaultProp);
  const prevValueRef = React8.useRef(value);
  const onChangeRef = React8.useRef(onChange);
  useInsertionEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);
  React8.useEffect(() => {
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
var React11 = __toESM(require("react"), 1);

// node_modules/@radix-ui/react-presence/dist/index.mjs
var React24 = __toESM(require("react"), 1);
var React9 = __toESM(require("react"), 1);
var __defProp10 = Object.defineProperty;
var __name9 = (target, value) => __defProp10(target, "name", { value, configurable: true });
function useStateMachine(initialState, machine) {
  return React9.useReducer((state, event) => {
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
var React10 = __toESM(require("react"), 1);
var __defProp11 = Object.defineProperty;
var __name10 = (target, value) => __defProp11(target, "name", { value, configurable: true });
var useReactId = React10[" useId ".trim().toString()] || (() => void 0);
var count = 0;
function useId(deterministicId) {
  const [id, setId] = React10.useState(useReactId());
  useLayoutEffect2(() => {
    if (!deterministicId) setId((reactId) => reactId ?? String(count++));
  }, [deterministicId]);
  return deterministicId || (id ? `radix-${id}` : "");
}
__name10(useId, "useId");

// node_modules/@radix-ui/react-collapsible/dist/index.mjs
var import_jsx_runtime5 = require("react/jsx-runtime");
var __defProp12 = Object.defineProperty;
var __name11 = (target, value) => __defProp12(target, "name", { value, configurable: true });
var COLLAPSIBLE_NAME = "Collapsible";
var [createCollapsibleContext, createCollapsibleScope] = createContextScope(COLLAPSIBLE_NAME);
var [CollapsibleProvider, useCollapsibleContext] = createCollapsibleContext(COLLAPSIBLE_NAME);
var Collapsible = /* @__PURE__ */ React11.forwardRef(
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
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
      CollapsibleProvider,
      {
        scope: __scopeCollapsible,
        disabled,
        contentId: useId(),
        open,
        onOpenToggle: React11.useCallback(() => setOpen((prevOpen) => !prevOpen), [setOpen]),
        children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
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
var CollapsibleTrigger = /* @__PURE__ */ React11.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ __name11(function CollapsibleTrigger2(props, forwardedRef) {
    const { __scopeCollapsible, ...triggerProps } = props;
    const context = useCollapsibleContext(TRIGGER_NAME, __scopeCollapsible);
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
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
var CollapsibleContent = /* @__PURE__ */ React11.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ __name11(function CollapsibleContent2(props, forwardedRef) {
    const { forceMount, ...contentProps } = props;
    const context = useCollapsibleContext(CONTENT_NAME, props.__scopeCollapsible);
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Presence, { present: forceMount || context.open, children: ({ present }) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(CollapsibleContentImpl, { ...contentProps, ref: forwardedRef, present }) });
  }, "CollapsibleContent")
);
var CollapsibleContentImpl = /* @__PURE__ */ React11.forwardRef(/* @__PURE__ */ __name11(function CollapsibleContentImpl2(props, forwardedRef) {
  const { __scopeCollapsible, present, children, ...contentProps } = props;
  const context = useCollapsibleContext(CONTENT_NAME, __scopeCollapsible);
  const [isPresent, setIsPresent] = React11.useState(present);
  const ref = React11.useRef(null);
  const composedRefs = useComposedRefs(forwardedRef, ref);
  const heightRef = React11.useRef(0);
  const height = heightRef.current;
  const widthRef = React11.useRef(0);
  const width = widthRef.current;
  const isOpen = context.open || isPresent;
  const isMountAnimationPreventedRef = React11.useRef(isOpen);
  const originalStylesRef = React11.useRef(void 0);
  React11.useEffect(() => {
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
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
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
var React12 = __toESM(require("react"), 1);
var import_jsx_runtime6 = require("react/jsx-runtime");
var __defProp13 = Object.defineProperty;
var __name12 = (target, value) => __defProp13(target, "name", { value, configurable: true });
var Direction = {
  LTR: "ltr",
  RTL: "rtl"
};
var DirectionContext = React12.createContext(void 0);
function useDirection(localDir) {
  const globalDir = React12.useContext(DirectionContext);
  return localDir || globalDir || Direction.LTR;
}
__name12(useDirection, "useDirection");

// node_modules/@radix-ui/react-accordion/dist/index.mjs
var import_jsx_runtime7 = require("react/jsx-runtime");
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
var Accordion = /* @__PURE__ */ React13.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ __name13(function Accordion2(props, forwardedRef) {
    const { type, ...accordionProps } = props;
    const singleProps = accordionProps;
    const multipleProps = accordionProps;
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Collection.Provider, { scope: props.__scopeAccordion, children: type === AccordionType.Multiple ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(AccordionImplMultiple, { ...multipleProps, ref: forwardedRef }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(AccordionImplSingle, { ...singleProps, ref: forwardedRef }) });
  }, "Accordion")
);
var [AccordionValueProvider, useAccordionValueContext] = createAccordionContext(ACCORDION_NAME);
var [AccordionCollapsibleProvider, useAccordionCollapsibleContext] = createAccordionContext(
  ACCORDION_NAME,
  { collapsible: false }
);
var AccordionImplSingle = /* @__PURE__ */ React13.forwardRef(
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
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
      AccordionValueProvider,
      {
        scope: props.__scopeAccordion,
        value: React13.useMemo(() => value ? [value] : [], [value]),
        onItemOpen: setValue,
        onItemClose: React13.useCallback(() => collapsible && setValue(""), [collapsible, setValue]),
        children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(AccordionCollapsibleProvider, { scope: props.__scopeAccordion, collapsible, children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(AccordionImpl, { ...accordionSingleProps, ref: forwardedRef }) })
      }
    );
  }, "AccordionImplSingle")
);
var AccordionImplMultiple = /* @__PURE__ */ React13.forwardRef(/* @__PURE__ */ __name13(function AccordionImplMultiple2(props, forwardedRef) {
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
  const handleItemOpen = React13.useCallback(
    (itemValue) => setValue((prevValue = []) => [...prevValue, itemValue]),
    [setValue]
  );
  const handleItemClose = React13.useCallback(
    (itemValue) => setValue((prevValue = []) => prevValue.filter((value2) => value2 !== itemValue)),
    [setValue]
  );
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
    AccordionValueProvider,
    {
      scope: props.__scopeAccordion,
      value,
      onItemOpen: handleItemOpen,
      onItemClose: handleItemClose,
      children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(AccordionCollapsibleProvider, { scope: props.__scopeAccordion, collapsible: true, children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(AccordionImpl, { ...accordionMultipleProps, ref: forwardedRef }) })
    }
  );
}, "AccordionImplMultiple"));
var [AccordionImplProvider, useAccordionContext] = createAccordionContext(ACCORDION_NAME);
var AccordionImpl = /* @__PURE__ */ React13.forwardRef(
  /* @__PURE__ */ __name13(function AccordionImpl2(props, forwardedRef) {
    const {
      __scopeAccordion,
      disabled,
      dir,
      orientation = Orientation.Vertical,
      ...accordionProps
    } = props;
    const accordionRef = React13.useRef(null);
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
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
      AccordionImplProvider,
      {
        scope: __scopeAccordion,
        disabled,
        direction: dir,
        orientation,
        children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Collection.Slot, { scope: __scopeAccordion, children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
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
var AccordionItem = /* @__PURE__ */ React13.forwardRef(
  /* @__PURE__ */ __name13(function AccordionItem2(props, forwardedRef) {
    const { __scopeAccordion, value, ...accordionItemProps } = props;
    const accordionContext = useAccordionContext(ITEM_NAME, __scopeAccordion);
    const valueContext = useAccordionValueContext(ITEM_NAME, __scopeAccordion);
    const collapsibleScope = useCollapsibleScope(__scopeAccordion);
    const triggerId = useId();
    const open = value && valueContext.value.includes(value) || false;
    const disabled = accordionContext.disabled || props.disabled;
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
      AccordionItemProvider,
      {
        scope: __scopeAccordion,
        open,
        disabled,
        triggerId,
        children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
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
var AccordionHeader = /* @__PURE__ */ React13.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ __name13(function AccordionHeader2(props, forwardedRef) {
    const { __scopeAccordion, ...headerProps } = props;
    const accordionContext = useAccordionContext(ACCORDION_NAME, __scopeAccordion);
    const itemContext = useAccordionItemContext(HEADER_NAME, __scopeAccordion);
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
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
var AccordionTrigger = /* @__PURE__ */ React13.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ __name13(function AccordionTrigger2(props, forwardedRef) {
    const { __scopeAccordion, ...triggerProps } = props;
    const accordionContext = useAccordionContext(ACCORDION_NAME, __scopeAccordion);
    const itemContext = useAccordionItemContext(TRIGGER_NAME2, __scopeAccordion);
    const collapsibleContext = useAccordionCollapsibleContext(TRIGGER_NAME2, __scopeAccordion);
    const collapsibleScope = useCollapsibleScope(__scopeAccordion);
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Collection.ItemSlot, { scope: __scopeAccordion, children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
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
var AccordionContent = /* @__PURE__ */ React13.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ __name13(function AccordionContent2(props, forwardedRef) {
    const { __scopeAccordion, ...contentProps } = props;
    const accordionContext = useAccordionContext(ACCORDION_NAME, __scopeAccordion);
    const itemContext = useAccordionItemContext(CONTENT_NAME2, __scopeAccordion);
    const collapsibleScope = useCollapsibleScope(__scopeAccordion);
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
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
var React14 = __toESM(require("react"), 1);
var __defProp15 = Object.defineProperty;
var __name14 = (target, value) => __defProp15(target, "name", { value, configurable: true });
var useReactInsertionEffect2 = React14[" useInsertionEffect ".trim().toString()];
function useCallbackRef(callback) {
  const callbackRef = React14.useRef(callback);
  if (typeof useReactInsertionEffect2 === "function") {
    useReactInsertionEffect2(() => {
      callbackRef.current = callback;
    });
  } else {
    useLayoutEffect2(() => {
      callbackRef.current = callback;
    });
  }
  return React14.useMemo(() => ((...args) => callbackRef.current?.(...args)), []);
}
__name14(useCallbackRef, "useCallbackRef");

// node_modules/@radix-ui/react-use-size/dist/index.mjs
var React15 = __toESM(require("react"), 1);
var __defProp16 = Object.defineProperty;
var __name15 = (target, value) => __defProp16(target, "name", { value, configurable: true });
function useSize(element) {
  const [size, setSize] = React15.useState(void 0);
  useLayoutEffect2(() => {
    if (element) {
      setSize({ width: element.offsetWidth, height: element.offsetHeight });
      let rAF = 0;
      const resizeObserver = new ResizeObserver((entries) => {
        if (!Array.isArray(entries)) {
          return;
        }
        if (!entries.length) {
          return;
        }
        const entry = entries[0];
        window.cancelAnimationFrame(rAF);
        rAF = window.requestAnimationFrame(() => {
          let width;
          let height;
          if ("borderBoxSize" in entry) {
            const borderSizeEntry = entry["borderBoxSize"];
            const borderSize = Array.isArray(borderSizeEntry) ? borderSizeEntry[0] : borderSizeEntry;
            width = borderSize["inlineSize"];
            height = borderSize["blockSize"];
          } else {
            width = element.offsetWidth;
            height = element.offsetHeight;
          }
          setSize({ width, height });
        });
      });
      resizeObserver.observe(element, { box: "border-box" });
      return () => {
        window.cancelAnimationFrame(rAF);
        resizeObserver.unobserve(element);
      };
    } else {
      setSize(void 0);
    }
  }, [element]);
  return size;
}
__name15(useSize, "useSize");

// node_modules/@radix-ui/react-roving-focus/dist/index.mjs
var React17 = __toESM(require("react"), 1);

// node_modules/@radix-ui/react-use-is-hydrated/dist/index.mjs
var React25 = __toESM(require("react"), 1);
var React16 = __toESM(require("react"), 1);
var __defProp17 = Object.defineProperty;
var __name16 = (target, value) => __defProp17(target, "name", { value, configurable: true });
var _isHydrated = false;
function useIsHydrated() {
  const [isHydrated, setIsHydrated] = React16.useState(_isHydrated);
  React16.useEffect(() => {
    if (!_isHydrated) {
      _isHydrated = true;
      setIsHydrated(true);
    }
  }, []);
  return isHydrated;
}
__name16(useIsHydrated, "useIsHydrated");
var useReactSyncExternalStore = React25[" useSyncExternalStore ".trim().toString()];
function subscribe() {
  return () => {
  };
}
__name16(subscribe, "subscribe");
function useIsHydratedModern() {
  return useReactSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );
}
__name16(useIsHydratedModern, "useIsHydratedModern");
var useIsHydrated2 = typeof useReactSyncExternalStore === "function" ? useIsHydratedModern : useIsHydrated;

// node_modules/@radix-ui/react-roving-focus/dist/index.mjs
var import_jsx_runtime8 = require("react/jsx-runtime");
var __defProp18 = Object.defineProperty;
var __name17 = (target, value) => __defProp18(target, "name", { value, configurable: true });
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
var RovingFocusGroup = /* @__PURE__ */ React17.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ __name17(function RovingFocusGroup2(props, forwardedRef) {
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Collection2.Provider, { scope: props.__scopeRovingFocusGroup, children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Collection2.Slot, { scope: props.__scopeRovingFocusGroup, children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(RovingFocusGroupImpl, { ...props, ref: forwardedRef }) }) });
  }, "RovingFocusGroup")
);
var RovingFocusGroupImpl = /* @__PURE__ */ React17.forwardRef(/* @__PURE__ */ __name17(function RovingFocusGroupImpl2(props, forwardedRef) {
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
  const ref = React17.useRef(null);
  const composedRefs = useComposedRefs(forwardedRef, ref);
  const direction = useDirection(dir);
  const [currentTabStopId, setCurrentTabStopId] = useControllableState({
    prop: currentTabStopIdProp,
    defaultProp: defaultCurrentTabStopId ?? null,
    onChange: onCurrentTabStopIdChange,
    caller: GROUP_NAME
  });
  const [isTabbingBackOut, setIsTabbingBackOut] = React17.useState(false);
  const handleEntryFocus = useCallbackRef(onEntryFocus);
  const getItems = useCollection(__scopeRovingFocusGroup);
  const isClickFocusRef = React17.useRef(false);
  const [focusableItemsCount, setFocusableItemsCount] = React17.useState(0);
  React17.useEffect(() => {
    const node = ref.current;
    if (node) {
      node.addEventListener(ENTRY_FOCUS, handleEntryFocus);
      return () => node.removeEventListener(ENTRY_FOCUS, handleEntryFocus);
    }
  }, [handleEntryFocus]);
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
    RovingFocusProvider,
    {
      scope: __scopeRovingFocusGroup,
      orientation,
      dir: direction,
      loop,
      currentTabStopId,
      onItemFocus: React17.useCallback(
        (tabStopId) => setCurrentTabStopId(tabStopId),
        [setCurrentTabStopId]
      ),
      onItemShiftTab: React17.useCallback(() => setIsTabbingBackOut(true), []),
      onFocusableItemAdd: React17.useCallback(
        () => setFocusableItemsCount((prevCount) => prevCount + 1),
        []
      ),
      onFocusableItemRemove: React17.useCallback(
        () => setFocusableItemsCount((prevCount) => prevCount - 1),
        []
      ),
      children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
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
var RovingFocusGroupItem = /* @__PURE__ */ React17.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ __name17(function RovingFocusGroupItem2(props, forwardedRef) {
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
    React17.useEffect(() => {
      if (isHydrated || !focusable) {
        return;
      }
      onFocusableItemAdd();
      return () => onFocusableItemRemove();
    }, [isHydrated, focusable, onFocusableItemAdd, onFocusableItemRemove]);
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
      Collection2.ItemSlot,
      {
        scope: __scopeRovingFocusGroup,
        id,
        focusable,
        active,
        children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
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
__name17(getDirectionAwareKey, "getDirectionAwareKey");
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
__name17(getFocusIntent, "getFocusIntent");
function focusFirst(candidates, preventScroll = false) {
  const PREVIOUSLY_FOCUSED_ELEMENT = document.activeElement;
  for (const candidate of candidates) {
    if (candidate === PREVIOUSLY_FOCUSED_ELEMENT) return;
    candidate.focus({ preventScroll });
    if (document.activeElement !== PREVIOUSLY_FOCUSED_ELEMENT) return;
  }
}
__name17(focusFirst, "focusFirst");
function wrapArray(array, startIndex) {
  return array.map((_, index) => array[(startIndex + index) % array.length]);
}
__name17(wrapArray, "wrapArray");

// node_modules/@radix-ui/number/dist/index.mjs
var __defProp19 = Object.defineProperty;
var __name18 = (target, value) => __defProp19(target, "name", { value, configurable: true });
function clamp(value, [min, max]) {
  return Math.min(max, Math.max(min, value));
}
__name18(clamp, "clamp");

// node_modules/@radix-ui/react-slider/dist/index.mjs
var dist_exports3 = {};
__export(dist_exports3, {
  Range: () => SliderRange,
  Root: () => Slider,
  Slider: () => Slider,
  SliderRange: () => SliderRange,
  SliderThumb: () => SliderThumb,
  SliderTrack: () => SliderTrack,
  Thumb: () => SliderThumb,
  Track: () => SliderTrack,
  createSliderScope: () => createSliderScope,
  unstable_BubbleInput: () => SliderBubbleInput,
  unstable_SliderBubbleInput: () => SliderBubbleInput,
  unstable_SliderThumbProvider: () => SliderThumbProvider,
  unstable_SliderThumbTrigger: () => SliderThumbTrigger,
  unstable_ThumbProvider: () => SliderThumbProvider,
  unstable_ThumbTrigger: () => SliderThumbTrigger
});
var React18 = __toESM(require("react"), 1);
var import_jsx_runtime9 = require("react/jsx-runtime");
var __defProp20 = Object.defineProperty;
var __name19 = (target, value) => __defProp20(target, "name", { value, configurable: true });
var Orientation3 = {
  Vertical: "vertical",
  Horizontal: "horizontal"
};
var Direction4 = {
  LTR: "ltr",
  RTL: "rtl"
};
var PAGE_KEYS = ["PageUp", "PageDown"];
var ARROW_KEYS = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"];
var BACK_KEYS = {
  "from-left": ["Home", "PageDown", "ArrowDown", "ArrowLeft"],
  "from-right": ["Home", "PageDown", "ArrowDown", "ArrowRight"],
  "from-bottom": ["Home", "PageDown", "ArrowDown", "ArrowLeft"],
  "from-top": ["Home", "PageDown", "ArrowUp", "ArrowLeft"]
};
var SLIDER_NAME = "Slider";
var [Collection3, useCollection2, createCollectionScope3] = createCollection(SLIDER_NAME);
var [createSliderContext, createSliderScope] = createContextScope(SLIDER_NAME, [
  createCollectionScope3
]);
var [SliderProvider, useSliderContext] = createSliderContext(SLIDER_NAME);
var Slider = /* @__PURE__ */ React18.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ __name19(function Slider2(props, forwardedRef) {
    const {
      name,
      min = 0,
      max = 100,
      step = 1,
      orientation = Orientation3.Horizontal,
      disabled = false,
      minStepsBetweenThumbs = 0,
      preserveThumbOrder = false,
      defaultValue = [min],
      value,
      onValueChange = /* @__PURE__ */ __name19(() => {
      }, "onValueChange"),
      onValueCommit = /* @__PURE__ */ __name19(() => {
      }, "onValueCommit"),
      inverted = false,
      form,
      ...sliderProps
    } = props;
    const thumbRefs = React18.useRef(/* @__PURE__ */ new Set());
    const valueIndexToChangeRef = React18.useRef(0);
    const isKeyboardInteractionRef = React18.useRef(false);
    const [userRequestedValues, setUserRequestedValues] = React18.useState(null);
    const isHorizontal = orientation === Orientation3.Horizontal;
    const SliderOrientation = isHorizontal ? SliderHorizontal : SliderVertical;
    const [control, setControl] = React18.useState(null);
    const composedRefs = useComposedRefs(forwardedRef, setControl);
    const [values = [], setValues] = useControllableState({
      prop: value,
      defaultProp: defaultValue,
      onChange: /* @__PURE__ */ __name19((value2) => {
        const thumbs = [...thumbRefs.current];
        thumbs[valueIndexToChangeRef.current]?.focus({
          preventScroll: true,
          focusVisible: isKeyboardInteractionRef.current
        });
        isKeyboardInteractionRef.current = false;
        onValueChange(value2);
      }, "onChange")
    });
    const valuesBeforeSlideStartRef = React18.useRef(values);
    const initialValuesRef = React18.useRef(values);
    React18.useEffect(() => {
      const associatedForm = form ? control?.ownerDocument.getElementById(form) : control?.closest("form");
      if (associatedForm instanceof HTMLFormElement) {
        const reset = /* @__PURE__ */ __name19(() => setValues(initialValuesRef.current), "reset");
        associatedForm.addEventListener("reset", reset);
        return () => associatedForm.removeEventListener("reset", reset);
      }
    }, [control, form, setValues]);
    function handleSlideStart(value2) {
      const closestIndex = getClosestValueIndex(values, value2);
      updateValues(value2, closestIndex);
    }
    __name19(handleSlideStart, "handleSlideStart");
    function handleSlideMove(value2) {
      updateValues(value2, valueIndexToChangeRef.current);
    }
    __name19(handleSlideMove, "handleSlideMove");
    function handleSlideEnd() {
      const hasChanged = String(values) !== String(valuesBeforeSlideStartRef.current);
      if (hasChanged) onValueCommit(values);
    }
    __name19(handleSlideEnd, "handleSlideEnd");
    function updateValues(value2, atIndex, { commit } = { commit: false }) {
      const decimalCount = getDecimalCount(step);
      const snapToStep = roundValue(Math.round((value2 - min) / step) * step + min, decimalCount);
      const nextValue = clamp(snapToStep, [min, max]);
      const minStepsDistance = minStepsBetweenThumbs * step;
      function getNextValues(prevValues) {
        const constrainedValue = preserveThumbOrder ? clamp(nextValue, [
          prevValues[atIndex - 1] === void 0 ? min : prevValues[atIndex - 1] + minStepsDistance,
          prevValues[atIndex + 1] === void 0 ? max : prevValues[atIndex + 1] - minStepsDistance
        ]) : nextValue;
        const nextValues = getNextSortedValues(prevValues, constrainedValue, atIndex);
        if (!hasMinStepsBetweenValues(nextValues, minStepsDistance)) {
          return null;
        }
        return {
          nextValues,
          changedIndex: preserveThumbOrder ? atIndex : nextValues.indexOf(constrainedValue),
          hasChanged: String(nextValues) !== String(prevValues)
        };
      }
      __name19(getNextValues, "getNextValues");
      const requested = getNextValues(values);
      if (requested?.hasChanged) {
        setUserRequestedValues(requested.nextValues);
      }
      setValues((prevValues = []) => {
        const next = getNextValues(prevValues);
        if (!next) {
          return prevValues;
        }
        valueIndexToChangeRef.current = next.changedIndex;
        if (next.hasChanged && commit) {
          onValueCommit(next.nextValues);
        }
        return next.hasChanged ? next.nextValues : prevValues;
      });
    }
    __name19(updateValues, "updateValues");
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
      SliderProvider,
      {
        scope: props.__scopeSlider,
        name,
        disabled,
        min,
        max,
        valueIndexToChangeRef,
        thumbs: thumbRefs.current,
        values,
        orientation,
        form,
        userRequestedValues,
        children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Collection3.Provider, { scope: props.__scopeSlider, children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Collection3.Slot, { scope: props.__scopeSlider, children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
          SliderOrientation,
          {
            "aria-disabled": disabled,
            "data-disabled": disabled ? "" : void 0,
            ...sliderProps,
            ref: composedRefs,
            onPointerDown: composeEventHandlers(sliderProps.onPointerDown, () => {
              if (!disabled) {
                valuesBeforeSlideStartRef.current = values;
                isKeyboardInteractionRef.current = false;
              }
            }),
            min,
            max,
            inverted,
            onSlideStart: disabled ? void 0 : handleSlideStart,
            onSlideMove: disabled ? void 0 : handleSlideMove,
            onSlideEnd: disabled ? void 0 : handleSlideEnd,
            onHomeKeyDown: () => {
              if (!disabled) {
                isKeyboardInteractionRef.current = true;
                updateValues(min, 0, { commit: true });
              }
            },
            onEndKeyDown: () => {
              if (!disabled) {
                isKeyboardInteractionRef.current = true;
                updateValues(max, values.length - 1, { commit: true });
              }
            },
            onStepKeyDown: ({ event, direction: stepDirection }) => {
              if (!disabled) {
                isKeyboardInteractionRef.current = true;
                const isPageKey = PAGE_KEYS.includes(event.key);
                const isSkipKey = isPageKey || event.shiftKey && ARROW_KEYS.includes(event.key);
                const multiplier = isSkipKey ? 10 : 1;
                const atIndex = valueIndexToChangeRef.current;
                const value2 = values[atIndex];
                const nextValue = getNextStepValue(value2, {
                  min,
                  step,
                  direction: stepDirection,
                  multiplier
                });
                updateValues(nextValue, atIndex, { commit: true });
              }
            }
          }
        ) }) })
      }
    );
  }, "Slider")
);
var [SliderOrientationProvider, useSliderOrientationContext] = createSliderContext(SLIDER_NAME, {
  startEdge: "left",
  endEdge: "right",
  size: "width",
  direction: 1
});
var SliderHorizontal = /* @__PURE__ */ React18.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ __name19(function SliderHorizontal2(props, forwardedRef) {
    const {
      min,
      max,
      dir,
      inverted,
      onSlideStart,
      onSlideMove,
      onSlideEnd,
      onStepKeyDown,
      ...sliderProps
    } = props;
    const [slider, setSlider] = React18.useState(null);
    const composedRefs = useComposedRefs(forwardedRef, setSlider);
    const rectRef = React18.useRef(void 0);
    const direction = useDirection(dir);
    const isDirectionLTR = direction === Direction4.LTR;
    const isSlidingFromLeft = isDirectionLTR && !inverted || !isDirectionLTR && inverted;
    function getValueFromPointer(pointerPosition) {
      const rect = rectRef.current || slider.getBoundingClientRect();
      const input = [0, rect.width];
      const output = isSlidingFromLeft ? [min, max] : [max, min];
      const value = linearScale(input, output);
      rectRef.current = rect;
      return value(pointerPosition - rect.left);
    }
    __name19(getValueFromPointer, "getValueFromPointer");
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
      SliderOrientationProvider,
      {
        scope: props.__scopeSlider,
        startEdge: isSlidingFromLeft ? "left" : "right",
        endEdge: isSlidingFromLeft ? "right" : "left",
        direction: isSlidingFromLeft ? 1 : -1,
        size: "width",
        children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
          SliderImpl,
          {
            dir: direction,
            "data-orientation": "horizontal",
            ...sliderProps,
            ref: composedRefs,
            style: {
              ...sliderProps.style,
              "--radix-slider-thumb-transform": "translateX(-50%)"
            },
            onSlideStart: (event) => {
              const value = getValueFromPointer(event.clientX);
              onSlideStart?.(value);
            },
            onSlideMove: (event) => {
              const value = getValueFromPointer(event.clientX);
              onSlideMove?.(value);
            },
            onSlideEnd: () => {
              rectRef.current = void 0;
              onSlideEnd?.();
            },
            onStepKeyDown: (event) => {
              const slideDirection = isSlidingFromLeft ? "from-left" : "from-right";
              const isBackKey = BACK_KEYS[slideDirection].includes(event.key);
              onStepKeyDown?.({ event, direction: isBackKey ? -1 : 1 });
            }
          }
        )
      }
    );
  }, "SliderHorizontal")
);
var SliderVertical = /* @__PURE__ */ React18.forwardRef(
  /* @__PURE__ */ __name19(function SliderVertical2(props, forwardedRef) {
    const {
      min,
      max,
      inverted,
      onSlideStart,
      onSlideMove,
      onSlideEnd,
      onStepKeyDown,
      ...sliderProps
    } = props;
    const sliderRef = React18.useRef(null);
    const ref = useComposedRefs(forwardedRef, sliderRef);
    const rectRef = React18.useRef(void 0);
    const isSlidingFromBottom = !inverted;
    function getValueFromPointer(pointerPosition) {
      const rect = rectRef.current || sliderRef.current.getBoundingClientRect();
      const input = [0, rect.height];
      const output = isSlidingFromBottom ? [max, min] : [min, max];
      const value = linearScale(input, output);
      rectRef.current = rect;
      return value(pointerPosition - rect.top);
    }
    __name19(getValueFromPointer, "getValueFromPointer");
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
      SliderOrientationProvider,
      {
        scope: props.__scopeSlider,
        startEdge: isSlidingFromBottom ? "bottom" : "top",
        endEdge: isSlidingFromBottom ? "top" : "bottom",
        size: "height",
        direction: isSlidingFromBottom ? 1 : -1,
        children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
          SliderImpl,
          {
            "data-orientation": "vertical",
            ...sliderProps,
            ref,
            style: {
              ...sliderProps.style,
              "--radix-slider-thumb-transform": "translateY(50%)"
            },
            onSlideStart: (event) => {
              const value = getValueFromPointer(event.clientY);
              onSlideStart?.(value);
            },
            onSlideMove: (event) => {
              const value = getValueFromPointer(event.clientY);
              onSlideMove?.(value);
            },
            onSlideEnd: () => {
              rectRef.current = void 0;
              onSlideEnd?.();
            },
            onStepKeyDown: (event) => {
              const slideDirection = isSlidingFromBottom ? "from-bottom" : "from-top";
              const isBackKey = BACK_KEYS[slideDirection].includes(event.key);
              onStepKeyDown?.({ event, direction: isBackKey ? -1 : 1 });
            }
          }
        )
      }
    );
  }, "SliderVertical")
);
var SliderImpl = /* @__PURE__ */ React18.forwardRef(
  /* @__PURE__ */ __name19(function SliderImpl2(props, forwardedRef) {
    const {
      __scopeSlider,
      onSlideStart,
      onSlideMove,
      onSlideEnd,
      onHomeKeyDown,
      onEndKeyDown,
      onStepKeyDown,
      ...sliderProps
    } = props;
    const context = useSliderContext(SLIDER_NAME, __scopeSlider);
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
      Primitive.span,
      {
        ...sliderProps,
        ref: forwardedRef,
        onKeyDown: composeEventHandlers(props.onKeyDown, (event) => {
          if (event.key === "Home") {
            onHomeKeyDown(event);
            event.preventDefault();
          } else if (event.key === "End") {
            onEndKeyDown(event);
            event.preventDefault();
          } else if (PAGE_KEYS.concat(ARROW_KEYS).includes(event.key)) {
            onStepKeyDown(event);
            event.preventDefault();
          }
        }),
        onPointerDown: composeEventHandlers(props.onPointerDown, (event) => {
          const target = event.target;
          target.setPointerCapture(event.pointerId);
          event.preventDefault();
          if (context.thumbs.has(target)) {
            target.focus({ preventScroll: true, focusVisible: false });
          } else {
            onSlideStart(event);
          }
        }),
        onPointerMove: composeEventHandlers(props.onPointerMove, (event) => {
          const target = event.target;
          if (target.hasPointerCapture(event.pointerId)) onSlideMove(event);
        }),
        onPointerUp: composeEventHandlers(props.onPointerUp, (event) => {
          const target = event.target;
          if (target.hasPointerCapture(event.pointerId)) {
            target.releasePointerCapture(event.pointerId);
            onSlideEnd(event);
          }
        })
      }
    );
  }, "SliderImpl")
);
var TRACK_NAME = "SliderTrack";
var SliderTrack = /* @__PURE__ */ React18.forwardRef(
  /* @__PURE__ */ __name19(function SliderTrack2(props, forwardedRef) {
    const { __scopeSlider, ...trackProps } = props;
    const context = useSliderContext(TRACK_NAME, __scopeSlider);
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
      Primitive.span,
      {
        "data-disabled": context.disabled ? "" : void 0,
        "data-orientation": context.orientation,
        ...trackProps,
        ref: forwardedRef
      }
    );
  }, "SliderTrack")
);
var RANGE_NAME = "SliderRange";
var SliderRange = /* @__PURE__ */ React18.forwardRef(
  /* @__PURE__ */ __name19(function SliderRange2(props, forwardedRef) {
    const { __scopeSlider, ...rangeProps } = props;
    const context = useSliderContext(RANGE_NAME, __scopeSlider);
    const orientation = useSliderOrientationContext(RANGE_NAME, __scopeSlider);
    const ref = React18.useRef(null);
    const composedRefs = useComposedRefs(forwardedRef, ref);
    const valuesCount = context.values.length;
    const percentages = context.values.map(
      (value) => convertValueToPercentage(value, context.min, context.max)
    );
    const offsetStart = valuesCount > 1 ? Math.min(...percentages) : 0;
    const offsetEnd = 100 - Math.max(...percentages);
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
      Primitive.span,
      {
        "data-orientation": context.orientation,
        "data-disabled": context.disabled ? "" : void 0,
        ...rangeProps,
        ref: composedRefs,
        style: {
          ...props.style,
          [orientation.startEdge]: offsetStart + "%",
          [orientation.endEdge]: offsetEnd + "%"
        }
      }
    );
  }, "SliderRange")
);
var THUMB_NAME = "SliderThumb";
var [SliderThumbContextProvider, useSliderThumbContext] = createSliderContext(THUMB_NAME);
var THUMB_PROVIDER_NAME = "SliderThumbProvider";
function SliderThumbProvider(props) {
  const {
    __scopeSlider,
    name,
    children,
    // @ts-expect-error internal render prop
    internal_do_not_use_render
  } = props;
  const context = useSliderContext(THUMB_PROVIDER_NAME, __scopeSlider);
  const getItems = useCollection2(__scopeSlider);
  const [thumb, setThumb] = React18.useState(null);
  const index = React18.useMemo(
    () => thumb ? getItems().findIndex((item) => item.ref.current === thumb) : -1,
    [getItems, thumb]
  );
  const size = useSize(thumb);
  const isFormControl = thumb ? !!context.form || !!thumb.closest("form") : true;
  const value = context.values[index];
  const resolvedName = name ?? (context.name ? context.name + (context.values.length > 1 ? "[]" : "") : void 0);
  const percent = value === void 0 ? 0 : convertValueToPercentage(value, context.min, context.max);
  React18.useEffect(() => {
    if (thumb) {
      context.thumbs.add(thumb);
      return () => {
        context.thumbs.delete(thumb);
      };
    }
  }, [thumb, context.thumbs]);
  const thumbContext = {
    value,
    name: resolvedName,
    form: context.form,
    isFormControl,
    index,
    thumb,
    onThumbChange: setThumb,
    percent,
    size
  };
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(SliderThumbContextProvider, { scope: __scopeSlider, ...thumbContext, children: isFunction2(internal_do_not_use_render) ? internal_do_not_use_render(thumbContext) : children });
}
__name19(SliderThumbProvider, "SliderThumbProvider");
var THUMB_TRIGGER_NAME = "SliderThumbTrigger";
var SliderThumbTrigger = /* @__PURE__ */ React18.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ __name19(function SliderThumbTrigger2(props, forwardedRef) {
    const { __scopeSlider, ...thumbProps } = props;
    const context = useSliderContext(THUMB_TRIGGER_NAME, __scopeSlider);
    const orientation = useSliderOrientationContext(THUMB_TRIGGER_NAME, __scopeSlider);
    const { index, value, percent, size, onThumbChange } = useSliderThumbContext(
      THUMB_TRIGGER_NAME,
      __scopeSlider
    );
    const composedRefs = useComposedRefs(forwardedRef, onThumbChange);
    const label = getLabel(index, context.values.length);
    const orientationSize = size?.[orientation.size];
    const thumbInBoundsOffset = orientationSize ? getThumbInBoundsOffset(orientationSize, percent, orientation.direction) : 0;
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
      "span",
      {
        style: {
          transform: "var(--radix-slider-thumb-transform)",
          position: "absolute",
          [orientation.startEdge]: `calc(${percent}% + ${thumbInBoundsOffset}px)`
        },
        children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Collection3.ItemSlot, { scope: __scopeSlider, children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
          Primitive.span,
          {
            role: "slider",
            "aria-label": props["aria-label"] || label,
            "aria-valuemin": context.min,
            "aria-valuenow": value,
            "aria-valuemax": context.max,
            "aria-orientation": context.orientation,
            "data-orientation": context.orientation,
            "data-disabled": context.disabled ? "" : void 0,
            tabIndex: context.disabled ? void 0 : 0,
            ...thumbProps,
            ref: composedRefs,
            style: value === void 0 ? { display: "none" } : props.style,
            onFocus: composeEventHandlers(props.onFocus, () => {
              context.valueIndexToChangeRef.current = index;
            })
          }
        ) })
      }
    );
  }, "SliderThumbTrigger")
);
var SliderThumb = /* @__PURE__ */ React18.forwardRef(
  /* @__PURE__ */ __name19(function SliderThumb2(props, forwardedRef) {
    const { __scopeSlider, name, ...thumbProps } = props;
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
      SliderThumbProvider,
      {
        __scopeSlider,
        name,
        internal_do_not_use_render: ({ index, isFormControl }) => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
            SliderThumbTrigger,
            {
              ...thumbProps,
              ref: forwardedRef,
              __scopeSlider
            }
          ),
          isFormControl ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
            SliderBubbleInput,
            {
              __scopeSlider
            },
            index
          ) : null
        ] })
      }
    );
  }, "SliderThumb")
);
var BUBBLE_INPUT_NAME = "SliderBubbleInput";
var SliderBubbleInput = /* @__PURE__ */ React18.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ __name19(function SliderBubbleInput2({ __scopeSlider, onInput, ...props }, forwardedRef) {
    const { index, value, name, form } = useSliderThumbContext(BUBBLE_INPUT_NAME, __scopeSlider);
    const { userRequestedValues } = useSliderContext(BUBBLE_INPUT_NAME, __scopeSlider);
    const ref = React18.useRef(null);
    const composedRefs = useComposedRefs(ref, forwardedRef);
    const shouldStopInputPropagationRef = React18.useRef(false);
    const prevValueRef = React18.useRef(value);
    const handledUserRequestedValuesRef = React18.useRef(userRequestedValues);
    const prevUserRequestedValuesRef = React18.useRef(userRequestedValues);
    React18.useEffect(() => {
      const input = ref.current;
      if (!input) {
        return;
      }
      const inputProto = window.HTMLInputElement.prototype;
      const descriptor = Object.getOwnPropertyDescriptor(inputProto, "value");
      const setValue = descriptor.set;
      const prevValue = prevValueRef.current;
      const valueChanged = prevValue !== value;
      prevValueRef.current = value;
      const isUserRequestFromThisRender = userRequestedValues !== prevUserRequestedValuesRef.current;
      prevUserRequestedValuesRef.current = userRequestedValues;
      if (valueChanged && setValue) {
        const hasUnhandledUserRequest = userRequestedValues !== handledUserRequestedValuesRef.current;
        handledUserRequestedValuesRef.current = userRequestedValues;
        const requestedValue = userRequestedValues?.[index];
        const isUserInteraction = hasUnhandledUserRequest && (isUserRequestFromThisRender && requestedValue !== prevValue || requestedValue === value);
        shouldStopInputPropagationRef.current = !isUserInteraction;
        const event = new Event("input", { bubbles: true });
        setValue.call(input, value);
        input.dispatchEvent(event);
        shouldStopInputPropagationRef.current = false;
      }
    }, [index, value, userRequestedValues]);
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
      Primitive.input,
      {
        style: { display: "none" },
        name,
        form,
        ...props,
        ref: composedRefs,
        defaultValue: value,
        onInput: composeEventHandlers(onInput, (event) => {
          if (shouldStopInputPropagationRef.current) {
            event.stopPropagation();
          }
        })
      }
    );
  }, "SliderBubbleInput")
);
function getNextSortedValues(prevValues = [], nextValue, atIndex) {
  const nextValues = [...prevValues];
  nextValues[atIndex] = nextValue;
  return nextValues.sort((a, b) => a - b);
}
__name19(getNextSortedValues, "getNextSortedValues");
function convertValueToPercentage(value, min, max) {
  const maxSteps = max - min;
  const percentPerStep = 100 / maxSteps;
  const percentage = percentPerStep * (value - min);
  return clamp(percentage, [0, 100]);
}
__name19(convertValueToPercentage, "convertValueToPercentage");
function getLabel(index, totalValues) {
  if (totalValues > 2) {
    return `Value ${index + 1} of ${totalValues}`;
  } else if (totalValues === 2) {
    return ["Minimum", "Maximum"][index];
  } else {
    return void 0;
  }
}
__name19(getLabel, "getLabel");
function getClosestValueIndex(values, nextValue) {
  if (values.length === 1) return 0;
  const distances = values.map((value) => Math.abs(value - nextValue));
  const closestDistance = Math.min(...distances);
  return distances.indexOf(closestDistance);
}
__name19(getClosestValueIndex, "getClosestValueIndex");
function getThumbInBoundsOffset(width, left, direction) {
  const halfWidth = width / 2;
  const halfPercent = 50;
  const offset = linearScale([0, halfPercent], [0, halfWidth]);
  return (halfWidth - offset(left) * direction) * direction;
}
__name19(getThumbInBoundsOffset, "getThumbInBoundsOffset");
function getStepsBetweenValues(values) {
  return values.slice(0, -1).map((value, index) => values[index + 1] - value);
}
__name19(getStepsBetweenValues, "getStepsBetweenValues");
function hasMinStepsBetweenValues(values, minStepsBetweenValues) {
  if (minStepsBetweenValues > 0) {
    const stepsBetweenValues = getStepsBetweenValues(values);
    const actualMinStepsBetweenValues = Math.min(...stepsBetweenValues);
    return actualMinStepsBetweenValues >= minStepsBetweenValues;
  }
  return true;
}
__name19(hasMinStepsBetweenValues, "hasMinStepsBetweenValues");
function linearScale(input, output) {
  return (value) => {
    if (input[0] === input[1] || output[0] === output[1]) return output[0];
    const ratio = (output[1] - output[0]) / (input[1] - input[0]);
    return output[0] + ratio * (value - input[0]);
  };
}
__name19(linearScale, "linearScale");
function getDecimalCount(value) {
  if (!Number.isFinite(value)) return 0;
  const str = value.toString();
  if (str.includes("e")) {
    const [coefficient, exponent] = str.split("e");
    const decimalPart2 = coefficient.split(".")[1] || "";
    const exponentNum = Number(exponent);
    return Math.max(0, decimalPart2.length - exponentNum);
  }
  const decimalPart = str.split(".")[1];
  return decimalPart ? decimalPart.length : 0;
}
__name19(getDecimalCount, "getDecimalCount");
function roundValue(value, decimalCount) {
  const rounder = Math.pow(10, decimalCount);
  return Math.round(value * rounder) / rounder;
}
__name19(roundValue, "roundValue");
function getNextStepValue(value, {
  min,
  step,
  direction,
  multiplier
}) {
  const decimalCount = getDecimalCount(step);
  const stepsFromMin = (value - min) / step;
  const nearestSteps = Math.round(stepsFromMin);
  const isAligned = roundValue(nearestSteps * step + min, decimalCount) === roundValue(value, decimalCount);
  let nextSteps;
  if (isAligned) {
    nextSteps = nearestSteps + multiplier * direction;
  } else if (direction > 0) {
    nextSteps = Math.ceil(stepsFromMin);
  } else {
    nextSteps = Math.floor(stepsFromMin);
  }
  return roundValue(nextSteps * step + min, decimalCount);
}
__name19(getNextStepValue, "getNextStepValue");
function isFunction2(value) {
  return typeof value === "function";
}
__name19(isFunction2, "isFunction");

// node_modules/@radix-ui/react-tabs/dist/index.mjs
var dist_exports4 = {};
__export(dist_exports4, {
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
var import_jsx_runtime10 = require("react/jsx-runtime");
var __defProp21 = Object.defineProperty;
var __name20 = (target, value) => __defProp21(target, "name", { value, configurable: true });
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
  /* @__PURE__ */ __name20(function Tabs2(props, forwardedRef) {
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
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
      TabsProvider,
      {
        scope: __scopeTabs,
        baseId: useId(),
        value,
        onValueChange: setValue,
        orientation,
        dir: direction,
        activationMode,
        children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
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
  /* @__PURE__ */ __name20(function TabsList2(props, forwardedRef) {
    const { __scopeTabs, loop = true, ...listProps } = props;
    const context = useTabsContext(TAB_LIST_NAME, __scopeTabs);
    const rovingFocusGroupScope = useRovingFocusGroupScope(__scopeTabs);
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
      RovingFocusGroup,
      {
        asChild: true,
        ...rovingFocusGroupScope,
        orientation: context.orientation,
        dir: context.dir,
        loop,
        children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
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
  /* @__PURE__ */ __name20(function TabsTrigger2(props, forwardedRef) {
    const { __scopeTabs, value, disabled = false, ...triggerProps } = props;
    const context = useTabsContext(TRIGGER_NAME3, __scopeTabs);
    const rovingFocusGroupScope = useRovingFocusGroupScope(__scopeTabs);
    const triggerId = makeTriggerId(context.baseId, value);
    const contentId = makeContentId(context.baseId, value);
    const isSelected = value === context.value;
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
      RovingFocusGroupItem,
      {
        asChild: true,
        ...rovingFocusGroupScope,
        focusable: !disabled,
        active: isSelected,
        children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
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
  /* @__PURE__ */ __name20(function TabsContent2(props, forwardedRef) {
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
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Presence, { present: forceMount || isSelected, children: ({ present }) => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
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
__name20(makeTriggerId, "makeTriggerId");
function makeContentId(baseId, value) {
  return `${baseId}-content-${value}`;
}
__name20(makeContentId, "makeContentId");

// src/ui/slider.tsx
var import_jsx_runtime11 = require("react/jsx-runtime");
function Slider3({
  className,
  ...props
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
    dist_exports3.Root,
    {
      "data-slot": "slider",
      className: cn(
        "relative flex w-full touch-none select-none items-center data-[orientation=vertical]:h-full data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col",
        className
      ),
      ...props,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
          dist_exports3.Track,
          {
            "data-slot": "slider-track",
            className: "relative grow overflow-hidden rounded-full bg-muted data-[orientation=horizontal]:h-1.5 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1.5",
            children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
              dist_exports3.Range,
              {
                "data-slot": "slider-range",
                className: "absolute bg-lime-500 data-[orientation=horizontal]:h-full data-[orientation=horizontal]:top-0 data-[orientation=horizontal]:left-0 data-[orientation=vertical]:w-full data-[orientation=vertical]:bottom-0"
              }
            )
          }
        ),
        Array.from({ length: props.value?.length ?? 1 }).map((_, index) => /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
          dist_exports3.Thumb,
          {
            "data-slot": "slider-thumb",
            className: "relative block size-3.5 shrink-0 cursor-pointer rounded-full border border-lime-600 bg-background shadow-sm ring-lime-500/30 transition-[color,box-shadow] hover:ring-4 hover:ring-lime-500/30 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-lime-500/40 disabled:pointer-events-none disabled:opacity-50"
          },
          index
        ))
      ]
    }
  );
}

// src/ui/input.tsx
var React20 = __toESM(require("react"), 1);
var import_jsx_runtime12 = require("react/jsx-runtime");
var Input = React20.forwardRef(
  ({ className, type, ...props }, ref) => {
    return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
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

// src/responsive.ts
var BREAKPOINTS = { tablet: 768, desktop: 1280 };
function isResponsiveObject(value) {
  return typeof value === "object" && value !== null;
}
function readResponsiveNumber(value, fallback = 0) {
  const desktopRaw = isResponsiveObject(value) ? value.desktop : typeof value === "number" ? value : void 0;
  const tabletRaw = isResponsiveObject(value) ? value.tablet : void 0;
  const mobileRaw = isResponsiveObject(value) ? value.mobile : void 0;
  const desktop = desktopRaw ?? fallback;
  const tablet = tabletRaw ?? desktop;
  const mobile = mobileRaw ?? tablet;
  return {
    desktop,
    tablet,
    mobile,
    explicit: {
      desktop: desktopRaw !== void 0,
      tablet: tabletRaw !== void 0,
      mobile: mobileRaw !== void 0
    }
  };
}
function setResponsiveDevice(value, device, num) {
  const base = isResponsiveObject(value) ? { ...value } : typeof value === "number" ? { desktop: value } : {};
  base[device] = num;
  return collapseResponsive(base);
}
function resetResponsiveDevice(value, device) {
  if (!isResponsiveObject(value)) return value;
  const base = { ...value };
  delete base[device];
  return collapseResponsive(base);
}
function collapseResponsive(base) {
  const keys = Object.keys(base).filter(
    (k) => typeof base[k] === "number"
  );
  if (keys.length === 1 && keys[0] === "desktop") return base.desktop;
  return base;
}
function isResponsiveSelectObject(value) {
  return typeof value === "object" && value !== null;
}
function readResponsiveSelect(value, fallback) {
  const desktopRaw = isResponsiveSelectObject(value) ? value.desktop : typeof value === "string" ? value : void 0;
  const tabletRaw = isResponsiveSelectObject(value) ? value.tablet : void 0;
  const mobileRaw = isResponsiveSelectObject(value) ? value.mobile : void 0;
  const desktop = desktopRaw ?? fallback;
  const tablet = tabletRaw ?? desktop;
  const mobile = mobileRaw ?? tablet;
  return {
    desktop,
    tablet,
    mobile,
    explicit: {
      desktop: desktopRaw !== void 0,
      tablet: tabletRaw !== void 0,
      mobile: mobileRaw !== void 0
    }
  };
}
function setResponsiveSelectDevice(value, device, val) {
  const base = isResponsiveSelectObject(value) ? { ...value } : typeof value === "string" ? { desktop: value } : {};
  if (val === "") {
    delete base[device];
  } else {
    base[device] = val;
  }
  const keys = Object.keys(base).filter(
    (k) => base[k] !== void 0
  );
  if (!keys.length) return void 0;
  return base;
}
function clampCssNumber(num, min, max) {
  const n = Math.round(Number(num) || 0);
  return Math.min(max, Math.max(min, n));
}
var GRID_COLS_BASE = {
  1: "grid-cols-1",
  2: "grid-cols-2",
  3: "grid-cols-3",
  4: "grid-cols-4",
  5: "grid-cols-5",
  6: "grid-cols-6",
  7: "grid-cols-7",
  8: "grid-cols-8",
  9: "grid-cols-9",
  10: "grid-cols-10",
  11: "grid-cols-11",
  12: "grid-cols-12"
};
var GRID_COLS_MD = {
  1: "md:grid-cols-1",
  2: "md:grid-cols-2",
  3: "md:grid-cols-3",
  4: "md:grid-cols-4",
  5: "md:grid-cols-5",
  6: "md:grid-cols-6",
  7: "md:grid-cols-7",
  8: "md:grid-cols-8",
  9: "md:grid-cols-9",
  10: "md:grid-cols-10",
  11: "md:grid-cols-11",
  12: "md:grid-cols-12"
};
var GRID_COLS_XL = {
  1: "xl:grid-cols-1",
  2: "xl:grid-cols-2",
  3: "xl:grid-cols-3",
  4: "xl:grid-cols-4",
  5: "xl:grid-cols-5",
  6: "xl:grid-cols-6",
  7: "xl:grid-cols-7",
  8: "xl:grid-cols-8",
  9: "xl:grid-cols-9",
  10: "xl:grid-cols-10",
  11: "xl:grid-cols-11",
  12: "xl:grid-cols-12"
};
function responsiveGridColsClass(cols) {
  const m = clampCssNumber(cols.mobile, 1, 12);
  const t = clampCssNumber(cols.tablet, 1, 12);
  const d = clampCssNumber(cols.desktop, 1, 12);
  return `${GRID_COLS_BASE[m]} ${GRID_COLS_MD[t]} ${GRID_COLS_XL[d]}`;
}
function toInstanceClass(prefix, id, fallbackSeed) {
  const safe = String(id || "").replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 32);
  return safe ? `${prefix}-${safe}` : `${prefix}-${hashString(fallbackSeed)}`;
}
function hashString(input) {
  let h = 0;
  for (let i = 0; i < input.length; i++) {
    h = h * 31 + input.charCodeAt(i) | 0;
  }
  return Math.abs(h).toString(36);
}
function buildResponsiveBlockCss(className, declarations) {
  const base = [];
  const tablet = [];
  const desktop = [];
  for (const declaration of declarations) {
    if (!/^[a-zA-Z-]+$/.test(declaration.property)) continue;
    const { values } = declaration;
    base.push(`${declaration.property}: ${declaration.format(values.mobile)};`);
    if (values.tablet !== values.mobile) {
      tablet.push(`${declaration.property}: ${declaration.format(values.tablet)};`);
    }
    if (values.desktop !== values.tablet) {
      desktop.push(`${declaration.property}: ${declaration.format(values.desktop)};`);
    }
  }
  if (!base.length) return "";
  return [
    `.${className} { ${base.join(" ")} }`,
    tablet.length ? `@media (min-width: ${BREAKPOINTS.tablet}px) { .${className} { ${tablet.join(" ")} } }` : "",
    desktop.length ? `@media (min-width: ${BREAKPOINTS.desktop}px) { .${className} { ${desktop.join(" ")} } }` : ""
  ].filter(Boolean).join("\n");
}
function buildResponsivePropertyCss(className, property, values, opts) {
  const unit = opts.unit ?? "px";
  return buildResponsiveBlockCss(className, [
    {
      property,
      values,
      format: (value) => `${clampCssNumber(value, opts.min, opts.max)}${unit}`
    }
  ]);
}
function buildResponsiveOptionalBlockCss(className, declarations) {
  const base = [];
  const tablet = [];
  const desktop = [];
  for (const declaration of declarations) {
    if (!/^[a-zA-Z-]+$/.test(declaration.property)) continue;
    const unit = declaration.unit ?? "px";
    const m = clampCssNumber(declaration.values.mobile, declaration.min, declaration.max);
    const t = clampCssNumber(declaration.values.tablet, declaration.min, declaration.max);
    const d = clampCssNumber(declaration.values.desktop, declaration.min, declaration.max);
    if (m > 0) base.push(`${declaration.property}: ${m}${unit};`);
    if (t !== m) {
      tablet.push(`${declaration.property}: ${t > 0 ? `${t}${unit}` : "revert-layer"};`);
    }
    if (d !== t) {
      desktop.push(`${declaration.property}: ${d > 0 ? `${d}${unit}` : "revert-layer"};`);
    }
  }
  return [
    base.length ? `.${className} { ${base.join(" ")} }` : "",
    tablet.length ? `@media (min-width: ${BREAKPOINTS.tablet}px) { .${className} { ${tablet.join(" ")} } }` : "",
    desktop.length ? `@media (min-width: ${BREAKPOINTS.desktop}px) { .${className} { ${desktop.join(" ")} } }` : ""
  ].filter(Boolean).join("\n");
}

// src/fields/responsive-slider-field.tsx
var import_jsx_runtime13 = require("react/jsx-runtime");
var DEVICE_ORDER = [
  { key: "desktop", label: "Desktop", icon: Monitor },
  { key: "tablet", label: "Tablet", icon: Tablet },
  { key: "mobile", label: "Mobile", icon: Smartphone }
];
function DeviceSwitch({
  device,
  onSelect,
  explicit
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "flex items-center gap-0.5", role: "group", "aria-label": "Target device", children: DEVICE_ORDER.map(({ key, label, icon: Icon3 }) => {
    const isActive = key === device;
    return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
      "button",
      {
        type: "button",
        title: `${label}${explicit[key] ? "" : " (inherits)"}`,
        "aria-label": `Edit ${label} value`,
        "aria-pressed": isActive,
        onClick: () => onSelect(key),
        className: cn(
          "inline-flex size-6 items-center justify-center rounded-md transition-colors cursor-pointer",
          isActive ? "bg-lime-500/15 text-lime-600 dark:text-lime-400" : explicit[key] ? "text-foreground/70 hover:bg-muted hover:text-foreground" : "text-muted-foreground/50 hover:bg-muted hover:text-foreground"
        ),
        children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Icon3, { size: 13, "aria-hidden": "true" })
      },
      key
    );
  }) });
}
function ResponsiveSliderFieldRender({
  value,
  onChange,
  label = "Value",
  min = 0,
  max = 100,
  step = 1,
  unit = "",
  fallback,
  description
}) {
  const [device, setDevice] = (0, import_react4.useState)("desktop");
  const resolved = readResponsiveNumber(value, fallback ?? min);
  const current = resolved[device];
  const isExplicit = resolved.explicit[device];
  const emit = (num) => onChange(setResponsiveDevice(value, device, num));
  const handleInputChange = (raw) => {
    if (raw === "") return;
    const parsed = Number.parseFloat(raw);
    if (!Number.isNaN(parsed)) {
      emit(Math.min(max, Math.max(min, parsed)));
    }
  };
  const inheritsFrom = isExplicit ? null : device === "mobile" ? resolved.explicit.tablet ? "tablet" : "desktop" : device === "tablet" ? "desktop" : null;
  const deviceLabel = (key) => DEVICE_ORDER.find((d) => d.key === key)?.label ?? key;
  return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(
    import_core.FieldLabel,
    {
      label,
      endIcon: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(DeviceSwitch, { device, onSelect: setDevice, explicit: resolved.explicit }),
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "flex items-center gap-2.5 pt-1", children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
            Slider3,
            {
              value: [current],
              min,
              max,
              step,
              onValueChange: (vals) => emit(vals[0]),
              className: "flex-1"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "flex shrink-0 items-center", children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
              Input,
              {
                type: "number",
                min,
                max,
                step,
                value: current,
                onChange: (e) => handleInputChange(e.target.value),
                className: cn(
                  "h-7 w-14 text-xs px-2 text-right bg-background",
                  !isExplicit && "text-muted-foreground",
                  unit && "rounded-r-none"
                )
              }
            ),
            unit && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "inline-flex h-7 items-center rounded-r-md border border-l-0 border-border bg-muted px-2 text-[10px] font-medium text-muted-foreground", children: unit })
          ] }),
          isExplicit && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
            "button",
            {
              type: "button",
              title: `Reset ${deviceLabel(device)} value so it inherits`,
              "aria-label": `Reset ${deviceLabel(device)} value`,
              onClick: () => onChange(resetResponsiveDevice(value, device)),
              className: "inline-flex size-6 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground cursor-pointer",
              children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(RotateCcw, { size: 12, "aria-hidden": "true" })
            }
          )
        ] }),
        inheritsFrom && /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("p", { className: "mt-1 text-[10px] text-muted-foreground/75 leading-tight", children: [
          "Inherits the ",
          deviceLabel(inheritsFrom),
          " value"
        ] }),
        description && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("p", { className: "mt-1 text-[10px] text-muted-foreground/75 leading-tight", children: description })
      ]
    }
  );
}
function createResponsiveSliderField(options = {}) {
  const {
    label = "Value",
    min = 0,
    max = 100,
    step = 1,
    unit = "",
    fallback,
    description
  } = options;
  return {
    type: "custom",
    label,
    render: ({ value, onChange }) => /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
      ResponsiveSliderFieldRender,
      {
        value,
        onChange,
        label,
        min,
        max,
        step,
        unit,
        fallback,
        description
      }
    )
  };
}

// src/components/spacer.tsx
var import_jsx_runtime14 = require("react/jsx-runtime");
var Spacer = {
  label: "Spacer",
  fields: {
    heightPx: createResponsiveSliderField({
      label: "Height",
      min: 8,
      max: 512,
      step: 2,
      unit: "px",
      fallback: 32,
      description: "Per-device height. Devices without a value inherit the Desktop value."
    }),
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
  renderFields: ({ fields }) => /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(import_jsx_runtime14.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(import_core2.FieldTab, { label: "Content", children: fields.heightPx }),
    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(import_core2.FieldTab, { label: "Style", children: fields.divider }),
    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(import_core2.FieldTab, { label: "Advanced", children: fields.dividerWidth })
  ] }),
  defaultProps: {
    heightPx: 32,
    divider: "none",
    dividerWidth: "content"
  },
  render: ({ heightPx = 32, divider = "none", dividerWidth = "content", id }) => {
    const widthMap = {
      content: "max-w-7xl mx-auto px-6",
      full: "w-full px-0",
      compact: "max-w-xs mx-auto px-4"
    };
    const resolved = readResponsiveNumber(heightPx, 32);
    const isResponsive = isResponsiveObject(heightPx);
    const widthClass = widthMap[dividerWidth] || widthMap.content;
    const instanceClass = toInstanceClass("alskar-spacer", id, `h${JSON.stringify(resolved)}`);
    const responsiveCss = isResponsive ? buildResponsivePropertyCss(instanceClass, "min-height", resolved, { min: 0, max: 512 }) : "";
    return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(import_jsx_runtime14.Fragment, { children: [
      responsiveCss && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("style", { children: responsiveCss }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(
        "div",
        {
          className: `w-full flex items-center justify-center transition-all ${responsiveCss ? instanceClass : ""}`,
          style: responsiveCss ? void 0 : { minHeight: `${clampCssNumber(resolved.desktop, 0, 512)}px` },
          "aria-hidden": "true",
          children: [
            divider === "none" && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "w-full h-full pointer-events-none" }),
            divider === "solid" && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: `w-full ${widthClass}`, children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "w-full border-t border-border/60" }) }),
            divider === "dashed" && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: `w-full ${widthClass}`, children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "w-full border-t border-dashed border-border/80" }) }),
            divider === "gradient" && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: `w-full ${widthClass}`, children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "w-full h-px bg-gradient-to-r from-transparent via-lime-500/50 to-transparent" }) })
          ]
        }
      )
    ] });
  }
};

// src/components/columns/index.tsx
var import_core4 = require("@puckeditor/core");

// src/components/columns/fields.ts
var columnsFields = {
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
  gridColumns: createResponsiveSliderField({
    label: "Columns per Device",
    min: 0,
    max: 4,
    step: 1,
    fallback: 0,
    description: "0 = follow the Layout preset on this device"
  }),
  gapPx: createResponsiveSliderField({
    label: "Column Gap",
    min: 0,
    max: 64,
    step: 2,
    unit: "px",
    fallback: 6
  }),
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
  paddingMode: {
    type: "radio",
    label: "Padding Mode",
    options: [
      { label: "Preset", value: "preset" },
      { label: "Custom (per-side)", value: "custom" }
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
  },
  paddingLinked: {
    type: "radio",
    label: "Link Sides",
    options: [
      { label: "Linked (all sides)", value: true },
      { label: "Unlinked (per-side)", value: false }
    ]
  },
  paddingTop: createResponsiveSliderField({ label: "Top", min: 0, max: 200, step: 2, unit: "px" }),
  paddingRight: createResponsiveSliderField({ label: "Right", min: 0, max: 200, step: 2, unit: "px" }),
  paddingBottom: createResponsiveSliderField({ label: "Bottom", min: 0, max: 200, step: 2, unit: "px" }),
  paddingLeft: createResponsiveSliderField({ label: "Left", min: 0, max: 200, step: 2, unit: "px" }),
  marginLinked: {
    type: "radio",
    label: "Link Sides",
    options: [
      { label: "Linked (all sides)", value: true },
      { label: "Unlinked (per-side)", value: false }
    ]
  },
  marginTop: createResponsiveSliderField({ label: "Top", min: 0, max: 200, step: 2, unit: "px" }),
  marginRight: createResponsiveSliderField({ label: "Right", min: 0, max: 200, step: 2, unit: "px" }),
  marginBottom: createResponsiveSliderField({ label: "Bottom", min: 0, max: 200, step: 2, unit: "px" }),
  marginLeft: createResponsiveSliderField({ label: "Left", min: 0, max: 200, step: 2, unit: "px" }),
  contentWidth: createResponsiveSliderField({
    label: "Content Width",
    min: 0,
    max: 1600,
    step: 10,
    unit: "px",
    fallback: 0,
    description: "0 = follow Container Width preset above"
  }),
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
};

// src/components/columns/resolve-fields.ts
function columnsResolveFields(data, { fields }) {
  const resolved = { ...fields };
  if (!data.props.paddingMode || data.props.paddingMode === "preset") {
    delete resolved.paddingLinked;
    delete resolved.paddingTop;
    delete resolved.paddingRight;
    delete resolved.paddingBottom;
    delete resolved.paddingLeft;
  } else {
    delete resolved.paddingY;
    if (data.props.paddingLinked !== false) {
      delete resolved.paddingRight;
      delete resolved.paddingBottom;
      delete resolved.paddingLeft;
    }
  }
  if (data.props.marginLinked !== false) {
    delete resolved.marginRight;
    delete resolved.marginBottom;
    delete resolved.marginLeft;
  }
  return resolved;
}

// src/components/columns/render.tsx
var import_core3 = require("@puckeditor/core");

// src/components/columns/helpers.ts
var LEGACY_GAP_NUMBER = {
  "0": 0,
  "4": 4,
  "6": 6,
  "8": 8,
  "12": 12
};
var COLUMNS_ALIGN_CLASS = {
  start: "items-start",
  center: "items-center",
  end: "items-end",
  stretch: "items-stretch"
};
var COLUMNS_MAX_WIDTH_CLASS = {
  "6xl": "max-w-7xl",
  "7xl": "max-w-7xl",
  "4xl": "max-w-4xl",
  full: "max-w-full"
};
var COLUMNS_BG_VISUAL_CLASS = {
  muted: "bg-muted/40 rounded-sm border border-border/40",
  slate: "bg-[#021024]/80 text-white rounded-sm border border-white/10 shadow-xl",
  bordered: "rounded-sm border-2 border-dashed border-border/80"
};
var COLUMNS_BG_PADDING_CLASS = {
  muted: "p-6 sm:p-8",
  slate: "p-6 sm:p-8",
  bordered: "p-6 sm:p-8"
};
var COLUMNS_PADDING_Y_CLASS = {
  none: "py-0",
  sm: "py-4",
  md: "py-8",
  lg: "py-16"
};

// src/components/columns/responsive-style.ts
var pxFormatter = (min, max) => (value) => `${clampCssNumber(value, min, max)}px`;
function buildColumnsResponsiveStyle(input) {
  const seed = JSON.stringify(input);
  const baseClass = toInstanceClass("alskar-columns", input.id, seed);
  const paddingTop = readResponsiveNumber(input.paddingTop, 0);
  const paddingRight = readResponsiveNumber(input.paddingRight, 0);
  const paddingBottom = readResponsiveNumber(input.paddingBottom, 0);
  const paddingLeft = readResponsiveNumber(input.paddingLeft, 0);
  const isCustomPadding = input.paddingMode === "custom";
  const paddingLinked = input.paddingLinked !== false;
  const paddingResolved = paddingLinked ? { top: paddingTop, right: paddingTop, bottom: paddingTop, left: paddingTop } : { top: paddingTop, right: paddingRight, bottom: paddingBottom, left: paddingLeft };
  const marginTop = readResponsiveNumber(input.marginTop, 0);
  const marginRight = readResponsiveNumber(input.marginRight, 0);
  const marginBottom = readResponsiveNumber(input.marginBottom, 0);
  const marginLeft = readResponsiveNumber(input.marginLeft, 0);
  const marginLinked = input.marginLinked !== false;
  const marginResolved = marginLinked ? { top: marginTop, right: marginTop, bottom: marginTop, left: marginTop } : { top: marginTop, right: marginRight, bottom: marginBottom, left: marginLeft };
  const gapPx = readResponsiveNumber(input.gapPx, input.gapFallback ?? 6);
  const contentWidth = readResponsiveNumber(input.contentWidth, 0);
  const responsive = {
    padding: isCustomPadding && [paddingTop, paddingRight, paddingBottom, paddingLeft].some(isResponsiveObject),
    margin: [marginTop, marginRight, marginBottom, marginLeft].some(isResponsiveObject),
    gap: isResponsiveObject(input.gapPx),
    width: isResponsiveObject(input.contentWidth)
  };
  const cssParts = [];
  if (responsive.padding) {
    cssParts.push(
      buildResponsiveBlockCss(`${baseClass}-p`, [
        { property: "padding-top", values: paddingResolved.top, format: pxFormatter(0, 200) },
        { property: "padding-right", values: paddingResolved.right, format: pxFormatter(0, 200) },
        { property: "padding-bottom", values: paddingResolved.bottom, format: pxFormatter(0, 200) },
        { property: "padding-left", values: paddingResolved.left, format: pxFormatter(0, 200) }
      ])
    );
  }
  if (responsive.margin) {
    cssParts.push(
      buildResponsiveBlockCss(`${baseClass}-m`, [
        { property: "margin-top", values: marginResolved.top, format: pxFormatter(0, 200) },
        { property: "margin-right", values: marginResolved.right, format: pxFormatter(0, 200) },
        { property: "margin-bottom", values: marginResolved.bottom, format: pxFormatter(0, 200) },
        { property: "margin-left", values: marginResolved.left, format: pxFormatter(0, 200) }
      ])
    );
  }
  if (responsive.gap) {
    cssParts.push(
      buildResponsiveBlockCss(`${baseClass}-g`, [
        { property: "gap", values: gapPx, format: pxFormatter(0, 64) }
      ])
    );
  }
  if (responsive.width) {
    cssParts.push(
      buildResponsiveBlockCss(`${baseClass}-w`, [
        {
          property: "max-width",
          values: contentWidth,
          // 0 = no custom width -> unconstrained (100%) instead of a broken max-width: 0
          format: (value) => clampCssNumber(value, 0, 1600) > 0 ? `${clampCssNumber(value, 0, 1600)}px` : "100%"
        }
      ])
    );
  }
  return {
    css: cssParts.filter(Boolean).join("\n"),
    classes: {
      padding: responsive.padding ? `${baseClass}-p` : "",
      margin: responsive.margin ? `${baseClass}-m` : "",
      width: responsive.width ? `${baseClass}-w` : "",
      gap: responsive.gap ? `${baseClass}-g` : ""
    },
    responsive,
    resolved: {
      padding: {
        top: paddingResolved.top.mobile,
        right: paddingResolved.right.mobile,
        bottom: paddingResolved.bottom.mobile,
        left: paddingResolved.left.mobile
      },
      margin: {
        top: marginResolved.top.mobile,
        right: marginResolved.right.mobile,
        bottom: marginResolved.bottom.mobile,
        left: marginResolved.left.mobile
      },
      contentWidth: contentWidth.desktop,
      gap: gapPx.mobile
    }
  };
}

// src/components/columns/render.tsx
var import_jsx_runtime15 = require("react/jsx-runtime");
var renderColumns = ({
  id,
  title,
  subtitle,
  headerAlign = "left",
  columns = "3",
  gridColumns,
  gapPx,
  gap,
  verticalAlign = "start",
  paddingMode = "preset",
  paddingY = "md",
  paddingLinked = true,
  paddingTop,
  paddingRight,
  paddingBottom,
  paddingLeft,
  marginLinked = true,
  marginTop,
  marginRight,
  marginBottom,
  marginLeft,
  contentWidth,
  maxWidth = "6xl",
  background = "transparent"
}) => {
  const maxWClass = COLUMNS_MAX_WIDTH_CLASS[maxWidth] || "max-w-7xl";
  const isCustomPadding = paddingMode === "custom";
  const responsiveStyle = buildColumnsResponsiveStyle({
    id,
    paddingMode,
    paddingLinked,
    paddingTop,
    paddingRight,
    paddingBottom,
    paddingLeft,
    marginLinked,
    marginTop,
    marginRight,
    marginBottom,
    marginLeft,
    gapPx,
    gapFallback: gap !== void 0 ? LEGACY_GAP_NUMBER[gap] : void 0,
    contentWidth
  });
  const { responsive, classes, resolved } = responsiveStyle;
  const paddingStyle = isCustomPadding && !responsive.padding ? {
    padding: `${resolved.padding.top || 0}px ${resolved.padding.right || 0}px ${resolved.padding.bottom || 0}px ${resolved.padding.left || 0}px`
  } : {};
  const marginStyle = responsive.margin ? {} : marginLinked === false ? {
    margin: `${resolved.margin.top || 0}px ${resolved.margin.right || 0}px ${resolved.margin.bottom || 0}px ${resolved.margin.left || 0}px`
  } : resolved.margin.top ? { margin: `${resolved.margin.top}px` } : {};
  const gridColsClass = {
    "1": "grid grid-cols-1",
    "2": "grid grid-cols-1 md:grid-cols-2",
    "3": "grid grid-cols-1 md:grid-cols-3",
    "4": "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4",
    "split-left-wide": "grid grid-cols-1 md:grid-cols-3",
    "split-right-wide": "grid grid-cols-1 md:grid-cols-3"
  };
  const colsResolved = readResponsiveNumber(gridColumns, 0);
  const gridColsResponsive = colsResolved.desktop > 0 || colsResolved.tablet > 0 || colsResolved.mobile > 0;
  const alignClass = COLUMNS_ALIGN_CLASS[verticalAlign] || "items-start";
  const pyClass = isCustomPadding ? "" : COLUMNS_PADDING_Y_CLASS[paddingY] || "py-8";
  const bgVisualClass = COLUMNS_BG_VISUAL_CLASS[background] || "";
  const bgPaddingClass = isCustomPadding ? "" : COLUMNS_BG_PADDING_CLASS[background] || "";
  const dropZoneStyle = {};
  if (!responsive.gap) {
    dropZoneStyle.gap = `${clampCssNumber(resolved.gap, 0, 64)}px`;
  }
  const gridClass = gridColsResponsive ? `grid w-full ${responsiveGridColsClass(colsResolved)}` : `${gridColsClass[columns] || gridColsClass["3"]}`;
  const contentWidthStyle = !responsive.width && resolved.contentWidth > 0 ? { maxWidth: `${resolved.contentWidth}px` } : void 0;
  return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_jsx_runtime15.Fragment, { children: [
    responsiveStyle.css && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("style", { children: responsiveStyle.css }),
    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
      "div",
      {
        style: { ...marginStyle, ...contentWidthStyle },
        className: `w-full mx-auto px-6 ${maxWClass} ${pyClass} ${classes.margin} ${classes.width} [&_[data-puck-dropzone]_.puck-container]:px-0 [&_[data-puck-dropzone]_.puck-container]:py-1 [&_[data-puck-dropzone]_.puck-container]:max-w-full`,
        children: /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
          "div",
          {
            style: { ...paddingStyle },
            className: `${bgVisualClass} ${bgPaddingClass} ${classes.padding}`,
            children: [
              (title || subtitle) && /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
                "div",
                {
                  className: `mb-8 ${headerAlign === "center" ? "text-center" : "text-left"}`,
                  children: [
                    title && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("h2", { className: "text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground", children: title }),
                    subtitle && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "mt-2 text-sm sm:text-base text-muted-foreground max-w-2xl", children: subtitle })
                  ]
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
                "div",
                {
                  style: dropZoneStyle,
                  className: `${gridClass} ${alignClass} w-full ${classes.gap}`,
                  children: [
                    columns === "1" && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "w-full min-w-0", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_core3.DropZone, { zone: "column-1", disallow: ["Hero", "Columns"] }) }),
                    columns === "2" && /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_jsx_runtime15.Fragment, { children: [
                      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "w-full min-w-0", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_core3.DropZone, { zone: "column-1", disallow: ["Hero", "Columns"] }) }),
                      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "w-full min-w-0", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_core3.DropZone, { zone: "column-2", disallow: ["Hero", "Columns"] }) })
                    ] }),
                    columns === "3" && /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_jsx_runtime15.Fragment, { children: [
                      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "w-full min-w-0", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_core3.DropZone, { zone: "column-1", disallow: ["Hero", "Columns"] }) }),
                      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "w-full min-w-0", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_core3.DropZone, { zone: "column-2", disallow: ["Hero", "Columns"] }) }),
                      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "w-full min-w-0", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_core3.DropZone, { zone: "column-3", disallow: ["Hero", "Columns"] }) })
                    ] }),
                    columns === "4" && /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_jsx_runtime15.Fragment, { children: [
                      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "w-full min-w-0", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_core3.DropZone, { zone: "column-1", disallow: ["Hero", "Columns"] }) }),
                      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "w-full min-w-0", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_core3.DropZone, { zone: "column-2", disallow: ["Hero", "Columns"] }) }),
                      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "w-full min-w-0", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_core3.DropZone, { zone: "column-3", disallow: ["Hero", "Columns"] }) }),
                      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "w-full min-w-0", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_core3.DropZone, { zone: "column-4", disallow: ["Hero", "Columns"] }) })
                    ] }),
                    columns === "split-left-wide" && /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_jsx_runtime15.Fragment, { children: [
                      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "w-full min-w-0 md:col-span-2", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_core3.DropZone, { zone: "column-1", disallow: ["Hero", "Columns"] }) }),
                      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "w-full min-w-0 md:col-span-1", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_core3.DropZone, { zone: "column-2", disallow: ["Hero", "Columns"] }) })
                    ] }),
                    columns === "split-right-wide" && /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(import_jsx_runtime15.Fragment, { children: [
                      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "w-full min-w-0 md:col-span-1", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_core3.DropZone, { zone: "column-1", disallow: ["Hero", "Columns"] }) }),
                      /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "w-full min-w-0 md:col-span-2", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_core3.DropZone, { zone: "column-2", disallow: ["Hero", "Columns"] }) })
                    ] })
                  ]
                }
              )
            ]
          }
        )
      }
    )
  ] });
};

// src/components/columns/index.tsx
var import_jsx_runtime16 = require("react/jsx-runtime");
var Columns = {
  label: "Columns",
  fields: columnsFields,
  resolveFields: columnsResolveFields,
  renderFields: ({ fields }) => /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(import_jsx_runtime16.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(import_core4.FieldTab, { label: "Content", children: [
      /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(import_core4.FieldGroup, { label: "Header", children: [
        fields.title,
        fields.subtitle,
        fields.headerAlign
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(import_core4.FieldGroup, { label: "Grid", children: [
        fields.columns,
        fields.gridColumns,
        fields.gapPx,
        fields.verticalAlign
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_core4.FieldTab, { label: "Style", children: fields.background }),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(import_core4.FieldTab, { label: "Advanced", children: [
      /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(import_core4.FieldGroup, { label: "Width", children: [
        fields.contentWidth,
        fields.maxWidth
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(import_core4.FieldGroup, { label: "Padding", children: [
        fields.paddingMode,
        fields.paddingY,
        fields.paddingLinked,
        fields.paddingTop,
        fields.paddingRight,
        fields.paddingBottom,
        fields.paddingLeft
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(import_core4.FieldGroup, { label: "Margin", children: [
        fields.marginLinked,
        fields.marginTop,
        fields.marginRight,
        fields.marginBottom,
        fields.marginLeft
      ] })
    ] })
  ] }),
  defaultProps: {
    title: "",
    subtitle: "",
    headerAlign: "left",
    columns: "3",
    gridColumns: 0,
    gapPx: 6,
    verticalAlign: "start",
    paddingMode: "preset",
    paddingY: "md",
    paddingLinked: true,
    paddingTop: 0,
    paddingRight: 0,
    paddingBottom: 0,
    paddingLeft: 0,
    marginLinked: true,
    marginTop: 0,
    marginRight: 0,
    marginBottom: 0,
    marginLeft: 0,
    contentWidth: 0,
    maxWidth: "6xl",
    background: "transparent"
  },
  render: renderColumns
};

// src/components/container/index.tsx
var import_core9 = require("@puckeditor/core");

// src/fields/color-picker-field.tsx
var import_core5 = require("@puckeditor/core");
var import_jsx_runtime17 = require("react/jsx-runtime");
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
  presets = DEFAULT_PRESETS,
  defaultColor = "transparent"
}) {
  const currentColor = value != null ? value : defaultColor || "transparent";
  const isTransparent = currentColor === "transparent" || !currentColor;
  const resetValue = presets.some((preset) => preset.value === "") ? "" : "transparent";
  const pickerColor = isTransparent || !currentColor.startsWith("#") || currentColor.length !== 7 ? "#ffffff" : currentColor;
  const handleHexChange = (e) => {
    onChange(e.target.value);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(import_core5.FieldLabel, { label, icon: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(Palette, { className: "w-3.5 h-3.5" }), children: /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "space-y-2.5 pt-1", children: [
    /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(
        "label",
        {
          className: "relative shrink-0 block w-9 h-9 rounded-lg border-2 border-border/80 shadow-xs overflow-hidden cursor-pointer transition-colors",
          title: "Click to open color picker",
          style: {
            backgroundColor: isTransparent ? "#ffffff" : currentColor,
            backgroundImage: isTransparent ? "linear-gradient(45deg, #e5e7eb 25%, transparent 25%), linear-gradient(-45deg, #e5e7eb 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #e5e7eb 75%), linear-gradient(-45deg, transparent 75%, #e5e7eb 75%)" : "none",
            backgroundSize: "8px 8px",
            backgroundPosition: "0 0, 0 4px, 4px -4px, -4px 0px"
          },
          children: [
            isTransparent ? /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "w-full h-0.5 bg-red-500 rotate-45 transform absolute top-1/2 left-0 -translate-y-1/2 pointer-events-none" }) : null,
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
              "input",
              {
                type: "color",
                value: pickerColor,
                onChange: (e) => onChange(e.target.value),
                className: "absolute inset-0 w-full h-full opacity-0 cursor-pointer p-0 m-0 border-0"
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "flex-1 relative", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
        Input,
        {
          type: "text",
          value: currentColor,
          onChange: handleHexChange,
          placeholder: "#ffffff or transparent",
          className: "h-9 text-xs font-mono bg-background"
        }
      ) }),
      /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(
        "button",
        {
          type: "button",
          onClick: () => onChange(resetValue),
          className: "h-9 px-2.5 rounded-lg border border-border bg-muted/40 hover:bg-muted text-muted-foreground hover:text-foreground text-xs flex items-center gap-1 cursor-pointer transition-colors",
          title: resetValue === "transparent" ? "Reset to transparent" : "Reset to default color",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(RotateCcw, { className: "w-3.5 h-3.5" }),
            /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "text-[11px]", children: "Reset" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "space-y-1", children: [
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "text-[10px] font-medium text-muted-foreground block", children: "Color Presets:" }),
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "flex flex-wrap items-center gap-1.5 pt-0.5", children: presets.map((preset) => {
        const presetTransparent = !preset.value || preset.value === "transparent";
        const active = presetTransparent ? isTransparent : currentColor.toLowerCase() === preset.value.toLowerCase();
        return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(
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
              presetTransparent && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "w-full h-0.5 bg-red-400 rotate-45 transform" }),
              active && !presetTransparent && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
                Check,
                {
                  className: `w-3.5 h-3.5 stroke-3 ${isLightColor(preset.value) ? "text-black" : "text-white"}`
                }
              )
            ]
          },
          preset.value
        );
      }) })
    ] }),
    description && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "text-[10px] text-muted-foreground/75 leading-tight", children: description })
  ] }) });
}
function createColorPickerField(options = {}) {
  const {
    label = "Background Color",
    description = "Pick a color from the palette or enter a HEX code.",
    presets = DEFAULT_PRESETS,
    defaultColor = "transparent"
  } = options;
  return {
    type: "custom",
    label,
    render: ({ value, onChange }) => /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
      ColorPickerFieldRender,
      {
        value,
        onChange,
        label,
        description,
        presets,
        defaultColor
      }
    )
  };
}

// src/fields/image-upload-field.tsx
var import_core6 = require("@puckeditor/core");

// src/ui/button.tsx
var React21 = __toESM(require("react"), 1);
var import_class_variance_authority = require("class-variance-authority");
var import_jsx_runtime18 = require("react/jsx-runtime");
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
        default: "h-9 px-4 py-2 text-sm",
        sm: "h-8 rounded-sm px-3 text-xs",
        lg: "h-11 rounded-sm px-6 text-base",
        xl: "h-14 rounded-sm px-8 text-lg",
        icon: "h-9 w-9 text-sm"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);
var Button = React21.forwardRef(
  ({ className, variant, size, asChild = false, children, ...props }, ref) => {
    const combinedClassName = cn(buttonVariants({ variant, size, className }));
    if (asChild && React21.isValidElement(children)) {
      const child = children;
      return React21.cloneElement(child, {
        ...props,
        ...child.props,
        className: cn(combinedClassName, child.props.className),
        ref
      });
    }
    return /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("button", { className: combinedClassName, ref, ...props, children });
  }
);
Button.displayName = "Button";

// src/fields/image-upload-field.tsx
var import_jsx_runtime19 = require("react/jsx-runtime");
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
  const safeImage = sanitizeMediaUrl(String(value || ""));
  const safeHref = normalizeLinkHref(String(value || ""));
  return /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(import_core6.FieldLabel, { label, icon: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Image, { className: "w-3.5 h-3.5" }), children: /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "space-y-3 pt-1", children: [
    safeImage ? /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "rounded-lg border border-border/80 bg-muted/30 p-2.5 space-y-2.5 shadow-xs", children: [
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", { className: "relative aspect-video w-full rounded-md overflow-hidden bg-black/10 dark:bg-black/40 border border-border/60 flex items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
        "img",
        {
          src: safeImage,
          alt: "Preview",
          className: "w-full h-full object-cover",
          onError: (e) => {
            ;
            e.target.style.opacity = "0.3";
          }
        }
      ) }),
      /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "flex items-center justify-between pt-0.5", children: [
        safeHref && /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(
          "a",
          {
            href: safeHref,
            target: "_blank",
            rel: "noreferrer",
            className: "text-[11px] text-primary hover:underline inline-flex items-center gap-1 font-medium truncate max-w-[180px]",
            children: [
              "View full image ",
              /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(ExternalLink, { className: "w-3 h-3 shrink-0" })
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(
          Button,
          {
            type: "button",
            variant: "ghost",
            size: "sm",
            onClick: handleClear,
            className: "h-7 px-2 text-xs text-destructive hover:bg-destructive/10 hover:text-destructive cursor-pointer shrink-0",
            title: "Remove image",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Trash, { className: "w-3.5 h-3.5 mr-1" }),
              "Remove"
            ]
          }
        )
      ] })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "rounded-lg border-2 border-dashed border-border/80 p-3 text-center bg-muted/20 space-y-1", children: [
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", { className: "w-8 h-8 mx-auto rounded-full  flex items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Image, { className: "w-4 h-4" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("p", { className: "text-xs font-medium text-foreground", children: "No Image Selected" }),
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("p", { className: "text-[11px] text-muted-foreground", children: "Paste an image link" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { className: "space-y-1.5", children: [
      /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
        Input,
        {
          type: "text",
          value: value || "",
          onChange: (e) => onChange(e.target.value),
          placeholder,
          className: "h-8 text-xs bg-background"
        }
      ),
      description && /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("p", { className: "text-[10px] text-muted-foreground/75 leading-tight", children: description })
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
    render: ({ value, onChange }) => /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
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

// src/fields/slider-field.tsx
var import_core7 = require("@puckeditor/core");
var import_jsx_runtime20 = require("react/jsx-runtime");
function SliderFieldRender({
  value,
  onChange,
  label = "Value",
  min = 0,
  max = 100,
  step = 1,
  unit = "",
  description
}) {
  const numValue = typeof value === "number" && !Number.isNaN(value) ? value : 0;
  const handleInputChange = (raw) => {
    if (raw === "") {
      onChange(min);
      return;
    }
    const parsed = Number.parseFloat(raw);
    if (Number.isNaN(parsed)) return;
    onChange(Math.min(Math.max(parsed, min), max));
  };
  return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(import_core7.FieldLabel, { label, children: [
    /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "flex items-center gap-2.5 pt-1", children: [
      /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
        Slider3,
        {
          value: [numValue],
          min,
          max,
          step,
          onValueChange: (vals) => onChange(vals[0]),
          className: "flex-1"
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { className: "flex shrink-0 items-center", children: [
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
          Input,
          {
            type: "number",
            min,
            max,
            step,
            value: numValue,
            onChange: (e) => handleInputChange(e.target.value),
            className: cn("h-7 w-14 text-xs px-2 text-right bg-background", unit && "rounded-r-none")
          }
        ),
        unit && /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { className: "inline-flex h-7 items-center rounded-r-md border border-l-0 border-border bg-muted px-2 text-[10px] font-medium text-muted-foreground", children: unit })
      ] })
    ] }),
    description && /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("p", { className: "mt-1 text-[10px] text-muted-foreground/75 leading-tight", children: description })
  ] });
}
function createSliderField(options = {}) {
  const {
    label = "Value",
    min = 0,
    max = 100,
    step = 1,
    unit = "",
    description
  } = options;
  return {
    type: "custom",
    label,
    render: ({ value, onChange }) => /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
      SliderFieldRender,
      {
        value,
        onChange,
        label,
        min,
        max,
        step,
        unit,
        description
      }
    )
  };
}

// src/components/container/fields.ts
var containerFields = {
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
  contentWidth: createResponsiveSliderField({
    label: "Content Width",
    min: 0,
    max: 1600,
    step: 10,
    unit: "px",
    fallback: 0,
    description: "0 = use Maximum Width preset above"
  }),
  display: {
    type: "radio",
    label: "Layout Display",
    options: [
      { label: "Vertical Stack", value: "block" },
      { label: "Flexible Row", value: "flex" },
      { label: "Grid Columns", value: "grid" }
    ]
  },
  gridColumns: createResponsiveSliderField({
    label: "Columns",
    min: 1,
    max: 12,
    step: 1,
    fallback: 3,
    description: ""
  }),
  gridJustifyItems: {
    type: "select",
    label: "Grid Item Alignment",
    options: [
      { label: "Stretch", value: "stretch" },
      { label: "Start", value: "start" },
      { label: "Center", value: "center" },
      { label: "End", value: "end" }
    ]
  },
  flexDirection: {
    type: "select",
    label: "Direction (Tablet/Desktop, \u2265 768px)",
    options: [
      { label: "Horizontal Row", value: "row" },
      { label: "Vertical Column", value: "column" }
    ]
  },
  flexDirectionMobile: {
    type: "radio",
    label: "Direction (Mobile, < 768px)",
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
  gapPx: createResponsiveSliderField({
    label: "Item Gap",
    min: 0,
    max: 64,
    step: 2,
    unit: "px",
    fallback: 0
  }),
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
      { label: "Lime Luxury Gradient", value: "gradient-lime" },
      { label: "Custom Gradient", value: "gradient-custom" }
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
  gradientFrom: createColorPickerField({
    label: "Gradient Start"
  }),
  gradientTo: createColorPickerField({
    label: "Gradient End"
  }),
  gradientAngle: createSliderField({
    label: "Gradient Angle",
    min: 0,
    max: 360,
    step: 5,
    unit: "deg"
  }),
  borderWidthPx: createResponsiveSliderField({
    label: "Border Width",
    min: 0,
    max: 16,
    step: 1,
    unit: "px",
    fallback: 0,
    description: "0 = no custom border (use Preset Style borders)"
  }),
  borderStyle: {
    type: "select",
    label: "Border Type",
    options: [
      { label: "Solid", value: "solid" },
      { label: "Double", value: "double" },
      { label: "Dashed", value: "dashed" },
      { label: "Dotted", value: "dotted" }
    ]
  },
  borderColor: createColorPickerField({
    label: "Border Color"
  }),
  borderRadiusPx: createResponsiveSliderField({
    label: "Corner Radius",
    min: 0,
    max: 64,
    step: 1,
    unit: "px",
    fallback: 0
  }),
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
  minHeightMode: {
    type: "select",
    label: "Minimum Height",
    options: [
      { label: "None (Auto)", value: "none" },
      { label: "Pixels", value: "px" },
      { label: "Viewport (vh)", value: "vh" }
    ]
  },
  minHeight: createResponsiveSliderField({
    label: "Min Height Value",
    min: 0,
    max: 1200,
    step: 10,
    unit: "px",
    fallback: 0,
    description: "For vh mode, the value is capped at 100vh"
  }),
  contentPosition: {
    type: "radio",
    label: "Content Position",
    options: [
      { label: "Top", value: "top" },
      { label: "Middle", value: "middle" },
      { label: "Bottom", value: "bottom" }
    ]
  },
  paddingMode: {
    type: "radio",
    label: "Padding Mode",
    options: [
      { label: "Preset", value: "preset" },
      { label: "Custom (per-side)", value: "custom" }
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
  paddingLinked: {
    type: "radio",
    label: "Link Sides",
    options: [
      { label: "Linked (all sides)", value: true },
      { label: "Unlinked (per-side)", value: false }
    ]
  },
  paddingTop: createResponsiveSliderField({ label: "Top", min: 0, max: 200, step: 2, unit: "px" }),
  paddingRight: createResponsiveSliderField({ label: "Right", min: 0, max: 200, step: 2, unit: "px" }),
  paddingBottom: createResponsiveSliderField({ label: "Bottom", min: 0, max: 200, step: 2, unit: "px" }),
  paddingLeft: createResponsiveSliderField({ label: "Left", min: 0, max: 200, step: 2, unit: "px" }),
  marginLinked: {
    type: "radio",
    label: "Link Sides",
    options: [
      { label: "Linked (all sides)", value: true },
      { label: "Unlinked (per-side)", value: false }
    ]
  },
  marginTop: createResponsiveSliderField({ label: "Top", min: 0, max: 200, step: 2, unit: "px" }),
  marginRight: createResponsiveSliderField({ label: "Right", min: 0, max: 200, step: 2, unit: "px" }),
  marginBottom: createResponsiveSliderField({ label: "Bottom", min: 0, max: 200, step: 2, unit: "px" }),
  marginLeft: createResponsiveSliderField({ label: "Left", min: 0, max: 200, step: 2, unit: "px" }),
  overflow: {
    type: "radio",
    label: "Overflow",
    options: [
      { label: "Hidden", value: "hidden" },
      { label: "Visible", value: "visible" }
    ]
  },
  zIndex: createSliderField({
    label: "Z-Index",
    min: 0,
    max: 50,
    step: 1
  }),
  contentAlign: {
    type: "radio",
    label: "Text Alignment",
    options: [
      { label: "Left", value: "left" },
      { label: "Center", value: "center" },
      { label: "Right", value: "right" }
    ]
  }
};

// src/components/container/resolve-fields.ts
function containerResolveFields(data, { fields }) {
  const display = data.props.display || "block";
  const resolved = { ...fields };
  if (display === "block") {
    delete resolved.gridColumns;
    delete resolved.gridJustifyItems;
    delete resolved.flexDirection;
    delete resolved.flexDirectionMobile;
    delete resolved.reverseOnMobile;
    delete resolved.flexWrap;
    delete resolved.justifyContent;
    delete resolved.alignItems;
    delete resolved.gapPx;
  } else if (display === "grid") {
    delete resolved.flexDirection;
    delete resolved.flexDirectionMobile;
    delete resolved.reverseOnMobile;
    delete resolved.flexWrap;
  } else if (display === "flex") {
    delete resolved.gridColumns;
    delete resolved.gridJustifyItems;
  }
  if (!data.props.paddingMode || data.props.paddingMode === "preset") {
    delete resolved.paddingLinked;
    delete resolved.paddingTop;
    delete resolved.paddingRight;
    delete resolved.paddingBottom;
    delete resolved.paddingLeft;
  } else {
    delete resolved.paddingY;
    delete resolved.paddingX;
    if (data.props.paddingLinked !== false) {
      delete resolved.paddingRight;
      delete resolved.paddingBottom;
      delete resolved.paddingLeft;
    }
  }
  if (data.props.marginLinked !== false) {
    delete resolved.marginRight;
    delete resolved.marginBottom;
    delete resolved.marginLeft;
  }
  if (!data.props.minHeightMode || data.props.minHeightMode === "none") {
    delete resolved.contentPosition;
  }
  return resolved;
}

// src/components/container/render.tsx
var import_core8 = require("@puckeditor/core");

// src/components/container/helpers.ts
var MAX_WIDTH_CLASS = {
  "full": "max-w-full",
  "7xl": "max-w-7xl",
  "6xl": "max-w-6xl",
  "4xl": "max-w-4xl",
  "2xl": "max-w-2xl"
};
var PADDING_Y_CLASS = {
  "none": "py-0",
  "sm": "py-2 sm:py-3 md:py-4",
  "md": "py-6 sm:py-8 md:py-10 lg:py-12",
  "lg": "py-10 sm:py-12 md:py-16 lg:py-20 xl:py-24",
  "xl": "py-12 sm:py-16 md:py-20 lg:py-24 xl:py-32"
};
var PADDING_X_CLASS = {
  "none": "px-0",
  "sm": "px-3 sm:px-4 md:px-5",
  "md": "px-4 sm:px-6 md:px-8 lg:px-10",
  "lg": "px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20"
};
var VISIBILITY_CLASS = {
  "all": "",
  "hide-mobile": "hidden md:block",
  "hide-desktop": "block md:hidden"
};
var BORDER_PRESET_CLASS = {
  "transparent": "",
  "muted": "bg-muted/40 text-foreground border border-border/40",
  "white": "bg-card text-card-foreground border border-border/80",
  "slate": "bg-[#021024]/90 text-white border border-white/10 backdrop-blur-md shadow-xl",
  "gradient-lime": "bg-linear-to-br from-[#062c2b] to-[#041f1e] text-white border border-lime-500/20 shadow-xl",
  "bordered": "border border-border/80",
  "dashed": "border-2 border-dashed border-border/80"
};
var RADIUS_CLASS = {
  "none": "rounded-none",
  "sm": "rounded-sm",
  "md": "rounded-md",
  "xl": "rounded-xl",
  "2xl": "rounded-2xl"
};
var SHADOW_CLASS = {
  "none": "",
  "sm": "shadow-xs",
  "md": "shadow-md",
  "xl": "shadow-xl"
};
var TEXT_ALIGN_CLASS = {
  "left": "text-left",
  "center": "text-center",
  "right": "text-right"
};
var OVERLAY_CLASS = {
  "none": "",
  "black-20": "bg-black/20",
  "black-40": "bg-black/40",
  "black-60": "bg-black/60",
  "black-80": "bg-black/80",
  "gradient-luxury": "bg-linear-to-t from-black/85 via-black/40 to-black/20"
};
var GAP_CLASS = {
  "0": "gap-0",
  "2": "gap-2",
  "4": "gap-3 sm:gap-4",
  "6": "gap-4 sm:gap-6 md:gap-8",
  "8": "gap-6 sm:gap-8 md:gap-10",
  "12": "gap-8 sm:gap-12 md:gap-16"
};
var JUSTIFY_CLASS = {
  "start": "justify-start",
  "center": "justify-center",
  "end": "justify-end",
  "between": "justify-between"
};
var ITEMS_ALIGN_CLASS = {
  "start": "items-start",
  "center": "items-center",
  "end": "items-end",
  "stretch": "items-stretch"
};
var GRID_JUSTIFY_ITEMS_CLASS = {
  "stretch": "justify-items-stretch",
  "start": "justify-items-start",
  "center": "justify-items-center",
  "end": "justify-items-end"
};
var CONTENT_POSITION_CLASS = {
  "top": "justify-start",
  "middle": "justify-center",
  "bottom": "justify-end"
};
var RESET_INNER_CLASS = "[&_[data-puck-dropzone]_.puck-container]:px-0 [&_[data-puck-dropzone]_.puck-container]:py-1 [&_[data-puck-dropzone]_.puck-container]:max-w-full [&_[data-puck-dropzone]]:w-full [&_[data-puck-dropzone]>*]:min-w-0";

// src/components/container/responsive-style.ts
var pxFormatter2 = (min, max) => (value) => `${clampCssNumber(value, min, max)}px`;
function buildContainerResponsiveStyle(input) {
  const seed = JSON.stringify(input);
  const baseClass = toInstanceClass("alskar-container", input.id, seed);
  const paddingTop = readResponsiveNumber(input.paddingTop, 0);
  const paddingRight = readResponsiveNumber(input.paddingRight, 0);
  const paddingBottom = readResponsiveNumber(input.paddingBottom, 0);
  const paddingLeft = readResponsiveNumber(input.paddingLeft, 0);
  const isCustomPadding = input.paddingMode === "custom";
  const paddingLinked = input.paddingLinked !== false;
  const paddingResolved = paddingLinked ? { top: paddingTop, right: paddingTop, bottom: paddingTop, left: paddingTop } : { top: paddingTop, right: paddingRight, bottom: paddingBottom, left: paddingLeft };
  const marginTop = readResponsiveNumber(input.marginTop, 0);
  const marginRight = readResponsiveNumber(input.marginRight, 0);
  const marginBottom = readResponsiveNumber(input.marginBottom, 0);
  const marginLeft = readResponsiveNumber(input.marginLeft, 0);
  const marginLinked = input.marginLinked !== false;
  const marginResolved = marginLinked ? { top: marginTop, right: marginTop, bottom: marginTop, left: marginTop } : { top: marginTop, right: marginRight, bottom: marginBottom, left: marginLeft };
  const contentWidth = readResponsiveNumber(input.contentWidth, 0);
  const minHeight = readResponsiveNumber(input.minHeight, 0);
  const gapPx = readResponsiveNumber(input.gapPx, 0);
  const borderWidthPx = readResponsiveNumber(input.borderWidthPx, 0);
  const borderRadiusPx = readResponsiveNumber(input.borderRadiusPx, 0);
  const borderActive = Math.max(borderWidthPx.mobile, borderWidthPx.tablet, borderWidthPx.desktop) > 0;
  const responsive = {
    padding: isCustomPadding && [input.paddingTop, input.paddingRight, input.paddingBottom, input.paddingLeft].some(isResponsiveObject),
    margin: [input.marginTop, input.marginRight, input.marginBottom, input.marginLeft].some(isResponsiveObject),
    width: isResponsiveObject(input.contentWidth),
    minHeight: input.minHeightMode !== void 0 && input.minHeightMode !== "none" && isResponsiveObject(input.minHeight),
    gap: input.display !== "block" && isResponsiveObject(input.gapPx),
    borderWidth: borderActive && isResponsiveObject(input.borderWidthPx),
    borderRadius: isResponsiveObject(input.borderRadiusPx) && Math.max(borderRadiusPx.mobile, borderRadiusPx.tablet, borderRadiusPx.desktop) > 0
  };
  const minHeightActive = input.minHeightMode === "px" || input.minHeightMode === "vh" ? Math.max(minHeight.mobile, minHeight.tablet, minHeight.desktop) > 0 : false;
  const cssParts = [];
  if (responsive.padding) {
    cssParts.push(
      buildResponsiveBlockCss(`${baseClass}-p`, [
        { property: "padding-top", values: paddingResolved.top, format: pxFormatter2(0, 200) },
        { property: "padding-right", values: paddingResolved.right, format: pxFormatter2(0, 200) },
        { property: "padding-bottom", values: paddingResolved.bottom, format: pxFormatter2(0, 200) },
        { property: "padding-left", values: paddingResolved.left, format: pxFormatter2(0, 200) }
      ])
    );
  }
  if (responsive.margin) {
    cssParts.push(
      buildResponsiveBlockCss(`${baseClass}-m`, [
        { property: "margin-top", values: marginResolved.top, format: pxFormatter2(0, 200) },
        { property: "margin-right", values: marginResolved.right, format: pxFormatter2(0, 200) },
        { property: "margin-bottom", values: marginResolved.bottom, format: pxFormatter2(0, 200) },
        { property: "margin-left", values: marginResolved.left, format: pxFormatter2(0, 200) }
      ])
    );
  }
  if (responsive.width) {
    cssParts.push(
      buildResponsiveBlockCss(`${baseClass}-w`, [
        {
          property: "max-width",
          values: contentWidth,
          // 0 = no custom width -> unconstrained (100%) instead of a broken max-width: 0
          format: (value) => clampCssNumber(value, 0, 4e3) > 0 ? `${clampCssNumber(value, 0, 4e3)}px` : "100%"
        }
      ])
    );
  }
  if (responsive.minHeight) {
    const isVh = input.minHeightMode === "vh";
    const minFormatter = isVh ? (value) => `${clampCssNumber(value, 0, 100)}vh` : pxFormatter2(0, 1200);
    cssParts.push(
      buildResponsiveBlockCss(`${baseClass}-h`, [
        { property: "min-height", values: minHeight, format: minFormatter }
      ])
    );
  }
  if (responsive.gap) {
    cssParts.push(
      buildResponsiveBlockCss(`${baseClass}-g`, [
        { property: "gap", values: gapPx, format: pxFormatter2(0, 64) }
      ])
    );
  }
  const surfaceDeclarations = [
    ...responsive.borderWidth ? [{ property: "border-width", values: borderWidthPx, format: pxFormatter2(0, 16) }] : [],
    ...responsive.borderRadius ? [{ property: "border-radius", values: borderRadiusPx, format: pxFormatter2(0, 64) }] : []
  ];
  if (surfaceDeclarations.length) {
    cssParts.push(buildResponsiveBlockCss(`${baseClass}-s`, surfaceDeclarations));
  }
  return {
    css: cssParts.filter(Boolean).join("\n"),
    classes: {
      padding: responsive.padding ? `${baseClass}-p` : "",
      margin: responsive.margin ? `${baseClass}-m` : "",
      width: responsive.width ? `${baseClass}-w` : "",
      minHeight: responsive.minHeight ? `${baseClass}-h` : "",
      gap: responsive.gap ? `${baseClass}-g` : "",
      surface: surfaceDeclarations.length ? `${baseClass}-s` : ""
    },
    responsive,
    resolved: {
      padding: {
        top: paddingResolved.top.mobile,
        right: paddingResolved.right.mobile,
        bottom: paddingResolved.bottom.mobile,
        left: paddingResolved.left.mobile
      },
      margin: {
        top: marginResolved.top.mobile,
        right: marginResolved.right.mobile,
        bottom: marginResolved.bottom.mobile,
        left: marginResolved.left.mobile
      },
      contentWidth: contentWidth.desktop,
      minHeight: minHeight.desktop,
      gapPx: gapPx.desktop,
      borderWidthPx: borderWidthPx.desktop,
      borderRadiusPx: borderRadiusPx.desktop
    },
    minHeightActive,
    borderActive
  };
}

// src/components/container/render.tsx
var import_jsx_runtime21 = require("react/jsx-runtime");
var renderContainer = (props) => {
  const {
    id,
    widthMode = "full-bleed",
    maxWidth = "7xl",
    contentWidth = 0,
    display = "block",
    gridColumns = 3,
    gridJustifyItems = "stretch",
    flexDirection = "row",
    flexDirectionMobile = "column",
    reverseOnMobile = false,
    visibility = "all",
    flexWrap = "wrap",
    justifyContent = "start",
    alignItems = "stretch",
    gap = "6",
    gapPx,
    backgroundColor = "transparent",
    backgroundImage = "",
    backgroundOverlay = "none",
    backgroundSize = "cover",
    backgroundPosition = "center",
    background = "transparent",
    gradientFrom = "",
    gradientTo = "",
    gradientAngle = 135,
    paddingMode = "preset",
    paddingY = "md",
    paddingX = "md",
    paddingLinked = true,
    paddingTop,
    paddingRight,
    paddingBottom,
    paddingLeft,
    marginLinked = true,
    marginTop = 0,
    marginRight = 0,
    marginBottom = 0,
    marginLeft = 0,
    minHeightMode = "none",
    minHeight = 0,
    contentPosition = "middle",
    borderWidthPx = 0,
    borderStyle = "solid",
    borderColor = "",
    borderRadius = "none",
    borderRadiusPx,
    overflow = "hidden",
    zIndex = 0,
    shadow = "none",
    contentAlign = "left"
  } = props;
  const maxWClass = MAX_WIDTH_CLASS[maxWidth] || "max-w-7xl";
  const pyClass = PADDING_Y_CLASS[paddingY] || "py-6 sm:py-8 md:py-10";
  const pxClass = PADDING_X_CLASS[paddingX] || "px-4 sm:px-6 md:px-8";
  const isCustomPadding = paddingMode === "custom";
  const responsiveStyle = buildContainerResponsiveStyle({
    id,
    display,
    gapPx,
    borderWidthPx,
    borderRadiusPx,
    minHeightMode,
    contentWidth,
    minHeight,
    paddingMode,
    paddingLinked,
    paddingTop,
    paddingRight,
    paddingBottom,
    paddingLeft,
    marginLinked,
    marginTop,
    marginRight,
    marginBottom,
    marginLeft
  });
  const { responsive, classes, resolved } = responsiveStyle;
  const contentWidthStyle = !responsive.width && resolved.contentWidth > 0 ? { maxWidth: `${resolved.contentWidth}px` } : void 0;
  const paddingStyle = isCustomPadding && !responsive.padding ? {
    padding: `${resolved.padding.top || 0}px ${resolved.padding.right || 0}px ${resolved.padding.bottom || 0}px ${resolved.padding.left || 0}px`
  } : {};
  const marginStyle = responsive.margin ? {} : marginLinked === false ? {
    margin: `${resolved.margin.top || 0}px ${resolved.margin.right || 0}px ${resolved.margin.bottom || 0}px ${resolved.margin.left || 0}px`
  } : resolved.margin.top ? { margin: `${resolved.margin.top}px` } : {};
  const minHeightStyle = responsive.minHeight ? {} : minHeightMode === "px" && resolved.minHeight > 0 ? { minHeight: `${resolved.minHeight}px` } : minHeightMode === "vh" && resolved.minHeight > 0 ? { minHeight: `${Math.min(100, resolved.minHeight)}vh` } : {};
  const isMinHeightActive = responsiveStyle.minHeightActive;
  const visibilityClass = VISIBILITY_CLASS[visibility] || "";
  const borderPresetClass = BORDER_PRESET_CLASS[background] || "";
  const customBorderStyle = responsiveStyle.borderActive ? responsive.borderWidth ? {
    borderStyle,
    borderColor: borderColor || "var(--border)"
  } : {
    border: `${resolved.borderWidthPx}px ${borderStyle} ${borderColor || "var(--border)"}`
  } : {};
  const borderRadiusStyle = !responsive.borderRadius && resolved.borderRadiusPx > 0 ? { borderRadius: `${resolved.borderRadiusPx}px` } : {};
  const radiusClass = RADIUS_CLASS[borderRadius] || "rounded-none";
  const shadowClass = SHADOW_CLASS[shadow] || "";
  const alignClass = TEXT_ALIGN_CLASS[contentAlign] || "text-left";
  const overlayClass = OVERLAY_CLASS[backgroundOverlay] || "";
  const customStyle = {};
  if (backgroundColor && backgroundColor !== "transparent") {
    customStyle.backgroundColor = backgroundColor;
  }
  if (background === "gradient-custom") {
    const gradientAngleSafe = Math.max(0, Math.min(360, Number(gradientAngle) || 135));
    customStyle.backgroundImage = `linear-gradient(${gradientAngleSafe}deg, ${safeColorOr(
      gradientFrom,
      "#0f172a"
    )}, ${safeColorOr(gradientTo, "#22c55e")})`;
  }
  if (backgroundImage) {
    const safeBackgroundImage = sanitizeCssUrl(backgroundImage);
    if (safeBackgroundImage) {
      customStyle.backgroundImage = `url("${safeBackgroundImage}")`;
      customStyle.backgroundSize = backgroundSize || "cover";
      customStyle.backgroundPosition = backgroundPosition || "center";
      customStyle.backgroundRepeat = "no-repeat";
    }
  }
  const overflowClass = overflow === "visible" ? "overflow-visible" : "overflow-hidden";
  const zIndexStyle = zIndex ? { zIndex } : {};
  const contentPositionClass = CONTENT_POSITION_CLASS[contentPosition] || "justify-center";
  const gapClass = GAP_CLASS[gap] || "gap-4 sm:gap-6";
  const flexWrapClass = flexWrap === "nowrap" ? "flex-nowrap" : "flex-wrap";
  const justifyClass = JUSTIFY_CLASS[justifyContent] || "justify-start";
  const itemsAlignClass = ITEMS_ALIGN_CLASS[alignItems] || "items-stretch";
  const gridJustifyItemsClass = GRID_JUSTIFY_ITEMS_CLASS[gridJustifyItems] || "justify-items-stretch";
  let layoutClass = "w-full";
  const dropZoneStyle = {};
  if (gapPx !== void 0 && display !== "block" && !responsive.gap) {
    dropZoneStyle.gap = `${resolved.gapPx}px`;
  }
  if (display === "grid") {
    const cols = readResponsiveNumber(gridColumns, 3);
    layoutClass = `grid w-full ${responsiveGridColsClass(cols)} ${gridJustifyItemsClass} ${gapClass}`;
    if (justifyContent !== "start") layoutClass += ` ${justifyClass}`;
  } else if (display === "flex") {
    const isDesktopRow = flexDirection === "row";
    const mobDir = flexDirectionMobile === "same" ? flexDirection : flexDirectionMobile;
    const mobileDirClass = mobDir === "column" ? reverseOnMobile ? "flex-col-reverse" : "flex-col" : reverseOnMobile ? "flex-row-reverse" : "flex-row";
    const desktopDirClass = isDesktopRow ? "md:flex-row" : "md:flex-col";
    const childWidthClass = "[&>*]:w-auto";
    layoutClass = `flex ${mobileDirClass} ${desktopDirClass} ${flexWrapClass} ${justifyClass} ${itemsAlignClass} ${gapClass} ${childWidthClass} w-full`;
  }
  if (widthMode === "contained") {
    return /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(import_jsx_runtime21.Fragment, { children: [
      responsiveStyle.css && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("style", { children: responsiveStyle.css }),
      /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
        "div",
        {
          style: { ...marginStyle },
          className: `w-full mx-auto px-4 sm:px-6 ${isCustomPadding ? "py-0" : pyClass} ${visibilityClass} ${classes.margin}`,
          children: /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(
            "div",
            {
              style: { ...customStyle, ...paddingStyle, ...customBorderStyle, ...borderRadiusStyle, ...minHeightStyle, ...zIndexStyle },
              className: `w-full mx-auto relative ${overflowClass} ${maxWClass} ${borderPresetClass} ${isCustomPadding ? "" : `${pxClass} ${pyClass}`} ${radiusClass} ${shadowClass} ${alignClass} ${isMinHeightActive ? "flex flex-col" : ""} ${classes.padding} ${classes.minHeight} ${classes.surface} ${RESET_INNER_CLASS} transition-all`,
              children: [
                backgroundImage && overlayClass && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { className: `absolute inset-0 z-0 pointer-events-none ${overlayClass}` }),
                /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
                  "div",
                  {
                    className: `relative z-1 w-full ${isMinHeightActive ? `flex grow flex-col ${contentPositionClass}` : ""}`,
                    children: /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
                      import_core8.DropZone,
                      {
                        zone: "default",
                        disallow: ["Hero"],
                        className: `${layoutClass} ${classes.gap}`,
                        style: dropZoneStyle
                      }
                    )
                  }
                )
              ]
            }
          )
        }
      )
    ] });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(import_jsx_runtime21.Fragment, { children: [
    responsiveStyle.css && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("style", { children: responsiveStyle.css }),
    /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(
      "section",
      {
        style: { ...customStyle, ...paddingStyle, ...customBorderStyle, ...borderRadiusStyle, ...minHeightStyle, ...zIndexStyle, ...marginStyle },
        className: `w-full relative flex flex-col ${overflowClass} ${borderPresetClass} ${isCustomPadding ? "py-0" : pyClass} ${radiusClass} ${shadowClass} ${visibilityClass} ${classes.padding} ${classes.minHeight} ${classes.margin} ${classes.surface} transition-all`,
        children: [
          backgroundImage && overlayClass && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("div", { className: `absolute inset-0 z-0 pointer-events-none ${overlayClass}` }),
          /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
            "div",
            {
              style: { ...contentWidthStyle },
              className: `w-full mx-auto relative z-1 ${isMinHeightActive ? `flex grow flex-col ${contentPositionClass}` : ""} ${maxWClass} ${isCustomPadding ? "" : pxClass} ${alignClass} ${classes.width} ${RESET_INNER_CLASS}`,
              children: /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
                import_core8.DropZone,
                {
                  zone: "default",
                  disallow: ["Hero"],
                  className: `${layoutClass} ${classes.gap}`,
                  style: dropZoneStyle
                }
              )
            }
          )
        ]
      }
    )
  ] });
};

// src/components/container/index.tsx
var import_jsx_runtime22 = require("react/jsx-runtime");
var Container = {
  label: "Container",
  fields: containerFields,
  resolveFields: containerResolveFields,
  renderFields: ({ fields }) => /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)(import_jsx_runtime22.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(import_core9.FieldTab, { label: "Content", children: /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)(import_core9.FieldGroup, { label: "Layout", children: [
      fields.display,
      fields.gridColumns,
      fields.gridJustifyItems,
      fields.flexDirection,
      fields.flexDirectionMobile,
      fields.flexWrap,
      fields.justifyContent,
      fields.alignItems,
      fields.gapPx,
      fields.contentAlign
    ] }) }),
    /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)(import_core9.FieldTab, { label: "Style", children: [
      fields.background,
      fields.backgroundColor,
      fields.backgroundImage,
      fields.backgroundOverlay,
      fields.backgroundSize,
      fields.backgroundPosition,
      /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)(import_core9.FieldGroup, { label: "Custom Gradient", children: [
        fields.gradientFrom,
        fields.gradientTo,
        fields.gradientAngle
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)(import_core9.FieldGroup, { label: "Border", children: [
        fields.borderWidthPx,
        fields.borderStyle,
        fields.borderColor,
        fields.borderRadiusPx
      ] }),
      fields.shadow
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)(import_core9.FieldTab, { label: "Advanced", children: [
      /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)(import_core9.FieldGroup, { label: "Width", children: [
        fields.widthMode,
        fields.maxWidth,
        fields.contentWidth
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)(import_core9.FieldGroup, { label: "Height", children: [
        fields.minHeightMode,
        fields.minHeight,
        fields.contentPosition
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)(import_core9.FieldGroup, { label: "Padding", children: [
        fields.paddingMode,
        fields.paddingY,
        fields.paddingX,
        fields.paddingLinked,
        fields.paddingTop,
        fields.paddingRight,
        fields.paddingBottom,
        fields.paddingLeft
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)(import_core9.FieldGroup, { label: "Margin", children: [
        fields.marginLinked,
        fields.marginTop,
        fields.marginRight,
        fields.marginBottom,
        fields.marginLeft
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)(import_core9.FieldGroup, { label: "Positioning", children: [
        fields.overflow,
        fields.zIndex,
        fields.visibility,
        fields.reverseOnMobile
      ] })
    ] })
  ] }),
  defaultProps: {
    widthMode: "full-bleed",
    maxWidth: "7xl",
    contentWidth: 0,
    display: "block",
    gridColumns: 3,
    gridJustifyItems: "stretch",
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
    gradientFrom: "",
    gradientTo: "",
    gradientAngle: 135,
    paddingMode: "preset",
    paddingY: "md",
    paddingX: "md",
    paddingLinked: true,
    marginLinked: true,
    marginTop: 0,
    minHeightMode: "none",
    minHeight: 0,
    contentPosition: "middle",
    borderWidthPx: 0,
    borderStyle: "solid",
    borderColor: "",
    borderRadius: "none",
    overflow: "hidden",
    zIndex: 0,
    shadow: "none",
    contentAlign: "left"
  },
  render: renderContainer
};

// src/components/heading.tsx
var import_core11 = require("@puckeditor/core");

// src/typography.ts
var FONT_SIZE_CLASSES = {
  sm: "text-sm",
  base: "text-base",
  lg: "text-lg",
  xl: "text-xl",
  "2xl": "text-2xl",
  "3xl": "text-3xl",
  "4xl": "text-4xl",
  "5xl": "text-5xl",
  "6xl": "text-6xl",
  "7xl": "text-7xl",
  "8xl": "text-8xl",
  "9xl": "text-9xl"
};
var FONT_SIZE_MD_CLASSES = {
  sm: "md:text-sm",
  base: "md:text-base",
  lg: "md:text-lg",
  xl: "md:text-xl",
  "2xl": "md:text-2xl",
  "3xl": "md:text-3xl",
  "4xl": "md:text-4xl",
  "5xl": "md:text-5xl",
  "6xl": "md:text-6xl",
  "7xl": "md:text-7xl",
  "8xl": "md:text-8xl",
  "9xl": "md:text-9xl"
};
var FONT_SIZE_XL_CLASSES = {
  sm: "xl:text-sm",
  base: "xl:text-base",
  lg: "xl:text-lg",
  xl: "xl:text-xl",
  "2xl": "xl:text-2xl",
  "3xl": "xl:text-3xl",
  "4xl": "xl:text-4xl",
  "5xl": "xl:text-5xl",
  "6xl": "xl:text-6xl",
  "7xl": "xl:text-7xl",
  "8xl": "xl:text-8xl",
  "9xl": "xl:text-9xl"
};
function typographyFontSizeClass(typo) {
  if (!typo) return "";
  const desktop = typo.fontSizeDesktop || typo.fontSize || "";
  const tablet = typo.fontSizeTablet || desktop;
  const mobile = typo.fontSizeMobile || tablet;
  if (!desktop && !tablet && !mobile) return "";
  const classes = [FONT_SIZE_CLASSES[mobile]];
  if (tablet && tablet !== mobile) classes.push(FONT_SIZE_MD_CLASSES[tablet]);
  if (desktop && desktop !== tablet) classes.push(FONT_SIZE_XL_CLASSES[desktop]);
  return classes.filter(Boolean).join(" ");
}
var FONT_FAMILY_CLASSES = {
  "": "",
  sans: "font-sans",
  serif: "font-serif",
  mono: "font-mono"
};
var FONT_WEIGHT_CLASSES = {
  "": "",
  thin: "font-thin",
  extralight: "font-extralight",
  light: "font-light",
  normal: "font-normal",
  medium: "font-medium",
  semibold: "font-semibold",
  bold: "font-bold",
  extrabold: "font-extrabold",
  black: "font-black"
};
var TEXT_TRANSFORM_CLASSES = {
  "": "",
  none: "",
  uppercase: "uppercase",
  lowercase: "lowercase",
  capitalize: "capitalize"
};
var FONT_STYLE_CLASSES = {
  "": "",
  normal: "",
  italic: "italic"
};
var TEXT_DECORATION_CLASSES = {
  "": "",
  none: "",
  underline: "underline",
  overline: "overline",
  "line-through": "line-through"
};
var LETTER_SPACING_CLASSES = {
  "": "",
  tighter: "tracking-tighter",
  tight: "tracking-tight",
  normal: "",
  wide: "tracking-wide",
  wider: "tracking-wider",
  widest: "tracking-widest"
};
var LINE_HEIGHT_CLASSES = {
  "": "",
  none: "leading-none",
  tight: "leading-tight",
  snug: "leading-snug",
  normal: "",
  relaxed: "leading-relaxed",
  loose: "leading-loose"
};
function isTypographyEmpty(typo) {
  if (!typo) return true;
  return Object.values(typo).every((value) => !value);
}
function typographyClassNames(typo) {
  if (!typo) return [];
  const classes = [];
  const fontFamily = FONT_FAMILY_CLASSES[typo.fontFamily || ""];
  const fontWeight = FONT_WEIGHT_CLASSES[typo.fontWeight || ""];
  const textTransform = TEXT_TRANSFORM_CLASSES[typo.textTransform || ""];
  const fontStyle = FONT_STYLE_CLASSES[typo.fontStyle || ""];
  const textDecoration = TEXT_DECORATION_CLASSES[typo.textDecoration || ""];
  const letterSpacing = LETTER_SPACING_CLASSES[typo.letterSpacing || ""];
  const lineHeight = LINE_HEIGHT_CLASSES[typo.lineHeight || ""];
  if (fontFamily) classes.push(fontFamily);
  if (typo.fontSize) classes.push(FONT_SIZE_CLASSES[typo.fontSize]);
  if (fontWeight) classes.push(fontWeight);
  if (textTransform) classes.push(textTransform);
  if (fontStyle) classes.push(fontStyle);
  if (textDecoration) classes.push(textDecoration);
  if (letterSpacing) classes.push(letterSpacing);
  if (lineHeight) classes.push(lineHeight);
  return classes;
}

// src/fields/typography-field.tsx
var import_react5 = require("react");
var import_core10 = require("@puckeditor/core");
var import_jsx_runtime23 = require("react/jsx-runtime");
var FONT_SIZE_PRESETS = [
  { label: "Small", value: "sm" },
  { label: "Base (16px)", value: "base" },
  { label: "Large (18px)", value: "lg" },
  { label: "XL (20px)", value: "xl" },
  { label: "2XL (24px)", value: "2xl" },
  { label: "3XL (30px)", value: "3xl" },
  { label: "4XL (36px)", value: "4xl" },
  { label: "5XL (48px)", value: "5xl" },
  { label: "6XL (60px)", value: "6xl" },
  { label: "7XL (72px)", value: "7xl" },
  { label: "8XL (96px)", value: "8xl" },
  { label: "9XL (128px)", value: "9xl" }
];
function TypoSelect({
  value,
  onChange,
  options,
  ariaLabel
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
    "select",
    {
      value,
      "aria-label": ariaLabel,
      onChange: (e) => onChange(e.target.value),
      className: cn(
        "h-8 w-full rounded-md border border-border bg-background px-2 text-xs text-foreground",
        "cursor-pointer outline-none focus-visible:ring-1 focus-visible:ring-ring"
      ),
      children: options.map((option) => /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("option", { value: option.value, children: option.label }, option.value))
    }
  );
}
function Row({ label, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { className: "flex items-center gap-2", children: [
    /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { className: "w-24 shrink-0 text-[10px] font-medium text-muted-foreground", children: label }),
    children
  ] });
}
function TypographyControls({
  value,
  onChange,
  responsiveSize
}) {
  const classes = typographyClassNames(value);
  const sizeOptions = [
    { label: "Default", value: "" },
    ...FONT_SIZE_PRESETS
  ];
  return /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { className: "flex flex-col gap-2", children: [
    /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
      "div",
      {
        className: cn(
          "flex h-12 items-center justify-center rounded-md border border-border bg-muted/30",
          classes
        ),
        children: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { className: "text-foreground", children: "Aa Bb Cc" })
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Row, { label: "Family", children: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
      TypoSelect,
      {
        ariaLabel: "Font family",
        value: value.fontFamily || "",
        onChange: (fontFamily) => onChange({ ...value, fontFamily }),
        options: [
          { label: "Default", value: "" },
          { label: "Sans Serif", value: "sans" },
          { label: "Serif", value: "serif" },
          { label: "Monospace", value: "mono" }
        ]
      }
    ) }),
    responsiveSize ? /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(import_jsx_runtime23.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Row, { label: "Size (Desktop)", children: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
        TypoSelect,
        {
          ariaLabel: "Font size desktop",
          value: value.fontSizeDesktop || "",
          onChange: (v) => onChange({ ...value, fontSizeDesktop: v || void 0 }),
          options: sizeOptions
        }
      ) }),
      /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Row, { label: "Size (Tablet)", children: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
        TypoSelect,
        {
          ariaLabel: "Font size tablet",
          value: value.fontSizeTablet || "",
          onChange: (v) => onChange({ ...value, fontSizeTablet: v || void 0 }),
          options: [{ label: "Same as Desktop", value: "" }, ...FONT_SIZE_PRESETS]
        }
      ) }),
      /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Row, { label: "Size (Mobile)", children: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
        TypoSelect,
        {
          ariaLabel: "Font size mobile",
          value: value.fontSizeMobile || "",
          onChange: (v) => onChange({ ...value, fontSizeMobile: v || void 0 }),
          options: [{ label: "Same as Tablet / Desktop", value: "" }, ...FONT_SIZE_PRESETS]
        }
      ) })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Row, { label: "Size", children: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
      TypoSelect,
      {
        ariaLabel: "Font size",
        value: value.fontSize || "",
        onChange: (fontSize) => onChange({ ...value, fontSize }),
        options: sizeOptions
      }
    ) }),
    /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Row, { label: "Weight", children: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
      TypoSelect,
      {
        ariaLabel: "Font weight",
        value: value.fontWeight || "",
        onChange: (fontWeight) => onChange({ ...value, fontWeight }),
        options: [
          { label: "Default", value: "" },
          { label: "Thin (100)", value: "thin" },
          { label: "Extra Light (200)", value: "extralight" },
          { label: "Light (300)", value: "light" },
          { label: "Normal (400)", value: "normal" },
          { label: "Medium (500)", value: "medium" },
          { label: "Semi Bold (600)", value: "semibold" },
          { label: "Bold (700)", value: "bold" },
          { label: "Extra Bold (800)", value: "extrabold" },
          { label: "Black (900)", value: "black" }
        ]
      }
    ) }),
    /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Row, { label: "Transform", children: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
      TypoSelect,
      {
        ariaLabel: "Text transform",
        value: value.textTransform || "",
        onChange: (textTransform) => onChange({ ...value, textTransform }),
        options: [
          { label: "Default", value: "" },
          { label: "None", value: "none" },
          { label: "UPPERCASE", value: "uppercase" },
          { label: "lowercase", value: "lowercase" },
          { label: "Capitalize", value: "capitalize" }
        ]
      }
    ) }),
    /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Row, { label: "Style", children: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
      TypoSelect,
      {
        ariaLabel: "Font style",
        value: value.fontStyle || "",
        onChange: (fontStyle) => onChange({ ...value, fontStyle }),
        options: [
          { label: "Default", value: "" },
          { label: "Normal", value: "normal" },
          { label: "Italic", value: "italic" }
        ]
      }
    ) }),
    /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Row, { label: "Decoration", children: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
      TypoSelect,
      {
        ariaLabel: "Text decoration",
        value: value.textDecoration || "",
        onChange: (textDecoration) => onChange({ ...value, textDecoration }),
        options: [
          { label: "Default", value: "" },
          { label: "None", value: "none" },
          { label: "Underline", value: "underline" },
          { label: "Overline", value: "overline" },
          { label: "Line Through", value: "line-through" }
        ]
      }
    ) }),
    /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Row, { label: "Letter Spacing", children: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
      TypoSelect,
      {
        ariaLabel: "Letter spacing",
        value: value.letterSpacing || "",
        onChange: (letterSpacing) => onChange({ ...value, letterSpacing }),
        options: [
          { label: "Default", value: "" },
          { label: "Tighter", value: "tighter" },
          { label: "Tight", value: "tight" },
          { label: "Normal", value: "normal" },
          { label: "Wide", value: "wide" },
          { label: "Wider", value: "wider" },
          { label: "Widest", value: "widest" }
        ]
      }
    ) }),
    /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(Row, { label: "Line Height", children: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
      TypoSelect,
      {
        ariaLabel: "Line height",
        value: value.lineHeight || "",
        onChange: (lineHeight) => onChange({ ...value, lineHeight }),
        options: [
          { label: "Default", value: "" },
          { label: "None (1)", value: "none" },
          { label: "Tight (1.25)", value: "tight" },
          { label: "Snug (1.375)", value: "snug" },
          { label: "Normal (1.5)", value: "normal" },
          { label: "Relaxed (1.625)", value: "relaxed" },
          { label: "Loose (2)", value: "loose" }
        ]
      }
    ) })
  ] });
}
function TypographyFieldRender({
  value,
  onChange,
  label = "Typography",
  responsiveSize
}) {
  const typo = value || {};
  const [expanded, setExpanded] = (0, import_react5.useState)(false);
  const activeCount = Object.values(typo).filter(Boolean).length;
  const patch = (next) => {
    onChange({ ...next });
  };
  const reset = () => {
    onChange({});
    setExpanded(false);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(import_core10.FieldLabel, { label, children: /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("div", { className: "pt-1", children: [
    /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(
      "div",
      {
        role: "group",
        className: cn(
          "flex items-center justify-between gap-2 rounded-md border border-border bg-background px-2.5 h-8",
          expanded && "border-ring"
        ),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(
            "button",
            {
              type: "button",
              onClick: () => setExpanded((prev) => !prev),
              "aria-expanded": expanded,
              className: "flex flex-1 items-center gap-2 text-left text-xs text-foreground outline-none",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
                  ChevronDown,
                  {
                    size: 12,
                    className: cn("shrink-0 text-muted-foreground transition-transform", expanded && "rotate-180"),
                    "aria-hidden": "true"
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("span", { children: [
                  isTypographyEmpty(typo) ? "Default" : "Custom",
                  activeCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)("span", { className: "ml-1.5 text-[10px] text-muted-foreground", children: [
                    "(",
                    activeCount,
                    " setting",
                    activeCount > 1 ? "s" : "",
                    ")"
                  ] })
                ] })
              ]
            }
          ),
          !isTypographyEmpty(typo) && /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
            "button",
            {
              type: "button",
              onClick: reset,
              title: "Reset typography",
              "aria-label": "Reset typography",
              className: "shrink-0 text-muted-foreground transition-colors hover:text-foreground",
              children: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(RotateCcw, { size: 12, "aria-hidden": "true" })
            }
          )
        ]
      }
    ),
    expanded && /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { className: "mt-2", children: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(TypographyControls, { value: typo, onChange: patch, responsiveSize }) })
  ] }) });
}
function createTypographyField(options = {}) {
  return {
    type: "custom",
    label: options.label || "Typography",
    render: ({ value, onChange }) => /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
      TypographyFieldRender,
      {
        value,
        onChange,
        label: options.label || "Typography",
        responsiveSize: options.responsiveSize
      }
    )
  };
}

// src/components/heading.tsx
var import_jsx_runtime24 = require("react/jsx-runtime");
var TEXT_SIZE_PX = {
  sm: 14,
  base: 16,
  lg: 18,
  xl: 20,
  "2xl": 24,
  "3xl": 30,
  "4xl": 36,
  "5xl": 48,
  "6xl": 60,
  "7xl": 72,
  "8xl": 96,
  "9xl": 128
};
function legacyTypography(props) {
  const typo = {};
  const legacySize = (value) => {
    const preset = value && value !== "default" ? value.replace(/^text-/, "") : void 0;
    return preset && preset in TEXT_SIZE_PX ? preset : void 0;
  };
  const fontSize = legacySize(props.textSize);
  const fontSizeDesktop = legacySize(props.textSizeDesktop);
  const fontSizeTablet = legacySize(props.textSizeTablet);
  const fontSizeMobile = legacySize(props.textSizeMobile);
  if (fontSize) typo.fontSize = fontSize;
  if (fontSizeDesktop) typo.fontSizeDesktop = fontSizeDesktop;
  if (fontSizeTablet) typo.fontSizeTablet = fontSizeTablet;
  if (fontSizeMobile) typo.fontSizeMobile = fontSizeMobile;
  if (props.fontWeight) typo.fontWeight = props.fontWeight.replace(/^font-/, "");
  if (props.textTransform && props.textTransform !== "none") typo.textTransform = props.textTransform;
  if (props.fontStyle === "italic") typo.fontStyle = "italic";
  if (props.textDecoration && props.textDecoration !== "none") typo.textDecoration = props.textDecoration;
  if (props.letterSpacing) typo.letterSpacing = props.letterSpacing.replace(/^tracking-/, "");
  return typo;
}
var Heading = {
  label: "Heading",
  fields: {
    text: {
      type: "textarea",
      label: "Heading Text",
      // Inline editing: klik teks langsung di canvas (Puck InlineTextField)
      contentEditable: true,
      placeholder: "A Stunning Heading"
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
    typography: createTypographyField({
      label: "Typography",
      responsiveSize: true
    }),
    fluidSize: {
      type: "radio",
      label: "Size Behaviour",
      options: [
        { label: "Fixed (per-device)", value: false },
        { label: "Fluid (auto-shrink)", value: true }
      ]
    },
    wordSpacing: {
      type: "number",
      label: "Word Spacing (px)",
      min: -20,
      max: 100,
      step: 1
    },
    // Text stroke
    textStrokeWidth: {
      type: "number",
      label: "Stroke Width (px)",
      min: 0,
      max: 10,
      step: 0.5
    },
    textStrokeColor: createColorPickerField({
      label: "Stroke Color",
      presets: TEXT_COLOR_PRESETS
    }),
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
  renderFields: ({ fields }) => /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_jsx_runtime24.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_core11.FieldTab, { label: "Content", children: [
      fields.text,
      fields.level
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_core11.FieldTab, { label: "Style", children: [
      fields.style,
      fields.color,
      fields.align,
      fields.accentBar,
      fields.typography,
      fields.fluidSize,
      /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_core11.FieldGroup, { label: "Word Spacing & Stroke", children: [
        fields.wordSpacing,
        fields.textStrokeWidth,
        fields.textStrokeColor
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_core11.FieldTab, { label: "Advanced", children: [
      fields.maxWidth,
      fields.paddingY
    ] })
  ] }),
  defaultProps: {
    text: "A Stunning Heading",
    level: "h2",
    color: "",
    align: "center",
    style: "default",
    accentBar: "gradient",
    maxWidth: "4xl",
    paddingY: "md",
    typography: {},
    fluidSize: false,
    wordSpacing: 0,
    textStrokeWidth: 0,
    textStrokeColor: ""
  },
  render: (props) => {
    const {
      text,
      title,
      level = "h2",
      size,
      color = "",
      align = "center",
      style = "default",
      accentBar = "gradient",
      maxWidth = "4xl",
      paddingY = "md",
      fluidSize = false,
      wordSpacing = 0,
      textStrokeWidth = 0,
      textStrokeColor = ""
    } = props;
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
    const isCustomColor = Boolean(color && color !== "transparent");
    const customTextStyle = isCustomColor ? { color } : {};
    const headingStyleClass = {
      "default": isCustomColor ? "font-bold tracking-tight" : "text-foreground font-bold tracking-tight",
      "gradient-lime": isCustomColor ? "font-bold tracking-tight" : "text-transparent bg-clip-text bg-gradient-to-r from-slate-900 via-lime-600 to-lime-500 dark:from-white dark:via-lime-200 dark:to-lime-500 font-bold tracking-tight",
      "outline": "text-transparent font-extrabold tracking-tight [-webkit-text-stroke:2px_var(--color-lime-500)]",
      "muted": isCustomColor ? "font-semibold tracking-tight" : "text-muted-foreground font-semibold tracking-tight"
    };
    const headingSizeClass = {
      h1: "text-4xl sm:text-5xl md:text-6xl lg:text-7xl",
      h2: "text-3xl sm:text-4xl md:text-5xl",
      h3: "text-2xl sm:text-3xl md:text-4xl",
      h4: "text-xl sm:text-2xl md:text-3xl",
      h5: "text-lg sm:text-xl md:text-2xl",
      h6: "text-base sm:text-lg md:text-xl"
    };
    const typo = { ...legacyTypography(props), ...props.typography || {} };
    const desktopSize = typo.fontSizeDesktop || typo.fontSize;
    const fluidSizeStyle = {};
    if (fluidSize && desktopSize) {
      const maxPx = TEXT_SIZE_PX[desktopSize] || 48;
      const minPx = Math.max(16, Math.round(maxPx * 0.5));
      const vw = Math.round(maxPx / 1280 * 1e3) / 10;
      fluidSizeStyle.fontSize = `clamp(${minPx}px, ${vw}vw, ${maxPx}px)`;
    }
    const sizeClass = typographyFontSizeClass(typo);
    const selectedSizeClass = sizeClass || headingSizeClass[currentLevel] || "text-3xl sm:text-4xl md:text-5xl";
    const typographyClasses = typographyClassNames({ ...typo, fontSize: "" });
    const typographyStyle = {
      ...customTextStyle,
      ...fluidSizeStyle,
      ...wordSpacing ? { wordSpacing: `${wordSpacing}px` } : {},
      ...textStrokeWidth ? {
        // Clamp width and validate the color so input can't inject CSS.
        WebkitTextStroke: `${Math.max(0, Number(textStrokeWidth) || 0)}px ${safeColorOr(
          textStrokeColor,
          "currentColor"
        )}`
      } : {}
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
    const selectedStyleClass = headingStyleClass[style] || "text-foreground font-bold tracking-tight";
    const selectedAlignClass = alignClass[align] || "text-center";
    const selectedAlignBarClass = alignBarClass[align] || "mx-auto";
    const selectedMaxWClass = maxWClass[maxWidth] || "max-w-4xl";
    const selectedPyClass = pyClass[paddingY] || "py-4 sm:py-6";
    return /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: `w-full ${selectedPyClass}`, children: /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: `mx-auto px-4 sm:px-6 ${selectedMaxWClass} ${selectedAlignClass}`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
        HeadingTag,
        {
          style: typographyStyle,
          className: cn(
            selectedSizeClass,
            selectedStyleClass,
            typographyClasses,
            "whitespace-pre-line transition-all"
          ),
          children: headingText
        }
      ),
      accentBar !== "none" && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
        "div",
        {
          className: `mt-4 h-1 max-w-xs rounded-full ${accentBar === "gradient" ? "bg-gradient-to-r from-transparent via-lime-500 to-transparent" : "bg-lime-500"} ${selectedAlignBarClass}`,
          "aria-hidden": "true"
        }
      )
    ] }) });
  }
};

// src/components/rich-text.tsx
var React26 = __toESM(require("react"), 1);
var import_react_dom = require("react-dom");
var import_core12 = require("@puckeditor/core");
var import_extension_color = require("@tiptap/extension-color");
var import_extension_text_style = require("@tiptap/extension-text-style");
var import_jsx_runtime25 = require("react/jsx-runtime");
var maxWidthClasses = {
  full: "max-w-full",
  "6xl": "max-w-6xl",
  "5xl": "max-w-5xl",
  "4xl": "max-w-4xl",
  "3xl": "max-w-3xl",
  "2xl": "max-w-2xl"
};
var paddingClasses = {
  none: "py-0",
  sm: "py-3",
  md: "py-6",
  lg: "py-10"
};
var alignClasses = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
  justify: "text-justify"
};
var fontSizeClasses = {
  sm: "prose-sm text-sm leading-normal",
  base: "prose-base text-base leading-relaxed",
  lg: "prose-lg text-lg leading-relaxed",
  xl: "prose-xl text-xl leading-loose"
};
var INLINE_COLOR_PRESETS = TEXT_COLOR_PRESETS.filter((preset) => Boolean(preset.value));
var POPOVER_OVERLAY_Z = 99998;
var POPOVER_Z = 99999;
var menuPanelStyle = {
  background: "var(--puck-color-surface, #ffffff)",
  border: "1px solid var(--puck-color-border, #e2e8f0)",
  boxShadow: "0 12px 28px rgba(15, 23, 42, 0.18)",
  color: "var(--puck-color-text, inherit)"
};
function usePopoverPosition(triggerRef, open, width, estimatedHeight) {
  const [coords2, setCoords] = React26.useState({ top: 0, left: 0 });
  React26.useLayoutEffect(() => {
    if (!open || !triggerRef.current) return;
    const updatePosition = () => {
      const el = triggerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const padding = 8;
      let top = rect.bottom + 6;
      if (top + estimatedHeight > window.innerHeight - padding && rect.top - estimatedHeight > padding) {
        top = rect.top - estimatedHeight - 6;
      }
      let left = rect.right - width;
      if (left < padding) left = padding;
      if (left + width > window.innerWidth - padding) {
        left = window.innerWidth - width - padding;
      }
      setCoords((prev) => prev.top === top && prev.left === left ? prev : { top, left });
    };
    updatePosition();
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);
    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [open, triggerRef, width, estimatedHeight]);
  return coords2;
}
function Popover({
  triggerRef,
  open,
  onClose,
  width,
  estimatedHeight,
  children
}) {
  const coords2 = usePopoverPosition(triggerRef, open, width, estimatedHeight);
  React26.useEffect(() => {
    if (!open) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        onClose();
      }
    };
    document.addEventListener("keydown", onKeyDown, true);
    return () => document.removeEventListener("keydown", onKeyDown, true);
  }, [open, onClose]);
  if (!open) return null;
  return (0, import_react_dom.createPortal)(
    /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(import_jsx_runtime25.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
        "div",
        {
          className: "fixed inset-0",
          style: { zIndex: POPOVER_OVERLAY_Z },
          onMouseDown: (event) => event.preventDefault(),
          onClick: (event) => {
            event.stopPropagation();
            onClose();
          }
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
        "div",
        {
          role: "dialog",
          className: "fixed rounded-lg p-2.5 shadow-xl animate-in fade-in zoom-in-95 duration-100",
          style: {
            ...menuPanelStyle,
            zIndex: POPOVER_Z,
            width: `${width}px`,
            top: `${coords2.top}px`,
            left: `${coords2.left}px`
          },
          onMouseDown: (event) => event.stopPropagation(),
          onClick: (event) => event.stopPropagation(),
          children
        }
      )
    ] }),
    document.body
  );
}
function LinkControl({ editor, readOnly }) {
  const [open, setOpen] = React26.useState(false);
  const [href, setHref] = React26.useState("");
  const triggerRef = React26.useRef(null);
  const inputRef = React26.useRef(null);
  const close = React26.useCallback(() => setOpen(false), []);
  const isActive = Boolean(editor?.isActive("link"));
  const currentHref = editor?.getAttributes("link").href;
  React26.useEffect(() => {
    if (!open) return;
    setHref(currentHref || "");
    const timer = window.setTimeout(() => inputRef.current?.focus(), 0);
    return () => window.clearTimeout(timer);
  }, [open, currentHref]);
  const applyLink = () => {
    if (!editor) return;
    const nextHref = normalizeLinkHref(href);
    if (!nextHref) {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
    } else if (editor.isActive("link")) {
      editor.chain().focus().extendMarkRange("link").setLink({ href: nextHref }).run();
    } else if (editor.state.selection.empty) {
      editor.chain().focus().insertContent({
        type: "text",
        text: nextHref,
        marks: [{ type: "link", attrs: { href: nextHref } }]
      }).run();
    } else {
      editor.chain().focus().setLink({ href: nextHref }).run();
    }
    close();
  };
  const removeLink = () => {
    editor?.chain().focus().extendMarkRange("link").unsetLink().run();
    close();
  };
  return /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(
    "div",
    {
      ref: triggerRef,
      className: "relative flex items-center",
      onMouseDown: (event) => {
        event.preventDefault();
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
          import_core12.RichTextMenu.Control,
          {
            icon: /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Link2, { className: "w-4 h-4" }),
            title: isActive ? "Edit link" : "Insert link",
            active: isActive || open,
            disabled: readOnly || !editor,
            onClick: (event) => {
              event.stopPropagation();
              setOpen((value) => !value);
            }
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(
          Popover,
          {
            triggerRef,
            open,
            onClose: close,
            width: 288,
            estimatedHeight: 96,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "flex items-center gap-1.5", children: [
                /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
                  Input,
                  {
                    ref: inputRef,
                    type: "url",
                    "aria-label": "Link URL",
                    value: href,
                    onChange: (event) => setHref(event.target.value),
                    onKeyDown: (event) => {
                      if (event.key === "Enter") {
                        event.preventDefault();
                        applyLink();
                      }
                    },
                    placeholder: "https://example.com",
                    className: "h-8 text-xs"
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
                  "button",
                  {
                    type: "button",
                    onClick: applyLink,
                    className: "h-8 shrink-0 rounded-md bg-primary px-2.5 text-xs font-medium text-primary-foreground cursor-pointer transition-opacity hover:opacity-90",
                    children: "Apply"
                  }
                )
              ] }),
              isActive && /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(
                "button",
                {
                  type: "button",
                  onClick: removeLink,
                  className: "mt-1.5 flex w-full items-center gap-1.5 rounded-md px-2 py-1.5 text-xs text-destructive transition-colors cursor-pointer hover:bg-muted",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Unlink, { className: "w-3.5 h-3.5" }),
                    "Remove link"
                  ]
                }
              )
            ]
          }
        )
      ]
    }
  );
}
function toPickerColor(color) {
  if (/^#[0-9a-f]{6}$/i.test(color)) return color;
  const three = /^#([0-9a-f]{3})$/i.exec(color);
  if (three) {
    const [r, g, b] = three[1].split("");
    return `#${r}${r}${g}${g}${b}${b}`.toLowerCase();
  }
  return "#000000";
}
function TextColorControl({ editor, readOnly }) {
  const [open, setOpen] = React26.useState(false);
  const triggerRef = React26.useRef(null);
  const close = React26.useCallback(() => setOpen(false), []);
  const currentColor = editor?.getAttributes("textStyle").color || "";
  const applyColor = (color, closeAfter = true) => {
    if (!editor) return;
    if (!color || color === "transparent") {
      editor.chain().focus().unsetColor().run();
    } else {
      editor.chain().focus().setColor(color).run();
    }
    if (closeAfter) close();
  };
  return /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(
    "div",
    {
      ref: triggerRef,
      className: "relative flex items-center",
      onMouseDown: (event) => {
        event.preventDefault();
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
          import_core12.RichTextMenu.Control,
          {
            icon: /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("span", { className: "relative inline-flex h-4 w-4 items-center justify-center pointer-events-none", children: [
              /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(Palette, { className: "w-4 h-4" }),
              /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
                "span",
                {
                  className: "absolute -bottom-1 left-0 h-[3px] w-full rounded-full",
                  style: {
                    backgroundColor: currentColor || "currentColor",
                    opacity: currentColor ? 1 : 0.35
                  }
                }
              )
            ] }),
            title: "Text color",
            active: open || Boolean(currentColor),
            disabled: readOnly || !editor,
            onClick: (event) => {
              event.stopPropagation();
              setOpen((value) => !value);
            }
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(
          Popover,
          {
            triggerRef,
            open,
            onClose: close,
            width: 224,
            estimatedHeight: 140,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "grid grid-cols-5 gap-1.5", children: [
                /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
                  "button",
                  {
                    type: "button",
                    title: "Default color",
                    onMouseDown: (event) => event.preventDefault(),
                    onClick: () => applyColor(""),
                    className: "flex h-7 w-7 items-center justify-center rounded-md border border-border/70 bg-background text-[11px] font-semibold text-foreground transition-transform cursor-pointer hover:scale-105",
                    children: "A"
                  }
                ),
                INLINE_COLOR_PRESETS.map((preset) => {
                  const active = currentColor.toLowerCase() === preset.value.toLowerCase();
                  const isLight = isLightColor(preset.value);
                  return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
                    "button",
                    {
                      type: "button",
                      title: preset.label,
                      onMouseDown: (event) => event.preventDefault(),
                      onClick: () => applyColor(preset.value),
                      className: cn(
                        "flex h-7 w-7 items-center justify-center rounded-md border transition-transform cursor-pointer hover:scale-105",
                        active ? "border-foreground scale-105 shadow-xs" : "border-border/70"
                      ),
                      style: { backgroundColor: preset.value },
                      children: active && /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
                        "span",
                        {
                          className: cn(
                            "block h-2.5 w-2.5 rounded-full",
                            isLight ? "bg-black" : "bg-white"
                          )
                        }
                      )
                    },
                    preset.value
                  );
                })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { className: "mt-2.5 flex items-center justify-between gap-1.5 border-t border-border/70 pt-2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(
                  "label",
                  {
                    className: "flex items-center gap-1.5 text-[10px] text-muted-foreground cursor-pointer select-none hover:text-foreground transition-colors",
                    title: "Pick a custom color",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
                        "input",
                        {
                          type: "color",
                          "aria-label": "Custom text color",
                          value: toPickerColor(currentColor),
                          onChange: (event) => applyColor(event.target.value, false),
                          className: "h-6 w-6 rounded border border-border/70 bg-transparent p-0 cursor-pointer"
                        }
                      ),
                      "Custom"
                    ]
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(
                  "button",
                  {
                    type: "button",
                    onMouseDown: (event) => event.preventDefault(),
                    onClick: () => applyColor(""),
                    className: "flex items-center gap-1 rounded-md px-1.5 py-1 text-[10px] text-muted-foreground transition-colors cursor-pointer hover:bg-muted hover:text-foreground",
                    title: "Reset text color",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(RotateCcw, { className: "w-3 h-3" }),
                      "Reset"
                    ]
                  }
                )
              ] })
            ]
          }
        )
      ]
    }
  );
}
function RichTextToolbar({ children, editor, readOnly }) {
  return /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(import_core12.RichTextMenu, { children: [
    children,
    /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(import_core12.RichTextMenu.Group, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_core12.RichTextMenu.BulletList, {}),
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_core12.RichTextMenu.OrderedList, {}),
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(LinkControl, { editor, readOnly }),
      /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(TextColorControl, { editor, readOnly })
    ] })
  ] });
}
function isEmptyContent(content) {
  if (!content) return true;
  if (typeof content !== "string") return false;
  if (/<(img|video|iframe|audio|table)\b/i.test(content)) return false;
  return content.replace(/<[^>]*>/g, "").trim() === "";
}
function TextEditorRender({
  content,
  align = "left",
  fontSize = "base",
  textColor,
  maxWidth = "4xl",
  paddingY = "md"
}) {
  const isEmpty = isEmptyContent(content);
  const isCustomColor = Boolean(textColor && textColor !== "transparent");
  const customStyle = isCustomColor ? { color: textColor } : {};
  return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
    "div",
    {
      className: cn(
        "w-full mx-auto px-4 sm:px-6",
        maxWidthClasses[maxWidth] || maxWidthClasses["4xl"],
        paddingClasses[paddingY] || paddingClasses.md
      ),
      children: isEmpty ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("div", { className: "rounded-md border border-dashed border-border/80 p-6 text-center text-sm text-muted-foreground bg-muted/20 select-none", children: "Click here to write content directly in the canvas, or use the text editor panel..." }) : /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
        "div",
        {
          style: {
            ...customStyle,
            ...isCustomColor ? {
              "--tw-prose-body": textColor,
              "--tw-prose-headings": textColor,
              "--tw-prose-lead": textColor,
              "--tw-prose-bold": textColor,
              "--tw-prose-links": textColor,
              "--tw-prose-quotes": textColor,
              "--tw-prose-quote-borders": textColor,
              "--tw-prose-bullets": textColor,
              "--tw-prose-counters": textColor,
              "--tw-prose-code": textColor,
              "--tw-prose-captions": textColor,
              "--tw-prose-hr": textColor,
              "--tw-prose-th-borders": textColor,
              "--tw-prose-td-borders": textColor
            } : {}
          },
          className: cn(
            "prose dark:prose-invert max-w-none text-foreground transition-colors",
            "[&_a]:text-primary [&_a]:underline [&_a]:hover:opacity-80",
            "[&_blockquote]:border-l-4 [&_blockquote]:border-primary/60 [&_blockquote]:pl-4 [&_blockquote]:italic",
            "[&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6",
            "[&_code]:bg-muted [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded-md [&_code]:text-xs [&_code]:font-mono",
            alignClasses[align] || alignClasses.left,
            fontSizeClasses[fontSize] || fontSizeClasses.base
          ),
          children: content
        }
      )
    }
  );
}
var RichText = {
  label: "Text Editor",
  fields: {
    content: {
      type: "richtext",
      label: "Text Content",
      // Inline editing: konten langsung editabel di canvas (default Puck true,
      // dibuat eksplisit agar perilaku jelas).
      contentEditable: true,
      options: {
        link: {
          openOnClick: false,
          autolink: true,
          linkOnPaste: true,
          defaultProtocol: "https",
          HTMLAttributes: {
            rel: "noopener noreferrer nofollow",
            target: "_blank"
          }
        }
      },
      tiptap: {
        extensions: [
          import_extension_text_style.TextStyle,
          import_extension_color.Color.configure({ types: ["textStyle"] })
        ]
      },
      renderMenu: (props) => /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(RichTextToolbar, { ...props }),
      renderInlineMenu: (props) => /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(RichTextToolbar, { ...props })
    },
    align: {
      type: "radio",
      label: "Text Alignment",
      options: [
        { label: "Left", value: "left" },
        { label: "Center", value: "center" },
        { label: "Right", value: "right" },
        { label: "Justify", value: "justify" }
      ]
    },
    fontSize: {
      type: "select",
      label: "Font Size",
      options: [
        { label: "Small (14px)", value: "sm" },
        { label: "Standard (16px)", value: "base" },
        { label: "Large (18px)", value: "lg" },
        { label: "Extra Large (20px)", value: "xl" }
      ]
    },
    textColor: createColorPickerField({
      label: "Text Color",
      presets: TEXT_COLOR_PRESETS
    }),
    maxWidth: {
      type: "select",
      label: "Container Width",
      options: [
        { label: "Full Width", value: "full" },
        { label: "Extra Wide (6xl)", value: "6xl" },
        { label: "Wide (5xl)", value: "5xl" },
        { label: "Standard (4xl)", value: "4xl" },
        { label: "Compact (3xl)", value: "3xl" },
        { label: "Small (2xl)", value: "2xl" }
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
  renderFields: ({ fields }) => /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(import_jsx_runtime25.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_core12.FieldTab, { label: "Content", children: fields.content }),
    /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(import_core12.FieldTab, { label: "Style", children: [
      fields.align,
      fields.fontSize,
      fields.textColor
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(import_core12.FieldTab, { label: "Advanced", children: [
      fields.maxWidth,
      fields.paddingY
    ] })
  ] }),
  defaultProps: {
    content: "<p>Tulis atau tempel teks Anda di sini. Anda dapat menggunakan format <strong>tebal</strong>, <em>miring</em>, <u>garis bawah</u>, tautan link, daftar berpoin, dan banyak lagi.</p>",
    align: "left",
    fontSize: "base",
    maxWidth: "4xl",
    paddingY: "md"
  },
  render: TextEditorRender
};
var Text = RichText;

// src/components/image.tsx
var import_core13 = require("@puckeditor/core");
var import_jsx_runtime26 = require("react/jsx-runtime");
var Image2 = {
  label: "Image",
  fields: {
    src: createImageUploadField({
      label: "Image"
    }),
    alt: {
      type: "text",
      label: "Alt Text (Accessibility)"
    },
    caption: {
      type: "text",
      label: "Caption (Optional)",
      // Inline editing: klik teks langsung di canvas
      contentEditable: true,
      placeholder: "Caption"
    },
    // Style
    opacity: createSliderField({
      label: "Opacity",
      min: 0,
      max: 100,
      step: 5,
      unit: "%"
    }),
    borderWidth: {
      type: "select",
      label: "Border Width",
      options: [
        { label: "None", value: "none" },
        { label: "Thin (1px)", value: "thin" },
        { label: "Medium (2px)", value: "medium" },
        { label: "Thick (4px)", value: "thick" },
        { label: "Extra Thick (8px)", value: "extra" }
      ]
    },
    borderStyle: {
      type: "select",
      label: "Border Style",
      options: [
        { label: "Solid", value: "solid" },
        { label: "Dashed", value: "dashed" },
        { label: "Dotted", value: "dotted" }
      ]
    },
    borderColor: createColorPickerField({
      label: "Border Color",
      presets: TEXT_COLOR_PRESETS
    }),
    borderRadius: createResponsiveSliderField({
      label: "Corner Radius",
      min: 0,
      max: 64,
      step: 1,
      unit: "px",
      fallback: 0
    }),
    // Advanced
    resolution: {
      type: "select",
      label: "Image Resolution",
      options: [
        { label: "Auto (Original)", value: "auto" },
        { label: "256px", value: "256" },
        { label: "512px", value: "512" },
        { label: "1024px", value: "1024" },
        { label: "2048px", value: "2048" }
      ]
    },
    width: createResponsiveSliderField({
      label: "Width",
      min: 1,
      max: 100,
      step: 1,
      unit: "%",
      fallback: 100
    }),
    height: createResponsiveSliderField({
      label: "Height",
      min: 0,
      max: 2e3,
      step: 5,
      unit: "px",
      fallback: 0,
      description: "0 = auto (original aspect ratio)"
    }),
    align: {
      type: "radio",
      label: "Alignment",
      options: [
        { label: "Left", value: "left" },
        { label: "Center", value: "center" },
        { label: "Right", value: "right" }
      ]
    }
  },
  renderFields: ({ fields }) => /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(import_jsx_runtime26.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(import_core13.FieldTab, { label: "Content", children: [
      fields.src,
      fields.alt,
      fields.caption
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(import_core13.FieldTab, { label: "Style", children: [
      /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(import_core13.FieldGroup, { label: "Appearance", children: [
        fields.opacity,
        fields.borderRadius
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(import_core13.FieldGroup, { label: "Border", children: [
        fields.borderWidth,
        fields.borderStyle,
        fields.borderColor
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(import_core13.FieldTab, { label: "Advanced", children: [
      fields.resolution,
      fields.width,
      fields.height,
      fields.align
    ] })
  ] }),
  defaultProps: {
    src: "",
    alt: "",
    caption: "",
    resolution: "auto",
    width: 100,
    height: 0,
    align: "center",
    opacity: 100,
    borderWidth: "none",
    borderStyle: "solid",
    borderRadius: 0
  },
  render: ({
    id,
    src = "",
    alt = "",
    caption = "",
    resolution = "auto",
    width = 100,
    height = 0,
    align = "center",
    opacity = 100,
    borderWidth = "none",
    borderStyle = "solid",
    borderColor,
    borderRadius = 0
  }) => {
    const safeSrc = sanitizeMediaUrl(src);
    if (!safeSrc) {
      return /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", { className: "w-full py-6", children: /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", { className: "mx-auto flex h-40 w-full max-w-xl items-center justify-center rounded-lg border-2 border-dashed border-border/80 bg-muted/20 text-xs text-muted-foreground", children: "No image selected \u2014 add an image URL in the panel" }) });
    }
    const borderWidthClasses = {
      thin: "border",
      medium: "border-2",
      thick: "border-4",
      extra: "border-8"
    };
    const borderStyleClasses = {
      solid: "border-solid",
      dashed: "border-dashed",
      dotted: "border-dotted"
    };
    const hasBorder = borderWidth !== "none";
    const alignClasses2 = {
      left: "mr-auto",
      center: "mx-auto",
      right: "ml-auto"
    };
    const imgAlignClasses = {
      left: "",
      center: "mx-auto",
      right: "ml-auto"
    };
    const widthResolved = readResponsiveNumber(width, 100);
    const heightResolved = readResponsiveNumber(height, 0);
    const radiusResolved = readResponsiveNumber(borderRadius, 0);
    const responsiveWidth = isResponsiveObject(width);
    const responsiveHeight = isResponsiveObject(height) && Math.max(heightResolved.mobile, heightResolved.tablet, heightResolved.desktop) > 0;
    const responsiveRadius = isResponsiveObject(borderRadius) && Math.max(radiusResolved.mobile, radiusResolved.tablet, radiusResolved.desktop) > 0;
    const baseClass = toInstanceClass(
      "alskar-img",
      id,
      JSON.stringify({ widthResolved, heightResolved, radiusResolved })
    );
    const figureClass = `${baseClass}-fig`;
    const imgClass = `${baseClass}-el`;
    const imgDeclarations = [
      ...responsiveHeight ? [
        {
          property: "height",
          values: heightResolved,
          format: (v) => {
            const h = clampCssNumber(v, 0, 2e3);
            return h > 0 ? `${h}px` : "auto";
          }
        },
        {
          property: "object-fit",
          values: heightResolved,
          format: (v) => clampCssNumber(v, 0, 2e3) > 0 ? "cover" : "initial"
        }
      ] : [],
      ...responsiveRadius ? [
        {
          property: "border-radius",
          values: radiusResolved,
          format: (v) => `${clampCssNumber(v, 0, 64)}px`
        }
      ] : []
    ];
    const responsiveCss = [
      responsiveWidth ? buildResponsiveBlockCss(figureClass, [
        {
          property: "width",
          values: widthResolved,
          format: (v) => `${clampCssNumber(v, 1, 100)}%`
        }
      ]) : "",
      imgDeclarations.length ? buildResponsiveBlockCss(imgClass, imgDeclarations) : ""
    ].filter(Boolean).join("\n");
    const imgStyle = {
      // Resolution caps the rendered size; the browser downscales if the
      // original is larger. Layout width (%) still applies on top of it.
      ...resolution !== "auto" ? { maxWidth: `${resolution}px` } : {},
      ...!responsiveHeight ? heightResolved.desktop > 0 ? { height: `${clampCssNumber(heightResolved.desktop, 0, 2e3)}px`, objectFit: "cover" } : { height: "auto" } : {},
      ...opacity !== 100 ? { opacity: opacity / 100 } : {},
      ...!responsiveRadius && radiusResolved.desktop > 0 ? { borderRadius: `${clampCssNumber(radiusResolved.desktop, 0, 64)}px` } : {},
      ...borderColor && hasBorder ? { borderColor } : void 0
    };
    return /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(import_jsx_runtime26.Fragment, { children: [
      responsiveCss && /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("style", { children: responsiveCss }),
      /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(
        "figure",
        {
          className: cn(
            "min-w-0 max-w-full py-2",
            alignClasses2[align] || "mx-auto",
            responsiveWidth && figureClass
          ),
          style: responsiveWidth ? void 0 : { width: `${clampCssNumber(widthResolved.desktop, 1, 100)}%` },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", { className: "overflow-hidden", children: /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
              "img",
              {
                src: safeSrc,
                alt,
                loading: "lazy",
                className: cn(
                  "block w-full",
                  imgAlignClasses[align] ?? "",
                  hasBorder && (borderWidthClasses[borderWidth] || "border"),
                  hasBorder && (borderStyleClasses[borderStyle] || "border-solid"),
                  !borderColor && hasBorder && "border-border",
                  imgDeclarations.length > 0 && imgClass
                ),
                style: imgStyle
              }
            ) }),
            caption && (typeof caption !== "string" || caption.trim().length > 0) && /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("figcaption", { className: "mx-auto mt-2 w-11/12 max-w-2xl text-center text-xs text-muted-foreground", children: caption })
          ]
        }
      )
    ] });
  }
};

// src/components/video.tsx
var import_core14 = require("@puckeditor/core");
var import_jsx_runtime27 = require("react/jsx-runtime");
function getYouTubeId(url) {
  if (!url) return null;
  const regExp = /(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=|shorts\/))([\w-]{11})/;
  const match = url.match(regExp);
  return match ? match[1] : null;
}
function getVimeoId(url) {
  if (!url) return null;
  const regExp = /(?:vimeo\.com\/(?:channels\/(?:\w+\/)?|groups\/[^\/]*\/videos\/|album\/(?:\d+\/)?video\/|video\/|))(\d+)/;
  const match = url.match(regExp);
  return match ? match[1] : null;
}
var maxWidthClasses2 = {
  full: "max-w-full",
  "6xl": "max-w-6xl",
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
var roundedClasses = {
  none: "rounded-none",
  sm: "rounded-sm",
  md: "rounded-md",
  lg: "rounded-lg",
  xl: "rounded-xl",
  "2xl": "rounded-2xl"
};
var shadowClasses = {
  none: "shadow-none",
  sm: "shadow-sm",
  md: "shadow-md",
  lg: "shadow-lg",
  xl: "shadow-xl"
};
var aspectRatioValues = {
  "16/9": "16 / 9",
  "4/3": "4 / 3",
  "1/1": "1 / 1",
  "9/16": "9 / 16",
  "21/9": "21 / 9"
};
function VideoRender({
  source = "youtube",
  url = "",
  startTime = 0,
  autoPlay = false,
  mute = false,
  loop = false,
  controls = true,
  aspectRatio = "16/9",
  maxWidth = "4xl",
  rounded = "md",
  shadow = "none",
  paddingY = "md"
}) {
  const cleanUrl = sanitizeMediaUrl(url);
  const numericStartTime = Math.max(0, Math.floor(Number(startTime) || 0));
  const isMuted = mute || autoPlay;
  const isYouTube = source === "youtube" || !source && Boolean(getYouTubeId(cleanUrl));
  const isVimeo = source === "vimeo" || !source && Boolean(getVimeoId(cleanUrl));
  const isHtml5 = source === "html5";
  const youtubeId = isYouTube ? getYouTubeId(cleanUrl) : null;
  const vimeoId = isVimeo ? getVimeoId(cleanUrl) : null;
  const selectedAspect = aspectRatioValues[aspectRatio] || "16 / 9";
  let embedUrl = "";
  if (youtubeId) {
    const params = new URLSearchParams();
    if (autoPlay) params.set("autoplay", "1");
    if (isMuted) params.set("mute", "1");
    if (!controls) params.set("controls", "0");
    if (numericStartTime > 0) params.set("start", String(numericStartTime));
    if (loop) {
      params.set("loop", "1");
      params.set("playlist", youtubeId);
    }
    params.set("rel", "0");
    embedUrl = `https://www.youtube-nocookie.com/embed/${youtubeId}?${params.toString()}`;
  } else if (vimeoId) {
    const params = new URLSearchParams();
    params.set("dnt", "1");
    if (autoPlay) params.set("autoplay", "1");
    if (isMuted) params.set("muted", "1");
    if (!controls) params.set("controls", "0");
    if (loop) params.set("loop", "1");
    const timeHash = numericStartTime > 0 ? `#t=${numericStartTime}s` : "";
    embedUrl = `https://player.vimeo.com/video/${vimeoId}?${params.toString()}${timeHash}`;
  }
  const html5Url = cleanUrl && numericStartTime > 0 ? `${cleanUrl}#t=${numericStartTime}` : cleanUrl;
  return /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
    "div",
    {
      className: cn(
        "w-full mx-auto px-4 sm:px-6",
        maxWidthClasses2[maxWidth] || "max-w-4xl",
        paddingClasses2[paddingY] || "py-8"
      ),
      children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
        "div",
        {
          style: { aspectRatio: selectedAspect },
          className: cn(
            "relative w-full overflow-hidden bg-black/90 flex items-center justify-center transition-all",
            roundedClasses[rounded] || "rounded-md",
            shadowClasses[shadow] || "shadow-none"
          ),
          children: isYouTube && youtubeId ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
            "iframe",
            {
              src: embedUrl,
              title: "YouTube video player",
              className: "w-full h-full border-0 absolute inset-0",
              allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
              allowFullScreen: true
            }
          ) : isVimeo && vimeoId ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
            "iframe",
            {
              src: embedUrl,
              title: "Vimeo video player",
              className: "w-full h-full border-0 absolute inset-0",
              allow: "autoplay; fullscreen; picture-in-picture",
              allowFullScreen: true
            }
          ) : isHtml5 && cleanUrl ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
            "video",
            {
              src: html5Url,
              autoPlay,
              muted: isMuted,
              loop,
              controls,
              playsInline: true,
              className: "w-full h-full object-cover absolute inset-0"
            }
          ) : /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "flex flex-col items-center justify-center gap-2.5 p-6 text-center text-muted-foreground select-none", children: [
            /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { className: "size-12 rounded-full bg-white/10 flex items-center justify-center text-white/80", children: source === "html5" ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(Film, { className: "size-6" }) : /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(Video, { className: "size-6" }) }),
            /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "space-y-1", children: [
              /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { className: "text-sm font-medium text-white/90", children: cleanUrl ? "Invalid or unsupported video URL" : "No video URL provided" }),
              /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("p", { className: "text-xs text-white/60 max-w-sm", children: [
                source === "youtube" && "Enter a valid YouTube link (e.g. https://www.youtube.com/watch?v=... or youtu.be/...).",
                source === "vimeo" && "Enter a valid Vimeo video link (e.g. https://vimeo.com/123456789).",
                source === "html5" && "Enter a direct URL to a video file (.mp4, .webm, etc.)."
              ] })
            ] })
          ] })
        }
      )
    }
  );
}
var Video2 = {
  label: "Video",
  fields: {
    source: {
      type: "select",
      label: "Video Source",
      options: [
        { label: "YouTube", value: "youtube" },
        { label: "Vimeo", value: "vimeo" },
        { label: "Custom Video File (MP4/WebM)", value: "html5" }
      ]
    },
    url: {
      type: "text",
      label: "Video URL"
    },
    startTime: {
      type: "number",
      label: "Start Time (in seconds)",
      min: 0
    },
    aspectRatio: {
      type: "select",
      label: "Aspect Ratio",
      options: [
        { label: "16:9 (Standard Widescreen)", value: "16/9" },
        { label: "4:3 (Standard Video)", value: "4/3" },
        { label: "1:1 (Square)", value: "1/1" },
        { label: "9:16 (Vertical / Reels / TikTok)", value: "9/16" },
        { label: "21:9 (Ultrawide Cinematic)", value: "21/9" }
      ]
    },
    maxWidth: {
      type: "select",
      label: "Container Width",
      options: [
        { label: "Full Width", value: "full" },
        { label: "Extra Large (6xl)", value: "6xl" },
        { label: "Large (5xl)", value: "5xl" },
        { label: "Medium (4xl)", value: "4xl" },
        { label: "Compact (3xl)", value: "3xl" },
        { label: "Small (2xl)", value: "2xl" }
      ]
    },
    rounded: {
      type: "select",
      label: "Corner Radius",
      options: [
        { label: "None", value: "none" },
        { label: "Small", value: "sm" },
        { label: "Medium", value: "md" },
        { label: "Large", value: "lg" },
        { label: "Extra Large", value: "xl" },
        { label: "2XL", value: "2xl" }
      ]
    },
    shadow: {
      type: "select",
      label: "Drop Shadow",
      options: [
        { label: "None", value: "none" },
        { label: "Subtle", value: "sm" },
        { label: "Medium", value: "md" },
        { label: "Large", value: "lg" },
        { label: "Floating (XL)", value: "xl" }
      ]
    },
    autoPlay: {
      type: "radio",
      label: "Autoplay",
      options: [
        { label: "Disabled", value: false },
        { label: "Enabled (Muted)", value: true }
      ]
    },
    mute: {
      type: "radio",
      label: "Mute Audio",
      options: [
        { label: "Unmuted", value: false },
        { label: "Muted", value: true }
      ]
    },
    loop: {
      type: "radio",
      label: "Loop Video",
      options: [
        { label: "Disabled", value: false },
        { label: "Enabled", value: true }
      ]
    },
    controls: {
      type: "radio",
      label: "Player Controls",
      options: [
        { label: "Show Controls", value: true },
        { label: "Hide Controls", value: false }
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
  renderFields: ({ fields }) => /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)(import_jsx_runtime27.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)(import_core14.FieldTab, { label: "Content", children: [
      fields.source,
      fields.url,
      fields.startTime
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)(import_core14.FieldTab, { label: "Style", children: [
      fields.aspectRatio,
      fields.rounded,
      fields.shadow
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)(import_core14.FieldTab, { label: "Advanced", children: [
      fields.autoPlay,
      fields.mute,
      fields.loop,
      fields.controls,
      fields.maxWidth,
      fields.paddingY
    ] })
  ] }),
  defaultProps: {
    source: "youtube",
    url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    startTime: 0,
    autoPlay: false,
    mute: false,
    loop: false,
    controls: true,
    aspectRatio: "16/9",
    maxWidth: "4xl",
    rounded: "md",
    shadow: "none",
    paddingY: "md"
  },
  render: VideoRender
};

// src/components/button.tsx
var import_core16 = require("@puckeditor/core");

// src/fields/responsive-select-field.tsx
var import_react6 = require("react");
var import_core15 = require("@puckeditor/core");
var import_jsx_runtime28 = require("react/jsx-runtime");
var DEVICE_ORDER2 = [
  { key: "desktop", label: "Desktop", icon: Monitor },
  { key: "tablet", label: "Tablet", icon: Tablet },
  { key: "mobile", label: "Mobile", icon: Smartphone }
];
function DeviceSwitch2({
  device,
  onSelect,
  explicit
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { className: "flex items-center gap-0.5", role: "group", "aria-label": "Target device", children: DEVICE_ORDER2.map(({ key, label, icon: Icon3 }) => {
    const isActive = key === device;
    return /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
      "button",
      {
        type: "button",
        title: `${label}${explicit[key] ? "" : " (inherits)"}`,
        "aria-label": `Edit ${label} value`,
        "aria-pressed": isActive,
        onClick: () => onSelect(key),
        className: cn(
          "inline-flex size-6 items-center justify-center rounded-md transition-colors cursor-pointer",
          isActive ? "bg-lime-500/15 text-lime-600 dark:text-lime-400" : explicit[key] ? "text-foreground/70 hover:bg-muted hover:text-foreground" : "text-muted-foreground/50 hover:bg-muted hover:text-foreground"
        ),
        children: /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(Icon3, { size: 13, "aria-hidden": "true" })
      },
      key
    );
  }) });
}
function ResponsiveSelectFieldRender({
  value,
  onChange,
  label = "Value",
  options,
  fallback = "",
  description
}) {
  const [device, setDevice] = (0, import_react6.useState)("desktop");
  const resolved = readResponsiveSelect(value, fallback);
  const current = resolved[device];
  const isExplicit = resolved.explicit[device];
  const inheritsFrom = isExplicit ? null : device === "mobile" ? resolved.explicit.tablet ? "tablet" : "desktop" : device === "tablet" ? "desktop" : null;
  const deviceLabel = (key) => DEVICE_ORDER2.find((d) => d.key === key)?.label ?? key;
  return /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)(
    import_core15.FieldLabel,
    {
      label,
      endIcon: /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(DeviceSwitch2, { device, onSelect: setDevice, explicit: resolved.explicit }),
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { className: "flex items-center gap-2 pt-1", children: [
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
            "select",
            {
              value: current,
              "aria-label": `${label} (${deviceLabel(device)})`,
              onChange: (e) => onChange(setResponsiveSelectDevice(value, device, e.target.value)),
              className: cn(
                "h-8 w-full rounded-md border border-border bg-background px-2 text-xs text-foreground",
                "cursor-pointer outline-none focus-visible:ring-1 focus-visible:ring-ring",
                !isExplicit && "text-muted-foreground"
              ),
              children: options.map((option) => /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("option", { value: option.value, children: option.label }, option.value))
            }
          ),
          isExplicit && /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
            "button",
            {
              type: "button",
              title: `Reset ${deviceLabel(device)} value so it inherits`,
              "aria-label": `Reset ${deviceLabel(device)} value`,
              onClick: () => onChange(setResponsiveSelectDevice(value, device, "")),
              className: "inline-flex size-6 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground cursor-pointer",
              children: /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(RotateCcw, { size: 12, "aria-hidden": "true" })
            }
          )
        ] }),
        inheritsFrom && /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("p", { className: "mt-1 text-[10px] text-muted-foreground/75 leading-tight", children: [
          "Inherits the ",
          deviceLabel(inheritsFrom),
          " value"
        ] }),
        description && /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("p", { className: "mt-1 text-[10px] text-muted-foreground/75 leading-tight", children: description })
      ]
    }
  );
}
function createResponsiveSelectField(options) {
  const { label = "Value", options: selectOptions, fallback, description } = options;
  return {
    type: "custom",
    label,
    render: ({ value, onChange }) => /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
      ResponsiveSelectFieldRender,
      {
        value,
        onChange,
        label,
        options: selectOptions,
        fallback,
        description
      }
    )
  };
}

// src/components/button.tsx
var import_jsx_runtime29 = require("react/jsx-runtime");
var BUTTON_SIZE_MD_CLASS = {
  sm: "md:h-8 md:px-3 md:text-xs",
  default: "md:h-9 md:px-4 md:text-sm",
  lg: "md:h-11 md:px-6 md:text-base",
  xl: "md:h-14 md:px-8 md:text-lg"
};
var BUTTON_SIZE_XL_CLASS = {
  sm: "xl:h-8 xl:px-3 xl:text-xs",
  default: "xl:h-9 xl:px-4 xl:text-sm",
  lg: "xl:h-11 xl:px-6 xl:text-base",
  xl: "xl:h-14 xl:px-8 xl:text-lg"
};
var Button2 = {
  label: "Button",
  fields: {
    label: {
      type: "text",
      label: "Button Label",
      // Inline editing: klik teks langsung di canvas
      contentEditable: true,
      placeholder: "Button"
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
    size: createResponsiveSelectField({
      label: "Button Size",
      fallback: "default",
      options: [
        { label: "Small", value: "sm" },
        { label: "Standard (Default)", value: "default" },
        { label: "Large", value: "lg" },
        { label: "Extra Large", value: "xl" }
      ]
    }),
    typography: createTypographyField({
      label: "Typography"
    }),
    customColor: createColorPickerField({
      label: "Custom Background Color"
    }),
    textColor: createColorPickerField({
      label: "Custom Text Color"
    }),
    borderStyle: {
      type: "select",
      label: "Border Type",
      options: [
        { label: "None", value: "none" },
        { label: "Solid", value: "solid" },
        { label: "Dashed", value: "dashed" },
        { label: "Dotted", value: "dotted" },
        { label: "Double", value: "double" }
      ]
    },
    borderWidthPx: createResponsiveSliderField({
      label: "Border Width",
      min: 0,
      max: 12,
      step: 1,
      unit: "px",
      fallback: 1
    }),
    borderColor: createColorPickerField({
      label: "Border Color"
    }),
    borderRadiusPx: createResponsiveSliderField({
      label: "Corner Radius",
      min: 0,
      max: 64,
      step: 1,
      unit: "px",
      fallback: 0
    }),
    paddingXPx: createResponsiveSliderField({
      label: "Padding Horizontal",
      min: 0,
      max: 96,
      step: 2,
      unit: "px",
      fallback: 0,
      description: "0 = follow size preset"
    }),
    paddingYPx: createResponsiveSliderField({
      label: "Padding Vertical",
      min: 0,
      max: 48,
      step: 2,
      unit: "px",
      fallback: 0,
      description: "0 = follow size preset"
    }),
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
      label: "Vertical Spacing",
      options: [
        { label: "None", value: "none" },
        { label: "Small", value: "sm" },
        { label: "Medium", value: "md" },
        { label: "Large", value: "lg" }
      ]
    }
  },
  renderFields: ({ fields }) => /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(import_jsx_runtime29.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(import_core16.FieldTab, { label: "Content", children: [
      fields.label,
      fields.href,
      fields.targetBlank
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(import_core16.FieldTab, { label: "Style", children: [
      fields.variant,
      fields.size,
      fields.typography,
      fields.customColor,
      fields.textColor,
      /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { className: "border-t border-border pt-2", children: [
        fields.borderStyle,
        fields.borderWidthPx,
        fields.borderColor,
        fields.borderRadiusPx,
        fields.paddingXPx,
        fields.paddingYPx
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(import_core16.FieldTab, { label: "Advanced", children: [
      fields.align,
      fields.paddingY
    ] })
  ] }),
  defaultProps: {
    label: "Click Here",
    href: "#",
    targetBlank: false,
    align: "left",
    variant: "default",
    size: "default",
    paddingY: "sm",
    typography: {},
    borderStyle: "none",
    borderWidthPx: 1,
    borderRadiusPx: 0,
    paddingXPx: 0,
    paddingYPx: 0
  },
  render: ({
    id,
    label = "Click Here",
    href = "#",
    targetBlank = false,
    align = "left",
    variant = "default",
    size = "default",
    customColor,
    textColor,
    paddingY = "sm",
    typography,
    borderStyle = "none",
    borderWidthPx = 1,
    borderColor,
    borderRadiusPx = 0,
    paddingXPx = 0,
    paddingYPx = 0
  }) => {
    const isFull = align === "full";
    const safeHref = normalizeLinkHref(href) || "#";
    const alignClasses2 = {
      left: "justify-start",
      center: "justify-center",
      right: "justify-end",
      full: "justify-center"
    };
    const paddingClasses6 = {
      none: "py-0",
      sm: "py-2",
      md: "py-4",
      lg: "py-8",
      xl: "py-8"
    };
    const resolvedSize = readResponsiveSelect(size, "default");
    const isResponsiveSize = isResponsiveSelectObject(size);
    const sizeClasses = isResponsiveSize ? cn(
      resolvedSize.tablet !== resolvedSize.mobile && BUTTON_SIZE_MD_CLASS[resolvedSize.tablet],
      resolvedSize.desktop !== resolvedSize.tablet && BUTTON_SIZE_XL_CLASS[resolvedSize.desktop]
    ) : "";
    const borderWidthResolved = readResponsiveNumber(borderWidthPx, 1);
    const borderRadiusResolved = readResponsiveNumber(borderRadiusPx, 0);
    const paddingXResolved = readResponsiveNumber(paddingXPx, 0);
    const paddingYResolved = readResponsiveNumber(paddingYPx, 0);
    const hasBorder = borderStyle !== "none" && Math.max(borderWidthResolved.mobile, borderWidthResolved.tablet, borderWidthResolved.desktop) > 0;
    const responsiveBorderWidth = hasBorder && isResponsiveObject(borderWidthPx);
    const responsiveRadius = isResponsiveObject(borderRadiusPx) && Math.max(borderRadiusResolved.mobile, borderRadiusResolved.tablet, borderRadiusResolved.desktop) > 0;
    const responsivePaddingX = isResponsiveObject(paddingXPx) && Math.max(paddingXResolved.mobile, paddingXResolved.tablet, paddingXResolved.desktop) > 0;
    const responsivePaddingY = isResponsiveObject(paddingYPx) && Math.max(paddingYResolved.mobile, paddingYResolved.tablet, paddingYResolved.desktop) > 0;
    const instanceClass = toInstanceClass(
      "alskar-btn",
      id,
      JSON.stringify({ borderWidthResolved, borderRadiusResolved, paddingXResolved, paddingYResolved })
    );
    const blockDeclarations = [
      ...responsiveBorderWidth ? [
        {
          property: "border-width",
          values: borderWidthResolved,
          format: (v) => `${clampCssNumber(v, 0, 12)}px`
        }
      ] : [],
      ...responsiveRadius ? [
        {
          property: "border-radius",
          values: borderRadiusResolved,
          format: (v) => `${clampCssNumber(v, 0, 999)}px`
        }
      ] : []
    ];
    const optionalDeclarations = [
      ...responsivePaddingX ? [
        { property: "padding-left", values: paddingXResolved, min: 0, max: 96 },
        { property: "padding-right", values: paddingXResolved, min: 0, max: 96 }
      ] : [],
      ...responsivePaddingY ? [
        { property: "padding-top", values: paddingYResolved, min: 0, max: 48 },
        { property: "padding-bottom", values: paddingYResolved, min: 0, max: 48 }
      ] : []
    ];
    const responsiveCss = [
      blockDeclarations.length ? buildResponsiveBlockCss(instanceClass, blockDeclarations) : "",
      optionalDeclarations.length ? buildResponsiveOptionalBlockCss(instanceClass, optionalDeclarations) : ""
    ].filter(Boolean).join("\n");
    const customStyle = {
      ...customColor ? { backgroundColor: safeColorOr(customColor, "transparent") } : {},
      ...textColor ? { color: safeColorOr(textColor, "inherit") } : {}
    };
    if (hasBorder) {
      if (!responsiveBorderWidth) {
        customStyle.borderWidth = `${clampCssNumber(borderWidthResolved.desktop, 0, 12)}px`;
      }
      customStyle.borderStyle = borderStyle;
      if (borderColor) customStyle.borderColor = safeColorOr(borderColor, "currentColor");
    }
    if (!responsiveRadius && borderRadiusResolved.desktop > 0) {
      customStyle.borderRadius = `${clampCssNumber(borderRadiusResolved.desktop, 0, 999)}px`;
    }
    if (!responsivePaddingX && paddingXResolved.desktop > 0) {
      const px = clampCssNumber(paddingXResolved.desktop, 0, 96);
      customStyle.paddingLeft = customStyle.paddingRight = `${px}px`;
    }
    if (!responsivePaddingY && paddingYResolved.desktop > 0) {
      const py = clampCssNumber(paddingYResolved.desktop, 0, 48);
      customStyle.paddingTop = customStyle.paddingBottom = `${py}px`;
    }
    return /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(import_jsx_runtime29.Fragment, { children: [
      responsiveCss && /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("style", { children: responsiveCss }),
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(
        "div",
        {
          className: cn(
            "w-full flex",
            alignClasses2[align] || "justify-start",
            paddingClasses6[paddingY] || "py-2"
          ),
          children: /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(
            Button,
            {
              variant,
              size: isResponsiveSize ? resolvedSize.mobile : resolvedSize.desktop,
              asChild: true,
              style: customStyle,
              className: cn(
                sizeClasses,
                isFull && "w-full",
                typographyClassNames(typography),
                responsiveCss && instanceClass
              ),
              children: /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(
                "a",
                {
                  href: safeHref,
                  target: targetBlank ? "_blank" : void 0,
                  rel: targetBlank ? "noreferrer noopener" : void 0,
                  children: label
                }
              )
            }
          )
        }
      )
    ] });
  }
};
var ButtonBlock = Button2;

// src/components/badge.tsx
var import_core17 = require("@puckeditor/core");
var import_jsx_runtime30 = require("react/jsx-runtime");
var BADGE_SIZE_BASE = {
  sm: "px-2 py-0.5 text-xs",
  default: "px-3 py-1 text-sm",
  lg: "px-4 py-1.5 text-base"
};
var BADGE_SIZE_MD = {
  sm: "md:px-2 md:py-0.5 md:text-xs",
  default: "md:px-3 md:py-1 md:text-sm",
  lg: "md:px-4 md:py-1.5 md:text-base"
};
var BADGE_SIZE_XL = {
  sm: "xl:px-2 xl:py-0.5 xl:text-xs",
  default: "xl:px-3 xl:py-1 xl:text-sm",
  lg: "xl:px-4 xl:py-1.5 xl:text-base"
};
var DOT_SIZE_BASE = {
  sm: "size-1.5",
  default: "size-2",
  lg: "size-2.5"
};
var DOT_SIZE_MD = {
  sm: "md:size-1.5",
  default: "md:size-2",
  lg: "md:size-2.5"
};
var DOT_SIZE_XL = {
  sm: "xl:size-1.5",
  default: "xl:size-2",
  lg: "xl:size-2.5"
};
var Badge = {
  label: "Badge",
  fields: {
    label: {
      type: "text",
      label: "Badge Text",
      // Inline editing: klik teks langsung di canvas
      contentEditable: true,
      placeholder: "Badge"
    },
    href: {
      type: "text",
      label: "Link URL (Optional)"
    },
    targetBlank: {
      type: "radio",
      label: "Open In",
      options: [
        { label: "Same Window", value: false },
        { label: "New Tab (_blank)", value: true }
      ]
    },
    dot: {
      type: "radio",
      label: "Indicator Dot",
      options: [
        { label: "None", value: "none" },
        { label: "Dot", value: "solid" },
        { label: "Pulsing", value: "pulse" }
      ]
    },
    variant: {
      type: "select",
      label: "Visual Style",
      options: [
        { label: "Primary (Default)", value: "default" },
        { label: "Secondary", value: "secondary" },
        { label: "Muted", value: "muted" },
        { label: "Outline", value: "outline" },
        { label: "Destructive", value: "destructive" },
        { label: "Custom", value: "custom" }
      ]
    },
    customColor: createColorPickerField({
      label: "Custom Background Color"
    }),
    textColor: createColorPickerField({
      label: "Custom Text Color"
    }),
    size: createResponsiveSelectField({
      label: "Size",
      fallback: "default",
      options: [
        { label: "Small", value: "sm" },
        { label: "Standard (Default)", value: "default" },
        { label: "Large", value: "lg" }
      ]
    }),
    typography: createTypographyField({
      label: "Typography"
    }),
    borderStyle: {
      type: "select",
      label: "Border Type",
      options: [
        { label: "None", value: "none" },
        { label: "Solid", value: "solid" },
        { label: "Dashed", value: "dashed" },
        { label: "Dotted", value: "dotted" },
        { label: "Double", value: "double" }
      ]
    },
    borderWidthPx: createResponsiveSliderField({
      label: "Border Width",
      min: 0,
      max: 12,
      step: 1,
      unit: "px",
      fallback: 1
    }),
    borderColor: createColorPickerField({
      label: "Border Color"
    }),
    borderRadiusPx: createResponsiveSliderField({
      label: "Corner Radius",
      min: 0,
      max: 64,
      step: 1,
      unit: "px",
      fallback: 0,
      description: "0 = pill (fully rounded)"
    }),
    paddingXPx: createResponsiveSliderField({
      label: "Padding Horizontal",
      min: 0,
      max: 48,
      step: 2,
      unit: "px",
      fallback: 0,
      description: "0 = follow size preset"
    }),
    paddingYPx: createResponsiveSliderField({
      label: "Padding Vertical",
      min: 0,
      max: 24,
      step: 2,
      unit: "px",
      fallback: 0,
      description: "0 = follow size preset"
    }),
    align: {
      type: "radio",
      label: "Alignment",
      options: [
        { label: "Left", value: "left" },
        { label: "Center", value: "center" },
        { label: "Right", value: "right" }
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
  renderFields: ({ fields }) => /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)(import_jsx_runtime30.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)(import_core17.FieldTab, { label: "Content", children: [
      fields.label,
      fields.href,
      fields.targetBlank,
      fields.dot
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)(import_core17.FieldTab, { label: "Style", children: [
      fields.variant,
      fields.size,
      fields.typography,
      fields.customColor,
      fields.textColor,
      /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { className: "border-t border-border pt-2", children: [
        fields.borderStyle,
        fields.borderWidthPx,
        fields.borderColor,
        fields.borderRadiusPx,
        fields.paddingXPx,
        fields.paddingYPx
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)(import_core17.FieldTab, { label: "Advanced", children: [
      fields.align,
      fields.paddingY
    ] })
  ] }),
  defaultProps: {
    label: "New",
    href: "",
    targetBlank: false,
    align: "left",
    variant: "default",
    size: "default",
    dot: "none",
    paddingY: "none",
    typography: {},
    borderStyle: "none",
    borderWidthPx: 1,
    borderRadiusPx: 0,
    paddingXPx: 0,
    paddingYPx: 0
  },
  render: ({
    id,
    label = "New",
    href = "",
    targetBlank = false,
    align = "left",
    variant = "default",
    size = "default",
    dot = "none",
    customColor,
    textColor,
    paddingY = "none",
    typography,
    borderStyle = "none",
    borderWidthPx = 1,
    borderColor,
    borderRadiusPx = 0,
    paddingXPx = 0,
    paddingYPx = 0
  }) => {
    const safeHref = normalizeLinkHref(href);
    const alignClasses2 = {
      left: "justify-start",
      center: "justify-center",
      right: "justify-end"
    };
    const paddingClasses6 = {
      none: "py-0",
      sm: "py-2",
      md: "py-4",
      lg: "py-8"
    };
    const variantClasses = {
      default: "bg-primary text-primary-foreground",
      secondary: "bg-secondary text-secondary-foreground",
      muted: "bg-muted text-muted-foreground",
      outline: "border border-border text-foreground",
      destructive: "bg-destructive text-white",
      custom: "text-foreground"
    };
    const resolvedSize = readResponsiveSelect(size, "default");
    const isResponsiveSize = isResponsiveSelectObject(size);
    const sizeClass = isResponsiveSize ? cn(
      BADGE_SIZE_BASE[resolvedSize.mobile],
      resolvedSize.tablet !== resolvedSize.mobile && BADGE_SIZE_MD[resolvedSize.tablet],
      resolvedSize.desktop !== resolvedSize.tablet && BADGE_SIZE_XL[resolvedSize.desktop]
    ) : BADGE_SIZE_BASE[resolvedSize.desktop] || "px-3 py-1 text-sm";
    const dotSize = isResponsiveSize ? cn(
      DOT_SIZE_BASE[resolvedSize.mobile],
      resolvedSize.tablet !== resolvedSize.mobile && DOT_SIZE_MD[resolvedSize.tablet],
      resolvedSize.desktop !== resolvedSize.tablet && DOT_SIZE_XL[resolvedSize.desktop]
    ) : DOT_SIZE_BASE[resolvedSize.desktop] || "size-2";
    const borderWidthResolved = readResponsiveNumber(borderWidthPx, 1);
    const borderRadiusResolved = readResponsiveNumber(borderRadiusPx, 0);
    const paddingXResolved = readResponsiveNumber(paddingXPx, 0);
    const paddingYResolved = readResponsiveNumber(paddingYPx, 0);
    const hasBorder = borderStyle !== "none" && Math.max(borderWidthResolved.mobile, borderWidthResolved.tablet, borderWidthResolved.desktop) > 0;
    const responsiveBorderWidth = hasBorder && isResponsiveObject(borderWidthPx);
    const responsiveRadius = isResponsiveObject(borderRadiusPx) && Math.max(borderRadiusResolved.mobile, borderRadiusResolved.tablet, borderRadiusResolved.desktop) > 0;
    const responsivePaddingX = isResponsiveObject(paddingXPx) && Math.max(paddingXResolved.mobile, paddingXResolved.tablet, paddingXResolved.desktop) > 0;
    const responsivePaddingY = isResponsiveObject(paddingYPx) && Math.max(paddingYResolved.mobile, paddingYResolved.tablet, paddingYResolved.desktop) > 0;
    const instanceClass = toInstanceClass(
      "alskar-badge",
      id,
      JSON.stringify({ borderWidthResolved, borderRadiusResolved, paddingXResolved, paddingYResolved })
    );
    const blockDeclarations = [
      ...responsiveBorderWidth ? [
        {
          property: "border-width",
          values: borderWidthResolved,
          format: (v) => `${clampCssNumber(v, 0, 12)}px`
        }
      ] : [],
      ...responsiveRadius ? [
        {
          property: "border-radius",
          values: borderRadiusResolved,
          format: (v) => `${clampCssNumber(v, 0, 999)}px`
        }
      ] : []
    ];
    const optionalDeclarations = [
      ...responsivePaddingX ? [
        { property: "padding-left", values: paddingXResolved, min: 0, max: 48 },
        { property: "padding-right", values: paddingXResolved, min: 0, max: 48 }
      ] : [],
      ...responsivePaddingY ? [
        { property: "padding-top", values: paddingYResolved, min: 0, max: 24 },
        { property: "padding-bottom", values: paddingYResolved, min: 0, max: 24 }
      ] : []
    ];
    const responsiveCss = [
      blockDeclarations.length ? buildResponsiveBlockCss(instanceClass, blockDeclarations) : "",
      optionalDeclarations.length ? buildResponsiveOptionalBlockCss(instanceClass, optionalDeclarations) : ""
    ].filter(Boolean).join("\n");
    const customStyle = {};
    if (variant === "custom") {
      if (customColor) customStyle.backgroundColor = safeColorOr(customColor, "transparent");
      if (textColor) customStyle.color = safeColorOr(textColor, "inherit");
    }
    if (hasBorder) {
      if (!responsiveBorderWidth) {
        customStyle.borderWidth = `${clampCssNumber(borderWidthResolved.desktop, 0, 12)}px`;
      }
      customStyle.borderStyle = borderStyle;
      if (borderColor) customStyle.borderColor = safeColorOr(borderColor, "currentColor");
    }
    if (!responsiveRadius && borderRadiusResolved.desktop > 0) {
      customStyle.borderRadius = `${clampCssNumber(borderRadiusResolved.desktop, 0, 999)}px`;
    }
    if (!responsivePaddingX && paddingXResolved.desktop > 0) {
      const px = clampCssNumber(paddingXResolved.desktop, 0, 48);
      customStyle.paddingLeft = customStyle.paddingRight = `${px}px`;
    }
    if (!responsivePaddingY && paddingYResolved.desktop > 0) {
      const py = clampCssNumber(paddingYResolved.desktop, 0, 24);
      customStyle.paddingTop = customStyle.paddingBottom = `${py}px`;
    }
    const renderDot = () => {
      if (dot === "solid") {
        return /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
          "span",
          {
            "aria-hidden": "true",
            className: cn("shrink-0 rounded-full bg-current", dotSize)
          }
        );
      }
      if (dot === "pulse") {
        return /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("span", { "aria-hidden": "true", className: cn("relative flex shrink-0", dotSize), children: [
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { className: "absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-75" }),
          /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("span", { className: cn("relative inline-flex rounded-full bg-current", dotSize) })
        ] });
      }
      return null;
    };
    const badgeClasses = cn(
      "inline-flex max-w-full items-center gap-1.5 whitespace-nowrap rounded-full font-medium",
      variantClasses[variant] || "bg-primary text-primary-foreground",
      sizeClass,
      typographyClassNames(typography),
      responsiveCss && instanceClass
    );
    const badge = /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("span", { className: badgeClasses, style: customStyle, children: [
      renderDot(),
      label
    ] });
    return /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)(import_jsx_runtime30.Fragment, { children: [
      responsiveCss && /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("style", { children: responsiveCss }),
      /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
        "div",
        {
          className: cn(
            "flex w-full",
            alignClasses2[align] || "justify-start",
            paddingClasses6[paddingY] || "py-0"
          ),
          children: safeHref ? /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
            "a",
            {
              href: safeHref,
              target: targetBlank ? "_blank" : void 0,
              rel: targetBlank ? "noreferrer noopener" : void 0,
              children: badge
            }
          ) : badge
        }
      )
    ] });
  }
};

// src/components/icon.tsx
var import_core19 = require("@puckeditor/core");

// src/fields/icon-picker-field.tsx
var import_react7 = require("react");
var import_core18 = require("@puckeditor/core");
var import_jsx_runtime31 = require("react/jsx-runtime");
var ICON_OPTIONS = [
  { value: "Sparkles", label: "Sparkles", icon: Sparkles },
  { value: "Star", label: "Star", icon: Star },
  { value: "Heart", label: "Heart", icon: Heart },
  { value: "Zap", label: "Zap", icon: Zap },
  { value: "Flame", label: "Flame", icon: Flame },
  { value: "Rocket", label: "Rocket", icon: Rocket },
  { value: "Lightbulb", label: "Lightbulb", icon: Lightbulb },
  { value: "Award", label: "Award", icon: Award },
  { value: "Trophy", label: "Trophy", icon: Trophy },
  { value: "Target", label: "Target", icon: Target },
  { value: "TrendingUp", label: "Trending Up", icon: TrendingUp },
  { value: "Gem", label: "Gem", icon: Gem },
  { value: "Crown", label: "Crown", icon: Crown },
  { value: "Medal", label: "Medal", icon: Medal },
  { value: "Handshake", label: "Handshake", icon: Handshake },
  { value: "ArrowRight", label: "Arrow Right", icon: ArrowRight },
  { value: "ArrowLeft", label: "Arrow Left", icon: ArrowLeft },
  { value: "ArrowUp", label: "Arrow Up", icon: ArrowUp },
  { value: "ArrowDown", label: "Arrow Down", icon: ArrowDown },
  { value: "ArrowUpRight", label: "Arrow Up Right", icon: ArrowUpRight },
  { value: "ChevronRight", label: "Chevron Right", icon: ChevronRight },
  { value: "ChevronLeft", label: "Chevron Left", icon: ChevronLeft },
  { value: "ChevronDown", label: "Chevron Down", icon: ChevronDown },
  { value: "ChevronUp", label: "Chevron Up", icon: ChevronUp },
  { value: "Check", label: "Check", icon: Check },
  { value: "CheckCircle", label: "Check Circle", icon: CircleCheckBig },
  { value: "CheckCircle2", label: "Check Circle 2", icon: CircleCheck },
  { value: "X", label: "X", icon: X },
  { value: "XCircle", label: "X Circle", icon: CircleX },
  { value: "Plus", label: "Plus", icon: Plus },
  { value: "Minus", label: "Minus", icon: Minus },
  { value: "Menu", label: "Menu", icon: Menu },
  { value: "ThumbsUp", label: "Thumbs Up", icon: ThumbsUp },
  { value: "ThumbsDown", label: "Thumbs Down", icon: ThumbsDown },
  { value: "Info", label: "Info", icon: Info },
  { value: "AlertCircle", label: "Alert Circle", icon: CircleExclamationPoint },
  { value: "HelpCircle", label: "Help Circle", icon: CircleQuestionMark },
  { value: "Quote", label: "Quote", icon: Quote },
  { value: "MessageCircle", label: "Message", icon: MessageCircle },
  { value: "Send", label: "Send", icon: Send },
  { value: "Search", label: "Search", icon: Search },
  { value: "Filter", label: "Filter", icon: Funnel },
  { value: "SlidersHorizontal", label: "Sliders", icon: SlidersHorizontal },
  { value: "RefreshCw", label: "Refresh", icon: RefreshCw },
  { value: "ExternalLink", label: "External Link", icon: ExternalLink },
  { value: "Link", label: "Link", icon: Link },
  { value: "Share2", label: "Share", icon: Share2 },
  { value: "Download", label: "Download", icon: Download },
  { value: "Upload", label: "Upload", icon: Upload },
  { value: "Copy", label: "Copy", icon: Copy },
  { value: "Edit", label: "Edit", icon: SquarePen },
  { value: "Edit2", label: "Edit 2", icon: Pen },
  { value: "Trash", label: "Trash", icon: Trash },
  { value: "Trash2", label: "Trash 2", icon: Trash },
  { value: "Lock", label: "Lock", icon: Lock },
  { value: "Unlock", label: "Unlock", icon: LockOpen },
  { value: "Key", label: "Key", icon: Key },
  { value: "Eye", label: "Eye", icon: Eye },
  { value: "Pin", label: "Pin", icon: Pin },
  { value: "Flag", label: "Flag", icon: Flag },
  { value: "Bookmark", label: "Bookmark", icon: Bookmark },
  { value: "Bell", label: "Bell", icon: Bell },
  { value: "User", label: "User", icon: User },
  { value: "Users", label: "Users", icon: Users },
  { value: "Home", label: "Home", icon: House },
  { value: "Building2", label: "Building", icon: BuildingComplex },
  { value: "Landmark", label: "Landmark", icon: Landmark },
  { value: "Briefcase", label: "Briefcase", icon: Briefcase },
  { value: "GraduationCap", label: "Graduation", icon: GraduationCap },
  { value: "Phone", label: "Phone", icon: Phone },
  { value: "Mail", label: "Mail", icon: Mail },
  { value: "MapPin", label: "Map Pin", icon: MapPin },
  { value: "Compass", label: "Compass", icon: Compass },
  { value: "Globe", label: "Globe", icon: Globe },
  { value: "Calendar", label: "Calendar", icon: Calendar },
  { value: "Clock", label: "Clock", icon: Clock },
  { value: "Timer", label: "Timer", icon: Timer },
  { value: "Settings", label: "Settings", icon: Settings },
  { value: "Wrench", label: "Wrench", icon: Wrench },
  { value: "Hammer", label: "Hammer", icon: Hammer },
  { value: "Scissors", label: "Scissors", icon: Scissors },
  { value: "PenTool", label: "Pen Tool", icon: PenTool },
  { value: "Palette", label: "Palette", icon: Palette },
  { value: "Camera", label: "Camera", icon: Camera },
  { value: "Image", label: "Image", icon: Image },
  { value: "Video", label: "Video", icon: Video },
  { value: "Music", label: "Music", icon: EighthNotes },
  { value: "Mic", label: "Mic", icon: Mic },
  { value: "Headphones", label: "Headphones", icon: Headphones },
  { value: "Play", label: "Play", icon: Play },
  { value: "Pause", label: "Pause", icon: Pause },
  { value: "Smartphone", label: "Smartphone", icon: Smartphone },
  { value: "Tablet", label: "Tablet", icon: Tablet },
  { value: "Laptop", label: "Laptop", icon: Laptop },
  { value: "Monitor", label: "Monitor", icon: Monitor },
  { value: "MousePointerClick", label: "Mouse Click", icon: MousePointerClick },
  { value: "Wifi", label: "Wifi", icon: Wifi },
  { value: "Cloud", label: "Cloud", icon: Cloud },
  { value: "Sun", label: "Sun", icon: Sun },
  { value: "Moon", label: "Moon", icon: Moon },
  { value: "Leaf", label: "Leaf", icon: Leaf },
  { value: "Dog", label: "Dog", icon: Dog },
  { value: "Cat", label: "Cat", icon: Cat },
  { value: "Bird", label: "Bird", icon: Bird },
  { value: "Fish", label: "Fish", icon: Fish },
  { value: "Dumbbell", label: "Dumbbell", icon: Dumbbell },
  { value: "Bike", label: "Bike", icon: Bike },
  { value: "Car", label: "Car", icon: Car },
  { value: "Plane", label: "Plane", icon: Plane },
  { value: "Ship", label: "Ship", icon: Ship },
  { value: "Anchor", label: "Anchor", icon: Anchor },
  { value: "ShoppingBag", label: "Shopping Bag", icon: ShoppingBag },
  { value: "ShoppingCart", label: "Shopping Cart", icon: ShoppingCart },
  { value: "CreditCard", label: "Credit Card", icon: CreditCard },
  { value: "Package", label: "Package", icon: Package },
  { value: "Truck", label: "Truck", icon: Truck },
  { value: "Tag", label: "Tag", icon: Tag },
  { value: "Gift", label: "Gift", icon: Gift },
  { value: "Percent", label: "Percent", icon: Percent },
  { value: "Shield", label: "Shield", icon: Shield },
  { value: "ShieldCheck", label: "Shield Check", icon: ShieldCheck },
  { value: "Stethoscope", label: "Stethoscope", icon: Stethoscope },
  { value: "HeartPulse", label: "Heart Pulse", icon: HeartPulse },
  { value: "Code", label: "Code", icon: Code },
  { value: "Terminal", label: "Terminal", icon: Terminal },
  { value: "Database", label: "Database", icon: Database },
  { value: "Server", label: "Server", icon: Server },
  { value: "Cpu", label: "Cpu", icon: Cpu },
  { value: "Layers", label: "Layers", icon: Layers },
  { value: "Grid", label: "Grid", icon: Grid3x3 },
  { value: "Box", label: "Box", icon: Box },
  { value: "Component", label: "Component", icon: Component },
  { value: "Folder", label: "Folder", icon: Folder },
  { value: "FileText", label: "File Text", icon: FileText },
  { value: "Clipboard", label: "Clipboard", icon: Clipboard },
  { value: "BookOpen", label: "Book Open", icon: BookOpen },
  { value: "Printer", label: "Printer", icon: Printer }
];
var ICON_MAP = new Map(ICON_OPTIONS.map((option) => [option.value, option]));
function resolveIconOption(value) {
  return value && ICON_MAP.get(value) || ICON_MAP.get("Sparkles");
}
function IconPickerFieldRender({
  value,
  onChange,
  label = "Icon"
}) {
  const [query, setQuery] = (0, import_react7.useState)("");
  const current = resolveIconOption(value);
  const filtered = (0, import_react7.useMemo)(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ICON_OPTIONS;
    return ICON_OPTIONS.filter(
      (option) => option.value.toLowerCase().includes(q) || option.label.toLowerCase().includes(q)
    );
  }, [query]);
  return /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)(import_core18.FieldLabel, { label, children: [
    /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { className: "flex items-center gap-2 pt-1", children: [
      /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("div", { className: "flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border bg-muted/40 text-foreground", children: /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(current.icon, { size: 16, strokeWidth: 2, "aria-hidden": "true" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
        Input,
        {
          type: "search",
          value: query,
          placeholder: `${current.label} \u2014 search icons\u2026`,
          onChange: (e) => setQuery(e.target.value),
          className: "h-8 text-xs bg-background",
          "aria-label": "Search icons"
        }
      )
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)(
      "div",
      {
        role: "listbox",
        "aria-label": "Icon list",
        className: "mt-2 grid max-h-48 grid-cols-9 gap-1 overflow-y-auto rounded-md border border-border bg-background p-1.5",
        children: [
          filtered.map((option) => {
            const isActive = option.value === current.value;
            return /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
              "button",
              {
                type: "button",
                role: "option",
                "aria-selected": isActive,
                title: option.label,
                onClick: () => onChange(option.value),
                className: cn(
                  "flex h-7 w-full items-center justify-center rounded transition-colors",
                  isActive ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                ),
                children: /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(option.icon, { size: 15, strokeWidth: isActive ? 2.5 : 2, "aria-hidden": "true" })
              },
              option.value
            );
          }),
          filtered.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("p", { className: "col-span-9 py-3 text-center text-[10px] text-muted-foreground", children: [
            "No icons match \u201C",
            query,
            "\u201D"
          ] })
        ]
      }
    )
  ] });
}
function createIconPickerField(options = {}) {
  return {
    type: "custom",
    label: options.label || "Icon",
    render: ({ value, onChange }) => /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(IconPickerFieldRender, { value, onChange, label: options.label })
  };
}

// src/components/icon.tsx
var import_jsx_runtime32 = require("react/jsx-runtime");
var Icon2 = {
  label: "Icon",
  fields: {
    icon: createIconPickerField({ label: "Icon" }),
    href: { type: "text", label: "Link URL (Optional)" },
    targetBlank: { type: "radio", label: "Open Link In", options: [
      { label: "Same Tab", value: "same" },
      { label: "New Tab", value: "blank" }
    ] },
    iconColor: createColorPickerField({
      label: "Icon Color",
      presets: TEXT_COLOR_PRESETS
    }),
    sizePx: createResponsiveSliderField({
      label: "Icon Size",
      min: 16,
      max: 256,
      step: 2,
      unit: "px",
      fallback: 24
    }),
    strokeWidth: createSliderField({
      label: "Stroke Width",
      min: 0.5,
      max: 3,
      step: 0.25
    }),
    backgroundColor: createColorPickerField({
      label: "Background Color"
    }),
    paddingPx: createResponsiveSliderField({
      label: "Padding",
      min: 0,
      max: 64,
      step: 2,
      unit: "px",
      fallback: 12
    }),
    borderRadiusPx: createResponsiveSliderField({
      label: "Corner Radius",
      min: 0,
      max: 48,
      step: 1,
      unit: "px",
      fallback: 8
    }),
    shadow: { type: "select", label: "Shadow", options: [
      { label: "None", value: "none" },
      { label: "Small", value: "sm" },
      { label: "Medium", value: "md" },
      { label: "Large", value: "lg" }
    ] },
    align: { type: "radio", label: "Alignment", options: [
      { label: "Left", value: "left" },
      { label: "Center", value: "center" },
      { label: "Right", value: "right" }
    ] },
    maxWidth: { type: "select", label: "Content Width", options: [
      { label: "Full Width", value: "full" },
      { label: "Max 2XL", value: "2xl" },
      { label: "Max 3XL", value: "3xl" },
      { label: "Max 4XL", value: "4xl" },
      { label: "Max 5XL", value: "5xl" },
      { label: "Max 6XL", value: "6xl" }
    ] },
    paddingY: { type: "select", label: "Vertical Spacing", options: [
      { label: "None", value: "none" },
      { label: "Small", value: "sm" },
      { label: "Standard", value: "md" },
      { label: "Large", value: "lg" }
    ] }
  },
  renderFields: ({ fields }) => /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)(import_jsx_runtime32.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)(import_core19.FieldTab, { label: "Content", children: [
      fields.icon,
      /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)(import_core19.FieldGroup, { label: "Link", children: [
        fields.href,
        fields.targetBlank
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)(import_core19.FieldTab, { label: "Style", children: [
      /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)(import_core19.FieldGroup, { label: "Icon", children: [
        fields.iconColor,
        fields.sizePx,
        fields.strokeWidth
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)(import_core19.FieldGroup, { label: "Background", children: [
        fields.backgroundColor,
        fields.paddingPx,
        fields.borderRadiusPx,
        fields.shadow
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)(import_core19.FieldTab, { label: "Advanced", children: [
      fields.align,
      fields.maxWidth,
      fields.paddingY
    ] })
  ] }),
  defaultProps: {
    icon: "Sparkles",
    href: "",
    targetBlank: "same",
    iconColor: "#021024",
    sizePx: 24,
    strokeWidth: 2,
    backgroundColor: "transparent",
    paddingPx: 12,
    borderRadiusPx: 8,
    shadow: "none",
    align: "center",
    maxWidth: "full",
    paddingY: "none"
  },
  render: ({
    id,
    icon = "Sparkles",
    href = "",
    targetBlank = "same",
    iconColor,
    sizePx = 24,
    strokeWidth = 2,
    backgroundColor,
    paddingPx = 12,
    borderRadiusPx = 8,
    shadow = "none",
    align = "center",
    maxWidth = "full",
    paddingY = "none"
  }) => {
    const { icon: LucideIcon } = resolveIconOption(icon);
    const alignClasses2 = {
      left: "justify-start",
      center: "justify-center",
      right: "justify-end"
    };
    const maxWidthClasses6 = {
      full: "",
      "2xl": "max-w-2xl",
      "3xl": "max-w-3xl",
      "4xl": "max-w-4xl",
      "5xl": "max-w-5xl",
      "6xl": "max-w-6xl"
    };
    const spacingClasses = {
      none: "py-0",
      sm: "py-2",
      md: "py-4",
      lg: "py-8"
    };
    const shadowClasses2 = {
      none: "",
      sm: "shadow-sm",
      md: "shadow-md",
      lg: "shadow-lg"
    };
    const sizeResolved = readResponsiveNumber(sizePx, 24);
    const paddingResolved = readResponsiveNumber(paddingPx, 12);
    const radiusResolved = readResponsiveNumber(borderRadiusPx, 8);
    const responsiveSize = isResponsiveObject(sizePx);
    const responsivePadding = isResponsiveObject(paddingPx);
    const responsiveRadius = isResponsiveObject(borderRadiusPx);
    const baseClass = toInstanceClass(
      "alskar-icon",
      id,
      JSON.stringify({ sizeResolved, paddingResolved, radiusResolved })
    );
    const boxClass = `${baseClass}-box`;
    const svgClass = `${baseClass}-svg`;
    const boxDeclarations = [
      ...responsivePadding ? [
        {
          property: "padding",
          values: paddingResolved,
          format: (v) => `${clampCssNumber(v, 0, 64)}px`
        }
      ] : [],
      ...responsiveRadius ? [
        {
          property: "border-radius",
          values: radiusResolved,
          format: (v) => `${clampCssNumber(v, 0, 48)}px`
        }
      ] : []
    ];
    const svgDeclarations = responsiveSize ? [
      {
        property: "width",
        values: sizeResolved,
        format: (v) => `${clampCssNumber(v, 16, 256)}px`
      },
      {
        property: "height",
        values: sizeResolved,
        format: (v) => `${clampCssNumber(v, 16, 256)}px`
      }
    ] : [];
    const responsiveCss = [
      boxDeclarations.length ? buildResponsiveBlockCss(boxClass, boxDeclarations) : "",
      svgDeclarations.length ? buildResponsiveBlockCss(svgClass, svgDeclarations) : ""
    ].filter(Boolean).join("\n");
    const badge = /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
      "span",
      {
        className: cn(
          "inline-flex items-center justify-center",
          shadowClasses2[shadow],
          boxDeclarations.length > 0 && boxClass
        ),
        style: {
          color: iconColor || void 0,
          backgroundColor: backgroundColor || void 0,
          ...responsivePadding ? {} : { padding: clampCssNumber(paddingResolved.desktop, 0, 64) },
          ...responsiveRadius ? {} : { borderRadius: clampCssNumber(radiusResolved.desktop, 0, 48) }
        },
        children: /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
          LucideIcon,
          {
            size: responsiveSize ? void 0 : clampCssNumber(sizeResolved.desktop, 16, 256),
            className: responsiveSize ? svgClass : void 0,
            strokeWidth,
            "aria-hidden": "true"
          }
        )
      }
    );
    const safeHref = normalizeLinkHref(href);
    return /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)(import_jsx_runtime32.Fragment, { children: [
      responsiveCss && /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("style", { children: responsiveCss }),
      /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("div", { className: cn("w-full", spacingClasses[paddingY]), children: /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("div", { className: cn("flex", maxWidthClasses6[maxWidth], alignClasses2[align]), children: safeHref ? /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
        "a",
        {
          href: safeHref,
          target: targetBlank === "blank" ? "_blank" : void 0,
          rel: targetBlank === "blank" ? "noopener noreferrer" : void 0,
          className: "inline-flex transition-transform hover:scale-105",
          children: badge
        }
      ) : badge }) })
    ] });
  }
};

// src/components/divider.tsx
var import_react8 = require("react");
var import_core20 = require("@puckeditor/core");
var import_jsx_runtime33 = require("react/jsx-runtime");
var CSS_LINE_STYLES = /* @__PURE__ */ new Set(["solid", "dashed", "dotted", "gradient"]);
var PATTERN_TILES = {
  // Line
  double: /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)(import_jsx_runtime33.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("line", { x1: "0", y1: "4", x2: "24", y2: "4" }),
    /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("line", { x1: "0", y1: "9", x2: "24", y2: "9" })
  ] }),
  curly: /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("path", { d: "M0 6 c3 -6 6 -6 6 0 c0 6 3 6 3 0 c0 -6 3 -6 3 0 c0 6 3 6 3 0 c0 -6 3 -6 3 0 c0 6 3 6 3 0" }),
  curved: /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("path", { d: "M0 10 Q12 -2 24 10" }),
  slashes: /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)(import_jsx_runtime33.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("line", { x1: "2", y1: "10", x2: "9", y2: "2" }),
    /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("line", { x1: "10", y1: "10", x2: "17", y2: "2" })
  ] }),
  squared: /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("rect", { x: "7", y: "2.5", width: "10", height: "7" }),
  wavy: /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("path", { d: "M0 6 q6 -6 12 0 q6 6 12 0" }),
  zigzag: /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("path", { d: "M0 10 L6 2 L12 10 L18 2 L24 10" }),
  // Pattern
  multiple: /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)(import_jsx_runtime33.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("line", { x1: "0", y1: "3.5", x2: "24", y2: "3.5" }),
    /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("line", { x1: "0", y1: "6.5", x2: "24", y2: "6.5" }),
    /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("line", { x1: "0", y1: "9.5", x2: "24", y2: "9.5" })
  ] }),
  arrows: /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("path", { d: "M0 6 H15 M11 2 L17 6 L11 10" }),
  pluses: /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("path", { d: "M12 2 V10 M8 6 H16" }),
  rhombus: /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("path", { d: "M12 2 L18 6 L12 10 L6 6 Z" }),
  parallelogram: /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("path", { d: "M7 3 H21 L17 9 H3 Z" }),
  rectangles: /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("rect", { x: "6", y: "2.5", width: "12", height: "7" }),
  // Tribal
  tribal: /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("path", { d: "M0 6 H12 M8 2 L13 6 L8 10 M14 2 L19 6 L14 10 M20 6 H24" })
};
function DividerPattern({
  style,
  color,
  strokeWidth,
  className
}) {
  const patternId = `divider-${(0, import_react8.useId)().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const tile = PATTERN_TILES[style] || PATTERN_TILES.wavy;
  return /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)(
    "svg",
    {
      className: cn("block h-3 w-full", className),
      "aria-hidden": "true",
      role: "presentation",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("pattern", { id: patternId, width: "24", height: "12", patternUnits: "userSpaceOnUse", children: /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(
          "g",
          {
            stroke: color,
            strokeWidth,
            fill: "none",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            children: tile
          }
        ) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("rect", { width: "100%", height: "12", fill: `url(#${patternId})` })
      ]
    }
  );
}
var Divider = {
  label: "Divider",
  fields: {
    style: {
      type: "select",
      label: "Line Style",
      options: [
        // Line
        { label: "Solid", value: "solid" },
        { label: "Double", value: "double" },
        { label: "Dotted", value: "dotted" },
        { label: "Dashed", value: "dashed" },
        { label: "Curly", value: "curly" },
        { label: "Curved", value: "curved" },
        { label: "Slashes", value: "slashes" },
        { label: "Squared", value: "squared" },
        { label: "Wavy", value: "wavy" },
        { label: "Zigzag", value: "zigzag" },
        // Pattern
        { label: "Multiple", value: "multiple" },
        { label: "Arrows", value: "arrows" },
        { label: "Pluses", value: "pluses" },
        { label: "Rhombus", value: "rhombus" },
        { label: "Parallelogram", value: "parallelogram" },
        { label: "Rectangles", value: "rectangles" },
        // Tribal
        { label: "Tribal", value: "tribal" }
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
      label: "Badge / Text Label (Optional)",
      // Inline editing: klik teks langsung di canvas
      contentEditable: true,
      placeholder: "Label"
    },
    color: createColorPickerField({
      label: "Line Color"
    })
  },
  renderFields: ({ fields }) => /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)(import_jsx_runtime33.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(import_core20.FieldTab, { label: "Content", children: fields.label }),
    /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)(import_core20.FieldTab, { label: "Style", children: [
      fields.style,
      fields.thickness,
      fields.color
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)(import_core20.FieldTab, { label: "Advanced", children: [
      fields.width,
      fields.align,
      fields.spacing
    ] })
  ] }),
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
    const alignClasses2 = {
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
      dotted: "border-dotted",
      gradient: "border-solid"
    };
    const thicknessClasses = {
      thin: "border-t",
      medium: "border-t-2",
      thick: "border-t-4"
    };
    const patternStrokeWidths = {
      thin: 1,
      medium: 2,
      thick: 3
    };
    const isCssStyle = CSS_LINE_STYLES.has(style);
    const isPattern = style in PATTERN_TILES;
    const renderLine = (withGrow) => {
      if (isCssStyle) {
        return /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(
          "div",
          {
            className: cn(
              withGrow && "grow",
              thicknessClasses[thickness] || "border-t",
              borderStyleClasses[style] || "border-solid",
              !color && "border-border"
            ),
            style: color ? { borderColor: color } : void 0
          }
        );
      }
      if (isPattern) {
        return /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("div", { className: cn(withGrow && "grow"), children: /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(
          DividerPattern,
          {
            style,
            color: color || "currentColor",
            strokeWidth: patternStrokeWidths[thickness] || 1,
            className: !color ? "text-muted-foreground" : void 0
          }
        ) });
      }
      return null;
    };
    const hasBadge = typeof label === "string" ? label.trim().length > 0 : Boolean(label);
    return /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("div", { className: cn("w-full", spacingClasses[spacing] || "py-4"), children: hasBadge ? /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)(
      "div",
      {
        className: cn(
          "relative flex items-center",
          widthClasses[width] || "w-full",
          alignClasses2[align] || "mx-auto"
        ),
        children: [
          renderLine(true),
          /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("span", { className: "shrink-0 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground select-none", children: label }),
          renderLine(true)
        ]
      }
    ) : /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("div", { className: cn(widthClasses[width] || "w-full", alignClasses2[align] || "mx-auto"), children: renderLine(false) }) });
  }
};

// src/components/google-maps.tsx
var import_core22 = require("@puckeditor/core");

// src/fields/maps-location-field.tsx
var import_core21 = require("@puckeditor/core");
var import_jsx_runtime34 = require("react/jsx-runtime");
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
  return /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(import_core21.FieldLabel, { label, icon: /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(MapPin, { className: "w-3.5 h-3.5" }), children: /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)("div", { className: "space-y-2 pt-1", children: [
    /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(
      Input,
      {
        type: "text",
        value: value || "",
        onChange: (e) => onChange(e.target.value),
        placeholder: "e.g. Monas, Jakarta / -6.175392,106.827153 / paste Maps URL",
        className: "h-9 text-xs bg-background"
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)(
      "div",
      {
        className: `flex items-start gap-1.5 rounded-md border px-2 py-1.5 text-[11px] leading-tight ${loc.kind === "coords" ? "border-primary/30 bg-primary/5 text-primary" : loc.kind === "query" ? "border-border/70 bg-muted/50 text-muted-foreground" : value ? "border-destructive/30 bg-destructive/5 text-destructive" : "border-border/50 bg-muted/30 text-muted-foreground/70"}`,
        children: [
          loc.kind === "coords" ? /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(MapPinned, { className: "w-3.5 h-3.5 shrink-0 mt-0.5" }) : loc.kind === "query" ? /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(Search, { className: "w-3.5 h-3.5 shrink-0 mt-0.5" }) : /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(TriangleExclamationPoint, { className: "w-3.5 h-3.5 shrink-0 mt-0.5" }),
          /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("span", { className: "min-w-0 break-words", children: loc.kind === "coords" ? /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)(import_jsx_runtime34.Fragment, { children: [
            "Exact pin at ",
            loc.label
          ] }) : loc.kind === "query" ? /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)(import_jsx_runtime34.Fragment, { children: [
            'Search query: "',
            loc.label,
            '" \u2014 if the name is ambiguous, paste a Maps link or coordinates instead'
          ] }) : value ? /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(import_jsx_runtime34.Fragment, { children: "Could not parse this link (or short link). Open it in Google Maps, right-click the place, and copy the full URL or coordinates." }) : "No location set yet." })
        ]
      }
    ),
    description && /* @__PURE__ */ (0, import_jsx_runtime34.jsx)("p", { className: "text-[10px] text-muted-foreground/75 leading-tight", children: description })
  ] }) });
}
function createMapsLocationField(options = {}) {
  const { label = "Location", description } = options;
  return {
    type: "custom",
    label,
    render: ({ value, onChange }) => /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(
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
var import_jsx_runtime35 = require("react/jsx-runtime");
var heightClasses = {
  sm: "h-64",
  md: "h-96",
  lg: "h-[32rem]",
  xl: "h-[40rem]",
  "2xl": "h-[48rem]"
};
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
  return /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(
    "div",
    {
      className: cn(
        "w-full mx-auto px-4 sm:px-6",
        maxWidthClasses3[maxWidth] || "max-w-full",
        paddingClasses3[paddingY] || "py-8"
      ),
      children: embedQuery ? /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(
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
      ) : /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)(
        "div",
        {
          className: cn(
            "w-full flex flex-col items-center justify-center gap-2 bg-muted border border-dashed rounded-sm",
            heightClasses[height] || "h-96"
          ),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(MapPin, { className: "size-6 text-muted-foreground" }),
            /* @__PURE__ */ (0, import_jsx_runtime35.jsx)("p", { className: "text-sm text-muted-foreground", children: "Enter an address, coordinates (lat,lng), or paste a Google Maps link." })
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
  renderFields: ({ fields }) => /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)(import_jsx_runtime35.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)(import_core22.FieldTab, { label: "Content", children: [
      fields.address,
      fields.zoom
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)(import_core22.FieldTab, { label: "Style", children: [
      fields.height,
      fields.rounded
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)(import_core22.FieldTab, { label: "Advanced", children: [
      fields.maxWidth,
      fields.paddingY
    ] })
  ] }),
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
var React27 = __toESM(require("react"), 1);
var import_core23 = require("@puckeditor/core");

// src/ui/accordion.tsx
var import_jsx_runtime36 = require("react/jsx-runtime");
function Accordion3({
  ...props
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(dist_exports.Root, { "data-slot": "accordion", ...props });
}
function AccordionItem3({
  className,
  ...props
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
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
  return /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(dist_exports.Header, { className: "flex", children: /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)(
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
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(ChevronDown, { className: "pointer-events-none size-4 shrink-0 translate-y-0.5 text-muted-foreground transition-transform duration-200" })
      ]
    }
  ) });
}
function AccordionContent3({
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
    dist_exports.Content,
    {
      "data-slot": "accordion-content",
      className: "overflow-hidden text-sm data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down",
      ...props,
      children: /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { className: cn("pt-0 pb-4", className), children })
    }
  );
}

// src/components/accordion.tsx
var import_jsx_runtime37 = require("react/jsx-runtime");
function AccordionRender({
  items = [],
  style = "bordered",
  allowMultiple = false,
  defaultOpenFirst = true,
  iconStyle = "chevron",
  maxWidth = "4xl",
  paddingY = "md"
}) {
  const [openIndexes, setOpenIndexes] = React27.useState(() => {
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
  const maxWidthClasses6 = {
    full: "max-w-full",
    "5xl": "max-w-5xl",
    "4xl": "max-w-4xl",
    "3xl": "max-w-3xl",
    "2xl": "max-w-2xl"
  };
  const paddingClasses6 = {
    none: "py-0",
    sm: "py-4",
    md: "py-8",
    lg: "py-12"
  };
  const safeItems = items || [];
  if (safeItems.length === 0) {
    return /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("div", { className: "w-full text-center py-6 text-sm text-muted-foreground border border-dashed rounded-lg", children: "No accordion items added yet. Click to add items." });
  }
  if (style === "tabs") {
    const wrapper = cn(
      "w-full mx-auto px-4 sm:px-6",
      maxWidthClasses6[maxWidth] || "max-w-4xl",
      paddingClasses6[paddingY] || "py-8"
    );
    const inner = cn("w-full space-y-2");
    const items2 = safeItems.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)(
      AccordionItem3,
      {
        value: `item-${index}`,
        className: "rounded-md border-none px-4 data-[state=open]:bg-secondary",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(AccordionTrigger3, { className: "data-[state=closed]:py-2", children: item.title || `Item ${index + 1}` }),
          /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(AccordionContent3, { className: "whitespace-pre-line leading-relaxed", children: item.content })
        ]
      },
      index
    ));
    if (allowMultiple) {
      return /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("div", { className: wrapper, children: /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(
        Accordion3,
        {
          className: inner,
          type: "multiple",
          defaultValue: defaultOpenFirst ? ["item-0"] : [],
          children: items2
        }
      ) });
    }
    return /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("div", { className: wrapper, children: /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(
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
  return /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(
    "div",
    {
      className: cn(
        "w-full mx-auto px-4 sm:px-6",
        maxWidthClasses6[maxWidth] || "max-w-4xl",
        paddingClasses6[paddingY] || "py-8"
      ),
      children: /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(
        "div",
        {
          className: cn(
            style === "bordered" && "border border-border rounded-sm divide-y divide-border bg-card shadow-xs overflow-hidden",
            style === "separated" && "space-y-3",
            style === "minimal" && "divide-y divide-border"
          ),
          children: safeItems.map((item, index) => {
            const isOpen = openIndexes.includes(index);
            return /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)(
              "div",
              {
                className: cn(
                  style === "separated" && "border border-border/80 rounded-sm bg-card shadow-xs transition-shadow hover:shadow-sm overflow-hidden"
                ),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)(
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
                        /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("span", { className: "text-base font-semibold text-foreground", children: item.title || `Item ${index + 1}` }),
                        /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("span", { className: "shrink-0 text-muted-foreground", children: iconStyle === "chevron" ? /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(
                          ChevronDown,
                          {
                            className: cn(
                              "size-5 transition-transform duration-200 ease-out",
                              isOpen && "rotate-180 text-foreground"
                            )
                          }
                        ) : /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(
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
                  /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(
                    "div",
                    {
                      className: cn(
                        "grid transition-all duration-200 ease-in-out",
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      ),
                      children: /* @__PURE__ */ (0, import_jsx_runtime37.jsx)("div", { className: "overflow-hidden", children: /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(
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
          label: "Title / Question",
          contentEditable: true,
          placeholder: "Question"
        },
        content: {
          type: "textarea",
          label: "Content / Answer",
          contentEditable: true,
          placeholder: "Answer"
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
  renderFields: ({ fields }) => /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)(import_jsx_runtime37.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(import_core23.FieldTab, { label: "Content", children: fields.items }),
    /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)(import_core23.FieldTab, { label: "Style", children: [
      fields.style,
      fields.iconStyle
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)(import_core23.FieldTab, { label: "Advanced", children: [
      fields.allowMultiple,
      fields.defaultOpenFirst,
      fields.maxWidth,
      fields.paddingY
    ] })
  ] }),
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
var import_core24 = require("@puckeditor/core");
var import_jsx_runtime38 = require("react/jsx-runtime");
var maxWidthClasses4 = {
  full: "max-w-full",
  "5xl": "max-w-5xl",
  "4xl": "max-w-4xl",
  "3xl": "max-w-3xl",
  "2xl": "max-w-2xl"
};
var paddingClasses4 = {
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
    return /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("span", { className: "shrink-0 size-6 rounded-full bg-primary text-primary-foreground text-xs font-semibold flex items-center justify-center mt-0.5", children: index + 1 });
  }
  if (listType === "check") {
    return /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("span", { className: "shrink-0 size-5 rounded-full bg-primary/15 text-primary flex items-center justify-center mt-0.5", children: /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(Check, { className: "size-3.5" }) });
  }
  if (listType === "cross") {
    return /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("span", { className: "shrink-0 size-5 rounded-full bg-destructive/15 text-destructive flex items-center justify-center mt-0.5", children: /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(X, { className: "size-3.5" }) });
  }
  if (listType === "chevron") {
    return /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("span", { className: "shrink-0 text-muted-foreground mt-0.5", children: /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(ChevronRight, { className: "size-4" }) });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("span", { className: "shrink-0 size-1.5 rounded-full bg-foreground/70 mt-2" });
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
  return /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(
    "div",
    {
      className: cn(
        // Pin text-left: text-align inherits from the host page/Container
        // (e.g. a text-center section), which scrambles marker vs text alignment.
        "w-full mx-auto px-4 sm:px-6 text-left",
        maxWidthClasses4[maxWidth] || "max-w-4xl",
        paddingClasses4[paddingY] || "py-8"
      ),
      children: safeItems.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("div", { className: "w-full text-center py-6 text-sm text-muted-foreground border border-dashed rounded-lg", children: "No list items added yet. Click to add items." }) : /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(
        "ul",
        {
          className: cn(
            "grid gap-x-8 gap-y-3",
            columns === "1" && "grid-cols-1",
            columns === "2" && "grid-cols-1 sm:grid-cols-2",
            columns === "3" && "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
          ),
          children: safeItems.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)("li", { className: "flex items-start gap-3 py-1", children: [
            /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(ListMarker, { listType, index }),
            /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)("div", { className: "min-w-0", children: [
              /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(
                "span",
                {
                  className: "font-medium text-foreground leading-relaxed",
                  style: titleColor && titleColor !== "transparent" ? { color: titleColor } : void 0,
                  children: item.title || `Item ${index + 1}`
                }
              ),
              item.description ? /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(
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
          label: "Title",
          contentEditable: true,
          placeholder: "List item"
        },
        description: {
          type: "textarea",
          label: "Description (optional)",
          contentEditable: true,
          placeholder: "Description"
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
  renderFields: ({ fields }) => /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)(import_jsx_runtime38.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(import_core24.FieldTab, { label: "Content", children: fields.items }),
    /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)(import_core24.FieldTab, { label: "Style", children: [
      fields.listType,
      fields.titleColor,
      fields.descriptionColor
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)(import_core24.FieldTab, { label: "Advanced", children: [
      fields.columns,
      fields.maxWidth,
      fields.paddingY
    ] })
  ] }),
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

// src/components/tabs.tsx
var import_core25 = require("@puckeditor/core");

// src/ui/tabs.tsx
var import_class_variance_authority2 = require("class-variance-authority");
var import_jsx_runtime39 = require("react/jsx-runtime");
function Tabs3({
  className,
  orientation = "horizontal",
  ...props
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime39.jsx)(
    dist_exports4.Root,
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
  return /* @__PURE__ */ (0, import_jsx_runtime39.jsx)(
    dist_exports4.List,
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
  return /* @__PURE__ */ (0, import_jsx_runtime39.jsx)(
    dist_exports4.Trigger,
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
  return /* @__PURE__ */ (0, import_jsx_runtime39.jsx)(
    dist_exports4.Content,
    {
      "data-slot": "tabs-content",
      className: cn("flex-1 outline-none", className),
      ...props
    }
  );
}

// src/components/tabs.tsx
var import_jsx_runtime40 = require("react/jsx-runtime");
var maxWidthClasses5 = {
  full: "max-w-full",
  "5xl": "max-w-5xl",
  "4xl": "max-w-4xl",
  "3xl": "max-w-3xl",
  "2xl": "max-w-2xl"
};
var paddingClasses5 = {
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
  return /* @__PURE__ */ (0, import_jsx_runtime40.jsx)(
    "div",
    {
      className: cn(
        "w-full mx-auto px-4 sm:px-6",
        maxWidthClasses5[maxWidth] || "max-w-4xl",
        paddingClasses5[paddingY] || "py-8"
      ),
      children: safeTabs.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("div", { className: "w-full text-center py-6 text-sm text-muted-foreground border border-dashed rounded-lg", children: "No tabs added yet. Click to add tabs." }) : /* @__PURE__ */ (0, import_jsx_runtime40.jsxs)(Tabs3, { defaultValue: "tab-0", children: [
        /* @__PURE__ */ (0, import_jsx_runtime40.jsx)(TabsList3, { variant, children: safeTabs.map((tab, index) => /* @__PURE__ */ (0, import_jsx_runtime40.jsx)(TabsTrigger3, { value: `tab-${index}`, children: tab.title || `Tab ${index + 1}` }, index)) }),
        safeTabs.map((tab, index) => /* @__PURE__ */ (0, import_jsx_runtime40.jsx)(TabsContent3, { value: `tab-${index}`, children: /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("div", { className: "text-sm text-muted-foreground whitespace-pre-line leading-relaxed py-4", children: tab.content }) }, index))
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
          label: "Tab Label",
          contentEditable: true,
          placeholder: "Tab"
        },
        content: {
          type: "textarea",
          label: "Content",
          contentEditable: true,
          placeholder: "Tab content"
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
  renderFields: ({ fields }) => /* @__PURE__ */ (0, import_jsx_runtime40.jsxs)(import_jsx_runtime40.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime40.jsx)(import_core25.FieldTab, { label: "Content", children: fields.tabs }),
    /* @__PURE__ */ (0, import_jsx_runtime40.jsx)(import_core25.FieldTab, { label: "Style", children: fields.variant }),
    /* @__PURE__ */ (0, import_jsx_runtime40.jsxs)(import_core25.FieldTab, { label: "Advanced", children: [
      fields.maxWidth,
      fields.paddingY
    ] })
  ] }),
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

// src/components/carousel.tsx
var import_core26 = require("@puckeditor/core");

// src/ui/carousel.tsx
var React28 = __toESM(require("react"), 1);

// node_modules/embla-carousel-react/esm/embla-carousel-react.esm.js
var import_react9 = require("react");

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
  const storedOptions = (0, import_react9.useRef)(options);
  const storedPlugins = (0, import_react9.useRef)(plugins);
  const [emblaApi, setEmblaApi] = (0, import_react9.useState)();
  const [viewport, setViewport] = (0, import_react9.useState)();
  const reInit = (0, import_react9.useCallback)(() => {
    if (emblaApi) emblaApi.reInit(storedOptions.current, storedPlugins.current);
  }, [emblaApi]);
  (0, import_react9.useEffect)(() => {
    if (areOptionsEqual(storedOptions.current, options)) return;
    storedOptions.current = options;
    reInit();
  }, [options, reInit]);
  (0, import_react9.useEffect)(() => {
    if (arePluginsEqual(storedPlugins.current, plugins)) return;
    storedPlugins.current = plugins;
    reInit();
  }, [plugins, reInit]);
  (0, import_react9.useEffect)(() => {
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
var import_jsx_runtime41 = require("react/jsx-runtime");
var CarouselContext = React28.createContext(null);
function useCarousel() {
  const context = React28.useContext(CarouselContext);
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
  const [canScrollPrev, setCanScrollPrev] = React28.useState(false);
  const [canScrollNext, setCanScrollNext] = React28.useState(false);
  const onSelect = React28.useCallback((emblaApi) => {
    if (!emblaApi) return;
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, []);
  const scrollPrev = React28.useCallback(() => {
    api?.scrollPrev();
  }, [api]);
  const scrollNext = React28.useCallback(() => {
    api?.scrollNext();
  }, [api]);
  const handleKeyDown = React28.useCallback(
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
  React28.useEffect(() => {
    if (!api || !setApi) return;
    setApi(api);
  }, [api, setApi]);
  React28.useEffect(() => {
    if (!api) return;
    onSelect(api);
    api.on("reInit", onSelect);
    api.on("select", onSelect);
    return () => {
      api?.off("select", onSelect);
    };
  }, [api, onSelect]);
  return /* @__PURE__ */ (0, import_jsx_runtime41.jsx)(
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
      children: /* @__PURE__ */ (0, import_jsx_runtime41.jsx)(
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
  return /* @__PURE__ */ (0, import_jsx_runtime41.jsx)(
    "div",
    {
      ref: carouselRef,
      className: "overflow-hidden",
      "data-slot": "carousel-content",
      children: /* @__PURE__ */ (0, import_jsx_runtime41.jsx)(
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
  return /* @__PURE__ */ (0, import_jsx_runtime41.jsx)(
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
  return /* @__PURE__ */ (0, import_jsx_runtime41.jsxs)(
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
        /* @__PURE__ */ (0, import_jsx_runtime41.jsx)(ArrowLeft, {}),
        /* @__PURE__ */ (0, import_jsx_runtime41.jsx)("span", { className: "sr-only", children: "Previous slide" })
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
  return /* @__PURE__ */ (0, import_jsx_runtime41.jsxs)(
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
        /* @__PURE__ */ (0, import_jsx_runtime41.jsx)(ArrowRight, {}),
        /* @__PURE__ */ (0, import_jsx_runtime41.jsx)("span", { className: "sr-only", children: "Next slide" })
      ]
    }
  );
}

// src/components/carousel.tsx
var import_jsx_runtime42 = require("react/jsx-runtime");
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
    maxWidth: createResponsiveSelectField({
      label: "Container Max Width",
      fallback: "auto",
      description: "Auto = preset default (per device)",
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
    }),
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
    itemsPerView: createResponsiveSelectField({
      label: "Slides Per View",
      fallback: "auto",
      description: "Auto = preset default (per device)",
      options: [
        { label: "Auto", value: "auto" },
        { label: "1 Slide", value: "1" },
        { label: "2 Slides", value: "2" },
        { label: "3 Slides", value: "3" },
        { label: "4 Slides", value: "4" }
      ]
    }),
    loop: {
      type: "radio",
      label: "Infinite Loop",
      options: [
        { label: "Enabled", value: "yes" },
        { label: "Disabled", value: "no" }
      ]
    },
    align: createResponsiveSelectField({
      label: "Carousel Alignment",
      fallback: "center",
      options: [
        { label: "Center", value: "center" },
        { label: "Left", value: "left" },
        { label: "Right", value: "right" }
      ]
    }),
    showArrows: createResponsiveSelectField({
      label: "Navigation Arrows",
      fallback: "yes",
      description: "Show/hide arrows per device",
      options: [
        { label: "Show Arrows", value: "yes" },
        { label: "Hide Arrows", value: "no" }
      ]
    }),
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
          label: "Caption (Optional)",
          contentEditable: true,
          placeholder: "Caption"
        },
        link: {
          type: "text",
          label: "Link URL (Optional)"
        }
      }
    }
  },
  renderFields: ({ fields }) => /* @__PURE__ */ (0, import_jsx_runtime42.jsxs)(import_jsx_runtime42.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime42.jsxs)(import_core26.FieldTab, { label: "Content", children: [
      fields.title,
      fields.subtitle,
      fields.items
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime42.jsxs)(import_core26.FieldTab, { label: "Style", children: [
      fields.variant,
      fields.aspectRatio,
      fields.itemsPerView,
      fields.align
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime42.jsxs)(import_core26.FieldTab, { label: "Advanced", children: [
      fields.maxWidth,
      fields.loop,
      fields.showArrows
    ] })
  ] }),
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
    maxWidth,
    aspectRatio = "auto",
    itemsPerView,
    loop = "yes",
    align,
    showArrows,
    items = []
  }) => {
    const isMultiple = variant === "multiple";
    const actualAspectRatio = aspectRatio === "auto" || !aspectRatio ? isMultiple ? "1/1" : "14/9" : aspectRatio;
    const maxWidthDefault = isMultiple ? "4xl" : "xs";
    const itemsPerViewDefault = isMultiple ? "3" : "1";
    const resolveAuto = (value, fallback) => !value || value === "auto" ? fallback : value;
    const isMaxWidthCustom = isResponsiveSelectObject(maxWidth);
    const isItemsPerViewCustom = isResponsiveSelectObject(itemsPerView);
    const isAlignCustom = isResponsiveSelectObject(align);
    const isArrowsCustom = isResponsiveSelectObject(showArrows);
    const maxWResolved = readResponsiveSelect(maxWidth, "auto");
    const itemsResolved = readResponsiveSelect(itemsPerView, "auto");
    const alignResolved = readResponsiveSelect(align, "center");
    const arrowsResolved = readResponsiveSelect(showArrows, "yes");
    const MAX_W_CLASSES = {
      xs: "max-w-xs",
      sm: "max-w-sm",
      md: "max-w-md",
      lg: "max-w-lg",
      xl: "max-w-xl",
      "2xl": "max-w-2xl",
      "4xl": "max-w-4xl",
      "6xl": "max-w-7xl",
      full: "max-w-full"
    };
    const MAX_W_MD_CLASSES = {
      xs: "md:max-w-xs",
      sm: "md:max-w-sm",
      md: "md:max-w-md",
      lg: "md:max-w-lg",
      xl: "md:max-w-xl",
      "2xl": "md:max-w-2xl",
      "4xl": "md:max-w-4xl",
      "6xl": "md:max-w-7xl",
      full: "md:max-w-full"
    };
    const MAX_W_XL_CLASSES = {
      xs: "xl:max-w-xs",
      sm: "xl:max-w-sm",
      md: "xl:max-w-md",
      lg: "xl:max-w-lg",
      xl: "xl:max-w-xl",
      "2xl": "xl:max-w-2xl",
      "4xl": "xl:max-w-4xl",
      "6xl": "xl:max-w-7xl",
      full: "xl:max-w-full"
    };
    const BASIS_CLASSES = {
      "1": "basis-full",
      "2": "basis-1/2",
      "3": "basis-1/3",
      "4": "basis-1/4"
    };
    const BASIS_MD_CLASSES = {
      "1": "md:basis-full",
      "2": "md:basis-1/2",
      "3": "md:basis-1/3",
      "4": "md:basis-1/4"
    };
    const BASIS_XL_CLASSES = {
      "1": "xl:basis-full",
      "2": "xl:basis-1/2",
      "3": "xl:basis-1/3",
      "4": "xl:basis-1/4"
    };
    const ALIGN_CLASSES = {
      center: "mx-auto",
      left: "mr-auto ml-0",
      right: "ml-auto mr-0"
    };
    const ALIGN_MD_CLASSES = {
      center: "md:mx-auto",
      left: "md:mr-auto md:ml-0",
      right: "md:ml-auto md:mr-0"
    };
    const ALIGN_XL_CLASSES = {
      center: "xl:mx-auto",
      left: "xl:mr-auto xl:ml-0",
      right: "xl:ml-auto xl:mr-0"
    };
    const responsiveTierClass = (base, mdMap, xlMap, values) => {
      const mobile = base[values.mobile] || "";
      const tablet = values.tablet !== values.mobile ? mdMap[values.tablet] || "" : "";
      const desktop = values.desktop !== values.tablet ? xlMap[values.desktop] || "" : "";
      return [mobile, tablet, desktop].filter(Boolean).join(" ");
    };
    const aspectClasses = {
      "14/9": "aspect-14/9",
      "1/1": "aspect-square",
      "16/9": "aspect-video",
      "4/3": "aspect-4/3",
      "21/9": "aspect-21/9"
    };
    const legacyMaxWidthClasses = {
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
    const legacyBasisClasses = {
      "1": "basis-full",
      "2": "basis-full sm:basis-1/2",
      "3": "basis-full sm:basis-1/2 lg:basis-1/3",
      "4": "basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/4"
    };
    const textAlignClasses = {
      center: "text-center",
      left: "text-left",
      right: "text-right"
    };
    let maxWidthClass;
    if (isMaxWidthCustom) {
      maxWidthClass = responsiveTierClass(MAX_W_CLASSES, MAX_W_MD_CLASSES, MAX_W_XL_CLASSES, {
        desktop: resolveAuto(maxWResolved.desktop, maxWidthDefault),
        tablet: resolveAuto(maxWResolved.tablet, maxWidthDefault),
        mobile: resolveAuto(maxWResolved.mobile, maxWidthDefault)
      }) || "max-w-full";
    } else {
      const legacyMaxWidth = resolveAuto(maxWidth, maxWidthDefault);
      maxWidthClass = legacyMaxWidthClasses[legacyMaxWidth] || (isMultiple ? "w-full sm:max-w-4xl" : "w-full sm:max-w-xs");
    }
    const aspectClass = aspectClasses[actualAspectRatio] || (isMultiple ? "aspect-square" : "aspect-14/9");
    let basisClass;
    if (isItemsPerViewCustom) {
      basisClass = responsiveTierClass(BASIS_CLASSES, BASIS_MD_CLASSES, BASIS_XL_CLASSES, {
        desktop: resolveAuto(itemsResolved.desktop, itemsPerViewDefault),
        tablet: resolveAuto(itemsResolved.tablet, itemsPerViewDefault),
        mobile: resolveAuto(itemsResolved.mobile, itemsPerViewDefault)
      }) || "basis-full";
    } else {
      const legacyItems = resolveAuto(itemsPerView, itemsPerViewDefault);
      basisClass = legacyBasisClasses[legacyItems] || (isMultiple ? "basis-full sm:basis-1/2 lg:basis-1/3" : "basis-full");
    }
    const alignTextValue = isAlignCustom ? alignResolved.desktop : align || "center";
    let alignClass;
    if (isAlignCustom) {
      alignClass = responsiveTierClass(ALIGN_CLASSES, ALIGN_MD_CLASSES, ALIGN_XL_CLASSES, alignResolved) || "mx-auto";
    } else {
      alignClass = ALIGN_CLASSES[alignTextValue] || "mx-auto";
    }
    const textAlignClass = textAlignClasses[alignTextValue] || "text-center";
    const safeItems = items || [];
    const arrowsVisible = isArrowsCustom ? (arrowsResolved.desktop === "yes" || arrowsResolved.tablet === "yes" || arrowsResolved.mobile === "yes") && safeItems.length > 1 : showArrows !== "no" && safeItems.length > 1;
    const arrowVisibilityClass = isArrowsCustom ? [
      arrowsResolved.mobile === "no" ? "hidden" : "",
      arrowsResolved.tablet === "yes" ? "md:inline-flex" : "md:hidden",
      arrowsResolved.desktop === "yes" ? "xl:inline-flex" : "xl:hidden"
    ].filter(Boolean).join(" ") : "";
    return /* @__PURE__ */ (0, import_jsx_runtime42.jsxs)("section", { className: "py-4 px-4 sm:px-6 max-w-7xl mx-auto", children: [
      (title || subtitle) && /* @__PURE__ */ (0, import_jsx_runtime42.jsxs)("div", { className: `mb-6 ${textAlignClass}`, children: [
        title && /* @__PURE__ */ (0, import_jsx_runtime42.jsx)("h3", { className: "text-2xl font-bold tracking-tight text-foreground", children: title }),
        subtitle && /* @__PURE__ */ (0, import_jsx_runtime42.jsx)("p", { className: "text-sm text-muted-foreground mt-1", children: subtitle })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime42.jsx)("div", { className: "relative w-full", children: /* @__PURE__ */ (0, import_jsx_runtime42.jsxs)(
        Carousel,
        {
          opts: {
            align: isMultiple ? "start" : "center",
            loop: loop === "yes"
          },
          className: `w-full ${maxWidthClass} ${alignClass}`,
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime42.jsx)(CarouselContent, { className: isMultiple ? "-ml-2" : "", children: safeItems.map((item, index) => {
              const safeLink = normalizeLinkHref(item.link || "");
              const safeImage = sanitizeMediaUrl(item.image || "");
              const slideContent = /* @__PURE__ */ (0, import_jsx_runtime42.jsx)("div", { className: `${aspectClass} p-0.5 sm:p-1`, children: /* @__PURE__ */ (0, import_jsx_runtime42.jsxs)("div", { className: "relative size-full rounded-xl overflow-hidden shadow-xs group bg-muted border border-border/50", children: [
                safeImage ? /* @__PURE__ */ (0, import_jsx_runtime42.jsx)(
                  "img",
                  {
                    src: safeImage,
                    alt: item.alt || `Slide ${index + 1}`,
                    className: "size-full object-cover transition-transform duration-300 group-hover:scale-105"
                  }
                ) : /* @__PURE__ */ (0, import_jsx_runtime42.jsx)("div", { className: "size-full flex items-center justify-center text-xs text-muted-foreground", children: "No image selected" }),
                item.caption && /* @__PURE__ */ (0, import_jsx_runtime42.jsx)("div", { className: "absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-2.5 text-white text-xs font-medium", children: item.caption })
              ] }) });
              return /* @__PURE__ */ (0, import_jsx_runtime42.jsx)(
                CarouselItem,
                {
                  className: `${isMultiple ? "pl-2 " : ""}${basisClass}`,
                  children: safeLink ? /* @__PURE__ */ (0, import_jsx_runtime42.jsx)(
                    "a",
                    {
                      href: safeLink,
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
            arrowsVisible && /* @__PURE__ */ (0, import_jsx_runtime42.jsxs)(import_jsx_runtime42.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime42.jsx)(CarouselPrevious, { className: `left-2 sm:left-3 top-1/2 -translate-y-1/2 z-20 size-8 sm:size-9 rounded-full bg-background/80 hover:bg-background text-foreground shadow-md backdrop-blur-xs border border-border/80 transition-all opacity-85 hover:opacity-100 disabled:opacity-0 cursor-pointer ${arrowVisibilityClass}` }),
              /* @__PURE__ */ (0, import_jsx_runtime42.jsx)(CarouselNext, { className: `right-2 sm:right-3 top-1/2 -translate-y-1/2 z-20 size-8 sm:size-9 rounded-full bg-background/80 hover:bg-background text-foreground shadow-md backdrop-blur-xs border border-border/80 transition-all opacity-85 hover:opacity-100 disabled:opacity-0 cursor-pointer ${arrowVisibilityClass}` })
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
      title: "Layout",
      defaultExpanded: true,
      components: [
        "Container",
        "Columns"
      ]
    },
    elements: {
      title: "Main",
      defaultExpanded: false,
      components: [
        "Button",
        "Badge",
        "GoogleMaps",
        "Spacer",
        "Divider",
        "Heading",
        "RichText",
        "Icon",
        "Image",
        "Video"
      ]
    },
    general: {
      title: "Blocks",
      defaultExpanded: false,
      components: [
        "Accordion",
        "List",
        "Tabs",
        "Carousel"
      ]
    },
    // Alias backward-compat (data lama) — tetap terdaftar di `components`,
    // tapi disembunyikan dari drawer supaya tidak masuk kategori "Other".
    legacy: {
      title: "Legacy",
      visible: false,
      components: [
        "ButtonBlock",
        "CarouselBlock",
        "Carousel1",
        "Carousel2"
      ]
    }
    // Fallback "Other" (komponen tanpa kategori) — biarkan tertutup.
    // other: {
    //     title: 'Other',
    //     defaultExpanded: false,
    // },
  },
  components: {
    Container,
    Columns,
    Spacer,
    Heading,
    RichText,
    Button: Button2,
    ButtonBlock,
    Icon: Icon2,
    Badge,
    Divider,
    GoogleMaps,
    Accordion: Accordion4,
    List,
    Tabs: Tabs4,
    Carousel: Carousel2,
    CarouselBlock,
    Carousel1,
    Carousel2: Carousel22,
    Image: Image2,
    Video: Video2
  }
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  Accordion,
  BREAKPOINTS,
  Badge,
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
  FONT_SIZE_CLASSES,
  GoogleMaps,
  Heading,
  ICON_OPTIONS,
  Icon,
  Image,
  List,
  RichText,
  Spacer,
  TEXT_COLOR_PRESETS,
  Tabs,
  Text,
  UIAccordion,
  UIAccordionContent,
  UIAccordionItem,
  UIAccordionTrigger,
  UIButton,
  UICarousel,
  UISlider,
  Video,
  buildResponsiveBlockCss,
  buildResponsiveOptionalBlockCss,
  buildResponsivePropertyCss,
  buttonVariants,
  clampCssNumber,
  createColorPickerField,
  createIconPickerField,
  createImageUploadField,
  createMapsLocationField,
  createResponsiveSelectField,
  createResponsiveSliderField,
  createSliderField,
  createTypographyField,
  initialPuckData,
  isResponsiveObject,
  isResponsiveSelectObject,
  isTypographyEmpty,
  mapEmbedQuery,
  parseMapsLocation,
  puckConfig,
  readResponsiveNumber,
  readResponsiveSelect,
  resetResponsiveDevice,
  resolveIconOption,
  responsiveGridColsClass,
  setResponsiveDevice,
  setResponsiveSelectDevice,
  toInstanceClass,
  typographyClassNames,
  typographyFontSizeClass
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
lucide-react/dist/esm/icons/anchor.mjs:
lucide-react/dist/esm/icons/arrow-down.mjs:
lucide-react/dist/esm/icons/arrow-left.mjs:
lucide-react/dist/esm/icons/arrow-right.mjs:
lucide-react/dist/esm/icons/arrow-up-right.mjs:
lucide-react/dist/esm/icons/arrow-up.mjs:
lucide-react/dist/esm/icons/award.mjs:
lucide-react/dist/esm/icons/bell.mjs:
lucide-react/dist/esm/icons/bike.mjs:
lucide-react/dist/esm/icons/bird.mjs:
lucide-react/dist/esm/icons/book-open.mjs:
lucide-react/dist/esm/icons/bookmark.mjs:
lucide-react/dist/esm/icons/box.mjs:
lucide-react/dist/esm/icons/briefcase.mjs:
lucide-react/dist/esm/icons/building-complex.mjs:
lucide-react/dist/esm/icons/calendar.mjs:
lucide-react/dist/esm/icons/camera.mjs:
lucide-react/dist/esm/icons/car.mjs:
lucide-react/dist/esm/icons/cat.mjs:
lucide-react/dist/esm/icons/check.mjs:
lucide-react/dist/esm/icons/chevron-down.mjs:
lucide-react/dist/esm/icons/chevron-left.mjs:
lucide-react/dist/esm/icons/chevron-right.mjs:
lucide-react/dist/esm/icons/chevron-up.mjs:
lucide-react/dist/esm/icons/circle-check-big.mjs:
lucide-react/dist/esm/icons/circle-check.mjs:
lucide-react/dist/esm/icons/circle-exclamation-point.mjs:
lucide-react/dist/esm/icons/circle-question-mark.mjs:
lucide-react/dist/esm/icons/circle-x.mjs:
lucide-react/dist/esm/icons/clipboard.mjs:
lucide-react/dist/esm/icons/clock.mjs:
lucide-react/dist/esm/icons/cloud.mjs:
lucide-react/dist/esm/icons/code.mjs:
lucide-react/dist/esm/icons/compass.mjs:
lucide-react/dist/esm/icons/component.mjs:
lucide-react/dist/esm/icons/copy.mjs:
lucide-react/dist/esm/icons/cpu.mjs:
lucide-react/dist/esm/icons/credit-card.mjs:
lucide-react/dist/esm/icons/crown.mjs:
lucide-react/dist/esm/icons/database.mjs:
lucide-react/dist/esm/icons/dog.mjs:
lucide-react/dist/esm/icons/download.mjs:
lucide-react/dist/esm/icons/dumbbell.mjs:
lucide-react/dist/esm/icons/eighth-notes.mjs:
lucide-react/dist/esm/icons/external-link.mjs:
lucide-react/dist/esm/icons/eye.mjs:
lucide-react/dist/esm/icons/file-text.mjs:
lucide-react/dist/esm/icons/film.mjs:
lucide-react/dist/esm/icons/fish.mjs:
lucide-react/dist/esm/icons/flag.mjs:
lucide-react/dist/esm/icons/flame.mjs:
lucide-react/dist/esm/icons/folder.mjs:
lucide-react/dist/esm/icons/funnel.mjs:
lucide-react/dist/esm/icons/gem.mjs:
lucide-react/dist/esm/icons/gift.mjs:
lucide-react/dist/esm/icons/globe.mjs:
lucide-react/dist/esm/icons/graduation-cap.mjs:
lucide-react/dist/esm/icons/grid-3x3.mjs:
lucide-react/dist/esm/icons/hammer.mjs:
lucide-react/dist/esm/icons/handshake.mjs:
lucide-react/dist/esm/icons/headphones.mjs:
lucide-react/dist/esm/icons/heart-pulse.mjs:
lucide-react/dist/esm/icons/heart.mjs:
lucide-react/dist/esm/icons/house.mjs:
lucide-react/dist/esm/icons/image.mjs:
lucide-react/dist/esm/icons/info.mjs:
lucide-react/dist/esm/icons/key.mjs:
lucide-react/dist/esm/icons/landmark.mjs:
lucide-react/dist/esm/icons/laptop.mjs:
lucide-react/dist/esm/icons/layers.mjs:
lucide-react/dist/esm/icons/leaf.mjs:
lucide-react/dist/esm/icons/lightbulb.mjs:
lucide-react/dist/esm/icons/link-2.mjs:
lucide-react/dist/esm/icons/link.mjs:
lucide-react/dist/esm/icons/lock-open.mjs:
lucide-react/dist/esm/icons/lock.mjs:
lucide-react/dist/esm/icons/mail.mjs:
lucide-react/dist/esm/icons/map-pin.mjs:
lucide-react/dist/esm/icons/map-pinned.mjs:
lucide-react/dist/esm/icons/medal.mjs:
lucide-react/dist/esm/icons/menu.mjs:
lucide-react/dist/esm/icons/message-circle.mjs:
lucide-react/dist/esm/icons/mic.mjs:
lucide-react/dist/esm/icons/minus.mjs:
lucide-react/dist/esm/icons/monitor.mjs:
lucide-react/dist/esm/icons/moon.mjs:
lucide-react/dist/esm/icons/mouse-pointer-click.mjs:
lucide-react/dist/esm/icons/package.mjs:
lucide-react/dist/esm/icons/palette.mjs:
lucide-react/dist/esm/icons/pause.mjs:
lucide-react/dist/esm/icons/pen-tool.mjs:
lucide-react/dist/esm/icons/pen.mjs:
lucide-react/dist/esm/icons/percent.mjs:
lucide-react/dist/esm/icons/phone.mjs:
lucide-react/dist/esm/icons/pin.mjs:
lucide-react/dist/esm/icons/plane.mjs:
lucide-react/dist/esm/icons/play.mjs:
lucide-react/dist/esm/icons/plus.mjs:
lucide-react/dist/esm/icons/printer.mjs:
lucide-react/dist/esm/icons/quote.mjs:
lucide-react/dist/esm/icons/refresh-cw.mjs:
lucide-react/dist/esm/icons/rocket.mjs:
lucide-react/dist/esm/icons/rotate-ccw.mjs:
lucide-react/dist/esm/icons/scissors.mjs:
lucide-react/dist/esm/icons/search.mjs:
lucide-react/dist/esm/icons/send.mjs:
lucide-react/dist/esm/icons/server.mjs:
lucide-react/dist/esm/icons/settings.mjs:
lucide-react/dist/esm/icons/share-2.mjs:
lucide-react/dist/esm/icons/shield-check.mjs:
lucide-react/dist/esm/icons/shield.mjs:
lucide-react/dist/esm/icons/ship.mjs:
lucide-react/dist/esm/icons/shopping-bag.mjs:
lucide-react/dist/esm/icons/shopping-cart.mjs:
lucide-react/dist/esm/icons/sliders-horizontal.mjs:
lucide-react/dist/esm/icons/smartphone.mjs:
lucide-react/dist/esm/icons/sparkles.mjs:
lucide-react/dist/esm/icons/square-pen.mjs:
lucide-react/dist/esm/icons/star.mjs:
lucide-react/dist/esm/icons/stethoscope.mjs:
lucide-react/dist/esm/icons/sun.mjs:
lucide-react/dist/esm/icons/tablet.mjs:
lucide-react/dist/esm/icons/tag.mjs:
lucide-react/dist/esm/icons/target.mjs:
lucide-react/dist/esm/icons/terminal.mjs:
lucide-react/dist/esm/icons/thumbs-down.mjs:
lucide-react/dist/esm/icons/thumbs-up.mjs:
lucide-react/dist/esm/icons/timer.mjs:
lucide-react/dist/esm/icons/trash.mjs:
lucide-react/dist/esm/icons/trending-up.mjs:
lucide-react/dist/esm/icons/triangle-exclamation-point.mjs:
lucide-react/dist/esm/icons/trophy.mjs:
lucide-react/dist/esm/icons/truck.mjs:
lucide-react/dist/esm/icons/unlink.mjs:
lucide-react/dist/esm/icons/upload.mjs:
lucide-react/dist/esm/icons/user.mjs:
lucide-react/dist/esm/icons/users.mjs:
lucide-react/dist/esm/icons/video.mjs:
lucide-react/dist/esm/icons/wifi.mjs:
lucide-react/dist/esm/icons/wrench.mjs:
lucide-react/dist/esm/icons/x.mjs:
lucide-react/dist/esm/icons/zap.mjs:
lucide-react/dist/esm/lucide-react.mjs:
  (**
   * @license lucide-react v1.72.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/
//# sourceMappingURL=index.cjs.map