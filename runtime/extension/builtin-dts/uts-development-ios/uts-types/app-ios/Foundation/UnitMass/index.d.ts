import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A unit of measure for mass.
 */
export class UnitMass extends Foundation.Dimension{
    /**
     * The kilograms unit of mass.
     */
    static kilograms: Foundation.UnitMass
    /**
     * The grams unit of mass.
     */
    static grams: Foundation.UnitMass
    /**
     * The decigrams unit of mass.
     */
    static decigrams: Foundation.UnitMass
    /**
     * The centigrams unit of mass.
     */
    static centigrams: Foundation.UnitMass
    /**
     * The milligrams unit of mass.
     */
    static milligrams: Foundation.UnitMass
    /**
     * The micrograms unit of mass.
     */
    static micrograms: Foundation.UnitMass
    /**
     * The nanograms unit of mass.
     */
    static nanograms: Foundation.UnitMass
    /**
     * The picograms unit of mass.
     */
    static picograms: Foundation.UnitMass
    /**
     * The ounces unit of mass.
     */
    static ounces: Foundation.UnitMass
    /**
     * The pounds unit of mass.
     */
    static pounds: Foundation.UnitMass
    /**
     * The stone unit of mass.
     */
    static stones: Foundation.UnitMass
    /**
     * The metric tons unit of mass.
     */
    static metricTons: Foundation.UnitMass
    /**
     * The short tons unit of mass.
     */
    static shortTons: Foundation.UnitMass
    /**
     * The carats unit of mass.
     */
    static carats: Foundation.UnitMass
    /**
     * The ounces troy unit of mass.
     */
    static ouncesTroy: Foundation.UnitMass
    /**
     * The slugs unit of mass.
     */
    static slugs: Foundation.UnitMass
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
    constructor(forLocale: Foundation.Locale, usage: Foundation.MeasurementFormatUnitUsage<Foundation.UnitMass>);
}