import {  Route } from 'react-router-dom';
import * as React from 'react';
import Default from './default-functional';
import RibbonCustomization from './ribbon-customization-functional';
import SlideNavigation from './slide-navigation-functional';
import SlideShowView from './slide-show-view-functional';
import SlidePresenterView from './slide-presenter-view-functional';


export const pptxeditorRoutes = (
    <>
         <Route  path='/:theme/pptx-editor/default' Component={ Default }/>
         <Route  path='/:theme/pptx-editor/ribbon-customization' Component={ RibbonCustomization }/>
         <Route  path='/:theme/pptx-editor/slide-navigation' Component={ SlideNavigation }/>
         <Route  path='/:theme/pptx-editor/slide-show-view' Component={ SlideShowView }/>
         <Route  path='/:theme/pptx-editor/slide-presenter-view' Component={ SlidePresenterView }/>

    </>
)

export const pptxeditorCategory = {"default":{"name":"Default Functionalities","category":"PPTX Editor"},"ribbon-customization":{"name":"Ribbon Customization","category":"Customization"},"slide-navigation":{"name":"Slide Navigation","category":"Navigation"},"slide-show-view":{"name":"SlideShow View","category":"View"},"slide-presenter-view":{"name":"Presenter View","category":"View"},"defaultSample":"pptx-editor/default"}