import * as React from 'react';
import { useEffect } from 'react';
import { updateSampleSection } from '../common/sample-base';
import {
    PptxEditorComponent, Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow, Editor, Inject
} from '@syncfusion/ej2-react-pptxeditor';
import { pptxSampleDocuments } from './sample-documents';

const ParagraphFormatting = () => {
    useEffect(() => {
        updateSampleSection();
    }, []);

    return (
        <div className='control-pane'>
            <div className='control-section'>
                <div className='pptx-feature-hint'>
                    Select paragraph text on a slide, then use the Home ribbon to adjust alignment, indentation, spacing, and list formatting.
                </div>
                <PptxEditorComponent id='container' documentPath={pptxSampleDocuments[1].path}>
                    <Inject services={[Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow, Editor]} />
                </PptxEditorComponent>
            </div>
            <div id='action-description'>
                <p>Format paragraph text in a presentation using the PPTX Editor ribbon.</p>
            </div>
            <div id='description'>
                <p>Open the Home ribbon and use the paragraph controls to change alignment, indentation, spacing, or list formatting in the sample presentation.</p>
            </div>
        </div>
    );
};

export default ParagraphFormatting;
