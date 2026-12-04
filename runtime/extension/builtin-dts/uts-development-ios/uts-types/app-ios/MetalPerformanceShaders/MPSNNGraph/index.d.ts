import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * An optimized representation of a graph of neural network image and filter nodes.
 */
export class MPSNNGraph extends MetalPerformanceShaders.MPSKernel{
    /**
     * @paramLabel device
     * @paramLabel resultImage
     * @paramLabel resultImageIsNeeded
     */
    constructor(device: Metal.MTLDevice, resultImage: MetalPerformanceShaders.MPSNNImageNode, resultImageIsNeeded: Swift.Bool);
    /**
     * @paramLabel device
     * @paramLabel resultImages
     * @paramLabel resultsAreNeeded
     */
    constructor(device: Metal.MTLDevice, resultImages: MetalPerformanceShaders.MPSNNImageNode[], resultsAreNeeded: Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>);
    /**
     * @paramLabel device
     * @paramLabel resultImage
     */
    constructor(device: Metal.MTLDevice, resultImage: MetalPerformanceShaders.MPSNNImageNode);
    /**
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    sourceImageHandles: MetalPerformanceShaders.MPSHandle[]
    sourceStateHandles: MetalPerformanceShaders.MPSHandle[]
    intermediateImageHandles: MetalPerformanceShaders.MPSHandle[]
    resultStateHandles: MetalPerformanceShaders.MPSHandle[]
    resultHandle: MetalPerformanceShaders.MPSHandle
    outputStateIsTemporary: Swift.Bool
    destinationImageAllocator: MetalPerformanceShaders.MPSImageAllocator
    format: MetalPerformanceShaders.MPSImageFeatureChannelFormat
    resultImageIsNeeded: Swift.Bool
    reloadFromDataSources(): void;
    /**
     * @paramLabel to
     * @paramLabel sourceImages
     * @paramLabel sourceStates
     * @paramLabel intermediateImages
     * @paramLabel destinationStates
     */
    encode(to: Metal.MTLCommandBuffer, sourceImages: MetalPerformanceShaders.MPSImage[], sourceStates: MetalPerformanceShaders.MPSState[], intermediateImages: Foundation.NSMutableArray, destinationStates: Foundation.NSMutableArray): MetalPerformanceShaders.MPSImage;
    /**
     * @paramLabel to
     * @paramLabel sourceImages
     * @paramLabel sourceStates
     * @paramLabel intermediateImages
     * @paramLabel destinationStates
     */
    encodeBatch(to: Metal.MTLCommandBuffer, sourceImages: MetalPerformanceShaders.MPSImage[][], sourceStates: MetalPerformanceShaders.MPSState[][], intermediateImages: Foundation.NSMutableArray, destinationStates: Foundation.NSMutableArray): MetalPerformanceShaders.MPSImage[];
    /**
     * @paramLabel to
     * @paramLabel sourceImages
     */
    encode(to: Metal.MTLCommandBuffer, sourceImages: MetalPerformanceShaders.MPSImage[]): MetalPerformanceShaders.MPSImage;
    /**
     * @paramLabel to
     * @paramLabel sourceImages
     * @paramLabel sourceStates
     */
    encodeBatch(to: Metal.MTLCommandBuffer, sourceImages: MetalPerformanceShaders.MPSImage[][], sourceStates: MetalPerformanceShaders.MPSState[][]): MetalPerformanceShaders.MPSImage[];
    /**
     * @paramLabel withSourceImages
     * @paramLabel completionHandler
     */
    executeAsync(withSourceImages: MetalPerformanceShaders.MPSImage[], completionHandler: (param0: [MetalPerformanceShaders.MPSImage, Error])=> void): MetalPerformanceShaders.MPSImage;
    /**
     * @paramLabel at
     */
    readCountForSourceImage(at: Swift.Int): Swift.Int;
    /**
     * @paramLabel at
     */
    readCountForSourceState(at: Swift.Int): Swift.Int;
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}