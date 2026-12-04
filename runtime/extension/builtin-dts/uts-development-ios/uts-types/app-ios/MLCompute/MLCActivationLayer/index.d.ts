import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MLCompute from 'MLCompute';

/**
 * A layer that applies an activation function to the source tensor and produces an output.
 */
export class MLCActivationLayer extends MLCompute.MLCLayer{
    /**
     * The configuration object you use to create an activation layer.
     */
    descriptor: MLCompute.MLCActivationDescriptor
    /**
     * Creates an activation layer with the descriptor you specify.
     * @paramLabel descriptor
     */
    constructor(descriptor: MLCompute.MLCActivationDescriptor);
    /**
     * Creates an instance of a ReLU activation layer.
     */
    static relu: MLCompute.MLCActivationLayer
    /**
     * Creates an instance of a ReLU6 activation layer.
     */
    static relu6: MLCompute.MLCActivationLayer
    /**
     * Creates an instance of a leaky ReLU activation layer.
     */
    static leakyReLU: MLCompute.MLCActivationLayer
    /**
     * Creates an instance of a leaky ReLU activation layer using the angle of the negative slope you specify.
     * @paramLabel negativeSlope
     */
    static leakyReLU(negativeSlope: Swift.Float): MLCActivationLayer;
    /**
     * Creates an instance of a linear activation layer using the scale factor and bias value you specify.
     * @paramLabel scale
     * @paramLabel bias
     */
    static linear(scale: Swift.Float, bias: Swift.Float): MLCActivationLayer;
    /**
     * Creates an instance of a sigmoid activation layer.
     */
    static sigmoid: MLCompute.MLCActivationLayer
    /**
     * Creates an instance of a hard sigmoid activation layer.
     */
    static hardSigmoid: MLCompute.MLCActivationLayer
    /**
     * Creates an instance of a hyperbolic tangent activation layer.
     */
    static tanh: MLCompute.MLCActivationLayer
    /**
     * Creates an instance of an absolute activation layer.
     */
    static absolute: MLCompute.MLCActivationLayer
    /**
     * Creates an instance of a parametric soft plus activation layer.
     */
    static softPlus: MLCompute.MLCActivationLayer
    /**
     * Creates an instance of a soft plus activation layer using the beta value you specify for the soft plus formation.
     * @paramLabel beta
     */
    static softPlus(beta: Swift.Float): MLCActivationLayer;
    /**
     * Creates an instance of a parametric soft sign activation layer.
     */
    static softSign: MLCompute.MLCActivationLayer
    /**
     * Creates an instance of a parametric ELU activation layer.
     */
    static elu: MLCompute.MLCActivationLayer
    /**
     * Creates an instance of an ELU activation layer using the alpha value you specify for the ELU formation.
     * @paramLabel a
     */
    static elu(a: Swift.Float): MLCActivationLayer;
    /**
     * Creates an instance of a ReLUN activation layer using the alpha and beta values you specify.
     * @paramLabel a
     * @paramLabel b
     */
    static relun(a: Swift.Float, b: Swift.Float): MLCActivationLayer;
    /**
     * Creates an instance of a log sigmoid activation layer.
     */
    static logSigmoid: MLCompute.MLCActivationLayer
    /**
     * Creates an instance of a SELU activation layer.
     */
    static selu: MLCompute.MLCActivationLayer
    /**
     * Creates an instance of a CELU activation layer.
     */
    static celu: MLCompute.MLCActivationLayer
    /**
     * Creates an instance of a CELU activation layer using the alpha value you specify for the CELU formation.
     * @paramLabel a
     */
    static celu(a: Swift.Float): MLCActivationLayer;
    /**
     * Creates an instance of a hard shrink activation layer.
     */
    static hardShrink: MLCompute.MLCActivationLayer
    /**
     * Creates an instance of a hard shrink activation layer using the lambda value you specify for the hard shrink formation.
     * @paramLabel a
     */
    static hardShrink(a: Swift.Float): MLCActivationLayer;
    /**
     * Creates an instance of a soft shrink activation layer.
     */
    static softShrink: MLCompute.MLCActivationLayer
    /**
     * Creates an instance of a soft shrink activation layer using the lambda value you specify for the soft shrink formation.
     * @paramLabel a
     */
    static softShrink(a: Swift.Float): MLCActivationLayer;
    /**
     * Creates an instance of a tanh shrink activation layer.
     */
    static tanhShrink: MLCompute.MLCActivationLayer
    /**
     * Creates an instance of a threshold activation layer using the threshold and replacement values you specify.
     * @paramLabel _
     * @paramLabel replacement
     */
    static threshold(param1: Swift.Float, replacement: Swift.Float): MLCActivationLayer;
    /**
     * Creates an instance of a GELU activation layer.
     */
    static gelu: MLCompute.MLCActivationLayer
    /**
     * Creates an instance of a hard swish activation layer.
     */
    static hardSwish: MLCompute.MLCActivationLayer
    /**
     * Creates an instance of a clamp activation layer using the minimum and maximum values you specify for the clamp formation.
     * @paramLabel min
     * @paramLabel max
     */
    static clamp(min: Swift.Float, max: Swift.Float): MLCActivationLayer;
}