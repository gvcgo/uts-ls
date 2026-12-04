import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * Constants indicating how the app alerts the user when a local or push notification arrives.
 */
export class UIUserNotificationType{
    /**
     * Creates a notification type with the specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * The app badges its icon.
     */
    static badge: UIKit.UIUserNotificationType
    /**
     * The app plays a sound.
     */
    static sound: UIKit.UIUserNotificationType
    /**
     * The app posts an alert.
     */
    static alert: UIKit.UIUserNotificationType
}