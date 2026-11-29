"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.pptxeditorCategory = exports.pptxeditorRoutes = void 0;
var react_router_dom_1 = require("react-router-dom");
var React = require("react");
var default_functional_1 = require("./default-functional");
exports.pptxeditorRoutes = (React.createElement(React.Fragment, null,
    React.createElement(react_router_dom_1.Route, { path: '/:theme/pptx-editor/default', Component: default_functional_1.default })));
exports.pptxeditorCategory = { "default": { "name": "Default Functionalities", "category": "PPTX Editor" }, "defaultSample": "pptx-editor/default" };
