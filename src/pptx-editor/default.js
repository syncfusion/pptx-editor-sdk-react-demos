"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.Default = void 0;
var React = require("react");
var sample_base_1 = require("../common/sample-base");
var ej2_react_pptxeditor_1 = require("@syncfusion/ej2-react-pptxeditor");
/**
 * Default PPTX editor sample
 */
var Default = /** @class */ (function (_super) {
    __extends(Default, _super);
    function Default() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Default.prototype.render = function () {
        return (React.createElement("div", { className: 'control-pane' },
            React.createElement("div", { className: 'control-section' },
                React.createElement(ej2_react_pptxeditor_1.PptxEditorComponent, { id: 'container', documentPath: 'https://document.syncfusion.com/content/pptxeditor-resources/Sample.pptx' },
                    React.createElement(ej2_react_pptxeditor_1.Inject, { services: [ej2_react_pptxeditor_1.Toolbar, ej2_react_pptxeditor_1.ThumbnailView, ej2_react_pptxeditor_1.Magnification, ej2_react_pptxeditor_1.Navigation, ej2_react_pptxeditor_1.Print, ej2_react_pptxeditor_1.SlideShow] }))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This example demonstrates how to view, navigate, present, print, and export PowerPoint presentations (PPTX) online using the PPTX Editor without requiring Microsoft PowerPoint or server-side rendering services.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "In this example, you can open and view PowerPoint presentations directly in the browser with high performance and accuracy. The PPTX Editor provides an intuitive user experience for navigating slides, presenting content, printing presentations, and exporting files. It supports essential PowerPoint elements and is optimized to efficiently handle both small and large presentations."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null, "Browser-based viewing: Open and view PowerPoint presentations directly in modern web browsers without installing Microsoft PowerPoint."),
                    React.createElement("li", null, "Rich slide rendering: Display slides containing text, images, shapes, tables, charts, and other presentation elements with high fidelity."),
                    React.createElement("li", null, "Easy navigation: Move through slides using thumbnails, keyboard shortcuts, mouse interactions, or touch gestures."),
                    React.createElement("li", null, "Zoom support: Zoom in and out to review slide content with improved readability."),
                    React.createElement("li", null, "High performance: Utilize slide virtualization to quickly load and navigate large presentations."),
                    React.createElement("li", null, "Slideshow mode: Present slides in full-screen mode for a seamless presentation experience."),
                    React.createElement("li", null, "Speaker notes: View presentation notes alongside slides to assist during reviews and presentations."),
                    React.createElement("li", null, "Print support: Print presentations directly from the PPTX Editor."),
                    React.createElement("li", null, "Export support: Save and export presentations in PowerPoint (.pptx) format.")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("p", { style: { display: 'block' } },
                            React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/powerpoint/pptx-editor/overview" }, "Getting Started")))))));
    };
    return Default;
}(sample_base_1.SampleBase));
exports.Default = Default;
