import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';

/**
 * The configuration for this device.
 */
export class STScreenTimeConfiguration extends ObjectiveC.NSObject{
    /**
     * A Boolean that indicates whether the device is currently enforcing child restrictions.
     */
    enforcesChildRestrictions: Swift.Bool
}