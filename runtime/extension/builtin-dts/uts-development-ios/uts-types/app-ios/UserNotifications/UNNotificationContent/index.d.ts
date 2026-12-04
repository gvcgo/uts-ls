import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as UserNotifications from 'UserNotifications';

/**
 * The uneditable content of a notification.
 */
export class UNNotificationContent extends ObjectiveC.NSObject{
    /**
     * The visual and audio attachments to display alongside the notification’s main content.
     */
    attachments: UserNotifications.UNNotificationAttachment[]
    /**
     * The number that your app’s icon displays.
     */
    badge: Foundation.NSNumber
    /**
     * The localized text that provides the notification’s main content.
     */
    body: Swift.String
    /**
     * The identifier of the notification’s category.
     */
    categoryIdentifier: Swift.String
    /**
     * The name of the image or storyboard to use when your app launches because of the notification.
     */
    launchImageName: Swift.String
    /**
     * The sound that plays when the system delivers the notification.
     */
    sound: UserNotifications.UNNotificationSound
    /**
     * The localized text that provides the notification’s secondary description.
     */
    subtitle: Swift.String
    /**
     * The identifier that groups related notifications.
     */
    threadIdentifier: Swift.String
    /**
     * The localized text that provides the notification’s primary description.
     */
    title: Swift.String
    /**
     * The custom data to associate with the notification.
     */
    userInfo: 
    /**
     * The text the system adds to the notification summary to provide additional context.
     */
    summaryArgument: Swift.String
    /**
     * The number the system adds to the notification summary when the notification represents multiple items.
     */
    summaryArgumentCount: Swift.Int
    /**
     * The value your app uses to determine which scene to display to handle the notification.
     */
    targetContentIdentifier: Swift.String
    /**
     * The notification’s importance and required delivery timing.
     */
    interruptionLevel: UserNotifications.UNNotificationInterruptionLevel
    /**
     * The score the system uses to determine if the notification is the summary’s featured notification.
     */
    relevanceScore: Swift.Double
    /**
     * The criteria the system evaluates to determine if it displays the notification in the current Focus.
     */
    filterCriteria: Swift.String
    /**
     * Returns a copy of the notification that includes content from the specified provider.
     * @paramLabel from
     */
    updating(from: UserNotifications.UNNotificationContentProviding): UserNotifications.UNNotificationContent;
    constructor();
}