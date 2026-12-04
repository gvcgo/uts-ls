import * as Swift from 'Swift';

/**
 * A contiguously stored array.
 */
export class ContiguousArray<Element>{
    /**
     * Encodes the elements of this contiguous array into the given encoder
 
in an unkeyed container.
     * @paramLabel to
     */
    encode<Element>(to: Swift.Encoder): void;
    /**
     * Creates an array containing the elements of a sequence.
     * @paramLabel from
     */
    constructor<Element>(from: Swift.Decoder);
    /**
     * The total number of elements that the array can contain without
 
allocating new storage.
     */
    capacity: Swift.Int
    /**
     * The position of the first element in a nonempty array.
     */
    startIndex: Swift.Int
    /**
     * The array’s “past the end” position—that is, the position one greater
 
than the last valid subscript argument.
     */
    endIndex: Swift.Int
    /**
     * Returns the position immediately before the given index.
     * @paramLabel after
     */
    index<Element>(after: Swift.Int): Swift.Int;
    /**
     * Replaces the given index with its predecessor.
     * @paramLabel after
     */
    formIndex<Element>(after: Swift.Int): void;
    /**
     * Returns the position immediately before the given index.
     * @paramLabel before
     */
    index<Element>(before: Swift.Int): Swift.Int;
    /**
     * Replaces the given index with its predecessor.
     * @paramLabel before
     */
    formIndex<Element>(before: Swift.Int): void;
    /**
     * Returns the position immediately before the given index.
     * @paramLabel _
     * @paramLabel offsetBy
     */
    index<Element>(param1: Swift.Int, offsetBy: Swift.Int): Swift.Int;
    /**
     * Returns the position immediately before the given index.
     * @paramLabel _
     * @paramLabel offsetBy
     * @paramLabel limitedBy
     */
    index<Element>(param1: Swift.Int, offsetBy: Swift.Int, limitedBy: Swift.Int): Swift.Int;
    /**
     * Returns the distance between two indices.
     * @paramLabel from
     * @paramLabel to
     */
    distance<Element>(from: Swift.Int, to: Swift.Int): Swift.Int;
    /**
     * The number of elements in the collection.
     */
    count: Swift.Int
    /**
     * Creates an array containing the elements of a sequence.
     * @paramLabel arrayLiteral
     */
    constructor<Element>(arrayLiteral: Element[]);
    /**
     * Creates an array containing the elements of a sequence.
     */
    constructor<Element>();
    /**
     * Creates an array containing the elements of a sequence.
     * @paramLabel _
     */
    constructor<Element = S.Element, S>(param1: S);
    /**
     * Creates an array containing the elements of a sequence.
     * @paramLabel repeating
     * @paramLabel count
     */
    constructor<Element>(repeating: Element, count: Swift.Int);
    /**
     * Reserves enough space to store the specified number of elements.
     * @paramLabel _
     */
    reserveCapacity<Element>(param1: Swift.Int): void;
    /**
     * Adds a new element at the end of the array.
     * @paramLabel _
     */
    append<Element>(param1: Element): void;
    /**
     * Adds a new element at the end of the array.
     * @paramLabel contentsOf
     */
    append<Element = S.Element, S>(contentsOf: S): void;
    /**
     * Removes and returns the element at the specified position.
     * @paramLabel at
     */
    remove<Element>(at: Swift.Int): Element;
    /**
     * Inserts a new element at the specified position.
     * @paramLabel _
     * @paramLabel at
     */
    insert<Element>(param1: Element, at: Swift.Int): void;
    /**
     * Removes all the elements that satisfy the given predicate.
     * @paramLabel keepingCapacity
     */
    removeAll<Element>(keepingCapacity: Swift.Bool): void;
    /**
     * @paramLabel _
     */
    withContiguousMutableStorageIfAvailable<Element, R>(param1: (param0: (Swift.UnsafeMutableBufferPointer<Element>))=> R): R;
    /**
     * @paramLabel _
     */
    withContiguousStorageIfAvailable<Element, R>(param1: (param0: (Swift.UnsafeBufferPointer<Element>))=> R): R;
    /**
     * A mirror that reflects the array.
     */
    customMirror: Swift.Mirror
    /**
     * A textual representation of the array and its elements.
     */
    description: Swift.String
    /**
     * A textual representation of the array and its elements, suitable for
 
debugging.
     */
    debugDescription: Swift.String
    /**
     * Creates an array containing the elements of a sequence.
     * @paramLabel unsafeUninitializedCapacity
     * @paramLabel initializingWith
     */
    constructor<Element>(unsafeUninitializedCapacity: Swift.Int, initializingWith: (param0: [Swift.UnsafeMutableBufferPointer<Element>, Swift.Int])=> void);
    /**
     * @paramLabel _
     */
    withUnsafeBufferPointer<Element, R>(param1: (param0: (Swift.UnsafeBufferPointer<Element>))=> R): R;
    /**
     * @paramLabel _
     */
    withUnsafeMutableBufferPointer<Element, R>(param1: (param0: (Swift.UnsafeMutableBufferPointer<Element>))=> R): R;
    /**
     * @paramLabel _
     * @paramLabel with
     */
    replaceSubrange<Element = C.Element, C>(param1: Swift.Range<Swift.Int>, _with: C): void;
    /**
     * Hashes the essential components of this value by feeding them into the
 
given hasher.
     * @paramLabel into
     */
    hash<Element>(into: Swift.Hasher): void;
    /**
     * The hash value.
     */
    hashValue: Swift.Int
    /**
     * @paramLabel _
     */
    withUnsafeMutableBytes<Element, R>(param1: (param0: (Swift.UnsafeMutableRawBufferPointer))=> R): R;
    /**
     * @paramLabel _
     */
    withUnsafeBytes<Element, R>(param1: (param0: (Swift.UnsafeRawBufferPointer))=> R): R;
}