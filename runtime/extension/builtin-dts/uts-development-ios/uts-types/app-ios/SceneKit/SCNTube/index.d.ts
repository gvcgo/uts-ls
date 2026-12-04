import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';
import * as SceneKit from 'SceneKit';

/**
 * A tube or pipe geometry—a right circular cylinder with a circular hole along its central axis.
 */
export class SCNTube extends SceneKit.SCNGeometry{
    /**
     * Creates a tube geometry with the specified inner radius, outer radius, and height.
     * @paramLabel innerRadius
     * @paramLabel outerRadius
     * @paramLabel height
     */
    constructor(innerRadius: CoreGraphics.CGFloat, outerRadius: CoreGraphics.CGFloat, height: CoreGraphics.CGFloat);
    /**
     * The radius of the circular hole through the tube. Animatable.
     */
    innerRadius: CoreGraphics.CGFloat
    /**
     * The radius of the tube’s outer circular cross section. Animatable.
     */
    outerRadius: CoreGraphics.CGFloat
    /**
     * The extent of the tube along its y-axis. Animatable.
     */
    height: CoreGraphics.CGFloat
    /**
     * The number of subdivisions around the circumference of the tube. Animatable.
     */
    radialSegmentCount: Swift.Int
    /**
     * The number of subdivisions in the inner and outer surfaces of the tube along its y-axis. Animatable.
     */
    heightSegmentCount: Swift.Int
    /**
     * Creates a tube geometry with the specified inner radius, outer radius, and height.
     * @paramLabel sources
     * @paramLabel elements
     */
    constructor(sources: SceneKit.SCNGeometrySource[], elements: SceneKit.SCNGeometryElement[]);
    /**
     * Creates a tube geometry with the specified inner radius, outer radius, and height.
     */
    constructor();
}