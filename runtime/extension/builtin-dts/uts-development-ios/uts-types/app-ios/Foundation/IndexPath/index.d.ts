import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A list of indexes that together represent the path to a specific location in a tree of nested arrays. 
 */
export class IndexPath{
    /**
     * Creates an index path that references a row in a particular section.
     */
    constructor();
    /**
     * Creates an index path that references a row in a particular section.
     * @paramLabel indexes
     */
    constructor<ElementSequence>(indexes: ElementSequence);
    /**
     * Creates an index path that references a row in a particular section.
     * @paramLabel arrayLiteral
     */
    constructor(arrayLiteral: Swift.Int[]);
    /**
     * Creates an index path that references a row in a particular section.
     * @paramLabel indexes
     */
    constructor(indexes: Swift.Int[]);
    /**
     * Creates an index path that references a row in a particular section.
     * @paramLabel index
     */
    constructor(index: Swift.Int);
    /**
     * Returns a subsequence containing all but the specified number of final elements.
     */
    dropLast(): Foundation.IndexPath;
    /**
     * Appends a single element to this index path as a new node.
     * @paramLabel _
     */
    append(param1: Foundation.IndexPath): void;
    /**
     * Appends a single element to this index path as a new node.
     * @paramLabel _
     */
    append(param1: Swift.Int): void;
    /**
     * Appends a single element to this index path as a new node.
     * @paramLabel _
     */
    append(param1: Swift.Int[]): void;
    /**
     * Returns a new index path containing the elements of this one plus an array of additional elements.
     * @paramLabel _
     */
    appending(param1: Swift.Int): Foundation.IndexPath;
    /**
     * Returns a new index path containing the elements of this one plus an array of additional elements.
     * @paramLabel _
     */
    appending(param1: Foundation.IndexPath): Foundation.IndexPath;
    /**
     * Returns a new index path containing the elements of this one plus an array of additional elements.
     * @paramLabel _
     */
    appending(param1: Swift.Int[]): Foundation.IndexPath;
    /**
     * Returns an iterator over the nodes of the index path.
     */
    makeIterator(): Swift.IndexingIterator<Foundation.IndexPath>;
    count: Swift.Int
    /**
     * The index of the first node in the index path.
     */
    startIndex: Swift.Int
    /**
     * One past the index of the last node in the index path.
     */
    endIndex: Swift.Int
    /**
     * Returns the first index where the specified value appears in the collection.
     * @paramLabel before
     */
    index(before: Swift.Int): Swift.Int;
    /**
     * Returns the first index where the specified value appears in the collection.
     * @paramLabel after
     */
    index(after: Swift.Int): Swift.Int;
    /**
     * Compares this index path to another in depth-first traversal order.
     * @paramLabel _
     */
    compare(param1: Foundation.IndexPath): Foundation.ComparisonResult;
    /**
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * The computed hash value for the index path.
     */
    hashValue: Swift.Int
    /**
     * A textual description of the index path.
     */
    description: Swift.String
    /**
     * A textual description of the index path suitable for debugging.
     */
    debugDescription: Swift.String
    /**
     * A mirror that reflects the index path.
     */
    customMirror: Swift.Mirror
    /**
     * Creates an index path that references a row in a particular section.
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
    /**
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
}