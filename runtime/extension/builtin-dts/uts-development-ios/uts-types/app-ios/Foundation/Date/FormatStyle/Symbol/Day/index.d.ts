import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export namespace Date{
    export namespace FormatStyle{
        export namespace Symbol{
            /**
             * A type that specifies the format for a day in a date format style.
             */
            export class Day{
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
                 * Custom format style portraying the minimum number of digits that represents the numeric day of month.
                 */
                static defaultDigits: Foundation.Date.FormatStyle.Symbol.Day
                /**
                 * Custom format style portraying the two-digit numeric day of month, zero-padded if necessary.
                 */
                static twoDigits: Foundation.Date.FormatStyle.Symbol.Day
                /**
                 * Custom format style portraying the ordinal of the day in the month.
                 */
                static ordinalOfDayInMonth: Foundation.Date.FormatStyle.Symbol.Day
                /**
                 * Creates a custom day format style representing the modified Julian day.
                 * @paramLabel minimumLength
                 */
                static julianModified(minimumLength: Swift.Int): Foundation.Date.FormatStyle.Symbol.Day;
            }
        }
    }
}