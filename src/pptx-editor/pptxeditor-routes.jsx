import { Route } from 'react-router-dom';
import * as React from 'react';
import Default from './default-functional';
export const pptxeditorRoutes = (<>
         <Route path='/:theme/pptx-editor/default' Component={Default}/>

    </>);
export const pptxeditorCategory = { "default": { "name": "Default Functionalities", "category": "PPTX Editor" }, "defaultSample": "pptx-editor/default" };
