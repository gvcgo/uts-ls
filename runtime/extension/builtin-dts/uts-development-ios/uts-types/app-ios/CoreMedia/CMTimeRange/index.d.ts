import * as Swift from 'Swift';
import * as CoreMedia from 'CoreMedia';

/**
 * A structure that represents a time range.
 */
export class CMTimeRange{
    /**
     * Creates a valid time range from a start and end time.
     */
    constructor();
    /**
     * Creates a valid time range from a start and end time.
     * @paramLabel start
     * @paramLabel duration
     */
    constructor(start: CoreMedia.CMTime, duration: CoreMedia.CMTime);
    /**
     * A constant for generating an empty time range at zero.
     */
    static zero: CoreMedia.CMTimeRange
    /**
     * A constant for generating an invalid time range.
     */
    static invalid: CoreMedia.CMTimeRange
    /**
     * Creates a valid time range from a start and end time.
     * @paramLabel start
     * @paramLabel end
     */
    constructor(start: CoreMedia.CMTime, end: CoreMedia.CMTime);
    /**
     * A Boolean value that indicates whether the time range is valid.
     */
    isValid: Swift.Bool
    /**
     * A Boolean value that indicates whether the time range is indefinite.
     */
    isIndefinite: Swift.Bool
    /**
     * A Boolean value that indicates whether the time range is empty.
     */
    isEmpty: Swift.Bool
    /**
     * The end time of the time range. 
     */
    end: CoreMedia.CMTime
    /**
     * Returns a new time range with the time elements of both this time range and the given time range.
     * @paramLabel _
     */
    union(param1: CoreMedia.CMTimeRange): CoreMedia.CMTimeRange;
    /**
     * Returns a new time range with the time elements that are common to both this time range and the given time range.
     * @paramLabel _
     */
    intersection(param1: CoreMedia.CMTimeRange): CoreMedia.CMTimeRange;
    /**
     * Returns a Boolean value that indicates whether the time range contains a time.
     * @paramLabel _
     */
    containsTime(param1: CoreMedia.CMTime): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether the time range contains another time range.
     * @paramLabel _
     */
    containsTimeRange(param1: CoreMedia.CMTimeRange): Swift.Bool;
    /**
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    hashValue: Swift.Int
}