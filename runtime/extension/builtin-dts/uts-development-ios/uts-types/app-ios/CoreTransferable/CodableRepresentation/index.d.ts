import * as Combine from 'Combine';
import * as Swift from 'Swift';
import * as UniformTypeIdentifiers from 'UniformTypeIdentifiers';
import * as CoreTransferable from 'CoreTransferable';

export class CodableRepresentation<Item, Encoder, Decoder>{
    /**
     * @paramLabel for
     * @paramLabel contentType
     */
    constructor<Item, Encoder = Foundation.JSONEncoder, Decoder = Foundation.JSONDecoder>(_for: Item, contentType: UniformTypeIdentifiers.UTType);
    /**
     * @paramLabel for
     * @paramLabel contentType
     * @paramLabel encoder
     * @paramLabel decoder
     */
    constructor<Item, Encoder, Decoder>(_for: Item, contentType: UniformTypeIdentifiers.UTType, encoder: Encoder, decoder: Decoder);
}