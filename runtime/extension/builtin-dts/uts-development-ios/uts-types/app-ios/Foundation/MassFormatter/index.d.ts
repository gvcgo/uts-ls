export * from "./Unit"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A formatter that provides localized descriptions of mass and weight values.
 */
export class MassFormatter extends Foundation.Formatter{
    /**
     * The number formatter used to format the numbers in a mass strings.
     */
    numberFormatter: Foundation.NumberFormatter
    /**
     * The unit style used by this formatter.
     */
    unitStyle: Foundation.Formatter.UnitStyle
    /**
     * A Boolean value that indicates whether the resulting string represents a person’s mass.
     */
    isForPersonMassUse: Swift.Bool
    /**
     * Returns a properly formatted mass string for the given value and unit.
     * @paramLabel fromValue
     * @paramLabel unit
     */
    string(fromValue: Swift.Double, unit: Foundation.MassFormatter.Unit): Swift.String;
    /**
     * Returns a properly formatted mass string for the given value and unit.
     * @paramLabel fromKilograms
     */
    string(fromKilograms: Swift.Double): Swift.String;
    /**
     * Returns the unit string based on the provided value and unit.
     * @paramLabel fromValue
     * @paramLabel unit
     */
    unitString(fromValue: Swift.Double, unit: Foundation.MassFormatter.Unit): Swift.String;
    /**
     * Returns the unit string based on the provided value and unit.
     * @paramLabel fromKilograms
     * @paramLabel usedUnit
     */
    unitString(fromKilograms: Swift.Double, usedUnit: Swift.UnsafeMutablePointer<Foundation.MassFormatter.Unit>): Swift.String;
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