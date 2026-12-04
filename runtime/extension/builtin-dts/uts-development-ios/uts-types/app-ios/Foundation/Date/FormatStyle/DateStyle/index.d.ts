import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace Date{
    export namespace FormatStyle{
        /**
         * Type that defines date styles varied in length or components included.
         */
        export class DateStyle{
            /**
             * A date style with no date-related components represented.
             */
            static omitted: Foundation.Date.FormatStyle.DateStyle
            /**
             * A date style with the month, day of month, and year components represented as numeric values.
             */
            static numeric: Foundation.Date.FormatStyle.DateStyle
            /**
             * A date style with some components abbreviated for space-constrained applications.
             */
            static abbreviated: Foundation.Date.FormatStyle.DateStyle
            /**
             * A lengthened date style with the full month, day of month, and year components represented.
             */
            static long: Foundation.Date.FormatStyle.DateStyle
            /**
             * A date style with all components represented.
             */
            static complete: Foundation.Date.FormatStyle.DateStyle
            /**
             * Hashes the essential components of the value by feeding them into the given hasher.
             * @paramLabel into
             */
            hash(into: Swift.Hasher): void;
            /**
             * Encodes the value into the given encoder.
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