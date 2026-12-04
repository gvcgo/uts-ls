import * as ObjectiveC from 'ObjectiveC';
import * as MapKit from 'MapKit';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CoreGraphics from 'CoreGraphics';
import * as UIKit from 'UIKit';

/**
 * The visual representation of a path-based overlay. 
 */
export class MKOverlayPathRenderer extends MapKit.MKOverlayRenderer{
    /**
     * The fill color to use for the path.
     */
    fillColor: UIKit.UIColor
    /**
     * The stroke color to use for the path.
     */
    strokeColor: UIKit.UIColor
    /**
     * The stroke width to use for the path.
     */
    lineWidth: CoreGraphics.CGFloat
    /**
     * The line join style to apply to corners of the path.
     */
    lineJoin: CoreGraphics.CGLineJoin
    /**
     * The line cap style to apply to the open ends of the path.
     */
    lineCap: CoreGraphics.CGLineCap
    /**
     * The limiting value that helps avoid spikes at junctions between connected line segments.
     */
    miterLimit: CoreGraphics.CGFloat
    /**
     * The offset (in points) at which to start drawing the dash pattern.
     */
    lineDashPhase: CoreGraphics.CGFloat
    /**
     * An array of numbers specifying the dash pattern to use for the path.
     */
    lineDashPattern: Foundation.NSNumber[]
    /**
     * A Boolean that determines if the overlay is rendered as a bitmap before compositing.
     */
    shouldRasterize: Swift.Bool
    /**
     * Creates the path for the overlay.
     */
    createPath(): void;
    /**
     * The path representing the overlay’s shape.
     */
    path: CoreGraphics.CGPath
    /**
     * Updates the path associated with the overlay renderer.
     */
    invalidatePath(): void;
    /**
     * Applies the receiver’s current stroke-related drawing properties to the specified graphics context.
     * @paramLabel to
     * @paramLabel atZoomScale
     */
    applyStrokeProperties(to: CoreGraphics.CGContext, atZoomScale: CoreGraphics.CGFloat): void;
    /**
     * Applies the receiver’s current fill-related drawing properties to the specified graphics context.
     * @paramLabel to
     * @paramLabel atZoomScale
     */
    applyFillProperties(to: CoreGraphics.CGContext, atZoomScale: CoreGraphics.CGFloat): void;
    /**
     * Draws a line along the specified path.
     * @paramLabel _
     * @paramLabel in
     */
    strokePath(param1: CoreGraphics.CGPath, _in: CoreGraphics.CGContext): void;
    /**
     * Fills the area enclosed by the specified path.
     * @paramLabel _
     * @paramLabel in
     */
    fillPath(param1: CoreGraphics.CGPath, _in: CoreGraphics.CGContext): void;
    /**
     * @paramLabel overlay
     */
    constructor(overlay: MapKit.MKOverlay);
    constructor();
}