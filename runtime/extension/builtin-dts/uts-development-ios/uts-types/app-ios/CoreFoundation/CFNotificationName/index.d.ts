import * as CoreFoundation from 'CoreFoundation';

export class CFNotificationName{
    /**
     * @paramLabel _
     */
    constructor(param1: CoreFoundation.CFString);
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: CoreFoundation.CFString);
    rawValue: CoreFoundation.CFString
    static cfLocaleCurrentLocaleDidChange: CoreFoundation.CFNotificationName
    static cfTimeZoneSystemTimeZoneDidChange: CoreFoundation.CFNotificationName
}