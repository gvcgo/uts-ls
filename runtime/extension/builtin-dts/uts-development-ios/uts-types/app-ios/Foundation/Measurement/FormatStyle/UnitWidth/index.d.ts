import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace Measurement{
    export namespace FormatStyle{
        /**
         * Specifies the width of the unit, determining the textual representation.
         */
        export class UnitWidth<UnitType>{
            /**
             * A unit width that shows the full unit name.
             */
            static wide: Foundation.Measurement
            /**
             * An abbreviated unit width.
             */
            static abbreviated: Foundation.Measurement
            /**
             * The shortest unit width.
             */
            static narrow: Foundation.Measurement
            /**
             * Hashes the essential components of the value by feeding them into the specified hasher.
             * @paramLabel into
             */
            hash<UnitType>(into: Swift.Hasher): void;
            /**
             * Encodes the value into the specified encoder.
             * @paramLabel to
             */
            encode<UnitType>(to: Swift.Encoder): void;
            /**
             * The hash value of the style format.
             */
            hashValue: Swift.Int
            /**
             * Creates a new instance by decoding from the specified decoder.
             * @paramLabel from
             */
            constructor<UnitType>(from: Swift.Decoder);
        }
    }
}