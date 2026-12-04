import * as ObjectiveC from 'ObjectiveC';
import * as MLCompute from 'MLCompute';

/**
 * A layer that performs elementwise comparison of two tensors.
 */
export class MLCComparisonLayer extends MLCompute.MLCLayer{
    /**
     * The comparison layer’s operation.
     */
    operation: MLCompute.MLCComparisonOperation
    /**
     * Creates a comparison layer with the operation you specify.
     * @paramLabel operation
     */
    constructor(operation: MLCompute.MLCComparisonOperation);
}