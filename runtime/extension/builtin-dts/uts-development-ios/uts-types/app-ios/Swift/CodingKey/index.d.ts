import * as Swift from 'Swift';

export interface CodingKey<CodingKey> extends Sendable, CustomStringConvertible, CustomDebugStringConvertible{
    /**
     * The string to use in a named collection (e.g. a string-keyed dictionary).
     */
    stringValue: Swift.String
    /**
     * Creates a new instance from the given string.
     * @paramLabel stringValue
     */
    constructor<CodingKey>(stringValue: Swift.String);
    /**
     * The value to use in an integer-indexed collection (e.g. an int-keyed
 
dictionary).
     */
    intValue: Swift.Int
    /**
     * Creates a new instance from the given string.
     * @paramLabel intValue
     */
    constructor<CodingKey>(intValue: Swift.Int);
    description: Swift.String
    debugDescription: Swift.String
}