import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A lock that may be acquired multiple times by the same thread without causing a deadlock.
 */
export class NSRecursiveLock extends ObjectiveC.NSObject{
    try(): Swift.Bool;
    /**
     * Attempts to acquire a lock before a given date.
     * @paramLabel before
     */
    lock(before: Foundation.Date): Swift.Bool;
    /**
     * The name associated with the receiver. 
     */
    name: Swift.String
    constructor();
}