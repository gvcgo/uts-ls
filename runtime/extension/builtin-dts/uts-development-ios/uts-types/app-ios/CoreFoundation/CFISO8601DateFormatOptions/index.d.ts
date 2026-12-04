import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';

export class CFISO8601DateFormatOptions{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    static withYear: CoreFoundation.CFISO8601DateFormatOptions
    static withMonth: CoreFoundation.CFISO8601DateFormatOptions
    static withWeekOfYear: CoreFoundation.CFISO8601DateFormatOptions
    static withDay: CoreFoundation.CFISO8601DateFormatOptions
    static withTime: CoreFoundation.CFISO8601DateFormatOptions
    static withTimeZone: CoreFoundation.CFISO8601DateFormatOptions
    static withSpaceBetweenDateAndTime: CoreFoundation.CFISO8601DateFormatOptions
    static withDashSeparatorInDate: CoreFoundation.CFISO8601DateFormatOptions
    static withColonSeparatorInTime: CoreFoundation.CFISO8601DateFormatOptions
    static withColonSeparatorInTimeZone: CoreFoundation.CFISO8601DateFormatOptions
    static withFractionalSeconds: CoreFoundation.CFISO8601DateFormatOptions
    static withFullDate: CoreFoundation.CFISO8601DateFormatOptions
    static withFullTime: CoreFoundation.CFISO8601DateFormatOptions
    static withInternetDateTime: CoreFoundation.CFISO8601DateFormatOptions
}