import * as React from 'react';
import { routes, category } from './all-routes';
import { Ajax, Browser, createElement, detach, select } from '@syncfusion/ej2-base';
import { Tab } from '@syncfusion/ej2-react-navigations';
import { Tooltip } from '@syncfusion/ej2-react-popups';
import { ListView } from '@syncfusion/ej2-react-lists';
import { TabComponent } from '@syncfusion/ej2-react-navigations';
import { ToastComponent } from '@syncfusion/ej2-react-notifications';
import { viewMobilePropPane, selectedTheme, sampleOverlay, removeOverlay, processDeviceDependables } from './index';
import * as samplesJSON from './all-routes';
import { MyWindow } from './leftpane';
import { setSelectList } from './leftpane';
import * as CodeMirror from 'codemirror';
import 'codemirror/mode/javascript/javascript.js';
import 'codemirror/mode/jsx/jsx.js';
import 'codemirror/mode/xml/xml.js';
import 'codemirror/mode/css/css.js';
import 'codemirror/lib/codemirror.css';
import 'codemirror/theme/mbo.css';
import { runAxeReport } from './accessibility/axe-integration';

declare let window: MyWindow;
let samLength: number;
// Regex for hidden code removal
let reg: RegExp = /.*custom code start([\S\s]*?)custom code end.*/g;
let aiControlRegex: RegExp = /ai-(?!assistview\b)[a-z-]+/;
let hash: string[];
let catRegex: RegExp = /(-| )/g;
let propRegex: RegExp = /-3/;
let controlName: string;
let sampleName: string;
let sourceTabItems: object[] = [];
let fnSourceTabItems: object[] = [];
let categoryName: string;
let apiGridHost: HTMLElement;
let propBorder: HTMLElement = createElement('div', { className: 'sb-property-border' });
export let sampleNameElement: Element = select('#component-name>.sb-sample-text');

let rightPane: Element = select('.sb-right-pane');
export let sourceTab: Tab;
export let sourceTab1: Tab;
export let srcTab: Tab;

let mobilePropPane: Element = select('.sb-mobile-prop-pane');

let isMobile: boolean;
let isFunctional: boolean = false;
let hasFunctional: boolean = false;
let isHookCode: boolean = true;
export let isRendered: boolean = false;
export let isFinalize: boolean = false;
export function initialize(): void {
    isRendered = false
}
export function setIsFinalize(): void {
    isFinalize = true;
}

/**
 * Prevent Tab Swipe Function
 */
function preventTabSwipe(e: any): void {
    if (e.isSwiped) {
        e.cancel = true;
    }
}

/**
 * Default Source Tab Selection
 */
export function selectDefaultTab(): void {
    if (sourceTab) {
        sourceTab.selectedItem = 0;
    }
    if (sourceTab1) {
        sourceTab1.selectedItem = 0;
    }
}
window.apiList = (samplesJSON as any).apiList

//Description Rendering
function renderDescription(): void {
    let controlContent: HTMLElement = select('#control-content') as HTMLElement;
    let descElement: HTMLElement = select('.description-section') as HTMLElement;
    if (!descElement) {
        return;
    }
    let description: HTMLElement = (controlContent
        ? select('#description', controlContent) as HTMLElement
        : null);
    if (!description) {
        description = select('#description', descElement) as HTMLElement;
    }
    if (description && description.parentElement !== descElement) {
        descElement.appendChild(description);
    }
}

function changeTab(args: any): void {
    // Tab order: 0=Demo, 1=Documentation, 2=Source
    if (args.selectedIndex === 2) {
        srcTab.selectedItem = 0;
        srcTab.items = isFunctional ? fnSourceTabItems : sourceTabItems;
        renderHooks('.sb-source-section', true);
        srcTab.refresh();
        renderHooks('#sb-source-tab > .e-tab-header');
        rendercopycode()
        dynamicTabCreation(srcTab);
    }
    if (args.selectedItem && args.selectedItem.innerText === 'DEMO') {
        let demoSection = document.getElementsByClassName('sb-demo-section')[0];
        if (demoSection) {
            let elementList = demoSection.getElementsByClassName('e-control e-lib');
            for (let i = 0; i < elementList.length; i++) {
                let instance = (elementList[i] as any).ej2_instances;
                if (instance && instance[0] && typeof instance[0].refresh === 'function' && !['Rich Text Editor', 'Chat UI', 'AI AssistView'].includes(controlName)) {
                    instance[0].refresh();
                }
                if (instance && instance[0] && instance[0].getModuleName() !== 'DashboardLayout')
                    break;
            }
        }
    }
}

export function showHooks(val: boolean): void {
    hasFunctional = val;
    isFunctional = val ? isHookCode : false;
    isRendered = true;
    (document.querySelector(isHookCode ? '#hook' : '#class') as HTMLInputElement).checked = true;
    select('#fn-btn').style.display = val ? "" : "none";
}

function renderHooks(selector: string, insert?: boolean): void {
    let target: HTMLElement = select(selector) as HTMLElement;
    let ele: HTMLElement = select('#fn-btn') as HTMLElement;
    if (insert) {
        target.insertBefore(ele, target.children[0]);
    } else {
        if (!isMobile) {
            target.appendChild(ele);
            ele.classList.remove("sb-mobile");
        } else {
            ele.classList.add("sb-mobile");
        }
    }
}

function onHooksChange(): void {
    let val: string = (document.querySelector('input[name="hooks"]:checked') as HTMLInputElement).value;
    isFunctional = val == "hooks" ? true : false;
    isHookCode = isFunctional;
    let sbTabOverlay: any = select('.sb-tab-overlay');
    sbTabOverlay.classList.remove('sb-hide');
    srcTab.items = isFunctional ? fnSourceTabItems : sourceTabItems;
    renderHooks('.sb-source-section', true);
    srcTab.dataBind()
    renderHooks('#sb-source-tab > .e-tab-header');
    updatePlunker();
}

function rendercopycode(): void {
    let ele: HTMLElement = createElement('div', { className: 'copy-tooltip', innerHTML: '<div class="e-icons copycode"></div>' });
    document.getElementById('sb-source-tab').appendChild(ele);
    let copiedTooltip: Tooltip = new Tooltip(
        { content: 'Copied to clipboard', position: 'BottomCenter', opensOn: 'Click', closeDelay: 500 }, '.copy-tooltip');
    copiedTooltip.appendTo(ele);
    select('.copycode').addEventListener('click', copyCode);
}

function dynamicTab(e: any): void {
    let blockEle: HTMLElement = select('#sb-source-tab > .e-content > #e-content' + this.tabId + '_' + e.selectedIndex) as HTMLElement;
    let codeEle: any = blockEle.children[0];
    let sourceFile: any = srcTab.items[e.selectedIndex];
    codeEle.innerHTML = sourceFile.data;
    codeEle.innerHTML = codeEle.innerHTML.replace(reg, '');
    highlightCode(codeEle, sourceFile.properties.content.split('.')[1]);
    setTimeout(() => {
        let sbTabOverlay: any = select('.sb-tab-overlay');
        sbTabOverlay.classList.add('sb-hide');
    }, 300);
}

function dynamicTabCreation(obj: any): void {
    let blockEle: Element = obj.element.querySelector('#e-content' + obj.tabId + '_' + obj.selectedItem).children[0];
    let sourceFile: any = obj.items[obj.selectedItem];
    blockEle.innerHTML = sourceFile.data;
    blockEle.innerHTML = blockEle.innerHTML.replace(reg, '');
    highlightCode(blockEle, sourceFile.properties.content.split('.')[1]);
}

function highlightCode(codeEle: Element, fileType: string): void {
    const types: Object = {
        'tsx': 'text/typescript-jsx',
        'jsx': 'text/jsx',
        'css': 'text/css',
        'js': 'javascript',
        'json': 'application/json'
    }
    const parentEle: ParentNode = codeEle.parentNode;
    if (!parentEle.querySelector('.sb-src-code')) {
        const textELe: HTMLTextAreaElement = document.createElement('textarea');
        textELe.classList.add("sb-src-code");
        textELe.innerHTML = codeEle.innerHTML;
        parentEle.replaceChild(textELe, codeEle);
        CodeMirror.fromTextArea(document.querySelector(`#${(parentEle as HTMLElement).id} .sb-src-code`), {
            mode: `${types[fileType]}`,
            readOnly: true,
            theme: `${selectedTheme.includes('-dark') || selectedTheme.includes('highcontrast') ? 'mbo' : 'default'}`
        });
    }
}

function renderActionDescription(): void {
    let controlContent: HTMLElement = select('#control-content') as HTMLElement;
    let aDescription: HTMLElement = controlContent
        ? select('#action-description', controlContent) as HTMLElement
        : null;
    let aDescElem: HTMLElement = select('.sb-action-description') as HTMLElement;
    if (!aDescElem) {
        return;
    }
    if (aDescription) {
        if (aDescription.parentElement !== aDescElem) {
            aDescElem.innerHTML = '';
            aDescElem.appendChild(aDescription);
        }
        aDescElem.style.display = '';
    }
}

function getStringWithOutDescription(code: string, descRegex: RegExp) {
    var lines = code.split('\n');
    var desStartLine = null;
    var desEndLine = null;
    var desInsideDivCnt = 0;
    for (var i = 0; i < lines.length; i++) {
        var curLine = lines[i];
        if (desStartLine) {
            if (/<div/g.test(curLine)) {
                desInsideDivCnt = desInsideDivCnt + 1;
            }
            if (desInsideDivCnt && /<\/div>/g.test(curLine)) {
                desInsideDivCnt = desInsideDivCnt - 1;
            } else if (!desEndLine && /<\/div>/g.test(curLine)) {
                desEndLine = i + 1;
            }
        }
        if (descRegex.test(curLine)) {
            desStartLine = i;

        }
    }
    if (desEndLine && desStartLine) {
        lines.splice(desStartLine, desEndLine - desStartLine);
    }
    return lines.join('\n');
}
function trimUseEffect(code: string, regEx: RegExp) {
    let lines = code.split('\n');
    let startLine = null;
    let endLine = null;
    for (var i = 0; i < lines.length; i++) {
        var curLine = lines[i];
        if (regEx.test(curLine)) {
            startLine = i;
        }
        if (startLine) {
            if (!endLine && /}, \[/g.test(curLine)) {
                endLine = i + 1;
                break;
            }
        }
    }
    if (endLine && startLine) {
        lines.splice(startLine, endLine - startLine);
    }
    return lines.join('\n');
}
/**
 * It trims the imported modules from the user view but they are remains on the source.
 * @param source - Specifies the source code that need to be trimmed.
 * @param curModules - Specifies the module name to be remove.
 * @returns - The remaining line after triming the module.
 */
function trimImportModules(source: string, curModule: string): string {
    let allLines = source.split('\n');
    let reqLine = null;
    for (let i = 0; i < allLines.length; i++) {
        let line = allLines[i];
        if (line.includes(curModule)) {
            reqLine = i;
            break;
        }
    }
    if (reqLine) {
        allLines.splice(reqLine, 1);
    }
    return allLines.join('\n');
}

function getRoutePathWithoutQuery(path: string): string {
    return path.split('?')[0];
}

function sourceFileList(node: any): void {
    for (let samples of node.curViewDS) {
        if (samples.path == getRoutePathWithoutQuery(location.hash.split('/').slice(2).join('/'))) {
            return samples.sourceFiles;
        }
    }
}

function generatepath(path: any): void {
    let splitPath: string = path.split('/')[1];
    if ((aiControlRegex).test(path)) {
        path = path.split('/')[0] + '/' + 'ai-' + splitPath;
    }
    let tsx: any = [{ path: `src/${path}.tsx`, displayName: `${splitPath}.tsx` }, { path: `src/${path}.jsx`, displayName: `${splitPath}.jsx` }]
    return tsx;
}

function updatePlunker(): void {
    let path: string = getRoutePathWithoutQuery(hash.slice(2).join('/'));
    if (!(aiControlRegex).test(path)) {
        let fileName: string = isFunctional ? 'src/' + path + '-functional-stack.json' : 'src/' + path + '-stack.json';
        let plunk: Ajax = new Ajax(fileName, 'GET', false);
        let promise: Promise<Ajax> = plunk.send();
        promise.then((result: Object) => {
            if (select('#open-plnkr') as any) {
                (select('#open-plnkr') as any).disabled = false;
            }
            plunker(result as string);
        });
    }
}

function renderSourceTabContent(): void {
    let path: string = getRoutePathWithoutQuery(hash.slice(2).join('/'));
    const desktopSettings = select('.sb-desktop-setting') as HTMLElement;
    if (!Browser.isDevice && desktopSettings) {
        desktopSettings.style.display = aiControlRegex.test(path) ? 'none' : '';
    }
    // Hide the WCAG 2.2 button (+ its following splitter) on AI samples
    // in lockstep with the existing `.sb-desktop-setting` hide rule.
    // This matches the `display: none` approach already used for the
    // "Edit in StackBlitz" group and guarantees the WCAG button is
    // hidden from first paint, not only after the next resize.
    const wcagBtn: HTMLElement | null = document.querySelector('#wcag-btn');
    const isAiRoute: boolean = aiControlRegex.test(path);
    if (wcagBtn) {
        wcagBtn.style.display = isAiRoute ? 'none' : '';
    }
    const splitter: HTMLElement | null = wcagBtn && wcagBtn.nextElementSibling as HTMLElement;
    if (splitter) {
        splitter.style.display = isAiRoute ? 'none' : '';
    }
    let fnSourcePromise: Array<Promise<Ajax>> = [];
    let sourcePromise: Array<Promise<Ajax>> = [];
    let fnObj: any = [];
    let sObj: any = [];
    let sampleListFile: ListView = (select('#controlList') as any).ej2_instances[0];
    let sourceFiles: any = sourceFileList(sampleListFile) as any || generatepath(path);
    for (let sourceFile of sourceFiles) {
        sourcePromise.push((new Ajax(sourceFile.path, 'GET', false)).send());
        sObj.push({
            header: { text: sourceFile.displayName },
            data: '',
            content: sourceFile.displayName
        });
    }

    Promise.all(sourcePromise).then((results: Object[]): void => {
        results.forEach((value, index) => {
            let sampleContent: any = value.toString();
            sampleContent = getStringWithOutDescription(sampleContent, /(\'|\")action-description/g)
            sampleContent = getStringWithOutDescription(sampleContent, /(\'|\")description/g);
            sampleContent = sampleContent.replace(/&/g, '&amp;')
                .replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
            sObj[index].data = sampleContent;
        })
        sourceTabItems = sObj;
    })
    if (hasFunctional) {
        for (let sourceFile of sourceFiles) {
            var sPath = sourceFile.path;
            let pathName = sPath.replace(".tsx", "-functional.tsx").replace(".jsx", "-functional.jsx");
            fnSourcePromise.push((new Ajax(pathName, 'GET', false)).send());
            fnObj.push({
                header: { text: sourceFile.displayName },
                data: '',
                content: sourceFile.displayName
            });
        }
        Promise.all(fnSourcePromise).then((results: Object[]): void => {
            results.forEach((value, index) => {
                let sampleContent: any = value.toString();
                sampleContent = getStringWithOutDescription(sampleContent, /(\'|\")action-description/g)
                sampleContent = getStringWithOutDescription(sampleContent, /(\'|\")description/g);
                sampleContent = trimUseEffect(sampleContent, /React.useEffect/g);
                sampleContent = trimUseEffect(sampleContent, /useEffect/g);
                sampleContent = trimImportModules(sampleContent, 'updateSampleSection');
                sampleContent = sampleContent.replace(/&/g, '&amp;')
                    .replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
                fnObj[index].data = sampleContent;
            })
            fnSourceTabItems = fnObj;
        })
    }
    updatePlunker();

    let openNew: HTMLFormElement = (select('#openNew') as HTMLFormElement);
    if (openNew) {
        let baseHref: string = location.href.split('#')[0];
        const suffix: string = 'index.html';
        if (baseHref && baseHref.endsWith(suffix)) { // Check if it ends with 'index.html' and remove it
            baseHref = baseHref.substring(0, baseHref.length - suffix.length);
        }
        openNew.href = baseHref + path + '/';
    }
    if (Browser.isDevice) {
        if (window.sampleOrder.indexOf(getRoutePathWithoutQuery(location.hash.split('/').slice(2).join('/'))) == -1) {
            let toastObj: ToastComponent = new ToastComponent({
                position: {
                    X: 'Right'
                }
            });
            let hideLocation: string = location.hash.split('/')[2];
            toastObj.appendTo('#sb-home');
            setTimeout(
                () => {
                    toastObj.show({
                        content: `${hideLocation} component not supported in mobile device`
                    });
                }, 200);
            location.hash = "#/material/grid/overview"
        }
    }
}

function renderSampleHeader(): void {
    /**
     * Sammple Header Name
     */
    let controlElem: Element = select('[control-name="' + hash[2].toLowerCase() + '"]');
    controlName = controlElem ? controlElem.getAttribute('name') : toInitiaUpper(hash[2]);
    if(sampleNameElement){
        sampleNameElement.innerHTML = controlName;
        sampleNameElement.setAttribute('title', controlName);
    }

    /**
     * Bread Crumb
     */

    let curObj: any = category[hash[2]][getRoutePathWithoutQuery(hash[3])];
    categoryName = toInitiaUpper(curObj.category);
    sampleName = curObj.name;

    let title: HTMLElement = document.querySelector('title');
    title.innerHTML = controlName + ' · ' + sampleName + ' · Syncfusion React UI Components';
}
function toInitiaUpper(str: string) {
    return str[0].toUpperCase() + str.slice(1).toLowerCase();
}

function plunker(results: string): void {
    let plnkr: { [key: string]: Object } = JSON.parse(results);
    let prevForm: Element = select('#stack-form');
    if (prevForm) {
        detach(prevForm);
    }
    let form: HTMLFormElement = createElement('form') as HTMLFormElement;
    let res: string = 'https://stackblitz.com/run';
    form.setAttribute('action', res);
    form.setAttribute('method', 'post');
    form.setAttribute('target', '_blank');
    form.id = 'stack-form';
    form.style.display = 'none';
    document.body.appendChild(form);
    let plunks: string[] = Object.keys(plnkr);
    for (let x: number = 0; x < plunks.length; x++) {
        createStackInput((plunks[x] === 'dependencies' ? 'project[dependencies]' : 'project[files][' + plunks[x] + ']'),
            plnkr[plunks[x]] as string, form);
    }
    createStackInput('project[template]', 'create-react-app', form);
    createStackInput('project[description]', 'Essential JS 2 Sample', form);
    createStackInput('project[settings]', '{"compile":{"clearConsole":true}}', form);
}

function createStackInput(name: string, value: string, form: HTMLFormElement): void {
    let input: HTMLElement = createElement('input');
    input.setAttribute('type', 'hidden');
    input.setAttribute('value', value.replace(/{{theme}}/g, selectedTheme).replace(/{{ripple}}/,
        (selectedTheme === 'material') ? 'import { enableRipple } from \'@syncfusion/ej2-base\';\nenableRipple(true);\n' : ''));
    input.setAttribute('name', name);
    form.appendChild(input);
}

function onNextButtonClick(): void {
    selectDefaultTab();
    hash = location.hash.split('/');
    let currentIndex: number = window.sampleOrder.indexOf(getRoutePathWithoutQuery(hash.slice(2).join('/')));
    let nextList: string = window.sampleOrder[currentIndex + 1];
    if (currentIndex !== -1) {
        sampleOverlay();
        location.hash = '#/' + hash[1] + '/' + nextList;
        isRendered = false;
    }
    setSelectList();
}
function onPrevButtonClick(): void {
    selectDefaultTab();
    hash = location.hash.split('/');
    let currentIndex: number = window.sampleOrder.indexOf(getRoutePathWithoutQuery(hash.slice(2).join('/')));
    let prevList: string = window.sampleOrder[currentIndex - 1];
    if (currentIndex !== -1) {
        sampleOverlay();
        location.hash = '#/' + hash[1] + '/' + prevList;
        isRendered = false;
    }
    setSelectList();
}
/**
 * Sample Navigation
 */
function toggleButtonState(id: string, state: boolean): void {
    let mobileEle: HTMLButtonElement = document.getElementById('mobile-' + id) as HTMLButtonElement;
    mobileEle.disabled = state;
    if (state) {
        mobileEle.classList.add('e-disabled');
    } else {
        mobileEle.classList.remove('e-disabled');
    }
}

export function setNavButtonState(): void {
    let curIndex: number = window.sampleOrder.indexOf(getRoutePathWithoutQuery(location.hash.split('/').slice(2).join('/')));
    samLength = window.sampleOrder.length - 1;
    if (curIndex === samLength) {
        toggleButtonState('next-sample', true);
    } else {
        toggleButtonState('next-sample', false);
    }
    if (curIndex === 0) {
        toggleButtonState('prev-sample', true);
    } else {
        toggleButtonState('prev-sample', false);
    }
}

/**
 * copy clipboard function
 */
function copyCode(): void {
    let copyElem: HTMLElement = select('#sb-source-tab .e-item.e-active .sb-src-code') as HTMLElement;
    let textArea: HTMLTextAreaElement = createElement('textArea') as HTMLTextAreaElement;
    textArea.textContent = copyElem.textContent.trim();
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand('copy');
    detach(textArea);
    (select('.copy-tooltip') as any).ej2_instances[0].close();
}

export function intialLoadScrollTop(): void {
    isMobile = window.matchMedia('(max-width:550px)').matches;
    isMobile ? rightPane.scrollTop = 74 : rightPane.scrollTop = 0;
}

export function renderDescriptions(): void {
    renderDescription();
    renderActionDescription();
}

export function scheduleDescriptionSweep(): void {
    const run = (): void => {
        renderDescription();
        renderActionDescription();
    };
    Promise.resolve().then(run);
    requestAnimationFrame(run);
}
export function onComponentLoad(): void {
    hash = location.hash.split('/');
    renderSourceTabContent();
    renderSampleHeader();
    selectDefaultTab();
    if (select('.sb-desktop-setting'))
        processDeviceDependables();
    let propPanel: Element = select('#control-content .property-section');
    if (propPanel) {
        if (propRegex.test(propPanel.className)) {
            propBorder.classList.add('sb-prop-md-3');
            propBorder.classList.remove('sb-prop-md-4');
        } else {
            propBorder.classList.add('sb-prop-md-4');
            propBorder.classList.remove('sb-prop-md-3');
        }
        propBorder.classList.remove('sb-hide');
    } else {
        propBorder.classList.add('sb-hide');
    }
    let mobileSetting: Element = select('.sb-mobile-setting');
    isMobile = window.matchMedia('(max-width:550px)').matches;
    if (isMobile && mobileSetting) {
        if (propPanel) {
            mobileSetting.classList.remove('sb-hide');
        } else {
            select('.sb-mobile-setting').classList.add('sb-hide');
        }
    }
}
export function checkApiTableDataSource(): void {
    // The API tab/pane has been removed and the documentation location is
    // now the Documentation tab. The API table is kept available for any
    // internal callers but is no longer wired into the tab UI.
    if (!(select('#content-tab') as any).ej2_instances) {
        return;
    }
    let hash: string[] = location.hash.split('/');
    let data: Object[] = window.apiList[hash[2] + '/' + getRoutePathWithoutQuery(hash[3]).replace('.html', '')] || [];
    if (!data.length) {
        const host = document.getElementById('api-grid');
        if (host) host.innerHTML = '';
        return;
    }
    renderApiTable(data);
}

export function tagShowmore(target: HTMLElement): void {
  if (!target) return;
  target.classList.remove('e-custDesription');
  target.querySelector('#showtag').classList.add('e-display');
  const hideTag = target.querySelector<HTMLElement>('#hidetag');
  if (!hideTag) {
      const tag = document.createElement('a');
      tag.id = 'hidetag';
      tag.innerHTML = ' hide less..';
      target.appendChild(tag);
      tag.addEventListener('click', (e) => {
      e.preventDefault();
      taghideless(target);
    });
  }
  else {
    hideTag.classList.remove('e-display');
  }
}

export function taghideless(target: HTMLElement) {
  if (!target) return;
  const showTag = target.querySelector<HTMLElement>('#showtag');
  const hideTag = target.querySelector<HTMLElement>('#hidetag');
  if (showTag) showTag.classList.remove('e-display');
  if (hideTag) hideTag.classList.add('e-display');
  target.classList.add('e-custDesription');
}

export function postProcessApiTable(): void {
    const gridHost = document.getElementById('api-grid');
    if (!gridHost) { return; }
    const blocks = Array.from(gridHost.querySelectorAll<HTMLElement>('.sb-sample-description'))
    for (const block of blocks) {
        let inner = block.querySelector<HTMLElement>('.sb-api-content');
        if (!inner) {
            const wrap = document.createElement('div');
            wrap.className = 'sb-api-content'
            wrap.innerHTML = block.innerHTML;
            block.innerHTML = '';
            block.appendChild(wrap);
            inner = wrap;
        }
        block.classList.add('e-custDesription');
        if (block.querySelector('#showtag') || block.querySelector('#hidetag')) { continue; }
        const showTag = document.createElement('a');
        showTag.id = 'showtag';
        showTag.innerHTML = ' show more...';
        const hideTag = document.createElement('a');
        hideTag.id = 'hidetag';
        hideTag.innerHTML = ' hide less..';
        hideTag.classList.add('e-display');
        showTag.addEventListener('click', (e) => {
            e.preventDefault();
            tagShowmore(block);
        });
        hideTag.addEventListener('click', (e) => {
            e.preventDefault();
            taghideless(block);
        });
        block.appendChild(showTag);
        block.appendChild(hideTag);
        requestAnimationFrame(() => {
            const isOverflowing = inner.scrollHeight > inner.clientHeight + 2;
            if (!isOverflowing) {
                showTag.remove();
                hideTag.remove();
                block.classList.remove('e-custDesription');
            }
        });
    }
}
export function renderApiTable(data: any[]): void {
    if (!apiGridHost) { apiGridHost = document.getElementById('api-grid'); }
    if (!apiGridHost) { return; }
    apiGridHost.innerHTML = '';
    const grid = createElement('div');
    grid.className = 'e-grid e-gridhover e-responsive e-default';
    const header = createElement('div');
    header.className = 'e-gridheader';
    const headerContent = createElement('div');
    headerContent.className = 'e-headercontent';
    const hTable = createElement('table', { className: 'e-table', attrs: { role: 'grid' } });
    const hColGroup = createElement('colgroup');
    hColGroup.appendChild(createElement('col', { attrs: { style: 'width: 180px' } }));
    hColGroup.appendChild(createElement('col', { attrs: { style: 'width: 180px' } }));
    hColGroup.appendChild(createElement('col', { attrs: { style: 'width: 200px' } }));
    const thead = createElement('thead', { className: 'e-columnheader' });
    const htr = createElement('tr', { className: 'e-columnheader' });
    const th1 = createElement('th', { className: 'e-headercell', attrs: { style: 'text-align: center;' } }); th1.textContent = 'Name';
    const th2 = createElement('th', { className: 'e-headercell' }); th2.textContent = 'Type';
    const th3 = createElement('th', { className: 'e-headercell' }); th3.textContent = 'Description';
    htr.appendChild(th1); htr.appendChild(th2); htr.appendChild(th3);
    thead.appendChild(htr);
    hTable.appendChild(hColGroup);
    hTable.appendChild(thead);
    headerContent.appendChild(hTable);
    header.appendChild(headerContent);
    const content = createElement('div', { className: 'e-gridcontent' });
    const contentInner = createElement('div', { className: 'e-content', attrs: { style: 'overflow-y: auto; height: auto;' } });
    const cTable = createElement('table', { className: 'e-table', attrs: { role: 'grid' } });
    const cColGroup = hColGroup.cloneNode(true);
    const tbody = createElement('tbody');
    const rows: any[] = data || [];
    for (let i = 0; i < rows.length; i++) {
        const r = rows[i];
        const tr = createElement('tr', { className: 'e-row' });
        const td1 = createElement('td', { className: 'e-rowcell e-centeralign', attrs: { 'data-col': 'name' } });
        const a = createElement('a', { attrs: { href: r.link || '#', target: '_blank', rel: 'noopener noreferrer' } });
        a.textContent = r.name || '';
        td1.appendChild(a);
        const td2 = createElement('td', { className: 'e-rowcell', attrs: { 'data-col': 'type' } });
        td2.textContent = r.type || '';
        const td3 = createElement('td', { className: 'e-rowcell', attrs: { 'data-col': 'description' } });
        const descWrap = createElement('div', { className: 'sb-sample-description' });
        const descInner = createElement('div', { className: 'sb-api-content' });
        descInner.innerHTML = (r.description || '').toString();
        descWrap.appendChild(descInner);
        td3.appendChild(descWrap);
        tr.appendChild(td1); tr.appendChild(td2); tr.appendChild(td3);
        tbody.appendChild(tr);
    }
    cTable.appendChild(cColGroup);
    cTable.appendChild(tbody);
    contentInner.appendChild(cTable);
    content.appendChild(contentInner);
    grid.appendChild(header);
    grid.appendChild(content);
    apiGridHost.appendChild(grid);
    tbody.addEventListener('mouseover', (e: any) => {
        const tr = (e.target as HTMLElement).closest('tr');
        if (tr) { tr.classList.add('e-hover'); }
    });
    tbody.addEventListener('mouseout', (e: any) => {
        const tr = (e.target as HTMLElement).closest('tr');
        if (tr) { tr.classList.remove('e-hover'); }
    });
    postProcessApiTable(); 
}
export class Content extends React.Component<{}, {}> {

    public tabContentToolbar: Element;
    // The .sf-axe-section banner has been removed. Accessibility is now
    // driven exclusively by the WCAG 2.2 toolbar action button bound to
    // the existing runAxeReport() workflow. The visibility toggle is
    // preserved as a no-op so existing call sites keep working.
    private toggleAxeMessageVisibility = (): void => {
        const wrapper: HTMLElement | null = document.querySelector('.sf-axe-section');
        if (!wrapper) { return; }
        // Defensive: silently hide if the wrapper ever reappears.
        wrapper.classList.add('sb-hide');
    };
    public componentDidMount(): void {

        /**
         * Default Sample Redirection
         */
        let sampleOrder: string[] = window.sampleOrder;
        let hash: string[] = location.hash.split('/').slice(1);
        let currentSample: string = getRoutePathWithoutQuery(hash.slice(1).join('/'));
        if (sampleOrder.indexOf(currentSample) === -1) {
            let path: string;
            for (let sample of sampleOrder) {
                if (sample.indexOf(hash[1] + '/') !== -1) {
                    path = '/' + hash[0] + '/' + sample;
                    break;
                }
            }
            location.hash = path ? path : '#/tailwind3/grid/overview';
        }
        let radios: NodeListOf<Element> = document.querySelectorAll('input[name="hooks"]');
        radios.forEach(radio => radio.addEventListener('change', onHooksChange));
        select('#mobile-next-sample').addEventListener('click', onNextButtonClick);
        select('#mobile-prev-sample').addEventListener('click', onPrevButtonClick);
        /**
         * Property Panel Border
         */
        select('.sb-sample-content-area').firstChild.appendChild(propBorder);
        this.toggleAxeMessageVisibility();
        window.addEventListener('hashchange', this.toggleAxeMessageVisibility);
        window.addEventListener('resize', this.toggleAxeMessageVisibility);

        scheduleDescriptionSweep();

    }
    public componentWillUnmount(): void {
        window.removeEventListener('hashchange', this.toggleAxeMessageVisibility);
        window.removeEventListener('resize', this.toggleAxeMessageVisibility);
    }
    public tabRendered(): void {
        let hsplitter: string = '<div class="sb-toolbar-splitter sb-custom-item"></div>';
        // Visual parity with "Edit in StackBlitz" — same `.sb-plnr-section`
        // styles (borderless text link, identical typography and color).
        let wcagTemplate: string = '<span class="sb-plnkr-text">WCAG 2.2</span>';
        let openNewTemplate: string = '<div class="sb-custom-item sb-open-new-wrapper"><a id="openNew" target="_blank" role="tab" aria-label="Open new window">' +
            '<div class="sb-icons sb-icon-Popout"></div></a></div>';
        let plnrTemplate: string = '<span class="sb-icons sb-icons-plnkr"></span><span class="sb-plnkr-text">Edit in StackBlitz</span>';
        // Required toolbar order: WCAG 2.2 | Edit in StackBlitz | Open in New Window
        // Desktop sample-navigation (prev/next) is intentionally removed.
        // WCAG 2.2 reuses the exact same `.sb-custom-item.sb-plnr-section`
        // wrapper as Edit in StackBlitz so the visual treatment stays in
        // parity (borderless icon+text link, same typography and color).
        let contentToolbarTemplate: string = '<button id="wcag-btn" role="tab" aria-label="WCAG 2.2 accessibility check" tabindex="0" class="sb-custom-item sb-plnr-section">' +
            wcagTemplate + '</button>' + hsplitter + '<div class="sb-desktop-setting"><button id="open-plnkr" role="tab" aria-label="Open Edit in StackBlitz" tabindex="0" class="sb-custom-item sb-plnr-section">' +
            plnrTemplate + '</button>' + hsplitter + openNewTemplate + '</div>' +
            '<div class="sb-icons sb-mobile-setting sb-hide"></div>';

        this.tabContentToolbar = createElement('div', { className: 'sb-content-toolbar', innerHTML: contentToolbarTemplate });
        select('#sb-content-header').appendChild(this.tabContentToolbar);

        /**
         * WCAG 2.2 Tooltip (EJ2 Tooltip) — exists only when #wcag-btn is rendered.
         */
        let wcagBtn: HTMLElement = select('#wcag-btn');
        if (wcagBtn) {
            let wcagTip: Tooltip = new Tooltip({
                content: 'Supports WCAG and Section 508 standards. View the accessibility report for this demo\'s compliance details.',
                position: 'BottomCenter'
            });
            wcagTip.appendTo('#wcag-btn');
        }

        /**
         * code for copyToolTip
         */


        let openNew: Tooltip = new Tooltip({
            content: 'Open in New Window'
        });

        openNew.appendTo('.sb-open-new-wrapper');

        select('#right-pane').addEventListener('scroll', function (event) {
            openNew.close();
        });
        /**
      * plnkr trigger
      */
        select('#open-plnkr').addEventListener('click', () => {
            let plnkrForm: HTMLFormElement = select('#stack-form') as HTMLFormElement;
            if (plnkrForm) {
                plnkrForm.submit();
            }
        });

        /**
         * WCAG 2.2 click handler — bound with a guard so listeners only
         * attach when the new toolbar button actually exists. The click
         * delegates to the existing runAxeReport workflow and reuses the
         * existing accessibility report (opened in a new tab).
         */
        if (wcagBtn) {
            wcagBtn.addEventListener('click', (e: Event) => {
                runAxeReport();
            });
        }

        select('.sb-mobile-setting').addEventListener('click', viewMobilePropPane);
        processDeviceDependables();
        // Desktop navigation buttons are removed; only retain mobile state sync.
        setNavButtonState();
        onComponentLoad();
        intialLoadScrollTop();
        scheduleDescriptionSweep();
        removeOverlay();
        checkApiTableDataSource();
    }
    public componentDidUpdate(): void {
        /**
         * Sample Control Name change
         */
        sampleNameElement.innerHTML = select('[control-name="' + location.hash.split('/')[2].toLowerCase() + '"]').getAttribute('name');
        renderDescription();
        renderActionDescription();
    }

    render(): any {
        // Tab order intentionally changed from "Demo | Source | API" to
        // "Demo | Documentation | Source". The Documentation tab is the
        // single documentation location and hosts the existing
        // .description-section (old #description move target) plus
        // .sb-action-description. The formal Accessibility Assurance
        // banner (former .sf-axe-section) and the "Check now!" CTA were
        // removed in favour of the WCAG 2.2 toolbar action button bound
        // to the existing runAxeReport() workflow. The API tab pane is
        // removed and the legacy API grid is no longer rendered.
        return (
            <TabComponent id='content-tab' className='sb-content-tab' selecting={preventTabSwipe} selected={changeTab} ref={t => sourceTab = t} created={this.tabRendered}>
                <div id="sb-content" className='sb-content-section'>
                    <div id='sb-content-header' className="e-tab-header sb-content-tab-header">
                        <div>
                            <span className="sb-icons sb-icon-Demo"></span> <span className="sb-tab-title"> DEMO </span></div>
                        <div>
                            <span className="sb-icons sb-icon-Documentation"></span><span className="sb-tab-title sb-tab-title-desk"> DOCUMENTATION </span><span className="sb-tab-title sb-tab-title-mob"> DOCS </span></div>
                        <div>
                            <span className="sb-icons sb-icon-Code"></span><span className="sb-tab-title"> SOURCE </span></div>
                    </div>
                    <div className="e-content sb-sample-content-area">
                        <div>
                            <div className='sb-demo-section'>
                                <div className="control-fluid">
                                    <div className="container-fluid">
                                        <div id="control-content">{routes}</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div>
                            <div className="sb-docs-section description-section sb-docs-tab" id="sb-docs-tab"></div>
                        </div>
                        <div>
                            <div className='sb-source-section'>
                                <div className="sb-tab-overlay sb-hide">
                                    <div className="sb-loading">
                                        <svg className="circular" height="40" width="40">
                                            <circle className="path" cx="25" cy="25" r="20" fill="none" strokeWidth="6" strokeMiterlimit="10" />
                                        </svg>
                                    </div>
                                </div>
                                <div id="fn-btn" className="e-btn-group">
                                    <input type="radio" id="hook" name="hooks" value="hooks" />
                                    <label className="e-btn e-outline e-primary" htmlFor="hook">Hooks</label>
                                    <input type="radio" id="class" name="hooks" value="classes" />
                                    <label className="e-btn e-outline e-primary" htmlFor="class">Classes</label>
                                </div>
                                <TabComponent id='sb-source-tab' className="sb-source-code-section" selected={dynamicTab} ref={t => srcTab = t} selecting={preventTabSwipe}>
                                </TabComponent>
                            </div>
                        </div>

                    </div>
                </div>
            </TabComponent>
        )
    }
}