import * as Foundation from 'Foundation';
import * as UniformTypeIdentifiers from 'UniformTypeIdentifiers';

/**
 * The configuration for reading file contents.
 */
export class FileDocumentReadConfiguration{
    /**
     * The expected uniform type of the file contents.
     */
    contentType: UniformTypeIdentifiers.UTType
    /**
     * The file wrapper containing the document content.
     */
    file: Foundation.FileWrapper
}