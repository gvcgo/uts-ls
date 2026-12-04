import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as UserNotifications from 'UserNotifications';
import * as Foundation from 'Foundation';

/**
 * A trigger condition that causes a notification the system delivers at a specific date and time.
 */
export class UNCalendarNotificationTrigger extends UserNotifications.UNNotificationTrigger{
    /**
     * The date components to construct this object.
     */
    dateComponents: Foundation.DateComponents
    /**
     * Creates a calendar trigger using the date components parameter.
     * @paramLabel dateMatching
     * @paramLabel repeats
     */
    constructor(dateMatching: Foundation.DateComponents, repeats: Swift.Bool);
    /**
     * The next date at which the trigger conditions are met.
     */
    nextTriggerDate(): Foundation.Date;
}