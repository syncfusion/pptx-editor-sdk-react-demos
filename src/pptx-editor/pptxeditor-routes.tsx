import {  Route } from 'react-router-dom';
import * as React from 'react';
import Default from './default-functional';
import RibbonCustomization from './ribbon-customization-functional';
import SlideNavigation from './slide-navigation-functional';
import SlideShowView from './slide-show-view-functional';
import SlidePresenterView from './slide-presenter-view-functional';
import DocumentList from './document-list-functional';
import NotesEditing from './notes-editing-functional';
import SlideReordering from './slide-reordering-functional';
import ParagraphFormatting from './paragraph-formatting-functional';
import Shapes from './shapes-functional';
import ViewOnly from './view-only-functional';


export const pptxeditorRoutes = (
    <>
         <Route  path='/:theme/pptx-editor/default' Component={ Default }/>
         <Route  path='/:theme/pptx-editor/ribbon-customization' Component={ RibbonCustomization }/>
         <Route  path='/:theme/pptx-editor/slide-navigation' Component={ SlideNavigation }/>
         <Route  path='/:theme/pptx-editor/slide-show-view' Component={ SlideShowView }/>
         <Route  path='/:theme/pptx-editor/slide-presenter-view' Component={ SlidePresenterView }/>
         <Route  path='/:theme/pptx-editor/document-list' Component={ DocumentList }/>
         <Route  path='/:theme/pptx-editor/notes-editing' Component={ NotesEditing }/>
         <Route  path='/:theme/pptx-editor/slide-reordering' Component={ SlideReordering }/>
         <Route  path='/:theme/pptx-editor/paragraph-formatting' Component={ ParagraphFormatting }/>
         <Route  path='/:theme/pptx-editor/shapes' Component={ Shapes }/>
         <Route  path='/:theme/pptx-editor/view-only' Component={ ViewOnly }/>

    </>
)

export const pptxeditorCategory = {"default":{"name":"Default Functionalities","category":"PPTX Editor","hasClassSource":true},"ribbon-customization":{"name":"Ribbon Customization","category":"Customization","hasClassSource":true},"slide-navigation":{"name":"Slide Navigation","category":"Navigation","hasClassSource":true},"slide-show-view":{"name":"SlideShow View","category":"View","hasClassSource":true},"slide-presenter-view":{"name":"Presenter View","category":"View","hasClassSource":true},"document-list":{"name":"Document List","category":"File Management","hasClassSource":false},"notes-editing":{"name":"Notes Editing","category":"Editing Features","hasClassSource":false},"slide-reordering":{"name":"Slide Reordering","category":"Editing Features","hasClassSource":false},"paragraph-formatting":{"name":"Paragraph Formatting","category":"Editing Features","hasClassSource":false},"shapes":{"name":"Shapes","category":"Editing Features","hasClassSource":false},"view-only":{"name":"View Only","category":"View Only","hasClassSource":false},"defaultSample":"pptx-editor/default"}