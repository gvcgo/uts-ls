import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';
import * as SceneKit from 'SceneKit';

/**
 * A sphere (or ball or globe) geometry.
 */
export class SCNSphere extends SceneKit.SCNGeometry{
    /**
     * Creates a sphere geometry with the specified radius.
     * @paramLabel radius
     */
    constructor(radius: CoreGraphics.CGFloat);
    /**
     * The radius of the sphere. Animatable.
     */
    radius: CoreGraphics.CGFloat
    /**
     * A Boolean value specifying whether SceneKit uses a geodesic polygon mesh to render the sphere.
     */
    isGeodesic: Swift.Bool
    /**
     * A number determining the detail of the polygon mesh SceneKit uses to render the sphere. Animatable.
     */
    segmentCount: Swift.Int
    /**
     * Creates a sphere geometry with the specified radius.
     * @paramLabel sources
     * @paramLabel elements
     */
    constructor(sources: SceneKit.SCNGeometrySource[], elements: SceneKit.SCNGeometryElement[]);
    /**
     * Creates a sphere geometry with the specified radius.
     */
    constructor();
}