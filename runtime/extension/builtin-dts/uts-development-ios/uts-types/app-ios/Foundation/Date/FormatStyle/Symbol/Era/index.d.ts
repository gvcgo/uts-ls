import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export namespace Date{
    export namespace FormatStyle{
        export namespace Symbol{
            /**
             * A type that specifies a format for the era in a date format style.
             */
            export class Era{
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
                 * An abbreviated representation of an era. 
                 */
                static abbreviated: Foundation.Date.FormatStyle.Symbol.Era
                /**
                 * A full representation of an era.
                 */
                static wide: Foundation.Date.FormatStyle.Symbol.Era
                /**
                 * A narrow representation of an era.
                 */
                static narrow: Foundation.Date.FormatStyle.Symbol.Era
            }
        }
    }
}