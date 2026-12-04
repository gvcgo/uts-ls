import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An object representing the span of time between two dates that bridges to 
; use 
 when you need reference semantics or other Foundation-specific behavior.
 */
export class NSDateInterval extends ObjectiveC.NSObject{
    /**
     * The start date of the date interval.
     */
    startDate: Foundation.Date
    /**
     * The end date of the date interval.
     */
    endDate: Foundation.Date
    /**
     * The duration of the date interval.
     */
    duration: Swift.Double
    /**
     * Returns a date interval initialized from data in the given unarchiver.
     */
    constructor();
    /**
     * Returns a date interval initialized from data in the given unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Returns a date interval initialized from data in the given unarchiver.
     * @paramLabel start
     * @paramLabel duration
     */
    constructor(start: Foundation.Date, duration: Swift.Double);
    /**
     * Returns a date interval initialized from data in the given unarchiver.
     * @paramLabel start
     * @paramLabel end
     */
    constructor(start: Foundation.Date, end: Foundation.Date);
    /**
     * Compares the receiver with the specified date interval.
     * @paramLabel _
     */
    compare(param1: Foundation.DateInterval): Foundation.ComparisonResult;
    /**
     * Indicates whether the receiver is equal to the specified date interval.
     * @paramLabel to
     */
    isEqual(to: Foundation.DateInterval): Swift.Bool;
    /**
     * Indicates whether the receiver intersects with the specified date interval.
     * @paramLabel _
     */
    intersects(param1: Foundation.DateInterval): Swift.Bool;
    /**
     * Returns the intersection between the receiver and the specified date interval.
     * @paramLabel with
     */
    intersection(_with: Foundation.DateInterval): Foundation.DateInterval;
    /**
     * Indicates whether the receiver contains the specified date.
     * @paramLabel _
     */
    contains(param1: Foundation.Date): Swift.Bool;
}