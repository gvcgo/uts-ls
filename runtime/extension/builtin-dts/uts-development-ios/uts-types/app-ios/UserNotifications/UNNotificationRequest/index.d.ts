import * as ObjectiveC from 'ObjectiveC';
import * as UserNotifications from 'UserNotifications';
import * as Swift from 'Swift';

/**
 * A request to schedule a local notification, which includes the content of the notification and the trigger conditions for delivery.
 */
export class UNNotificationRequest extends ObjectiveC.NSObject{
    /**
     * The unique identifier for this notification request.
     */
    identifier: Swift.String
    /**
     * The content associated with the notification.
     */
    content: UserNotifications.UNNotificationContent
    /**
     * The conditions that trigger the delivery of the notification.
     */
    trigger: UserNotifications.UNNotificationTrigger
    /**
     * Creates a notification request object that you use to schedule a notification.
     * @paramLabel identifier
     * @paramLabel content
     * @paramLabel trigger
     */
    constructor(identifier: Swift.String, content: UserNotifications.UNNotificationContent, trigger: UserNotifications.UNNotificationTrigger);
}