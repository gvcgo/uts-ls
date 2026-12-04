import * as ObjectiveC from 'ObjectiveC';
import * as MLCompute from 'MLCompute';
import * as Swift from 'Swift';

/**
 * An encapsulation of the memory that tensor data uses.
 */
export class MLCTensorData extends ObjectiveC.NSObject{
    /**
     * A buffer that conains data.
     */
    bytes: Swift.UnsafeMutableRawPointer
    /**
     * The number of bytes you choose to hold for this tensor data instance.
     */
    length: Swift.Int
    /**
     * Creates a tensor data instance with the buffer of immutable data and length of bytes you specify.
     * @paramLabel bytesNoCopy
     * @paramLabel length
     */
    constructor(bytesNoCopy: Swift.UnsafeMutableRawPointer, length: Swift.Int);
    /**
     * Creates a tensor data instance with the buffer of immutable data and length of bytes you specify.
     * @paramLabel immutableBytesNoCopy
     * @paramLabel length
     */
    constructor(immutableBytesNoCopy: Swift.UnsafeRawPointer, length: Swift.Int);
    /**
     * Creates a tensor data instance with the buffer of immutable data and length of bytes you specify.
     * @paramLabel bytesNoCopy
     * @paramLabel length
     * @paramLabel deallocator
     */
    constructor(bytesNoCopy: Swift.UnsafeMutableRawPointer, length: Swift.Int, deallocator: (param0: [Swift.UnsafeMutableRawPointer, Swift.Int])=> void);
}