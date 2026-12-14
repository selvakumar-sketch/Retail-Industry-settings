# Retail Statuses & Custom Fields — Talkdesk Cobalt React Prototype

The attached HTML settings page has been rebuilt as a **self-contained, shareable React 18 prototype** using official **Talkdesk Cobalt Design System** tokens, fonts (`Roboto`, `TD-Icons`), CSS classes (`.co-*`), React v3 prop conventions from `Talkdesk/cobalt-docs`, and the **Detail Page** layout recipe (`recipes/detail-page.tsx`).

> [!TIP]
> **Shareable Single-File React Prototype:** Open [Retail-Statuses-and-Fields-Cobalt-Prototype.html](file:///Users/selvakumar/Returns%20and%20Exchanges%20-%20Retail/Retail-Statuses-and-Fields-Cobalt-Prototype.html) directly in any browser (zero external network dependencies; works offline). Click **Dev handoff** or **Cobalt specs** in the top bar to inspect live Cobalt component boundaries, npm packages, and production JSX snippets.

---

## Cobalt Component Mapping (`Talkdesk/cobalt-docs`)

| Original HTML Element | Cobalt React Component | Official Package | Notes |
| :--- | :--- | :--- | :--- |
| Page header, Back, tabs & overview groups | `Heading`, `Text`, `Button`, `Tab`, `Avatar`, `Divider` | `@talkdesk/cobalt-react-typography`, `@talkdesk/cobalt-react-tab`, `@talkdesk/cobalt-react-avatar`, `@talkdesk/cobalt-react-divider` | Follows `layout-templates/detail-page.mdx` (`recipes/detail-page.tsx`): Back icon button, `Heading level={1}`, status `Tag`, `Tab` nav (`Statuses & fields` + `Connection overview`), full-width `Divider`, and 360px titled groups. |
| Task list & section containers | `Card` (`outlined`) | `@talkdesk/cobalt-react-card` | `.co-card.co-card--outlined` |
| Collapsible sections (`Statuses`, `Custom fields`, `Most recent order`, `Orders list`, `Order details`) | `Accordion`, `AccordionHeader`, `AccordionContent` | `@talkdesk/cobalt-react-accordion` | `variant="basic" edges="bottom"` with single-item expand behavior per Cobalt Accordion guidelines. |
| Visibility switches | `Toggle` | `@talkdesk/cobalt-react-toggle` | `size="small"` with `isSelected`, `isDisabled`, and `onChange`. |
| Status & custom field matrix grids | `Table`, `Head`, `Body`, `Row`, `Cell` | `@talkdesk/cobalt-react-table` | `.co-table` responsive grid with locked-field `Tooltip`. |
| Quick setup presets, field filters, search-by & store-system switchers | `SelectionGroup`, `SelectionGroupOption` | `@talkdesk/cobalt-react-selection-group` | `size="small" selectionMode="single"` |
| Semantic status pills & counters | `Tag` | `@talkdesk/cobalt-react-tag` | Mapped to Cobalt semantic colors: `light-red` (Act now), `light-orange` (Needs attention), `light-blue` (In progress), `light-green` (Done), `light-gray` (Closed/Hidden), `light-purple` (New). |
| Slide-over drawers (Contact Check, Review Statuses, Name/Edit/Add Field, Edit Status Names) | `ModalPanel` | `@talkdesk/cobalt-react-panel` | `position="end" isDismissible` (`size="medium"` / `size="large"`). |
| Name & field code inputs | `TextInput` | `@talkdesk/cobalt-react-text-input` | `.co-field` + `.co-text-input__group` |
| Contact search input | `SearchInput` | `@talkdesk/cobalt-react-search-input` | Includes clear button and search icon. |
| Status meaning selector | `Dropdown`, `DropdownItem` | `@talkdesk/cobalt-react-dropdown` | Portal-positioned `.co-dropdown-popover` so it is never clipped inside `ModalPanel`. |
| Contact selection list | `Checkbox` | `@talkdesk/cobalt-react-checkbox` | `.co-checkbox` with 3-contact cap feedback. |
| Unavailable field lock explanations | `TooltipTrigger`, `Tooltip` | `@talkdesk/cobalt-react-tooltip` | Portal-rendered `.co-tooltip--dark`. |
| Inline notices & toast feedback | `Message` | `@talkdesk/cobalt-react-message` | `.co-message--info`, `--success`, `--warning` |
| Dev Handoff Specs dialog | `Modal` | `@talkdesk/cobalt-react-modal` | `.co-modal__overlay` + `.co-modal__dialog` |

---

## Project Source Files

- **Standalone Shareable Prototype:** [Retail-Statuses-and-Fields-Cobalt-Prototype.html](file:///Users/selvakumar/Returns%20and%20Exchanges%20-%20Retail/Retail-Statuses-and-Fields-Cobalt-Prototype.html)
- **React 18 Source:** [retail-status-fields-app.js](file:///Users/selvakumar/Returns%20and%20Exchanges%20-%20Retail/src/retail-status-fields-app.js)
- **Cobalt Prototype Stylesheet:** [retail-status-fields.css](file:///Users/selvakumar/Returns%20and%20Exchanges%20-%20Retail/src/retail-status-fields.css)
- **Build & Verification Script:** [build-status-fields.mjs](file:///Users/selvakumar/Returns%20and%20Exchanges%20-%20Retail/scripts/build-status-fields.mjs)
