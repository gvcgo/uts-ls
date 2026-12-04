import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace Locale{
    /**
     * A type that represents the components of a locale, for use when creating a locale with specific overrides.
     */
    export class Components{
        /**
         * The Unicode language identifier part of a locale.
         */
        languageComponents: Foundation.Locale.Language.Components
        /**
         * The calendar used by the locale.
         */
        calendar: Foundation.Calendar.Identifier
        /**
         * The string sort order of the locale.
         */
        collation: Foundation.Locale.Collation
        /**
         * The currency used by the locale.
         */
        currency: Foundation.Locale.Currency
        /**
         * The numbering system used by the locale.
         */
        numberingSystem: Foundation.Locale.NumberingSystem
        /**
         * The first day of the week as represented by this locale.
         */
        firstDayOfWeek: Foundation.Locale.Weekday
        /**
         * The hour cycle used by the locale, like one-to-twelve or zero-to-twenty-three.
         */
        hourCycle: Foundation.Locale.HourCycle
        /**
         * The measurement system used by the locale, like metric or the US system.
         */
        measurementSystem: Foundation.Locale.MeasurementSystem
        /**
         * The region used by the locale.
         */
        region: Foundation.Locale.Region
        /**
         * The optional subdivision of the region used by this locale.
         */
        subdivision: Foundation.Locale.Subdivision
        /**
         * The time zone used by the locale.
         */
        timeZone: Foundation.TimeZone
        /**
         * An optional variant used by the locale.
         */
        variant: Foundation.Locale.Variant
        /**
         * Creates a language components instance from an existing locale.
         * @paramLabel identifier
         */
        constructor(identifier: Swift.String);
        /**
         * Creates a language components instance from an existing locale.
         * @paramLabel locale
         */
        constructor(locale: Foundation.Locale);
        /**
         * Creates a language components instance from an existing locale.
         * @paramLabel languageCode
         * @paramLabel script
         * @paramLabel languageRegion
         */
        constructor(languageCode: Foundation.Locale.LanguageCode, script: Foundation.Locale.Script, languageRegion: Foundation.Locale.Region);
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
         * Creates a language components instance from an existing locale.
         * @paramLabel from
         */
        constructor(from: Swift.Decoder);
    }
}