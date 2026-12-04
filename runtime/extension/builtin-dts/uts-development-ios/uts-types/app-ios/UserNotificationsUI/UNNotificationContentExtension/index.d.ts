import * as UIKit from 'UIKit';
import * as CoreFoundation from 'CoreFoundation';
import * as UserNotificationsUI from 'UserNotificationsUI';
import * as UserNotifications from 'UserNotifications';

/**
 * An object that presents a custom interface for a delivered local or remote notification.  
 */
export interface UNNotificationContentExtension<UNNotificationContentExtension> extends NSObjectProtocol{
    /**
     * Handles a notification action selected by the user.
     * @paramLabel _
     */
    didReceive<UNNotificationContentExtension>(param1: UserNotifications.UNNotification): void;
    /**
     * Handles a notification action selected by the user.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    didReceive<UNNotificationContentExtension>(param1: UserNotifications.UNNotificationResponse, completionHandler: (param0: (UserNotificationsUI.UNNotificationContentExtensionResponseOption))=> void): void;
    /**
     * Handles a notification action selected by the user.
     * @paramLabel _
     */
    didReceive<UNNotificationContentExtension>(param1: UserNotifications.UNNotificationResponse): UserNotificationsUI.UNNotificationContentExtensionResponseOption;
    /**
     * The type of media button type to display.
     */
    mediaPlayPauseButtonType: UserNotificationsUI.UNNotificationContentExtensionMediaPlayPauseButtonType
    /**
     * The frame rectangle to use for displaying a media playback button.
     */
    mediaPlayPauseButtonFrame: CoreFoundation.CGRect
    /**
     * The tint color for the media playback button.
     */
    mediaPlayPauseButtonTintColor: UIKit.UIColor
    /**
     * Tells you to begin playback of your media content. 
     */
    mediaPlay<UNNotificationContentExtension>(): void;
    /**
     * Tells you to pause playback of your media content.
     */
    mediaPause<UNNotificationContentExtension>(): void;
}