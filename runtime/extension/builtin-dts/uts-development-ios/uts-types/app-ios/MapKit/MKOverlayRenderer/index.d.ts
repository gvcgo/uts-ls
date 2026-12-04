import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';
import * as MapKit from 'MapKit';

/**
 * The shared infrastructure used to draw overlays on the map surface. 
 */
export class MKOverlayRenderer extends ObjectiveC.NSObject{
    /**
     * Initializes and returns the overlay renderer and associates it with the specified overlay object.
     * @paramLabel overlay
     */
    constructor(overlay: MapKit.MKOverlay);
    /**
     * The overlay object containing the data for drawing.
     */
    overlay: MapKit.MKOverlay
    /**
     * Returns the point in the overlay renderer’s drawing area corresponding to the specified point on the map.
     * @paramLabel for
     */
    point(_for: MapKit.MKMapPoint): CoreFoundation.CGPoint;
    /**
     * Returns the point on the map that corresponds to the specified point in the overlay renderer’s drawing area. 
     * @paramLabel for
     */
    mapPoint(_for: CoreFoundation.CGPoint): MapKit.MKMapPoint;
    /**
     * Returns the rectangle in the overlay renderer’s drawing area corresponding to the specified rectangle on the map.
     * @paramLabel for
     */
    rect(_for: MapKit.MKMapRect): CoreFoundation.CGRect;
    /**
     * Returns the rectangle on the map that corresponds to the specified rectangle in the overlay renderer’s drawing area. 
     * @paramLabel for
     */
    mapRect(_for: CoreFoundation.CGRect): MapKit.MKMapRect;
    /**
     * Returns a Boolean value indicating whether the overlay view is ready to draw its content.
     * @paramLabel _
     * @paramLabel zoomScale
     */
    canDraw(param1: MapKit.MKMapRect, zoomScale: CoreGraphics.CGFloat): Swift.Bool;
    /**
     * Draws the overlay’s contents at the specified location on the map. 
     * @paramLabel _
     * @paramLabel zoomScale
     * @paramLabel in
     */
    draw(param1: MapKit.MKMapRect, zoomScale: CoreGraphics.CGFloat, _in: CoreGraphics.CGContext): void;
    /**
     * Invalidates the specified portion of the overlay but only at the specified zoom scale.
     */
    setNeedsDisplay(): void;
    /**
     * Invalidates the specified portion of the overlay but only at the specified zoom scale.
     * @paramLabel _
     */
    setNeedsDisplay(param1: MapKit.MKMapRect): void;
    /**
     * Invalidates the specified portion of the overlay but only at the specified zoom scale.
     * @paramLabel _
     * @paramLabel zoomScale
     */
    setNeedsDisplay(param1: MapKit.MKMapRect, zoomScale: CoreGraphics.CGFloat): void;
    /**
     * The amount of transparency to apply to the overlay.
     */
    alpha: CoreGraphics.CGFloat
    /**
     * The scale factor used to draw the overlay’s content.
     */
    contentScaleFactor: CoreGraphics.CGFloat
    /**
     * The blend mode to apply to the overlay.
     */
    blendMode: CoreGraphics.CGBlendMode
    /**
     * Initializes and returns the overlay renderer and associates it with the specified overlay object.
     */
    constructor();
}