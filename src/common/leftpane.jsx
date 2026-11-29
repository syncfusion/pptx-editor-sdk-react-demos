import * as React from 'react';
import { Animation, Browser, extend, select } from '@syncfusion/ej2-base';
import { ListViewComponent } from '@syncfusion/ej2-react-lists';
import { TreeViewComponent } from '@syncfusion/ej2-react-navigations';
import { DataManager, Query, DataUtil } from '@syncfusion/ej2-data';
import { samplesList } from './sample-list';
import { toggleLeftPane, isLeftPaneOpen, sampleOverlay } from './index';
import { selectDefaultTab, initialize, isFinalize } from './component-content';
let isMobile;
let isTablet;
let isPc;
let sampleOrder = [];
let controlSampleData = {};
const documentLibraryControls = ['pdf', 'excel', 'word', 'powerpoint'];
function viewSwitch(from, to, reverse) {
    let anim = new Animation({ duration: 500, timingFunction: 'ease' });
    let controlSamples = select('#controlSamples');
    controlSamples.classList.add('control-samples-animate');
    from.style.overflowY = 'hidden';
    to.style.overflowY = 'hidden';
    to.classList.remove('sb-hide');
    anim.animate(from, {
        name: reverse ? 'SlideRightOut' : 'SlideLeftOut', end: () => {
            controlSamples.classList.remove('control-samples-animate');
            from.style.overflowY = '';
            to.style.overflowY = '';
            from.classList.add('sb-hide');
            updateAllControlsButton();
        }
    });
    anim.animate(to, { name: reverse ? 'SlideLeftIn' : 'SlideRightIn' });
}
function showHideControlTree() {
    if (!isFinalize)
        return;
    let controlTree = select('#controlTree');
    let controlList = select('#controlSamples');
    let reverse = controlTree.classList.contains('sb-hide');
    reverse ? viewSwitch(controlList, controlTree, reverse) : viewSwitch(controlTree, controlList, reverse);
}
function getActiveControlName() {
    return location.hash.split('/')[2] || 'pdfviewer';
}
/**
 * Shows the "All Controls" back button only for document library samples
 * when the sample list (not the control tree) is visible.
 */
export function updateAllControlsButton() {
    const button = select('#sb-left-back');
    const controlTree = select('#controlTree');
    const controlSamples = select('#controlSamples');
    if (!button || !controlTree || !controlSamples) {
        return;
    }
    const isDocumentLibrarySample = documentLibraryControls.indexOf(getActiveControlName()) !== -1;
    const isSampleListVisible = controlTree.classList.contains('sb-hide');
    const isVisible = isDocumentLibrarySample && isSampleListVisible;
    button.classList.toggle('sb-document-library-back-visible', isVisible);
    button.setAttribute('aria-hidden', isVisible ? 'false' : 'true');
    button.tabIndex = isVisible ? 0 : -1;
    controlSamples.classList.toggle('sb-document-library-samples', isVisible);
}
function selectDocumentLibraryControl() {
    const controlName = location.hash.split('/')[2];
    if (documentLibraryControls.indexOf(controlName) === -1) {
        return;
    }
    const control = select('[control-name="' + controlName + '"]');
    const treeElement = select('#controlTree');
    if (control && treeElement && treeElement.ej2_instances) {
        const treeView = treeElement.ej2_instances[0];
        treeView.selectedNodes = [control.getAttribute('data-uid')];
        treeView.dataBind();
    }
}
export function showAllControls() {
    selectDocumentLibraryControl();
    const controlTree = select('#controlTree');
    if (controlTree && controlTree.classList.contains('sb-hide')) {
        showHideControlTree();
    }
}
export function setSelectList() {
    const listItems = document.querySelectorAll('#controlList .e-list-item.e-level-1');
    for (const listItem of listItems) {
        listItem.tabIndex = 0;
    }
    let hash = location.hash.split('/');
    let list = select('#controlList').ej2_instances[0];
    let control = select('[control-name="' + hash[2] + '"]') || select('[control-name="grid"]');
    if (control) {
        let data = list.dataSource;
        let samples = controlSampleData[control.getAttribute('control-name')];
        if (JSON.stringify(data) !== JSON.stringify(samples)) {
            list.dataSource = samples;
        }
        let routePath = hash.slice(2).join('/').split('?')[0];
        let selectSample = select('[data-path="' + '/' + routePath + '"]', select('#controlList'));
        if (selectSample) {
            if (!select('#controlTree').classList.contains('sb-hide')) {
                showHideControlTree();
            }
            list.selectItem(selectSample);
            selectSample.scrollIntoView({ block: "nearest" });
        }
        let treeControl = select('#controlTree').ej2_instances[0];
        treeControl.selectedNodes = [control.getAttribute('data-uid')];
    }
    else {
        if (select('#controlList').classList.contains('sb-hide')) {
            showHideControlTree();
        }
        list.selectItem(select('[data-path="/grid/overview"]'));
    }
    selectDocumentLibraryControl();
    updateAllControlsButton();
}
export class LeftPane extends React.Component {
    /**
     * Data Source for TreeView and ListView
     */
    controlSampleData = {};
    samplesTreeList = this.getTreeviewList(this.getDataSource());
    /**
     * TreeView Configuration
     */
    treeFields = { dataSource: this.samplesTreeList, id: 'id', parentID: 'pid', text: 'name', hasChildren: 'hasChild', htmlAttributes: 'url', sortOrder: 'order' };
    /**
     * ListView Configuration
     */
    fields = { id: 'id', text: 'name', groupBy: 'order', htmlAttributes: 'data' };
    nodeTemplate = '<div><span class="tree-text">${name}</span>' +
        '${if(type === "update")}<span class="e-badge sb-badge e-samplestatus ${type} tree tree-badge">Updated</span>' +
        '${else}${if(type)}<span class="e-badge sb-badge e-samplestatus ${type} tree tree-badge">${type}</span>${/if}${/if}</div>';
    groupTemlate = '${if(items[0]["category"])}<div class="e-text-content">' +
        '<span class="e-list-text">${items[0].category}</span></div>${/if}';
    template = '<div class="e-text-content ${if(type)}e-icon-wrapper${/if}"> <span class="e-list-text">${name}' +
        '</span>${if(type === "update")}<span class="e-badge sb-badge e-samplestatus ${type}">Updated</span>' +
        '${else}${if(type)}<span class="e-badge sb-badge e-samplestatus ${type}">${type}</span>${/if}${/if}' +
        '${if(directory)}<div class="e-icons e-icon-collapsible"></div>${/if}</div>';
    /**
     * Listview Control
     */
    listControl;
    /**
     * TreeView Control
     */
    treeControl;
    componentDidMount() {
        const backButton = select('#sb-left-back');
        backButton.addEventListener('click', showAllControls);
        backButton.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                showAllControls();
            }
        });
    }
    rendereComplete() {
    }
    getDataSource() {
        if (Browser.isDevice) {
            let tempData = extend([], samplesList);
            let tempLists = [];
            for (let temp of tempData) {
                if (temp.hideOnDevice == true || temp.hideOnDevice === 'true') {
                    continue;
                }
                let data = new DataManager(temp.samples);
                temp.samples = data.executeLocal(new Query().where('hideOnDevice', 'notEqual', true));
                tempLists = tempLists.concat(temp);
            }
            return tempLists;
        }
        return samplesList;
    }
    /**
     * TreeView Data Source Function
     */
    getTreeviewList(list) {
        let id = 1;
        let pid;
        let tempList = [];
        let category = '';
        let categories = [];
        let order = {};
        categories = DataUtil.distinct(list, 'category');
        for (let j = 0; j < categories.length; j++) {
            tempList = tempList.concat({ id: id, name: categories[j], order: j, hasChild: true, expanded: true });
            pid = id;
            for (let k = 0; k < list.length; k++) {
                if (list[k].category === categories[j]) {
                    id += 1;
                    tempList = tempList.concat({
                        id: id,
                        pid: pid,
                        name: list[k].name,
                        type: list[k].type,
                        url: {
                            'data-path': '/' + list[k].samples[0].path,
                            'control-name': list[k].path,
                            'name': list[k].name
                        }
                    });
                    this.controlSampleData[list[k].path] = this.getSamples(list[k].samples);
                    controlSampleData = this.controlSampleData;
                }
            }
        }
        window.sampleOrder = sampleOrder;
        return tempList;
    }
    /**
     * ListView Data Source Function
     */
    getSamples(samples) {
        let tempSamples = [];
        for (let i = 0; i < samples.length; i++) {
            tempSamples[i] = samples[i];
            tempSamples[i].data = { 'sample-name': samples[i].name, 'data-path': '/' + samples[i].path };
            tempSamples[i].id = i.toString();
            sampleOrder.push(samples[i].path);
        }
        return tempSamples;
    }
    controlListRefresh(ele) {
        let samples = this.controlSampleData[ele.getAttribute('control-name')];
        if (samples) {
            let listView = select('#controlList').ej2_instances[0];
            listView.dataSource = samples;
            showHideControlTree();
        }
    }
    controlSelect(arg) {
        selectDefaultTab();
        let path = (arg.node || arg.item).getAttribute('data-path');
        let curHashCollection = '/' + location.hash.split('/').slice(2).join('/').split('?')[0];
        if (path) {
            this.controlListRefresh(arg.node || arg.item);
            if (arg.node) {
                const selectedControlName = arg.node.getAttribute('control-name');
                const activeControlName = location.hash.split('/')[2];
                if (selectedControlName && selectedControlName === activeControlName && documentLibraryControls.indexOf(selectedControlName) !== -1) {
                    return;
                }
            }
            if (path !== curHashCollection) {
                isMobile = window.matchMedia('(max-width:550px)').matches;
                isTablet = window.matchMedia('(min-width:600px) and (max-width: 850px)').matches;
                isPc = window.matchMedia('(min-width:850px)').matches;
                sampleOverlay();
                let theme = location.hash.split('/')[1] || 'material';
                if (arg.item && ((isMobile && !select('#left-sidebar').classList.contains('sb-hide')) ||
                    ((isTablet || (Browser.isDevice && isPc)) && isLeftPaneOpen()))) {
                    toggleLeftPane();
                }
                setTimeout(() => {
                    location.hash = '#/' + theme + path;
                    initialize();
                }, 600);
            }
        }
    }
    render() {
        return (<div className='sb-control-navigation'>
                <TreeViewComponent id='controlTree' cssClass="sb-hide" nodeClicked={this.controlSelect = this.controlSelect.bind(this)} className='e-view' fields={this.treeFields} nodeTemplate={this.nodeTemplate} ref={t => this.treeControl = t}/>
                <div id="controlSamples" className="e-view">
                    <div id="sb-left-back" className="back" role="button" aria-label="All Controls" aria-hidden="true" tabIndex={-1}>
                        <div className="sb-icons sb-icon-Back"></div>
                        <div className='control-name'>All Controls</div>
                    </div>
                    <ListViewComponent id='controlList' select={this.controlSelect} actionComplete={setSelectList} className='e-view sb-control-list-top' fields={this.fields} dataSource={this.controlSampleData[location.hash.split('/')[2]] || this.controlSampleData.grid} groupTemplate={this.groupTemlate} template={this.template} ref={l => this.listControl = l}/>
                </div>
            </div>);
    }
}
