import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';
import * as SceneKit from 'SceneKit';

/**
 * A right circular cylinder geometry.
 */
export class SCNCylinder extends SceneKit.SCNGeometry{
    /**
     * Creates a cylinder geometry with the specified radius and height.
     * @paramLabel radius
     * @paramLabel height
     */
    constructor(radius: CoreGraphics.CGFloat, height: CoreGraphics.CGFloat);
    /**
     * The radius of the cylinder’s circular cross section. Animatable.
     */
    radius: CoreGraphics.CGFloat
    /**
     * The extent of the cylinder along its y-axis. Animatable.
     */
    height: CoreGraphics.CGFloat
    /**
     * The number of subdivisions around the circumference of the cylinder. Animatable.
     */
    radialSegmentCount: Swift.Int
    /**
     * The number of subdivisions in the sides of the cylinder along its y-axis. Animatable.
     */
    heightSegmentCount: Swift.Int
    /**
     * Creates a cylinder geometry with the specified radius and height.
     * @paramLabel sources
     * @paramLabel elements
     */
    constructor(sources: SceneKit.SCNGeometrySource[], elements: SceneKit.SCNGeometryElement[]);
    /**
     * Creates a cylinder geometry with the specified radius and height.
     */
    constructor();
}