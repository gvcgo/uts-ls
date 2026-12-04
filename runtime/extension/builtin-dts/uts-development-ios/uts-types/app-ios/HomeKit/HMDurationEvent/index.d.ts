import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as HomeKit from 'HomeKit';

/**
 * An event that ends after the specified time duration.
 */
export class HMDurationEvent extends HomeKit.HMTimeEvent{
    /**
     * Creates a duration event with the specified time duration.
     * @paramLabel duration
     */
    constructor(duration: Swift.Double);
    /**
     * The event's duration, in seconds.
     */
    duration: Swift.Double
}