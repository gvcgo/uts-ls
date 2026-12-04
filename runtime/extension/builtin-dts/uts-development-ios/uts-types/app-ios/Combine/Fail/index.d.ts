import * as Swift from 'Swift';
import * as Combine from 'Combine';

/**
 * A publisher that immediately terminates with the specified error.
 */
export class Fail<Output, Failure>{
    /**
     * Creates publisher with the given output type, that immediately terminates with the specified failure.
     * @paramLabel error
     */
    constructor<Output, Failure>(error: Failure);
    /**
     * Creates publisher with the given output type, that immediately terminates with the specified failure.
     * @paramLabel outputType
     * @paramLabel failure
     */
    constructor<Output, Failure>(outputType: Output, failure: Failure);
    /**
     * The failure to send when terminating the publisher.
     */
    error: Failure
    /**
     * @paramLabel subscriber
     */
    receive<Output = S.Input, Failure = S.Failure, S>(subscriber: S): void;
}