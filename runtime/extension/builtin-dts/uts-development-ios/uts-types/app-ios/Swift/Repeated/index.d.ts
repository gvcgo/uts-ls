import * as Swift from 'Swift';

/**
 * A collection whose elements are all identical.
 */
export class Repeated<Element>{
    /**
     * The number of elements in the collection.
     */
    count: Swift.Int
    /**
     * The value of every element in this collection.
     */
    repeatedValue: Element
    /**
     * The position of the first element in a nonempty collection.
     */
    startIndex: Swift.Int
    /**
     * The collection’s “past the end” position—that is, the position one
 
greater than the last valid subscript argument.
     */
    endIndex: Swift.Int
}