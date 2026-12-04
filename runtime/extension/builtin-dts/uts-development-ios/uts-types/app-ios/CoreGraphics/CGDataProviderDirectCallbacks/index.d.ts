import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';

/**
 * Defines pointers to client-defined callback functions that manage the sending of data for a direct-access data provider.
 */
export class CGDataProviderDirectCallbacks{
    constructor();
    /**
     * @paramLabel version
     * @paramLabel getBytePointer
     * @paramLabel releaseBytePointer
     * @paramLabel getBytesAtPosition
     * @paramLabel releaseInfo
     */
    constructor(version: Swift.UInt32, getBytePointer: (param0: (Swift.UnsafeMutableRawPointer))=> Swift.UnsafeRawPointer, releaseBytePointer: (param0: [Swift.UnsafeMutableRawPointer, Swift.UnsafeRawPointer])=> void, getBytesAtPosition: (param0: [Swift.UnsafeMutableRawPointer, Swift.UnsafeMutableRawPointer, Swift.Int64, Swift.Int])=> Swift.Int, releaseInfo: (param0: (Swift.UnsafeMutableRawPointer))=> void);
}