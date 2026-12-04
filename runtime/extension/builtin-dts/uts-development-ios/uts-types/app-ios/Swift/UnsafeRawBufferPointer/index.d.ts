export * from "./Iterator"

import * as Swift from 'Swift';

/**
 * A  nonowning collection interface to the bytes in a
 
region of memory.
 */
export class UnsafeRawBufferPointer{
    /**
     * Creates a buffer over the specified number of contiguous bytes starting
 
at the given pointer.
     * @paramLabel start
     * @paramLabel count
     */
    constructor(start: Swift.UnsafeRawPointer, count: Swift.Int);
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
     * The number of bytes in the buffer.
     */
    count: Swift.Int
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
     * Creates a buffer over the specified number of contiguous bytes starting
 
at the given pointer.
     * @paramLabel _
     */
    constructor(param1: Swift.UnsafeMutableRawBufferPointer);
    /**
     * Creates a buffer over the specified number of contiguous bytes starting
 
at the given pointer.
     * @paramLabel _
     */
    constructor(param1: Swift.UnsafeRawBufferPointer);
    /**
     * Creates a buffer over the specified number of contiguous bytes starting
 
at the given pointer.
     * @paramLabel _
     */
    constructor<T>(param1: Swift.UnsafeMutableBufferPointer<T>);
    /**
     * Creates a buffer over the specified number of contiguous bytes starting
 
at the given pointer.
     * @paramLabel _
     */
    constructor<T>(param1: Swift.UnsafeBufferPointer<T>);
    /**
     * Creates a buffer over the specified number of contiguous bytes starting
 
at the given pointer.
     * @paramLabel rebasing
     */
    constructor(rebasing: Swift.Slice<Swift.UnsafeRawBufferPointer>);
    /**
     * Creates a buffer over the specified number of contiguous bytes starting
 
at the given pointer.
     * @paramLabel rebasing
     */
    constructor(rebasing: Swift.Slice<Swift.UnsafeMutableRawBufferPointer>);
    /**
     * A pointer to the first byte of the buffer.
     */
    baseAddress: Swift.UnsafeRawPointer
    /**
     * @paramLabel to
     */
    bindMemory<T>(to: T): Swift.UnsafeBufferPointer<T>;
    /**
     * @paramLabel to
     * @paramLabel _
     */
    withMemoryRebound<T, Result>(to: T, param2: (param0: (Swift.UnsafeBufferPointer<T>))=> Result): Result;
    /**
     * @paramLabel to
     */
    assumingMemoryBound<T>(to: T): Swift.UnsafeBufferPointer<T>;
    /**
     * @paramLabel _
     */
    withContiguousStorageIfAvailable<R>(param1: (param0: (Swift.UnsafeBufferPointer<Swift.UInt8>))=> R): R;
    /**
     * A textual representation of the buffer, suitable for debugging.
     */
    debugDescription: Swift.String
}