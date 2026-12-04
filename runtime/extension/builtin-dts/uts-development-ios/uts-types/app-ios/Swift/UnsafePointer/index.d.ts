import * as Swift from 'Swift';

/**
 * A pointer for accessing  data of a
 
specific type.
 */
export class UnsafePointer<Pointee>{
    /**
     * Deallocates the memory block previously allocated at this pointer.
     */
    deallocate<Pointee>(): void;
    /**
     * Accesses the instance referenced by this pointer.
     */
    pointee: Pointee
    /**
     * @paramLabel to
     * @paramLabel capacity
     * @paramLabel _
     */
    withMemoryRebound<Pointee, T, Result>(to: T, capacity: Swift.Int, param3: (param0: (Swift.UnsafePointer<T>))=> Result): Result;
    /**
     * @paramLabel to
     */
    pointer<Pointee, Property>(to: Swift.KeyPath<Pointee, Property>): Swift.UnsafePointer<Property>;
    /**
     * The hash value.
     */
    hashValue: Swift.Int
    /**
     * A custom playground Quick Look for this instance.
     */
    customPlaygroundQuickLook: Swift._PlaygroundQuickLook
}