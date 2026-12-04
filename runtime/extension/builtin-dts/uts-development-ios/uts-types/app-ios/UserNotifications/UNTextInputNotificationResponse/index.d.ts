import * as ObjectiveC from 'ObjectiveC';
import * as UserNotifications from 'UserNotifications';
import * as Swift from 'Swift';

/**
 * The user’s response to an actionable notification, including any custom text that the user typed or dictated.
 */
export class UNTextInputNotificationResponse extends UserNotifications.UNNotificationResponse{
    /**
     * The text response provided by the user. 
     */
    userText: Swift.String
}