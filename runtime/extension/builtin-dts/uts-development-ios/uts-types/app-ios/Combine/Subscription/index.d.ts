import * as Combine from 'Combine';

export interface Subscription<Subscription> extends CustomCombineIdentifierConvertible, Cancellable{
    /**
     * Tells a publisher that it may send more values to the subscriber.
     * @paramLabel _
     */
    request<Subscription>(param1: Combine.Subscribers.Demand): void;
}