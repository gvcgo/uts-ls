import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as SwiftUI from 'SwiftUI';

/**
 * The properties of an open reference file document.
 */
export class ReferenceFileDocumentConfiguration<Document>{
    /**
     * The current document model.
     */
    document: Document
    $document: SwiftUI.ObservedObject
    /**
     * The url of the open file document.
     */
    fileURL: Foundation.URL
    /**
     * Whether the document is able to be edited.
     */
    isEditable: Swift.Bool
}