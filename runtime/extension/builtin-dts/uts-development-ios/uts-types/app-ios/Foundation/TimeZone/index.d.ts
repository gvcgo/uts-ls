import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * Information about standard time conventions associated with a specific geopolitical region.
 */
export class TimeZone{
    /**
     * The time zone currently used by the system.
     */
    static current: Foundation.TimeZone
    /**
     * The time zone currently used by the system, automatically updating to the user’s current preference.
     */
    static autoupdatingCurrent: Foundation.TimeZone
    /**
     * Returns a time zone initialized with a specific number of seconds from GMT.
     * @paramLabel identifier
     */
    constructor(identifier: Swift.String);
    /**
     * Returns a time zone initialized with a specific number of seconds from GMT.
     * @paramLabel secondsFromGMT
     */
    constructor(secondsFromGMT: Swift.Int);
    /**
     * Returns a time zone initialized with a specific number of seconds from GMT.
     * @paramLabel abbreviation
     */
    constructor(abbreviation: Swift.String);
    /**
     * The geopolitical region identifier that identifies the time zone.
     */
    identifier: Swift.String
    /**
     * The current difference in seconds between the time zone and Greenwich Mean Time.
     * @paramLabel for
     */
    secondsFromGMT(_for: Foundation.Date): Swift.Int;
    /**
     * Returns the abbreviation for the time zone at a given date.
     * @paramLabel for
     */
    abbreviation(_for: Foundation.Date): Swift.String;
    /**
     * Returns a Boolean value that indicates whether the receiver uses daylight saving time at a given date.
     * @paramLabel for
     */
    isDaylightSavingTime(_for: Foundation.Date): Swift.Bool;
    /**
     * Returns the daylight saving time offset for a given date.
     * @paramLabel for
     */
    daylightSavingTimeOffset(_for: Foundation.Date): Swift.Double;
    /**
     * Returns the next daylight saving time transition after a given date.
     * @paramLabel after
     */
    nextDaylightSavingTimeTransition(after: Foundation.Date): Foundation.Date;
    /**
     * Returns an array of strings listing the identifier of all the time zones known to the system.
     */
    static knownTimeZoneIdentifiers: Swift.String[]
    /**
     * Returns the mapping of abbreviations to time zone identifiers.
     */
    static abbreviationDictionary: 
    /**
     * Returns the time zone data version.
     */
    static timeZoneDataVersion: Swift.String
    /**
     * The date of the next (after the current instant) daylight saving time transition for the time zone. 
     */
    nextDaylightSavingTimeTransition: Foundation.Date
    /**
     * Returns the name of the receiver localized for a given locale.
     * @paramLabel for
     * @paramLabel locale
     */
    localizedName(_for: Foundation.NSTimeZone.NameStyle, locale: Foundation.Locale): Swift.String;
    static gmt: Foundation.TimeZone
    /**
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * The computed hash value of the time zone.
     */
    hashValue: Swift.Int
    /**
     * A mirror that reflects the time zone.
     */
    customMirror: Swift.Mirror
    /**
     * A textual description of the time zone.
     */
    description: Swift.String
    /**
     * A textual description of the time zone suitable for debugging.
     */
    debugDescription: Swift.String
    /**
     * Returns a time zone initialized with a specific number of seconds from GMT.
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
    /**
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
}