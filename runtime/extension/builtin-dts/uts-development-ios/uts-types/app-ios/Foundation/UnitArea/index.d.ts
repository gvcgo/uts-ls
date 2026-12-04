import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A unit of measure for area.
 */
export class UnitArea extends Foundation.Dimension{
    /**
     * The square megameters unit of area.
     */
    static squareMegameters: Foundation.UnitArea
    /**
     * The square kilometers unit of area.
     */
    static squareKilometers: Foundation.UnitArea
    /**
     * The square meters unit of area.
     */
    static squareMeters: Foundation.UnitArea
    /**
     * The square centimeters unit of area.
     */
    static squareCentimeters: Foundation.UnitArea
    /**
     * The square millimeters unit of area.
     */
    static squareMillimeters: Foundation.UnitArea
    /**
     * The square micrometers unit of area.
     */
    static squareMicrometers: Foundation.UnitArea
    /**
     * The square nanometers unit of area.
     */
    static squareNanometers: Foundation.UnitArea
    /**
     * The square inches unit of area.
     */
    static squareInches: Foundation.UnitArea
    /**
     * The square feet unit of area.
     */
    static squareFeet: Foundation.UnitArea
    /**
     * The square yards unit of area.
     */
    static squareYards: Foundation.UnitArea
    /**
     * The square miles unit of area.
     */
    static squareMiles: Foundation.UnitArea
    /**
     * The acres unit of area.
     */
    static acres: Foundation.UnitArea
    /**
     * The ares unit of area.
     */
    static ares: Foundation.UnitArea
    /**
     * The hectares unit of area.
     */
    static hectares: Foundation.UnitArea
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