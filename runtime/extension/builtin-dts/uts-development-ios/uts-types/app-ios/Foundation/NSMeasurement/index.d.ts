import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An object representing a numeric quantity with a unit of measure, for use when you need reference semantics or other Foundation-specific behavior.
 */
export class NSMeasurement extends ObjectiveC.NSObject{
    /**
     * The unit of measure.
     */
    unit: Foundation.Unit
    /**
     * The measurement value, represented as a double-precision floating-point number.
     */
    doubleValue: Swift.Double
    /**
     * Initializes a new measurement with a specified double-precision floating-point value and unit.
     * @paramLabel doubleValue
     * @paramLabel unit
     */
    constructor(doubleValue: Swift.Double, unit: Foundation.Unit);
    /**
     * Indicates whether the measurement can be converted to the given unit.
     * @paramLabel to
     */
    canBeConverted(to: Foundation.Unit): Swift.Bool;
    /**
     * Returns a measurement created by converting the receiver to the specified unit.
     * @paramLabel to
     */
    converting(to: Foundation.Unit): Foundation.Measurement<Foundation.Unit>;
    /**
     * Returns a new measurement by adding the receiver to the specified measurement.
     * @paramLabel _
     */
    adding(param1: Foundation.Measurement<Foundation.Unit>): Foundation.Measurement<Foundation.Unit>;
    /**
     * Returns a new measurement by subtracting the specified measurement from the receiver.
     * @paramLabel _
     */
    subtracting(param1: Foundation.Measurement<Foundation.Unit>): Foundation.Measurement<Foundation.Unit>;
}