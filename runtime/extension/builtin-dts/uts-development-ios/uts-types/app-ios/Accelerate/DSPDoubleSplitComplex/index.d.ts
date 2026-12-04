import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A structure that represents a double-precision complex vector with the real and imaginary parts stored in separate arrays.
 */
export class DSPDoubleSplitComplex{
    /**
     * Creates a new split complex structure.
     * @paramLabel realp
     * @paramLabel imagp
     */
    constructor(realp: Swift.UnsafeMutablePointer<Swift.Double>, imagp: Swift.UnsafeMutablePointer<Swift.Double>);
    /**
     * Creates a new split complex structure.
     * @paramLabel fromInputArray
     * @paramLabel realParts
     * @paramLabel imaginaryParts
     */
    constructor(fromInputArray: Swift.Double[], realParts: Swift.Double[], imaginaryParts: Swift.Double[]);
}