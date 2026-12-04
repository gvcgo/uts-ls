export * from "./DateTimeSeparator"
export * from "./TimeSeparator"
export * from "./DateSeparator"
export * from "./TimeZoneSeparator"

import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace Date{
    /**
     * A type that converts between dates and their ISO 8601 string representations.
     */
    export class ISO8601FormatStyle{
        timeSeparator: Foundation.Date.ISO8601FormatStyle.TimeSeparator
        includingFractionalSeconds: Swift.Bool
        timeZoneSeparator: Foundation.Date.ISO8601FormatStyle.TimeZoneSeparator
        /**
         * The character used to separate the components of a date.
         */
        dateSeparator: Foundation.Date.ISO8601FormatStyle.DateSeparator
        /**
         * The character used to separate the date and time components of an ISO 8601 string representation of a date.
         */
        dateTimeSeparator: Foundation.Date.ISO8601FormatStyle.DateTimeSeparator
        /**
         * The time zone used to create and parse date representations.
         */
        timeZone: Foundation.TimeZone
        /**
         * Creates a new instance by decoding from the given decoder.
         * @paramLabel dateSeparator
         * @paramLabel dateTimeSeparator
         * @paramLabel timeZone
         */
        constructor(dateSeparator: Foundation.Date.ISO8601FormatStyle.DateSeparator, dateTimeSeparator: Foundation.Date.ISO8601FormatStyle.DateTimeSeparator, timeZone: Foundation.TimeZone);
        /**
         * Creates a new instance by decoding from the given decoder.
         * @paramLabel dateSeparator
         * @paramLabel dateTimeSeparator
         * @paramLabel timeSeparator
         * @paramLabel timeZoneSeparator
         * @paramLabel includingFractionalSeconds
         * @paramLabel timeZone
         */
        constructor(dateSeparator: Foundation.Date.ISO8601FormatStyle.DateSeparator, dateTimeSeparator: Foundation.Date.ISO8601FormatStyle.DateTimeSeparator, timeSeparator: Foundation.Date.ISO8601FormatStyle.TimeSeparator, timeZoneSeparator: Foundation.Date.ISO8601FormatStyle.TimeZoneSeparator, includingFractionalSeconds: Swift.Bool, timeZone: Foundation.TimeZone);
        /**
         * Modifies the ISO 8601 date format style to include the year in the formatted output.
         */
        year(): Foundation.Date.ISO8601FormatStyle;
        /**
         * Modifies the ISO 8601 date format style to include the week of the year in the formatted output.
         */
        weekOfYear(): Foundation.Date.ISO8601FormatStyle;
        /**
         * Modifies the ISO 8601 date format style to include the month in the formatted output.
         */
        month(): Foundation.Date.ISO8601FormatStyle;
        /**
         * Modifies the ISO 8601 date format style to include the day in the formatted output.
         */
        day(): Foundation.Date.ISO8601FormatStyle;
        /**
         * Modifies the ISO 8601 date format style to include the time in the formatted output.
         * @paramLabel includingFractionalSeconds
         */
        time(includingFractionalSeconds: Swift.Bool): Foundation.Date.ISO8601FormatStyle;
        /**
         * Modifies the ISO 8601 date format style to include the time zone in the formatted output.
         * @paramLabel separator
         */
        timeZone(separator: Foundation.Date.ISO8601FormatStyle.TimeZoneSeparator): Foundation.Date.ISO8601FormatStyle;
        /**
         * Modifies the ISO 8601 date format style to use the specified date separator.
         * @paramLabel _
         */
        dateSeparator(param1: Foundation.Date.ISO8601FormatStyle.DateSeparator): Foundation.Date.ISO8601FormatStyle;
        /**
         * Sets the character that specifies the date and time components.
         * @paramLabel _
         */
        dateTimeSeparator(param1: Foundation.Date.ISO8601FormatStyle.DateTimeSeparator): Foundation.Date.ISO8601FormatStyle;
        /**
         * Modifies the ISO 8601 date format style to use the specified time separator.
         * @paramLabel _
         */
        timeSeparator(param1: Foundation.Date.ISO8601FormatStyle.TimeSeparator): Foundation.Date.ISO8601FormatStyle;
        /**
         * Modifies the ISO 8601 date format style to use the specified time zone separator.
         * @paramLabel _
         */
        timeZoneSeparator(param1: Foundation.Date.ISO8601FormatStyle.TimeZoneSeparator): Foundation.Date.ISO8601FormatStyle;
        /**
         * Creates a locale-aware ISO 8601 string representation from a date value.
         * @paramLabel _
         */
        format(param1: Foundation.Date): Swift.String;
        /**
         * Hashes the essential components of this value by feeding them into the given hasher.
         * @paramLabel into
         */
        hash(into: Swift.Hasher): void;
        /**
         * Encodes this value into the given encoder.
         * @paramLabel to
         */
        encode(to: Swift.Encoder): void;
        /**
         * The hash value of the style format.
         */
        hashValue: Swift.Int
        /**
         * Creates a new instance by decoding from the given decoder.
         * @paramLabel from
         */
        constructor(from: Swift.Decoder);
        /**
         * Parses a string into a date.
         * @paramLabel _
         */
        parse(param1: Swift.String): Foundation.Date;
        /**
         * The strategy used to parse a string into a date.
         */
        parseStrategy: Foundation.Date.ISO8601FormatStyle
        /**
         * @paramLabel _
         * @paramLabel startingAt
         * @paramLabel in
         */
        consuming(param1: Swift.String, startingAt: Swift.String.Index, _in: Swift.Range<Swift.String.Index>): [Swift.String.Index, Foundation.Date];
    }
}