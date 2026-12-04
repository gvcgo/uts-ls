import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';

/**
 * A structure that contains callbacks needed by a 
 object.
 */
export class CGFunctionCallbacks{
    constructor();
    /**
     * @paramLabel version
     * @paramLabel evaluate
     * @paramLabel releaseInfo
     */
    constructor(version: Swift.UInt32, evaluate: (param0: [Swift.UnsafeMutableRawPointer, Swift.UnsafePointer<CoreGraphics.CGFloat>, Swift.UnsafeMutablePointer<CoreGraphics.CGFloat>])=> void, releaseInfo: (param0: (Swift.UnsafeMutableRawPointer))=> void);
}