import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MapKit from 'MapKit';

/**
 * An open polygon overlay consisting of one or more connected line segments. 
 */
export class MKPolyline extends MapKit.MKMultiPoint{
    /**
     * Creates a polyline object from the specified set of coordinates.
     * @paramLabel points
     * @paramLabel count
     */
    constructor(points: Swift.UnsafePointer<MapKit.MKMapPoint>, count: Swift.Int);
    /**
     * Creates a polyline object from the specified set of coordinates.
     * @paramLabel coordinates
     * @paramLabel count
     */
    constructor(coordinates: Swift.UnsafePointer<CoreLocation.CLLocationCoordinate2D>, count: Swift.Int);
    /**
     * Creates a polyline object from the specified set of coordinates.
     */
    constructor();
}