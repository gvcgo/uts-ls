import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';
import * as Swift from 'Swift';

/**
 * A configuration template you use to create a new input/output command queue.
 */
export class MTLIOCommandQueueDescriptor extends ObjectiveC.NSObject{
    /**
     * Sets the largest number of outstanding input/output command buffers a queue can have at any point in time.
     */
    maxCommandBufferCount: Swift.Int
    /**
     * Configures the priority for a new input/output command queue.
     */
    priority: Metal.MTLIOPriority
    /**
     * Configures the queue type for a new input/output command queue.
     */
    type: Metal.MTLIOCommandQueueType
    /**
     * Sets the largest number of individual commands that an input/output command queue can run at a time.
     */
    maxCommandsInFlight: Swift.Int
    /**
     * An optional memory allocator that you implement to manage the scratch memory that an input/output command queue requests.
     */
    scratchBufferAllocator: Metal.MTLIOScratchBufferAllocator
    constructor();
}