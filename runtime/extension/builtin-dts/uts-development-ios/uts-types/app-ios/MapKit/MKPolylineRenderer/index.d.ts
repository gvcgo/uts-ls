import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as MapKit from 'MapKit';

/**
 * A visual representation of any polyline overlay object.  
 */
export class MKPolylineRenderer extends MapKit.MKOverlayPathRenderer{
    /**
     * Creates a new overlay view using the specified polyline overlay object
     * @paramLabel polyline
     */
    constructor(polyline: MapKit.MKPolyline);
    /**
     * The polyline overlay object that contains the information used to draw the overlay. 
     */
    polyline: MapKit.MKPolyline
    /**
     * The unit distance along the line where the stroke starts.
     */
    strokeStart: CoreGraphics.CGFloat
    /**
     * The unit distance along the line where the stroke ends.
     */
    strokeEnd: CoreGraphics.CGFloat
    /**
     * Creates a new overlay view using the specified polyline overlay object
     * @paramLabel overlay
     */
    constructor(overlay: MapKit.MKOverlay);
    /**
     * Creates a new overlay view using the specified polyline overlay object
     */
    constructor();
}