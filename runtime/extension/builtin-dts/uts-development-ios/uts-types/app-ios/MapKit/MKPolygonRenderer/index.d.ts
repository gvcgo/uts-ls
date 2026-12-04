import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as MapKit from 'MapKit';

/**
 * The visual representation of a single polygon overlay.  
 */
export class MKPolygonRenderer extends MapKit.MKOverlayPathRenderer{
    /**
     * Creates a new renderer that handles drawing for the specified polygon overlay object.
     * @paramLabel polygon
     */
    constructor(polygon: MapKit.MKPolygon);
    /**
     * The polygon object that contains the information used to draw the overlay’s contents.
     */
    polygon: MapKit.MKPolygon
    /**
     * The unit distance along the polygon where the stroke starts.
     */
    strokeStart: CoreGraphics.CGFloat
    /**
     * The unit distance along the polygon where the stroke ends.
     */
    strokeEnd: CoreGraphics.CGFloat
    /**
     * Creates a new renderer that handles drawing for the specified polygon overlay object.
     * @paramLabel overlay
     */
    constructor(overlay: MapKit.MKOverlay);
    /**
     * Creates a new renderer that handles drawing for the specified polygon overlay object.
     */
    constructor();
}