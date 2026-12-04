import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace PersonNameComponents{
    export class ParseStrategy{
        constructor();
        /**
         * @paramLabel _
         */
        parse(param1: Swift.String): Foundation.PersonNameComponents;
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
}