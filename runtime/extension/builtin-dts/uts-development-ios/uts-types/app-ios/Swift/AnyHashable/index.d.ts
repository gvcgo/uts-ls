import * as Swift from 'Swift';

/**
 * A type-erased hashable value.
 */
export class AnyHashable{
    /**
     * Creates a type-erased hashable value that wraps the given instance.
     * @paramLabel _
     */
    constructor<H>(param1: H);
    /**
     * The value wrapped by this instance.
     */
    base: any
    /**
     * The hash value.
     */
    hashValue: Swift.Int
    /**
     * Hashes the essential components of this value by feeding them into the
 
given hasher.
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * A textual representation of this instance.
     */
    description: Swift.String
    /**
     * A textual representation of this instance, suitable for debugging.
     */
    debugDescription: Swift.String
    /**
     * The custom mirror for this instance.
     */
    customMirror: Swift.Mirror
}