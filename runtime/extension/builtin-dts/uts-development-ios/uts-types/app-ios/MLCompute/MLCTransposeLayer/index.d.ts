import * as ObjectiveC from 'ObjectiveC';
import * as MLCompute from 'MLCompute';
import * as Swift from 'Swift';

/**
 * A layer that permutes the dimensions you specify.
 */
export class MLCTransposeLayer extends MLCompute.MLCLayer{
    /**
     * An array that contains an input axis source for each output axis, which represents the ordering of dimensions.
     */
    dimensions: Swift.Int[]
    /**
     * Creates a transpose layer with the dimensions you specify.
     * @paramLabel dimensions
     */
    constructor(dimensions: Swift.Int[]);
}