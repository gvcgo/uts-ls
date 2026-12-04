import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A unit of measure for energy.
 */
export class UnitEnergy extends Foundation.Dimension{
    /**
     * The kilojoules unit of energy.
     */
    static kilojoules: Foundation.UnitEnergy
    /**
     * The joules unit of energy.
     */
    static joules: Foundation.UnitEnergy
    /**
     * The kilocalories unit of energy.
     */
    static kilocalories: Foundation.UnitEnergy
    /**
     * The calories unit of energy.
     */
    static calories: Foundation.UnitEnergy
    /**
     * The kilowatt hours unit of energy.
     */
    static kilowattHours: Foundation.UnitEnergy
    /**
     * @paramLabel symbol
     * @paramLabel converter
     */
    constructor(symbol: Swift.String, converter: Foundation.UnitConverter);
    /**
     * @paramLabel symbol
     */
    constructor(symbol: Swift.String);
    /**
     * @paramLabel forLocale
     * @paramLabel usage
     */
    constructor(forLocale: Foundation.Locale, usage: Foundation.MeasurementFormatUnitUsage<Foundation.UnitEnergy>);
}