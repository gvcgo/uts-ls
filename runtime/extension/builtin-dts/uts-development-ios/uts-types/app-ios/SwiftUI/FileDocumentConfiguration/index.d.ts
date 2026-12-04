import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as SwiftUI from 'SwiftUI';

/**
 * The properties of an open file document.
 */
export class FileDocumentConfiguration<Document>{
    /**
     * The current document model.
     */
    document: Document
    $document: SwiftUI.Binding<Document>
    /**
     * The URL of the open file document.
     */
    fileURL: Foundation.URL
    /**
     * Whether the document is editable.
     */
    isEditable: Swift.Bool
}