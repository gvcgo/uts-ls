import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A date or time specified in terms of units (such as year, month, day, hour, and minute) to be evaluated in a calendar system and time zone. 
 */
export class DateComponents{
    /**
     * Initializes a date components value, optionally specifying values for its fields.
     * @paramLabel calendar
     * @paramLabel timeZone
     * @paramLabel era
     * @paramLabel year
     * @paramLabel month
     * @paramLabel day
     * @paramLabel hour
     * @paramLabel minute
     * @paramLabel second
     * @paramLabel nanosecond
     * @paramLabel weekday
     * @paramLabel weekdayOrdinal
     * @paramLabel quarter
     * @paramLabel weekOfMonth
     * @paramLabel weekOfYear
     * @paramLabel yearForWeekOfYear
     */
    constructor(calendar: Foundation.Calendar, timeZone: Foundation.TimeZone, era: Swift.Int, year: Swift.Int, month: Swift.Int, day: Swift.Int, hour: Swift.Int, minute: Swift.Int, second: Swift.Int, nanosecond: Swift.Int, weekday: Swift.Int, weekdayOrdinal: Swift.Int, quarter: Swift.Int, weekOfMonth: Swift.Int, weekOfYear: Swift.Int, yearForWeekOfYear: Swift.Int);
    /**
     * The calendar used to interpret the other values in this structure.
     */
    calendar: Foundation.Calendar
    /**
     * A time zone.
     */
    timeZone: Foundation.TimeZone
    /**
     * An era or count of eras.
     */
    era: Swift.Int
    /**
     * A year or count of years.
     */
    year: Swift.Int
    /**
     * A month or count of months.
     */
    month: Swift.Int
    /**
     * A day or count of days.
     */
    day: Swift.Int
    /**
     * An hour or count of hours.
     */
    hour: Swift.Int
    /**
     * A minute or count of minutes.
     */
    minute: Swift.Int
    /**
     * A second or count of seconds.
     */
    second: Swift.Int
    /**
     * A nanosecond or count of nanoseconds.
     */
    nanosecond: Swift.Int
    /**
     * A weekday or count of weekdays.
     */
    weekday: Swift.Int
    /**
     * A weekday ordinal or count of weekday ordinals. 
     */
    weekdayOrdinal: Swift.Int
    /**
     * A quarter or count of quarters.
     */
    quarter: Swift.Int
    /**
     * A week of the month or a count of weeks of the month.
     */
    weekOfMonth: Swift.Int
    /**
     * A week of the year or count of the weeks of the year.
     */
    weekOfYear: Swift.Int
    /**
     * The year corresponding to a week-counting week.
     */
    yearForWeekOfYear: Swift.Int
    /**
     * Set to true if these components represent a leap month.
     */
    isLeapMonth: Swift.Bool
    /**
     * The date calculated from the current components using the stored calendar.
     */
    date: Foundation.Date
    /**
     * Set the value of one of the properties, using an enumeration value instead of a property name.
     * @paramLabel _
     * @paramLabel for
     */
    setValue(param1: Swift.Int, _for: Foundation.Calendar.Component): void;
    /**
     * Returns the value of one of the properties, using an enumeration value instead of a property name.
     * @paramLabel for
     */
    value(_for: Foundation.Calendar.Component): Swift.Int;
    /**
     * Indicates whether the current combination of properties represents a date which exists in the current calendar.
     */
    isValidDate: Swift.Bool
    /**
     * Indicates whether the current combination of properties represents a date which exists in the specified calendar.
     * @paramLabel in
     */
    isValidDate(_in: Foundation.Calendar): Swift.Bool;
    /**
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * The computed hash value of the date.
     */
    hashValue: Swift.Int
    /**
     * A textual description of the date components.
     */
    description: Swift.String
    /**
     * A textual description of the date components suitable for debugging.
     */
    debugDescription: Swift.String
    /**
     * A mirror that reflects the date.
     */
    customMirror: Swift.Mirror
    /**
     * Initializes a date components value, optionally specifying values for its fields.
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
    /**
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
}