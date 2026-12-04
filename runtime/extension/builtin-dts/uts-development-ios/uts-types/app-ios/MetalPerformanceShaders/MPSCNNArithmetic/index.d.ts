import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Metal from 'Metal';
import * as Swift from 'Swift';

/**
 * The base class for arithmetic operators.
 */
export class MPSCNNArithmetic extends MetalPerformanceShaders.MPSCNNBinaryKernel{
    primaryScale: Swift.Float
    secondaryScale: Swift.Float
    bias: Swift.Float
    primaryStrideInFeatureChannels: Swift.Int
    secondaryStrideInFeatureChannels: Swift.Int
    minimumValue: Swift.Float
    maximumValue: Swift.Float
    /**
     * @paramLabel commandBuffer
     * @paramLabel primaryImage
     * @paramLabel secondaryImage
     * @paramLabel destinationState
     * @paramLabel destinationImage
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, primaryImage: MetalPerformanceShaders.MPSImage, secondaryImage: MetalPerformanceShaders.MPSImage, destinationState: MetalPerformanceShaders.MPSCNNArithmeticGradientState, destinationImage: MetalPerformanceShaders.MPSImage): void;
    /**
     * @paramLabel commandBuffer
     * @paramLabel primaryImages
     * @paramLabel secondaryImages
     * @paramLabel destinationStates
     * @paramLabel destinationImages
     */
    encodeBatch(commandBuffer: Metal.MTLCommandBuffer, primaryImages: MetalPerformanceShaders.MPSImage[], secondaryImages: MetalPerformanceShaders.MPSImage[], destinationStates: MetalPerformanceShaders.MPSCNNArithmeticGradientState[], destinationImages: MetalPerformanceShaders.MPSImage[]): void;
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