import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A data structure that holds a 24-bit signed integer value.
 */
export class vDSP_int24{
    constructor();
    /**
     * @paramLabel bytes
     */
    constructor(bytes: [Swift.UInt8, Swift.UInt8, Swift.UInt8]);
}