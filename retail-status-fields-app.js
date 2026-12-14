/* ==========================================================================
   Retail Statuses & Custom Fields — Talkdesk Cobalt Design System Prototype
   Built with React 18 + Official Talkdesk Cobalt CSS classes, ARIA patterns,
   Detail Page layout recipe (`recipes/detail-page.tsx`), and Dev Handoff Mode.
   ========================================================================== */
(function () {
  "use strict";

  const h = React.createElement;
  const { useState, useEffect, useRef } = React;

  /* ------------------------------------------------------------------------
     Portal & Floating Position Helper (@talkdesk/cobalt-react-portal-provider)
     ------------------------------------------------------------------------ */
  function renderInPortal(node) {
    if (typeof ReactDOM !== "undefined" && ReactDOM.createPortal && typeof document !== "undefined" && document.body) {
      return ReactDOM.createPortal(node, document.body);
    }
    return node;
  }

  function computeFloatingPosition(triggerEl, { width, matchTriggerWidth = false, estHeight = 220, align = "left", offset = 4 } = {}) {
    if (!triggerEl || typeof triggerEl.getBoundingClientRect !== "function") {
      return { position: "fixed", top: 0, left: 0, width: width || 240, zIndex: 9999 };
    }
    const rect = triggerEl.getBoundingClientRect();
    const vw = (typeof window !== "undefined" && window.innerWidth) || 1280;
    const vh = (typeof window !== "undefined" && window.innerHeight) || 800;
    const finalWidth = matchTriggerWidth ? Math.max(rect.width, 160) : width || 260;

    let left = align === "right" ? rect.right - finalWidth : rect.left;
    if (left + finalWidth > vw - 12) left = vw - finalWidth - 12;
    if (left < 12) left = 12;

    const spaceBelow = vh - rect.bottom - 12;
    const spaceAbove = rect.top - 12;
    if (spaceBelow < estHeight && spaceAbove > spaceBelow) {
      return { position: "fixed", bottom: vh - rect.top + offset, left, width: finalWidth, maxHeight: Math.max(Math.min(estHeight, spaceAbove - offset), 120), zIndex: 9999 };
    }
    return { position: "fixed", top: rect.bottom + offset, left, width: finalWidth, maxHeight: Math.max(Math.min(estHeight, spaceBelow - offset), 120), zIndex: 9999 };
  }

  /* ------------------------------------------------------------------------
     Official Talkdesk Cobalt Primitives (1:1 to @talkdesk/cobalt-react-*)
     ------------------------------------------------------------------------ */
  function Icon({ name, size = "small", color, className = "", "aria-hidden": ariaHidden = true }) {
    const cls = ["co-icon", size ? `co-icon--${size}` : "", className].filter(Boolean).join(" ");
    return h("i", { className: cls, "aria-hidden": ariaHidden, style: color ? { color } : undefined }, name);
  }

  function CobaltCard({ outlined = true, style, className = "", children, specNote }) {
    const cls = ["co-card", outlined ? "co-card--outlined" : "", className].filter(Boolean).join(" ");
    return h(
      "div",
      {
        className: cls,
        style,
        "data-cobalt-component": "Card",
        "data-cobalt-package": "@talkdesk/cobalt-react-card",
        "data-cobalt-props": specNote || (outlined ? "outlined" : "default"),
      },
      children
    );
  }

  function CobaltDivider({ style }) {
    return h("hr", {
      className: "co-divider",
      style,
      "data-cobalt-component": "Divider",
      "data-cobalt-package": "@talkdesk/cobalt-react-divider",
    });
  }

  function CobaltHeading({ level = 2, asLevel, scale = "medium", style, children }) {
    const visual = asLevel || level;
    const tag = `h${Math.min(Math.max(level, 1), 6)}`;
    const cls = ["co-heading", `co-heading--${visual}`, scale ? `co-heading--scale-${scale}` : ""].filter(Boolean).join(" ");
    return h(
      tag,
      {
        className: cls,
        style,
        "data-cobalt-component": "Heading",
        "data-cobalt-package": "@talkdesk/cobalt-react-typography",
        "data-cobalt-props": `level={${level}}${asLevel ? ` asLevel={${asLevel}}` : ""} scale="${scale}"`,
      },
      children
    );
  }

  function CobaltText({ size = "medium", weight = "regular", variant = "default", as = "span", style, children }) {
    const cls = ["co-text", `co-text--${size}`, `co-text--weight-${weight}`].join(" ");
    return h(as, { className: cls, "data-co-variant": variant, style }, children);
  }

  function CobaltAvatar({ size = "medium", color = "basic", children, "aria-hidden": ariaHidden = true }) {
    return h(
      "div",
      {
        className: `co-avatar co-avatar--${size} co-avatar--${color}`,
        "aria-hidden": ariaHidden,
        "data-cobalt-component": "Avatar",
        "data-cobalt-package": "@talkdesk/cobalt-react-avatar",
        "data-cobalt-props": `size="${size}" color="${color}"`,
      },
      h("div", { className: "co-avatar__content" }, children)
    );
  }

  function CobaltTag({ size = "small", color = "light-gray", prefix, style, children }) {
    return h(
      "span",
      {
        className: `co-tag co-tag--${size} co-tag--${color}`,
        style,
        "data-cobalt-component": "Tag",
        "data-cobalt-package": "@talkdesk/cobalt-react-tag",
        "data-cobalt-props": `size="${size}" color="${color}"`,
      },
      prefix ? h("span", { className: "co-tag__prefix" }, prefix) : null,
      h("span", { className: "co-tag__label" }, children)
    );
  }

  function CobaltButton({ type = "primary", size = "medium", variation, shape, prefix, suffix, isDisabled = false, onPress, ariaLabel, className = "", style, children }) {
    const cls = ["co-button", `co-button--${type}`, `co-button--${size}`, variation ? `co-button--${variation}` : "", shape ? `co-button--${shape}` : "", className].filter(Boolean).join(" ");
    const propsDesc = [`type="${type}"`, `size="${size}"`, variation ? `variation="${variation}"` : "", shape ? `shape="${shape}"` : "", isDisabled ? "isDisabled" : ""].filter(Boolean).join(" ");
    return h(
      "button",
      {
        type: "button",
        className: cls,
        disabled: isDisabled,
        "data-disabled": isDisabled ? "" : undefined,
        onClick: isDisabled ? undefined : onPress,
        "aria-label": ariaLabel,
        style,
        "data-cobalt-component": "Button",
        "data-cobalt-package": "@talkdesk/cobalt-react-button",
        "data-cobalt-props": propsDesc,
      },
      prefix ? h("span", { className: "co-button__prefix" }, prefix) : null,
      children !== undefined && children !== null ? (shape === "compact" ? children : h("span", { className: "co-button__label" }, children)) : null,
      suffix ? h("span", { className: "co-button__suffix" }, suffix) : null
    );
  }

  function CobaltLink({ variation = "primary", isDisabled = false, onPress, style, children }) {
    return h(
      "button",
      {
        type: "button",
        className: `co-link co-link--${variation}`,
        disabled: isDisabled,
        onClick: isDisabled ? undefined : onPress,
        style,
        "data-cobalt-component": "Link",
        "data-cobalt-package": "@talkdesk/cobalt-react-link",
        "data-cobalt-props": `variation="${variation}"`,
      },
      children
    );
  }

  function CobaltTab({ active = false, size = "large", onPress, children }) {
    return h(
      "button",
      {
        type: "button",
        className: ["co-tab", `co-tab--${size}`, active ? "co-tab--active" : ""].filter(Boolean).join(" "),
        "aria-current": active ? "page" : undefined,
        onClick: onPress,
        style: { cursor: "pointer" },
        "data-cobalt-component": "Tab",
        "data-cobalt-package": "@talkdesk/cobalt-react-tab",
        "data-cobalt-props": `size="${size}" active={${active}}`,
      },
      children
    );
  }

  function CobaltToggle({ isSelected = false, isDisabled = false, size = "small", ariaLabel, onChange, children }) {
    const [hovered, setHovered] = useState(false);
    return h(
      "div",
      {
        className: "co-toggle",
        "data-co-size": size,
        "data-cobalt-component": "Toggle",
        "data-cobalt-package": "@talkdesk/cobalt-react-toggle",
        "data-cobalt-props": `size="${size}" isSelected={${!!isSelected}}${isDisabled ? " isDisabled" : ""}`,
      },
      h(
        "label",
        {
          className: "co-toggle__button",
          "data-selected": isSelected ? "" : undefined,
          "data-disabled": isDisabled ? "" : undefined,
          "data-hovered": hovered && !isDisabled ? "" : undefined,
          onMouseEnter: () => setHovered(true),
          onMouseLeave: () => setHovered(false),
        },
        h("input", {
          type: "checkbox",
          role: "switch",
          className: "co-sr-only",
          "aria-label": ariaLabel,
          checked: !!isSelected,
          disabled: isDisabled,
          onChange: (e) => !isDisabled && onChange(e.target.checked),
        }),
        h("span", { className: "co-toggle__track", "aria-hidden": "true" }, h("span", { className: "co-toggle__handle" })),
        children ? h("span", { className: "co-toggle__label" }, children) : null
      )
    );
  }

  function CobaltAccordion({ id, title, summary, badge, isExpanded, onToggle, children }) {
    const [hovered, setHovered] = useState(false);
    return h(
      "section",
      {
        id: `sec-${id}`,
        className: "co-accordion rsf-accordion",
        "data-co-variant": "basic",
        "data-co-edges": "bottom",
        "data-expanded": isExpanded ? "" : undefined,
        "data-cobalt-component": "Accordion",
        "data-cobalt-package": "@talkdesk/cobalt-react-accordion",
        "data-cobalt-props": `variant="basic" edges="bottom" isExpanded={${isExpanded}}`,
      },
      h(
        "h3",
        { className: "co-accordion__heading" },
        h(
          "button",
          {
            type: "button",
            className: "co-accordion__header",
            "aria-expanded": isExpanded,
            "aria-controls": `panel-${id}`,
            "data-hovered": hovered ? "" : undefined,
            onMouseEnter: () => setHovered(true),
            onMouseLeave: () => setHovered(false),
            onClick: onToggle,
          },
          h(
            "div",
            { className: "co-accordion__header-label", style: { display: "flex", flexDirection: "column", gap: 2, minWidth: 0 } },
            h(
              "div",
              { style: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" } },
              h(CobaltText, { weight: "medium", style: { fontSize: 15, lineHeight: "22px" } }, title),
              badge || null
            ),
            h(CobaltText, { size: "small", variant: "description" }, summary)
          ),
          h(Icon, { name: "expand_more", size: "small", className: "co-accordion__chevron" })
        )
      ),
      isExpanded
        ? h("div", { id: `panel-${id}`, className: "co-accordion__panel", role: "region" }, h("div", { className: "co-accordion__content" }, children))
        : null
    );
  }

  function CobaltSelectionGroup({ size = "small", ariaLabel, options, selectedKey, onChange }) {
    const [hoveredKey, setHoveredKey] = useState(null);
    return h(
      "div",
      {
        className: `co-selection-group co-selection-group--${size}`,
        "data-cobalt-component": "SelectionGroup",
        "data-cobalt-package": "@talkdesk/cobalt-react-selection-group",
        "data-cobalt-props": `size="${size}" selectionMode="single" selectedKeys={["${selectedKey}"]}`,
      },
      h(
        "div",
        { className: "co-selection-group__items", role: "radiogroup", "aria-label": ariaLabel },
        options.map((opt) => {
          const isSelected = opt.key === selectedKey;
          return h(
            "button",
            {
              key: opt.key,
              type: "button",
              role: "radio",
              "aria-checked": isSelected,
              "data-selected": isSelected ? "" : undefined,
              "data-hovered": hoveredKey === opt.key && !isSelected ? "" : undefined,
              className: "co-selection-group__option",
              onMouseEnter: () => setHoveredKey(opt.key),
              onMouseLeave: () => setHoveredKey(null),
              onClick: () => onChange(opt.key),
              style: { gap: 6, whiteSpace: "nowrap" },
            },
            h("span", null, opt.label),
            opt.count !== undefined ? h("span", { style: { opacity: 0.78, fontWeight: 400 } }, opt.count) : null
          );
        })
      )
    );
  }

  function CobaltTextInput({ label, size = "small", placeholder, value, maxLength, isDisabled = false, onChange, ariaLabel, style }) {
    const [focused, setFocused] = useState(false);
    return h(
      "div",
      {
        className: "co-field",
        style,
        "data-cobalt-component": "TextInput",
        "data-cobalt-package": "@talkdesk/cobalt-react-text-input",
        "data-cobalt-props": `${label ? `label="${label}" ` : ""}size="${size}"${isDisabled ? " isDisabled" : ""}`,
      },
      label ? h("div", { className: "co-field__labels" }, h("label", { className: "co-field__label" }, label)) : null,
      h(
        "div",
        { className: "co-text-input__group", "data-co-size": size, "data-focus-within": focused ? "" : undefined, "data-disabled": isDisabled ? "" : undefined },
        h("input", {
          type: "text",
          className: "co-text-input",
          placeholder,
          maxLength,
          disabled: isDisabled,
          "aria-label": ariaLabel || label || placeholder,
          value,
          onFocus: () => setFocused(true),
          onBlur: () => setFocused(false),
          onChange: (e) => onChange(e.target.value),
        })
      )
    );
  }

  function CobaltSearchInput({ size = "medium", placeholder, value, onChange, ariaLabel, style }) {
    const [focused, setFocused] = useState(false);
    return h(
      "div",
      {
        className: "co-field",
        style,
        "data-cobalt-component": "SearchInput",
        "data-cobalt-package": "@talkdesk/cobalt-react-search-input",
        "data-cobalt-props": `size="${size}" placeholder="${placeholder}"`,
      },
      h(
        "div",
        { className: "co-search-input__group", "data-co-size": size, "data-focus-within": focused ? "" : undefined },
        h(Icon, { name: "search", size: "tiny", className: "co-search-input__icon" }),
        h("input", {
          type: "search",
          className: "co-search-input",
          placeholder,
          "aria-label": ariaLabel || placeholder,
          value,
          onFocus: () => setFocused(true),
          onBlur: () => setFocused(false),
          onChange: (e) => onChange(e.target.value),
        }),
        value
          ? h("button", { type: "button", className: "co-search-input__clear-button", "aria-label": "Clear search", onClick: () => onChange("") }, h(Icon, { name: "close", size: "micro" }))
          : null
      )
    );
  }

  function CobaltDropdown({ label, size = "small", options, value, onChange, ariaLabel, style }) {
    const [open, setOpen] = useState(false);
    const [posStyle, setPosStyle] = useState(null);
    const wrapRef = useRef(null);
    const triggerRef = useRef(null);
    const popoverRef = useRef(null);

    const selectedObj = options.find((o) => o.value === value);

    const updatePosition = () => {
      if (!triggerRef.current) return;
      setPosStyle(computeFloatingPosition(triggerRef.current, { matchTriggerWidth: true, estHeight: Math.min(options.length * 40 + 12, 240), offset: 4 }));
    };

    useEffect(() => {
      if (!open) return;
      updatePosition();
      const onDoc = (e) => {
        if (!wrapRef.current?.contains(e.target) && !popoverRef.current?.contains(e.target)) setOpen(false);
      };
      const onEsc = (e) => {
        if (e.key === "Escape") setOpen(false);
      };
      document.addEventListener("mousedown", onDoc);
      document.addEventListener("keydown", onEsc);
      window.addEventListener("scroll", updatePosition, true);
      window.addEventListener("resize", updatePosition);
      return () => {
        document.removeEventListener("mousedown", onDoc);
        document.removeEventListener("keydown", onEsc);
        window.removeEventListener("scroll", updatePosition, true);
        window.removeEventListener("resize", updatePosition);
      };
    }, [open]);

    return h(
      "div",
      {
        ref: wrapRef,
        className: "co-field",
        style: { position: "relative", ...style },
        "data-cobalt-component": "Dropdown",
        "data-cobalt-package": "@talkdesk/cobalt-react-dropdown",
        "data-cobalt-props": `${label ? `label="${label}" ` : ""}size="${size}" value="${value}"`,
      },
      label ? h("div", { className: "co-field__labels" }, h("label", { className: "co-field__label" }, label)) : null,
      h(
        "div",
        { ref: triggerRef, className: "co-dropdown-trigger", "data-co-size": size },
        h("button", {
          type: "button",
          className: "co-dropdown-trigger__control",
          "aria-haspopup": "listbox",
          "aria-expanded": open,
          "aria-label": ariaLabel || label,
          onClick: () => {
            if (!open) updatePosition();
            setOpen(!open);
          },
        }),
        h("div", { className: "co-dropdown-trigger__content" }, h("span", { className: "co-dropdown-trigger__value" }, selectedObj ? selectedObj.label : value)),
        h("span", { className: "co-dropdown-trigger__chevron" }, h(Icon, { name: open ? "expand_less" : "expand_more", size: "small" }))
      ),
      open
        ? renderInPortal(
            h(
              "div",
              { ref: popoverRef, className: "co-dropdown-popover rsf-portal-layer", style: { ...(posStyle || { position: "fixed", top: 0, left: 0, width: 200, zIndex: 9999 }), overflowY: "auto" } },
              h(
                "ul",
                { role: "listbox", className: "co-dropdown-listbox" },
                options.map((opt) =>
                  h(
                    "li",
                    {
                      key: opt.value,
                      role: "option",
                      "aria-selected": value === opt.value,
                      "data-selected": value === opt.value ? "" : undefined,
                      className: "co-dropdown-item",
                      onClick: (e) => {
                        e.stopPropagation();
                        onChange(opt.value);
                        setOpen(false);
                      },
                    },
                    h("div", { className: "co-dropdown-item__content" }, opt.label)
                  )
                )
              )
            )
          )
        : null
    );
  }

  function CobaltCheckbox({ isSelected = false, onChange, children }) {
    const [hovered, setHovered] = useState(false);
    return h(
      "div",
      {
        className: "co-checkbox",
        "data-cobalt-component": "Checkbox",
        "data-cobalt-package": "@talkdesk/cobalt-react-checkbox",
        "data-cobalt-props": `isSelected={${isSelected}}`,
      },
      h(
        "label",
        {
          className: "co-checkbox__button",
          "data-selected": isSelected ? "" : undefined,
          "data-hovered": hovered ? "" : undefined,
          onMouseEnter: () => setHovered(true),
          onMouseLeave: () => setHovered(false),
          style: { minHeight: 24, userSelect: "none" },
        },
        h("input", { type: "checkbox", className: "co-sr-only", checked: isSelected, onChange: (e) => onChange(e.target.checked) }),
        children ? h("span", null, children) : null
      )
    );
  }

  function CobaltTooltipIcon({ icon = "lock", tooltip }) {
    const [show, setShow] = useState(false);
    const [pos, setPos] = useState(null);
    const ref = useRef(null);
    const open = () => {
      if (ref.current) setPos(computeFloatingPosition(ref.current, { width: 240, estHeight: 48, offset: 6 }));
      setShow(true);
    };
    return h(
      "span",
      {
        ref,
        tabIndex: 0,
        "aria-label": tooltip,
        onMouseEnter: open,
        onMouseLeave: () => setShow(false),
        onFocus: open,
        onBlur: () => setShow(false),
        style: { display: "inline-flex", alignItems: "center", justifyContent: "center", color: "var(--neutral-9)", cursor: "help" },
        "data-cobalt-component": "TooltipTrigger + Tooltip",
        "data-cobalt-package": "@talkdesk/cobalt-react-tooltip",
      },
      h(Icon, { name: icon, size: "tiny" }),
      show
        ? renderInPortal(
            h(
              "div",
              {
                role: "tooltip",
                className: "co-tooltip co-tooltip--dark",
                "data-co-size": "small",
                style: { ...(pos || { position: "fixed", top: 0, left: 0 }), width: "max-content", maxWidth: 280, zIndex: 10000, fontSize: 12, pointerEvents: "none" },
              },
              tooltip
            )
          )
        : null
    );
  }

  function CobaltMessage({ variation = "info", onDismiss, style, children }) {
    const icons = { info: "info", success: "check_circle", warning: "warning", error: "error" };
    return h(
      "div",
      {
        className: `co-message co-message--${variation}`,
        role: "status",
        style,
        "data-cobalt-component": "Message",
        "data-cobalt-package": "@talkdesk/cobalt-react-message",
        "data-cobalt-props": `variation="${variation}"`,
      },
      h(
        "div",
        { style: { display: "flex", alignItems: "center", gap: 10, padding: "10px 14px" } },
        h(Icon, { name: icons[variation] || "info", size: "small" }),
        h("div", { style: { flex: 1, minWidth: 0, lineHeight: "20px" } }, children),
        onDismiss ? h(CobaltLink, { onPress: onDismiss, style: { color: "inherit", fontWeight: 500, flexShrink: 0 } }, "Dismiss") : null
      )
    );
  }

  function CobaltPanel({ isOpen, onClose, title, subtitle, size = "medium", children, footer }) {
    if (!isOpen) return null;
    return renderInPortal(
      h(
        "div",
        {
          className: "co-panel__overlay",
          onClick: onClose,
          "data-cobalt-component": "ModalPanel",
          "data-cobalt-package": "@talkdesk/cobalt-react-panel",
          "data-cobalt-props": `size="${size}" position="end" isDismissible isOpen`,
        },
        h(
          "div",
          { className: "co-panel__container", "data-co-size": size, "data-co-position": "end", onClick: (e) => e.stopPropagation() },
          h(
            "aside",
            { className: "co-panel", role: "dialog", "aria-modal": "true", "aria-label": title, style: { "--panel-padding": "0px" } },
            h(
              "div",
              { className: "rsf-panel-header" },
              h(
                "div",
                { style: { minWidth: 0 } },
                h(CobaltHeading, { level: 2, asLevel: 3, scale: "medium", style: { fontWeight: 500 } }, title),
                subtitle ? h(CobaltText, { size: "small", variant: "description", as: "p", style: { margin: "2px 0 0" } }, subtitle) : null
              ),
              h(
                CobaltButton,
                { type: "secondary", variation: "transparent", shape: "compact", size: "small", ariaLabel: "Close panel", onPress: onClose },
                h(Icon, { name: "close", size: "small" })
              )
            ),
            h("div", { className: "rsf-panel-body" }, children),
            footer ? h("div", { className: "rsf-panel-footer" }, footer) : null
          )
        )
      )
    );
  }

  function CobaltModal({ isOpen, onClose, title, size = "large", children, footer }) {
    if (!isOpen) return null;
    const widths = { small: "440px", medium: "620px", large: "820px" };
    return renderInPortal(
      h(
        "div",
        { className: "co-modal__overlay", onClick: onClose, "data-cobalt-component": "Modal", "data-cobalt-package": "@talkdesk/cobalt-react-modal" },
        h(
          "div",
          { className: "co-modal", style: { "--dialog-width": widths[size] || "640px" }, onClick: (e) => e.stopPropagation() },
          h(
            "div",
            { className: "co-modal__dialog co-card", role: "dialog", "aria-modal": "true", "aria-label": title, style: { display: "flex", flexDirection: "column", maxHeight: "82vh" } },
            h(
              "div",
              { style: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 24px", borderBottom: "1px solid var(--neutral-4)" } },
              h(CobaltHeading, { level: 2, asLevel: 3, scale: "medium" }, title),
              h(CobaltButton, { type: "secondary", variation: "transparent", shape: "compact", size: "small", ariaLabel: "Close modal", onPress: onClose }, h(Icon, { name: "close", size: "small" }))
            ),
            h("div", { style: { padding: "20px 24px", overflowY: "auto", flex: 1 } }, children),
            footer ? h("div", { style: { padding: "14px 24px", borderTop: "1px solid var(--neutral-4)", display: "flex", justifyContent: "flex-end", gap: 10 } }, footer) : null
          )
        )
      )
    );
  }

  /* ------------------------------------------------------------------------
     Reference Data & Domain Logic (100% parity with original Retail HTML)
     ------------------------------------------------------------------------ */
  const human = (r) => {
    const t = String(r || "").toLowerCase().replace(/_/g, " ");
    return t.charAt(0).toUpperCase() + t.slice(1);
  };
  const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;
  const statusKey = (c, r) => `${c}.${r}`;

  const MEAN = { bad: "Act now", warn: "Needs attention", info: "In progress", ok: "Done", mute: "Closed" };
  const MEAN_OPTIONS = Object.entries(MEAN).map(([value, label]) => ({ value, label }));
  const TAG_COLOR = { bad: "light-red", warn: "light-orange", info: "light-blue", ok: "light-green", mute: "light-gray" };
  const COLOUR_NAME = { bad: "red", warn: "amber", info: "blue", ok: "green", mute: "grey" };

  const TYPES = [
    ["order", "Order"],
    ["shipping", "Shipping"],
    ["payment", "Payment"],
    ["delivery", "Delivery"],
    ["return", "Return"],
  ];
  const TNAME = Object.fromEntries(TYPES);
  const ALLT = TYPES.map((t) => t[0]);

  const PAGES = [
    ["recent", "Most recent order"],
    ["list", "Orders list"],
    ["detail", "Order details"],
  ];
  const PNAME = Object.fromEntries(PAGES);
  const SHORT = { recent: "Most recent", list: "List", detail: "Details" };

  const KNOWN = {
    order: [["CONFIRMED", "info"], ["CANCELED", "mute"]],
    shipping: [["UNFULFILLED", "info"], ["SCHEDULED", "info"], ["IN_PROGRESS", "info"], ["PARTIALLY_FULFILLED", "warn"], ["ON_HOLD", "warn"], ["FULFILLED", "info"], ["RESTOCKED", "mute"]],
    payment: [["PENDING", "warn"], ["AUTHORIZED", "warn"], ["PARTIALLY_PAID", "bad"], ["VOIDED", "warn"], ["PARTIALLY_REFUNDED", "info"], ["REFUNDED", "info"], ["PAID", "ok"]],
    delivery: [["CONFIRMED", "info"], ["IN_TRANSIT", "info"], ["OUT_FOR_DELIVERY", "info"], ["ATTEMPTED_DELIVERY", "warn"], ["DELAYED", "warn"], ["FAILURE", "bad"], ["READY_FOR_PICKUP", "info"], ["DELIVERED", "ok"]],
    return: [["REQUESTED", "warn"], ["OPEN", "info"], ["CLOSED", "ok"], ["DECLINED", "warn"], ["CANCELED", "mute"]],
  };
  const EXAMPLE = { order: "CONFIRMED", shipping: "PARTIALLY_FULFILLED", payment: "PARTIALLY_PAID", delivery: "DELIVERED", return: "REQUESTED" };

  const PRESETS = [
    ["rec", "Recommended", { recent: ["payment", "delivery", "return"], list: ["delivery", "return"], detail: ALLT }],
    ["all", "Everything", { recent: ALLT, list: ALLT, detail: ALLT }],
    ["dr", "Delivery and returns", { recent: ["delivery", "return"], list: ["delivery", "return"], detail: ["delivery", "return"] }],
    ["d", "Delivery only", { recent: ["delivery"], list: ["delivery"], detail: ["delivery"] }],
  ];

  const GUESS = { PENDING_CUSTOMS: "warn", MANUAL_REVIEW: "warn", ON_BACKORDER: "warn", IN_REVIEW: "warn" };
  const FTYPE = { gift_wrap: "Yes or no", action_available_from: "Date" };
  const C1 = ["shipment_terms", "gift_message", "preferred_courier", "delivery_notes"];
  const CONTACTS = [
    { id: 1, name: "Demo Contact 1", email: "demo1@example.com", phone: "+1 555 010 0101", n: 7, src: { recent: C1, list: C1, detail: [...C1, "gender", "material"] }, status: [["shipping", "ON_BACKORDER"]] },
    { id: 2, name: "Demo Contact 2", email: "demo2@example.com", phone: "+1 555 010 0102", n: 10, src: { recent: ["action_available_from"], list: ["action_available_from", "po_number"], detail: ["action_available_from", "po_number", "gift_wrap"] }, status: [["return", "IN_REVIEW"]] },
    { id: 3, name: "Demo Contact 3", email: "demo3@example.com", phone: "+1 555 010 0103", n: 4, src: { recent: ["shipment_terms"], list: "timeout", detail: "timeout" }, retry: { list: ["shipment_terms", "po_number"], detail: ["shipment_terms", "po_number", "gift_wrap"] } },
    { id: 4, name: "Demo Contact 4", email: "demo4@example.com", phone: "+1 555 010 0104", n: 2, src: { recent: [], list: [], detail: [] } },
  ];
  const MAXC = 3;

  const BY = {
    name: { label: "Name", hint: "Part of a name is enough. Try: demo", extract: (c) => c.name },
    phone: { label: "Phone", hint: "Part of a number is enough. Try: 555", extract: (c) => c.phone.replace(/\D/g, "") },
    email: { label: "Email", hint: "Part of an address is enough. Try: demo", extract: (c) => c.email },
  };

  function makeShowFromPreset(presetKey) {
    const m = PRESETS.find((x) => x[0] === presetKey)[2];
    const show = {};
    ALLT.forEach((c) => {
      show[c] = {};
      PAGES.forEach(([p]) => {
        show[c][p] = m[p].includes(c);
      });
    });
    return show;
  }

  function createInitialState(sys = "custom", isEmpty = false) {
    const custom = sys !== "shopify";
    const all = { recent: true, list: true, detail: true };
    return {
      sys: custom ? "custom" : "shopify",
      activeTab: "statuses-fields",
      show: makeShowFromPreset("rec"),
      names: {},
      openAcc: "st",
      filter: "all",
      dateLabel: "",
      extra: isEmpty || !custom ? [] : [
        { cat: "delivery", raw: "PENDING_CUSTOMS", mean: "warn", ok: false },
        { cat: "shipping", raw: "MANUAL_REVIEW", mean: "warn", ok: false },
        { cat: "delivery", raw: "AWAITING_CARRIER_PICKUP", mean: "info", ok: true },
      ],
      fields: isEmpty ? [] : [
        { code: "gift_message", type: "Text", apis: { ...all }, label: "", in: {}, hidden: false },
        { code: "preferred_courier", type: "Text", apis: { list: true, detail: true }, label: "", in: {}, hidden: false },
        { code: "shipment_terms", type: "Text", apis: { ...all }, label: "Shipment terms", in: { ...all }, hidden: false },
        { code: "action_available_from", type: "Date", apis: { ...all }, label: "Action eligible date", in: { list: true, detail: true }, hidden: false },
        { code: "gender", type: "Text", apis: { detail: true }, label: "Gender", in: { detail: true }, hidden: false },
      ],
      hist: isEmpty ? { contacts: 0, streak: 0 } : { contacts: 3, streak: 1 },
      card: { show: true, insights: true, dates: true, win: true, buttons: true, history: true },
      list: { date: true, items: true, total: true, status: true },
      det: { insights: true, win: true, address: true, delivered: true, tracking: true, method: true, billing: true, summary: true },
    };
  }

  const HANDOFF_SPECS = [
    {
      area: "Detail Page Header & Tabs",
      component: "Heading + Button + Tab + Divider",
      pkg: "@talkdesk/cobalt-react-typography, @talkdesk/cobalt-react-tab",
      snippet: `// Matches Talkdesk/cobalt-docs recipes/detail-page.tsx\n<Flex alignX="space-between" alignY="center" gap={2}>\n  <Flex alignY="center" gap={2}>\n    <Button variation="transparent" type="secondary" aria-label="Back" prefix={<Icon name="chevron_left" />} />\n    <Heading level={1}>Statuses and custom fields</Heading>\n  </Flex>\n  <Button type="primary" prefix={<Icon name="person" />} onPress={openContactCheck}>Check contacts</Button>\n</Flex>\n<nav aria-label="Customer 360 settings sections">\n  <Tab active={tab === "statuses-fields"} aria-current="page">Statuses &amp; fields</Tab>\n  <Tab active={tab === "connection"}>Connection overview</Tab>\n</nav>\n<Divider />`,
    },
    {
      area: "Collapsible Settings Sections",
      component: "AccordionGroup + Accordion",
      pkg: "@talkdesk/cobalt-react-accordion",
      snippet: `import { Accordion, AccordionHeader, AccordionContent } from "@talkdesk/cobalt-react-accordion";\n\n<Accordion variant="basic" edges="bottom" isExpanded={open === "st"} onExpandedChange={...}>\n  <AccordionHeader>Statuses</AccordionHeader>\n  <AccordionContent>{/* Matrix Table */}</AccordionContent>\n</Accordion>`,
    },
    {
      area: "Page Visibility Switches",
      component: "Toggle",
      pkg: "@talkdesk/cobalt-react-toggle",
      snippet: `import { Toggle } from "@talkdesk/cobalt-react-toggle";\n\n<Toggle size="small" isSelected={show[cat][page]} onChange={(val) => setShow(cat, page, val)} aria-label="Show Delivery status on Orders list" />`,
    },
    {
      area: "Quick Presets & Field Filters",
      component: "SelectionGroup + SelectionGroupOption",
      pkg: "@talkdesk/cobalt-react-selection-group",
      snippet: `import { SelectionGroup, SelectionGroupOption } from "@talkdesk/cobalt-react-selection-group";\n\n<SelectionGroup size="small" selectionMode="single" selectedKeys={[filter]} onSelectionChange={...}>\n  <SelectionGroupOption id="all">All</SelectionGroupOption>\n  <SelectionGroupOption id="new">New</SelectionGroupOption>\n</SelectionGroup>`,
    },
    {
      area: "Semantic Status Pills",
      component: "Tag",
      pkg: "@talkdesk/cobalt-react-tag",
      snippet: `import { Tag } from "@talkdesk/cobalt-react-tag";\n\n<Tag size="small" color="light-green">Delivery: Delivered</Tag>\n<Tag size="small" color="light-orange">Shipping: Partially fulfilled</Tag>\n<Tag size="small" color="light-red">Payment: Partially paid</Tag>`,
    },
    {
      area: "Slide-Over Configuration Drawers",
      component: "ModalPanel",
      pkg: "@talkdesk/cobalt-react-panel",
      snippet: `import { ModalPanel } from "@talkdesk/cobalt-react-panel";\n\n<ModalPanel size="medium" position="end" isOpen={!!panel} onOpenChange={(o) => !o && close()} isDismissible>\n  {/* Review status values / Edit field / Check contacts */}\n</ModalPanel>`,
    },
  ];

  /* ------------------------------------------------------------------------
     Main React Application
     ------------------------------------------------------------------------ */
  function App() {
    const [S, setS] = useState(() => createInitialState("custom", false));
    const [panel, setPanel] = useState(null);
    const [toastMsg, setToastMsg] = useState(null);
    const [handoffMode, setHandoffMode] = useState(false);
    const [handoffModalOpen, setHandoffModalOpen] = useState(false);
    const [inspectedSpec, setInspectedSpec] = useState(null);
    const [addValRaw, setAddValRaw] = useState("");
    const [addValMean, setAddValMean] = useState("info");
    const toastTimer = useRef(null);

    const showToast = (msg, variation = "info") => {
      setToastMsg({ msg, variation });
      if (toastTimer.current) clearTimeout(toastTimer.current);
      toastTimer.current = setTimeout(() => setToastMsg(null), 5000);
    };

    useEffect(() => {
      const onKey = (e) => {
        if (e.key === "Escape" && panel) setPanel(null);
      };
      document.addEventListener("keydown", onKey);
      return () => document.removeEventListener("keydown", onKey);
    }, [panel]);

    useEffect(() => {
      if (!handoffMode) return;
      const onOver = (e) => {
        const el = e.target.closest("[data-cobalt-component]");
        if (el) {
          setInspectedSpec({
            component: el.getAttribute("data-cobalt-component"),
            pkg: el.getAttribute("data-cobalt-package"),
            props: el.getAttribute("data-cobalt-props") || "default",
          });
        }
      };
      document.addEventListener("mouseover", onOver);
      return () => document.removeEventListener("mouseover", onOver);
    }, [handoffMode]);

    // Derived helpers
    const nameOf = (c, r) => S.names[statusKey(c, r)] || human(r);
    const fState = (f) => (f.hidden ? "hidden" : f.label ? "named" : "new");
    const newSt = S.extra.filter((e) => !e.ok);
    const newCf = S.fields.filter((f) => fState(f) === "new");
    const listCount = S.fields.filter((f) => !f.hidden && f.label && f.in.list).length;
    const namedCount = S.fields.filter((f) => fState(f) === "named").length;
    const hiddenCount = S.fields.filter((f) => fState(f) === "hidden").length;
    const nOn = (obj) => Object.values(obj).filter((v) => v === true).length;

    const histLine = () => {
      const hst = S.hist;
      if (!hst.contacts) return "No contacts checked yet.";
      return (
        `${plural(hst.contacts, "contact")} checked. ` +
        (hst.streak >= 2
          ? `The last ${hst.streak} had nothing new, so your list is likely complete.`
          : hst.streak === 1
          ? "The last one had nothing new. Check one or two more."
          : "The last one had something new, so check a few more.")
      );
    };

    const sourceOf = (f) => (f.manual ? "added by you" : S.sys === "shopify" ? "from Shopify" : "found from a contact");
    const onPagesText = (f) => {
      const a = PAGES.filter(([p]) => f.apis[p]).map(([p]) => SHORT[p]);
      return a.length === 3 ? "on all three pages" : `on ${a.join(" and ")} only`;
    };

    const renderStatusPill = (c, label, meanKey) =>
      h(
        CobaltTag,
        { size: "small", color: TAG_COLOR[meanKey] || "light-gray" },
        h("strong", { style: { fontWeight: 600 } }, `${TNAME[c]}: `),
        label
      );

    // State mutations
    const toggleShowStatus = (c, p, val) => {
      setS((prev) => ({ ...prev, show: { ...prev.show, [c]: { ...prev.show[c], [p]: val } } }));
    };

    const applyPreset = (k) => {
      setS((prev) => ({ ...prev, show: makeShowFromPreset(k) }));
    };

    const setStatusName = (c, raw, val) => {
      const clean = val.slice(0, 25);
      setS((prev) => {
        const nextNames = { ...prev.names };
        if (clean.trim()) nextNames[statusKey(c, raw)] = clean;
        else delete nextNames[statusKey(c, raw)];
        return { ...prev, names: nextNames };
      });
    };

    const setStatusMean = (c, raw, mean) => {
      setS((prev) => ({
        ...prev,
        extra: prev.extra.map((e) => (e.cat === c && e.raw === raw ? { ...e, mean } : e)),
      }));
    };

    const confirmOneStatus = (c, raw) => {
      const target = S.extra.find((e) => e.cat === c && e.raw === raw);
      if (!target) return;
      setS((prev) => ({
        ...prev,
        extra: prev.extra.map((e) => (e.cat === c && e.raw === raw ? { ...e, ok: true } : e)),
      }));
      showToast(`${nameOf(c, raw)} confirmed. Agents see it in ${COLOUR_NAME[target.mean]} wherever ${TNAME[c]} shows.`, "success");
    };

    const confirmAllStatuses = () => {
      const count = newSt.length;
      setS((prev) => ({ ...prev, extra: prev.extra.map((e) => ({ ...e, ok: true })) }));
      showToast(`${plural(count, "status value")} confirmed with the suggested meaning.`, "success");
    };

    const removeStatusValue = (c, raw) => {
      setS((prev) => {
        const nextNames = { ...prev.names };
        delete nextNames[statusKey(c, raw)];
        return { ...prev, extra: prev.extra.filter((e) => !(e.cat === c && e.raw === raw)), names: nextNames };
      });
      showToast(`${human(raw)} removed.`);
    };

    const handleAddStatusValue = (c) => {
      const raw = addValRaw.trim().toUpperCase().replace(/[^A-Z0-9]+/g, "_").replace(/^_|_$/g, "");
      if (!raw) {
        showToast("Type the value your store sends, for example ON_BACKORDER.", "warning");
        return;
      }
      if (KNOWN[c].some((v) => v[0] === raw) || S.extra.some((e) => e.cat === c && e.raw === raw)) {
        showToast(`${human(raw)} is already in the list.`, "warning");
        return;
      }
      setS((prev) => ({ ...prev, extra: [...prev.extra, { cat: c, raw, mean: addValMean, ok: true, manual: true }] }));
      setAddValRaw("");
      showToast(`${human(raw)} added.`, "success");
    };

    const toggleFieldIn = (code, p, next) => {
      const f = S.fields.find((x) => x.code === code);
      if (!f) return;
      if (next && p === "list" && listCount >= 3) {
        showToast(`The Orders list holds up to 3 custom columns. Switch one off to add ${f.label}.`, "warning");
        return;
      }
      setS((prev) => ({
        ...prev,
        fields: prev.fields.map((x) => (x.code === code ? { ...x, in: { ...x.in, [p]: next } } : x)),
      }));
    };

    const updateFieldLabel = (code, val) => {
      const clean = val.slice(0, 25);
      setS((prev) => ({
        ...prev,
        fields: prev.fields.map((x) => (x.code === code ? { ...x, label: clean } : x)),
      }));
    };

    const toggleFieldHidden = (code) => {
      const f = S.fields.find((x) => x.code === code);
      if (!f) return;
      const nextHidden = !f.hidden;
      setS((prev) => ({
        ...prev,
        fields: prev.fields.map((x) => (x.code === code ? { ...x, hidden: nextHidden } : x)),
      }));
      showToast(nextHidden ? `${f.label || f.code} is hidden from every page. Its name and settings are kept.` : `${f.label || f.code} is back, as it was.`);
    };

    const removeField = (code) => {
      setS((prev) => ({ ...prev, fields: prev.fields.filter((x) => x.code !== code) }));
      setPanel(null);
      showToast(`${code} removed.`);
    };

    const submitAddField = () => {
      if (!panel || panel.type !== "addField") return;
      const code = (panel.code || "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
      const label = (panel.label || "").trim().slice(0, 25);
      if (!code) {
        showToast("Type the field code your store sends.", "warning");
        return;
      }
      if (S.fields.some((f) => f.code === code)) {
        showToast(`${code} is already in the list.`, "warning");
        return;
      }
      if (!label && PAGES.some(([p]) => panel.in[p])) {
        showToast("Give the field a name before switching it on.", "warning");
        return;
      }
      if (panel.in.list && listCount >= 3) {
        showToast("The Orders list already holds 3 custom columns. Switch Orders list off for this field.", "warning");
        return;
      }
      setS((prev) => ({
        ...prev,
        openAcc: "cf",
        filter: "all",
        fields: [{ code, type: "Text", apis: { recent: true, list: true, detail: true }, label, in: { ...panel.in }, hidden: false, manual: true }, ...prev.fields],
      }));
      setPanel(null);
      showToast(`${label || code} added. Agents see it once orders carry a value.`, "success");
    };

    const togglePagePart = (group, key, val) => {
      setS((prev) => ({ ...prev, [group]: { ...prev[group], [key]: val } }));
    };

    // Contact check runner
    const openCheckPanel = () => {
      setPanel({ type: "check", q: "", by: "name", sel: [], busy: false, res: null, found: { f: {}, s: {} }, view: "pick" });
    };

    const runContactCheck = () => {
      if (!panel || !panel.sel.length) return;
      const ids = [...panel.sel];
      const initialRes = ids.map((id) => ({ id, s: "wait", newF: 0, newS: 0, wait: [], none: false }));
      setPanel((p) => ({ ...p, busy: true, view: "result", found: { f: {}, s: {} }, res: initialRes }));

      ids.forEach((id, idx) => {
        setTimeout(() => {
          setPanel((p) => (p && p.type === "check" ? { ...p, res: p.res.map((r, i) => (i === idx ? { ...r, s: "busy" } : r)) } : p));
        }, idx * 550);

        setTimeout(() => {
          const contact = CONTACTS.find((c) => c.id === id);
          let newF = 0;
          let newS = 0;
          const wait = [];
          const foundF = {};
          const foundS = {};

          setS((prev) => {
            let nextFields = [...prev.fields];
            let nextExtra = [...prev.extra];

            PAGES.forEach(([page]) => {
              const v = contact.src[page];
              if (v === "timeout") {
                wait.push(page);
              } else {
                v.forEach((code) => {
                  const existingIdx = nextFields.findIndex((f) => f.code === code);
                  let isNew = false;
                  if (existingIdx === -1) {
                    nextFields = [{ code, type: FTYPE[code] || "Text", apis: { [page]: true }, label: "", in: {}, hidden: false }, ...nextFields];
                    isNew = true;
                    newF++;
                  } else {
                    const existing = nextFields[existingIdx];
                    nextFields[existingIdx] = { ...existing, apis: { ...existing.apis, [page]: true }, manual: false };
                  }
                  foundF[code] = foundF[code] || isNew;
                });
              }
            });

            (contact.status || []).forEach(([cat, raw]) => {
              const exists = KNOWN[cat].some((v) => v[0] === raw) || nextExtra.some((e) => e.cat === cat && e.raw === raw);
              let isNew = false;
              if (!exists) {
                nextExtra = [{ cat, raw, mean: GUESS[raw] || "info", ok: false }, ...nextExtra];
                isNew = true;
                newS++;
              }
              foundS[statusKey(cat, raw)] = { cat, raw, isNew };
            });

            const nextStreak = wait.length ? prev.hist.streak : newF || newS ? 0 : prev.hist.streak + 1;
            return {
              ...prev,
              fields: nextFields,
              extra: nextExtra,
              hist: { contacts: prev.hist.contacts + 1, streak: nextStreak },
            };
          });

          const none = !wait.length && !contact.status && PAGES.every(([page]) => !contact.src[page].length);
          setPanel((p) => {
            if (!p || p.type !== "check") return p;
            const mergedF = { ...p.found.f };
            Object.entries(foundF).forEach(([k, v]) => {
              mergedF[k] = mergedF[k] || v;
            });
            const mergedS = { ...p.found.s, ...foundS };
            const updatedRes = p.res.map((r, i) => (i === idx ? { ...r, s: "done", newF, newS, wait, none } : r));
            const isLast = idx === ids.length - 1;
            return { ...p, res: updatedRes, found: { f: mergedF, s: mergedS }, busy: !isLast, sel: isLast ? [] : p.sel };
          });
        }, idx * 550 + 480);
      });
    };

    const retryContact = (id) => {
      const contact = CONTACTS.find((c) => c.id === id);
      const row = panel?.res?.find((r) => r.id === id);
      if (!contact || !row) return;
      let addedF = 0;
      const foundF = {};

      setS((prev) => {
        let nextFields = [...prev.fields];
        row.wait.forEach((page) => {
          (contact.retry?.[page] || []).forEach((code) => {
            const existingIdx = nextFields.findIndex((f) => f.code === code);
            let isNew = false;
            if (existingIdx === -1) {
              nextFields = [{ code, type: FTYPE[code] || "Text", apis: { [page]: true }, label: "", in: {}, hidden: false }, ...nextFields];
              isNew = true;
              addedF++;
            } else {
              const existing = nextFields[existingIdx];
              nextFields[existingIdx] = { ...existing, apis: { ...existing.apis, [page]: true }, manual: false };
            }
            foundF[code] = foundF[code] || isNew;
          });
        });
        return {
          ...prev,
          fields: nextFields,
          hist: { ...prev.hist, streak: addedF ? 0 : prev.hist.streak + 1 },
        };
      });

      setPanel((p) => {
        if (!p || p.type !== "check") return p;
        const mergedF = { ...p.found.f };
        Object.entries(foundF).forEach(([k, v]) => {
          mergedF[k] = mergedF[k] || v;
        });
        return {
          ...p,
          found: { ...p.found, f: mergedF },
          res: p.res.map((r) => (r.id === id ? { ...r, newF: r.newF + addedF, wait: [] } : r)),
        };
      });
    };

    /* ----------------------------------------------------------------------
       Section Renderers
       ---------------------------------------------------------------------- */
    const renderTodoCard = () => {
      const custom = S.sys === "custom";
      const first = custom && !S.hist.contacts;
      const pendingCount = (newSt.length ? 1 : 0) + (newCf.length ? 1 : 0) + (first ? 1 : 0);

      const taskRow = (key, title, desc, btnLabel, onPress, isPrimary) =>
        h(
          "div",
          { key, className: "rsf-task-row" },
          h(
            "div",
            { style: { flex: "1 1 280px", minWidth: 0 } },
            h(CobaltText, { weight: "medium", as: "div" }, title),
            h(CobaltText, { size: "small", variant: "description", as: "div", style: { marginTop: 2 } }, desc)
          ),
          btnLabel
            ? h(CobaltButton, { type: isPrimary ? "primary" : "secondary", variation: isPrimary ? undefined : "outline", size: "small", onPress }, btnLabel)
            : null
        );

      return h(
        CobaltCard,
        { outlined: true, specNote: "outlined (Needs attention task list)" },
        h(
          "div",
          { style: { padding: "16px 20px 12px", display: "flex", alignItems: "center", gap: 10 } },
          h(CobaltTag, { size: "small", color: pendingCount ? "light-purple" : "light-green" }, pendingCount ? `${pendingCount} pending` : "All set"),
          h(CobaltHeading, { level: 2, asLevel: 4, scale: "medium" }, pendingCount ? "Needs your attention" : "Nothing needs your attention")
        ),
        first ? taskRow("first", "Find what your store sends", "Check a few customers. Talkdesk reads their recent orders and lists the custom fields and status values on them.", "Check contacts", openCheckPanel, true) : null,
        newSt.length
          ? taskRow("st", `Review ${plural(newSt.length, "new status value")}`, "Your store sent values Talkdesk does not know. Confirm what each one means.", "Review", () => setPanel({ type: "reviewSt", keys: newSt.map((e) => statusKey(e.cat, e.raw)) }), true)
          : null,
        newCf.length
          ? taskRow("cf", `Name ${plural(newCf.length, "new custom field")}`, "Agents cannot see a field until it has a name.", "Name fields", () => setPanel({ type: "reviewCf", codes: newCf.map((f) => f.code) }), true)
          : null,
        custom && !first ? taskRow("more", "Find more from your store", histLine(), "Check contacts", openCheckPanel, false) : null,
        !custom ? taskRow("shopify", "Connected to Shopify", "Statuses and custom fields are read from Shopify. No contact check is needed.", null, null, false) : null
      );
    };

    const renderStatusesBody = () => {
      const matchedPreset = PRESETS.find(([, , m]) => ALLT.every((c) => PAGES.every(([p]) => !!S.show[c][p] === m[p].includes(c))));
      const presetKey = matchedPreset ? matchedPreset[0] : "";

      return h(
        React.Fragment,
        null,
        h(CobaltText, { size: "small", variant: "description", as: "p", style: { margin: 0 } }, "Switch on where agents see each status. A status that is on shows on that page, with the same name and colour everywhere."),
        newSt.length
          ? h(
              CobaltMessage,
              { variation: "warning" },
              `${plural(newSt.length, "new status value")} from your store ${newSt.length > 1 ? "are" : "is"} waiting for review. `,
              h(CobaltLink, { onPress: () => setPanel({ type: "reviewSt", keys: newSt.map((e) => statusKey(e.cat, e.raw)) }) }, "Review now")
            )
          : null,
        h(
          "div",
          { style: { display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" } },
          h(CobaltText, { size: "small", weight: "medium", variant: "description" }, "Quick setup"),
          h(CobaltSelectionGroup, {
            size: "small",
            ariaLabel: "Quick setup presets",
            selectedKey: presetKey,
            onChange: applyPreset,
            options: PRESETS.map(([k, l]) => ({ key: k, label: l })),
          }),
          !presetKey ? h(CobaltTag, { size: "small", color: "light-gray" }, "Custom") : null
        ),
        h(
          "div",
          { className: "co-table", role: "table", "data-cobalt-component": "Table", "data-cobalt-package": "@talkdesk/cobalt-react-table" },
          h(
            "div",
            { className: "co-table__head", role: "rowgroup" },
            h(
              "div",
              { className: "co-table__row rsf-matrix-head", role: "row" },
              h("div", { className: "co-table__cell rsf-col-main", role: "columnheader" }, h(CobaltText, { size: "small", weight: "medium", variant: "description" }, "Status")),
              PAGES.map(([p, l]) => h("div", { key: p, className: "co-table__cell rsf-col-toggle", role: "columnheader" }, h(CobaltText, { size: "small", weight: "medium", variant: "description", style: { textAlign: "center" } }, l))),
              h("div", { className: "co-table__cell rsf-col-action", role: "columnheader" })
            )
          ),
          h(
            "div",
            { className: "co-table__body", role: "rowgroup" },
            TYPES.map(([c, label]) => {
              const sh = S.show[c];
              const none = !PAGES.some(([p]) => sh[p]);
              const exMean = KNOWN[c].find((v) => v[0] === EXAMPLE[c])[1];
              return h(
                "div",
                { key: c, className: `co-table__row rsf-matrix-row${none ? " rsf-matrix-row--dim" : ""}`, role: "row" },
                h(
                  "div",
                  { className: "co-table__cell rsf-col-main", role: "cell" },
                  h(
                    "div",
                    { style: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" } },
                    h(CobaltText, { weight: "medium" }, label),
                    renderStatusPill(c, nameOf(c, EXAMPLE[c]), exMean)
                  ),
                  none ? h(CobaltText, { size: "small", variant: "description", as: "div", style: { marginTop: 2 } }, "Hidden from agents") : null
                ),
                PAGES.map(([p, l]) =>
                  h(
                    "div",
                    { key: p, className: "co-table__cell rsf-col-toggle", role: "cell" },
                    h("span", { className: "rsf-mobile-col-label" }, SHORT[p]),
                    h(CobaltToggle, { size: "small", isSelected: !!sh[p], ariaLabel: `Show ${label} status on ${l}`, onChange: (v) => toggleShowStatus(c, p, v) })
                  )
                ),
                h(
                  "div",
                  { className: "co-table__cell rsf-col-action", role: "cell" },
                  h(CobaltButton, { type: "secondary", variation: "outline", size: "small", onPress: () => { setAddValRaw(""); setAddValMean("info"); setPanel({ type: "values", c }); } }, "Edit names")
                )
              );
            })
          )
        ),
        h(
          "div",
          { style: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", paddingTop: 4 } },
          h(CobaltText, { size: "small", variant: "description" }, "Colour follows meaning:"),
          Object.entries(MEAN).map(([k, l]) => h(CobaltTag, { key: k, size: "small", color: TAG_COLOR[k] }, l))
        )
      );
    };

    const renderFieldsBody = () => {
      const cnt = (k) => (k === "all" ? S.fields.length : S.fields.filter((f) => fState(f) === k).length);
      const visible = S.fields.filter((f) => S.filter === "all" || fState(f) === S.filter);
      const anyLock = visible.some((f) => PAGES.some(([p]) => !f.apis[p]));

      return h(
        React.Fragment,
        null,
        h(CobaltText, { size: "small", variant: "description", as: "p", style: { margin: 0 } }, "Extra information your store adds to orders. Name a field, then switch on where agents see it."),
        h(
          "div",
          { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" } },
          h(CobaltSelectionGroup, {
            size: "small",
            ariaLabel: "Filter custom fields",
            selectedKey: S.filter,
            onChange: (k) => setS((prev) => ({ ...prev, filter: k })),
            options: [
              { key: "all", label: "All", count: cnt("all") },
              { key: "new", label: "New", count: cnt("new") },
              { key: "named", label: "Named", count: cnt("named") },
              { key: "hidden", label: "Hidden", count: cnt("hidden") },
            ],
          }),
          S.sys === "custom"
            ? h(CobaltButton, { type: "secondary", variation: "outline", size: "small", prefix: h(Icon, { name: "add", size: "tiny" }), onPress: () => setPanel({ type: "addField", code: "", label: "", in: {} }) }, "Add a field")
            : null
        ),
        visible.length
          ? h(
              "div",
              { className: "co-table", role: "table", "data-cobalt-component": "Table", "data-cobalt-package": "@talkdesk/cobalt-react-table" },
              h(
                "div",
                { className: "co-table__head", role: "rowgroup" },
                h(
                  "div",
                  { className: "co-table__row rsf-matrix-head", role: "row" },
                  h("div", { className: "co-table__cell rsf-col-main", role: "columnheader" }, h(CobaltText, { size: "small", weight: "medium", variant: "description" }, "Field")),
                  PAGES.map(([p, l]) => h("div", { key: p, className: "co-table__cell rsf-col-toggle", role: "columnheader" }, h(CobaltText, { size: "small", weight: "medium", variant: "description", style: { textAlign: "center" } }, l))),
                  h("div", { className: "co-table__cell rsf-col-action", role: "columnheader" })
                )
              ),
              h(
                "div",
                { className: "co-table__body", role: "rowgroup" },
                visible.map((f) => {
                  const st = fState(f);
                  const canToggle = st === "named";
                  return h(
                    "div",
                    { key: f.code, className: `co-table__row rsf-matrix-row${f.hidden ? " rsf-matrix-row--dim" : ""}`, role: "row" },
                    h(
                      "div",
                      { className: "co-table__cell rsf-col-main", role: "cell" },
                      h(
                        "div",
                        { style: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" } },
                        h(CobaltText, { weight: "medium" }, f.label || "Not named yet"),
                        st === "new" ? h(CobaltTag, { size: "small", color: "light-purple" }, "New") : null,
                        st === "hidden" ? h(CobaltTag, { size: "small", color: "light-gray" }, "Hidden") : null
                      ),
                      h(
                        "div",
                        { style: { display: "flex", alignItems: "center", gap: 6, marginTop: 4, flexWrap: "wrap" } },
                        h("span", { className: "rsf-code" }, f.code),
                        h(CobaltText, { size: "small", variant: "description" }, `· ${f.type}`)
                      )
                    ),
                    PAGES.map(([p, l]) =>
                      h(
                        "div",
                        { key: p, className: "co-table__cell rsf-col-toggle", role: "cell" },
                        h("span", { className: "rsf-mobile-col-label" }, SHORT[p]),
                        f.apis[p]
                          ? h(CobaltToggle, { size: "small", isSelected: !!f.in[p], isDisabled: !canToggle, ariaLabel: `Show ${f.label || f.code} on ${l}`, onChange: (v) => toggleFieldIn(f.code, p, v) })
                          : h(CobaltTooltipIcon, { icon: "lock", tooltip: `The ${l} data does not include this field` })
                      )
                    ),
                    h(
                      "div",
                      { className: "co-table__cell rsf-col-action", role: "cell" },
                      h(CobaltButton, { type: st === "new" ? "primary" : "secondary", variation: st === "new" ? undefined : "outline", size: "small", onPress: () => setPanel({ type: "field", code: f.code }) }, st === "new" ? "Name it" : "Edit")
                    )
                  );
                })
              )
            )
          : h(
              "div",
              { className: "rsf-empty" },
              S.fields.length
                ? "No fields in this view."
                : S.sys === "custom"
                ? h(React.Fragment, null, "No custom fields found yet. ", h(CobaltLink, { onPress: openCheckPanel }, "Check a few contacts"), " to find them.")
                : "Shopify has not sent any custom fields yet."
            ),
        h(
          "div",
          { style: { display: "flex", flexDirection: "column", gap: 4 } },
          h(CobaltText, { size: "small", variant: "description" }, `Orders list: ${listCount} of 3 custom columns in use.`),
          anyLock
            ? h(
                CobaltText,
                { size: "small", variant: "description", style: { display: "inline-flex", alignItems: "center", gap: 6 } },
                h(Icon, { name: "lock", size: "tiny" }),
                "That page's order data does not include the field, so it cannot show there."
              )
            : null
        )
      );
    };

    const renderUsesBox = (pageKey) => {
      const st = TYPES.filter(([c]) => S.show[c][pageKey]).map((x) => x[1]);
      const cf = S.fields.filter((f) => !f.hidden && f.label && f.in[pageKey] && f.apis[pageKey]).map((f) => f.label);
      return h(
        "div",
        { className: "rsf-uses-box" },
        h(
          "div",
          null,
          h(CobaltText, { size: "small", variant: "description", as: "div" }, "Statuses shown"),
          h(
            "div",
            { style: { marginTop: 2 } },
            h(CobaltText, { weight: "medium" }, st.length ? st.join(", ") : "None"),
            " · ",
            h(CobaltLink, { onPress: () => setS((prev) => ({ ...prev, openAcc: "st" })) }, "Change")
          )
        ),
        h(
          "div",
          null,
          h(CobaltText, { size: "small", variant: "description", as: "div" }, "Custom fields shown"),
          h(
            "div",
            { style: { marginTop: 2 } },
            h(CobaltText, { weight: "medium" }, cf.length ? cf.join(", ") : "None yet"),
            " · ",
            h(CobaltLink, { onPress: () => setS((prev) => ({ ...prev, openAcc: "cf" })) }, "Change")
          )
        )
      );
    };

    const toggleRow = (group, key, title, sub) =>
      h(
        "div",
        { key: `${group}-${key}`, className: "rsf-toggle-row" },
        h("div", null, h(CobaltText, { weight: "medium", as: "div" }, title), sub ? h(CobaltText, { size: "small", variant: "description", as: "div" }, sub) : null),
        h(CobaltToggle, { size: "small", isSelected: !!S[group][key], ariaLabel: title, onChange: (v) => togglePagePart(group, key, v) })
      );

    const fixedRow = (title, sub) =>
      h(
        "div",
        { key: `fixed-${title}`, className: "rsf-toggle-row" },
        h("div", null, h(CobaltText, { weight: "medium", as: "div" }, title), h(CobaltText, { size: "small", variant: "description", as: "div" }, sub)),
        h(CobaltTag, { size: "small", color: "light-gray", prefix: h(Icon, { name: "lock", size: "micro" }) }, "Always shown")
      );

    /* ----------------------------------------------------------------------
       Side Panels (@talkdesk/cobalt-react-panel ModalPanel)
       ---------------------------------------------------------------------- */
    const renderFieldEditorCard = (f) => {
      const canToggle = !!f.label && !f.hidden;
      return h(
        CobaltCard,
        { key: f.code, outlined: true, style: { padding: 14, display: "flex", flexDirection: "column", gap: 12 } },
        h(
          "div",
          null,
          h("div", { style: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" } }, h("span", { className: "rsf-code" }, f.code), f.hidden ? h(CobaltTag, { size: "small", color: "light-gray" }, "Hidden") : null),
          h(CobaltText, { size: "small", variant: "description", as: "div", style: { marginTop: 4 } }, `${f.type} · ${sourceOf(f)}`)
        ),
        h(CobaltTextInput, { label: "Name agents see", maxLength: 25, placeholder: `For example ${human(f.code)}`, value: f.label, isDisabled: f.hidden, onChange: (val) => updateFieldLabel(f.code, val) }),
        h(
          "div",
          { style: { display: "flex", flexDirection: "column", gap: 8 } },
          h(CobaltText, { size: "small", weight: "medium", variant: "description" }, "Show on"),
          PAGES.map(([p, l]) =>
            f.apis[p]
              ? h(CobaltToggle, { key: p, size: "small", isSelected: !!f.in[p], isDisabled: !canToggle, ariaLabel: `Show ${f.label || f.code} on ${l}`, onChange: (v) => toggleFieldIn(f.code, p, v) }, l)
              : h("div", { key: p, style: { display: "flex", alignItems: "center", gap: 8, color: "var(--text-description)", fontSize: 13 } }, h(Icon, { name: "lock", size: "tiny" }), `${l}: not in that page's data`)
          ),
          !canToggle && !f.hidden ? h(CobaltText, { size: "small", variant: "description" }, "Type a name to switch these on.") : null
        )
      );
    };

    const renderActivePanel = () => {
      if (!panel) return null;

      if (panel.type === "reviewSt") {
        const items = panel.keys.map((k) => { const [c, r] = k.split("."); return S.extra.find((e) => e.cat === c && e.raw === r); }).filter(Boolean);
        const left = items.filter((e) => !e.ok).length;
        return h(
          CobaltPanel,
          {
            isOpen: true,
            onClose: () => setPanel(null),
            title: "Review new status values",
            subtitle: `${plural(items.length, "value")} from your store`,
            footer: left > 1
              ? [
                  h(CobaltButton, { key: "c", type: "secondary", variation: "outline", onPress: () => setPanel(null) }, "Close"),
                  h(CobaltButton, { key: "a", type: "primary", onPress: confirmAllStatuses }, `Confirm all ${left}`),
                ]
              : h(CobaltButton, { type: "primary", onPress: () => setPanel(null) }, "Done"),
          },
          h(CobaltMessage, { variation: "info" }, "Talkdesk does not know these values yet. A meaning is suggested. Until you confirm, agents see “Status unavailable” in grey."),
          items.map((e) => {
            const nm = S.names[statusKey(e.cat, e.raw)] || "";
            return h(
              CobaltCard,
              { key: statusKey(e.cat, e.raw), outlined: true, style: { padding: 14, display: "flex", flexDirection: "column", gap: 12 } },
              h(
                "div",
                null,
                h("div", { style: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" } }, h("span", { className: "rsf-code" }, e.raw), e.ok ? h(CobaltTag, { size: "small", color: "light-green" }, "Confirmed") : null),
                h(CobaltText, { size: "small", variant: "description", as: "div", style: { marginTop: 4 } }, `${TNAME[e.cat]} status`)
              ),
              h(
                "div",
                { className: "rsf-two-col" },
                h(CobaltTextInput, { label: "Name agents see", maxLength: 25, placeholder: human(e.raw), value: nm, onChange: (val) => setStatusName(e.cat, e.raw, val) }),
                h(CobaltDropdown, { label: "What it means", options: MEAN_OPTIONS, value: e.mean, onChange: (val) => setStatusMean(e.cat, e.raw, val) })
              ),
              h(
                "div",
                { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, flexWrap: "wrap" } },
                renderStatusPill(e.cat, nm || human(e.raw), e.mean),
                !e.ok ? h(CobaltButton, { type: "primary", size: "small", onPress: () => confirmOneStatus(e.cat, e.raw) }, "Confirm") : null
              )
            );
          })
        );
      }

      if (panel.type === "reviewCf") {
        const items = panel.codes.map((c) => S.fields.find((f) => f.code === c)).filter(Boolean);
        return h(
          CobaltPanel,
          { isOpen: true, onClose: () => setPanel(null), title: "Name new custom fields", subtitle: `${plural(items.length, "field")} found`, footer: h(CobaltButton, { type: "primary", onPress: () => setPanel(null) }, "Done") },
          h(CobaltText, { size: "small", variant: "description", as: "p", style: { margin: 0 } }, "Give each field a name agents will understand, then switch on where they see it."),
          items.map(renderFieldEditorCard)
        );
      }

      if (panel.type === "field") {
        const f = S.fields.find((x) => x.code === panel.code);
        if (!f) return null;
        return h(
          CobaltPanel,
          { isOpen: true, onClose: () => setPanel(null), title: f.label || "Name this field", subtitle: "Custom field", footer: h(CobaltButton, { type: "primary", onPress: () => setPanel(null) }, "Done") },
          renderFieldEditorCard(f),
          h(
            CobaltCard,
            { outlined: true, style: { padding: 14, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" } },
            h(CobaltText, { size: "small", variant: "description", style: { flex: "1 1 180px" } }, f.hidden ? "Hidden from every page. Its name and settings are kept." : "Hide it from every page without losing its settings."),
            h(
              "div",
              { style: { display: "flex", gap: 8 } },
              h(CobaltButton, { type: "secondary", variation: "outline", size: "small", onPress: () => toggleFieldHidden(f.code) }, f.hidden ? "Show again" : "Hide"),
              f.hidden || f.manual ? h(CobaltButton, { type: "danger", variation: "transparent", size: "small", onPress: () => removeField(f.code) }, "Remove") : null
            )
          )
        );
      }

      if (panel.type === "addField") {
        return h(
          CobaltPanel,
          {
            isOpen: true,
            onClose: () => setPanel(null),
            title: "Add a field",
            subtitle: "For a field the contact check did not find",
            footer: [
              h(CobaltButton, { key: "c", type: "secondary", variation: "outline", onPress: () => setPanel(null) }, "Cancel"),
              h(CobaltButton, { key: "g", type: "primary", onPress: submitAddField }, "Add field"),
            ],
          },
          h(CobaltText, { size: "small", variant: "description", as: "p", style: { margin: 0 } }, "Use the code exactly as your store sends it. Whoever manages your store system can give it to you."),
          h(CobaltTextInput, { label: "Field code", size: "medium", placeholder: "For example loyalty_tier", value: panel.code, onChange: (val) => setPanel((p) => ({ ...p, code: val })) }),
          h(CobaltTextInput, { label: "Name agents see", size: "medium", maxLength: 25, placeholder: "For example Loyalty tier", value: panel.label, onChange: (val) => setPanel((p) => ({ ...p, label: val })) }),
          h(
            "div",
            { style: { display: "flex", flexDirection: "column", gap: 8 } },
            h(CobaltText, { size: "small", weight: "medium", variant: "description" }, "Show on"),
            PAGES.map(([p, l]) => h(CobaltToggle, { key: p, size: "small", isSelected: !!panel.in[p], ariaLabel: `Show on ${l}`, onChange: (v) => setPanel((prev) => ({ ...prev, in: { ...prev.in, [p]: v } })) }, l))
          )
        );
      }

      if (panel.type === "values") {
        const c = panel.c;
        const confirmedExtra = S.extra.filter((e) => e.cat === c && e.ok);
        return h(
          CobaltPanel,
          { isOpen: true, onClose: () => setPanel(null), title: `${TNAME[c]} status names`, subtitle: "Rename what agents read", size: "large", footer: h(CobaltButton, { type: "primary", onPress: () => setPanel(null) }, "Done") },
          h(CobaltText, { size: "small", variant: "description", as: "p", style: { margin: 0 } }, "Names are shown as your store sends them. Type a new name to change one, up to 25 characters. It changes on every page."),
          h(
            "div",
            null,
            h("div", { className: "rsf-val-row", style: { borderTop: 0, paddingBottom: 6 } }, h(CobaltText, { size: "small", weight: "medium", variant: "description" }, "Value and meaning"), h(CobaltText, { size: "small", weight: "medium", variant: "description" }, "Name agents see")),
            KNOWN[c].map(([raw, mean]) =>
              h(
                "div",
                { key: raw, className: "rsf-val-row" },
                h("div", { style: { display: "flex", flexDirection: "column", gap: 4, alignItems: "flex-start" } }, h("span", { className: "rsf-code" }, raw), h(CobaltTag, { size: "small", color: TAG_COLOR[mean] }, MEAN[mean])),
                h(CobaltTextInput, { maxLength: 25, placeholder: human(raw), value: S.names[statusKey(c, raw)] || "", ariaLabel: `Name agents see for ${raw}`, onChange: (val) => setStatusName(c, raw, val) })
              )
            ),
            confirmedExtra.map((e) =>
              h(
                "div",
                { key: e.raw, className: "rsf-val-row" },
                h(
                  "div",
                  { style: { display: "flex", flexDirection: "column", gap: 6, alignItems: "stretch" } },
                  h("span", { className: "rsf-code", style: { alignSelf: "flex-start" } }, e.raw),
                  h(CobaltDropdown, { options: MEAN_OPTIONS, value: e.mean, ariaLabel: `What ${e.raw} means`, onChange: (val) => setStatusMean(c, e.raw, val) })
                ),
                h(
                  "div",
                  { style: { display: "flex", flexDirection: "column", gap: 6, alignItems: "flex-start" } },
                  h(CobaltTextInput, { maxLength: 25, placeholder: human(e.raw), value: S.names[statusKey(c, e.raw)] || "", ariaLabel: `Name agents see for ${e.raw}`, onChange: (val) => setStatusName(c, e.raw, val), style: { width: "100%" } }),
                  h(CobaltLink, { variation: "danger", onPress: () => removeStatusValue(c, e.raw) }, "Remove")
                )
              )
            )
          ),
          h(CobaltDivider),
          h(CobaltHeading, { level: 3, asLevel: 6 }, "Add a value your store sends"),
          h(
            "div",
            { className: "rsf-two-col" },
            h(CobaltTextInput, { label: "Value", placeholder: "For example ON_BACKORDER", value: addValRaw, onChange: setAddValRaw }),
            h(CobaltDropdown, { label: "What it means", options: MEAN_OPTIONS, value: addValMean, onChange: setAddValMean })
          ),
          h("div", null, h(CobaltButton, { type: "secondary", variation: "outline", size: "small", prefix: h(Icon, { name: "add", size: "tiny" }), onPress: () => handleAddStatusValue(c) }, "Add value"))
        );
      }

      if (panel.type === "check") {
        const rawQ = panel.q.trim().toLowerCase();
        const normQ = panel.by === "phone" ? rawQ.replace(/\D/g, "") : rawQ;
        const hits = normQ ? CONTACTS.filter((c) => BY[panel.by].extract(c).toLowerCase().includes(normQ)) : [];

        const toggleContactSel = (id, checked) => {
          if (checked) {
            if (panel.sel.length >= MAXC) {
              showToast(`Up to ${MAXC} contacts per check, so the page stays fast. Run this check, then pick more.`, "warning");
              return;
            }
            if (!panel.sel.includes(id)) setPanel((p) => ({ ...p, sel: [...p.sel, id] }));
          } else {
            setPanel((p) => ({ ...p, sel: p.sel.filter((x) => x !== id) }));
          }
        };

        if (panel.view === "pick") {
          return h(
            CobaltPanel,
            {
              isOpen: true,
              onClose: () => setPanel(null),
              title: "Check contacts",
              subtitle: `Step 1 of 2 · Choose up to ${MAXC} customers`,
              footer: [
                h(CobaltButton, { key: "c", type: "secondary", variation: "outline", onPress: () => setPanel(null) }, "Cancel"),
                h(CobaltButton, { key: "g", type: "primary", isDisabled: !panel.sel.length, onPress: runContactCheck }, panel.sel.length ? `Check ${plural(panel.sel.length, "contact")}` : "Check contacts"),
              ],
            },
            h(CobaltText, { size: "small", variant: "description", as: "p", style: { margin: 0 } }, "We read each customer's recent orders and list the custom fields and status values on them. Only the codes are saved."),
            h(CobaltSelectionGroup, {
              size: "small",
              ariaLabel: "Search contacts by",
              selectedKey: panel.by,
              onChange: (b) => setPanel((p) => ({ ...p, by: b })),
              options: Object.entries(BY).map(([k, v]) => ({ key: k, label: v.label })),
            }),
            h(CobaltSearchInput, { size: "medium", placeholder: `Search by ${BY[panel.by].label.toLowerCase()}`, value: panel.q, onChange: (val) => setPanel((p) => ({ ...p, q: val })) }),
            !normQ
              ? h(CobaltText, { size: "small", variant: "description" }, BY[panel.by].hint)
              : !hits.length
              ? h(CobaltText, { size: "small", variant: "description" }, "No contacts match. In this prototype, search “demo” by name.")
              : h(
                  "div",
                  { style: { display: "flex", flexDirection: "column", gap: 8 } },
                  h(CobaltText, { size: "small", variant: "description" }, `${plural(hits.length, "contact")} found. Select up to ${MAXC}.`),
                  hits.map((c) => {
                    const checked = panel.sel.includes(c.id);
                    return h(
                      "div",
                      { key: c.id, className: `rsf-contact-card${checked ? " rsf-contact-card--selected" : ""}`, onClick: () => toggleContactSel(c.id, !checked) },
                      h(CobaltCheckbox, { isSelected: checked, onChange: (val) => toggleContactSel(c.id, val) }),
                      h("div", null, h(CobaltText, { weight: "medium", as: "div" }, c.name), h(CobaltText, { size: "small", variant: "description", as: "div" }, `${c.email} · ${c.phone}`))
                    );
                  })
                )
          );
        }

        // Step 2: Results
        const foundFields = Object.keys(panel.found.f).map((code) => ({ f: S.fields.find((x) => x.code === code), isNew: panel.found.f[code] })).filter((x) => x.f);
        const foundStatuses = Object.values(panel.found.s);

        return h(
          CobaltPanel,
          {
            isOpen: true,
            onClose: () => setPanel(null),
            title: "Check contacts",
            subtitle: "Step 2 of 2 · What their orders carry",
            footer: [
              h(CobaltButton, { key: "c", type: "secondary", variation: "outline", onPress: () => setPanel(null) }, "Close"),
              newCf.length ? h(CobaltButton, { key: "f", type: "primary", isDisabled: panel.busy, onPress: () => setPanel({ type: "reviewCf", codes: newCf.map((f) => f.code) }) }, `Name fields (${newCf.length})`) : null,
              newSt.length ? h(CobaltButton, { key: "s", type: "primary", isDisabled: panel.busy, onPress: () => setPanel({ type: "reviewSt", keys: newSt.map((e) => statusKey(e.cat, e.raw)) }) }, `Review status values (${newSt.length})`) : null,
            ],
          },
          h(CobaltHeading, { level: 3, asLevel: 6 }, "Contacts"),
          h(
            CobaltCard,
            { outlined: true },
            panel.res.map((r, i) => {
              const c = CONTACTS.find((x) => x.id === r.id);
              const foundSummary = [r.newF ? plural(r.newF, "new field") : "", r.newS ? plural(r.newS, "new status value") : ""].filter(Boolean).join(", ");
              return h(
                "div",
                { key: r.id, style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap", padding: "10px 14px", borderTop: i ? "1px solid var(--neutral-4)" : 0 } },
                h("div", null, h(CobaltText, { weight: "medium", as: "div" }, c.name), h(CobaltText, { size: "small", variant: "description", as: "div" }, `${c.n} recent orders`)),
                r.s === "wait"
                  ? h(CobaltTag, { size: "small", color: "light-gray" }, "Waiting")
                  : r.s === "busy"
                  ? h(CobaltTag, { size: "small", color: "light-blue" }, "Checking…")
                  : r.wait.length
                  ? h("div", { style: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" } }, h(CobaltTag, { size: "small", color: "light-red" }, `${r.wait.map((p) => PNAME[p]).join(" & ")} timed out`), h(CobaltButton, { type: "secondary", variation: "outline", size: "small", onPress: () => retryContact(r.id) }, "Try again"))
                  : h("div", { style: { display: "flex", alignItems: "center", gap: 8 } }, h(CobaltTag, { size: "small", color: "light-green" }, "Checked"), h(CobaltText, { size: "small", variant: "description" }, r.none ? "nothing found" : foundSummary || "nothing new"))
              );
            })
          ),
          foundFields.length || foundStatuses.length
            ? h(
                React.Fragment,
                null,
                foundFields.length
                  ? h(
                      "div",
                      { style: { display: "flex", flexDirection: "column", gap: 8 } },
                      h(CobaltHeading, { level: 3, asLevel: 6 }, "Custom fields found"),
                      foundFields.filter((x) => x.isNew).length
                        ? h(
                            CobaltCard,
                            { outlined: true },
                            foundFields.filter((x) => x.isNew).map((x, idx) =>
                              h("div", { key: x.f.code, style: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 14px", borderTop: idx ? "1px solid var(--neutral-4)" : 0 } }, h("div", null, h("span", { className: "rsf-code" }, x.f.code), h(CobaltText, { size: "small", variant: "description", as: "div", style: { marginTop: 2 } }, `${x.f.type} · ${onPagesText(x.f)}`)), h(CobaltTag, { size: "small", color: "light-purple" }, "New"))
                            )
                          )
                        : null,
                      foundFields.filter((x) => !x.isNew).length
                        ? h(CobaltText, { size: "small", variant: "description" }, "Already in your list: ", foundFields.filter((x) => !x.isNew).map((x) => x.f.code).join(", "))
                        : null
                    )
                  : null,
                foundStatuses.length
                  ? h(
                      "div",
                      { style: { display: "flex", flexDirection: "column", gap: 8 } },
                      h(CobaltHeading, { level: 3, asLevel: 6 }, "Status values found"),
                      foundStatuses.filter((x) => x.isNew).length
                        ? h(
                            CobaltCard,
                            { outlined: true },
                            foundStatuses.filter((x) => x.isNew).map((x, idx) =>
                              h("div", { key: statusKey(x.cat, x.raw), style: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 14px", borderTop: idx ? "1px solid var(--neutral-4)" : 0 } }, h("div", null, h("span", { className: "rsf-code" }, x.raw), h(CobaltText, { size: "small", variant: "description", as: "div", style: { marginTop: 2 } }, `${TNAME[x.cat]} status`)), h(CobaltTag, { size: "small", color: "light-purple" }, "New"))
                            )
                          )
                        : null,
                      foundStatuses.filter((x) => !x.isNew).length
                        ? h(CobaltText, { size: "small", variant: "description" }, "Already in your list: ", foundStatuses.filter((x) => !x.isNew).map((x) => x.raw).join(", "))
                        : null
                    )
                  : null
              )
            : !panel.busy
            ? h("div", { className: "rsf-empty" }, "These orders carry no custom fields and no status values to add.")
            : null,
          !panel.busy
            ? h(
                "div",
                { style: { display: "flex", flexDirection: "column", gap: 6 } },
                h(CobaltText, { size: "small", variant: "description" }, histLine()),
                h("div", null, h(CobaltLink, { onPress: () => setPanel((p) => ({ ...p, view: "pick", sel: [], res: null })) }, "Check other contacts"))
              )
            : null
        );
      }
      return null;
    };

    /* ----------------------------------------------------------------------
       Detail Page Template: Connection Overview Tab (matches detail-page.tsx)
       ---------------------------------------------------------------------- */
    const renderConnectionTab = () =>
      h(
        "div",
        { className: "rsf-content-wrap" },
        h(
          "div",
          { style: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16, flexWrap: "wrap" } },
          h(
            "div",
            { style: { display: "flex", flexDirection: "column", gap: 4 } },
            h(CobaltHeading, { level: 2 }, "Connection overview"),
            h(CobaltText, { variant: "description" }, "Store data source, discovery health, and Customer 360 visibility summary")
          ),
          S.sys === "custom"
            ? h(CobaltButton, { type: "primary", prefix: h(Icon, { name: "person", size: "tiny" }), onPress: openCheckPanel }, "Check contacts")
            : null
        ),
        // Summary Row (exact Detail Page recipe pattern)
        h(
          "div",
          { style: { display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap" } },
          h(
            "div",
            { style: { display: "flex", alignItems: "center", gap: 16, width: 360, maxWidth: "100%" } },
            h(CobaltAvatar, { size: "large", color: "light-theme" }, h(Icon, { name: S.sys === "shopify" ? "shopify" : "store", size: "medium" })),
            h(
              "div",
              { style: { display: "flex", flexDirection: "column", gap: 8 } },
              h(CobaltText, { style: { fontSize: "var(--font-size-xmega, 20px)", fontWeight: 500 } }, S.sys === "shopify" ? "Shopify Integration" : "Custom Retail Connection"),
              h("div", null, h(CobaltTag, { size: "small", color: "light-green" }, "Connected"))
            )
          ),
          h(
            "div",
            { style: { display: "flex", alignItems: "center", gap: 14 } },
            h(CobaltAvatar, { size: "small", color: "basic" }, h(Icon, { name: "sync", size: "tiny" })),
            h("div", { style: { display: "flex", flexDirection: "column", gap: 2 } }, h(CobaltText, { weight: "medium" }, "Discovery mode"), h(CobaltText, null, S.sys === "shopify" ? "Automatic schema sync" : "Order sampling via contact check"))
          )
        ),
        h(CobaltDivider),
        // 360px titled Detail Page groups
        h(
          "div",
          { className: "rsf-detail-columns" },
          h(
            "div",
            { className: "rsf-detail-group" },
            h(CobaltHeading, { level: 3, asLevel: 6 }, "Configuration summary"),
            h("div", { style: { display: "flex", flexDirection: "column", gap: 4 } }, h(CobaltText, { weight: "medium" }, "Visible statuses"), h(CobaltText, null, PAGES.map(([p]) => `${SHORT[p]} (${ALLT.filter((c) => S.show[c][p]).length})`).join(" · "))),
            h("div", { style: { display: "flex", flexDirection: "column", gap: 4 } }, h(CobaltText, { weight: "medium" }, "Custom fields"), h(CobaltText, null, `${namedCount} named · ${newCf.length} pending · ${hiddenCount} hidden`)),
            h("div", { style: { display: "flex", flexDirection: "column", gap: 4 } }, h(CobaltText, { weight: "medium" }, "Orders list custom columns"), h(CobaltText, null, `${listCount} of 3 in use`))
          ),
          h(
            "div",
            { className: "rsf-detail-group" },
            h(CobaltHeading, { level: 3, asLevel: 6 }, "Discovery history"),
            h("div", { style: { display: "flex", flexDirection: "column", gap: 4 } }, h(CobaltText, { weight: "medium" }, "Contacts sampled"), h(CobaltText, null, S.sys === "shopify" ? h(CobaltTag, { size: "small", color: "light-gray" }, "N/A") : histLine())),
            h("div", { style: { display: "flex", flexDirection: "column", gap: 4 } }, h(CobaltText, { weight: "medium" }, "Custom status values"), h(CobaltText, null, S.extra.length ? `${S.extra.filter((e) => e.ok).length} confirmed · ${newSt.length} to review` : h(CobaltTag, { size: "small", color: "light-gray" }, "None")))
          )
        )
      );

    /* ----------------------------------------------------------------------
       Root Shell Render
       ---------------------------------------------------------------------- */
    const cntOnPage = (p) => ALLT.filter((c) => S.show[c][p]).length;

    return h(
      "div",
      { className: "rsf-shell", "data-handoff-mode": handoffMode ? "true" : "false" },
      // Top Talkdesk Cobalt Brand Titlebar
      h(
        "header",
        { className: "rsf-titlebar" },
        h(
          "div",
          { className: "rsf-titlebar__brand" },
          h(Icon, { name: "app_retail_workspace", size: "small", color: "#FFFFFF" }),
          h("span", null, "Talkdesk Retail · Admin"),
          h(CobaltTag, { size: "tiny", color: "purple", style: { backgroundColor: "rgba(255,255,255,0.18)", color: "#fff" } }, "Cobalt DS")
        ),
        h("div", { className: "rsf-titlebar__search", "aria-hidden": "true" }, h(Icon, { name: "search", size: "tiny" }), h("span", null, "Search industry settings...")),
        h(
          "div",
          { style: { display: "flex", alignItems: "center", gap: 8 } },
          h(CobaltButton, { type: handoffMode ? "primary" : "mono-light", variation: handoffMode ? undefined : "outline", size: "tiny", prefix: h(Icon, { name: "code", size: "tiny" }), onPress: () => { setHandoffMode(!handoffMode); setInspectedSpec(null); } }, handoffMode ? "Exit Dev handoff" : "Dev handoff"),
          h(CobaltButton, { type: "mono-light", variation: "outline", size: "tiny", prefix: h(Icon, { name: "description", size: "tiny" }), onPress: () => setHandoffModalOpen(true) }, "Cobalt specs")
        )
      ),

      // Workspace Body
      h(
        "div",
        { className: "rsf-body" },
        // Left App Dock
        h(
          "nav",
          { className: "rsf-dock", "aria-label": "Admin navigation" },
          h("div", { className: "rsf-dock__btn" }, h(Icon, { name: "home", size: "small" })),
          h("div", { className: "rsf-dock__btn" }, h(Icon, { name: "contacts", size: "small" })),
          h("div", { className: "rsf-dock__btn rsf-dock__btn--active", title: "Industry settings" }, h(Icon, { name: "settings", size: "small" })),
          h("div", { className: "rsf-dock__btn" }, h(Icon, { name: "extension", size: "small" }))
        ),

        // Main Detail-Page Content Region
        h(
          "main",
          { className: "rsf-main" },
          // Live Dev Handoff Inspector Bar
          handoffMode
            ? h(
                "div",
                { className: "rsf-handoff-bar" },
                h(
                  "div",
                  { style: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" } },
                  h(CobaltTag, { size: "small", color: "purple" }, "DEV HANDOFF"),
                  inspectedSpec
                    ? h(React.Fragment, null, h("strong", null, `<${inspectedSpec.component}>`), h("span", { className: "rsf-spec-pill" }, inspectedSpec.pkg), h("span", { className: "rsf-spec-pill" }, inspectedSpec.props))
                    : h("span", null, "Hover any dashed Cobalt component to inspect its React package and props.")
                ),
                h(CobaltLink, { onPress: () => setHandoffModalOpen(true) }, "View JSX guide")
              )
            : null,

          // Detail Page Header (matches Talkdesk/cobalt-docs recipes/detail-page.tsx)
          h(
            "div",
            { style: { padding: "20px 24px 0", backgroundColor: "var(--color-background)" } },
            h(
              "div",
              { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, flexWrap: "wrap" } },
              h(
                "div",
                { style: { display: "flex", alignItems: "center", gap: 10, minWidth: 0 } },
                h(CobaltButton, { type: "secondary", variation: "transparent", shape: "compact", size: "small", ariaLabel: "Back to Industry settings", onPress: () => showToast("Back to Industry settings · Customer 360") }, h(Icon, { name: "chevron_left", size: "small" })),
                h(
                  "div",
                  { style: { minWidth: 0 } },
                  h(CobaltText, { size: "small", variant: "description", as: "div" }, "Industry settings · Customer 360"),
                  h(
                    "div",
                    { style: { display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", marginTop: 2 } },
                    h(CobaltHeading, { level: 1, scale: "medium" }, "Statuses and custom fields"),
                    h(CobaltTag, { size: "small", color: S.sys === "shopify" ? "light-green" : "light-purple" }, S.sys === "shopify" ? "Shopify" : "Custom connection")
                  )
                )
              ),
              h(
                "div",
                { style: { display: "flex", alignItems: "center", gap: 8 } },
                S.sys === "custom"
                  ? h(CobaltButton, { type: "primary", size: "medium", prefix: h(Icon, { name: "person", size: "tiny" }), onPress: openCheckPanel }, "Check contacts")
                  : null
              )
            ),
            h(
              "nav",
              { "aria-label": "Statuses and custom fields sections", style: { display: "flex", gap: 24, marginTop: 14 } },
              h(CobaltTab, { size: "large", active: S.activeTab === "statuses-fields", onPress: () => setS((p) => ({ ...p, activeTab: "statuses-fields" })) }, "Statuses & fields"),
              h(CobaltTab, { size: "large", active: S.activeTab === "connection", onPress: () => setS((p) => ({ ...p, activeTab: "connection" })) }, "Connection overview")
            )
          ),
          h(CobaltDivider),

          // Active Tab Body
          S.activeTab === "connection"
            ? renderConnectionTab()
            : h(
                "div",
                { className: "rsf-content-wrap" },
                // Section lead description
                h(
                  "div",
                  { style: { display: "flex", flexDirection: "column", gap: 4 } },
                  h(CobaltText, { variant: "description", as: "p", style: { margin: 0 } }, "Choose what agents see about an order. Start with the list below, then open a section to change it.")
                ),

                // 1. Needs your attention task list
                renderTodoCard(),

                // 2. Group: Set once, used on every page
                h(
                  "div",
                  { style: { display: "flex", flexDirection: "column", gap: 10 } },
                  h(CobaltHeading, { level: 2, asLevel: 6, style: { textTransform: "uppercase", letterSpacing: "0.04em", color: "var(--text-description)" } }, "Set once, used on every page"),
                  h(
                    CobaltCard,
                    { outlined: true, className: "rsf-accordion-card" },
                    h(
                      CobaltAccordion,
                      {
                        id: "st",
                        title: "Statuses",
                        summary: PAGES.map(([p]) => `${SHORT[p]} ${cntOnPage(p)}`).join(" · "),
                        badge: newSt.length ? h(CobaltTag, { size: "small", color: "light-orange" }, `${newSt.length} to review`) : null,
                        isExpanded: S.openAcc === "st",
                        onToggle: () => setS((prev) => ({ ...prev, openAcc: prev.openAcc === "st" ? null : "st" })),
                      },
                      renderStatusesBody()
                    ),
                    h(
                      CobaltAccordion,
                      {
                        id: "cf",
                        title: "Custom fields",
                        summary: S.fields.length ? `${namedCount} named${hiddenCount ? ` · ${hiddenCount} hidden` : ""}` : "None yet",
                        badge: newCf.length ? h(CobaltTag, { size: "small", color: "light-purple" }, `${newCf.length} to name`) : null,
                        isExpanded: S.openAcc === "cf",
                        onToggle: () => setS((prev) => ({ ...prev, openAcc: prev.openAcc === "cf" ? null : "cf" })),
                      },
                      renderFieldsBody()
                    )
                  )
                ),

                // 3. Group: Page by page
                h(
                  "div",
                  { style: { display: "flex", flexDirection: "column", gap: 10 } },
                  h(CobaltHeading, { level: 2, asLevel: 6, style: { textTransform: "uppercase", letterSpacing: "0.04em", color: "var(--text-description)" } }, "Page by page"),
                  h(
                    CobaltCard,
                    { outlined: true, className: "rsf-accordion-card" },
                    h(
                      CobaltAccordion,
                      {
                        id: "recent",
                        title: "Most recent order",
                        summary: S.card.show ? `${nOn(S.card) - 1} of 5 parts shown` : "Card hidden",
                        isExpanded: S.openAcc === "recent",
                        onToggle: () => setS((prev) => ({ ...prev, openAcc: prev.openAcc === "recent" ? null : "recent" })),
                      },
                      renderUsesBox("recent"),
                      h(
                        "div",
                        null,
                        toggleRow("card", "show", "Show this card"),
                        S.card.show
                          ? [
                              toggleRow("card", "insights", "Insights", "Up to two short tips for the order."),
                              toggleRow("card", "dates", "Dates and tracking", "Order date, delivered date and tracking."),
                              toggleRow("card", "win", "Return window message"),
                              toggleRow("card", "buttons", "Start a return and Order details buttons"),
                              fixedRow("Ref. details", "Product references with copy."),
                              toggleRow("card", "history", "Order history", "Older orders under the card."),
                            ]
                          : null
                      ),
                      S.card.show
                        ? h(CobaltTextInput, { label: "Label for the order date", size: "medium", maxLength: 25, placeholder: "Placed", value: S.dateLabel, onChange: (val) => setS((prev) => ({ ...prev, dateLabel: val.slice(0, 25) })), style: { maxWidth: 320 } })
                        : null
                    ),
                    h(
                      CobaltAccordion,
                      {
                        id: "list",
                        title: "Orders list",
                        summary: `${nOn(S.list)} of 4 columns shown`,
                        isExpanded: S.openAcc === "list",
                        onToggle: () => setS((prev) => ({ ...prev, openAcc: prev.openAcc === "list" ? null : "list" })),
                      },
                      renderUsesBox("list"),
                      h(
                        "div",
                        null,
                        toggleRow("list", "date", "Order date"),
                        toggleRow("list", "items", "Number of items"),
                        fixedRow("Ref. details", "Copy references from the row."),
                        toggleRow("list", "total", "Total"),
                        toggleRow("list", "status", "Status column", "Holds the statuses switched on for the Orders list.")
                      )
                    ),
                    h(
                      CobaltAccordion,
                      {
                        id: "detail",
                        title: "Order details",
                        summary: `${nOn(S.det)} of 8 parts shown`,
                        isExpanded: S.openAcc === "detail",
                        onToggle: () => setS((prev) => ({ ...prev, openAcc: prev.openAcc === "detail" ? null : "detail" })),
                      },
                      renderUsesBox("detail"),
                      h(
                        "div",
                        null,
                        toggleRow("det", "insights", "Insights", "Up to three short tips for the order."),
                        toggleRow("det", "win", "Return window message"),
                        toggleRow("det", "address", "Shipping address"),
                        toggleRow("det", "delivered", "Delivered date"),
                        toggleRow("det", "tracking", "Tracking number"),
                        toggleRow("det", "method", "Payment method"),
                        toggleRow("det", "billing", "Billing address"),
                        toggleRow("det", "summary", "Order summary")
                      )
                    )
                  )
                ),

                // 4. Prototype simulation controls
                h(
                  "aside",
                  { className: "rsf-proto-bar", "aria-label": "Prototype controls" },
                  h(CobaltText, { size: "small", variant: "description" }, h("strong", { style: { color: "var(--text-default)" } }, "Prototype. "), "All data is made up. In the contact check, search “demo”."),
                  h(
                    "div",
                    { style: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" } },
                    h(CobaltSelectionGroup, {
                      size: "small",
                      ariaLabel: "Store system",
                      selectedKey: S.sys,
                      onChange: (v) => {
                        setS(createInitialState(v, false));
                        setPanel(null);
                        showToast(v === "shopify" ? "Shopify: values are read from Shopify, so there is no contact check." : "Custom connection: fields and values are found from contacts.");
                      },
                      options: [
                        { key: "custom", label: "Custom connection" },
                        { key: "shopify", label: "Shopify" },
                      ],
                    }),
                    h(CobaltButton, { type: "secondary", variation: "outline", size: "small", onPress: () => { setS(createInitialState(S.sys, true)); setPanel(null); showToast("This is how a new account starts: nothing found yet."); } }, "New account"),
                    h(CobaltButton, { type: "secondary", variation: "outline", size: "small", onPress: () => { setS(createInitialState(S.sys, false)); setPanel(null); showToast("Sample data: 3 contacts already checked."); } }, "Sample data")
                  )
                )
              )
        )
      ),

      // Active Side Panel
      renderActivePanel(),

      // Developer Handoff Specs Modal
      h(
        CobaltModal,
        {
          isOpen: handoffModalOpen,
          onClose: () => setHandoffModalOpen(false),
          title: "Talkdesk Cobalt Design System — Component Mapping",
          size: "large",
          footer: [
            h(CobaltButton, { key: "t", type: "secondary", variation: "outline", onPress: () => { setHandoffMode(!handoffMode); setHandoffModalOpen(false); } }, handoffMode ? "Disable live outlines" : "Enable live outlines"),
            h(CobaltButton, { key: "d", type: "primary", onPress: () => setHandoffModalOpen(false) }, "Done"),
          ],
        },
        h(
          "div",
          { style: { display: "flex", flexDirection: "column", gap: 14 } },
          h(CobaltMessage, { variation: "info" }, "Rebuilt with official Talkdesk Cobalt Design System tokens, React v3 props, and the Detail Page layout recipe from Talkdesk/cobalt-docs."),
          HANDOFF_SPECS.map((entry) =>
            h(
              CobaltCard,
              { key: entry.area, outlined: true, style: { padding: 14, display: "flex", flexDirection: "column", gap: 8 } },
              h("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, flexWrap: "wrap" } }, h(CobaltText, { weight: "medium" }, `${entry.area} — ${entry.component}`), h("span", { className: "rsf-spec-pill" }, entry.pkg)),
              h("pre", { className: "rsf-code-block" }, entry.snippet)
            )
          )
        )
      ),

      // Floating Toast Notification
      toastMsg ? h("div", { className: "rsf-toaster" }, h(CobaltMessage, { variation: toastMsg.variation, onDismiss: () => setToastMsg(null) }, toastMsg.msg)) : null
    );
  }

  const rootEl = document.getElementById("root");
  if (rootEl) {
    ReactDOM.createRoot(rootEl).render(h(App));
  }
})();
