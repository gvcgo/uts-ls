import * as ObjectiveC from 'ObjectiveC';
import * as MapKit from 'MapKit';

/**
 * The visual representation of multiple polygon overlays. 
 */
export class MKMultiPolygonRenderer extends MapKit.MKOverlayPathRenderer{
    /**
     * Initializes and returns a renderer that handles drawing for the specified multipolygon overlay object.
     * @paramLabel multiPolygon
     */
    constructor(multiPolygon: MapKit.MKMultiPolygon);
    /**
     * The multipolygon object that the renderer uses to draw the overlay’s contents.
     */
    multiPolygon: MapKit.MKMultiPolygon
    /**
     * Initializes and returns a renderer that handles drawing for the specified multipolygon overlay object.
     * @paramLabel overlay
     */
    constructor(overlay: MapKit.MKOverlay);
    /**
     * Initializes and returns a renderer that handles drawing for the specified multipolygon overlay object.
     */
    constructor();
}