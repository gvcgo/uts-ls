import * as Swift from 'Swift';
import * as Combine from 'Combine';

export interface Cancellable{
    /**
     * Cancel the activity.
     */
    cancel<Cancellable>(): void;
    /**
     * Stores this cancellable instance in the specified set.
     * @paramLabel in
     */
    store<Cancellable, C>(_in: C): void;
    /**
     * Stores this cancellable instance in the specified set.
     * @paramLabel in
     */
    store<Cancellable>(_in: Swift.Set<Combine.AnyCancellable>): void;
}