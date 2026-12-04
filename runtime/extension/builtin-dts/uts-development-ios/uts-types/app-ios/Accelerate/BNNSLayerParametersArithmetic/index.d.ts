import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A structure that contains the parameters of an arithmetic layer.
 */
export class BNNSLayerParametersArithmetic{
    /**
     * Returns a new arithmetic layer parameters structure.
     * @paramLabel arithmetic_function
     * @paramLabel arithmetic_function_fields
     * @paramLabel activation
     */
    constructor(arithmetic_function: Accelerate.BNNSArithmeticFunction, arithmetic_function_fields: Swift.UnsafeMutableRawPointer, activation: Accelerate.BNNSActivation);
}