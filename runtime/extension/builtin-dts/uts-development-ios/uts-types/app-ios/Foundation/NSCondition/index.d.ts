import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A condition variable whose semantics follow those used for POSIX-style conditions.
 */
export class NSCondition extends ObjectiveC.NSObject{
    /**
     * Blocks the current thread until the condition is signaled or the specified time limit is reached.
     */
    wait(): void;
    /**
     * Blocks the current thread until the condition is signaled or the specified time limit is reached.
     * @paramLabel until
     */
    wait(until: Foundation.Date): Swift.Bool;
    /**
     * Signals the condition, waking up one thread waiting on it.
     */
    signal(): void;
    /**
     * Signals the condition, waking up all threads waiting on it.
     */
    broadcast(): void;
    /**
     * The name of the condition.
     */
    name: Swift.String
    constructor();
}