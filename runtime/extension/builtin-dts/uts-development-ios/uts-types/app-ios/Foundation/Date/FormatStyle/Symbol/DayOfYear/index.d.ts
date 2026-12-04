import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export namespace Date{
    export namespace FormatStyle{
        export namespace Symbol{
            /**
             * A type that specifies the format for the day of the year in a date format style.
             */
            export class DayOfYear{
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
                 * Custom format style portraying the minimum number of digits that represents the numeric day of the year.
                 */
                static defaultDigits: Foundation.Date.FormatStyle.Symbol.DayOfYear
                /**
                 * Custom format style portraying the two-digit numeric day of the year, zero-padded if necessary.
                 */
                static twoDigits: Foundation.Date.FormatStyle.Symbol.DayOfYear
                /**
                 * Custom format style portraying the three-digit numeric day of the year, zero-padded if necessary.
                 */
                static threeDigits: Foundation.Date.FormatStyle.Symbol.DayOfYear
            }
        }
    }
}