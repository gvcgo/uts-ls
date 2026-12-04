import * as ObjectiveC from 'ObjectiveC';
import * as MLCompute from 'MLCompute';
import * as Swift from 'Swift';

/**
 * A layer that combines tensors into a single tensor.
 */
export class MLCConcatenationLayer extends MLCompute.MLCLayer{
    /**
     * The dimension, or axis, along which you concatenate tensors.
     */
    dimension: Swift.Int
    /**
     * Creates a concatenation layer with the dimension you specify.
     */
    constructor();
    /**
     * Creates a concatenation layer with the dimension you specify.
     * @paramLabel dimension
     */
    constructor(dimension: Swift.Int);
}