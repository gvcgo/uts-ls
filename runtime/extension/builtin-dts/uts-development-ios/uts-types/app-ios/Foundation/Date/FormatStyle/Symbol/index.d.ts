export * from "./VerbatimHour"
export * from "./StandaloneWeekday"
export * from "./StandaloneMonth"
export * from "./StandaloneQuarter"
export * from "./TimeZone"
export * from "./SecondFraction"
export * from "./Second"
export * from "./Minute"
export * from "./Hour"
export * from "./DayPeriod"
export * from "./Weekday"
export * from "./DayOfYear"
export * from "./Day"
export * from "./Week"
export * from "./Month"
export * from "./Quarter"
export * from "./CyclicYear"
export * from "./YearForWeekOfYear"
export * from "./Year"
export * from "./Era"

import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export namespace Date{
    export namespace FormatStyle{
        /**
         * Types that customize formatting templates either by using the date format style’s modifier functions or by constructing fixed-pattern date format strings.
         */
        export class Symbol{
            /**
             * Hashes the essential components of the value by feeding them into the given hasher.
             * @paramLabel into
             */
            hash(into: Swift.Hasher): void;
            /**
             * The hash value of the style format.
             */
            hashValue: Swift.Int
        }
    }
}