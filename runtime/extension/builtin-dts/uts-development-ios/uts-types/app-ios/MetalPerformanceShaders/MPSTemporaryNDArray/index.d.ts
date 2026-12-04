import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

export class MPSTemporaryNDArray extends MetalPerformanceShaders.MPSNDArray{
    static defaultAllocator(): MetalPerformanceShaders.MPSNDArrayAllocator;
    /**
     * @paramLabel commandBuffer
     * @paramLabel descriptor
     */
    constructor(commandBuffer: Metal.MTLCommandBuffer, descriptor: MetalPerformanceShaders.MPSNDArrayDescriptor);
    readCount: Swift.Int
    /**
     * @paramLabel device
     * @paramLabel scalar
     */
    constructor(device: Metal.MTLDevice, scalar: Swift.Double);
}