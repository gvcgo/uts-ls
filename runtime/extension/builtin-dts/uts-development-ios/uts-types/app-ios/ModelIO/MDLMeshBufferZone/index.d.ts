import * as ModelIO from 'ModelIO';
import * as Swift from 'Swift';

/**
 * The general interface for logical pools of memory used in allocation of related mesh data buffers.
 */
export interface MDLMeshBufferZone<MDLMeshBufferZone> extends NSObjectProtocol{
    /**
     * The data capacity of the zone, in bytes.
     */
    capacity: Swift.Int
    /**
     * The allocator object that created the zone.
     */
    allocator: ModelIO.MDLMeshBufferAllocator
}