import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MapKit from 'MapKit';

/**
 * A closed polygon overlay.
 */
export class MKPolygon extends MapKit.MKMultiPoint{
    /**
     * Creates and returns a polygon object from the specified set of coordinates and interior polygons.
     * @paramLabel points
     * @paramLabel count
     */
    constructor(points: Swift.UnsafePointer<MapKit.MKMapPoint>, count: Swift.Int);
    /**
     * Creates and returns a polygon object from the specified set of coordinates and interior polygons.
     * @paramLabel points
     * @paramLabel count
     * @paramLabel interiorPolygons
     */
    constructor(points: Swift.UnsafePointer<MapKit.MKMapPoint>, count: Swift.Int, interiorPolygons: MapKit.MKPolygon[]);
    /**
     * Creates and returns a polygon object from the specified set of coordinates and interior polygons.
     * @paramLabel coordinates
     * @paramLabel count
     */
    constructor(coordinates: Swift.UnsafePointer<CoreLocation.CLLocationCoordinate2D>, count: Swift.Int);
    /**
     * Creates and returns a polygon object from the specified set of coordinates and interior polygons.
     * @paramLabel coordinates
     * @paramLabel count
     * @paramLabel interiorPolygons
     */
    constructor(coordinates: Swift.UnsafePointer<CoreLocation.CLLocationCoordinate2D>, count: Swift.Int, interiorPolygons: MapKit.MKPolygon[]);
    /**
     * The array of polygons nested inside the receiver.
     */
    interiorPolygons: MapKit.MKPolygon[]
    /**
     * Creates and returns a polygon object from the specified set of coordinates and interior polygons.
     */
    constructor();
}