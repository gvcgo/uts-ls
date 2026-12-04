import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * An object that coordinates the operation of multiple threads of execution within the same application.
 */
export class NSLock extends ObjectiveC.NSObject{
    try(): Swift.Bool;
    /**
     * Attempts to acquire a lock before a given time and returns a Boolean value indicating whether the attempt was successful.
     * @paramLabel before
     */
    lock(before: Foundation.Date): Swift.Bool;
    /**
     * The name associated with the receiver.
     */
    name: Swift.String
    constructor();
}