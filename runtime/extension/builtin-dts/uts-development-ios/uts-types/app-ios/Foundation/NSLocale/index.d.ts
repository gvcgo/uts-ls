export * from "./LanguageDirection"
export * from "./Key"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An object representing information about linguistic, cultural, and technological conventions that bridges to 
; use 
 when you need reference semantics or other Foundation-specific behavior.
 */
export class NSLocale extends ObjectiveC.NSObject{
    /**
     * Returns the value of the component corresponding to the specified key.
     * @paramLabel forKey
     */
    object(forKey: Foundation.NSLocale.Key): any;
    /**
     * Returns the display name for the given locale component value.
     * @paramLabel forKey
     * @paramLabel value
     */
    displayName(forKey: Foundation.NSLocale.Key, value: any): Swift.String;
    /**
     * Returns a locale initialized from data in the given unarchiver.
     * @paramLabel localeIdentifier
     */
    constructor(localeIdentifier: Swift.String);
    /**
     * Returns a locale initialized from data in the given unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Returns a locale initialized from data in the given unarchiver.
     */
    constructor();
    /**
     * A notification that indicates that the user’s locale changed.
     */
    static currentLocaleDidChangeNotification: Foundation.NSNotification.Name
    /**
     * The identifier for the locale.
     */
    localeIdentifier: Swift.String
    /**
     * Returns the localized string for the specified calendar identifier.
     * @paramLabel forLocaleIdentifier
     */
    localizedString(forLocaleIdentifier: Swift.String): Swift.String;
    /**
     * The language code for the locale.
     */
    languageCode: Swift.String
    /**
     * Returns the localized string for the specified calendar identifier.
     * @paramLabel forLanguageCode
     */
    localizedString(forLanguageCode: Swift.String): Swift.String;
    /**
     * The country or region code for the locale.
     */
    countryCode: Swift.String
    /**
     * Returns the localized string for the specified calendar identifier.
     * @paramLabel forCountryCode
     */
    localizedString(forCountryCode: Swift.String): Swift.String;
    /**
     * The script code for the locale.
     */
    scriptCode: Swift.String
    /**
     * Returns the localized string for the specified calendar identifier.
     * @paramLabel forScriptCode
     */
    localizedString(forScriptCode: Swift.String): Swift.String;
    /**
     * The variant code for the locale.
     */
    variantCode: Swift.String
    /**
     * Returns the localized string for the specified calendar identifier.
     * @paramLabel forVariantCode
     */
    localizedString(forVariantCode: Swift.String): Swift.String;
    /**
     * The exemplar character set for the locale.
     */
    exemplarCharacterSet: Foundation.CharacterSet
    /**
     * The calendar identifier for the locale.
     */
    calendarIdentifier: Swift.String
    /**
     * Returns the localized string for the specified calendar identifier.
     * @paramLabel forCalendarIdentifier
     */
    localizedString(forCalendarIdentifier: Swift.String): Swift.String;
    /**
     * The collation identifier for the locale.
     */
    collationIdentifier: Swift.String
    /**
     * Returns the localized string for the specified calendar identifier.
     * @paramLabel forCollationIdentifier
     */
    localizedString(forCollationIdentifier: Swift.String): Swift.String;
    /**
     * A Boolean value that indicates whether the locale uses the metric system.
     */
    usesMetricSystem: Swift.Bool
    /**
     * The decimal separator for the locale.
     */
    decimalSeparator: Swift.String
    /**
     * The grouping separator for the locale.
     */
    groupingSeparator: Swift.String
    /**
     * The currency symbol for the locale.
     */
    currencySymbol: Swift.String
    /**
     * The currency code for the locale.
     */
    currencyCode: Swift.String
    /**
     * Returns the localized string for the specified calendar identifier.
     * @paramLabel forCurrencyCode
     */
    localizedString(forCurrencyCode: Swift.String): Swift.String;
    /**
     * The collator identifier for the locale.
     */
    collatorIdentifier: Swift.String
    /**
     * Returns the localized string for the specified calendar identifier.
     * @paramLabel forCollatorIdentifier
     */
    localizedString(forCollatorIdentifier: Swift.String): Swift.String;
    /**
     * The begin quotation symbol for the locale.
     */
    quotationBeginDelimiter: Swift.String
    /**
     * The end quotation symbol for the locale.
     */
    quotationEndDelimiter: Swift.String
    /**
     * The alternate begin quotation symbol for the locale.
     */
    alternateQuotationBeginDelimiter: Swift.String
    /**
     * The alternate end quotation symbol for the locale.
     */
    alternateQuotationEndDelimiter: Swift.String
    /**
     * A locale which tracks the user’s current preferences.
     */
    static autoupdatingCurrent: Foundation.Locale
    /**
     * A locale representing the user's region settings at the time the property is read.
     */
    static current: Foundation.Locale
    /**
     * A locale representing the generic root values with little localization.
     */
    static system: Foundation.Locale
    /**
     * The list of locale identifiers available on the system.
     */
    static availableLocaleIdentifiers: Swift.String[]
    /**
     * The list of known language codes.
     */
    static isoLanguageCodes: Swift.String[]
    /**
     * The list of known country or region codes.
     */
    static isoCountryCodes: Swift.String[]
    /**
     * The list of known currency codes.
     */
    static isoCurrencyCodes: Swift.String[]
    /**
     * A list of commonly encountered currency codes.
     */
    static commonISOCurrencyCodes: Swift.String[]
    /**
     * An ordered list of the user's preferred languages.
     */
    static preferredLanguages: Swift.String[]
    /**
     * Returns a dictionary that is the result of parsing a locale ID.
     * @paramLabel fromLocaleIdentifier
     */
    static components(fromLocaleIdentifier: Swift.String): ;
    /**
     * Returns a locale identifier from a Windows locale code.
     * @paramLabel fromComponents
     */
    static localeIdentifier(fromComponents: ): Swift.String;
    /**
     * Returns the canonical identifier for a given locale identification string.
     * @paramLabel from
     */
    static canonicalLocaleIdentifier(from: Swift.String): Swift.String;
    /**
     * Returns a canonical language identifier by mapping an arbitrary locale identification string to the canonical identifier.
     * @paramLabel from
     */
    static canonicalLanguageIdentifier(from: Swift.String): Swift.String;
    /**
     * Returns a locale identifier from a Windows locale code.
     * @paramLabel fromWindowsLocaleCode
     */
    static localeIdentifier(fromWindowsLocaleCode: Swift.UInt32): Swift.String;
    /**
     * Returns a Window locale code from the locale identifier.
     * @paramLabel fromLocaleIdentifier
     */
    static windowsLocaleCode(fromLocaleIdentifier: Swift.String): Swift.UInt32;
    /**
     * Returns the direction of the sequence of characters in a line for the specified ISO language code.
     * @paramLabel forLanguage
     */
    static characterDirection(forLanguage: Swift.String): Foundation.NSLocale.LanguageDirection;
    /**
     * Returns the direction of the sequence of lines for the specified ISO language code.
     * @paramLabel forLanguage
     */
    static lineDirection(forLanguage: Swift.String): Foundation.NSLocale.LanguageDirection;
}