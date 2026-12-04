export * from "./ZeroFormattingBehavior"
export * from "./UnitsStyle"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A formatter that creates string representations of quantities of time. 
 */
export class DateComponentsFormatter extends Foundation.Formatter{
    /**
     * Returns a formatted string based on the specified number of seconds.
     * @paramLabel for
     */
    string(_for: any): Swift.String;
    /**
     * Returns a formatted string based on the specified number of seconds.
     * @paramLabel from
     */
    string(from: Foundation.DateComponents): Swift.String;
    /**
     * Returns a formatted string based on the specified number of seconds.
     * @paramLabel from
     * @paramLabel to
     */
    string(from: Foundation.Date, to: Foundation.Date): Swift.String;
    /**
     * Returns a formatted string based on the specified number of seconds.
     * @paramLabel from
     */
    string(from: Swift.Double): Swift.String;
    /**
     * Returns a localized string based on the specified date components and style option.
     * @paramLabel from
     * @paramLabel unitsStyle
     */
    static localizedString(from: Foundation.DateComponents, unitsStyle: Foundation.DateComponentsFormatter.UnitsStyle): Swift.String;
    /**
     * The formatting style for unit names. 
     */
    unitsStyle: Foundation.DateComponentsFormatter.UnitsStyle
    /**
     * The bitmask of calendrical units such as day and month to include in the output string.
     */
    allowedUnits: Foundation.NSCalendar.Unit
    /**
     * The formatting style for units whose value is 0.
     */
    zeroFormattingBehavior: Foundation.DateComponentsFormatter.ZeroFormattingBehavior
    /**
     * The default calendar to use when formatting date components. 
     */
    calendar: Foundation.Calendar
    referenceDate: Foundation.Date
    /**
     * A Boolean indicating whether non-integer units may be used for values.
     */
    allowsFractionalUnits: Swift.Bool
    /**
     * The maximum number of time units to include in the output string.
     */
    maximumUnitCount: Swift.Int
    /**
     * A Boolean value indicating whether to collapse the largest unit into smaller units when a certain threshold is met.
     */
    collapsesLargestUnit: Swift.Bool
    /**
     * A Boolean value indicating whether the resulting phrase reflects an inexact time value.
     */
    includesApproximationPhrase: Swift.Bool
    /**
     * A Boolean value indicating whether output strings reflect the amount of time remaining. 
     */
    includesTimeRemainingPhrase: Swift.Bool
    formattingContext: Foundation.Formatter.Context
    /**
     * @paramLabel _
     * @paramLabel for
     * @paramLabel errorDescription
     */
    getObjectValue(param1: Swift.AutoreleasingUnsafeMutablePointer, _for: Swift.String, errorDescription: Swift.AutoreleasingUnsafeMutablePointer): Swift.Bool;
    constructor();
}