import * as Foundation from 'Foundation';

export namespace NotificationCenter{
    export namespace Notifications{
        /**
         * The asynchronous iterator created by this asynchronous sequence.
         */
        export class Iterator{
            /**
             * Asynchronously advances to the next element and returns it, or ends the sequence if there is no next element.
             */
            next(): Foundation.Notification;
        }
    }
}