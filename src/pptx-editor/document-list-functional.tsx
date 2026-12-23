import * as React from 'react';
import { createPortal } from 'react-dom';
import { useEffect, useState } from 'react';
import { updateSampleSection } from '../common/sample-base';
import {
    PptxEditorComponent, Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow, Editor, Inject
} from '@syncfusion/ej2-react-pptxeditor';
import { PptxSampleDocument, pptxSampleDocuments } from './sample-documents';

type OpenMode = 'view' | 'edit';

const DocumentList = () => {
    const [activeDocument, setActiveDocument] = useState<PptxSampleDocument | null>(null);
    const [openMode, setOpenMode] = useState<OpenMode>('view');

    useEffect(() => {
        updateSampleSection();
    }, []);

    const openDocument = (document: PptxSampleDocument, mode: OpenMode): void => {
        setActiveDocument(document);
        setOpenMode(mode);
    };

    const documentDialog = activeDocument && createPortal(
        <div className='pptx-document-backdrop' onClick={() => setActiveDocument(null)}>
            <section className='pptx-document-dialog' role='dialog' aria-modal='true'
                aria-labelledby='pptx-document-dialog-title' onClick={(event) => event.stopPropagation()}>
                <header className='pptx-document-dialog-header'>
                    <h2 id='pptx-document-dialog-title'>
                        {activeDocument.fileName} - {openMode === 'edit' ? 'Edit' : 'View'}
                    </h2>
                    <button className='e-btn e-outline' type='button' aria-label='Close presentation'
                        onClick={() => setActiveDocument(null)}>
                        Close
                    </button>
                </header>
                <div className='pptx-document-editor'>
                    <PptxEditorComponent key={`${activeDocument.path}-${openMode}`} id='container'
                        height='100%' fileName={activeDocument.fileName} documentPath={activeDocument.path}
                        enableEditor={openMode === 'edit'}>
                        <Inject services={[Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow, Editor]} />
                    </PptxEditorComponent>
                </div>
            </section>
        </div>,
        document.body
    );

    return (
        <div className='control-pane'>
            <div className='control-section'>
                <div className='pptx-feature-hint'>
                    Choose a presentation to preview it or open it with editing enabled.
                </div>
                <div className='pptx-document-table-scroll'>
                    <table className='pptx-document-table' aria-label='Available PowerPoint presentations'>
                        <thead>
                            <tr>
                                <th scope='col'>File name</th>
                                <th scope='col'>Author</th>
                                <th scope='col'>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {pptxSampleDocuments.map((document) => (
                                <tr key={document.fileName}>
                                    <td>{document.fileName}</td>
                                    <td>{document.author}</td>
                                    <td>
                                        <div className='pptx-document-actions'>
                                            <button className='e-btn e-outline e-primary' type='button'
                                                onClick={() => openDocument(document, 'view')}>
                                                View
                                            </button>
                                            <button className='e-btn e-primary' type='button'
                                                onClick={() => openDocument(document, 'edit')}>
                                                Edit
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
            {documentDialog}
            <div id='action-description'>
                <p>Browse sample PowerPoint presentations and open each file in view or edit mode.</p>
            </div>
            <div id='description'>
                <p>Select <strong>View</strong> to inspect a document with editing commands disabled, or select <strong>Edit</strong> to enable the PPTX Editor editing tools.</p>
                <p>The list includes a general presentation, a paragraph-formatting sample, and a shapes sample.</p>
            </div>
        </div>
    );
};

export default DocumentList;
