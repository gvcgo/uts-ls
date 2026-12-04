import * as ObjectiveC from 'ObjectiveC';
import * as MLCompute from 'MLCompute';
import * as Swift from 'Swift';

/**
 * A layer that computes the uncentered cross-correlation values between the spacial planes of each feature channel of a tensor.
 */
export class MLCGramMatrixLayer extends MLCompute.MLCLayer{
    /**
     * The scaling factor.
     */
    scale: Swift.Float
    /**
     * Creates a gram matrix layer with the scaling factor you specify.
     * @paramLabel scale
     */
    constructor(scale: Swift.Float);
}