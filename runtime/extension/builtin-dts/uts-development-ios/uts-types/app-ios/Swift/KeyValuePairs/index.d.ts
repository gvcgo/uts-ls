import * as Swift from 'Swift';

/**
 * A lightweight collection of key-value pairs.
 */
export class KeyValuePairs<Key, Value>{
    /**
     * Creates a new 
 instance from the given dictionary
 
literal.
     * @paramLabel dictionaryLiteral
     */
    constructor<Key, Value>(dictionaryLiteral: [Key, Value][]);
    /**
     * The position of the first element in a nonempty collection.
     */
    startIndex: Swift.Int
    /**
     * The collection’s “past the end” position—that is, the position one
 
greater than the last valid subscript argument.
     */
    endIndex: Swift.Int
    /**
     * A string that represents the contents of the dictionary.
     */
    description: Swift.String
    /**
     * A string that represents the contents of the dictionary, suitable for
 
debugging.
     */
    debugDescription: Swift.String
}