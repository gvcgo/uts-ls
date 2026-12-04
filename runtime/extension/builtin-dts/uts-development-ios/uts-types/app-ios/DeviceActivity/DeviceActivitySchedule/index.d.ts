import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as DeviceActivity from 'DeviceActivity';

/**
 * A calendar-based schedule for when to monitor a device’s activity.
 */
export class DeviceActivitySchedule{
    /**
     * Creates a new schedule.
     * @paramLabel intervalStart
     * @paramLabel intervalEnd
     * @paramLabel repeats
     * @paramLabel warningTime
     */
    constructor(intervalStart: Foundation.DateComponents, intervalEnd: Foundation.DateComponents, repeats: Swift.Bool, warningTime: Foundation.DateComponents);
    /**
     * The date components that represent the start time for a schedule’s interval.
     */
    intervalStart: Foundation.DateComponents
    /**
     * The date components that represent the end time for a schedule’s interval.
     */
    intervalEnd: Foundation.DateComponents
    /**
     * The schedule’s next interval or the current interval if one is ongoing.
     */
    nextInterval: Foundation.DateInterval
    /**
     * A Boolean value that indicates whether the schedule recurs.
     */
    repeats: Swift.Bool
    /**
     * Optional components that generate a warning prior to regularly scheduled events.
     */
    warningTime: Foundation.DateComponents
}