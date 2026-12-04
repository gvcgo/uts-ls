import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A unit of measure for speed.
 */
export class UnitSpeed extends Foundation.Dimension{
    /**
     * The meter per second unit of speed.
     */
    static metersPerSecond: Foundation.UnitSpeed
    /**
     * The kilometers per hour unit of speed.
     */
    static kilometersPerHour: Foundation.UnitSpeed
    /**
     * The miles per hour unit of speed.
     */
    static milesPerHour: Foundation.UnitSpeed
    /**
     * The knots unit of speed.
     */
    static knots: Foundation.UnitSpeed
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