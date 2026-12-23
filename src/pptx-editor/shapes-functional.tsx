import * as React from 'react';
import { useEffect } from 'react';
import { updateSampleSection } from '../common/sample-base';
import {
    PptxEditorComponent, Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow, Editor, Inject
} from '@syncfusion/ej2-react-pptxeditor';
import { pptxSampleDocuments } from './sample-documents';

const Shapes = () => {
    useEffect(() => {
        updateSampleSection();
    }, []);

    return (
        <div className='control-pane'>
            <div className='control-section'>
                <div className='pptx-feature-hint'>
                    Select a shape to move or resize it. Use the Insert ribbon to add additional shapes to the slide.
                </div>
                <PptxEditorComponent id='container' documentPath={pptxSampleDocuments[2].path}>
                    <Inject services={[Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow, Editor]} />
                </PptxEditorComponent>
            </div>
            <div id='action-description'>
                <p>Insert, select, and modify shapes in a PowerPoint presentation.</p>
            </div>
            <div id='description'>
                <p>This sample loads a presentation containing shapes. Use the Insert ribbon to add shapes, then select an item on the slide to move or resize it.</p>
            </div>
        </div>
    );
};

export default Shapes;
