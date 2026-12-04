import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export namespace Date{
    export namespace FormatStyle{
        export namespace Symbol{
            /**
             * A type that specifies a format for the year in a date format style.
             */
            export class Year{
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
                 * The custom year format style showing the minimum number of digits that represents the numeric year.
                 */
                static defaultDigits: Foundation.Date.FormatStyle.Symbol.Year
                /**
                 * The custom format style portraying the two-digit numeric year, zero-padded if necessary.
                 */
                static twoDigits: Foundation.Date.FormatStyle.Symbol.Year
                /**
                 * Returns a custom format style that portrays the year of the calendar system of the provided length, zero-padded if necessary.
                 * @paramLabel _
                 */
                static padded(param1: Swift.Int): Foundation.Date.FormatStyle.Symbol.Year;
                /**
                 * Returns a custom format style that portrays the year of a non-Gregorian calendar system in the corresponding Gregorian year.
                 * @paramLabel minimumLength
                 */
                static relatedGregorian(minimumLength: Swift.Int): Foundation.Date.FormatStyle.Symbol.Year;
                /**
                 * Returns a custom format style that portrays the year of the calendar system, encompassing all supra-year fields.
                 * @paramLabel minimumLength
                 */
                static extended(minimumLength: Swift.Int): Foundation.Date.FormatStyle.Symbol.Year;
            }
        }
    }
}