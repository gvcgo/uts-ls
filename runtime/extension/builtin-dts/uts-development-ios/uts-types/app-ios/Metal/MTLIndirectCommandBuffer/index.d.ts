import * as Metal from 'Metal';
import * as Swift from 'Swift';

/**
 * A command buffer containing reusable commands, encoded either on the CPU or GPU.
 */
export interface MTLIndirectCommandBuffer<MTLIndirectCommandBuffer> extends MTLResource, NSObjectProtocol{
    /**
     * The number of commands contained in the indirect command buffer.
     */
    size: Swift.Int
    gpuResourceID: Metal.MTLResourceID
    /**
     * Gets the render command at the given index.
     * @paramLabel _
     */
    indirectRenderCommandAt<MTLIndirectCommandBuffer>(param1: Swift.Int): Metal.MTLIndirectRenderCommand;
    /**
     * Gets the compute command at the given index.
     * @paramLabel _
     */
    indirectComputeCommandAt<MTLIndirectCommandBuffer>(param1: Swift.Int): Metal.MTLIndirectComputeCommand;
    /**
     * Resets a range of commands to their default state.
     * @paramLabel _
     */
    reset<MTLIndirectCommandBuffer>(param1: Swift.Range<Swift.Int>): void;
    /**
     * Gets the compute command at the given index.
     * @paramLabel at
     */
    indirectComputeCommand<MTLIndirectCommandBuffer>(at: Swift.Int): Metal.MTLIndirectComputeCommand;
}