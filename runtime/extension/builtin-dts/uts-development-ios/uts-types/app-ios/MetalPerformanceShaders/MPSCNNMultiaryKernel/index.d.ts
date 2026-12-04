import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

export class MPSCNNMultiaryKernel extends MetalPerformanceShaders.MPSKernel{
    /**
     * @paramLabel device
     * @paramLabel sourceCount
     */
    constructor(device: Metal.MTLDevice, sourceCount: Swift.Int);
    sourceCount: Swift.Int
    clipRect: Metal.MTLRegion
    destinationFeatureChannelOffset: Swift.Int
    isBackwards: Swift.Bool
    isStateModified: Swift.Bool
    padding: MetalPerformanceShaders.MPSNNPadding
    destinationImageAllocator: MetalPerformanceShaders.MPSImageAllocator
    /**
     * @paramLabel at
     */
    offset(at: Swift.Int): MetalPerformanceShaders.MPSOffset;
    /**
     * @paramLabel _
     * @paramLabel at
     */
    setOffset(param1: MetalPerformanceShaders.MPSOffset, at: Swift.Int): void;
    /**
     * @paramLabel at
     */
    sourceFeatureChannelOffset(at: Swift.Int): Swift.Int;
    /**
     * @paramLabel _
     * @paramLabel at
     */
    setSourceFeatureChannelOffset(param1: Swift.Int, at: Swift.Int): void;
    /**
     * @paramLabel at
     */
    sourceFeatureChannelMaxCount(at: Swift.Int): Swift.Int;
    /**
     * @paramLabel _
     * @paramLabel at
     */
    setSourceFeatureChannelMaxCount(param1: Swift.Int, at: Swift.Int): void;
    /**
     * @paramLabel at
     */
    edgeMode(at: Swift.Int): MetalPerformanceShaders.MPSImageEdgeMode;
    /**
     * @paramLabel _
     * @paramLabel at
     */
    setEdgeMode(param1: MetalPerformanceShaders.MPSImageEdgeMode, at: Swift.Int): void;
    /**
     * @paramLabel at
     */
    kernelWidth(at: Swift.Int): Swift.Int;
    /**
     * @paramLabel _
     * @paramLabel at
     */
    setKernelWidth(param1: Swift.Int, at: Swift.Int): void;
    /**
     * @paramLabel at
     */
    kernelHeight(at: Swift.Int): Swift.Int;
    /**
     * @paramLabel _
     * @paramLabel at
     */
    setKernelHeight(param1: Swift.Int, at: Swift.Int): void;
    /**
     * @paramLabel inPixelsXatIndex
     */
    stride(inPixelsXatIndex: Swift.Int): Swift.Int;
    /**
     * @paramLabel _
     * @paramLabel at
     */
    setStrideInPixelsX(param1: Swift.Int, at: Swift.Int): void;
    /**
     * @paramLabel inPixelsYatIndex
     */
    stride(inPixelsYatIndex: Swift.Int): Swift.Int;
    /**
     * @paramLabel _
     * @paramLabel at
     */
    setStrideInPixelsY(param1: Swift.Int, at: Swift.Int): void;
    /**
     * @paramLabel _
     */
    dilationRateXatIndex(param1: Swift.Int): Swift.Int;
    /**
     * @paramLabel _
     * @paramLabel at
     */
    setDilationRateX(param1: Swift.Int, at: Swift.Int): void;
    /**
     * @paramLabel _
     */
    dilationRateYatIndex(param1: Swift.Int): Swift.Int;
    /**
     * @paramLabel _
     * @paramLabel at
     */
    setDilationRateY(param1: Swift.Int, at: Swift.Int): void;
    /**
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * @paramLabel commandBuffer
     * @paramLabel sourceImages
     * @paramLabel destinationImage
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, sourceImages: MetalPerformanceShaders.MPSImage[], destinationImage: MetalPerformanceShaders.MPSImage): void;
    /**
     * @paramLabel commandBuffer
     * @paramLabel sourceImages
     * @paramLabel destinationImages
     */
    encodeBatch(commandBuffer: Metal.MTLCommandBuffer, sourceImages: MetalPerformanceShaders.MPSImage[][], destinationImages: MetalPerformanceShaders.MPSImage[]): void;
    /**
     * @paramLabel commandBuffer
     * @paramLabel sourceImages
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, sourceImages: MetalPerformanceShaders.MPSImage[]): MetalPerformanceShaders.MPSImage;
    /**
     * @paramLabel commandBuffer
     * @paramLabel sourceImages
     */
    encodeBatch(commandBuffer: Metal.MTLCommandBuffer, sourceImages: MetalPerformanceShaders.MPSImage[][]): MetalPerformanceShaders.MPSImage[];
    /**
     * @paramLabel commandBuffer
     * @paramLabel sourceImages
     * @paramLabel destinationState
     * @paramLabel destinationStateIsTemporary
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, sourceImages: MetalPerformanceShaders.MPSImage[], destinationState: Swift.AutoreleasingUnsafeMutablePointer, destinationStateIsTemporary: Swift.Bool): MetalPerformanceShaders.MPSImage;
    /**
     * @paramLabel commandBuffer
     * @paramLabel sourceImages
     * @paramLabel destinationStates
     * @paramLabel destinationStateIsTemporary
     */
    encodeBatch(commandBuffer: Metal.MTLCommandBuffer, sourceImages: MetalPerformanceShaders.MPSImage[][], destinationStates: Swift.AutoreleasingUnsafeMutablePointer, destinationStateIsTemporary: Swift.Bool): MetalPerformanceShaders.MPSImage[];
    isResultStateReusedAcrossBatch(): Swift.Bool;
    appendBatchBarrier(): Swift.Bool;
    /**
     * @paramLabel sourceImages
     * @paramLabel sourceStates
     * @paramLabel destinationImage
     */
    resultState(sourceImages: MetalPerformanceShaders.MPSImage[], sourceStates: MetalPerformanceShaders.MPSState[], destinationImage: MetalPerformanceShaders.MPSImage): MetalPerformanceShaders.MPSState;
    /**
     * @paramLabel sourceImages
     * @paramLabel sourceStates
     * @paramLabel destinationImage
     */
    resultStateBatch(sourceImages: MetalPerformanceShaders.MPSImage[][], sourceStates: MetalPerformanceShaders.MPSState[][], destinationImage: MetalPerformanceShaders.MPSImage[]): MetalPerformanceShaders.MPSState[];
    /**
     * @paramLabel commandBuffer
     * @paramLabel sourceImages
     * @paramLabel sourceStates
     * @paramLabel destinationImage
     */
    temporaryResultState(commandBuffer: Metal.MTLCommandBuffer, sourceImages: MetalPerformanceShaders.MPSImage[], sourceStates: MetalPerformanceShaders.MPSState[], destinationImage: MetalPerformanceShaders.MPSImage): MetalPerformanceShaders.MPSState;
    /**
     * @paramLabel commandBuffer
     * @paramLabel sourceImages
     * @paramLabel sourceStates
     * @paramLabel destinationImage
     */
    temporaryResultStateBatch(commandBuffer: Metal.MTLCommandBuffer, sourceImages: MetalPerformanceShaders.MPSImage[][], sourceStates: MetalPerformanceShaders.MPSState[][], destinationImage: MetalPerformanceShaders.MPSImage[]): MetalPerformanceShaders.MPSState[];
    /**
     * @paramLabel sourceImages
     * @paramLabel sourceStates
     */
    destinationImageDescriptor(sourceImages: MetalPerformanceShaders.MPSImage[], sourceStates: MetalPerformanceShaders.MPSState[]): MetalPerformanceShaders.MPSImageDescriptor;
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}