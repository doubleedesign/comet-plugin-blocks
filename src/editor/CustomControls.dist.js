const {
  useState: useState$3
} = wp.element;
const FieldTooltip = ({
  tooltip
}) => {
  const [container, setContainer] = useState$3(null);
  if (!tooltip) {
    return null;
  }
  return wp.element.createElement("span", {
    className: "comet-field-tooltip",
    ref: setContainer
  });
};

const CONTAINER_SIZES = [{
  label: 'Full-width',
  value: 'fullwidth'
}, {
  label: 'Wide',
  value: 'wide'
}, {
  label: 'Contained',
  value: 'contained'
}, {
  label: 'Narrow',
  value: 'narrow'
}];

const {
  useMemo: useMemo$7
} = wp.element;
const {
  SelectControl: SelectControl$4
} = wp.components;
const ContainerSize = ({
  attributes,
  setAttributes
}) => {
  if (!attributes?.size && !attributes?.innerSize) {
    return null;
  }
  if (!attributes?.innerSize) {
    return wp.element.createElement(ContainerOnly, {
      attributes: attributes,
      setAttributes: setAttributes
    });
  }
  return wp.element.createElement(ContainerAndInner, {
    attributes: attributes,
    setAttributes: setAttributes
  });
};
const ContainerOnly = ({
  attributes,
  setAttributes
}) => {
  return wp.element.createElement(SelectControl$4, {
    label: wp.element.createElement(wp.element.Fragment, null, "Container size", wp.element.createElement(FieldTooltip, {
      tooltip: 'Represents the maximum width of the content area inside the block; may appear to have no effect on smaller viewports'
    })),
    value: attributes.size,
    options: CONTAINER_SIZES,
    onChange: newSize => setAttributes({
      size: newSize
    })
  });
};
const ContainerAndInner = ({
  attributes,
  setAttributes
}) => {
  const options = CONTAINER_SIZES;
  const innerOptions = [{
    label: 'Auto (do not override)',
    value: 'fullwidth'
  },
  // needs to have the same values or we have a bad time with the compatibility logic
  {
    label: 'Wide',
    value: 'wide'
  }, {
    label: 'Contained',
    value: 'contained'
  }, {
    label: 'Narrow',
    value: 'narrow'
  }];
  const updateContainerSize = newSize => {
    setAttributes({
      size: newSize
    });
    // If the inner size was larger than the new container size, update it to be the same
    const innerSizeIndex = options.findIndex(option => option.value === attributes.innerSize);
    if (innerSizeIndex > options.findIndex(option => option.value === newSize)) {
      setAttributes({
        innerSize: newSize
      });
    }
  };
  const updateinnerSize = newSize => {
    setAttributes({
      innerSize: newSize
    });
    // If the inner size is being set larger than the current container size, update the container to match
    const containerSizeIndex = options.findIndex(option => option.value === attributes.size);
    if (options.findIndex(option => option.value === newSize) < containerSizeIndex) {
      setAttributes({
        size: newSize
      });
    }
  };
  // Filter inner options to only those smaller than or equal to the container size
  const filteredInnerOptions = useMemo$7(() => {
    const containerSizeIndex = options.findIndex(option => option.value === attributes.size);
    return innerOptions.slice(containerSizeIndex);
  }, [attributes.size]);
  return wp.element.createElement(wp.element.Fragment, null, wp.element.createElement(SelectControl$4, {
    label: wp.element.createElement(wp.element.Fragment, null, "Container size", wp.element.createElement(FieldTooltip, {
      tooltip: 'Represents the maximum width of the content area inside the block; may appear to have no effect on smaller viewports'
    })),
    value: attributes.size,
    options: options,
    onChange: updateContainerSize
  }), wp.element.createElement(SelectControl$4, {
    label: wp.element.createElement(wp.element.Fragment, null, "Inner content size", wp.element.createElement(FieldTooltip, {
      tooltip: 'Optionally override the inner content\'s overall max width; may appear to have no effect on smaller viewports'
    })),
    value: attributes.innerSize,
    options: filteredInnerOptions,
    onChange: updateinnerSize
  }));
};

const {
  __experimentalToggleGroupControlOption
} = wp.components;
function ToggleGroupOption({
  label,
  value,
  showTooltip,
  ariaLabel,
  ...rest
}) {
  const ToggleGroupControlOption = __experimentalToggleGroupControlOption;
  return wp.element.createElement(ToggleGroupControlOption, {
    label: label,
    value: value,
    showTooltip: showTooltip || typeof label !== 'string',
    "aria-label": ariaLabel,
    ...rest
  });
}

const {
  __experimentalToggleGroupControl
} = wp.components;
function ToggleGroup({
  label,
  value,
  onChange,
  options,
  ...rest
}) {
  const ToggleGroupControl = __experimentalToggleGroupControl;
  return wp.element.createElement(ToggleGroupControl, {
    className: "comet-toggle-group",
    isBlock: true,
    label: label,
    onChange: onChange,
    value: value,
    ...rest
  }, options.map(option => wp.element.createElement(ToggleGroupOption, {
    key: option.value,
    ...option
  })));
}

const {
  forwardRef: forwardRef$1,
  cloneElement
} = wp.element;

// packages/icons/src/icon/index.ts
/**
* Return an SVG icon.
*
* @param props The component props.
*
* @return Icon component
*/
var icon_default = forwardRef$1(({
  icon,
  size = 24,
  style,
  ...props
}, ref) => {
  const intrinsicStyle = icon.props.style;
  const mergedStyle = intrinsicStyle || style ? {
    ...intrinsicStyle,
    ...style
  } : void 0;
  return cloneElement(icon, {
    width: size,
    height: size,
    ...props,
    ...(mergedStyle ? {
      style: mergedStyle
    } : {}),
    ref
  });
});

function r(e){var t,f,n="";if("string"==typeof e||"number"==typeof e)n+=e;else if("object"==typeof e)if(Array.isArray(e)){var o=e.length;for(t=0;t<o;t++)e[t]&&(f=r(e[t]))&&(n&&(n+=" "),n+=f);}else for(f in e)e[f]&&(n&&(n+=" "),n+=f);return n}function clsx(){for(var e,t,f=0,n="",o=arguments.length;f<o;f++)(e=arguments[f])&&(t=r(e))&&(n&&(n+=" "),n+=t);return n}

const {
  forwardRef,
  createElement
} = wp.element;
const {
  jsx: jsx$b
} = ReactJSXRuntime;

/**
* @param {React.ComponentPropsWithoutRef<'path'>} props
*
* @return {React.JSX.Element} Path component
*/
const Path = props => createElement("path", props);
/**
* @param {React.ComponentPropsWithoutRef<'rect'>} props
*
* @return {React.JSX.Element} Rect component
*/
const Rect = props => createElement("rect", props);
const SVG = forwardRef(
/**
* @param {SVGProps}                          props isPressed indicates whether the SVG should appear as pressed.
*                                                  Other props will be passed through to svg component.
* @param {React.ForwardedRef<SVGSVGElement>} ref   The forwarded ref to the SVG element.
*
* @return {React.JSX.Element} Stop component
*/
({
  className,
  isPressed,
  ...props
}, ref) => {
  const appliedProps = {
    ...props,
    className: clsx(className, {
      "is-pressed": isPressed
    }) || void 0,
    "aria-hidden": true,
    focusable: false
  };
  return /* @__PURE__ */jsx$b("svg", {
    ...appliedProps,
    ref
  });
});
SVG.displayName = "SVG";

const {
  jsx: jsx$a
} = ReactJSXRuntime;

// packages/icons/src/library/grid.tsx
var grid_default = /* @__PURE__ */jsx$a(SVG, {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24",
  style: {
    fill: "none"
  },
  stroke: "currentColor",
  strokeWidth: "1.5",
  children: /* @__PURE__ */jsx$a(Path, {
    d: "M12 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V12M12 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V12M12 4.75V19.25M12 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V12M12 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V12M19.25 12H4.75"
  })
});

const {
  jsx: jsx$9
} = ReactJSXRuntime;

// packages/icons/src/library/post-list.tsx
var post_list_default = /* @__PURE__ */jsx$9(SVG, {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24",
  style: {
    fill: "none"
  },
  stroke: "currentColor",
  strokeWidth: "1.5",
  children: /* @__PURE__ */jsx$9(Path, {
    d: "M7 10H8.5M10 10H17M7 14H8.5M10 14H17M6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V18C4.75 18.6904 5.30964 19.25 6 19.25Z"
  })
});

const GroupLayout = ({
  attributes,
  setAttributes
}) => {
  // TODO: Use component defaults from comet JS object (which are set using the PHP global Config object). They should take precedence over block.json
  if (!attributes?.layout) {
    return null;
  }
  return wp.element.createElement(ToggleGroup, {
    label: "Group layout",
    help: "Note: Items may stack on small viewports regardless of the layout selection.",
    onChange: value => setAttributes({
      layout: value
    }),
    value: attributes.layout,
    options: [{
      label: wp.element.createElement(icon_default, {
        icon: post_list_default
      }),
      ariaLabel: 'List',
      value: 'list'
    }, {
      label: wp.element.createElement(icon_default, {
        icon: grid_default
      }),
      ariaLabel: 'Grid',
      value: 'grid'
    }]
  });
};

const {
  jsxs: jsxs$5,
  jsx: jsx$8
} = ReactJSXRuntime;

// packages/icons/src/library/justify-bottom.tsx
var justify_bottom_default = /* @__PURE__ */jsxs$5(SVG, {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24",
  style: {
    fill: "none"
  },
  stroke: "currentColor",
  strokeWidth: "1.5",
  children: [/* @__PURE__ */jsx$8(Path, {
    d: "M4 19.25H20"
  }), /* @__PURE__ */jsx$8(Rect, {
    x: "9",
    y: "4",
    width: "6",
    height: "11",
    fill: "currentColor",
    stroke: "none"
  })]
});

const {
  jsxs: jsxs$4,
  jsx: jsx$7
} = ReactJSXRuntime;

// packages/icons/src/library/justify-center-vertical.tsx
var justify_center_vertical_default = /* @__PURE__ */jsxs$4(SVG, {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24",
  style: {
    fill: "none"
  },
  stroke: "currentColor",
  strokeWidth: "1.5",
  children: [/* @__PURE__ */jsx$7(Path, {
    d: "M4 12H20"
  }), /* @__PURE__ */jsx$7(Rect, {
    x: "9",
    y: "4",
    width: "6",
    height: "16",
    fill: "currentColor",
    stroke: "none"
  })]
});

const {
  jsxs: jsxs$3,
  jsx: jsx$6
} = ReactJSXRuntime;

// packages/icons/src/library/justify-top.tsx
var justify_top_default = /* @__PURE__ */jsxs$3(SVG, {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24",
  style: {
    fill: "none"
  },
  stroke: "currentColor",
  strokeWidth: "1.5",
  children: [/* @__PURE__ */jsx$6(Rect, {
    x: "9",
    y: "9",
    width: "6",
    height: "11",
    fill: "currentColor",
    stroke: "none"
  }), /* @__PURE__ */jsx$6(Path, {
    d: "M4 4.75H20"
  })]
});

/* global wp */
const VerticalAlignment = ({
  attributes,
  setAttributes
}) => {
  // TODO: Use component defaults from comet JS object (which are set using the PHP global Config object). They should take precedence over block.json
  if (!attributes?.vAlign) {
    return null;
  }
  // We generally do not expect a component to support both "group layout" (grid or list) and vertical alignment
  if (attributes?.layout) {
    return null;
  }
  return wp.element.createElement(ToggleGroup, {
    label: "Vertical alignment",
    onChange: value => setAttributes({
      vAlign: value
    }),
    value: attributes.vAlign,
    options: [{
      label: wp.element.createElement(icon_default, {
        icon: justify_top_default
      }),
      value: 'start',
      ariaLabel: 'Top'
    }, {
      label: wp.element.createElement(icon_default, {
        icon: justify_center_vertical_default
      }),
      value: 'center',
      ariaLabel: 'Middle'
    }, {
      label: wp.element.createElement(icon_default, {
        icon: justify_bottom_default
      }),
      value: 'end',
      ariaLabel: 'Bottom'
    }]
  });
};

const {
  jsxs: jsxs$2,
  jsx: jsx$5
} = ReactJSXRuntime;

// packages/icons/src/library/justify-center.tsx
var justify_center_default = /* @__PURE__ */jsxs$2(SVG, {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24",
  style: {
    fill: "none"
  },
  stroke: "currentColor",
  strokeWidth: "1.5",
  children: [/* @__PURE__ */jsx$5(Path, {
    d: "M12 20V4"
  }), /* @__PURE__ */jsx$5(Rect, {
    x: "4",
    y: "9",
    width: "16",
    height: "6",
    fill: "currentColor",
    stroke: "none"
  })]
});

const {
  jsxs: jsxs$1,
  jsx: jsx$4
} = ReactJSXRuntime;

// packages/icons/src/library/justify-left.tsx
var justify_left_default = /* @__PURE__ */jsxs$1(SVG, {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24",
  style: {
    fill: "none"
  },
  stroke: "currentColor",
  strokeWidth: "1.5",
  children: [/* @__PURE__ */jsx$4(Path, {
    d: "M4.75 4V20"
  }), /* @__PURE__ */jsx$4(Rect, {
    x: "9",
    y: "9",
    width: "11",
    height: "6",
    fill: "currentColor",
    stroke: "none"
  })]
});

const {
  jsxs,
  jsx: jsx$3
} = ReactJSXRuntime;

// packages/icons/src/library/justify-right.tsx
var justify_right_default = /* @__PURE__ */jsxs(SVG, {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24",
  style: {
    fill: "none"
  },
  stroke: "currentColor",
  strokeWidth: "1.5",
  children: [/* @__PURE__ */jsx$3(Rect, {
    x: "4",
    y: "9",
    width: "11",
    height: "6",
    fill: "currentColor",
    stroke: "none"
  }), /* @__PURE__ */jsx$3(Path, {
    d: "M19.25 20V4"
  })]
});

/* global wp */
const HorizontalAlignment = ({
  attributes,
  setAttributes
}) => {
  if (!attributes?.hAlign) {
    return null;
  }
  if (attributes.layout && attributes.layout === 'list') {
    return null;
  }
  return wp.element.createElement(ToggleGroup, {
    label: wp.element.createElement(wp.element.Fragment, null, "Horizontal Alignment", wp.element.createElement(FieldTooltip, {
      tooltip: 'How to align the content if it does not take up the full width of the container'
    })),
    "aria-label": "Horizontal alignment",
    onChange: value => setAttributes({
      hAlign: value
    }),
    value: attributes.hAlign,
    options: [{
      label: wp.element.createElement(icon_default, {
        icon: justify_left_default
      }),
      value: 'start',
      ariaLabel: 'Left'
    }, {
      label: wp.element.createElement(icon_default, {
        icon: justify_center_default
      }),
      value: 'center',
      ariaLabel: 'Center'
    }, {
      label: wp.element.createElement(icon_default, {
        icon: justify_right_default
      }),
      value: 'end',
      ariaLabel: 'Right'
    }]
  });
};

const {
  jsx: jsx$2
} = ReactJSXRuntime;

// packages/icons/src/library/arrow-down.tsx
var arrow_down_default = /* @__PURE__ */jsx$2(SVG, {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24",
  style: {
    fill: "none"
  },
  stroke: "currentColor",
  strokeWidth: "1.5",
  children: /* @__PURE__ */jsx$2(Path, {
    d: "M12 4V19M7 14L12 19L17 14"
  })
});

const {
  jsx: jsx$1
} = ReactJSXRuntime;

// packages/icons/src/library/arrow-right.tsx
var arrow_right_default = /* @__PURE__ */jsx$1(SVG, {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24",
  style: {
    fill: "none"
  },
  stroke: "currentColor",
  strokeWidth: "1.5",
  children: /* @__PURE__ */jsx$1(Path, {
    d: "M4 12L19 12M14 17L19 12L14 7"
  })
});

/* global wp */
const LayoutOrientation = ({
  attributes,
  setAttributes
}) => {
  if (!attributes?.orientation) {
    return null;
  }
  // We generally do not expect a component to support both "group layout" (grid or list) and orientation
  if (attributes?.layout) {
    return null;
  }
  return wp.element.createElement(ToggleGroup, {
    label: "Orientation",
    onChange: value => setAttributes({
      orientation: value
    }),
    value: attributes.orientation,
    options: [{
      label: wp.element.createElement(icon_default, {
        icon: arrow_right_default
      }),
      ariaLabel: 'Horizontal',
      value: 'horizontal'
    }, {
      label: wp.element.createElement(icon_default, {
        icon: arrow_down_default
      }),
      ariaLabel: 'Vertical',
      value: 'vertical'
    }]
  });
};

/* global wp */
/* eslint-disable max-len */
const {
  RangeControl: RangeControl$1
} = wp.components;
const ContentMaxWidth = ({
  name,
  attributes,
  setAttributes
}) => {
  if (!attributes?.contentMaxWidth) {
    return null;
  }
  const defaultValue = comet?.defaults?.[name.replace('comet/', '')]?.contentMaxWidth ?? wp.data.select('core/blocks').getBlockType(name)?.attributes?.contentMaxWidth?.default ?? 50;
  return wp.element.createElement(RangeControl$1
  // @ts-expect-error TS2322: Type Element is not assignable to type string
  , {
    // @ts-expect-error TS2322: Type Element is not assignable to type string
    label: wp.element.createElement(wp.element.Fragment, null, "Content max width", wp.element.createElement(FieldTooltip, {
      tooltip: 'The preferred width of the inner content relative to the container on viewports large enough to accommodate it; may be wider on smaller viewports'
    })),
    initialPosition: attributes.contentMaxWidth,
    onChange: value => setAttributes({
      contentMaxWidth: value
    }),
    max: 100,
    min: 30,
    allowReset: true,
    resetFallbackValue: defaultValue
  });
};

/* eslint-disable max-len */
/* global comet, wp */
const {
  __experimentalNumberControl: __experimentalNumberControl$1
} = wp.components;
const MaxPerRow = ({
  name,
  attributes,
  setAttributes
}) => {
  if (!attributes?.maxPerRow) {
    return null;
  }
  if (name !== 'comet/gallery' && attributes?.layout !== 'grid') {
    return null;
  }
  const NumberControl = __experimentalNumberControl$1;
  return wp.element.createElement(NumberControl, {
    label: wp.element.createElement(wp.element.Fragment, null, "Max per row", wp.element.createElement(FieldTooltip, {
      tooltip: 'The preferred number of items per row in containers wide enough to accommodate them; items may be stacked to a smaller number on smaller viewports'
    })),
    value: attributes.maxPerRow,
    min: 2,
    max: 6,
    onChange: newMax => {
      try {
        newMax = newMax ? parseInt(newMax) : attributes.maxPerRow;
      } catch {
        newMax = attributes.maxPerRow;
      }
      return setAttributes({
        maxPerRow: newMax
      });
    }
  });
};

const {
  __experimentalNumberControl
} = wp.components;
const ItemCount = ({
  attributes,
  setAttributes
}) => {
  if (!attributes?.itemCount) {
    return null;
  }
  if (!attributes?.layout) {
    return null;
  }
  const NumberControl = __experimentalNumberControl;
  return wp.element.createElement(NumberControl, {
    label: wp.element.createElement(wp.element.Fragment, null, "Item count", wp.element.createElement(FieldTooltip, {
      tooltip: 'How many items to display in total, if available'
    })),
    value: attributes.itemCount,
    min: 2,
    max: 12,
    onChange: newCount => setAttributes({
      itemCount: newCount
    })
  });
};

const {
  PanelRow,
  BaseControl,
  __experimentalUnitControl
} = wp.components;
const NegativeMargins = ({
  name,
  attributes,
  setAttributes
}) => {
  // Checking against potentially empty attribute values causes problems here so we have to check actual block types :(
  if (name !== 'comet/image') {
    return null;
  }
  const UnitControl = __experimentalUnitControl;
  return wp.element.createElement(BaseControl, {
    label: wp.element.createElement(wp.element.Fragment, null, "Negative margins ", wp.element.createElement(FieldTooltip, {
      tooltip: 'Bring the elements above or below this block closer to sit on top of the image by the given amount; note that on smaller viewports this may be overridden to ensure the image remains visible'
    }))
  }, wp.element.createElement(PanelRow, null, wp.element.createElement(UnitControl, {
    label: "Top",
    max: 0,
    value: attributes.negativeTopMargin,
    onChange: value => setAttributes({
      negativeTopMargin: value
    }),
    onUnitChange: unit => setAttributes({
      negativeTopMargin: `${parseFloat(attributes.negativeTopMargin)}${unit}`
    })
  }), wp.element.createElement(UnitControl, {
    label: "Bottom",
    max: 0,
    value: attributes.negativeBottomMargin,
    onChange: value => {
      return setAttributes({
        negativeBottomMargin: value
      });
    },
    onUnitChange: unit => {
      return setAttributes({
        negativeBottomMargin: `${parseFloat(attributes.negativeBottomMargin)}${unit}`
      });
    }
  })));
};

const {
  SelectControl: SelectControl$3
} = wp.components;
const AspectRatio = ({
  name,
  attributes,
  setAttributes
}) => {
  if (!attributes?.aspectRatio || !comet.aspectRatios) {
    return null;
  }
  const options = comet.aspectRatios.map(ratio => ({
    label: `${sentence_case(ratio.name)} (${ratio.value})`,
    value: ratio.value
  }));
  const label = name === 'comet/gallery' ? wp.element.createElement(wp.element.Fragment, null, "Aspect ratio", wp.element.createElement(FieldTooltip, {
    tooltip: 'The preferred aspect ratio for the image previews'
  })) : 'Aspect ratio';
  return wp.element.createElement(SelectControl$3, {
    label: label,
    value: attributes.aspectRatio?.value,
    options: options,
    onChange: newRatio => setAttributes({
      aspectRatio: newRatio
    })
  });
};
function sentence_case(text) {
  return text.toLowerCase().replace(/(^\w{1})|(\s+\w{1})/g, letter => letter.toUpperCase()).replaceAll('_', ' ');
}

const {
  jsx
} = ReactJSXRuntime;

// packages/icons/src/library/arrow-left.tsx
var arrow_left_default = /* @__PURE__ */jsx(SVG, {
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24",
  style: {
    fill: "none"
  },
  stroke: "currentColor",
  strokeWidth: "1.5",
  children: /* @__PURE__ */jsx(Path, {
    d: "M20 12L5 12M10 7L5 12L10 17"
  })
});

/* global wp */
const LayoutOrder = ({
  attributes,
  setAttributes
}) => {
  if (!attributes?.order) {
    return null;
  }
  // We generally do not expect a component to support both "group layout" (grid or list) and order.
  // Order is for pretty specific use cases like "Copy + image"
  if (attributes?.layout) {
    return null;
  }
  // Similarly it doesn't make sense to offer L-R and R-L options of the layout is not horizontal
  if (attributes?.orientation && attributes.orientation !== 'horizontal') {
    return null;
  }
  return wp.element.createElement(ToggleGroup, {
    label: "Order",
    onChange: value => setAttributes({
      order: value
    }),
    value: attributes.order,
    options: [{
      label: wp.element.createElement(icon_default, {
        icon: arrow_right_default
      }),
      ariaLabel: 'Left to Right',
      value: 'row'
    }, {
      label: wp.element.createElement(icon_default, {
        icon: arrow_left_default
      }),
      ariaLabel: 'Right to Left',
      value: 'row-reverse'
    }]
  });
};

/* global wp */
const {
  PanelBody: PanelBody$5
} = wp.components;
const LayoutControls = props => {
  // Columns has its own layout control group
  if (props.name === 'comet/columns') return null;
  // If the block does not have any layout attributes, do not render the controls
  const componentDefault = Object.keys(comet?.defaults?.[props?.name?.replace('comet/', '')] ?? {}) ?? [];
  const currentAttributes = Object.keys(props.attributes) ?? [];
  if (componentDefault.length === 0 && currentAttributes.length === 0) {
    return null;
  }
  const layoutAttributes = ['size', 'layout', 'orientation', 'hAlign', 'vAlign', 'backgroundType', 'maxPerRow'];
  const isNested = props?.context?.isNested;
  const hasLayoutAttributes = [...componentDefault, ...currentAttributes].filter(attr => {
    if (isNested) {
      return !['size'].includes(attr);
    }
    return true;
  }).some(attr => {
    return layoutAttributes.includes(attr);
  });
  if (!hasLayoutAttributes) {
    return null;
  }
  return wp.element.createElement(PanelBody$5, {
    title: "Layout",
    initialOpen: true
  }, !isNested && wp.element.createElement(ContainerSize, {
    ...props
  }), wp.element.createElement(AspectRatio, {
    ...props
  }), wp.element.createElement(ContentMaxWidth, {
    ...props
  }), wp.element.createElement(NegativeMargins, {
    ...props
  }), wp.element.createElement(GroupLayout, {
    ...props
  }), wp.element.createElement("div", {
    className: "components-base-control comet-control-pair"
  }, wp.element.createElement(ItemCount, {
    ...props
  }), wp.element.createElement(MaxPerRow, {
    ...props
  })), wp.element.createElement(LayoutOrientation, {
    ...props
  }), wp.element.createElement(LayoutOrder, {
    ...props
  }), wp.element.createElement(HorizontalAlignment, {
    ...props
  }), wp.element.createElement(VerticalAlignment, {
    ...props
  }));
};

function ColorSwatch({
  colorTheme,
  backgroundColor
}) {
  const defaultBackground = comet?.globalBackground ?? 'white';
  if (!colorTheme && !backgroundColor) {
    return wp.element.createElement(ColorSwatchInner, {
      caption: "No colour selected",
      backgroundColor: undefined
    });
  }
  if (!backgroundColor && colorTheme) {
    return wp.element.createElement(ColorSwatchInner, {
      colorTheme: colorTheme,
      caption: colorTheme,
      backgroundColor: defaultBackground
    });
  }
  if (!colorTheme && backgroundColor) {
    return wp.element.createElement(ColorSwatchInner, {
      backgroundColor: backgroundColor,
      caption: backgroundColor
    });
  }
  return wp.element.createElement(ColorSwatchInner, {
    caption: `${colorTheme} on ${backgroundColor}`,
    colorTheme: colorTheme,
    backgroundColor: backgroundColor
  });
}
function ColorSwatchInner({
  colorTheme,
  backgroundColor,
  caption
}) {
  const backgroundIsGradientOrUndefined = backgroundColor?.includes('-') || backgroundColor === undefined;
  return wp.element.createElement("figure", {
    className: "comet-color-swatch",
    "data-testid": "comet-color-swatch",
    "aria-label": `Colour preview: ${caption}`
  }, wp.element.createElement("div", {
    className: "comet-color-swatch__preview",
    "data-background": backgroundColor,
    "data-color-theme": colorTheme
  }, !backgroundIsGradientOrUndefined ? 'The quick brown fox jumps over the lazy dog' : null), wp.element.createElement("figcaption", {
    className: "comet-color-swatch__caption"
  }, caption));
}

function transformColorValueToKey(value) {
  if (!value || typeof value !== 'string') {
    return undefined;
  }
  if (value.startsWith('var(--color-')) {
    return value.replace('var(--color-', '').replace(')', '');
  }
  if (value.startsWith('var(--gradient-')) {
    return value.replace('var(--gradient-', '').replace(')', '');
  }
  if (value.startsWith('linear-gradient')) {
    const regex = /var\(--color-([a-zA-Z0-9]+)\)/g;
    const matches = [...value.matchAll(regex)]?.map(match => match[1]);
    const uniqueMatches = [...new Set(matches)];
    if (uniqueMatches.length == 2) {
      return `${uniqueMatches[0]}-${uniqueMatches[1]}`;
    }
  }
  console.log('unmatched value', value);
  return value;
}
function transformColorKeyToValue(key) {
  if (!key || typeof key !== 'string') {
    return undefined;
  }
  if (key.includes('-')) {
    return `var(--gradient-${key})`;
  }
  return `var(--color-${key})`;
}
function transformValueKeyToPair(key) {
  if (!key || typeof key !== 'string' || !key.includes('')) {
    return undefined;
  }
  if (key.includes(' on ')) {
    const [foreground, background] = key.split(' on ');
    return {
      foreground: foreground.trim(),
      background: background.trim()
    };
  }
  return {
    foreground: key.split('-')[0],
    background: key.split('-')[1]
  };
}
function transformColorPairsToPalette(pairs) {
  return pairs.map(pair => ({
    name: `${pair.foreground} on ${pair.background}`,
    slug: `${pair.foreground}-${pair.background}`,
    // eslint-disable-next-line max-len
    gradient: `linear-gradient(135deg, var(--color-${pair.foreground}) 0%, var(--color-${pair.foreground}) 50%, var(--color-${pair.background}) 50%, var(--color-${pair.background}) 100%)`
  }));
}
function difference(array1, array2) {
  return array1.filter(item => !array2.some(otherItem => otherItem.slug === item.slug));
}

const {
  useMemo: useMemo$6
} = wp.element;
const useHoverAndFocus = ({
  element,
  onEnterButton,
  onLeaveButton
}) => {
  const buttons = useMemo$6(() => {
    if (!element) {
      return [];
    }
    return Array.from(element.querySelectorAll('button, [role="button"]'));
  }, [element]);
  const handleOn = event => {
    onEnterButton((event.target.ariaLabel || event.target.innerText).toLowerCase());
  };
  const handleOff = () => {
    onLeaveButton();
  };
  buttons.forEach(button => {
    button.addEventListener('mouseenter', handleOn);
    button.addEventListener('mouseleave', handleOff);
    button.addEventListener('focus', handleOn);
    button.addEventListener('blur', handleOff);
    return () => {
      button.removeEventListener('mouseenter', handleOn);
      button.removeEventListener('mouseleave', handleOff);
      button.removeEventListener('focus', handleOn);
      button.removeEventListener('blur', handleOff);
    };
  });
};

const {
  useState: useState$2,
  useMemo: useMemo$5,
  useCallback: useCallback$3,
  useRef: useRef$1,
  useEffect: useEffect$3
} = wp.element;
const {
  ColorPalette
} = wp.components;
function ColorPalettePicker({
  previewType,
  value,
  onChange,
  ...props
}) {
  const elementRef = useRef$1(null);
  const [activeValue, setActiveValue] = useState$2(value);
  const [mounted, setMounted] = useState$2(false);
  // Trigger a re-render when the ref has mounted so the useHoverAndFocus hook gets the resolved element, not null
  useEffect$3(() => {
    if (elementRef?.current) {
      setMounted(true);
    }
  }, [elementRef]);
  // Because the individual colour palette swatches are buried deep in the imported components,
  // which don't have callback props for the events we want to use,
  // this is a somewhat hacky way of finding them to temporarily swap our preview swatch on hover/focus.
  useHoverAndFocus({
    element: elementRef?.current,
    onEnterButton: slug => setActiveValue(slug),
    onLeaveButton: () => setActiveValue(value)
  });
  // Handle an actual selection change (click/Enter)
  const handleChange = useCallback$3(newValue => {
    const valueKey = transformColorValueToKey(newValue);
    setActiveValue(valueKey);
    onChange(valueKey);
  }, []);
  const gradientAsColorPair = transformValueKeyToPair(activeValue);
  const swatchValues = useMemo$5(() => {
    if (previewType === 'content') {
      return gradientAsColorPair ? {
        colorTheme: gradientAsColorPair.foreground,
        backgroundColor: gradientAsColorPair.background
      } : {
        colorTheme: activeValue,
        backgroundColor: undefined
      };
    }
    return {
      colorTheme: undefined,
      backgroundColor: activeValue
    };
  }, [activeValue, previewType, gradientAsColorPair]);
  return wp.element.createElement("div", {
    ref: elementRef,
    className: "comet-color-palette"
  }, wp.element.createElement(ColorSwatch, {
    ...swatchValues
  }), wp.element.createElement(ColorPalettePickerInner, {
    ...props,
    value: value,
    onChange: handleChange
  }));
}
function ColorPalettePickerInner({
  colors = [],
  gradients = [],
  value,
  onChange,
  ...props
}) {
  const statusColors = useMemo$5(() => colors.filter(color => ['success', 'info', 'warning', 'error'].includes(color.slug)), [colors]);
  const brandColors = useMemo$5(() => difference(colors, statusColors), [colors, statusColors]);
  // Because we are working with a limited palette and CSS variables instead of raw colour values,
  // with some CSS adjustments we don't actually need to use the gradient-specific palette component
  // - we can treat them all as colours
  const combinedBrandPalette = useMemo$5(() => {
    return [...brandColors, ...gradients].reduce((acc, item) => {
      if ('color' in item) {
        acc.push(item);
        return acc;
      }
      if (['success', 'info', 'warning', 'error'].some(status => item.slug.includes(status))) {
        return acc;
      }
      acc.push({
        name: item.name,
        slug: item.slug,
        color: item.gradient
      });
      return acc;
    }, []);
  }, [colors, gradients]);
  const combinedStatusPalette = useMemo$5(() => {
    return [...statusColors, ...gradients].reduce((acc, item) => {
      if ('color' in item) {
        acc.push(item);
        return acc;
      }
      if (!['success', 'info', 'warning', 'error'].some(status => item.slug.includes(status))) {
        return acc;
      }
      acc.push({
        name: item.name,
        slug: item.slug,
        color: item.gradient
      });
      return acc;
    }, []);
  }, [colors, gradients]);
  const multiPalette = useMemo$5(() => {
    return [{
      name: 'Brand colours',
      slug: 'brand',
      colors: combinedBrandPalette
    }, {
      name: 'Status colours',
      slug: 'status',
      colors: combinedStatusPalette
    }];
  }, [brandColors, statusColors]);
  return wp.element.createElement(ColorPalette, {
    ...props,
    className: "comet-color-palette__picker",
    asButtons: true,
    headingLevel: "3",
    colors: statusColors.length > 0 ? multiPalette : combinedBrandPalette,
    disableCustomColors: true,
    enableAlpha: false,
    value: transformColorKeyToValue(value),
    onChange: (newValue, index, slug) => {
      if (slug) {
        onChange(slug);
      } else {
        // Sometimes the underlying component doesn't pass the slug back up even when we've definitely provided it,
        // so we need a fallback to handle that scenario
        onChange(transformColorValueToKey(newValue));
      }
    }
  });
}

const {
  createContext: createContext$1,
  useContext: useContext$1,
  useCallback: useCallback$2
} = wp.element;
const ColourContext = createContext$1({
  values: {},
  onChange: () => {}
});
const ColourContextProvider = ({
  values,
  onChange,
  children
}) => {
  const handleChange = useCallback$2(newValue => {
    const transformedNewValue = Object.keys(newValue).reduce((acc, key, index) => {
      const value = newValue[key];
      acc[key] = value ? transformColorValueToKey(value) : undefined;
      return acc;
    }, {});
    onChange(transformedNewValue);
  }, []);
  return wp.element.createElement(ColourContext.Provider, {
    value: {
      values,
      onChange: handleChange
    }
  }, children);
};
const useColourContext = () => {
  const context = useContext$1(ColourContext);
  if (!context) {
    throw new Error('useColourContext must be called from within the ColourContextProvider');
  }
  return context;
};
const useSingleColourContext = key => {
  const context = useContext$1(ColourContext);
  if (!context) {
    throw new Error('useSingleColourContext must be called from within the ColourContextProvider');
  }
  const {
    values,
    onChange
  } = context;
  const handleSingleValueChange = useCallback$2(value => {
    onChange({
      [key]: value
    });
  }, [onChange]);
  return {
    value: values[key],
    onChange: value => {
      handleSingleValueChange(value);
    }
  };
};

const {
  Dropdown,
  Button
} = wp.components;
const {
  createContext,
  useContext,
  useRef
} = wp.element;
function PopupMenu({
  testId,
  className,
  children,
  onToggle,
  onClose
}) {
  const triggerRef = useRef(null);
  const popoverAnchorRef = useRef(null);
  if (!Array.isArray(children) || children.length !== 2) {
    console.error('PopupMenu must contain PopupMenu.Trigger and PopupMenu.Content as children');
    return null;
  }
  const trigger = children.find(child => child.type === PopupMenu.Trigger);
  const content = children.find(child => child.type === PopupMenu.Content);
  if (!trigger || !content) {
    console.error('PopupMenu must contain PopupMenu.Trigger and PopupMenu.Content as children');
    return null;
  }
  return wp.element.createElement("div", {
    ref: popoverAnchorRef,
    className: `${className} comet-popup`,
    "data-testid": testId
  }, wp.element.createElement(Dropdown, {
    renderToggle: renderProps => wp.element.createElement(RenderPropProvider, {
      ref: triggerRef,
      ...renderProps,
      onToggle: () => {
        renderProps.onToggle();
        onToggle?.({
          isOpen: !renderProps.isOpen
        });
      },
      onClose: () => {
        renderProps.onClose();
        onClose?.();
      }
    }, trigger),
    renderContent: renderProps => wp.element.createElement(RenderPropProvider, {
      ref: popoverAnchorRef,
      ...renderProps,
      onToggle: () => {
        renderProps.onToggle();
        onToggle?.({
          isOpen: !renderProps.isOpen
        });
      },
      onClose: () => {
        renderProps.onClose();
        onClose?.();
      }
    }, content),
    popoverProps: {
      inline: true,
      anchorRef: popoverAnchorRef,
      className: 'comet-popup__content'
    }
  }));
}
const RenderPropContext = createContext(null);
// Wrapping the children inside PopupMenu with RenderPropContext.Provider directly doesn't wrap them properly,
// but doing it this way does ¯\_(ツ)_/¯
function RenderPropProvider({
  children,
  ...renderProps
}) {
  return wp.element.createElement(RenderPropContext.Provider, {
    value: renderProps
  }, children);
}
PopupMenu.Trigger = function Trigger({
  ariaLabel,
  children
}) {
  const renderProps = useContext(RenderPropContext);
  if (!renderProps) throw new Error('PopupMenu.Trigger must be used inside PopupMenu');
  return wp.element.createElement(Button, {
    className: "comet-popup__trigger",
    onClick: () => {
      renderProps?.onToggle();
      renderProps?.isOpen && renderProps?.onClose();
    },
    "aria-expanded": renderProps.isOpen,
    ref: renderProps.ref,
    "aria-label": ariaLabel
  }, children);
};
PopupMenu.Content = function Content({
  children
}) {
  const renderProps = useContext(RenderPropContext);
  if (!renderProps) throw new Error('PopupMenu.Content must be used inside PopupMenu');
  return wp.element.createElement("div", {
    ref: renderProps.ref
  }, typeof children === 'function' ? children(renderProps) : null);
};

const {
  ColorIndicator: ColorIndicator$1
} = wp.components;
const {
  useEffect: useEffect$2,
  useMemo: useMemo$4
} = wp.element;
function ContextualColorPaletteDropdown({
  colorContextKey,
  ...props
}) {
  const {
    value,
    onChange
  } = useSingleColourContext(colorContextKey ?? 'colorTheme');
  return wp.element.createElement(ColorPaletteDropdown, {
    ...props,
    value: value,
    onChange: onChange,
    previewType: colorContextKey === 'colorTheme' ? 'content' : 'background'
  });
}
function ColorPaletteDropdown({
  value,
  label,
  palette,
  onChange,
  clearable = false,
  previewType = 'background'
}) {
  useEffect$2(() => {
    if (!palette) return;
    if (!value) return; // allows clearing the value
    function validateValue(value) {
      return palette.find(color => color.slug === value) !== undefined;
    }
    // If the current value is not valid, default to the first palette option
    if (!validateValue(value) && palette?.[0]?.slug) {
      onChange(palette[0].slug);
    }
  }, [value, palette]);
  const singleColours = useMemo$4(() => {
    return palette.filter(color => !color.slug.includes('-'));
  }, [palette]);
  const gradients = useMemo$4(() => {
    return palette.filter(color => color.slug.includes('-')).map(item => ({
      name: item.name,
      slug: item.slug,
      gradient: `var(--gradient-${item.slug})`
    }));
  }, [palette]);
  return wp.element.createElement(PopupMenu, {
    className: "comet-color-controls__item",
    "data-testid": "comet-single-color-selector"
  }, wp.element.createElement(PopupMenu.Trigger, {
    ariaLabel: label
  }, label, value && value.includes('-') ? wp.element.createElement(ColorIndicator$1, {
    colorValue: `var(--gradient-${value})`,
    "data-testid": "comet-color-indicator",
    "aria-label": `Selected colours: ${value.replace('-', ' and ')}`
  }) : wp.element.createElement(ColorIndicator$1, {
    colorValue: value ? `var(--color-${value})` : undefined,
    "data-testid": "comet-color-indicator",
    "aria-label": value ? `Selected colour: ${value}` : 'No colour selected'
  })), wp.element.createElement(PopupMenu.Content, null, ({
    onToggle
  }) => wp.element.createElement(ColorPalettePicker, {
    clearable: clearable,
    value: value,
    colors: singleColours,
    gradients: gradients,
    previewType: previewType,
    onChange: newValue => {
      onChange(newValue);
      onToggle(); // close dropdown after selection
    }
  })));
}

var ColourTypeLabel;
(function (ColourTypeLabel) {
  ColourTypeLabel["COLOUR_THEME"] = "Colour theme";
  ColourTypeLabel["BACKGROUND"] = "Background colour";
  ColourTypeLabel["SECTION_BACKGROUND"] = "Section background";
  ColourTypeLabel["PAIR"] = "Colour pair";
})(ColourTypeLabel || (ColourTypeLabel = {}));

const {
  useMemo: useMemo$3,
  useState: useState$1,
  useEffect: useEffect$1,
  useCallback: useCallback$1
} = wp.element;
const {
  ColorIndicator
} = wp.components;
function ContextualColorPairDropdown({
  blockName,
  ...props
}) {
  const {
    values,
    onChange
  } = useColourContext();
  const pairs = comet?.colourPairOverrides?.[blockName] ?? comet?.colourPairs ?? [];
  const palette = transformColorPairsToPalette(pairs);
  // Neither the foreground/colorTheme nor backgroundColor should be undefined,
  // unlike other ColorState controls, hence sticking with the ColorPair type here.
  const mappedValues = useMemo$3(() => ({
    foreground: values.colorTheme,
    background: values?.backgroundColor
  }), [values.colorTheme, values.backgroundColor]);
  const handleChange = useCallback$1(newValues => {
    onChange({
      colorTheme: newValues.foreground,
      backgroundColor: newValues.background
    });
  }, []);
  return wp.element.createElement(ColorPairPaletteDropdown, {
    ...props,
    value: mappedValues,
    palette: palette,
    onChange: handleChange
  });
}
function ColorPairPaletteDropdown({
  label = ColourTypeLabel.PAIR,
  value,
  palette,
  onChange
}) {
  const [foreground, setForeground] = useState$1(value?.foreground ?? '');
  const [background, setBackground] = useState$1(value?.background ?? comet?.globalBackground ?? 'white');
  const doChange = useCallback$1((newForeground, newBackground) => {
    setForeground(newForeground);
    setBackground(newBackground);
    onChange({
      foreground: newForeground,
      background: newBackground
    });
  }, [onChange]);
  useEffect$1(() => {
    if (!palette) return;
    if (Object.values(value).every(val => val === undefined)) return;
    function validatePair(value) {
      return palette.find(pair => pair.slug === `${value.foreground}-${value.background}`);
    }
    if (!validatePair(value) && palette.length > 0) {
      // If the current value is not valid, default to the first palette option
      const defaultForeground = palette[0].slug.split('-')[0];
      const defaultBackground = palette[0].slug.split('-')[1];
      doChange(defaultForeground, defaultBackground);
    }
  }, [value, palette]);
  const handleChange = newValue => {
    // New value is the gradient string; find the matching palette object
    const matchedPair = palette.find(pair => pair.slug === newValue);
    if (matchedPair) {
      const [newForeground, newBackground] = matchedPair.slug.split('-');
      doChange(newForeground, newBackground);
    }
  };
  const previewIndicator = useMemo$3(() => {
    // eslint-disable-next-line max-len
    return `linear-gradient(135deg, var(--color-${foreground}) 0%, var(--color-${foreground}) 50%, var(--color-${background}) 50%, var(--color-${background}) 100%)`;
  }, [foreground, background]);
  return wp.element.createElement(PopupMenu, {
    className: "comet-color-controls__item",
    "data-testid": "comet-color-pair-selector"
  }, wp.element.createElement(PopupMenu.Trigger, {
    ariaLabel: label
  }, label, wp.element.createElement(ColorIndicator, {
    colorValue: previewIndicator,
    "data-testid": "comet-color-pair-indicator",
    "aria-label": `Selected colours: ${foreground} on ${background}`
  })), wp.element.createElement(PopupMenu.Content, null, ({
    onToggle
  }) => wp.element.createElement(ColorPalettePicker, {
    value: `${foreground}-${background}`,
    gradients: palette,
    previewType: "content",
    onChange: newValue => {
      handleChange(newValue);
      onToggle(); // close dropdown after selection
    }
  })));
}

function useValidatedPalette({
  blockName,
  palette,
  isNested = false
}) {
  const paletteToUse = palette || comet?.palette;
  if (!paletteToUse) {
    console.error(`No palette provided or available for useValidatedPalette for block ${blockName}`);
    return null;
  }
  let result = Object.entries(paletteToUse || {})?.filter(([key, value]) => {
    if (isNested || blockName === 'comet/group') {
      return !['black'].includes(key);
    }
    return !['black', 'white'].includes(key);
  })?.map(([key, value]) => ({
    slug: key,
    name: key,
    color: value
  }))?.sort((a, b) => {
    const order = ['white', 'dark', 'light', 'primary', 'secondary', 'accent'];
    const aIndex = order.indexOf(a.slug);
    const bIndex = order.indexOf(b.slug);
    if (aIndex === -1 && bIndex === -1) {
      return 0;
    }
    if (aIndex === -1) {
      return 1;
    }
    if (bIndex === -1) {
      return -1;
    }
    return aIndex - bIndex;
  });
  // Most blocks shouldn't have access to the status/message type colours, only brand colours, whereas others are the opposite
  if (['comet/callout'].includes(blockName)) {
    result = result.filter(color => ['error', 'success', 'info', 'warning'].includes(color.slug));
  } else if (['comet/separator'].includes(blockName)) {
    result = result.filter(color => !['error', 'success', 'info', 'warning', 'light'].includes(color.slug));
  } else if (['comet/copy-image'].includes(blockName)) {
    result = result.filter(color => !['error', 'success', 'info', 'warning', 'light', 'accent'].includes(color.slug));
  } else if (!['comet/copy'].includes(blockName)) {
    result = result.filter(color => !['error', 'success', 'info', 'warning'].includes(color.slug));
  }
  if (!result || result.length === 0) {
    return null;
  }
  return result;
}

function ColorComboPreview({
  colorTheme,
  backgroundColor,
  sectionBackground
}) {
  return wp.element.createElement("div", {
    className: "comet-color-combo-preview",
    "data-testid": "comet-color-combo-preview",
    "data-background": sectionBackground || backgroundColor,
    role: "presentation"
  }, wp.element.createElement("div", {
    className: "comet-color-combo-preview__content",
    "data-background": sectionBackground ? backgroundColor : undefined,
    "data-color-theme": colorTheme
  }, wp.element.createElement("p", {
    style: {
      color: `var(--color-${colorTheme})`
    }
  }, "The quick brown fox jumps over the lazy dog")));
}

/* global wp */
const {
  useMemo: useMemo$2
} = wp.element;
const {
  PanelBody: PanelBody$4
} = wp.components;
const ColorControls = props => {
  if (!Object.keys(props?.attributes).some(attr => ['colorTheme', 'backgroundColor', 'sectionBackground'].includes(attr))) {
    return null;
  }
  return wp.element.createElement(PanelBody$4, {
    title: "Colours",
    initialOpen: true,
    className: `comet-color-controls comet-color-controls--${props?.name?.split('/')[1]}`
  }, wp.element.createElement(ColorControlsInner, {
    ...props
  }));
};
function ColorControlsInner({
  name,
  context,
  attributes,
  setAttributes
}) {
  const singleColourPalette = useValidatedPalette({
    blockName: name,
    palette: comet?.filteredPalette ?? comet?.palette
  });
  const singleBackgroundPalette = useValidatedPalette({
    blockName: name,
    isNested: context?.isNested || attributes.sectionBackground !== undefined || attributes.sectionBackground !== 'none',
    palette: comet?.palette
  });
  const sectionBackgrounds = comet?.sectionBackgrounds ? Object.entries(comet?.sectionBackgrounds).map(([key, value]) => ({
    slug: key,
    name: key,
    color: value
  })) : [];
  if (!singleColourPalette && !singleBackgroundPalette && !sectionBackgrounds) {
    return;
  }
  const hasColorThemeSupport = Object.keys(attributes).includes('colorTheme');
  const hasBackgroundColorSupport = Object.keys(attributes).includes('backgroundColor');
  const hasSectionBackgroundSupport = sectionBackgrounds.length > 0 && Object.keys(attributes).includes('sectionBackground');
  if (!hasColorThemeSupport && !hasBackgroundColorSupport && !hasSectionBackgroundSupport) {
    return null;
  }
  const componentDefault = comet?.defaults?.[name.replace('comet/', '')] ?? {};
  const values = useMemo$2(() => ({
    colorTheme: attributes?.colorTheme ?? componentDefault?.colorTheme ?? null,
    backgroundColor: attributes?.backgroundColor ?? componentDefault?.backgroundColor ?? null,
    sectionBackground: attributes?.sectionBackground ?? componentDefault?.sectionBackground ?? null
  }), [attributes, componentDefault]);
  const showColourPairControl = hasBackgroundColorSupport && hasColorThemeSupport;
  const showSingleColourThemeControl = !showColourPairControl && !hasBackgroundColorSupport && hasColorThemeSupport;
  const showSingleBackgroundColourControl = !showColourPairControl && hasBackgroundColorSupport && !hasColorThemeSupport;
  const showSectionBackgroundControl = useMemo$2(() => hasSectionBackgroundSupport && !context?.isNested, [context?.isNested]);
  return wp.element.createElement(ColourContextProvider, {
    values: values,
    onChange: setAttributes
  }, showSingleColourThemeControl && singleColourPalette && wp.element.createElement(ContextualColorPaletteDropdown, {
    colorContextKey: "colorTheme",
    label: ColourTypeLabel.COLOUR_THEME,
    palette: singleColourPalette
  }), showSingleBackgroundColourControl && singleBackgroundPalette && wp.element.createElement(ContextualColorPaletteDropdown, {
    colorContextKey: "backgroundColor",
    label: ColourTypeLabel.BACKGROUND,
    palette: singleBackgroundPalette,
    clearable: true
  }), showColourPairControl && wp.element.createElement(wp.element.Fragment, null, wp.element.createElement(ColorComboPreview, {
    colorTheme: attributes?.colorTheme,
    backgroundColor: attributes?.backgroundColor,
    sectionBackground: attributes?.sectionBackground !== 'none' ? attributes?.sectionBackground : undefined
  }), wp.element.createElement(ContextualColorPairDropdown, {
    blockName: name.split('/')[1]
  })), showSectionBackgroundControl && wp.element.createElement(ContextualColorPaletteDropdown, {
    colorContextKey: "sectionBackground",
    label: ColourTypeLabel.SECTION_BACKGROUND,
    palette: sectionBackgrounds,
    clearable: true
  }));
}

const {
  ExternalLink,
  SelectControl: SelectControl$2
} = wp.components;
const HtmlTag = ({
  name,
  attributes,
  setAttributes
}) => {
  if (!attributes?.tagName) {
    return null;
  }
  const options = [{
    label: 'div',
    value: 'div'
  }, {
    label: 'section',
    value: 'section'
  }];
  // TODO: Find a way to set the available tags per-block based on what the underlying PHP component supports
  if (name === 'comet/gallery') {
    options.push({
      label: 'figure',
      value: 'figure'
    });
  }
  return wp.element.createElement(SelectControl$2, {
    label: wp.element.createElement(wp.element.Fragment, null, "HTML Element", wp.element.createElement(FieldTooltip, {
      tooltip: 'The HTML tag to use for the block container, or in some cases the main content within'
    })),
    help: wp.element.createElement(wp.element.Fragment, null, "HTML tags are used to structure content and are important for machine-readability, such as by assistive technologies and search engines.\u00A0", wp.element.createElement(ExternalLink, {
      href: 'https://developer.mozilla.org/en-US/docs/Web/HTML'
    }, "Learn more about HTML")),
    value: attributes.tagName,
    options: options,
    onChange: value => setAttributes({
      tagName: value
    })
  });
};

const {
  ToggleControl
} = wp.components;
function ToggleSwitch({
  label,
  tooltip,
  checked = false,
  onChange,
  ...rest
}) {
  return wp.element.createElement(ToggleControl, {
    className: "comet-toggle-switch",
    checked: checked,
    label: tooltip ? wp.element.createElement(wp.element.Fragment, null, wp.element.createElement("span", null, label), wp.element.createElement(FieldTooltip, {
      tooltip: tooltip
    })) : label,
    onChange: onChange,
    ...rest
  });
}

const {
  PanelBody: PanelBody$3
} = wp.components;
const {
  useState
} = wp.element;
const GalleryControls = ({
  name,
  attributes,
  setAttributes
}) => {
  if (name !== 'comet/gallery') {
    return null;
  }
  const [clickBehaviour, setClickBehaviour] = useState('none');
  const options = [{
    label: 'None',
    value: 'none'
  }, {
    label: 'Lightbox',
    value: 'lightbox',
    showTooltip: true,
    ariaLabel: 'When a visitor clicks on an image, open a larger version in an overlay'
  }, {
    label: 'Links',
    value: 'links',
    showTooltip: true,
    ariaLabel: 'When a visitor clicks on an image that has an external URL set, open that URL in a new tab'
  }];
  return wp.element.createElement(PanelBody$3, {
    title: "Gallery options",
    initialOpen: true
  }, wp.element.createElement(ToggleSwitch, {
    key: "captions",
    checked: attributes.captions,
    label: "Show image captions if available",
    onChange: value => setAttributes({
      captions: value
    })
  }), wp.element.createElement(ToggleSwitch, {
    key: "imageCrop",
    checked: attributes.imageCrop,
    label: "Crop images",
    tooltip: "If enabled, images will scale and be centered in the available space; if disabled they will be cropped to fill the space. This setting does not affect the image when open in the lightbox.",
    onChange: value => setAttributes({
      imageCrop: value
    })
  }), wp.element.createElement(ToggleGroup, {
    label: "Click behaviour",
    onChange: value => {
      setClickBehaviour(value ?? 'none');
      switch (value) {
        case 'lightbox':
          setAttributes({
            lightbox: true,
            externalLinks: false
          });
          break;
        case 'links':
          setAttributes({
            lightbox: false,
            externalLinks: true
          });
          break;
        default:
          setAttributes({
            lightbox: false,
            externalLinks: false
          });
      }
    },
    value: clickBehaviour,
    options: options
  }));
};

/* global wp */
const {
  RangeControl
} = wp.components;
const BackgroundOpacity = ({
  name,
  attributes,
  setAttributes
}) => {
  if (!attributes?.backgroundOpacity) {
    return null;
  }
  const defaultValue = comet?.defaults?.[name.replace('comet/', '')]?.backgroundOpacity ?? wp?.data?.select('core/blocks')?.getBlockType(name)?.attributes?.backgroundOpacity?.default ?? 0;
  return wp.element.createElement(RangeControl, {
    initialPosition: attributes.backgroundOpacity ?? defaultValue,
    onChange: value => setAttributes({
      backgroundOpacity: value
    }),
    label: "Background opacity",
    max: 100,
    min: 0,
    allowReset: false,
    resetFallbackValue: defaultValue
  });
};

const {
  SelectControl: SelectControl$1
} = wp.components;
const BackgroundType = ({
  attributes,
  setAttributes
}) => {
  if (!attributes?.backgroundType) {
    return null;
  }
  const options = [{
    label: 'Content',
    value: 'content'
  }, {
    label: 'Overlay',
    value: 'overlay'
  }];
  return wp.element.createElement(SelectControl$1, {
    label: "Background type",
    value: attributes.backgroundType,
    options: options,
    onChange: newType => setAttributes({
      backgroundType: newType
    })
  });
};

const {
  PanelBody: PanelBody$2
} = wp.components;
function BannerControls(props) {
  if (props.name !== 'comet/banner') {
    return null;
  }
  return wp.element.createElement(PanelBody$2, {
    title: "Banner Options",
    initialOpen: true
  }, wp.element.createElement(BackgroundOpacity, {
    ...props
  }), wp.element.createElement(BackgroundType, {
    ...props
  }));
}

const {
  PanelBody: PanelBody$1
} = wp.components;
const {
  useCallback,
  useEffect,
  useMemo: useMemo$1
} = wp.element;
function ColumnLayoutControls(props) {
  if (props.name !== 'comet/columns') {
    return null;
  }
  const {
    attributes,
    setAttributes
  } = props;
  const columnCount = wp.data.select('core/block-editor').getBlockCount(props.clientId);
  const showLayoutOptions = useMemo$1(() => {
    return attributes.qty > 1 && columnCount < attributes.qty;
  }, [attributes?.qty, columnCount]);
  const handleQtyChange = useCallback(newQty => {
    setAttributes({
      qty: newQty
    });
  }, [setAttributes]);
  const handleLayoutChange = useCallback(newLayout => {
    setAttributes({
      columnLayout: newLayout
    });
  }, [setAttributes]);
  useEffect(() => {
    // Automatically increase the column count if more columns (inner blocks) are added than currently selected
    if (columnCount > attributes.qty) {
      setAttributes({
        qty: columnCount
      });
    }
    // If the columns fill the available slots, there is no need for these attributes so set them to fallback values
    // (undefined can cause them to disappear because of the controls' display logic)
    if (columnCount === attributes.qty) {
      setAttributes({
        hAlign: 'center',
        columnLayout: 'even'
      });
    }
  }, [columnCount, attributes.qty, setAttributes]);
  /* eslint-disable max-len */
  return wp.element.createElement(PanelBody$1, {
    title: "Layout",
    initialOpen: true
  }, wp.element.createElement(ContainerSize, {
    ...props
  }), wp.element.createElement("div", {
    className: "comet-column-layout-controls"
  }, wp.element.createElement("div", {
    className: "comet-column-layout-controls__qty"
  }, wp.element.createElement(ToggleGroup, {
    label: wp.element.createElement(wp.element.Fragment, null, "Number of columns", wp.element.createElement(FieldTooltip, {
      tooltip: 'The maximum number of slots to divide the available space into'
    })),
    "aria-label": "Maximum number of columns",
    value: attributes?.qty ?? columnCount ?? 2,
    onChange: handleQtyChange,
    options: [{
      value: 2,
      ariaLabel: 'Split in half (2 columns)',
      label: getIconForEvenLayout(2),
      disabled: columnCount > 2
    }, {
      value: 3,
      showTooltip: true,
      ariaLabel: 'Split into thirds (3 columns)',
      label: getIconForEvenLayout(3),
      disabled: columnCount > 3
    }, {
      value: 4,
      ariaLabel: 'Split into quarters (4 columns)',
      label: getIconForEvenLayout(4),
      disabled: columnCount > 4
    }]
  })), showLayoutOptions && wp.element.createElement("div", {
    className: "comet-column-layout-controls__layout"
  }, wp.element.createElement(ToggleGroup, {
    onChange: handleLayoutChange,
    value: attributes.columnLayout ?? 'even',
    label: wp.element.createElement(wp.element.Fragment, null, "Layout", wp.element.createElement(FieldTooltip, {
      tooltip: 'How to distribute columns when there are fewer blocks than the number of columns selected'
    })),
    "aria-label": "Column layout",
    help: "Note: Blocks will stack on small viewports regardless of the layout selection.",
    options: [{
      value: 'expand-last',
      ariaLabel: 'Expand last column',
      label: wp.element.createElement("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        width: "16",
        height: "16",
        fill: "currentColor",
        className: "bi bi-layout-sidebar",
        viewBox: "0 0 16 16"
      }, wp.element.createElement("path", {
        d: "M0 3a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2zm5-1v12h9a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1zM4 2H2a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h2z"
      }))
    }, {
      value: 'even',
      ariaLabel: 'Even columns',
      label: getIconForEvenLayout(attributes.qty)
    }, {
      value: 'expand-first',
      ariaLabel: 'Expand first column',
      label: wp.element.createElement("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        width: "16",
        height: "16",
        fill: "currentColor",
        className: "bi bi-layout-sidebar-reverse",
        viewBox: "0 0 16 16"
      }, wp.element.createElement("path", {
        d: "M16 3a2 2 0 0 0-2-2H2a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2zm-5-1v12H2a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zm1 0h2a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-2z"
      }))
    }]
  }))), columnCount !== attributes.qty && wp.element.createElement(HorizontalAlignment, {
    ...props
  }), wp.element.createElement(VerticalAlignment, {
    ...props
  }));
}
function getIconForEvenLayout(qty) {
  switch (qty) {
    case 2:
      return wp.element.createElement("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        width: "16",
        height: "16",
        fill: "currentColor",
        viewBox: "0 0 16 16"
      }, wp.element.createElement("path", {
        d: "M0 3a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2zm8.5-1v12H14a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1zm-1 0H2a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h5.5z"
      }));
    case 3:
      return wp.element.createElement("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        width: "16",
        height: "16",
        fill: "currentColor",
        viewBox: "0 0 16 16"
      }, wp.element.createElement("path", {
        d: "M0 1.5A1.5 1.5 0 0 1 1.5 0h13A1.5 1.5 0 0 1 16 1.5v13a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 0 14.5zM1.5 1a.5.5 0 0 0-.5.5v13a.5.5 0 0 0 .5.5H5V1zM10 15V1H6v14zm1 0h3.5a.5.5 0 0 0 .5-.5v-13a.5.5 0 0 0-.5-.5H11z"
      }));
    case 4:
      return wp.element.createElement("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        version: "1.1",
        viewBox: "0 0 16 16"
      }, wp.element.createElement("path", {
        d: "M14,1H2C.9,1,0,1.9,0,3v10c0,1.1.9,2,2,2h12c1.1,0,2-.9,2-2V3c0-1.1-.9-2-2-2ZM1,13V3c0-.55.45-1,1-1h1.75v12h-1.75c-.55,0-1-.45-1-1ZM7.5,14h-2.75V2h2.75v12ZM8.5,2h2.75v12h-2.75V2ZM15,13c0,.55-.45,1-1,1h-1.75V2h1.75c.55,0,1,.45,1,1v10Z"
      }));
    default:
      return null;
  }
}

const {
  InspectorAdvancedControls,
  InspectorControls: InspectorControls$1
} = wp.blockEditor; /**
                    * Render the WordPress BlockEdit component with controls for custom attributes
                    */
function CometBlockControls({
  BlockEdit,
  ...props
}) {
  return wp.element.createElement(wp.element.Fragment, null, wp.element.createElement("div", {
    className: "comet-plugin-blocks-custom-controls"
  }, wp.element.createElement(InspectorControls$1, null, wp.element.createElement(LayoutControls, {
    ...props
  }), wp.element.createElement(ColumnLayoutControls, {
    ...props,
    attributes: {
      ...props.attributes,
      qty: props?.attributes?.qty ?? 2
    }
  }), wp.element.createElement(ColorControls, {
    ...props
  }), wp.element.createElement(BannerControls, {
    ...props
  }), wp.element.createElement(GalleryControls, {
    ...props
  })), wp.element.createElement(InspectorAdvancedControls, null, wp.element.createElement(HtmlTag, {
    ...props
  }))), wp.element.createElement(BlockEdit, {
    ...props
  }));
}

/* global wp */
const {
  addFilter
} = wp.hooks;
const {
  InspectorControls
} = wp.blockEditor;
const ServerSideRender = wp.serverSideRender;
const {
  PanelBody,
  SelectControl
} = wp.components;
const {
  useMemo
} = wp.element;

/**
 * Note: This file needs to be compiled (Rollup is configured for this)
 * and the compiled *dist.js loaded into the editor via the enqueue_block_editor_assets PHP hook
 */
wp.domReady(() => {
  addFilter('editor.BlockEdit', 'comet-plugin-blocks/custom-controls', BlockEdit => props => {
    const BlockEditComponent = useMemo(() => {
      if (props?.name === 'ninja-forms/form') {
        return NinjaFormsControls;
      }
      return CometBlockControls;
    }, [props?.name]);
    const className = getInnerblockClassname(props);
    return /*#__PURE__*/React.createElement("div", {
      className: `comet-block-edit-wrapper ${className}`,
      "data-block": props.name
    }, /*#__PURE__*/React.createElement(BlockEditComponent, Object.assign({
      BlockEdit: BlockEdit
    }, props)));
  });
});

/**
 * If this is an inner block, its parent *should* have its class name and block attributes added around its <InnerBlocks> in BlockRenderer.php.
 * This allows us to add the assumed class name for the children here to mimic the HTML structure of the front-end as closely as possible.
 * There's still some extra wrappers related to editor functionality, so a small amount of CSS is sometimes needed, but this approach keeps that to a minimum.
 *
 * Note: This is only relevant to block -> innerblock structures, because the outer block does not use render.php on the back-end.
 * All other blocks use the same PHP to render the block in the editor preview and on the front-end, so there's no extra steps required.
 *
 * Another note: The parent block needs providesContext:name and inner block needs usesContext:parent
 * in their respective block.jsons for this to work.
 *
 * @param props
 * @returns {string}
 */
function getInnerblockClassname(props) {
  if (!props?.context?.parent) {
    return '';
  }
  if (props.context.parent === 'comet/columns') {
    return 'columns__column';
  }
  const parentShortName = props.context.parent.replace('comet/', '');
  const thisBlockShortName = props.name.replace('comet/', '');
  return `${parentShortName}__${thisBlockShortName}`;
}

/**
 * Recreate the Ninja Form selector dropdown control so that it is wrapped in the same components as our custom controls,
 * and also enables us to use server-side rendering for the block preview instead of BlockEdit
 * (which would render both the default preview + the default form selector)
 * @param {Object} props The block edit props
 *
 * FIXME: This currently gets stuck on the loading spinner when rendering the form.
 * FIXME: This needs colour and size (container width) controls.
 */
function NinjaFormsControls(props) {
  const {
    name,
    attributes,
    setAttributes
  } = props;
  if (name !== 'ninja-forms/form') {
    return null;
  }
  const options = Object.values(window?.nfFormsBlock?.forms)?.map(({
    formID,
    formTitle
  }) => ({
    label: `${formTitle} (ID: ${formID})`,
    value: formID
  }));
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "comet-plugin-blocks-custom-controls"
  }, /*#__PURE__*/React.createElement(InspectorControls, null, /*#__PURE__*/React.createElement(PanelBody, {
    title: "Content",
    initialOpen: true
  }, /*#__PURE__*/React.createElement(SelectControl, {
    label: "Form",
    size: '__unstable-large',
    value: attributes.formID,
    options: options ?? [],
    onChange: value => {
      setAttributes({
        formID: parseInt(value),
        formTitle: options.find(option => option.value === parseInt(value))?.label || ''
      });
    }
  })))), /*#__PURE__*/React.createElement(ServerSideRender, {
    block: "ninja-forms/form",
    attributes: props.attributes
  }));
}
//# sourceMappingURL=CustomControls.dist.js.map
