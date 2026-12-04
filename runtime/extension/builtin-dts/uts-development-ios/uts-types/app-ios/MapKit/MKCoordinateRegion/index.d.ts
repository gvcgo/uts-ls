import * as Swift from 'Swift';
import * as CoreLocation from 'CoreLocation';
import * as MapKit from 'MapKit';

/**
 * A rectangular geographic region centered around a specific latitude and longitude.
 */
export class MKCoordinateRegion{
    /**
     * Returns the region that corresponds to the specified map rectangle.
     */
    constructor();
    /**
     * Returns the region that corresponds to the specified map rectangle.
     * @paramLabel center
     * @paramLabel span
     */
    constructor(center: CoreLocation.CLLocationCoordinate2D, span: MapKit.MKCoordinateSpan);
    /**
     * Returns the region that corresponds to the specified map rectangle.
     * @paramLabel center
     * @paramLabel latitudinalMeters
     * @paramLabel longitudinalMeters
     */
    constructor(center: CoreLocation.CLLocationCoordinate2D, latitudinalMeters: Swift.Double, longitudinalMeters: Swift.Double);
    /**
     * Returns the region that corresponds to the specified map rectangle.
     * @paramLabel _
     */
    constructor(param1: MapKit.MKMapRect);
}