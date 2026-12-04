import * as Swift from 'Swift';
import * as CoreMedia from 'CoreMedia';

/**
 * A structure that represents time.
 */
export class CMTime{
    /**
     * Creates a time with an invalid value.
     */
    constructor();
    /**
     * Creates a time with an invalid value.
     * @paramLabel value
     * @paramLabel timescale
     * @paramLabel flags
     * @paramLabel epoch
     */
    constructor(value: Swift.Int64, timescale: Swift.Int32, flags: CoreMedia.CMTimeFlags, epoch: Swift.Int64);
    /**
     * A value that represents an invalid time.
     */
    static invalid: CoreMedia.CMTime
    /**
     * A value that represents an indefinite time.
     */
    static indefinite: CoreMedia.CMTime
    /**
     * A value that represents positive infinity.
     */
    static positiveInfinity: CoreMedia.CMTime
    /**
     * A value that represents negative infinity.
     */
    static negativeInfinity: CoreMedia.CMTime
    /**
     * A value that represents time zero.
     */
    static zero: CoreMedia.CMTime
    /**
     * Creates a time with an invalid value.
     * @paramLabel seconds
     * @paramLabel preferredTimescale
     */
    constructor(seconds: Swift.Double, preferredTimescale: Swift.Int32);
    /**
     * Creates a time with an invalid value.
     * @paramLabel value
     * @paramLabel timescale
     */
    constructor(value: Swift.Int64, timescale: Swift.Int32);
    /**
     * A Boolean value that indicates whether a time is valid.
     */
    isValid: Swift.Bool
    /**
     * A Boolean value that indicates whether a time represents positive infinity.
     */
    isPositiveInfinity: Swift.Bool
    /**
     * A Boolean value that indicates whether a time represents negative infinity.
     */
    isNegativeInfinity: Swift.Bool
    /**
     * A Boolean value that indicates whether a time is indefinite.
     */
    isIndefinite: Swift.Bool
    /**
     * A Boolean value that indicates whether a time is numeric.
     */
    isNumeric: Swift.Bool
    /**
     * A Boolean value that indicates whether the system rounded the time.
     */
    hasBeenRounded: Swift.Bool
    /**
     * A representation of the time in seconds.
     */
    seconds: Swift.Double
    /**
     * Converts the source time to a new timescale using the specified rounding method.
     * @paramLabel _
     * @paramLabel method
     */
    convertScale(param1: Swift.Int32, method: CoreMedia.CMTimeRoundingMethod): CoreMedia.CMTime;
    /**
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    hashValue: Swift.Int
}