import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A unit of measure for temperature.
 */
export class UnitTemperature extends Foundation.Dimension{
    /**
     * The kelvin unit of temperature.
     */
    static kelvin: Foundation.UnitTemperature
    /**
     * The degree Celsius unit of temperature.
     */
    static celsius: Foundation.UnitTemperature
    /**
     * The degree Fahrenheit unit of temperature.
     */
    static fahrenheit: Foundation.UnitTemperature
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
    constructor(forLocale: Foundation.Locale, usage: Foundation.MeasurementFormatUnitUsage<Foundation.UnitTemperature>);
}