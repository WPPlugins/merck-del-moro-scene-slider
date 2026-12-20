/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	// The require scope
/******/ 	const __webpack_require__ = {};
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = (module) => {
/******/ 		const getter = module && module.__esModule ?
/******/ 			() => (module['default']) :
/******/ 			() => (module);
/******/ 		__webpack_require__.d(getter, { a: getter });
/******/ 		return getter;
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.hasOwn(obj, prop));
/******/ 	
/************************************************************************/

// UNUSED EXPORTS: navigate

;// external ["wp","element"]
const external_wp_element_namespaceObject = window["wp"]["element"];
;// external ["wp","i18n"]
const external_wp_i18n_namespaceObject = window["wp"]["i18n"];
;// external "React"
const external_React_namespaceObject = window["React"];
;// ./node_modules/lucide-react/dist/esm/shared/src/utils/toKebabCase.mjs
const toKebabCase = (value) => (value.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g) ?? []).join("-").toLowerCase();


//# sourceMappingURL=toKebabCase.mjs.map

;// ./node_modules/lucide-react/dist/esm/shared/src/utils/toLucideIconData.mjs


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

;
//# sourceMappingURL=toLucideIconData.mjs.map

;// ./node_modules/lucide-react/dist/esm/shared/src/utils/toCamelCase.mjs
const toCamelCase = (string) => {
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


//# sourceMappingURL=toCamelCase.mjs.map

;// ./node_modules/lucide-react/dist/esm/shared/src/utils/toPascalCase.mjs


const toPascalCase = (string) => {
  const camelCase = toCamelCase(string);
  return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
};


//# sourceMappingURL=toPascalCase.mjs.map

;// ./node_modules/lucide-react/dist/esm/shared/src/utils/mergeClasses.mjs
const mergeClasses = (...classes) => {
  const tokens = /* @__PURE__ */ new Set();
  for (const cls of classes) {
    if (typeof cls !== "string") continue;
    for (const token of cls.split(/\s+/)) {
      if (token) tokens.add(token);
    }
  }
  return [...tokens].join(" ");
};


//# sourceMappingURL=mergeClasses.mjs.map

;// ./node_modules/lucide-react/dist/esm/shared/src/build/defaultAttributes.mjs
const defaultAttributes = {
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


//# sourceMappingURL=defaultAttributes.mjs.map

;// ./node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconNode.mjs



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
  let calculatedStrokeWidth = params.strokeWidth ?? defaultAttributes["stroke-width"];
  if (params.absoluteStrokeWidth) {
    const scaled = Number(calculatedStrokeWidth) * Number(icon.size ?? icon.width ?? defaultAttributes["width"]) / Number(params.size ?? params.width ?? defaultAttributes["width"]);
    if (Number.isFinite(scaled)) calculatedStrokeWidth = scaled;
  }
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

;
//# sourceMappingURL=buildLucideIconNode.mjs.map

;// ./node_modules/lucide-react/dist/esm/shared/src/build/buildLucideIconForReact.mjs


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

;
//# sourceMappingURL=buildLucideIconForReact.mjs.map

;// ./node_modules/lucide-react/dist/esm/shared/src/utils/hasA11yProp.mjs
const hasA11yProp = (props) => {
  if (props == null || typeof props !== "object") {
    return false;
  }
  for (const prop in props) {
    if (Object.prototype.hasOwnProperty.call(props, prop) && (prop.startsWith("aria-") || prop === "role" || prop === "title") && props[prop] != null) {
      return true;
    }
  }
  return false;
};


//# sourceMappingURL=hasA11yProp.mjs.map

;// ./node_modules/lucide-react/dist/esm/context.mjs
/* unused harmony import specifier */ var useMemo;
/* unused harmony import specifier */ var createElement;

"use client";


const LucideContext = (0,external_React_namespaceObject.createContext)({});
function LucideProvider({
  children,
  size,
  color,
  strokeWidth,
  absoluteStrokeWidth,
  nonScalingStroke,
  className
}) {
  const value = useMemo(
    () => ({
      size,
      color,
      strokeWidth,
      absoluteStrokeWidth,
      nonScalingStroke,
      className
    }),
    [size, color, strokeWidth, absoluteStrokeWidth, nonScalingStroke, className]
  );
  return createElement(LucideContext.Provider, { value }, children);
}
const useLucideContext = () => (0,external_React_namespaceObject.useContext)(LucideContext);


//# sourceMappingURL=context.mjs.map

;// ./node_modules/lucide-react/dist/esm/Icon.mjs

"use client";
/**
 * @license lucide-react v1.88.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */







const Icon = (0,external_React_namespaceObject.forwardRef)(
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
    const hasAccessibleProp = hasA11yProp(rest);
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
    return (0,external_React_namespaceObject.createElement)(
      name,
      {
        ref,
        ...svgAttributes
      },
      [
        ...builtIconNode.map(([tag, attrs]) => (0,external_React_namespaceObject.createElement)(tag, attrs)),
        ...Array.isArray(children) ? children : [children]
      ]
    );
  }
);


//# sourceMappingURL=Icon.mjs.map

;// ./node_modules/lucide-react/dist/esm/createLucideIcon.mjs





function createLucideIcon(iconDataOrName, iconNode = [], aliases = []) {
  const iconData = typeof iconDataOrName === "string" ? toLucideIconData(iconDataOrName, iconNode, aliases) : iconDataOrName;
  const Component = (0,external_React_namespaceObject.forwardRef)(
    ({ className, ...props }, ref) => (0,external_React_namespaceObject.createElement)(Icon, {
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

;
//# sourceMappingURL=createLucideIcon.mjs.map

;// ./node_modules/lucide-react/dist/esm/icons/heart.mjs


const __iconData = {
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
__iconData.node;
const Heart = createLucideIcon(__iconData);


//# sourceMappingURL=heart.mjs.map

;// ./node_modules/lucide-react/dist/esm/icons/settings.mjs


const settings_iconData = {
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
settings_iconData.node;
const Settings = createLucideIcon(settings_iconData);


//# sourceMappingURL=settings.mjs.map

;// ./node_modules/lucide-react/dist/esm/icons/file-up.mjs


const file_up_iconData = {
  name: "file-up",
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
    ["path", { d: "M12 12v6", key: "3ahymv" }],
    ["path", { d: "m15 15-3-3-3 3", key: "15xj92" }]
  ]
};
file_up_iconData.node;
const FileUp = createLucideIcon(file_up_iconData);


//# sourceMappingURL=file-up.mjs.map

;// ./node_modules/lucide-react/dist/esm/icons/plus.mjs


const plus_iconData = {
  name: "plus",
  size: 24,
  node: [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "M12 5v14", key: "s699le" }]
  ]
};
plus_iconData.node;
const Plus = createLucideIcon(plus_iconData);


//# sourceMappingURL=plus.mjs.map

;// ./node_modules/lucide-react/dist/esm/icons/gallery-horizontal.mjs


const gallery_horizontal_iconData = {
  name: "gallery-horizontal",
  size: 24,
  node: [
    ["path", { d: "M2 3v18", key: "pzttux" }],
    ["rect", { width: "12", height: "18", x: "6", y: "3", rx: "2", key: "btr8bg" }],
    ["path", { d: "M22 3v18", key: "6jf3v" }]
  ]
};
gallery_horizontal_iconData.node;
const GalleryHorizontal = createLucideIcon(gallery_horizontal_iconData);


//# sourceMappingURL=gallery-horizontal.mjs.map

;// ./node_modules/lucide-react/dist/esm/icons/globe.mjs


const globe_iconData = {
  name: "globe",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" }],
    ["path", { d: "M2 12h20", key: "9i4pu4" }]
  ]
};
globe_iconData.node;
const Globe = createLucideIcon(globe_iconData);


//# sourceMappingURL=globe.mjs.map

;// ./node_modules/lucide-react/dist/esm/icons/eye.mjs


const eye_iconData = {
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
eye_iconData.node;
const Eye = createLucideIcon(eye_iconData);


//# sourceMappingURL=eye.mjs.map

;// ./node_modules/lucide-react/dist/esm/icons/eye-off.mjs


const eye_off_iconData = {
  name: "eye-off",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49",
        key: "sschsj"
      }
    ],
    ["path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242", key: "151rxh" }],
    [
      "path",
      {
        d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",
        key: "13bj9a"
      }
    ],
    ["path", { d: "m2 2 20 20", key: "1ooewy" }]
  ]
};
eye_off_iconData.node;
const EyeOff = createLucideIcon(eye_off_iconData);


//# sourceMappingURL=eye-off.mjs.map

;// ./node_modules/lucide-react/dist/esm/icons/search.mjs


const search_iconData = {
  name: "search",
  size: 24,
  node: [
    ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
    ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
  ]
};
search_iconData.node;
const Search = createLucideIcon(search_iconData);


//# sourceMappingURL=search.mjs.map

;// ./node_modules/lucide-react/dist/esm/icons/refresh-cw.mjs


const refresh_cw_iconData = {
  name: "refresh-cw",
  size: 24,
  node: [
    ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
    ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
    ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
    ["path", { d: "M8 16H3v5", key: "1cv678" }]
  ]
};
refresh_cw_iconData.node;
const RefreshCw = createLucideIcon(refresh_cw_iconData);


//# sourceMappingURL=refresh-cw.mjs.map

;// ./node_modules/lucide-react/dist/esm/icons/sparkles.mjs


const sparkles_iconData = {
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
sparkles_iconData.node;
const Sparkles = createLucideIcon(sparkles_iconData);


//# sourceMappingURL=sparkles.mjs.map

;// ./node_modules/lucide-react/dist/esm/icons/layout-template.mjs


const layout_template_iconData = {
  name: "layout-template",
  size: 24,
  node: [
    ["rect", { width: "18", height: "7", x: "3", y: "3", rx: "1", key: "f1a2em" }],
    ["rect", { width: "9", height: "7", x: "3", y: "14", rx: "1", key: "jqznyg" }],
    ["rect", { width: "5", height: "7", x: "16", y: "14", rx: "1", key: "q5h2i8" }]
  ]
};
layout_template_iconData.node;
const LayoutTemplate = createLucideIcon(layout_template_iconData);


//# sourceMappingURL=layout-template.mjs.map

;// ./node_modules/lucide-react/dist/esm/icons/x.mjs


const x_iconData = {
  name: "x",
  size: 24,
  node: [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
  ]
};
x_iconData.node;
const X = createLucideIcon(x_iconData);


//# sourceMappingURL=x.mjs.map

;// ./node_modules/lucide-react/dist/esm/icons/check.mjs


const check_iconData = {
  name: "check",
  size: 24,
  node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
};
check_iconData.node;
const Check = createLucideIcon(check_iconData);


//# sourceMappingURL=check.mjs.map

;// ./node_modules/lucide-react/dist/esm/icons/loader-circle.mjs


const loader_circle_iconData = {
  name: "loader-circle",
  size: 24,
  node: [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]],
  aliases: ["loader-2"]
};
loader_circle_iconData.node;
const LoaderCircle = createLucideIcon(loader_circle_iconData);


//# sourceMappingURL=loader-circle.mjs.map

;// ./node_modules/lucide-react/dist/esm/icons/pencil-ruler.mjs


const pencil_ruler_iconData = {
  name: "pencil-ruler",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M13 7 8.7 2.7a2.41 2.41 0 0 0-3.4 0L2.7 5.3a2.41 2.41 0 0 0 0 3.4L7 13",
        key: "orapub"
      }
    ],
    ["path", { d: "m8 6 2-2", key: "115y1s" }],
    ["path", { d: "m18 16 2-2", key: "ee94s4" }],
    [
      "path",
      {
        d: "m17 11 4.3 4.3c.94.94.94 2.46 0 3.4l-2.6 2.6c-.94.94-2.46.94-3.4 0L11 17",
        key: "cfq27r"
      }
    ],
    [
      "path",
      {
        d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
        key: "1a8usu"
      }
    ],
    ["path", { d: "m15 5 4 4", key: "1mk7zo" }]
  ]
};
pencil_ruler_iconData.node;
const PencilRuler = createLucideIcon(pencil_ruler_iconData);


//# sourceMappingURL=pencil-ruler.mjs.map

;// ./node_modules/lucide-react/dist/esm/icons/layers.mjs


const layers_iconData = {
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
layers_iconData.node;
const Layers = createLucideIcon(layers_iconData);


//# sourceMappingURL=layers.mjs.map

;// ./node_modules/lucide-react/dist/esm/icons/copy.mjs


const copy_iconData = {
  name: "copy",
  size: 24,
  node: [
    ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
    ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
  ]
};
copy_iconData.node;
const Copy = createLucideIcon(copy_iconData);


//# sourceMappingURL=copy.mjs.map

;// ./node_modules/lucide-react/dist/esm/icons/external-link.mjs


const external_link_iconData = {
  name: "external-link",
  size: 24,
  node: [
    ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
    ["path", { d: "M10 14 21 3", key: "gplh6r" }],
    ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
  ]
};
external_link_iconData.node;
const ExternalLink = createLucideIcon(external_link_iconData);


//# sourceMappingURL=external-link.mjs.map

;// ./node_modules/lucide-react/dist/esm/icons/download.mjs


const download_iconData = {
  name: "download",
  size: 24,
  node: [
    ["path", { d: "M12 15V3", key: "m9g1x1" }],
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
    ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
  ]
};
download_iconData.node;
const Download = createLucideIcon(download_iconData);


//# sourceMappingURL=download.mjs.map

;// ./node_modules/lucide-react/dist/esm/icons/trash.mjs


const trash_iconData = {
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
trash_iconData.node;
const Trash = createLucideIcon(trash_iconData);


//# sourceMappingURL=trash.mjs.map

;// ./src/shared/types.ts
// Slider document types. They mirror the server's validator (includes/class-mdscene-schema.php),
// which is the only authority on what may be stored: JSON only, never HTML, scripts or free CSS.
// Keep both files in step.

const BREAKPOINTS = ['desktop', 'laptop', 'tablet', 'mobile'];
/** Container widths where each screen size starts (the module measures its own width). */
const BREAKPOINT_MAX = {
  laptop: 1280,
  tablet: 1024,
  mobile: 640
};
const LIMITS = {
  slides: 30,
  layersPerSlide: 40,
  steps: 6
};

/** A value per screen size; a missing one falls back to the next larger screen. */

/** "#rgb[a]", "#rrggbb[aa]", "transparent" or "theme:<slug>" (a colour of the active theme's palette). */

const EASINGS = ['linear', 'ease', 'easeIn', 'easeOut', 'easeInOut', 'backOut', 'expoOut', 'bounce'];
const IN_EFFECTS = ['none', 'fade', 'slideUp', 'slideDown', 'slideLeft', 'slideRight', 'zoomIn', 'zoomOut', 'rotateIn', 'flipX', 'flipY', 'blurIn', 'maskUp', 'maskLeft'];
const OUT_EFFECTS = ['none', 'fade', 'slideUp', 'slideDown', 'slideLeft', 'slideRight', 'zoomIn', 'zoomOut', 'blurOut'];
const LOOP_EFFECTS = ['none', 'pulse', 'float', 'wobble', 'spin', 'bounce', 'glow'];
const TRANSITIONS = ['slide', 'fade', 'zoom', 'slideUp', 'parallax', 'flip', 'none'];
const LAYER_TYPES = (/* unused pure expression or super */ null && (['heading', 'text', 'button', 'image', 'shape', 'icon', 'group']));

/** A built-in stack, or "font:<slug>" for a font family of the active theme. */

/** A slide's background, or the slider's own one behind every slide. none: see-through. */

/** Resolves a per-device value with the fallback chain (mobile → tablet → laptop → desktop). */
function byDevice(value, device) {
  if (!value) return undefined;
  const order = BREAKPOINTS.slice(0, BREAKPOINTS.indexOf(device) + 1).reverse();
  for (const bp of order) if (value[bp] !== undefined) return value[bp];
  return undefined;
}

/** The screen size a module of `width` pixels uses. */
function deviceForWidth(width) {
  if (width <= BREAKPOINT_MAX.mobile) return 'mobile';
  if (width <= BREAKPOINT_MAX.tablet) return 'tablet';
  if (width <= BREAKPOINT_MAX.laptop) return 'laptop';
  return 'desktop';
}

/** The layers drawn directly in the layer area (not inside a group), back to front. */
const topLayers = slide => slide.layers.filter(layer => !layer.group || !slide.layers.some(item => item.id === layer.group && item.type === 'group'));
/** A group's layers, back to front. */
const groupChildren = (slide, groupId) => slide.layers.filter(layer => layer.group === groupId);

/** How long a slide shows before the next one (ms). */
const slideDuration = (doc, slide) => slide.duration ?? doc.settings.delay ?? 6000;

/** A new id for a slide or layer (the validator accepts 4–40 letters, digits, - and _). */
const newId = prefix => `${prefix}${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36).slice(-4)}`;
;// ./src/shared/templates.ts
// Ready-made sliders offered when a new one is created, and the defaults for new slides and layers.
// Each template builds a fresh document (new ids every time); the server validates it like any
// other slider. `assets` is the URL of the plugin's assets/images/ folder (artwork bundled with the
// plugin, so every template looks finished before you add your own pictures).


const ACCENT = '#8f7cff';
const WARM = '#f5c26b';
const templates_layer = input => ({
  id: newId('ly'),
  ...input
});
const slide = input => ({
  ...input,
  id: newId('sl'),
  layers: input.layers.map(templates_layer)
});

/** A new layer of `type`, placed near the middle of the stage. */
function createLayer(type, assets) {
  const base = {
    position: {
      desktop: {
        x: 10,
        y: 40
      }
    },
    animation: {
      in: {
        effect: 'fade',
        delay: 0,
        duration: 700,
        easing: 'easeOut'
      }
    }
  };
  switch (type) {
    case 'heading':
      return templates_layer({
        ...base,
        type,
        text: (0,external_wp_i18n_namespaceObject.__)('A bold *headline*', 'merck-del-moro-scene-slider'),
        level: 2,
        size: {
          desktop: {
            w: 60
          },
          mobile: {
            w: 86
          }
        },
        style: {
          fontSize: {
            desktop: 52,
            tablet: 40,
            mobile: 30
          },
          fontWeight: '700',
          color: '#ffffff'
        },
        highlight: {
          style: 'sweep',
          color: ACCENT
        }
      });
    case 'text':
      return templates_layer({
        ...base,
        type,
        text: (0,external_wp_i18n_namespaceObject.__)('One or two sentences that tell visitors why this matters.', 'merck-del-moro-scene-slider'),
        size: {
          desktop: {
            w: 44
          },
          mobile: {
            w: 86
          }
        },
        style: {
          fontSize: {
            desktop: 18,
            mobile: 15
          },
          lineHeight: 1.5,
          color: '#e5e5e5'
        }
      });
    case 'button':
      return templates_layer({
        ...base,
        type,
        text: (0,external_wp_i18n_namespaceObject.__)('Get started', 'merck-del-moro-scene-slider'),
        action: {
          kind: 'link',
          href: '/'
        },
        style: {
          fontSize: {
            desktop: 15
          },
          backgroundColor: ACCENT,
          color: '#ffffff',
          paddingX: 28,
          paddingY: 14,
          borderRadius: 999,
          fontWeight: '600'
        }
      });
    case 'image':
      return templates_layer({
        ...base,
        type,
        src: `${assets}orb.svg`,
        alt: (0,external_wp_i18n_namespaceObject.__)('Describe the image', 'merck-del-moro-scene-slider'),
        size: {
          desktop: {
            w: 22,
            h: 40
          }
        },
        style: {
          objectFit: 'contain'
        }
      });
    case 'shape':
      return templates_layer({
        ...base,
        type,
        shape: 'rect',
        label: (0,external_wp_i18n_namespaceObject.__)('Shape', 'merck-del-moro-scene-slider'),
        size: {
          desktop: {
            w: 20,
            h: 1
          }
        },
        style: {
          backgroundColor: ACCENT
        }
      });
    case 'icon':
      return templates_layer({
        ...base,
        type,
        icon: 'sparkles',
        label: (0,external_wp_i18n_namespaceObject.__)('Icon', 'merck-del-moro-scene-slider'),
        style: {
          fontSize: {
            desktop: 48
          },
          color: ACCENT
        }
      });
    case 'group':
      return templates_layer({
        ...base,
        type,
        label: (0,external_wp_i18n_namespaceObject.__)('Group', 'merck-del-moro-scene-slider'),
        size: {
          desktop: {
            w: 40,
            h: 30
          }
        }
      });
  }
  return templates_layer({
    ...base,
    type: 'text',
    text: ''
  });
}
function createSlide() {
  return slide({
    background: {
      kind: 'gradient',
      gradient: {
        from: '#12101f',
        to: '#2a1f5c',
        angle: 135
      }
    },
    layers: [{
      type: 'heading',
      text: (0,external_wp_i18n_namespaceObject.__)('New *slide*', 'merck-del-moro-scene-slider'),
      level: 2,
      position: {
        desktop: {
          x: 8,
          y: 36
        },
        mobile: {
          x: 6,
          y: 30
        }
      },
      size: {
        desktop: {
          w: 60
        },
        mobile: {
          w: 88
        }
      },
      style: {
        fontSize: {
          desktop: 52,
          mobile: 30
        },
        fontWeight: '700',
        color: '#ffffff'
      },
      highlight: {
        style: 'sweep',
        color: ACCENT
      },
      animation: {
        in: {
          effect: 'slideUp',
          delay: 150,
          duration: 900,
          easing: 'expoOut'
        }
      }
    }]
  });
}

/** A one-slide slider with a headline and a button. */
function emptySlider() {
  return {
    version: 1,
    settings: {
      kind: 'slider',
      layout: 'fullWidth'
    },
    slides: [createSlide()]
  };
}
const heroText = (eyebrow, title, text, button, href = '/') => [{
  type: 'text',
  text: eyebrow,
  label: (0,external_wp_i18n_namespaceObject.__)('Eyebrow', 'merck-del-moro-scene-slider'),
  position: {
    desktop: {
      x: 8,
      y: 26
    },
    mobile: {
      x: 6,
      y: 18
    }
  },
  style: {
    fontSize: {
      desktop: 13
    },
    letterSpacing: 4,
    fontWeight: '600',
    textTransform: 'uppercase',
    color: WARM
  },
  animation: {
    in: {
      effect: 'slideRight',
      delay: 100,
      duration: 700,
      easing: 'expoOut'
    }
  }
}, {
  type: 'heading',
  text: title,
  level: 2,
  label: (0,external_wp_i18n_namespaceObject.__)('Headline', 'merck-del-moro-scene-slider'),
  position: {
    desktop: {
      x: 8,
      y: 32
    },
    mobile: {
      x: 6,
      y: 24
    }
  },
  size: {
    desktop: {
      w: 52
    },
    tablet: {
      w: 64
    },
    mobile: {
      w: 88
    }
  },
  style: {
    fontSize: {
      desktop: 60,
      laptop: 52,
      tablet: 44,
      mobile: 32
    },
    fontWeight: '700',
    lineHeight: 1.05,
    color: '#ffffff',
    fontFamily: 'display'
  },
  highlight: {
    style: 'sweep',
    color: ACCENT
  },
  animation: {
    in: {
      effect: 'maskUp',
      delay: 250,
      duration: 1000,
      easing: 'expoOut'
    }
  }
}, {
  type: 'text',
  text,
  label: (0,external_wp_i18n_namespaceObject.__)('Text', 'merck-del-moro-scene-slider'),
  position: {
    desktop: {
      x: 8,
      y: 58
    },
    mobile: {
      x: 6,
      y: 56
    }
  },
  size: {
    desktop: {
      w: 40
    },
    mobile: {
      w: 88
    }
  },
  style: {
    fontSize: {
      desktop: 18,
      mobile: 15
    },
    lineHeight: 1.55,
    color: '#d4d4dc'
  },
  animation: {
    in: {
      effect: 'fade',
      delay: 700,
      duration: 800
    }
  }
}, {
  type: 'button',
  text: button,
  label: (0,external_wp_i18n_namespaceObject.__)('Button', 'merck-del-moro-scene-slider'),
  position: {
    desktop: {
      x: 8,
      y: 74
    },
    mobile: {
      x: 6,
      y: 78
    }
  },
  action: {
    kind: 'link',
    href
  },
  style: {
    fontSize: {
      desktop: 15
    },
    backgroundColor: ACCENT,
    color: '#ffffff',
    paddingX: 30,
    paddingY: 15,
    borderRadius: 999,
    fontWeight: '600',
    shadow: 'glow'
  },
  animation: {
    in: {
      effect: 'zoomIn',
      delay: 1000,
      duration: 600,
      easing: 'backOut'
    },
    loop: {
      effect: 'pulse',
      duration: 2400
    }
  }
}];
/** A content width and side space like most themes' (layer positions are % of this box). */
const FRAME = {
  width: 1200,
  padding: {
    desktop: 48,
    tablet: 32,
    mobile: 20
  }
};
/** Where the second button starts: just after the first one, estimated from its label. */
const afterButton = (label, area) => Math.ceil((label.length * 8.6 + 58 + 14) / area * 1000) / 10;

/**
 * A showcase banner: an aurora backdrop, the copy on the left (eyebrow and line, display headline
 * with a colour sweep, text, two buttons), a floating orb on a glow on the right and a counter.
 * On phones the orb moves above the copy. Only the first banner's headline is an h1.
 */
const banner = (b, index, total, assets) => slide({
  label: b.eyebrow,
  background: {
    kind: 'image',
    image: `${assets}aurora.svg`,
    imageAlt: '',
    position: 'right',
    kenBurns: 'zoomIn',
    overlayColor: '#05050a',
    overlayOpacity: 0.25
  },
  layers: [{
    type: 'shape',
    shape: 'circle',
    label: (0,external_wp_i18n_namespaceObject.__)('Glow', 'merck-del-moro-scene-slider'),
    position: {
      desktop: {
        x: 61,
        y: 62
      },
      tablet: {
        x: 60,
        y: 68
      },
      mobile: {
        x: 20,
        y: 26
      }
    },
    size: {
      desktop: {
        w: 34,
        h: 22
      },
      tablet: {
        w: 36,
        h: 22
      },
      mobile: {
        w: 60,
        h: 10
      }
    },
    style: {
      backgroundColor: ACCENT,
      opacity: 0.45,
      blur: 30
    },
    animation: {
      in: {
        effect: 'zoomIn',
        delay: 200,
        duration: 2000,
        easing: 'easeOut'
      },
      loop: {
        effect: 'pulse',
        duration: 5000
      }
    }
  }, {
    type: 'image',
    src: `${assets}orb.svg`,
    alt: '',
    label: (0,external_wp_i18n_namespaceObject.__)('Orb', 'merck-del-moro-scene-slider'),
    position: {
      desktop: {
        x: 62,
        y: 12
      },
      tablet: {
        x: 58,
        y: 10
      },
      mobile: {
        x: 25,
        y: 3
      }
    },
    size: {
      desktop: {
        w: 34,
        h: 74
      },
      tablet: {
        w: 40,
        h: 80
      },
      mobile: {
        w: 50,
        h: 34
      }
    },
    style: {
      objectFit: 'contain'
    },
    animation: {
      in: {
        effect: 'slideUp',
        delay: 300,
        duration: 1600,
        easing: 'expoOut'
      },
      loop: {
        effect: 'float',
        duration: 5000
      }
    }
  }, {
    type: 'shape',
    shape: 'line',
    label: (0,external_wp_i18n_namespaceObject.__)('Eyebrow line', 'merck-del-moro-scene-slider'),
    position: {
      desktop: {
        x: 0,
        y: 25.5
      },
      tablet: {
        x: 0,
        y: 11.9
      },
      mobile: {
        x: 0,
        y: 42.3
      }
    },
    size: {
      desktop: {
        w: 2.8
      },
      laptop: {
        w: 3.3
      },
      tablet: {
        w: 4.6
      },
      mobile: {
        w: 9
      }
    },
    style: {
      backgroundColor: WARM
    },
    animation: {
      in: {
        effect: 'maskLeft',
        delay: 380,
        duration: 1200,
        easing: 'expoOut'
      }
    }
  }, {
    type: 'text',
    text: b.eyebrow,
    label: (0,external_wp_i18n_namespaceObject.__)('Eyebrow', 'merck-del-moro-scene-slider'),
    position: {
      desktop: {
        x: 4.2,
        y: 24
      },
      laptop: {
        x: 4.8,
        y: 24
      },
      tablet: {
        x: 6.6,
        y: 10
      },
      mobile: {
        x: 12,
        y: 41
      }
    },
    size: {
      desktop: {
        w: 44
      },
      tablet: {
        w: 60
      },
      mobile: {
        w: 88
      }
    },
    style: {
      fontSize: {
        desktop: 13,
        tablet: 11
      },
      letterSpacing: 4,
      fontWeight: '600',
      textTransform: 'uppercase',
      color: WARM
    },
    animation: {
      in: {
        effect: 'slideUp',
        delay: 150,
        duration: 1050,
        easing: 'expoOut'
      }
    }
  }, {
    type: 'heading',
    text: b.title,
    level: index === 0 ? 1 : 2,
    label: (0,external_wp_i18n_namespaceObject.__)('Headline', 'merck-del-moro-scene-slider'),
    position: {
      desktop: {
        x: 0,
        y: 30
      },
      tablet: {
        x: 0,
        y: 15
      },
      mobile: {
        x: 0,
        y: 45
      }
    },
    size: {
      desktop: {
        w: 56
      },
      tablet: {
        w: 58
      },
      mobile: {
        w: 100
      }
    },
    style: {
      fontSize: {
        desktop: 68,
        laptop: 58,
        tablet: 38,
        mobile: 36
      },
      fontWeight: '700',
      lineHeight: 1.05,
      color: '#ffffff',
      fontFamily: 'display'
    },
    highlight: {
      style: 'sweep',
      color: ACCENT
    },
    animation: {
      in: {
        effect: 'maskUp',
        delay: 330,
        duration: 1350,
        easing: 'expoOut'
      }
    }
  }, {
    type: 'text',
    text: b.text,
    label: (0,external_wp_i18n_namespaceObject.__)('Text', 'merck-del-moro-scene-slider'),
    position: {
      desktop: {
        x: 0,
        y: 56
      },
      tablet: {
        x: 0,
        y: 41
      },
      mobile: {
        x: 0,
        y: 60
      }
    },
    size: {
      desktop: {
        w: 46
      },
      tablet: {
        w: 56
      },
      mobile: {
        w: 100
      }
    },
    style: {
      fontSize: {
        desktop: 18,
        tablet: 14,
        mobile: 15
      },
      lineHeight: 1.75,
      color: '#cfcde0'
    },
    animation: {
      in: {
        effect: 'slideUp',
        delay: 600,
        duration: 1200,
        easing: 'expoOut'
      }
    }
  }, {
    type: 'button',
    text: b.primary[0],
    label: (0,external_wp_i18n_namespaceObject.__)('Primary button', 'merck-del-moro-scene-slider'),
    action: {
      kind: 'link',
      href: b.primary[1]
    },
    position: {
      desktop: {
        x: 0,
        y: 72
      },
      tablet: {
        x: 0,
        y: 58.5
      },
      mobile: {
        x: 0,
        y: 75
      }
    },
    style: {
      fontSize: {
        desktop: 15,
        tablet: 13,
        mobile: 14
      },
      backgroundColor: ACCENT,
      color: '#ffffff',
      paddingX: 28,
      paddingY: 14,
      borderRadius: 999,
      fontWeight: '600'
    },
    animation: {
      in: {
        effect: 'slideUp',
        delay: 830,
        duration: 1050,
        easing: 'expoOut'
      }
    }
  }, {
    type: 'button',
    text: b.secondary[0],
    label: (0,external_wp_i18n_namespaceObject.__)('Secondary button', 'merck-del-moro-scene-slider'),
    action: {
      kind: 'link',
      href: b.secondary[1]
    },
    position: {
      desktop: {
        x: afterButton(b.primary[0], FRAME.width),
        y: 72
      },
      laptop: {
        x: afterButton(b.primary[0], 1025 - 2 * FRAME.padding.desktop),
        y: 72
      },
      tablet: {
        x: 0,
        y: 73
      },
      mobile: {
        x: 0,
        y: 84
      }
    },
    style: {
      fontSize: {
        desktop: 15,
        tablet: 13,
        mobile: 14
      },
      backgroundColor: 'transparent',
      borderColor: '#ffffff',
      borderWidth: 1,
      color: '#ffffff',
      paddingX: 28,
      paddingY: 14,
      borderRadius: 999,
      fontWeight: '600'
    },
    animation: {
      in: {
        effect: 'slideUp',
        delay: 980,
        duration: 1050,
        easing: 'expoOut'
      }
    }
  }, {
    type: 'text',
    text: `${String(index + 1).padStart(2, '0')}  /  ${String(total).padStart(2, '0')}`,
    label: (0,external_wp_i18n_namespaceObject.__)('Counter', 'merck-del-moro-scene-slider'),
    position: {
      desktop: {
        x: 85,
        y: 90
      },
      tablet: {
        x: 85,
        y: 80
      }
    },
    size: {
      desktop: {
        w: 15
      }
    },
    visibility: {
      desktop: true,
      laptop: true,
      tablet: true,
      mobile: false
    },
    style: {
      fontSize: {
        desktop: 12
      },
      letterSpacing: 3,
      color: '#bdb8e0',
      textAlign: {
        desktop: 'right'
      }
    },
    animation: {
      in: {
        effect: 'fade',
        delay: 1200,
        duration: 1200
      }
    }
  }]
});
const BANNERS = () => [{
  eyebrow: (0,external_wp_i18n_namespaceObject.__)('Introducing Scene Slider', 'merck-del-moro-scene-slider'),
  title: (0,external_wp_i18n_namespaceObject.__)('Make every page\nfeel *alive.*', 'merck-del-moro-scene-slider'),
  text: (0,external_wp_i18n_namespaceObject.__)('Layered scenes, cinematic motion and pixel-perfect\nlayouts on every screen size.', 'merck-del-moro-scene-slider'),
  primary: [(0,external_wp_i18n_namespaceObject.__)('Get started', 'merck-del-moro-scene-slider'), '/'],
  secondary: [(0,external_wp_i18n_namespaceObject.__)('See the features', 'merck-del-moro-scene-slider'), '#features']
}, {
  eyebrow: (0,external_wp_i18n_namespaceObject.__)('Built for speed', 'merck-del-moro-scene-slider'),
  title: (0,external_wp_i18n_namespaceObject.__)('Lightweight by\n*design.*', 'merck-del-moro-scene-slider'),
  text: (0,external_wp_i18n_namespaceObject.__)('No frameworks on your site, no layout shift.\nJust smooth, accessible motion.', 'merck-del-moro-scene-slider'),
  primary: [(0,external_wp_i18n_namespaceObject.__)('Learn more', 'merck-del-moro-scene-slider'), '/'],
  secondary: [(0,external_wp_i18n_namespaceObject.__)('Contact us', 'merck-del-moro-scene-slider'), '/contact']
}, {
  eyebrow: (0,external_wp_i18n_namespaceObject.__)('Works everywhere', 'merck-del-moro-scene-slider'),
  title: (0,external_wp_i18n_namespaceObject.__)('Blocks, shortcodes\nand *Elementor.*', 'merck-del-moro-scene-slider'),
  text: (0,external_wp_i18n_namespaceObject.__)('Place the same slider anywhere. Publish once,\nevery page updates.', 'merck-del-moro-scene-slider'),
  primary: [(0,external_wp_i18n_namespaceObject.__)('Start building', 'merck-del-moro-scene-slider'), '/'],
  secondary: [(0,external_wp_i18n_namespaceObject.__)('Read the guide', 'merck-del-moro-scene-slider'), '/']
}];
const TEMPLATES = () => [{
  id: 'showcase',
  name: (0,external_wp_i18n_namespaceObject.__)('Showcase banners', 'merck-del-moro-scene-slider'),
  description: (0,external_wp_i18n_namespaceObject.__)('Three cinematic banners aligned to your content width: aurora backdrop, sweeping headlines, two buttons and a floating orb.', 'merck-del-moro-scene-slider'),
  build: assets => {
    const banners = BANNERS();
    return {
      version: 1,
      settings: {
        kind: 'slider',
        layout: 'fullWidth',
        height: {
          desktop: 680,
          laptop: 620,
          tablet: 360,
          mobile: 740
        },
        autoplay: true,
        delay: 8000,
        pauseOnHover: true,
        loop: true,
        transition: 'fade',
        transitionSpeed: 1000,
        arrows: false,
        bullets: 'lines',
        swipe: true,
        keyboard: true,
        backgroundColor: '#0b0b16',
        accentColor: ACCENT,
        contentWidth: FRAME.width,
        contentPadding: FRAME.padding
      },
      slides: banners.map((b, index) => banner(b, index, banners.length, assets))
    };
  }
}, {
  id: 'hero-scene',
  name: (0,external_wp_i18n_namespaceObject.__)('Hero scene', 'merck-del-moro-scene-slider'),
  description: (0,external_wp_i18n_namespaceObject.__)('One animated scene: headline, text, button and a floating object.', 'merck-del-moro-scene-slider'),
  build: assets => ({
    version: 1,
    settings: {
      kind: 'hero',
      layout: 'fullWidth',
      height: {
        desktop: 620,
        tablet: 540,
        mobile: 600
      },
      accentColor: ACCENT
    },
    slides: [slide({
      background: {
        kind: 'image',
        image: `${assets}aurora.svg`,
        imageAlt: '',
        kenBurns: 'zoomIn',
        overlayColor: '#000000',
        overlayOpacity: 0.2
      },
      layers: [...heroText((0,external_wp_i18n_namespaceObject.__)('New season', 'merck-del-moro-scene-slider'), (0,external_wp_i18n_namespaceObject.__)('Stand out from the *crowd.*', 'merck-del-moro-scene-slider'), (0,external_wp_i18n_namespaceObject.__)('A bold first impression for the people who matter most.', 'merck-del-moro-scene-slider'), (0,external_wp_i18n_namespaceObject.__)('Explore now', 'merck-del-moro-scene-slider')), {
        type: 'image',
        src: `${assets}orb.svg`,
        alt: '',
        label: (0,external_wp_i18n_namespaceObject.__)('Orb', 'merck-del-moro-scene-slider'),
        position: {
          desktop: {
            x: 62,
            y: 12
          },
          tablet: {
            x: 58,
            y: 18
          },
          mobile: {
            x: 50,
            y: 4
          }
        },
        size: {
          desktop: {
            w: 30,
            h: 76
          },
          mobile: {
            w: 44,
            h: 30
          }
        },
        visibility: {
          desktop: true,
          laptop: true,
          tablet: true,
          mobile: false
        },
        style: {
          objectFit: 'contain'
        },
        animation: {
          in: {
            effect: 'slideLeft',
            delay: 400,
            duration: 1200,
            easing: 'expoOut'
          },
          loop: {
            effect: 'float',
            duration: 4000
          }
        }
      }]
    })]
  })
}, {
  id: 'fullscreen-slider',
  name: (0,external_wp_i18n_namespaceObject.__)('Full-screen slider', 'merck-del-moro-scene-slider'),
  description: (0,external_wp_i18n_namespaceObject.__)('Three full-screen slides with Ken Burns backgrounds, bullets and a progress bar.', 'merck-del-moro-scene-slider'),
  build: assets => ({
    version: 1,
    settings: {
      kind: 'slider',
      layout: 'fullScreen',
      transition: 'parallax',
      transitionSpeed: 1000,
      delay: 7000,
      bullets: 'lines',
      progressBar: true,
      arrowStyle: 'minimal',
      accentColor: ACCENT
    },
    slides: [slide({
      background: {
        kind: 'image',
        image: `${assets}dusk.svg`,
        kenBurns: 'zoomIn',
        overlayColor: '#000000',
        overlayOpacity: 0.3
      },
      layers: heroText((0,external_wp_i18n_namespaceObject.__)('Chapter one', 'merck-del-moro-scene-slider'), (0,external_wp_i18n_namespaceObject.__)('Made for the *bold.*', 'merck-del-moro-scene-slider'), (0,external_wp_i18n_namespaceObject.__)('Big ideas deserve a big stage. Tell your story one screen at a time.', 'merck-del-moro-scene-slider'), (0,external_wp_i18n_namespaceObject.__)('Discover more', 'merck-del-moro-scene-slider'))
    }), slide({
      background: {
        kind: 'gradient',
        gradient: {
          from: '#0d0c1d',
          to: '#3a2a7a',
          angle: 120
        }
      },
      layers: [...heroText((0,external_wp_i18n_namespaceObject.__)('Fast and free', 'merck-del-moro-scene-slider'), (0,external_wp_i18n_namespaceObject.__)('Free delivery *worldwide.*', 'merck-del-moro-scene-slider'), (0,external_wp_i18n_namespaceObject.__)('On every order over $50. Tracked from our door to yours.', 'merck-del-moro-scene-slider'), (0,external_wp_i18n_namespaceObject.__)('Start shopping', 'merck-del-moro-scene-slider')), {
        type: 'icon',
        icon: 'truck',
        label: (0,external_wp_i18n_namespaceObject.__)('Delivery', 'merck-del-moro-scene-slider'),
        position: {
          desktop: {
            x: 70,
            y: 34
          },
          mobile: {
            x: 70,
            y: 6
          }
        },
        style: {
          fontSize: {
            desktop: 160,
            mobile: 64
          },
          color: WARM,
          opacity: 0.85
        },
        animation: {
          in: {
            effect: 'slideLeft',
            delay: 300,
            duration: 1000,
            easing: 'expoOut'
          },
          steps: [{
            at: 2200,
            duration: 900,
            x: 12,
            easing: 'easeInOut'
          }, {
            at: 3300,
            duration: 900,
            x: 0,
            easing: 'easeInOut'
          }]
        }
      }]
    }), slide({
      background: {
        kind: 'image',
        image: `${assets}aurora.svg`,
        position: 'top',
        kenBurns: 'panLeft',
        overlayColor: '#0b0612',
        overlayOpacity: 0.35
      },
      layers: heroText((0,external_wp_i18n_namespaceObject.__)('Made to share', 'merck-del-moro-scene-slider'), (0,external_wp_i18n_namespaceObject.__)('Gift it. *Love it.*', 'merck-del-moro-scene-slider'), (0,external_wp_i18n_namespaceObject.__)('Gift-ready packaging on request, with a handwritten note.', 'merck-del-moro-scene-slider'), (0,external_wp_i18n_namespaceObject.__)('Find a gift', 'merck-del-moro-scene-slider'))
    })]
  })
}, {
  id: 'split-promo',
  name: (0,external_wp_i18n_namespaceObject.__)('Split promo', 'merck-del-moro-scene-slider'),
  description: (0,external_wp_i18n_namespaceObject.__)('Visual on one side, the offer on the other. Stacks on phones.', 'merck-del-moro-scene-slider'),
  build: assets => ({
    version: 1,
    settings: {
      kind: 'slider',
      layout: 'boxed',
      maxWidth: 1240,
      borderRadius: 18,
      height: {
        desktop: 520,
        tablet: 520,
        mobile: 640
      },
      transition: 'fade',
      bullets: 'dots',
      backgroundColor: '#0f0e1a',
      accentColor: ACCENT,
      shadow: 'lg'
    },
    slides: [slide({
      background: {
        kind: 'gradient',
        gradient: {
          from: '#100f1c',
          to: '#2b2160',
          angle: 90
        }
      },
      layers: [{
        type: 'shape',
        shape: 'circle',
        label: (0,external_wp_i18n_namespaceObject.__)('Glow', 'merck-del-moro-scene-slider'),
        position: {
          desktop: {
            x: 56,
            y: 10
          },
          mobile: {
            x: 18,
            y: 2
          }
        },
        size: {
          desktop: {
            w: 38,
            h: 80
          },
          mobile: {
            w: 64,
            h: 36
          }
        },
        style: {
          backgroundColor: ACCENT,
          opacity: 0.25,
          blur: 30
        },
        animation: {
          in: {
            effect: 'zoomIn',
            duration: 1400
          },
          loop: {
            effect: 'pulse',
            duration: 5000
          }
        }
      }, {
        type: 'image',
        src: `${assets}orb.svg`,
        alt: '',
        label: (0,external_wp_i18n_namespaceObject.__)('Orb', 'merck-del-moro-scene-slider'),
        position: {
          desktop: {
            x: 60,
            y: 10
          },
          mobile: {
            x: 25,
            y: 3
          }
        },
        size: {
          desktop: {
            w: 30,
            h: 80
          },
          mobile: {
            w: 50,
            h: 40
          }
        },
        style: {
          objectFit: 'contain'
        },
        animation: {
          in: {
            effect: 'slideUp',
            delay: 200,
            duration: 1100,
            easing: 'expoOut'
          },
          loop: {
            effect: 'float',
            duration: 4200
          }
        }
      }, {
        type: 'text',
        text: (0,external_wp_i18n_namespaceObject.__)('LIMITED OFFER', 'merck-del-moro-scene-slider'),
        label: (0,external_wp_i18n_namespaceObject.__)('Eyebrow', 'merck-del-moro-scene-slider'),
        position: {
          desktop: {
            x: 7,
            y: 24
          },
          mobile: {
            x: 6,
            y: 48
          }
        },
        style: {
          fontSize: {
            desktop: 13
          },
          letterSpacing: 4,
          fontWeight: '700',
          color: WARM
        },
        animation: {
          in: {
            effect: 'fade',
            delay: 300
          }
        }
      }, {
        type: 'heading',
        text: (0,external_wp_i18n_namespaceObject.__)('*20% off* your\nfirst order', 'merck-del-moro-scene-slider'),
        level: 2,
        label: (0,external_wp_i18n_namespaceObject.__)('Headline', 'merck-del-moro-scene-slider'),
        position: {
          desktop: {
            x: 7,
            y: 31
          },
          mobile: {
            x: 6,
            y: 53
          }
        },
        size: {
          desktop: {
            w: 46
          },
          mobile: {
            w: 88
          }
        },
        style: {
          fontSize: {
            desktop: 54,
            tablet: 44,
            mobile: 34
          },
          fontWeight: '800',
          lineHeight: 1.05,
          color: '#ffffff'
        },
        highlight: {
          style: 'box',
          color: WARM
        },
        animation: {
          in: {
            effect: 'slideUp',
            delay: 450,
            duration: 900,
            easing: 'expoOut'
          }
        }
      }, {
        type: 'text',
        text: (0,external_wp_i18n_namespaceObject.__)('Use code WELCOME20 at checkout. Ends Sunday.', 'merck-del-moro-scene-slider'),
        label: (0,external_wp_i18n_namespaceObject.__)('Text', 'merck-del-moro-scene-slider'),
        position: {
          desktop: {
            x: 7,
            y: 60
          },
          mobile: {
            x: 6,
            y: 77
          }
        },
        size: {
          desktop: {
            w: 40
          },
          mobile: {
            w: 88
          }
        },
        style: {
          fontSize: {
            desktop: 17,
            mobile: 15
          },
          color: '#d4d4dc'
        },
        animation: {
          in: {
            effect: 'fade',
            delay: 800
          }
        }
      }, {
        type: 'button',
        text: (0,external_wp_i18n_namespaceObject.__)('Claim the offer', 'merck-del-moro-scene-slider'),
        label: (0,external_wp_i18n_namespaceObject.__)('Button', 'merck-del-moro-scene-slider'),
        action: {
          kind: 'link',
          href: '/'
        },
        position: {
          desktop: {
            x: 7,
            y: 72
          },
          mobile: {
            x: 6,
            y: 86
          }
        },
        style: {
          fontSize: {
            desktop: 15
          },
          backgroundColor: ACCENT,
          color: '#ffffff',
          paddingX: 28,
          paddingY: 14,
          borderRadius: 8,
          fontWeight: '700'
        },
        animation: {
          in: {
            effect: 'zoomIn',
            delay: 1050,
            duration: 600,
            easing: 'backOut'
          }
        }
      }]
    })]
  })
}, {
  id: 'card-carousel',
  name: (0,external_wp_i18n_namespaceObject.__)('Card carousel', 'merck-del-moro-scene-slider'),
  description: (0,external_wp_i18n_namespaceObject.__)('Several cards side by side that swipe: features, collections, reasons to buy.', 'merck-del-moro-scene-slider'),
  build: () => {
    const card = (icon, title, text, from) => ({
      background: {
        kind: 'gradient',
        gradient: {
          from,
          to: '#0f0e18',
          angle: 160
        }
      },
      layers: [{
        type: 'icon',
        icon,
        label: title,
        position: {
          desktop: {
            x: 10,
            y: 12
          }
        },
        style: {
          fontSize: {
            desktop: 40
          },
          color: WARM
        },
        animation: {
          in: {
            effect: 'zoomIn',
            duration: 600,
            easing: 'backOut'
          }
        }
      }, {
        type: 'heading',
        text: title,
        level: 3,
        position: {
          desktop: {
            x: 10,
            y: 46
          }
        },
        size: {
          desktop: {
            w: 80
          }
        },
        style: {
          fontSize: {
            desktop: 26,
            mobile: 24
          },
          fontWeight: '700',
          color: '#ffffff'
        },
        animation: {
          in: {
            effect: 'slideUp',
            delay: 150,
            duration: 700
          }
        }
      }, {
        type: 'text',
        text,
        position: {
          desktop: {
            x: 10,
            y: 64
          }
        },
        size: {
          desktop: {
            w: 80
          }
        },
        style: {
          fontSize: {
            desktop: 15
          },
          lineHeight: 1.5,
          color: '#cfcfdc'
        },
        animation: {
          in: {
            effect: 'fade',
            delay: 300,
            duration: 700
          }
        }
      }]
    });
    return {
      version: 1,
      settings: {
        kind: 'carousel',
        layout: 'boxed',
        maxWidth: 1240,
        height: {
          desktop: 340,
          mobile: 320
        },
        itemsPerView: {
          desktop: 3,
          tablet: 2,
          mobile: 1
        },
        gap: {
          desktop: 24,
          mobile: 14
        },
        borderRadius: 16,
        autoplay: true,
        delay: 4000,
        transitionSpeed: 600,
        bullets: 'dots',
        backgroundColor: 'transparent',
        accentColor: ACCENT
      },
      slides: [slide(card('rocket', (0,external_wp_i18n_namespaceObject.__)('Launch faster', 'merck-del-moro-scene-slider'), (0,external_wp_i18n_namespaceObject.__)('Start from a template and publish in minutes.', 'merck-del-moro-scene-slider'), '#2a2155')), slide(card('shield', (0,external_wp_i18n_namespaceObject.__)('Secure by design', 'merck-del-moro-scene-slider'), (0,external_wp_i18n_namespaceObject.__)('Every slider is checked before it is saved.', 'merck-del-moro-scene-slider'), '#16263a')), slide(card('zap', (0,external_wp_i18n_namespaceObject.__)('Lightning quick', 'merck-del-moro-scene-slider'), (0,external_wp_i18n_namespaceObject.__)('A tiny player and no layout shift.', 'merck-del-moro-scene-slider'), '#3a1f3f')), slide(card('globe', (0,external_wp_i18n_namespaceObject.__)('Translation ready', 'merck-del-moro-scene-slider'), (0,external_wp_i18n_namespaceObject.__)('Every label of the player can be translated.', 'merck-del-moro-scene-slider'), '#1c2a30')), slide(card('award', (0,external_wp_i18n_namespaceObject.__)('Accessible', 'merck-del-moro-scene-slider'), (0,external_wp_i18n_namespaceObject.__)('Keyboard, screen readers and reduced motion.', 'merck-del-moro-scene-slider'), '#33280f'))]
    };
  }
}, {
  id: 'quote-slider',
  name: (0,external_wp_i18n_namespaceObject.__)('Testimonial slider', 'merck-del-moro-scene-slider'),
  description: (0,external_wp_i18n_namespaceObject.__)('Customer quotes that fade one after another.', 'merck-del-moro-scene-slider'),
  build: () => {
    const quote = (text, who) => ({
      background: {
        kind: 'color',
        color: '#121220'
      },
      layers: [{
        type: 'icon',
        icon: 'quote',
        label: (0,external_wp_i18n_namespaceObject.__)('Quote mark', 'merck-del-moro-scene-slider'),
        position: {
          desktop: {
            x: 47,
            y: 12
          },
          mobile: {
            x: 43,
            y: 10
          }
        },
        style: {
          fontSize: {
            desktop: 40
          },
          color: ACCENT
        },
        animation: {
          in: {
            effect: 'zoomIn',
            duration: 600,
            easing: 'backOut'
          }
        }
      }, {
        type: 'heading',
        text: `“${text}”`,
        level: 3,
        position: {
          desktop: {
            x: 15,
            y: 32
          },
          mobile: {
            x: 6,
            y: 28
          }
        },
        size: {
          desktop: {
            w: 70
          },
          mobile: {
            w: 88
          }
        },
        style: {
          fontSize: {
            desktop: 32,
            mobile: 22
          },
          fontWeight: '500',
          lineHeight: 1.35,
          color: '#ffffff',
          fontFamily: 'serif',
          italic: true,
          textAlign: {
            desktop: 'center'
          }
        },
        animation: {
          in: {
            effect: 'blurIn',
            delay: 200,
            duration: 1000
          }
        }
      }, {
        type: 'text',
        text: who,
        position: {
          desktop: {
            x: 15,
            y: 76
          },
          mobile: {
            x: 6,
            y: 80
          }
        },
        size: {
          desktop: {
            w: 70
          },
          mobile: {
            w: 88
          }
        },
        style: {
          fontSize: {
            desktop: 14
          },
          letterSpacing: 3,
          color: WARM,
          textTransform: 'uppercase',
          textAlign: {
            desktop: 'center'
          }
        },
        animation: {
          in: {
            effect: 'fade',
            delay: 900
          }
        }
      }]
    });
    return {
      version: 1,
      settings: {
        kind: 'slider',
        layout: 'boxed',
        maxWidth: 1000,
        borderRadius: 16,
        height: {
          desktop: 380,
          mobile: 420
        },
        transition: 'fade',
        delay: 6500,
        arrows: false,
        bullets: 'dots',
        accentColor: ACCENT
      },
      slides: [slide(quote((0,external_wp_i18n_namespaceObject.__)('Exactly what we needed. Our home page finally feels premium.', 'merck-del-moro-scene-slider'), (0,external_wp_i18n_namespaceObject.__)('Maria S. · Designer', 'merck-del-moro-scene-slider'))), slide(quote((0,external_wp_i18n_namespaceObject.__)('Set up in minutes and it looks perfect on phones.', 'merck-del-moro-scene-slider'), (0,external_wp_i18n_namespaceObject.__)('Paolo R. · Shop owner', 'merck-del-moro-scene-slider'))), slide(quote((0,external_wp_i18n_namespaceObject.__)('The animations are smooth and the page stays fast.', 'merck-del-moro-scene-slider'), (0,external_wp_i18n_namespaceObject.__)('Jen D. · Developer', 'merck-del-moro-scene-slider')))]
    };
  }
}, {
  id: 'announcement',
  name: (0,external_wp_i18n_namespaceObject.__)('Announcement strip', 'merck-del-moro-scene-slider'),
  description: (0,external_wp_i18n_namespaceObject.__)('A slim rotating strip for short news and offers.', 'merck-del-moro-scene-slider'),
  build: () => {
    const line = (text, href) => ({
      background: {
        kind: 'color',
        color: '#111018'
      },
      link: href,
      layers: [{
        type: 'text',
        text,
        position: {
          desktop: {
            x: 0,
            y: 28
          },
          mobile: {
            x: 0,
            y: 22
          }
        },
        size: {
          desktop: {
            w: 100
          }
        },
        style: {
          fontSize: {
            desktop: 14,
            mobile: 12
          },
          letterSpacing: 1,
          color: '#ffffff',
          textAlign: {
            desktop: 'center'
          }
        },
        highlight: {
          style: 'color',
          color: WARM
        },
        animation: {
          in: {
            effect: 'slideUp',
            duration: 500
          },
          out: {
            effect: 'slideUp',
            duration: 300
          }
        }
      }]
    });
    return {
      version: 1,
      settings: {
        kind: 'slider',
        layout: 'fullWidth',
        height: {
          desktop: 44,
          mobile: 44
        },
        transition: 'fade',
        transitionSpeed: 400,
        delay: 4000,
        arrows: false,
        bullets: 'none',
        swipe: true,
        accentColor: ACCENT
      },
      slides: [slide(line((0,external_wp_i18n_namespaceObject.__)('*Free delivery* on orders over $50', 'merck-del-moro-scene-slider'), '/')), slide(line((0,external_wp_i18n_namespaceObject.__)('New: the *winter collection* is here', 'merck-del-moro-scene-slider'), '/')), slide(line((0,external_wp_i18n_namespaceObject.__)('Easy returns within *30 days*', 'merck-del-moro-scene-slider'), '/'))]
    };
  }
}, {
  id: 'scroll-story',
  name: (0,external_wp_i18n_namespaceObject.__)('Scroll story', 'merck-del-moro-scene-slider'),
  description: (0,external_wp_i18n_namespaceObject.__)('Pinned while visitors scroll: each screen of scrolling shows the next slide.', 'merck-del-moro-scene-slider'),
  build: assets => ({
    version: 1,
    settings: {
      kind: 'slider',
      layout: 'fullScreen',
      scrollEffect: 'pin',
      transition: 'fade',
      transitionSpeed: 700,
      autoplay: false,
      arrows: false,
      bullets: 'lines',
      accentColor: ACCENT
    },
    slides: [slide({
      background: {
        kind: 'image',
        image: `${assets}dusk.svg`,
        overlayColor: '#000000',
        overlayOpacity: 0.35
      },
      layers: heroText((0,external_wp_i18n_namespaceObject.__)('Chapter one', 'merck-del-moro-scene-slider'), (0,external_wp_i18n_namespaceObject.__)('Where it *began.*', 'merck-del-moro-scene-slider'), (0,external_wp_i18n_namespaceObject.__)('Keep scrolling to follow the story.', 'merck-del-moro-scene-slider'), (0,external_wp_i18n_namespaceObject.__)('Skip ahead', 'merck-del-moro-scene-slider'))
    }), slide({
      background: {
        kind: 'gradient',
        gradient: {
          from: '#0d0c1d',
          to: '#2b2160',
          angle: 160
        }
      },
      layers: heroText((0,external_wp_i18n_namespaceObject.__)('Chapter two', 'merck-del-moro-scene-slider'), (0,external_wp_i18n_namespaceObject.__)('What we *built.*', 'merck-del-moro-scene-slider'), (0,external_wp_i18n_namespaceObject.__)('Every detail, crafted with care.', 'merck-del-moro-scene-slider'), (0,external_wp_i18n_namespaceObject.__)('See the work', 'merck-del-moro-scene-slider'))
    }), slide({
      background: {
        kind: 'image',
        image: `${assets}aurora.svg`,
        position: 'bottom',
        overlayColor: '#0b0612',
        overlayOpacity: 0.4
      },
      layers: heroText((0,external_wp_i18n_namespaceObject.__)('Chapter three', 'merck-del-moro-scene-slider'), (0,external_wp_i18n_namespaceObject.__)('Where we\'re *going.*', 'merck-del-moro-scene-slider'), (0,external_wp_i18n_namespaceObject.__)('Join us for what comes next.', 'merck-del-moro-scene-slider'), (0,external_wp_i18n_namespaceObject.__)('Get in touch', 'merck-del-moro-scene-slider'))
    })]
  })
}, {
  id: 'blank',
  name: (0,external_wp_i18n_namespaceObject.__)('Blank slider', 'merck-del-moro-scene-slider'),
  description: (0,external_wp_i18n_namespaceObject.__)('One empty slide to build from scratch.', 'merck-del-moro-scene-slider'),
  build: () => emptySlider()
}];
;// external ["wp","apiFetch"]
const external_wp_apiFetch_namespaceObject = window["wp"]["apiFetch"];
var external_wp_apiFetch_default = /*#__PURE__*/__webpack_require__.n(external_wp_apiFetch_namespaceObject);
;// ./src/admin/api.ts
// The builder's REST client (mdscene/v1, includes/class-mdscene-rest.php). apiFetch adds
// WordPress' REST nonce, so every request is made as the signed-in user.



/** An API error: the message, the HTTP status and the error's data (issues, or the 409 conflict). */

const BASE = '/mdscene/v1/sliders';
async function call(path, method = 'GET', data) {
  try {
    return await external_wp_apiFetch_default()({
      path: `${BASE}${path}`,
      method,
      ...(data !== undefined && {
        data
      })
    });
  } catch (raw) {
    const body = raw;
    const error = new Error(body?.message || (0,external_wp_i18n_namespaceObject.__)('The request failed.', 'merck-del-moro-scene-slider'));
    error.code = body?.code;
    error.data = body?.data;
    error.status = body?.data?.status;
    throw error;
  }
}
const api = {
  list: () => call(''),
  get: id => call(`/${id}`),
  create: (name, document) => call('', 'POST', {
    name,
    ...(document && {
      document
    })
  }),
  rename: (id, name) => call(`/${id}`, 'PATCH', {
    name
  }),
  saveDraft: (id, document, baseVersion, force) => call(`/${id}/draft`, 'PUT', {
    document,
    baseVersion,
    ...(force && {
      force: true
    })
  }),
  publish: id => call(`/${id}/publish`, 'POST'),
  unpublish: id => call(`/${id}/unpublish`, 'POST'),
  duplicate: id => call(`/${id}/duplicate`, 'POST'),
  remove: id => call(`/${id}`, 'DELETE')
};
const env = window.mdsceneAdmin ?? {
  version: '',
  adminUrl: '',
  settingsUrl: '',
  assetsUrl: '',
  homeUrl: '/',
  colors: [],
  fonts: [],
  elementor: false,
  labels: {}
};

/** Opens the WordPress media library and resolves with the chosen file's URL (or null). */
function pickMedia(kind = 'image') {
  return new Promise(resolve => {
    const media = window.wp?.media;
    if (!media) {
      resolve(null);
      return;
    }
    let done = false;
    const frame = media({
      title: kind === 'video' ? (0,external_wp_i18n_namespaceObject.__)('Choose a video', 'merck-del-moro-scene-slider') : (0,external_wp_i18n_namespaceObject.__)('Choose an image', 'merck-del-moro-scene-slider'),
      library: {
        type: kind
      },
      multiple: false,
      button: {
        text: (0,external_wp_i18n_namespaceObject.__)('Use this file', 'merck-del-moro-scene-slider')
      }
    });
    frame.on('select', () => {
      done = true;
      const file = frame.state().get('selection').first().toJSON();
      resolve({
        url: file.url,
        alt: file.alt
      });
    });
    frame.on('close', () => {
      window.setTimeout(() => {
        if (!done) resolve(null);
      }, 0);
    });
    frame.open();
  });
}
;// ./node_modules/lucide-react/dist/esm/icons/circle-check.mjs


const circle_check_iconData = {
  name: "circle-check",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m16 9-5.5 5.5L8 12", key: "xofnsj" }]
  ],
  aliases: ["check-circle-2"]
};
circle_check_iconData.node;
const CircleCheck = createLucideIcon(circle_check_iconData);


//# sourceMappingURL=circle-check.mjs.map

;// ./node_modules/lucide-react/dist/esm/icons/triangle-exclamation-point.mjs


const triangle_exclamation_point_iconData = {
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
triangle_exclamation_point_iconData.node;
const TriangleExclamationPoint = createLucideIcon(triangle_exclamation_point_iconData);


//# sourceMappingURL=triangle-exclamation-point.mjs.map

;// ./node_modules/lucide-react/dist/esm/icons/info.mjs


const info_iconData = {
  name: "info",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 16v-4", key: "1dtifu" }],
    ["path", { d: "M12 8h.01", key: "e9boi3" }]
  ]
};
info_iconData.node;
const Info = createLucideIcon(info_iconData);


//# sourceMappingURL=info.mjs.map

;// ./src/shared/css.ts
// Builds the stylesheet of one slider from its document. Only numbers, closed lists and checked
// colours reach it (the server validated them, and every value is checked again here), so the
// output is never free CSS. Rules are scoped to `.mdsc-<scope>` and the four screen sizes are
// container queries on the module (`container: mdsc`), so the editor's device frames behave like
// real screens and a slider placed in a narrow column adapts to the column.

const EASING_CSS = {
  linear: 'linear',
  ease: 'ease',
  easeIn: 'cubic-bezier(.4,0,1,1)',
  easeOut: 'cubic-bezier(0,0,.2,1)',
  easeInOut: 'cubic-bezier(.4,0,.2,1)',
  backOut: 'cubic-bezier(.34,1.56,.64,1)',
  expoOut: 'cubic-bezier(.16,1,.3,1)',
  bounce: 'cubic-bezier(.68,-.55,.27,1.55)'
};
const FONT_STACKS = {
  inherit: 'inherit',
  sans: "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
  serif: "ui-serif, Georgia, Cambria, 'Times New Roman', serif",
  mono: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
  display: "'Playfair Display', 'Cormorant Garamond', Georgia, 'Times New Roman', serif"
};
const HEX = /^#([0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/;
const THEME = /^theme:([a-z0-9][a-z0-9-]{0,39})$/;
const FONT_REF = /^font:([a-z0-9][a-z0-9-]{0,39})$/;

/** A checked colour: hex, transparent, or a colour of the theme's palette (theme.json presets). */
function cssColor(value) {
  if (!value || typeof value !== 'string') return null;
  if (value === 'transparent') return 'transparent';
  if (HEX.test(value)) return value;
  const theme = THEME.exec(value);
  return theme ? `var(--wp--preset--color--${theme[1]})` : null;
}

/** A built-in font stack, or a font family of the theme (theme.json presets). */
function cssFont(value) {
  if (!value || value === 'inherit') return null;
  if (Object.prototype.hasOwnProperty.call(FONT_STACKS, value)) return FONT_STACKS[value];
  const ref = FONT_REF.exec(value);
  return ref ? `var(--wp--preset--font-family--${ref[1]}, inherit)` : null;
}
const n = (value, min, max) => typeof value === 'number' && Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : null;
/** Ids become class names: keep the characters the server allows. */
const cssId = id => String(id).replace(/[^A-Za-z0-9_-]/g, '');
const round = value => Math.round(value * 1000) / 1000;

/** Container ranges that belong to exactly one screen size (for visibility). */
const ONLY = {
  desktop: `(min-width: ${BREAKPOINT_MAX.laptop + 1}px)`,
  laptop: `(min-width: ${BREAKPOINT_MAX.tablet + 1}px) and (max-width: ${BREAKPOINT_MAX.laptop}px)`,
  tablet: `(min-width: ${BREAKPOINT_MAX.mobile + 1}px) and (max-width: ${BREAKPOINT_MAX.tablet}px)`,
  mobile: `(max-width: ${BREAKPOINT_MAX.mobile}px)`
};
const emptyRules = () => ({
  desktop: [],
  laptop: [],
  tablet: [],
  mobile: []
});

/** One rule per screen size that has a value (smaller screens override larger ones). */
function perDevice(rules, selector, value, declare) {
  if (!value) return;
  for (const bp of ['desktop', 'laptop', 'tablet', 'mobile']) {
    if (value[bp] === undefined) continue;
    const body = declare(value[bp]);
    if (body) rules[bp].push(`${selector}{${body}}`);
  }
}
const transform = step => `translate(${round(n(step.x, -500, 500) ?? 0)}%,${round(n(step.y, -500, 500) ?? 0)}%) scale(${round(n(step.scale, 0.05, 10) ?? 1)}) rotate(${round(n(step.rotate, -1440, 1440) ?? 0)}deg)`;

/**
 * Keyframe steps become one @keyframes per layer, from the first step's start to the last
 * step's end. Each step holds the previous state until its own start, then moves to its values.
 */
function stepKeyframes(layer, name) {
  const steps = [...(layer.animation?.steps ?? [])].filter(step => n(step.at, 0, 60000) !== null).sort((a, b) => a.at - b.at).slice(0, 6);
  if (!steps.length) return null;
  const start = steps[0].at;
  const end = Math.max(...steps.map(step => step.at + (n(step.duration, 50, 20000) ?? 600)));
  const total = Math.max(1, end - start);
  const pct = time => `${round((time - start) / total * 100)}%`;
  let state = {
    x: 0,
    y: 0,
    scale: 1,
    rotate: 0,
    opacity: 1
  };
  const frames = [`0%{transform:${transform(state)};opacity:1}`];
  for (const step of steps) {
    const ease = EASING_CSS[step.easing ?? 'easeInOut'] ?? 'ease';
    frames.push(`${pct(step.at)}{transform:${transform(state)};opacity:${state.opacity};animation-timing-function:${ease}}`);
    state = {
      x: step.x ?? 0,
      y: step.y ?? 0,
      scale: step.scale ?? 1,
      rotate: step.rotate ?? 0,
      opacity: n(step.opacity, 0, 1) ?? 1
    };
    frames.push(`${pct(step.at + (n(step.duration, 50, 20000) ?? 600))}{transform:${transform(state)};opacity:${state.opacity}}`);
  }
  return {
    css: `@keyframes ${name}{${frames.join('')}}`,
    start,
    total
  };
}
function buildSliderCss(doc, scope, {
  editing = false
} = {}) {
  const s = doc.settings ?? {};
  const root = `.${scope}`;
  const rules = emptyRules();
  const out = [];

  // ---- Module ----
  const base = [];
  const max = n(s.maxWidth, 320, 2400);
  if (max) base.push(`--mdsc-max:${max}px`);
  const accent = cssColor(s.accentColor);
  if (accent) base.push(`--mdsc-accent:${accent}`);
  const bg = cssColor(s.backgroundColor);
  if (bg) base.push(`--mdsc-bg:${bg}`);
  const radius = n(s.borderRadius, 0, 80);
  if (radius) base.push(`--mdsc-radius:${radius}px`);
  const speed = n(s.transitionSpeed, 100, 4000);
  if (speed) base.push(`--mdsc-speed:${speed}ms`);
  const content = n(s.contentWidth, 320, 2400);
  if (content) base.push(`--mdsc-content-w:${content}px`);
  if (s.layout === 'fullScreen' && !editing) base.push(`--mdsc-h:calc(100svh - ${n(s.fullScreenOffset, 0, 400) ?? 0}px)`);
  out.push(`${root}{${base.join(';')}}`);
  // Per-screen-size values go on the module's children, not the module: it is the `mdsc` size
  // container, and a container query cannot style its own container. Custom properties inherit.
  const inner = `${root}>*`;
  if (s.layout !== 'fullScreen' || editing) perDevice(rules, inner, s.height, h => {
    const v = n(h, 40, 1600);
    return v ? `--mdsc-h:${v}px` : null;
  });
  perDevice(rules, inner, s.itemsPerView, v => {
    const items = n(v, 1, 6);
    return items ? `--mdsc-items:${Math.round(items)}` : null;
  });
  perDevice(rules, inner, s.contentPadding, v => {
    const pad = n(v, 0, 200);
    return pad !== null ? `--mdsc-pad:${pad}px` : null;
  });
  perDevice(rules, inner, s.gap, v => {
    const gap = n(v, 0, 120);
    return gap !== null ? `--mdsc-gap:${gap}px` : null;
  });

  // ---- Layers ----
  for (const slide of doc.slides ?? []) {
    for (const layer of slide.layers ?? []) {
      const id = cssId(layer.id);
      const sel = `${root} .mdsc-l-${id}`;
      perDevice(rules, sel, layer.position, p => {
        const x = n(p?.x, -50, 150);
        const y = n(p?.y, -50, 150);
        if (x === null || y === null) return null;
        // Every rule sets both sides, so a screen size anchored differently from the one it
        // overrides does not keep the other side's value.
        const h = p?.anchorX === 'right' ? `left:auto;right:${round(x)}%` : `left:${round(x)}%;right:auto`;
        const v = p?.anchorY === 'bottom' ? `top:auto;bottom:${round(y)}%` : `top:${round(y)}%;bottom:auto`;
        return `${h};${v}`;
      });
      perDevice(rules, sel, layer.size, size => {
        const parts = [];
        const w = n(size?.w, 1, 200);
        if (w) parts.push(`width:${round(w)}%`);
        const h = n(size?.h, 1, 200);
        if (h) parts.push(`height:${round(h)}%`);
        return parts.join(';') || null;
      });
      perDevice(rules, sel, layer.style?.fontSize, v => {
        const size = n(v, 6, 240);
        return size ? `font-size:${size}px` : null;
      });
      perDevice(rules, sel, layer.style?.textAlign, v => ['left', 'center', 'right'].includes(v) ? `text-align:${v}` : null);
      // Hidden on a screen size: gone on the site, faded in the editor.
      if (layer.visibility) {
        for (const bp of Object.keys(ONLY)) {
          if (layer.visibility[bp] === false) out.push(`@container mdsc ${ONLY[bp]}{${sel}{${editing ? 'opacity:.3;outline:1px dashed #94a3b8' : 'display:none!important'}}}`);
        }
      }
      const kf = stepKeyframes(layer, `mdsc-kf-${scope}-${id}`);
      if (kf) {
        out.push(kf.css);
        out.push(`${root} .mdsc-slide.is-playing .mdsc-l-${id}{animation:mdsc-kf-${scope}-${id} ${kf.total}ms linear ${kf.start}ms both}`);
      }
    }
  }
  out.push(...rules.desktop);
  for (const bp of ['laptop', 'tablet', 'mobile']) {
    if (rules[bp].length) out.push(`@container mdsc (max-width: ${BREAKPOINT_MAX[bp]}px){${rules[bp].join('')}}`);
  }
  return out.join('\n');
}
const SHADOWS = {
  sm: '0 2px 8px rgba(0,0,0,.18)',
  md: '0 10px 28px rgba(0,0,0,.25)',
  lg: '0 24px 60px rgba(0,0,0,.35)',
  glow: '0 0 28px color-mix(in srgb, var(--mdsc-accent) 70%, transparent)'
};

/** The fixed (not per-device) look of a layer, as CSS properties for element.style. */
function layerContentStyle(layer) {
  const st = layer.style ?? {};
  const style = {};
  const color = cssColor(st.color);
  if (color) style.color = color;
  const bg = cssColor(st.backgroundColor);
  if (bg) style.background = bg;
  const border = cssColor(st.borderColor);
  const bw = n(st.borderWidth, 0, 20);
  if (bw) {
    style['border-width'] = `${bw}px`;
    style['border-style'] = 'solid';
    style['border-color'] = border ?? 'currentColor';
  }
  const radius = n(st.borderRadius, 0, 999);
  if (radius !== null) style['border-radius'] = `${radius}px`;
  const px = n(st.paddingX, 0, 200);
  const py = n(st.paddingY, 0, 200);
  if (px !== null || py !== null) style.padding = `${py ?? 0}px ${px ?? 0}px`;
  const lh = n(st.lineHeight, 0.7, 3);
  if (lh) style['line-height'] = String(lh);
  const ls = n(st.letterSpacing, -5, 40);
  if (ls !== null) style['letter-spacing'] = `${ls}px`;
  if (st.fontWeight && ['300', '400', '500', '600', '700', '800', '900'].includes(st.fontWeight)) style['font-weight'] = st.fontWeight;
  const font = cssFont(st.fontFamily);
  if (font) style['font-family'] = font;
  if (st.italic) style['font-style'] = 'italic';
  if (st.textTransform && ['none', 'uppercase', 'lowercase', 'capitalize'].includes(st.textTransform)) style['text-transform'] = st.textTransform;
  const opacity = n(st.opacity, 0, 1);
  if (opacity !== null) style.opacity = String(opacity);
  const rotate = n(st.rotate, -360, 360);
  if (rotate) style.transform = `rotate(${rotate}deg)`;
  const blur = n(st.blur, 0, 30);
  if (blur) style.filter = `blur(${blur}px)`;
  const shadow = st.shadow ? SHADOWS[st.shadow] : undefined;
  if (shadow) style['box-shadow'] = shadow;
  if (st.textShadow) style['text-shadow'] = '0 2px 14px rgba(0,0,0,.45)';
  return style;
}

/** A gradient or colour background, or undefined. */
function backgroundCss(bg) {
  if (!bg || bg.kind === 'none') return undefined;
  if (bg.kind === 'gradient' && bg.gradient) {
    const from = cssColor(bg.gradient.from);
    const to = cssColor(bg.gradient.to);
    if (from && to) return `linear-gradient(${n(bg.gradient.angle ?? 135, 0, 360) ?? 135}deg, ${from}, ${to})`;
  }
  return cssColor(bg.color) ?? undefined;
}
;// ./src/shared/icons.ts
// Icon outlines a slider may use, as [tag, attributes] lists drawn into a 24 × 24 SVG.
// Generated from Lucide (https://lucide.dev), ISC License, Copyright (c) Lucide Contributors.
// Regenerate with `npm run icons` (tools/build-icons.mjs) rather than editing by hand.

const ICONS = {
  'check': [["path", {
    "d": "M20 6 9 17l-5-5"
  }]],
  'star': [["path", {
    "d": "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z"
  }]],
  'heart': [["path", {
    "d": "M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"
  }]],
  'truck': [["path", {
    "d": "M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"
  }], ["path", {
    "d": "M15 18H9"
  }], ["path", {
    "d": "M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"
  }], ["circle", {
    "cx": "17",
    "cy": "18",
    "r": "2"
  }], ["circle", {
    "cx": "7",
    "cy": "18",
    "r": "2"
  }]],
  'shield': [["path", {
    "d": "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"
  }]],
  'gift': [["path", {
    "d": "M12 7v14"
  }], ["path", {
    "d": "M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8"
  }], ["path", {
    "d": "M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5"
  }], ["rect", {
    "x": "3",
    "y": "7",
    "width": "18",
    "height": "4",
    "rx": "1"
  }]],
  'clock': [["circle", {
    "cx": "12",
    "cy": "12",
    "r": "10"
  }], ["path", {
    "d": "M12 6v6l4 2"
  }]],
  'phone': [["path", {
    "d": "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"
  }]],
  'mail': [["path", {
    "d": "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"
  }], ["rect", {
    "x": "2",
    "y": "4",
    "width": "20",
    "height": "16",
    "rx": "2"
  }]],
  'map-pin': [["path", {
    "d": "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"
  }], ["circle", {
    "cx": "12",
    "cy": "10",
    "r": "3"
  }]],
  'shopping-bag': [["path", {
    "d": "M16 10a4 4 0 0 1-8 0"
  }], ["path", {
    "d": "M3.103 6.034h17.794"
  }], ["path", {
    "d": "M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z"
  }]],
  'tag': [["path", {
    "d": "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"
  }], ["circle", {
    "cx": "7.5",
    "cy": "7.5",
    "r": ".5",
    "fill": "currentColor"
  }]],
  'award': [["path", {
    "d": "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"
  }], ["circle", {
    "cx": "12",
    "cy": "8",
    "r": "6"
  }]],
  'zap': [["path", {
    "d": "M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z"
  }]],
  'leaf': [["path", {
    "d": "M11 20a10 10 0 0 0 10-10 25.9 25.9 0 0 0-1.04-7.281 1 1 0 0 0-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0 0 11 20"
  }], ["path", {
    "d": "M2 21a5 5 0 0 1 2.911-4.544C7.613 15.212 8.351 15.24 11 13"
  }]],
  'sparkles': [["path", {
    "d": "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"
  }], ["path", {
    "d": "M20 2v4"
  }], ["path", {
    "d": "M22 4h-4"
  }], ["circle", {
    "cx": "4",
    "cy": "20",
    "r": "2"
  }]],
  'users': [["path", {
    "d": "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"
  }], ["path", {
    "d": "M16 3.128a4 4 0 0 1 0 7.744"
  }], ["path", {
    "d": "M22 21v-2a4 4 0 0 0-3-3.87"
  }], ["circle", {
    "cx": "9",
    "cy": "7",
    "r": "4"
  }]],
  'store': [["path", {
    "d": "M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5"
  }], ["path", {
    "d": "M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244"
  }], ["path", {
    "d": "M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05"
  }]],
  'credit-card': [["rect", {
    "width": "20",
    "height": "14",
    "x": "2",
    "y": "5",
    "rx": "2"
  }], ["line", {
    "x1": "2",
    "x2": "22",
    "y1": "10",
    "y2": "10"
  }], ["path", {
    "d": "M6 14h2"
  }]],
  'refresh-ccw': [["path", {
    "d": "M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"
  }], ["path", {
    "d": "M3 3v5h5"
  }], ["path", {
    "d": "M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"
  }], ["path", {
    "d": "M16 16h5v5"
  }]],
  'thumbs-up': [["path", {
    "d": "M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88"
  }], ["path", {
    "d": "M7 10v12"
  }]],
  'smile': [["path", {
    "d": "M15 10V9"
  }], ["path", {
    "d": "M16.472 15a6 6 0 0 1-8.943 0"
  }], ["path", {
    "d": "M9 10V9"
  }], ["circle", {
    "cx": "12",
    "cy": "12",
    "r": "10"
  }]],
  'package': [["path", {
    "d": "M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"
  }], ["path", {
    "d": "M12 22V12"
  }], ["polyline", {
    "points": "3.29 7 12 12 20.71 7"
  }], ["path", {
    "d": "m7.5 4.27 9 5.15"
  }]],
  'globe': [["circle", {
    "cx": "12",
    "cy": "12",
    "r": "10"
  }], ["path", {
    "d": "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"
  }], ["path", {
    "d": "M2 12h20"
  }]],
  'lock': [["rect", {
    "width": "18",
    "height": "11",
    "x": "3",
    "y": "11",
    "rx": "2",
    "ry": "2"
  }], ["path", {
    "d": "M7 11V7a5 5 0 0 1 10 0v4"
  }]],
  'arrow-right': [["path", {
    "d": "M5 12h14"
  }], ["path", {
    "d": "m12 5 7 7-7 7"
  }]],
  'info': [["circle", {
    "cx": "12",
    "cy": "12",
    "r": "10"
  }], ["path", {
    "d": "M12 16v-4"
  }], ["path", {
    "d": "M12 8h.01"
  }]],
  'sun': [["circle", {
    "cx": "12",
    "cy": "12",
    "r": "4"
  }], ["path", {
    "d": "M12 2v2"
  }], ["path", {
    "d": "M12 20v2"
  }], ["path", {
    "d": "m4.93 4.93 1.41 1.41"
  }], ["path", {
    "d": "m17.66 17.66 1.41 1.41"
  }], ["path", {
    "d": "M2 12h2"
  }], ["path", {
    "d": "M20 12h2"
  }], ["path", {
    "d": "m6.34 17.66-1.41 1.41"
  }], ["path", {
    "d": "m19.07 4.93-1.41 1.41"
  }]],
  'moon': [["path", {
    "d": "M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"
  }]],
  'camera': [["path", {
    "d": "M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"
  }], ["circle", {
    "cx": "12",
    "cy": "13",
    "r": "3"
  }]],
  'music': [["path", {
    "d": "M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19"
  }], ["circle", {
    "cx": "18",
    "cy": "16",
    "r": "3"
  }], ["circle", {
    "cx": "6",
    "cy": "19",
    "r": "3"
  }]],
  'coffee': [["path", {
    "d": "M10 2v2"
  }], ["path", {
    "d": "M14 2v2"
  }], ["path", {
    "d": "M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"
  }], ["path", {
    "d": "M6 2v2"
  }]],
  'flame': [["path", {
    "d": "M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"
  }]],
  'crown': [["path", {
    "d": "M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z"
  }], ["path", {
    "d": "M5 21h14"
  }]],
  'compass': [["circle", {
    "cx": "12",
    "cy": "12",
    "r": "10"
  }], ["path", {
    "d": "m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"
  }]],
  'footprints': [["path", {
    "d": "M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0"
  }], ["path", {
    "d": "M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0"
  }], ["path", {
    "d": "M16 17h4"
  }], ["path", {
    "d": "M4 13h4"
  }]],
  'house': [["path", {
    "d": "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"
  }], ["path", {
    "d": "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"
  }]],
  'rocket': [["path", {
    "d": "M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"
  }], ["path", {
    "d": "M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09"
  }], ["path", {
    "d": "M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z"
  }], ["path", {
    "d": "M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05"
  }]],
  'calendar': [["path", {
    "d": "M8 2v3"
  }], ["path", {
    "d": "M16 2v3"
  }], ["rect", {
    "x": "3",
    "y": "3",
    "width": "18",
    "height": "18",
    "rx": "2"
  }], ["path", {
    "d": "M3 9h18"
  }]],
  'bell': [["path", {
    "d": "M10.268 21a2 2 0 0 0 3.464 0"
  }], ["path", {
    "d": "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"
  }]],
  'bookmark': [["path", {
    "d": "M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z"
  }]],
  'search': [["path", {
    "d": "m21 21-4.34-4.34"
  }], ["circle", {
    "cx": "11",
    "cy": "11",
    "r": "8"
  }]],
  'shopping-cart': [["path", {
    "d": "m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18"
  }], ["path", {
    "d": "M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25"
  }], ["circle", {
    "cx": "18",
    "cy": "20",
    "r": "2"
  }], ["circle", {
    "cx": "8",
    "cy": "20",
    "r": "2"
  }]],
  'percent': [["line", {
    "x1": "19",
    "x2": "5",
    "y1": "5",
    "y2": "19"
  }], ["circle", {
    "cx": "6.5",
    "cy": "6.5",
    "r": "2.5"
  }], ["circle", {
    "cx": "17.5",
    "cy": "17.5",
    "r": "2.5"
  }]],
  'badge-check': [["path", {
    "d": "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76"
  }], ["path", {
    "d": "m16 9-5.5 5.5L8 12"
  }]],
  'circle-check': [["circle", {
    "cx": "12",
    "cy": "12",
    "r": "10"
  }], ["path", {
    "d": "m16 9-5.5 5.5L8 12"
  }]],
  'headphones': [["path", {
    "d": "M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"
  }]],
  'briefcase': [["path", {
    "d": "M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"
  }], ["rect", {
    "width": "20",
    "height": "14",
    "x": "2",
    "y": "6",
    "rx": "2"
  }]],
  'graduation-cap': [["path", {
    "d": "M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"
  }], ["path", {
    "d": "M22 10v6"
  }], ["path", {
    "d": "M6 12.5V16a6 3 0 0 0 12 0v-3.5"
  }]],
  'car': [["path", {
    "d": "M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"
  }], ["circle", {
    "cx": "7",
    "cy": "17",
    "r": "2"
  }], ["path", {
    "d": "M9 17h6"
  }], ["circle", {
    "cx": "17",
    "cy": "17",
    "r": "2"
  }]],
  'plane': [["path", {
    "d": "M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2"
  }]],
  'wifi': [["path", {
    "d": "M12 20h.01"
  }], ["path", {
    "d": "M2 8.82a15 15 0 0 1 20 0"
  }], ["path", {
    "d": "M5 12.859a10 10 0 0 1 14 0"
  }], ["path", {
    "d": "M8.5 16.429a5 5 0 0 1 7 0"
  }]],
  'shirt': [["path", {
    "d": "M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23"
  }]],
  'gem': [["path", {
    "d": "M10.5 3 8 9l4 13 4-13-2.5-6"
  }], ["path", {
    "d": "M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z"
  }], ["path", {
    "d": "M2 9h20"
  }]],
  'diamond': [["path", {
    "d": "M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0Z"
  }]],
  'quote': [["path", {
    "d": "M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"
  }], ["path", {
    "d": "M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"
  }]],
  'play': [["path", {
    "d": "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"
  }]],
  'chevron-right': [["path", {
    "d": "m9 18 6-6-6-6"
  }]],
  'arrow-down': [["path", {
    "d": "M12 5v14"
  }], ["path", {
    "d": "m19 12-7 7-7-7"
  }]],
  'mouse-pointer-click': [["path", {
    "d": "M14 4.1 12 6"
  }], ["path", {
    "d": "m5.1 8-2.9-.8"
  }], ["path", {
    "d": "m6 12-1.9 2"
  }], ["path", {
    "d": "M7.2 2.2 8 5.1"
  }], ["path", {
    "d": "M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z"
  }]]
};
const ICON_NAMES = Object.keys(ICONS);
;// ./src/shared/render.ts
// Draws a slider document into the page and plays it: the site module (autoplay, transitions,
// swipe, arrows, bullets, thumbnails, progress bar, scroll pinning and parallax) and, with
// `editing`, the still canvas of the admin's visual editor.
//
// Plain DOM, no framework: the same file runs on the site (assets/player), in the block editor and
// in the admin builder. Text is only ever set with textContent, links and media are checked again
// (safeHref / safeMedia) and the stylesheet comes from numbers only (css.ts), so nothing a
// document holds can inject markup or CSS.



/** English defaults; the site passes translated ones (PHP, data-mdsc-labels). %1$d / %2$d are numbers. */
const DEFAULT_LABELS = {
  region: 'Slider',
  slide: '%1$d of %2$d',
  previous: 'Previous slide',
  next: 'Next slide',
  goTo: 'Go to slide %1$d',
  show: 'Show slide %1$d',
  pause: 'Pause the slideshow',
  play: 'Play the slideshow',
  image: 'Image',
  empty: 'This slider has no slides.'
};
// ---------------------------------------------------------------------------------------------
// Checks and small helpers
// ---------------------------------------------------------------------------------------------

/** A link a document may hold: /path, #anchor, http(s)://, mailto: or tel:. Anything else is dropped. */
function safeHref(value) {
  if (!value || typeof value !== 'string' || value.length > 2048 || /[\s<>"'`\\]/.test(value)) return null;
  if (value.startsWith('#')) return /^#[A-Za-z][A-Za-z0-9_-]*$/.test(value) ? value : null;
  if (value.startsWith('/')) return value.startsWith('//') ? null : value;
  if (/^mailto:[^@\s]+@[^@\s]+$/i.test(value) || /^tel:\+?[0-9().-]{3,30}$/i.test(value)) return value;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : null;
  } catch {
    return null;
  }
}
/** An image or video address: a site path or an http(s) URL. */
const safeMedia = value => {
  const href = safeHref(value);
  return href && (href.startsWith('/') || /^https?:\/\//.test(href)) ? href : null;
};
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const has = (list, value) => list.includes(value);
const format = (template, ...values) => template.replace(/%(\d)\$d/g, (_, i) => String(values[Number(i) - 1] ?? '')).replace(/%d/, String(values[0] ?? ''));
/** Creates an element; attribute values are set as text (never parsed), `style` takes a map. */
function h(tag, attrs = null, children = [], style) {
  const el = document.createElement(tag);
  if (attrs) for (const [key, value] of Object.entries(attrs)) if (value !== null && value !== undefined && value !== false) el.setAttribute(key, value === true ? '' : String(value));
  if (style) for (const [prop, value] of Object.entries(style)) el.style.setProperty(prop, value);
  for (const child of children) if (child !== null && child !== undefined && child !== false) el.append(child);
  return el;
}

/** Whether two objects hold the same values (by identity), leaving out `keys`. */
const sameExcept = (a, b, keys) => a === b || Object.keys({
  ...a,
  ...b
}).every(key => keys.includes(key) || a[key] === b[key]);

/**
 * Makes `from` look like `to`, touching only what differs, so images stay decoded and running
 * animations go on. A node whose children changed in number or kind is replaced.
 */
function morph(from, to) {
  if (from instanceof Element && to instanceof Element && from.tagName === to.tagName && from.childNodes.length === to.childNodes.length) {
    for (const {
      name
    } of Array.from(from.attributes)) if (!to.hasAttribute(name)) from.removeAttribute(name);
    for (const {
      name,
      value
    } of Array.from(to.attributes)) if (from.getAttribute(name) !== value) from.setAttribute(name, value);
    const next = Array.from(to.childNodes);
    Array.from(from.childNodes).forEach((child, i) => morph(child, next[i]));
  } else if (from instanceof Text && to instanceof Text) {
    if (from.data !== to.data) from.data = to.data;
  } else from.replaceWith(to);
}
const SVG = 'http://www.w3.org/2000/svg';
/** A 24 × 24 outline icon from the built-in set (icons.ts); unknown names draw nothing. */
function iconSvg(name, size = 24, label) {
  const nodes = name ? ICONS[name] : undefined;
  if (!nodes) return null;
  const svg = document.createElementNS(SVG, 'svg');
  const attrs = {
    width: String(size),
    height: String(size),
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    'stroke-width': '1.75',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    focusable: 'false'
  };
  for (const [key, value] of Object.entries(attrs)) svg.setAttribute(key, value);
  if (label) {
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', label);
  } else svg.setAttribute('aria-hidden', 'true');
  for (const [tag, props] of nodes) {
    if (!/^(path|circle|rect|line|polyline|polygon|ellipse)$/.test(tag)) continue;
    const child = document.createElementNS(SVG, tag);
    for (const [key, value] of Object.entries(props)) if (/^[a-z-]+$/i.test(key)) child.setAttribute(key, String(value));
    svg.append(child);
  }
  return svg;
}
const chevron = dir => {
  const svg = document.createElementNS(SVG, 'svg');
  for (const [k, v] of Object.entries({
    width: '22',
    height: '22',
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    'aria-hidden': 'true',
    focusable: 'false'
  })) svg.setAttribute(k, v);
  const p = document.createElementNS(SVG, 'path');
  p.setAttribute('d', dir === 'left' ? 'm15 18-6-6 6-6' : 'm9 18 6-6-6-6');
  svg.append(p);
  return svg;
};
const pauseIcon = paused => {
  const svg = document.createElementNS(SVG, 'svg');
  for (const [k, v] of Object.entries({
    width: '14',
    height: '14',
    viewBox: '0 0 24 24',
    fill: 'currentColor',
    'aria-hidden': 'true',
    focusable: 'false'
  })) svg.setAttribute(k, v);
  const p = document.createElementNS(SVG, 'path');
  p.setAttribute('d', paused ? 'M7 4.5v15l12-7.5z' : 'M6 4h4v16H6zM14 4h4v16h-4z');
  svg.append(p);
  return svg;
};

// ---------------------------------------------------------------------------------------------
// Text with highlighted *words*
// ---------------------------------------------------------------------------------------------

function highlightText(text, layer, delay) {
  const style = layer.highlight?.style && layer.highlight.style !== 'none' ? layer.highlight.style : 'color';
  const color = cssColor(layer.highlight?.color) ?? 'var(--mdsc-accent)';
  const textColor = style === 'box' ? cssColor(layer.highlight?.textColor) : null;
  return text.split('\n').map((line, i) => {
    const row = h('span');
    if (i > 0) row.append(h('br'));
    for (const part of line.split(/(\*[^*\n]+\*)/).filter(Boolean)) {
      if (part.length > 2 && part.startsWith('*') && part.endsWith('*')) {
        const mark = h('mark', {
          class: `mdsc-hl mdsc-hl-${style}`
        }, [part.slice(1, -1)], {
          '--mdsc-hl': color,
          '--mdsc-hl-delay': `${delay}ms`,
          ...(textColor ? {
            '--mdsc-hl-text': textColor
          } : {})
        });
        row.append(mark);
      } else row.append(h('span', null, [part]));
    }
    return row;
  });
}

// ---------------------------------------------------------------------------------------------
// The module
// ---------------------------------------------------------------------------------------------

let counter = 0;
class MDSceneSlider {
  /** The outermost element (the module, or its scroll-pinning wrapper). */

  abort = new AbortController();
  scope = `mdsc-i${(counter += 1).toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  styleEl = null;
  slideEls = [];
  bulletsEl = null;
  bulletCount = -1;
  thumbs = [];
  arrows = {};
  progress = null;
  progressKey = '';
  pauseBtn = null;
  track = null;
  observers = [];

  // State
  width = 1440;
  own = 0;
  transition = null;
  userPaused = false;
  hovered = false;
  autoTimer = 0;
  autoKey = -1;
  autoStarted = 0;
  remaining = 0;
  lastIndex = -1;
  transitionTimer = 0;
  transitionFrames = [];
  constructor(host, doc, opts = {}) {
    this.doc = doc;
    this.opts = opts;
    this.labels = {
      ...DEFAULT_LABELS,
      ...opts.labels
    };
    const editing = Boolean(opts.editing);
    const s = doc.settings ?? {};
    this.kind = s.kind === 'carousel' || s.kind === 'hero' ? s.kind : 'slider';
    const visible = editing ? doc.slides : doc.slides.filter(slide => !slide.hidden);
    this.slides = !editing && this.kind === 'hero' ? visible.slice(0, 1) : visible;
    this.reduced = typeof window !== 'undefined' && Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
    this.scrollEffect = editing || this.reduced ? 'none' : s.scrollEffect ?? 'none';
    this.pinned = this.scrollEffect === 'pin' && this.kind === 'slider' && this.slides.length > 1;
    this.autoplay = !editing && this.kind !== 'hero' && s.autoplay !== false && this.slides.length > 1 && !this.reduced && !this.pinned;
    this.inView = editing;
    this.seen = editing;
    this.root = this.build();
    this.el = this.pinned ? this.pinWrap(this.root) : this.root;
    host.append(this.el);
    this.width = this.root.offsetWidth || 1440;
    this.listen();
    this.update();
  }
  destroy() {
    this.abort.abort();
    this.observers.forEach(observer => observer.disconnect());
    window.clearTimeout(this.autoTimer);
    window.clearTimeout(this.transitionTimer);
    this.transitionFrames.forEach(frame => cancelAnimationFrame(frame));
    this.el.remove();
  }

  /**
   * Editing: shows a changed document without a rebuild, when only the selected slide's background
   * and layers, or the module's colours, differ (dragging a layer or a colour sends many such
   * changes a second). Returns false, with nothing touched, when the slider has to be built again.
   */
  patch(doc, layerAttrs) {
    const i = doc.slides.findIndex(slide => slide.id === this.opts.selectedSlideId);
    const before = this.slides[i];
    const after = doc.slides[i];
    const stage = this.slideEls[i]?.querySelector('.mdsc-stage');
    const area = stage?.querySelector('.mdsc-layers');
    if (!this.editing || !before || !stage || !area || !this.styleEl || doc.slides.length !== this.slides.length) return false;
    if (doc.slides.some((slide, j) => j !== i && slide !== this.slides[j])) return false;
    if (!sameExcept(this.doc.settings, doc.settings, ['accentColor', 'backgroundColor']) || !sameExcept(before, after, ['background', 'layers'])) return false;
    if (this.thumbs.length && before.background !== after.background) return false;
    // Same layers, in the same order and groups: nodes pair up one to one.
    if (before.layers.length !== after.layers.length || before.layers.some((layer, j) => layer.id !== after.layers[j].id || layer.type !== after.layers[j].type || layer.group !== after.layers[j].group)) return false;
    this.doc = doc;
    this.slides = doc.slides;
    this.opts = {
      ...this.opts,
      layerAttrs
    };
    const css = buildSliderCss(doc, this.scope, {
      editing: true
    });
    if (this.styleEl.textContent !== css) this.styleEl.textContent = css;
    const next = this.slide(after, i);
    const bg = stage.querySelector(':scope > .mdsc-bg');
    const nextBg = next.querySelector('.mdsc-stage > .mdsc-bg');
    if (bg && nextBg) morph(bg, nextBg);else {
      bg?.remove();
      if (nextBg) stage.prepend(nextBg);
    }
    // Layer by layer: the editor keeps its overlay in the area, after the layers.
    Array.from(next.querySelector('.mdsc-layers').children).forEach((layer, j) => morph(area.children[j], layer));
    this.update();
    return true;
  }

  // ---- Derived values ----
  get editing() {
    return Boolean(this.opts.editing);
  }
  get count() {
    return this.slides.length;
  }
  get items() {
    return this.kind === 'carousel' ? clamp(Math.round(byDevice(this.doc.settings.itemsPerView, deviceForWidth(this.width)) ?? 3), 1, 6) : 1;
  }
  get maxIndex() {
    return Math.max(0, this.kind === 'carousel' ? this.count - this.items : this.count - 1);
  }
  get loop() {
    return this.doc.settings.loop !== false;
  }
  get speed() {
    return clamp(this.doc.settings.transitionSpeed ?? 800, 100, 4000);
  }
  get animated() {
    return this.kind === 'slider' && !this.editing && !this.reduced && (this.doc.settings.transition ?? 'slide') !== 'none';
  }
  get index() {
    const selected = this.opts.selectedSlideId ? this.slides.findIndex(slide => slide.id === this.opts.selectedSlideId) : -1;
    return clamp(selected >= 0 ? selected : this.own, 0, this.maxIndex);
  }
  get running() {
    return this.autoplay && !this.userPaused && !(this.hovered && this.doc.settings.pauseOnHover !== false) && this.inView && (this.loop || this.index < this.maxIndex);
  }
  isPlaying(i) {
    if (this.editing) return Boolean(this.opts.playing) && i === this.index;
    return this.seen && (this.kind === 'carousel' ? i >= this.index && i < this.index + this.items : i === this.index && this.transition?.phase !== 'start');
  }

  // ---- Navigation ----
  goTo(target, dir) {
    if (this.editing) return;
    const index = this.index;
    let next = target;
    if (next > this.maxIndex) next = this.loop ? 0 : this.maxIndex;
    if (next < 0) next = this.loop ? this.maxIndex : 0;
    if (next === index || !this.count) return;
    window.clearTimeout(this.transitionTimer);
    this.transitionFrames.forEach(frame => cancelAnimationFrame(frame));
    this.transitionFrames = [];
    this.own = next;
    if (this.animated) {
      // Two phases: the incoming slide is placed on its side, then both slides move.
      this.transition = {
        from: index,
        dir: dir ?? (next > index ? 1 : -1),
        phase: 'start'
      };
      const first = requestAnimationFrame(() => {
        const second = requestAnimationFrame(() => {
          if (this.transition) this.transition = {
            ...this.transition,
            phase: 'run'
          };
          this.update();
          this.transitionTimer = window.setTimeout(() => {
            this.transition = null;
            this.update();
          }, this.speed + 40);
        });
        this.transitionFrames.push(second);
      });
      this.transitionFrames.push(first);
    }
    this.update();
  }
  next() {
    this.goTo(this.index + 1, 1);
  }
  prev() {
    this.goTo(this.index - 1, -1);
  }

  // ---- Building ----
  build() {
    const s = this.doc.settings ?? {};
    const editing = this.editing;
    const kind = this.kind;
    const layout = s.layout ?? 'fullWidth';
    const bullets = kind === 'hero' ? 'none' : s.bullets ?? 'dots';
    const keyboardOn = !editing && s.keyboard !== false && this.count > 1;
    const showNav = this.count > 1 && kind !== 'hero';
    const arrowsOn = showNav && s.arrows !== false;
    const root = h('div', {
      class: `mdsc ${this.scope} mdsc-${layout} mdsc-kind-${kind} mdsc-t-${s.transition ?? 'slide'} mdsc-arrows-${s.arrowStyle ?? 'round'} mdsc-shadow-${s.shadow ?? 'none'}${this.scrollEffect === 'parallax' ? ' mdsc-parallax' : ''}${editing ? ' mdsc-editing' : ''}${bullets !== 'none' ? ' mdsc-has-bullets' : ''}${arrowsOn ? ' mdsc-has-arrows' : ''}`,
      role: 'region',
      'aria-roledescription': 'carousel',
      'aria-label': this.opts.label || this.labels.region,
      tabindex: keyboardOn ? 0 : null
    });
    if (!this.count) {
      root.append(h('div', {
        class: 'mdsc-empty'
      }, [this.labels.empty]));
      return root;
    }
    const style = document.createElement('style');
    style.textContent = buildSliderCss(this.doc, this.scope, {
      editing
    });
    root.append(style);
    this.styleEl = style;
    const frame = h('div', {
      class: 'mdsc-frame'
    });
    const globalBg = () => s.background ? this.background({
      ...s.background,
      kenBurns: 'none'
    }, true, 0, 'mdsc-bg mdsc-global-bg') : null;
    if (kind === 'carousel') {
      const viewport = h('div', {
        class: 'mdsc-viewport-carousel'
      });
      this.track = h('div', {
        class: 'mdsc-track'
      });
      this.slides.forEach((slide, i) => {
        const item = h('div', {
          class: 'mdsc-item'
        }, [globalBg()]);
        const el = this.slide(slide, i);
        this.slideEls.push(el);
        item.append(el);
        this.track.append(item);
      });
      viewport.append(this.track);
      this.swipe(viewport);
      frame.append(viewport);
    } else {
      const viewport = h('div', {
        class: 'mdsc-viewport'
      }, [globalBg()]);
      this.slides.forEach((slide, i) => {
        const el = this.slide(slide, i);
        this.slideEls.push(el);
        viewport.append(el);
      });
      this.swipe(viewport);
      frame.append(viewport);
    }
    if (arrowsOn) {
      this.arrows.prev = h('button', {
        type: 'button',
        class: 'mdsc-arrow is-prev',
        'aria-label': this.labels.previous
      }, [chevron('left')]);
      this.arrows.next = h('button', {
        type: 'button',
        class: 'mdsc-arrow is-next',
        'aria-label': this.labels.next
      }, [chevron('right')]);
      this.arrows.prev.addEventListener('click', () => this.prev(), {
        signal: this.abort.signal
      });
      this.arrows.next.addEventListener('click', () => this.next(), {
        signal: this.abort.signal
      });
      frame.append(this.arrows.prev, this.arrows.next);
    }
    if (showNav && bullets !== 'none') {
      this.bulletsEl = h('div', {
        class: `mdsc-bullets mdsc-bullets-${bullets}`
      });
      if (kind !== 'carousel') frame.append(this.bulletsEl);
    }
    if (showNav && s.progressBar && this.autoplay) {
      this.progress = h('div', {
        class: 'mdsc-progress',
        'aria-hidden': 'true'
      });
      frame.append(this.progress);
    }
    if (this.autoplay) {
      this.pauseBtn = h('button', {
        type: 'button',
        class: 'mdsc-pause'
      });
      this.pauseBtn.addEventListener('click', () => {
        this.userPaused = !this.userPaused;
        this.update();
      }, {
        signal: this.abort.signal
      });
      frame.append(this.pauseBtn);
    }
    root.append(frame);
    if (this.bulletsEl && kind === 'carousel') root.append(this.bulletsEl);
    if (showNav && s.thumbnails && kind !== 'carousel') {
      const thumbs = h('div', {
        class: 'mdsc-thumbs'
      });
      this.slides.forEach((slide, i) => {
        const button = h('button', {
          type: 'button',
          class: 'mdsc-thumb',
          'aria-label': `${format(this.labels.show, i + 1)}${slide.label ? `: ${slide.label}` : ''}`
        }, [], this.thumbStyle(slide));
        button.addEventListener('click', () => this.goTo(i), {
          signal: this.abort.signal
        });
        this.thumbs.push(button);
        thumbs.append(button);
      });
      root.append(thumbs);
    }
    return root;
  }
  pinWrap(module) {
    const sticky = h('div', {
      class: 'mdsc-pin-sticky'
    }, [module], {
      '--mdsc-pin-top': `${clamp(this.doc.settings.fullScreenOffset ?? 0, 0, 400)}px`
    });
    return h('div', {
      class: 'mdsc-pin'
    }, [sticky], {
      height: `calc(${this.count} * 100svh)`
    });
  }
  thumbStyle(slide) {
    const own = slide.background ?? {};
    const bg = own.kind === 'none' && this.doc.settings.background ? this.doc.settings.background : own;
    const image = bg.kind === 'image' ? safeMedia(bg.image) : null;
    return image ? {
      'background-image': `url("${image}")`
    } : {
      background: backgroundCss(bg) ?? '#222'
    };
  }
  background(bg, eager, kenBurnsMs, className = 'mdsc-bg') {
    if (bg.kind === 'none') return null;
    const fit = bg.fit === 'contain' ? 'contain' : 'cover';
    const position = has(['center', 'top', 'bottom', 'left', 'right'], bg.position) ? bg.position : 'center';
    const blur = clamp(bg.blur ?? 0, 0, 20);
    const mediaStyle = {
      'object-fit': fit,
      'object-position': position,
      ...(blur ? {
        filter: `blur(${blur}px)`,
        transform: 'scale(1.06)'
      } : {})
    };
    const image = bg.kind === 'image' ? safeMedia(bg.image) : null;
    const video = bg.kind === 'video' ? safeMedia(bg.video) : null;
    const kenBurns = bg.kenBurns && bg.kenBurns !== 'none' && has(['zoomIn', 'zoomOut', 'panLeft', 'panRight'], bg.kenBurns) ? ` mdsc-kb-${bg.kenBurns}` : '';
    const overlay = cssColor(bg.overlayColor);
    const css = backgroundCss(bg);
    const el = h('div', {
      class: className,
      'aria-hidden': !image || !bg.imageAlt ? 'true' : null
    }, [], css ? {
      background: css
    } : undefined);
    if (image || video) {
      const media = h('div', {
        class: `mdsc-bg-media${kenBurns}`
      }, [], {
        '--mdsc-kb': `${kenBurnsMs}ms`
      });
      if (image) {
        const img = h('img', {
          src: image,
          alt: bg.imageAlt ?? '',
          loading: eager ? 'eager' : 'lazy',
          decoding: this.editing ? 'sync' : 'async',
          draggable: 'false',
          fetchpriority: eager && !this.editing ? 'high' : null
        }, [], mediaStyle);
        media.append(img);
      }
      if (video) {
        const el2 = h('video', {
          src: video,
          muted: true,
          loop: true,
          playsinline: true,
          preload: 'metadata',
          autoplay: this.editing ? null : true
        }, [], mediaStyle);
        el2.muted = true;
        media.append(el2);
      }
      el.append(media);
    }
    if (overlay && (bg.overlayOpacity ?? 0) > 0) el.append(h('div', {
      class: 'mdsc-bg-overlay'
    }, [], {
      background: overlay,
      opacity: String(clamp(bg.overlayOpacity ?? 0, 0, 1))
    }));
    return el;
  }
  slide(slide, i) {
    const selected = this.editing && slide.id === this.opts.selectedSlideId;
    const el = h('div', {
      class: 'mdsc-slide',
      'data-mdsc-slide': slide.id,
      role: 'group',
      'aria-roledescription': 'slide',
      'aria-label': `${format(this.labels.slide, i + 1, this.count)}${slide.label ? `: ${slide.label}` : ''}`
    });
    const stage = h('div', {
      class: 'mdsc-stage',
      'data-mdsc-stage': slide.id
    });
    const bg = this.background(slide.background ?? {}, i === 0, slideDuration(this.doc, slide) + this.speed);
    if (bg) stage.append(bg);
    const link = !this.editing && slide.link ? safeHref(slide.link) : null;
    if (link) stage.append(h('a', {
      class: 'mdsc-slide-link',
      href: link,
      'aria-label': slide.label || format(this.labels.slide, i + 1, this.count),
      ...(slide.newTab && {
        target: '_blank',
        rel: 'noopener noreferrer'
      })
    }));
    // The layer area (the whole stage, or the centred content box): positions are % of it.
    const area = h('div', {
      class: 'mdsc-layers',
      'data-mdsc-area': slide.id
    });
    for (const layer of topLayers(slide)) {
      const children = layer.type === 'group' ? groupChildren(slide, layer.id).map(child => this.layer(child, selected)) : [];
      area.append(this.layer(layer, selected, children));
    }
    stage.append(area);
    el.append(stage);
    return el;
  }

  /** A layer's click: a link, or a slide change. Inert while editing. */
  clickable(action, className, style, children, label) {
    if (!action || action.kind === 'none') return h('span', {
      class: className
    }, children, style);
    if (action.kind === 'link') {
      const href = safeHref(action.href);
      if (!href) return h('span', {
        class: className
      }, children, style);
      const external = !href.startsWith('/') && !href.startsWith('#');
      const a = h('a', {
        class: className,
        href,
        'aria-label': label ?? null,
        ...(action.newTab ? {
          target: '_blank',
          rel: 'noopener noreferrer'
        } : external ? {
          rel: 'noopener'
        } : {})
      }, children, style);
      if (this.editing) a.addEventListener('click', event => event.preventDefault());
      return a;
    }
    const button = h('button', {
      type: 'button',
      class: `${className} mdsc-clickable`,
      'aria-label': label ?? null
    }, children, style);
    if (!this.editing) button.addEventListener('click', () => {
      if (action.kind === 'next') this.next();else if (action.kind === 'prev') this.prev();else this.goTo(action.slide ?? 0);
    }, {
      signal: this.abort.signal
    });
    return button;
  }
  layer(layer, selected, children = []) {
    const a = layer.animation ?? {};
    const inEffect = has(IN_EFFECTS, a.in?.effect) && a.in?.effect !== 'none' ? a.in.effect : null;
    const outEffect = has(OUT_EFFECTS, a.out?.effect) && a.out?.effect !== 'none' ? a.out.effect : null;
    const loopEffect = has(LOOP_EFFECTS, a.loop?.effect) && a.loop?.effect !== 'none' ? a.loop.effect : null;
    const inDelay = clamp(a.in?.delay ?? 0, 0, 60000);
    const inDuration = inEffect ? clamp(a.in?.duration ?? 800, 0, 10000) : 0;
    const animStyle = {
      ...(inEffect ? {
        '--mdsc-in': `mdsc-in-${inEffect}`,
        '--mdsc-in-dur': `${inDuration}ms`,
        '--mdsc-in-delay': `${inDelay}ms`,
        '--mdsc-in-ease': EASING_CSS[a.in?.easing ?? 'easeOut'] ?? 'ease'
      } : {}),
      ...(outEffect ? {
        '--mdsc-out': `mdsc-out-${outEffect}`,
        '--mdsc-out-dur': `${clamp(a.out?.duration ?? 500, 0, 5000)}ms`,
        '--mdsc-out-ease': EASING_CSS[a.out?.easing ?? 'easeIn'] ?? 'ease'
      } : {})
    };
    const loopStyle = loopEffect ? {
      '--mdsc-loop': `mdsc-loop-${loopEffect}`,
      '--mdsc-loop-dur': `${clamp(a.loop?.duration ?? 2000, 200, 20000)}ms`,
      '--mdsc-loop-delay': `${inDelay + inDuration}ms`
    } : {};
    const style = layerContentStyle(layer);
    const sized = Boolean(layer.size && Object.values(layer.size).some(size => size?.w));
    const highlightDelay = inDelay + Math.round(inDuration * 0.6);
    const words = layer.text ?? '';
    let content = null;
    switch (layer.type) {
      case 'heading':
        {
          const tag = `h${clamp(layer.level ?? 2, 1, 6)}`;
          content = this.clickable(layer.action, 'mdsc-content mdsc-heading', style, [h(tag, {
            class: 'mdsc-h'
          }, highlightText(words, layer, highlightDelay))]);
          break;
        }
      case 'text':
        content = this.clickable(layer.action, 'mdsc-content mdsc-text', style, highlightText(words, layer, highlightDelay));
        break;
      case 'button':
        content = this.clickable(layer.action ?? {
          kind: 'none'
        }, `mdsc-content mdsc-button${sized ? ' is-sized' : ''}`, style, [h('span', null, [words.replace(/\*/g, '') || 'Button']), iconSvg(layer.icon, 18)]);
        break;
      case 'image':
        {
          const src = safeMedia(layer.src);
          content = this.clickable(layer.action, 'mdsc-content mdsc-image', {
            ...style,
            'object-fit': layer.style?.objectFit ?? 'cover'
          }, [src ? h('img', {
            src,
            alt: layer.alt ?? '',
            loading: this.editing ? 'eager' : 'lazy',
            decoding: this.editing ? 'sync' : 'async',
            draggable: 'false'
          }) : h('span', {
            class: 'mdsc-missing'
          }, [this.labels.image])], layer.action?.kind === 'link' ? layer.alt : undefined);
          break;
        }
      case 'shape':
        content = this.clickable(layer.action, `mdsc-content mdsc-shape mdsc-shape-${layer.shape ?? 'rect'}`, style, [h('span', {
          'aria-hidden': 'true'
        })], layer.label);
        break;
      case 'group':
        // The group's box: its layers are placed in % of it (data-mdsc-group-area, for the editor).
        content = h('div', {
          class: 'mdsc-content mdsc-group',
          'data-mdsc-group-area': layer.id
        }, children, style);
        break;
      case 'icon':
        content = this.clickable(layer.action, 'mdsc-content mdsc-icon', style, [iconSvg(layer.icon, 24, layer.label)], layer.label);
        break;
      default:
        content = null;
    }
    const extra = selected && this.opts.layerAttrs ? this.opts.layerAttrs(layer) : {};
    const {
      class: extraClass,
      ...rest
    } = extra;
    const el = h('div', {
      ...rest,
      class: `mdsc-layer mdsc-l-${cssId(layer.id)}${layer.type === 'group' ? ' mdsc-group-layer' : ''}${extraClass ? ` ${extraClass}` : ''}`
    });
    const loopEl = h('div', {
      class: 'mdsc-loop',
      'data-loop': loopEffect ? true : null
    }, [content], loopStyle);
    el.append(h('div', {
      class: 'mdsc-anim',
      'data-in': inEffect ? true : null,
      'data-out': outEffect ? true : null
    }, [loopEl], animStyle));
    return el;
  }

  // ---- Interaction ----
  swipe(viewport) {
    if (this.editing || this.doc.settings.swipe === false || this.count < 2) return;
    let start = null;
    const signal = this.abort.signal;
    viewport.addEventListener('pointerdown', event => {
      if (event.isPrimary) start = {
        x: event.clientX,
        y: event.clientY
      };
    }, {
      signal
    });
    viewport.addEventListener('pointerup', event => {
      const from = start;
      start = null;
      if (!from) return;
      const dx = event.clientX - from.x;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(event.clientY - from.y)) {
        if (dx < 0) this.next();else this.prev();
      }
    }, {
      signal
    });
    viewport.addEventListener('pointercancel', () => {
      start = null;
    }, {
      signal
    });
  }
  listen() {
    const signal = this.abort.signal;
    const root = this.root;
    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(([entry]) => {
        const width = entry.contentRect.width;
        if (!width || deviceForWidth(width) === deviceForWidth(this.width)) {
          this.width = width || this.width;
          return;
        }
        this.width = width;
        this.update();
      });
      observer.observe(root);
      this.observers.push(observer);
    }
    if (this.editing || !this.count) return;

    // Play only once the module has been seen, and pause while it is off screen or the tab is hidden.
    if (typeof IntersectionObserver !== 'undefined') {
      const observer = new IntersectionObserver(([entry]) => {
        this.inView = entry.isIntersecting;
        if (entry.isIntersecting) this.seen = true;
        this.update();
      }, {
        threshold: 0.25
      });
      observer.observe(root);
      this.observers.push(observer);
    } else {
      this.inView = true;
      this.seen = true;
    }
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) this.inView = false;else {
        const rect = root.getBoundingClientRect();
        this.inView = rect.bottom > 0 && rect.top < window.innerHeight;
      }
      this.update();
    }, {
      signal
    });
    root.addEventListener('pointerenter', () => {
      this.hovered = true;
      this.update();
    }, {
      signal
    });
    root.addEventListener('pointerleave', () => {
      this.hovered = false;
      this.update();
    }, {
      signal
    });
    root.addEventListener('focusin', () => {
      this.hovered = true;
      this.update();
    }, {
      signal
    });
    root.addEventListener('focusout', () => {
      this.hovered = false;
      this.update();
    }, {
      signal
    });
    if (this.doc.settings.keyboard !== false && this.count > 1) {
      root.addEventListener('keydown', event => {
        if (event.target !== event.currentTarget) return;
        if (event.key === 'ArrowRight') {
          event.preventDefault();
          this.next();
        }
        if (event.key === 'ArrowLeft') {
          event.preventDefault();
          this.prev();
        }
      }, {
        signal
      });
    }

    // Scroll effects: pinning (one screen of scrolling per slide) and background parallax.
    if (this.scrollEffect !== 'none') {
      let frame = 0;
      const update = () => {
        frame = 0;
        if (this.pinned) {
          const rect = this.el.getBoundingClientRect();
          const travel = Math.max(1, rect.height - window.innerHeight);
          const progress = clamp(-rect.top / travel, 0, 0.9999);
          const target = Math.floor(progress * this.count);
          if (target !== this.index) this.goTo(target);
        }
        if (this.scrollEffect === 'parallax') root.style.setProperty('--mdsc-par', `${Math.round(root.getBoundingClientRect().top * -0.12)}px`);
      };
      const onScroll = () => {
        if (!frame) frame = requestAnimationFrame(update);
      };
      this.abort.signal.addEventListener('abort', () => cancelAnimationFrame(frame));
      update();
      window.addEventListener('scroll', onScroll, {
        passive: true,
        signal
      });
      window.addEventListener('resize', onScroll, {
        signal
      });
    }
  }

  // ---- Drawing the state ----
  update() {
    if (!this.count) return;
    const index = this.index;
    const s = this.doc.settings;
    const root = this.root;
    const t = this.transition;
    const current = this.slides[index] ?? this.slides[0];
    const duration = current ? slideDuration(this.doc, current) : 6000;
    const running = this.running;
    this.slideEls.forEach((el, i) => {
      let state = '';
      if (this.kind === 'carousel') state = 'mdsc-item-slide';else if (i === index) state = t?.phase === 'start' ? 'is-entering' : `is-active${t?.phase === 'run' ? ' is-running' : ''}`;else if (t && i === t.from) state = `is-leaving${t.phase === 'run' ? ' is-running' : ''}`;
      el.className = `mdsc-slide ${state}${this.isPlaying(i) ? ' is-playing' : ''}`;
      if (this.kind === 'slider' && i !== index) el.setAttribute('aria-hidden', 'true');else el.removeAttribute('aria-hidden');
    });
    root.classList.toggle('is-waiting', !this.seen);
    root.classList.toggle('is-paused', !running);
    root.style.setProperty('--mdsc-dir', String(t?.dir ?? 1));
    root.style.setProperty('--mdsc-slide-ms', `${duration}ms`);
    if (this.track) this.track.style.setProperty('--mdsc-i', String(index));

    // Bullets: one per position (with several cards in view, fewer positions than cards).
    if (this.bulletsEl) {
      const navCount = this.maxIndex + 1;
      if (navCount !== this.bulletCount) {
        this.bulletCount = navCount;
        this.bulletsEl.replaceChildren();
        const style = s.bullets ?? 'dots';
        for (let i = 0; i < navCount; i += 1) {
          const bullet = h('button', {
            type: 'button',
            class: 'mdsc-bullet',
            'aria-label': format(this.labels.goTo, i + 1)
          }, style === 'numbers' ? [String(i + 1)] : []);
          bullet.addEventListener('click', () => this.goTo(i), {
            signal: this.abort.signal
          });
          this.bulletsEl.append(bullet);
        }
        this.bulletsEl.hidden = this.kind === 'carousel' && navCount < 2;
      }
      Array.from(this.bulletsEl.children).forEach((bullet, i) => bullet.setAttribute('aria-current', String(i === index)));
    }
    this.thumbs.forEach((thumb, i) => thumb.setAttribute('aria-current', String(i === index)));
    if (this.arrows.prev && this.arrows.next) {
      this.arrows.prev.disabled = !this.loop && index === 0;
      this.arrows.next.disabled = !this.loop && index >= this.maxIndex;
    }
    if (this.progress) {
      const key = `${index}-${current?.id}`;
      if (key !== this.progressKey) {
        this.progressKey = key;
        this.progress.replaceChildren(h('span'));
      }
    }
    if (this.pauseBtn) {
      this.pauseBtn.setAttribute('aria-label', this.userPaused ? this.labels.play : this.labels.pause);
      this.pauseBtn.replaceChildren(pauseIcon(this.userPaused));
    }
    this.syncAutoplay(index, duration, running);
  }

  /** Autoplay, keeping the time left when paused (hover, the pause button, off screen). */
  syncAutoplay(index, duration, running) {
    const key = running ? index : -1;
    if (this.autoTimer && this.autoKey !== key) {
      window.clearTimeout(this.autoTimer);
      this.autoTimer = 0;
      this.remaining = Math.max(0, this.remaining - (performance.now() - this.autoStarted));
    }
    if (index !== this.lastIndex) {
      this.lastIndex = index;
      this.remaining = duration;
    }
    if (running && !this.autoTimer) {
      this.autoKey = key;
      this.autoStarted = performance.now();
      this.autoTimer = window.setTimeout(() => {
        this.autoTimer = 0;
        this.autoKey = -1;
        this.next();
      }, this.remaining);
    }
  }
}
;// external "ReactJSXRuntime"
const external_ReactJSXRuntime_namespaceObject = window["ReactJSXRuntime"];
;// ./src/admin/ui.tsx
/* unused harmony import specifier */ var _jsxs;
/* unused harmony import specifier */ var _jsx;
// Small UI pieces shared by the slider list and the editor: confirmation dialogs, toasts, and the
// slider preview (the real player, drawn still and scaled to fit a card).






// ---------------------------------------------------------------------------------------------
// Dialogs: `await confirmDialog({ … })` resolves true (confirm) or false (cancel / Esc).
// ---------------------------------------------------------------------------------------------

let pushDialog = null;
function confirmDialog(options) {
  return new Promise(resolve => {
    if (!pushDialog) {
      resolve(window.confirm(options.title));
      return;
    }
    pushDialog({
      ...options,
      resolve
    });
  });
}

// ---------------------------------------------------------------------------------------------
// Toasts: notify('Saved', 'success').
// ---------------------------------------------------------------------------------------------

let pushToast = null;
const notify = (message, tone = 'info') => pushToast?.({
  message,
  tone
});

/** Renders dialogs and toasts; mount it once at the app's root. */
function Overlays() {
  const [dialogs, setDialogs] = (0,external_wp_element_namespaceObject.useState)([]);
  const [toasts, setToasts] = (0,external_wp_element_namespaceObject.useState)([]);
  (0,external_wp_element_namespaceObject.useEffect)(() => {
    pushDialog = request => setDialogs(list => [...list, request]);
    let next = 1;
    pushToast = toast => {
      const id = next++;
      setToasts(list => [...list.slice(-3), {
        ...toast,
        id
      }]);
      window.setTimeout(() => setToasts(list => list.filter(item => item.id !== id)), toast.tone === 'error' ? 6000 : 3200);
    };
    return () => {
      pushDialog = null;
      pushToast = null;
    };
  }, []);
  const dialog = dialogs[0];
  const close = ok => {
    dialog?.resolve(ok);
    setDialogs(list => list.slice(1));
  };
  return (0,external_wp_element_namespaceObject.createPortal)(/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)(external_ReactJSXRuntime_namespaceObject.Fragment, {
    children: [dialog && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Dialog, {
      request: dialog,
      onClose: close
    }, dialogs.length), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("div", {
      className: "mdsc-toasts",
      role: "status",
      "aria-live": "polite",
      children: toasts.map(toast => {
        const Icon = toast.tone === 'success' ? CircleCheck : toast.tone === 'error' ? TriangleExclamationPoint : Info;
        return /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
          className: `mdsc-toast is-${toast.tone}`,
          children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Icon, {
            size: 16,
            "aria-hidden": "true"
          }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("span", {
            children: toast.message
          })]
        }, toast.id);
      })
    })]
  }), document.body);
}
function Dialog({
  request,
  onClose
}) {
  const confirmRef = (0,external_wp_element_namespaceObject.useRef)(null);
  (0,external_wp_element_namespaceObject.useEffect)(() => {
    confirmRef.current?.focus();
    const onKey = event => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onClose(false);
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [onClose]);
  return /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("div", {
    className: "mdsc-admin mdsc-modal-backdrop",
    onMouseDown: event => {
      if (event.target === event.currentTarget) onClose(false);
    },
    children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
      className: "mdsc-modal",
      role: "alertdialog",
      "aria-modal": "true",
      "aria-labelledby": "mdsc-modal-title",
      children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("header", {
        className: "mdsc-modal-head",
        children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("span", {
          className: `mdsc-modal-icon${request.danger ? ' is-danger' : ''}`,
          "aria-hidden": "true",
          children: request.danger ? /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(TriangleExclamationPoint, {
            size: 18
          }) : /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Info, {
            size: 18
          })
        }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("h2", {
          id: "mdsc-modal-title",
          children: request.title
        }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("button", {
          type: "button",
          className: "mdsc-icon-btn",
          onClick: () => onClose(false),
          "aria-label": (0,external_wp_i18n_namespaceObject.__)('Close', 'merck-del-moro-scene-slider'),
          children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(X, {
            size: 16
          })
        })]
      }), request.message && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("div", {
        className: "mdsc-modal-body",
        children: request.message
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("footer", {
        className: "mdsc-modal-foot",
        children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("button", {
          type: "button",
          className: "mdsc-btn",
          onClick: () => onClose(false),
          children: request.cancelLabel ?? (0,external_wp_i18n_namespaceObject.__)('Cancel', 'merck-del-moro-scene-slider')
        }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("button", {
          type: "button",
          ref: confirmRef,
          className: `mdsc-btn ${request.danger ? 'is-danger' : 'is-primary'}`,
          onClick: () => onClose(true),
          children: request.confirmLabel ?? (0,external_wp_i18n_namespaceObject.__)('Confirm', 'merck-del-moro-scene-slider')
        })]
      })]
    })
  });
}

// ---------------------------------------------------------------------------------------------
// Previews
// ---------------------------------------------------------------------------------------------

/**
 * A slider drawn by the real player, standing still, at `width` pixels and scaled down to the
 * box it is given (cards in the list, template thumbnails, the block placeholder).
 */
function MiniPreview({
  doc,
  width = 1440,
  ratio = 16 / 9,
  className = ''
}) {
  const box = (0,external_wp_element_namespaceObject.useRef)(null);
  const host = (0,external_wp_element_namespaceObject.useRef)(null);
  const [scale, setScale] = (0,external_wp_element_namespaceObject.useState)(0.25);
  (0,external_wp_element_namespaceObject.useLayoutEffect)(() => {
    const el = box.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / width));
    observer.observe(el);
    return () => observer.disconnect();
  }, [width]);
  (0,external_wp_element_namespaceObject.useEffect)(() => {
    const el = host.current;
    if (!el || !doc) return;
    // The first slide only, still: no autoplay, timers or links in a thumbnail.
    const still = {
      ...doc,
      settings: {
        ...doc.settings,
        layout: 'fullWidth',
        scrollEffect: 'none'
      },
      slides: doc.slides.slice(0, 1)
    };
    let slider = null;
    try {
      slider = new MDSceneSlider(el, still, {
        editing: true,
        selectedSlideId: still.slides[0]?.id,
        labels: env.labels
      });
    } catch {/* an unreadable document shows the empty frame */}
    return () => slider?.destroy();
  }, [doc]);
  return /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("div", {
    ref: box,
    className: `mdsc-mini ${className}`,
    style: {
      aspectRatio: String(ratio)
    },
    "aria-hidden": "true",
    children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("div", {
      ref: host,
      className: "mdsc-mini-host",
      style: {
        width,
        transform: `scale(${scale}) translateY(-50%)`
      }
    })
  });
}

/** A labelled section of a panel. */
function Section({
  title,
  children,
  actions
}) {
  return /*#__PURE__*/_jsxs("section", {
    className: "mdsc-section",
    children: [/*#__PURE__*/_jsxs("header", {
      className: "mdsc-section-head",
      children: [/*#__PURE__*/_jsx("h2", {
        children: title
      }), actions]
    }), children]
  });
}
;// ./src/admin/list/SliderList.tsx
// Scene Slider › Sliders: every slider, with where each one is placed. Create one from a template
// (or import a file), then edit it in the full-screen editor. Pages show a slider with the block,
// the [mdscene] shortcode or the Elementor widget, which store only its id.







const kindLabel = kind => kind === 'carousel' ? (0,external_wp_i18n_namespaceObject.__)('Carousel', 'merck-del-moro-scene-slider') : kind === 'hero' ? (0,external_wp_i18n_namespaceObject.__)('Hero scene', 'merck-del-moro-scene-slider') : (0,external_wp_i18n_namespaceObject.__)('Slider', 'merck-del-moro-scene-slider');
const layoutLabel = layout => layout === 'fullScreen' ? (0,external_wp_i18n_namespaceObject.__)('Full screen', 'merck-del-moro-scene-slider') : layout === 'boxed' ? (0,external_wp_i18n_namespaceObject.__)('Boxed', 'merck-del-moro-scene-slider') : layout === 'auto' ? (0,external_wp_i18n_namespaceObject.__)('Auto width', 'merck-del-moro-scene-slider') : (0,external_wp_i18n_namespaceObject.__)('Full width', 'merck-del-moro-scene-slider');
const formatDate = iso => iso ? new Date(iso).toLocaleString(undefined, {
  dateStyle: 'medium',
  timeStyle: 'short'
}) : '—';

/** The file format of an exported slider. */

function download(name, data) {
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: 'application/json'
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${name.replace(/[^a-z0-9-_]+/gi, '-').replace(/^-+|-+$/g, '').toLowerCase() || 'slider'}.mdscene.json`;
  document.body.append(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function SliderList({
  initialCreate,
  onOpen
}) {
  const [sliders, setSliders] = (0,external_wp_element_namespaceObject.useState)(null);
  const [error, setError] = (0,external_wp_element_namespaceObject.useState)('');
  const [filter, setFilter] = (0,external_wp_element_namespaceObject.useState)('all');
  const [query, setQuery] = (0,external_wp_element_namespaceObject.useState)('');
  const [creating, setCreating] = (0,external_wp_element_namespaceObject.useState)(initialCreate);
  const [refreshing, setRefreshing] = (0,external_wp_element_namespaceObject.useState)(false);
  const fileInput = (0,external_wp_element_namespaceObject.useRef)(null);
  const load = async () => {
    setRefreshing(true);
    try {
      const {
        sliders: list
      } = await api.list();
      setSliders(list);
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setRefreshing(false);
    }
  };
  (0,external_wp_element_namespaceObject.useEffect)(() => {
    void load();
  }, []);
  (0,external_wp_element_namespaceObject.useEffect)(() => {
    setCreating(initialCreate);
  }, [initialCreate]);
  const list = sliders ?? [];
  const matches = (item, which) => which === 'all' || (which === 'unused' ? !item.usedOn.length : item.status === which);
  const term = query.trim().toLowerCase();
  const shown = list.filter(item => matches(item, filter) && (!term || item.name.toLowerCase().includes(term) || item.shortcode.includes(term)));
  const count = which => list.filter(item => matches(item, which)).length;
  const live = list.filter(item => item.status === 'published' && item.usedOn.some(place => place.live)).length;
  const importFile = async file => {
    try {
      const data = JSON.parse(await file.text());
      const doc = 'document' in data && data.document ? data.document : data;
      if (!doc || !Array.isArray(doc.slides)) throw new Error((0,external_wp_i18n_namespaceObject.__)('This file is not a Scene Slider export.', 'merck-del-moro-scene-slider'));
      const name = 'name' in data && typeof data.name === 'string' && data.name ? data.name : file.name.replace(/\.mdscene\.json$|\.json$/i, '');
      const {
        slider
      } = await api.create(name.slice(0, 120), doc);
      notify((0,external_wp_i18n_namespaceObject.sprintf)((0,external_wp_i18n_namespaceObject.__)('Imported "%s".', 'merck-del-moro-scene-slider'), slider.name), 'success');
      await load();
    } catch (err) {
      notify((0,external_wp_i18n_namespaceObject.sprintf)((0,external_wp_i18n_namespaceObject.__)('Could not import the file: %s', 'merck-del-moro-scene-slider'), err.message), 'error');
    }
  };
  return /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
    className: "mdsc-admin mdsc-list",
    children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("header", {
      className: "mdsc-hero",
      children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
        className: "mdsc-hero-brand",
        children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("span", {
          className: "mdsc-logo",
          "aria-hidden": "true"
        }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
          children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("p", {
            className: "mdsc-eyebrow",
            children: [(0,external_wp_i18n_namespaceObject.__)('Merck Del Moro - Scene Slider', 'merck-del-moro-scene-slider'), env.version && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("span", {
              className: "mdsc-version",
              children: ["v", env.version]
            })]
          }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("h1", {
            className: "mdsc-hero-title",
            children: (0,external_wp_i18n_namespaceObject.__)('Sliders', 'merck-del-moro-scene-slider')
          }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("p", {
            className: "mdsc-hero-text",
            children: (0,external_wp_i18n_namespaceObject.__)('Design animated sliders, carousels and hero scenes, then place them with the block, the shortcode or Elementor.', 'merck-del-moro-scene-slider')
          })]
        })]
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
        className: "mdsc-hero-actions",
        children: [env.donateUrl && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("a", {
          className: "mdsc-btn is-ghost mdsc-donate",
          href: env.donateUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          title: (0,external_wp_i18n_namespaceObject.__)('Merck Del Moro - Scene Slider is free. Donations keep it updated.', 'merck-del-moro-scene-slider'),
          children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Heart, {
            size: 15,
            "aria-hidden": "true"
          }), " ", (0,external_wp_i18n_namespaceObject.__)('Donate', 'merck-del-moro-scene-slider')]
        }), env.settingsUrl && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("a", {
          className: "mdsc-btn is-ghost",
          href: env.settingsUrl,
          children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Settings, {
            size: 15,
            "aria-hidden": "true"
          }), " ", (0,external_wp_i18n_namespaceObject.__)('Settings', 'merck-del-moro-scene-slider')]
        }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("button", {
          type: "button",
          className: "mdsc-btn is-ghost",
          onClick: () => fileInput.current?.click(),
          children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(FileUp, {
            size: 15,
            "aria-hidden": "true"
          }), " ", (0,external_wp_i18n_namespaceObject.__)('Import', 'merck-del-moro-scene-slider')]
        }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("input", {
          ref: fileInput,
          type: "file",
          accept: ".json,application/json",
          hidden: true,
          onChange: event => {
            const file = event.target.files?.[0];
            event.target.value = '';
            if (file) void importFile(file);
          }
        }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("button", {
          type: "button",
          className: "mdsc-btn is-primary is-lg",
          onClick: () => setCreating(!creating),
          "aria-expanded": creating,
          children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Plus, {
            size: 16,
            "aria-hidden": "true"
          }), " ", (0,external_wp_i18n_namespaceObject.__)('New slider', 'merck-del-moro-scene-slider')]
        })]
      })]
    }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
      className: "mdsc-kpis",
      children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Kpi, {
        icon: GalleryHorizontal,
        label: (0,external_wp_i18n_namespaceObject.__)('Sliders', 'merck-del-moro-scene-slider'),
        value: list.length
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Kpi, {
        icon: Globe,
        tone: "green",
        label: (0,external_wp_i18n_namespaceObject.__)('Published', 'merck-del-moro-scene-slider'),
        value: count('published')
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Kpi, {
        icon: Eye,
        tone: "blue",
        label: (0,external_wp_i18n_namespaceObject.__)('Live on pages', 'merck-del-moro-scene-slider'),
        value: live
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Kpi, {
        icon: EyeOff,
        tone: "amber",
        label: (0,external_wp_i18n_namespaceObject.__)('Not placed yet', 'merck-del-moro-scene-slider'),
        value: count('unused')
      })]
    }), creating && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(CreatePanel, {
      onCancel: () => setCreating(false),
      onCreated: id => onOpen(id)
    }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("section", {
      className: "mdsc-panel",
      children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
        className: "mdsc-toolbar",
        children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("div", {
          className: "mdsc-tabs",
          role: "tablist",
          "aria-label": (0,external_wp_i18n_namespaceObject.__)('Filter sliders', 'merck-del-moro-scene-slider'),
          children: [['all', (0,external_wp_i18n_namespaceObject.__)('All', 'merck-del-moro-scene-slider')], ['published', (0,external_wp_i18n_namespaceObject.__)('Published', 'merck-del-moro-scene-slider')], ['draft', (0,external_wp_i18n_namespaceObject.__)('Drafts', 'merck-del-moro-scene-slider')], ['unused', (0,external_wp_i18n_namespaceObject.__)('Not placed', 'merck-del-moro-scene-slider')]].map(([id, label]) => /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("button", {
            type: "button",
            role: "tab",
            "aria-selected": filter === id,
            className: filter === id ? 'is-on' : '',
            onClick: () => setFilter(id),
            children: [label, /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("span", {
              className: "mdsc-count",
              children: count(id)
            })]
          }, id))
        }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
          className: "mdsc-toolbar-end",
          children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("label", {
            className: "mdsc-search",
            children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Search, {
              size: 14,
              "aria-hidden": "true"
            }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("input", {
              type: "search",
              value: query,
              onChange: event => setQuery(event.target.value),
              placeholder: (0,external_wp_i18n_namespaceObject.__)('Search sliders', 'merck-del-moro-scene-slider'),
              "aria-label": (0,external_wp_i18n_namespaceObject.__)('Search sliders', 'merck-del-moro-scene-slider')
            })]
          }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("button", {
            type: "button",
            className: "mdsc-icon-btn is-bordered",
            onClick: () => void load(),
            title: (0,external_wp_i18n_namespaceObject.__)('Refresh', 'merck-del-moro-scene-slider'),
            "aria-label": (0,external_wp_i18n_namespaceObject.__)('Refresh', 'merck-del-moro-scene-slider'),
            children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(RefreshCw, {
              size: 15,
              className: refreshing ? 'mdsc-spin' : ''
            })
          })]
        })]
      }), error && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("div", {
        className: "mdsc-alert is-error",
        role: "alert",
        children: error
      }), sliders === null && !error ? /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("div", {
        className: "mdsc-grid",
        children: [0, 1, 2].map(i => /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
          className: "mdsc-card is-skeleton",
          children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("div", {
            className: "mdsc-sk mdsc-sk-cover"
          }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
            className: "mdsc-card-body",
            children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("div", {
              className: "mdsc-sk mdsc-sk-line"
            }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("div", {
              className: "mdsc-sk mdsc-sk-line is-short"
            })]
          })]
        }, i))
      }) : shown.length ? /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("div", {
        className: "mdsc-grid",
        children: shown.map(item => /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(SliderCard, {
          item: item,
          onOpen: onOpen,
          onChanged: load
        }, item.id))
      }) : /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Empty, {
        hasAny: list.length > 0,
        onCreate: () => setCreating(true)
      })]
    })]
  });
}
function Kpi({
  icon: Icon,
  label,
  value,
  tone = 'violet'
}) {
  return /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
    className: `mdsc-kpi is-${tone}`,
    children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("span", {
      className: "mdsc-kpi-icon",
      children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Icon, {
        size: 18,
        "aria-hidden": "true"
      })
    }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
      children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("strong", {
        children: value
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("span", {
        children: label
      })]
    })]
  });
}
function Empty({
  hasAny,
  onCreate
}) {
  if (hasAny) return /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
    className: "mdsc-empty-state",
    children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Search, {
      size: 28,
      "aria-hidden": "true"
    }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("h3", {
      children: (0,external_wp_i18n_namespaceObject.__)('No sliders match', 'merck-del-moro-scene-slider')
    }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("p", {
      children: (0,external_wp_i18n_namespaceObject.__)('Try another search or filter.', 'merck-del-moro-scene-slider')
    })]
  });
  return /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
    className: "mdsc-empty-state is-welcome",
    children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("span", {
      className: "mdsc-empty-art",
      "aria-hidden": "true",
      children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Sparkles, {
        size: 30
      })
    }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("h3", {
      children: (0,external_wp_i18n_namespaceObject.__)('Create your first slider', 'merck-del-moro-scene-slider')
    }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("p", {
      children: (0,external_wp_i18n_namespaceObject.__)('Start from a ready-made template, change anything you like, publish, and place it anywhere.', 'merck-del-moro-scene-slider')
    }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("button", {
      type: "button",
      className: "mdsc-btn is-primary is-lg",
      onClick: onCreate,
      children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Plus, {
        size: 16,
        "aria-hidden": "true"
      }), " ", (0,external_wp_i18n_namespaceObject.__)('New slider', 'merck-del-moro-scene-slider')]
    }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("ol", {
      className: "mdsc-steps",
      children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("li", {
        children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("strong", {
          children: (0,external_wp_i18n_namespaceObject.__)('Block editor', 'merck-del-moro-scene-slider')
        }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("span", {
          children: (0,external_wp_i18n_namespaceObject.__)('Add the “Merck Del Moro - Scene Slider” block.', 'merck-del-moro-scene-slider')
        })]
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("li", {
        children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("strong", {
          children: (0,external_wp_i18n_namespaceObject.__)('Shortcode', 'merck-del-moro-scene-slider')
        }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("span", {
          children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("code", {
            children: "[mdscene id=\"1\"]"
          })
        })]
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("li", {
        children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("strong", {
          children: (0,external_wp_i18n_namespaceObject.__)('Elementor', 'merck-del-moro-scene-slider')
        }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("span", {
          children: (0,external_wp_i18n_namespaceObject.__)('Drag in the “Merck Del Moro - Scene Slider” widget.', 'merck-del-moro-scene-slider')
        })]
      })]
    })]
  });
}
function CreatePanel({
  onCancel,
  onCreated
}) {
  const templates = (0,external_wp_element_namespaceObject.useMemo)(() => TEMPLATES(), []);
  // One built document per template, so the previews stand still while you choose.
  const previews = (0,external_wp_element_namespaceObject.useMemo)(() => Object.fromEntries(templates.map(template => [template.id, template.build(env.assetsUrl)])), [templates]);
  const [name, setName] = (0,external_wp_element_namespaceObject.useState)('');
  const [templateId, setTemplateId] = (0,external_wp_element_namespaceObject.useState)(templates[0].id);
  const [busy, setBusy] = (0,external_wp_element_namespaceObject.useState)(false);
  const [error, setError] = (0,external_wp_element_namespaceObject.useState)('');
  const submit = async event => {
    event.preventDefault();
    const template = templates.find(item => item.id === templateId) ?? templates[0];
    setBusy(true);
    setError('');
    try {
      const {
        slider
      } = await api.create(name.trim() || template.name, template.build(env.assetsUrl));
      onCreated(slider.id);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };
  return /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("section", {
    className: "mdsc-panel mdsc-create",
    children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("header", {
      className: "mdsc-panel-head",
      children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
        children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("h2", {
          children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(LayoutTemplate, {
            size: 18,
            "aria-hidden": "true"
          }), " ", (0,external_wp_i18n_namespaceObject.__)('New slider', 'merck-del-moro-scene-slider')]
        }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("p", {
          children: (0,external_wp_i18n_namespaceObject.__)('Start from a template; everything in it can be changed. New sliders are drafts until you publish them.', 'merck-del-moro-scene-slider')
        })]
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("button", {
        type: "button",
        className: "mdsc-icon-btn",
        onClick: onCancel,
        "aria-label": (0,external_wp_i18n_namespaceObject.__)('Close', 'merck-del-moro-scene-slider'),
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(X, {
          size: 16
        })
      })]
    }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("form", {
      onSubmit: submit,
      className: "mdsc-create-form",
      children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("fieldset", {
        className: "mdsc-templates",
        children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("legend", {
          className: "screen-reader-text",
          children: (0,external_wp_i18n_namespaceObject.__)('Template', 'merck-del-moro-scene-slider')
        }), templates.map(template => /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("label", {
          className: `mdsc-template${templateId === template.id ? ' is-on' : ''}`,
          children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("input", {
            type: "radio",
            name: "mdsc-template",
            value: template.id,
            checked: templateId === template.id,
            onChange: () => setTemplateId(template.id)
          }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(MiniPreview, {
            doc: previews[template.id],
            className: "mdsc-template-preview"
          }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("span", {
            className: "mdsc-template-text",
            children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("strong", {
              children: template.name
            }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("small", {
              children: template.description
            })]
          }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("span", {
            className: "mdsc-template-check",
            "aria-hidden": "true",
            children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Check, {
              size: 13
            })
          })]
        }, template.id))]
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
        className: "mdsc-create-foot",
        children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("label", {
          className: "mdsc-field is-inline",
          children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("span", {
            children: (0,external_wp_i18n_namespaceObject.__)('Name', 'merck-del-moro-scene-slider')
          }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("input", {
            className: "mdsc-input",
            maxLength: 120,
            value: name,
            onChange: event => setName(event.target.value),
            placeholder: (0,external_wp_i18n_namespaceObject.__)('Home hero (the template name when empty)', 'merck-del-moro-scene-slider')
          })]
        }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
          className: "mdsc-create-actions",
          children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("button", {
            type: "button",
            className: "mdsc-btn",
            onClick: onCancel,
            children: (0,external_wp_i18n_namespaceObject.__)('Cancel', 'merck-del-moro-scene-slider')
          }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("button", {
            type: "submit",
            className: "mdsc-btn is-primary",
            disabled: busy,
            children: [busy ? /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(LoaderCircle, {
              size: 15,
              className: "mdsc-spin",
              "aria-hidden": "true"
            }) : /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(PencilRuler, {
              size: 15,
              "aria-hidden": "true"
            }), " ", busy ? (0,external_wp_i18n_namespaceObject.__)('Creating…', 'merck-del-moro-scene-slider') : (0,external_wp_i18n_namespaceObject.__)('Create and open the editor', 'merck-del-moro-scene-slider')]
          })]
        })]
      }), error && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("div", {
        className: "mdsc-alert is-error",
        role: "alert",
        children: error
      })]
    })]
  });
}
function SliderCard({
  item,
  onOpen,
  onChanged
}) {
  const [busy, setBusy] = (0,external_wp_element_namespaceObject.useState)(false);
  const [copied, setCopied] = (0,external_wp_element_namespaceObject.useState)(false);
  const published = item.status === 'published';
  const act = async (action, done) => {
    setBusy(true);
    try {
      await action();
      notify(done, 'success');
      await onChanged();
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setBusy(false);
    }
  };
  const remove = async () => {
    const places = item.usedOn.map(place => place.title);
    const ok = await confirmDialog({
      title: (0,external_wp_i18n_namespaceObject.sprintf)((0,external_wp_i18n_namespaceObject.__)('Delete “%s”?', 'merck-del-moro-scene-slider'), item.name),
      message: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)(external_ReactJSXRuntime_namespaceObject.Fragment, {
        children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("p", {
          children: (0,external_wp_i18n_namespaceObject.__)('This cannot be undone.', 'merck-del-moro-scene-slider')
        }), places.length > 0 && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)(external_ReactJSXRuntime_namespaceObject.Fragment, {
          children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("p", {
            children: (0,external_wp_i18n_namespaceObject._n)('It is placed on this page, which will show nothing in its place:', 'It is placed on these pages, which will show nothing in its place:', places.length, 'merck-del-moro-scene-slider')
          }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("ul", {
            className: "mdsc-modal-list",
            children: places.map((title, i) => /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("li", {
              children: title
            }, i))
          })]
        })]
      }),
      confirmLabel: (0,external_wp_i18n_namespaceObject.__)('Delete slider', 'merck-del-moro-scene-slider'),
      danger: true
    });
    if (ok) await act(() => api.remove(item.id), (0,external_wp_i18n_namespaceObject.sprintf)((0,external_wp_i18n_namespaceObject.__)('Deleted “%s”.', 'merck-del-moro-scene-slider'), item.name));
  };
  const unpublish = async () => {
    const ok = await confirmDialog({
      title: (0,external_wp_i18n_namespaceObject.sprintf)((0,external_wp_i18n_namespaceObject.__)('Take “%s” offline?', 'merck-del-moro-scene-slider'), item.name),
      message: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("p", {
        children: (0,external_wp_i18n_namespaceObject.__)('Pages using it show nothing in its place until it is published again.', 'merck-del-moro-scene-slider')
      }),
      confirmLabel: (0,external_wp_i18n_namespaceObject.__)('Unpublish', 'merck-del-moro-scene-slider')
    });
    if (ok) await act(() => api.unpublish(item.id), (0,external_wp_i18n_namespaceObject.__)('Taken offline.', 'merck-del-moro-scene-slider'));
  };
  const copy = () => {
    void navigator.clipboard?.writeText(item.shortcode).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    });
  };
  const exportSlider = async () => {
    try {
      const {
        slider
      } = await api.get(item.id);
      download(slider.name, {
        format: 'merck-del-moro-scene-slider',
        version: 1,
        name: slider.name,
        document: slider.draft
      });
    } catch (err) {
      notify(err.message, 'error');
    }
  };
  const livePlace = item.usedOn.find(place => place.live && place.viewUrl);
  return /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("article", {
    className: `mdsc-card${published ? ' is-published' : ''}`,
    children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("button", {
      type: "button",
      className: "mdsc-card-cover",
      onClick: () => onOpen(item.id),
      "aria-label": (0,external_wp_i18n_namespaceObject.sprintf)((0,external_wp_i18n_namespaceObject.__)('Edit %s', 'merck-del-moro-scene-slider'), item.name),
      children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(MiniPreview, {
        doc: item.summary.preview
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("span", {
        className: "mdsc-card-top",
        children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("span", {
          className: `mdsc-status${published ? ' is-live' : ''}`,
          children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("span", {
            "aria-hidden": "true"
          }), published ? (0,external_wp_i18n_namespaceObject.__)('Published', 'merck-del-moro-scene-slider') : (0,external_wp_i18n_namespaceObject.__)('Draft', 'merck-del-moro-scene-slider')]
        }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("span", {
          className: "mdsc-chip",
          children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Layers, {
            size: 12,
            "aria-hidden": "true"
          }), " ", (0,external_wp_i18n_namespaceObject.sprintf)((0,external_wp_i18n_namespaceObject._n)('%d slide', '%d slides', item.summary.slides, 'merck-del-moro-scene-slider'), item.summary.slides)]
        })]
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("span", {
        className: "mdsc-card-open",
        children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(PencilRuler, {
          size: 14,
          "aria-hidden": "true"
        }), " ", (0,external_wp_i18n_namespaceObject.__)('Open the editor', 'merck-del-moro-scene-slider')]
      })]
    }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
      className: "mdsc-card-body",
      children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("h3", {
        className: "mdsc-card-name",
        title: item.name,
        children: item.name
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("button", {
        type: "button",
        className: `mdsc-shortcode${copied ? ' is-done' : ''}`,
        onClick: copy,
        title: (0,external_wp_i18n_namespaceObject.__)('Copy the shortcode', 'merck-del-moro-scene-slider'),
        children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("code", {
          children: item.shortcode
        }), copied ? /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Check, {
          size: 13,
          "aria-hidden": "true"
        }) : /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Copy, {
          size: 13,
          "aria-hidden": "true"
        }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("span", {
          className: "screen-reader-text",
          children: copied ? (0,external_wp_i18n_namespaceObject.__)('Copied', 'merck-del-moro-scene-slider') : (0,external_wp_i18n_namespaceObject.__)('Copy the shortcode', 'merck-del-moro-scene-slider')
        })]
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("dl", {
        className: "mdsc-facts",
        children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
          children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("dt", {
            children: (0,external_wp_i18n_namespaceObject.__)('Type', 'merck-del-moro-scene-slider')
          }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("dd", {
            children: [kindLabel(item.summary.kind), " \xB7 ", layoutLabel(item.summary.layout)]
          })]
        }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
          children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("dt", {
            children: (0,external_wp_i18n_namespaceObject.__)('Edited', 'merck-del-moro-scene-slider')
          }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("dd", {
            children: [formatDate(item.updatedAt), item.editedBy && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("span", {
              className: "mdsc-muted",
              children: [" \xB7 ", item.editedBy]
            })]
          })]
        }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
          children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("dt", {
            children: (0,external_wp_i18n_namespaceObject.__)('Used on', 'merck-del-moro-scene-slider')
          }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("dd", {
            children: [item.usedOn.length ? item.usedOn.slice(0, 4).map((place, i) => /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("span", {
              children: [i > 0 && ', ', place.editUrl ? /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("a", {
                href: place.editUrl,
                children: place.title
              }) : place.title, !place.live && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("span", {
                className: "mdsc-muted",
                children: [" (", (0,external_wp_i18n_namespaceObject.__)('draft', 'merck-del-moro-scene-slider'), ")"]
              })]
            }, `${place.id}-${place.via}`)) : /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("span", {
              className: "mdsc-muted",
              children: (0,external_wp_i18n_namespaceObject.__)('Not placed on a page yet', 'merck-del-moro-scene-slider')
            }), item.usedOn.length > 4 && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("span", {
              className: "mdsc-muted",
              children: [" ", (0,external_wp_i18n_namespaceObject.sprintf)((0,external_wp_i18n_namespaceObject.__)('+%d more', 'merck-del-moro-scene-slider'), item.usedOn.length - 4)]
            })]
          })]
        })]
      })]
    }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("footer", {
      className: "mdsc-card-actions",
      children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
        className: "mdsc-card-actions-main",
        children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("button", {
          type: "button",
          className: "mdsc-btn is-primary is-sm",
          onClick: () => onOpen(item.id),
          children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(PencilRuler, {
            size: 13,
            "aria-hidden": "true"
          }), " ", (0,external_wp_i18n_namespaceObject.__)('Edit', 'merck-del-moro-scene-slider')]
        }), published ? /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("button", {
          type: "button",
          className: "mdsc-btn is-sm",
          disabled: busy,
          onClick: () => void unpublish(),
          children: (0,external_wp_i18n_namespaceObject.__)('Unpublish', 'merck-del-moro-scene-slider')
        }) : /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("button", {
          type: "button",
          className: "mdsc-btn is-sm",
          disabled: busy,
          onClick: () => void act(() => api.publish(item.id), (0,external_wp_i18n_namespaceObject.__)('Published.', 'merck-del-moro-scene-slider')),
          children: (0,external_wp_i18n_namespaceObject.__)('Publish', 'merck-del-moro-scene-slider')
        })]
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
        className: "mdsc-card-actions-icons",
        children: [livePlace?.viewUrl && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("a", {
          className: "mdsc-icon-btn",
          href: livePlace.viewUrl,
          target: "_blank",
          rel: "noreferrer",
          title: (0,external_wp_i18n_namespaceObject.__)('See it live', 'merck-del-moro-scene-slider'),
          "aria-label": (0,external_wp_i18n_namespaceObject.__)('See it live', 'merck-del-moro-scene-slider'),
          children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(ExternalLink, {
            size: 15
          })
        }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("button", {
          type: "button",
          className: "mdsc-icon-btn",
          disabled: busy,
          title: (0,external_wp_i18n_namespaceObject.__)('Duplicate', 'merck-del-moro-scene-slider'),
          "aria-label": (0,external_wp_i18n_namespaceObject.__)('Duplicate', 'merck-del-moro-scene-slider'),
          onClick: () => void act(() => api.duplicate(item.id), (0,external_wp_i18n_namespaceObject.__)('Duplicated.', 'merck-del-moro-scene-slider')),
          children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Copy, {
            size: 15
          })
        }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("button", {
          type: "button",
          className: "mdsc-icon-btn",
          title: (0,external_wp_i18n_namespaceObject.__)('Export as a file', 'merck-del-moro-scene-slider'),
          "aria-label": (0,external_wp_i18n_namespaceObject.__)('Export as a file', 'merck-del-moro-scene-slider'),
          onClick: () => void exportSlider(),
          children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Download, {
            size: 15
          })
        }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("button", {
          type: "button",
          className: "mdsc-icon-btn is-danger",
          disabled: busy,
          title: (0,external_wp_i18n_namespaceObject.__)('Delete', 'merck-del-moro-scene-slider'),
          "aria-label": (0,external_wp_i18n_namespaceObject.__)('Delete', 'merck-del-moro-scene-slider'),
          onClick: () => void remove(),
          children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Trash, {
            size: 15
          })
        })]
      })]
    })]
  });
}
;// ./node_modules/lucide-react/dist/esm/icons/monitor.mjs


const monitor_iconData = {
  name: "monitor",
  size: 24,
  node: [
    ["rect", { width: "20", height: "14", x: "2", y: "3", rx: "2", key: "48i651" }],
    ["line", { x1: "8", x2: "16", y1: "21", y2: "21", key: "1svkeh" }],
    ["line", { x1: "12", x2: "12", y1: "17", y2: "21", key: "vw1qmm" }]
  ]
};
monitor_iconData.node;
const Monitor = createLucideIcon(monitor_iconData);


//# sourceMappingURL=monitor.mjs.map

;// ./node_modules/lucide-react/dist/esm/icons/laptop.mjs


const laptop_iconData = {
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
laptop_iconData.node;
const Laptop = createLucideIcon(laptop_iconData);


//# sourceMappingURL=laptop.mjs.map

;// ./node_modules/lucide-react/dist/esm/icons/tablet.mjs


const tablet_iconData = {
  name: "tablet",
  size: 24,
  node: [
    ["rect", { width: "16", height: "20", x: "4", y: "2", rx: "2", ry: "2", key: "76otgf" }],
    ["line", { x1: "12", x2: "12.01", y1: "18", y2: "18", key: "1dp563" }]
  ]
};
tablet_iconData.node;
const Tablet = createLucideIcon(tablet_iconData);


//# sourceMappingURL=tablet.mjs.map

;// ./node_modules/lucide-react/dist/esm/icons/smartphone.mjs


const smartphone_iconData = {
  name: "smartphone",
  size: 24,
  node: [
    ["rect", { x: "6", y: "2", width: "12", height: "20", rx: "2", ry: "2", key: "681lq1" }],
    ["path", { d: "M12 18h.01", key: "mhygvu" }]
  ]
};
smartphone_iconData.node;
const Smartphone = createLucideIcon(smartphone_iconData);


//# sourceMappingURL=smartphone.mjs.map

;// ./node_modules/lucide-react/dist/esm/icons/letter-h.mjs


const letter_h_iconData = {
  name: "letter-h",
  size: 24,
  node: [
    ["path", { d: "M18 20V4", key: "o2hl4u" }],
    ["path", { d: "M6 12h12", key: "8npq4p" }],
    ["path", { d: "M6 20V4", key: "1w1bmo" }]
  ],
  aliases: ["heading"]
};
letter_h_iconData.node;
const LetterH = createLucideIcon(letter_h_iconData);


//# sourceMappingURL=letter-h.mjs.map

;// ./node_modules/lucide-react/dist/esm/icons/pilcrow.mjs


const pilcrow_iconData = {
  name: "pilcrow",
  size: 24,
  node: [
    ["path", { d: "M13 4v16", key: "8vvj80" }],
    ["path", { d: "M17 4v16", key: "7dpous" }],
    ["path", { d: "M19 4H9.5a4.5 4.5 0 0 0 0 9H13", key: "sh4n9v" }]
  ]
};
pilcrow_iconData.node;
const Pilcrow = createLucideIcon(pilcrow_iconData);


//# sourceMappingURL=pilcrow.mjs.map

;// ./node_modules/lucide-react/dist/esm/icons/mouse-pointer-click.mjs


const mouse_pointer_click_iconData = {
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
mouse_pointer_click_iconData.node;
const MousePointerClick = createLucideIcon(mouse_pointer_click_iconData);


//# sourceMappingURL=mouse-pointer-click.mjs.map

;// ./node_modules/lucide-react/dist/esm/icons/image.mjs


const image_iconData = {
  name: "image",
  size: 24,
  node: [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
    ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }],
    ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }]
  ]
};
image_iconData.node;
const Image = createLucideIcon(image_iconData);


//# sourceMappingURL=image.mjs.map

;// ./node_modules/lucide-react/dist/esm/icons/shapes.mjs


const shapes_iconData = {
  name: "shapes",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z",
        key: "1bo67w"
      }
    ],
    ["rect", { x: "3", y: "14", width: "7", height: "7", rx: "1", key: "1bkyp8" }],
    ["circle", { cx: "17.5", cy: "17.5", r: "3.5", key: "w3z12y" }]
  ]
};
shapes_iconData.node;
const Shapes = createLucideIcon(shapes_iconData);


//# sourceMappingURL=shapes.mjs.map

;// ./node_modules/lucide-react/dist/esm/icons/square.mjs


const square_iconData = {
  name: "square",
  size: 24,
  node: [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }]]
};
square_iconData.node;
const Square = createLucideIcon(square_iconData);


//# sourceMappingURL=square.mjs.map

;// ./node_modules/lucide-react/dist/esm/icons/group.mjs


const group_iconData = {
  name: "group",
  size: 24,
  node: [
    ["path", { d: "M3 7V5c0-1.1.9-2 2-2h2", key: "adw53z" }],
    ["path", { d: "M17 3h2c1.1 0 2 .9 2 2v2", key: "an4l38" }],
    ["path", { d: "M21 17v2c0 1.1-.9 2-2 2h-2", key: "144t0e" }],
    ["path", { d: "M7 21H5c-1.1 0-2-.9-2-2v-2", key: "rtnfgi" }],
    ["rect", { width: "7", height: "5", x: "7", y: "7", rx: "1", key: "1eyiv7" }],
    ["rect", { width: "7", height: "5", x: "10", y: "12", rx: "1", key: "1qlmkx" }]
  ]
};
group_iconData.node;
const Group = createLucideIcon(group_iconData);


//# sourceMappingURL=group.mjs.map

;// ./node_modules/lucide-react/dist/esm/icons/circle-exclamation-point.mjs


const circle_exclamation_point_iconData = {
  name: "circle-exclamation-point",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
    ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
  ],
  aliases: ["alert-circle", "circle-alert"]
};
circle_exclamation_point_iconData.node;
const CircleExclamationPoint = createLucideIcon(circle_exclamation_point_iconData);


//# sourceMappingURL=circle-exclamation-point.mjs.map

;// ./node_modules/lucide-react/dist/esm/icons/arrow-left.mjs


const arrow_left_iconData = {
  name: "arrow-left",
  size: 24,
  node: [
    ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
    ["path", { d: "M19 12H5", key: "x3x0zl" }]
  ]
};
arrow_left_iconData.node;
const ArrowLeft = createLucideIcon(arrow_left_iconData);


//# sourceMappingURL=arrow-left.mjs.map

;// ./node_modules/lucide-react/dist/esm/icons/undo-2.mjs


const undo_2_iconData = {
  name: "undo-2",
  size: 24,
  node: [
    ["path", { d: "M9 14 4 9l5-5", key: "102s5s" }],
    ["path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11", key: "1hiwst" }]
  ]
};
undo_2_iconData.node;
const Undo2 = createLucideIcon(undo_2_iconData);


//# sourceMappingURL=undo-2.mjs.map

;// ./node_modules/lucide-react/dist/esm/icons/redo-2.mjs


const redo_2_iconData = {
  name: "redo-2",
  size: 24,
  node: [
    ["path", { d: "m15 14 5-5-5-5", key: "12vg1m" }],
    ["path", { d: "M20 9H9.5A5.5 5.5 0 0 0 4 14.5 5.5 5.5 0 0 0 9.5 20H13", key: "130331" }]
  ]
};
redo_2_iconData.node;
const Redo2 = createLucideIcon(redo_2_iconData);


//# sourceMappingURL=redo-2.mjs.map

;// ./node_modules/lucide-react/dist/esm/icons/rectangle-vertical.mjs


const rectangle_vertical_iconData = {
  name: "rectangle-vertical",
  size: 24,
  node: [["rect", { width: "14", height: "20", x: "5", y: "2", rx: "2", key: "1uq1d7" }]]
};
rectangle_vertical_iconData.node;
const RectangleVertical = createLucideIcon(rectangle_vertical_iconData);


//# sourceMappingURL=rectangle-vertical.mjs.map

;// ./node_modules/lucide-react/dist/esm/icons/rectangle-horizontal.mjs


const rectangle_horizontal_iconData = {
  name: "rectangle-horizontal",
  size: 24,
  node: [["rect", { x: "2", y: "5", width: "20", height: "14", rx: "2", key: "qneu4z" }]]
};
rectangle_horizontal_iconData.node;
const RectangleHorizontal = createLucideIcon(rectangle_horizontal_iconData);


//# sourceMappingURL=rectangle-horizontal.mjs.map

;// ./node_modules/lucide-react/dist/esm/icons/grid-3x3.mjs


const grid_3x3_iconData = {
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
grid_3x3_iconData.node;
const Grid3x3 = createLucideIcon(grid_3x3_iconData);


//# sourceMappingURL=grid-3x3.mjs.map

;// ./node_modules/lucide-react/dist/esm/icons/chevron-down.mjs


const chevron_down_iconData = {
  name: "chevron-down",
  size: 24,
  node: [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]
};
chevron_down_iconData.node;
const ChevronDown = createLucideIcon(chevron_down_iconData);


//# sourceMappingURL=chevron-down.mjs.map

;// ./node_modules/lucide-react/dist/esm/icons/chevron-right.mjs


const chevron_right_iconData = {
  name: "chevron-right",
  size: 24,
  node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]
};
chevron_right_iconData.node;
const ChevronRight = createLucideIcon(chevron_right_iconData);


//# sourceMappingURL=chevron-right.mjs.map

;// ./node_modules/lucide-react/dist/esm/icons/chevron-up.mjs


const chevron_up_iconData = {
  name: "chevron-up",
  size: 24,
  node: [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]]
};
chevron_up_iconData.node;
const ChevronUp = createLucideIcon(chevron_up_iconData);


//# sourceMappingURL=chevron-up.mjs.map

;// ./node_modules/lucide-react/dist/esm/icons/lock.mjs


const lock_iconData = {
  name: "lock",
  size: 24,
  node: [
    ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
    ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
  ]
};
lock_iconData.node;
const Lock = createLucideIcon(lock_iconData);


//# sourceMappingURL=lock.mjs.map

;// ./node_modules/lucide-react/dist/esm/icons/lock-open.mjs


const lock_open_iconData = {
  name: "lock-open",
  size: 24,
  node: [
    ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
    ["path", { d: "M7 11V7a5 5 0 0 1 9.9-1", key: "1mm8w8" }]
  ],
  aliases: ["unlock"]
};
lock_open_iconData.node;
const LockOpen = createLucideIcon(lock_open_iconData);


//# sourceMappingURL=lock-open.mjs.map

;// ./node_modules/lucide-react/dist/esm/icons/ungroup.mjs


const ungroup_iconData = {
  name: "ungroup",
  size: 24,
  node: [
    ["rect", { x: "11", y: "14", width: "10", height: "7", rx: "2", key: "nfm8rk" }],
    ["rect", { x: "3", y: "3", width: "10", height: "7", rx: "2", key: "1ljebb" }]
  ]
};
ungroup_iconData.node;
const Ungroup = createLucideIcon(ungroup_iconData);


//# sourceMappingURL=ungroup.mjs.map

;// ./node_modules/lucide-react/dist/esm/icons/play.mjs


const play_iconData = {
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
play_iconData.node;
const Play = createLucideIcon(play_iconData);


//# sourceMappingURL=play.mjs.map

;// ./node_modules/lucide-react/dist/esm/icons/rotate-ccw.mjs


const rotate_ccw_iconData = {
  name: "rotate-ccw",
  size: 24,
  node: [
    ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
    ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
  ]
};
rotate_ccw_iconData.node;
const RotateCcw = createLucideIcon(rotate_ccw_iconData);


//# sourceMappingURL=rotate-ccw.mjs.map

;// ./node_modules/lucide-react/dist/esm/icons/keyboard.mjs


const keyboard_iconData = {
  name: "keyboard",
  size: 24,
  node: [
    ["path", { d: "M10 8h.01", key: "1r9ogq" }],
    ["path", { d: "M12 12h.01", key: "1mp3jc" }],
    ["path", { d: "M14 8h.01", key: "1primd" }],
    ["path", { d: "M16 12h.01", key: "1l6xoz" }],
    ["path", { d: "M18 8h.01", key: "emo2bl" }],
    ["path", { d: "M6 8h.01", key: "x9i8wu" }],
    ["path", { d: "M7 16h10", key: "wp8him" }],
    ["path", { d: "M8 12h.01", key: "czm47f" }],
    ["rect", { width: "20", height: "16", x: "2", y: "4", rx: "2", key: "18n3k1" }]
  ]
};
keyboard_iconData.node;
const Keyboard = createLucideIcon(keyboard_iconData);


//# sourceMappingURL=keyboard.mjs.map

;// ./src/admin/editor/editorState.ts
// State helpers for the slider editor: undo / redo history, immutable updates by path, and the
// colour tools (palette of colours in use, palettes generated from one colour).


const HISTORY = 100;
/** Changes with the same key within this time are one undo step (typing, dragging). */
const MERGE_MS = 900;
function useHistory(initial) {
  const [state, setState] = (0,external_wp_element_namespaceObject.useState)({
    doc: initial,
    past: [],
    future: [],
    key: null,
    at: 0
  });
  const change = (0,external_wp_element_namespaceObject.useCallback)((next, key) => setState(current => {
    const doc = typeof next === 'function' ? next(current.doc) : next;
    if (doc === current.doc) return current;
    const now = Date.now();
    const merge = key && key === current.key && now - current.at < MERGE_MS;
    return {
      doc,
      past: merge ? current.past : [...current.past, current.doc].slice(-HISTORY),
      future: [],
      key: key ?? null,
      at: now
    };
  }), []);
  const undo = (0,external_wp_element_namespaceObject.useCallback)(() => setState(current => current.past.length ? {
    doc: current.past[current.past.length - 1],
    past: current.past.slice(0, -1),
    future: [current.doc, ...current.future],
    key: null,
    at: 0
  } : current), []);
  const redo = (0,external_wp_element_namespaceObject.useCallback)(() => setState(current => current.future.length ? {
    doc: current.future[0],
    past: [...current.past, current.doc],
    future: current.future.slice(1),
    key: null,
    at: 0
  } : current), []);
  const reset = (0,external_wp_element_namespaceObject.useCallback)(doc => setState({
    doc,
    past: [],
    future: [],
    key: null,
    at: 0
  }), []);
  return {
    doc: state.doc,
    change,
    undo,
    redo,
    reset,
    canUndo: state.past.length > 0,
    canRedo: state.future.length > 0
  };
}
const isEmpty = value => value && typeof value === 'object' && !Array.isArray(value) && !Object.keys(value).length;

/** Returns a copy of `target` with `value` at `path` (undefined removes it, and empty objects left behind). */
function setIn(target, path, value) {
  if (!path.length) return value;
  const [head, ...rest] = path;
  const source = target ?? (typeof head === 'number' ? [] : {});
  const copy = Array.isArray(source) ? [...source] : {
    ...source
  };
  const next = setIn(source[head], rest, value);
  if (next === undefined || isEmpty(next)) delete copy[head];else copy[head] = next;
  return copy;
}
const getIn = (target, path) => path.reduce((value, key) => value && typeof value === 'object' ? value[key] : undefined, target);
const mapSlide = (doc, slideId, fn) => ({
  ...doc,
  slides: doc.slides.map(slide => slide.id === slideId ? fn(slide) : slide)
});
const mapLayer = (doc, layerId, fn) => ({
  ...doc,
  slides: doc.slides.map(slide => slide.layers.some(layer => layer.id === layerId) ? {
    ...slide,
    layers: slide.layers.map(layer => layer.id === layerId ? fn(layer) : layer)
  } : slide)
});
const cloneLayer = layer => ({
  ...structuredClone(layer),
  id: newId('ly')
});
/** A copy with new ids; grouped layers point at their group's new id. */
const cloneSlide = slide => {
  const ids = new Map(slide.layers.map(layer => [layer.id, newId('ly')]));
  return {
    ...structuredClone(slide),
    id: newId('sl'),
    layers: slide.layers.map(layer => ({
      ...structuredClone(layer),
      id: ids.get(layer.id),
      ...(layer.group && {
        group: ids.get(layer.group) ?? layer.group
      })
    }))
  };
};
function moveItem(list, from, to) {
  if (from === to || from < 0 || to < 0 || from >= list.length || to >= list.length) return list;
  const next = [...list];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
}

// ---- Colours ----

const HEX6 = /^#([0-9a-f]{6})$/i;

/** Every #rrggbb colour the slider uses, most used first (the "in this carousel" palette). */
function usedColors(doc) {
  const counts = new Map();
  const visit = value => {
    if (typeof value === 'string') {
      if (HEX6.test(value)) counts.set(value.toLowerCase(), (counts.get(value.toLowerCase()) ?? 0) + 1);
      return;
    }
    if (value && typeof value === 'object') Object.values(value).forEach(visit);
  };
  visit(doc);
  return [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([color]) => color).slice(0, 12);
}
function toHsl(hex) {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16 & 255) / 255;
  const g = (n >> 8 & 255) / 255;
  const b = (n & 255) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  const h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h * 60, s, l];
}
function fromHsl(h, s, l) {
  const hue = (h % 360 + 360) % 360;
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(hue / 60 % 2 - 1));
  const m = l - c / 2;
  const [r, g, b] = hue < 60 ? [c, x, 0] : hue < 120 ? [x, c, 0] : hue < 180 ? [0, c, x] : hue < 240 ? [0, x, c] : hue < 300 ? [x, 0, c] : [c, 0, x];
  return `#${[r, g, b].map(v => Math.round((v + m) * 255).toString(16).padStart(2, '0')).join('')}`;
}

/** A palette built from one colour: darker and lighter shades, its complement and two neighbours. */
function paletteFrom(hex) {
  if (!HEX6.test(hex)) return [];
  const [h, s, l] = toHsl(hex);
  const clamp = v => Math.min(0.95, Math.max(0.05, v));
  return [fromHsl(h, s, clamp(l - 0.3)), fromHsl(h, s, clamp(l - 0.15)), hex.toLowerCase(), fromHsl(h, s, clamp(l + 0.18)), fromHsl(h, s * 0.4, 0.94), fromHsl(h + 180, s, l), fromHsl(h + 30, s, l), fromHsl(h - 30, s, l)];
}
;// ./src/admin/editor/groups.ts
// Layer groups in the slider editor: grouping, ungrouping and moving a layer in or out of a
// group. A grouped layer's position and size are % of its group's box (includes/class-mdscene-schema.php, `group`), so
// every move between the layer area and a group converts them, screen size by screen size, and the
// layer stays exactly where it was on the stage.


/** A box in % of the layer area (or of a group), measured from the left and the top. */

const groups_round = (value, min, max) => Math.min(max, Math.max(min, Math.round(value * 100) / 100));

/** The group's box at one screen size, from the left and the top of the area. */
function frameAt(group, bp) {
  const p = byDevice(group.position, bp) ?? {
    x: 0,
    y: 0
  };
  const s = byDevice(group.size, bp) ?? {};
  const w = s.w ?? 100;
  const h = s.h ?? 100;
  return {
    l: p.anchorX === 'right' ? 100 - p.x - w : p.x,
    t: p.anchorY === 'bottom' ? 100 - p.y - h : p.y,
    w,
    h
  };
}

/** Screen sizes where the layer or the group has a value of its own (the others inherit the result). */
const sizesOf = (...values) => BREAKPOINTS.filter(bp => values.some(value => value?.[bp] !== undefined));

/** Rewrites a layer's positions and sizes from one frame to another: into a group (`inward`) or out to the area. */
function convert(layer, group, inward) {
  const position = {};
  for (const bp of sizesOf(layer.position, group.position, group.size)) {
    const p = byDevice(layer.position, bp);
    if (!p) continue;
    const f = frameAt(group, bp);
    // The group's far edges, for values measured from the right or the bottom.
    const gx = p.anchorX === 'right' ? 100 - f.l - f.w : f.l;
    const gy = p.anchorY === 'bottom' ? 100 - f.t - f.h : f.t;
    const x = inward ? (p.x - gx) * 100 / f.w : gx + p.x * f.w / 100;
    const y = inward ? (p.y - gy) * 100 / f.h : gy + p.y * f.h / 100;
    position[bp] = {
      ...p,
      x: groups_round(x, -50, 150),
      y: groups_round(y, -50, 150)
    };
  }
  let size;
  if (layer.size) {
    size = {};
    for (const bp of sizesOf(layer.size, group.position, group.size)) {
      const s = byDevice(layer.size, bp);
      if (!s || s.w === undefined && s.h === undefined) continue;
      const f = frameAt(group, bp);
      const scale = (value, side) => value === undefined ? undefined : groups_round(inward ? value * 100 / side : value * side / 100, 1, 200);
      size[bp] = {
        ...(s.w !== undefined && {
          w: scale(s.w, f.w)
        }),
        ...(s.h !== undefined && {
          h: scale(s.h, f.h)
        })
      };
    }
  }
  const next = {
    ...layer,
    position,
    ...(size && {
      size
    })
  };
  if (inward) next.group = group.id;else delete next.group;
  return next;
}
const isGroup = layer => layer?.type === 'group';
const parentOf = (slide, layer) => layer?.group ? slide.layers.find(item => item.id === layer.group && item.type === 'group') ?? null : null;

/**
 * Puts `ids` (layers drawn in the area, not groups) in a new group sized to `box`, their bounds on
 * the stage. The group takes the place of the front-most of them.
 */
function groupLayers(slide, ids, box) {
  const members = slide.layers.filter(layer => ids.includes(layer.id) && !layer.group && layer.type !== 'group');
  if (!members.length) return null;
  const group = {
    id: newId('ly'),
    type: 'group',
    label: 'Group',
    position: {
      desktop: {
        x: groups_round(box.left, -50, 150),
        y: groups_round(box.top, -50, 150)
      }
    },
    size: {
      desktop: {
        w: groups_round(Math.max(1, box.width), 1, 200),
        h: groups_round(Math.max(1, box.height), 1, 200)
      }
    }
  };
  const inside = members.map(layer => convert(layer, group, true));
  const last = slide.layers.indexOf(members[members.length - 1]);
  const layers = [];
  slide.layers.forEach((layer, i) => {
    if (!members.includes(layer)) layers.push(layer);
    if (i === last) layers.push(group, ...inside);
  });
  return {
    slide: {
      ...slide,
      layers
    },
    groupId: group.id
  };
}

/** Takes a group's layers back out to the area, where the group was, and removes the group. */
function ungroupLayers(slide, groupId) {
  const group = slide.layers.find(layer => layer.id === groupId && layer.type === 'group');
  if (!group) return slide;
  const freed = slide.layers.filter(layer => layer.group === groupId).map(layer => convert(layer, group, false));
  const layers = [];
  for (const layer of slide.layers) {
    if (layer.id === groupId) layers.push(...freed);else if (layer.group !== groupId) layers.push(layer);
  }
  return {
    ...slide,
    layers
  };
}

/** Moves a layer into a group (front-most in it), or out to the area (`groupId` null), keeping it in place. */
function setLayerGroup(slide, layerId, groupId) {
  const layer = slide.layers.find(item => item.id === layerId);
  if (!layer || layer.type === 'group' || (layer.group ?? null) === groupId) return slide;
  const target = groupId ? slide.layers.find(item => item.id === groupId && item.type === 'group') : null;
  if (groupId && !target) return slide;
  const from = parentOf(slide, layer);
  let moved = from ? convert(layer, from, false) : layer;
  if (target) moved = convert(moved, target, true);
  const rest = slide.layers.filter(item => item.id !== layerId);
  // Into a group: after its front-most layer. Out of one: just in front of the group.
  const anchor = target ? Math.max(rest.findIndex(item => item.id === target.id), ...rest.map((item, i) => item.group === target.id ? i : -1)) : rest.findIndex(item => item.id === from?.id);
  rest.splice(anchor + 1, 0, moved);
  return {
    ...slide,
    layers: rest
  };
}

/** A copy of a group and its layers (new ids), placed in front of the original. */
function duplicateGroup(slide, groupId) {
  const group = slide.layers.find(layer => layer.id === groupId && layer.type === 'group');
  if (!group) return null;
  const nudge = layer => ({
    ...layer,
    position: Object.fromEntries(Object.entries(layer.position).map(([bp, p]) => [bp, p && {
      ...p,
      x: Math.min(150, p.x + 2),
      y: Math.min(150, p.y + 2)
    }]))
  });
  const copy = {
    ...nudge(structuredClone(group)),
    id: newId('ly')
  };
  const children = slide.layers.filter(layer => layer.group === groupId).map(layer => ({
    ...structuredClone(layer),
    id: newId('ly'),
    group: copy.id
  }));
  const last = Math.max(...slide.layers.map((layer, i) => layer.id === groupId || layer.group === groupId ? i : -1));
  const layers = [...slide.layers];
  layers.splice(last + 1, 0, copy, ...children);
  return {
    slide: {
      ...slide,
      layers
    },
    groupId: copy.id
  };
}

/**
 * Swaps a layer with the next one drawn in front (`dir` 1) or behind (-1) it among the layers that
 * share its parent: the area's own layers, or one group's.
 */
function moveAmongSiblings(slide, layerId, dir) {
  const layer = slide.layers.find(item => item.id === layerId);
  if (!layer) return slide;
  const parent = parentOf(slide, layer)?.id ?? null;
  const siblings = slide.layers.map((item, i) => ({
    item,
    i
  })).filter(({
    item
  }) => (parentOf(slide, item)?.id ?? null) === parent);
  const at = siblings.findIndex(({
    item
  }) => item.id === layerId);
  const other = siblings[at + dir];
  if (!other) return slide;
  const layers = [...slide.layers];
  [layers[siblings[at].i], layers[other.i]] = [layers[other.i], layers[siblings[at].i]];
  return {
    ...slide,
    layers
  };
}

/** Whether a layer can move further front (`dir` 1) or back (-1) among its siblings. */
function canMove(slide, layerId, dir) {
  return moveAmongSiblings(slide, layerId, dir) !== slide;
}
;// ./node_modules/lucide-react/dist/esm/icons/pipette.mjs


const pipette_iconData = {
  name: "pipette",
  size: 24,
  node: [
    [
      "path",
      {
        d: "m12 9-8.414 8.414A2 2 0 0 0 3 18.828v1.344a2 2 0 0 1-.586 1.414A2 2 0 0 1 3.828 21h1.344a2 2 0 0 0 1.414-.586L15 12",
        key: "1y3wsu"
      }
    ],
    [
      "path",
      {
        d: "m18 9 .4.4a1 1 0 1 1-3 3l-3.8-3.8a1 1 0 1 1 3-3l.4.4 3.4-3.4a1 1 0 1 1 3 3z",
        key: "110lr1"
      }
    ],
    ["path", { d: "m2 22 .414-.414", key: "jhxm08" }]
  ]
};
pipette_iconData.node;
const Pipette = createLucideIcon(pipette_iconData);


//# sourceMappingURL=pipette.mjs.map

;// ./node_modules/lucide-react/dist/esm/icons/image-plus.mjs


const image_plus_iconData = {
  name: "image-plus",
  size: 24,
  node: [
    ["path", { d: "M16 5h6", key: "1vod17" }],
    ["path", { d: "M19 2v6", key: "4bpg5p" }],
    ["path", { d: "M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5", key: "1ue2ih" }],
    ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }],
    ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }]
  ]
};
image_plus_iconData.node;
const ImagePlus = createLucideIcon(image_plus_iconData);


//# sourceMappingURL=image-plus.mjs.map

;// ./src/admin/editor/names.ts
// Names the editor shows for layers and option values.

const layerTypeName = type => ({
  heading: (0,external_wp_i18n_namespaceObject.__)('Heading', 'merck-del-moro-scene-slider'),
  text: (0,external_wp_i18n_namespaceObject.__)('Text', 'merck-del-moro-scene-slider'),
  button: (0,external_wp_i18n_namespaceObject.__)('Button', 'merck-del-moro-scene-slider'),
  image: (0,external_wp_i18n_namespaceObject.__)('Image', 'merck-del-moro-scene-slider'),
  shape: (0,external_wp_i18n_namespaceObject.__)('Shape', 'merck-del-moro-scene-slider'),
  icon: (0,external_wp_i18n_namespaceObject.__)('Icon', 'merck-del-moro-scene-slider'),
  group: (0,external_wp_i18n_namespaceObject.__)('Group', 'merck-del-moro-scene-slider')
})[type] ?? type;

/** The layer's own name, its first words, or its type. */
const layerName = layer => layer.label || layer.text?.replace(/\*/g, '').split('\n')[0].slice(0, 32) || layerTypeName(layer.type);

/** Translated names of the effect, easing and other option values (camelCase keys). */
function optionName(value) {
  const names = {
    none: (0,external_wp_i18n_namespaceObject.__)('None', 'merck-del-moro-scene-slider'),
    fade: (0,external_wp_i18n_namespaceObject.__)('Fade', 'merck-del-moro-scene-slider'),
    slideUp: (0,external_wp_i18n_namespaceObject.__)('Slide up', 'merck-del-moro-scene-slider'),
    slideDown: (0,external_wp_i18n_namespaceObject.__)('Slide down', 'merck-del-moro-scene-slider'),
    slideLeft: (0,external_wp_i18n_namespaceObject.__)('Slide left', 'merck-del-moro-scene-slider'),
    slideRight: (0,external_wp_i18n_namespaceObject.__)('Slide right', 'merck-del-moro-scene-slider'),
    zoomIn: (0,external_wp_i18n_namespaceObject.__)('Zoom in', 'merck-del-moro-scene-slider'),
    zoomOut: (0,external_wp_i18n_namespaceObject.__)('Zoom out', 'merck-del-moro-scene-slider'),
    rotateIn: (0,external_wp_i18n_namespaceObject.__)('Rotate in', 'merck-del-moro-scene-slider'),
    flipX: (0,external_wp_i18n_namespaceObject.__)('Flip horizontally', 'merck-del-moro-scene-slider'),
    flipY: (0,external_wp_i18n_namespaceObject.__)('Flip vertically', 'merck-del-moro-scene-slider'),
    blurIn: (0,external_wp_i18n_namespaceObject.__)('Blur in', 'merck-del-moro-scene-slider'),
    blurOut: (0,external_wp_i18n_namespaceObject.__)('Blur out', 'merck-del-moro-scene-slider'),
    maskUp: (0,external_wp_i18n_namespaceObject.__)('Reveal upwards', 'merck-del-moro-scene-slider'),
    maskLeft: (0,external_wp_i18n_namespaceObject.__)('Reveal to the left', 'merck-del-moro-scene-slider'),
    pulse: (0,external_wp_i18n_namespaceObject.__)('Pulse', 'merck-del-moro-scene-slider'),
    float: (0,external_wp_i18n_namespaceObject.__)('Float', 'merck-del-moro-scene-slider'),
    wobble: (0,external_wp_i18n_namespaceObject.__)('Wobble', 'merck-del-moro-scene-slider'),
    spin: (0,external_wp_i18n_namespaceObject.__)('Spin', 'merck-del-moro-scene-slider'),
    bounce: (0,external_wp_i18n_namespaceObject.__)('Bounce', 'merck-del-moro-scene-slider'),
    glow: (0,external_wp_i18n_namespaceObject.__)('Glow', 'merck-del-moro-scene-slider'),
    linear: (0,external_wp_i18n_namespaceObject.__)('Linear', 'merck-del-moro-scene-slider'),
    ease: (0,external_wp_i18n_namespaceObject.__)('Ease', 'merck-del-moro-scene-slider'),
    easeIn: (0,external_wp_i18n_namespaceObject.__)('Ease in', 'merck-del-moro-scene-slider'),
    easeOut: (0,external_wp_i18n_namespaceObject.__)('Ease out', 'merck-del-moro-scene-slider'),
    easeInOut: (0,external_wp_i18n_namespaceObject.__)('Ease in and out', 'merck-del-moro-scene-slider'),
    backOut: (0,external_wp_i18n_namespaceObject.__)('Overshoot', 'merck-del-moro-scene-slider'),
    expoOut: (0,external_wp_i18n_namespaceObject.__)('Fast then slow', 'merck-del-moro-scene-slider'),
    slide: (0,external_wp_i18n_namespaceObject.__)('Slide', 'merck-del-moro-scene-slider'),
    zoom: (0,external_wp_i18n_namespaceObject.__)('Zoom', 'merck-del-moro-scene-slider'),
    parallax: (0,external_wp_i18n_namespaceObject.__)('Parallax', 'merck-del-moro-scene-slider'),
    flip: (0,external_wp_i18n_namespaceObject.__)('Flip', 'merck-del-moro-scene-slider'),
    round: (0,external_wp_i18n_namespaceObject.__)('Round', 'merck-del-moro-scene-slider'),
    square: (0,external_wp_i18n_namespaceObject.__)('Square', 'merck-del-moro-scene-slider'),
    minimal: (0,external_wp_i18n_namespaceObject.__)('Minimal', 'merck-del-moro-scene-slider'),
    dots: (0,external_wp_i18n_namespaceObject.__)('Dots', 'merck-del-moro-scene-slider'),
    lines: (0,external_wp_i18n_namespaceObject.__)('Lines', 'merck-del-moro-scene-slider'),
    numbers: (0,external_wp_i18n_namespaceObject.__)('Numbers', 'merck-del-moro-scene-slider'),
    sm: (0,external_wp_i18n_namespaceObject.__)('Small', 'merck-del-moro-scene-slider'),
    md: (0,external_wp_i18n_namespaceObject.__)('Medium', 'merck-del-moro-scene-slider'),
    lg: (0,external_wp_i18n_namespaceObject.__)('Large', 'merck-del-moro-scene-slider'),
    left: (0,external_wp_i18n_namespaceObject.__)('Left', 'merck-del-moro-scene-slider'),
    center: (0,external_wp_i18n_namespaceObject.__)('Centre', 'merck-del-moro-scene-slider'),
    right: (0,external_wp_i18n_namespaceObject.__)('Right', 'merck-del-moro-scene-slider'),
    top: (0,external_wp_i18n_namespaceObject.__)('Top', 'merck-del-moro-scene-slider'),
    bottom: (0,external_wp_i18n_namespaceObject.__)('Bottom', 'merck-del-moro-scene-slider'),
    uppercase: (0,external_wp_i18n_namespaceObject.__)('UPPERCASE', 'merck-del-moro-scene-slider'),
    lowercase: (0,external_wp_i18n_namespaceObject.__)('lowercase', 'merck-del-moro-scene-slider'),
    capitalize: (0,external_wp_i18n_namespaceObject.__)('Capitalise Each Word', 'merck-del-moro-scene-slider'),
    desktop: (0,external_wp_i18n_namespaceObject.__)('Desktop', 'merck-del-moro-scene-slider'),
    laptop: (0,external_wp_i18n_namespaceObject.__)('Laptop', 'merck-del-moro-scene-slider'),
    tablet: (0,external_wp_i18n_namespaceObject.__)('Tablet', 'merck-del-moro-scene-slider'),
    mobile: (0,external_wp_i18n_namespaceObject.__)('Phone', 'merck-del-moro-scene-slider')
  };
  return names[value] ?? value.charAt(0).toUpperCase() + value.slice(1).replace(/([A-Z])/g, ' $1').toLowerCase();
}
;// ./src/admin/editor/Inspector.tsx
// The editor's right panel: the selected layer (content, position, style, animation), the selected
// slide (background, timing, link) and the slider (type, size, autoplay, navigation, scroll
// effects). Per-device values edit the screen size being previewed and show the inherited value as
// a placeholder.









const DEVICE_ICON = {
  desktop: Monitor,
  laptop: Laptop,
  tablet: Tablet,
  mobile: Smartphone
};
const opts = values => values.map(value => ({
  value,
  label: optionName(value)
}));

// ---------------------------------------------------------------------------------------------
// Field kit
// ---------------------------------------------------------------------------------------------

function Row({
  label,
  children,
  help,
  device,
  onReset
}) {
  const Icon = device ? DEVICE_ICON[device] : null;
  return /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
    className: "mdsc-field",
    children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
      className: "mdsc-field-label",
      children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("span", {
        children: label
      }), Icon && device && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("span", {
        className: "mdsc-device-badge",
        title: (0,external_wp_i18n_namespaceObject.sprintf)((0,external_wp_i18n_namespaceObject.__)('Editing the %s value', 'merck-del-moro-scene-slider'), optionName(device)),
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Icon, {
          size: 11,
          "aria-hidden": "true"
        })
      }), onReset && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("button", {
        type: "button",
        className: "mdsc-icon-btn is-xs mdsc-reset",
        onClick: onReset,
        title: (0,external_wp_i18n_namespaceObject.__)('Use the inherited value', 'merck-del-moro-scene-slider'),
        "aria-label": (0,external_wp_i18n_namespaceObject.__)('Use the inherited value', 'merck-del-moro-scene-slider'),
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(RotateCcw, {
          size: 11
        })
      })]
    }), children, help && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("p", {
      className: "mdsc-help",
      children: help
    })]
  });
}
function Num({
  value,
  onChange,
  min,
  max,
  step = 1,
  unit,
  placeholder,
  slider = true,
  label
}) {
  const [text, setText] = (0,external_wp_element_namespaceObject.useState)(value === undefined ? '' : String(value));
  (0,external_wp_element_namespaceObject.useEffect)(() => {
    setText(value === undefined ? '' : String(value));
  }, [value]);
  const commit = raw => {
    setText(raw);
    if (raw.trim() === '') {
      onChange(undefined);
      return;
    }
    const number = Number(raw);
    if (Number.isFinite(number)) onChange(Math.min(max, Math.max(min, number)));
  };
  return /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
    className: `mdsc-number${slider ? ' has-range' : ''}`,
    children: [slider && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("input", {
      type: "range",
      min: min,
      max: max,
      step: step,
      value: value ?? placeholder ?? min,
      onChange: event => commit(event.target.value),
      "aria-hidden": "true",
      tabIndex: -1
    }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("span", {
      className: "mdsc-number-box",
      children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("input", {
        className: "mdsc-input",
        type: "number",
        inputMode: "decimal",
        min: min,
        max: max,
        step: step,
        value: text,
        placeholder: placeholder === undefined ? '' : String(placeholder),
        onChange: event => commit(event.target.value),
        "aria-label": label
      }), unit && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("span", {
        className: "mdsc-unit",
        children: unit
      })]
    })]
  });
}
function Select({
  value,
  onChange,
  options,
  empty,
  label
}) {
  return /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("select", {
    className: "mdsc-input",
    value: value ?? '',
    onChange: event => onChange(event.target.value || undefined),
    "aria-label": label,
    children: [empty !== undefined && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("option", {
      value: "",
      children: empty
    }), options.map(option => /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("option", {
      value: option.value,
      children: option.label
    }, option.value))]
  });
}
function Toggle({
  label,
  checked,
  onChange,
  help
}) {
  return /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("label", {
    className: "mdsc-toggle",
    children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("input", {
      type: "checkbox",
      checked: checked,
      onChange: event => onChange(event.target.checked)
    }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("span", {
      className: "mdsc-toggle-track",
      "aria-hidden": "true"
    }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("span", {
      className: "mdsc-toggle-text",
      children: [label, help && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("small", {
        children: help
      })]
    })]
  });
}
/** The swatch colour of a stored value: hex, transparent, or a theme preset. */
const swatch = value => {
  if (!value) return undefined;
  if (value.startsWith('theme:')) return env.colors.find(item => item.slug === value.slice(6))?.color ?? `var(--wp--preset--color--${value.slice(6)})`;
  return value;
};

/**
 * Holds back a fast stream of values (dragging in the browser's colour picker) to one per frame:
 * `draft` is the newest value, for showing at once. Each value goes to the handler it was made for,
 * and the last one is never lost, even when the field goes away first.
 */
function useFrameCommit(onChange) {
  const [draft, setDraft] = (0,external_wp_element_namespaceObject.useState)(undefined);
  const pending = (0,external_wp_element_namespaceObject.useRef)(null);
  const frame = (0,external_wp_element_namespaceObject.useRef)(0);
  const flush = () => {
    cancelAnimationFrame(frame.current);
    frame.current = 0;
    const run = pending.current;
    pending.current = null;
    run?.();
  };
  const push = value => {
    setDraft(value);
    pending.current = () => {
      onChange(value);
      setDraft(undefined);
    };
    if (!frame.current) frame.current = requestAnimationFrame(flush);
  };
  (0,external_wp_element_namespaceObject.useEffect)(() => flush, []); // eslint-disable-line react-hooks/exhaustive-deps
  return {
    draft,
    push
  };
}

/**
 * A colour: hex, the eyedropper (where the browser has one), the theme's palette (stored as
 * theme:<slug>, so it follows the theme), the slider's colours and a palette made from this one.
 */
function ColorField({
  value: stored,
  onChange,
  doc
}) {
  const [open, setOpen] = (0,external_wp_element_namespaceObject.useState)(false);
  const {
    draft,
    push
  } = useFrameCommit(onChange);
  const value = draft ?? stored;
  const isHex = Boolean(value && /^#[0-9a-fA-F]{6}$/.test(value));
  const theme = value?.startsWith('theme:') ? env.colors.find(item => item.slug === value.slice(6)) : undefined;
  const Dropper = window.EyeDropper;
  const pick = async () => {
    if (!Dropper) return;
    try {
      const result = await new Dropper().open();
      onChange(result.sRGBHex.slice(0, 7));
    } catch {/* cancelled */}
  };
  const used = open ? usedColors(doc).filter(color => !color.startsWith('theme:')) : [];
  const generated = open && isHex ? paletteFrom(value) : [];
  return /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
    className: "mdsc-color",
    children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
      className: "mdsc-color-row",
      children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("span", {
        className: `mdsc-color-chip${value === 'transparent' ? ' is-clear' : ''}`,
        style: {
          background: value === 'transparent' ? undefined : swatch(value)
        },
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("input", {
          type: "color",
          value: isHex ? value : '#000000',
          onChange: event => push(event.target.value),
          "aria-label": (0,external_wp_i18n_namespaceObject.__)('Pick a colour', 'merck-del-moro-scene-slider')
        })
      }), theme ? /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("button", {
        type: "button",
        className: "mdsc-input mdsc-color-theme",
        onClick: () => setOpen(true),
        title: value,
        children: [theme.name, /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("small", {
          children: (0,external_wp_i18n_namespaceObject.__)('theme', 'merck-del-moro-scene-slider')
        })]
      }) : /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("input", {
        className: "mdsc-input",
        value: value ?? '',
        placeholder: "#1a1a1a",
        maxLength: 46,
        onChange: event => onChange(event.target.value.trim() || undefined),
        "aria-label": (0,external_wp_i18n_namespaceObject.__)('Colour value', 'merck-del-moro-scene-slider')
      }), Dropper && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("button", {
        type: "button",
        className: "mdsc-icon-btn is-xs",
        onClick: () => void pick(),
        title: (0,external_wp_i18n_namespaceObject.__)('Pick a colour from the screen', 'merck-del-moro-scene-slider'),
        "aria-label": (0,external_wp_i18n_namespaceObject.__)('Pick a colour from the screen', 'merck-del-moro-scene-slider'),
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Pipette, {
          size: 13
        })
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("button", {
        type: "button",
        className: `mdsc-icon-btn is-xs${open ? ' is-on' : ''}`,
        onClick: () => setOpen(!open),
        title: (0,external_wp_i18n_namespaceObject.__)('Palettes', 'merck-del-moro-scene-slider'),
        "aria-label": (0,external_wp_i18n_namespaceObject.__)('Palettes', 'merck-del-moro-scene-slider'),
        "aria-expanded": open,
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("span", {
          className: "mdsc-swatch-icon",
          "aria-hidden": "true"
        })
      }), value && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("button", {
        type: "button",
        className: "mdsc-icon-btn is-xs",
        onClick: () => onChange(undefined),
        title: (0,external_wp_i18n_namespaceObject.__)('Clear', 'merck-del-moro-scene-slider'),
        "aria-label": (0,external_wp_i18n_namespaceObject.__)('Clear', 'merck-del-moro-scene-slider'),
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(X, {
          size: 12
        })
      })]
    }), open && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
      className: "mdsc-palettes",
      children: [env.colors.length > 0 && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)(external_ReactJSXRuntime_namespaceObject.Fragment, {
        children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("small", {
          children: (0,external_wp_i18n_namespaceObject.__)('Theme palette', 'merck-del-moro-scene-slider')
        }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("div", {
          className: "mdsc-swatches",
          children: env.colors.map(item => /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("button", {
            type: "button",
            className: value === `theme:${item.slug}` ? 'is-on' : '',
            style: {
              background: item.color
            },
            title: `${item.name} (${(0,external_wp_i18n_namespaceObject.__)('follows the theme', 'merck-del-moro-scene-slider')})`,
            "aria-label": item.name,
            onClick: () => onChange(`theme:${item.slug}`)
          }, item.slug))
        })]
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("small", {
        children: (0,external_wp_i18n_namespaceObject.__)('In this slider', 'merck-del-moro-scene-slider')
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
        className: "mdsc-swatches",
        children: [used.map(color => /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("button", {
          type: "button",
          style: {
            background: color
          },
          title: color,
          "aria-label": color,
          onClick: () => onChange(color)
        }, color)), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("button", {
          type: "button",
          title: (0,external_wp_i18n_namespaceObject.__)('Transparent', 'merck-del-moro-scene-slider'),
          "aria-label": (0,external_wp_i18n_namespaceObject.__)('Transparent', 'merck-del-moro-scene-slider'),
          className: "is-clear",
          onClick: () => onChange('transparent')
        })]
      }), generated.length > 0 && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)(external_ReactJSXRuntime_namespaceObject.Fragment, {
        children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("small", {
          children: (0,external_wp_i18n_namespaceObject.__)('Made from this colour', 'merck-del-moro-scene-slider')
        }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("div", {
          className: "mdsc-swatches",
          children: generated.map((color, i) => /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("button", {
            type: "button",
            style: {
              background: color
            },
            title: color,
            "aria-label": color,
            onClick: () => onChange(color)
          }, `${color}${i}`))
        })]
      })]
    })]
  });
}

/** An image or video: the media library, or any http(s) address. */
function MediaField({
  value,
  onChange,
  kind = 'image',
  onAlt
}) {
  const choose = async () => {
    const file = await pickMedia(kind);
    if (file) {
      onChange(file.url);
      if (file.alt && onAlt) onAlt(file.alt);
    }
  };
  return /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
    className: "mdsc-media",
    children: [value && kind === 'image' && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("button", {
      type: "button",
      className: "mdsc-media-thumb",
      onClick: () => void choose(),
      title: (0,external_wp_i18n_namespaceObject.__)('Replace', 'merck-del-moro-scene-slider'),
      children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("img", {
        src: value,
        alt: ""
      })
    }), value && kind === 'video' && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("video", {
      className: "mdsc-media-thumb",
      src: value,
      muted: true,
      preload: "metadata"
    }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
      className: "mdsc-media-row",
      children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("input", {
        className: "mdsc-input",
        value: value ?? '',
        placeholder: kind === 'video' ? 'https://….mp4' : 'https://…',
        onChange: event => onChange(event.target.value.trim() || undefined),
        "aria-label": kind === 'video' ? (0,external_wp_i18n_namespaceObject.__)('Video address', 'merck-del-moro-scene-slider') : (0,external_wp_i18n_namespaceObject.__)('Image address', 'merck-del-moro-scene-slider')
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("button", {
        type: "button",
        className: "mdsc-btn is-sm",
        onClick: () => void choose(),
        children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(ImagePlus, {
          size: 14,
          "aria-hidden": "true"
        }), " ", (0,external_wp_i18n_namespaceObject.__)('Library', 'merck-del-moro-scene-slider')]
      })]
    })]
  });
}

/** One of the bundled icons, drawn from its outline. */
function Glyph({
  name,
  size = 16
}) {
  const node = ICONS[name];
  if (!node) return null;
  return (0,external_wp_element_namespaceObject.createElement)('svg', {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.75,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true
  }, node.map(([tag, attrs], i) => (0,external_wp_element_namespaceObject.createElement)(tag, {
    key: i,
    ...attrs
  })));
}
function IconPicker({
  value,
  onChange,
  allowNone
}) {
  const [query, setQuery] = (0,external_wp_element_namespaceObject.useState)('');
  const term = query.trim().toLowerCase();
  const names = term ? ICON_NAMES.filter(name => name.includes(term)) : ICON_NAMES;
  return /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
    className: "mdsc-icon-picker",
    children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("label", {
      className: "mdsc-search is-sm",
      children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Search, {
        size: 13,
        "aria-hidden": "true"
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("input", {
        type: "search",
        value: query,
        onChange: event => setQuery(event.target.value),
        placeholder: (0,external_wp_i18n_namespaceObject.__)('Find an icon', 'merck-del-moro-scene-slider'),
        "aria-label": (0,external_wp_i18n_namespaceObject.__)('Find an icon', 'merck-del-moro-scene-slider')
      })]
    }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
      className: "mdsc-icons",
      role: "listbox",
      "aria-label": (0,external_wp_i18n_namespaceObject.__)('Icons', 'merck-del-moro-scene-slider'),
      children: [allowNone && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("button", {
        type: "button",
        role: "option",
        "aria-selected": !value,
        className: `mdsc-icon-choice${!value ? ' is-on' : ''}`,
        onClick: () => onChange(undefined),
        title: (0,external_wp_i18n_namespaceObject.__)('None', 'merck-del-moro-scene-slider'),
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(X, {
          size: 14,
          "aria-hidden": "true"
        })
      }), names.map(name => /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("button", {
        type: "button",
        role: "option",
        "aria-selected": value === name,
        title: name,
        "aria-label": name,
        className: `mdsc-icon-choice${value === name ? ' is-on' : ''}`,
        onClick: () => onChange(name),
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Glyph, {
          name: name
        })
      }, name))]
    })]
  });
}
function Inspector_Group({
  title,
  children,
  initial = true
}) {
  const [open, setOpen] = (0,external_wp_element_namespaceObject.useState)(initial);
  return /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
    className: `mdsc-group${open ? ' is-open' : ''}`,
    children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("button", {
      type: "button",
      className: "mdsc-group-head",
      onClick: () => setOpen(!open),
      "aria-expanded": open,
      children: [open ? /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(ChevronDown, {
        size: 14,
        "aria-hidden": "true"
      }) : /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(ChevronRight, {
        size: 14,
        "aria-hidden": "true"
      }), " ", title]
    }), open && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("div", {
      className: "mdsc-group-body",
      children: children
    })]
  });
}

/** A per-device number: edits the previewed screen size, shows the inherited value. */
function DeviceNum({
  label,
  value,
  device,
  onChange,
  min,
  max,
  step,
  unit,
  help
}) {
  const own = value?.[device];
  const inherited = byDevice(value, device);
  return /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
    label: label,
    device: device,
    help: help,
    onReset: own !== undefined && device !== 'desktop' ? () => onChange(undefined) : undefined,
    children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Num, {
      value: own,
      placeholder: inherited,
      onChange: onChange,
      min: min,
      max: max,
      step: step,
      unit: unit,
      label: label
    })
  });
}

/** Two-way switch (left / right, top / bottom). */
function Segmented({
  value,
  options,
  onChange,
  label
}) {
  return /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("div", {
    className: "mdsc-seg",
    role: "radiogroup",
    "aria-label": label,
    children: options.map(([id, text]) => /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("button", {
      type: "button",
      role: "radio",
      "aria-checked": value === id,
      className: value === id ? 'is-on' : '',
      onClick: () => {
        if (value !== id) onChange(id);
      },
      children: text
    }, id))
  });
}

// ---------------------------------------------------------------------------------------------
// Panels
// ---------------------------------------------------------------------------------------------

function Inspector(props) {
  const {
    tab,
    setTab,
    layer
  } = props;
  const tabs = [['layer', (0,external_wp_i18n_namespaceObject.__)('Layer', 'merck-del-moro-scene-slider')], ['slide', (0,external_wp_i18n_namespaceObject.__)('Slide', 'merck-del-moro-scene-slider')], ['module', (0,external_wp_i18n_namespaceObject.__)('Slider', 'merck-del-moro-scene-slider')]];
  return /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("aside", {
    className: "mdsc-ed-inspector",
    children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("nav", {
      className: "mdsc-ed-tabs",
      role: "tablist",
      "aria-label": (0,external_wp_i18n_namespaceObject.__)('Settings', 'merck-del-moro-scene-slider'),
      children: tabs.map(([id, label]) => /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("button", {
        type: "button",
        role: "tab",
        "aria-selected": tab === id,
        className: tab === id ? 'is-on' : '',
        onClick: () => setTab(id),
        children: label
      }, id))
    }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
      className: "mdsc-ed-inspector-body",
      children: [tab === 'layer' && (layer ? /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(LayerPanel, {
        ...props,
        layer: layer
      }, layer.id) : /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("div", {
        className: "mdsc-ed-empty",
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("p", {
          children: (0,external_wp_i18n_namespaceObject.__)('Select a layer on the stage or in the layer list, or add one from the bar above the stage.', 'merck-del-moro-scene-slider')
        })
      })), tab === 'slide' && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(SlidePanel, {
        ...props
      }), tab === 'module' && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(ModulePanel, {
        ...props
      })]
    })]
  });
}
function LayerPanel({
  doc,
  device,
  slide,
  layer,
  layerBox,
  change,
  onDuplicateLayer,
  onDeleteLayer,
  onUngroup,
  onMoveToGroup,
  onSelectLayer
}) {
  const set = (path, value, key = path.join('.')) => change(current => mapLayer(current, layer.id, item => setIn(item, path, value)), `${layer.id}:${key}`);
  const get = path => getIn(layer, path);
  const position = byDevice(layer.position, device) ?? {
    x: 0,
    y: 0
  };
  const size = byDevice(layer.size, device) ?? {};
  const own = layer.position[device];
  const fromRight = position.anchorX === 'right';
  const fromBottom = position.anchorY === 'bottom';
  // Writes this screen size's own position (starting from the inherited one), keeping its anchors.
  const setPosition = patch => {
    const next = {
      ...position,
      ...own,
      ...patch
    };
    if (next.anchorX === 'left') delete next.anchorX;
    if (next.anchorY === 'top') delete next.anchorY;
    set(['position', device], next);
  };
  // Switching the side keeps the layer where it is: the new value is measured on the stage.
  const round = value => Math.min(150, Math.max(-50, Math.round(value * 10) / 10));
  const anchorX = side => setPosition({
    anchorX: side,
    ...(layerBox && {
      x: round(side === 'right' ? 100 - layerBox.left - layerBox.width : layerBox.left)
    })
  });
  const anchorY = side => setPosition({
    anchorY: side,
    ...(layerBox && {
      y: round(side === 'bottom' ? 100 - layerBox.top - layerBox.height : layerBox.top)
    })
  });
  const ownSize = layer.size?.[device];
  const textual = layer.type === 'heading' || layer.type === 'text' || layer.type === 'button';
  const actionKind = layer.action?.kind ?? 'none';
  const steps = layer.animation?.steps ?? [];
  const visibility = layer.visibility ?? {
    desktop: true,
    laptop: true,
    tablet: true,
    mobile: true
  };
  const isGroup = layer.type === 'group';
  const groups = slide.layers.filter(item => item.type === 'group');
  const members = isGroup ? groupChildren(slide, layer.id) : [];
  const parent = layer.group ? groups.find(item => item.id === layer.group) : undefined;
  const deviceName = optionName(device).toLowerCase();
  const fonts = [{
    value: 'sans',
    label: (0,external_wp_i18n_namespaceObject.__)('Sans serif', 'merck-del-moro-scene-slider')
  }, {
    value: 'serif',
    label: (0,external_wp_i18n_namespaceObject.__)('Serif', 'merck-del-moro-scene-slider')
  }, {
    value: 'display',
    label: (0,external_wp_i18n_namespaceObject.__)('Display', 'merck-del-moro-scene-slider')
  }, {
    value: 'mono',
    label: (0,external_wp_i18n_namespaceObject.__)('Monospace', 'merck-del-moro-scene-slider')
  }, ...env.fonts.map(font => ({
    value: `font:${font.slug}`,
    label: (0,external_wp_i18n_namespaceObject.sprintf)((0,external_wp_i18n_namespaceObject.__)('%s (theme)', 'merck-del-moro-scene-slider'), font.name)
  }))];
  return /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)(external_ReactJSXRuntime_namespaceObject.Fragment, {
    children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("header", {
      className: "mdsc-ed-panel-head",
      children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
        children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("strong", {
          children: layerTypeName(layer.type)
        }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("small", {
          children: layerName(layer)
        })]
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
        className: "mdsc-ed-panel-actions",
        children: [isGroup && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("button", {
          type: "button",
          className: "mdsc-icon-btn",
          title: (0,external_wp_i18n_namespaceObject.__)('Ungroup (Ctrl+Shift+G)', 'merck-del-moro-scene-slider'),
          "aria-label": (0,external_wp_i18n_namespaceObject.__)('Ungroup', 'merck-del-moro-scene-slider'),
          onClick: () => onUngroup(layer.id),
          children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Ungroup, {
            size: 14
          })
        }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("button", {
          type: "button",
          className: "mdsc-icon-btn",
          title: (0,external_wp_i18n_namespaceObject.__)('Duplicate (Ctrl+D)', 'merck-del-moro-scene-slider'),
          "aria-label": (0,external_wp_i18n_namespaceObject.__)('Duplicate', 'merck-del-moro-scene-slider'),
          onClick: () => onDuplicateLayer(layer.id),
          children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Copy, {
            size: 14
          })
        }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("button", {
          type: "button",
          className: "mdsc-icon-btn is-danger",
          title: (0,external_wp_i18n_namespaceObject.__)('Delete (Del)', 'merck-del-moro-scene-slider'),
          "aria-label": (0,external_wp_i18n_namespaceObject.__)('Delete', 'merck-del-moro-scene-slider'),
          onClick: () => onDeleteLayer(layer.id),
          children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Trash, {
            size: 14
          })
        })]
      })]
    }), isGroup && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("section", {
      className: "mdsc-ed-groupbox",
      children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("p", {
        className: "mdsc-help",
        children: (0,external_wp_i18n_namespaceObject.__)("The group moves, shows, hides and animates as one. Its layers are placed in % of its box, so resizing the group scales their layout.", 'merck-del-moro-scene-slider')
      }), members.length ? /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("div", {
        className: "mdsc-ed-members",
        children: members.map(item => /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("button", {
          type: "button",
          className: "mdsc-ed-member",
          onClick: () => onSelectLayer(item.id),
          title: (0,external_wp_i18n_namespaceObject.__)('Select this layer (or double-click it on the stage)', 'merck-del-moro-scene-slider'),
          children: layerName(item)
        }, item.id))
      }) : /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("p", {
        className: "mdsc-help",
        children: (0,external_wp_i18n_namespaceObject.__)('This group is empty. Drag layers onto it in the layer list.', 'merck-del-moro-scene-slider')
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("button", {
        type: "button",
        className: "mdsc-btn is-sm",
        onClick: () => onUngroup(layer.id),
        children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Ungroup, {
          size: 14,
          "aria-hidden": "true"
        }), " ", (0,external_wp_i18n_namespaceObject.__)('Ungroup', 'merck-del-moro-scene-slider')]
      })]
    }), !isGroup && (parent || groups.length > 0) && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("section", {
      className: "mdsc-ed-groupbox",
      children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
        label: (0,external_wp_i18n_namespaceObject.__)('Group', 'merck-del-moro-scene-slider'),
        help: parent ? (0,external_wp_i18n_namespaceObject.__)("Positions and sizes below are % of the group's box.", 'merck-del-moro-scene-slider') : (0,external_wp_i18n_namespaceObject.__)('Moving a layer into a group keeps it where it is on the stage.', 'merck-del-moro-scene-slider'),
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
          className: "mdsc-ed-group-pick",
          children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Select, {
            value: layer.group,
            empty: (0,external_wp_i18n_namespaceObject.__)('None (on its own)', 'merck-del-moro-scene-slider'),
            onChange: value => onMoveToGroup(layer.id, value ?? null),
            options: groups.map(item => ({
              value: item.id,
              label: layerName(item)
            }))
          }), parent && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("button", {
            type: "button",
            className: "mdsc-btn is-sm",
            onClick: () => onSelectLayer(parent.id),
            title: (0,external_wp_i18n_namespaceObject.__)('Select the group (Esc)', 'merck-del-moro-scene-slider'),
            children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Group, {
              size: 14,
              "aria-hidden": "true"
            }), " ", (0,external_wp_i18n_namespaceObject.__)('Select', 'merck-del-moro-scene-slider')]
          })]
        })
      })
    }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)(Inspector_Group, {
      title: (0,external_wp_i18n_namespaceObject.__)('Content', 'merck-del-moro-scene-slider'),
      children: [textual && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
        label: layer.type === 'button' ? (0,external_wp_i18n_namespaceObject.__)('Label', 'merck-del-moro-scene-slider') : (0,external_wp_i18n_namespaceObject.__)('Text', 'merck-del-moro-scene-slider'),
        help: layer.type === 'button' ? undefined : (0,external_wp_i18n_namespaceObject.__)('Put *asterisks* around words to highlight them. A new line breaks the text.', 'merck-del-moro-scene-slider'),
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("textarea", {
          className: "mdsc-input",
          rows: layer.type === 'button' ? 1 : 3,
          maxLength: 1000,
          value: layer.text ?? '',
          onChange: event => set(['text'], event.target.value || undefined)
        })
      }), layer.type === 'heading' && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
        label: (0,external_wp_i18n_namespaceObject.__)('Heading level', 'merck-del-moro-scene-slider'),
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Select, {
          value: String(layer.level ?? 2),
          onChange: value => set(['level'], Number(value ?? 2)),
          options: [1, 2, 3, 4, 5, 6].map(level => ({
            value: String(level),
            label: level === 1 ? (0,external_wp_i18n_namespaceObject.__)('H1 (one per page)', 'merck-del-moro-scene-slider') : `H${level}`
          }))
        })
      }), layer.type === 'image' && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)(external_ReactJSXRuntime_namespaceObject.Fragment, {
        children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
          label: (0,external_wp_i18n_namespaceObject.__)('Image', 'merck-del-moro-scene-slider'),
          children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(MediaField, {
            value: layer.src,
            onChange: value => set(['src'], value),
            onAlt: alt => {
              if (!layer.alt) set(['alt'], alt.slice(0, 255));
            }
          })
        }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
          label: (0,external_wp_i18n_namespaceObject.__)('Alternative text', 'merck-del-moro-scene-slider'),
          help: (0,external_wp_i18n_namespaceObject.__)('Describes the image for screen readers.', 'merck-del-moro-scene-slider'),
          children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("input", {
            className: "mdsc-input",
            maxLength: 255,
            value: layer.alt ?? '',
            onChange: event => set(['alt'], event.target.value || undefined)
          })
        }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
          label: (0,external_wp_i18n_namespaceObject.__)('Fit', 'merck-del-moro-scene-slider'),
          children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Select, {
            value: layer.style?.objectFit ?? 'cover',
            onChange: value => set(['style', 'objectFit'], value),
            options: [{
              value: 'cover',
              label: (0,external_wp_i18n_namespaceObject.__)('Fill the box (crop)', 'merck-del-moro-scene-slider')
            }, {
              value: 'contain',
              label: (0,external_wp_i18n_namespaceObject.__)('Fit inside (no crop)', 'merck-del-moro-scene-slider')
            }]
          })
        })]
      }), layer.type === 'shape' && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
        label: (0,external_wp_i18n_namespaceObject.__)('Shape', 'merck-del-moro-scene-slider'),
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Select, {
          value: layer.shape ?? 'rect',
          onChange: value => set(['shape'], value),
          options: [{
            value: 'rect',
            label: (0,external_wp_i18n_namespaceObject.__)('Rectangle', 'merck-del-moro-scene-slider')
          }, {
            value: 'circle',
            label: (0,external_wp_i18n_namespaceObject.__)('Circle / oval', 'merck-del-moro-scene-slider')
          }, {
            value: 'line',
            label: (0,external_wp_i18n_namespaceObject.__)('Line', 'merck-del-moro-scene-slider')
          }]
        })
      }), (layer.type === 'icon' || layer.type === 'button') && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
        label: (0,external_wp_i18n_namespaceObject.__)('Icon', 'merck-del-moro-scene-slider'),
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(IconPicker, {
          value: layer.icon,
          allowNone: layer.type === 'button',
          onChange: value => set(['icon'], value)
        })
      }), (layer.type === 'icon' || layer.type === 'shape') && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
        label: (0,external_wp_i18n_namespaceObject.__)('Accessible name', 'merck-del-moro-scene-slider'),
        help: (0,external_wp_i18n_namespaceObject.__)('Read by screen readers when the layer is a link or carries meaning. Leave empty for decoration.', 'merck-del-moro-scene-slider'),
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("input", {
          className: "mdsc-input",
          maxLength: 80,
          value: layer.label ?? '',
          onChange: event => set(['label'], event.target.value.replace(/[<>]/g, '') || undefined)
        })
      }), layer.type !== 'icon' && layer.type !== 'shape' && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
        label: (0,external_wp_i18n_namespaceObject.__)('Name in the layer list', 'merck-del-moro-scene-slider'),
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("input", {
          className: "mdsc-input",
          maxLength: 80,
          value: layer.label ?? '',
          placeholder: layerTypeName(layer.type),
          onChange: event => set(['label'], event.target.value.replace(/[<>]/g, '') || undefined)
        })
      })]
    }), !isGroup && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)(Inspector_Group, {
      title: (0,external_wp_i18n_namespaceObject.__)('Click action', 'merck-del-moro-scene-slider'),
      children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
        label: (0,external_wp_i18n_namespaceObject.__)('When clicked', 'merck-del-moro-scene-slider'),
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Select, {
          value: actionKind,
          onChange: value => set(['action'], value === 'none' ? undefined : {
            ...layer.action,
            kind: value
          }),
          options: [{
            value: 'none',
            label: (0,external_wp_i18n_namespaceObject.__)('Nothing', 'merck-del-moro-scene-slider')
          }, {
            value: 'link',
            label: (0,external_wp_i18n_namespaceObject.__)('Open a link', 'merck-del-moro-scene-slider')
          }, {
            value: 'next',
            label: (0,external_wp_i18n_namespaceObject.__)('Next slide', 'merck-del-moro-scene-slider')
          }, {
            value: 'prev',
            label: (0,external_wp_i18n_namespaceObject.__)('Previous slide', 'merck-del-moro-scene-slider')
          }, {
            value: 'slide',
            label: (0,external_wp_i18n_namespaceObject.__)('Go to a slide', 'merck-del-moro-scene-slider')
          }]
        })
      }), actionKind === 'link' && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)(external_ReactJSXRuntime_namespaceObject.Fragment, {
        children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
          label: (0,external_wp_i18n_namespaceObject.__)('Link', 'merck-del-moro-scene-slider'),
          children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("input", {
            className: "mdsc-input",
            maxLength: 2048,
            value: layer.action?.href ?? '',
            placeholder: "/shop, #section, https://\u2026",
            onChange: event => set(['action', 'href'], event.target.value.trim() || undefined)
          })
        }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Toggle, {
          label: (0,external_wp_i18n_namespaceObject.__)('Open in a new tab', 'merck-del-moro-scene-slider'),
          checked: Boolean(layer.action?.newTab),
          onChange: value => set(['action', 'newTab'], value || undefined)
        })]
      }), actionKind === 'slide' && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
        label: (0,external_wp_i18n_namespaceObject.__)('Slide', 'merck-del-moro-scene-slider'),
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Select, {
          value: String(layer.action?.slide ?? 0),
          onChange: value => set(['action', 'slide'], Number(value ?? 0)),
          options: doc.slides.map((item, i) => ({
            value: String(i),
            label: `${i + 1}. ${item.label || (0,external_wp_i18n_namespaceObject.__)('Slide', 'merck-del-moro-scene-slider')}`
          }))
        })
      })]
    }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)(Inspector_Group, {
      title: (0,external_wp_i18n_namespaceObject.__)('Position and size', 'merck-del-moro-scene-slider'),
      children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("p", {
        className: "mdsc-help mdsc-note",
        children: parent ? (0,external_wp_i18n_namespaceObject.sprintf)((0,external_wp_i18n_namespaceObject.__)('Drag the layer on the stage, or type values in %% of the group “%1$s”. They apply to the %2$s view and smaller screens that have no value of their own.', 'merck-del-moro-scene-slider'), layerName(parent), deviceName) : (0,external_wp_i18n_namespaceObject.sprintf)((0,external_wp_i18n_namespaceObject.__)('Drag the layer on the stage, or type values. They apply to the %s view and smaller screens that have no value of their own.', 'merck-del-moro-scene-slider'), deviceName)
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
        label: (0,external_wp_i18n_namespaceObject.__)('Measure the position from', 'merck-del-moro-scene-slider'),
        device: device,
        help: (0,external_wp_i18n_namespaceObject.__)('A layer measured from the right or the bottom stays at that edge when the stage gets wider or taller.', 'merck-del-moro-scene-slider'),
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
          className: "mdsc-seg-pair",
          children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Segmented, {
            label: (0,external_wp_i18n_namespaceObject.__)('Horizontally from', 'merck-del-moro-scene-slider'),
            value: fromRight ? 'right' : 'left',
            options: [['left', optionName('left')], ['right', optionName('right')]],
            onChange: anchorX
          }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Segmented, {
            label: (0,external_wp_i18n_namespaceObject.__)('Vertically from', 'merck-del-moro-scene-slider'),
            value: fromBottom ? 'bottom' : 'top',
            options: [['top', optionName('top')], ['bottom', optionName('bottom')]],
            onChange: anchorY
          })]
        })
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
        className: "mdsc-two",
        children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
          label: fromRight ? optionName('right') : optionName('left'),
          device: device,
          onReset: own && device !== 'desktop' ? () => set(['position', device], undefined) : undefined,
          children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Num, {
            value: own?.x,
            placeholder: position.x,
            min: -50,
            max: 150,
            step: 0.5,
            unit: "%",
            slider: false,
            onChange: value => {
              if (value === undefined) {
                if (device !== 'desktop') set(['position', device], undefined);
                return;
              }
              setPosition({
                x: value
              });
            }
          })
        }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
          label: fromBottom ? optionName('bottom') : optionName('top'),
          device: device,
          children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Num, {
            value: own?.y,
            placeholder: position.y,
            min: -50,
            max: 150,
            step: 0.5,
            unit: "%",
            slider: false,
            onChange: value => {
              if (value === undefined) {
                if (device !== 'desktop') set(['position', device], undefined);
                return;
              }
              setPosition({
                y: value
              });
            }
          })
        }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
          label: (0,external_wp_i18n_namespaceObject.__)('Width', 'merck-del-moro-scene-slider'),
          device: device,
          onReset: ownSize && device !== 'desktop' ? () => set(['size', device], undefined) : undefined,
          children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Num, {
            value: ownSize?.w,
            placeholder: size.w,
            min: 1,
            max: 200,
            step: 0.5,
            unit: "%",
            slider: false,
            onChange: value => set(['size', device, 'w'], value)
          })
        }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
          label: (0,external_wp_i18n_namespaceObject.__)('Height', 'merck-del-moro-scene-slider'),
          device: device,
          children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Num, {
            value: ownSize?.h,
            placeholder: size.h,
            min: 1,
            max: 200,
            step: 0.5,
            unit: "%",
            slider: false,
            onChange: value => set(['size', device, 'h'], value)
          })
        })]
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
        label: (0,external_wp_i18n_namespaceObject.__)('Show on', 'merck-del-moro-scene-slider'),
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("div", {
          className: "mdsc-devices",
          children: ['desktop', 'laptop', 'tablet', 'mobile'].map(bp => {
            const Icon = DEVICE_ICON[bp];
            return /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("label", {
              className: visibility[bp] ? 'is-on' : '',
              title: optionName(bp),
              children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("input", {
                type: "checkbox",
                checked: visibility[bp],
                onChange: event => {
                  const next = {
                    ...visibility,
                    [bp]: event.target.checked
                  };
                  set(['visibility'], Object.values(next).every(Boolean) ? undefined : next);
                }
              }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Icon, {
                size: 14,
                "aria-hidden": "true"
              }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("span", {
                className: "screen-reader-text",
                children: optionName(bp)
              })]
            }, bp);
          })
        })
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Toggle, {
        label: (0,external_wp_i18n_namespaceObject.__)('Lock (cannot be dragged)', 'merck-del-moro-scene-slider'),
        checked: Boolean(layer.locked),
        onChange: value => set(['locked'], value || undefined)
      })]
    }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)(Inspector_Group, {
      title: (0,external_wp_i18n_namespaceObject.__)('Style', 'merck-del-moro-scene-slider'),
      children: [layer.type !== 'image' && layer.type !== 'shape' && !isGroup && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(DeviceNum, {
        label: layer.type === 'icon' ? (0,external_wp_i18n_namespaceObject.__)('Icon size', 'merck-del-moro-scene-slider') : (0,external_wp_i18n_namespaceObject.__)('Font size', 'merck-del-moro-scene-slider'),
        value: layer.style?.fontSize,
        device: device,
        min: 6,
        max: 240,
        unit: "px",
        onChange: value => set(['style', 'fontSize', device], value)
      }), textual && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)(external_ReactJSXRuntime_namespaceObject.Fragment, {
        children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
          className: "mdsc-two",
          children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
            label: (0,external_wp_i18n_namespaceObject.__)('Weight', 'merck-del-moro-scene-slider'),
            children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Select, {
              value: layer.style?.fontWeight,
              empty: (0,external_wp_i18n_namespaceObject.__)('Default', 'merck-del-moro-scene-slider'),
              onChange: value => set(['style', 'fontWeight'], value),
              options: ['300', '400', '500', '600', '700', '800', '900'].map(w => ({
                value: w,
                label: w
              }))
            })
          }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
            label: (0,external_wp_i18n_namespaceObject.__)('Font', 'merck-del-moro-scene-slider'),
            children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Select, {
              value: layer.style?.fontFamily,
              empty: (0,external_wp_i18n_namespaceObject.__)('Theme font', 'merck-del-moro-scene-slider'),
              onChange: value => set(['style', 'fontFamily'], value),
              options: fonts
            })
          }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
            label: (0,external_wp_i18n_namespaceObject.__)('Line height', 'merck-del-moro-scene-slider'),
            children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Num, {
              value: layer.style?.lineHeight,
              min: 0.7,
              max: 3,
              step: 0.05,
              slider: false,
              onChange: value => set(['style', 'lineHeight'], value)
            })
          }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
            label: (0,external_wp_i18n_namespaceObject.__)('Letter spacing', 'merck-del-moro-scene-slider'),
            children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Num, {
              value: layer.style?.letterSpacing,
              min: -5,
              max: 40,
              step: 0.5,
              unit: "px",
              slider: false,
              onChange: value => set(['style', 'letterSpacing'], value)
            })
          }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
            label: (0,external_wp_i18n_namespaceObject.__)('Letter case', 'merck-del-moro-scene-slider'),
            children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Select, {
              value: layer.style?.textTransform,
              empty: (0,external_wp_i18n_namespaceObject.__)('As typed', 'merck-del-moro-scene-slider'),
              onChange: value => set(['style', 'textTransform'], value),
              options: opts(['uppercase', 'lowercase', 'capitalize'])
            })
          }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
            label: (0,external_wp_i18n_namespaceObject.__)('Align', 'merck-del-moro-scene-slider'),
            device: device,
            children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Select, {
              value: layer.style?.textAlign?.[device],
              empty: byDevice(layer.style?.textAlign, device) ? (0,external_wp_i18n_namespaceObject.sprintf)((0,external_wp_i18n_namespaceObject.__)('Inherited: %s', 'merck-del-moro-scene-slider'), optionName(byDevice(layer.style?.textAlign, device))) : optionName('left'),
              onChange: value => set(['style', 'textAlign', device], value),
              options: opts(['left', 'center', 'right'])
            })
          })]
        }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Toggle, {
          label: (0,external_wp_i18n_namespaceObject.__)('Italic', 'merck-del-moro-scene-slider'),
          checked: Boolean(layer.style?.italic),
          onChange: value => set(['style', 'italic'], value || undefined)
        }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Toggle, {
          label: (0,external_wp_i18n_namespaceObject.__)('Text shadow', 'merck-del-moro-scene-slider'),
          checked: Boolean(layer.style?.textShadow),
          onChange: value => set(['style', 'textShadow'], value || undefined)
        })]
      }), layer.type !== 'image' && !isGroup && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
        label: layer.type === 'shape' ? (0,external_wp_i18n_namespaceObject.__)('Colour', 'merck-del-moro-scene-slider') : (0,external_wp_i18n_namespaceObject.__)('Text colour', 'merck-del-moro-scene-slider'),
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(ColorField, {
          doc: doc,
          value: layer.type === 'shape' ? layer.style?.backgroundColor : layer.style?.color,
          onChange: value => set(['style', layer.type === 'shape' ? 'backgroundColor' : 'color'], value)
        })
      }), layer.type !== 'shape' && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
        label: (0,external_wp_i18n_namespaceObject.__)('Background', 'merck-del-moro-scene-slider'),
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(ColorField, {
          doc: doc,
          value: layer.style?.backgroundColor,
          onChange: value => set(['style', 'backgroundColor'], value)
        })
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
        className: "mdsc-two",
        children: [!isGroup && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)(external_ReactJSXRuntime_namespaceObject.Fragment, {
          children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
            label: (0,external_wp_i18n_namespaceObject.__)('Padding sides', 'merck-del-moro-scene-slider'),
            children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Num, {
              value: layer.style?.paddingX,
              min: 0,
              max: 200,
              unit: "px",
              slider: false,
              onChange: value => set(['style', 'paddingX'], value)
            })
          }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
            label: (0,external_wp_i18n_namespaceObject.__)('Padding top / bottom', 'merck-del-moro-scene-slider'),
            children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Num, {
              value: layer.style?.paddingY,
              min: 0,
              max: 200,
              unit: "px",
              slider: false,
              onChange: value => set(['style', 'paddingY'], value)
            })
          })]
        }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
          label: (0,external_wp_i18n_namespaceObject.__)('Corner radius', 'merck-del-moro-scene-slider'),
          children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Num, {
            value: layer.style?.borderRadius,
            min: 0,
            max: 999,
            unit: "px",
            slider: false,
            onChange: value => set(['style', 'borderRadius'], value)
          })
        }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
          label: (0,external_wp_i18n_namespaceObject.__)('Border', 'merck-del-moro-scene-slider'),
          children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Num, {
            value: layer.style?.borderWidth,
            min: 0,
            max: 20,
            unit: "px",
            slider: false,
            onChange: value => set(['style', 'borderWidth'], value)
          })
        })]
      }), Boolean(get(['style', 'borderWidth'])) && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
        label: (0,external_wp_i18n_namespaceObject.__)('Border colour', 'merck-del-moro-scene-slider'),
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(ColorField, {
          doc: doc,
          value: layer.style?.borderColor,
          onChange: value => set(['style', 'borderColor'], value)
        })
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
        label: (0,external_wp_i18n_namespaceObject.__)('Opacity', 'merck-del-moro-scene-slider'),
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Num, {
          value: layer.style?.opacity,
          placeholder: 1,
          min: 0,
          max: 1,
          step: 0.05,
          onChange: value => set(['style', 'opacity'], value)
        })
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
        label: (0,external_wp_i18n_namespaceObject.__)('Rotation', 'merck-del-moro-scene-slider'),
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Num, {
          value: layer.style?.rotate,
          placeholder: 0,
          min: -360,
          max: 360,
          unit: "\xB0",
          onChange: value => set(['style', 'rotate'], value || undefined)
        })
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
        label: (0,external_wp_i18n_namespaceObject.__)('Blur', 'merck-del-moro-scene-slider'),
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Num, {
          value: layer.style?.blur,
          placeholder: 0,
          min: 0,
          max: 30,
          unit: "px",
          onChange: value => set(['style', 'blur'], value || undefined)
        })
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
        label: (0,external_wp_i18n_namespaceObject.__)('Shadow', 'merck-del-moro-scene-slider'),
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Select, {
          value: layer.style?.shadow,
          empty: (0,external_wp_i18n_namespaceObject.__)('None', 'merck-del-moro-scene-slider'),
          onChange: value => set(['style', 'shadow'], value),
          options: [{
            value: 'sm',
            label: optionName('sm')
          }, {
            value: 'md',
            label: optionName('md')
          }, {
            value: 'lg',
            label: optionName('lg')
          }, {
            value: 'glow',
            label: (0,external_wp_i18n_namespaceObject.__)('Accent glow', 'merck-del-moro-scene-slider')
          }]
        })
      })]
    }), (layer.type === 'heading' || layer.type === 'text') && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)(Inspector_Group, {
      title: (0,external_wp_i18n_namespaceObject.__)('Highlighted words', 'merck-del-moro-scene-slider'),
      children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("p", {
        className: "mdsc-help mdsc-note",
        children: (0,external_wp_i18n_namespaceObject.__)('Words between *asterisks* stand out. Colour sweep turns the letters the highlight colour from left to right; underline and box draw in. All start after the layer appears.', 'merck-del-moro-scene-slider')
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
        label: (0,external_wp_i18n_namespaceObject.__)('Style', 'merck-del-moro-scene-slider'),
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Select, {
          value: layer.highlight?.style ?? 'none',
          onChange: value => set(['highlight', 'style'], value === 'none' ? undefined : value),
          options: [{
            value: 'none',
            label: (0,external_wp_i18n_namespaceObject.__)('Accent colour', 'merck-del-moro-scene-slider')
          }, {
            value: 'color',
            label: (0,external_wp_i18n_namespaceObject.__)('Colour', 'merck-del-moro-scene-slider')
          }, {
            value: 'underline',
            label: (0,external_wp_i18n_namespaceObject.__)('Underline', 'merck-del-moro-scene-slider')
          }, {
            value: 'sweep',
            label: (0,external_wp_i18n_namespaceObject.__)('Colour sweep (text)', 'merck-del-moro-scene-slider')
          }, {
            value: 'box',
            label: (0,external_wp_i18n_namespaceObject.__)('Box', 'merck-del-moro-scene-slider')
          }]
        })
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
        label: layer.highlight?.style === 'box' ? (0,external_wp_i18n_namespaceObject.__)('Box colour', 'merck-del-moro-scene-slider') : (0,external_wp_i18n_namespaceObject.__)('Colour', 'merck-del-moro-scene-slider'),
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(ColorField, {
          doc: doc,
          value: layer.highlight?.color,
          onChange: value => set(['highlight', 'color'], value)
        })
      }), layer.highlight?.style === 'box' && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
        label: (0,external_wp_i18n_namespaceObject.__)('Text colour', 'merck-del-moro-scene-slider'),
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(ColorField, {
          doc: doc,
          value: layer.highlight?.textColor,
          onChange: value => set(['highlight', 'textColor'], value)
        })
      })]
    }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)(Inspector_Group, {
      title: (0,external_wp_i18n_namespaceObject.__)('Animation', 'merck-del-moro-scene-slider'),
      children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("p", {
        className: "mdsc-help mdsc-note",
        children: (0,external_wp_i18n_namespaceObject.__)('Times count from the moment the slide appears. Press Play above the stage to watch.', 'merck-del-moro-scene-slider')
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
        label: (0,external_wp_i18n_namespaceObject.__)('Entrance', 'merck-del-moro-scene-slider'),
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Select, {
          value: layer.animation?.in?.effect ?? 'none',
          onChange: value => set(['animation', 'in'], value === 'none' ? undefined : {
            delay: 0,
            duration: 800,
            easing: 'easeOut',
            ...layer.animation?.in,
            effect: value
          }),
          options: opts(IN_EFFECTS)
        })
      }), layer.animation?.in && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
        className: "mdsc-two",
        children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
          label: (0,external_wp_i18n_namespaceObject.__)('Starts after', 'merck-del-moro-scene-slider'),
          children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Num, {
            value: layer.animation.in.delay,
            placeholder: 0,
            min: 0,
            max: 60000,
            step: 50,
            unit: "ms",
            slider: false,
            onChange: value => set(['animation', 'in', 'delay'], value ?? 0)
          })
        }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
          label: (0,external_wp_i18n_namespaceObject.__)('Lasts', 'merck-del-moro-scene-slider'),
          children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Num, {
            value: layer.animation.in.duration,
            placeholder: 800,
            min: 0,
            max: 10000,
            step: 50,
            unit: "ms",
            slider: false,
            onChange: value => set(['animation', 'in', 'duration'], value ?? 800)
          })
        }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
          label: (0,external_wp_i18n_namespaceObject.__)('Easing', 'merck-del-moro-scene-slider'),
          children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Select, {
            value: layer.animation.in.easing ?? 'easeOut',
            onChange: value => set(['animation', 'in', 'easing'], value),
            options: opts(EASINGS)
          })
        })]
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
        label: (0,external_wp_i18n_namespaceObject.__)('Loop while shown', 'merck-del-moro-scene-slider'),
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Select, {
          value: layer.animation?.loop?.effect ?? 'none',
          onChange: value => set(['animation', 'loop'], value === 'none' ? undefined : {
            duration: 2000,
            ...layer.animation?.loop,
            effect: value
          }),
          options: opts(LOOP_EFFECTS)
        })
      }), layer.animation?.loop && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
        label: (0,external_wp_i18n_namespaceObject.__)('Loop length', 'merck-del-moro-scene-slider'),
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Num, {
          value: layer.animation.loop.duration,
          min: 200,
          max: 20000,
          step: 100,
          unit: "ms",
          slider: false,
          onChange: value => set(['animation', 'loop', 'duration'], value ?? 2000)
        })
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
        label: (0,external_wp_i18n_namespaceObject.__)('Exit (as the slide leaves)', 'merck-del-moro-scene-slider'),
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Select, {
          value: layer.animation?.out?.effect ?? 'none',
          onChange: value => set(['animation', 'out'], value === 'none' ? undefined : {
            duration: 500,
            easing: 'easeIn',
            ...layer.animation?.out,
            effect: value
          }),
          options: opts(OUT_EFFECTS)
        })
      }), layer.animation?.out && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
        label: (0,external_wp_i18n_namespaceObject.__)('Exit length', 'merck-del-moro-scene-slider'),
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Num, {
          value: layer.animation.out.duration,
          min: 0,
          max: 5000,
          step: 50,
          unit: "ms",
          slider: false,
          onChange: value => set(['animation', 'out', 'duration'], value ?? 500)
        })
      })]
    }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)(Inspector_Group, {
      title: (0,external_wp_i18n_namespaceObject.sprintf)((0,external_wp_i18n_namespaceObject.__)('Keyframes (%1$d/%2$d)', 'merck-del-moro-scene-slider'), steps.length, LIMITS.steps),
      initial: steps.length > 0,
      children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("p", {
        className: "mdsc-help mdsc-note",
        children: (0,external_wp_i18n_namespaceObject.__)("Extra moves after the entrance. Each step moves the layer to its values: x / y in % of the layer's own size, scale, rotation and opacity.", 'merck-del-moro-scene-slider')
      }), steps.map((step, i) => /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
        className: "mdsc-ed-step",
        children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
          className: "mdsc-ed-step-head",
          children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("strong", {
            children: (0,external_wp_i18n_namespaceObject.sprintf)((0,external_wp_i18n_namespaceObject.__)('Step %d', 'merck-del-moro-scene-slider'), i + 1)
          }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("button", {
            type: "button",
            className: "mdsc-icon-btn is-xs is-danger",
            title: (0,external_wp_i18n_namespaceObject.__)('Remove the step', 'merck-del-moro-scene-slider'),
            "aria-label": (0,external_wp_i18n_namespaceObject.__)('Remove the step', 'merck-del-moro-scene-slider'),
            onClick: () => set(['animation', 'steps'], steps.filter((_, j) => j !== i), 'steps'),
            children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Trash, {
              size: 13
            })
          })]
        }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
          className: "mdsc-two",
          children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
            label: (0,external_wp_i18n_namespaceObject.__)('At', 'merck-del-moro-scene-slider'),
            children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Num, {
              value: step.at,
              min: 0,
              max: 60000,
              step: 50,
              unit: "ms",
              slider: false,
              onChange: value => set(['animation', 'steps', i, 'at'], value ?? 0)
            })
          }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
            label: (0,external_wp_i18n_namespaceObject.__)('Lasts', 'merck-del-moro-scene-slider'),
            children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Num, {
              value: step.duration,
              placeholder: 600,
              min: 50,
              max: 20000,
              step: 50,
              unit: "ms",
              slider: false,
              onChange: value => set(['animation', 'steps', i, 'duration'], value)
            })
          }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
            label: (0,external_wp_i18n_namespaceObject.__)('Move x', 'merck-del-moro-scene-slider'),
            children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Num, {
              value: step.x,
              placeholder: 0,
              min: -500,
              max: 500,
              unit: "%",
              slider: false,
              onChange: value => set(['animation', 'steps', i, 'x'], value)
            })
          }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
            label: (0,external_wp_i18n_namespaceObject.__)('Move y', 'merck-del-moro-scene-slider'),
            children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Num, {
              value: step.y,
              placeholder: 0,
              min: -500,
              max: 500,
              unit: "%",
              slider: false,
              onChange: value => set(['animation', 'steps', i, 'y'], value)
            })
          }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
            label: (0,external_wp_i18n_namespaceObject.__)('Scale', 'merck-del-moro-scene-slider'),
            children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Num, {
              value: step.scale,
              placeholder: 1,
              min: 0.05,
              max: 10,
              step: 0.05,
              slider: false,
              onChange: value => set(['animation', 'steps', i, 'scale'], value)
            })
          }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
            label: (0,external_wp_i18n_namespaceObject.__)('Rotate (2D)', 'merck-del-moro-scene-slider'),
            children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Num, {
              value: step.rotate,
              placeholder: 0,
              min: -1440,
              max: 1440,
              unit: "\xB0",
              slider: false,
              onChange: value => set(['animation', 'steps', i, 'rotate'], value)
            })
          }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
            label: (0,external_wp_i18n_namespaceObject.__)('Opacity', 'merck-del-moro-scene-slider'),
            children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Num, {
              value: step.opacity,
              placeholder: 1,
              min: 0,
              max: 1,
              step: 0.05,
              slider: false,
              onChange: value => set(['animation', 'steps', i, 'opacity'], value)
            })
          }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
            label: (0,external_wp_i18n_namespaceObject.__)('Easing', 'merck-del-moro-scene-slider'),
            children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Select, {
              value: step.easing ?? 'easeInOut',
              onChange: value => set(['animation', 'steps', i, 'easing'], value),
              options: opts(EASINGS)
            })
          })]
        })]
      }, i)), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("button", {
        type: "button",
        className: "mdsc-btn is-sm is-dashed",
        disabled: steps.length >= LIMITS.steps,
        onClick: () => {
          const last = steps[steps.length - 1];
          const start = last ? last.at + (last.duration ?? 600) + 200 : (layer.animation?.in?.delay ?? 0) + (layer.animation?.in?.duration ?? 0) + 600;
          set(['animation', 'steps'], [...steps, {
            at: start,
            duration: 600,
            easing: 'easeInOut',
            x: 0,
            y: -10,
            scale: 1,
            rotate: 0,
            opacity: 1
          }], 'steps');
        },
        children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Plus, {
          size: 14,
          "aria-hidden": "true"
        }), " ", (0,external_wp_i18n_namespaceObject.__)('Add a step', 'merck-del-moro-scene-slider')]
      })]
    })]
  });
}

/**
 * The fields of a background: a slide's own, or (global) the slider's one behind every slide,
 * which has no Ken Burns (it stays still while the slides change).
 */
function BackgroundFields({
  doc,
  bg,
  set,
  global = false
}) {
  const kind = bg.kind ?? 'color';
  const kinds = [...(global ? [] : [{
    value: 'none',
    label: doc.settings.background ? (0,external_wp_i18n_namespaceObject.__)('None (show the slider background)', 'merck-del-moro-scene-slider') : (0,external_wp_i18n_namespaceObject.__)('None (see-through)', 'merck-del-moro-scene-slider')
  }]), {
    value: 'color',
    label: (0,external_wp_i18n_namespaceObject.__)('Colour', 'merck-del-moro-scene-slider')
  }, {
    value: 'gradient',
    label: (0,external_wp_i18n_namespaceObject.__)('Gradient', 'merck-del-moro-scene-slider')
  }, {
    value: 'image',
    label: (0,external_wp_i18n_namespaceObject.__)('Image', 'merck-del-moro-scene-slider')
  }, {
    value: 'video',
    label: (0,external_wp_i18n_namespaceObject.__)('Video (.mp4 / .webm)', 'merck-del-moro-scene-slider')
  }];
  return /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)(external_ReactJSXRuntime_namespaceObject.Fragment, {
    children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
      label: (0,external_wp_i18n_namespaceObject.__)('Type', 'merck-del-moro-scene-slider'),
      children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Select, {
        value: kind,
        onChange: value => set(['kind'], value),
        options: kinds
      })
    }), (kind === 'color' || kind === 'image' || kind === 'video') && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
      label: kind === 'color' ? (0,external_wp_i18n_namespaceObject.__)('Colour', 'merck-del-moro-scene-slider') : (0,external_wp_i18n_namespaceObject.__)('Colour behind', 'merck-del-moro-scene-slider'),
      children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(ColorField, {
        doc: doc,
        value: bg.color,
        onChange: value => set(['color'], value)
      })
    }), kind === 'gradient' && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)(external_ReactJSXRuntime_namespaceObject.Fragment, {
      children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
        label: (0,external_wp_i18n_namespaceObject.__)('From', 'merck-del-moro-scene-slider'),
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(ColorField, {
          doc: doc,
          value: bg.gradient?.from,
          onChange: value => set(['gradient'], {
            angle: 135,
            to: '#000000',
            ...bg.gradient,
            from: value ?? '#000000'
          })
        })
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
        label: (0,external_wp_i18n_namespaceObject.__)('To', 'merck-del-moro-scene-slider'),
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(ColorField, {
          doc: doc,
          value: bg.gradient?.to,
          onChange: value => set(['gradient'], {
            angle: 135,
            from: '#000000',
            ...bg.gradient,
            to: value ?? '#000000'
          })
        })
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
        label: (0,external_wp_i18n_namespaceObject.__)('Angle', 'merck-del-moro-scene-slider'),
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Num, {
          value: bg.gradient?.angle,
          placeholder: 135,
          min: 0,
          max: 360,
          unit: "\xB0",
          onChange: value => set(['gradient'], {
            from: '#000000',
            to: '#333333',
            ...bg.gradient,
            angle: value ?? 135
          })
        })
      })]
    }), kind === 'image' && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)(external_ReactJSXRuntime_namespaceObject.Fragment, {
      children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
        label: (0,external_wp_i18n_namespaceObject.__)('Image', 'merck-del-moro-scene-slider'),
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(MediaField, {
          value: bg.image,
          onChange: value => set(['image'], value)
        })
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
        label: (0,external_wp_i18n_namespaceObject.__)('Alternative text', 'merck-del-moro-scene-slider'),
        help: (0,external_wp_i18n_namespaceObject.__)('Leave empty for decorative pictures.', 'merck-del-moro-scene-slider'),
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("input", {
          className: "mdsc-input",
          maxLength: 255,
          value: bg.imageAlt ?? '',
          onChange: event => set(['imageAlt'], event.target.value || undefined)
        })
      })]
    }), kind === 'video' && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
      label: (0,external_wp_i18n_namespaceObject.__)('Video file', 'merck-del-moro-scene-slider'),
      help: (0,external_wp_i18n_namespaceObject.__)('Plays muted and loops. Use a short, small file.', 'merck-del-moro-scene-slider'),
      children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(MediaField, {
        kind: "video",
        value: bg.video,
        onChange: value => set(['video'], value)
      })
    }), (kind === 'image' || kind === 'video') && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)(external_ReactJSXRuntime_namespaceObject.Fragment, {
      children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
        className: "mdsc-two",
        children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
          label: (0,external_wp_i18n_namespaceObject.__)('Fit', 'merck-del-moro-scene-slider'),
          children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Select, {
            value: bg.fit ?? 'cover',
            onChange: value => set(['fit'], value),
            options: [{
              value: 'cover',
              label: (0,external_wp_i18n_namespaceObject.__)('Fill', 'merck-del-moro-scene-slider')
            }, {
              value: 'contain',
              label: (0,external_wp_i18n_namespaceObject.__)('Fit inside', 'merck-del-moro-scene-slider')
            }]
          })
        }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
          label: (0,external_wp_i18n_namespaceObject.__)('Focus', 'merck-del-moro-scene-slider'),
          children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Select, {
            value: bg.position ?? 'center',
            onChange: value => set(['position'], value),
            options: opts(['center', 'top', 'bottom', 'left', 'right'])
          })
        })]
      }), !global && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
        label: (0,external_wp_i18n_namespaceObject.__)('Slow zoom or pan (Ken Burns)', 'merck-del-moro-scene-slider'),
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Select, {
          value: bg.kenBurns ?? 'none',
          onChange: value => set(['kenBurns'], value),
          options: [{
            value: 'none',
            label: (0,external_wp_i18n_namespaceObject.__)('None', 'merck-del-moro-scene-slider')
          }, {
            value: 'zoomIn',
            label: (0,external_wp_i18n_namespaceObject.__)('Zoom in', 'merck-del-moro-scene-slider')
          }, {
            value: 'zoomOut',
            label: (0,external_wp_i18n_namespaceObject.__)('Zoom out', 'merck-del-moro-scene-slider')
          }, {
            value: 'panLeft',
            label: (0,external_wp_i18n_namespaceObject.__)('Pan left', 'merck-del-moro-scene-slider')
          }, {
            value: 'panRight',
            label: (0,external_wp_i18n_namespaceObject.__)('Pan right', 'merck-del-moro-scene-slider')
          }]
        })
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
        label: (0,external_wp_i18n_namespaceObject.__)('Blur', 'merck-del-moro-scene-slider'),
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Num, {
          value: bg.blur,
          placeholder: 0,
          min: 0,
          max: 20,
          unit: "px",
          onChange: value => set(['blur'], value)
        })
      })]
    }), kind !== 'none' && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)(external_ReactJSXRuntime_namespaceObject.Fragment, {
      children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
        label: (0,external_wp_i18n_namespaceObject.__)('Overlay colour', 'merck-del-moro-scene-slider'),
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(ColorField, {
          doc: doc,
          value: bg.overlayColor,
          onChange: value => set(['overlayColor'], value)
        })
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
        label: (0,external_wp_i18n_namespaceObject.__)('Overlay strength', 'merck-del-moro-scene-slider'),
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Num, {
          value: bg.overlayOpacity,
          placeholder: 0,
          min: 0,
          max: 1,
          step: 0.05,
          onChange: value => set(['overlayOpacity'], value)
        })
      })]
    })]
  });
}
function SlidePanel({
  doc,
  slide,
  slideIndex,
  change
}) {
  const set = (path, value, key = path.join('.')) => change(current => mapSlide(current, slide.id, item => setIn(item, path, value)), `${slide.id}:${key}`);
  return /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)(external_ReactJSXRuntime_namespaceObject.Fragment, {
    children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("header", {
      className: "mdsc-ed-panel-head",
      children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
        children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("strong", {
          children: (0,external_wp_i18n_namespaceObject.sprintf)((0,external_wp_i18n_namespaceObject.__)('Slide %d', 'merck-del-moro-scene-slider'), slideIndex + 1)
        }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("small", {
          children: slide.label || (0,external_wp_i18n_namespaceObject.sprintf)((0,external_wp_i18n_namespaceObject._n)('%d layer', '%d layers', slide.layers.length, 'merck-del-moro-scene-slider'), slide.layers.length)
        })]
      })
    }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)(Inspector_Group, {
      title: (0,external_wp_i18n_namespaceObject.__)('Slide', 'merck-del-moro-scene-slider'),
      children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
        label: (0,external_wp_i18n_namespaceObject.__)('Name', 'merck-del-moro-scene-slider'),
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("input", {
          className: "mdsc-input",
          maxLength: 80,
          value: slide.label ?? '',
          placeholder: (0,external_wp_i18n_namespaceObject.sprintf)((0,external_wp_i18n_namespaceObject.__)('Slide %d', 'merck-del-moro-scene-slider'), slideIndex + 1),
          onChange: event => set(['label'], event.target.value.replace(/[<>]/g, '') || undefined)
        })
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
        label: (0,external_wp_i18n_namespaceObject.__)('Shows for', 'merck-del-moro-scene-slider'),
        help: (0,external_wp_i18n_namespaceObject.sprintf)((0,external_wp_i18n_namespaceObject.__)("Empty: the slider's %s s.", 'merck-del-moro-scene-slider'), ((doc.settings.delay ?? 6000) / 1000).toFixed(1)),
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Num, {
          value: slide.duration,
          placeholder: doc.settings.delay ?? 6000,
          min: 1000,
          max: 60000,
          step: 250,
          unit: "ms",
          slider: false,
          onChange: value => set(['duration'], value)
        })
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Toggle, {
        label: (0,external_wp_i18n_namespaceObject.__)('Hide this slide', 'merck-del-moro-scene-slider'),
        help: (0,external_wp_i18n_namespaceObject.__)('Kept here, skipped for visitors.', 'merck-del-moro-scene-slider'),
        checked: Boolean(slide.hidden),
        onChange: value => set(['hidden'], value || undefined)
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
        label: (0,external_wp_i18n_namespaceObject.__)('Link for the whole slide', 'merck-del-moro-scene-slider'),
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("input", {
          className: "mdsc-input",
          maxLength: 2048,
          value: slide.link ?? '',
          placeholder: "/shop, https://\u2026",
          onChange: event => set(['link'], event.target.value.trim() || undefined)
        })
      }), slide.link && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Toggle, {
        label: (0,external_wp_i18n_namespaceObject.__)('Open in a new tab', 'merck-del-moro-scene-slider'),
        checked: Boolean(slide.newTab),
        onChange: value => set(['newTab'], value || undefined)
      })]
    }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)(Inspector_Group, {
      title: (0,external_wp_i18n_namespaceObject.__)('Background', 'merck-del-moro-scene-slider'),
      children: [doc.settings.background && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("p", {
        className: "mdsc-help mdsc-note",
        children: (0,external_wp_i18n_namespaceObject.__)('This slider has a background behind every slide (Slider tab). Choose None to show it on this slide.', 'merck-del-moro-scene-slider')
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(BackgroundFields, {
        doc: doc,
        bg: slide.background ?? {},
        set: (path, value) => set(['background', ...path], value)
      })]
    })]
  });
}
function ModulePanel({
  doc,
  device,
  change
}) {
  const s = doc.settings;
  const set = (path, value, key = path.join('.')) => change(current => ({
    ...current,
    settings: setIn(current.settings, path, value)
  }), `settings:${key}`);
  const kind = s.kind ?? 'slider';
  return /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)(external_ReactJSXRuntime_namespaceObject.Fragment, {
    children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("header", {
      className: "mdsc-ed-panel-head",
      children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
        children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("strong", {
          children: (0,external_wp_i18n_namespaceObject.__)('Slider settings', 'merck-del-moro-scene-slider')
        }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("small", {
          children: (0,external_wp_i18n_namespaceObject.__)('Apply to every slide', 'merck-del-moro-scene-slider')
        })]
      })
    }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)(Inspector_Group, {
      title: (0,external_wp_i18n_namespaceObject.__)('Type and size', 'merck-del-moro-scene-slider'),
      children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
        label: (0,external_wp_i18n_namespaceObject.__)('Type', 'merck-del-moro-scene-slider'),
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Select, {
          value: kind,
          onChange: value => set(['kind'], value),
          options: [{
            value: 'slider',
            label: (0,external_wp_i18n_namespaceObject.__)('Slider: one slide at a time', 'merck-del-moro-scene-slider')
          }, {
            value: 'carousel',
            label: (0,external_wp_i18n_namespaceObject.__)('Carousel: several items side by side', 'merck-del-moro-scene-slider')
          }, {
            value: 'hero',
            label: (0,external_wp_i18n_namespaceObject.__)('Hero scene: one slide, no navigation', 'merck-del-moro-scene-slider')
          }]
        })
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
        label: (0,external_wp_i18n_namespaceObject.__)('Width', 'merck-del-moro-scene-slider'),
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Select, {
          value: s.layout ?? 'fullWidth',
          onChange: value => set(['layout'], value),
          options: [{
            value: 'fullWidth',
            label: (0,external_wp_i18n_namespaceObject.__)('Full width of its container', 'merck-del-moro-scene-slider')
          }, {
            value: 'boxed',
            label: (0,external_wp_i18n_namespaceObject.__)('Boxed (up to a maximum width)', 'merck-del-moro-scene-slider')
          }, {
            value: 'auto',
            label: (0,external_wp_i18n_namespaceObject.__)('Auto (the column width)', 'merck-del-moro-scene-slider')
          }, {
            value: 'fullScreen',
            label: (0,external_wp_i18n_namespaceObject.__)('Full screen (window height)', 'merck-del-moro-scene-slider')
          }]
        })
      }), s.layout === 'boxed' && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
        label: (0,external_wp_i18n_namespaceObject.__)('Maximum width', 'merck-del-moro-scene-slider'),
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Num, {
          value: s.maxWidth,
          placeholder: 1240,
          min: 320,
          max: 2400,
          step: 10,
          unit: "px",
          onChange: value => set(['maxWidth'], value)
        })
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(DeviceNum, {
        label: s.layout === 'fullScreen' ? (0,external_wp_i18n_namespaceObject.__)('Height in the editor', 'merck-del-moro-scene-slider') : (0,external_wp_i18n_namespaceObject.__)('Height', 'merck-del-moro-scene-slider'),
        value: s.height,
        device: device,
        min: 40,
        max: 1600,
        step: 10,
        unit: "px",
        onChange: value => set(['height', device], value),
        help: s.layout === 'fullScreen' ? (0,external_wp_i18n_namespaceObject.__)('Visitors see the full window height.', 'merck-del-moro-scene-slider') : undefined
      }), s.layout === 'fullScreen' && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
        label: (0,external_wp_i18n_namespaceObject.__)('Leave for the site header', 'merck-del-moro-scene-slider'),
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Num, {
          value: s.fullScreenOffset,
          placeholder: 0,
          min: 0,
          max: 400,
          unit: "px",
          onChange: value => set(['fullScreenOffset'], value)
        })
      }), kind === 'carousel' && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)(external_ReactJSXRuntime_namespaceObject.Fragment, {
        children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(DeviceNum, {
          label: (0,external_wp_i18n_namespaceObject.__)('Items visible', 'merck-del-moro-scene-slider'),
          value: s.itemsPerView,
          device: device,
          min: 1,
          max: 6,
          onChange: value => set(['itemsPerView', device], value)
        }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(DeviceNum, {
          label: (0,external_wp_i18n_namespaceObject.__)('Space between items', 'merck-del-moro-scene-slider'),
          value: s.gap,
          device: device,
          min: 0,
          max: 120,
          unit: "px",
          onChange: value => set(['gap', device], value)
        })]
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
        className: "mdsc-two",
        children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
          label: (0,external_wp_i18n_namespaceObject.__)('Corner radius', 'merck-del-moro-scene-slider'),
          children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Num, {
            value: s.borderRadius,
            placeholder: 0,
            min: 0,
            max: 80,
            unit: "px",
            slider: false,
            onChange: value => set(['borderRadius'], value)
          })
        }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
          label: (0,external_wp_i18n_namespaceObject.__)('Shadow', 'merck-del-moro-scene-slider'),
          children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Select, {
            value: s.shadow ?? 'none',
            onChange: value => set(['shadow'], value),
            options: opts(['none', 'sm', 'md', 'lg'])
          })
        })]
      })]
    }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)(Inspector_Group, {
      title: (0,external_wp_i18n_namespaceObject.__)('Background for all slides', 'merck-del-moro-scene-slider'),
      children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("p", {
        className: "mdsc-help",
        children: (0,external_wp_i18n_namespaceObject.__)('One background behind every slide. It stays still while the slides change, and shows on slides whose own background is None.', 'merck-del-moro-scene-slider')
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Toggle, {
        label: (0,external_wp_i18n_namespaceObject.__)('Use a background behind every slide', 'merck-del-moro-scene-slider'),
        checked: Boolean(s.background),
        onChange: value => set(['background'], value ? {
          kind: 'color',
          color: s.backgroundColor ?? '#111111'
        } : undefined)
      }), s.background && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)(external_ReactJSXRuntime_namespaceObject.Fragment, {
        children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(BackgroundFields, {
          doc: doc,
          bg: s.background,
          set: (path, value) => set(['background', ...path], value),
          global: true
        }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("button", {
          type: "button",
          className: "mdsc-btn is-sm is-block",
          onClick: () => change(current => ({
            ...current,
            slides: current.slides.map(item => ({
              ...item,
              background: {
                kind: 'none'
              }
            }))
          }), 'settings:all-see-through'),
          children: (0,external_wp_i18n_namespaceObject.__)('Show it on every slide', 'merck-del-moro-scene-slider')
        }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("p", {
          className: "mdsc-help",
          children: (0,external_wp_i18n_namespaceObject.__)("Sets every slide's own background to None. Undo (Ctrl+Z) brings them back.", 'merck-del-moro-scene-slider')
        })]
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
        label: (0,external_wp_i18n_namespaceObject.__)('Base colour', 'merck-del-moro-scene-slider'),
        help: (0,external_wp_i18n_namespaceObject.__)('Under everything, while images load.', 'merck-del-moro-scene-slider'),
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(ColorField, {
          doc: doc,
          value: s.backgroundColor,
          onChange: value => set(['backgroundColor'], value)
        })
      })]
    }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)(Inspector_Group, {
      title: (0,external_wp_i18n_namespaceObject.__)('Layer area', 'merck-del-moro-scene-slider'),
      children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("p", {
        className: "mdsc-help",
        children: (0,external_wp_i18n_namespaceObject.__)("Keep the layers in a centred box, like your theme's content width, while backgrounds stay edge to edge. Layer positions and sizes are measured in this box (the dashed outline on the stage).", 'merck-del-moro-scene-slider')
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
        label: (0,external_wp_i18n_namespaceObject.__)('Content width', 'merck-del-moro-scene-slider'),
        help: (0,external_wp_i18n_namespaceObject.__)('Empty: the layers use the whole width.', 'merck-del-moro-scene-slider'),
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Num, {
          value: s.contentWidth,
          min: 320,
          max: 2400,
          step: 10,
          unit: "px",
          onChange: value => set(['contentWidth'], value)
        })
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(DeviceNum, {
        label: (0,external_wp_i18n_namespaceObject.__)('Space at the sides', 'merck-del-moro-scene-slider'),
        value: s.contentPadding,
        device: device,
        min: 0,
        max: 200,
        unit: "px",
        onChange: value => set(['contentPadding', device], value),
        help: (0,external_wp_i18n_namespaceObject.__)('The least space between the layers and the edges of the screen.', 'merck-del-moro-scene-slider')
      })]
    }), kind !== 'hero' && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)(Inspector_Group, {
      title: (0,external_wp_i18n_namespaceObject.__)('Playback', 'merck-del-moro-scene-slider'),
      children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Toggle, {
        label: (0,external_wp_i18n_namespaceObject.__)('Play automatically', 'merck-del-moro-scene-slider'),
        checked: s.autoplay !== false,
        onChange: value => set(['autoplay'], value)
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
        label: (0,external_wp_i18n_namespaceObject.__)('Each slide shows for', 'merck-del-moro-scene-slider'),
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Num, {
          value: s.delay,
          placeholder: 6000,
          min: 1000,
          max: 60000,
          step: 250,
          unit: "ms",
          slider: false,
          onChange: value => set(['delay'], value)
        })
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Toggle, {
        label: (0,external_wp_i18n_namespaceObject.__)('Pause while the pointer is over it', 'merck-del-moro-scene-slider'),
        checked: s.pauseOnHover !== false,
        onChange: value => set(['pauseOnHover'], value)
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Toggle, {
        label: (0,external_wp_i18n_namespaceObject.__)('Loop back to the start', 'merck-del-moro-scene-slider'),
        checked: s.loop !== false,
        onChange: value => set(['loop'], value)
      }), kind === 'slider' && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
        label: (0,external_wp_i18n_namespaceObject.__)('Transition', 'merck-del-moro-scene-slider'),
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Select, {
          value: s.transition ?? 'slide',
          onChange: value => set(['transition'], value),
          options: opts(TRANSITIONS)
        })
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
        label: (0,external_wp_i18n_namespaceObject.__)('Transition length', 'merck-del-moro-scene-slider'),
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Num, {
          value: s.transitionSpeed,
          placeholder: 800,
          min: 100,
          max: 4000,
          step: 50,
          unit: "ms",
          onChange: value => set(['transitionSpeed'], value)
        })
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Toggle, {
        label: (0,external_wp_i18n_namespaceObject.__)('Swipe and drag', 'merck-del-moro-scene-slider'),
        checked: s.swipe !== false,
        onChange: value => set(['swipe'], value)
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Toggle, {
        label: (0,external_wp_i18n_namespaceObject.__)('Arrow keys', 'merck-del-moro-scene-slider'),
        checked: s.keyboard !== false,
        onChange: value => set(['keyboard'], value)
      })]
    }), kind !== 'hero' && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)(Inspector_Group, {
      title: (0,external_wp_i18n_namespaceObject.__)('Navigation', 'merck-del-moro-scene-slider'),
      children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Toggle, {
        label: (0,external_wp_i18n_namespaceObject.__)('Arrows', 'merck-del-moro-scene-slider'),
        checked: s.arrows !== false,
        onChange: value => set(['arrows'], value)
      }), s.arrows !== false && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
        label: (0,external_wp_i18n_namespaceObject.__)('Arrow style', 'merck-del-moro-scene-slider'),
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Select, {
          value: s.arrowStyle ?? 'round',
          onChange: value => set(['arrowStyle'], value),
          options: opts(['round', 'square', 'minimal'])
        })
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
        label: (0,external_wp_i18n_namespaceObject.__)('Bullets', 'merck-del-moro-scene-slider'),
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Select, {
          value: s.bullets ?? 'dots',
          onChange: value => set(['bullets'], value),
          options: opts(['none', 'dots', 'lines', 'numbers'])
        })
      }), kind === 'slider' && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Toggle, {
        label: (0,external_wp_i18n_namespaceObject.__)('Thumbnails under the slides', 'merck-del-moro-scene-slider'),
        checked: Boolean(s.thumbnails),
        onChange: value => set(['thumbnails'], value)
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Toggle, {
        label: (0,external_wp_i18n_namespaceObject.__)('Progress bar', 'merck-del-moro-scene-slider'),
        checked: Boolean(s.progressBar),
        onChange: value => set(['progressBar'], value)
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
        label: (0,external_wp_i18n_namespaceObject.__)('Accent colour', 'merck-del-moro-scene-slider'),
        help: (0,external_wp_i18n_namespaceObject.__)('Arrows, bullets and the progress bar.', 'merck-del-moro-scene-slider'),
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(ColorField, {
          doc: doc,
          value: s.accentColor,
          onChange: value => set(['accentColor'], value)
        })
      })]
    }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Inspector_Group, {
      title: (0,external_wp_i18n_namespaceObject.__)('Scrolling', 'merck-del-moro-scene-slider'),
      children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Row, {
        label: (0,external_wp_i18n_namespaceObject.__)('Scroll effect', 'merck-del-moro-scene-slider'),
        help: s.scrollEffect === 'pin' ? (0,external_wp_i18n_namespaceObject.__)('The slider stays on screen while visitors scroll; each screen of scrolling shows the next slide. Autoplay is off.', 'merck-del-moro-scene-slider') : undefined,
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Select, {
          value: s.scrollEffect ?? 'none',
          onChange: value => set(['scrollEffect'], value),
          options: [{
            value: 'none',
            label: (0,external_wp_i18n_namespaceObject.__)('None', 'merck-del-moro-scene-slider')
          }, {
            value: 'parallax',
            label: (0,external_wp_i18n_namespaceObject.__)('Parallax background', 'merck-del-moro-scene-slider')
          }, {
            value: 'pin',
            label: (0,external_wp_i18n_namespaceObject.__)('Pin and scroll through slides', 'merck-del-moro-scene-slider')
          }]
        })
      })
    })]
  });
}
;// ./src/admin/editor/Timeline.tsx
// The editor's timeline: one row per layer of the slide, with its entrance as a bar from
// "starts after" to its end, keyframe steps as marks and the loop as a stripe. Drag a bar to change
// when the layer enters; drag its right edge to change how long the entrance lasts.






const SNAP_MS = 50;
function Timeline({
  doc,
  slide,
  selectedLayerId,
  onSelect,
  change,
  playing,
  replay
}) {
  const total = Math.max(1000, slideDuration(doc, slide), ...slide.layers.map(layer => Math.max((layer.animation?.in?.delay ?? 0) + (layer.animation?.in?.duration ?? 0), ...(layer.animation?.steps ?? []).map(step => step.at + (step.duration ?? 600)))));
  const track = (0,external_wp_element_namespaceObject.useRef)(null);
  const drag = (0,external_wp_element_namespaceObject.useRef)(null);
  const begin = (event, layer, mode) => {
    if (!layer.animation?.in || !track.current) return;
    event.preventDefault();
    event.stopPropagation();
    onSelect(layer.id);
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = {
      id: layer.id,
      mode,
      startX: event.clientX,
      delay: layer.animation.in.delay ?? 0,
      duration: layer.animation.in.duration ?? 800,
      width: track.current.getBoundingClientRect().width
    };
  };
  const move = event => {
    const state = drag.current;
    if (!state) return;
    const ms = Math.round((event.clientX - state.startX) / state.width * total / SNAP_MS) * SNAP_MS;
    change(current => mapLayer(current, state.id, layer => {
      const input = layer.animation?.in;
      if (!input) return layer;
      const next = state.mode === 'move' ? {
        ...input,
        delay: Math.min(60000, Math.max(0, state.delay + ms))
      } : {
        ...input,
        duration: Math.min(10000, Math.max(0, state.duration + ms))
      };
      return {
        ...layer,
        animation: {
          ...layer.animation,
          in: next
        }
      };
    }), `timeline:${state.id}:${state.mode}`);
  };
  const end = () => {
    drag.current = null;
  };
  const pct = ms => `${Math.min(100, ms / total * 100)}%`;
  const ticks = Array.from({
    length: Math.floor(total / 1000) + 1
  }, (_, i) => i);
  return /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("section", {
    className: "mdsc-ed-timeline",
    "aria-label": (0,external_wp_i18n_namespaceObject.__)('Timeline', 'merck-del-moro-scene-slider'),
    children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
      className: "mdsc-ed-tl-head",
      children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("span", {
        children: (0,external_wp_i18n_namespaceObject.__)('Timeline', 'merck-del-moro-scene-slider')
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
        className: "mdsc-ed-tl-ruler",
        ref: track,
        children: [ticks.map(second => /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("span", {
          style: {
            left: pct(second * 1000)
          },
          children: [second, "s"]
        }, second)), playing && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("i", {
          className: "mdsc-ed-playhead",
          style: {
            '--mdsc-tl-ms': `${total}ms`
          }
        }, replay)]
      })]
    }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
      className: "mdsc-ed-tl-rows",
      children: [slide.layers.length === 0 && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("p", {
        className: "mdsc-ed-tl-empty",
        children: (0,external_wp_i18n_namespaceObject.__)('This slide has no layers yet.', 'merck-del-moro-scene-slider')
      }), [...topLayers(slide)].reverse().flatMap(layer => [layer, ...(layer.type === 'group' ? [...groupChildren(slide, layer.id)].reverse() : [])]).map(layer => {
        const input = layer.animation?.in;
        const start = input?.delay ?? 0;
        const length = input?.duration ?? 0;
        const name = layerName(layer);
        return /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
          className: `mdsc-ed-tl-row${layer.id === selectedLayerId ? ' is-selected' : ''}${layer.group ? ' is-child' : ''}${layer.type === 'group' ? ' is-group' : ''}`,
          onClick: () => onSelect(layer.id),
          children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("span", {
            className: "mdsc-ed-tl-name",
            title: name,
            children: name
          }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
            className: "mdsc-ed-tl-track",
            children: [input ? /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("span", {
              className: "mdsc-ed-tl-bar",
              style: {
                left: pct(start),
                width: `max(6px, ${pct(length)})`
              },
              onPointerDown: event => begin(event, layer, 'move'),
              onPointerMove: move,
              onPointerUp: end,
              onPointerCancel: end,
              title: (0,external_wp_i18n_namespaceObject.sprintf)((0,external_wp_i18n_namespaceObject.__)('%1$s · starts at %2$d ms · lasts %3$d ms', 'merck-del-moro-scene-slider'), input.effect ?? '', start, length),
              children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("small", {
                children: input.effect
              }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("i", {
                className: "mdsc-ed-tl-handle",
                onPointerDown: event => begin(event, layer, 'end'),
                onPointerMove: move,
                onPointerUp: end,
                onPointerCancel: end,
                "aria-label": (0,external_wp_i18n_namespaceObject.__)('Drag to change the length', 'merck-del-moro-scene-slider')
              })]
            }) : /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("span", {
              className: "mdsc-ed-tl-static",
              title: (0,external_wp_i18n_namespaceObject.__)('No entrance: shown from the start', 'merck-del-moro-scene-slider')
            }), layer.animation?.loop && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("span", {
              className: "mdsc-ed-tl-loop",
              style: {
                left: pct(start + length)
              },
              title: (0,external_wp_i18n_namespaceObject.sprintf)((0,external_wp_i18n_namespaceObject.__)('Loop: %s', 'merck-del-moro-scene-slider'), layer.animation.loop.effect ?? '')
            }), (layer.animation?.steps ?? []).map((step, i) => /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("span", {
              className: "mdsc-ed-tl-step",
              style: {
                left: pct(step.at),
                width: pct(step.duration ?? 600)
              },
              title: (0,external_wp_i18n_namespaceObject.sprintf)((0,external_wp_i18n_namespaceObject.__)('Step %1$d at %2$d ms', 'merck-del-moro-scene-slider'), i + 1, step.at)
            }, i))]
          })]
        }, layer.id);
      })]
    })]
  });
}
;// ./src/admin/editor/Editor.tsx
// Scene Slider › Sliders › Edit: the visual slider editor over the whole admin screen.
//
//   left    slides (add, duplicate, hide, drag to reorder) and the slide's layers (search, show or
//           hide on this screen size, lock, duplicate, drag to change the stacking order, groups:
//           Ctrl-click several layers and group them, drag a layer onto a group to put it inside)
//   centre  the stage at the chosen screen size (desktop, laptop, tablet, phone): drag layers,
//           resize them from the corner handle, snap to a grid and to the stage's centre and edges
//   bottom  the timeline (drag bars to change when layers enter)
//   right   the inspector: layer, slide and slider settings
//
// Changes autosave as a draft about 1.5 s after the last edit, version-checked: when someone else
// saved in the meantime, you choose whose version to keep. Visitors see the slider once it is
// published.















/**
 * The screens the stage can show. Phones and tablets also turn sideways (`height` is the screen's
 * other side): a phone held sideways is 844px wide, so it gets the slider's tablet values, and a
 * tablet sideways gets the laptop values, as on a real device (the player measures its width).
 */

const DEVICES = () => [{
  id: 'desktop',
  label: (0,external_wp_i18n_namespaceObject.__)('Desktop', 'merck-del-moro-scene-slider'),
  width: 1440,
  icon: Monitor
}, {
  id: 'laptop',
  label: (0,external_wp_i18n_namespaceObject.__)('Laptop', 'merck-del-moro-scene-slider'),
  width: 1200,
  icon: Laptop
}, {
  id: 'tablet',
  label: (0,external_wp_i18n_namespaceObject.__)('Tablet', 'merck-del-moro-scene-slider'),
  width: 820,
  height: 1180,
  icon: Tablet
}, {
  id: 'mobile',
  label: (0,external_wp_i18n_namespaceObject.__)('Phone', 'merck-del-moro-scene-slider'),
  width: 390,
  height: 844,
  icon: Smartphone
}];
const SIZE_NAME = () => ({
  desktop: (0,external_wp_i18n_namespaceObject.__)('desktop', 'merck-del-moro-scene-slider'),
  laptop: (0,external_wp_i18n_namespaceObject.__)('laptop', 'merck-del-moro-scene-slider'),
  tablet: (0,external_wp_i18n_namespaceObject.__)('tablet', 'merck-del-moro-scene-slider'),
  mobile: (0,external_wp_i18n_namespaceObject.__)('phone', 'merck-del-moro-scene-slider')
});
const LAYER_BUTTONS = () => [{
  type: 'heading',
  label: (0,external_wp_i18n_namespaceObject.__)('Heading', 'merck-del-moro-scene-slider'),
  icon: LetterH
}, {
  type: 'text',
  label: (0,external_wp_i18n_namespaceObject.__)('Text', 'merck-del-moro-scene-slider'),
  icon: Pilcrow
}, {
  type: 'button',
  label: (0,external_wp_i18n_namespaceObject.__)('Button', 'merck-del-moro-scene-slider'),
  icon: MousePointerClick
}, {
  type: 'image',
  label: (0,external_wp_i18n_namespaceObject.__)('Image', 'merck-del-moro-scene-slider'),
  icon: Image
}, {
  type: 'shape',
  label: (0,external_wp_i18n_namespaceObject.__)('Shape', 'merck-del-moro-scene-slider'),
  icon: Shapes
}, {
  type: 'icon',
  label: (0,external_wp_i18n_namespaceObject.__)('Icon', 'merck-del-moro-scene-slider'),
  icon: Sparkles
}];
const LAYER_ICON = {
  heading: LetterH,
  text: Pilcrow,
  button: MousePointerClick,
  image: Image,
  shape: Square,
  icon: Sparkles,
  group: Group
};
const GRID_STEPS = [0, 1, 2.5, 5];
function slideThumb(slide) {
  const bg = slide.background ?? {};
  const image = bg.kind === 'image' ? safeMedia(bg.image) : null;
  if (image) return {
    backgroundImage: `url("${image}")`
  };
  if (bg.kind === 'gradient' && bg.gradient) {
    const from = cssColor(bg.gradient.from);
    const to = cssColor(bg.gradient.to);
    if (from && to) return {
      background: `linear-gradient(${bg.gradient.angle ?? 135}deg, ${from}, ${to})`
    };
  }
  if (bg.kind === 'none') return {};
  return {
    background: cssColor(bg.color) ?? '#1e1b2e'
  };
}

/**
 * A layer's box in % of `area` (the layer area, or a group's box), from layout offsets: they ignore
 * the animation transforms and the stage's zoom, so the box stays put while a layer plays.
 */
function boxIn(area, node) {
  if (!area || !node) return null;
  const w = area.clientWidth;
  const h = area.clientHeight;
  if (!w || !h) return null;
  let x = 0;
  let y = 0;
  let el = node;
  while (el && el !== area) {
    x += el.offsetLeft;
    y += el.offsetTop;
    el = el.offsetParent;
    if (el && el !== area && !area.contains(el)) return null;
  }
  if (el !== area) return null;
  const round = value => Math.round(value * 10) / 10;
  return {
    left: round(x / w * 100),
    top: round(y / h * 100),
    width: round(node.offsetWidth / w * 100),
    height: round(node.offsetHeight / h * 100)
  };
}
const typing = target => target instanceof HTMLElement && (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName));
const sameBox = (a, b) => a === b || Boolean(a && b && a.left === b.left && a.top === b.top && a.width === b.width && a.height === b.height);

// ---------------------------------------------------------------------------------------------
// Loading
// ---------------------------------------------------------------------------------------------

function Editor({
  sliderId,
  onExit
}) {
  const [loaded, setLoaded] = (0,external_wp_element_namespaceObject.useState)(null);
  const [loadError, setLoadError] = (0,external_wp_element_namespaceObject.useState)('');
  (0,external_wp_element_namespaceObject.useEffect)(() => {
    let live = true;
    api.get(sliderId).then(({
      slider
    }) => {
      if (live) setLoaded({
        doc: slider.draft,
        version: slider.draftVersion,
        name: slider.name,
        status: slider.status,
        shortcode: slider.shortcode
      });
    }, err => {
      if (live) setLoadError(err.message);
    });
    return () => {
      live = false;
    };
  }, [sliderId]);
  if (loadError) return /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("div", {
    className: "mdsc-admin mdsc-ed mdsc-ed-center",
    children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
      className: "mdsc-ed-card",
      children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(CircleExclamationPoint, {
        size: 28,
        "aria-hidden": "true"
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("h2", {
        children: (0,external_wp_i18n_namespaceObject.__)('Could not open the slider', 'merck-del-moro-scene-slider')
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("p", {
        children: loadError
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("button", {
        type: "button",
        className: "mdsc-btn is-primary",
        onClick: onExit,
        children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(ArrowLeft, {
          size: 15,
          "aria-hidden": "true"
        }), " ", (0,external_wp_i18n_namespaceObject.__)('Back to sliders', 'merck-del-moro-scene-slider')]
      })]
    })
  });
  if (!loaded) return /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
    className: "mdsc-admin mdsc-ed mdsc-ed-loading",
    "aria-busy": "true",
    children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
      className: "mdsc-ed-top",
      children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("div", {
        className: "mdsc-sk mdsc-sk-line",
        style: {
          width: 220
        }
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("div", {
        className: "mdsc-sk mdsc-sk-line",
        style: {
          width: 280
        }
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("div", {
        className: "mdsc-sk mdsc-sk-line",
        style: {
          width: 160
        }
      })]
    }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
      className: "mdsc-ed-body",
      children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("div", {
        className: "mdsc-ed-left",
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("div", {
          className: "mdsc-sk mdsc-sk-block"
        })
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("div", {
        className: "mdsc-ed-main",
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("div", {
          className: "mdsc-sk mdsc-sk-stage",
          children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(LoaderCircle, {
            size: 26,
            className: "mdsc-spin",
            "aria-hidden": "true"
          })
        })
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("div", {
        className: "mdsc-ed-inspector",
        children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("div", {
          className: "mdsc-sk mdsc-sk-block"
        })
      })]
    }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("span", {
      className: "screen-reader-text",
      children: (0,external_wp_i18n_namespaceObject.__)('Loading the slider…', 'merck-del-moro-scene-slider')
    })]
  });
  return /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Workspace, {
    sliderId: sliderId,
    initial: loaded,
    onExit: onExit
  });
}

// ---------------------------------------------------------------------------------------------
// The stage: the real player, drawn by the shared renderer
// ---------------------------------------------------------------------------------------------

/**
 * The player on the editor canvas. A change to the selected slide's look is patched in (so dragging
 * a layer or a colour stays smooth); anything else rebuilds it. `onArea` gets the selected slide's
 * layer area, where the editor draws its overlay (grid, guides, resize handle).
 */
function Stage({
  doc,
  slideId,
  playing,
  replay,
  layerAttrs,
  preview,
  label,
  onArea
}) {
  const host = (0,external_wp_element_namespaceObject.useRef)(null);
  const slider = (0,external_wp_element_namespaceObject.useRef)(null);
  const view = (0,external_wp_element_namespaceObject.useRef)([]);
  (0,external_wp_element_namespaceObject.useLayoutEffect)(() => {
    const el = host.current;
    if (!el) return;
    const nextView = [slideId, playing, replay, preview, label];
    const sameView = nextView.every((value, i) => value === view.current[i]);
    view.current = nextView;
    try {
      if (!sameView || preview || !slider.current?.patch(doc, layerAttrs)) {
        slider.current?.destroy();
        slider.current = null;
        slider.current = new MDSceneSlider(el, doc, preview ? {
          label,
          labels: env.labels
        } : {
          editing: true,
          selectedSlideId: slideId,
          playing,
          layerAttrs,
          label,
          labels: env.labels
        });
      }
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error('Scene Slider: could not draw the slider', err);
    }
    onArea(preview ? null : el.querySelector(`[data-mdsc-area="${CSS.escape(slideId)}"]`));
  }, [doc, slideId, playing, replay, layerAttrs, preview, label, onArea]);
  (0,external_wp_element_namespaceObject.useLayoutEffect)(() => () => {
    slider.current?.destroy();
    slider.current = null;
  }, []);
  return /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("div", {
    ref: host,
    className: "mdsc-ed-host"
  });
}

// ---------------------------------------------------------------------------------------------
// The workspace
// ---------------------------------------------------------------------------------------------

function Workspace({
  sliderId,
  initial,
  onExit
}) {
  const history = useHistory(initial.doc);
  const {
    doc,
    change,
    undo,
    redo,
    reset
  } = history;
  const devices = (0,external_wp_element_namespaceObject.useMemo)(DEVICES, []);
  const sizeName = (0,external_wp_element_namespaceObject.useMemo)(SIZE_NAME, []);
  const layerButtons = (0,external_wp_element_namespaceObject.useMemo)(LAYER_BUTTONS, []);
  const [name, setName] = (0,external_wp_element_namespaceObject.useState)(initial.name);
  const [status, setStatus] = (0,external_wp_element_namespaceObject.useState)(initial.status);
  // The screen shown, and whether a phone or tablet is held sideways. `device` is the screen size
  // the stage really uses at that width: every edit is written for it, so what you change is what
  // you see.
  const [screenId, setScreenId] = (0,external_wp_element_namespaceObject.useState)('desktop');
  const [landscape, setLandscape] = (0,external_wp_element_namespaceObject.useState)(false);
  const screen = devices.find(item => item.id === screenId);
  const turned = landscape && screen.height !== undefined;
  const deviceWidth = turned ? screen.height : screen.width;
  const screenHeight = turned ? screen.width : screen.height;
  const device = deviceForWidth(deviceWidth);
  const [slideId, setSlideId] = (0,external_wp_element_namespaceObject.useState)(initial.doc.slides[0]?.id ?? '');
  const [layerId, setLayerId] = (0,external_wp_element_namespaceObject.useState)(null);
  // Layers Ctrl- or Shift-clicked together (for grouping); the last one picked is `layerId`.
  const [picked, setPicked] = (0,external_wp_element_namespaceObject.useState)([]);
  const [collapsed, setCollapsed] = (0,external_wp_element_namespaceObject.useState)([]);
  const [tab, setTab] = (0,external_wp_element_namespaceObject.useState)('slide');
  const [grid, setGrid] = (0,external_wp_element_namespaceObject.useState)(1);
  const [playing, setPlaying] = (0,external_wp_element_namespaceObject.useState)(false);
  const [replay, setReplay] = (0,external_wp_element_namespaceObject.useState)(0);
  const [preview, setPreview] = (0,external_wp_element_namespaceObject.useState)(false);
  const [layerQuery, setLayerQuery] = (0,external_wp_element_namespaceObject.useState)('');
  const [showKeys, setShowKeys] = (0,external_wp_element_namespaceObject.useState)(false);
  const slideIndex = Math.max(0, doc.slides.findIndex(slide => slide.id === slideId));
  const slide = doc.slides[slideIndex];
  const layer = slide?.layers.find(item => item.id === layerId) ?? null;
  (0,external_wp_element_namespaceObject.useEffect)(() => {
    if (!doc.slides.some(item => item.id === slideId) && doc.slides[0]) setSlideId(doc.slides[0].id);
  }, [doc.slides, slideId]);
  (0,external_wp_element_namespaceObject.useEffect)(() => {
    if (layerId && !slide?.layers.some(item => item.id === layerId)) setLayerId(null);
  }, [slide, layerId]);
  (0,external_wp_element_namespaceObject.useEffect)(() => {
    setPicked(current => {
      const next = current.filter(id => slide?.layers.some(item => item.id === id));
      return next.length === current.length ? current : next;
    });
  }, [slide]);
  const selectLayer = (0,external_wp_element_namespaceObject.useCallback)(id => {
    setLayerId(id);
    setPicked([]);
    if (id) setTab('layer');
  }, []);
  /** Ctrl- or Shift-click: adds the layer to the picked ones, or takes it out. */
  const pickLayer = id => {
    const current = picked.length ? picked : layerId ? [layerId] : [];
    const next = current.includes(id) ? current.filter(item => item !== id) : [...current, id];
    setPicked(next.length > 1 ? next : []);
    setLayerId(next[next.length - 1] ?? null);
    setTab(next.length ? 'layer' : 'slide');
  };
  const layerLimit = () => notify((0,external_wp_i18n_namespaceObject.sprintf)((0,external_wp_i18n_namespaceObject.__)('A slide holds up to %d layers.', 'merck-del-moro-scene-slider'), LIMITS.layersPerSlide), 'error');

  // ---- Saving (autosave, version-checked) ----
  const version = (0,external_wp_element_namespaceObject.useRef)(initial.version);
  const savedDoc = (0,external_wp_element_namespaceObject.useRef)(initial.doc);
  const latest = (0,external_wp_element_namespaceObject.useRef)(doc);
  latest.current = doc;
  const inFlight = (0,external_wp_element_namespaceObject.useRef)(null);
  const [save, setSave] = (0,external_wp_element_namespaceObject.useState)({
    kind: 'saved'
  });
  const saveNow = (0,external_wp_element_namespaceObject.useCallback)(async (force = false) => {
    if (inFlight.current) await inFlight.current;
    const target = latest.current;
    if (target === savedDoc.current && !force) return true;
    setSave({
      kind: 'saving'
    });
    const run = (async () => {
      try {
        const result = await api.saveDraft(sliderId, target, version.current, force || undefined);
        version.current = result.draftVersion;
        savedDoc.current = target;
        setSave(latest.current === target ? {
          kind: 'saved'
        } : {
          kind: 'dirty'
        });
        return true;
      } catch (err) {
        const error = err;
        if (error.status === 409 && error.data?.document) {
          version.current = error.data.draftVersion ?? version.current;
          const keepMine = await confirmDialog({
            title: (0,external_wp_i18n_namespaceObject.__)('Someone else saved this slider', 'merck-del-moro-scene-slider'),
            message: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("p", {
              children: (0,external_wp_i18n_namespaceObject.__)('Another person saved changes while you were editing. Keep your version (theirs is replaced), or load theirs (your changes since the last save are lost).', 'merck-del-moro-scene-slider')
            }),
            confirmLabel: (0,external_wp_i18n_namespaceObject.__)('Keep my version', 'merck-del-moro-scene-slider'),
            cancelLabel: (0,external_wp_i18n_namespaceObject.__)('Load their version', 'merck-del-moro-scene-slider')
          });
          if (keepMine) {
            inFlight.current = null;
            return saveNow(true);
          }
          const theirs = error.data.document;
          savedDoc.current = theirs;
          reset(theirs);
          setSave({
            kind: 'saved'
          });
          return false;
        }
        setSave({
          kind: 'error',
          message: error.message
        });
        return false;
      }
    })();
    inFlight.current = run;
    const ok = await run;
    if (inFlight.current === run) inFlight.current = null;
    return ok;
  }, [sliderId, reset]);
  (0,external_wp_element_namespaceObject.useEffect)(() => {
    if (doc === savedDoc.current) return;
    setSave(current => current.kind === 'saving' || current.kind === 'dirty' ? current : {
      kind: 'dirty'
    });
    const timer = window.setTimeout(() => void saveNow(), 1500);
    return () => window.clearTimeout(timer);
  }, [doc, saveNow]);
  (0,external_wp_element_namespaceObject.useEffect)(() => {
    const warn = event => {
      if (latest.current !== savedDoc.current) {
        event.preventDefault();
        event.returnValue = '';
      }
    };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, []);
  const exit = async () => {
    if (latest.current !== savedDoc.current && !(await saveNow())) {
      const leave = await confirmDialog({
        title: (0,external_wp_i18n_namespaceObject.__)('Leave without saving?', 'merck-del-moro-scene-slider'),
        message: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("p", {
          children: (0,external_wp_i18n_namespaceObject.__)('Your latest changes could not be saved.', 'merck-del-moro-scene-slider')
        }),
        confirmLabel: (0,external_wp_i18n_namespaceObject.__)('Leave', 'merck-del-moro-scene-slider'),
        danger: true
      });
      if (!leave) return;
      savedDoc.current = latest.current;
    }
    onExit();
  };
  const [publishing, setPublishing] = (0,external_wp_element_namespaceObject.useState)(false);
  const publish = async () => {
    setPublishing(true);
    try {
      if (!(await saveNow())) return;
      const {
        slider
      } = await api.publish(sliderId);
      setStatus(slider.status);
      notify((0,external_wp_i18n_namespaceObject.__)('Published: pages using this slider show the new version.', 'merck-del-moro-scene-slider'), 'success');
    } catch (err) {
      setSave({
        kind: 'error',
        message: err.message
      });
      notify(err.message, 'error');
    } finally {
      setPublishing(false);
    }
  };
  const unpublish = async () => {
    const ok = await confirmDialog({
      title: (0,external_wp_i18n_namespaceObject.__)('Take this slider offline?', 'merck-del-moro-scene-slider'),
      message: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("p", {
        children: (0,external_wp_i18n_namespaceObject.__)('Pages using it show nothing in its place until it is published again.', 'merck-del-moro-scene-slider')
      }),
      confirmLabel: (0,external_wp_i18n_namespaceObject.__)('Unpublish', 'merck-del-moro-scene-slider')
    });
    if (!ok) return;
    try {
      const {
        slider
      } = await api.unpublish(sliderId);
      setStatus(slider.status);
      notify((0,external_wp_i18n_namespaceObject.__)('Taken offline.', 'merck-del-moro-scene-slider'));
    } catch (err) {
      notify(err.message, 'error');
    }
  };
  const rename = async next => {
    const clean = next.replace(/[<>]/g, '').trim().slice(0, 120);
    if (!clean || clean === name) return;
    try {
      await api.rename(sliderId, clean);
      setName(clean);
    } catch (err) {
      notify(err.message, 'error');
    }
  };
  const [copied, setCopied] = (0,external_wp_element_namespaceObject.useState)(false);
  const copyShortcode = () => {
    void navigator.clipboard?.writeText(initial.shortcode).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    });
  };

  // ---- Document operations ----
  const addLayer = type => {
    if (!slide || slide.layers.length >= LIMITS.layersPerSlide) {
      layerLimit();
      return;
    }
    const created = createLayer(type, env.assetsUrl);
    change(current => mapSlide(current, slide.id, item => ({
      ...item,
      layers: [...item.layers, created]
    })));
    selectLayer(created.id);
  };
  const duplicateLayer = id => {
    if (!slide) return;
    const source = slide.layers.find(item => item.id === id);
    if (!source) return;
    const adds = isGroup(source) ? 1 + groupChildren(slide, id).length : 1;
    if (slide.layers.length + adds > LIMITS.layersPerSlide) {
      layerLimit();
      return;
    }
    if (isGroup(source)) {
      const made = duplicateGroup(slide, id);
      if (made) {
        change(current => mapSlide(current, slide.id, () => made.slide));
        selectLayer(made.groupId);
      }
      return;
    }
    const copy = cloneLayer(source);
    const nudged = {
      ...copy,
      position: Object.fromEntries(Object.entries(copy.position).map(([bp, p]) => [bp, p && {
        ...p,
        x: Math.min(150, p.x + 2),
        y: Math.min(150, p.y + 2)
      }]))
    };
    change(current => mapSlide(current, slide.id, item => {
      const at = item.layers.findIndex(l => l.id === id);
      const layers = [...item.layers];
      layers.splice(at + 1, 0, nudged);
      return {
        ...item,
        layers
      };
    }));
    selectLayer(nudged.id);
  };
  // Deleting a group deletes its layers too (Ungroup keeps them).
  const deleteLayer = async id => {
    const target = slide?.layers.find(item => item.id === id);
    const kids = slide && isGroup(target) ? groupChildren(slide, id).length : 0;
    if (kids) {
      const ok = await confirmDialog({
        title: (0,external_wp_i18n_namespaceObject.__)('Delete this group?', 'merck-del-moro-scene-slider'),
        message: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("p", {
          children: (0,external_wp_i18n_namespaceObject.sprintf)((0,external_wp_i18n_namespaceObject._n)('Its %d layer is deleted too. Ungroup keeps the layers.', 'Its %d layers are deleted too. Ungroup keeps the layers.', kids, 'merck-del-moro-scene-slider'), kids)
        }),
        confirmLabel: (0,external_wp_i18n_namespaceObject.__)('Delete', 'merck-del-moro-scene-slider'),
        danger: true
      });
      if (!ok) return;
    }
    change(current => ({
      ...current,
      slides: current.slides.map(item => ({
        ...item,
        layers: item.layers.filter(l => l.id !== id && l.group !== id)
      }))
    }));
    if (layerId === id) setLayerId(null);
  };
  const setLayerPath = (id, path, value, key) => change(current => mapLayer(current, id, item => setIn(item, path, value)), key ?? `${id}:${path.join('.')}`);
  const editSlide = fn => slide && change(current => mapSlide(current, slide.id, fn));
  const moveLayer = (id, dir) => editSlide(item => moveAmongSiblings(item, id, dir));

  // ---- Stage elements ----
  const canvas = (0,external_wp_element_namespaceObject.useRef)(null);
  const [area, setArea] = (0,external_wp_element_namespaceObject.useState)(null);
  // The selected slide's layer area: the whole stage, or the centred content box (settings.contentWidth).
  // Positions, sizes, snapping and the selection box are all measured against it.
  const stageEl = () => canvas.current?.querySelector(`[data-mdsc-area="${CSS.escape(slide?.id ?? '')}"]`) ?? null;
  /** What a layer's position and size are measured in: its group's box, or the layer area. */
  const frameOf = item => {
    const stage = stageEl();
    return item?.group ? stage?.querySelector(`[data-mdsc-group-area="${CSS.escape(item.group)}"]`) ?? stage : stage;
  };
  const layerNode = id => stageEl()?.querySelector(`[data-mdsc-layer="${CSS.escape(id)}"]`) ?? null;

  // ---- Groups ----
  /** Groups the picked layers (or the selected one) in a box around them as the stage shows them. */
  const groupSelection = () => {
    if (!slide) return;
    const ids = (picked.length ? picked : layerId ? [layerId] : []).filter(id => {
      const item = slide.layers.find(l => l.id === id);
      return item && !item.group && !isGroup(item);
    });
    if (!ids.length) {
      notify((0,external_wp_i18n_namespaceObject.__)('Pick layers that are not in a group yet (Ctrl-click to pick several).', 'merck-del-moro-scene-slider'));
      return;
    }
    if (slide.layers.length >= LIMITS.layersPerSlide) {
      layerLimit();
      return;
    }
    const stage = stageEl();
    const boxes = ids.map(id => boxIn(stage, layerNode(id))).filter(item => Boolean(item));
    const bounds = boxes.length ? (() => {
      const left = Math.min(...boxes.map(b => b.left));
      const top = Math.min(...boxes.map(b => b.top));
      return {
        left,
        top,
        width: Math.max(...boxes.map(b => b.left + b.width)) - left,
        height: Math.max(...boxes.map(b => b.top + b.height)) - top
      };
    })() : {
      left: 0,
      top: 0,
      width: 100,
      height: 100
    };
    const made = groupLayers(slide, ids, bounds);
    if (!made) return;
    change(current => mapSlide(current, slide.id, () => made.slide));
    selectLayer(made.groupId);
    notify((0,external_wp_i18n_namespaceObject.sprintf)((0,external_wp_i18n_namespaceObject._n)('Grouped %d layer. Double-click a layer on the stage to select it inside the group.', 'Grouped %d layers. Double-click a layer on the stage to select it inside the group.', ids.length, 'merck-del-moro-scene-slider'), ids.length), 'success');
  };
  const ungroup = id => {
    if (!slide) return;
    const first = groupChildren(slide, id)[0]?.id ?? null;
    editSlide(item => ungroupLayers(item, id));
    selectLayer(first);
  };
  const moveToGroup = (id, groupId) => editSlide(item => setLayerGroup(item, id, groupId));
  const addSlide = () => {
    if (doc.slides.length >= LIMITS.slides) {
      notify((0,external_wp_i18n_namespaceObject.sprintf)((0,external_wp_i18n_namespaceObject.__)('A slider holds up to %d slides.', 'merck-del-moro-scene-slider'), LIMITS.slides), 'error');
      return;
    }
    const made = createSlide();
    // With a background for all slides, a new slide shows it rather than covering it.
    const created = doc.settings.background ? {
      ...made,
      background: {
        kind: 'none'
      }
    } : made;
    change(current => {
      const slides = [...current.slides];
      slides.splice(slideIndex + 1, 0, created);
      return {
        ...current,
        slides
      };
    });
    setSlideId(created.id);
    setLayerId(null);
    setTab('slide');
  };
  const duplicateSlide = id => {
    if (doc.slides.length >= LIMITS.slides) {
      notify((0,external_wp_i18n_namespaceObject.sprintf)((0,external_wp_i18n_namespaceObject.__)('A slider holds up to %d slides.', 'merck-del-moro-scene-slider'), LIMITS.slides), 'error');
      return;
    }
    const at = doc.slides.findIndex(item => item.id === id);
    const copy = cloneSlide(doc.slides[at]);
    change(current => {
      const slides = [...current.slides];
      slides.splice(at + 1, 0, copy);
      return {
        ...current,
        slides
      };
    });
    setSlideId(copy.id);
  };
  const deleteSlide = async id => {
    if (doc.slides.length <= 1) {
      notify((0,external_wp_i18n_namespaceObject.__)('A slider needs at least one slide.', 'merck-del-moro-scene-slider'));
      return;
    }
    const ok = await confirmDialog({
      title: (0,external_wp_i18n_namespaceObject.__)('Delete this slide?', 'merck-del-moro-scene-slider'),
      message: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("p", {
        children: (0,external_wp_i18n_namespaceObject.__)('The slide and its layers are removed. Undo (Ctrl+Z) brings them back.', 'merck-del-moro-scene-slider')
      }),
      confirmLabel: (0,external_wp_i18n_namespaceObject.__)('Delete slide', 'merck-del-moro-scene-slider'),
      danger: true
    });
    if (ok) change(current => ({
      ...current,
      slides: current.slides.filter(item => item.id !== id)
    }));
  };

  // ---- Keyboard ----
  const nudge = (dx, dy) => {
    if (!layer || !slide || layer.locked || parentOf(slide, layer)?.locked) return;
    const p = byDevice(layer.position, device) ?? {
      x: 0,
      y: 0
    };
    // Measured from the right or the bottom, the value grows the other way.
    const sx = p.anchorX === 'right' ? -1 : 1;
    const sy = p.anchorY === 'bottom' ? -1 : 1;
    setLayerPath(layer.id, ['position', device], {
      ...p,
      x: Math.min(150, Math.max(-50, +(p.x + sx * dx).toFixed(2))),
      y: Math.min(150, Math.max(-50, +(p.y + sy * dy).toFixed(2)))
    }, `nudge:${layer.id}`);
  };
  const keys = (0,external_wp_element_namespaceObject.useRef)(() => undefined);
  keys.current = event => {
    // Not while a dialog or the media library (body.modal-open) is open.
    if (document.querySelector('.mdsc-modal-backdrop') || document.body.classList.contains('modal-open')) return;
    const mod = event.ctrlKey || event.metaKey;
    const key = event.key.toLowerCase();
    if (mod && key === 's') {
      event.preventDefault();
      void saveNow();
      return;
    }
    if (typing(event.target) || preview) return;
    if (mod && key === 'z') {
      event.preventDefault();
      if (event.shiftKey) redo();else undo();
      return;
    }
    if (mod && key === 'y') {
      event.preventDefault();
      redo();
      return;
    }
    if (mod && key === 'd' && layer) {
      event.preventDefault();
      duplicateLayer(layer.id);
      return;
    }
    if (mod && key === 'g') {
      event.preventDefault();
      if (event.shiftKey) {
        const group = isGroup(layer) ? layer : parentOf(slide, layer);
        if (group) ungroup(group.id);
      } else groupSelection();
      return;
    }
    if ((event.key === 'Delete' || event.key === 'Backspace') && layer) {
      event.preventDefault();
      void deleteLayer(layer.id);
      return;
    }
    // Esc steps out: from a grouped layer to its group, then to the slide.
    if (event.key === 'Escape') {
      const group = parentOf(slide, layer);
      if (group) {
        selectLayer(group.id);
        return;
      }
      setLayerId(null);
      setPicked([]);
      setTab('slide');
      return;
    }
    const step = event.shiftKey ? 5 : 0.5;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      nudge(-step, 0);
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      nudge(step, 0);
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      nudge(0, -step);
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      nudge(0, step);
    }
    if (event.key === ' ' && !mod && (event.target === document.body || canvas.current?.contains(event.target))) {
      event.preventDefault();
      setPlaying(true);
      setReplay(n => n + 1);
    }
  };
  (0,external_wp_element_namespaceObject.useEffect)(() => {
    const onKey = event => keys.current(event);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // ---- Stage: drag to move, corner handle to resize, snapping ----
  const [guides, setGuides] = (0,external_wp_element_namespaceObject.useState)({
    x: null,
    y: null
  });
  const dragState = (0,external_wp_element_namespaceObject.useRef)(null);
  const onCanvasPointerDown = event => {
    if (preview || event.button !== 0 || !slide) return;
    const target = event.target;
    const handle = target.closest('[data-mdsc-resize]');
    const node = handle ? null : target.closest('[data-mdsc-layer]');
    const stage = stageEl();
    if (!stage) return;
    const hit = handle?.dataset.mdscResize ?? node?.dataset.mdscLayer;
    if (!hit) {
      if (target.closest('[data-mdsc-stage]')) {
        setLayerId(null);
        setPicked([]);
        setTab('slide');
      }
      return;
    }
    const clicked = slide.layers.find(item => item.id === hit);
    if (!clicked) return;
    // A click on a grouped layer picks its group (so the group moves as one), unless you are already
    // working inside that group; double-click goes inside.
    const parent = parentOf(slide, clicked);
    const inside = !parent || handle || layerId === clicked.id || layer && layer.group === parent.id;
    const id = inside ? clicked.id : parent.id;
    if (event.ctrlKey || event.metaKey || event.shiftKey) {
      pickLayer(id);
      return;
    }
    const current = slide.layers.find(item => item.id === id);
    if (!current) return;
    if (id !== layerId || picked.length) selectLayer(id);
    if (current.locked || parentOf(slide, current)?.locked) return;
    event.preventDefault();
    const frame = frameOf(current) ?? stage;
    const stageRect = frame.getBoundingClientRect();
    const layerRect = layerNode(id)?.getBoundingClientRect();
    const position = byDevice(current.position, device) ?? {
      x: 0,
      y: 0
    };
    const size = byDevice(current.size, device);
    dragState.current = {
      id,
      mode: handle ? 'resize' : 'move',
      startX: event.clientX,
      startY: event.clientY,
      stage: stageRect,
      start: position,
      box: {
        w: size?.w ?? (layerRect ? layerRect.width / stageRect.width * 100 : 20),
        h: size?.h ?? (layerRect ? layerRect.height / stageRect.height * 100 : 10)
      },
      key: `drag:${id}:${Date.now()}`,
      grouped: Boolean(current.group)
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const onCanvasPointerMove = event => {
    const state = dragState.current;
    if (!state) return;
    const dx = (event.clientX - state.startX) / state.stage.width * 100;
    const dy = (event.clientY - state.startY) / state.stage.height * 100;
    const snap = value => grid ? Math.round(value / grid) * grid : Math.round(value * 10) / 10;
    if (state.mode === 'resize') {
      const w = Math.min(200, Math.max(1, snap(state.box.w + dx)));
      const h = Math.min(200, Math.max(1, snap(state.box.h + dy)));
      const current = slide?.layers.find(item => item.id === state.id);
      const keepHeight = current && (current.type === 'image' || current.type === 'shape' || current.type === 'group' || byDevice(current.size, device)?.h !== undefined);
      setLayerPath(state.id, ['size', device], keepHeight ? {
        w,
        h
      } : {
        w
      }, state.key);
      return;
    }
    // Measured from the right or the bottom, the value grows the other way; the snapping below
    // works the same on the mirrored value, and the guides are mirrored back.
    const right = state.start.anchorX === 'right';
    const bottom = state.start.anchorY === 'bottom';
    let x = snap(state.start.x + (right ? -dx : dx));
    let y = snap(state.start.y + (bottom ? -dy : dy));
    // Snap the layer's centre and edges to the stage's centre and edges (inside a group: the
    // group's, without guides, which are drawn on the stage).
    let gx = null;
    let gy = null;
    const near = (a, b) => Math.abs(a - b) < 0.8;
    for (const [edge, offset] of [[0, 0], [50, state.box.w / 2], [100, state.box.w]]) if (near(x + offset, edge)) {
      x = edge - offset;
      gx = edge;
    }
    for (const [edge, offset] of [[0, 0], [50, state.box.h / 2], [100, state.box.h]]) if (near(y + offset, edge)) {
      y = edge - offset;
      gy = edge;
    }
    setGuides(state.grouped ? {
      x: null,
      y: null
    } : {
      x: gx === null || !right ? gx : 100 - gx,
      y: gy === null || !bottom ? gy : 100 - gy
    });
    setLayerPath(state.id, ['position', device], {
      ...state.start,
      x: Math.min(150, Math.max(-50, +x.toFixed(2))),
      y: Math.min(150, Math.max(-50, +y.toFixed(2)))
    }, state.key);
  };
  const onCanvasPointerUp = () => {
    dragState.current = null;
    setGuides({
      x: null,
      y: null
    });
  };
  const onCanvasDoubleClick = event => {
    if (preview) return;
    // The frame captured the pointer while dragging, so the event's target is the frame: find the
    // front-most layer under the pointer instead.
    const under = document.elementsFromPoint(event.clientX, event.clientY).find(el => canvas.current?.contains(el) && el.closest('[data-mdsc-layer]'));
    const id = under?.closest('[data-mdsc-layer]')?.dataset.mdscLayer;
    if (id && slide?.layers.some(item => item.id === id)) selectLayer(id);
  };

  // ---- Canvas size: the device width, scaled to fit ----
  const frameWrap = (0,external_wp_element_namespaceObject.useRef)(null);
  const [available, setAvailable] = (0,external_wp_element_namespaceObject.useState)(1200);
  const [frameHeight, setFrameHeight] = (0,external_wp_element_namespaceObject.useState)(400);
  (0,external_wp_element_namespaceObject.useEffect)(() => {
    const el = frameWrap.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => setAvailable(entry.contentRect.width));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  (0,external_wp_element_namespaceObject.useEffect)(() => {
    const el = canvas.current;
    if (!el) return;
    // Layout size, unaffected by the scale transform.
    const observer = new ResizeObserver(() => setFrameHeight(el.offsetHeight));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  const zoom = Math.min(1, Math.max(0.2, (available - 48) / deviceWidth));

  // The selection box and resize handle follow the selected layer.
  // `box` is on the stage (for the handle); `ownBox` is in the layer's own frame (its group's box
  // for a grouped layer), where the inspector measures positions.
  const [box, setBox] = (0,external_wp_element_namespaceObject.useState)(null);
  const [ownBox, setOwnBox] = (0,external_wp_element_namespaceObject.useState)(null);
  (0,external_wp_element_namespaceObject.useLayoutEffect)(() => {
    const node = layer ? layerNode(layer.id) : null;
    const next = boxIn(area, node);
    const nextOwn = layer?.group ? boxIn(frameOf(layer), node) : next;
    setBox(current => sameBox(current, next) ? current : next);
    setOwnBox(current => sameBox(current, nextOwn) ? current : nextOwn);
  }, [layer, area, available, preview]); // eslint-disable-line react-hooks/exhaustive-deps

  const layerAttrs = (0,external_wp_element_namespaceObject.useCallback)(item => ({
    'data-mdsc-layer': item.id,
    class: `mdsc-ed-layer${item.id === layerId ? ' is-selected' : ''}${picked.includes(item.id) ? ' is-picked' : ''}${item.locked ? ' is-locked' : ''}${layer && (layer.id === item.group || layer.group && layer.group === item.group) ? ' is-in-group' : ''}`
  }), [layerId, picked, layer]);

  // A dashed outline marks the layer area when it is narrower than the stage (Slider › Layer area).
  const boxedArea = Boolean(doc.settings.contentWidth || doc.settings.contentPadding);
  const overlay = area && !preview ? (0,external_wp_element_namespaceObject.createPortal)(/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
    className: `mdsc-ed-overlay${boxedArea ? ' is-boxed' : ''}`,
    "aria-hidden": "true",
    children: [grid > 0 && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("div", {
      className: "mdsc-ed-grid",
      style: {
        '--mdsc-ed-grid': `${grid}%`
      }
    }), guides.x !== null && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("i", {
      className: "mdsc-ed-guide is-v",
      style: {
        left: `${guides.x}%`
      }
    }), guides.y !== null && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("i", {
      className: "mdsc-ed-guide is-h",
      style: {
        top: `${guides.y}%`
      }
    }), box && layer && slide && !layer.locked && !parentOf(slide, layer)?.locked && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("span", {
      className: "mdsc-ed-handle",
      "data-mdsc-resize": layer.id,
      style: {
        left: `${box.left + box.width}%`,
        top: `${box.top + box.height}%`
      },
      title: (0,external_wp_i18n_namespaceObject.__)('Drag to resize', 'merck-del-moro-scene-slider')
    })]
  }), area) : null;

  // ---- Panels ----
  const dragFrom = (0,external_wp_element_namespaceObject.useRef)(null);
  const dragLayer = (0,external_wp_element_namespaceObject.useRef)(null);
  const [dropSlide, setDropSlide] = (0,external_wp_element_namespaceObject.useState)(null);
  // The layer list, front first: the area's layers, each group followed by its own layers (indented).
  const layerRows = (0,external_wp_element_namespaceObject.useMemo)(() => {
    if (!slide) return [];
    const query = layerQuery.trim().toLowerCase();
    const matches = item => !query || `${layerName(item)} ${item.type}`.toLowerCase().includes(query);
    const rows = [];
    for (const item of [...topLayers(slide)].reverse()) {
      const kids = isGroup(item) ? [...groupChildren(slide, item.id)].reverse() : [];
      const shown = query ? kids.filter(matches) : collapsed.includes(item.id) ? [] : kids;
      if (matches(item) || shown.length) rows.push({
        item,
        child: false,
        count: kids.length
      });
      for (const kid of shown) rows.push({
        item: kid,
        child: true,
        count: 0
      });
    }
    return rows;
  }, [slide, layerQuery, collapsed]);
  // Dropping a layer on a group puts it inside; on any other row, in front of that layer (moving it
  // in or out of a group as needed). Groups only move among the area's layers.
  const dropOn = target => {
    const id = dragLayer.current;
    dragLayer.current = null;
    const dragged = slide?.layers.find(item => item.id === id);
    if (!id || !dragged || id === target.id || isGroup(dragged) && target.group === id) return;
    editSlide(item => {
      if (isGroup(target) && !isGroup(dragged)) return setLayerGroup(item, id, target.id);
      const next = setLayerGroup(item, id, isGroup(dragged) ? null : target.group ?? null);
      const layers = [...next.layers];
      const [moved] = layers.splice(layers.findIndex(l => l.id === id), 1);
      const anchor = isGroup(dragged) && target.group ? target.group : target.id;
      layers.splice(layers.findIndex(l => l.id === anchor) + 1, 0, moved);
      return {
        ...next,
        layers
      };
    });
  };
  const groupable = Boolean(slide) && (picked.length ? picked : layerId ? [layerId] : []).some(id => {
    const item = slide.layers.find(l => l.id === id);
    return item && !item.group && !isGroup(item);
  });
  const saveBadge = save.kind === 'saved' ? /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("span", {
    className: "mdsc-save is-saved",
    children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Check, {
      size: 13,
      "aria-hidden": "true"
    }), " ", (0,external_wp_i18n_namespaceObject.__)('Saved', 'merck-del-moro-scene-slider')]
  }) : save.kind === 'saving' ? /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("span", {
    className: "mdsc-save",
    children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(LoaderCircle, {
      size: 13,
      className: "mdsc-spin",
      "aria-hidden": "true"
    }), " ", (0,external_wp_i18n_namespaceObject.__)('Saving…', 'merck-del-moro-scene-slider')]
  }) : save.kind === 'dirty' ? /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("span", {
    className: "mdsc-save is-dirty",
    children: (0,external_wp_i18n_namespaceObject.__)('Unsaved changes', 'merck-del-moro-scene-slider')
  }) : /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("button", {
    type: "button",
    className: "mdsc-save is-error",
    title: save.message,
    onClick: () => void saveNow(),
    children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(CircleExclamationPoint, {
      size: 13,
      "aria-hidden": "true"
    }), " ", (0,external_wp_i18n_namespaceObject.__)('Not saved, retry', 'merck-del-moro-scene-slider')]
  });
  if (!slide) return null;
  return /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
    className: "mdsc-admin mdsc-ed",
    children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("header", {
      className: "mdsc-ed-top",
      children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
        className: "mdsc-ed-top-left",
        children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("button", {
          type: "button",
          className: "mdsc-icon-btn is-bordered",
          onClick: () => void exit(),
          title: (0,external_wp_i18n_namespaceObject.__)('Back to sliders', 'merck-del-moro-scene-slider'),
          "aria-label": (0,external_wp_i18n_namespaceObject.__)('Back to sliders', 'merck-del-moro-scene-slider'),
          children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(ArrowLeft, {
            size: 16
          })
        }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("span", {
          className: "mdsc-logo is-sm",
          "aria-hidden": "true"
        }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("input", {
          className: "mdsc-input mdsc-ed-name",
          defaultValue: name,
          maxLength: 120,
          "aria-label": (0,external_wp_i18n_namespaceObject.__)('Slider name', 'merck-del-moro-scene-slider'),
          onBlur: event => void rename(event.target.value),
          onKeyDown: event => {
            if (event.key === 'Enter') event.target.blur();
          }
        }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("span", {
          className: `mdsc-status${status === 'published' ? ' is-live' : ''}`,
          children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("span", {
            "aria-hidden": "true"
          }), status === 'published' ? (0,external_wp_i18n_namespaceObject.__)('Published', 'merck-del-moro-scene-slider') : (0,external_wp_i18n_namespaceObject.__)('Draft', 'merck-del-moro-scene-slider')]
        }), saveBadge]
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
        className: "mdsc-ed-top-center",
        children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("span", {
          className: "mdsc-ed-cluster",
          children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("button", {
            type: "button",
            className: "mdsc-icon-btn",
            onClick: undo,
            disabled: !history.canUndo,
            title: (0,external_wp_i18n_namespaceObject.__)('Undo (Ctrl+Z)', 'merck-del-moro-scene-slider'),
            "aria-label": (0,external_wp_i18n_namespaceObject.__)('Undo', 'merck-del-moro-scene-slider'),
            children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Undo2, {
              size: 16
            })
          }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("button", {
            type: "button",
            className: "mdsc-icon-btn",
            onClick: redo,
            disabled: !history.canRedo,
            title: (0,external_wp_i18n_namespaceObject.__)('Redo (Ctrl+Shift+Z)', 'merck-del-moro-scene-slider'),
            "aria-label": (0,external_wp_i18n_namespaceObject.__)('Redo', 'merck-del-moro-scene-slider'),
            children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Redo2, {
              size: 16
            })
          })]
        }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("span", {
          className: "mdsc-ed-cluster",
          role: "group",
          "aria-label": (0,external_wp_i18n_namespaceObject.__)('Screen size', 'merck-del-moro-scene-slider'),
          children: [devices.map(({
            id,
            label,
            icon: Icon,
            width
          }) => /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("button", {
            type: "button",
            className: `mdsc-icon-btn${screenId === id ? ' is-on' : ''}`,
            onClick: () => setScreenId(id),
            title: `${label} (${width}px)`,
            "aria-label": label,
            "aria-pressed": screenId === id,
            children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Icon, {
              size: 16
            })
          }, id)), screen.height !== undefined && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)(external_ReactJSXRuntime_namespaceObject.Fragment, {
            children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("span", {
              className: "mdsc-ed-sep"
            }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("button", {
              type: "button",
              className: `mdsc-icon-btn${!landscape ? ' is-on' : ''}`,
              onClick: () => setLandscape(false),
              title: (0,external_wp_i18n_namespaceObject.sprintf)((0,external_wp_i18n_namespaceObject.__)('Portrait (%1$d × %2$dpx)', 'merck-del-moro-scene-slider'), screen.width, screen.height),
              "aria-label": (0,external_wp_i18n_namespaceObject.__)('Portrait', 'merck-del-moro-scene-slider'),
              "aria-pressed": !landscape,
              children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(RectangleVertical, {
                size: 15
              })
            }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("button", {
              type: "button",
              className: `mdsc-icon-btn${landscape ? ' is-on' : ''}`,
              onClick: () => setLandscape(true),
              title: (0,external_wp_i18n_namespaceObject.sprintf)((0,external_wp_i18n_namespaceObject.__)('Landscape (%1$d × %2$dpx)', 'merck-del-moro-scene-slider'), screen.height, screen.width),
              "aria-label": (0,external_wp_i18n_namespaceObject.__)('Landscape', 'merck-del-moro-scene-slider'),
              "aria-pressed": landscape,
              children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(RectangleHorizontal, {
                size: 15
              })
            })]
          })]
        }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("span", {
          className: "mdsc-ed-zoom",
          title: (0,external_wp_i18n_namespaceObject.sprintf)((0,external_wp_i18n_namespaceObject.__)('%dpx wide', 'merck-del-moro-scene-slider'), deviceWidth),
          children: [deviceWidth, "px \xB7 ", Math.round(zoom * 100), "%"]
        }), device !== screenId && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("span", {
          className: "mdsc-ed-uses",
          title: (0,external_wp_i18n_namespaceObject.sprintf)((0,external_wp_i18n_namespaceObject.__)('At %1$dpx the slider uses its %2$s values, so your changes here are saved for %2$s.', 'merck-del-moro-scene-slider'), deviceWidth, sizeName[device]),
          children: (0,external_wp_i18n_namespaceObject.sprintf)((0,external_wp_i18n_namespaceObject.__)('Uses %s values', 'merck-del-moro-scene-slider'), sizeName[device])
        }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("label", {
          className: "mdsc-ed-gridpick",
          title: (0,external_wp_i18n_namespaceObject.__)('Snap to grid', 'merck-del-moro-scene-slider'),
          children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Grid3x3, {
            size: 15,
            "aria-hidden": "true"
          }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("select", {
            className: "mdsc-input",
            value: grid,
            onChange: event => setGrid(Number(event.target.value)),
            "aria-label": (0,external_wp_i18n_namespaceObject.__)('Snap to grid', 'merck-del-moro-scene-slider'),
            children: GRID_STEPS.map(step => /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("option", {
              value: step,
              children: step ? `${step}%` : (0,external_wp_i18n_namespaceObject.__)('Off', 'merck-del-moro-scene-slider')
            }, step))
          })]
        })]
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
        className: "mdsc-ed-top-right",
        children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("button", {
          type: "button",
          className: `mdsc-btn is-ghost mdsc-ed-shortcode${copied ? ' is-done' : ''}`,
          onClick: copyShortcode,
          title: (0,external_wp_i18n_namespaceObject.__)('Copy the shortcode', 'merck-del-moro-scene-slider'),
          children: [copied ? /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Check, {
            size: 14,
            "aria-hidden": "true"
          }) : /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Copy, {
            size: 14,
            "aria-hidden": "true"
          }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("code", {
            children: initial.shortcode
          })]
        }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("button", {
          type: "button",
          className: `mdsc-btn${preview ? ' is-on' : ''}`,
          onClick: () => {
            setPreview(!preview);
            setPlaying(false);
          },
          title: (0,external_wp_i18n_namespaceObject.__)('Try it as visitors will: autoplay, arrows, swipe', 'merck-del-moro-scene-slider'),
          children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Eye, {
            size: 14,
            "aria-hidden": "true"
          }), " ", preview ? (0,external_wp_i18n_namespaceObject.__)('Back to editing', 'merck-del-moro-scene-slider') : (0,external_wp_i18n_namespaceObject.__)('Preview', 'merck-del-moro-scene-slider')]
        }), status === 'published' && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("button", {
          type: "button",
          className: "mdsc-btn",
          onClick: () => void unpublish(),
          children: (0,external_wp_i18n_namespaceObject.__)('Unpublish', 'merck-del-moro-scene-slider')
        }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("button", {
          type: "button",
          className: "mdsc-btn is-primary",
          disabled: publishing || save.kind === 'saving',
          onClick: () => void publish(),
          children: [publishing ? /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(LoaderCircle, {
            size: 14,
            className: "mdsc-spin",
            "aria-hidden": "true"
          }) : null, publishing ? (0,external_wp_i18n_namespaceObject.__)('Publishing…', 'merck-del-moro-scene-slider') : status === 'published' ? (0,external_wp_i18n_namespaceObject.__)('Update', 'merck-del-moro-scene-slider') : (0,external_wp_i18n_namespaceObject.__)('Publish', 'merck-del-moro-scene-slider')]
        })]
      })]
    }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
      className: "mdsc-ed-body",
      children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("aside", {
        className: "mdsc-ed-left",
        children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("section", {
          className: "mdsc-ed-slides",
          children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
            className: "mdsc-ed-section-head",
            children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("strong", {
              children: (0,external_wp_i18n_namespaceObject.__)('Slides', 'merck-del-moro-scene-slider')
            }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("small", {
              children: [doc.slides.length, "/", LIMITS.slides]
            }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("button", {
              type: "button",
              className: "mdsc-icon-btn",
              onClick: addSlide,
              title: (0,external_wp_i18n_namespaceObject.__)('Add a slide', 'merck-del-moro-scene-slider'),
              "aria-label": (0,external_wp_i18n_namespaceObject.__)('Add a slide', 'merck-del-moro-scene-slider'),
              children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Plus, {
                size: 15
              })
            })]
          }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("ol", {
            children: doc.slides.map((item, i) => /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("li", {
              draggable: true,
              onDragStart: event => {
                dragFrom.current = i;
                event.dataTransfer.effectAllowed = 'move';
              },
              onDragOver: event => {
                event.preventDefault();
                if (dropSlide !== i) setDropSlide(i);
              },
              onDragLeave: () => setDropSlide(null),
              onDragEnd: () => setDropSlide(null),
              onDrop: () => {
                if (dragFrom.current !== null) {
                  const from = dragFrom.current;
                  change(current => ({
                    ...current,
                    slides: moveItem(current.slides, from, i)
                  }));
                }
                dragFrom.current = null;
                setDropSlide(null);
              },
              className: `mdsc-ed-slide${item.id === slide.id ? ' is-selected' : ''}${item.hidden ? ' is-hidden' : ''}${dropSlide === i ? ' is-drop' : ''}`,
              children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("button", {
                type: "button",
                className: "mdsc-ed-slide-pick",
                onClick: () => {
                  setSlideId(item.id);
                  setLayerId(null);
                  setTab('slide');
                },
                children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("span", {
                  className: "mdsc-ed-thumb",
                  style: slideThumb(item),
                  children: i + 1
                }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("span", {
                  className: "mdsc-ed-slide-name",
                  children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("span", {
                    title: item.label || (0,external_wp_i18n_namespaceObject.sprintf)((0,external_wp_i18n_namespaceObject.__)('Slide %d', 'merck-del-moro-scene-slider'), i + 1),
                    children: item.label || (0,external_wp_i18n_namespaceObject.sprintf)((0,external_wp_i18n_namespaceObject.__)('Slide %d', 'merck-del-moro-scene-slider'), i + 1)
                  }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("small", {
                    children: [(0,external_wp_i18n_namespaceObject.sprintf)((0,external_wp_i18n_namespaceObject._n)('%d layer', '%d layers', item.layers.length, 'merck-del-moro-scene-slider'), item.layers.length), item.hidden ? ` · ${(0,external_wp_i18n_namespaceObject.__)('hidden', 'merck-del-moro-scene-slider')}` : '']
                  })]
                })]
              }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("span", {
                className: "mdsc-ed-row-actions",
                children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("button", {
                  type: "button",
                  className: "mdsc-icon-btn",
                  title: item.hidden ? (0,external_wp_i18n_namespaceObject.__)('Show to visitors', 'merck-del-moro-scene-slider') : (0,external_wp_i18n_namespaceObject.__)('Hide from visitors', 'merck-del-moro-scene-slider'),
                  "aria-label": item.hidden ? (0,external_wp_i18n_namespaceObject.__)('Show to visitors', 'merck-del-moro-scene-slider') : (0,external_wp_i18n_namespaceObject.__)('Hide from visitors', 'merck-del-moro-scene-slider'),
                  onClick: () => change(current => mapSlide(current, item.id, s => setIn(s, ['hidden'], item.hidden ? undefined : true))),
                  children: item.hidden ? /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(EyeOff, {
                    size: 13
                  }) : /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Eye, {
                    size: 13
                  })
                }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("button", {
                  type: "button",
                  className: "mdsc-icon-btn",
                  title: (0,external_wp_i18n_namespaceObject.__)('Duplicate', 'merck-del-moro-scene-slider'),
                  "aria-label": (0,external_wp_i18n_namespaceObject.__)('Duplicate', 'merck-del-moro-scene-slider'),
                  onClick: () => duplicateSlide(item.id),
                  children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Copy, {
                    size: 13
                  })
                }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("button", {
                  type: "button",
                  className: "mdsc-icon-btn is-danger",
                  title: (0,external_wp_i18n_namespaceObject.__)('Delete', 'merck-del-moro-scene-slider'),
                  "aria-label": (0,external_wp_i18n_namespaceObject.__)('Delete', 'merck-del-moro-scene-slider'),
                  onClick: () => void deleteSlide(item.id),
                  children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Trash, {
                    size: 13
                  })
                })]
              })]
            }, item.id))
          })]
        }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("section", {
          className: "mdsc-ed-layers",
          children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
            className: "mdsc-ed-section-head",
            children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("strong", {
              children: (0,external_wp_i18n_namespaceObject.__)('Layers', 'merck-del-moro-scene-slider')
            }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("small", {
              children: (0,external_wp_i18n_namespaceObject.__)('front first', 'merck-del-moro-scene-slider')
            }), groupable && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("button", {
              type: "button",
              className: "mdsc-btn is-sm mdsc-ed-group-btn",
              onClick: groupSelection,
              title: (0,external_wp_i18n_namespaceObject.__)('Put the picked layers in a group (Ctrl+G). Ctrl-click layers to pick several.', 'merck-del-moro-scene-slider'),
              children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Group, {
                size: 13,
                "aria-hidden": "true"
              }), " ", (0,external_wp_i18n_namespaceObject.__)('Group', 'merck-del-moro-scene-slider'), picked.length > 1 ? ` ${picked.length}` : '']
            })]
          }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("label", {
            className: "mdsc-search is-sm",
            children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Search, {
              size: 13,
              "aria-hidden": "true"
            }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("input", {
              type: "search",
              value: layerQuery,
              onChange: event => setLayerQuery(event.target.value),
              placeholder: (0,external_wp_i18n_namespaceObject.__)('Find a layer', 'merck-del-moro-scene-slider'),
              "aria-label": (0,external_wp_i18n_namespaceObject.__)('Find a layer', 'merck-del-moro-scene-slider')
            })]
          }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("ul", {
            children: [layerRows.map(({
              item,
              child,
              count
            }) => {
              const Icon = LAYER_ICON[item.type] ?? Square;
              const visible = item.visibility?.[device] !== false;
              const open = !collapsed.includes(item.id);
              return /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("li", {
                draggable: true,
                onDragStart: event => {
                  dragLayer.current = item.id;
                  event.dataTransfer.effectAllowed = 'move';
                },
                onDragOver: event => event.preventDefault(),
                onDrop: event => {
                  event.preventDefault();
                  dropOn(item);
                },
                className: `mdsc-ed-layer-row${item.id === layerId ? ' is-selected' : ''}${picked.includes(item.id) ? ' is-picked' : ''}${visible ? '' : ' is-faded'}${child ? ' is-child' : ''}${isGroup(item) ? ' is-group' : ''}`,
                children: [isGroup(item) && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("button", {
                  type: "button",
                  className: "mdsc-ed-twist",
                  onClick: () => setCollapsed(open ? [...collapsed, item.id] : collapsed.filter(id => id !== item.id)),
                  "aria-expanded": open,
                  title: open ? (0,external_wp_i18n_namespaceObject.__)('Fold the group', 'merck-del-moro-scene-slider') : (0,external_wp_i18n_namespaceObject.__)('Unfold the group', 'merck-del-moro-scene-slider'),
                  children: open ? /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(ChevronDown, {
                    size: 13
                  }) : /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(ChevronRight, {
                    size: 13
                  })
                }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("button", {
                  type: "button",
                  className: "mdsc-ed-layer-pick",
                  onClick: event => {
                    if (event.ctrlKey || event.metaKey || event.shiftKey) pickLayer(item.id);else selectLayer(item.id);
                  },
                  children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Icon, {
                    size: 13,
                    "aria-hidden": "true"
                  }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("span", {
                    children: layerName(item)
                  }), isGroup(item) && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("small", {
                    className: "mdsc-ed-count",
                    children: count
                  })]
                }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("span", {
                  className: "mdsc-ed-row-actions",
                  children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("button", {
                    type: "button",
                    className: "mdsc-icon-btn",
                    title: (0,external_wp_i18n_namespaceObject.__)('Bring forward', 'merck-del-moro-scene-slider'),
                    "aria-label": (0,external_wp_i18n_namespaceObject.__)('Bring forward', 'merck-del-moro-scene-slider'),
                    disabled: !canMove(slide, item.id, 1),
                    onClick: () => moveLayer(item.id, 1),
                    children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(ChevronUp, {
                      size: 13
                    })
                  }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("button", {
                    type: "button",
                    className: "mdsc-icon-btn",
                    title: (0,external_wp_i18n_namespaceObject.__)('Send backward', 'merck-del-moro-scene-slider'),
                    "aria-label": (0,external_wp_i18n_namespaceObject.__)('Send backward', 'merck-del-moro-scene-slider'),
                    disabled: !canMove(slide, item.id, -1),
                    onClick: () => moveLayer(item.id, -1),
                    children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(ChevronDown, {
                      size: 13
                    })
                  }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("button", {
                    type: "button",
                    className: "mdsc-icon-btn",
                    title: visible ? (0,external_wp_i18n_namespaceObject.sprintf)((0,external_wp_i18n_namespaceObject.__)('Hide on %s', 'merck-del-moro-scene-slider'), sizeName[device]) : (0,external_wp_i18n_namespaceObject.sprintf)((0,external_wp_i18n_namespaceObject.__)('Show on %s', 'merck-del-moro-scene-slider'), sizeName[device]),
                    "aria-label": visible ? (0,external_wp_i18n_namespaceObject.sprintf)((0,external_wp_i18n_namespaceObject.__)('Hide on %s', 'merck-del-moro-scene-slider'), sizeName[device]) : (0,external_wp_i18n_namespaceObject.sprintf)((0,external_wp_i18n_namespaceObject.__)('Show on %s', 'merck-del-moro-scene-slider'), sizeName[device]),
                    onClick: () => {
                      const current = item.visibility ?? {
                        desktop: true,
                        laptop: true,
                        tablet: true,
                        mobile: true
                      };
                      const next = {
                        ...current,
                        [device]: !visible
                      };
                      setLayerPath(item.id, ['visibility'], Object.values(next).every(Boolean) ? undefined : next);
                    },
                    children: visible ? /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Eye, {
                      size: 13
                    }) : /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(EyeOff, {
                      size: 13
                    })
                  }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("button", {
                    type: "button",
                    className: "mdsc-icon-btn",
                    title: item.locked ? (0,external_wp_i18n_namespaceObject.__)('Unlock', 'merck-del-moro-scene-slider') : (0,external_wp_i18n_namespaceObject.__)('Lock', 'merck-del-moro-scene-slider'),
                    "aria-label": item.locked ? (0,external_wp_i18n_namespaceObject.__)('Unlock', 'merck-del-moro-scene-slider') : (0,external_wp_i18n_namespaceObject.__)('Lock', 'merck-del-moro-scene-slider'),
                    onClick: () => setLayerPath(item.id, ['locked'], item.locked ? undefined : true),
                    children: item.locked ? /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Lock, {
                      size: 13
                    }) : /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(LockOpen, {
                      size: 13
                    })
                  }), isGroup(item) ? /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("button", {
                    type: "button",
                    className: "mdsc-icon-btn",
                    title: (0,external_wp_i18n_namespaceObject.__)('Ungroup (Ctrl+Shift+G)', 'merck-del-moro-scene-slider'),
                    "aria-label": (0,external_wp_i18n_namespaceObject.__)('Ungroup', 'merck-del-moro-scene-slider'),
                    onClick: () => ungroup(item.id),
                    children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Ungroup, {
                      size: 13
                    })
                  }) : /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("button", {
                    type: "button",
                    className: "mdsc-icon-btn",
                    title: (0,external_wp_i18n_namespaceObject.__)('Duplicate (Ctrl+D)', 'merck-del-moro-scene-slider'),
                    "aria-label": (0,external_wp_i18n_namespaceObject.__)('Duplicate', 'merck-del-moro-scene-slider'),
                    onClick: () => duplicateLayer(item.id),
                    children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Copy, {
                      size: 13
                    })
                  }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("button", {
                    type: "button",
                    className: "mdsc-icon-btn is-danger",
                    title: (0,external_wp_i18n_namespaceObject.__)('Delete', 'merck-del-moro-scene-slider'),
                    "aria-label": (0,external_wp_i18n_namespaceObject.__)('Delete', 'merck-del-moro-scene-slider'),
                    onClick: () => void deleteLayer(item.id),
                    children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Trash, {
                      size: 13
                    })
                  })]
                })]
              }, item.id);
            }), !slide.layers.length && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("li", {
              className: "mdsc-ed-empty-row",
              children: (0,external_wp_i18n_namespaceObject.__)('No layers yet. Add one from the bar above the stage.', 'merck-del-moro-scene-slider')
            })]
          })]
        })]
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("main", {
        className: "mdsc-ed-main",
        children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
          className: "mdsc-ed-toolbar",
          children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("span", {
            className: "mdsc-ed-toolbar-label",
            children: (0,external_wp_i18n_namespaceObject.__)('Add', 'merck-del-moro-scene-slider')
          }), layerButtons.map(({
            type,
            label,
            icon: Icon
          }) => /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("button", {
            type: "button",
            className: "mdsc-btn is-sm",
            onClick: () => addLayer(type),
            disabled: preview,
            children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Icon, {
              size: 14,
              "aria-hidden": "true"
            }), " ", label]
          }, type)), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("span", {
            className: "mdsc-ed-sep"
          }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("button", {
            type: "button",
            className: `mdsc-btn is-sm${playing ? ' is-on' : ''}`,
            disabled: preview,
            onClick: () => {
              setPlaying(true);
              setReplay(n => n + 1);
            },
            title: (0,external_wp_i18n_namespaceObject.__)("Play this slide's animations (Space)", 'merck-del-moro-scene-slider'),
            children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Play, {
              size: 14,
              "aria-hidden": "true"
            }), " ", (0,external_wp_i18n_namespaceObject.__)('Play', 'merck-del-moro-scene-slider')]
          }), playing && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("button", {
            type: "button",
            className: "mdsc-btn is-sm",
            onClick: () => setPlaying(false),
            children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(RotateCcw, {
              size: 14,
              "aria-hidden": "true"
            }), " ", (0,external_wp_i18n_namespaceObject.__)('Still', 'merck-del-moro-scene-slider')]
          }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("span", {
            className: "mdsc-ed-toolbar-end",
            children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("button", {
              type: "button",
              className: `mdsc-icon-btn${showKeys ? ' is-on' : ''}`,
              onClick: () => setShowKeys(!showKeys),
              title: (0,external_wp_i18n_namespaceObject.__)('Keyboard shortcuts', 'merck-del-moro-scene-slider'),
              "aria-label": (0,external_wp_i18n_namespaceObject.__)('Keyboard shortcuts', 'merck-del-moro-scene-slider'),
              "aria-expanded": showKeys,
              children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Keyboard, {
                size: 15
              })
            })
          })]
        }), showKeys && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("dl", {
          className: "mdsc-ed-keys",
          children: [[(0,external_wp_i18n_namespaceObject.__)('Drag', 'merck-del-moro-scene-slider'), (0,external_wp_i18n_namespaceObject.__)('Move a layer; the corner handle resizes it', 'merck-del-moro-scene-slider')], [(0,external_wp_i18n_namespaceObject.__)('Arrows', 'merck-del-moro-scene-slider'), (0,external_wp_i18n_namespaceObject.__)('Nudge (Shift: more)', 'merck-del-moro-scene-slider')], ['Space', (0,external_wp_i18n_namespaceObject.__)('Play the slide', 'merck-del-moro-scene-slider')], ['Ctrl+D', (0,external_wp_i18n_namespaceObject.__)('Duplicate', 'merck-del-moro-scene-slider')], ['Ctrl+G', (0,external_wp_i18n_namespaceObject.__)('Group the picked layers (Ctrl-click to pick)', 'merck-del-moro-scene-slider')], ['Ctrl+Shift+G', (0,external_wp_i18n_namespaceObject.__)('Ungroup', 'merck-del-moro-scene-slider')], [(0,external_wp_i18n_namespaceObject.__)('Double-click', 'merck-del-moro-scene-slider'), (0,external_wp_i18n_namespaceObject.__)('Select a layer inside a group', 'merck-del-moro-scene-slider')], ['Ctrl+Z / Ctrl+Shift+Z', (0,external_wp_i18n_namespaceObject.__)('Undo / redo', 'merck-del-moro-scene-slider')], ['Ctrl+S', (0,external_wp_i18n_namespaceObject.__)('Save now', 'merck-del-moro-scene-slider')], ['Del', (0,external_wp_i18n_namespaceObject.__)('Delete', 'merck-del-moro-scene-slider')], ['Esc', (0,external_wp_i18n_namespaceObject.__)('Step out of a group, then deselect', 'merck-del-moro-scene-slider')]].map(([key, text]) => /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
            children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("dt", {
              children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("kbd", {
                children: key
              })
            }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("dd", {
              children: text
            })]
          }, key))
        }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("div", {
          className: `mdsc-ed-canvas${preview ? ' is-preview' : ''}`,
          ref: frameWrap,
          children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)("div", {
            className: "mdsc-ed-frame-box",
            style: {
              width: deviceWidth * zoom,
              height: frameHeight * zoom
            },
            children: /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)("div", {
              className: "mdsc-ed-frame",
              style: {
                width: deviceWidth,
                transform: `scale(${zoom})`,
                ...(screenHeight && {
                  '--mdsc-ed-fold': `${screenHeight}px`
                })
              },
              "data-fold": screenHeight ? (0,external_wp_i18n_namespaceObject.sprintf)((0,external_wp_i18n_namespaceObject.__)('Bottom of a %1$d × %2$d screen', 'merck-del-moro-scene-slider'), deviceWidth, screenHeight) : undefined,
              ref: canvas,
              onPointerDown: onCanvasPointerDown,
              onPointerMove: onCanvasPointerMove,
              onPointerUp: onCanvasPointerUp,
              onPointerCancel: onCanvasPointerUp,
              onDoubleClick: onCanvasDoubleClick,
              onClickCapture: event => {
                if (preview && event.target.closest('a')) {
                  event.preventDefault();
                  notify((0,external_wp_i18n_namespaceObject.__)('Links are not followed in the preview.', 'merck-del-moro-scene-slider'));
                }
              },
              children: [/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Stage, {
                doc: doc,
                slideId: slide.id,
                playing: playing,
                replay: replay,
                layerAttrs: layerAttrs,
                preview: preview,
                label: name,
                onArea: setArea
              }), overlay]
            })
          })
        }), !preview && /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Timeline, {
          doc: doc,
          slide: slide,
          selectedLayerId: layerId,
          onSelect: selectLayer,
          change: change,
          playing: playing,
          replay: replay
        })]
      }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Inspector, {
        doc: doc,
        device: device,
        slide: slide,
        slideIndex: slideIndex,
        layer: layer,
        tab: tab,
        setTab: setTab,
        layerBox: ownBox,
        change: change,
        onDuplicateLayer: duplicateLayer,
        onDeleteLayer: id => void deleteLayer(id),
        onUngroup: ungroup,
        onMoveToGroup: moveToGroup,
        onSelectLayer: selectLayer
      })]
    })]
  });
}
;// ./src/admin/index.tsx
// Scene Slider › Sliders: the slider list and the full-screen visual editor, one app on
// WordPress' own React (wp.element). The page's URL says which screen shows:
//   admin.php?page=mdscene              the list
//   admin.php?page=mdscene&new=1        the list, with "New slider" open
//   admin.php?page=mdscene&slider=12    the editor






function readRoute() {
  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get('slider'));
  if (Number.isInteger(id) && id > 0) return {
    screen: 'editor',
    id
  };
  return {
    screen: 'list',
    create: params.get('new') === '1'
  };
}

/** Moves between the screens without reloading the page (the back button works too). */
function admin_navigate(to) {
  const url = new URL(window.location.href);
  url.searchParams.delete('slider');
  url.searchParams.delete('new');
  if (to.slider) url.searchParams.set('slider', String(to.slider));
  if (to.create) url.searchParams.set('new', '1');
  window.history.pushState({}, '', url);
  window.dispatchEvent(new Event('mdscene:navigate'));
}
function App() {
  const [route, setRoute] = (0,external_wp_element_namespaceObject.useState)(readRoute);
  (0,external_wp_element_namespaceObject.useEffect)(() => {
    const update = () => setRoute(readRoute());
    window.addEventListener('popstate', update);
    window.addEventListener('mdscene:navigate', update);
    return () => {
      window.removeEventListener('popstate', update);
      window.removeEventListener('mdscene:navigate', update);
    };
  }, []);
  (0,external_wp_element_namespaceObject.useEffect)(() => {
    document.body.classList.toggle('mdsc-editing-screen', route.screen === 'editor');
    window.scrollTo(0, 0);
  }, [route]);
  return /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsxs)(external_ReactJSXRuntime_namespaceObject.Fragment, {
    children: [route.screen === 'editor' ? /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Editor, {
      sliderId: route.id,
      onExit: () => admin_navigate({})
    }, route.id) : /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(SliderList, {
      initialCreate: route.create,
      onOpen: id => admin_navigate({
        slider: id
      })
    }), /*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(Overlays, {})]
  });
}
const root = document.getElementById('mdscene-app');
if (root) (0,external_wp_element_namespaceObject.createRoot)(root).render(/*#__PURE__*/(0,external_ReactJSXRuntime_namespaceObject.jsx)(App, {}));
/******/ })()
;