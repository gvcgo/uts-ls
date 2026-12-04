import * as Combine from 'Combine';
import * as Self from 'Self';

export interface Subject<Subject> extends Publisher{
    /**
     * Sends a completion signal to the subscriber.
     * @paramLabel _
     */
    send<Subject>(param1: Self.Output): void;
    /**
     * Sends a completion signal to the subscriber.
     * @paramLabel completion
     */
    send<Subject>(completion: Combine.Subscribers.Completion<Self.Failure>): void;
    /**
     * Sends a completion signal to the subscriber.
     * @paramLabel subscription
     */
    send<Subject>(subscription: Combine.Subscription): void;
    /**
     * Sends a completion signal to the subscriber.
     */
    send<Subject>(): void;
}