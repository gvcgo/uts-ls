import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A unit of measure for length.
 */
export class UnitLength extends Foundation.Dimension{
    /**
     * The megameters unit of length.
     */
    static megameters: Foundation.UnitLength
    /**
     * The kilometers unit of length.
     */
    static kilometers: Foundation.UnitLength
    /**
     * The hectometers unit of length.
     */
    static hectometers: Foundation.UnitLength
    /**
     * The decameters unit of length.
     */
    static decameters: Foundation.UnitLength
    /**
     * The meters unit of length.
     */
    static meters: Foundation.UnitLength
    /**
     * The decimeters unit of length.
     */
    static decimeters: Foundation.UnitLength
    /**
     * The centimeters unit of length.
     */
    static centimeters: Foundation.UnitLength
    /**
     * The millimeters unit of length.
     */
    static millimeters: Foundation.UnitLength
    /**
     * The micrometers unit of length.
     */
    static micrometers: Foundation.UnitLength
    /**
     * The nanometers unit of length.
     */
    static nanometers: Foundation.UnitLength
    /**
     * The picometers unit of length.
     */
    static picometers: Foundation.UnitLength
    /**
     * The inches unit of length.
     */
    static inches: Foundation.UnitLength
    /**
     * The feet unit of length.
     */
    static feet: Foundation.UnitLength
    /**
     * The yards unit of length.
     */
    static yards: Foundation.UnitLength
    /**
     * The miles unit of length.
     */
    static miles: Foundation.UnitLength
    /**
     * The Scandinavian miles unit of length.
     */
    static scandinavianMiles: Foundation.UnitLength
    /**
     * The light years unit of length.
     */
    static lightyears: Foundation.UnitLength
    /**
     * The nautical miles unit of length.
     */
    static nauticalMiles: Foundation.UnitLength
    /**
     * The fathoms unit of length.
     */
    static fathoms: Foundation.UnitLength
    /**
     * The furlongs unit of length.
     */
    static furlongs: Foundation.UnitLength
    /**
     * The astronomical units unit of length.
     */
    static astronomicalUnits: Foundation.UnitLength
    /**
     * The parsecs unit of length.
     */
    static parsecs: Foundation.UnitLength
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
    constructor(forLocale: Foundation.Locale, usage: Foundation.MeasurementFormatUnitUsage<Foundation.UnitLength>);
}