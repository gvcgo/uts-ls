import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace NSCalendar{
    /**
     * Calendrical units such as year, month, day and hour. 
     */
    export class Unit{
        /**
         * Creates a new calendar unit from the raw value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * Identifier for the era unit.
         */
        static era: Foundation.NSCalendar.Unit
        /**
         * Identifier for the year unit.
         */
        static year: Foundation.NSCalendar.Unit
        /**
         * Identifier for the month unit. 
         */
        static month: Foundation.NSCalendar.Unit
        /**
         * Identifier for the day unit. 
         */
        static day: Foundation.NSCalendar.Unit
        /**
         * Identifier for the hour unit.
         */
        static hour: Foundation.NSCalendar.Unit
        /**
         * Identifier for the minute unit.
         */
        static minute: Foundation.NSCalendar.Unit
        /**
         * Identifier for the second unit.
         */
        static second: Foundation.NSCalendar.Unit
        /**
         * Identifier for the weekday unit.
         */
        static weekday: Foundation.NSCalendar.Unit
        /**
         * Identifier for the ordinal weekday unit.
         */
        static weekdayOrdinal: Foundation.NSCalendar.Unit
        /**
         * Identifier for the quarter of the calendar.
         */
        static quarter: Foundation.NSCalendar.Unit
        /**
         * Identifier for the week of the month calendar unit.
         */
        static weekOfMonth: Foundation.NSCalendar.Unit
        /**
         * Identifier for the week of the year calendar unit.
         */
        static weekOfYear: Foundation.NSCalendar.Unit
        /**
         * Identifier for the week-counting year unit. 
         */
        static yearForWeekOfYear: Foundation.NSCalendar.Unit
        /**
         * Identifier for the nanosecond unit.
         */
        static nanosecond: Foundation.NSCalendar.Unit
        /**
         * Identifier for the calendar of a date components object.
         */
        static calendar: Foundation.NSCalendar.Unit
        /**
         * Identifier for the time zone of a date components object.
         */
        static timeZone: Foundation.NSCalendar.Unit
        /**
         * Specifies the era unit.
         */
        static NSEraCalendarUnit: Foundation.NSCalendar.Unit
        /**
         * Specifies the year unit.
         */
        static NSYearCalendarUnit: Foundation.NSCalendar.Unit
        /**
         * Specifies the month unit. 
         */
        static NSMonthCalendarUnit: Foundation.NSCalendar.Unit
        /**
         * Specifies the day unit. 
         */
        static NSDayCalendarUnit: Foundation.NSCalendar.Unit
        /**
         * Specifies the hour unit.
         */
        static NSHourCalendarUnit: Foundation.NSCalendar.Unit
        /**
         * Specifies the minute unit.
         */
        static NSMinuteCalendarUnit: Foundation.NSCalendar.Unit
        /**
         * Specifies the second unit.
         */
        static NSSecondCalendarUnit: Foundation.NSCalendar.Unit
        /**
         * Specifies the week unit.
         */
        static NSWeekCalendarUnit: Foundation.NSCalendar.Unit
        /**
         * Specifies the weekday unit.
         */
        static NSWeekdayCalendarUnit: Foundation.NSCalendar.Unit
        /**
         * Specifies the ordinal weekday unit. 
         */
        static NSWeekdayOrdinalCalendarUnit: Foundation.NSCalendar.Unit
        /**
         * Specifies the quarter of the calendar as a 
. In macOS 10.6 and earlier this was defined as equal to 
. In macOS 10.7 and later it is defined as 
.
         */
        static NSQuarterCalendarUnit: Foundation.NSCalendar.Unit
        /**
         * Specifies the original week of a month calendar unit.
         */
        static NSWeekOfMonthCalendarUnit: Foundation.NSCalendar.Unit
        /**
         * Specifies the original week of the year calendar unit.
         */
        static NSWeekOfYearCalendarUnit: Foundation.NSCalendar.Unit
        /**
         * Specifies the year when the calendar is being interpreted as a week-based calendar. 
         */
        static NSYearForWeekOfYearCalendarUnit: Foundation.NSCalendar.Unit
        /**
         * Specifies the calendar of the calendar.
         */
        static NSCalendarCalendarUnit: Foundation.NSCalendar.Unit
        /**
         * Specifies the time zone of the calendar as an 
.
         */
        static NSTimeZoneCalendarUnit: Foundation.NSCalendar.Unit
    }
}