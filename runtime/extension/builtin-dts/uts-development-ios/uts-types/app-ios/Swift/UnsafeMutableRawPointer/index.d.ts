import * as Swift from 'Swift';

/**
 * A raw pointer for accessing and manipulating
 
untyped data.
 */
export class UnsafeMutableRawPointer{
    /**
     * Creates a new pointer from the given address, specified as a bit
 
pattern.
     * @paramLabel _
     */
    constructor<T>(param1: Swift.UnsafeMutablePointer<T>);
    /**
     * Creates a new pointer from the given address, specified as a bit
 
pattern.
     * @paramLabel _
     */
    constructor<T>(param1: Swift.UnsafeMutablePointer<T>);
    /**
     * Creates a new pointer from the given address, specified as a bit
 
pattern.
     * @paramLabel mutating
     */
    constructor(mutating: Swift.UnsafeRawPointer);
    /**
     * Creates a new pointer from the given address, specified as a bit
 
pattern.
     * @paramLabel mutating
     */
    constructor(mutating: Swift.UnsafeRawPointer);
    /**
     * Allocates uninitialized memory with the specified size and alignment.
     * @paramLabel byteCount
     * @paramLabel alignment
     */
    static allocate(byteCount: Swift.Int, alignment: Swift.Int): Swift.UnsafeMutableRawPointer;
    /**
     * Deallocates the previously allocated memory block referenced by this pointer.
     */
    deallocate(): void;
    /**
     * @paramLabel to
     * @paramLabel capacity
     */
    bindMemory<T>(to: T, capacity: Swift.Int): Swift.UnsafeMutablePointer<T>;
    /**
     * @paramLabel to
     * @paramLabel capacity
     * @paramLabel _
     */
    withMemoryRebound<T, Result>(to: T, capacity: Swift.Int, param3: (param0: (Swift.UnsafeMutablePointer<T>))=> Result): Result;
    /**
     * @paramLabel to
     */
    assumingMemoryBound<T>(to: T): Swift.UnsafeMutablePointer<T>;
    /**
     * @paramLabel as
     * @paramLabel repeating
     * @paramLabel count
     */
    initializeMemory<T>(as: T, repeating: T, count: Swift.Int): Swift.UnsafeMutablePointer<T>;
    /**
     * @paramLabel as
     * @paramLabel from
     * @paramLabel count
     */
    initializeMemory<T>(as: T, from: Swift.UnsafePointer<T>, count: Swift.Int): Swift.UnsafeMutablePointer<T>;
    /**
     * @paramLabel as
     * @paramLabel from
     * @paramLabel count
     */
    moveInitializeMemory<T>(as: T, from: Swift.UnsafeMutablePointer<T>, count: Swift.Int): Swift.UnsafeMutablePointer<T>;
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
     * Copies the specified number of bytes from the given raw pointer’s memory
 
into this pointer’s memory.
     * @paramLabel from
     * @paramLabel byteCount
     */
    copyMemory(from: Swift.UnsafeRawPointer, byteCount: Swift.Int): void;
    /**
     * The hash value.
     */
    hashValue: Swift.Int
    /**
     * Creates a new pointer from the given address, specified as a bit
 
pattern.
     * @paramLabel _
     */
    constructor<T>(param1: Swift.AutoreleasingUnsafeMutablePointer<T>);
    /**
     * Creates a new pointer from the given address, specified as a bit
 
pattern.
     * @paramLabel _
     */
    constructor<T>(param1: Swift.AutoreleasingUnsafeMutablePointer<T>);
    /**
     * Returns a value that is offset the specified distance from this value.
     * @paramLabel by
     */
    advanced(by: Swift.Int): Swift.UnsafeMutableRawPointer;
    /**
     * Obtain the next pointer whose bit pattern is a multiple of 
.
     * @paramLabel for
     */
    alignedUp<T>(_for: T): Swift.UnsafeMutableRawPointer;
    /**
     * Obtain the preceding pointer whose bit pattern is a multiple of 
.
     * @paramLabel for
     */
    alignedDown<T>(_for: T): Swift.UnsafeMutableRawPointer;
    /**
     * Obtain the next pointer whose bit pattern is a multiple of 
.
     * @paramLabel toMultipleOf
     */
    alignedUp(toMultipleOf: Swift.Int): Swift.UnsafeMutableRawPointer;
    /**
     * Obtain the preceding pointer whose bit pattern is a multiple of 
.
     * @paramLabel toMultipleOf
     */
    alignedDown(toMultipleOf: Swift.Int): Swift.UnsafeMutableRawPointer;
    /**
     * A custom playground Quick Look for this instance.
     */
    customPlaygroundQuickLook: Swift._PlaygroundQuickLook
}