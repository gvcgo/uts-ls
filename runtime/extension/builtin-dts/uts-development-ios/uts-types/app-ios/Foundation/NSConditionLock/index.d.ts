import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A lock that can be associated with specific, user-defined conditions.
 */
export class NSConditionLock extends ObjectiveC.NSObject{
    /**
     * Initializes a newly allocated 
 object and sets its condition.
     * @paramLabel condition
     */
    constructor(condition: Swift.Int);
    /**
     * The condition associated with the receiver.
     */
    condition: Swift.Int
    /**
     * Attempts to acquire a lock before a specified moment in time.
     * @paramLabel whenCondition
     */
    lock(whenCondition: Swift.Int): void;
    try(): Swift.Bool;
    /**
     * Attempts to acquire a lock if the receiver’s condition is equal to the specified condition.
     * @paramLabel whenCondition
     */
    tryLock(whenCondition: Swift.Int): Swift.Bool;
    /**
     * Relinquishes the lock and sets the receiver’s condition.
     * @paramLabel withCondition
     */
    unlock(withCondition: Swift.Int): void;
    /**
     * Attempts to acquire a lock before a specified moment in time.
     * @paramLabel before
     */
    lock(before: Foundation.Date): Swift.Bool;
    /**
     * Attempts to acquire a lock before a specified moment in time.
     * @paramLabel whenCondition
     * @paramLabel before
     */
    lock(whenCondition: Swift.Int, before: Foundation.Date): Swift.Bool;
    /**
     * The name associated with the receiver.
     */
    name: Swift.String
    /**
     * Initializes a newly allocated 
 object and sets its condition.
     */
    constructor();
}