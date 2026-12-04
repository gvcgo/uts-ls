import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MLCompute from 'MLCompute';

/**
 * A configuration object you use to create a pooling layer.
 */
export class MLCPoolingDescriptor extends ObjectiveC.NSObject{
    /**
     * The pooling operation type.
     */
    poolingType: MLCompute.MLCPoolingType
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
     * Creates a pooling descriptor with the pooling function type, kernel sizes, strides, dilation rates, and padding policy that you specify.
     * @paramLabel type
     * @paramLabel kernelSizes
     * @paramLabel strides
     * @paramLabel dilationRates
     * @paramLabel paddingPolicy
     */
    constructor(type: MLCompute.MLCPoolingType, kernelSizes: [Swift.Int, Swift.Int], strides: [Swift.Int, Swift.Int], dilationRates: [Swift.Int, Swift.Int], paddingPolicy: MLCompute.MLCPaddingPolicy);
}