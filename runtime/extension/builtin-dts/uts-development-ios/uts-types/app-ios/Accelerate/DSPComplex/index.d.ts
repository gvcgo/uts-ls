import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A structure that represents a single-precision complex value.
 */
export class DSPComplex{
    constructor();
    /**
     * @paramLabel real
     * @paramLabel imag
     */
    constructor(real: Swift.Float, imag: Swift.Float);
}