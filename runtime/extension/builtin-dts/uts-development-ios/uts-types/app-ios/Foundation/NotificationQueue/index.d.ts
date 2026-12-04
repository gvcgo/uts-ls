export * from "./NotificationCoalescing"
export * from "./PostingStyle"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A notification center buffer.
 */
export class NotificationQueue extends ObjectiveC.NSObject{
    /**
     * Returns the default notification queue for the current thread.
     */
    static default: Foundation.NotificationQueue
    /**
     * Initializes and returns a notification queue for the specified notification center.
     * @paramLabel notificationCenter
     */
    constructor(notificationCenter: Foundation.NotificationCenter);
    /**
     * Adds a notification to the notification queue with a specified posting style.
     * @paramLabel _
     * @paramLabel postingStyle
     */
    enqueue(param1: Foundation.Notification, postingStyle: Foundation.NotificationQueue.PostingStyle): void;
    /**
     * Adds a notification to the notification queue with a specified posting style.
     * @paramLabel _
     * @paramLabel postingStyle
     * @paramLabel coalesceMask
     * @paramLabel forModes
     */
    enqueue(param1: Foundation.Notification, postingStyle: Foundation.NotificationQueue.PostingStyle, coalesceMask: Foundation.NotificationQueue.NotificationCoalescing, forModes: Foundation.RunLoop.Mode[]): void;
    /**
     * Removes all notifications from the queue that match a provided notification using provided matching criteria.
     * @paramLabel matching
     * @paramLabel coalesceMask
     */
    dequeueNotifications(matching: Foundation.Notification, coalesceMask: Swift.Int): void;
    /**
     * Initializes and returns a notification queue for the specified notification center.
     */
    constructor();
}