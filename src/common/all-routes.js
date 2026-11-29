"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.apiList = exports.category = exports.routes = void 0;
var React = require("react");
var react_router_dom_1 = require("react-router-dom");
var pptxeditor_routes_1 = require("../pptx-editor/pptxeditor-routes");
exports.routes = (React.createElement(react_router_dom_1.HashRouter, null,
    React.createElement(react_router_dom_1.Routes, null,
        pptxeditor_routes_1.pptxeditorRoutes,
        React.createElement(react_router_dom_1.Route, { path: '/', element: React.createElement(react_router_dom_1.Navigate, { replace: true, to: "tailwind3/pptx-editor/default" }) }))));
exports.category = { "pptx-editor": { "default": { "name": "Default Functionalities", "category": "PPTX Editor" }, "defaultSample": "pptx-editor/default" }
};
exports.apiList = {};
