import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * A compute command in an indirect command buffer.
 */
export interface MTLIndirectComputeCommand<MTLIndirectComputeCommand> extends NSObjectProtocol{
    /**
     * Sets the command’s compute pipeline state object.
     * @paramLabel _
     */
    setComputePipelineState<MTLIndirectComputeCommand>(param1: Metal.MTLComputePipelineState): void;
    /**
     * Sets a buffer for the compute function.
     * @paramLabel _
     * @paramLabel offset
     * @paramLabel at
     */
    setKernelBuffer<MTLIndirectComputeCommand>(param1: Metal.MTLBuffer, offset: Swift.Int, at: Swift.Int): void;
    /**
     * Encodes a compute command using a grid aligned to threadgroup boundaries.
     * @paramLabel _
     * @paramLabel threadsPerThreadgroup
     */
    concurrentDispatchThreadgroups<MTLIndirectComputeCommand>(param1: Metal.MTLSize, threadsPerThreadgroup: Metal.MTLSize): void;
    /**
     * Encodes a compute command using an arbitrarily sized grid.
     * @paramLabel _
     * @paramLabel threadsPerThreadgroup
     */
    concurrentDispatchThreads<MTLIndirectComputeCommand>(param1: Metal.MTLSize, threadsPerThreadgroup: Metal.MTLSize): void;
    /**
     * Adds a barrier to ensure that commands executed prior to this command are complete before this command executes.
     */
    setBarrier<MTLIndirectComputeCommand>(): void;
    /**
     * Removes any barrier set on the command.
     */
    clearBarrier<MTLIndirectComputeCommand>(): void;
    /**
     * Sets the size, in pixels, of the imageblock.
     * @paramLabel _
     * @paramLabel height
     */
    setImageblockWidth<MTLIndirectComputeCommand>(param1: Swift.Int, height: Swift.Int): void;
    /**
     * Resets the command to its default state.
     */
    reset<MTLIndirectComputeCommand>(): void;
    /**
     * Sets the size of a block of threadgroup memory.
     * @paramLabel _
     * @paramLabel index
     */
    setThreadgroupMemoryLength<MTLIndirectComputeCommand>(param1: Swift.Int, index: Swift.Int): void;
    /**
     * Sets the region of the stage-in attributes to apply to the compute kernel.
     * @paramLabel _
     */
    setStageInRegion<MTLIndirectComputeCommand>(param1: Metal.MTLRegion): void;
    /**
     * Sets the region of the stage-in attributes to apply to the compute kernel.
     * @paramLabel _
     */
    setStageIn<MTLIndirectComputeCommand>(param1: Metal.MTLRegion): void;
    /**
     * Sets the size of a block of threadgroup memory.
     * @paramLabel _
     * @paramLabel at
     */
    setThreadgroupMemoryLength<MTLIndirectComputeCommand>(param1: Swift.Int, at: Swift.Int): void;
}