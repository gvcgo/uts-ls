import * as ObjectiveC from 'ObjectiveC';
import * as MapKit from 'MapKit';
import * as CoreLocation from 'CoreLocation';
import * as Swift from 'Swift';

/**
 * An annotation that reflects the user's current location on the map.  
 */
export class MKUserLocation extends ObjectiveC.NSObject{
    /**
     * A Boolean value indicating whether the user’s location is currently being updated.
     */
    isUpdating: Swift.Bool
    /**
     * The current location of the device.
     */
    location: CoreLocation.CLLocation
    /**
     * The heading of the user location.
     */
    heading: CoreLocation.CLHeading
    /**
     * The title to display for the user location annotation.
     */
    title: Swift.String
    /**
     * The subtitle to display for the user location annotation.
     */
    subtitle: Swift.String
    constructor();
}