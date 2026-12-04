import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export class StringStyle{
    /**
     * @paramLabel _
     */
    format(param1: Swift.String): Swift.String;
    /**
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
    hashValue: Swift.Int
    /**
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
}