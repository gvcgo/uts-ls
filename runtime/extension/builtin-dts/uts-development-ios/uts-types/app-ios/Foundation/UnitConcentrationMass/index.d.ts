import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A unit of measure for concentration of mass.
 */
export class UnitConcentrationMass extends Foundation.Dimension{
    /**
     * The grams per liter unit of concentration.
     */
    static gramsPerLiter: Foundation.UnitConcentrationMass
    /**
     * The milligrams per deciliter unit of concentration.
     */
    static milligramsPerDeciliter: Foundation.UnitConcentrationMass
    /**
     * Returns the millimoles per liter unit with the specified number of grams per mole.
     * @paramLabel withGramsPerMole
     */
    static millimolesPerLiter(withGramsPerMole: Swift.Double): Foundation.UnitConcentrationMass;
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