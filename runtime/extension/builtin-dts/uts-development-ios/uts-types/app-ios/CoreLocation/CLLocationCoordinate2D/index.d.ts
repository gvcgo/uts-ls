import * as Swift from 'Swift';
import * as CoreLocation from 'CoreLocation';

/**
 * The latitude and longitude associated with a location, specified using the WGS 84 reference frame.
 */
export class CLLocationCoordinate2D{
    /**
     * Creates a location coordination object with the specified latitude and longitude values.
     */
    constructor();
    /**
     * Creates a location coordination object with the specified latitude and longitude values.
     * @paramLabel latitude
     * @paramLabel longitude
     */
    constructor(latitude: Swift.Double, longitude: Swift.Double);
}