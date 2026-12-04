import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreLocation from 'CoreLocation';
import * as MapKit from 'MapKit';

/**
 * A circular overlay with a configurable radius that you center on a geographic coordinate.
 */
export class MKCircle extends MapKit.MKShape{
    /**
     * Creates and returns a circle object where the circular area is derived from the specified rectangle.
     * @paramLabel center
     * @paramLabel radius
     */
    constructor(center: CoreLocation.CLLocationCoordinate2D, radius: Swift.Double);
    /**
     * Creates and returns a circle object where the circular area is derived from the specified rectangle.
     * @paramLabel mapRect
     */
    constructor(mapRect: MapKit.MKMapRect);
    /**
     * The center point of the circular area, specified as a latitude and longitude. 
     */
    coordinate: CoreLocation.CLLocationCoordinate2D
    /**
     * The radius of the circular area, measured in meters.
     */
    radius: Swift.Double
    /**
     * The bounding rectangle of the circular area.
     */
    boundingMapRect: MapKit.MKMapRect
    /**
     * Creates and returns a circle object where the circular area is derived from the specified rectangle.
     */
    constructor();
}