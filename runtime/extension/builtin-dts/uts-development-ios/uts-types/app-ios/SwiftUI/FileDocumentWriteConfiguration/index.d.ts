import * as Foundation from 'Foundation';
import * as UniformTypeIdentifiers from 'UniformTypeIdentifiers';

/**
 * The configuration for serializing file contents.
 */
export class FileDocumentWriteConfiguration{
    /**
     * The expected uniform type of the file contents.
     */
    contentType: UniformTypeIdentifiers.UTType
    /**
     * The file wrapper containing the current document content.
 
 if the document is unsaved.
     */
    existingFile: Foundation.FileWrapper
}