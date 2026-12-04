import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace ISO8601DateFormatter{
    /**
     * Options used to generate and parse ISO 8601 date representations.
     */
    export class Options{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        static withYear: Foundation.ISO8601DateFormatter.Options
        static withMonth: Foundation.ISO8601DateFormatter.Options
        static withWeekOfYear: Foundation.ISO8601DateFormatter.Options
        static withDay: Foundation.ISO8601DateFormatter.Options
        static withTime: Foundation.ISO8601DateFormatter.Options
        static withTimeZone: Foundation.ISO8601DateFormatter.Options
        static withSpaceBetweenDateAndTime: Foundation.ISO8601DateFormatter.Options
        static withDashSeparatorInDate: Foundation.ISO8601DateFormatter.Options
        static withColonSeparatorInTime: Foundation.ISO8601DateFormatter.Options
        static withColonSeparatorInTimeZone: Foundation.ISO8601DateFormatter.Options
        static withFractionalSeconds: Foundation.ISO8601DateFormatter.Options
        static withFullDate: Foundation.ISO8601DateFormatter.Options
        static withFullTime: Foundation.ISO8601DateFormatter.Options
        static withInternetDateTime: Foundation.ISO8601DateFormatter.Options
    }
}