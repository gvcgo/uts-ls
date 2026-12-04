import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';
import * as SceneKit from 'SceneKit';

/**
 * A six-sided polyhedron geometry whose faces are all rectangles, optionally with rounded edges and corners.
 */
export class SCNBox extends SceneKit.SCNGeometry{
    /**
     * Creates a box geometry with the specified width, height, length, and chamfer radius.
     * @paramLabel width
     * @paramLabel height
     * @paramLabel length
     * @paramLabel chamferRadius
     */
    constructor(width: CoreGraphics.CGFloat, height: CoreGraphics.CGFloat, length: CoreGraphics.CGFloat, chamferRadius: CoreGraphics.CGFloat);
    /**
     * The extent of the box along its x-axis. Animatable.
     */
    width: CoreGraphics.CGFloat
    /**
     * The extent of the box along its y-axis. Animatable.
     */
    height: CoreGraphics.CGFloat
    /**
     * The extent of the box along its z-axis. Animatable.
     */
    length: CoreGraphics.CGFloat
    /**
     * The radius of curvature for the edges and corners of the box. Animatable.
     */
    chamferRadius: CoreGraphics.CGFloat
    /**
     * The number of subdivisions in each face of the box along its x-axis. Animatable.
     */
    widthSegmentCount: Swift.Int
    /**
     * The number of subdivisions in each face of the box along its y-axis. Animatable.
     */
    heightSegmentCount: Swift.Int
    /**
     * The number of subdivisions in each face of the box along its z-axis. Animatable.
     */
    lengthSegmentCount: Swift.Int
    /**
     * The number of line segments used to create each rounded edge of the box. Animatable.
     */
    chamferSegmentCount: Swift.Int
    /**
     * Creates a box geometry with the specified width, height, length, and chamfer radius.
     * @paramLabel sources
     * @paramLabel elements
     */
    constructor(sources: SceneKit.SCNGeometrySource[], elements: SceneKit.SCNGeometryElement[]);
    /**
     * Creates a box geometry with the specified width, height, length, and chamfer radius.
     */
    constructor();
}