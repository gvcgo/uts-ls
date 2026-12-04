import * as ObjectiveC from 'ObjectiveC';
import * as UserNotifications from 'UserNotifications';
import * as Swift from 'Swift';

/**
 * A type of notification your app supports and the custom actions that the system displays.
 */
export class UNNotificationCategory extends ObjectiveC.NSObject{
    /**
     * The unique string assigned to the category.
     */
    identifier: Swift.String
    /**
     * The actions to display when the system delivers notifications of this type.
     */
    actions: UserNotifications.UNNotificationAction[]
    /**
     * The intents related to notifications of this category.
     */
    intentIdentifiers: Swift.String[]
    /**
     * Options for how to handle notifications of this type.
     */
    options: UserNotifications.UNNotificationCategoryOptions
    /**
     * The placeholder text to display when the system disables notification previews for the app.
     */
    hiddenPreviewsBodyPlaceholder: Swift.String
    /**
     * A format string for the summary description used when the system groups the category’s notifications.
     */
    categorySummaryFormat: Swift.String
    /**
     * Creates a category object containing the specified actions, options, placeholder text used when previews aren’t shown, and summary format string.
     * @paramLabel identifier
     * @paramLabel actions
     * @paramLabel intentIdentifiers
     * @paramLabel options
     */
    constructor(identifier: Swift.String, actions: UserNotifications.UNNotificationAction[], intentIdentifiers: Swift.String[], options: UserNotifications.UNNotificationCategoryOptions);
    /**
     * Creates a category object containing the specified actions, options, placeholder text used when previews aren’t shown, and summary format string.
     * @paramLabel identifier
     * @paramLabel actions
     * @paramLabel intentIdentifiers
     * @paramLabel hiddenPreviewsBodyPlaceholder
     * @paramLabel options
     */
    constructor(identifier: Swift.String, actions: UserNotifications.UNNotificationAction[], intentIdentifiers: Swift.String[], hiddenPreviewsBodyPlaceholder: Swift.String, options: UserNotifications.UNNotificationCategoryOptions);
    /**
     * Creates a category object containing the specified actions, options, placeholder text used when previews aren’t shown, and summary format string.
     * @paramLabel identifier
     * @paramLabel actions
     * @paramLabel intentIdentifiers
     * @paramLabel hiddenPreviewsBodyPlaceholder
     * @paramLabel categorySummaryFormat
     * @paramLabel options
     */
    constructor(identifier: Swift.String, actions: UserNotifications.UNNotificationAction[], intentIdentifiers: Swift.String[], hiddenPreviewsBodyPlaceholder: Swift.String, categorySummaryFormat: Swift.String, options: UserNotifications.UNNotificationCategoryOptions);
}