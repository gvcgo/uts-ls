import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An object that specifies a date or time in terms of calendar units that bridges to 
; use 
 when you need reference semantics or other Foundation-specific behavior.
 */
export class NSDateComponents extends ObjectiveC.NSObject{
    /**
     * The calendar used to interpret the date components.
     */
    calendar: Foundation.Calendar
    /**
     * The time zone used to interpret the date components.
     */
    timeZone: Foundation.TimeZone
    /**
     * The number of eras.
     */
    era: Swift.Int
    /**
     * The number of years.
     */
    year: Swift.Int
    /**
     * The number of months.
     */
    month: Swift.Int
    /**
     * The number of days.
     */
    day: Swift.Int
    /**
     * The number of hour units for the receiver.
     */
    hour: Swift.Int
    /**
     * The number of minute units for the receiver.
     */
    minute: Swift.Int
    /**
     * The number of second units for the receiver.
     */
    second: Swift.Int
    /**
     * The number of nanosecond units for the receiver.
     */
    nanosecond: Swift.Int
    /**
     * The number of the weekdays.
     */
    weekday: Swift.Int
    /**
     * The ordinal number of weekdays.
     */
    weekdayOrdinal: Swift.Int
    /**
     * The number of quarters.
     */
    quarter: Swift.Int
    /**
     * The week number of the months.
     */
    weekOfMonth: Swift.Int
    /**
     * The ISO 8601 week date of the year.
     */
    weekOfYear: Swift.Int
    /**
     * The ISO 8601 week-numbering year.
     */
    yearForWeekOfYear: Swift.Int
    /**
     * A Boolean value that indicates whether the month is a leap month.
     */
    isLeapMonth: Swift.Bool
    /**
     * The date calculated from the current components using the stored calendar.
     */
    date: Foundation.Date
    /**
     * Sets a value for a given calendar unit.
     * @paramLabel _
     * @paramLabel forComponent
     */
    setValue(param1: Swift.Int, forComponent: Foundation.NSCalendar.Unit): void;
    /**
     * Returns the value for a given calendar unit.
     * @paramLabel forComponent
     */
    value(forComponent: Foundation.NSCalendar.Unit): Swift.Int;
    /**
     * A Boolean value that indicates whether the current combination of properties represents a date which exists in the current calendar.
     */
    isValidDate: Swift.Bool
    /**
     * Returns a Boolean value that indicates whether the current combination of properties represents a date which exists in the specified calendar.
     * @paramLabel in
     */
    isValidDate(_in: Foundation.Calendar): Swift.Bool;
    constructor();
}