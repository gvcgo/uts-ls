export * from "./StringInterpolation"

import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export namespace Date{
    export class FormatString{
        /**
         * @paramLabel into
         */
        hash(into: Swift.Hasher): void;
        hashValue: Swift.Int
        /**
         * Creates an instance initialized to the given value.
         * @paramLabel stringInterpolation
         */
        constructor(stringInterpolation: Foundation.Date.FormatString.StringInterpolation);
        /**
         * Creates an instance initialized to the given value.
         * @paramLabel stringLiteral
         */
        constructor(stringLiteral: Swift.String);
    }
}