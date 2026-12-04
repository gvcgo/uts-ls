import * as Swift from 'Swift';

/**
 * A pointer for accessing and manipulating data of a
 
specific type.
 */
export class UnsafeMutablePointer<Pointee>{
    /**
     * Creates a new pointer from the given address, specified as a bit
 
pattern.
     * @paramLabel mutating
     */
    constructor<Pointee>(mutating: Swift.UnsafePointer<Pointee>);
    /**
     * Creates a new pointer from the given address, specified as a bit
 
pattern.
     * @paramLabel mutating
     */
    constructor<Pointee>(mutating: Swift.UnsafePointer<Pointee>);
    /**
     * Creates a new pointer from the given address, specified as a bit
 
pattern.
     * @paramLabel _
     */
    constructor<Pointee>(param1: Swift.UnsafeMutablePointer<Pointee>);
    /**
     * Creates a new pointer from the given address, specified as a bit
 
pattern.
     * @paramLabel _
     */
    constructor<Pointee>(param1: Swift.UnsafeMutablePointer<Pointee>);
    /**
     * Allocates uninitialized memory for the specified number of instances of
 
type 
.
     * @paramLabel capacity
     */
    static allocate<Pointee>(capacity: Swift.Int): Swift.UnsafeMutablePointer<Pointee>;
    /**
     * Deallocates the memory block previously allocated at this pointer.
     */
    deallocate<Pointee>(): void;
    /**
     * Accesses the instance referenced by this pointer.
     */
    pointee: Pointee
    /**
     * Initializes this pointer’s memory with a single instance of the given value.
     * @paramLabel repeating
     * @paramLabel count
     */
    initialize<Pointee>(repeating: Pointee, count: Swift.Int): void;
    /**
     * Initializes this pointer’s memory with a single instance of the given value.
     * @paramLabel to
     */
    initialize<Pointee>(to: Pointee): void;
    /**
     * Retrieves and returns the referenced instance, returning the pointer’s
 
memory to an uninitialized state.
     */
    move<Pointee>(): Pointee;
    /**
     * Replaces this pointer’s memory with the specified number of
 
consecutive copies of the given value.
     * @paramLabel repeating
     * @paramLabel count
     */
    assign<Pointee>(repeating: Pointee, count: Swift.Int): void;
    /**
     * Replaces this pointer’s memory with the specified number of
 
consecutive copies of the given value.
     * @paramLabel from
     * @paramLabel count
     */
    assign<Pointee>(from: Swift.UnsafePointer<Pointee>, count: Swift.Int): void;
    /**
     * Moves instances from initialized source memory into the uninitialized
 
memory referenced by this pointer, leaving the source memory
 
uninitialized and the memory referenced by this pointer initialized.
     * @paramLabel from
     * @paramLabel count
     */
    moveInitialize<Pointee>(from: Swift.UnsafeMutablePointer<Pointee>, count: Swift.Int): void;
    /**
     * Initializes this pointer’s memory with a single instance of the given value.
     * @paramLabel from
     * @paramLabel count
     */
    initialize<Pointee>(from: Swift.UnsafePointer<Pointee>, count: Swift.Int): void;
    /**
     * Replaces the memory referenced by this pointer with the values
 
starting at the given pointer, leaving the source memory uninitialized.
     * @paramLabel from
     * @paramLabel count
     */
    moveAssign<Pointee>(from: Swift.UnsafeMutablePointer<Pointee>, count: Swift.Int): void;
    /**
     * Deinitializes the specified number of values starting at this pointer.
     * @paramLabel count
     */
    deinitialize<Pointee>(count: Swift.Int): Swift.UnsafeMutableRawPointer;
    /**
     * @paramLabel to
     * @paramLabel capacity
     * @paramLabel _
     */
    withMemoryRebound<Pointee, T, Result>(to: T, capacity: Swift.Int, param3: (param0: (Swift.UnsafeMutablePointer<T>))=> Result): Result;
    /**
     * @paramLabel to
     */
    pointer<Pointee, Property>(to: Swift.KeyPath<Pointee, Property>): Swift.UnsafePointer<Property>;
    /**
     * @paramLabel to
     */
    pointer<Pointee, Property>(to: Swift.WritableKeyPath<Pointee, Property>): Swift.UnsafeMutablePointer<Property>;
    /**
     * The hash value.
     */
    hashValue: Swift.Int
    /**
     * A custom playground Quick Look for this instance.
     */
    customPlaygroundQuickLook: Swift._PlaygroundQuickLook
}