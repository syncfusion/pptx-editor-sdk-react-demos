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

export const category: any = {"pptx-editor": {"default":{"name":"Default Functionalities","category":"PPTX Editor"},"ribbon-customization":{"name":"Ribbon Customization","category":"Customization"},"slide-navigation":{"name":"Slide Navigation","category":"Navigation"},"slide-show-view":{"name":"SlideShow View","category":"View"},"slide-presenter-view":{"name":"Presenter View","category":"View"},"defaultSample":"pptx-editor/default"}
}
export let apiList: any = {};
