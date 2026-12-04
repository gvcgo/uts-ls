import * as Metal from 'Metal';
import * as Swift from 'Swift';

/**
 * A memory pool from which you can suballocate resources.
 */
export interface MTLHeap<MTLHeap> extends NSObjectProtocol{
    /**
     * A string that identifies the heap.
     */
    label: Swift.String
    /**
     * The device object that created the heap.
     */
    device: Metal.MTLDevice
    /**
     * The heap's storage mode.
     */
    storageMode: Metal.MTLStorageMode
    /**
     * The heap's CPU cache mode.
     */
    cpuCacheMode: Metal.MTLCPUCacheMode
    /**
     * The heap's hazard tracking mode.
     */
    hazardTrackingMode: Metal.MTLHazardTrackingMode
    /**
     * The options for resources created by the heap.
     */
    resourceOptions: Metal.MTLResourceOptions
    /**
     * The total size of the heap, in bytes.
     */
    size: Swift.Int
    /**
     * The size of all resources currently in the heap, in bytes.
     */
    usedSize: Swift.Int
    /**
     * The size, in bytes, of the current heap allocation.
     */
    currentAllocatedSize: Swift.Int
    /**
     * The maximum size of a resource, in bytes, that can be currently allocated from the heap.
     * @paramLabel alignment
     */
    maxAvailableSize<MTLHeap>(alignment: Swift.Int): Swift.Int;
    /**
     * Creates a buffer at a specified offset on the heap.
     * @paramLabel length
     * @paramLabel options
     */
    makeBuffer<MTLHeap>(length: Swift.Int, options: Metal.MTLResourceOptions): Metal.MTLBuffer;
    /**
     * Creates a texture at a specified offset on the heap.
     * @paramLabel descriptor
     */
    makeTexture<MTLHeap>(descriptor: Metal.MTLTextureDescriptor): Metal.MTLTexture;
    /**
     * Sets the purgeable state of the heap.
     * @paramLabel _
     */
    setPurgeableState<MTLHeap>(param1: Metal.MTLPurgeableState): Metal.MTLPurgeableState;
    /**
     * The heap's type.
     */
    type: Metal.MTLHeapType
    /**
     * Creates a buffer at a specified offset on the heap.
     * @paramLabel length
     * @paramLabel options
     * @paramLabel offset
     */
    makeBuffer<MTLHeap>(length: Swift.Int, options: Metal.MTLResourceOptions, offset: Swift.Int): Metal.MTLBuffer;
    /**
     * Creates a texture at a specified offset on the heap.
     * @paramLabel descriptor
     * @paramLabel offset
     */
    makeTexture<MTLHeap>(descriptor: Metal.MTLTextureDescriptor, offset: Swift.Int): Metal.MTLTexture;
    /**
     * @paramLabel size
     */
    makeAccelerationStructure<MTLHeap>(size: Swift.Int): Metal.MTLAccelerationStructure;
    /**
     * @paramLabel descriptor
     */
    makeAccelerationStructure<MTLHeap>(descriptor: Metal.MTLAccelerationStructureDescriptor): Metal.MTLAccelerationStructure;
    /**
     * @paramLabel size
     * @paramLabel offset
     */
    makeAccelerationStructure<MTLHeap>(size: Swift.Int, offset: Swift.Int): Metal.MTLAccelerationStructure;
    /**
     * @paramLabel descriptor
     * @paramLabel offset
     */
    makeAccelerationStructure<MTLHeap>(descriptor: Metal.MTLAccelerationStructureDescriptor, offset: Swift.Int): Metal.MTLAccelerationStructure;
}