import * as Swift from 'Swift';

/**
 * A wrapper around an opaque C pointer.
 */
export class OpaquePointer{
    /**
     * Creates an 
 from a given address in memory.
     * @paramLabel bitPattern
     */
    constructor(bitPattern: Swift.Int);
    /**
     * Creates an 
 from a given address in memory.
     * @paramLabel bitPattern
     */
    constructor(bitPattern: Swift.UInt);
    /**
     * Creates an 
 from a given address in memory.
     * @paramLabel _
     */
    constructor<T>(param1: Swift.UnsafePointer<T>);
    /**
     * Creates an 
 from a given address in memory.
     * @paramLabel _
     */
    constructor<T>(param1: Swift.UnsafePointer<T>);
    /**
     * Creates an 
 from a given address in memory.
     * @paramLabel _
     */
    constructor<T>(param1: Swift.UnsafeMutablePointer<T>);
    /**
     * Creates an 
 from a given address in memory.
     * @paramLabel _
     */
    constructor<T>(param1: Swift.UnsafeMutablePointer<T>);
    /**
     * Hashes the essential components of this value by feeding them into the
 
given hasher.
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * The hash value.
     */
    hashValue: Swift.Int
    /**
     * A textual representation of the pointer, suitable for debugging.
     */
    debugDescription: Swift.String
    /**
     * Creates an 
 from a given address in memory.
     * @paramLabel _
     */
    constructor(param1: Swift.UnsafeMutableRawPointer);
    /**
     * Creates an 
 from a given address in memory.
     * @paramLabel _
     */
    constructor(param1: Swift.UnsafeMutableRawPointer);
    /**
     * Creates an 
 from a given address in memory.
     * @paramLabel _
     */
    constructor(param1: Swift.UnsafeRawPointer);
    /**
     * Creates an 
 from a given address in memory.
     * @paramLabel _
     */
    constructor(param1: Swift.UnsafeRawPointer);
}