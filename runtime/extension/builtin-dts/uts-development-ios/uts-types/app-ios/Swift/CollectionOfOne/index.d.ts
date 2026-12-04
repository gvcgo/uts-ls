export * from "./Iterator"

import * as Swift from 'Swift';

/**
 * A collection containing a single element.
 */
export class CollectionOfOne<Element>{
    /**
     * Creates an instance containing just the given element.
     * @paramLabel _
     */
    constructor<Element>(param1: Element);
    /**
     * The position of the first element.
     */
    startIndex: Swift.Int
    /**
     * The “past the end” position—that is, the position one greater than the
 
last valid subscript argument.
     */
    endIndex: Swift.Int
    /**
     * Returns the position immediately before the given index.
     * @paramLabel after
     */
    index<Element>(after: Swift.Int): Swift.Int;
    /**
     * Returns the position immediately before the given index.
     * @paramLabel before
     */
    index<Element>(before: Swift.Int): Swift.Int;
    /**
     * Returns an iterator over the elements of this collection.
     */
    makeIterator<Element>(): Swift.CollectionOfOne;
    /**
     * The number of elements in the collection, which is always one.
     */
    count: Swift.Int
    /**
     * A textual representation of the collection, suitable for debugging.
     */
    debugDescription: Swift.String
    /**
     * The custom mirror for this instance.
     */
    customMirror: Swift.Mirror
}