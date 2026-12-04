import * as Swift from 'Swift';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Metal from 'Metal';

export interface MPSHeapProvider<MPSHeapProvider> extends NSObjectProtocol{
    /**
     * @paramLabel with
     */
    newHeap<MPSHeapProvider>(_with: Metal.MTLHeapDescriptor): Metal.MTLHeap;
    /**
     * @paramLabel _
     * @paramLabel cacheDelay
     */
    retire<MPSHeapProvider>(param1: Metal.MTLHeap, cacheDelay: Swift.Double): void;
}