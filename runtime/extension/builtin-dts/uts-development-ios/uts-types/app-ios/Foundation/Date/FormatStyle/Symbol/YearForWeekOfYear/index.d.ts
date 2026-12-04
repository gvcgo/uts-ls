import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export namespace Date{
    export namespace FormatStyle{
        export namespace Symbol{
            /**
             * A type that specifies the format for a year in week-of-year calendars when you parse a string with a date format string.
             */
            export class YearForWeekOfYear{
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
                 * Custom week of the year format style showing the minimum number of digits that represents the year in week-of-year calendars.
                 */
                static defaultDigits: Foundation.Date.FormatStyle.Symbol.YearForWeekOfYear
                /**
                 * The custom format style that represents the two-digit numeric year in week-of-year calendars, zero-padded or truncated if necessary.
                 */
                static twoDigits: Foundation.Date.FormatStyle.Symbol.YearForWeekOfYear
                /**
                 * Returns a custom format style that represents the three or more digits of the year in week-of-year calendars, zero-padded if necessary.
                 * @paramLabel _
                 */
                static padded(param1: Swift.Int): Foundation.Date.FormatStyle.Symbol.YearForWeekOfYear;
            }
        }
    }
}