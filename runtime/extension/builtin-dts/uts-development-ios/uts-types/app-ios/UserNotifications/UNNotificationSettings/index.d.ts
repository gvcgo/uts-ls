import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as UserNotifications from 'UserNotifications';

/**
 * The object for managing notification-related settings and the authorization status of your app.
 */
export class UNNotificationSettings extends ObjectiveC.NSObject{
    /**
     * The app's ability to schedule and receive local and remote notifications. 
     */
    authorizationStatus: UserNotifications.UNAuthorizationStatus
    /**
     * The authorization status for playing sounds for incoming notifications.
     */
    soundSetting: UserNotifications.UNNotificationSetting
    /**
     * The setting that indicates whether badges appear on your app’s icon.
     */
    badgeSetting: UserNotifications.UNNotificationSetting
    /**
     * The authorization status for displaying alerts.
     */
    alertSetting: UserNotifications.UNNotificationSetting
    /**
     * The setting that indicates whether your app’s notifications appear in Notification Center.
     */
    notificationCenterSetting: UserNotifications.UNNotificationSetting
    /**
     * The setting that indicates whether your app’s notifications appear on a device’s Lock screen.
     */
    lockScreenSetting: UserNotifications.UNNotificationSetting
    /**
     * The setting that indicates whether your app’s notifications appear in CarPlay.
     */
    carPlaySetting: UserNotifications.UNNotificationSetting
    /**
     * The type of alert that the app may display when the device is unlocked.
     */
    alertStyle: UserNotifications.UNAlertStyle
    /**
     * The setting that indicates whether the app shows a preview of the notification's content.
     */
    showPreviewsSetting: UserNotifications.UNShowPreviewsSetting
    /**
     * The authorization status for playing sounds for critical alerts.
     */
    criticalAlertSetting: UserNotifications.UNNotificationSetting
    /**
     * A Boolean value indicating the system displays a button for in-app notification settings.
     */
    providesAppNotificationSettings: Swift.Bool
    /**
     * The setting that indicates whether Siri can announce your app’s notifications.
     */
    announcementSetting: UserNotifications.UNNotificationSetting
    /**
     * The setting that indicates the system treats the notification as time-sensitive. 
     */
    timeSensitiveSetting: UserNotifications.UNNotificationSetting
    /**
     * The setting that indicates the system schedules the notification. 
     */
    scheduledDeliverySetting: UserNotifications.UNNotificationSetting
    directMessagesSetting: UserNotifications.UNNotificationSetting
}