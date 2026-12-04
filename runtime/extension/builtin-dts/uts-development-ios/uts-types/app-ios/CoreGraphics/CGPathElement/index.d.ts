import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';

/**
 * A data structure that provides information about a path element.
 */
export class CGPathElement{
    /**
     * @paramLabel type
     * @paramLabel points
     */
    constructor(type: CoreGraphics.CGPathElementType, points: Swift.UnsafeMutablePointer<CoreFoundation.CGPoint>);
}