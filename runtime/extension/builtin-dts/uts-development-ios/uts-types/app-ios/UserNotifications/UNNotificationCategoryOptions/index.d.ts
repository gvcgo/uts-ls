import * as Swift from 'Swift';
import * as UserNotifications from 'UserNotifications';

/**
 * Constants indicating how to handle notifications associated with this category.
 */
export class UNNotificationCategoryOptions{
    /**
     * Initializes a notification category options object using the specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * Send dismiss actions to the 
 object’s delegate for handling.
     */
    static customDismissAction: UserNotifications.UNNotificationCategoryOptions
    /**
     * Allow CarPlay to display notifications of this type.
     */
    static allowInCarPlay: UserNotifications.UNNotificationCategoryOptions
    /**
     * Show the notification’s title, even if the user has disabled notification previews for the app.
     */
    static hiddenPreviewsShowTitle: UserNotifications.UNNotificationCategoryOptions
    /**
     * Show the notification’s subtitle, even if the user has disabled notification previews for the app.
     */
    static hiddenPreviewsShowSubtitle: UserNotifications.UNNotificationCategoryOptions
    /**
     * An option that grants Siri permission to read incoming messages out loud when the user has a compatible audio output device connected.
     */
    static allowAnnouncement: UserNotifications.UNNotificationCategoryOptions
}