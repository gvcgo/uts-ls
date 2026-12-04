import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';
import * as SceneKit from 'SceneKit';

/**
 * A right rectangular pyramid geometry.
 */
export class SCNPyramid extends SceneKit.SCNGeometry{
    /**
     * Creates a pyramid geometry with the specified width, height, and length.
     * @paramLabel width
     * @paramLabel height
     * @paramLabel length
     */
    constructor(width: CoreGraphics.CGFloat, height: CoreGraphics.CGFloat, length: CoreGraphics.CGFloat);
    /**
     * The extent of the pyramid along its x-axis. Animatable.
     */
    width: CoreGraphics.CGFloat
    /**
     * The extent of the pyramid along its y-axis. Animatable.
     */
    height: CoreGraphics.CGFloat
    /**
     * The extent of the pyramid along its z-axis. Animatable.
     */
    length: CoreGraphics.CGFloat
    /**
     * The number of subdivisions in each face of the pyramid along its x-axis. Animatable.
     */
    widthSegmentCount: Swift.Int
    /**
     * The number of subdivisions in each face of the pyramid along its y-axis. Animatable.
     */
    heightSegmentCount: Swift.Int
    /**
     * The number of subdivisions in each face of the pyramid along its z-axis. Animatable.
     */
    lengthSegmentCount: Swift.Int
    /**
     * Creates a pyramid geometry with the specified width, height, and length.
     * @paramLabel sources
     * @paramLabel elements
     */
    constructor(sources: SceneKit.SCNGeometrySource[], elements: SceneKit.SCNGeometryElement[]);
    /**
     * Creates a pyramid geometry with the specified width, height, and length.
     */
    constructor();
}