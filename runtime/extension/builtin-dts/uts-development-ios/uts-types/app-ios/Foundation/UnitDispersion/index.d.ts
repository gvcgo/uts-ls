import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A unit of measure for specific quantities of dispersion.
 */
export class UnitDispersion extends Foundation.Dimension{
    /**
     * The parts per million unit.
     */
    static partsPerMillion: Foundation.UnitDispersion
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