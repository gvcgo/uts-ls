import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A unit of measure for a duration of time.
 */
export class UnitDuration extends Foundation.Dimension{
    /**
     * The hour unit of duration.
     */
    static hours: Foundation.UnitDuration
    /**
     * The minute unit of duration.
     */
    static minutes: Foundation.UnitDuration
    /**
     * The second unit of duration.
     */
    static seconds: Foundation.UnitDuration
    /**
     * The millisecond unit of duration.
     */
    static milliseconds: Foundation.UnitDuration
    /**
     * The microsecond unit of duration.
     */
    static microseconds: Foundation.UnitDuration
    /**
     * The nanosecond unit of duration.
     */
    static nanoseconds: Foundation.UnitDuration
    /**
     * The picosecond unit of duration.
     */
    static picoseconds: Foundation.UnitDuration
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