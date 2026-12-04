import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MapKit from 'MapKit';

/**
 * An open polygon overlay made of line segments that follow the contours of the Earth to create the shortest path between the specified points.
 */
export class MKGeodesicPolyline extends MapKit.MKPolyline{
    /**
     * Creates and returns a geodesic polyline using the specified coordinates.
     * @paramLabel points
     * @paramLabel count
     */
    constructor(points: Swift.UnsafePointer<MapKit.MKMapPoint>, count: Swift.Int);
    /**
     * Creates and returns a geodesic polyline using the specified coordinates.
     * @paramLabel coordinates
     * @paramLabel count
     */
    constructor(coordinates: Swift.UnsafePointer<CoreLocation.CLLocationCoordinate2D>, count: Swift.Int);
    /**
     * Creates and returns a geodesic polyline using the specified coordinates.
     */
    constructor();
}