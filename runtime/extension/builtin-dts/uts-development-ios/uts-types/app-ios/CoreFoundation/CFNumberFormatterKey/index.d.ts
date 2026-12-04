import * as CoreFoundation from 'CoreFoundation';

export class CFNumberFormatterKey{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: CoreFoundation.CFString);
    rawValue: CoreFoundation.CFString
    static currencyCode: CoreFoundation.CFNumberFormatterKey
    static decimalSeparator: CoreFoundation.CFNumberFormatterKey
    static currencyDecimalSeparator: CoreFoundation.CFNumberFormatterKey
    static alwaysShowDecimalSeparator: CoreFoundation.CFNumberFormatterKey
    static groupingSeparator: CoreFoundation.CFNumberFormatterKey
    static useGroupingSeparator: CoreFoundation.CFNumberFormatterKey
    static percentSymbol: CoreFoundation.CFNumberFormatterKey
    static zeroSymbol: CoreFoundation.CFNumberFormatterKey
    static naNSymbol: CoreFoundation.CFNumberFormatterKey
    static infinitySymbol: CoreFoundation.CFNumberFormatterKey
    static minusSign: CoreFoundation.CFNumberFormatterKey
    static plusSign: CoreFoundation.CFNumberFormatterKey
    static currencySymbol: CoreFoundation.CFNumberFormatterKey
    static exponentSymbol: CoreFoundation.CFNumberFormatterKey
    static minIntegerDigits: CoreFoundation.CFNumberFormatterKey
    static maxIntegerDigits: CoreFoundation.CFNumberFormatterKey
    static minFractionDigits: CoreFoundation.CFNumberFormatterKey
    static maxFractionDigits: CoreFoundation.CFNumberFormatterKey
    static groupingSize: CoreFoundation.CFNumberFormatterKey
    static secondaryGroupingSize: CoreFoundation.CFNumberFormatterKey
    static roundingMode: CoreFoundation.CFNumberFormatterKey
    static roundingIncrement: CoreFoundation.CFNumberFormatterKey
    static formatWidth: CoreFoundation.CFNumberFormatterKey
    static paddingPosition: CoreFoundation.CFNumberFormatterKey
    static paddingCharacter: CoreFoundation.CFNumberFormatterKey
    static defaultFormat: CoreFoundation.CFNumberFormatterKey
    static multiplier: CoreFoundation.CFNumberFormatterKey
    static positivePrefix: CoreFoundation.CFNumberFormatterKey
    static positiveSuffix: CoreFoundation.CFNumberFormatterKey
    static negativePrefix: CoreFoundation.CFNumberFormatterKey
    static negativeSuffix: CoreFoundation.CFNumberFormatterKey
    static perMillSymbol: CoreFoundation.CFNumberFormatterKey
    static internationalCurrencySymbol: CoreFoundation.CFNumberFormatterKey
    static currencyGroupingSeparator: CoreFoundation.CFNumberFormatterKey
    static isLenient: CoreFoundation.CFNumberFormatterKey
    static useSignificantDigits: CoreFoundation.CFNumberFormatterKey
    static minSignificantDigits: CoreFoundation.CFNumberFormatterKey
    static maxSignificantDigits: CoreFoundation.CFNumberFormatterKey
}