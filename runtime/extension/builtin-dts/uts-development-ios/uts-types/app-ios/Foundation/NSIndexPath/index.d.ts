import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An object containing a list of indexes that bridges to 
; use 
 when you need reference semantics or other Foundation-specific behavior.
 */
export class NSIndexPath extends ObjectiveC.NSObject{
    /**
     * Initializes an index path with the indexes of a specific item and section in a collection view. 
     * @paramLabel indexes
     * @paramLabel length
     */
    constructor(indexes: Swift.UnsafePointer<Swift.Int>, length: Swift.Int);
    /**
     * Initializes an index path with the indexes of a specific item and section in a collection view. 
     * @paramLabel index
     */
    constructor(index: Swift.Int);
    /**
     * Returns an index path containing the nodes in the receiving index path plus another given index.
     * @paramLabel _
     */
    adding(param1: Swift.Int): Foundation.IndexPath;
    /**
     * Returns an index path with the nodes in the receiving index path, excluding the last one.
     */
    removingLastIndex(): Foundation.IndexPath;
    /**
     * Provides the value at a particular node in the index path.
     * @paramLabel atPosition
     */
    index(atPosition: Swift.Int): Swift.Int;
    /**
     * The number of nodes in the index path.
     */
    length: Swift.Int
    /**
     * Copies the objects contained in the index path into indexes.
     * @paramLabel _
     * @paramLabel range
     */
    getIndexes(param1: Swift.UnsafeMutablePointer<Swift.Int>, range: Foundation._NSRange): void;
    /**
     * Indicates the depth-first traversal order of the receiving index path and another index path.
     * @paramLabel _
     */
    compare(param1: Foundation.IndexPath): Foundation.ComparisonResult;
    /**
     * Initializes an index path with the indexes of a specific item and section in a collection view. 
     */
    constructor();
    /**
     * Copies the objects contained in the index path into indexes.
     * @paramLabel _
     */
    getIndexes(param1: Swift.UnsafeMutablePointer<Swift.Int>): void;
}