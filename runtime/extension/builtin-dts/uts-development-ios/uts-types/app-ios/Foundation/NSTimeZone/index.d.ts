export * from "./NameStyle"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * Information about local time conventions that bridges to 
; use 
 when you need reference semantics or other Foundation-specific behavior. 
 */
export class NSTimeZone extends ObjectiveC.NSObject{
    /**
     * The geopolitical region ID that identifies the receiver.
     */
    name: Swift.String
    /**
     * The data that stores the information used by the receiver.
     */
    data: Foundation.Data
    /**
     * Returns the difference in seconds between the receiver and Greenwich Mean Time at a given date.
     * @paramLabel for
     */
    secondsFromGMT(_for: Foundation.Date): Swift.Int;
    /**
     * Returns the abbreviation for the receiver at a given date.
     * @paramLabel for
     */
    abbreviation(_for: Foundation.Date): Swift.String;
    /**
     * Indicates whether the receiver uses daylight saving time on a given date.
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
     * Returns a time zone object offset from Greenwich Mean Time by a given number of seconds.
     */
    constructor();
    /**
     * The time zone currently used by the system.
     */
    static system: Foundation.TimeZone
    /**
     * Clears any time zone value cached for the 
 property.
     */
    static resetSystemTimeZone(): void;
    /**
     * The default time zone for the current app.
     */
    static default: Foundation.TimeZone
    /**
     * An object that tracks the current system time zone.
     */
    static local: Foundation.TimeZone
    /**
     * Returns an array of strings listing the IDs of all the time zones known to the system.
     */
    static knownTimeZoneNames: Swift.String[]
    /**
     * Returns a dictionary holding the mappings of time zone abbreviations to time zone names.
     */
    static abbreviationDictionary: 
    /**
     * Returns the time zone data version.
     */
    static timeZoneDataVersion: Swift.String
    /**
     * The current difference in seconds between the receiver and Greenwich Mean Time.
     */
    secondsFromGMT: Swift.Int
    /**
     * The abbreviation for the receiver, such as “EDT” (Eastern Daylight Time).
     */
    abbreviation: Swift.String
    /**
     * A Boolean value that indicates whether the receiver is currently using daylight saving time.
     */
    isDaylightSavingTime: Swift.Bool
    /**
     * The current daylight saving time offset of the receiver.
     */
    daylightSavingTimeOffset: Swift.Double
    /**
     * The date of the next daylight saving time transition for the receiver.
     */
    nextDaylightSavingTimeTransition: Foundation.Date
    /**
     * A textual description of the time zone including the name, abbreviation, offset from GMT, and whether or not daylight saving time is currently in effect.
     */
    description: Swift.String
    /**
     * Indicates whether the receiver has the same name and data as the specified time zone.
     * @paramLabel to
     */
    isEqual(to: Foundation.TimeZone): Swift.Bool;
    /**
     * Returns the localized name of the time zone.
     * @paramLabel _
     * @paramLabel locale
     */
    localizedName(param1: Foundation.NSTimeZone.NameStyle, locale: Foundation.Locale): Swift.String;
    /**
     * Returns a time zone object offset from Greenwich Mean Time by a given number of seconds.
     * @paramLabel name
     */
    constructor(name: Swift.String);
    /**
     * Returns a time zone object offset from Greenwich Mean Time by a given number of seconds.
     * @paramLabel name
     * @paramLabel data
     */
    constructor(name: Swift.String, data: Foundation.Data);
    /**
     * Returns a time zone object offset from Greenwich Mean Time by a given number of seconds.
     * @paramLabel forSecondsFromGMT
     */
    constructor(forSecondsFromGMT: Swift.Int);
    /**
     * Returns a time zone object offset from Greenwich Mean Time by a given number of seconds.
     * @paramLabel abbreviation
     */
    constructor(abbreviation: Swift.String);
}