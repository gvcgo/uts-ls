import * as Swift from 'Swift';
import * as UserNotifications from 'UserNotifications';

/**
 * Constants indicating how to present a notification in a foreground app.
 */
export class UNNotificationPresentationOptions{
    /**
     * Initializes a notification presentation options object using the specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * Apply the notification's badge value to the app’s icon. 
     */
    static badge: UserNotifications.UNNotificationPresentationOptions
    /**
     * Play the sound associated with the notification.
     */
    static sound: UserNotifications.UNNotificationPresentationOptions
    /**
     * Display the alert using the content provided by the notification.
     */
    static alert: UserNotifications.UNNotificationPresentationOptions
    /**
     * Show the notification in Notification Center.
     */
    static list: UserNotifications.UNNotificationPresentationOptions
    /**
     * Present the notification as a banner.
     */
    static banner: UserNotifications.UNNotificationPresentationOptions
}