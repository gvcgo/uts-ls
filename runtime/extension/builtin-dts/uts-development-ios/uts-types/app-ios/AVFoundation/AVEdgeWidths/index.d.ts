import * as CoreGraphics from 'CoreGraphics';
import * as AVFoundation from 'AVFoundation';

/**
 * A structure that defines edge processing region widths.
 */
export class AVEdgeWidths{
    /**
     * Creates an edge widths structure with floating-point values.
     */
    constructor();
    /**
     * Creates an edge widths structure with floating-point values.
     * @paramLabel left
     * @paramLabel top
     * @paramLabel right
     * @paramLabel bottom
     */
    constructor(left: CoreGraphics.CGFloat, top: CoreGraphics.CGFloat, right: CoreGraphics.CGFloat, bottom: CoreGraphics.CGFloat);
}