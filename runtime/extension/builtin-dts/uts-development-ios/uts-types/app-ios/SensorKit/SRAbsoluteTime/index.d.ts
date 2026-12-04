import * as Swift from 'Swift';
import * as SensorKit from 'SensorKit';

/**
 * A value that describes when the system records the data.
 */
export class SRAbsoluteTime{
    /**
     * Creates an absolute time from a raw value.
     * @paramLabel _
     */
    constructor(param1: Swift.Double);
    /**
     * Creates an absolute time from a raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.Double);
    rawValue: Swift.Double
    /**
     * Provides the current absolute time.
     */
    static current(): SensorKit.SRAbsoluteTime;
    /**
     * Provides an absolute time equivalent to the argument continuous time.
     * @paramLabel _continuous
     */
    static fromContinuousTime(_continuous: Swift.UInt64): SensorKit.SRAbsoluteTime;
    /**
     * Converts an absolute time to a core-foundation absolute time.
     */
    toCFAbsoluteTime(): Swift.Double;
    /**
     * Provides an absolute time equivalent to the argument core-foundation absolute time.
     * @paramLabel _cf
     */
    static fromCFAbsoluteTime(_cf: Swift.Double): SensorKit.SRAbsoluteTime;
}