export * from "./MatchingPolicy"
export * from "./RepeatedTimePolicy"
export * from "./SearchDirection"
export * from "./Component"
export * from "./Identifier"

import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A definition of the relationships between calendar units and absolute points in time, providing features for calculation and comparison of dates.   
 */
export class Calendar{
    /**
     * The user’s current calendar.
     */
    static current: Foundation.Calendar
    /**
     * A calendar that tracks changes to user’s preferred calendar.
     */
    static autoupdatingCurrent: Foundation.Calendar
    /**
     * Creates a new calendar instance by decoding from the given decoder.
     * @paramLabel identifier
     */
    constructor(identifier: Foundation.Calendar.Identifier);
    /**
     * The identifier of the calendar.
     */
    identifier: Foundation.Calendar.Identifier
    /**
     * The locale of the calendar.
     */
    locale: Foundation.Locale
    /**
     * The time zone of the calendar.
     */
    timeZone: Foundation.TimeZone
    /**
     * The first day of the week for the calendar.
     */
    firstWeekday: Swift.Int
    /**
     * The number of minimum days in the first week.
     */
    minimumDaysInFirstWeek: Swift.Int
    /**
     * A list of eras in this calendar, localized to the Calendar’s 
.
     */
    eraSymbols: Swift.String[]
    /**
     * A list of longer-named eras in this calendar, localized to the Calendar’s 
.
     */
    longEraSymbols: Swift.String[]
    /**
     * A list of months in this calendar, localized to the Calendar’s 
.
     */
    monthSymbols: Swift.String[]
    /**
     * A list of shorter-named months in this calendar, localized to the Calendar’s 
.
     */
    shortMonthSymbols: Swift.String[]
    /**
     * A list of very-shortly-named months in this calendar, localized to the Calendar’s 
.
     */
    veryShortMonthSymbols: Swift.String[]
    /**
     * A list of standalone months in this calendar, localized to the Calendar’s 
.
     */
    standaloneMonthSymbols: Swift.String[]
    /**
     * A list of shorter-named standalone months in this calendar, localized to the Calendar’s 
.
     */
    shortStandaloneMonthSymbols: Swift.String[]
    /**
     * A list of very-shortly-named standalone months in this calendar, localized to the Calendar’s 
.
     */
    veryShortStandaloneMonthSymbols: Swift.String[]
    /**
     * A list of weekdays in this calendar, localized to the Calendar’s 
.
     */
    weekdaySymbols: Swift.String[]
    /**
     * A list of shorter-named weekdays in this calendar, localized to the Calendar’s 
.
     */
    shortWeekdaySymbols: Swift.String[]
    /**
     * A list of very-shortly-named weekdays in this calendar, localized to the Calendar’s 
.
     */
    veryShortWeekdaySymbols: Swift.String[]
    /**
     * A list of standalone weekday names in this calendar, localized to the Calendar’s 
.
     */
    standaloneWeekdaySymbols: Swift.String[]
    /**
     * A list of shorter-named standalone weekdays in this calendar, localized to the Calendar’s 
.
     */
    shortStandaloneWeekdaySymbols: Swift.String[]
    /**
     * A list of very-shortly-named weekdays in this calendar, localized to the Calendar’s 
.
     */
    veryShortStandaloneWeekdaySymbols: Swift.String[]
    /**
     * A list of quarter names in this calendar, localized to the Calendar’s 
.
     */
    quarterSymbols: Swift.String[]
    /**
     * A list of shorter-named quarters in this calendar, localized to the Calendar’s 
.
     */
    shortQuarterSymbols: Swift.String[]
    /**
     * A list of standalone quarter names in this calendar, localized to the Calendar’s 
.
     */
    standaloneQuarterSymbols: Swift.String[]
    /**
     * A list of shorter-named standalone quarters in this calendar, localized to the Calendar’s 
.
     */
    shortStandaloneQuarterSymbols: Swift.String[]
    /**
     * The symbol used to represent “AM”, localized to the Calendar’s 
.
     */
    amSymbol: Swift.String
    /**
     * The symbol used to represent “PM”, localized to the Calendar’s 
.
     */
    pmSymbol: Swift.String
    /**
     * Returns the minimum range limits of the values that a given component can take on.
     * @paramLabel of
     */
    minimumRange(of: Foundation.Calendar.Component): Swift.Range<Swift.Int>;
    /**
     * The maximum range limits of the values that a given component can take on.
     * @paramLabel of
     */
    maximumRange(of: Foundation.Calendar.Component): Swift.Range<Swift.Int>;
    /**
     * Returns the range of absolute time values that a smaller calendar component (such as a day) can take on in a larger calendar component (such as a month) that includes a specified absolute time.
     * @paramLabel of
     * @paramLabel in
     * @paramLabel for
     */
    range(of: Foundation.Calendar.Component, _in: Foundation.Calendar.Component, _for: Foundation.Date): Swift.Range<Swift.Int>;
    /**
     * Returns, via two inout parameters, the starting time and duration of a given calendar component that contains a given date.
     * @paramLabel of
     * @paramLabel start
     * @paramLabel interval
     * @paramLabel for
     */
    dateInterval(of: Foundation.Calendar.Component, start: Foundation.Date, interval: Swift.Double, _for: Foundation.Date): Swift.Bool;
    /**
     * Returns, via two inout parameters, the starting time and duration of a given calendar component that contains a given date.
     * @paramLabel of
     * @paramLabel for
     */
    dateInterval(of: Foundation.Calendar.Component, _for: Foundation.Date): Foundation.DateInterval;
    /**
     * Returns, for a given absolute time, the ordinal number of a smaller calendar component (such as a day) within a specified larger calendar component (such as a week).
     * @paramLabel of
     * @paramLabel in
     * @paramLabel for
     */
    ordinality(of: Foundation.Calendar.Component, _in: Foundation.Calendar.Component, _for: Foundation.Date): Swift.Int;
    /**
     * Returns a new 
 representing the date calculated by setting hour, minute, and second to a given time on a specified 
.
     * @paramLabel byAdding
     * @paramLabel to
     * @paramLabel wrappingComponents
     */
    date(byAdding: Foundation.DateComponents, to: Foundation.Date, wrappingComponents: Swift.Bool): Foundation.Date;
    /**
     * Returns a new 
 representing the date calculated by setting hour, minute, and second to a given time on a specified 
.
     * @paramLabel byAdding
     * @paramLabel value
     * @paramLabel to
     * @paramLabel wrappingComponents
     */
    date(byAdding: Foundation.Calendar.Component, value: Swift.Int, to: Foundation.Date, wrappingComponents: Swift.Bool): Foundation.Date;
    /**
     * Returns a new 
 representing the date calculated by setting hour, minute, and second to a given time on a specified 
.
     * @paramLabel from
     */
    date(from: Foundation.DateComponents): Foundation.Date;
    /**
     * Returns all the date components of a date, as if in a given time zone (instead of the 
 time zone).
     * @paramLabel _
     * @paramLabel from
     */
    dateComponents(param1: Swift.Set<Foundation.Calendar.Component>, from: Foundation.Date): Foundation.DateComponents;
    /**
     * Returns all the date components of a date, as if in a given time zone (instead of the 
 time zone).
     * @paramLabel in
     * @paramLabel from
     */
    dateComponents(_in: Foundation.TimeZone, from: Foundation.Date): Foundation.DateComponents;
    /**
     * Returns all the date components of a date, as if in a given time zone (instead of the 
 time zone).
     * @paramLabel _
     * @paramLabel from
     * @paramLabel to
     */
    dateComponents(param1: Swift.Set<Foundation.Calendar.Component>, from: Foundation.Date, to: Foundation.Date): Foundation.DateComponents;
    /**
     * Returns all the date components of a date, as if in a given time zone (instead of the 
 time zone).
     * @paramLabel _
     * @paramLabel from
     * @paramLabel to
     */
    dateComponents(param1: Swift.Set<Foundation.Calendar.Component>, from: Foundation.DateComponents, to: Foundation.DateComponents): Foundation.DateComponents;
    /**
     * Returns the value for one component of a date.
     * @paramLabel _
     * @paramLabel from
     */
    component(param1: Foundation.Calendar.Component, from: Foundation.Date): Swift.Int;
    /**
     * Returns the first moment of a given Date, as a Date.
     * @paramLabel for
     */
    startOfDay(_for: Foundation.Date): Foundation.Date;
    /**
     * Compares two dates down to the specified component.
     * @paramLabel _
     * @paramLabel to
     * @paramLabel toGranularity
     */
    compare(param1: Foundation.Date, to: Foundation.Date, toGranularity: Foundation.Calendar.Component): Foundation.ComparisonResult;
    /**
     * Returns a Boolean value indicating whether a date is within the same day as another date.
     * @paramLabel _
     * @paramLabel equalTo
     * @paramLabel toGranularity
     */
    isDate(param1: Foundation.Date, equalTo: Foundation.Date, toGranularity: Foundation.Calendar.Component): Swift.Bool;
    /**
     * Returns a Boolean value indicating whether a date is within the same day as another date.
     * @paramLabel _
     * @paramLabel inSameDayAs
     */
    isDate(param1: Foundation.Date, inSameDayAs: Foundation.Date): Swift.Bool;
    /**
     * Returns a Boolean value indicating whether the given date is within today.
     * @paramLabel _
     */
    isDateInToday(param1: Foundation.Date): Swift.Bool;
    /**
     * Returns a Boolean value indicating whether the given date is within yesterday.
     * @paramLabel _
     */
    isDateInYesterday(param1: Foundation.Date): Swift.Bool;
    /**
     * Returns a Boolean value indicating whether the given date is within tomorrow.
     * @paramLabel _
     */
    isDateInTomorrow(param1: Foundation.Date): Swift.Bool;
    /**
     * Returns a Boolean value indicating whether the given date is within a weekend period.
     * @paramLabel _
     */
    isDateInWeekend(param1: Foundation.Date): Swift.Bool;
    /**
     * Find the range of the weekend around the given date, returned via two by-reference parameters.
     * @paramLabel containing
     * @paramLabel start
     * @paramLabel interval
     */
    dateIntervalOfWeekend(containing: Foundation.Date, start: Foundation.Date, interval: Swift.Double): Swift.Bool;
    /**
     * Find the range of the weekend around the given date, returned via two by-reference parameters.
     * @paramLabel containing
     */
    dateIntervalOfWeekend(containing: Foundation.Date): Foundation.DateInterval;
    /**
     * Returns the range of the next weekend via two inout parameters. The weekend starts strictly after the given date.
     * @paramLabel startingAfter
     * @paramLabel start
     * @paramLabel interval
     * @paramLabel direction
     */
    nextWeekend(startingAfter: Foundation.Date, start: Foundation.Date, interval: Swift.Double, direction: Foundation.Calendar.SearchDirection): Swift.Bool;
    /**
     * Returns the range of the next weekend via two inout parameters. The weekend starts strictly after the given date.
     * @paramLabel startingAfter
     * @paramLabel direction
     */
    nextWeekend(startingAfter: Foundation.Date, direction: Foundation.Calendar.SearchDirection): Foundation.DateInterval;
    /**
     * Computes the dates which match (or most closely match) a given set of components, and calls the closure once for each of them, until the enumeration is stopped.
     * @paramLabel startingAfter
     * @paramLabel matching
     * @paramLabel matchingPolicy
     * @paramLabel repeatedTimePolicy
     * @paramLabel direction
     * @paramLabel using
     */
    enumerateDates(startingAfter: Foundation.Date, matching: Foundation.DateComponents, matchingPolicy: Foundation.Calendar.MatchingPolicy, repeatedTimePolicy: Foundation.Calendar.RepeatedTimePolicy, direction: Foundation.Calendar.SearchDirection, using: (param0: [Foundation.Date, Swift.Bool, Swift.Bool])=> void): void;
    /**
     * Computes the next date which matches (or most closely matches) a given set of components.
     * @paramLabel after
     * @paramLabel matching
     * @paramLabel matchingPolicy
     * @paramLabel repeatedTimePolicy
     * @paramLabel direction
     */
    nextDate(after: Foundation.Date, matching: Foundation.DateComponents, matchingPolicy: Foundation.Calendar.MatchingPolicy, repeatedTimePolicy: Foundation.Calendar.RepeatedTimePolicy, direction: Foundation.Calendar.SearchDirection): Foundation.Date;
    /**
     * Returns a new 
 representing the date calculated by setting hour, minute, and second to a given time on a specified 
.
     * @paramLabel bySetting
     * @paramLabel value
     * @paramLabel of
     */
    date(bySetting: Foundation.Calendar.Component, value: Swift.Int, of: Foundation.Date): Foundation.Date;
    /**
     * Returns a new 
 representing the date calculated by setting hour, minute, and second to a given time on a specified 
.
     * @paramLabel bySettingHour
     * @paramLabel minute
     * @paramLabel second
     * @paramLabel of
     * @paramLabel matchingPolicy
     * @paramLabel repeatedTimePolicy
     * @paramLabel direction
     */
    date(bySettingHour: Swift.Int, minute: Swift.Int, second: Swift.Int, of: Foundation.Date, matchingPolicy: Foundation.Calendar.MatchingPolicy, repeatedTimePolicy: Foundation.Calendar.RepeatedTimePolicy, direction: Foundation.Calendar.SearchDirection): Foundation.Date;
    /**
     * Returns a new 
 representing the date calculated by setting hour, minute, and second to a given time on a specified 
.
     * @paramLabel _
     * @paramLabel matchesComponents
     */
    date(param1: Foundation.Date, matchesComponents: Foundation.DateComponents): Swift.Bool;
    /**
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * The computed hash value for the calendar.
     */
    hashValue: Swift.Int
    /**
     * A textual description of the calendar.
     */
    description: Swift.String
    /**
     * A textual description of the locale suitable for debugging.
     */
    debugDescription: Swift.String
    /**
     * A mirror that reflects the calendar.
     */
    customMirror: Swift.Mirror
    /**
     * Creates a new calendar instance by decoding from the given decoder.
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
    /**
     * Encodes this calendar into the given encoder.
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
}