import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * A class that copies image data to a matrix. 
 */
export class MPSImageCopyToMatrix extends MetalPerformanceShaders.MPSKernel{
    destinationMatrixOrigin: Metal.MTLOrigin
    destinationMatrixBatchIndex: Swift.Int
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
     * @paramLabel sourceImage
     * @paramLabel destinationMatrix
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, sourceImage: MetalPerformanceShaders.MPSImage, destinationMatrix: MetalPerformanceShaders.MPSMatrix): void;
    /**
     * @paramLabel commandBuffer
     * @paramLabel sourceImages
     * @paramLabel destinationMatrix
     */
    encodeBatch(commandBuffer: Metal.MTLCommandBuffer, sourceImages: MetalPerformanceShaders.MPSImage[], destinationMatrix: MetalPerformanceShaders.MPSMatrix): void;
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