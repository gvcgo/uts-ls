import * as ObjectiveC from 'ObjectiveC';
import * as UserNotifications from 'UserNotifications';
import * as Swift from 'Swift';

/**
 * A task your app performs in response to a notification that the system delivers.
 */
export class UNNotificationAction extends ObjectiveC.NSObject{
    /**
     * The unique string that your app uses to identify the action.
     */
    identifier: Swift.String
    /**
     * The localized string to use as the title of the action.
     */
    title: Swift.String
    /**
     * The behaviors associated with the action.
     */
    options: UserNotifications.UNNotificationActionOptions
    /**
     * The icon associated with the action.
     */
    icon: UserNotifications.UNNotificationActionIcon
    /**
     * Creates an action object by using the specified title, options, and icon.
     * @paramLabel identifier
     * @paramLabel title
     * @paramLabel options
     */
    constructor(identifier: Swift.String, title: Swift.String, options: UserNotifications.UNNotificationActionOptions);
    /**
     * Creates an action object by using the specified title, options, and icon.
     * @paramLabel identifier
     * @paramLabel title
     * @paramLabel options
     * @paramLabel icon
     */
    constructor(identifier: Swift.String, title: Swift.String, options: UserNotifications.UNNotificationActionOptions, icon: UserNotifications.UNNotificationActionIcon);
}