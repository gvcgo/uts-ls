import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as HomeKit from 'HomeKit';

/**
 * An event that fires at a specified time.
 */
export class HMCalendarEvent extends HomeKit.HMTimeEvent{
    /**
     * Creates a calendar event which fires based on the value of the supplied date components.
     * @paramLabel fire
     */
    constructor(fire: Foundation.DateComponents);
    /**
     * The date components that specify when the event is triggered.
     */
    fireDateComponents: Foundation.DateComponents
}