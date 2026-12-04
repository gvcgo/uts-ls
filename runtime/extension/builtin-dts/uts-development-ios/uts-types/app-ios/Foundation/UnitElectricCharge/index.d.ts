import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A unit of measure for electric charge.
 */
export class UnitElectricCharge extends Foundation.Dimension{
    /**
     * The coulombs unit of electric charge.
     */
    static coulombs: Foundation.UnitElectricCharge
    /**
     * The megaampere hours unit of electric charge.
     */
    static megaampereHours: Foundation.UnitElectricCharge
    /**
     * The kiloampere hours unit of electric charge.
     */
    static kiloampereHours: Foundation.UnitElectricCharge
    /**
     * The ampere hours unit of electric charge.
     */
    static ampereHours: Foundation.UnitElectricCharge
    /**
     * The milliampere hours unit of electric charge.
     */
    static milliampereHours: Foundation.UnitElectricCharge
    /**
     * The microampere hours unit of electric charge.
     */
    static microampereHours: Foundation.UnitElectricCharge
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