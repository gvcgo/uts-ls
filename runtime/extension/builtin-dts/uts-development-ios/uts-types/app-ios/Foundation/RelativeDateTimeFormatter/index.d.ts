export * from "./UnitsStyle"
export * from "./DateTimeStyle"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A formatter that creates locale-aware string representations of a relative date or time.
 */
export class RelativeDateTimeFormatter extends Foundation.Formatter{
    /**
     * The style to use when describing a relative date, for example “yesterday” or “1 day ago”.
     */
    dateTimeStyle: Foundation.RelativeDateTimeFormatter.DateTimeStyle
    /**
     * The style to use when formatting the quantity or the name of the unit, such as “1 day ago” or “one day ago”.
     */
    unitsStyle: Foundation.RelativeDateTimeFormatter.UnitsStyle
    /**
     * A description of where the formatted string will appear, allowing the formatter to capitalize the output appropriately.
     */
    formattingContext: Foundation.Formatter.Context
    /**
     * The calendar to use for formatting values that don’t have an inherent calendar of their own.
     */
    calendar: Foundation.Calendar
    /**
     * The locale to use when formatting the date.
     */
    locale: Foundation.Locale
    /**
     * Formats the specified time interval using the formatter’s calendar.
     * @paramLabel from
     */
    localizedString(from: Foundation.DateComponents): Swift.String;
    /**
     * Formats the specified time interval using the formatter’s calendar.
     * @paramLabel fromTimeInterval
     */
    localizedString(fromTimeInterval: Swift.Double): Swift.String;
    /**
     * Formats the specified time interval using the formatter’s calendar.
     * @paramLabel for
     * @paramLabel relativeTo
     */
    localizedString(_for: Foundation.Date, relativeTo: Foundation.Date): Swift.String;
    /**
     * Creates a formatted string for a date relative to the current date and time.
     * @paramLabel for
     */
    string(_for: any): Swift.String;
    constructor();
}