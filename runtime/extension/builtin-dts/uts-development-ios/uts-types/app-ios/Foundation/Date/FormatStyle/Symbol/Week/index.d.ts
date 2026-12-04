import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export namespace Date{
    export namespace FormatStyle{
        export namespace Symbol{
            /**
             * A type that specifies the format for the week in a date format style.
             */
            export class Week{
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
                 * Custom week format style showing the minimum number of digits that represents the numeric week.
                 */
                static defaultDigits: Foundation.Date.FormatStyle.Symbol.Week
                /**
                 * Custom format style portraying the two-digit numeric week, zero-padded if necessary.
                 */
                static twoDigits: Foundation.Date.FormatStyle.Symbol.Week
                /**
                 * Custom format style portraying the numeric week of the month.
                 */
                static weekOfMonth: Foundation.Date.FormatStyle.Symbol.Week
            }
        }
    }
}