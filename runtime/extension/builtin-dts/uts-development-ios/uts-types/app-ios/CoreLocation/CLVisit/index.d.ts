import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreLocation from 'CoreLocation';
import * as Foundation from 'Foundation';

/**
 * Information about the user's location during a specific period of time. 
 */
export class CLVisit extends ObjectiveC.NSObject{
    /**
     * The approximate time at which the user arrived at the specified location.
     */
    arrivalDate: Foundation.Date
    /**
     * The approximate time at which the user left the specified location.
     */
    departureDate: Foundation.Date
    /**
     * The geographical coordinate information.
     */
    coordinate: CoreLocation.CLLocationCoordinate2D
    /**
     * The horizontal accuracy (in meters) of the specified coordinate.
     */
    horizontalAccuracy: Swift.Double
    constructor();
}