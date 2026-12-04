import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export namespace Date{
    export namespace FormatStyle{
        export namespace Symbol{
            /**
             * A type that specifies the format for the second fraction in a date format style.
             */
            export class SecondFraction{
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
                 * Creates a custom format style representing the fractional seconds component of a date.
                 * @paramLabel _
                 */
                static fractional(param1: Swift.Int): Foundation.Date.FormatStyle.Symbol.SecondFraction;
                /**
                 * Creates a custom format style representing the milliseconds elapsed in a day.
                 * @paramLabel _
                 */
                static milliseconds(param1: Swift.Int): Foundation.Date.FormatStyle.Symbol.SecondFraction;
            }
        }
    }
}