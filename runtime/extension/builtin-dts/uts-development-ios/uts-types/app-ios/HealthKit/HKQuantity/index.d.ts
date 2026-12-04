import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as HealthKit from 'HealthKit';

/**
 * An object that stores a value for a given unit.
 */
export class HKQuantity extends ObjectiveC.NSObject{
    /**
     * Instantiates and returns a new quantity object.
     * @paramLabel unit
     * @paramLabel doubleValue
     */
    constructor(unit: HealthKit.HKUnit, doubleValue: Swift.Double);
    /**
     * @paramLabel compatibleWith
     */
    is(compatibleWith: HealthKit.HKUnit): Swift.Bool;
    /**
     * Returns the quantity’s value in the provided unit.
     * @paramLabel for
     */
    doubleValue(_for: HealthKit.HKUnit): Swift.Double;
    /**
     * Compares two values after converting them to the same units.
     * @paramLabel _
     */
    compare(param1: HealthKit.HKQuantity): Foundation.ComparisonResult;
}