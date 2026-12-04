import * as Swift from 'Swift';
import * as Combine from 'Combine';

/**
 * A subject that wraps a single value and publishes a new element whenever the value changes.
 */
export class CurrentValueSubject<Output, Failure>{
    /**
     * The value wrapped by this subject, published as a new element whenever it changes.
     */
    value: Output
    /**
     * Creates a current value subject with the given initial value.
     * @paramLabel _
     */
    constructor<Output, Failure>(param1: Output);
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