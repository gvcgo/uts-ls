export * from "./Options"
export * from "./Unit"
export * from "./Identifier"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An encapsulation of calendar information and calculations that bridges to 
; use 
 when you need reference semantics or other Foundation-specific behavior. 
 */
export class NSCalendar extends ObjectiveC.NSObject{
    /**
     * The user’s current calendar.
     */
    static current: Foundation.Calendar
    /**
     * A calendar that tracks changes to user’s preferred calendar.
     */
    static autoupdatingCurrent: Foundation.Calendar
    /**
     * Initializes a calendar according to a given identifier.
     * @paramLabel identifier
     */
    constructor(identifier: Foundation.NSCalendar.Identifier);
    /**
     * Initializes a calendar according to a given identifier.
     * @paramLabel calendarIdentifier
     */
    constructor(calendarIdentifier: Foundation.NSCalendar.Identifier);
    /**
     * An identifier for the calendar.
     */
    calendarIdentifier: Foundation.NSCalendar.Identifier
    /**
     * The locale of the receiver.
     */
    locale: Foundation.Locale
    /**
     * The time zone for the calendar.
     */
    timeZone: Foundation.TimeZone
    /**
     * The index of the first weekday of the receiver.
     */
    firstWeekday: Swift.Int
    /**
     * The minimum number of days in the first week of the receiver.
     */
    minimumDaysInFirstWeek: Swift.Int
    /**
     * A list of era symbols for this calendar.
     */
    eraSymbols: Swift.String[]
    /**
     * A list of long era symbols for this calendar.
     */
    longEraSymbols: Swift.String[]
    /**
     * A list of month symbols for this calendar.
     */
    monthSymbols: Swift.String[]
    /**
     * A list of short month symbols for this calendar.
     */
    shortMonthSymbols: Swift.String[]
    /**
     * A list of very short month symbols for this calendar.
     */
    veryShortMonthSymbols: Swift.String[]
    /**
     * A list of standalone month symbols for this calendar.
     */
    standaloneMonthSymbols: Swift.String[]
    /**
     * A list of short standalone month symbols for this calendar.
     */
    shortStandaloneMonthSymbols: Swift.String[]
    /**
     * A list of very short month symbols for this calendar.
     */
    veryShortStandaloneMonthSymbols: Swift.String[]
    /**
     * A list of weekdays in this calendar.
     */
    weekdaySymbols: Swift.String[]
    /**
     * A list of shorter-named weekdays in this calendar.
     */
    shortWeekdaySymbols: Swift.String[]
    /**
     * A list of very-shortly-named weekdays in this calendar.
     */
    veryShortWeekdaySymbols: Swift.String[]
    /**
     * A list of standalone weekday symbols for this calendar.
     */
    standaloneWeekdaySymbols: Swift.String[]
    /**
     * A list of short standalone weekday symbols for this calendar.
     */
    shortStandaloneWeekdaySymbols: Swift.String[]
    /**
     * A list of very short standalone weekday symbols for this calendar.
     */
    veryShortStandaloneWeekdaySymbols: Swift.String[]
    /**
     * A list of quarter symbols for this calendar.
     */
    quarterSymbols: Swift.String[]
    /**
     * A list of short quarter symbols for this calendar.
     */
    shortQuarterSymbols: Swift.String[]
    /**
     * A list of standalone quarter symbols for this calendar.
     */
    standaloneQuarterSymbols: Swift.String[]
    /**
     * A list of short standalone quarter symbols for this calendar.
     */
    shortStandaloneQuarterSymbols: Swift.String[]
    /**
     * The symbol used to represent “AM” for this calendar.
     */
    amSymbol: Swift.String
    /**
     * The symbol used to represent “PM” for this calendar.
     */
    pmSymbol: Swift.String
    /**
     * Returns the minimum range limits of the values that a given unit can take on.
     * @paramLabel of
     */
    minimumRange(of: Foundation.NSCalendar.Unit): Foundation._NSRange;
    /**
     * Returns the maximum range limits of the values that a given unit can take on.
     * @paramLabel of
     */
    maximumRange(of: Foundation.NSCalendar.Unit): Foundation._NSRange;
    /**
     * Returns whether a given date falls within a weekend period, and if so, returns by reference the start date and time interval of the weekend range.
     * @paramLabel of
     * @paramLabel in
     * @paramLabel for
     */
    range(of: Foundation.NSCalendar.Unit, _in: Foundation.NSCalendar.Unit, _for: Foundation.Date): Foundation._NSRange;
    /**
     * Returns, for a given absolute time, the ordinal number of a smaller calendar unit (such as a day) within a specified larger calendar unit (such as a week).
     * @paramLabel of
     * @paramLabel in
     * @paramLabel for
     */
    ordinality(of: Foundation.NSCalendar.Unit, _in: Foundation.NSCalendar.Unit, _for: Foundation.Date): Swift.Int;
    /**
     * Returns whether a given date falls within a weekend period, and if so, returns by reference the start date and time interval of the weekend range.
     * @paramLabel of
     * @paramLabel start
     * @paramLabel interval
     * @paramLabel for
     */
    range(of: Foundation.NSCalendar.Unit, start: Swift.AutoreleasingUnsafeMutablePointer, interval: Swift.UnsafeMutablePointer<Swift.Double>, _for: Foundation.Date): Swift.Bool;
    /**
     * Returns a new date created with the given components base on a week-of-year value.
     * @paramLabel from
     */
    date(from: Foundation.DateComponents): Foundation.Date;
    /**
     * Returns all the date components of a date, as if in a given time zone (instead of the receiving calendar’s time zone).
     * @paramLabel _
     * @paramLabel from
     */
    components(param1: Foundation.NSCalendar.Unit, from: Foundation.Date): Foundation.DateComponents;
    /**
     * Returns a new date created with the given components base on a week-of-year value.
     * @paramLabel byAdding
     * @paramLabel to
     * @paramLabel options
     */
    date(byAdding: Foundation.DateComponents, to: Foundation.Date, options: Foundation.NSCalendar.Options): Foundation.Date;
    /**
     * Returns all the date components of a date, as if in a given time zone (instead of the receiving calendar’s time zone).
     * @paramLabel _
     * @paramLabel from
     * @paramLabel to
     * @paramLabel options
     */
    components(param1: Foundation.NSCalendar.Unit, from: Foundation.Date, to: Foundation.Date, options: Foundation.NSCalendar.Options): Foundation.DateComponents;
    /**
     * Returns by reference the era, year, week of year, and weekday component values for a given date.
     * @paramLabel _
     * @paramLabel year
     * @paramLabel month
     * @paramLabel day
     * @paramLabel from
     */
    getEra(param1: Swift.UnsafeMutablePointer<Swift.Int>, year: Swift.UnsafeMutablePointer<Swift.Int>, month: Swift.UnsafeMutablePointer<Swift.Int>, day: Swift.UnsafeMutablePointer<Swift.Int>, from: Foundation.Date): void;
    /**
     * Returns by reference the era, year, week of year, and weekday component values for a given date.
     * @paramLabel _
     * @paramLabel yearForWeekOfYear
     * @paramLabel weekOfYear
     * @paramLabel weekday
     * @paramLabel from
     */
    getEra(param1: Swift.UnsafeMutablePointer<Swift.Int>, yearForWeekOfYear: Swift.UnsafeMutablePointer<Swift.Int>, weekOfYear: Swift.UnsafeMutablePointer<Swift.Int>, weekday: Swift.UnsafeMutablePointer<Swift.Int>, from: Foundation.Date): void;
    /**
     * Returns by reference the hour, minute, second, and nanosecond component values for a given date.
     * @paramLabel _
     * @paramLabel minute
     * @paramLabel second
     * @paramLabel nanosecond
     * @paramLabel from
     */
    getHour(param1: Swift.UnsafeMutablePointer<Swift.Int>, minute: Swift.UnsafeMutablePointer<Swift.Int>, second: Swift.UnsafeMutablePointer<Swift.Int>, nanosecond: Swift.UnsafeMutablePointer<Swift.Int>, from: Foundation.Date): void;
    /**
     * Returns the specified date component from a given date.
     * @paramLabel _
     * @paramLabel from
     */
    component(param1: Foundation.NSCalendar.Unit, from: Foundation.Date): Swift.Int;
    /**
     * Returns a new date created with the given components base on a week-of-year value.
     * @paramLabel era
     * @paramLabel year
     * @paramLabel month
     * @paramLabel day
     * @paramLabel hour
     * @paramLabel minute
     * @paramLabel second
     * @paramLabel nanosecond
     */
    date(era: Swift.Int, year: Swift.Int, month: Swift.Int, day: Swift.Int, hour: Swift.Int, minute: Swift.Int, second: Swift.Int, nanosecond: Swift.Int): Foundation.Date;
    /**
     * Returns a new date created with the given components base on a week-of-year value.
     * @paramLabel era
     * @paramLabel yearForWeekOfYear
     * @paramLabel weekOfYear
     * @paramLabel weekday
     * @paramLabel hour
     * @paramLabel minute
     * @paramLabel second
     * @paramLabel nanosecond
     */
    date(era: Swift.Int, yearForWeekOfYear: Swift.Int, weekOfYear: Swift.Int, weekday: Swift.Int, hour: Swift.Int, minute: Swift.Int, second: Swift.Int, nanosecond: Swift.Int): Foundation.Date;
    /**
     * Returns the first moment of a given date as a date instance.
     * @paramLabel for
     */
    startOfDay(_for: Foundation.Date): Foundation.Date;
    /**
     * Returns all the date components of a date, as if in a given time zone (instead of the receiving calendar’s time zone).
     * @paramLabel in
     * @paramLabel from
     */
    components(_in: Foundation.TimeZone, from: Foundation.Date): Foundation.DateComponents;
    /**
     * Indicates the ordering of two given dates based on their components down to a given unit granularity.
     * @paramLabel _
     * @paramLabel to
     * @paramLabel toUnitGranularity
     */
    compare(param1: Foundation.Date, to: Foundation.Date, toUnitGranularity: Foundation.NSCalendar.Unit): Foundation.ComparisonResult;
    /**
     * Indicates whether two dates are in the same day.
     * @paramLabel _
     * @paramLabel equalTo
     * @paramLabel toUnitGranularity
     */
    isDate(param1: Foundation.Date, equalTo: Foundation.Date, toUnitGranularity: Foundation.NSCalendar.Unit): Swift.Bool;
    /**
     * Indicates whether two dates are in the same day.
     * @paramLabel _
     * @paramLabel inSameDayAs
     */
    isDate(param1: Foundation.Date, inSameDayAs: Foundation.Date): Swift.Bool;
    /**
     * Indicates whether the given date is in “today.”
     * @paramLabel _
     */
    isDateInToday(param1: Foundation.Date): Swift.Bool;
    /**
     * Indicates whether the given date is in “yesterday.”
     * @paramLabel _
     */
    isDateInYesterday(param1: Foundation.Date): Swift.Bool;
    /**
     * Indicates whether the given date is in “tomorrow.”
     * @paramLabel _
     */
    isDateInTomorrow(param1: Foundation.Date): Swift.Bool;
    /**
     * Indicates whether a given date falls within a weekend period, as defined by the calendar and the calendar's locale.
     * @paramLabel _
     */
    isDateInWeekend(param1: Foundation.Date): Swift.Bool;
    /**
     * Returns whether a given date falls within a weekend period, and if so, returns by reference the start date and time interval of the weekend range.
     * @paramLabel ofWeekendStart
     * @paramLabel interval
     * @paramLabel containing
     */
    range(ofWeekendStart: Swift.AutoreleasingUnsafeMutablePointer, interval: Swift.UnsafeMutablePointer<Swift.Double>, containing: Foundation.Date): Swift.Bool;
    /**
     * Returns by reference the starting date and time interval range of the next weekend period after a given date.
     * @paramLabel _
     * @paramLabel interval
     * @paramLabel options
     * @paramLabel after
     */
    nextWeekendStart(param1: Swift.AutoreleasingUnsafeMutablePointer, interval: Swift.UnsafeMutablePointer<Swift.Double>, options: Foundation.NSCalendar.Options, after: Foundation.Date): Swift.Bool;
    /**
     * Returns all the date components of a date, as if in a given time zone (instead of the receiving calendar’s time zone).
     * @paramLabel _
     * @paramLabel from
     * @paramLabel to
     * @paramLabel options
     */
    components(param1: Foundation.NSCalendar.Unit, from: Foundation.DateComponents, to: Foundation.DateComponents, options: Foundation.NSCalendar.Options): Foundation.DateComponents;
    /**
     * Returns a new date created with the given components base on a week-of-year value.
     * @paramLabel byAdding
     * @paramLabel value
     * @paramLabel to
     * @paramLabel options
     */
    date(byAdding: Foundation.NSCalendar.Unit, value: Swift.Int, to: Foundation.Date, options: Foundation.NSCalendar.Options): Foundation.Date;
    /**
     * Computes the dates that match (or most closely match) a given set of components, and calls the block once for each of them, until the enumeration is stopped.
     * @paramLabel startingAfter
     * @paramLabel matching
     * @paramLabel options
     * @paramLabel using
     */
    enumerateDates(startingAfter: Foundation.Date, matching: Foundation.DateComponents, options: Foundation.NSCalendar.Options, using: (param0: [Foundation.Date, Swift.Bool, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> void): void;
    /**
     * Returns the next date after a given date matching the given calendar unit value.
     * @paramLabel after
     * @paramLabel matching
     * @paramLabel options
     */
    nextDate(after: Foundation.Date, matching: Foundation.DateComponents, options: Foundation.NSCalendar.Options): Foundation.Date;
    /**
     * Returns the next date after a given date matching the given calendar unit value.
     * @paramLabel after
     * @paramLabel matching
     * @paramLabel value
     * @paramLabel options
     */
    nextDate(after: Foundation.Date, matching: Foundation.NSCalendar.Unit, value: Swift.Int, options: Foundation.NSCalendar.Options): Foundation.Date;
    /**
     * Returns the next date after a given date matching the given calendar unit value.
     * @paramLabel after
     * @paramLabel matchingHour
     * @paramLabel minute
     * @paramLabel second
     * @paramLabel options
     */
    nextDate(after: Foundation.Date, matchingHour: Swift.Int, minute: Swift.Int, second: Swift.Int, options: Foundation.NSCalendar.Options): Foundation.Date;
    /**
     * Returns a new date created with the given components base on a week-of-year value.
     * @paramLabel bySettingUnit
     * @paramLabel value
     * @paramLabel of
     * @paramLabel options
     */
    date(bySettingUnit: Foundation.NSCalendar.Unit, value: Swift.Int, of: Foundation.Date, options: Foundation.NSCalendar.Options): Foundation.Date;
    /**
     * Returns a new date created with the given components base on a week-of-year value.
     * @paramLabel bySettingHour
     * @paramLabel minute
     * @paramLabel second
     * @paramLabel of
     * @paramLabel options
     */
    date(bySettingHour: Swift.Int, minute: Swift.Int, second: Swift.Int, of: Foundation.Date, options: Foundation.NSCalendar.Options): Foundation.Date;
    /**
     * Returns a new date created with the given components base on a week-of-year value.
     * @paramLabel _
     * @paramLabel matchesComponents
     */
    date(param1: Foundation.Date, matchesComponents: Foundation.DateComponents): Swift.Bool;
}