import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Metal from 'Metal';

export class MPSCommandBuffer extends ObjectiveC.NSObject{
    commandBuffer: Metal.MTLCommandBuffer
    rootCommandBuffer: Metal.MTLCommandBuffer
    predicate: MetalPerformanceShaders.MPSPredicate
    heapProvider: MetalPerformanceShaders.MPSHeapProvider
    /**
     * @paramLabel from
     */
    constructor(from: Metal.MTLCommandQueue);
    /**
     * @paramLabel commandBuffer
     */
    constructor(commandBuffer: Metal.MTLCommandBuffer);
    commitAndContinue(): void;
    /**
     * @paramLabel forWorkloadSize
     */
    prefetchHeap(forWorkloadSize: Swift.Int): void;
}