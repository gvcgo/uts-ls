import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An object representing a mutable collection of unique integer values that bridges to 
; use 
 when you need reference semantics or other Foundation-specific behavior. 
 */
export class NSMutableIndexSet extends Foundation.NSIndexSet{
    /**
     * Adds the indexes in an index range to the receiver.
     * @paramLabel _
     */
    add(param1: Foundation.IndexSet): void;
    /**
     * Removes the indexes in an index range from the receiver.
     * @paramLabel _
     */
    remove(param1: Foundation.IndexSet): void;
    /**
     * Removes the receiver’s indexes.
     */
    removeAllIndexes(): void;
    /**
     * Adds the indexes in an index range to the receiver.
     * @paramLabel _
     */
    add(param1: Swift.Int): void;
    /**
     * Removes the indexes in an index range from the receiver.
     * @paramLabel _
     */
    remove(param1: Swift.Int): void;
    /**
     * Adds the indexes in an index range to the receiver.
     * @paramLabel in
     */
    add(_in: Foundation._NSRange): void;
    /**
     * Removes the indexes in an index range from the receiver.
     * @paramLabel in
     */
    remove(_in: Foundation._NSRange): void;
    /**
     * Shifts a group of indexes to the left or the right within the receiver.
     * @paramLabel at
     * @paramLabel by
     */
    shiftIndexesStarting(at: Swift.Int, by: Swift.Int): void;
    /**
     * @paramLabel indexesIn
     */
    constructor(indexesIn: Foundation._NSRange);
    /**
     * @paramLabel indexSet
     */
    constructor(indexSet: Foundation.IndexSet);
    /**
     * @paramLabel index
     */
    constructor(index: Swift.Int);
    constructor();
}