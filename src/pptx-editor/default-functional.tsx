import * as React from 'react';
import { useEffect } from 'react';
import { updateSampleSection } from '../common/sample-base';
import { PptxEditorComponent, Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow, Editor, Inject } from '@syncfusion/ej2-react-pptxeditor';

/**
 * Default PPTX editor functional sample
 */
const Default = () => {
    useEffect(() => {
        updateSampleSection();
    }, []);

    return (
        <div className='control-pane'>
            <div className='control-section'>
                <PptxEditorComponent id='container' documentPath='https://document.syncfusion.com/content/pptxeditor-resources/Sample.pptx'>
                    <Inject services={[Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow, Editor]} />
                </PptxEditorComponent>
            </div>
            <div id="action-description">
                <p>This example demonstrates how to create, edit, view, navigate, present, print, and export PowerPoint presentations (PPTX) online using the PPTX Editor without requiring Microsoft PowerPoint or server-side rendering services.</p>
            </div>
            <div id="description">
                <p>
                    In this example, you can open and view PowerPoint presentations directly in the browser with high performance and accuracy. The PPTX Editor provides an intuitive user experience for navigating slides, presenting content, printing presentations, and exporting files. It supports essential PowerPoint elements and is optimized to efficiently handle both small and large presentations.
                </p>
                <p><strong>Key Features</strong></p>
                <ul>
                    <li>Browser-based viewing: Open and view PowerPoint presentations directly in modern web browsers without installing Microsoft PowerPoint.</li>
                    <li>Rich slide rendering: Display slides containing text, images, shapes, tables, charts, and other presentation elements with high fidelity.</li>
                    <li>Easy navigation: Move through slides using thumbnails, keyboard shortcuts, mouse interactions, or touch gestures.</li>
                    <li>Zoom support: Zoom in and out to review slide content with improved readability.</li>
                    <li>High performance: Utilize slide virtualization to quickly load and navigate large presentations.</li>
                    <li>Slideshow mode: Present slides in full-screen mode for a seamless presentation experience.</li>
                    <li>Speaker notes: View presentation notes alongside slides to assist during reviews and presentations.</li>
                    <li>Print support: Print presentations directly from the PPTX Editor.</li>
                    <li>Export support: Save and export presentations in PowerPoint (.pptx) format.</li>
                </ul>

                <p><strong>Documentation Links</strong></p>
                <ul>
                    <li>
                        <p style={{ display: 'block' }}>
                            <a target="_blank" href="https://help.syncfusion.com/document-processing/powerpoint/pptx-editor/overview">Getting Started</a>
                        </p>
                    </li>
                </ul>
            </div>
        </div>
    );
}
export default Default;