import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * A vector allocated on GPU private memory.
 */
export class MPSTemporaryVector extends MetalPerformanceShaders.MPSVector{
    /**
     * @paramLabel commandBuffer
     * @paramLabel descriptor
     */
    constructor(commandBuffer: Metal.MTLCommandBuffer, descriptor: MetalPerformanceShaders.MPSVectorDescriptor);
    /**
     * @paramLabel with
     * @paramLabel descriptorList
     */
    static prefetchStorage(_with: Metal.MTLCommandBuffer, descriptorList: MetalPerformanceShaders.MPSVectorDescriptor[]): void;
    readCount: Swift.Int
    /**
     * @paramLabel buffer
     * @paramLabel offset
     * @paramLabel descriptor
     */
    constructor(buffer: Metal.MTLBuffer, offset: Swift.Int, descriptor: MetalPerformanceShaders.MPSVectorDescriptor);
    /**
     * @paramLabel device
     * @paramLabel descriptor
     */
    constructor(device: Metal.MTLDevice, descriptor: MetalPerformanceShaders.MPSVectorDescriptor);
}