import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as SceneKit from 'SceneKit';

/**
 * An alternate resolution for a geometry that SceneKit automatically substitutes to improve rendering performance.
 */
export class SCNLevelOfDetail extends ObjectiveC.NSObject{
    /**
     * Creates a level of detail with the specified geometry and threshold camera distance.
     * @paramLabel geometry
     * @paramLabel screenSpaceRadius
     */
    constructor(geometry: SceneKit.SCNGeometry, screenSpaceRadius: CoreGraphics.CGFloat);
    /**
     * Creates a level of detail with the specified geometry and threshold camera distance.
     * @paramLabel geometry
     * @paramLabel worldSpaceDistance
     */
    constructor(geometry: SceneKit.SCNGeometry, worldSpaceDistance: CoreGraphics.CGFloat);
    /**
     * The geometry associated with this level of detail.
     */
    geometry: SceneKit.SCNGeometry
    /**
     * The maximum radius (in pixels) of the geometry’s bounding sphere for this level of detail to appear.
     */
    screenSpaceRadius: CoreGraphics.CGFloat
    /**
     * The minimum distance from the current point of view for this level of detail to appear.
     */
    worldSpaceDistance: CoreGraphics.CGFloat
    /**
     * Creates a level of detail with the specified geometry and threshold camera distance.
     */
    constructor();
}