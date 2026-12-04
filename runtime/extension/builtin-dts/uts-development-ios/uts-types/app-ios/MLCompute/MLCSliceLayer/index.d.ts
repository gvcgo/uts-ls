import * as ObjectiveC from 'ObjectiveC';
import * as MLCompute from 'MLCompute';
import * as Swift from 'Swift';

/**
 * A layer that extracts a slice from a tensor.
 */
export class MLCSliceLayer extends MLCompute.MLCLayer{
    /**
     * The start vector.
     */
    start: Swift.Int[]
    /**
     * The end vector.
     */
    end: Swift.Int[]
    /**
     * The stride vector.
     */
    stride: Swift.Int[]
    /**
     * Creates a slice layer with the start, end, and stride you specify.
     * @paramLabel start
     * @paramLabel end
     * @paramLabel stride
     */
    constructor(start: Swift.Int[], end: Swift.Int[], stride: Swift.Int[]);
}