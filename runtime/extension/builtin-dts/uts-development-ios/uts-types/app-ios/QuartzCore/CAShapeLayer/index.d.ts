import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as QuartzCore from 'QuartzCore';
import * as CoreGraphics from 'CoreGraphics';

/**
 * A layer that draws a cubic Bezier spline in its coordinate space. 
 */
export class CAShapeLayer extends QuartzCore.CALayer{
    /**
     * The path defining the shape to be rendered. Animatable.
     */
    path: CoreGraphics.CGPath
    /**
     * The color used to fill the shape’s path. Animatable.
     */
    fillColor: CoreGraphics.CGColor
    /**
     * The fill rule used when filling the shape’s path.
     */
    fillRule: QuartzCore.CAShapeLayerFillRule
    /**
     * The color used to stroke the shape’s path. Animatable.
     */
    strokeColor: CoreGraphics.CGColor
    /**
     * The relative location at which to begin stroking the path. Animatable.
     */
    strokeStart: CoreGraphics.CGFloat
    /**
     * The relative location at which to stop stroking the path. Animatable.
     */
    strokeEnd: CoreGraphics.CGFloat
    /**
     * Specifies the line width of the shape’s path. Animatable.
     */
    lineWidth: CoreGraphics.CGFloat
    /**
     * The miter limit used when stroking the shape’s path. Animatable.
     */
    miterLimit: CoreGraphics.CGFloat
    /**
     * Specifies the line cap style for the shape’s path.
     */
    lineCap: QuartzCore.CAShapeLayerLineCap
    /**
     * Specifies the line join style for the shape’s path.
     */
    lineJoin: QuartzCore.CAShapeLayerLineJoin
    /**
     * The dash phase applied to the shape’s path when stroked. Animatable.
     */
    lineDashPhase: CoreGraphics.CGFloat
    /**
     * The dash pattern applied to the shape’s path when stroked.
     */
    lineDashPattern: Foundation.NSNumber[]
    constructor();
    /**
     * @paramLabel layer
     */
    constructor(layer: any);
}