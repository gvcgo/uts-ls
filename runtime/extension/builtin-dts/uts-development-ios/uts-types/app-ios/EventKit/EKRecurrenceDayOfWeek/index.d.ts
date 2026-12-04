import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as EventKit from 'EventKit';

/**
 * A class that represents the day of the week.
 */
export class EKRecurrenceDayOfWeek extends ObjectiveC.NSObject{
    /**
     * Initializes and returns a day of the week with a given day and week number.
     * @paramLabel _
     */
    constructor(param1: EventKit.EKWeekday);
    /**
     * Initializes and returns a day of the week with a given day and week number.
     * @paramLabel _
     * @paramLabel weekNumber
     */
    constructor(param1: EventKit.EKWeekday, weekNumber: Swift.Int);
    /**
     * Initializes and returns a day of the week with a given day and week number.
     * @paramLabel dayOfTheWeek
     * @paramLabel weekNumber
     */
    constructor(dayOfTheWeek: EventKit.EKWeekday, weekNumber: Swift.Int);
    /**
     * The day of the week.
     */
    dayOfTheWeek: EventKit.EKWeekday
    /**
     * The week number of the day of the week.
     */
    weekNumber: Swift.Int
    /**
     * Initializes and returns a day of the week with a given day and week number.
     */
    constructor();
}