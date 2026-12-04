import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';
import * as Foundation from 'Foundation';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * The base class for gradient arithmetic operators.
 */
export class MPSCNNArithmeticGradient extends MetalPerformanceShaders.MPSCNNGradientKernel{
    primaryScale: Swift.Float
    secondaryScale: Swift.Float
    bias: Swift.Float
    secondaryStrideInFeatureChannels: Swift.Int
    minimumValue: Swift.Float
    maximumValue: Swift.Float
    isSecondarySourceFilter: Swift.Bool
    /**
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}