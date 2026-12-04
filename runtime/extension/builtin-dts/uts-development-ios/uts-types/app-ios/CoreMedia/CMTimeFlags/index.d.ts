import * as Swift from 'Swift';
import * as CoreMedia from 'CoreMedia';

/**
 * A structure that defines the flags for a time value.
 */
export class CMTimeFlags{
    /**
     * Cretes a new time flags value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    /**
     * A flag that indicates a time is valid.
     */
    static valid: CoreMedia.CMTimeFlags
    /**
     * A flag that indicates a previous time calculation rounded the result.
     */
    static hasBeenRounded: CoreMedia.CMTimeFlags
    /**
     * A flag that indicates the time is positive infinity.
     */
    static positiveInfinity: CoreMedia.CMTimeFlags
    /**
     * A flag that indicates the time is negative infinity.
     */
    static negativeInfinity: CoreMedia.CMTimeFlags
    /**
     * A flag that indicates the time is indefinite.
     */
    static indefinite: CoreMedia.CMTimeFlags
    /**
     * A flag that indicates the time is positive or negative infinity, or indefinite.
     */
    static impliedValueFlagsMask: CoreMedia.CMTimeFlags
}