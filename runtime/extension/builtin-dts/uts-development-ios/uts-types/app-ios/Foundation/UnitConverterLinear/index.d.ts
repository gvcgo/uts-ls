import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A description of how to convert between units using a linear equation.
 */
export class UnitConverterLinear extends Foundation.UnitConverter{
    /**
     * The coefficient to use in the linear unit conversion calculation.
     */
    coefficient: Swift.Double
    /**
     * The constant to use in the linear unit conversion calculation.
     */
    constant: Swift.Double
    /**
     * Creates a unit converter with the coefficient and constant you specify.
     * @paramLabel coefficient
     */
    constructor(coefficient: Swift.Double);
    /**
     * Creates a unit converter with the coefficient and constant you specify.
     * @paramLabel coefficient
     * @paramLabel constant
     */
    constructor(coefficient: Swift.Double, constant: Swift.Double);
    /**
     * Creates a unit converter with the coefficient and constant you specify.
     */
    constructor();
}