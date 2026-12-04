import * as ObjectiveC from 'ObjectiveC';
import * as ModelIO from 'ModelIO';
import * as Swift from 'Swift';

/**
 * A standard implementation of the 
 protocol.
 */
export class MDLMeshBufferZoneDefault extends ObjectiveC.NSObject{
    capacity: Swift.Int
    allocator: ModelIO.MDLMeshBufferAllocator
    constructor();
}