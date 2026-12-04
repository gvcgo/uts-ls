import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';
import * as SceneKit from 'SceneKit';

/**
 * A rectangular, one-sided plane geometry of specified width and height.
 */
export class SCNPlane extends SceneKit.SCNGeometry{
    /**
     * Creates a plane geometry with the specified width and height.
     * @paramLabel width
     * @paramLabel height
     */
    constructor(width: CoreGraphics.CGFloat, height: CoreGraphics.CGFloat);
    /**
     * The extent of the plane along its horizontal axis. Animatable.
     */
    width: CoreGraphics.CGFloat
    /**
     * The extent of the plane along its vertical axis. Animatable.
     */
    height: CoreGraphics.CGFloat
    /**
     * The number of subdivisions in the plane’s surface along its horizontal axis. Animatable.
     */
    widthSegmentCount: Swift.Int
    /**
     * The number of subdivisions in the plane’s surface along its vertical axis. Animatable.
     */
    heightSegmentCount: Swift.Int
    /**
     * The radius of curvature for the plane’s corners. Animatable.
     */
    cornerRadius: CoreGraphics.CGFloat
    /**
     * The number of line segments used to create each rounded corner of the plane. Animatable.
     */
    cornerSegmentCount: Swift.Int
    /**
     * Creates a plane geometry with the specified width and height.
     * @paramLabel sources
     * @paramLabel elements
     */
    constructor(sources: SceneKit.SCNGeometrySource[], elements: SceneKit.SCNGeometryElement[]);
    /**
     * Creates a plane geometry with the specified width and height.
     */
    constructor();
}