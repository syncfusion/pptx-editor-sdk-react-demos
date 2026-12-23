import * as React from 'react';
import { useEffect, useState } from 'react';
import { updateSampleSection } from '../common/sample-base';
import {
    PptxEditorComponent, Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow, Editor, Inject
} from '@syncfusion/ej2-react-pptxeditor';
import { pptxSampleDocuments } from './sample-documents';

const SlideReordering = () => {
    const [reorderingEnabled, setReorderingEnabled] = useState(true);

    useEffect(() => {
        updateSampleSection();
    }, []);

    return (
        <div className='control-pane'>
            <div className='control-section'>
                <div className='pptx-feature-controls'>
                    <div className='pptx-feature-hint'>
                        Drag a slide thumbnail to change the presentation order. Keyboard users can move the selected slide with Ctrl or Command + Shift + an arrow key.
                    </div>
                    <label>
                        <input type='checkbox' checked={reorderingEnabled}
                            onChange={(event) => setReorderingEnabled(event.target.checked)} />
                        {' '}Enable slide reordering
                    </label>
                </div>
                <PptxEditorComponent id='container' documentPath={pptxSampleDocuments[0].path}
                    enableSlideDragAndDrop={reorderingEnabled}>
                    <Inject services={[Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow, Editor]} />
                </PptxEditorComponent>
            </div>
            <div id='action-description'>
                <p>Reorder presentation slides by dragging their thumbnails or using keyboard shortcuts.</p>
            </div>
            <div id='description'>
                <p>Use the thumbnail pane to arrange slides. The reordering option can be disabled while preserving slide selection and navigation.</p>
            </div>
        </div>
    );
};

export default SlideReordering;
