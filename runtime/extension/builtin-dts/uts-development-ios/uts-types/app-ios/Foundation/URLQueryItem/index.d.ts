import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A single name-value pair from the query portion of a URL.
 */
export class URLQueryItem{
    /**
     * Creates a new query item with the name and value you specify.
     * @paramLabel name
     * @paramLabel value
     */
    constructor(name: Swift.String, value: Swift.String);
    /**
     * The name of the query item.
     */
    name: Swift.String
    /**
     * The value for the query item.
     */
    value: Swift.String
    /**
     * Hashes the essential components of this value by feeding them into the specified hasher.
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * The computed hash value for the query item.
     */
    hashValue: Swift.Int
    /**
     * A textual description of the query item.
     */
    description: Swift.String
    /**
     * A textual description of the query item, suitable for debugging.
     */
    debugDescription: Swift.String
    /**
     * A mirror that reflects the query item.
     */
    customMirror: Swift.Mirror
}