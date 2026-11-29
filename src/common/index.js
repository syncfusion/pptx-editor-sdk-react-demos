"use strict";
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.toggleLeftPane = exports.sampleOverlay = exports.removeOverlay = exports.isLeftPaneOpen = exports.viewMobilePropPane = exports.processDeviceDependables = exports.setSbLink = exports.setResponsiveElement = exports.sidebar = exports.selectedTheme = void 0;
var client_1 = require("react-dom/client");
var React = require("react");
var ej2_base_1 = require("@syncfusion/ej2-base");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var ej2_react_lists_1 = require("@syncfusion/ej2-react-lists");
var ej2_data_1 = require("@syncfusion/ej2-data");
var ej2_react_popups_1 = require("@syncfusion/ej2-react-popups");
var ej2_react_dropdowns_1 = require("@syncfusion/ej2-react-dropdowns");
var elasticlunr = require("elasticlunr");
var searchJson = require("./search-index.json");
var leftpane_1 = require("./leftpane");
var ej2_navigations_1 = require("@syncfusion/ej2-navigations");
var locale_string_1 = require("./locale-string");
var component_content_1 = require("./component-content");
require("../../node_modules/es6-promise/dist/es6-promise");
var numberingSystems = require("../common/cldr-data/supplemental/numberingSystems.json");
var currencyData = require("../common/cldr-data/supplemental/currencyData.json");
var deCultureData = require("../common/cldr-data/main/de/all.json");
var arCultureData = require("../common/cldr-data/main/ar/all.json");
var swissCultureDate = require("../common/cldr-data/main/fr-CH/all.json");
var enCultureData = require("../common/cldr-data/main/en/all.json");
var chinaCultureData = require("../common/cldr-data/main/zh/all.json");
var react_1 = require("react");
var cBlock = ['ts-src-tab', 'html-src-tab'];
var matchedCurrency = {
    'en': 'USD',
    'de': 'EUR',
    'ar': 'AED',
    'zh': 'CNY',
    'fr-CH': 'CHF'
};
(0, ej2_base_1.loadCldr)(numberingSystems, chinaCultureData, enCultureData, swissCultureDate, currencyData, deCultureData, arCultureData);
ej2_base_1.L10n.load(locale_string_1.Locale);
(0, ej2_base_1.setCulture)('en');
(0, ej2_base_1.registerLicense)('{SyncfusionJSLicensekey}');
/**
 * Mobile View.
 */
var isMobile = window.matchMedia('(max-width:550px)').matches;
/**
 * tablet mode
 */
var isTablet = window.matchMedia('(min-width:600px) and (max-width: 850px)').matches;
/**
 * PC mode
 */
var isPc = window.matchMedia('(min-width:850px)').matches;
var resizeManualTrigger = false;
//dropdown rendered flag
var dropdownsRendered = false;
//events bound flag
var eventsBound = false;
//mount samples flag
var leftPaneRoot = null;
var tabRoot = null;
/**
 * Themes to be redirect
 */
var themesToRedirect = ['material', 'material-dark', 'bootstrap4', 'bootstrap', 'bootstrap-dark', 'fabric', 'fabric-dark'];
/**
 * default theme on sample loaded
 */
exports.selectedTheme = location.hash.split('/')[1] || localStorage.getItem('ej2-theme') || 'tailwind3';
localStorage.removeItem('ej2-theme');
var themeCollection = ['material3', 'bootstrap5', 'fluent2', 'tailwind3', 'fluent2-highcontrast', 'highcontrast', 'tailwind', 'fluent'];
var themeList = document.getElementById('themelist');
/**
 * Toggle Pane Animation
 */
var toggleAnim = new ej2_base_1.Animation({ duration: 500, timingFunction: 'ease' });
var leftToggle = (0, ej2_base_1.select)('#sb-toggle-left');
var sbRightPane = (0, ej2_base_1.select)('.sb-right-pane');
var sbContentOverlay = (0, ej2_base_1.select)('.sb-content-overlay');
var sbBodyOverlay = (0, ej2_base_1.select)('.sb-body-overlay');
var sbHeader = (0, ej2_base_1.select)('#sample-header');
var leftPane = (0, ej2_base_1.select)('.sb-left-pane');
var mobileOverlay = (0, ej2_base_1.select)('.sb-mobile-overlay');
var resetSearch = (0, ej2_base_1.select)('.sb-reset-icon');
var settingsidebar;
/**
 * SB Popups.
 */
var switcherPopup;
var themeSwitherPopup;
var searchPopup;
var settingsPopup;
var searchInstance;
var settingElement = (0, ej2_base_1.select)('.sb-setting-btn');
var openedPopup;
var headerThemeSwitch = document.getElementById('header-theme-switcher');
var prevAction;
var themeDropDown;
var themeModeDropDown;
var cultureDropDown;
var currencyDropDown;
var newYear = new Date().getFullYear();
var copyRight = document.querySelector('.sb-footer-copyright');
copyRight.innerHTML = "Copyright © 2001 - " + newYear + " Syncfusion<sup>®</sup> Inc.";
isMobile = window.matchMedia('(max-width:550px)').matches;
if (ej2_base_1.Browser.isDevice || isMobile) {
    if (exports.sidebar) {
        exports.sidebar.destroy();
    }
    exports.sidebar = new ej2_navigations_1.Sidebar({ width: '280px', showBackdrop: true, closeOnDocumentClick: true, enableGestures: false, change: resizeFunction });
    exports.sidebar.appendTo('#left-sidebar');
}
else {
    exports.sidebar = new ej2_navigations_1.Sidebar({
        width: '282px', target: document.querySelector('.sb-content '),
        showBackdrop: false,
        closeOnDocumentClick: false,
        enableGestures: false,
        change: resizeFunction
    });
    exports.sidebar.appendTo('#left-sidebar');
}
var openNew = new ej2_react_popups_1.Tooltip({
    content: 'Open Next.js Demos'
});
openNew.appendTo('.sb-nextjs-wrapper');
/**
 * constant to process the sample url
 */
var sbArray = ['angular', 'nextjs', 'typescript', 'javascript', 'aspnetcore', 'aspnetmvc', 'vue', 'blazor'];
/**
 * constant for search operations
 */
var searchEle = (0, ej2_base_1.select)('#search-popup');
var inputele = (0, ej2_base_1.select)('#search-input');
var searchOverlay = (0, ej2_base_1.select)('.e-search-overlay');
var searchButton = document.getElementById('sb-trigger-search');
exports.setResponsiveElement = (0, ej2_base_1.select)('.setting-responsive');
/**
 * Mouse or touch setting
 */
var switchText = localStorage.getItem('ej2-switch') || 'mouse';
if (ej2_base_1.Browser.isDevice || window.screen.width <= 850) {
    switchText = 'touch';
}
changeMouseOrTouch(switchText);
overlay();
/**
 * Mobile View
 */
var thememode = document.getElementById('theme-mode');
var mobilemodeicon = document.getElementById('mobile-mode-icon');
if (isMobile) {
    (0, ej2_base_1.select)('.sb-left-pane-footer').appendChild((0, ej2_base_1.select)('.sb-footer-left'));
    (0, ej2_base_1.select)('#left-sidebar').classList.add('sb-hide');
    leftToggle.classList.remove('toggle-active');
    if (exports.selectedTheme.includes('highcontrast')) {
        thememode.classList.add('hidden');
    }
    if (exports.selectedTheme.includes('-dark')) {
        mobilemodeicon.classList.add('pane-light-theme');
    }
    else {
        mobilemodeicon.classList.add('pane-dark-theme');
    }
}
if (ej2_base_1.Browser.isDevice || isMobile) {
    leftToggle.setAttribute('aria-expanded', 'false');
    (0, ej2_base_1.select)('.sb-nextjs-mobile-wrapper').classList.toggle('sb-hide');
}
else {
    leftToggle.setAttribute('aria-expanded', 'true');
    (0, ej2_base_1.select)('.sb-nextjs-wrapper').classList.toggle('sb-hide');
}
/**
 * Tab View
 */
if (isTablet || (ej2_base_1.Browser.isDevice && isPc)) {
    leftToggle.classList.remove('toggle-active');
    (0, ej2_base_1.select)('.sb-right-pane').classList.add('control-fullview');
}
changeMouseOrTouch(switchText);
localStorage.removeItem('ej2-switch');
(0, ej2_base_1.enableRipple)((exports.selectedTheme && exports.selectedTheme.indexOf('material') !== -1) || !exports.selectedTheme);
loadTheme(exports.selectedTheme);
/**
 * SB Switch Link Updation
 */
function setSbLink() {
    var hrefLink = location.hash.split('/').slice(2);
    var component = hrefLink[0];
    var ej2PlatformHash = "#/".concat(exports.selectedTheme, "/").concat(hrefLink.join('/'));
    var ej2NextjsLink = "".concat(exports.selectedTheme, "/").concat(hrefLink.join('/'));
    if (ej2PlatformHash.endsWith('.html')) {
        ej2PlatformHash = ej2PlatformHash.replace('.html', '');
    }
    var sdkPlatforms = {
        angular: 'angular', nextjs: 'nextjs', javascript: 'javascript-es5', vue: 'vue', typescript: 'javascript', aspnetcore: 'asp-net-core',
        aspnetmvc: 'asp-net-mvc', blazor: 'blazor-server'
    };
    var baseUrl = location.href.split('#')[0];
    if (baseUrl.endsWith('react/')) {
        baseUrl = baseUrl.replace('react/', '');
    }
    else {
        var components = { 'spreadsheet': 'spreadsheet-editor', 'pdfviewer': 'pdf-viewer', 'document-editor': 'docx-editor', 'pdf': 'pdf', 'word': 'word', 'excel': 'excel', 'powerpoint': 'powerpoint', 'pptx-editor': 'pptx-editor' };
        baseUrl = "https://document.syncfusion.com/demos/".concat(components[component], "/");
    }
    var nextjsBtn = document.querySelector('.sb-nextjs-wrapper a');
    if (nextjsBtn) {
        nextjsBtn.href = baseUrl + 'nextjs/' + ej2NextjsLink;
    }
    var nextjsBtnMobile = document.querySelector('.sb-nextjs-mobile-wrapper a');
    if (nextjsBtnMobile) {
        nextjsBtnMobile.href = baseUrl + 'nextjs/' + ej2NextjsLink;
    }
    for (var i = 0, len = sbArray.length; i < len; i++) {
        var sb = sbArray[i];
        var ele = (0, ej2_base_1.select)('#' + sb);
        var sampleUrl = "".concat(baseUrl).concat(sdkPlatforms[sb], "/");
        if ((component === 'pdf' || component === 'word' || component === 'excel' || component === 'powerpoint') && ['angular', 'typescript', 'vue', 'javascript'].indexOf(sb) === -1) {
            if (ele) {
                ele.parentElement.style.display = 'none';
            }
            continue;
        }
        if ((component === 'pdf' || component === 'word' || component === 'excel' || component === 'powerpoint') && ['angular', 'typescript', 'vue', 'javascript'].indexOf(sb) !== -1) {
            var hashPath = ej2PlatformHash;
            // Convert sample name to camelCase for TS and JavaScript
            if ((sb === 'typescript' || sb === 'javascript') && (component === 'pdf' || component === 'word')) {
                var sampleName = hrefLink[1];
                var camelCaseSample = sampleName.replace(/-([a-z])/g, function (_, char) { return char.toUpperCase(); });
                var updatedHrefLink = __spreadArray([], hrefLink, true);
                updatedHrefLink[1] = camelCaseSample;
                hashPath = "#/".concat(exports.selectedTheme, "/").concat(updatedHrefLink.join('/'));
            }
            sampleUrl = "https://document.syncfusion.com/demos/document-library/".concat(sdkPlatforms[sb], "/").concat(hashPath);
            if (sb === 'typescript' || sb === 'vue' || sb === 'javascript') {
                sampleUrl += '.html';
            }
            if (ele) {
                ele.href = sampleUrl;
            }
            continue;
        }
        if ((component === 'pptx-editor') && ['angular', 'typescript', 'vue', 'javascript', 'aspnetcore', 'aspnetmvc'].indexOf(sb) === -1) {
            if (ele) {
                ele.parentElement.style.display = 'none';
            }
            continue;
        }
        if (sb === 'aspnetcore') {
            sampleUrl += "".concat(component === 'document-editor' ? 'documenteditor' : (component === 'pptx-editor' ? 'pptxeditor' : component), "/default");
            if (component === 'spreadsheet') {
                sampleUrl += 'functionalities';
            }
            else if (component === 'pdf') {
                sampleUrl = 'https://document.syncfusion.com/demos/javascript/pdf/default';
            }
            else if (component === 'word') {
                sampleUrl = 'https://document.syncfusion.com/demos/javascript/word/helloWorld';
            }
            else if (component === 'excel') {
                sampleUrl = 'https://document.syncfusion.com/demos/javascript/excel/create';
            }
            else if (component === 'powerpoint') {
                sampleUrl = 'https://document.syncfusion.com/demos/javascript/powerpoint/create-presentation';
            }
        }
        else if (sb === 'aspnetmvc') {
            sampleUrl += component === 'document-editor' ? 'documenteditor' : (component === 'pptx-editor' ? 'pptxeditor' : component);
            if (component === 'pdfviewer' || component === 'pptx-editor') {
                sampleUrl += '/default';
            }
            else {
                sampleUrl += '/defaultfunctionalities';
            }
        }
        else if (sb === 'blazor') {
            if (component === 'spreadsheet') {
                sampleUrl += 'spreadsheet/overview';
            }
            else {
                if (component === 'pdfviewer') {
                    sampleUrl += 'default';
                }
                else if (component === 'pptx-editor') {
                    sampleUrl += 'pptx-editor';
                    sampleUrl += '/default-functionalities';
                }
                else {
                    sampleUrl += 'document-editor';
                    sampleUrl += '/default-functionalities';
                }
            }
        }
        else if (sb === 'nextjs') {
            sampleUrl += ej2NextjsLink;
        }
        else {
            sampleUrl += ej2PlatformHash;
            if (sb === 'typescript' || sb === 'vue' || sb === 'javascript') {
                sampleUrl += '.html';
            }
        }
        ele.href = sampleUrl;
    }
}
exports.setSbLink = setSbLink;
/**
 * Set Mouse or Touch on page load
 */
function changeMouseOrTouch(str) {
    var activeEle = exports.setResponsiveElement.querySelector('.active');
    if (activeEle) {
        activeEle.classList.remove('active');
    }
    if (str === 'mouse') {
        document.body.classList.remove('e-bigger');
    }
    else {
        document.body.classList.add('e-bigger');
    }
    exports.setResponsiveElement.querySelector('#' + str).classList.add('active');
}
/**
 * Render Sample Browser Popups
 */
function renderSbPopups() {
    if (dropdownsRendered) {
        return;
    }
    switcherPopup = new ej2_react_popups_1.Popup(document.getElementById('sb-switcher-popup'), {
        relateTo: (0, ej2_base_1.select)('.sb-header-text-right'), position: { X: 'left' },
        collision: { X: 'flip', Y: 'flip' },
        offsetX: 0,
        offsetY: -15,
    });
    themeSwitherPopup = new ej2_react_popups_1.Popup(document.getElementById('theme-switcher-popup'), {
        offsetY: 2,
        zIndex: 10012,
        relateTo: (0, ej2_base_1.select)('.theme-wrapper'), position: { X: 'left', Y: 'bottom' },
        collision: { X: 'flip', Y: 'flip' }
    });
    searchPopup = new ej2_react_popups_1.Popup(searchEle, {
        offsetY: 5,
        relateTo: inputele, position: { X: 'left', Y: 'bottom' },
        collision: { X: 'flip', Y: 'flip' }
    });
    settingsPopup = new ej2_react_popups_1.Popup(document.getElementById('settings-popup'), {
        offsetY: 5,
        zIndex: 10012,
        relateTo: settingElement,
        position: { X: 'right', Y: 'bottom' },
        collision: { X: 'flip', Y: 'flip' }
    });
    settingsidebar = new ej2_navigations_1.Sidebar({
        position: 'Right', width: '282', zIndex: '1003', showBackdrop: true, type: 'Over',
        closeOnDocumentClick: true, close: closeRightSidebar
    });
    settingsidebar.appendTo('#right-sidebar');
    if (!isMobile) {
        settingsidebar.hide();
        settingsPopup.hide();
    }
    else {
        (0, ej2_base_1.select)('.sb-mobile-preference').appendChild((0, ej2_base_1.select)('#settings-popup'));
    }
    searchPopup.hide();
    switcherPopup.hide();
    themeSwitherPopup.hide();
    themeDropDown = new ej2_react_dropdowns_1.DropDownList({
        index: themeCollection.indexOf(exports.selectedTheme),
        change: function (e) {
            if (exports.selectedTheme.includes('-dark') && !e.value.includes('highcontrast')) {
                switchTheme(e.value + '-dark');
            }
            else {
                switchTheme(e.value);
            }
        }
    });
    themeModeDropDown = new ej2_react_dropdowns_1.DropDownList({
        index: exports.selectedTheme.includes('-dark') ? 1 : 0,
        change: function (e) {
            var mode = e.value;
            if (mode === 'Dark' && !exports.selectedTheme.includes('highcontrast')) {
                switchTheme(exports.selectedTheme + '-dark');
            }
            else {
                switchTheme(exports.selectedTheme.replace('-dark', ''));
            }
        }
    });
    cultureDropDown = new ej2_react_dropdowns_1.DropDownList({
        index: 0,
        change: function (e) {
            var value = e.value;
            currencyDropDown.value = matchedCurrency[value];
            (0, ej2_base_1.setCulture)(e.value);
            if (value == 'ar') {
                changeRtl(true);
            }
            else {
                changeRtl(false);
            }
        }
    });
    currencyDropDown = new ej2_react_dropdowns_1.DropDownList({
        index: 0,
        change: function (e) { (0, ej2_base_1.setCurrencyCode)(e.value); }
    });
    cultureDropDown.appendTo('#sb-setting-culture');
    currencyDropDown.appendTo('#sb-setting-currency');
    themeDropDown.appendTo('#sb-setting-theme');
    themeModeDropDown.appendTo('#sb-theme-mode');
    /**
     * add header to element
     */
    var prevbutton = new ej2_react_buttons_1.Button({ iconCss: 'sb-icons sb-icon-Previous', cssClass: 'e-flat' }, '#mobile-prev-sample');
    var nextbutton = new ej2_react_buttons_1.Button({
        iconCss: 'sb-icons sb-icon-Next',
        cssClass: 'e-flat', iconPosition: 'Right'
    }, '#mobile-next-sample');
    dropdownsRendered = true;
}
function closeRightSidebar(args) {
    var targetEle = args.event ? args.event.target : null;
    if (targetEle && targetEle.closest('.e-popup'))
        args.cancel = true;
}
function processDeviceDependables() {
    var desktopSetting = (0, ej2_base_1.select)('.sb-desktop-setting');
    if (!desktopSetting) {
        return;
    }
    if (ej2_base_1.Browser.isDevice) {
        desktopSetting.classList.add('sb-hide');
    }
    else {
        desktopSetting.classList.remove('sb-hide');
    }
}
exports.processDeviceDependables = processDeviceDependables;
/**
 * Theme change function
 */
function changeTheme(e) {
    var target = e.target;
    target = (0, ej2_base_1.closest)(target, 'li');
    var themeName = target.id;
    var newTheme = (exports.selectedTheme.includes('-dark') && !themeName.includes('highcontrast')) ? (themeName + '-dark') : themeName;
    switchTheme(newTheme);
    var imageEditorElem = document.querySelector(".e-image-editor");
    if (imageEditorElem != null) {
        var imageEditor = (0, ej2_base_1.getComponent)(document.getElementById(imageEditorElem.id), 'image-editor');
        imageEditor.theme = themeName;
    }
    // loadTheme(themeName);
}
function parseTheme(themeRaw) {
    return themeRaw.includes('_') ? themeRaw.replace('_', '.') : themeRaw;
}
function persistTheme(theme) {
    localStorage.setItem('selectedTheme', theme);
    exports.selectedTheme = theme;
}
function updateHash(theme, samplePath) {
    if (samplePath === void 0) { samplePath = ''; }
    var newHash = "#/".concat(theme, "/").concat(samplePath);
    if (location.hash !== newHash) {
        location.hash = newHash;
    }
}
function highlightActiveTheme(base) {
    var _a, _b;
    (_a = themeList.querySelector('.active')) === null || _a === void 0 ? void 0 : _a.classList.remove('active');
    (_b = themeList.querySelector("#".concat(base))) === null || _b === void 0 ? void 0 : _b.classList.add('active');
}
function switchTheme(themeRaw) {
    var theme = parseTheme(themeRaw);
    persistTheme(theme);
    var parts = location.hash.replace(/^#\//, '').split('/');
    if (parts[0] !== theme) {
        parts[0] = theme;
        location.hash = '#/' + parts.join('/');
    }
    loadTheme(theme);
    location.reload();
    setSbLink();
}
searchOverlay.addEventListener('click', searchOverlayClick);
function searchOverlayClick() {
    toggleSearchOverlay();
}
/**
 * Header Click Event Handling
 */
function sbHeaderClick(action, preventSearch) {
    if (openedPopup) {
        openedPopup.hide(new ej2_base_1.Animation({ name: 'FadeOut', duration: 300, delay: 0 }));
    }
    if (preventSearch !== true && !searchOverlay.classList.contains('sb-hide')) {
        searchOverlay.classList.add('sb-hide');
        searchButton.classList.remove('active');
    }
    var curPopup;
    switch (action) {
        case 'changeSampleBrowser':
            curPopup = switcherPopup;
            break;
        case 'changeTheme':
            headerThemeSwitch.classList.toggle('active');
            curPopup = themeSwitherPopup;
            break;
        case 'toggleSettings':
            settingElement.classList.toggle('active');
            themeDropDown.index = themeCollection.indexOf(exports.selectedTheme);
            curPopup = settingsPopup;
            break;
    }
    if (action === 'closePopup') {
        headerThemeSwitch.classList.remove('active');
        settingElement.classList.remove('active');
    }
    if (curPopup && curPopup !== openedPopup) {
        curPopup.show(new ej2_base_1.Animation({ name: 'FadeIn', duration: 400, delay: 0 }));
        openedPopup = curPopup;
    }
    else {
        openedPopup = null;
    }
    prevAction = action;
}
/**
 * toggle search overlay
 */
function toggleSearchOverlay() {
    sbHeaderClick('closePopup', true);
    inputele.value = '';
    searchPopup.hide();
    searchButton.classList.toggle('active');
    searchOverlay.classList.toggle('sb-hide');
    if (!searchOverlay.classList.contains('sb-hide')) {
        inputele.focus();
    }
}
/**
 * Storing the mouse action
 */
function setMouseOrTouch(e) {
    var ele = (0, ej2_base_1.closest)(e.target, '.sb-responsive-items');
    var switchType = ele.id;
    changeMouseOrTouch(switchType);
    sbHeaderClick('closePopup');
    localStorage.setItem('ej2-switch', switchType);
    location.reload();
}
function resizeFunction() {
    if (!isMobile && !isTablet) {
        resizeManualTrigger = true;
        setTimeout(function () { window.dispatchEvent(new Event('resize')); }, 200);
    }
}
function resetInput(arg) {
    arg.preventDefault();
    arg.stopPropagation();
    document.getElementById('search-input').value = '';
    document.getElementById('search-input-wrapper').setAttribute('data-value', '');
    searchPopup.hide();
}
/**
 * Binding events for sample browser operations
 */
function bindEvents() {
    if (eventsBound) {
        return;
    }
    eventsBound = true;
    document.getElementById('sb-switcher').addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        sbHeaderClick('changeSampleBrowser');
    });
    document.getElementById('sb-switcher').addEventListener('keydown', function (e) {
        if (e.keyCode === 13 || e.keyCode === 32) {
            sbHeaderClick('changeSampleBrowser');
        }
    });
    (0, ej2_base_1.select)('.sb-header-text-right').addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        sbHeaderClick('changeSampleBrowser');
    });
    headerThemeSwitch.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        sbHeaderClick('changeTheme');
    });
    headerThemeSwitch.addEventListener('keydown', function (e) {
        if (e.keyCode === 13 || e.keyCode === 32) {
            sbHeaderClick('changeTheme');
        }
    });
    themeList.addEventListener('click', changeTheme);
    document.addEventListener('click', sbHeaderClick.bind(this, 'closePopup'));
    settingElement.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        sbHeaderClick('toggleSettings');
    });
    settingElement.addEventListener('keydown', function (e) {
        if (e.keyCode === 13 || e.keyCode === 32) {
            sbHeaderClick('toggleSettings');
        }
    });
    searchButton.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        toggleSearchOverlay();
    });
    searchButton.addEventListener('keydown', function (e) {
        if (e.keyCode === 13 || e.keyCode === 32) {
            toggleSearchOverlay();
        }
    });
    document.getElementById('settings-popup').addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
    });
    inputele.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
    });
    inputele.addEventListener('keyup', onsearchInputChange);
    exports.setResponsiveElement.addEventListener('click', setMouseOrTouch);
    leftToggle.addEventListener('click', toggleLeftPane);
    leftToggle.addEventListener('keydown', function (e) {
        if (e.keyCode === 13 || e.keyCode === 32) {
            toggleLeftPane();
        }
    });
    mobileOverlay.addEventListener('click', toggleMobileOverlay);
    (0, ej2_base_1.select)('.sb-header-settings').addEventListener('click', viewMobilePrefPane);
    resetSearch.addEventListener('click', resetInput);
    document.getElementById('switch-sb').addEventListener('click', function (e) {
        var target = (0, ej2_base_1.closest)(e.target, 'li');
        if (target) {
            var anchor = target.querySelector('a');
            if (anchor) {
                anchor.click();
            }
        }
    });
    /**
     * resize event
     */
    window.addEventListener('resize', processResize);
    (0, ej2_base_1.select)('.sb-right-pane').addEventListener('click', function () {
        if (isTablet && isLeftPaneOpen()) {
            toggleLeftPane();
        }
    });
    searchEle.addEventListener('click', function (e) {
        var curEle = (0, ej2_base_1.closest)(e.target, 'li');
        if (curEle && curEle.classList.contains('e-list-item')) {
            var tcontent = (0, ej2_base_1.select)('.e-text-content', curEle);
            var hashval = '#/' + exports.selectedTheme + '/' + tcontent.getAttribute('data');
            inputele.value = '';
            searchPopup.hide();
            searchOverlay.classList.add('e-search-hidden');
            if (location.hash !== hashval) {
                overlay();
                location.hash = hashval;
                (0, component_content_1.initialize)();
                // setSelectList();
            }
        }
    });
}
/**
 * search input change
 */
function onsearchInputChange(e) {
    if (e.keyCode === 27) {
        toggleSearchOverlay();
    }
    var searchString = e.target.value;
    // changeInputIcons(searchString.length > 0);
    if (searchString.length <= 2) {
        searchPopup.hide();
        return;
    }
    var val = [];
    val = searchInstance.search(searchString, {
        fields: {
            component: { boost: 1 },
            name: { boost: 2 }
        },
        expand: true,
        boolean: 'AND',
    });
    val.map(function (item) { return item['doc'] = searchInstance.documentStore.docs[item.ref]; });
    var value = [];
    if (ej2_base_1.Browser.isDevice) {
        for (var _i = 0, val_1 = val; _i < val_1.length; _i++) {
            var file = val_1[_i];
            if (file.doc.hideOnDevice !== true || file.doc.hideOnDevice !== 'true') {
                value = value.concat(file);
            }
        }
    }
    var searchValue = ej2_base_1.Browser.isDevice ? value : val;
    if (searchValue.length) {
        var data = new ej2_data_1.DataManager(searchValue);
        var controls = data.executeLocal(new ej2_data_1.Query().take(10).select('doc'));
        var controlsAccess = [];
        for (var _a = 0, controls_1 = controls; _a < controls_1.length; _a++) {
            var cont = controls_1[_a];
            controlsAccess.push(cont.doc);
        }
        var ds = ej2_data_1.DataUtil.group(controlsAccess, 'component');
        var dataSource = [];
        for (var j = 0; j < ds.length; j++) {
            var itemObj = ds[j].items;
            var field = 'name';
            var grpItem = {};
            var hdr = 'isHeader';
            grpItem[field] = ds[j].key;
            grpItem[hdr] = true;
            grpItem.items = itemObj;
            dataSource.push(grpItem);
            for (var k = 0; k < itemObj.length; k++) {
                dataSource.push(itemObj[k]);
            }
        }
        var ele = ej2_react_lists_1.ListBase.createList(ej2_base_1.createElement, dataSource, {
            fields: { id: 'uid', groupBy: 'component', text: 'name' },
            template: '<div class="e-text-content e-icon-wrapper" data="${path}" uid="${uid}">' +
                '<span class="e-list-text">' +
                '${name}</span></div>',
            groupTemplate: '${if(items[0]["component"])}<div class="e-text-content"><span class="e-search-group">${items[0].component}</span>' +
                '</div>${/if}'
        });
        searchPopup.element.innerHTML = '';
        highlight(searchString, ele);
        searchPopup.element.appendChild(ele);
        searchPopup.show();
    }
    else {
        searchPopup.element.innerHTML = '<div class="search-no-record">We’re sorry. We cannot find any matches for your search term.</div>';
        searchPopup.show();
    }
}
function highlight(searchString, listElement) {
    var regex = new RegExp(searchString.split(' ').join('|'), 'gi');
    var contentElements = (0, ej2_base_1.selectAll)('.e-list-item .e-text-content .e-list-text', listElement);
    for (var i = 0; i < contentElements.length; i++) {
        var spanText = (0, ej2_base_1.select)('.sb-highlight');
        if (spanText) {
            contentElements[i].innerHTML = contentElements[i].text;
        }
        contentElements[i].innerHTML = contentElements[i].innerHTML.replace(regex, function (matched) {
            return '<span class="sb-highlight">' + matched + '</span>';
        });
    }
}
/**
 * Mobile Right pane toggle functions
 */
function toggleRightPane() {
    themeDropDown.index = themeCollection.indexOf(exports.selectedTheme);
    (0, ej2_base_1.select)('#right-sidebar').classList.remove('sb-hide');
    if (isMobile) {
        settingsidebar.toggle();
    }
}
function viewMobilePrefPane() {
    (0, ej2_base_1.select)('.sb-mobile-prop-pane').classList.add('sb-hide');
    (0, ej2_base_1.select)('.sb-mobile-preference').classList.remove('sb-hide');
    toggleRightPane();
}
function viewMobilePropPane() {
    (0, ej2_base_1.select)('.sb-mobile-preference').classList.add('sb-hide');
    (0, ej2_base_1.select)('.sb-mobile-prop-pane').classList.remove('sb-hide');
    toggleRightPane();
}
exports.viewMobilePropPane = viewMobilePropPane;
function isLeftPaneOpen() {
    return exports.sidebar.isOpen;
}
exports.isLeftPaneOpen = isLeftPaneOpen;
function isVisible(elem) {
    return !(0, ej2_base_1.select)(elem).classList.contains('sb-hide');
}
/**
 * Mobile Overlay
 */
function toggleMobileOverlay() {
    if (!(0, ej2_base_1.select)('.sb-left-pane').classList.contains('sb-hide')) {
        toggleLeftPane();
    }
    if (!(0, ej2_base_1.select)('.sb-mobile-right-pane').classList.contains('sb-hide')) {
        toggleRightPane();
    }
}
function removeMobileOverlay() {
    (0, ej2_base_1.select)('.sb-mobile-overlay').classList.add('sb-hide');
}
function removeOverlay() {
    sbContentOverlay.classList.add('sb-hide');
    sbRightPane.classList.remove('sb-right-pane-overlay');
    sbHeader.classList.remove('sb-right-pane-overlay');
    mobNavOverlay(false);
    if (!sbBodyOverlay.classList.contains('sb-hide')) {
        sbBodyOverlay.classList.add('sb-hide');
    }
    isMobile = window.matchMedia('(max-width:550px)').matches;
    if (!isMobile) {
        sbRightPane.scrollTop = 0;
    }
    if (cultureDropDown.value == 'ar') {
        changeRtl(true);
    }
}
exports.removeOverlay = removeOverlay;
function changeRtl(isShow) {
    var elementlist = (0, ej2_base_1.selectAll)('.e-control', document.getElementById('control-content'));
    for (var _i = 0, elementlist_1 = elementlist; _i < elementlist_1.length; _i++) {
        var control = elementlist_1[_i];
        var eleinstance = control.ej2_instances;
        if (eleinstance) {
            for (var _a = 0, eleinstance_1 = eleinstance; _a < eleinstance_1.length; _a++) {
                var instance = eleinstance_1[_a];
                instance.enableRtl = isShow;
            }
        }
    }
}
function sampleOverlay() {
    sbHeader.classList.add('sb-right-pane-overlay');
    sbRightPane.classList.add('sb-right-pane-overlay');
    mobNavOverlay(true);
    sbContentOverlay.classList.remove('sb-hide');
}
exports.sampleOverlay = sampleOverlay;
function mobNavOverlay(isOverlay) {
    if (ej2_base_1.Browser.isDevice) {
        var mobileFoorter = (0, ej2_base_1.select)('.sb-mobilefooter');
        if (isOverlay) {
            mobileFoorter.classList.add('sb-right-pane-overlay');
        }
        else {
            mobileFoorter.classList.remove('sb-right-pane-overlay');
        }
    }
}
function overlay() {
    sbHeader.classList.add('sb-right-pane-overlay');
    sbBodyOverlay.classList.remove('sb-hide');
}
function toggleLeftPane() {
    isMobile = document.body.offsetWidth <= 550;
    (0, ej2_base_1.select)('#left-sidebar').classList.remove('sb-hide');
    var reverse = exports.sidebar.isOpen;
    leftToggle.setAttribute('aria-expanded', (!reverse).toString());
    if (!reverse) {
        leftToggle.classList.add('toggle-active');
    }
    else {
        leftToggle.classList.remove('toggle-active');
        //mobileOverlay.classList.add('sb-hide');
    }
    if (exports.sidebar) {
        reverse = exports.sidebar.isOpen;
        if (reverse) {
            exports.sidebar.hide();
            if (!isMobile && !isTablet) {
                resizeManualTrigger = true;
            }
        }
        else {
            exports.sidebar.show();
            resizeManualTrigger = true;
        }
    }
}
exports.toggleLeftPane = toggleLeftPane;
/**
 * Resize event processing
 */
function processResize(e) {
    var toggle = exports.sidebar.isOpen;
    isMobile = document.body.offsetWidth <= 550;
    isTablet = document.body.offsetWidth >= 550 && document.body.offsetWidth <= 850;
    if (isTablet) {
        resizeManualTrigger = false;
    }
    if (resizeManualTrigger || (isMobile && (0, ej2_base_1.select)('#right-sidebar').classList.contains('sb-hide'))) {
        return;
    }
    isPc = document.body.offsetWidth >= 850;
    processDeviceDependables();
    var leftPane = (0, ej2_base_1.select)('.sb-left-pane');
    var rightPane = (0, ej2_base_1.select)('.sb-right-pane');
    var footer = (0, ej2_base_1.select)('.sb-footer-left');
    var pref = (0, ej2_base_1.select)('#settings-popup');
    if (toggle && !isPc) {
        toggleLeftPane();
    }
    if (isMobile || isTablet) {
        exports.sidebar.target = null;
        exports.sidebar.showBackdrop = true;
        exports.sidebar.closeOnDocumentClick = true;
        if (isTablet) {
            (0, ej2_base_1.select)('.sb-footer').appendChild(footer);
        }
        if (!footer.parentElement.classList.contains('sb-left-pane-footer')) {
            (0, ej2_base_1.select)('.sb-left-pane-footer').appendChild(footer);
        }
        if (!pref.parentElement.classList.contains('sb-mobile-preference')) {
            (0, ej2_base_1.select)('.sb-mobile-preference').appendChild(pref);
        }
        settingsPopup.show();
    }
    if (isPc) {
        exports.sidebar.target = document.querySelector('.sb-content ');
        exports.sidebar.showBackdrop = false;
        exports.sidebar.closeOnDocumentClick = false;
        if (footer.parentElement.classList.contains('sb-left-pane-footer')) {
            (0, ej2_base_1.select)('.sb-footer').appendChild(footer);
        }
        if (isPc && !ej2_base_1.Browser.isDevice) {
            if (isVisible('.sb-left-pane')) {
                rightPane.classList.remove('control-fullview');
            }
        }
        if (pref.parentElement.classList.contains('sb-mobile-preference')) {
            (0, ej2_base_1.select)('#sb-popup-section').appendChild(pref);
            settingsidebar.hide();
            settingsPopup.hide();
        }
        var mobilePropPane = (0, ej2_base_1.select)('.sb-mobile-prop-pane .property-section');
        if (mobilePropPane) {
            (0, ej2_base_1.select)('.control-section').appendChild(mobilePropPane);
        }
    }
    if (!(0, ej2_base_1.select)('.sb-mobile-right-pane').classList.contains('sb-hide')) {
        toggleRightPane();
    }
    if (isVisible('.sb-mobile-overlay')) {
        removeMobileOverlay();
    }
    var spreadsheetControl = rightPane && rightPane.querySelector('.e-control.e-spreadsheet');
    if (spreadsheetControl) {
        var ssObject = (0, ej2_base_1.getComponent)(spreadsheetControl, 'spreadsheet');
        if (ssObject) {
            ssObject.resize();
        }
    }
}
function applyBodyClass(theme) {
    var base = theme.replace('-dark', '');
    var isDark = theme.endsWith('-dark');
    document.body.className = "e-view ".concat(base).concat(isDark ? '-dark' : '', " e-lib e-touch");
}
/**
 * Theme Loading
 */
function loadTheme(themeRaw) {
    var theme = themesToRedirect.includes(themeRaw) ? 'tailwind3' : themeRaw;
    persistTheme(theme);
    var base = theme.replace('-dark', '');
    var isDark = theme.endsWith('-dark');
    applyBodyClass(theme);
    highlightActiveTheme(base);
    var cssName = theme.includes('bootstrap5')
        ? theme.replace('bootstrap5', 'bootstrap5.3')
        : theme;
    var href = "./styles/".concat(cssName, ".css");
    var linkEl = document.getElementById('themelink');
    if (linkEl) {
        linkEl.onload = function () {
            renderSbPopups();
            bindEvents();
            elasticlunr.clearStopWords();
            searchInstance = elasticlunr.Index.load(searchJson);
            // createRoot(document.getElementById('left-pane-component')!).render(<LeftPane />);
            // setTimeout(() => {
            //   setSelectList();
            //   createRoot(document.getElementById('tab-component')!).render(<Content />);
            //   if (!isMobile) {
            //     document.querySelector('.sb-right-pane')!.scrollTop = 0;
            //   }
            // }, 100);
            //refreshCurrentControl();
            mountSamples();
        };
        linkEl.href = href;
    }
}
function mountSamples() {
    if (!leftPaneRoot) {
        var host = document.getElementById('left-pane-component');
        if (host) {
            leftPaneRoot = (0, client_1.createRoot)(host);
        }
    }
    if (leftPaneRoot) {
        leftPaneRoot.render(React.createElement(leftpane_1.LeftPane, null));
    }
    if (!tabRoot) {
        var host = document.getElementById('tab-component');
        if (host) {
            tabRoot = (0, client_1.createRoot)(host);
        }
    }
    if (tabRoot) {
        tabRoot.render(React.createElement(component_content_1.Content, { key: exports.selectedTheme })); // key forces remount when theme changes
    }
    setTimeout(function () { return (0, leftpane_1.setSelectList)(); }, 100);
}
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/src/service-worker.js');
}
/**
 *  themeChangebutton
 */
function ThemeChangeButton() {
    var getInitialTheme = function () {
        var parts = location.hash.replace(/^#\//, '').split('/');
        return parts[0] || localStorage.getItem('selectedTheme') || 'bootstrap5';
    };
    var _a = (0, react_1.useState)(getInitialTheme()), theme = _a[0], setTheme = _a[1];
    var _b = (0, react_1.useState)(!theme.includes('highcontrast')), isVisible = _b[0], setIsVisible = _b[1];
    (0, react_1.useEffect)(function () {
        var handleHash = function () {
            var parts = location.hash.replace(/^#\//, '').split('/');
            var newTheme = parts[0] || 'bootstrap5';
            setTheme(newTheme);
            setIsVisible(!newTheme.includes('highcontrast'));
            loadTheme(newTheme);
        };
        window.addEventListener('load', handleHash);
        window.addEventListener('hashchange', handleHash);
        return function () {
            window.removeEventListener('load', handleHash);
            window.removeEventListener('hashchange', handleHash);
        };
    }, []);
    var isDark = theme.endsWith('-dark');
    var label = isDark ? 'LIGHT' : 'DARK';
    var iconClass = "sb-icons ".concat(isDark ? 'dark-theme' : 'light-theme');
    return (React.createElement("button", { className: "sb-themeswitch-btn ".concat(!isVisible ? 'hidden' : ''), onClick: toggleDarkMode },
        React.createElement("span", { className: iconClass }),
        label));
}
function toggleDarkMode() {
    var parts = location.hash.replace(/^#\//, '').split('/');
    var current = parts[0] || localStorage.getItem('selectedTheme') || 'bootstrap5';
    var samplePath = parts.slice(1).join('/');
    var isDark = current.endsWith('-dark');
    var base = isDark ? current.slice(0, -5) : current;
    var newTheme = isDark ? base : "".concat(base, "-dark");
    persistTheme(newTheme);
    updateHash(newTheme, samplePath);
    loadTheme(newTheme);
    // refreshCurrentControl();
}
function refreshCurrentControl() {
    var demoSection = document.querySelector('.sb-demo-section');
    if (!demoSection)
        return;
    var controls = demoSection.querySelectorAll('.e-control.e-lib');
    controls.forEach(function (ctrl) {
        var _a, _b;
        var instance = (_a = ctrl.ej2_instances) === null || _a === void 0 ? void 0 : _a[0];
        if (instance &&
            typeof instance.refresh === 'function' &&
            ((_b = instance.getModuleName) === null || _b === void 0 ? void 0 : _b.call(instance)) !== 'DashboardLayout') {
            instance.refresh();
        }
    });
}
if (!isMobile) {
    (0, client_1.createRoot)(document.getElementById('dark-light-content')).render(React.createElement(ThemeChangeButton, null));
    thememode.classList.add('hidden');
}
(0, ej2_base_1.select)('.close-button').addEventListener('click', function () {
    var banner = document.querySelector('.sb-token-header');
    if (banner) {
        banner.classList.add('sb-hide');
    }
});
// Canonical URLs Management
var canonicalUrlsMap = {};
var canonicalDataLoaded;
var componentMapping = {
    "spreadsheet": "spreadsheet-editor",
    "document-editor": "docx-editor",
    "pdfviewer": "pdf-viewer",
    'pptx-editor': 'pptx-editor',
    "pdf": "pdf",
    "word": "word",
    "excel": "excel"
};
// Load canonical URLs on app init
canonicalDataLoaded = fetch('./canonical-urls.json')
    .then(function (response) { return response.json(); })
    .then(function (data) {
    canonicalUrlsMap = data;
})
    .catch(function (error) { return console.error('Error loading canonical-urls.json:', error); });
// Function to update canonical tag based on current hash
function updateCanonicalTag() {
    var hash = window.location.hash;
    var hashParts = hash.replace('#/', '').split('/');
    if (hashParts.length >= 2) {
        var componentName = hashParts[1]; // Get component name (e.g., 'grid', 'treegrid')
        var displaySampleName = hashParts[2] || 'default'; // Get sample folder (e.g., 'default', 'overview', 'column'); fall back to 'default' when missing        
        var aiControlRegex = /\b(?:ai-(?!assistview\b)[a-z-]+|[a-z-]*smart[a-z-]*|[a-z-]*summariz[a-z-]*)\b/i;
        var isAiControl = aiControlRegex.test(displaySampleName);
        if (isAiControl) {
            var existingLink = document.querySelector('link[rel="canonical"]');
            if (existingLink && existingLink.parentElement) {
                existingLink.parentElement.removeChild(existingLink);
            }
            return;
        }
        var canonicalUrl = '';
        if ((displaySampleName === 'default' || displaySampleName === 'overview' || (displaySampleName && displaySampleName.indexOf('-overview') !== -1) || (displaySampleName && displaySampleName.indexOf('default-') === 0)) && canonicalUrlsMap[componentName]) {
            // Use mapped canonical URL for default/overview samples
            canonicalUrl = canonicalUrlsMap[componentName];
        }
        else {
            // Use self-referenced canonical URL for other samples
            canonicalUrl = 'https://document.syncfusion.com/demos/' + componentMapping[componentName] + '/react/' + componentName + '/' + displaySampleName + '/';
        }
        var canonicalLink = document.querySelector('link[rel="canonical"]');
        if (!canonicalLink) {
            canonicalLink = document.createElement('link');
            canonicalLink.rel = 'canonical';
            document.head.appendChild(canonicalLink);
        }
        canonicalLink.href = canonicalUrl;
    }
}
// Set up hash change listener
window.addEventListener('hashchange', updateCanonicalTag);
// Handle initial load - wait for canonical data to load first
document.addEventListener('DOMContentLoaded', function () {
    if (window.location.hash) {
        // Wait for the canonical data to load before updating
        canonicalDataLoaded.then(function () {
            updateCanonicalTag();
        });
    }
});
