import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MLCompute from 'MLCompute';

/**
 * A layer that reshapes a tensor with the shape you specify.
 */
export class MLCReshapeLayer extends MLCompute.MLCLayer{
    /**
     * Creates a reshape layer with the shape you specify.
     * @paramLabel shape
     */
    constructor(shape: Swift.Int[]);
    /**
     * An array that contains the size of each dimension.
     */
    shape: Swift.Int[]
}