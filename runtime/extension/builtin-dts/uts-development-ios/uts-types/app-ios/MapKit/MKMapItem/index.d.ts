import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as MapKit from 'MapKit';

/**
 * A point of interest on the map.  
 */
export class MKMapItem extends ObjectiveC.NSObject{
    /**
     * The placemark object containing the location information.
     */
    placemark: MapKit.MKPlacemark
    /**
     * A Boolean value indicating whether the map item represents the user’s current location.
     */
    isCurrentLocation: Swift.Bool
    /**
     * The descriptive name associated with the map item.
     */
    name: Swift.String
    /**
     * The phone number associated with a business at the specified location.
     */
    phoneNumber: Swift.String
    /**
     * The URL associated with the specified location.
     */
    url: Foundation.URL
    /**
     * The time zone of the specified location.
     */
    timeZone: Foundation.TimeZone
    /**
     * The point of interest category for the map item.
     */
    pointOfInterestCategory: MapKit.MKPointOfInterestCategory
    /**
     * Creates and returns a singleton map item object representing the device’s current location. 
     */
    static forCurrentLocation(): MapKit.MKMapItem;
    /**
     * Initializes and returns a map item object using the specified placemark object.
     * @paramLabel placemark
     */
    constructor(placemark: MapKit.MKPlacemark);
    /**
     * Opens the Maps app from a particular scene using the specified options.
     * @paramLabel launchOptions
     */
    openInMaps(launchOptions: ): Swift.Bool;
    /**
     * Opens the Maps app from a particular scene using the specified map items and options.
     * @paramLabel with
     * @paramLabel launchOptions
     */
    static openMaps(_with: MapKit.MKMapItem[], launchOptions: ): Swift.Bool;
    /**
     * Opens the Maps app from a particular scene using the specified options.
     * @paramLabel launchOptions
     * @paramLabel from
     * @paramLabel completionHandler
     */
    openInMaps(launchOptions: , from: UIKit.UIScene, completionHandler: (param0: (Swift.Bool))=> void): void;
    /**
     * Opens the Maps app from a particular scene using the specified options.
     * @paramLabel launchOptions
     * @paramLabel from
     */
    openInMaps(launchOptions: , from: UIKit.UIScene): Swift.Bool;
    /**
     * Opens the Maps app from a particular scene using the specified map items and options.
     * @paramLabel with
     * @paramLabel launchOptions
     * @paramLabel from
     * @paramLabel completionHandler
     */
    static openMaps(_with: MapKit.MKMapItem[], launchOptions: , from: UIKit.UIScene, completionHandler: (param0: (Swift.Bool))=> void): void;
    /**
     * Opens the Maps app from a particular scene using the specified map items and options.
     * @paramLabel with
     * @paramLabel launchOptions
     * @paramLabel from
     */
    static openMaps(_with: MapKit.MKMapItem[], launchOptions: , from: UIKit.UIScene): Swift.Bool;
    /**
     * Initializes and returns a map item object using the specified placemark object.
     */
    constructor();
}