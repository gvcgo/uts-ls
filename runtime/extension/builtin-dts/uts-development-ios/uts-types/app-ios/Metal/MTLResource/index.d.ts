import * as Metal from 'Metal';
import * as Swift from 'Swift';

/**
 * An allocation of memory that is accessible to a GPU.
 */
export interface MTLResource<MTLResource> extends NSObjectProtocol{
    /**
     * A string that identifies the resource.
     */
    label: Swift.String
    /**
     * The device object that created the resource.
     */
    device: Metal.MTLDevice
    /**
     * The CPU cache mode that defines the CPU mapping of the resource.
     */
    cpuCacheMode: Metal.MTLCPUCacheMode
    /**
     * The location and access permissions of the resource.
     */
    storageMode: Metal.MTLStorageMode
    /**
     * A mode that determines whether Metal tracks and synchronizes resource access.
     */
    hazardTrackingMode: Metal.MTLHazardTrackingMode
    /**
     * The storage mode, CPU cache mode, and hazard tracking mode of the resource.
     */
    resourceOptions: Metal.MTLResourceOptions
    /**
     * Specifies or queries the resource’s purgeable state.
     * @paramLabel _
     */
    setPurgeableState<MTLResource>(param1: Metal.MTLPurgeableState): Metal.MTLPurgeableState;
    /**
     * The heap on which the resource is allocated, if any.
     */
    heap: Metal.MTLHeap
    /**
     * The distance, in bytes, from the beginning of the heap to the first byte of the resource, if you allocated the resource on a heap.
     */
    heapOffset: Swift.Int
    /**
     * The size of the resource, in bytes.
     */
    allocatedSize: Swift.Int
    /**
     * Allows future heap resource allocations to alias against the resource’s memory.
     */
    makeAliasable<MTLResource>(): void;
    /**
     * A Boolean value that indicates whether future heap resource allocations may alias against the resource’s memory.
     */
    isAliasable<MTLResource>(): Swift.Bool;
}