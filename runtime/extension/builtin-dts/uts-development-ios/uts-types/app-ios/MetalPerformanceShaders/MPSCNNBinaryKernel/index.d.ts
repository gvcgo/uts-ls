import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A convolution neural network kernel.
 */
export class MPSCNNBinaryKernel extends MetalPerformanceShaders.MPSKernel{
    /**
     * @paramLabel device
     */
    constructor(device: Metal.MTLDevice);
    primaryOffset: MetalPerformanceShaders.MPSOffset
    secondaryOffset: MetalPerformanceShaders.MPSOffset
    clipRect: Metal.MTLRegion
    destinationFeatureChannelOffset: Swift.Int
    primarySourceFeatureChannelOffset: Swift.Int
    secondarySourceFeatureChannelOffset: Swift.Int
    primarySourceFeatureChannelMaxCount: Swift.Int
    secondarySourceFeatureChannelMaxCount: Swift.Int
    primaryEdgeMode: MetalPerformanceShaders.MPSImageEdgeMode
    secondaryEdgeMode: MetalPerformanceShaders.MPSImageEdgeMode
    primaryKernelWidth: Swift.Int
    primaryKernelHeight: Swift.Int
    secondaryKernelWidth: Swift.Int
    secondaryKernelHeight: Swift.Int
    primaryStrideInPixelsX: Swift.Int
    primaryStrideInPixelsY: Swift.Int
    secondaryStrideInPixelsX: Swift.Int
    secondaryStrideInPixelsY: Swift.Int
    primaryDilationRateX: Swift.Int
    primaryDilationRateY: Swift.Int
    secondaryDilationRateX: Swift.Int
    secondaryDilationRateY: Swift.Int
    isBackwards: Swift.Bool
    isStateModified: Swift.Bool
    padding: MetalPerformanceShaders.MPSNNPadding
    destinationImageAllocator: MetalPerformanceShaders.MPSImageAllocator
    /**
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * @paramLabel commandBuffer
     * @paramLabel primaryImage
     * @paramLabel secondaryImage
     * @paramLabel destinationImage
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, primaryImage: MetalPerformanceShaders.MPSImage, secondaryImage: MetalPerformanceShaders.MPSImage, destinationImage: MetalPerformanceShaders.MPSImage): void;
    /**
     * @paramLabel commandBuffer
     * @paramLabel primaryImages
     * @paramLabel secondaryImages
     * @paramLabel destinationImages
     */
    encodeBatch(commandBuffer: Metal.MTLCommandBuffer, primaryImages: MetalPerformanceShaders.MPSImage[], secondaryImages: MetalPerformanceShaders.MPSImage[], destinationImages: MetalPerformanceShaders.MPSImage[]): void;
    /**
     * @paramLabel commandBuffer
     * @paramLabel primaryImage
     * @paramLabel secondaryImage
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, primaryImage: MetalPerformanceShaders.MPSImage, secondaryImage: MetalPerformanceShaders.MPSImage): MetalPerformanceShaders.MPSImage;
    /**
     * @paramLabel commandBuffer
     * @paramLabel primaryImages
     * @paramLabel secondaryImages
     */
    encodeBatch(commandBuffer: Metal.MTLCommandBuffer, primaryImages: MetalPerformanceShaders.MPSImage[], secondaryImages: MetalPerformanceShaders.MPSImage[]): MetalPerformanceShaders.MPSImage[];
    /**
     * @paramLabel commandBuffer
     * @paramLabel primaryImage
     * @paramLabel secondaryImage
     * @paramLabel destinationState
     * @paramLabel destinationStateIsTemporary
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, primaryImage: MetalPerformanceShaders.MPSImage, secondaryImage: MetalPerformanceShaders.MPSImage, destinationState: Swift.AutoreleasingUnsafeMutablePointer, destinationStateIsTemporary: Swift.Bool): MetalPerformanceShaders.MPSImage;
    /**
     * @paramLabel commandBuffer
     * @paramLabel primaryImages
     * @paramLabel secondaryImages
     * @paramLabel destinationStates
     * @paramLabel destinationStateIsTemporary
     */
    encodeBatch(commandBuffer: Metal.MTLCommandBuffer, primaryImages: MetalPerformanceShaders.MPSImage[], secondaryImages: MetalPerformanceShaders.MPSImage[], destinationStates: Swift.AutoreleasingUnsafeMutablePointer, destinationStateIsTemporary: Swift.Bool): MetalPerformanceShaders.MPSImage[];
    /**
     * @paramLabel primaryImage
     * @paramLabel secondaryImage
     * @paramLabel sourceStates
     * @paramLabel destinationImage
     */
    resultState(primaryImage: MetalPerformanceShaders.MPSImage, secondaryImage: MetalPerformanceShaders.MPSImage, sourceStates: MetalPerformanceShaders.MPSState[], destinationImage: MetalPerformanceShaders.MPSImage): MetalPerformanceShaders.MPSState;
    /**
     * @paramLabel primaryImage
     * @paramLabel secondaryImage
     * @paramLabel sourceStates
     * @paramLabel destinationImage
     */
    resultStateBatch(primaryImage: MetalPerformanceShaders.MPSImage[], secondaryImage: MetalPerformanceShaders.MPSImage[], sourceStates: MetalPerformanceShaders.MPSState[][], destinationImage: MetalPerformanceShaders.MPSImage[]): MetalPerformanceShaders.MPSState[];
    /**
     * @paramLabel commandBuffer
     * @paramLabel primaryImage
     * @paramLabel secondaryImage
     * @paramLabel sourceStates
     * @paramLabel destinationImage
     */
    temporaryResultState(commandBuffer: Metal.MTLCommandBuffer, primaryImage: MetalPerformanceShaders.MPSImage, secondaryImage: MetalPerformanceShaders.MPSImage, sourceStates: MetalPerformanceShaders.MPSState[], destinationImage: MetalPerformanceShaders.MPSImage): MetalPerformanceShaders.MPSState;
    /**
     * @paramLabel commandBuffer
     * @paramLabel primaryImage
     * @paramLabel secondaryImage
     * @paramLabel sourceStates
     * @paramLabel destinationImage
     */
    temporaryResultStateBatch(commandBuffer: Metal.MTLCommandBuffer, primaryImage: MetalPerformanceShaders.MPSImage[], secondaryImage: MetalPerformanceShaders.MPSImage[], sourceStates: MetalPerformanceShaders.MPSState[][], destinationImage: MetalPerformanceShaders.MPSImage[]): MetalPerformanceShaders.MPSState[];
    isResultStateReusedAcrossBatch(): Swift.Bool;
    appendBatchBarrier(): Swift.Bool;
    /**
     * @paramLabel forSourceImages
     * @paramLabel sourceStates
     */
    destinationImageDescriptor(forSourceImages: MetalPerformanceShaders.MPSImage[], sourceStates: MetalPerformanceShaders.MPSState[]): MetalPerformanceShaders.MPSImageDescriptor;
    /**
     * @paramLabel primaryImage
     * @paramLabel secondaryImage
     * @paramLabel sourceStates
     * @paramLabel destinationImage
     */
    encodingStorageSize(primaryImage: MetalPerformanceShaders.MPSImage, secondaryImage: MetalPerformanceShaders.MPSImage, sourceStates: MetalPerformanceShaders.MPSState[], destinationImage: MetalPerformanceShaders.MPSImage): Swift.Int;
    /**
     * @paramLabel primaryImage
     * @paramLabel secondaryImage
     * @paramLabel sourceStates
     * @paramLabel destinationImage
     */
    batchEncodingStorageSize(primaryImage: MetalPerformanceShaders.MPSImage[], secondaryImage: MetalPerformanceShaders.MPSImage[], sourceStates: MetalPerformanceShaders.MPSState[][], destinationImage: MetalPerformanceShaders.MPSImage[]): Swift.Int;
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}