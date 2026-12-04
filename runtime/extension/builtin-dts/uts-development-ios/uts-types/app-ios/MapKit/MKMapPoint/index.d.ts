import * as CoreLocation from 'CoreLocation';
import * as Swift from 'Swift';
import * as MapKit from 'MapKit';

/**
 * A point on a two-dimensional map projection.
 */
export class MKMapPoint{
    /**
     * Returns the map point data structure that corresponds to the specified coordinate. 
     */
    constructor();
    /**
     * Returns the map point data structure that corresponds to the specified coordinate. 
     * @paramLabel x
     * @paramLabel y
     */
    constructor(x: Swift.Double, y: Swift.Double);
    /**
     * Returns the map point data structure that corresponds to the specified coordinate. 
     * @paramLabel _
     */
    constructor(param1: CoreLocation.CLLocationCoordinate2D);
    /**
     * Returns the latitude and longitude that corresponds to the specified map point.
     */
    coordinate: CoreLocation.CLLocationCoordinate2D
    /**
     * Returns the number of meters between two map points.
     * @paramLabel to
     */
    distance(to: MapKit.MKMapPoint): Swift.Double;
}