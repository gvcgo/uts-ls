export * from "./ComponentsFormatStyle"
export * from "./FormatString"
export * from "./ParseStrategy"
export * from "./ISO8601FormatStyle"
export * from "./RelativeFormatStyle"
export * from "./VerbatimFormatStyle"
export * from "./IntervalFormatStyle"
export * from "./AttributedStyle"
export * from "./FormatStyle"

import * as T from 'T';
import * as F from 'F';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A specific point in time, independent of any calendar or time zone.
 */
export class Date{
    /**
     * The number of seconds from 1 January 1970 to the reference date, 1 January 2001.
     */
    static timeIntervalBetween1970AndReferenceDate: Swift.Double
    /**
     * The interval between 00:00:00 UTC on 1 January 2001 and the current date and time.
     */
    static timeIntervalSinceReferenceDate: Swift.Double
    /**
     * Creates a new instance by decoding from the given decoder.
     */
    constructor();
    /**
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel timeIntervalSinceNow
     */
    constructor(timeIntervalSinceNow: Swift.Double);
    /**
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel timeIntervalSince1970
     */
    constructor(timeIntervalSince1970: Swift.Double);
    /**
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel timeInterval
     * @paramLabel since
     */
    constructor(timeInterval: Swift.Double, since: Foundation.Date);
    /**
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel timeIntervalSinceReferenceDate
     */
    constructor(timeIntervalSinceReferenceDate: Swift.Double);
    /**
     * The interval between 00:00:00 UTC on 1 January 2001 and the current date and time.
     */
    timeIntervalSinceReferenceDate: Swift.Double
    /**
     * Returns the interval between this date and another given date.
     * @paramLabel _
     */
    timeIntervalSince(param1: Foundation.Date): Swift.Double;
    /**
     * The time interval between the date value and the current date and time.
     */
    timeIntervalSinceNow: Swift.Double
    /**
     * The interval between the date value and 00:00:00 UTC on 1 January 1970.
     */
    timeIntervalSince1970: Swift.Double
    /**
     * Creates a new date value by adding a time interval to this date.
     * @paramLabel _
     */
    addingTimeInterval(param1: Swift.Double): Foundation.Date;
    /**
     * Adds a time interval to this date.
     * @paramLabel _
     */
    addTimeInterval(param1: Swift.Double): void;
    /**
     * A date value representing a date in the distant future.
     */
    static distantFuture: Foundation.Date
    /**
     * A date value representing a date in the distant past.
     */
    static distantPast: Foundation.Date
    /**
     * Returns a date instance that represents the current date and time, at the moment of access.
     */
    static now: Foundation.Date
    /**
     * Hashes the essential components of this value by feeding them into the given hasher.
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * Compares another date to this one.
     * @paramLabel _
     */
    compare(param1: Foundation.Date): Foundation.ComparisonResult;
    /**
     * The computed hash value of the date.
     */
    hashValue: Swift.Int
    /**
     * Generates a locale-aware string representation of a date using specified date and time format styles.
     * @paramLabel _
     */
    formatted<F>(param1: F): F.FormatOutput;
    /**
     * Generates a locale-aware string representation of a date using specified date and time format styles.
     * @paramLabel date
     * @paramLabel time
     */
    formatted(date: Foundation.Date.FormatStyle.DateStyle, time: Foundation.Date.FormatStyle.TimeStyle): Swift.String;
    /**
     * Generates a locale-aware string representation of a date using specified date and time format styles.
     */
    formatted(): Swift.String;
    /**
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel _
     * @paramLabel strategy
     */
    constructor<T>(param1: T.ParseInput, strategy: T);
    /**
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel _
     * @paramLabel strategy
     */
    constructor<T, Value>(param1: Value, strategy: T);
    /**
     * Returns the distance from this date to another date, specified as a time interval.
     * @paramLabel to
     */
    distance(to: Foundation.Date): Swift.Double;
    /**
     * Returns a date offset the specified time interval from this date.
     * @paramLabel by
     */
    advanced(by: Swift.Double): Foundation.Date;
    /**
     * Generates a locale-aware string representation of a date using the ISO 8601 date format.
     * @paramLabel _
     */
    ISO8601Format(param1: Foundation.Date.ISO8601FormatStyle): Swift.String;
    /**
     * A textual description of the date value.
     */
    description: Swift.String
    /**
     * Returns a string representation of the date using the given locale.
     * @paramLabel with
     */
    description(_with: Foundation.Locale): Swift.String;
    /**
     * A textual description of the date suitable for debugging.
     */
    debugDescription: Swift.String
    /**
     * A mirror that reflects the date.
     */
    customMirror: Swift.Mirror
    /**
     * A custom playground Quick Look for the date.
     */
    customPlaygroundQuickLook: Swift._PlaygroundQuickLook
    /**
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
    /**
     * Encodes this date into the given encoder.
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
}