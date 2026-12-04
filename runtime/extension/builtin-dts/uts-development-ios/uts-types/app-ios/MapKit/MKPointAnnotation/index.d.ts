import * as ObjectiveC from 'ObjectiveC';
import * as CoreLocation from 'CoreLocation';
import * as MapKit from 'MapKit';

/**
 * A string-based piece of location-specific data that you apply to a specific point on a map.
 */
export class MKPointAnnotation extends MapKit.MKShape{
    /**
     * Creates a map annotation that shows a title string at a point on a map.
     */
    constructor();
    /**
     * The coordinate point of the annotation.
     */
    coordinate: CoreLocation.CLLocationCoordinate2D
}