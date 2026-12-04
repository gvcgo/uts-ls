import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * A kernel that copies matrix data to a Metal Performance Shaders image.
 */
export class MPSMatrixCopyToImage extends MetalPerformanceShaders.MPSKernel{
    sourceMatrixOrigin: Metal.MTLOrigin
    sourceMatrixBatchIndex: Swift.Int
    dataLayout: MetalPerformanceShaders.MPSDataLayout
    /**
     * @paramLabel device
     * @paramLabel dataLayout
     */
    constructor(device: Metal.MTLDevice, dataLayout: MetalPerformanceShaders.MPSDataLayout);
    /**
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    /**
     * @paramLabel commandBuffer
     * @paramLabel sourceMatrix
     * @paramLabel destinationImage
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, sourceMatrix: MetalPerformanceShaders.MPSMatrix, destinationImage: MetalPerformanceShaders.MPSImage): void;
    /**
     * @paramLabel commandBuffer
     * @paramLabel sourceMatrix
     * @paramLabel destinationImages
     */
    encodeBatch(commandBuffer: Metal.MTLCommandBuffer, sourceMatrix: MetalPerformanceShaders.MPSMatrix, destinationImages: MetalPerformanceShaders.MPSImage[]): void;
    /**
     * @paramLabel device
     */
    constructor(device: Metal.MTLDevice);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}