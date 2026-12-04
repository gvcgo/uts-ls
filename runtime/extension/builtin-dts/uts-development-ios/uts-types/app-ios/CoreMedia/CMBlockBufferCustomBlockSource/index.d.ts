import * as Swift from 'Swift';
import * as CoreMedia from 'CoreMedia';

/**
 * A structure to support custom memory allocation and deallocation for a block used in a block buffer.
 */
export class CMBlockBufferCustomBlockSource{
    constructor();
    /**
     * @paramLabel version
     * @paramLabel AllocateBlock
     * @paramLabel FreeBlock
     * @paramLabel refCon
     */
    constructor(version: Swift.UInt32, AllocateBlock: (param0: [Swift.UnsafeMutableRawPointer, Swift.Int])=> Swift.UnsafeMutableRawPointer, FreeBlock: (param0: [Swift.UnsafeMutableRawPointer, Swift.UnsafeMutableRawPointer, Swift.Int])=> void, refCon: Swift.UnsafeMutableRawPointer);
}