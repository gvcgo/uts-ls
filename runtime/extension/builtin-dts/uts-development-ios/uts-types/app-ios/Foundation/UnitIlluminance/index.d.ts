import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A unit of measure for illuminance.
 */
export class UnitIlluminance extends Foundation.Dimension{
    /**
     * The lux unit of illuminance.
     */
    static lux: Foundation.UnitIlluminance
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