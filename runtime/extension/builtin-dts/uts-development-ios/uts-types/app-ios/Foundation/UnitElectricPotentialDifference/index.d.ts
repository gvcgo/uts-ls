import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A unit of measure for electric potential difference.
 */
export class UnitElectricPotentialDifference extends Foundation.Dimension{
    /**
     * The megavolts unit of electric potential difference.
     */
    static megavolts: Foundation.UnitElectricPotentialDifference
    /**
     * The kilovolts unit of electric potential difference.
     */
    static kilovolts: Foundation.UnitElectricPotentialDifference
    /**
     * The volts unit of electric potential difference.
     */
    static volts: Foundation.UnitElectricPotentialDifference
    /**
     * The millivolts unit of electric potential difference.
     */
    static millivolts: Foundation.UnitElectricPotentialDifference
    /**
     * The microvolts unit of electric potential difference.
     */
    static microvolts: Foundation.UnitElectricPotentialDifference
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