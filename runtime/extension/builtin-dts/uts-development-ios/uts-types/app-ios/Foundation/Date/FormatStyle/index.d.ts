export * from "./Symbol"
export * from "./TimeStyle"
export * from "./DateStyle"

import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace Date{
    /**
     * A structure that creates a locale-appropriate string representation of a date instance and converts strings of dates and times into date instances.
     */
    export class FormatStyle{
        /**
         * The locale to use when formatting the date and time components.
         */
        locale: Foundation.Locale
        /**
         * The time zone to use when formatting the date and time components.
         */
        timeZone: Foundation.TimeZone
        /**
         * The calendar to use when formatting the date.
         */
        calendar: Foundation.Calendar
        /**
         * The capitalization context to use when formatting the date.
         */
        capitalizationContext: Foundation.FormatStyleCapitalizationContext
        /**
         * An attributed format style created from the date format style.
         */
        attributed: Foundation.Date.AttributedStyle
        /**
         * Creates a new instance by decoding from the given decoder.
         * @paramLabel date
         * @paramLabel time
         * @paramLabel locale
         * @paramLabel calendar
         * @paramLabel timeZone
         * @paramLabel capitalizationContext
         */
        constructor(date: Foundation.Date.FormatStyle.DateStyle, time: Foundation.Date.FormatStyle.TimeStyle, locale: Foundation.Locale, calendar: Foundation.Calendar, timeZone: Foundation.TimeZone, capitalizationContext: Foundation.FormatStyleCapitalizationContext);
        /**
         * Modifies the date format style to use the specified era format style.
         * @paramLabel _
         */
        era(param1: Foundation.Date.FormatStyle.Symbol.Era): Foundation.Date.FormatStyle;
        /**
         * Modifies the date format style to use the specified year format style.
         * @paramLabel _
         */
        year(param1: Foundation.Date.FormatStyle.Symbol.Year): Foundation.Date.FormatStyle;
        /**
         * Modifies the date format style to use the specified quarter format style.
         * @paramLabel _
         */
        quarter(param1: Foundation.Date.FormatStyle.Symbol.Quarter): Foundation.Date.FormatStyle;
        /**
         * Modifies the date format style to use the specified month format style.
         * @paramLabel _
         */
        month(param1: Foundation.Date.FormatStyle.Symbol.Month): Foundation.Date.FormatStyle;
        /**
         * Modifies the date format style to use the specified week format style.
         * @paramLabel _
         */
        week(param1: Foundation.Date.FormatStyle.Symbol.Week): Foundation.Date.FormatStyle;
        /**
         * Modifies the date format style to use the specified day format style.
         * @paramLabel _
         */
        day(param1: Foundation.Date.FormatStyle.Symbol.Day): Foundation.Date.FormatStyle;
        /**
         * Modifies the date format style to use the specified day of the year format style.
         * @paramLabel _
         */
        dayOfYear(param1: Foundation.Date.FormatStyle.Symbol.DayOfYear): Foundation.Date.FormatStyle;
        /**
         * Modifies the date format style to use the specified weekday format style.
         * @paramLabel _
         */
        weekday(param1: Foundation.Date.FormatStyle.Symbol.Weekday): Foundation.Date.FormatStyle;
        /**
         * Modifies the date format style to use the specified hour format style.
         * @paramLabel _
         */
        hour(param1: Foundation.Date.FormatStyle.Symbol.Hour): Foundation.Date.FormatStyle;
        /**
         * Modifies the date format style to use the specified minute format style.
         * @paramLabel _
         */
        minute(param1: Foundation.Date.FormatStyle.Symbol.Minute): Foundation.Date.FormatStyle;
        /**
         * Modifies the date format style to use the specified second format style.
         * @paramLabel _
         */
        second(param1: Foundation.Date.FormatStyle.Symbol.Second): Foundation.Date.FormatStyle;
        /**
         * Modifies the date format style to use the specified second fraction format style.
         * @paramLabel _
         */
        secondFraction(param1: Foundation.Date.FormatStyle.Symbol.SecondFraction): Foundation.Date.FormatStyle;
        /**
         * Modifies the date format style to use the specified time zone format style.
         * @paramLabel _
         */
        timeZone(param1: Foundation.Date.FormatStyle.Symbol.TimeZone): Foundation.Date.FormatStyle;
        /**
         * Creates a locale-aware string representation from a date value.
         * @paramLabel _
         */
        format(param1: Foundation.Date): Swift.String;
        /**
         * Modifies the date format style to use the specified locale.
         * @paramLabel _
         */
        locale(param1: Foundation.Locale): Foundation.Date.FormatStyle;
        /**
         * Parses a string into a date.
         * @paramLabel _
         */
        parse(param1: Swift.String): Foundation.Date;
        /**
         * Encodes the value into the given encoder.
         * @paramLabel to
         */
        encode(to: Swift.Encoder): void;
        /**
         * Creates a new instance by decoding from the given decoder.
         * @paramLabel from
         */
        constructor(from: Swift.Decoder);
        /**
         * Hashes the essential components of the value by feeding them into the given hasher.
         * @paramLabel into
         */
        hash(into: Swift.Hasher): void;
        /**
         * The hash value of the style format.
         */
        hashValue: Swift.Int
        /**
         * The strategy used to parse a string into a date.
         */
        parseStrategy: Foundation.Date.FormatStyle
        /**
         * @paramLabel _
         * @paramLabel startingAt
         * @paramLabel in
         */
        consuming(param1: Swift.String, startingAt: Swift.String.Index, _in: Swift.Range<Swift.String.Index>): [Swift.String.Index, Foundation.Date];
    }
}