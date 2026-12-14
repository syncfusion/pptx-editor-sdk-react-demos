import * as React from 'react';
import { SampleBase } from '../common/sample-base';
import { CheckBoxComponent } from '@syncfusion/ej2-react-buttons';
import { PptxEditorComponent, Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow, Inject } from '@syncfusion/ej2-react-pptxeditor';

// Built-in ribbon identifiers
const HOME_TAB_ID = 'pptx-ribbon-tab-home';
const SLIDESHOW_TAB_ID = 'pptx-ribbon-tab-slideshow';
const CLIPBOARD_GROUP_ID = 'pptx-ribbon-group-clipboard';
const FONT_BOLD_ITEM_ID = 'pptx-ribbon-font-bold';

/**
 * Ribbon customization PPTX editor sample
 */
export class RibbonCustomization extends SampleBase<{}, {}> {
    private editor: PptxEditorComponent;

    private homeTabChange = (args: { checked: boolean }) => {
        if (!this.editor) { return; }
        if (args.checked) {
            this.editor.showRibbonTab(HOME_TAB_ID);
        } else {
            this.editor.hideRibbonTab(HOME_TAB_ID);
        }
    };

    private clipboardGroupChange = (args: { checked: boolean }) => {
        if (!this.editor) { return; }
        if (args.checked) {
            this.editor.showRibbonGroup(CLIPBOARD_GROUP_ID);
        } else {
            this.editor.hideRibbonGroup(CLIPBOARD_GROUP_ID);
        }
    };

    private boldItemChange = (args: { checked: boolean }) => {
        if (!this.editor) { return; }
        if (args.checked) {
            this.editor.enableRibbonItem(FONT_BOLD_ITEM_ID);
        } else {
            this.editor.disableRibbonItem(FONT_BOLD_ITEM_ID);
        }
    };

    private slideShowTabChange = (args: { checked: boolean }) => {
        if (!this.editor) { return; }
        if (args.checked) {
            this.editor.showRibbonTab(SLIDESHOW_TAB_ID);
        } else {
            this.editor.hideRibbonTab(SLIDESHOW_TAB_ID);
        }
    };

    render() {
        return (
            <div className='control-pane'>
                <div className='col-lg-9 control-section'>
                    <PptxEditorComponent id='container' ref={(scope: PptxEditorComponent) => { this.editor = scope; }} documentPath='https://document.syncfusion.com/content/pptxeditor-resources/Sample.pptx'>
                        <Inject services={[Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow]} />
                    </PptxEditorComponent>
                </div>
                <div className='col-lg-3 property-section'>
                    <div className='property-panel-header'>Customize Ribbon</div>
                    <div className='content-wrapper'>
                        <CheckBoxComponent id='showHomeTab' title='Show/Hide the Home tab' label='Show/Hide Home Tab' checked={true} change={this.homeTabChange} />
                    </div><br />
                    <div className='content-wrapper'>
                        <CheckBoxComponent id='showClipboard' title='Show/Hide the Clipboard group in Home tab' label='Show/Hide Clipboard Group' checked={true} change={this.clipboardGroupChange} />
                    </div><br />
                    <div className='content-wrapper'>
                        <CheckBoxComponent id='enableBold' title='Enable/Disable the Bold item in Home tab' label='Enable/Disable Bold Item' checked={true} change={this.boldItemChange} />
                    </div><br />
                    <div className='content-wrapper'>
                        <CheckBoxComponent id='showSlideShowTab' title='Show/Hide the Slide Show tab' label='Show/Hide Slide Show Tab' checked={true} change={this.slideShowTabChange} />
                    </div><br />
                </div>
                <div id="action-description">
                    <p>This example shows how to customize the PPTX Editor's Ribbon UI by showing or hiding tabs and groups, and enabling or disabling items.</p>
                </div>
                <div id="description">
                    <p>
                        The PowerPoint-style Ribbon UI in the PPTX Editor provides a high level of customization, allowing you to adapt the built-in tabs, groups, and commands to fit your application's unique requirements. This example demonstrates how to customize the ribbon in the PPTX Editor by showing or hiding tabs and groups, and enabling or disabling items.
                    </p>
                    <p><strong>Key Features</strong></p>
                    <p>The PPTX Editor Ribbon UI allows you to:</p>
                    <ul>
                        <li>Personalize built-in tabs, groups, and items.</li>
                        <li>Show or hide existing ribbon tabs such as Home tab or Slide Show tab.</li>
                        <li>Show or hide existing groups such as Clipboard group in the Home tab.</li>
                        <li>Enable or disable specific items such as the Bold item in the Home tab.</li>
                    </ul>

                    <p><strong>Documentation Links</strong></p>
                    <ul>
                        <li>
                            <p style={{ display: 'block' }}>
                                <a target="_blank" rel="noopener noreferrer" href="https://help.syncfusion.com/document-processing/powerpoint/pptx-editor/overview">Getting Started</a>
                            </p>
                        </li>
                    </ul>
                </div>
            </div>
        );
    }
}
