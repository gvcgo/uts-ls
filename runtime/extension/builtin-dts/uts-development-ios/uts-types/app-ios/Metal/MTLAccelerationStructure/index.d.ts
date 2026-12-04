import * as Metal from 'Metal';
import * as Swift from 'Swift';

/**
 * A collection of model data for GPU-accelerated intersection of rays with the model.
 */
export interface MTLAccelerationStructure<MTLAccelerationStructure> extends MTLResource, NSObjectProtocol{
    /**
     * The size of the acceleration structure’s memory allocation, in bytes.
     */
    size: Swift.Int
    gpuResourceID: Metal.MTLResourceID
}