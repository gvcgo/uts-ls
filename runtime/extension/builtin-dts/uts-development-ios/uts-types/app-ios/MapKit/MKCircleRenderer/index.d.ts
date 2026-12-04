import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as MapKit from 'MapKit';

/**
 * The visual representation of a circular overlay. 
 */
export class MKCircleRenderer extends MapKit.MKOverlayPathRenderer{
    /**
     * Creates a new overlay view using the specified circle overlay object.
     * @paramLabel circle
     */
    constructor(circle: MapKit.MKCircle);
    /**
     * The circle overlay object that contains the information used to draw the overlay.
     */
    circle: MapKit.MKCircle
    /**
     * The unit distance along the circle where the stroke starts.
     */
    strokeStart: CoreGraphics.CGFloat
    /**
     * The unit distance along the circle where the stroke ends.
     */
    strokeEnd: CoreGraphics.CGFloat
    /**
     * Creates a new overlay view using the specified circle overlay object.
     * @paramLabel overlay
     */
    constructor(overlay: MapKit.MKOverlay);
    /**
     * Creates a new overlay view using the specified circle overlay object.
     */
    constructor();
}