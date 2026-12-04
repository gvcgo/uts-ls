import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A structure that contains a dense vector of double-precision, floating-point values.
 */
export class DenseVector_Double{
    /**
     * Creates a new vector of double-precision values.
     * @paramLabel count
     * @paramLabel data
     */
    constructor(count: Swift.Int32, data: Swift.UnsafeMutablePointer<Swift.Double>);
}