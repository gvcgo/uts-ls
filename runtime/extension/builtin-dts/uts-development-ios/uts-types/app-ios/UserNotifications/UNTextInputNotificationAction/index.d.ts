import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as UserNotifications from 'UserNotifications';

/**
 * An action that accepts user-typed text.
 */
export class UNTextInputNotificationAction extends UserNotifications.UNNotificationAction{
    /**
     * Creates an action object with an icon that accepts text input from the user.
     * @paramLabel identifier
     * @paramLabel title
     * @paramLabel options
     * @paramLabel textInputButtonTitle
     * @paramLabel textInputPlaceholder
     */
    constructor(identifier: Swift.String, title: Swift.String, options: UserNotifications.UNNotificationActionOptions, textInputButtonTitle: Swift.String, textInputPlaceholder: Swift.String);
    /**
     * Creates an action object with an icon that accepts text input from the user.
     * @paramLabel identifier
     * @paramLabel title
     * @paramLabel options
     * @paramLabel icon
     * @paramLabel textInputButtonTitle
     * @paramLabel textInputPlaceholder
     */
    constructor(identifier: Swift.String, title: Swift.String, options: UserNotifications.UNNotificationActionOptions, icon: UserNotifications.UNNotificationActionIcon, textInputButtonTitle: Swift.String, textInputPlaceholder: Swift.String);
    /**
     * The localized title of the text input button that the system displays to the user.
     */
    textInputButtonTitle: Swift.String
    /**
     * The placeholder text that the system localizes and displays in the text input field.
     */
    textInputPlaceholder: Swift.String
    /**
     * Creates an action object with an icon that accepts text input from the user.
     * @paramLabel identifier
     * @paramLabel title
     * @paramLabel options
     */
    constructor(identifier: Swift.String, title: Swift.String, options: UserNotifications.UNNotificationActionOptions);
    /**
     * Creates an action object with an icon that accepts text input from the user.
     * @paramLabel identifier
     * @paramLabel title
     * @paramLabel options
     * @paramLabel icon
     */
    constructor(identifier: Swift.String, title: Swift.String, options: UserNotifications.UNNotificationActionOptions, icon: UserNotifications.UNNotificationActionIcon);
}