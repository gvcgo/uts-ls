import * as CoreGraphics from 'CoreGraphics';
import * as Accelerate from 'Accelerate';

/**
 * A description of the range and clamp limits for a pixel format.
 */
export class vImageChannelDescription{
    /**
     * Returns an empty structure that describes the range and clamp limits for a pixel format.
     */
    constructor();
    /**
     * Returns an empty structure that describes the range and clamp limits for a pixel format.
     * @paramLabel min
     * @paramLabel zero
     * @paramLabel full
     * @paramLabel max
     */
    constructor(min: CoreGraphics.CGFloat, zero: CoreGraphics.CGFloat, full: CoreGraphics.CGFloat, max: CoreGraphics.CGFloat);
}