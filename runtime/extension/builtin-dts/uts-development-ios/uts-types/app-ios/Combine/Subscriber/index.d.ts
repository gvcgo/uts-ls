import * as Self from 'Self';
import * as Combine from 'Combine';

export interface Subscriber<Subscriber, Self.Failure> extends CustomCombineIdentifierConvertible{
    /**
     * Tells the subscriber that the publisher has completed publishing, either normally or with an error.
     * @paramLabel subscription
     */
    receive<Subscriber>(subscription: Combine.Subscription): void;
    /**
     * Tells the subscriber that the publisher has completed publishing, either normally or with an error.
     * @paramLabel _
     */
    receive<Subscriber>(param1: Self.Input): Combine.Subscribers.Demand;
    /**
     * Tells the subscriber that the publisher has completed publishing, either normally or with an error.
     * @paramLabel completion
     */
    receive<Subscriber>(completion: Combine.Subscribers.Completion<Self.Failure>): void;
    /**
     * Tells the subscriber that the publisher has completed publishing, either normally or with an error.
     */
    receive<Subscriber>(): Combine.Subscribers.Demand;
}