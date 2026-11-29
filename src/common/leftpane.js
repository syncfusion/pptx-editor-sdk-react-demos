"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.LeftPane = exports.setSelectList = exports.showAllControls = exports.updateAllControlsButton = void 0;
var React = require("react");
var ej2_base_1 = require("@syncfusion/ej2-base");
var ej2_react_lists_1 = require("@syncfusion/ej2-react-lists");
var ej2_react_navigations_1 = require("@syncfusion/ej2-react-navigations");
var ej2_data_1 = require("@syncfusion/ej2-data");
var sample_list_1 = require("./sample-list");
var index_1 = require("./index");
var component_content_1 = require("./component-content");
var isMobile;
var isTablet;
var isPc;
var sampleOrder = [];
var controlSampleData = {};
var documentLibraryControls = ['pdf', 'excel', 'word', 'powerpoint'];
function viewSwitch(from, to, reverse) {
    var anim = new ej2_base_1.Animation({ duration: 500, timingFunction: 'ease' });
    var controlSamples = (0, ej2_base_1.select)('#controlSamples');
    controlSamples.classList.add('control-samples-animate');
    from.style.overflowY = 'hidden';
    to.style.overflowY = 'hidden';
    to.classList.remove('sb-hide');
    anim.animate(from, {
        name: reverse ? 'SlideRightOut' : 'SlideLeftOut', end: function () {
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
    if (!component_content_1.isFinalize)
        return;
    var controlTree = (0, ej2_base_1.select)('#controlTree');
    var controlList = (0, ej2_base_1.select)('#controlSamples');
    var reverse = controlTree.classList.contains('sb-hide');
    reverse ? viewSwitch(controlList, controlTree, reverse) : viewSwitch(controlTree, controlList, reverse);
}
function getActiveControlName() {
    return location.hash.split('/')[2] || 'pdfviewer';
}
/**
 * Shows the "All Controls" back button only for document library samples
 * when the sample list (not the control tree) is visible.
 */
function updateAllControlsButton() {
    var button = (0, ej2_base_1.select)('#sb-left-back');
    var controlTree = (0, ej2_base_1.select)('#controlTree');
    var controlSamples = (0, ej2_base_1.select)('#controlSamples');
    if (!button || !controlTree || !controlSamples) {
        return;
    }
    var isDocumentLibrarySample = documentLibraryControls.indexOf(getActiveControlName()) !== -1;
    var isSampleListVisible = controlTree.classList.contains('sb-hide');
    var isVisible = isDocumentLibrarySample && isSampleListVisible;
    button.classList.toggle('sb-document-library-back-visible', isVisible);
    button.setAttribute('aria-hidden', isVisible ? 'false' : 'true');
    button.tabIndex = isVisible ? 0 : -1;
    controlSamples.classList.toggle('sb-document-library-samples', isVisible);
}
exports.updateAllControlsButton = updateAllControlsButton;
function selectDocumentLibraryControl() {
    var controlName = location.hash.split('/')[2];
    if (documentLibraryControls.indexOf(controlName) === -1) {
        return;
    }
    var control = (0, ej2_base_1.select)('[control-name="' + controlName + '"]');
    var treeElement = (0, ej2_base_1.select)('#controlTree');
    if (control && treeElement && treeElement.ej2_instances) {
        var treeView = treeElement.ej2_instances[0];
        treeView.selectedNodes = [control.getAttribute('data-uid')];
        treeView.dataBind();
    }
}
function showAllControls() {
    selectDocumentLibraryControl();
    var controlTree = (0, ej2_base_1.select)('#controlTree');
    if (controlTree && controlTree.classList.contains('sb-hide')) {
        showHideControlTree();
    }
}
exports.showAllControls = showAllControls;
function setSelectList() {
    var listItems = document.querySelectorAll('#controlList .e-list-item.e-level-1');
    for (var _i = 0, listItems_1 = listItems; _i < listItems_1.length; _i++) {
        var listItem = listItems_1[_i];
        listItem.tabIndex = 0;
    }
    var hash = location.hash.split('/');
    var list = (0, ej2_base_1.select)('#controlList').ej2_instances[0];
    var control = (0, ej2_base_1.select)('[control-name="' + hash[2] + '"]') || (0, ej2_base_1.select)('[control-name="grid"]');
    if (control) {
        var data = list.dataSource;
        var samples = controlSampleData[control.getAttribute('control-name')];
        if (JSON.stringify(data) !== JSON.stringify(samples)) {
            list.dataSource = samples;
        }
        var routePath = hash.slice(2).join('/').split('?')[0];
        var selectSample = (0, ej2_base_1.select)('[data-path="' + '/' + routePath + '"]', (0, ej2_base_1.select)('#controlList'));
        if (selectSample) {
            if (!(0, ej2_base_1.select)('#controlTree').classList.contains('sb-hide')) {
                showHideControlTree();
            }
            list.selectItem(selectSample);
            selectSample.scrollIntoView({ block: "nearest" });
        }
        var treeControl = (0, ej2_base_1.select)('#controlTree').ej2_instances[0];
        treeControl.selectedNodes = [control.getAttribute('data-uid')];
    }
    else {
        if ((0, ej2_base_1.select)('#controlList').classList.contains('sb-hide')) {
            showHideControlTree();
        }
        list.selectItem((0, ej2_base_1.select)('[data-path="/grid/overview"]'));
    }
    selectDocumentLibraryControl();
    updateAllControlsButton();
}
exports.setSelectList = setSelectList;
var LeftPane = /** @class */ (function (_super) {
    __extends(LeftPane, _super);
    function LeftPane() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        /**
         * Data Source for TreeView and ListView
         */
        _this.controlSampleData = {};
        _this.samplesTreeList = _this.getTreeviewList(_this.getDataSource());
        /**
         * TreeView Configuration
         */
        _this.treeFields = { dataSource: _this.samplesTreeList, id: 'id', parentID: 'pid', text: 'name', hasChildren: 'hasChild', htmlAttributes: 'url', sortOrder: 'order' };
        /**
         * ListView Configuration
         */
        _this.fields = { id: 'id', text: 'name', groupBy: 'order', htmlAttributes: 'data' };
        _this.nodeTemplate = '<div><span class="tree-text">${name}</span>' +
            '${if(type === "update")}<span class="e-badge sb-badge e-samplestatus ${type} tree tree-badge">Updated</span>' +
            '${else}${if(type)}<span class="e-badge sb-badge e-samplestatus ${type} tree tree-badge">${type}</span>${/if}${/if}</div>';
        _this.groupTemlate = '${if(items[0]["category"])}<div class="e-text-content">' +
            '<span class="e-list-text">${items[0].category}</span></div>${/if}';
        _this.template = '<div class="e-text-content ${if(type)}e-icon-wrapper${/if}"> <span class="e-list-text">${name}' +
            '</span>${if(type === "update")}<span class="e-badge sb-badge e-samplestatus ${type}">Updated</span>' +
            '${else}${if(type)}<span class="e-badge sb-badge e-samplestatus ${type}">${type}</span>${/if}${/if}' +
            '${if(directory)}<div class="e-icons e-icon-collapsible"></div>${/if}</div>';
        return _this;
    }
    LeftPane.prototype.componentDidMount = function () {
        var backButton = (0, ej2_base_1.select)('#sb-left-back');
        backButton.addEventListener('click', showAllControls);
        backButton.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                showAllControls();
            }
        });
    };
    LeftPane.prototype.rendereComplete = function () {
    };
    LeftPane.prototype.getDataSource = function () {
        if (ej2_base_1.Browser.isDevice) {
            var tempData = (0, ej2_base_1.extend)([], sample_list_1.samplesList);
            var tempLists = [];
            for (var _i = 0, tempData_1 = tempData; _i < tempData_1.length; _i++) {
                var temp = tempData_1[_i];
                if (temp.hideOnDevice == true || temp.hideOnDevice === 'true') {
                    continue;
                }
                var data = new ej2_data_1.DataManager(temp.samples);
                temp.samples = data.executeLocal(new ej2_data_1.Query().where('hideOnDevice', 'notEqual', true));
                tempLists = tempLists.concat(temp);
            }
            return tempLists;
        }
        return sample_list_1.samplesList;
    };
    /**
     * TreeView Data Source Function
     */
    LeftPane.prototype.getTreeviewList = function (list) {
        var id = 1;
        var pid;
        var tempList = [];
        var category = '';
        var categories = [];
        var order = {};
        categories = ej2_data_1.DataUtil.distinct(list, 'category');
        for (var j = 0; j < categories.length; j++) {
            tempList = tempList.concat({ id: id, name: categories[j], order: j, hasChild: true, expanded: true });
            pid = id;
            for (var k = 0; k < list.length; k++) {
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
    };
    /**
     * ListView Data Source Function
     */
    LeftPane.prototype.getSamples = function (samples) {
        var tempSamples = [];
        for (var i = 0; i < samples.length; i++) {
            tempSamples[i] = samples[i];
            tempSamples[i].data = { 'sample-name': samples[i].name, 'data-path': '/' + samples[i].path };
            tempSamples[i].id = i.toString();
            sampleOrder.push(samples[i].path);
        }
        return tempSamples;
    };
    LeftPane.prototype.controlListRefresh = function (ele) {
        var samples = this.controlSampleData[ele.getAttribute('control-name')];
        if (samples) {
            var listView = (0, ej2_base_1.select)('#controlList').ej2_instances[0];
            listView.dataSource = samples;
            showHideControlTree();
        }
    };
    LeftPane.prototype.controlSelect = function (arg) {
        (0, component_content_1.selectDefaultTab)();
        var path = (arg.node || arg.item).getAttribute('data-path');
        var curHashCollection = '/' + location.hash.split('/').slice(2).join('/').split('?')[0];
        if (path) {
            this.controlListRefresh(arg.node || arg.item);
            if (arg.node) {
                var selectedControlName = arg.node.getAttribute('control-name');
                var activeControlName = location.hash.split('/')[2];
                if (selectedControlName && selectedControlName === activeControlName && documentLibraryControls.indexOf(selectedControlName) !== -1) {
                    return;
                }
            }
            if (path !== curHashCollection) {
                isMobile = window.matchMedia('(max-width:550px)').matches;
                isTablet = window.matchMedia('(min-width:600px) and (max-width: 850px)').matches;
                isPc = window.matchMedia('(min-width:850px)').matches;
                (0, index_1.sampleOverlay)();
                var theme_1 = location.hash.split('/')[1] || 'material';
                if (arg.item && ((isMobile && !(0, ej2_base_1.select)('#left-sidebar').classList.contains('sb-hide')) ||
                    ((isTablet || (ej2_base_1.Browser.isDevice && isPc)) && (0, index_1.isLeftPaneOpen)()))) {
                    (0, index_1.toggleLeftPane)();
                }
                setTimeout(function () {
                    location.hash = '#/' + theme_1 + path;
                    (0, component_content_1.initialize)();
                }, 600);
            }
        }
    };
    LeftPane.prototype.render = function () {
        var _this = this;
        return (React.createElement("div", { className: 'sb-control-navigation' },
            React.createElement(ej2_react_navigations_1.TreeViewComponent, { id: 'controlTree', cssClass: "sb-hide", nodeClicked: this.controlSelect = this.controlSelect.bind(this), className: 'e-view', fields: this.treeFields, nodeTemplate: this.nodeTemplate, ref: function (t) { return _this.treeControl = t; } }),
            React.createElement("div", { id: "controlSamples", className: "e-view" },
                React.createElement("div", { id: "sb-left-back", className: "back", role: "button", "aria-label": "All Controls", "aria-hidden": "true", tabIndex: -1 },
                    React.createElement("div", { className: "sb-icons sb-icon-Back" }),
                    React.createElement("div", { className: 'control-name' }, "All Controls")),
                React.createElement(ej2_react_lists_1.ListViewComponent, { id: 'controlList', select: this.controlSelect, actionComplete: setSelectList, className: 'e-view sb-control-list-top', fields: this.fields, dataSource: this.controlSampleData[location.hash.split('/')[2]] || this.controlSampleData.grid, groupTemplate: this.groupTemlate, template: this.template, ref: function (l) { return _this.listControl = l; } }))));
    };
    return LeftPane;
}(React.Component));
exports.LeftPane = LeftPane;
