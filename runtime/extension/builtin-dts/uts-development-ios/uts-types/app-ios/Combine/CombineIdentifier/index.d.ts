import * as Swift from 'Swift';
import * as Combine from 'Combine';

/**
 * A unique identifier for identifying publisher streams.
 */
export class CombineIdentifier{
    /**
     * Creates a Combine identifier, using the bit pattern of the provided object.
     */
    constructor();
    /**
     * Creates a Combine identifier, using the bit pattern of the provided object.
     * @paramLabel _
     */
    constructor(param1: Swift.AnyObject);
    /**
     * A textual representation of this instance.
     */
    description: Swift.String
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