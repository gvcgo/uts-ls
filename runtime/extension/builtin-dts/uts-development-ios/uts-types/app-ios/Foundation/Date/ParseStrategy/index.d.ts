import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export namespace Date{
    export class ParseStrategy{
        isLenient: Swift.Bool
        twoDigitStartDate: Foundation.Date
        locale: Foundation.Locale
        timeZone: Foundation.TimeZone
        calendar: Foundation.Calendar
        format: Swift.String
        /**
         * @paramLabel format
         * @paramLabel locale
         * @paramLabel timeZone
         * @paramLabel calendar
         * @paramLabel isLenient
         * @paramLabel twoDigitStartDate
         */
        constructor(format: Foundation.Date.FormatString, locale: Foundation.Locale, timeZone: Foundation.TimeZone, calendar: Foundation.Calendar, isLenient: Swift.Bool, twoDigitStartDate: Foundation.Date);
        /**
         * @paramLabel into
         */
        hash(into: Swift.Hasher): void;
        hashValue: Swift.Int
        /**
         * @paramLabel _
         */
        parse(param1: Swift.String): Foundation.Date;
        /**
         * @paramLabel to
         */
        encode(to: Swift.Encoder): void;
        /**
         * @paramLabel from
         */
        constructor(from: Swift.Decoder);
        /**
         * @paramLabel _
         * @paramLabel startingAt
         * @paramLabel in
         */
        consuming(param1: Swift.String, startingAt: Swift.String.Index, _in: Swift.Range<Swift.String.Index>): [Swift.String.Index, Foundation.Date];
    }
}