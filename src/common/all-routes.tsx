import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { HashRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import { pptxeditorRoutes } from '../pptx-editor/pptxeditor-routes';


export const routes = (
    <HashRouter>
        <Routes>
        {pptxeditorRoutes}

            <Route path= '/' element={<Navigate replace to="fluent2/pptx-editor/default" />} />
        </Routes>
    </HashRouter>
)

export const category: any = {"pptx-editor": {"default":{"name":"Default Functionalities","category":"PPTX Editor","hasClassSource":true},"ribbon-customization":{"name":"Ribbon Customization","category":"Customization","hasClassSource":true},"slide-navigation":{"name":"Slide Navigation","category":"Navigation","hasClassSource":true},"slide-show-view":{"name":"SlideShow View","category":"View","hasClassSource":true},"slide-presenter-view":{"name":"Presenter View","category":"View","hasClassSource":true},"document-list":{"name":"Document List","category":"File Management","hasClassSource":false},"notes-editing":{"name":"Notes Editing","category":"Editing Features","hasClassSource":false},"slide-reordering":{"name":"Slide Reordering","category":"Editing Features","hasClassSource":false},"paragraph-formatting":{"name":"Paragraph Formatting","category":"Editing Features","hasClassSource":false},"shapes":{"name":"Shapes","category":"Editing Features","hasClassSource":false},"view-only":{"name":"View Only","category":"View Only","hasClassSource":false},"defaultSample":"pptx-editor/default"}
}
export let apiList: any = {};