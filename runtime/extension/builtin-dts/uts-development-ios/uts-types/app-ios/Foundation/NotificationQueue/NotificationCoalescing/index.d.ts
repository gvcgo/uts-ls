import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace NotificationQueue{
    /**
     * The constants that specify how notifications are coalesced.
     */
    export class NotificationCoalescing{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * Do not coalesce notifications in the queue.
         */
        static none: Foundation.NotificationQueue.NotificationCoalescing
        /**
         * Coalesce notifications with the same name.
         */
        static onName: Foundation.NotificationQueue.NotificationCoalescing
        /**
         * Coalesce notifications with the same object.
         */
        static onSender: Foundation.NotificationQueue.NotificationCoalescing
    }
}