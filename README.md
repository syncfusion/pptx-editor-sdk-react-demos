# pptxeditor-sdk-react-demos

React sample demos showcasing the Syncfusion PPTX Editor SDK.

## Prerequisites

- Node.js v18 or later

## Run the samples

```bash
npm install
npm run serve
```

`npm run serve` is the same as `gulp serve`. It builds the project and starts a local server at http://localhost:3000, which opens the PPTX Editor default sample.

To build without starting the server, run `npm run build`.

## Project structure

```
gulpfile.js        # Build tasks: routes, TypeScript, styles, webpack bundle, dev server
index.html         # Sample browser shell
styles/            # Sample browser and Syncfusion theme CSS (loaded at runtime)
src/common/        # Sample browser source
src/pptx-editor/   # PPTX Editor samples
```

## Adding a sample

* Add the sample `.tsx` file (and its `-functional.tsx` version) in `src/pptx-editor/`.
* Register it in `src/pptx-editor/config.tsx`.
* Use `-` instead of spaces in file names.
