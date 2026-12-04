import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * The base class for reshape operations.
 */
export class MPSNNReshape extends MetalPerformanceShaders.MPSCNNKernel{
    /**
     * @paramLabel device
     */
    constructor(device: Metal.MTLDevice);
    /**
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * @paramLabel commandBuffer
     * @paramLabel sourceImage
     * @paramLabel reshapedWidth
     * @paramLabel reshapedHeight
     * @paramLabel reshapedFeatureChannels
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, sourceImage: MetalPerformanceShaders.MPSImage, reshapedWidth: Swift.Int, reshapedHeight: Swift.Int, reshapedFeatureChannels: Swift.Int): MetalPerformanceShaders.MPSImage;
    /**
     * @paramLabel commandBuffer
     * @paramLabel sourceImage
     * @paramLabel destinationState
     * @paramLabel destinationStateIsTemporary
     * @paramLabel reshapedWidth
     * @paramLabel reshapedHeight
     * @paramLabel reshapedFeatureChannels
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, sourceImage: MetalPerformanceShaders.MPSImage, destinationState: Swift.AutoreleasingUnsafeMutablePointer, destinationStateIsTemporary: Swift.Bool, reshapedWidth: Swift.Int, reshapedHeight: Swift.Int, reshapedFeatureChannels: Swift.Int): MetalPerformanceShaders.MPSImage;
    /**
     * @paramLabel commandBuffer
     * @paramLabel sourceImages
     * @paramLabel reshapedWidth
     * @paramLabel reshapedHeight
     * @paramLabel reshapedFeatureChannels
     */
    encodeBatch(commandBuffer: Metal.MTLCommandBuffer, sourceImages: MetalPerformanceShaders.MPSImage[], reshapedWidth: Swift.Int, reshapedHeight: Swift.Int, reshapedFeatureChannels: Swift.Int): MetalPerformanceShaders.MPSImage[];
    /**
     * @paramLabel commandBuffer
     * @paramLabel sourceImages
     * @paramLabel destinationStates
     * @paramLabel destinationStateIsTemporary
     * @paramLabel reshapedWidth
     * @paramLabel reshapedHeight
     * @paramLabel reshapedFeatureChannels
     */
    encodeBatch(commandBuffer: Metal.MTLCommandBuffer, sourceImages: MetalPerformanceShaders.MPSImage[], destinationStates: Swift.AutoreleasingUnsafeMutablePointer, destinationStateIsTemporary: Swift.Bool, reshapedWidth: Swift.Int, reshapedHeight: Swift.Int, reshapedFeatureChannels: Swift.Int): MetalPerformanceShaders.MPSImage[];
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}