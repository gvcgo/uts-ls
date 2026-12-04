import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A unit of measure for power.
 */
export class UnitPower extends Foundation.Dimension{
    /**
     * The terawatts unit of power.
     */
    static terawatts: Foundation.UnitPower
    /**
     * The gigawatts unit of power.
     */
    static gigawatts: Foundation.UnitPower
    /**
     * The megawatts unit of power.
     */
    static megawatts: Foundation.UnitPower
    /**
     * The kilowatts unit of power.
     */
    static kilowatts: Foundation.UnitPower
    /**
     * The watts unit of power.
     */
    static watts: Foundation.UnitPower
    /**
     * The milliwatts unit of power.
     */
    static milliwatts: Foundation.UnitPower
    /**
     * The microwatts unit of power.
     */
    static microwatts: Foundation.UnitPower
    /**
     * The nanowatts unit of power.
     */
    static nanowatts: Foundation.UnitPower
    /**
     * The picowatts unit of power.
     */
    static picowatts: Foundation.UnitPower
    /**
     * The femtowatts unit of power.
     */
    static femtowatts: Foundation.UnitPower
    /**
     * The horsepower unit of power.
     */
    static horsepower: Foundation.UnitPower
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