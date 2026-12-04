export * from "./Style"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A formatter that creates string representations of time intervals.
 */
export class DateIntervalFormatter extends Foundation.Formatter{
    /**
     * The locale to use when formatting date and time values.
     */
    locale: Foundation.Locale
    /**
     * The calendar to use for date values. 
     */
    calendar: Foundation.Calendar
    /**
     * The time zone with which to specify time values. 
     */
    timeZone: Foundation.TimeZone
    /**
     * The template for formatting one date and time value.
     */
    dateTemplate: Swift.String
    /**
     * The style to use when formatting day, month, and year information.
     */
    dateStyle: Foundation.DateIntervalFormatter.Style
    /**
     * The style to use when formatting hour, minute, and second information.
     */
    timeStyle: Foundation.DateIntervalFormatter.Style
    /**
     * Returns a formatted string based on the specified start and end dates.
     * @paramLabel from
     * @paramLabel to
     */
    string(from: Foundation.Date, to: Foundation.Date): Swift.String;
    /**
     * Returns a formatted string based on the specified start and end dates.
     * @paramLabel from
     */
    string(from: Foundation.DateInterval): Swift.String;
    constructor();
}