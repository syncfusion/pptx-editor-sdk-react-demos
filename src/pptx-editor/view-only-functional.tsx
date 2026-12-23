import * as React from 'react';
import { useEffect } from 'react';
import { updateSampleSection } from '../common/sample-base';
import {
    PptxEditorComponent, Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow, Editor, Inject
} from '@syncfusion/ej2-react-pptxeditor';
import { pptxSampleDocuments } from './sample-documents';

const ViewOnly = () => {
    useEffect(() => {
        updateSampleSection();
    }, []);

    return (
        <div className='control-pane'>
            <div className='control-section'>
                <div className='pptx-feature-hint'>
                    The presentation remains navigable, while editing commands are disabled.
                </div>
                <PptxEditorComponent id='container' documentPath={pptxSampleDocuments[0].path}
                    enableEditor={false}>
                    <Inject services={[Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow, Editor]} />
                </PptxEditorComponent>
            </div>
            <div id='action-description'>
                <p>View and navigate a PowerPoint presentation with editing commands disabled.</p>
            </div>
            <div id='description'>
                <p>Set <code>enableEditor</code> to <code>false</code> to keep the presentation viewable while preventing changes to its content.</p>
            </div>
        </div>
    );
};

export default ViewOnly;
