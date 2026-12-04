import * as Swift from 'Swift';

/**
 * A raw pointer for accessing
 
untyped data.
 */
export class UnsafeRawPointer{
    /**
     * Creates a new pointer from the given address, specified as a bit
 
pattern.
     * @paramLabel _
     */
    constructor<T>(param1: Swift.UnsafePointer<T>);
    /**
     * Creates a new pointer from the given address, specified as a bit
 
pattern.
     * @paramLabel _
     */
    constructor<T>(param1: Swift.UnsafePointer<T>);
    /**
     * Creates a new pointer from the given address, specified as a bit
 
pattern.
     * @paramLabel _
     */
    constructor(param1: Swift.UnsafeMutableRawPointer);
    /**
     * Creates a new pointer from the given address, specified as a bit
 
pattern.
     * @paramLabel _
     */
    constructor(param1: Swift.UnsafeMutableRawPointer);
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
     * Deallocates the previously allocated memory block referenced by this pointer.
     */
    deallocate(): void;
    /**
     * @paramLabel to
     * @paramLabel capacity
     */
    bindMemory<T>(to: T, capacity: Swift.Int): Swift.UnsafePointer<T>;
    /**
     * @paramLabel to
     * @paramLabel capacity
     * @paramLabel _
     */
    withMemoryRebound<T, Result>(to: T, capacity: Swift.Int, param3: (param0: (Swift.UnsafePointer<T>))=> Result): Result;
    /**
     * @paramLabel to
     */
    assumingMemoryBound<T>(to: T): Swift.UnsafePointer<T>;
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
    advanced(by: Swift.Int): Swift.UnsafeRawPointer;
    /**
     * Obtain the next pointer whose bit pattern is a multiple of 
.
     * @paramLabel for
     */
    alignedUp<T>(_for: T): Swift.UnsafeRawPointer;
    /**
     * Obtain the preceding pointer whose bit pattern is a multiple of 
.
     * @paramLabel for
     */
    alignedDown<T>(_for: T): Swift.UnsafeRawPointer;
    /**
     * Obtain the next pointer whose bit pattern is a multiple of 
.
     * @paramLabel toMultipleOf
     */
    alignedUp(toMultipleOf: Swift.Int): Swift.UnsafeRawPointer;
    /**
     * Obtain the preceding pointer whose bit pattern is a multiple of 
.
     * @paramLabel toMultipleOf
     */
    alignedDown(toMultipleOf: Swift.Int): Swift.UnsafeRawPointer;
    /**
     * A custom playground Quick Look for this instance.
     */
    customPlaygroundQuickLook: Swift._PlaygroundQuickLook
}