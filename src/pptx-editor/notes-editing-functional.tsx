import * as React from 'react';
import { useEffect, useRef, useState } from 'react';
import { updateSampleSection } from '../common/sample-base';
import {
    PptxEditorComponent, Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow, Editor, Inject
} from '@syncfusion/ej2-react-pptxeditor';
import { pptxSampleDocuments } from './sample-documents';

const NotesEditing = () => {
    const editorRef = useRef<PptxEditorComponent>(null);
    const [notesStatus, setNotesStatus] = useState('Loading notes for the active slide...');

    useEffect(() => {
        updateSampleSection();
    }, []);

    const showNotes = (): void => {
        editorRef.current?.showNotes();
    };

    const handleNotesChanged = (args: { slideIndex: number; hasNotes: boolean; notes: string }): void => {
        setNotesStatus(args.hasNotes
            ? `Notes loaded for slide ${args.slideIndex + 1} (${args.notes.length} characters).`
            : `Slide ${args.slideIndex + 1} has no notes yet.`);
    };

    return (
        <div className='control-pane'>
            <div className='control-section'>
                <div className='pptx-feature-controls'>
                    <div className='pptx-feature-hint'>The Notes pane opens when the presentation loads. Select a slide to review or edit its notes.</div>
                    <button className='e-btn e-primary' type='button' onClick={showNotes}>Show notes</button>
                </div>
                <p className='pptx-notes-status' aria-live='polite'>{notesStatus}</p>
                <PptxEditorComponent id='container' ref={editorRef}
                    documentPath={pptxSampleDocuments[0].path}
                    documentLoad={showNotes} currentSlideNotesChanged={handleNotesChanged}>
                    <Inject services={[Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow, Editor]} />
                </PptxEditorComponent>
            </div>
            <div id='action-description'>
                <p>This example demonstrates how to view and edit slide notes using the PPTX Editor Notes pane.</p>
            </div>
            <div id='description'>
                <p>The Notes pane is opened when the presentation loads. Navigate between slides to view their notes, then use the Notes pane to make edits.</p>
                <ul>
                    <li>Open or close the Notes pane from the editor status bar or the <strong>Show notes</strong> button.</li>
                    <li>The active slide's notes update as you navigate through the presentation.</li>
                </ul>
            </div>
        </div>
    );
};

export default NotesEditing;
