import * as CoreFoundation from 'CoreFoundation';

export class CFDateFormatterKey{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: CoreFoundation.CFString);
    rawValue: CoreFoundation.CFString
    static isLenient: CoreFoundation.CFDateFormatterKey
    static timeZone: CoreFoundation.CFDateFormatterKey
    static calendarName: CoreFoundation.CFDateFormatterKey
    static defaultFormat: CoreFoundation.CFDateFormatterKey
    static twoDigitStartDate: CoreFoundation.CFDateFormatterKey
    static defaultDate: CoreFoundation.CFDateFormatterKey
    static calendar: CoreFoundation.CFDateFormatterKey
    static eraSymbols: CoreFoundation.CFDateFormatterKey
    static monthSymbols: CoreFoundation.CFDateFormatterKey
    static shortMonthSymbols: CoreFoundation.CFDateFormatterKey
    static weekdaySymbols: CoreFoundation.CFDateFormatterKey
    static shortWeekdaySymbols: CoreFoundation.CFDateFormatterKey
    static amSymbol: CoreFoundation.CFDateFormatterKey
    static pmSymbol: CoreFoundation.CFDateFormatterKey
    static longEraSymbols: CoreFoundation.CFDateFormatterKey
    static veryShortMonthSymbols: CoreFoundation.CFDateFormatterKey
    static standaloneMonthSymbols: CoreFoundation.CFDateFormatterKey
    static shortStandaloneMonthSymbols: CoreFoundation.CFDateFormatterKey
    static veryShortStandaloneMonthSymbols: CoreFoundation.CFDateFormatterKey
    static veryShortWeekdaySymbols: CoreFoundation.CFDateFormatterKey
    static standaloneWeekdaySymbols: CoreFoundation.CFDateFormatterKey
    static shortStandaloneWeekdaySymbols: CoreFoundation.CFDateFormatterKey
    static veryShortStandaloneWeekdaySymbols: CoreFoundation.CFDateFormatterKey
    static quarterSymbols: CoreFoundation.CFDateFormatterKey
    static shortQuarterSymbols: CoreFoundation.CFDateFormatterKey
    static standaloneQuarterSymbols: CoreFoundation.CFDateFormatterKey
    static shortStandaloneQuarterSymbols: CoreFoundation.CFDateFormatterKey
    static gregorianStartDate: CoreFoundation.CFDateFormatterKey
    static doesRelativeDateFormattingKey: CoreFoundation.CFDateFormatterKey
}