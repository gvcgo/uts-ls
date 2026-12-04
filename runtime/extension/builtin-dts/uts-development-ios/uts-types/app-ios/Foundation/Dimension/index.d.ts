import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An abstract class representing a dimensional unit of measure.
 */
export class Dimension extends Foundation.Unit{
    /**
     * The unit converter that represents the unit in terms of the dimension’s base unit.
     */
    converter: Foundation.UnitConverter
    /**
     * Initializes a dimensional unit with the symbol and unit converter you specify.
     * @paramLabel symbol
     * @paramLabel converter
     */
    constructor(symbol: Swift.String, converter: Foundation.UnitConverter);
    /**
     * Returns the base unit.
     */
    static baseUnit(): Dimension;
    /**
     * Initializes a dimensional unit with the symbol and unit converter you specify.
     * @paramLabel symbol
     */
    constructor(symbol: Swift.String);
    /**
     * Initializes a dimensional unit with the symbol and unit converter you specify.
     * @paramLabel forLocale
     */
    constructor(forLocale: Foundation.Locale);
}