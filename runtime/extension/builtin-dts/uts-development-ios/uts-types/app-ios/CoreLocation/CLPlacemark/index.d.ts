import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CoreLocation from 'CoreLocation';

/**
 * A user-friendly description of a geographic coordinate, often containing the name of the place, its address, and other relevant information.
 */
export class CLPlacemark extends ObjectiveC.NSObject{
    /**
     * Creates and initializes a placemark object using the specified location and address information.
     * @paramLabel placemark
     */
    constructor(placemark: CoreLocation.CLPlacemark);
    /**
     * The location object containing latitude and longitude information.
     */
    location: CoreLocation.CLLocation
    /**
     * The geographic region associated with the placemark.
     */
    region: CoreLocation.CLRegion
    /**
     * The time zone associated with the placemark.
     */
    timeZone: Foundation.TimeZone
    /**
     * A dictionary containing the Address Book keys and values for the placemark.
     */
    addressDictionary: 
    /**
     * The name of the placemark.
     */
    name: Swift.String
    /**
     * The street address associated with the placemark.
     */
    thoroughfare: Swift.String
    /**
     * Additional street-level information for the placemark.
     */
    subThoroughfare: Swift.String
    /**
     * The city associated with the placemark.
     */
    locality: Swift.String
    /**
     * Additional city-level information for the placemark.
     */
    subLocality: Swift.String
    /**
     * The state or province associated with the placemark.
     */
    administrativeArea: Swift.String
    /**
     * Additional administrative area information for the placemark. 
     */
    subAdministrativeArea: Swift.String
    /**
     * The postal code associated with the placemark.
     */
    postalCode: Swift.String
    /**
     * The abbreviated country or region name.
     */
    isoCountryCode: Swift.String
    /**
     * The name of the country or region associated with the placemark.
     */
    country: Swift.String
    /**
     * The name of the inland water body associated with the placemark.
     */
    inlandWater: Swift.String
    /**
     * The name of the ocean associated with the placemark.
     */
    ocean: Swift.String
    /**
     * The relevant areas of interest associated with the placemark.
     */
    areasOfInterest: Swift.String[]
}