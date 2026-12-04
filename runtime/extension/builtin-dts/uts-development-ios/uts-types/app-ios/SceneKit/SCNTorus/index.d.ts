import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';
import * as SceneKit from 'SceneKit';

/**
 * A torus, or ring-shaped geometry.
 */
export class SCNTorus extends SceneKit.SCNGeometry{
    /**
     * Creates a torus geometry with the specified ring radius and pipe radius.
     * @paramLabel ringRadius
     * @paramLabel pipeRadius
     */
    constructor(ringRadius: CoreGraphics.CGFloat, pipeRadius: CoreGraphics.CGFloat);
    /**
     * The major radius of the torus, defining a circle in the x- and z-axis dimensions. Animatable.
     */
    ringRadius: CoreGraphics.CGFloat
    /**
     * The minor radius of the torus, defining the pipe that encircles the torus ring. Animatable.
     */
    pipeRadius: CoreGraphics.CGFloat
    /**
     * The number of subdivisions around the torus ring. Animatable.
     */
    ringSegmentCount: Swift.Int
    /**
     * The number of subdivisions around the torus pipe. Animatable.
     */
    pipeSegmentCount: Swift.Int
    /**
     * Creates a torus geometry with the specified ring radius and pipe radius.
     * @paramLabel sources
     * @paramLabel elements
     */
    constructor(sources: SceneKit.SCNGeometrySource[], elements: SceneKit.SCNGeometryElement[]);
    /**
     * Creates a torus geometry with the specified ring radius and pipe radius.
     */
    constructor();
}