import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MLCompute from 'MLCompute';

/**
 * A configuration object you use to create an activation layer.
 */
export class MLCActivationDescriptor extends ObjectiveC.NSObject{
    /**
     * The type of activation function.
     */
    activationType: MLCompute.MLCActivationType
    /**
     * The parameter a to the activation function.
     */
    a: Swift.Float
    /**
     * The parameter b to the activation function.
     */
    b: Swift.Float
    /**
     * The parameter c to the activation function.
     */
    c: Swift.Float
    /**
     * Creates an activation descriptor with the activation type and parameters a, b, and c that you specify.
     * @paramLabel type
     */
    constructor(type: MLCompute.MLCActivationType);
    /**
     * Creates an activation descriptor with the activation type and parameters a, b, and c that you specify.
     * @paramLabel type
     * @paramLabel a
     */
    constructor(type: MLCompute.MLCActivationType, a: Swift.Float);
    /**
     * Creates an activation descriptor with the activation type and parameters a, b, and c that you specify.
     * @paramLabel type
     * @paramLabel a
     * @paramLabel b
     */
    constructor(type: MLCompute.MLCActivationType, a: Swift.Float, b: Swift.Float);
    /**
     * Creates an activation descriptor with the activation type and parameters a, b, and c that you specify.
     * @paramLabel type
     * @paramLabel a
     * @paramLabel b
     * @paramLabel c
     */
    constructor(type: MLCompute.MLCActivationType, a: Swift.Float, b: Swift.Float, c: Swift.Float);
}