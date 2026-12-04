import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MLCompute from 'MLCompute';

/**
 * A configuration object you use to create a loss layer.
 */
export class MLCLossDescriptor extends ObjectiveC.NSObject{
    /**
     * The loss function type.
     */
    lossType: MLCompute.MLCLossType
    /**
     * The reduction operation performed by the loss function.
     */
    reductionType: MLCompute.MLCReductionType
    /**
     * The scale factor you apply to each element of a result.
     */
    weight: Swift.Float
    /**
     * The value for label smoothing.
     */
    labelSmoothing: Swift.Float
    /**
     * The number of classes.
     */
    classCount: Swift.Int
    /**
     * The epsilon value.
     */
    epsilon: Swift.Float
    /**
     * The delta value.
     */
    delta: Swift.Float
    /**
     * Creates a loss descriptor with the loss function, reduction type, weight, label smoothing, and number of classes, epsilon, and delta that you specify.
     * @paramLabel type
     * @paramLabel reductionType
     */
    constructor(type: MLCompute.MLCLossType, reductionType: MLCompute.MLCReductionType);
    /**
     * Creates a loss descriptor with the loss function, reduction type, weight, label smoothing, and number of classes, epsilon, and delta that you specify.
     * @paramLabel type
     * @paramLabel reductionType
     * @paramLabel weight
     */
    constructor(type: MLCompute.MLCLossType, reductionType: MLCompute.MLCReductionType, weight: Swift.Float);
    /**
     * Creates a loss descriptor with the loss function, reduction type, weight, label smoothing, and number of classes, epsilon, and delta that you specify.
     * @paramLabel type
     * @paramLabel reductionType
     * @paramLabel weight
     * @paramLabel labelSmoothing
     * @paramLabel classCount
     */
    constructor(type: MLCompute.MLCLossType, reductionType: MLCompute.MLCReductionType, weight: Swift.Float, labelSmoothing: Swift.Float, classCount: Swift.Int);
    /**
     * Creates a loss descriptor with the loss function, reduction type, weight, label smoothing, and number of classes, epsilon, and delta that you specify.
     * @paramLabel type
     * @paramLabel reductionType
     * @paramLabel weight
     * @paramLabel labelSmoothing
     * @paramLabel classCount
     * @paramLabel epsilon
     * @paramLabel delta
     */
    constructor(type: MLCompute.MLCLossType, reductionType: MLCompute.MLCReductionType, weight: Swift.Float, labelSmoothing: Swift.Float, classCount: Swift.Int, epsilon: Swift.Float, delta: Swift.Float);
}