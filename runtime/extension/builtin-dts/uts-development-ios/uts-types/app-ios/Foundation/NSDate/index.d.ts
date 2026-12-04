import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A representation of a specific point in time, for use when you need reference semantics or other Foundation-specific behavior.
 */
export class NSDate extends ObjectiveC.NSObject{
    /**
     * The interval between 00:00:00 UTC on 1 January 2001 and the current date and time.
     */
    timeIntervalSinceReferenceDate: Swift.Double
    /**
     * Returns a date object initialized with a date and time value specified by a given string in the international string representation format.
     */
    constructor();
    /**
     * Returns a date object initialized with a date and time value specified by a given string in the international string representation format.
     * @paramLabel timeIntervalSinceReferenceDate
     */
    constructor(timeIntervalSinceReferenceDate: Swift.Double);
    /**
     * Returns a date object initialized with a date and time value specified by a given string in the international string representation format.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Returns the interval between the receiver and another given date.
     * @paramLabel _
     */
    timeIntervalSince(param1: Foundation.Date): Swift.Double;
    /**
     * The interval between the date object and the current date and time.
     */
    timeIntervalSinceNow: Swift.Double
    /**
     * The interval between the date object and 00:00:00 UTC on 1 January 1970.
     */
    timeIntervalSince1970: Swift.Double
    /**
     * Returns a new date object that is set to a given number of seconds relative to the receiver.
     * @paramLabel _
     */
    addingTimeInterval(param1: Swift.Double): NSDate;
    /**
     * Returns the earlier of the receiver and another given date.
     * @paramLabel _
     */
    earlierDate(param1: Foundation.Date): Foundation.Date;
    /**
     * Returns the later of the receiver and another given date.
     * @paramLabel _
     */
    laterDate(param1: Foundation.Date): Foundation.Date;
    /**
     * Indicates the temporal ordering of the receiver and another given date.
     * @paramLabel _
     */
    compare(param1: Foundation.Date): Foundation.ComparisonResult;
    /**
     * Returns a Boolean value that indicates whether a given object is a date that is exactly equal the receiver.
     * @paramLabel to
     */
    isEqual(to: Foundation.Date): Swift.Bool;
    /**
     * A string representation of the date object.
     */
    description: Swift.String
    /**
     * Returns a string representation of the date formatted as specified by given conversion specifiers.
     * @paramLabel with
     */
    description(_with: any): Swift.String;
    /**
     * The interval between 00:00:00 UTC on 1 January 2001 and the current date and time.
     */
    static timeIntervalSinceReferenceDate: Swift.Double
    /**
     * A date object representing a date in the distant future. 
     */
    static distantFuture: Foundation.Date
    /**
     * A date object representing a date in the distant past.
     */
    static distantPast: Foundation.Date
    /**
     * The current date and time, as of the time of access.
     */
    static now: Foundation.Date
    /**
     * Returns a date object initialized with a date and time value specified by a given string in the international string representation format.
     * @paramLabel timeIntervalSinceNow
     */
    constructor(timeIntervalSinceNow: Swift.Double);
    /**
     * Returns a date object initialized with a date and time value specified by a given string in the international string representation format.
     * @paramLabel timeIntervalSince1970
     */
    constructor(timeIntervalSince1970: Swift.Double);
    /**
     * Returns a date object initialized with a date and time value specified by a given string in the international string representation format.
     * @paramLabel timeInterval
     * @paramLabel since
     */
    constructor(timeInterval: Swift.Double, since: Foundation.Date);
    /**
     * A custom playground Quick Look for this object.
     */
    customPlaygroundQuickLook: Swift._PlaygroundQuickLook
}