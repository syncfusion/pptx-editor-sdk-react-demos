const resourceRoot = 'https://document.syncfusion.com/content/pptxeditor-resources';

export interface PptxSampleDocument {
    fileName: string;
    author: string;
    path: string;
}

export const pptxSampleDocuments: PptxSampleDocument[] = [
    { fileName: 'Sample.pptx', author: 'Syncfusion', path: `${resourceRoot}/Sample.pptx` },
    { fileName: 'ParagraphFormatting.pptx', author: 'Syncfusion', path: `${resourceRoot}/ParagraphFormatting.pptx` },
    { fileName: 'Shapes.pptx', author: 'Syncfusion', path: `${resourceRoot}/Shapes.pptx` }
];
