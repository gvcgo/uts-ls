import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A unit of measure for volume.
 */
export class UnitVolume extends Foundation.Dimension{
    /**
     * The megaliters unit of volume.
     */
    static megaliters: Foundation.UnitVolume
    /**
     * The kiloliters unit of volume.
     */
    static kiloliters: Foundation.UnitVolume
    /**
     * The liters unit of volume.
     */
    static liters: Foundation.UnitVolume
    /**
     * The deciliters unit of volume.
     */
    static deciliters: Foundation.UnitVolume
    /**
     * The centiliters unit of volume.
     */
    static centiliters: Foundation.UnitVolume
    /**
     * The milliliters unit of volume.
     */
    static milliliters: Foundation.UnitVolume
    /**
     * The cubic kilometers unit of volume.
     */
    static cubicKilometers: Foundation.UnitVolume
    /**
     * The cubic meters unit of volume.
     */
    static cubicMeters: Foundation.UnitVolume
    /**
     * The cubic decimeters unit of volume.
     */
    static cubicDecimeters: Foundation.UnitVolume
    /**
     * The cubic centimeters unit of volume.
     */
    static cubicCentimeters: Foundation.UnitVolume
    /**
     * The cubic millimeters unit of volume.
     */
    static cubicMillimeters: Foundation.UnitVolume
    /**
     * The cubic inches unit of volume.
     */
    static cubicInches: Foundation.UnitVolume
    /**
     * The cubic feet unit of volume.
     */
    static cubicFeet: Foundation.UnitVolume
    /**
     * The cubic yards unit of volume.
     */
    static cubicYards: Foundation.UnitVolume
    /**
     * The cubic miles unit of volume.
     */
    static cubicMiles: Foundation.UnitVolume
    /**
     * The acre feet unit of volume.
     */
    static acreFeet: Foundation.UnitVolume
    /**
     * The bushels unit of volume.
     */
    static bushels: Foundation.UnitVolume
    /**
     * The teaspoons unit of volume.
     */
    static teaspoons: Foundation.UnitVolume
    /**
     * The tablespoons unit of volume.
     */
    static tablespoons: Foundation.UnitVolume
    /**
     * The fluid ounces unit of volume.
     */
    static fluidOunces: Foundation.UnitVolume
    /**
     * The cups unit of volume.
     */
    static cups: Foundation.UnitVolume
    /**
     * The pints unit of volume.
     */
    static pints: Foundation.UnitVolume
    /**
     * The quarts unit of volume.
     */
    static quarts: Foundation.UnitVolume
    /**
     * The gallons unit of volume.
     */
    static gallons: Foundation.UnitVolume
    /**
     * The imperial teaspoons unit of volume.
     */
    static imperialTeaspoons: Foundation.UnitVolume
    /**
     * The imperial tablespoons unit of volume.
     */
    static imperialTablespoons: Foundation.UnitVolume
    /**
     * The imperial fluid ounces unit of volume.
     */
    static imperialFluidOunces: Foundation.UnitVolume
    /**
     * The imperial pints unit of volume.
     */
    static imperialPints: Foundation.UnitVolume
    /**
     * The imperial quarts unit of volume.
     */
    static imperialQuarts: Foundation.UnitVolume
    /**
     * The imperial gallons unit of volume.
     */
    static imperialGallons: Foundation.UnitVolume
    /**
     * The metric cups unit of volume.
     */
    static metricCups: Foundation.UnitVolume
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
    constructor(forLocale: Foundation.Locale, usage: Foundation.MeasurementFormatUnitUsage<Foundation.UnitVolume>);
}