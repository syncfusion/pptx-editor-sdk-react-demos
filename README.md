# ej2-pptxeditor-react-samples

React sample browser project for the Syncfusion Essential JS 2 PPTX Editor (`@syncfusion/ej2-pptxeditor`).

## Project structure

```
config.json                  # Sample browser project configuration
gulpfile.js                  # Build orchestration (via @syncfusion/ej2-documents-sample-helper)
src/
  common/sample-list.tsx     # Sample list registry for the sample browser
  pptx-editor/
    config.tsx               # Sample order/config for the pptx-editor control
    default.tsx              # "Default Functionalities" sample
```

## Samples

| Path | Name |
|------|------|
| pptx-editor/default | Default Functionalities |

## Adding a sample

* Create the sample component `.tsx` file inside `src/pptx-editor/`. The component must extend `SampleBase` from `../common/sample-base`, be enclosed in a `control-pane` > `control-section` div hierarchy, and include an `action-description` and `description` div.
* Register the sample in `src/pptx-editor/config.tsx` (`path`, `component`, `name`, `order`, `category`).
* No whitespace in folder/file names — use `-` instead.

## Build

Run `npm run build` (uses gulp via `@syncfusion/ej2-documents-sample-helper`).