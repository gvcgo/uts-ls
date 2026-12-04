import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MLCompute from 'MLCompute';

/**
 * A layer that estimates the inaccuracies of the model to reduce the loss on the next evaluation.
 */
export class MLCLossLayer extends MLCompute.MLCLayer{
    /**
     * The configuration object you use to create the loss layer.
     */
    descriptor: MLCompute.MLCLossDescriptor
    /**
     * The loss label weights tensor.
     */
    weights: MLCompute.MLCTensor
    /**
     * Creates a loss layer with the descriptor and weights you specify.
     * @paramLabel descriptor
     */
    constructor(descriptor: MLCompute.MLCLossDescriptor);
    /**
     * Creates a loss layer with the descriptor and weights you specify.
     * @paramLabel descriptor
     * @paramLabel weights
     */
    constructor(descriptor: MLCompute.MLCLossDescriptor, weights: MLCompute.MLCTensor);
    /**
     * Creates a softmax cross entropy loss layer with the reduction type, label smoothing, number of classes, and weights you specify.
     * @paramLabel reductionType
     * @paramLabel labelSmoothing
     * @paramLabel classCount
     * @paramLabel weight
     */
    static softmaxCrossEntropy(reductionType: MLCompute.MLCReductionType, labelSmoothing: Swift.Float, classCount: Swift.Int, weight: Swift.Float): MLCLossLayer;
    /**
     * Creates a softmax cross entropy loss layer with the reduction type, label smoothing, number of classes, and weights you specify.
     * @paramLabel reductionType
     * @paramLabel labelSmoothing
     * @paramLabel classCount
     * @paramLabel weights
     */
    static softmaxCrossEntropy(reductionType: MLCompute.MLCReductionType, labelSmoothing: Swift.Float, classCount: Swift.Int, weights: MLCompute.MLCTensor): MLCLossLayer;
    /**
     * Creates a categorical cross entropy loss layer with the reduction type, label smoothing, number of classes, and weights you specify.
     * @paramLabel reductionType
     * @paramLabel labelSmoothing
     * @paramLabel classCount
     * @paramLabel weight
     */
    static categoricalCrossEntropy(reductionType: MLCompute.MLCReductionType, labelSmoothing: Swift.Float, classCount: Swift.Int, weight: Swift.Float): MLCLossLayer;
    /**
     * Creates a categorical cross entropy loss layer with the reduction type, label smoothing, number of classes, and weights you specify.
     * @paramLabel reductionType
     * @paramLabel labelSmoothing
     * @paramLabel classCount
     * @paramLabel weights
     */
    static categoricalCrossEntropy(reductionType: MLCompute.MLCReductionType, labelSmoothing: Swift.Float, classCount: Swift.Int, weights: MLCompute.MLCTensor): MLCLossLayer;
    /**
     * Creates a sigmoid cross entropy loss layer with the reduction type, label smoothing, and weights you specify.
     * @paramLabel reductionType
     * @paramLabel labelSmoothing
     * @paramLabel weight
     */
    static sigmoidCrossEntropy(reductionType: MLCompute.MLCReductionType, labelSmoothing: Swift.Float, weight: Swift.Float): MLCLossLayer;
    /**
     * Creates a sigmoid cross entropy loss layer with the reduction type, label smoothing, and weights you specify.
     * @paramLabel reductionType
     * @paramLabel labelSmoothing
     * @paramLabel weights
     */
    static sigmoidCrossEntropy(reductionType: MLCompute.MLCReductionType, labelSmoothing: Swift.Float, weights: MLCompute.MLCTensor): MLCLossLayer;
    /**
     * Creates a log loss layer with the reduction type, epsilon, and weights you specify.
     * @paramLabel reductionType
     * @paramLabel epsilon
     * @paramLabel weight
     */
    static log(reductionType: MLCompute.MLCReductionType, epsilon: Swift.Float, weight: Swift.Float): MLCLossLayer;
    /**
     * Creates a log loss layer with the reduction type, epsilon, and weights you specify.
     * @paramLabel reductionType
     * @paramLabel epsilon
     * @paramLabel weights
     */
    static log(reductionType: MLCompute.MLCReductionType, epsilon: Swift.Float, weights: MLCompute.MLCTensor): MLCLossLayer;
    /**
     * Creates a huber loss layer with the reduction type, delta, and weights you specify.
     * @paramLabel reductionType
     * @paramLabel delta
     * @paramLabel weight
     */
    static huberLoss(reductionType: MLCompute.MLCReductionType, delta: Swift.Float, weight: Swift.Float): MLCLossLayer;
    /**
     * Creates a huber loss layer with the reduction type, delta, and weights you specify.
     * @paramLabel reductionType
     * @paramLabel delta
     * @paramLabel weights
     */
    static huberLoss(reductionType: MLCompute.MLCReductionType, delta: Swift.Float, weights: MLCompute.MLCTensor): MLCLossLayer;
    /**
     * Creates a mean absolute loss layer with the reduction type and weights you specify.
     * @paramLabel reductionType
     * @paramLabel weight
     */
    static meanAbsoluteError(reductionType: MLCompute.MLCReductionType, weight: Swift.Float): MLCLossLayer;
    /**
     * Creates a mean absolute loss layer with the reduction type and weights you specify.
     * @paramLabel reductionType
     * @paramLabel weights
     */
    static meanAbsoluteError(reductionType: MLCompute.MLCReductionType, weights: MLCompute.MLCTensor): MLCLossLayer;
    /**
     * Creates a mean squared loss layer with the reduction type and weights you specify.
     * @paramLabel reductionType
     * @paramLabel weight
     */
    static meanSquaredError(reductionType: MLCompute.MLCReductionType, weight: Swift.Float): MLCLossLayer;
    /**
     * Creates a mean squared loss layer with the reduction type and weights you specify.
     * @paramLabel reductionType
     * @paramLabel weights
     */
    static meanSquaredError(reductionType: MLCompute.MLCReductionType, weights: MLCompute.MLCTensor): MLCLossLayer;
    /**
     * Creates a hinge loss layer with the reduction type and weights you specify.
     * @paramLabel reductionType
     * @paramLabel weight
     */
    static hingeLoss(reductionType: MLCompute.MLCReductionType, weight: Swift.Float): MLCLossLayer;
    /**
     * Creates a hinge loss layer with the reduction type and weights you specify.
     * @paramLabel reductionType
     * @paramLabel weights
     */
    static hingeLoss(reductionType: MLCompute.MLCReductionType, weights: MLCompute.MLCTensor): MLCLossLayer;
    /**
     * Creates a cosine distance loss layer with the reduction type and weights you specify.
     * @paramLabel reductionType
     * @paramLabel weight
     */
    static cosineDistance(reductionType: MLCompute.MLCReductionType, weight: Swift.Float): MLCLossLayer;
    /**
     * Creates a cosine distance loss layer with the reduction type and weights you specify.
     * @paramLabel reductionType
     * @paramLabel weights
     */
    static cosineDistance(reductionType: MLCompute.MLCReductionType, weights: MLCompute.MLCTensor): MLCLossLayer;
}