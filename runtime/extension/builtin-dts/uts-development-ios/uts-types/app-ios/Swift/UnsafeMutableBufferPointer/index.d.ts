import * as S from 'S';
import * as Swift from 'Swift';

export class UnsafeMutableBufferPointer<Element>{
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
    constructor<Element>(start: Swift.UnsafeMutablePointer<Element>, count: Swift.Int);
    /**
     * Creates a new buffer pointer over the specified number of contiguous
 
instances beginning at the given pointer.
     * @paramLabel mutating
     */
    constructor<Element>(mutating: Swift.UnsafeBufferPointer<Element>);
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
     * Exchanges the values at the specified indices of the buffer.
     * @paramLabel _
     * @paramLabel _
     */
    swapAt<Element>(param1: Swift.Int, param2: Swift.Int): void;
    /**
     * @paramLabel _
     */
    withContiguousMutableStorageIfAvailable<Element, R>(param1: (param0: (Swift.UnsafeMutableBufferPointer<Element>))=> R): R;
    /**
     * @paramLabel _
     */
    withContiguousStorageIfAvailable<Element, R>(param1: (param0: (Swift.UnsafeBufferPointer<Element>))=> R): R;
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
     * Allocates uninitialized memory for the specified number of instances of
 
type 
.
     * @paramLabel capacity
     */
    static allocate<Element>(capacity: Swift.Int): Swift.UnsafeMutableBufferPointer<Element>;
    /**
     * Initializes every element in this buffer’s memory to a copy of the given value.
     * @paramLabel repeating
     */
    initialize<Element>(repeating: Element): void;
    /**
     * Assigns every element in this buffer’s memory to a copy of the given value.
     * @paramLabel repeating
     */
    assign<Element>(repeating: Element): void;
    /**
     * @paramLabel to
     * @paramLabel _
     */
    withMemoryRebound<Element, T, Result>(to: T, param2: (param0: (Swift.UnsafeMutableBufferPointer<T>))=> Result): Result;
    /**
     * A pointer to the first element of the buffer.
     */
    baseAddress: Swift.UnsafeMutablePointer<Element>
    /**
     * A textual representation of the buffer, suitable for debugging.
     */
    debugDescription: Swift.String
    /**
     * Initializes every element in this buffer’s memory to a copy of the given value.
     * @paramLabel from
     */
    initialize<Element = S.Element, S>(from: S): [S.Iterator, Swift.Int];
}