import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';

/**
 * Drawing locations for gradients.
 */
export class CGGradientDrawingOptions{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    /**
     * The fill should extend beyond the starting location. The color that extends beyond the starting point is the solid color defined by the 
 object to be at location 0.
     */
    static drawsBeforeStartLocation: CoreGraphics.CGGradientDrawingOptions
    /**
     * The fill should extend beyond the ending location. The color that extends beyond the ending point is the solid color defined by the 
 object to be at location 1.
     */
    static drawsAfterEndLocation: CoreGraphics.CGGradientDrawingOptions
}