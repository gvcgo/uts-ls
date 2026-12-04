import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A container for information broadcast through a notification center to all registered observers. 
 */
export class Notification{
    /**
     * A tag identifying the notification.
     */
    name: Foundation.NSNotification.Name
    /**
     * An object that the poster wishes to send to observers.
     */
    object: any
    /**
     * Storage for values or objects related to this notification.
     */
    userInfo: 
    /**
     * Initializes a new notification.
     * @paramLabel name
     * @paramLabel object
     * @paramLabel userInfo
     */
    constructor(name: Foundation.NSNotification.Name, object: any, userInfo: );
    /**
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * A textual description of the notification.
     */
    description: Swift.String
    /**
     * A textual description of the notification suitable for debugging.
     */
    debugDescription: Swift.String
    /**
     * The computed hash value for the notification.
     */
    hashValue: Swift.Int
    /**
     * A mirror that reflects the notification.
     */
    customMirror: Swift.Mirror
}