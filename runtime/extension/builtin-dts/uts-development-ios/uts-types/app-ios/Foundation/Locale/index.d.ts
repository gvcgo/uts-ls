export * from "./Language"
export * from "./Variant"
export * from "./Subdivision"
export * from "./MeasurementSystem"
export * from "./HourCycle"
export * from "./Weekday"
export * from "./NumberingSystem"
export * from "./Currency"
export * from "./Collation"
export * from "./Region"
export * from "./Script"
export * from "./LanguageCode"
export * from "./Components"
export * from "./IdentifierType"

import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * Information about linguistic, cultural, and technological conventions for use in formatting data for presentation.
 */
export class Locale{
    /**
     * A locale which tracks the user’s current preferences.
     */
    static autoupdatingCurrent: Foundation.Locale
    /**
     * A locale representing the user's region settings at the time the property is read.
     */
    static current: Foundation.Locale
    /**
     * Creates a locale from the given language components.
     * @paramLabel identifier
     */
    constructor(identifier: Swift.String);
    /**
     * Returns a localized string for a specified variant code.
     * @paramLabel forIdentifier
     */
    localizedString(forIdentifier: Swift.String): Swift.String;
    /**
     * Returns a localized string for a specified variant code.
     * @paramLabel forLanguageCode
     */
    localizedString(forLanguageCode: Swift.String): Swift.String;
    /**
     * Returns a localized string for a specified variant code.
     * @paramLabel forRegionCode
     */
    localizedString(forRegionCode: Swift.String): Swift.String;
    /**
     * Returns a localized string for a specified variant code.
     * @paramLabel forScriptCode
     */
    localizedString(forScriptCode: Swift.String): Swift.String;
    /**
     * Returns a localized string for a specified variant code.
     * @paramLabel forVariantCode
     */
    localizedString(forVariantCode: Swift.String): Swift.String;
    /**
     * Returns a localized string for a specified variant code.
     * @paramLabel for
     */
    localizedString(_for: Foundation.Calendar.Identifier): Swift.String;
    /**
     * Returns a localized string for a specified variant code.
     * @paramLabel forCurrencyCode
     */
    localizedString(forCurrencyCode: Swift.String): Swift.String;
    /**
     * Returns a localized string for a specified variant code.
     * @paramLabel forCollationIdentifier
     */
    localizedString(forCollationIdentifier: Swift.String): Swift.String;
    /**
     * Returns a localized string for a specified variant code.
     * @paramLabel forCollatorIdentifier
     */
    localizedString(forCollatorIdentifier: Swift.String): Swift.String;
    /**
     * The identifier of the locale.
     */
    identifier: Swift.String
    /**
     * The language code of the locale, or 
 if has none.
     */
    languageCode: Swift.String
    /**
     * The region code of the locale, or 
 if it has none.
     */
    regionCode: Swift.String
    /**
     * The script code of the locale, or 
 if has none.
     */
    scriptCode: Swift.String
    /**
     * The variant code for the locale, or 
 if it has none.
     */
    variantCode: Swift.String
    /**
     * The exemplar character set for the locale, or 
 if has none.
     */
    exemplarCharacterSet: Foundation.CharacterSet
    /**
     * The calendar for the locale, or the Gregorian calendar as a fallback.
     */
    calendar: Foundation.Calendar
    /**
     * The collation identifier for the locale, or 
 if it has none.
     */
    collationIdentifier: Swift.String
    /**
     * A Boolean that is true if the locale uses the metric system.
     */
    usesMetricSystem: Swift.Bool
    /**
     * The decimal separator of the locale.
     */
    decimalSeparator: Swift.String
    /**
     * The grouping separator of the locale.
     */
    groupingSeparator: Swift.String
    /**
     * The currency symbol of the locale.
     */
    currencySymbol: Swift.String
    /**
     * The currency code of the locale.
     */
    currencyCode: Swift.String
    /**
     * The collator identifier of the locale.
     */
    collatorIdentifier: Swift.String
    /**
     * The quotation begin delimiter of the locale.
     */
    quotationBeginDelimiter: Swift.String
    /**
     * The quotation end delimiter of the locale.
     */
    quotationEndDelimiter: Swift.String
    /**
     * The alternate quotation begin delimiter of the locale.
     */
    alternateQuotationBeginDelimiter: Swift.String
    /**
     * The alternate quotation end delimiter of the locale.
     */
    alternateQuotationEndDelimiter: Swift.String
    /**
     * A list of available identifiers.
     */
    static availableIdentifiers: Swift.String[]
    /**
     * A list of available language codes.
     */
    static isoLanguageCodes: Swift.String[]
    /**
     * A list of available region codes.
     */
    static isoRegionCodes: Swift.String[]
    /**
     * A list of available currency codes.
     */
    static isoCurrencyCodes: Swift.String[]
    /**
     * A list of common currency codes.
     */
    static commonISOCurrencyCodes: Swift.String[]
    /**
     * A list of the user’s preferred languages.
     */
    static preferredLanguages: Swift.String[]
    /**
     * Returns a dictionary that splits an identifier into its component pieces.
     * @paramLabel fromIdentifier
     */
    static components(fromIdentifier: Swift.String): ;
    /**
     * Returns the locale identifier from a given Windows locale code, or 
 if it could not be converted.
     * @paramLabel fromComponents
     */
    static identifier(fromComponents: ): Swift.String;
    /**
     * Returns a canonical identifier from the given string.
     * @paramLabel from
     */
    static canonicalIdentifier(from: Swift.String): Swift.String;
    /**
     * Returns a canonical language identifier from the given string.
     * @paramLabel from
     */
    static canonicalLanguageIdentifier(from: Swift.String): Swift.String;
    /**
     * Returns the locale identifier from a given Windows locale code, or 
 if it could not be converted.
     * @paramLabel fromWindowsLocaleCode
     */
    static identifier(fromWindowsLocaleCode: Swift.Int): Swift.String;
    /**
     * Returns the Windows locale code from a given identifier, or 
 if it could not be converted.
     * @paramLabel fromIdentifier
     */
    static windowsLocaleCode(fromIdentifier: Swift.String): Swift.Int;
    /**
     * Returns the character direction for a specified language code.
     * @paramLabel forLanguage
     */
    static characterDirection(forLanguage: Swift.String): Foundation.NSLocale.LanguageDirection;
    /**
     * Returns the line direction for a specified language code.
     * @paramLabel forLanguage
     */
    static lineDirection(forLanguage: Swift.String): Foundation.NSLocale.LanguageDirection;
    /**
     * Hashes the essential components of this value by feeding them into the given hasher.
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * The computed hash value for the locale.
     */
    hashValue: Swift.Int
    /**
     * Creates a locale from the given language components.
     * @paramLabel components
     */
    constructor(components: Foundation.Locale.Components);
    /**
     * Creates a locale from the given language components.
     * @paramLabel languageComponents
     */
    constructor(languageComponents: Foundation.Locale.Language.Components);
    /**
     * Creates a locale from the given language components.
     * @paramLabel languageCode
     * @paramLabel script
     * @paramLabel languageRegion
     */
    constructor(languageCode: Foundation.Locale.LanguageCode, script: Foundation.Locale.Script, languageRegion: Foundation.Locale.Region);
    /**
     * The language of a locale.
     */
    language: Foundation.Locale.Language
    /**
     * Returns the locale identifier from a given Windows locale code, or 
 if it could not be converted.
     * @paramLabel _
     */
    identifier(param1: Foundation.Locale.IdentifierType): Swift.String;
    /**
     * The measurement system used by the locale, like metric or the US system.
     */
    measurementSystem: Foundation.Locale.MeasurementSystem
    /**
     * The currency used by the locale.
     */
    currency: Foundation.Locale.Currency
    /**
     * The numbering system used by the locale.
     */
    numberingSystem: Foundation.Locale.NumberingSystem
    /**
     * An array containing all the valid numbering systems for the locale.
     */
    availableNumberingSystems: Foundation.Locale.NumberingSystem[]
    /**
     * The first day of the week as represented by this locale.
     */
    firstDayOfWeek: Foundation.Locale.Weekday
    /**
     * The hour cycle used by the locale, like one-to-twelve or zero-to-twenty-three.
     */
    hourCycle: Foundation.Locale.HourCycle
    /**
     * The string sort order of the locale.
     */
    collation: Foundation.Locale.Collation
    /**
     * The region used by the locale.
     */
    region: Foundation.Locale.Region
    /**
     * The time zone associated with the locale, if any.
     */
    timeZone: Foundation.TimeZone
    /**
     * The optional subdivision of the region used by this locale.
     */
    subdivision: Foundation.Locale.Subdivision
    /**
     * An optional variant used by the locale.
     */
    variant: Foundation.Locale.Variant
    /**
     * Returns the locale identifier from a given Windows locale code, or 
 if it could not be converted.
     * @paramLabel _
     * @paramLabel from
     */
    static identifier(param1: Foundation.Locale.IdentifierType, from: Swift.String): Swift.String;
    /**
     * A mirror that reflects the locale.
     */
    customMirror: Swift.Mirror
    /**
     * A textual description of the locale.
     */
    description: Swift.String
    /**
     * A textual description of the locale suitable for debugging.
     */
    debugDescription: Swift.String
    /**
     * Creates a locale from the given language components.
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
    /**
     * Encodes this value into the given encoder.
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
}