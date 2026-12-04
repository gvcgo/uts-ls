import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace Date{
    export class VerbatimFormatStyle{
        timeZone: Foundation.TimeZone
        calendar: Foundation.Calendar
        locale: Foundation.Locale
        /**
         * @paramLabel format
         * @paramLabel locale
         * @paramLabel timeZone
         * @paramLabel calendar
         */
        constructor(format: Foundation.Date.FormatString, locale: Foundation.Locale, timeZone: Foundation.TimeZone, calendar: Foundation.Calendar);
        attributed: Foundation.Date.AttributedStyle
        /**
         * @paramLabel _
         */
        format(param1: Foundation.Date): Swift.String;
        /**
         * @paramLabel _
         */
        locale(param1: Foundation.Locale): Foundation.Date.VerbatimFormatStyle;
        /**
         * @paramLabel into
         */
        hash(into: Swift.Hasher): void;
        /**
         * @paramLabel to
         */
        encode(to: Swift.Encoder): void;
        hashValue: Swift.Int
        /**
         * @paramLabel from
         */
        constructor(from: Swift.Decoder);
        parseStrategy: Foundation.Date.ParseStrategy
        /**
         * @paramLabel _
         * @paramLabel startingAt
         * @paramLabel in
         */
        consuming(param1: Swift.String, startingAt: Swift.String.Index, _in: Swift.Range<Swift.String.Index>): [Swift.String.Index, Foundation.Date];
    }
}