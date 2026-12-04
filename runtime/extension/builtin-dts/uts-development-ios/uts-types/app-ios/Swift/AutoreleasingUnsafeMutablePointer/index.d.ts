import * as Swift from 'Swift';

/**
 * A mutable pointer addressing an Objective-C reference that doesn’t own its
 
target.
 */
export class AutoreleasingUnsafeMutablePointer<Pointee>{
    /**
     * Retrieve or set the 
 instance referenced by 
.
     */
    pointee: Pointee
    /**
     * Creates a new pointer from the given address, specified as a bit
 
pattern.
     * @paramLabel _
     */
    constructor<Pointee, U>(param1: Swift.UnsafeMutablePointer<U>);
    /**
     * Creates a new pointer from the given address, specified as a bit
 
pattern.
     * @paramLabel _
     */
    constructor<Pointee, U>(param1: Swift.UnsafeMutablePointer<U>);
    /**
     * The hash value.
     */
    hashValue: Swift.Int
}