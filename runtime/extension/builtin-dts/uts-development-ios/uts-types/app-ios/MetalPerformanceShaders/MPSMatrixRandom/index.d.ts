import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

export class MPSMatrixRandom extends MetalPerformanceShaders.MPSKernel{
    destinationDataType: MetalPerformanceShaders.MPSDataType
    distributionType: MetalPerformanceShaders.MPSMatrixRandomDistribution
    batchStart: Swift.Int
    batchSize: Swift.Int
    /**
     * @paramLabel commandBuffer
     * @paramLabel destinationVector
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, destinationVector: MetalPerformanceShaders.MPSVector): void;
    /**
     * @paramLabel commandBuffer
     * @paramLabel destinationMatrix
     */
    encode(commandBuffer: Metal.MTLCommandBuffer, destinationMatrix: MetalPerformanceShaders.MPSMatrix): void;
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * @paramLabel coder
     * @paramLabel device
     */
    constructor(coder: Foundation.NSCoder, device: Metal.MTLDevice);
    constructor();
}