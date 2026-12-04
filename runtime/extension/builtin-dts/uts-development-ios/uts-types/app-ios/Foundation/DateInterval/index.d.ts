import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * The span of time between a specific start date and end date.
 */
export class DateInterval{
    /**
     * The start date.
     */
    start: Foundation.Date
    /**
     * The end date.
     */
    end: Foundation.Date
    /**
     * The duration.
     */
    duration: Swift.Double
    /**
     * Initializes an interval with the specified start and end date.
     */
    constructor();
    /**
     * Initializes an interval with the specified start and end date.
     * @paramLabel start
     * @paramLabel end
     */
    constructor(start: Foundation.Date, end: Foundation.Date);
    /**
     * Initializes an interval with the specified start and end date.
     * @paramLabel start
     * @paramLabel duration
     */
    constructor(start: Foundation.Date, duration: Swift.Double);
    /**
     * Compares two intervals.
     * @paramLabel _
     */
    compare(param1: Foundation.DateInterval): Foundation.ComparisonResult;
    /**
     * Indicates whether this interval intersects the specified interval.
     * @paramLabel _
     */
    intersects(param1: Foundation.DateInterval): Swift.Bool;
    /**
     * Returns an interval that represents the interval where the given date interval and the current instance intersect.
     * @paramLabel with
     */
    intersection(_with: Foundation.DateInterval): Foundation.DateInterval;
    /**
     * Indicates whether this interval contains the given date.
     * @paramLabel _
     */
    contains(param1: Foundation.Date): Swift.Bool;
    /**
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
    /**
     * The computed hash value for the date interval.
     */
    hashValue: Swift.Int
    /**
     * Initializes an interval with the specified start and end date.
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
    /**
     * A textual description of the date interval.
     */
    description: Swift.String
    /**
     * A textual description of the date interval suitable for debugging.
     */
    debugDescription: Swift.String
    /**
     * A mirror that reflects the date interval.
     */
    customMirror: Swift.Mirror
}