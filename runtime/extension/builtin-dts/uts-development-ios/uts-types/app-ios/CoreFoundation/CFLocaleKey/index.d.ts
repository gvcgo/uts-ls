import * as CoreFoundation from 'CoreFoundation';

export class CFLocaleKey{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: CoreFoundation.CFString);
    rawValue: CoreFoundation.CFString
    static identifier: CoreFoundation.CFLocaleKey
    static languageCode: CoreFoundation.CFLocaleKey
    static countryCode: CoreFoundation.CFLocaleKey
    static scriptCode: CoreFoundation.CFLocaleKey
    static variantCode: CoreFoundation.CFLocaleKey
    static exemplarCharacterSet: CoreFoundation.CFLocaleKey
    static calendarIdentifier: CoreFoundation.CFLocaleKey
    static calendar: CoreFoundation.CFLocaleKey
    static collationIdentifier: CoreFoundation.CFLocaleKey
    static usesMetricSystem: CoreFoundation.CFLocaleKey
    static measurementSystem: CoreFoundation.CFLocaleKey
    static decimalSeparator: CoreFoundation.CFLocaleKey
    static groupingSeparator: CoreFoundation.CFLocaleKey
    static currencySymbol: CoreFoundation.CFLocaleKey
    static currencyCode: CoreFoundation.CFLocaleKey
    static collatorIdentifier: CoreFoundation.CFLocaleKey
    static quotationBeginDelimiterKey: CoreFoundation.CFLocaleKey
    static quotationEndDelimiterKey: CoreFoundation.CFLocaleKey
    static alternateQuotationBeginDelimiterKey: CoreFoundation.CFLocaleKey
    static alternateQuotationEndDelimiterKey: CoreFoundation.CFLocaleKey
}