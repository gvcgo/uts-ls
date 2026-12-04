import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as UserNotifications from 'UserNotifications';
import * as Swift from 'Swift';

/**
 * A trigger condition that causes the system to deliver a notification after the amount of time you specify elapses.
 */
export class UNTimeIntervalNotificationTrigger extends UserNotifications.UNNotificationTrigger{
    /**
     * The time interval to create the trigger.
     */
    timeInterval: Swift.Double
    /**
     * Creates a time interval trigger using the time value parameter.
     * @paramLabel timeInterval
     * @paramLabel repeats
     */
    constructor(timeInterval: Swift.Double, repeats: Swift.Bool);
    /**
     * The next date at which the trigger conditions are met.
     */
    nextTriggerDate(): Foundation.Date;
}