import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as HomeKit from 'HomeKit';

/**
 * A trigger to activate an action set based on a periodic timer.
 */
export class HMTimerTrigger extends HomeKit.HMTrigger{
    /**
     * Initializes a timer trigger with specified timing information.
     * @paramLabel name
     * @paramLabel fireDate
     * @paramLabel timeZone
     * @paramLabel recurrence
     * @paramLabel recurrenceCalendar
     */
    constructor(name: Swift.String, fireDate: Foundation.Date, timeZone: Foundation.TimeZone, recurrence: Foundation.DateComponents, recurrenceCalendar: Foundation.Calendar);
    /**
     * The time at which the trigger will next fire.
     */
    fireDate: Foundation.Date
    /**
     * The timezone in which to evaluate the fire time.
     */
    timeZone: Foundation.TimeZone
    /**
     * The interval on which to repeat firing the trigger.
     */
    recurrence: Foundation.DateComponents
    /**
     * The calendar in which the recurrence value is evaluated.
     */
    recurrenceCalendar: Foundation.Calendar
    /**
     * Updates the next fire date for the trigger.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    updateFireDate(param1: Foundation.Date, completionHandler: (param0: (Error))=> void): void;
    /**
     * Updates the next fire date for the trigger.
     * @paramLabel _
     */
    updateFireDate(param1: Foundation.Date): void;
    /**
     * Updates the trigger’s time zone.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    updateTimeZone(param1: Foundation.TimeZone, completionHandler: (param0: (Error))=> void): void;
    /**
     * Updates the trigger’s time zone.
     * @paramLabel _
     */
    updateTimeZone(param1: Foundation.TimeZone): void;
    /**
     * Updates the recurrence interval.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    updateRecurrence(param1: Foundation.DateComponents, completionHandler: (param0: (Error))=> void): void;
    /**
     * Updates the recurrence interval.
     * @paramLabel _
     */
    updateRecurrence(param1: Foundation.DateComponents): void;
}