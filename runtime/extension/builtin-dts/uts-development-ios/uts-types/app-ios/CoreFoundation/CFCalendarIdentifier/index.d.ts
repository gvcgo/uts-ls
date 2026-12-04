import * as CoreFoundation from 'CoreFoundation';

export class CFCalendarIdentifier{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: CoreFoundation.CFString);
    rawValue: CoreFoundation.CFString
    static gregorianCalendar: CoreFoundation.CFCalendarIdentifier
    static buddhistCalendar: CoreFoundation.CFCalendarIdentifier
    static chineseCalendar: CoreFoundation.CFCalendarIdentifier
    static hebrewCalendar: CoreFoundation.CFCalendarIdentifier
    static islamicCalendar: CoreFoundation.CFCalendarIdentifier
    static islamicCivilCalendar: CoreFoundation.CFCalendarIdentifier
    static japaneseCalendar: CoreFoundation.CFCalendarIdentifier
    static republicOfChinaCalendar: CoreFoundation.CFCalendarIdentifier
    static persianCalendar: CoreFoundation.CFCalendarIdentifier
    static indianCalendar: CoreFoundation.CFCalendarIdentifier
    static cfiso8601Calendar: CoreFoundation.CFCalendarIdentifier
    static islamicTabularCalendar: CoreFoundation.CFCalendarIdentifier
    static islamicUmmAlQuraCalendar: CoreFoundation.CFCalendarIdentifier
}