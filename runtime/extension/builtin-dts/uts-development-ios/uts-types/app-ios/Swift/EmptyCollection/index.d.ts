export * from "./Iterator"

import * as Swift from 'Swift';

/**
 * A collection whose element type is 
 but that is always empty.
 */
export class EmptyCollection<Element>{
    /**
     * Creates an instance.
     */
    constructor<Element>();
    /**
     * Returns an empty iterator.
     */
    makeIterator<Element>(): Swift.EmptyCollection;
    /**
     * Always zero, just like 
.
     */
    startIndex: Swift.Int
    /**
     * Always zero, just like 
.
     */
    endIndex: Swift.Int
    /**
     * Always traps.
     * @paramLabel after
     */
    index<Element>(after: Swift.Int): Swift.Int;
    /**
     * Always traps.
     * @paramLabel before
     */
    index<Element>(before: Swift.Int): Swift.Int;
    /**
     * The number of elements in the collection.
     */
    count: Swift.Int
    /**
     * Always traps.
     * @paramLabel _
     * @paramLabel offsetBy
     */
    index<Element>(param1: Swift.Int, offsetBy: Swift.Int): Swift.Int;
    /**
     * Always traps.
     * @paramLabel _
     * @paramLabel offsetBy
     * @paramLabel limitedBy
     */
    index<Element>(param1: Swift.Int, offsetBy: Swift.Int, limitedBy: Swift.Int): Swift.Int;
    /**
     * The distance between two indexes (always zero).
     * @paramLabel from
     * @paramLabel to
     */
    distance<Element>(from: Swift.Int, to: Swift.Int): Swift.Int;
}