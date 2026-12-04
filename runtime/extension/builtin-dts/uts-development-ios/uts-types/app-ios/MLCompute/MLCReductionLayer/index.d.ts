import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MLCompute from 'MLCompute';

/**
 * A layer that reduces tensor values across a specific dimension to a scalar value.
 */
export class MLCReductionLayer extends MLCompute.MLCLayer{
    /**
     * The function reduction type the system uses for reduction.
     */
    reductionType: MLCompute.MLCReductionType
    /**
     * The dimension to perform the reduction operation on.
     */
    dimension: Swift.Int
    /**
     * Creates a reduction layer using the reduction type and dimensions you specify.
     * @paramLabel reductionType
     * @paramLabel dimension
     */
    constructor(reductionType: MLCompute.MLCReductionType, dimension: Swift.Int);
    /**
     * The dimensions to perform the reduction operation on.
     */
    dimensions: Swift.Int[]
    /**
     * Creates a reduction layer using the reduction type and dimensions you specify.
     * @paramLabel reductionType
     * @paramLabel dimensions
     */
    constructor(reductionType: MLCompute.MLCReductionType, dimensions: Swift.Int[]);
}