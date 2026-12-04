import * as Foundation from 'Foundation';
import * as Self from 'Self';
import * as SwiftUI from 'SwiftUI';
import * as UniformTypeIdentifiers from 'UniformTypeIdentifiers';

export interface ReferenceFileDocument<ReferenceFileDocument> extends ObservableObject{
    /**
     * The types the document is able to open.
     */
    /**
     * The types the document is able to save or export to.
     */
    /**
     * Initialize self by reading from the contents of a given 
.
     * @paramLabel configuration
     */
    constructor<ReferenceFileDocument>(configuration: SwiftUI.FileDocumentReadConfiguration);
    /**
     * Create a snapshot of the current state of the document, which will be
 
used for serialization while 
 becomes editable by the user.
     * @paramLabel contentType
     */
    snapshot<ReferenceFileDocument>(contentType: UniformTypeIdentifiers.UTType): Self.Snapshot;
    /**
     * Serialize the snapshot to file contents for a specified 
.
     * @paramLabel snapshot
     * @paramLabel configuration
     */
    fileWrapper<ReferenceFileDocument>(snapshot: Self.Snapshot, configuration: SwiftUI.FileDocumentWriteConfiguration): Foundation.FileWrapper;
    /**
     * The types the document is able to save or export to.
     */
}

export namespace ReferenceFileDocument{
    export var readableContentTypes: UniformTypeIdentifiers.UTType[]
    export var writableContentTypes: UniformTypeIdentifiers.UTType[]
    export var writableContentTypes: UniformTypeIdentifiers.UTType[]
}