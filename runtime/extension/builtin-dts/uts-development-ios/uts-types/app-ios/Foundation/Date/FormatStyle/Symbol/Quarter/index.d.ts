import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export namespace Date{
    export namespace FormatStyle{
        export namespace Symbol{
            /**
             * A type that specifies the format for the quarter in a date format style.
             */
            export class Quarter{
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
                 * The one-digit representation of a quarter.
                 */
                static oneDigit: Foundation.Date.FormatStyle.Symbol.Quarter
                /**
                 * The two-digit representation of a quarter.
                 */
                static twoDigits: Foundation.Date.FormatStyle.Symbol.Quarter
                /**
                 * The abbreviated representation of a quarter.
                 */
                static abbreviated: Foundation.Date.FormatStyle.Symbol.Quarter
                /**
                 * The full representation of a quarter.
                 */
                static wide: Foundation.Date.FormatStyle.Symbol.Quarter
                /**
                 * The shortest representation of a quarter.
                 */
                static narrow: Foundation.Date.FormatStyle.Symbol.Quarter
            }
        }
    }
}