export * from "./Options"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A formatter that converts between dates and their ISO 8601 string representations.
 */
export class ISO8601DateFormatter extends Foundation.Formatter{
    /**
     * The time zone used to create and parse date representations. When unspecified, GMT is used.
     */
    timeZone: Foundation.TimeZone
    /**
     * Options for generating and parsing ISO 8601 date representations. See 
 for possible values.
     */
    formatOptions: Foundation.ISO8601DateFormatter.Options
    /**
     * Initializes an ISO 8601 date formatter with default format, time zone, and options.
     */
    constructor();
    /**
     * Creates a representation of the specified date with a given time zone and format options.
     * @paramLabel from
     */
    string(from: Foundation.Date): Swift.String;
    /**
     * Creates and returns a date object from the specified ISO 8601 formatted string representation.
     * @paramLabel from
     */
    date(from: Swift.String): Foundation.Date;
    /**
     * Creates a representation of the specified date with a given time zone and format options.
     * @paramLabel from
     * @paramLabel timeZone
     * @paramLabel formatOptions
     */
    static string(from: Foundation.Date, timeZone: Foundation.TimeZone, formatOptions: Foundation.ISO8601DateFormatter.Options): Swift.String;
}