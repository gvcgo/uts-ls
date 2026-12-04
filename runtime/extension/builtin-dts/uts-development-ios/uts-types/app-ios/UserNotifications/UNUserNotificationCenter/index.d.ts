import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as UserNotifications from 'UserNotifications';

/**
 * The central object for managing notification-related activities for your app or app extension.
 */
export class UNUserNotificationCenter extends ObjectiveC.NSObject{
    /**
     * The notification center’s delegate.
     */
    delegate: UserNotifications.UNUserNotificationCenterDelegate
    /**
     * A Boolean value that indicates whether the device supports notification content extensions. 
     */
    supportsContentExtensions: Swift.Bool
    /**
     * Returns your app’s notification center.
     */
    static current(): UserNotifications.UNUserNotificationCenter;
    /**
     * Requests the user’s authorization to allow local and remote notifications for your app.
     * @paramLabel options
     * @paramLabel completionHandler
     */
    requestAuthorization(options: UserNotifications.UNAuthorizationOptions, completionHandler: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * Requests the user’s authorization to allow local and remote notifications for your app.
     * @paramLabel options
     */
    requestAuthorization(options: UserNotifications.UNAuthorizationOptions): Swift.Bool;
    /**
     * Registers the notification categories that your app supports. 
     * @paramLabel _
     */
    setNotificationCategories(param1: Swift.Set<UserNotifications.UNNotificationCategory>): void;
    /**
     * Fetches your app’s registered notification categories. 
     * @paramLabel completionHandler
     */
    getNotificationCategories(completionHandler: (param0: (Swift.Set<UserNotifications.UNNotificationCategory>))=> void): void;
    notificationCategories(): Swift.Set<UserNotifications.UNNotificationCategory>;
    /**
     * Retrieves the authorization and feature-related settings for your app.
     * @paramLabel completionHandler
     */
    getNotificationSettings(completionHandler: (param0: (UserNotifications.UNNotificationSettings))=> void): void;
    notificationSettings(): UserNotifications.UNNotificationSettings;
    /**
     * Schedules the delivery of a local notification.
     * @paramLabel _
     * @paramLabel withCompletionHandler
     */
    add(param1: UserNotifications.UNNotificationRequest, withCompletionHandler: (param0: (Error))=> void): void;
    /**
     * Schedules the delivery of a local notification.
     * @paramLabel _
     */
    add(param1: UserNotifications.UNNotificationRequest): void;
    /**
     * Fetches all of your app’s local notifications that are pending delivery.
     * @paramLabel completionHandler
     */
    getPendingNotificationRequests(completionHandler: (param0: (UserNotifications.UNNotificationRequest[]))=> void): void;
    pendingNotificationRequests(): UserNotifications.UNNotificationRequest[];
    /**
     * Removes your app’s local notifications that are pending and match the specified identifiers.
     * @paramLabel withIdentifiers
     */
    removePendingNotificationRequests(withIdentifiers: Swift.String[]): void;
    /**
     * Removes all of your app’s pending local notifications. 
     */
    removeAllPendingNotificationRequests(): void;
    /**
     * Fetches all of your app’s delivered notifications that are still present in Notification Center. 
     * @paramLabel completionHandler
     */
    getDeliveredNotifications(completionHandler: (param0: (UserNotifications.UNNotification[]))=> void): void;
    deliveredNotifications(): UserNotifications.UNNotification[];
    /**
     * Removes your app’s notifications from Notification Center that match the specified identifiers.
     * @paramLabel withIdentifiers
     */
    removeDeliveredNotifications(withIdentifiers: Swift.String[]): void;
    /**
     * Removes all of your app’s delivered notifications from Notification Center.
     */
    removeAllDeliveredNotifications(): void;
    /**
     * Updates the badge count for your app’s icon.
     * @paramLabel _
     * @paramLabel withCompletionHandler
     */
    setBadgeCount(param1: Swift.Int, withCompletionHandler: (param0: (Error))=> void): void;
    /**
     * Updates the badge count for your app’s icon.
     * @paramLabel _
     */
    setBadgeCount(param1: Swift.Int): void;
}