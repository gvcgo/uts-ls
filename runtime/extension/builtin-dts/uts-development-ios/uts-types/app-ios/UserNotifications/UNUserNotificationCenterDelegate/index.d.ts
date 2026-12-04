import * as UserNotifications from 'UserNotifications';

/**
 * An interface for processing incoming notifications and responding to notification actions.
 */
export interface UNUserNotificationCenterDelegate<UNUserNotificationCenterDelegate> extends NSObjectProtocol{
    /**
     * Asks the delegate how to handle a notification that arrived while the app was running in the foreground.
     * @paramLabel _
     * @paramLabel willPresent
     * @paramLabel withCompletionHandler
     */
    userNotificationCenter<UNUserNotificationCenterDelegate>(param1: UserNotifications.UNUserNotificationCenter, willPresent: UserNotifications.UNNotification, withCompletionHandler: (param0: (UserNotifications.UNNotificationPresentationOptions))=> void): void;
    /**
     * Asks the delegate how to handle a notification that arrived while the app was running in the foreground.
     * @paramLabel _
     * @paramLabel willPresent
     */
    userNotificationCenter<UNUserNotificationCenterDelegate>(param1: UserNotifications.UNUserNotificationCenter, willPresent: UserNotifications.UNNotification): UserNotifications.UNNotificationPresentationOptions;
    /**
     * Asks the delegate how to handle a notification that arrived while the app was running in the foreground.
     * @paramLabel _
     * @paramLabel didReceive
     * @paramLabel withCompletionHandler
     */
    userNotificationCenter<UNUserNotificationCenterDelegate>(param1: UserNotifications.UNUserNotificationCenter, didReceive: UserNotifications.UNNotificationResponse, withCompletionHandler: (param0: void)=> void): void;
    /**
     * Asks the delegate how to handle a notification that arrived while the app was running in the foreground.
     * @paramLabel _
     * @paramLabel didReceive
     */
    userNotificationCenter<UNUserNotificationCenterDelegate>(param1: UserNotifications.UNUserNotificationCenter, didReceive: UserNotifications.UNNotificationResponse): void;
    /**
     * Asks the delegate how to handle a notification that arrived while the app was running in the foreground.
     * @paramLabel _
     * @paramLabel openSettingsFor
     */
    userNotificationCenter<UNUserNotificationCenterDelegate>(param1: UserNotifications.UNUserNotificationCenter, openSettingsFor: UserNotifications.UNNotification): void;
}