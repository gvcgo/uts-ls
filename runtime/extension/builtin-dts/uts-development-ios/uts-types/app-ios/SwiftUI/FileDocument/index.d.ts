import * as Foundation from 'Foundation';
import * as SwiftUI from 'SwiftUI';
import * as UniformTypeIdentifiers from 'UniformTypeIdentifiers';

export interface FileDocument{
    /**
     * The types the document is able to open.
     */
    /**
     * The types the document is able to save or export to.
     */
    /**
     * Creates a file document from the given configuration.
     * @paramLabel configuration
     */
    constructor<FileDocument>(configuration: SwiftUI.FileDocumentReadConfiguration);
    /**
     * Serializes the document to file contents for a specified configuration.
     * @paramLabel configuration
     */
    fileWrapper<FileDocument>(configuration: SwiftUI.FileDocumentWriteConfiguration): Foundation.FileWrapper;
    /**
     * The types the document is able to save or export to.
     */
}

export namespace FileDocument{
    export var readableContentTypes: UniformTypeIdentifiers.UTType[]
    export var writableContentTypes: UniformTypeIdentifiers.UTType[]
    export var writableContentTypes: UniformTypeIdentifiers.UTType[]
}