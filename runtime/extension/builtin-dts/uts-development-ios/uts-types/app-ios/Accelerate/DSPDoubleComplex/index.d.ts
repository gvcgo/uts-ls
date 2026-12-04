import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A structure that represents a double-precision complex value.
 */
export class DSPDoubleComplex{
    constructor();
    /**
     * @paramLabel real
     * @paramLabel imag
     */
    constructor(real: Swift.Double, imag: Swift.Double);
}