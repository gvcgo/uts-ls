export * from "./Width"

import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export namespace Date{
    export namespace FormatStyle{
        export namespace Symbol{
            /**
             * A type that specifies a format for the time period in a date format style.
             */
            export class DayPeriod{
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
                 * Static factory method that creates a custom day period format style using a standard style.
                 * @paramLabel _
                 */
                static standard(param1: Foundation.Date.FormatStyle.Symbol.DayPeriod.Width): Foundation.Date.FormatStyle.Symbol.DayPeriod;
                /**
                 * Static factory method that creates a custom day period format style using a style that represents midday and midnight. 
                 * @paramLabel _
                 */
                static with12s(param1: Foundation.Date.FormatStyle.Symbol.DayPeriod.Width): Foundation.Date.FormatStyle.Symbol.DayPeriod;
                /**
                 * Static factory method that creates a custom day period format style using a conversational style.
                 * @paramLabel _
                 */
                static conversational(param1: Foundation.Date.FormatStyle.Symbol.DayPeriod.Width): Foundation.Date.FormatStyle.Symbol.DayPeriod;
            }
        }
    }
}