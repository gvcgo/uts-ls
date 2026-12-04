import * as ManagedSettings from 'ManagedSettings';
import * as Swift from 'Swift';

export class Token<T>{
    /**
     * @paramLabel into
     */
    hash<T>(into: Swift.Hasher): void;
    /**
     * @paramLabel to
     */
    encode<T>(to: Swift.Encoder): void;
    hashValue: Swift.Int
    /**
     * @paramLabel from
     */
    constructor<T>(from: Swift.Decoder);
}