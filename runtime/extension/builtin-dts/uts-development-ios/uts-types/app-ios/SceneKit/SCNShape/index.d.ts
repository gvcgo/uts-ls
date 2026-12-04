import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as UIKit from 'UIKit';
import * as SceneKit from 'SceneKit';

/**
 * A geometry based on a two-dimensional path, optionally extruded to create a three-dimensional object.
 */
export class SCNShape extends SceneKit.SCNGeometry{
    /**
     * Creates a shape geometry with the specified path and extrusion depth.
     * @paramLabel path
     * @paramLabel extrusionDepth
     */
    constructor(path: UIKit.UIBezierPath, extrusionDepth: CoreGraphics.CGFloat);
    /**
     * The two-dimensional path forming the basis of the shape.
     */
    path: UIKit.UIBezierPath
    /**
     * The thickness of the extruded shape along the z-axis. Animatable.
     */
    extrusionDepth: CoreGraphics.CGFloat
    /**
     * A constant specifying which ends of the extruded shape’s profile are chamfered.
     */
    chamferMode: SceneKit.SCNChamferMode
    /**
     * The width or depth of each chamfered edge. Animatable.
     */
    chamferRadius: CoreGraphics.CGFloat
    /**
     * A path that determines the cross-sectional contour of each chamfered edge.
     */
    chamferProfile: UIKit.UIBezierPath
    /**
     * Creates a shape geometry with the specified path and extrusion depth.
     * @paramLabel sources
     * @paramLabel elements
     */
    constructor(sources: SceneKit.SCNGeometrySource[], elements: SceneKit.SCNGeometryElement[]);
    /**
     * Creates a shape geometry with the specified path and extrusion depth.
     */
    constructor();
}