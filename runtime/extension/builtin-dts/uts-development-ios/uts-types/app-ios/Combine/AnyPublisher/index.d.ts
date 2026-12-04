import * as Combine from 'Combine';
import * as Swift from 'Swift';

/**
 * A publisher that performs type erasure by wrapping another publisher.
 */
export class AnyPublisher<Output, Failure>{
    /**
     * A textual representation of this instance.
     */
    description: Swift.String
    /**
     * A custom playground description for this instance.
     */
    playgroundDescription: any
    /**
     * Creates a type-erasing publisher to wrap the provided publisher.
     * @paramLabel _
     */
    constructor<Output = P.Output, Failure = P.Failure, P>(param1: P);
    /**
     * @paramLabel subscriber
     */
    receive<Output = S.Input, Failure = S.Failure, S>(subscriber: S): void;
}