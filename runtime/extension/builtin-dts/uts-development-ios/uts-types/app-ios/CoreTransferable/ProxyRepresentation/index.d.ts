import * as CoreTransferable from 'CoreTransferable';

export class ProxyRepresentation<Item, ProxyRepresentation>{
    /**
     * @paramLabel importing
     */
    constructor<Item, ProxyRepresentation>(importing: (param0: (ProxyRepresentation))=> Item);
    /**
     * @paramLabel importing
     */
    constructor<Item, ProxyRepresentation>(importing: (param0: (ProxyRepresentation))=> Item);
    /**
     * @paramLabel exporting
     */
    constructor<Item, ProxyRepresentation>(exporting: (param0: (Item))=> ProxyRepresentation);
    /**
     * @paramLabel exporting
     */
    constructor<Item, ProxyRepresentation>(exporting: (param0: (Item))=> ProxyRepresentation);
    /**
     * @paramLabel exporting
     * @paramLabel importing
     */
    constructor<Item, ProxyRepresentation>(exporting: (param0: (Item))=> ProxyRepresentation, importing: (param0: (ProxyRepresentation))=> Item);
    /**
     * @paramLabel exporting
     * @paramLabel importing
     */
    constructor<Item, ProxyRepresentation>(exporting: (param0: (Item))=> ProxyRepresentation, importing: (param0: (ProxyRepresentation))=> Item);
}