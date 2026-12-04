import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A structure that contains a dense vector of single-precision, floating-point values.
 */
export class DenseVector_Float{
    /**
     * Creates a new vector of single-precision values.
     * @paramLabel count
     * @paramLabel data
     */
    constructor(count: Swift.Int32, data: Swift.UnsafeMutablePointer<Swift.Float>);
}