import * as Swift from 'Swift';

/**
 * A type for propagating an unmanaged object reference.
 */
export class Unmanaged<Instance>{
    /**
     * Unsafely turns an opaque C pointer into an unmanaged class reference.
     * @paramLabel _
     */
    static fromOpaque<Instance>(param1: Swift.UnsafeRawPointer): Swift.Unmanaged<Instance>;
    /**
     * Unsafely converts an unmanaged class reference to a pointer.
     */
    toOpaque<Instance>(): Swift.UnsafeMutableRawPointer;
    /**
     * Creates an unmanaged reference with an unbalanced retain.
     * @paramLabel _
     */
    static passRetained<Instance>(param1: Instance): Swift.Unmanaged<Instance>;
    /**
     * Creates an unmanaged reference without performing an unbalanced
 
retain.
     * @paramLabel _
     */
    static passUnretained<Instance>(param1: Instance): Swift.Unmanaged<Instance>;
    /**
     * Gets the value of this unmanaged reference as a managed
 
reference without consuming an unbalanced retain of it.
     */
    takeUnretainedValue<Instance>(): Instance;
    /**
     * Gets the value of this unmanaged reference as a managed
 
reference and consumes an unbalanced retain of it.
     */
    takeRetainedValue<Instance>(): Instance;
    /**
     * Performs an unbalanced retain of the object.
     */
    retain<Instance>(): Swift.Unmanaged<Instance>;
    /**
     * Performs an unbalanced release of the object.
     */
    release<Instance>(): void;
    /**
     * Performs an unbalanced autorelease of the object.
     */
    autorelease<Instance>(): Swift.Unmanaged<Instance>;
}