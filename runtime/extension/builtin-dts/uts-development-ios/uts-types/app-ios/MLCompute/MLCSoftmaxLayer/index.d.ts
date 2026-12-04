import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MLCompute from 'MLCompute';

/**
 * A layer that outputs a probability distribution as attention weights.
 */
export class MLCSoftmaxLayer extends MLCompute.MLCLayer{
    /**
     * The softmax operation.
     */
    operation: MLCompute.MLCSoftmaxOperation
    /**
     * The dimension over which you want to perform the softmax operation.
     */
    dimension: Swift.Int
    /**
     * Creates a softmax layer with the operation and dimension you specify.
     * @paramLabel operation
     */
    constructor(operation: MLCompute.MLCSoftmaxOperation);
    /**
     * Creates a softmax layer with the operation and dimension you specify.
     * @paramLabel operation
     * @paramLabel dimension
     */
    constructor(operation: MLCompute.MLCSoftmaxOperation, dimension: Swift.Int);
}