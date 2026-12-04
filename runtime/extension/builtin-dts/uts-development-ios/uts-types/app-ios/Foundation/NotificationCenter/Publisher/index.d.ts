import * as Combine from 'Combine';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace NotificationCenter{
    /**
     * A publisher that emits elements when broadcasting notifications.
     */
    export class Publisher{
        /**
         * The notification center this publisher uses as a source.
         */
        center: Foundation.NotificationCenter
        /**
         * The name of notifications published by this publisher.
         */
        name: Foundation.NSNotification.Name
        /**
         * The object posting the named notfication.
         */
        object: Swift.AnyObject
        /**
         * Creates a publisher that emits events when broadcasting notifications.
         * @paramLabel center
         * @paramLabel name
         * @paramLabel object
         */
        constructor(center: Foundation.NotificationCenter, name: Foundation.NSNotification.Name, object: Swift.AnyObject);
        /**
         * @paramLabel subscriber
         */
        receive<S>(subscriber: S): void;
    }
}