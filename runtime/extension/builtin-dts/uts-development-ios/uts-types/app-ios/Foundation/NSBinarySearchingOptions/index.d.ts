import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * Options for searches and insertions using 
.
 */
export class NSBinarySearchingOptions{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * Specifies that the search should return the first object in the range that is equal to the given object.
     */
    static firstEqual: Foundation.NSBinarySearchingOptions
    /**
     * Specifies that the search should return the last object in the range that is equal to the given object.
     */
    static lastEqual: Foundation.NSBinarySearchingOptions
    /**
     * Returns the index at which you should insert the object in order to maintain a sorted array.
     */
    static insertionIndex: Foundation.NSBinarySearchingOptions
}