import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace NSLocale{
    /**
     * The keys used to access components of a locale.
     */
    export class Key{
        /**
         * Creates a new locale key.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * The locale identifier.
         */
        static identifier: Foundation.NSLocale.Key
        /**
         * The locale language code.
         */
        static languageCode: Foundation.NSLocale.Key
        /**
         * The locale country or region code.
         */
        static countryCode: Foundation.NSLocale.Key
        /**
         * The locale script code.
         */
        static scriptCode: Foundation.NSLocale.Key
        /**
         * The locale variant code.
         */
        static variantCode: Foundation.NSLocale.Key
        /**
         * The exemplar character set for the locale.
         */
        static exemplarCharacterSet: Foundation.NSLocale.Key
        /**
         * The calendar associated with the locale.
         */
        static calendar: Foundation.NSLocale.Key
        /**
         * The collation associated with the locale.
         */
        static collationIdentifier: Foundation.NSLocale.Key
        /**
         * A flag that indicates whether the locale uses the metric system.
         */
        static usesMetricSystem: Foundation.NSLocale.Key
        /**
         * The measurement system associated with the locale.
         */
        static measurementSystem: Foundation.NSLocale.Key
        /**
         * The decimal separator associated with the locale.
         */
        static decimalSeparator: Foundation.NSLocale.Key
        /**
         * The numeric grouping separator associated with the locale.
         */
        static groupingSeparator: Foundation.NSLocale.Key
        /**
         * The currency symbol associated with the locale.
         */
        static currencySymbol: Foundation.NSLocale.Key
        /**
         * The currency code associated with the locale.
         */
        static currencyCode: Foundation.NSLocale.Key
        /**
         * The collation identifier for the locale.
         */
        static collatorIdentifier: Foundation.NSLocale.Key
        /**
         * The begin quotation symbol associated with the locale.
         */
        static quotationBeginDelimiterKey: Foundation.NSLocale.Key
        /**
         * The end quotation symbol associated with the locale.
         */
        static quotationEndDelimiterKey: Foundation.NSLocale.Key
        /**
         * The alternating begin quotation symbol associated with the locale.
         */
        static alternateQuotationBeginDelimiterKey: Foundation.NSLocale.Key
        /**
         * The alternate end quotation symbol associated with the locale. 
         */
        static alternateQuotationEndDelimiterKey: Foundation.NSLocale.Key
    }
}