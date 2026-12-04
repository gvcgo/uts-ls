import * as ObjectiveC from 'ObjectiveC';
import * as MLCompute from 'MLCompute';

/**
 * A layer that performs an arithmetic operation.
 */
export class MLCArithmeticLayer extends MLCompute.MLCLayer{
    /**
     * The arithmetic layer’s operation.
     */
    operation: MLCompute.MLCArithmeticOperation
    /**
     * Creates an arithmetic layer with the operation you specify.
     * @paramLabel operation
     */
    constructor(operation: MLCompute.MLCArithmeticOperation);
}