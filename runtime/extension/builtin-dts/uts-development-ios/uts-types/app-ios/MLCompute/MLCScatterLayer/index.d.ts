import * as ObjectiveC from 'ObjectiveC';
import * as MLCompute from 'MLCompute';
import * as Swift from 'Swift';

/**
 * A layer that updates the output at an index you specify.
 */
export class MLCScatterLayer extends MLCompute.MLCLayer{
    /**
     * The dimension to index.
     */
    dimension: Swift.Int
    /**
     * The reduction type that applies to all values in the source tensor.
     */
    reductionType: MLCompute.MLCReductionType
    /**
     * Creates a scatter layer with the dimension and reduction type you specify.
     * @paramLabel dimension
     * @paramLabel reductionType
     */
    constructor(dimension: Swift.Int, reductionType: MLCompute.MLCReductionType);
}