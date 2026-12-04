import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * A description of the attributes of a convolution kernel.
 */
export class MPSCNNConvolutionDescriptor extends ObjectiveC.NSObject{
    /**
     * The width of the kernel window.
     */
    kernelWidth: Swift.Int
    /**
     * The height of the kernel window.
     */
    kernelHeight: Swift.Int
    /**
     * The number of feature channels per pixel in the input image.
     */
    inputFeatureChannels: Swift.Int
    /**
     * The number of feature channels per pixel in the output image.
     */
    outputFeatureChannels: Swift.Int
    /**
     * The output stride (downsampling factor) in the x dimension.
     */
    strideInPixelsX: Swift.Int
    /**
     * The output stride (downsampling factor) in the y dimension.
     */
    strideInPixelsY: Swift.Int
    /**
     * The number of groups that the input and output channels are divided into.
     */
    groups: Swift.Int
    dilationRateX: Swift.Int
    dilationRateY: Swift.Int
    fusedNeuronDescriptor: MetalPerformanceShaders.MPSNNNeuronDescriptor
    /**
     * The neuron filter to be applied as part of the convolution operation.
     */
    neuron: MetalPerformanceShaders.MPSCNNNeuron
    static supportsSecureCoding: Swift.Bool
    /**
     * @paramLabel with
     */
    encode(_with: Foundation.NSCoder): void;
    /**
     * Creates a convolution descriptor with an optional neuron filter.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Creates a convolution descriptor with an optional neuron filter.
     * @paramLabel kernelWidth
     * @paramLabel kernelHeight
     * @paramLabel inputFeatureChannels
     * @paramLabel outputFeatureChannels
     * @paramLabel neuronFilter
     */
    constructor(kernelWidth: Swift.Int, kernelHeight: Swift.Int, inputFeatureChannels: Swift.Int, outputFeatureChannels: Swift.Int, neuronFilter: MetalPerformanceShaders.MPSCNNNeuron);
    /**
     * Creates a convolution descriptor with an optional neuron filter.
     * @paramLabel kernelWidth
     * @paramLabel kernelHeight
     * @paramLabel inputFeatureChannels
     * @paramLabel outputFeatureChannels
     */
    constructor(kernelWidth: Swift.Int, kernelHeight: Swift.Int, inputFeatureChannels: Swift.Int, outputFeatureChannels: Swift.Int);
    /**
     * @paramLabel _
     * @paramLabel variance
     * @paramLabel gamma
     * @paramLabel beta
     * @paramLabel epsilon
     */
    setBatchNormalizationParametersForInferenceWithMean(param1: Swift.UnsafePointer<Swift.Float>, variance: Swift.UnsafePointer<Swift.Float>, gamma: Swift.UnsafePointer<Swift.Float>, beta: Swift.UnsafePointer<Swift.Float>, epsilon: Swift.Float): void;
    /**
     * @paramLabel _
     * @paramLabel parameterA
     * @paramLabel parameterB
     */
    setNeuronType(param1: MetalPerformanceShaders.MPSCNNNeuronType, parameterA: Swift.Float, parameterB: Swift.Float): void;
    neuronType(): MetalPerformanceShaders.MPSCNNNeuronType;
    neuronParameterA(): Swift.Float;
    neuronParameterB(): Swift.Float;
    /**
     * @paramLabel _
     */
    setNeuronToPReLUWithParametersA(param1: Foundation.Data): void;
    /**
     * Creates a convolution descriptor with an optional neuron filter.
     */
    constructor();
}