import * as Any from 'Any';
import * as Swift from 'Swift';

/**
 * A unique identifier for a class instance or metatype.
 */
export class ObjectIdentifier{
    /**
     * Creates an instance that uniquely identifies the given metatype.
     * @paramLabel _
     */
    constructor(param1: Swift.AnyObject);
    /**
     * Creates an instance that uniquely identifies the given metatype.
     * @paramLabel _
     */
    constructor(param1: Any.Type);
    /**
     * A textual representation of the identifier, suitable for debugging.
     */
    debugDescription: Swift.String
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
}