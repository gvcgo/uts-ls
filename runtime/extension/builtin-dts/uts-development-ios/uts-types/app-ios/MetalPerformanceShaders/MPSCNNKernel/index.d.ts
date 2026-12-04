import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * Base class for neural network layers.
 */
export class MPSCNNKernel extends MetalPerformanceShaders.MPSKernel{
    /**
     * @paramLabel device
     */
    constructor(device: Metal.MTLDevice);
    /**
     * The position of the destination image's clip rectangle origin, relative to the source image.
     */
    offset: MetalPerformanceShaders.MPSOffset
    /**
     * An optional clip rectangle to use when writing data. Only the pixels in the clip rectangle will be overwritten.
     */
    clipRect: Metal.MTLRegion
    /**
     * The number of channels in the destination image to skip before writing output data.
     */
    destinationFeatureChannelOffset: Swift.Int
    sourceFeatureChannelOffset: Swift.Int
    sourceFeatureChannelMaxCount: Swift.Int
    /**
     * The edge mode to use when texture reads stray off the edge of an image.
     */
    edgeMode: MetalPerformanceShaders.MPSImageEdgeMode
    kernelWidth: Swift.Int
    kernelHeight: Swift.Int
    strideInPixelsX: Swift.Int
    strideInPixelsY: Swift.Int
    dilationRateX: Swift.Int
    dilationRateY: Swift.Int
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
     * Encodes a kernel into a command buffer.  The ensuing operation proceeds out-of-place.
     * @paramLabel commandBuffer
     * @paramLabel sourceImage
     * @paramLabel destinationImage
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, sourceImage: MetalPerformanceShaders.MPSImage, destinationImage: MetalPerformanceShaders.MPSImage): void;
    /**
     * Encodes a kernel into a command buffer.  The ensuing operation proceeds out-of-place.
     * @paramLabel commandBuffer
     * @paramLabel sourceImage
     * @paramLabel destinationState
     * @paramLabel destinationImage
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, sourceImage: MetalPerformanceShaders.MPSImage, destinationState: MetalPerformanceShaders.MPSState, destinationImage: MetalPerformanceShaders.MPSImage): void;
    /**
     * @paramLabel commandBuffer
     * @paramLabel sourceImages
     * @paramLabel destinationImages
     */
    encodeBatch(commandBuffer: Metal.MTLCommandBuffer, sourceImages: MetalPerformanceShaders.MPSImage[], destinationImages: MetalPerformanceShaders.MPSImage[]): void;
    /**
     * @paramLabel commandBuffer
     * @paramLabel sourceImages
     * @paramLabel destinationStates
     * @paramLabel destinationImages
     */
    encodeBatch(commandBuffer: Metal.MTLCommandBuffer, sourceImages: MetalPerformanceShaders.MPSImage[], destinationStates: MetalPerformanceShaders.MPSState[], destinationImages: MetalPerformanceShaders.MPSImage[]): void;
    /**
     * Encodes a kernel into a command buffer.  The ensuing operation proceeds out-of-place.
     * @paramLabel commandBuffer
     * @paramLabel sourceImage
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, sourceImage: MetalPerformanceShaders.MPSImage): MetalPerformanceShaders.MPSImage;
    /**
     * Encodes a kernel into a command buffer.  The ensuing operation proceeds out-of-place.
     * @paramLabel commandBuffer
     * @paramLabel sourceImage
     * @paramLabel destinationState
     * @paramLabel destinationStateIsTemporary
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, sourceImage: MetalPerformanceShaders.MPSImage, destinationState: Swift.AutoreleasingUnsafeMutablePointer, destinationStateIsTemporary: Swift.Bool): MetalPerformanceShaders.MPSImage;
    /**
     * @paramLabel commandBuffer
     * @paramLabel sourceImages
     */
    encodeBatch(commandBuffer: Metal.MTLCommandBuffer, sourceImages: MetalPerformanceShaders.MPSImage[]): MetalPerformanceShaders.MPSImage[];
    /**
     * @paramLabel commandBuffer
     * @paramLabel sourceImages
     * @paramLabel destinationStates
     * @paramLabel destinationStateIsTemporary
     */
    encodeBatch(commandBuffer: Metal.MTLCommandBuffer, sourceImages: MetalPerformanceShaders.MPSImage[], destinationStates: Swift.AutoreleasingUnsafeMutablePointer, destinationStateIsTemporary: Swift.Bool): MetalPerformanceShaders.MPSImage[];
    /**
     * @paramLabel sourceImage
     * @paramLabel sourceStates
     * @paramLabel destinationImage
     */
    resultState(sourceImage: MetalPerformanceShaders.MPSImage, sourceStates: MetalPerformanceShaders.MPSState[], destinationImage: MetalPerformanceShaders.MPSImage): MetalPerformanceShaders.MPSState;
    /**
     * @paramLabel sourceImage
     * @paramLabel sourceStates
     * @paramLabel destinationImage
     */
    resultStateBatch(sourceImage: MetalPerformanceShaders.MPSImage[], sourceStates: MetalPerformanceShaders.MPSState[][], destinationImage: MetalPerformanceShaders.MPSImage[]): MetalPerformanceShaders.MPSState[];
    /**
     * @paramLabel commandBuffer
     * @paramLabel sourceImage
     * @paramLabel sourceStates
     * @paramLabel destinationImage
     */
    temporaryResultState(commandBuffer: Metal.MTLCommandBuffer, sourceImage: MetalPerformanceShaders.MPSImage, sourceStates: MetalPerformanceShaders.MPSState[], destinationImage: MetalPerformanceShaders.MPSImage): MetalPerformanceShaders.MPSState;
    /**
     * @paramLabel commandBuffer
     * @paramLabel sourceImage
     * @paramLabel sourceStates
     * @paramLabel destinationImage
     */
    temporaryResultStateBatch(commandBuffer: Metal.MTLCommandBuffer, sourceImage: MetalPerformanceShaders.MPSImage[], sourceStates: MetalPerformanceShaders.MPSState[][], destinationImage: MetalPerformanceShaders.MPSImage[]): MetalPerformanceShaders.MPSState[];
    isResultStateReusedAcrossBatch(): Swift.Bool;
    appendBatchBarrier(): Swift.Bool;
    /**
     * @paramLabel sourceImages
     * @paramLabel sourceStates
     */
    destinationImageDescriptor(sourceImages: MetalPerformanceShaders.MPSImage[], sourceStates: MetalPerformanceShaders.MPSState[]): MetalPerformanceShaders.MPSImageDescriptor;
    /**
     * @paramLabel sourceImage
     * @paramLabel sourceStates
     * @paramLabel destinationImage
     */
    encodingStorageSize(sourceImage: MetalPerformanceShaders.MPSImage, sourceStates: MetalPerformanceShaders.MPSState[], destinationImage: MetalPerformanceShaders.MPSImage): Swift.Int;
    /**
     * @paramLabel sourceImage
     * @paramLabel sourceStates
     * @paramLabel destinationImage
     */
    batchEncodingStorageSize(sourceImage: MetalPerformanceShaders.MPSImage[], sourceStates: MetalPerformanceShaders.MPSState[][], destinationImage: MetalPerformanceShaders.MPSImage[]): Swift.Int;
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}