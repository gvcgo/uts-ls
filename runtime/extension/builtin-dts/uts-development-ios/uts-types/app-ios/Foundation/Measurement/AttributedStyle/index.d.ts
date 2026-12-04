export * from "./ByteCount"

import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace Measurement{
    /**
     * A type that provides localized representations of measurements with an attributed string.
     */
    export class AttributedStyle<UnitType>{
        /**
         * Creates a string representation of a measurement.
         * @paramLabel _
         */
        format<UnitType>(param1: Foundation.Measurement<UnitType>): Foundation.AttributedString;
        /**
         * Modifies the measurement format style to use the specified locale.
         * @paramLabel _
         */
        locale<UnitType>(param1: Foundation.Locale): Foundation.Measurement;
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
         * Creates a style by decoding from the specified decoder.
         * @paramLabel from
         */
        constructor<UnitType>(from: Swift.Decoder);
    }
}