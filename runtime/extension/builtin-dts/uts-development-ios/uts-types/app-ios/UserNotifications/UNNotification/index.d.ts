import * as ObjectiveC from 'ObjectiveC';
import * as UserNotifications from 'UserNotifications';
import * as Foundation from 'Foundation';

/**
 * The data for a local or remote notification the system delivers to your app.
 */
export class UNNotification extends ObjectiveC.NSObject{
    /**
     * The delivery date of the notification.
     */
    date: Foundation.Date
    /**
     * The notification request containing the payload and trigger condition for the notification.
     */
    request: UserNotifications.UNNotificationRequest
}