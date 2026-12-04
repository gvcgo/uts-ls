import * as Swift from 'Swift';
import * as UserNotifications from 'UserNotifications';

/**
 * A string providing the name of a sound file.
 */
export class UNNotificationSoundName{
    /**
     * Creates a notification sound name using the string parameter.
     * @paramLabel _
     */
    constructor(param1: Swift.String);
    /**
     * Creates a notification sound name using the string parameter.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
}