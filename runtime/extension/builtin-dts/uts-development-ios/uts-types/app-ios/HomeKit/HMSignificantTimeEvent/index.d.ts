import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as HomeKit from 'HomeKit';

/**
 * An event that fires at a time offset from a significant time-based event.
 */
export class HMSignificantTimeEvent extends HomeKit.HMTimeEvent{
    /**
     * Creates a new significant time event with the specified significant event and offset.
     * @paramLabel significantEvent
     * @paramLabel offset
     */
    constructor(significantEvent: HomeKit.HMSignificantEvent, offset: Foundation.DateComponents);
    /**
     * The significant time-based event that is used to calculate when the event fires.
     */
    significantEvent: HomeKit.HMSignificantEvent
    /**
     * The offset from the significant event that the event fires at.
     */
    offset: Foundation.DateComponents
}