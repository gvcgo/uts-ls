import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';

export class CFCalendarUnit{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    static era: CoreFoundation.CFCalendarUnit
    static year: CoreFoundation.CFCalendarUnit
    static month: CoreFoundation.CFCalendarUnit
    static day: CoreFoundation.CFCalendarUnit
    static hour: CoreFoundation.CFCalendarUnit
    static minute: CoreFoundation.CFCalendarUnit
    static second: CoreFoundation.CFCalendarUnit
    static week: CoreFoundation.CFCalendarUnit
    static weekday: CoreFoundation.CFCalendarUnit
    static weekdayOrdinal: CoreFoundation.CFCalendarUnit
    static quarter: CoreFoundation.CFCalendarUnit
    static weekOfMonth: CoreFoundation.CFCalendarUnit
    static weekOfYear: CoreFoundation.CFCalendarUnit
    static yearForWeekOfYear: CoreFoundation.CFCalendarUnit
}