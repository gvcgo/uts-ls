import * as Swift from 'Swift';
import * as Combine from 'Combine';

/**
 * A type-erasing cancellable object that executes a provided closure when canceled.
 */
export class AnyCancellable{
    /**
     * Initializes the cancellable object with the given cancel-time closure.
     * @paramLabel _
     */
    constructor(param1: (param0: void)=> void);
    /**
     * Initializes the cancellable object with the given cancel-time closure.
     * @paramLabel _
     */
    constructor<C>(param1: C);
    /**
     * Cancel the activity.
     */
    cancel(): void;
    /**
     * Hashes the essential components of this value by feeding them into the
 
given hasher.
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * The hash value.
     */
    hashValue: Swift.Int
    /**
     * Stores this type-erasing cancellable instance in the specified set.
     * @paramLabel in
     */
    store<C>(_in: C): void;
    /**
     * Stores this type-erasing cancellable instance in the specified set.
     * @paramLabel in
     */
    store(_in: Swift.Set<Combine.AnyCancellable>): void;
}