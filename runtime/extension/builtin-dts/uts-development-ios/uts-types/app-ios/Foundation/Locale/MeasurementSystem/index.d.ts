import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace Locale{
    /**
     * A type that represents the measurement system used by a locale, like metric or the US system.
     */
    export class MeasurementSystem{
        /**
         * Creates a new instance by decoding from the given decoder.
         * @paramLabel stringLiteral
         */
        constructor(stringLiteral: Swift.String);
        /**
         * The measurement system’s BCP 47 identifier.
         */
        identifier: Swift.String
        /**
         * Creates a new instance by decoding from the given decoder.
         * @paramLabel _
         */
        constructor(param1: Swift.String);
        /**
         * The metric measurement system.
         */
        static metric: Foundation.Locale.MeasurementSystem
        /**
         * The United States measurement system.
         */
        static us: Foundation.Locale.MeasurementSystem
        /**
         * The United Kingdom measurement system.
         */
        static uk: Foundation.Locale.MeasurementSystem
        /**
         * An array of the measurement systems defined by the Unicode Common Locale Data Repository (CLDR).
         */
        static measurementSystems: Foundation.Locale.MeasurementSystem[]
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
         * The hash value.
         */
        hashValue: Swift.Int
        /**
         * Creates a new instance by decoding from the given decoder.
         * @paramLabel from
         */
        constructor(from: Swift.Decoder);
    }
}