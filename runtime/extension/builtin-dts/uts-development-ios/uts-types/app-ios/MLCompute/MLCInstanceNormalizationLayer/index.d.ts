import * as ObjectiveC from 'ObjectiveC';
import * as MLCompute from 'MLCompute';
import * as Swift from 'Swift';

/**
 * A layer that normalizes all features of one channel.
 */
export class MLCInstanceNormalizationLayer extends MLCompute.MLCLayer{
    /**
     * The number of feature channels.
     */
    featureChannelCount: Swift.Int
    /**
     * The running mean tensor.
     */
    mean: MLCompute.MLCTensor
    /**
     * The running variance tensor.
     */
    variance: MLCompute.MLCTensor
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
     * The momentum value for the running mean and variance computation.
     */
    momentum: Swift.Float
    /**
     * Creates an instance normalization layer with the number of feature channels, mean, variance, beta and gamma tensors, variance epsilon, and momentum you specify.
     * @paramLabel featureChannelCount
     * @paramLabel beta
     * @paramLabel gamma
     * @paramLabel varianceEpsilon
     */
    constructor(featureChannelCount: Swift.Int, beta: MLCompute.MLCTensor, gamma: MLCompute.MLCTensor, varianceEpsilon: Swift.Float);
    /**
     * Creates an instance normalization layer with the number of feature channels, mean, variance, beta and gamma tensors, variance epsilon, and momentum you specify.
     * @paramLabel featureChannelCount
     * @paramLabel beta
     * @paramLabel gamma
     * @paramLabel varianceEpsilon
     * @paramLabel momentum
     */
    constructor(featureChannelCount: Swift.Int, beta: MLCompute.MLCTensor, gamma: MLCompute.MLCTensor, varianceEpsilon: Swift.Float, momentum: Swift.Float);
    /**
     * Creates an instance normalization layer with the number of feature channels, mean, variance, beta and gamma tensors, variance epsilon, and momentum you specify.
     * @paramLabel featureChannelCount
     * @paramLabel mean
     * @paramLabel variance
     * @paramLabel beta
     * @paramLabel gamma
     * @paramLabel varianceEpsilon
     * @paramLabel momentum
     */
    constructor(featureChannelCount: Swift.Int, mean: MLCompute.MLCTensor, variance: MLCompute.MLCTensor, beta: MLCompute.MLCTensor, gamma: MLCompute.MLCTensor, varianceEpsilon: Swift.Float, momentum: Swift.Float);
}