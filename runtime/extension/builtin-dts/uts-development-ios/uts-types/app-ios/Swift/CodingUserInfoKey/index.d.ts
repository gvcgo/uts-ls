import * as Swift from 'Swift';

/**
 * A user-defined key for providing context during encoding and decoding.
 */
export class CodingUserInfoKey{
    /**
     * The key’s string value.
     */
    rawValue: Swift.String
    /**
     * Creates a new instance with the given raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    /**
     * The key’s hash value.
     */
    hashValue: Swift.Int
    /**
     * Hashes the essential components of this value by feeding them into the
 
given hasher.
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
}