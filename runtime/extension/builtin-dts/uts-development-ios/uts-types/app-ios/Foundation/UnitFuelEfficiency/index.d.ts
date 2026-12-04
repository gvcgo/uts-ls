import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A unit of measure for fuel efficiency.
 */
export class UnitFuelEfficiency extends Foundation.Dimension{
    /**
     * The liters per 100 kilometers unit of fuel efficiency.
     */
    static litersPer100Kilometers: Foundation.UnitFuelEfficiency
    /**
     * The miles per imperial gallon unit of fuel efficiency.
     */
    static milesPerImperialGallon: Foundation.UnitFuelEfficiency
    /**
     * The miles per gallon unit of fuel efficiency.
     */
    static milesPerGallon: Foundation.UnitFuelEfficiency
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