import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * An object for encoding commands in a compute pass.
 */
export interface MTLComputeCommandEncoder<MTLComputeCommandEncoder> extends MTLCommandEncoder, NSObjectProtocol{
    /**
     * The strategy to use when dispatching commands encoded by the compute command encoder.
     */
    dispatchType: Metal.MTLDispatchType
    /**
     * Sets the current compute pipeline state object.
     * @paramLabel _
     */
    setComputePipelineState<MTLComputeCommandEncoder>(param1: Metal.MTLComputePipelineState): void;
    /**
     * Sets a block of data for the compute shader.
     * @paramLabel _
     * @paramLabel length
     * @paramLabel index
     */
    setBytes<MTLComputeCommandEncoder>(param1: Swift.UnsafeRawPointer, length: Swift.Int, index: Swift.Int): void;
    /**
     * Sets a buffer for the compute function. 
     * @paramLabel _
     * @paramLabel offset
     * @paramLabel index
     */
    setBuffer<MTLComputeCommandEncoder>(param1: Metal.MTLBuffer, offset: Swift.Int, index: Swift.Int): void;
    /**
     * Sets where the data begins in a buffer already bound to the compute shader.
     * @paramLabel _
     * @paramLabel index
     */
    setBufferOffset<MTLComputeCommandEncoder>(param1: Swift.Int, index: Swift.Int): void;
    /**
     * Sets a visible function table for the compute function.
     * @paramLabel _
     * @paramLabel bufferIndex
     */
    setVisibleFunctionTable<MTLComputeCommandEncoder>(param1: Metal.MTLVisibleFunctionTable, bufferIndex: Swift.Int): void;
    /**
     * Sets a intersection function table for the compute function.
     * @paramLabel _
     * @paramLabel bufferIndex
     */
    setIntersectionFunctionTable<MTLComputeCommandEncoder>(param1: Metal.MTLIntersectionFunctionTable, bufferIndex: Swift.Int): void;
    /**
     * Sets an acceleration structure for the compute function.
     * @paramLabel _
     * @paramLabel bufferIndex
     */
    setAccelerationStructure<MTLComputeCommandEncoder>(param1: Metal.MTLAccelerationStructure, bufferIndex: Swift.Int): void;
    /**
     * Sets a texture for the compute function.
     * @paramLabel _
     * @paramLabel index
     */
    setTexture<MTLComputeCommandEncoder>(param1: Metal.MTLTexture, index: Swift.Int): void;
    /**
     * Sets a sampler for the compute function, specifying clamp values for the level of detail.
     * @paramLabel _
     * @paramLabel index
     */
    setSamplerState<MTLComputeCommandEncoder>(param1: Metal.MTLSamplerState, index: Swift.Int): void;
    /**
     * Sets a sampler for the compute function, specifying clamp values for the level of detail.
     * @paramLabel _
     * @paramLabel lodMinClamp
     * @paramLabel lodMaxClamp
     * @paramLabel index
     */
    setSamplerState<MTLComputeCommandEncoder>(param1: Metal.MTLSamplerState, lodMinClamp: Swift.Float, lodMaxClamp: Swift.Float, index: Swift.Int): void;
    /**
     * Sets the size of a block of threadgroup memory.
     * @paramLabel _
     * @paramLabel index
     */
    setThreadgroupMemoryLength<MTLComputeCommandEncoder>(param1: Swift.Int, index: Swift.Int): void;
    /**
     * Sets the size, in pixels, of the imageblock.
     * @paramLabel _
     * @paramLabel height
     */
    setImageblockWidth<MTLComputeCommandEncoder>(param1: Swift.Int, height: Swift.Int): void;
    /**
     * Sets the region of the stage-in attributes to apply to the compute kernel.
     * @paramLabel _
     */
    setStageInRegion<MTLComputeCommandEncoder>(param1: Metal.MTLRegion): void;
    /**
     * Sets the region of the stage-in attributes to apply to the compute kernel using an indirect buffer.
     * @paramLabel _
     * @paramLabel indirectBufferOffset
     */
    setStageInRegionWithIndirectBuffer<MTLComputeCommandEncoder>(param1: Metal.MTLBuffer, indirectBufferOffset: Swift.Int): void;
    /**
     * Encodes a dispatch call for a compute pass, using an indirect buffer that defines the size of a grid aligned to threadgroup boundaries.
     * @paramLabel _
     * @paramLabel threadsPerThreadgroup
     */
    dispatchThreadgroups<MTLComputeCommandEncoder>(param1: Metal.MTLSize, threadsPerThreadgroup: Metal.MTLSize): void;
    /**
     * Encodes a dispatch call for a compute pass, using an indirect buffer that defines the size of a grid aligned to threadgroup boundaries.
     * @paramLabel indirectBuffer
     * @paramLabel indirectBufferOffset
     * @paramLabel threadsPerThreadgroup
     */
    dispatchThreadgroups<MTLComputeCommandEncoder>(indirectBuffer: Metal.MTLBuffer, indirectBufferOffset: Swift.Int, threadsPerThreadgroup: Metal.MTLSize): void;
    /**
     * Encodes a compute command using an arbitrarily sized grid.
     * @paramLabel _
     * @paramLabel threadsPerThreadgroup
     */
    dispatchThreads<MTLComputeCommandEncoder>(param1: Metal.MTLSize, threadsPerThreadgroup: Metal.MTLSize): void;
    /**
     * Tells the GPU to update the fence after all commands encoded by the compute command encoder have finished executing.
     * @paramLabel _
     */
    updateFence<MTLComputeCommandEncoder>(param1: Metal.MTLFence): void;
    /**
     * Tells the GPU to wait until the fence is updated before executing any commands encoded by the compute command encoder.
     * @paramLabel _
     */
    waitForFence<MTLComputeCommandEncoder>(param1: Metal.MTLFence): void;
    /**
     * Specifies that a resource in an argument buffer can be safely used by a compute pass.
     * @paramLabel _
     * @paramLabel usage
     */
    useResource<MTLComputeCommandEncoder>(param1: Metal.MTLResource, usage: Metal.MTLResourceUsage): void;
    /**
     * Specifies that a heap containing resources in an argument buffer can be safely used by a compute pass.
     * @paramLabel _
     */
    useHeap<MTLComputeCommandEncoder>(param1: Metal.MTLHeap): void;
    /**
     * Encodes a barrier so that changes to a set of resources made by commands encoded before the barrier are completed before further commands are executed.
     * @paramLabel scope
     */
    memoryBarrier<MTLComputeCommandEncoder>(scope: Metal.MTLBarrierScope): void;
    /**
     * Encodes a command to sample hardware counters at this point in the compute pass and store the samples into a counter sample buffer.
     * @paramLabel sampleBuffer
     * @paramLabel sampleIndex
     * @paramLabel barrier
     */
    sampleCounters<MTLComputeCommandEncoder>(sampleBuffer: Metal.MTLCounterSampleBuffer, sampleIndex: Swift.Int, barrier: Swift.Bool): void;
    /**
     * Specifies that an array of resources in an argument buffer can be safely used by a compute pass.
     * @paramLabel _
     * @paramLabel usage
     */
    useResources<MTLComputeCommandEncoder>(param1: Metal.MTLResource[], usage: Metal.MTLResourceUsage): void;
    /**
     * Specifies that an array of heaps containing resources in an argument buffer can be safely used by a compute pass.
     * @paramLabel _
     */
    useHeaps<MTLComputeCommandEncoder>(param1: Metal.MTLHeap[]): void;
    /**
     * Sets an array of buffers for the vertex function.
     * @paramLabel _
     * @paramLabel offsets
     * @paramLabel range
     */
    setBuffers<MTLComputeCommandEncoder>(param1: Metal.MTLBuffer[], offsets: Swift.Int[], range: Swift.Range<Swift.Int>): void;
    /**
     * Sets an array of textures for the compute function. 
     * @paramLabel _
     * @paramLabel range
     */
    setTextures<MTLComputeCommandEncoder>(param1: Metal.MTLTexture[], range: Swift.Range<Swift.Int>): void;
    /**
     * Sets multiple samplers for the compute function, specifying clamp values for the level of detail of each sampler.
     * @paramLabel _
     * @paramLabel range
     */
    setSamplerStates<MTLComputeCommandEncoder>(param1: Metal.MTLSamplerState[], range: Swift.Range<Swift.Int>): void;
    /**
     * Sets multiple samplers for the compute function, specifying clamp values for the level of detail of each sampler.
     * @paramLabel _
     * @paramLabel lodMinClamps
     * @paramLabel lodMaxClamps
     * @paramLabel range
     */
    setSamplerStates<MTLComputeCommandEncoder>(param1: Metal.MTLSamplerState[], lodMinClamps: Swift.Float[], lodMaxClamps: Swift.Float[], range: Swift.Range<Swift.Int>): void;
    /**
     * Encodes a barrier so that changes to a set of resources made by commands encoded before the barrier are completed before further commands are executed.
     * @paramLabel resources
     */
    memoryBarrier<MTLComputeCommandEncoder>(resources: Metal.MTLResource[]): void;
    /**
     * Encodes a command to execute commands in an indirect command buffer, specifying the range indirectly.
     * @paramLabel in
     * @paramLabel with
     */
    executeCommands<MTLComputeCommandEncoder>(_in: Metal.MTLIndirectCommandBuffer, _with: Foundation._NSRange): void;
    /**
     * Encodes a command to execute commands in an indirect command buffer, specifying the range indirectly.
     * @paramLabel in
     * @paramLabel indirectBuffer
     * @paramLabel indirectBufferOffset
     */
    executeCommands<MTLComputeCommandEncoder>(_in: Metal.MTLIndirectCommandBuffer, indirectBuffer: Metal.MTLBuffer, indirectBufferOffset: Swift.Int): void;
    /**
     * Encodes a command to execute commands in an indirect command buffer, specifying the range indirectly.
     * @paramLabel _
     * @paramLabel range
     */
    executeCommandsInBuffer<MTLComputeCommandEncoder>(param1: Metal.MTLIndirectCommandBuffer, range: Swift.Range<Swift.Int>): void;
    /**
     * Encodes a command to execute commands in an indirect command buffer, specifying the range indirectly.
     * @paramLabel _
     * @paramLabel indirectBuffer
     * @paramLabel offset
     */
    executeCommandsInBuffer<MTLComputeCommandEncoder>(param1: Metal.MTLIndirectCommandBuffer, indirectBuffer: Metal.MTLBuffer, offset: Swift.Int): void;
    /**
     * Sets an array of visible function tables for the compute function.
     * @paramLabel _
     * @paramLabel bufferRange
     */
    setVisibleFunctionTables<MTLComputeCommandEncoder>(param1: Metal.MTLVisibleFunctionTable[], bufferRange: Swift.Range<Swift.Int>): void;
    /**
     * Sets an array of intersection function tables for the compute function.
     * @paramLabel _
     * @paramLabel bufferRange
     */
    setIntersectionFunctionTables<MTLComputeCommandEncoder>(param1: Metal.MTLIntersectionFunctionTable[], bufferRange: Swift.Range<Swift.Int>): void;
}