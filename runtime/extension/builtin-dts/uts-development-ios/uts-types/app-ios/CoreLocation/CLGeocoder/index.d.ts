import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreLocation from 'CoreLocation';
import * as Swift from 'Swift';

/**
 * An interface for converting between geographic coordinates and place names.
 */
export class CLGeocoder extends ObjectiveC.NSObject{
    /**
     * A Boolean value indicating whether the receiver is in the middle of geocoding its value.
     */
    isGeocoding: Swift.Bool
    /**
     * Submits a reverse-geocoding request for the specified location.  
     * @paramLabel _
     * @paramLabel completionHandler
     */
    reverseGeocodeLocation(param1: CoreLocation.CLLocation, completionHandler: (param0: [CoreLocation.CLPlacemark[], Error])=> void): void;
    /**
     * Submits a reverse-geocoding request for the specified location.  
     * @paramLabel _
     */
    reverseGeocodeLocation(param1: CoreLocation.CLLocation): CoreLocation.CLPlacemark[];
    /**
     * Submits a reverse-geocoding request for the specified location.  
     * @paramLabel _
     * @paramLabel preferredLocale
     * @paramLabel completionHandler
     */
    reverseGeocodeLocation(param1: CoreLocation.CLLocation, preferredLocale: Foundation.Locale, completionHandler: (param0: [CoreLocation.CLPlacemark[], Error])=> void): void;
    /**
     * Submits a reverse-geocoding request for the specified location.  
     * @paramLabel _
     * @paramLabel preferredLocale
     */
    reverseGeocodeLocation(param1: CoreLocation.CLLocation, preferredLocale: Foundation.Locale): CoreLocation.CLPlacemark[];
    /**
     * Submits a forward-geocoding request using the specified address dictionary.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    geocodeAddressDictionary(param1: , completionHandler: (param0: [CoreLocation.CLPlacemark[], Error])=> void): void;
    /**
     * Submits a forward-geocoding request using the specified string and region information.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    geocodeAddressString(param1: Swift.String, completionHandler: (param0: [CoreLocation.CLPlacemark[], Error])=> void): void;
    /**
     * Submits a forward-geocoding request using the specified string and region information.
     * @paramLabel _
     */
    geocodeAddressString(param1: Swift.String): CoreLocation.CLPlacemark[];
    /**
     * Submits a forward-geocoding request using the specified string and region information.
     * @paramLabel _
     * @paramLabel in
     * @paramLabel completionHandler
     */
    geocodeAddressString(param1: Swift.String, _in: CoreLocation.CLRegion, completionHandler: (param0: [CoreLocation.CLPlacemark[], Error])=> void): void;
    /**
     * Submits a forward-geocoding request using the specified string and region information.
     * @paramLabel _
     * @paramLabel in
     */
    geocodeAddressString(param1: Swift.String, _in: CoreLocation.CLRegion): CoreLocation.CLPlacemark[];
    /**
     * Submits a forward-geocoding request using the specified string and region information.
     * @paramLabel _
     * @paramLabel in
     * @paramLabel preferredLocale
     * @paramLabel completionHandler
     */
    geocodeAddressString(param1: Swift.String, _in: CoreLocation.CLRegion, preferredLocale: Foundation.Locale, completionHandler: (param0: [CoreLocation.CLPlacemark[], Error])=> void): void;
    /**
     * Submits a forward-geocoding request using the specified string and region information.
     * @paramLabel _
     * @paramLabel in
     * @paramLabel preferredLocale
     */
    geocodeAddressString(param1: Swift.String, _in: CoreLocation.CLRegion, preferredLocale: Foundation.Locale): CoreLocation.CLPlacemark[];
    /**
     * Cancels a pending geocoding request.
     */
    cancelGeocode(): void;
    constructor();
}