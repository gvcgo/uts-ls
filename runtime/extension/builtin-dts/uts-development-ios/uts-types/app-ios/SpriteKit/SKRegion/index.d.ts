import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as SpriteKit from 'SpriteKit';
import * as CoreGraphics from 'CoreGraphics';

/**
 * The definition of an arbitrary area.
 */
export class SKRegion extends ObjectiveC.NSObject{
    /**
     * Returns a Core Graphics path that defines the region.
     */
    path: CoreGraphics.CGPath
    /**
     * Returns a region that defines a region that includes all points.
     */
    static infinite(): SKRegion;
    /**
     * Initializes a new region using a Core Graphics path.
     * @paramLabel radius
     */
    constructor(radius: Swift.Float);
    /**
     * Initializes a new region using a Core Graphics path.
     * @paramLabel size
     */
    constructor(size: CoreFoundation.CGSize);
    /**
     * Initializes a new region using a Core Graphics path.
     * @paramLabel path
     */
    constructor(path: CoreGraphics.CGPath);
    /**
     * Returns a new region that is the mathematical inverse of an existing region.
     */
    inverse(): SKRegion;
    /**
     * Returns a new region created by combining the contents of this region with another region.
     * @paramLabel with
     */
    byUnion(_with: SpriteKit.SKRegion): SKRegion;
    /**
     * Returns a new region created by subtracting the contents of another region from this region.
     * @paramLabel from
     */
    byDifference(from: SpriteKit.SKRegion): SKRegion;
    /**
     * Returns a new region created by intersecting the contents of this region with another region.
     * @paramLabel with
     */
    byIntersection(_with: SpriteKit.SKRegion): SKRegion;
    /**
     * Returns a Boolean value that indicates whether a particular point is contained in the region.
     * @paramLabel _
     */
    contains(param1: CoreFoundation.CGPoint): Swift.Bool;
    /**
     * Initializes a new region using a Core Graphics path.
     */
    constructor();
}