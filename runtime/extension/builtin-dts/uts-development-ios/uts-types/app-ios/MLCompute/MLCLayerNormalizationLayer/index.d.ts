import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MLCompute from 'MLCompute';

/**
 * A layer that applies layer normalization over inputs.
 */
export class MLCLayerNormalizationLayer extends MLCompute.MLCLayer{
    /**
     * The beta tensor.
     */
    beta: MLCompute.MLCTensor
    /**
     * The gamma tensor.
     */
    gamma: MLCompute.MLCTensor
    /**
     * The beta tensor parameter you use for optimizer updates.
     */
    betaParameter: MLCompute.MLCTensorParameter
    /**
     * The gamma tensor parameter you use for optimizer updates.
     */
    gammaParameter: MLCompute.MLCTensorParameter
    /**
     * The variance epsilon you use for numerical stability.
     */
    varianceEpsilon: Swift.Float
    /**
     * The shape of the axes where normalization occurs.
     */
    normalizedShape: Swift.Int[]
    /**
     * Creates a normalization layer with a shape, optional beta and gamma tensors, and variance epsilon you specify.
     * @paramLabel normalizedShape
     * @paramLabel beta
     * @paramLabel gamma
     * @paramLabel varianceEpsilon
     */
    constructor(normalizedShape: Swift.Int[], beta: MLCompute.MLCTensor, gamma: MLCompute.MLCTensor, varianceEpsilon: Swift.Float);
    /**
     * Creates a normalization layer with a shape, optional beta and gamma tensors, and variance epsilon you specify.
     * @paramLabel normalizedShape
     * @paramLabel beta
     * @paramLabel gamma
     * @paramLabel varianceEpsilon
     */
    constructor(normalizedShape: Swift.Int[], beta: MLCompute.MLCTensor, gamma: MLCompute.MLCTensor, varianceEpsilon: Swift.Float);
}