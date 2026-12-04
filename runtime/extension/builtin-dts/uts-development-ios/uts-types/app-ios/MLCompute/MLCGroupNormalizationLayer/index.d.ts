import * as ObjectiveC from 'ObjectiveC';
import * as MLCompute from 'MLCompute';
import * as Swift from 'Swift';

/**
 * A layer that divides the channels into groups for normalization.
 */
export class MLCGroupNormalizationLayer extends MLCompute.MLCLayer{
    /**
     * The number of feature channels.
     */
    featureChannelCount: Swift.Int
    /**
     * The number of groups into which you separate the channels.
     */
    groupCount: Swift.Int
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
     * Creates a group normalization layer with the number of feature channels and groups, beta and gamma tensors, and variance epsilon you specify.
     * @paramLabel featureChannelCount
     * @paramLabel groupCount
     * @paramLabel beta
     * @paramLabel gamma
     * @paramLabel varianceEpsilon
     */
    constructor(featureChannelCount: Swift.Int, groupCount: Swift.Int, beta: MLCompute.MLCTensor, gamma: MLCompute.MLCTensor, varianceEpsilon: Swift.Float);
}