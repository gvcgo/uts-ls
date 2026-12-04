import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * A render command in an indirect command buffer.
 */
export interface MTLIndirectRenderCommand<MTLIndirectRenderCommand> extends NSObjectProtocol{
    /**
     * Sets the render pipeline state object used by the command.
     * @paramLabel _
     */
    setRenderPipelineState<MTLIndirectRenderCommand>(param1: Metal.MTLRenderPipelineState): void;
    /**
     * Sets a vertex buffer argument for the command.
     * @paramLabel _
     * @paramLabel offset
     * @paramLabel at
     */
    setVertexBuffer<MTLIndirectRenderCommand>(param1: Metal.MTLBuffer, offset: Swift.Int, at: Swift.Int): void;
    /**
     * Sets a fragment buffer argument for the command.
     * @paramLabel _
     * @paramLabel offset
     * @paramLabel at
     */
    setFragmentBuffer<MTLIndirectRenderCommand>(param1: Metal.MTLBuffer, offset: Swift.Int, at: Swift.Int): void;
    /**
     * Encodes a command to render a number of instances of tessellated patches.
     * @paramLabel _
     * @paramLabel patchStart
     * @paramLabel patchCount
     * @paramLabel patchIndexBuffer
     * @paramLabel patchIndexBufferOffset
     * @paramLabel instanceCount
     * @paramLabel baseInstance
     * @paramLabel tessellationFactorBuffer
     * @paramLabel tessellationFactorBufferOffset
     * @paramLabel tessellationFactorBufferInstanceStride
     */
    drawPatches<MTLIndirectRenderCommand>(param1: Swift.Int, patchStart: Swift.Int, patchCount: Swift.Int, patchIndexBuffer: Metal.MTLBuffer, patchIndexBufferOffset: Swift.Int, instanceCount: Swift.Int, baseInstance: Swift.Int, tessellationFactorBuffer: Metal.MTLBuffer, tessellationFactorBufferOffset: Swift.Int, tessellationFactorBufferInstanceStride: Swift.Int): void;
    /**
     * Encodes a command to render a number of instances of tessellated patches, using a control point index buffer.
     * @paramLabel _
     * @paramLabel patchStart
     * @paramLabel patchCount
     * @paramLabel patchIndexBuffer
     * @paramLabel patchIndexBufferOffset
     * @paramLabel controlPointIndexBuffer
     * @paramLabel controlPointIndexBufferOffset
     * @paramLabel instanceCount
     * @paramLabel baseInstance
     * @paramLabel tessellationFactorBuffer
     * @paramLabel tessellationFactorBufferOffset
     * @paramLabel tessellationFactorBufferInstanceStride
     */
    drawIndexedPatches<MTLIndirectRenderCommand>(param1: Swift.Int, patchStart: Swift.Int, patchCount: Swift.Int, patchIndexBuffer: Metal.MTLBuffer, patchIndexBufferOffset: Swift.Int, controlPointIndexBuffer: Metal.MTLBuffer, controlPointIndexBufferOffset: Swift.Int, instanceCount: Swift.Int, baseInstance: Swift.Int, tessellationFactorBuffer: Metal.MTLBuffer, tessellationFactorBufferOffset: Swift.Int, tessellationFactorBufferInstanceStride: Swift.Int): void;
    /**
     * Encodes a command to render a number of instances of primitives using vertex data in contiguous array elements, starting from the base instance.
     * @paramLabel _
     * @paramLabel vertexStart
     * @paramLabel vertexCount
     * @paramLabel instanceCount
     * @paramLabel baseInstance
     */
    drawPrimitives<MTLIndirectRenderCommand>(param1: Metal.MTLPrimitiveType, vertexStart: Swift.Int, vertexCount: Swift.Int, instanceCount: Swift.Int, baseInstance: Swift.Int): void;
    /**
     * Encodes a command to render a number of instances of primitives using an index list specified in a buffer, starting from the base vertex of the base instance.
     * @paramLabel _
     * @paramLabel indexCount
     * @paramLabel indexType
     * @paramLabel indexBuffer
     * @paramLabel indexBufferOffset
     * @paramLabel instanceCount
     * @paramLabel baseVertex
     * @paramLabel baseInstance
     */
    drawIndexedPrimitives<MTLIndirectRenderCommand>(param1: Metal.MTLPrimitiveType, indexCount: Swift.Int, indexType: Metal.MTLIndexType, indexBuffer: Metal.MTLBuffer, indexBufferOffset: Swift.Int, instanceCount: Swift.Int, baseVertex: Swift.Int, baseInstance: Swift.Int): void;
    /**
     * Resets the command to its default state.
     */
    reset<MTLIndirectRenderCommand>(): void;
}