export * from "./Unit"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A formatter that provides localized descriptions of linear distances, such as length and height measurements.
 */
export class LengthFormatter extends Foundation.Formatter{
    /**
     * The number formatter used to format the numbers in length strings.
     */
    numberFormatter: Foundation.NumberFormatter
    /**
     * The unit style used by this formatter.
     */
    unitStyle: Foundation.Formatter.UnitStyle
    /**
     * A Boolean value that indicates whether the resulting string represents a person’s height.
     */
    isForPersonHeightUse: Swift.Bool
    /**
     * Returns a properly formatted length string for the given value and unit.
     * @paramLabel fromValue
     * @paramLabel unit
     */
    string(fromValue: Swift.Double, unit: Foundation.LengthFormatter.Unit): Swift.String;
    /**
     * Returns a properly formatted length string for the given value and unit.
     * @paramLabel fromMeters
     */
    string(fromMeters: Swift.Double): Swift.String;
    /**
     * Returns the unit string based on the provided value and unit.
     * @paramLabel fromValue
     * @paramLabel unit
     */
    unitString(fromValue: Swift.Double, unit: Foundation.LengthFormatter.Unit): Swift.String;
    /**
     * Returns the unit string based on the provided value and unit.
     * @paramLabel fromMeters
     * @paramLabel usedUnit
     */
    unitString(fromMeters: Swift.Double, usedUnit: Swift.UnsafeMutablePointer<Foundation.LengthFormatter.Unit>): Swift.String;
    /**
     * This method is not supported for the 
 class. 
     * @paramLabel _
     * @paramLabel for
     * @paramLabel errorDescription
     */
    getObjectValue(param1: Swift.AutoreleasingUnsafeMutablePointer, _for: Swift.String, errorDescription: Swift.AutoreleasingUnsafeMutablePointer): Swift.Bool;
    constructor();
}