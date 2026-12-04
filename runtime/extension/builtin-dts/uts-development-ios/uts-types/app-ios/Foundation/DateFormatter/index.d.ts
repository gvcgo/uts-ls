export * from "./Behavior"
export * from "./Style"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A formatter that converts between dates and their textual representations. 
 */
export class DateFormatter extends Foundation.Formatter{
    /**
     * The capitalization formatting context used when formatting a date.
     */
    formattingContext: Foundation.Formatter.Context
    /**
     * Returns by reference a date representation of a specified string and its date range, as well as a Boolean value that indicates whether the system can parse the string.
     * @paramLabel _
     * @paramLabel for
     * @paramLabel range
     */
    getObjectValue(param1: Swift.AutoreleasingUnsafeMutablePointer, _for: Swift.String, range: Swift.UnsafeMutablePointer<Foundation._NSRange>): void;
    /**
     * Returns a string representation of a specified date that the system formats using the receiver’s current settings.
     * @paramLabel from
     */
    string(from: Foundation.Date): Swift.String;
    /**
     * Returns a date representation of a specified string that the system interprets using the receiver’s current settings.
     * @paramLabel from
     */
    date(from: Swift.String): Foundation.Date;
    /**
     * Returns a string representation of a specified date, that the system formats for the current locale using the specified date and time styles.
     * @paramLabel from
     * @paramLabel dateStyle
     * @paramLabel timeStyle
     */
    static localizedString(from: Foundation.Date, dateStyle: Foundation.DateFormatter.Style, timeStyle: Foundation.DateFormatter.Style): Swift.String;
    /**
     * Returns a localized date format string representing the given date format components arranged appropriately for the specified locale.
     * @paramLabel fromTemplate
     * @paramLabel options
     * @paramLabel locale
     */
    static dateFormat(fromTemplate: Swift.String, options: Swift.Int, locale: Foundation.Locale): Swift.String;
    /**
     * Returns the default formatting behavior for instances of the class.
     */
    static defaultFormatterBehavior: Foundation.DateFormatter.Behavior
    /**
     * Sets the date format from a template using the specified locale for the receiver.
     * @paramLabel _
     */
    setLocalizedDateFormatFromTemplate(param1: Swift.String): void;
    /**
     * The date format string used by the receiver.
     */
    dateFormat: Swift.String
    /**
     * The date style of the receiver.
     */
    dateStyle: Foundation.DateFormatter.Style
    /**
     * The time style of the receiver.
     */
    timeStyle: Foundation.DateFormatter.Style
    /**
     * The locale for the receiver.
     */
    locale: Foundation.Locale
    /**
     * Indicates whether the formatter generates the deprecated calendar date type.
     */
    generatesCalendarDates: Swift.Bool
    /**
     * The formatter behavior for the receiver.
     */
    formatterBehavior: Foundation.DateFormatter.Behavior
    /**
     * The time zone for the receiver.
     */
    timeZone: Foundation.TimeZone
    /**
     * The calendar for the receiver.
     */
    calendar: Foundation.Calendar
    /**
     * A Boolean value that indicates whether the receiver uses heuristics when parsing a string.
     */
    isLenient: Swift.Bool
    /**
     * The earliest date that can be denoted by a two-digit year specifier.
     */
    twoDigitStartDate: Foundation.Date
    /**
     * The default date for the receiver.
     */
    defaultDate: Foundation.Date
    /**
     * The era symbols for the receiver.
     */
    eraSymbols: 
    /**
     * The month symbols for the receiver.
     */
    monthSymbols: 
    /**
     * The array of short month symbols for the receiver.
     */
    shortMonthSymbols: 
    /**
     * The array of weekday symbols for the receiver.
     */
    weekdaySymbols: 
    /**
     * The array of short weekday symbols for the receiver.
     */
    shortWeekdaySymbols: 
    /**
     * The AM symbol for the receiver.
     */
    amSymbol: Swift.String
    /**
     * The PM symbol for the receiver.
     */
    pmSymbol: Swift.String
    /**
     * The long era symbols for the receiver
     */
    longEraSymbols: 
    /**
     * The very short month symbols for the receiver.
     */
    veryShortMonthSymbols: 
    /**
     * The standalone month symbols for the receiver.
     */
    standaloneMonthSymbols: 
    /**
     * The short standalone month symbols for the receiver.
     */
    shortStandaloneMonthSymbols: 
    /**
     * The very short month symbols for the receiver.
     */
    veryShortStandaloneMonthSymbols: 
    /**
     * The array of very short weekday symbols for the receiver.
     */
    veryShortWeekdaySymbols: 
    /**
     * The array of standalone weekday symbols for the receiver.
     */
    standaloneWeekdaySymbols: 
    /**
     * The array of short standalone weekday symbols for the receiver.
     */
    shortStandaloneWeekdaySymbols: 
    /**
     * The array of very short standalone weekday symbols for the receiver.
     */
    veryShortStandaloneWeekdaySymbols: 
    /**
     * The quarter symbols for the receiver.
     */
    quarterSymbols: 
    /**
     * The short quarter symbols for the receiver.
     */
    shortQuarterSymbols: 
    /**
     * The standalone quarter symbols for the receiver.
     */
    standaloneQuarterSymbols: 
    /**
     * The short standalone quarter symbols for the receiver.
     */
    shortStandaloneQuarterSymbols: 
    /**
     * The start date of the Gregorian calendar for the receiver.
     */
    gregorianStartDate: Foundation.Date
    /**
     * A Boolean value that indicates whether the receiver uses phrases such as “today” and “tomorrow” for the date component.
     */
    doesRelativeDateFormatting: Swift.Bool
    constructor();
}