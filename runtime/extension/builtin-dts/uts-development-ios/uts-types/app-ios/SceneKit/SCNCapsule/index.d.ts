import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';
import * as SceneKit from 'SceneKit';

/**
 * A right circular cylinder geometry whose ends are capped with hemispheres.
 */
export class SCNCapsule extends SceneKit.SCNGeometry{
    /**
     * Creates a capsule geometry with the specified radius and height.
     * @paramLabel capRadius
     * @paramLabel height
     */
    constructor(capRadius: CoreGraphics.CGFloat, height: CoreGraphics.CGFloat);
    /**
     * The radius both of the capsule’s circular center cross section and of its hemispherical ends. Animatable.
     */
    capRadius: CoreGraphics.CGFloat
    /**
     * The extent of the capsule along its y-axis. Animatable.
     */
    height: CoreGraphics.CGFloat
    /**
     * The number of subdivisions around the lateral circumference of the capsule. Animatable.
     */
    radialSegmentCount: Swift.Int
    /**
     * The number of subdivisions in the sides of the capsule along its y-axis. Animatable.
     */
    heightSegmentCount: Swift.Int
    /**
     * The number of subdivisions in the height of each hemispherical end of the capsule. Animatable.
     */
    capSegmentCount: Swift.Int
    /**
     * Creates a capsule geometry with the specified radius and height.
     * @paramLabel sources
     * @paramLabel elements
     */
    constructor(sources: SceneKit.SCNGeometrySource[], elements: SceneKit.SCNGeometryElement[]);
    /**
     * Creates a capsule geometry with the specified radius and height.
     */
    constructor();
}