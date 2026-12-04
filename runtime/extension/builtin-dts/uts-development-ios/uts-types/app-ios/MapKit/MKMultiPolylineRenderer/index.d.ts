import * as ObjectiveC from 'ObjectiveC';
import * as MapKit from 'MapKit';

/**
 * A visual representation of multiple polyline overlay objects.  
 */
export class MKMultiPolylineRenderer extends MapKit.MKOverlayPathRenderer{
    /**
     * Creates an object that renders a visual representation of multiple polyline objects.
     * @paramLabel multiPolyline
     */
    constructor(multiPolyline: MapKit.MKMultiPolyline);
    /**
     * An object that represents multiple polyline shapes, each consisting of one or more connected line segments.
     */
    multiPolyline: MapKit.MKMultiPolyline
    /**
     * Creates an object that renders a visual representation of multiple polyline objects.
     * @paramLabel overlay
     */
    constructor(overlay: MapKit.MKOverlay);
    /**
     * Creates an object that renders a visual representation of multiple polyline objects.
     */
    constructor();
}