import * as Swift from 'Swift';
import * as Combine from 'Combine';

/**
 * A publisher that eventually produces a single value and then finishes or fails.
 */
export class Future<Output, Failure>{
    /**
     * Creates a publisher that invokes a promise closure when the publisher emits an element.
     * @paramLabel _
     */
    constructor<Output, Failure>(param1: (param0: (param0: (Swift.Result<Output, Failure>))=> void)=> void);
    /**
     * @paramLabel subscriber
     */
    receive<Output = S.Input, Failure = S.Failure, S>(subscriber: S): void;
    /**
     * The published value of the future or an error, delivered asynchronously.
     */
    value: Output
    /**
     * The published value of the future or an error, delivered asynchronously.
     */
    value: Output
}