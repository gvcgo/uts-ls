import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace Locale{
    /**
     * A type that represents the currency system used by a locale, like dollars or euros.
     */
    export class Currency{
        /**
         * Creates a new instance by decoding from the given decoder.
         * @paramLabel stringLiteral
         */
        constructor(stringLiteral: Swift.String);
        /**
         * The currency’s identifier.
         */
        identifier: Swift.String
        /**
         * Creates a new instance by decoding from the given decoder.
         * @paramLabel _
         */
        constructor(param1: Swift.String);
        /**
         * A Boolean value that indicates whether the currency is in the list of ISO-defined currencies.
         */
        isISOCurrency: Swift.Bool
        /**
         * A representation of an “unknown” currency, for use with transactions that don’t involve any currency.
         */
        static unknown: Foundation.Locale.Currency
        /**
         * An array containing currencies defined by the currency codes in ISO-4217.
         */
        static isoCurrencies: Foundation.Locale.Currency[]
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