import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export namespace Date{
    export namespace FormatStyle{
        export namespace Symbol{
            /**
             * A type that specifies the format for the seconds in a date format style.
             */
            export class Second{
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
                 * The custom format style that conveys the minimum number of digits that represents the numeric second.
                 */
                static defaultDigits: Foundation.Date.FormatStyle.Symbol.Second
                /**
                 * The custom format style that conveys a two-digit numeric second, zero-padded if necessary.
                 */
                static twoDigits: Foundation.Date.FormatStyle.Symbol.Second
            }
        }
    }
}