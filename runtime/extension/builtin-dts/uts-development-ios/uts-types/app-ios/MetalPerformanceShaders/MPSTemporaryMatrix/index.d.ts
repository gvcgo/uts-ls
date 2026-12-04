import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A matrix allocated on GPU private memory.
 */
export class MPSTemporaryMatrix extends MetalPerformanceShaders.MPSMatrix{
    /**
     * @paramLabel commandBuffer
     * @paramLabel matrixDescriptor
     */
    constructor(commandBuffer: Metal.MTLCommandBuffer, matrixDescriptor: MetalPerformanceShaders.MPSMatrixDescriptor);
    /**
     * @paramLabel with
     * @paramLabel matrixDescriptorList
     */
    static prefetchStorage(_with: Metal.MTLCommandBuffer, matrixDescriptorList: MetalPerformanceShaders.MPSMatrixDescriptor[]): void;
    readCount: Swift.Int
    /**
     * @paramLabel buffer
     * @paramLabel offset
     * @paramLabel descriptor
     */
    constructor(buffer: Metal.MTLBuffer, offset: Swift.Int, descriptor: MetalPerformanceShaders.MPSMatrixDescriptor);
    /**
     * @paramLabel device
     * @paramLabel descriptor
     */
    constructor(device: Metal.MTLDevice, descriptor: MetalPerformanceShaders.MPSMatrixDescriptor);
}