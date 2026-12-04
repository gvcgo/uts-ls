export * from "./Publisher"
export * from "./Notifications"

import * as Swift from 'Swift';
import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';

/**
 * A notification dispatch mechanism that enables the broadcast of information to registered observers.
 */
export class NotificationCenter extends ObjectiveC.NSObject{
    /**
     * The app’s default notification center.
     */
    static default: Foundation.NotificationCenter
    /**
     * Adds an entry to the notification center to call the provided selector with the notification.
     * @paramLabel _
     * @paramLabel selector
     * @paramLabel name
     * @paramLabel object
     */
    addObserver(param1: any, selector: ObjectiveC.Selector, name: Foundation.NSNotification.Name, object: any): void;
    /**
     * Creates a notification with a given name and sender and posts it to the notification center.
     * @paramLabel _
     */
    post(param1: Foundation.Notification): void;
    /**
     * Creates a notification with a given name and sender and posts it to the notification center.
     * @paramLabel name
     * @paramLabel object
     */
    post(name: Foundation.NSNotification.Name, object: any): void;
    /**
     * Creates a notification with a given name and sender and posts it to the notification center.
     * @paramLabel name
     * @paramLabel object
     * @paramLabel userInfo
     */
    post(name: Foundation.NSNotification.Name, object: any, userInfo: ): void;
    /**
     * Removes all entries specifying an observer from the notification center's dispatch table.
     * @paramLabel _
     */
    removeObserver(param1: any): void;
    /**
     * Removes all entries specifying an observer from the notification center's dispatch table.
     * @paramLabel _
     * @paramLabel name
     * @paramLabel object
     */
    removeObserver(param1: any, name: Foundation.NSNotification.Name, object: any): void;
    /**
     * Adds an entry to the notification center to call the provided selector with the notification.
     * @paramLabel forName
     * @paramLabel object
     * @paramLabel queue
     * @paramLabel using
     */
    addObserver(forName: Foundation.NSNotification.Name, object: any, queue: Foundation.OperationQueue, using: (param0: (Foundation.Notification))=> void): ObjectiveC.NSObjectProtocol;
    constructor();
    /**
     * Returns an asynchronous sequence of notifications produced by this center for a given notification name and optional source object.
     * @paramLabel named
     * @paramLabel object
     */
    notifications(named: Foundation.NSNotification.Name, object: Swift.AnyObject): Foundation.NotificationCenter.Notifications;
    /**
     * Returns a publisher that emits events when broadcasting notifications.
     * @paramLabel for
     * @paramLabel object
     */
    publisher(_for: Foundation.NSNotification.Name, object: Swift.AnyObject): Foundation.NotificationCenter.Publisher;
}