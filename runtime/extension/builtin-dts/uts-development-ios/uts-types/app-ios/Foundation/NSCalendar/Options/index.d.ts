import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace NSCalendar{
    /**
     * The options for arithmetic operations involving calendars.
     */
    export class Options{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * Specifies that the components specified for an 
 object should be incremented and wrap around to zero/one on overflow, but should not cause higher units to be incremented.
         */
        static wrapComponents: Foundation.NSCalendar.Options
        /**
         * Specifies that the operation should travel as far forward or backward as necessary looking for a match.
         */
        static matchStrictly: Foundation.NSCalendar.Options
        /**
         * Specifies that the operation should travel backwards to find the previous match before the given date.
         */
        static searchBackwards: Foundation.NSCalendar.Options
        /**
         * Specifies that, when there is no matching time before the end of the next instance of the next highest unit specified in the given 
 object, this method uses the 
 existing value of the missing unit and preserves the lower units' values.
         */
        static matchPreviousTimePreservingSmallerUnits: Foundation.NSCalendar.Options
        /**
         * Specifies that, when there is no matching time before the end of the next instance of the next highest unit specified in the given 
 object, this method uses the 
 existing value of the missing unit and preserves the lower units' values.
         */
        static matchNextTimePreservingSmallerUnits: Foundation.NSCalendar.Options
        /**
         * Specifies that, when there is no matching time before the end of the next instance of the next highest unit specified in the given 
 object, this method uses the 
 existing value of the missing unit and 
 preserve the lower units' values.
         */
        static matchNextTime: Foundation.NSCalendar.Options
        /**
         * Specifies that, if there are two or more matching times, the operation should return the first occurrence.
         */
        static matchFirst: Foundation.NSCalendar.Options
        /**
         * Specifies that, if there are two or more matching times, the operation should return the last occurrence.
         */
        static matchLast: Foundation.NSCalendar.Options
    }
}