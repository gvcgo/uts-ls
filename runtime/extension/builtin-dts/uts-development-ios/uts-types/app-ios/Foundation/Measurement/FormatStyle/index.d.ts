export * from "./ByteCount"
export * from "./UnitWidth"

import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace Measurement{
    /**
     * A type that provides localized representations of measurements.
     */
    export class FormatStyle<UnitType>{
        /**
         * The width of the measurement unit.
         */
        width: Foundation.Measurement
        /**
         * The locale of the format style.
         */
        locale: Foundation.Locale
        numberFormatStyle: Foundation.FloatingPointFormatStyle<Swift.Double>
        /**
         * The intended purpose of the formatted measurement.
         */
        usage: Foundation.MeasurementFormatUnitUsage<UnitType>
        /**
         * The attributed style for the measurement format style.
         */
        attributed: Foundation.Measurement
        /**
         * Creates a new instance by decoding from the specified decoder.
         * @paramLabel width
         * @paramLabel locale
         * @paramLabel usage
         * @paramLabel numberFormatStyle
         */
        constructor<UnitType>(width: Foundation.Measurement, locale: Foundation.Locale, usage: Foundation.MeasurementFormatUnitUsage<UnitType>, numberFormatStyle: Foundation.FloatingPointFormatStyle<Swift.Double>);
        /**
         * Modifies the measurement format style to use the specified locale.
         * @paramLabel _
         */
        locale<UnitType>(param1: Foundation.Locale): Foundation.Measurement;
        /**
         * Creates a string representation of a measurement.
         * @paramLabel _
         */
        format<UnitType>(param1: Foundation.Measurement<UnitType>): Swift.String;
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
        /**
         * The visibility of the unit name of a temperature.
         */
        hidesScaleName: Swift.Bool
        /**
         * Creates a new instance by decoding from the specified decoder.
         * @paramLabel width
         * @paramLabel locale
         * @paramLabel usage
         * @paramLabel hidesScaleName
         * @paramLabel numberFormatStyle
         */
        constructor<UnitType = Foundation.UnitTemperature>(width: Foundation.Measurement, locale: Foundation.Locale, usage: Foundation.MeasurementFormatUnitUsage<UnitType>, hidesScaleName: Swift.Bool, numberFormatStyle: Foundation.FloatingPointFormatStyle<Swift.Double>);
    }
}