import * as ObjectiveC from 'ObjectiveC';
import * as MLCompute from 'MLCompute';
import * as Swift from 'Swift';

/**
 * A layer that fetches data at the locations you specify.
 */
export class MLCGatherLayer extends MLCompute.MLCLayer{
    /**
     * The dimension to index.
     */
    dimension: Swift.Int
    /**
     * Creates a gather layer with the dimension you specify.
     * @paramLabel dimension
     */
    constructor(dimension: Swift.Int);
}