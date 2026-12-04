import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * Constants that indicate the use for a multidimensional lookup table.
 */
export class vImageMDTableUsageHint{
    /**
     * Creates a table usage hint with an unsigned-integer value.
     * @paramLabel _
     */
    constructor(param1: Swift.UInt32);
    /**
     * Creates a table usage hint with an unsigned-integer value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    /**
     * The raw value that represents the table usage hint.
     */
    rawValue: Swift.UInt32
}