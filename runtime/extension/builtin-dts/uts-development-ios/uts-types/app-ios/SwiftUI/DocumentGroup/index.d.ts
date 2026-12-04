import * as SwiftUI from 'SwiftUI';

/**
 * A scene that enables support for opening, creating, and saving documents.
 */
export class DocumentGroup<Document, Content>{
    /**
     * The content and behavior of the scene.
     */
    body: some
    /**
     * Creates a document group that is able to view reference file documents.
     * @paramLabel newDocument
     * @paramLabel editor
     */
    constructor<Document, Content>(newDocument: (param0: void)=> Document, editor: (param0: (SwiftUI.FileDocumentConfiguration<Document>))=> Content);
    /**
     * Creates a document group that is able to view reference file documents.
     * @paramLabel viewing
     * @paramLabel viewer
     */
    constructor<Document, Content>(viewing: Document, viewer: (param0: (SwiftUI.FileDocumentConfiguration<Document>))=> Content);
    /**
     * Creates a document group that is able to view reference file documents.
     * @paramLabel newDocument
     * @paramLabel editor
     */
    constructor<Document, Content>(newDocument: (param0: void)=> Document, editor: (param0: (SwiftUI.ReferenceFileDocumentConfiguration<Document>))=> Content);
    /**
     * Creates a document group that is able to view reference file documents.
     * @paramLabel viewing
     * @paramLabel viewer
     */
    constructor<Document, Content>(viewing: Document, viewer: (param0: (SwiftUI.ReferenceFileDocumentConfiguration<Document>))=> Content);
}