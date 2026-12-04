import * as Swift from 'Swift';
import * as UserNotifications from 'UserNotifications';

/**
 * Options that determine the authorized features of local and remote notifications.
 */
export class UNAuthorizationOptions{
    /**
     * Initializes an authorization options constant using the specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * The ability to update the app’s badge.
     */
    static badge: UserNotifications.UNAuthorizationOptions
    /**
     * The ability to play sounds.
     */
    static sound: UserNotifications.UNAuthorizationOptions
    /**
     * The ability to display alerts.
     */
    static alert: UserNotifications.UNAuthorizationOptions
    /**
     * The ability to display notifications in a CarPlay environment.
     */
    static carPlay: UserNotifications.UNAuthorizationOptions
    /**
     * The ability to play sounds for critical alerts.
     */
    static criticalAlert: UserNotifications.UNAuthorizationOptions
    /**
     * An option indicating the system should display a button for in-app notification settings.
     */
    static providesAppNotificationSettings: UserNotifications.UNAuthorizationOptions
    /**
     * The ability to post noninterrupting notifications provisionally to the Notification Center.
     */
    static provisional: UserNotifications.UNAuthorizationOptions
    /**
     * The ability for Siri to automatically read out messages over AirPods.
     */
    static announcement: UserNotifications.UNAuthorizationOptions
    static timeSensitive: UserNotifications.UNAuthorizationOptions
}