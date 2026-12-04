import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A structure that represents a single-precision complex vector with the real and imaginary parts stored in separate arrays.
 */
export class DSPSplitComplex{
    /**
     * Creates a new split complex structure.
     * @paramLabel realp
     * @paramLabel imagp
     */
    constructor(realp: Swift.UnsafeMutablePointer<Swift.Float>, imagp: Swift.UnsafeMutablePointer<Swift.Float>);
    /**
     * Creates a new split complex structure.
     * @paramLabel fromInputArray
     * @paramLabel realParts
     * @paramLabel imaginaryParts
     */
    constructor(fromInputArray: Swift.Float[], realParts: Swift.Float[], imaginaryParts: Swift.Float[]);
}