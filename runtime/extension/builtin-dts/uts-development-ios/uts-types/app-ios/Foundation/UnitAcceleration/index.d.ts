import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A unit of measure for acceleration.
 */
export class UnitAcceleration extends Foundation.Dimension{
    /**
     * Returns the meter per second squared unit of acceleration.
     */
    static metersPerSecondSquared: Foundation.UnitAcceleration
    /**
     * Returns the gravity unit of acceleration.
     */
    static gravity: Foundation.UnitAcceleration
    /**
     * @paramLabel symbol
     * @paramLabel converter
     */
    constructor(symbol: Swift.String, converter: Foundation.UnitConverter);
    /**
     * @paramLabel symbol
     */
    constructor(symbol: Swift.String);
}