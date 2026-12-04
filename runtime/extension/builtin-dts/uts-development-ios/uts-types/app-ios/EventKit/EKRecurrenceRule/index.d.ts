import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as EventKit from 'EventKit';

/**
 * A class that describes the recurrence pattern for a recurring event.
 */
export class EKRecurrenceRule extends EventKit.EKObject{
    /**
     * Initializes and returns a recurrence rule with a given frequency and additional scheduling information.
     * @paramLabel recurrenceWith
     * @paramLabel interval
     * @paramLabel end
     */
    constructor(recurrenceWith: EventKit.EKRecurrenceFrequency, interval: Swift.Int, end: EventKit.EKRecurrenceEnd);
    /**
     * Initializes and returns a recurrence rule with a given frequency and additional scheduling information.
     * @paramLabel recurrenceWith
     * @paramLabel interval
     * @paramLabel daysOfTheWeek
     * @paramLabel daysOfTheMonth
     * @paramLabel monthsOfTheYear
     * @paramLabel weeksOfTheYear
     * @paramLabel daysOfTheYear
     * @paramLabel setPositions
     * @paramLabel end
     */
    constructor(recurrenceWith: EventKit.EKRecurrenceFrequency, interval: Swift.Int, daysOfTheWeek: EventKit.EKRecurrenceDayOfWeek[], daysOfTheMonth: Foundation.NSNumber[], monthsOfTheYear: Foundation.NSNumber[], weeksOfTheYear: Foundation.NSNumber[], daysOfTheYear: Foundation.NSNumber[], setPositions: Foundation.NSNumber[], end: EventKit.EKRecurrenceEnd);
    /**
     * The identifier for the recurrence rule’s calendar.
     */
    calendarIdentifier: Swift.String
    /**
     * Indicates when the recurrence rule ends. 
     */
    recurrenceEnd: EventKit.EKRecurrenceEnd
    /**
     * The frequency of the recurrence rule.
     */
    frequency: EventKit.EKRecurrenceFrequency
    /**
     * Specifies how often the recurrence rule repeats over the unit of time indicated by its frequency. 
     */
    interval: Swift.Int
    /**
     * Indicates which day of the week the recurrence rule treats as the first day of the week. 
     */
    firstDayOfTheWeek: Swift.Int
    /**
     * The days of the week associated with the recurrence rule, as an array of 
 objects. 
     */
    daysOfTheWeek: EventKit.EKRecurrenceDayOfWeek[]
    /**
     * The days of the month associated with the recurrence rule, as an array of 
 objects. 
     */
    daysOfTheMonth: Foundation.NSNumber[]
    /**
     * The days of the year associated with the recurrence rule, as an array of 
 objects. 
     */
    daysOfTheYear: Foundation.NSNumber[]
    /**
     * The weeks of the year associated with the recurrence rule, as an array of 
 objects. 
     */
    weeksOfTheYear: Foundation.NSNumber[]
    /**
     * The months of the year associated with the recurrence rule, as an array of 
 objects. 
     */
    monthsOfTheYear: Foundation.NSNumber[]
    /**
     * An array of ordinal numbers that filters which recurrences to include in the recurrence rule’s frequency. 
     */
    setPositions: Foundation.NSNumber[]
    /**
     * Initializes and returns a recurrence rule with a given frequency and additional scheduling information.
     */
    constructor();
}