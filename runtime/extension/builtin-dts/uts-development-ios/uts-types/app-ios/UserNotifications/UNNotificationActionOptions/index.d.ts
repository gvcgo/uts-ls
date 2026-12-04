import * as Swift from 'Swift';
import * as UserNotifications from 'UserNotifications';

/**
 * The behaviors you can apply to an action.
 */
export class UNNotificationActionOptions{
    /**
     * Initializes an action options object using the specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * The action can be performed only on an unlocked device. 
     */
    static authenticationRequired: UserNotifications.UNNotificationActionOptions
    /**
     * The action performs a destructive task.   
     */
    static destructive: UserNotifications.UNNotificationActionOptions
    /**
     * The action causes the app to launch in the foreground.  
     */
    static foreground: UserNotifications.UNNotificationActionOptions
}