import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as UserNotifications from 'UserNotifications';

/**
 * The user’s response to an actionable notification.
 */
export class UNNotificationResponse extends ObjectiveC.NSObject{
    /**
     * The notification to which the user responded.
     */
    notification: UserNotifications.UNNotification
    /**
     * The identifier string of the action that the user selected.
     */
    actionIdentifier: Swift.String
}