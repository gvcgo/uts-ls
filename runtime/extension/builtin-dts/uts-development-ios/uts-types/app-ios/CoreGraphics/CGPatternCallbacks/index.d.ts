import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';

/**
 * A structure that holds a version and two callback functions for drawing a custom pattern.
 */
export class CGPatternCallbacks{
    constructor();
    /**
     * @paramLabel version
     * @paramLabel drawPattern
     * @paramLabel releaseInfo
     */
    constructor(version: Swift.UInt32, drawPattern: (param0: [Swift.UnsafeMutableRawPointer, CoreGraphics.CGContext])=> void, releaseInfo: (param0: (Swift.UnsafeMutableRawPointer))=> void);
}