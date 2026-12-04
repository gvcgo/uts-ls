import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A unit of measure for electric current.
 */
export class UnitElectricCurrent extends Foundation.Dimension{
    /**
     * The megaamperes unit of electric current.
     */
    static megaamperes: Foundation.UnitElectricCurrent
    /**
     * The kiloamperes unit of electric current.
     */
    static kiloamperes: Foundation.UnitElectricCurrent
    /**
     * The amperes unit of electric current.
     */
    static amperes: Foundation.UnitElectricCurrent
    /**
     * The milliamperes unit of electric current.
     */
    static milliamperes: Foundation.UnitElectricCurrent
    /**
     * The microamperes unit of electric current.
     */
    static microamperes: Foundation.UnitElectricCurrent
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