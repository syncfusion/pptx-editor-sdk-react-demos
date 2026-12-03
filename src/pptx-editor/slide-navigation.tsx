import * as React from 'react';
import { SampleBase } from '../common/sample-base';
import { PptxEditorComponent, Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow, Inject } from '@syncfusion/ej2-react-pptxeditor';

export interface SlideNavigationState {
    current: number;
    total: number;
    inputValue: string;
}

/**
 * Slide Navigation PPTX editor sample
 */
export class SlideNavigation extends SampleBase<{}, SlideNavigationState> {
    private editorRef = React.createRef<PptxEditorComponent>();

    constructor(props: {}) {
        super(props);
        this.state = {
            current: 1,
            total: 0,
            inputValue: '1'
        };
    }

    private sync = (): void => {
        const editor = this.editorRef.current;
        if (!editor) { return; }
        const current = editor.slideIndex + 1;
        this.setState({
            total: editor.slideCount,
            current: current,
            inputValue: String(current)
        });
    };

    private goTo = (slideNumber: number): void => {
        const editor = this.editorRef.current;
        if (!editor || editor.slideCount < 1 || isNaN(slideNumber)) {
            this.sync();
            return;
        }
        const clamped = Math.min(Math.max(Math.trunc(slideNumber), 1), editor.slideCount);
        editor.goToSlide(clamped - 1);
        this.sync();
    };

    private onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>): void => {
        if (e.key === 'Enter') {
            this.goTo(parseInt(this.state.inputValue, 10));
        }
    };

    render() {
        const { current, total, inputValue } = this.state;
        const atFirst = current <= 1;
        const atLast = current >= total;
        const noSlides = total < 1;

        const navIconBtnStyle: React.CSSProperties = {
            width: '28px',
            height: '28px',
            padding: 0,
            border: 'none',
            backgroundColor: 'transparent',
            color: '#495057',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxSizing: 'border-box',
            outline: 'none',
            fontSize: '14px'
        };

        const navInputStyle: React.CSSProperties = {
            width: '40px',
            height: '26px',
            lineHeight: '24px',
            textAlign: 'center',
            border: '1px solid #ced4da',
            borderRadius: '4px',
            backgroundColor: '#ffffff',
            color: '#212529',
            fontSize: '13px',
            padding: '0 2px',
            boxSizing: 'border-box'
        };

        const separatorStyle: React.CSSProperties = {
            display: 'inline-block',
            width: '1px',
            height: '24px',
            backgroundColor: '#e5e7eb',
            flexShrink: 0
        };

        return (
            <div className='control-pane'>
                <style>{`
                    .slide-nav-panel .e-icons.e-first-page:before {
                        content: "\\e833";
                    }
                    .slide-nav-panel .e-icons.e-chevron-left:before {
                        content: "\\e765";
                    }
                    .slide-nav-panel .e-icons.e-chevron-right:before {
                        content: "\\e748";
                    }
                    .slide-nav-panel .e-icons.e-last-page:before {
                        content: "\\e818";
                    }
                    .slide-nav-panel button:disabled .e-icons {
                        color: #adb5bd;
                    }
                `}</style>
                <div className='col-lg-9 col-md-9 col-sm-12 control-section'>
                    <PptxEditorComponent id='container' ref={this.editorRef}
                        documentPath='https://document.syncfusion.com/content/pptxeditor-resources/Sample.pptx'
                        documentLoad={this.sync} slideChange={this.sync}>
                        <Inject services={[Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow]} />
                    </PptxEditorComponent>
                </div>
                <div className='col-lg-3 col-md-3 col-sm-12 property-section'>
                    <div className='property-panel-header'>Slide Navigation</div>
                    <div className='slide-nav-panel' style={{ display: 'flex', alignItems: 'center', gap: '8px', paddingTop: '10px' }}>
                        <span style={separatorStyle} aria-hidden='true' />
                        <button type='button' aria-label='First slide' title='First slide'
                            style={{ ...navIconBtnStyle, cursor: (noSlides || atFirst) ? 'default' : 'pointer' }}
                            disabled={noSlides || atFirst} onClick={() => this.goTo(1)}>
                            <span className='e-icons e-first-page' />
                        </button>
                        <button type='button' aria-label='Previous slide' title='Previous slide'
                            style={{ ...navIconBtnStyle, cursor: (noSlides || atFirst) ? 'default' : 'pointer' }}
                            disabled={noSlides || atFirst} onClick={() => this.goTo(current - 1)}>
                            <span className='e-icons e-chevron-left' />
                        </button>
                        <button type='button' aria-label='Next slide' title='Next slide'
                            style={{ ...navIconBtnStyle, cursor: (noSlides || atLast) ? 'default' : 'pointer' }}
                            disabled={noSlides || atLast} onClick={() => this.goTo(current + 1)}>
                            <span className='e-icons e-chevron-right' />
                        </button>
                        <button type='button' aria-label='Last slide' title='Last slide'
                            style={{ ...navIconBtnStyle, cursor: (noSlides || atLast) ? 'default' : 'pointer' }}
                            disabled={noSlides || atLast} onClick={() => this.goTo(total)}>
                            <span className='e-icons e-last-page' />
                        </button>
                        <span style={separatorStyle} aria-hidden='true' />
                        <input type='text' inputMode='numeric' className='e-input' aria-label='Slide number'
                            style={navInputStyle} disabled={noSlides}
                            value={inputValue}
                            onChange={(e) => this.setState({ inputValue: e.target.value })}
                            onKeyDown={this.onKeyDown}
                            onBlur={() => this.goTo(parseInt(this.state.inputValue, 10))} />
                        <span style={{ fontSize: '14px', color: '#495057', whiteSpace: 'nowrap' }}>of {total}</span>
                        <span style={separatorStyle} aria-hidden='true' />
                    </div>
                </div>
                <div id="action-description">
                    <p>This example demonstrates how to navigate PowerPoint presentation slides programmatically using navigation controls and direct slide number input.</p>
                </div>
                <div id="description">
                    <p>
                        This example demonstrates how to navigate between slides in the PowerPoint presentation using navigation controls or by entering a specific slide number. Use the first, previous, next, and last buttons to move across slides, or type a slide number directly in the input box and press Enter. The current slide position and total slide count update automatically as you move through the presentation. Any entered slide number that exceeds the total count or falls below the first slide will be clamped to the nearest valid slide boundary.
                    </p>
                    <p><strong>Key Features</strong></p>
                    <ul>
                        <li>Navigate directly to any slide by passing a zero-based slide index to the <code>goToSlide</code> method.</li>
                        <li>Retrieve the total slide count using the <code>slideCount</code> property to set boundaries and display the presentation size.</li>
                        <li>Track the current slide position and update navigation state using the <code>slideIndex</code> property.</li>
                        <li>Detect active slide changes dynamically using the <code>slideChange</code> event to keep navigation controls synchronized.</li>
                        <li>Initialize slide count and navigation values upon presentation loading through the <code>documentLoad</code> event.</li>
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
}
export default SlideNavigation;
