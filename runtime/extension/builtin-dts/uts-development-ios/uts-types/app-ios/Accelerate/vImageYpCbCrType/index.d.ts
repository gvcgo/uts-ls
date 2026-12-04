import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * Constants indicating the encoding of a YUV image format type to be used with RGB / Y'CbCr conversions.
 */
export class vImageYpCbCrType{
    /**
     * @paramLabel _
     */
    constructor(param1: Swift.UInt32);
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
}