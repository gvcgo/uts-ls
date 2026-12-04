import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export namespace Date{
    export namespace FormatStyle{
        export namespace Symbol{
            /**
             * A type that specifies a format for the month in a date format style.
             */
            export class Month{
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
                 * Custom month format style showing the minimum number of digits that represents the numeric month.
                 */
                static defaultDigits: Foundation.Date.FormatStyle.Symbol.Month
                /**
                 * The custom month format style that uses two digits to represent the numeric month.
                 */
                static twoDigits: Foundation.Date.FormatStyle.Symbol.Month
                /**
                 * The abbreviated representation of a month.
                 */
                static abbreviated: Foundation.Date.FormatStyle.Symbol.Month
                /**
                 * The full representation of a month.
                 */
                static wide: Foundation.Date.FormatStyle.Symbol.Month
                /**
                 * The shortest representation of a month.
                 */
                static narrow: Foundation.Date.FormatStyle.Symbol.Month
            }
        }
    }
}