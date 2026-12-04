import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';
import * as CoreGraphics from 'CoreGraphics';
import * as SceneKit from 'SceneKit';

/**
 * A geometry based on a string of text, optionally extruded to create a three-dimensional object. 
 */
export class SCNText extends SceneKit.SCNGeometry{
    /**
     * Creates a text geometry from a specified string, extruded with a specified depth.
     * @paramLabel string
     * @paramLabel extrusionDepth
     */
    constructor(_string: any, extrusionDepth: CoreGraphics.CGFloat);
    /**
     * The extent of the extruded text in the z-axis direction. Animatable.
     */
    extrusionDepth: CoreGraphics.CGFloat
    /**
     * The string object whose text the geometry represents.
     */
    string: any
    /**
     * The font that SceneKit uses to create geometry from the text.
     */
    font: UIKit.UIFont
    /**
     * A Boolean value that specifies whether SceneKit wraps long lines of text.
     */
    isWrapped: Swift.Bool
    /**
     * A rectangle specifying the area in which SceneKit should lay out the text.
     */
    containerFrame: CoreFoundation.CGRect
    /**
     * A constant that specifies how SceneKit truncates text that is too long to fit its container.
     */
    truncationMode: Swift.String
    /**
     * A constant that specifies how SceneKit horizontally aligns each line of text within its container.
     */
    alignmentMode: Swift.String
    /**
     * The width or depth of each chamfered edge. Animatable.
     */
    chamferRadius: CoreGraphics.CGFloat
    /**
     * A path that determines the cross-sectional contour of each chamfered edge.
     */
    chamferProfile: UIKit.UIBezierPath
    /**
     * A number that determines the accuracy or smoothness of the text geometry.
     */
    flatness: CoreGraphics.CGFloat
    /**
     * Creates a text geometry from a specified string, extruded with a specified depth.
     * @paramLabel sources
     * @paramLabel elements
     */
    constructor(sources: SceneKit.SCNGeometrySource[], elements: SceneKit.SCNGeometryElement[]);
    /**
     * Creates a text geometry from a specified string, extruded with a specified depth.
     */
    constructor();
}