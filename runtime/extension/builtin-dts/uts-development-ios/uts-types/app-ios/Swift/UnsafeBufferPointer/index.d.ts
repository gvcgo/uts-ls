export * from "./Iterator"

import * as Swift from 'Swift';

export class UnsafeBufferPointer<Element>{
    /**
     * The number of elements in the collection.
     */
    count: Swift.Int
    /**
     * Creates a new buffer pointer over the specified number of contiguous
 
instances beginning at the given pointer.
     * @paramLabel start
     * @paramLabel count
     */
    constructor<Element>(start: Swift.UnsafePointer<Element>, count: Swift.Int);
    /**
     * Creates a new buffer pointer over the specified number of contiguous
 
instances beginning at the given pointer.
     * @paramLabel _
     */
    constructor<Element>(param1: Swift.UnsafeMutableBufferPointer<Element>);
    /**
     * Returns an iterator over the elements of this buffer.
     */
    makeIterator<Element>(): Swift.UnsafeBufferPointer;
    /**
     * The index of the first element in a nonempty buffer.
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
     * The indices that are valid for subscripting the collection, in ascending
 
order.
     */
    indices: Swift.Range<Swift.Int>
    /**
     * @paramLabel _
     */
    withContiguousStorageIfAvailable<Element, R>(param1: (param0: (Swift.UnsafeBufferPointer<Element>))=> R): R;
    /**
     * Creates a new buffer pointer over the specified number of contiguous
 
instances beginning at the given pointer.
     * @paramLabel rebasing
     */
    constructor<Element>(rebasing: Swift.Slice<Swift.UnsafeBufferPointer>);
    /**
     * Creates a new buffer pointer over the specified number of contiguous
 
instances beginning at the given pointer.
     * @paramLabel rebasing
     */
    constructor<Element>(rebasing: Swift.Slice<Swift.UnsafeMutableBufferPointer>);
    /**
     * Deallocates the memory block previously allocated at this buffer pointer’s
 
base address.
     */
    deallocate<Element>(): void;
    /**
     * @paramLabel to
     * @paramLabel _
     */
    withMemoryRebound<Element, T, Result>(to: T, param2: (param0: (Swift.UnsafeBufferPointer<T>))=> Result): Result;
    /**
     * A pointer to the first element of the buffer.
     */
    baseAddress: Swift.UnsafePointer<Element>
    /**
     * A textual representation of the buffer, suitable for debugging.
     */
    debugDescription: Swift.String
}