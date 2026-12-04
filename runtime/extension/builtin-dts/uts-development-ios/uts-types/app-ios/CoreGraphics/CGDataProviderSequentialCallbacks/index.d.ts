import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';

/**
 * Defines a structure containing pointers to client-defined callback functions that manage the sending of data for a sequential-access data provider.
 */
export class CGDataProviderSequentialCallbacks{
    constructor();
    /**
     * @paramLabel version
     * @paramLabel getBytes
     * @paramLabel skipForward
     * @paramLabel rewind
     * @paramLabel releaseInfo
     */
    constructor(version: Swift.UInt32, getBytes: (param0: [Swift.UnsafeMutableRawPointer, Swift.UnsafeMutableRawPointer, Swift.Int])=> Swift.Int, skipForward: (param0: [Swift.UnsafeMutableRawPointer, Swift.Int64])=> Swift.Int64, rewind: (param0: (Swift.UnsafeMutableRawPointer))=> void, releaseInfo: (param0: (Swift.UnsafeMutableRawPointer))=> void);
}