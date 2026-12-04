import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export class MeasurementFormatUnitUsage<UnitType>{
    /**
     * A general usage of the formatted measurement.
     */
    static general: Foundation.MeasurementFormatUnitUsage<UnitType>
    /**
     * A usage of the formatted measurement that reflects the units that you used to create the measurement.
     */
    static asProvided: Foundation.MeasurementFormatUnitUsage<UnitType>
    /**
     * Hashes the essential components of the value by feeding them into the specified hasher.
     * @paramLabel into
     */
    hash<UnitType>(into: Swift.Hasher): void;
    /**
     * Encodes the measurement format usage into the specified encoder.
     * @paramLabel to
     */
    encode<UnitType>(to: Swift.Encoder): void;
    /**
     * The hash value of the measurement format unit usage.
     */
    hashValue: Swift.Int
    /**
     * Creates a measurement format usage by decoding from the specified decoder.
     * @paramLabel from
     */
    constructor<UnitType>(from: Swift.Decoder);
    /**
     * A usage of a temperature measurement related to the weather.
     */
    static weather: Foundation.MeasurementFormatUnitUsage<Foundation.UnitTemperature>
    /**
     * A format usage of a temperature measurement for displaying a temperature as it relates to people.
     */
    static person: Foundation.MeasurementFormatUnitUsage<Foundation.UnitTemperature>
    /**
     * A format usage of a temperature measurement for displaying a temperature as it relates to people.
     */
    static person: Foundation.MeasurementFormatUnitUsage<Foundation.UnitLength>
    /**
     * A usage of a length measurement related to a road.
     */
    static road: Foundation.MeasurementFormatUnitUsage<Foundation.UnitLength>
    /**
     * A usage of a length measurement related to a person’s height.
     */
    static personHeight: Foundation.MeasurementFormatUnitUsage<Foundation.UnitLength>
    static focalLength: Foundation.MeasurementFormatUnitUsage<Foundation.UnitLength>
    static rainfall: Foundation.MeasurementFormatUnitUsage<Foundation.UnitLength>
    static snowfall: Foundation.MeasurementFormatUnitUsage<Foundation.UnitLength>
    /**
     * A usage of an energy measurement related to food.
     */
    static food: Foundation.MeasurementFormatUnitUsage<Foundation.UnitEnergy>
    /**
     * A usage of a energy measurement related to a workout.
     */
    static workout: Foundation.MeasurementFormatUnitUsage<Foundation.UnitEnergy>
    /**
     * A usage of a mass measurement related to a person’s weight.
     */
    static personWeight: Foundation.MeasurementFormatUnitUsage<Foundation.UnitMass>
    static liquid: Foundation.MeasurementFormatUnitUsage<Foundation.UnitVolume>
}