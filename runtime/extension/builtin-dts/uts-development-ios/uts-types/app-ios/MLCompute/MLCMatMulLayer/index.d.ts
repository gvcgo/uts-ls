import * as ObjectiveC from 'ObjectiveC';
import * as MLCompute from 'MLCompute';

/**
 * A layer that multiplies matrices.
 */
export class MLCMatMulLayer extends MLCompute.MLCLayer{
    /**
     * The configuration object you use to create the matrix multiplication layer.
     */
    descriptor: MLCompute.MLCMatMulDescriptor
    /**
     * Creates a matrix multiplication layer with the specified descriptor you specify.
     * @paramLabel descriptor
     */
    constructor(descriptor: MLCompute.MLCMatMulDescriptor);
}