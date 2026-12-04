import * as ObjectiveC from 'ObjectiveC';
import * as UserNotifications from 'UserNotifications';

/**
 * An object that modifies the content of a remote notification before it’s delivered to the user.
 */
export class UNNotificationServiceExtension extends ObjectiveC.NSObject{
    /**
     * Asks you to make any needed changes to the notification and notify the system when you’re done.
     * @paramLabel _
     * @paramLabel withContentHandler
     */
    didReceive(param1: UserNotifications.UNNotificationRequest, withContentHandler: (param0: (UserNotifications.UNNotificationContent))=> void): void;
    /**
     * Tells you that the system is terminating your extension.
     */
    serviceExtensionTimeWillExpire(): void;
    constructor();
}