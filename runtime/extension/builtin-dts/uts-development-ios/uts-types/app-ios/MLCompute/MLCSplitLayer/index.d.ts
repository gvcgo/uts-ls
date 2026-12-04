import * as ObjectiveC from 'ObjectiveC';
import * as MLCompute from 'MLCompute';
import * as Swift from 'Swift';

/**
 * A layer that splits a tensor value into a list of subtensors.
 */
export class MLCSplitLayer extends MLCompute.MLCLayer{
    /**
     * The dimension or axis along which to split the tensor.
     */
    dimension: Swift.Int
    /**
     * The number of splits.
     */
    splitCount: Swift.Int
    /**
     * Creates a split layer with the lengths of each split section and dimension you specify.
     * @paramLabel splitCount
     * @paramLabel dimension
     */
    constructor(splitCount: Swift.Int, dimension: Swift.Int);
    /**
     * An array that contains the lengths of each split section.
     */
    splitSectionLengths: Swift.Int[]
    /**
     * Creates a split layer with the lengths of each split section and dimension you specify.
     * @paramLabel splitSectionLengths
     * @paramLabel dimension
     */
    constructor(splitSectionLengths: Swift.Int[], dimension: Swift.Int);
}