import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A unit of measure for pressure.
 */
export class UnitPressure extends Foundation.Dimension{
    /**
     * The newtons per square meter unit of pressure.
     */
    static newtonsPerMetersSquared: Foundation.UnitPressure
    /**
     * The gigapascals unit of pressure.
     */
    static gigapascals: Foundation.UnitPressure
    /**
     * The megapascals unit of pressure.
     */
    static megapascals: Foundation.UnitPressure
    /**
     * The kilopascals unit of pressure.
     */
    static kilopascals: Foundation.UnitPressure
    /**
     * The hectopascals unit of pressure.
     */
    static hectopascals: Foundation.UnitPressure
    /**
     * The inches of mercury unit of pressure.
     */
    static inchesOfMercury: Foundation.UnitPressure
    /**
     * The bars unit of pressure.
     */
    static bars: Foundation.UnitPressure
    /**
     * The millibars unit of pressure.
     */
    static millibars: Foundation.UnitPressure
    /**
     * The millimeters of mercury unit of pressure.
     */
    static millimetersOfMercury: Foundation.UnitPressure
    /**
     * The pounds per square inch unit of pressure.
     */
    static poundsForcePerSquareInch: Foundation.UnitPressure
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