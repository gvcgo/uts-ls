import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

/**
 * A structure holding pointers to callbacks implemented by the run delegate.
 */
export class CTRunDelegateCallbacks{
    /**
     * @paramLabel version
     * @paramLabel dealloc
     * @paramLabel getAscent
     * @paramLabel getDescent
     * @paramLabel getWidth
     */
    constructor(version: Swift.Int, dealloc: (param0: (Swift.UnsafeMutableRawPointer))=> void, getAscent: (param0: (Swift.UnsafeMutableRawPointer))=> CoreGraphics.CGFloat, getDescent: (param0: (Swift.UnsafeMutableRawPointer))=> CoreGraphics.CGFloat, getWidth: (param0: (Swift.UnsafeMutableRawPointer))=> CoreGraphics.CGFloat);
}