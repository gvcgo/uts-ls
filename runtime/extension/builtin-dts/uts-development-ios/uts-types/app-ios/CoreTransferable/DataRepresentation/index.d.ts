import * as Foundation from 'Foundation';
import * as UniformTypeIdentifiers from 'UniformTypeIdentifiers';
import * as CoreTransferable from 'CoreTransferable';

export class DataRepresentation<Item>{
    /**
     * @paramLabel contentType
     * @paramLabel exporting
     * @paramLabel importing
     */
    constructor<Item>(contentType: UniformTypeIdentifiers.UTType, exporting: (param0: (Item))=> Foundation.Data, importing: (param0: (Foundation.Data))=> Item);
    /**
     * @paramLabel exportedContentType
     * @paramLabel exporting
     */
    constructor<Item>(exportedContentType: UniformTypeIdentifiers.UTType, exporting: (param0: (Item))=> Foundation.Data);
    /**
     * @paramLabel importedContentType
     * @paramLabel importing
     */
    constructor<Item>(importedContentType: UniformTypeIdentifiers.UTType, importing: (param0: (Foundation.Data))=> Item);
}