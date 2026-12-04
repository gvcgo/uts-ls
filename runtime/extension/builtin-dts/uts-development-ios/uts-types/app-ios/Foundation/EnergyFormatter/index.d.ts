export * from "./Unit"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A formatter that provides localized descriptions of energy values.
 */
export class EnergyFormatter extends Foundation.Formatter{
    /**
     * The number formatter used to format the numbers in energy strings.
     */
    numberFormatter: Foundation.NumberFormatter
    /**
     * The unit style used by this formatter.
     */
    unitStyle: Foundation.Formatter.UnitStyle
    /**
     * A Boolean value that indicates whether the energy value is used to measure food energy.
     */
    isForFoodEnergyUse: Swift.Bool
    /**
     * Returns a properly formatted energy string for the given value and unit.
     * @paramLabel fromValue
     * @paramLabel unit
     */
    string(fromValue: Swift.Double, unit: Foundation.EnergyFormatter.Unit): Swift.String;
    /**
     * Returns a properly formatted energy string for the given value and unit.
     * @paramLabel fromJoules
     */
    string(fromJoules: Swift.Double): Swift.String;
    /**
     * Returns the unit string based on the provided value and unit.
     * @paramLabel fromValue
     * @paramLabel unit
     */
    unitString(fromValue: Swift.Double, unit: Foundation.EnergyFormatter.Unit): Swift.String;
    /**
     * Returns the unit string based on the provided value and unit.
     * @paramLabel fromJoules
     * @paramLabel usedUnit
     */
    unitString(fromJoules: Swift.Double, usedUnit: Swift.UnsafeMutablePointer<Foundation.EnergyFormatter.Unit>): Swift.String;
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