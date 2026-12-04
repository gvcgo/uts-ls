import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MLCompute from 'MLCompute';

/**
 * A configuration object you use to create a convolution or fully connected layer.
 */
export class MLCConvolutionDescriptor extends ObjectiveC.NSObject{
    /**
     * The type of convolution.
     */
    convolutionType: MLCompute.MLCConvolutionType
    /**
     * The number of feature channels in the input tensor.
     */
    inputFeatureChannelCount: Swift.Int
    /**
     * The number of feature channels in the output tensor.
     */
    outputFeatureChannelCount: Swift.Int
    /**
     * The number of groups.
     */
    groupCount: Swift.Int
    /**
     * A Boolean that indicates whether this is a convolution transpose.
     */
    isConvolutionTranspose: Swift.Bool
    /**
     * A Boolean that indicates whether you use depthwise convolution.
     */
    usesDepthwiseConvolution: Swift.Bool
    /**
     * Creates a descriptor for depthwise convolution with the kernel sizes, number of input feature channels, and channel multiplier you specify.
     * @paramLabel transposeWithKernelWidth
     * @paramLabel kernelHeight
     * @paramLabel inputFeatureChannelCount
     * @paramLabel outputFeatureChannelCount
     */
    constructor(transposeWithKernelWidth: Swift.Int, kernelHeight: Swift.Int, inputFeatureChannelCount: Swift.Int, outputFeatureChannelCount: Swift.Int);
    /**
     * Creates a descriptor for depthwise convolution with the kernel sizes, number of input feature channels, and channel multiplier you specify.
     * @paramLabel depthwiseWithKernelWidth
     * @paramLabel kernelHeight
     * @paramLabel inputFeatureChannelCount
     * @paramLabel channelMultiplier
     */
    constructor(depthwiseWithKernelWidth: Swift.Int, kernelHeight: Swift.Int, inputFeatureChannelCount: Swift.Int, channelMultiplier: Swift.Int);
    /**
     * Creates a descriptor for depthwise convolution with the kernel sizes, number of input feature channels, and channel multiplier you specify.
     */
    constructor();
    /**
     * A tuple that contains the kernel sizes for height and width.
     */
    kernelSizes: [Swift.Int, Swift.Int]
    /**
     * A tuple that contains the kernel strides for y and x.
     */
    strides: [Swift.Int, Swift.Int]
    /**
     * A tuple that contains the dilation rates for y and x.
     */
    dilationRates: [Swift.Int, Swift.Int]
    /**
     * The padding policy.
     */
    paddingPolicy: MLCompute.MLCPaddingPolicy
    /**
     * Creates a descriptor for depthwise convolution with the kernel sizes, number of input feature channels, and channel multiplier you specify.
     * @paramLabel type
     * @paramLabel kernelSizes
     * @paramLabel inputFeatureChannelCount
     * @paramLabel outputFeatureChannelCount
     * @paramLabel groupCount
     * @paramLabel strides
     * @paramLabel dilationRates
     * @paramLabel paddingPolicy
     */
    constructor(type: MLCompute.MLCConvolutionType, kernelSizes: [Swift.Int, Swift.Int], inputFeatureChannelCount: Swift.Int, outputFeatureChannelCount: Swift.Int, groupCount: Swift.Int, strides: [Swift.Int, Swift.Int], dilationRates: [Swift.Int, Swift.Int], paddingPolicy: MLCompute.MLCPaddingPolicy);
}