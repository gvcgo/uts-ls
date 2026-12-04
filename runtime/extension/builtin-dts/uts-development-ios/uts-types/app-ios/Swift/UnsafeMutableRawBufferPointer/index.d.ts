import * as S from 'S';
import * as Swift from 'Swift';

/**
 * A mutable nonowning collection interface to the bytes in a
 
region of memory.
 */
export class UnsafeMutableRawBufferPointer{
    /**
     * Creates a buffer over the specified number of contiguous bytes starting
 
at the given pointer.
     * @paramLabel start
     * @paramLabel count
     */
    constructor(start: Swift.UnsafeMutableRawPointer, count: Swift.Int);
    /**
     * Returns an iterator over the bytes of this sequence.
     */
    makeIterator(): Swift.UnsafeRawBufferPointer.Iterator;
    /**
     * Always zero, which is the index of the first byte in a nonempty buffer.
     */
    startIndex: Swift.Int
    /**
     * The “past the end” position—that is, the position one greater than the
 
last valid subscript argument.
     */
    endIndex: Swift.Int
    /**
     * The indices that are valid for subscripting the collection, in ascending
 
order.
     */
    indices: Swift.Range<Swift.Int>
    /**
     * Exchanges the byte values at the specified indices
 
in this buffer’s memory.
     * @paramLabel _
     * @paramLabel _
     */
    swapAt(param1: Swift.Int, param2: Swift.Int): void;
    /**
     * The number of bytes in the buffer.
     */
    count: Swift.Int
    /**
     * Allocates uninitialized memory with the specified size and alignment.
     * @paramLabel byteCount
     * @paramLabel alignment
     */
    static allocate(byteCount: Swift.Int, alignment: Swift.Int): Swift.UnsafeMutableRawBufferPointer;
    /**
     * Deallocates the memory block previously allocated at this buffer pointer’s
 
base address.
     */
    deallocate(): void;
    /**
     * @paramLabel fromByteOffset
     * @paramLabel as
     */
    load<T>(fromByteOffset: Swift.Int, as: T): T;
    /**
     * @paramLabel fromByteOffset
     * @paramLabel as
     */
    loadUnaligned<T>(fromByteOffset: Swift.Int, as: T): T;
    /**
     * @paramLabel of
     * @paramLabel toByteOffset
     * @paramLabel as
     */
    storeBytes<T>(of: T, toByteOffset: Swift.Int, as: T): void;
    /**
     * Copies the bytes from the given buffer to this buffer’s memory.
     * @paramLabel from
     */
    copyMemory(from: Swift.UnsafeRawBufferPointer): void;
    /**
     * @paramLabel from
     */
    copyBytes<C>(from: C): void;
    /**
     * Creates a buffer over the specified number of contiguous bytes starting
 
at the given pointer.
     * @paramLabel _
     */
    constructor(param1: Swift.UnsafeMutableRawBufferPointer);
    /**
     * Creates a buffer over the specified number of contiguous bytes starting
 
at the given pointer.
     * @paramLabel mutating
     */
    constructor(mutating: Swift.UnsafeRawBufferPointer);
    /**
     * Creates a buffer over the specified number of contiguous bytes starting
 
at the given pointer.
     * @paramLabel _
     */
    constructor<T>(param1: Swift.UnsafeMutableBufferPointer<T>);
    /**
     * Creates a buffer over the specified number of contiguous bytes starting
 
at the given pointer.
     * @paramLabel rebasing
     */
    constructor(rebasing: Swift.Slice<Swift.UnsafeMutableRawBufferPointer>);
    /**
     * A pointer to the first byte of the buffer.
     */
    baseAddress: Swift.UnsafeMutableRawPointer
    /**
     * @paramLabel as
     * @paramLabel repeating
     */
    initializeMemory<T>(as: T, repeating: T): Swift.UnsafeMutableBufferPointer<T>;
    /**
     * @paramLabel as
     * @paramLabel from
     */
    initializeMemory<S>(as: S.Element, from: S): [S.Iterator, Swift.UnsafeMutableBufferPointer<S.Element>];
    /**
     * @paramLabel to
     */
    bindMemory<T>(to: T): Swift.UnsafeMutableBufferPointer<T>;
    /**
     * @paramLabel to
     * @paramLabel _
     */
    withMemoryRebound<T, Result>(to: T, param2: (param0: (Swift.UnsafeMutableBufferPointer<T>))=> Result): Result;
    /**
     * @paramLabel to
     */
    assumingMemoryBound<T>(to: T): Swift.UnsafeMutableBufferPointer<T>;
    /**
     * @paramLabel _
     */
    withContiguousMutableStorageIfAvailable<R>(param1: (param0: (Swift.UnsafeMutableBufferPointer<Swift.UInt8>))=> R): R;
    /**
     * @paramLabel _
     */
    withContiguousStorageIfAvailable<R>(param1: (param0: (Swift.UnsafeBufferPointer<Swift.UInt8>))=> R): R;
    /**
     * A textual representation of the buffer, suitable for debugging.
     */
    debugDescription: Swift.String
}