import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace Date{
    export namespace FormatStyle{
        /**
         * Type that defines time styles varied in length or components included.
         */
        export class TimeStyle{
            /**
             * A time style with no time-related components represented.
             */
            static omitted: Foundation.Date.FormatStyle.TimeStyle
            /**
             * A shortened time style with only the hour, minute, and day period components represented.
             */
            static shortened: Foundation.Date.FormatStyle.TimeStyle
            /**
             * A time style with all components except the time zone represented.
             */
            static standard: Foundation.Date.FormatStyle.TimeStyle
            /**
             * A time style with all components represented.
             */
            static complete: Foundation.Date.FormatStyle.TimeStyle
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