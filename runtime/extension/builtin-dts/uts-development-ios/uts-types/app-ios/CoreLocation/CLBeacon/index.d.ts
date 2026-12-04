import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreLocation from 'CoreLocation';
import * as Foundation from 'Foundation';

/**
 * Information about an observed iBeacon device and its relative distance to the user’s device.
 */
export class CLBeacon extends ObjectiveC.NSObject{
    /**
     * A timestamp representing when the beacon was observed.
     */
    timestamp: Foundation.Date
    /**
     * The UUID that the observed beacon transmitted.
     */
    uuid: Foundation.UUID
    /**
     * The proximity ID of the beacon.
     */
    proximityUUID: Foundation.UUID
    /**
     * The major value that the observed beacon transmitted.
     */
    major: Foundation.NSNumber
    /**
     * The minor value that the observed beacon transmitted.
     */
    minor: Foundation.NSNumber
    /**
     * The relative distance to the beacon.
     */
    proximity: CoreLocation.CLProximity
    /**
     * The accuracy of the proximity value, measured in meters from the beacon.
     */
    accuracy: Swift.Double
    /**
     * The received signal strength of the beacon, measured in decibels.
     */
    rssi: Swift.Int
    constructor();
}