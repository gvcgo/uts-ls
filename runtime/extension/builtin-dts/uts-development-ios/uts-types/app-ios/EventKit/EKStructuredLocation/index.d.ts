import * as ObjectiveC from 'ObjectiveC';
import * as CoreLocation from 'CoreLocation';
import * as Swift from 'Swift';
import * as EventKit from 'EventKit';

/**
 * 
 class that specifies a geofence to trigger the alarm of a calendar item.
 */
export class EKStructuredLocation extends EventKit.EKObject{
    /**
     * Creates a new structured location with the specified map item.
     * @paramLabel title
     */
    constructor(title: Swift.String);
    /**
     * The title of the location.
     */
    title: Swift.String
    /**
     * The core location.
     */
    geoLocation: CoreLocation.CLLocation
    /**
     * A minimum distance from the core location that would trigger the alarm or reminder.
     */
    radius: Swift.Double
    /**
     * Creates a new structured location with the specified map item.
     */
    constructor();
}