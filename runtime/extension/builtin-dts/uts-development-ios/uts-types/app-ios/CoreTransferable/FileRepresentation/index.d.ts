import * as Swift from 'Swift';
import * as UniformTypeIdentifiers from 'UniformTypeIdentifiers';
import * as CoreTransferable from 'CoreTransferable';

export class FileRepresentation<Item>{
    /**
     * @paramLabel contentType
     * @paramLabel shouldAttemptToOpenInPlace
     * @paramLabel exporting
     * @paramLabel importing
     */
    constructor<Item>(contentType: UniformTypeIdentifiers.UTType, shouldAttemptToOpenInPlace: Swift.Bool, exporting: (param0: (Item))=> CoreTransferable.SentTransferredFile, importing: (param0: (CoreTransferable.ReceivedTransferredFile))=> Item);
    /**
     * @paramLabel exportedContentType
     * @paramLabel shouldAllowToOpenInPlace
     * @paramLabel exporting
     */
    constructor<Item>(exportedContentType: UniformTypeIdentifiers.UTType, shouldAllowToOpenInPlace: Swift.Bool, exporting: (param0: (Item))=> CoreTransferable.SentTransferredFile);
    /**
     * @paramLabel importedContentType
     * @paramLabel shouldAttemptToOpenInPlace
     * @paramLabel importing
     */
    constructor<Item>(importedContentType: UniformTypeIdentifiers.UTType, shouldAttemptToOpenInPlace: Swift.Bool, importing: (param0: (CoreTransferable.ReceivedTransferredFile))=> Item);
}