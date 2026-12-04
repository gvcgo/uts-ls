import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * Constants indicating the types of notifications the app may display to the user.
 */
export class UIRemoteNotificationType{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * The app accepts notifications that badge the app icon.
     */
    static badge: UIKit.UIRemoteNotificationType
    /**
     * The app accepts alert sounds as notifications.
     */
    static sound: UIKit.UIRemoteNotificationType
    /**
     * The app accepts alert messages as notifications.
     */
    static alert: UIKit.UIRemoteNotificationType
    /**
     * The app accepts notifications that start the downloading of issue assets for Newsstand apps.
     */
    static newsstandContentAvailability: UIKit.UIRemoteNotificationType
}