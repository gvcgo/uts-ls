import * as ObjectiveC from 'ObjectiveC';
import * as CoreLocation from 'CoreLocation';
import * as Swift from 'Swift';

/**
 * A base class representing an area that can be monitored.
 */
export class CLRegion extends ObjectiveC.NSObject{
    /**
     * The identifier for the region object.
     */
    identifier: Swift.String
    /**
     * A Boolean indicating that notifications are generated upon entry into the region.
     */
    notifyOnEntry: Swift.Bool
    /**
     * A Boolean indicating that notifications are generated upon exit from the region.
     */
    notifyOnExit: Swift.Bool
    /**
     * Initializes and returns a region object defining a circular area. 
     */
    constructor();
}