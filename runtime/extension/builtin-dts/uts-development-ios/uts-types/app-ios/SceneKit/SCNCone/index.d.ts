import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';
import * as SceneKit from 'SceneKit';

/**
 * A right circular cone or frustum geometry.
 */
export class SCNCone extends SceneKit.SCNGeometry{
    /**
     * Creates a cone geometry with the given top radius, bottom radius, and height.
     * @paramLabel topRadius
     * @paramLabel bottomRadius
     * @paramLabel height
     */
    constructor(topRadius: CoreGraphics.CGFloat, bottomRadius: CoreGraphics.CGFloat, height: CoreGraphics.CGFloat);
    /**
     * The radius of the cone’s circular top. Animatable.
     */
    topRadius: CoreGraphics.CGFloat
    /**
     * The radius of the cone’s circular base. Animatable.
     */
    bottomRadius: CoreGraphics.CGFloat
    /**
     * The extent of the cylinder along its y-axis. Animatable.
     */
    height: CoreGraphics.CGFloat
    /**
     * The number of subdivisions around the circumference of the cone. Animatable.
     */
    radialSegmentCount: Swift.Int
    /**
     * The number of subdivisions in the sides of the cone along its y-axis. Animatable.
     */
    heightSegmentCount: Swift.Int
    /**
     * Creates a cone geometry with the given top radius, bottom radius, and height.
     * @paramLabel sources
     * @paramLabel elements
     */
    constructor(sources: SceneKit.SCNGeometrySource[], elements: SceneKit.SCNGeometryElement[]);
    /**
     * Creates a cone geometry with the given top radius, bottom radius, and height.
     */
    constructor();
}