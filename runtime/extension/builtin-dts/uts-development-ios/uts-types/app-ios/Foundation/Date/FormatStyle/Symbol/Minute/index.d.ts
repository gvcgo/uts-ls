import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export namespace Date{
    export namespace FormatStyle{
        export namespace Symbol{
            /**
             * A type that specifies the format for the minutes in a date format style.
             */
            export class Minute{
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
                 * The custom minute format style showing the minimum number of digits that represents the numeric minute.
                 */
                static defaultDigits: Foundation.Date.FormatStyle.Symbol.Minute
                /**
                 * The custom format style that shows the two-digit numeric minute, zero-padded if necessary.
                 */
                static twoDigits: Foundation.Date.FormatStyle.Symbol.Minute
            }
        }
    }
}