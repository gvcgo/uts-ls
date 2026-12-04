import * as Swift from 'Swift';
import * as Combine from 'Combine';

/**
 * A publisher that never publishes any values, and optionally finishes immediately.
 */
export class Empty<Output, Failure>{
    /**
     * Creates an empty publisher with the given completion behavior and output and failure types.
     * @paramLabel completeImmediately
     */
    constructor<Output, Failure>(completeImmediately: Swift.Bool);
    /**
     * Creates an empty publisher with the given completion behavior and output and failure types.
     * @paramLabel completeImmediately
     * @paramLabel outputType
     * @paramLabel failureType
     */
    constructor<Output, Failure>(completeImmediately: Swift.Bool, outputType: Output, failureType: Failure);
    /**
     * A Boolean value that indicates whether the publisher immediately sends a completion.
     */
    completeImmediately: Swift.Bool
    /**
     * @paramLabel subscriber
     */
    receive<Output = S.Input, Failure = S.Failure, S>(subscriber: S): void;
}