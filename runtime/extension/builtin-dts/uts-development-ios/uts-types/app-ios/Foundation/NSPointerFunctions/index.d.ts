export * from "./Options"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An instance of 
 defines callout functions appropriate for managing a pointer reference held somewhere else.  
 */
export class NSPointerFunctions extends ObjectiveC.NSObject{
    /**
     * Returns an 
 object initialized with the given options.
     * @paramLabel options
     */
    constructor(options: Foundation.NSPointerFunctions.Options);
    /**
     * The hash function.
     */
    hashFunction: (param0: [Swift.UnsafeRawPointer, (param0: (Swift.UnsafeRawPointer))=> Swift.Int])=> Swift.Int
    /**
     * The function used to compare pointers.
     */
    isEqualFunction: (param0: [Swift.UnsafeRawPointer, Swift.UnsafeRawPointer, (param0: (Swift.UnsafeRawPointer))=> Swift.Int])=> ObjectiveC.ObjCBool
    /**
     * The function used to determine the size of pointers.
     */
    sizeFunction: (param0: (Swift.UnsafeRawPointer))=> Swift.Int
    /**
     * The function used to describe elements.
     */
    descriptionFunction: (param0: (Swift.UnsafeRawPointer))=> Swift.String
    /**
     * The function used to relinquish memory.
     */
    relinquishFunction: (param0: [Swift.UnsafeRawPointer, (param0: (Swift.UnsafeRawPointer))=> Swift.Int])=> void
    /**
     * The function used to acquire memory.
     */
    acquireFunction: (param0: [Swift.UnsafeRawPointer, (param0: (Swift.UnsafeRawPointer))=> Swift.Int, ObjectiveC.ObjCBool])=> Swift.UnsafeMutableRawPointer
    /**
     * Specifies whether, in a garbage collected environment, pointers should be assigned using a strong write barrier.
     */
    usesStrongWriteBarrier: Swift.Bool
    /**
     * Specifies whether, in a garbage collected environment, pointers should use weak read and write barriers.
     */
    usesWeakReadAndWriteBarriers: Swift.Bool
    /**
     * Returns an 
 object initialized with the given options.
     */
    constructor();
}