import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A unit of measure for electric resistance.
 */
export class UnitElectricResistance extends Foundation.Dimension{
    /**
     * The megaohms unit of electric resistance.
     */
    static megaohms: Foundation.UnitElectricResistance
    /**
     * The kiloohms unit of electric resistance.
     */
    static kiloohms: Foundation.UnitElectricResistance
    /**
     * The ohms unit of electric resistance.
     */
    static ohms: Foundation.UnitElectricResistance
    /**
     * The milliohms unit of electric resistance.
     */
    static milliohms: Foundation.UnitElectricResistance
    /**
     * The microohms unit of electric resistance.
     */
    static microohms: Foundation.UnitElectricResistance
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