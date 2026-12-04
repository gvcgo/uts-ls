import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MLCompute from 'MLCompute';

/**
 * A layer that applies upsampling with the shape you specify.
 */
export class MLCUpsampleLayer extends MLCompute.MLCLayer{
    /**
     * The upsampling algorithm type.
     */
    sampleMode: MLCompute.MLCSampleMode
    /**
     * A Boolean that indicates whether the layer aligns the corner pixels of the input and output tensors.
     */
    alignsCorners: Swift.Bool
    /**
     * An array that contains the dimensions of the result tensor.
     */
    shape: Swift.Int[]
    /**
     * Creates an upsample layer with the shape, upsampling algorithm, and corner alignment option you specify.
     * @paramLabel shape
     */
    constructor(shape: Swift.Int[]);
    /**
     * Creates an upsample layer with the shape, upsampling algorithm, and corner alignment option you specify.
     * @paramLabel shape
     * @paramLabel sampleMode
     * @paramLabel alignsCorners
     */
    constructor(shape: Swift.Int[], sampleMode: MLCompute.MLCSampleMode, alignsCorners: Swift.Bool);
}