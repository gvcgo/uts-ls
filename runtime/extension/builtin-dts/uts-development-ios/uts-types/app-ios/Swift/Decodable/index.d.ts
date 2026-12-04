import * as Swift from 'Swift';

export interface Decodable{
    /**
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel from
     */
    constructor<Decodable>(from: Swift.Decoder);
}