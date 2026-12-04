import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace Date{
    export namespace RelativeFormatStyle{
        /**
         * A type that represents the style to use when formatting relative dates, such as “1 week ago” or “last week”.
         */
        export class Presentation{
            /**
             * A style that uses a numeric style to describe relative dates, such as “1 day ago” or “in 3 weeks”.
             */
            static numeric: Foundation.Date.RelativeFormatStyle.Presentation
            /**
             * A style that uses named styles to describe relative dates, such as “yesterday”, “last week”, or “next week”.
             */
            static named: Foundation.Date.RelativeFormatStyle.Presentation
            /**
             * Hashes the essential components of this value by feeding them into the given hasher.
             * @paramLabel into
             */
            hash(into: Swift.Hasher): void;
            /**
             * Encodes this value into the given encoder.
             * @paramLabel to
             */
            encode(to: Swift.Encoder): void;
            /**
             * The hash value of the style format.
             */
            hashValue: Swift.Int
            /**
             * Creates a new instance by decoding from the given decoder.
             * @paramLabel from
             */
            constructor(from: Swift.Decoder);
        }
    }
}