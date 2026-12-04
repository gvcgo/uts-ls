import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as EventKit from 'EventKit';

/**
 * A class that represents an alarm.
 */
export class EKAlarm extends EventKit.EKObject{
    /**
     * Creates and returns an alarm with a relative offset.
     * @paramLabel absoluteDate
     */
    constructor(absoluteDate: Foundation.Date);
    /**
     * Creates and returns an alarm with a relative offset.
     * @paramLabel relativeOffset
     */
    constructor(relativeOffset: Swift.Double);
    /**
     * The offset from the start of an event, at which the alarm fires.
     */
    relativeOffset: Swift.Double
    /**
     * The absolute date for the alarm.
     */
    absoluteDate: Foundation.Date
    /**
     * The location to trigger an alarm.
     */
    structuredLocation: EventKit.EKStructuredLocation
    /**
     * A value indicating how a location-based alarm is triggered.
     */
    proximity: EventKit.EKAlarmProximity
    /**
     * Creates and returns an alarm with a relative offset.
     */
    constructor();
}