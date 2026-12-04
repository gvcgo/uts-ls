export * from "./LocationCategory"

import * as ObjectiveC from 'ObjectiveC';
import * as SensorKit from 'SensorKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * The user’s progess in their daily travel routine.
 */
export class SRVisit extends ObjectiveC.NSObject{
    /**
     * The location’s distance from the home-category location.
     */
    distanceFromHome: Swift.Double
    /**
     * A range of time within which the user arrives at a location of interest.
     */
    arrivalDateInterval: Foundation.DateInterval
    /**
     * A range of time within which the user departs from a location of interest.
     */
    departureDateInterval: Foundation.DateInterval
    /**
     * The location’s type.
     */
    locationCategory: SensorKit.SRVisit.LocationCategory
    /**
     * A value that maps to a unique geographic location.
     */
    identifier: Foundation.UUID
    constructor();
}