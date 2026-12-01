import * as React from 'react';
import { useEffect, useRef } from 'react';
import { updateSampleSection } from '../common/sample-base';
import { PptxEditorComponent, Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow, Inject } from '@syncfusion/ej2-react-pptxeditor';

type ViewApi = 'startSlideShowFromBeginning' | 'startPresenterView';

/**
 * Hosts the PPTX editor in the presentation area and starts the requested view. The slide show overlay is
 * moved into this container and fullscreen is skipped, so the view stays inside the demo area.
 */
const ViewHost = ({ api }: { api: ViewApi }) => {
    const hostRef = useRef<HTMLDivElement>(null);
    const editorRef = useRef<PptxEditorComponent>(null);

    const startView = (): void => {
        const editor = editorRef.current;
        const host = hostRef.current;
        if (!editor || !host) { return; }
        const proto = Element.prototype as any;
        const requestFullscreen = proto.requestFullscreen;
        const webkitRequestFullscreen = proto.webkitRequestFullscreen;
        proto.requestFullscreen = () => Promise.resolve();
        proto.webkitRequestFullscreen = undefined;
        try {
            if (api === 'startSlideShowFromBeginning') {
                editor.startSlideShowFromBeginning();
            } else {
                editor.startPresenterView();
            }
        } finally {
            proto.requestFullscreen = requestFullscreen;
            proto.webkitRequestFullscreen = webkitRequestFullscreen;
        }
        const overlay = document.body.querySelector(':scope > .ej2-pptx-slideshow');
        if (overlay) {
            host.appendChild(overlay);
            window.dispatchEvent(new Event('resize'));
        }
    };

    return (
        <div className='view-host' ref={hostRef} style={{ position: 'relative', height: '600px', overflow: 'hidden' }}>
            <style>{`.view-host .ej2-pptx-slideshow { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; }`}</style>
            <PptxEditorComponent id='container' ref={editorRef} height='100%'
                documentPath='https://document.syncfusion.com/content/pptxeditor-resources/Sample.pptx'
                documentLoad={startView}>
                <Inject services={[Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow]} />
            </PptxEditorComponent>
        </div>
    );
};

/**
 * Slide Presenter View functional sample
 */
export const SlidePresenterView = () => {
    useEffect(() => {
        updateSampleSection();
    }, []);

    return (
        <div className='control-pane'>
            <div className='control-section'>
                <ViewHost api='startPresenterView' />
            </div>
            <div id="action-description">
                <p>This example demonstrates how to open the presenter view inside the presentation area, without occupying the entire browser window.</p>
            </div>
            <div id="description">
                <p>
                    This example demonstrates how the View section in the left navigation pane launches presentation modes inside the sample. When this sample opens, the presentation is loaded in the presentation area and the presenter view opens, showing the current slide, next slide, notes and timer. The presenter view is limited to the presentation area, so the header, left navigation pane, description, Demo / Source tabs and property pane remain visible. To switch to the slide show, select <strong>SlideShow View</strong> under View in the left pane; it is hosted in the same way.
                </p>
                <p><strong>Key Features</strong></p>
                <ul>
                    <li>Switch between view modes from the <strong>View</strong> section in the left navigation pane.</li>
                    <li>Embedded SlideShow View hosted inside the presentation area instead of the full browser window.</li>
                    <li>Embedded Presenter View hosted inside the presentation area instead of the full browser window.</li>
                    <li>Existing sample layout is preserved: header, left pane, description, Demo / Source tabs and property pane stay visible.</li>
                    <li>Responsive rendering inside the presentation container fits the available width and height of the presentation container.</li>
                    <li>Launch the slide show programmatically from the first slide using the <code>startSlideShowFromBeginning()</code> method.</li>
                    <li>Launch the presenter mode programmatically using the <code>startPresenterView()</code> method.</li>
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
};
export default SlidePresenterView;
