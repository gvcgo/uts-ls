import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreLocation from 'CoreLocation';
import * as MapKit from 'MapKit';

/**
 * A user-friendly description of a location on the map.  
 */
export class MKPlacemark extends CoreLocation.CLPlacemark{
    /**
     * Initializes and returns a placemark object using the specified coordinate and Address Book dictionary.
     * @paramLabel coordinate
     */
    constructor(coordinate: CoreLocation.CLLocationCoordinate2D);
    /**
     * Initializes and returns a placemark object using the specified coordinate and Address Book dictionary.
     * @paramLabel coordinate
     * @paramLabel addressDictionary
     */
    constructor(coordinate: CoreLocation.CLLocationCoordinate2D, addressDictionary: );
    /**
     * The abbreviated country or region name.
     */
    countryCode: Swift.String
    /**
     * Initializes and returns a placemark object using the specified coordinate and Address Book dictionary.
     * @paramLabel placemark
     */
    constructor(placemark: CoreLocation.CLPlacemark);
}