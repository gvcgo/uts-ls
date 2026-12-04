import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * A command queue that schedules input/output commands for reading files in the file system, and writing to GPU resources and memory.
 */
export interface MTLIOCommandQueue<MTLIOCommandQueue> extends NSObjectProtocol{
    /**
     * Appends a barrier that tells the input/output command queue to finish running all in-flight command buffers before running any new command buffers.
     */
    enqueueBarrier<MTLIOCommandQueue>(): void;
    /**
     * Creates an input/output command buffer for the command queue.
     */
    makeCommandBuffer<MTLIOCommandQueue>(): Metal.MTLIOCommandBuffer;
    /**
     * Creates an input/output command buffer for the command queue that doesn’t retain the instances you pass to its methods.
     */
    makeCommandBufferWithUnretainedReferences<MTLIOCommandQueue>(): Metal.MTLIOCommandBuffer;
    /**
     * An optional name for the input/output command queue.
     */
    label: Swift.String
}