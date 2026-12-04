import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * Constants that represent different interpolation methods.
 */
export class vImage_InterpolationMethod{
    /**
     * Creates an interpolation method constant with an unsigned-integer value.
     * @paramLabel _
     */
    constructor(param1: Swift.UInt32);
    /**
     * Creates an interpolation method constant with an unsigned-integer value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    /**
     * The raw value that represents the interpolation method constant.
     */
    rawValue: Swift.UInt32
}