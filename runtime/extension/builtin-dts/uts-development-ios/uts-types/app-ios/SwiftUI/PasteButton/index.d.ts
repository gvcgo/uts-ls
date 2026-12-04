import * as CoreTransferable from 'CoreTransferable';
import * as Foundation from 'Foundation';
import * as UniformTypeIdentifiers from 'UniformTypeIdentifiers';
import * as SwiftUI from 'SwiftUI';

/**
 * A system button that reads items from the pasteboard and delivers it to a
 
closure.
 */
export class PasteButton{
    /**
     * Creates a Paste button that accepts specific types of data from the
 
pasteboard, performing a custom validation of the data before sending it
 
to your app.
     * @paramLabel supportedContentTypes
     * @paramLabel payloadAction
     */
    constructor(supportedContentTypes: UniformTypeIdentifiers.UTType[], payloadAction: (param0: (Foundation.NSItemProvider[]))=> void);
    /**
     * Creates a Paste button that accepts specific types of data from the
 
pasteboard, performing a custom validation of the data before sending it
 
to your app.
     * @paramLabel payloadType
     * @paramLabel onPaste
     */
    constructor<T>(payloadType: T, onPaste: (param0: (T[]))=> void);
    /**
     * The content and behavior of the view.
     */
    body: some
}