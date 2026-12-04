import * as ObjectiveC from 'ObjectiveC';
import * as HomeKit from 'HomeKit';
import * as Swift from 'Swift';

/**
 * A mutable event that fires after the specified time duration.
 */
export class HMMutableDurationEvent extends HomeKit.HMDurationEvent{
    /**
     * The event's duration, in seconds.
     */
    duration: Swift.Double
    /**
     * @paramLabel duration
     */
    constructor(duration: Swift.Double);
}