import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as HomeKit from 'HomeKit';

/**
 * A mutable event that fires at the specified temporal offset to a significant event.
 */
export class HMMutableSignificantTimeEvent extends HomeKit.HMSignificantTimeEvent{
    /**
     * The significant time-based event that is used to calculate when the event fires.
     */
    significantEvent: HomeKit.HMSignificantEvent
    /**
     * The offset from the significant event that this event fires at.
     */
    offset: Foundation.DateComponents
    /**
     * @paramLabel significantEvent
     * @paramLabel offset
     */
    constructor(significantEvent: HomeKit.HMSignificantEvent, offset: Foundation.DateComponents);
}