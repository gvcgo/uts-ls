import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';
import * as Swift from 'Swift';

/**
 * An object you use to configure new heap objects.
 */
export class MTLHeapDescriptor extends ObjectiveC.NSObject{
    /**
     * The size of the heap, in bytes.
     */
    size: Swift.Int
    /**
     * The storage mode for the heap.
     */
    storageMode: Metal.MTLStorageMode
    /**
     * The CPU cache mode for the heap.
     */
    cpuCacheMode: Metal.MTLCPUCacheMode
    sparsePageSize: Metal.MTLSparsePageSize
    /**
     * The heap's hazard tracking mode.
     */
    hazardTrackingMode: Metal.MTLHazardTrackingMode
    /**
     * The options for all the resources you create on the heap. 
     */
    resourceOptions: Metal.MTLResourceOptions
    /**
     * The type of heap to create.
     */
    type: Metal.MTLHeapType
    constructor();
}