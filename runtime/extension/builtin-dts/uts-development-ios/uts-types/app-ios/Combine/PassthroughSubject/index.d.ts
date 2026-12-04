import * as Swift from 'Swift';
import * as Combine from 'Combine';

/**
 * A subject that broadcasts elements to downstream subscribers.
 */
export class PassthroughSubject<Output, Failure>{
    constructor<Output, Failure>();
    /**
     * Sends a void value to the subscriber.
     * @paramLabel subscription
     */
    send<Output, Failure>(subscription: Combine.Subscription): void;
    /**
     * @paramLabel subscriber
     */
    receive<Output = S.Input, Failure = S.Failure, S>(subscriber: S): void;
    /**
     * Sends a void value to the subscriber.
     * @paramLabel _
     */
    send<Output, Failure>(param1: Output): void;
    /**
     * Sends a void value to the subscriber.
     * @paramLabel completion
     */
    send<Output, Failure>(completion: Combine.Subscribers.Completion<Failure>): void;
}