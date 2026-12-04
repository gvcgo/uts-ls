import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace Date{
    /**
     * A format style that creates string representations of date intervals.
     */
    export class IntervalFormatStyle{
        /**
         * The locale for formatting the date and time interval components.
         */
        locale: Foundation.Locale
        /**
         * The time zone for formatting the date interval components.
         */
        timeZone: Foundation.TimeZone
        /**
         * The calendar for formatting the date interval.
         */
        calendar: Foundation.Calendar
        /**
         * Creates an instance by decoding from the specified decoder.
         * @paramLabel date
         * @paramLabel time
         * @paramLabel locale
         * @paramLabel calendar
         * @paramLabel timeZone
         */
        constructor(date: Foundation.Date.FormatStyle.DateStyle, time: Foundation.Date.FormatStyle.TimeStyle, locale: Foundation.Locale, calendar: Foundation.Calendar, timeZone: Foundation.TimeZone);
        /**
         * Creates a locale-aware string representation from a relative date value.
         * @paramLabel _
         */
        format(param1: Swift.Range<Foundation.Date>): Swift.String;
        /**
         * Modifies the date interval format style to use the specified locale.
         * @paramLabel _
         */
        locale(param1: Foundation.Locale): Foundation.Date.IntervalFormatStyle;
        /**
         * Hashes the essential components of the value by feeding them into the specified hasher.
         * @paramLabel into
         */
        hash(into: Swift.Hasher): void;
        /**
         * Encodes the value into the specified encoder.
         * @paramLabel to
         */
        encode(to: Swift.Encoder): void;
        /**
         * The hash value of the style format.
         */
        hashValue: Swift.Int
        /**
         * Creates an instance by decoding from the specified decoder.
         * @paramLabel from
         */
        constructor(from: Swift.Decoder);
        /**
         * Modifies the date interval format style to include the year.
         */
        year(): Foundation.Date.IntervalFormatStyle;
        /**
         * Modifies the date interval format style to include the month.
         * @paramLabel _
         */
        month(param1: Foundation.Date.IntervalFormatStyle.Symbol.Month): Foundation.Date.IntervalFormatStyle;
        /**
         * Modifies the date interval format style to include the day.
         */
        day(): Foundation.Date.IntervalFormatStyle;
        /**
         * Modifies the date interval format style to include the specified weekday style.
         * @paramLabel _
         */
        weekday(param1: Foundation.Date.IntervalFormatStyle.Symbol.Weekday): Foundation.Date.IntervalFormatStyle;
        /**
         * Modifies the date interval format style to use the specified hour format style.
         * @paramLabel _
         */
        hour(param1: Foundation.Date.IntervalFormatStyle.Symbol.Hour): Foundation.Date.IntervalFormatStyle;
        /**
         * Modifies the date interval format style to include the minutes.
         */
        minute(): Foundation.Date.IntervalFormatStyle;
        /**
         * Modifies the date interval format style to include the seconds.
         */
        second(): Foundation.Date.IntervalFormatStyle;
        /**
         * Modifies the date interval format style to use the specified time zone format.
         * @paramLabel _
         */
        timeZone(param1: Foundation.Date.IntervalFormatStyle.Symbol.TimeZone): Foundation.Date.IntervalFormatStyle;
    }
}