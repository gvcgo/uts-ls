import * as Swift from 'Swift';
import * as CoreText from 'CoreText';

/**
 * A bitfield that represents the disposition of the run.
 */
export class CTRunStatus{
    /**
     * Creates a run status structure with the specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    /**
     * The run proceeds from right to left.
     */
    static rightToLeft: CoreText.CTRunStatus
    /**
     * The run isn't in strictly increasing or decreasing order. 
     */
    static nonMonotonic: CoreText.CTRunStatus
    /**
     * The run requires a specific text matrix to be set in the current Core Graphics context for proper drawing.
     */
    static hasNonIdentityMatrix: CoreText.CTRunStatus
}