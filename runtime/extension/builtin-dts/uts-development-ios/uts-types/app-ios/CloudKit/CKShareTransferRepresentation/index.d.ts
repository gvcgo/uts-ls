export * from "./ExportedShare"

import * as CoreTransferable from 'CoreTransferable';
import * as CloudKit from 'CloudKit';

export class CKShareTransferRepresentation<Item>{
    /**
     * Creates and initializes a transfer representation.
     * @paramLabel exporter
     */
    constructor<Item>(exporter: (param0: (Item))=> CloudKit.CKShareTransferRepresentation);
    /**
     * The transfer representation for the share item.
     */
    body: some
}