import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreGraphics from 'CoreGraphics';
import * as UIKit from 'UIKit';

/**
 * A shape for use in UIKit Dynamics.
 */
export class UIRegion extends ObjectiveC.NSObject{
    /**
     * Returns the region that encloses all points. 
     */
    static infinite: UIKit.UIRegion
    /**
     * Initializes and returns a region with a circular shape of the specified radius.
     * @paramLabel radius
     */
    constructor(radius: CoreGraphics.CGFloat);
    /**
     * Initializes and returns a region with a circular shape of the specified radius.
     * @paramLabel size
     */
    constructor(size: CoreFoundation.CGSize);
    /**
     * Returns a new region that’s the mathematical inverse of the current region.
     */
    inverse(): UIRegion;
    /**
     * Returns a new region containing the combined areas of the specified region and the current region.
     * @paramLabel with
     */
    byUnion(_with: UIKit.UIRegion): UIRegion;
    /**
     * Returns a new region created by subtracting the specified region from the current region.
     * @paramLabel from
     */
    byDifference(from: UIKit.UIRegion): UIRegion;
    /**
     * Returns a new region containing only the area occupied by both the specified region and current region.
     * @paramLabel with
     */
    byIntersection(_with: UIKit.UIRegion): UIRegion;
    /**
     * Returns a Boolean indicating whether the specified point is inside of the current region.
     * @paramLabel _
     */
    contains(param1: CoreFoundation.CGPoint): Swift.Bool;
    /**
     * Initializes and returns a region with a circular shape of the specified radius.
     */
    constructor();
}