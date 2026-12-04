import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace Date{
    export namespace RelativeFormatStyle{
        /**
         * A type that represents the style to use when formatting the units of relative dates.
         */
        export class UnitsStyle{
            /**
             * A style that uses full representation of units, such as “2 months ago”.
             */
            static wide: Foundation.Date.RelativeFormatStyle.UnitsStyle
            /**
             * A style that spells out units, such as “two months ago”.
             */
            static spellOut: Foundation.Date.RelativeFormatStyle.UnitsStyle
            /**
             * A style that uses abbreviated units, such as “2 mo. ago”.
             */
            static abbreviated: Foundation.Date.RelativeFormatStyle.UnitsStyle
            /**
             * A style that uses the shortest units, such as “2 mo. ago”.
             */
            static narrow: Foundation.Date.RelativeFormatStyle.UnitsStyle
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