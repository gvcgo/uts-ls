export * from "./FormatStyle"
export * from "./AttributedStyle"

import * as S from 'S';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export class Measurement<UnitType>{
    /**
     * The unit component of the measurement.
     */
    unit: UnitType
    /**
     * The value component of the measurement.
     */
    value: Swift.Double
    /**
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel value
     * @paramLabel unit
     */
    constructor<UnitType>(value: Swift.Double, unit: UnitType);
    /**
     * Hashes the essential components of this value by feeding them into the given hasher.
     * @paramLabel into
     */
    hash<UnitType>(into: Swift.Hasher): void;
    /**
     * The computed hash value for the date interval.
     */
    hashValue: Swift.Int
    /**
     * A textual description of the measurement.
     */
    description: Swift.String
    /**
     * A textual description of the measurement suitable for debugging.
     */
    debugDescription: Swift.String
    /**
     * A mirror that reflects the date interval.
     */
    customMirror: Swift.Mirror
    /**
     * Returns a new measurement created by converting to the specified unit.
     * @paramLabel to
     */
    converted<UnitType>(to: UnitType): Foundation.Measurement<UnitType>;
    /**
     * Converts the measurement to the specified unit.
     * @paramLabel to
     */
    convert<UnitType>(to: UnitType): void;
    /**
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel from
     */
    constructor<UnitType>(from: Swift.Decoder);
    /**
     * Encodes this value into the given encoder.
     * @paramLabel to
     */
    encode<UnitType>(to: Swift.Encoder): void;
    /**
     * Generates a locale-aware string representation of a measurement using the default measurement format style.
     * @paramLabel _
     */
    formatted<UnitType, S>(param1: S): S.FormatOutput;
    /**
     * Generates a locale-aware string representation of a measurement using the default measurement format style.
     */
    formatted<UnitType>(): Swift.String;
}