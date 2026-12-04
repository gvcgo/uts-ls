import * as Swift from 'Swift';

export interface Encodable{
    /**
     * Encodes this value into the given encoder.
     * @paramLabel to
     */
    encode<Encodable>(to: Swift.Encoder): void;
}