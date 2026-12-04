import * as ObjectiveC from 'ObjectiveC';
import * as HomeKit from 'HomeKit';
import * as Foundation from 'Foundation';

/**
 * A mutable event that fires at a specified time.
 */
export class HMMutableCalendarEvent extends HomeKit.HMCalendarEvent{
    /**
     * The date components that specify when the event is triggered.
     */
    fireDateComponents: Foundation.DateComponents
    /**
     * @paramLabel fire
     */
    constructor(fire: Foundation.DateComponents);
}