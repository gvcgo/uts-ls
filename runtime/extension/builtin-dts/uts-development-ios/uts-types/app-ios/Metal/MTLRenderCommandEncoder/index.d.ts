import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * The object to use for encoding commands for a render pass.
 */
export interface MTLRenderCommandEncoder<MTLRenderCommandEncoder> extends MTLCommandEncoder, NSObjectProtocol{
    /**
     * Sets the current render pipeline state object.
     * @paramLabel _
     */
    setRenderPipelineState<MTLRenderCommandEncoder>(param1: Metal.MTLRenderPipelineState): void;
    /**
     * Sets a block of data for the vertex shader.
     * @paramLabel _
     * @paramLabel length
     * @paramLabel index
     */
    setVertexBytes<MTLRenderCommandEncoder>(param1: Swift.UnsafeRawPointer, length: Swift.Int, index: Swift.Int): void;
    /**
     * Sets a buffer for the vertex function. 
     * @paramLabel _
     * @paramLabel offset
     * @paramLabel index
     */
    setVertexBuffer<MTLRenderCommandEncoder>(param1: Metal.MTLBuffer, offset: Swift.Int, index: Swift.Int): void;
    /**
     * Sets where the data begins in a buffer already bound to the vertex shader.
     * @paramLabel _
     * @paramLabel index
     */
    setVertexBufferOffset<MTLRenderCommandEncoder>(param1: Swift.Int, index: Swift.Int): void;
    /**
     * Sets a texture for the vertex function.
     * @paramLabel _
     * @paramLabel index
     */
    setVertexTexture<MTLRenderCommandEncoder>(param1: Metal.MTLTexture, index: Swift.Int): void;
    /**
     * Sets a sampler for the vertex function, specifying clamp values for the level of detail.
     * @paramLabel _
     * @paramLabel index
     */
    setVertexSamplerState<MTLRenderCommandEncoder>(param1: Metal.MTLSamplerState, index: Swift.Int): void;
    /**
     * Sets a sampler for the vertex function, specifying clamp values for the level of detail.
     * @paramLabel _
     * @paramLabel lodMinClamp
     * @paramLabel lodMaxClamp
     * @paramLabel index
     */
    setVertexSamplerState<MTLRenderCommandEncoder>(param1: Metal.MTLSamplerState, lodMinClamp: Swift.Float, lodMaxClamp: Swift.Float, index: Swift.Int): void;
    /**
     * Sets a visible function table for the vertex function.
     * @paramLabel _
     * @paramLabel bufferIndex
     */
    setVertexVisibleFunctionTable<MTLRenderCommandEncoder>(param1: Metal.MTLVisibleFunctionTable, bufferIndex: Swift.Int): void;
    /**
     * Sets a intersection function table for the vertex function.
     * @paramLabel _
     * @paramLabel bufferIndex
     */
    setVertexIntersectionFunctionTable<MTLRenderCommandEncoder>(param1: Metal.MTLIntersectionFunctionTable, bufferIndex: Swift.Int): void;
    /**
     * Sets an acceleration structure for the vertex function.
     * @paramLabel _
     * @paramLabel bufferIndex
     */
    setVertexAccelerationStructure<MTLRenderCommandEncoder>(param1: Metal.MTLAccelerationStructure, bufferIndex: Swift.Int): void;
    /**
     * Sets the viewport used for transformations and clipping.
     * @paramLabel _
     */
    setViewport<MTLRenderCommandEncoder>(param1: Metal.MTLViewport): void;
    /**
     * Sets the winding order of front-facing primitives.
     * @paramLabel _
     */
    setFrontFacing<MTLRenderCommandEncoder>(param1: Metal.MTLWinding): void;
    /**
     * Sets the number of output vertices for each input vertex, along with offsets into the layer and viewport lists.
     * @paramLabel _
     * @paramLabel viewMappings
     */
    setVertexAmplificationCount<MTLRenderCommandEncoder>(param1: Swift.Int, viewMappings: Swift.UnsafePointer<Metal.MTLVertexAmplificationViewMapping>): void;
    /**
     * Specifies whether to cull primitives when front- or back-facing.
     * @paramLabel _
     */
    setCullMode<MTLRenderCommandEncoder>(param1: Metal.MTLCullMode): void;
    /**
     * Controls what is done with fragments outside of the near or far planes.
     * @paramLabel _
     */
    setDepthClipMode<MTLRenderCommandEncoder>(param1: Metal.MTLDepthClipMode): void;
    /**
     * Adjusts the depth values from fragment functions by a scaling factor and a scaling bias, clamping the bias to a maximum amount.
     * @paramLabel _
     * @paramLabel slopeScale
     * @paramLabel clamp
     */
    setDepthBias<MTLRenderCommandEncoder>(param1: Swift.Float, slopeScale: Swift.Float, clamp: Swift.Float): void;
    /**
     * Sets the scissor rectangle for a fragment scissor test.
     * @paramLabel _
     */
    setScissorRect<MTLRenderCommandEncoder>(param1: Metal.MTLScissorRect): void;
    /**
     * Sets how to rasterize triangle and triangle strip primitives.
     * @paramLabel _
     */
    setTriangleFillMode<MTLRenderCommandEncoder>(param1: Metal.MTLTriangleFillMode): void;
    /**
     * Sets a block of data for the fragment shader.
     * @paramLabel _
     * @paramLabel length
     * @paramLabel index
     */
    setFragmentBytes<MTLRenderCommandEncoder>(param1: Swift.UnsafeRawPointer, length: Swift.Int, index: Swift.Int): void;
    /**
     * Sets a buffer for the fragment function.
     * @paramLabel _
     * @paramLabel offset
     * @paramLabel index
     */
    setFragmentBuffer<MTLRenderCommandEncoder>(param1: Metal.MTLBuffer, offset: Swift.Int, index: Swift.Int): void;
    /**
     * Sets where the data begins in a buffer already bound to the fragment shader.
     * @paramLabel _
     * @paramLabel index
     */
    setFragmentBufferOffset<MTLRenderCommandEncoder>(param1: Swift.Int, index: Swift.Int): void;
    /**
     * Sets a texture for the fragment function at an index in the texture argument table.
     * @paramLabel _
     * @paramLabel index
     */
    setFragmentTexture<MTLRenderCommandEncoder>(param1: Metal.MTLTexture, index: Swift.Int): void;
    /**
     * Sets a sampler state for the fragment function at an index in the sampler state argument table, specifying clamp values for the minimum and maximum level of detail.
     * @paramLabel _
     * @paramLabel index
     */
    setFragmentSamplerState<MTLRenderCommandEncoder>(param1: Metal.MTLSamplerState, index: Swift.Int): void;
    /**
     * Sets a sampler state for the fragment function at an index in the sampler state argument table, specifying clamp values for the minimum and maximum level of detail.
     * @paramLabel _
     * @paramLabel lodMinClamp
     * @paramLabel lodMaxClamp
     * @paramLabel index
     */
    setFragmentSamplerState<MTLRenderCommandEncoder>(param1: Metal.MTLSamplerState, lodMinClamp: Swift.Float, lodMaxClamp: Swift.Float, index: Swift.Int): void;
    /**
     * Sets a visible function table for the fragment function.
     * @paramLabel _
     * @paramLabel bufferIndex
     */
    setFragmentVisibleFunctionTable<MTLRenderCommandEncoder>(param1: Metal.MTLVisibleFunctionTable, bufferIndex: Swift.Int): void;
    /**
     * Sets a intersection function table for the fragment function.
     * @paramLabel _
     * @paramLabel bufferIndex
     */
    setFragmentIntersectionFunctionTable<MTLRenderCommandEncoder>(param1: Metal.MTLIntersectionFunctionTable, bufferIndex: Swift.Int): void;
    /**
     * Sets an acceleration structure for the fragment function.
     * @paramLabel _
     * @paramLabel bufferIndex
     */
    setFragmentAccelerationStructure<MTLRenderCommandEncoder>(param1: Metal.MTLAccelerationStructure, bufferIndex: Swift.Int): void;
    /**
     * Specifies the constant blend color and alpha values.
     * @paramLabel red
     * @paramLabel green
     * @paramLabel blue
     * @paramLabel alpha
     */
    setBlendColor<MTLRenderCommandEncoder>(red: Swift.Float, green: Swift.Float, blue: Swift.Float, alpha: Swift.Float): void;
    /**
     * Sets the depth and stencil test state.
     * @paramLabel _
     */
    setDepthStencilState<MTLRenderCommandEncoder>(param1: Metal.MTLDepthStencilState): void;
    /**
     * Sets a stencil reference value for both front and back stencil comparison tests.
     * @paramLabel _
     */
    setStencilReferenceValue<MTLRenderCommandEncoder>(param1: Swift.UInt32): void;
    /**
     * Sets the stencil reference values for front and back stencil comparison tests.
     * @paramLabel front
     * @paramLabel back
     */
    setStencilReferenceValues<MTLRenderCommandEncoder>(front: Swift.UInt32, back: Swift.UInt32): void;
    /**
     * Configures which visibility test the GPU executes and the destination for any results it generates.
     * @paramLabel _
     * @paramLabel offset
     */
    setVisibilityResultMode<MTLRenderCommandEncoder>(param1: Metal.MTLVisibilityResultMode, offset: Swift.Int): void;
    /**
     * Specifies a store action for a color attachment.
     * @paramLabel _
     * @paramLabel index
     */
    setColorStoreAction<MTLRenderCommandEncoder>(param1: Metal.MTLStoreAction, index: Swift.Int): void;
    /**
     * Specifies the depth store action for the depth attachment.
     * @paramLabel _
     */
    setDepthStoreAction<MTLRenderCommandEncoder>(param1: Metal.MTLStoreAction): void;
    /**
     * Specifies the stencil store action for the stencil attachment.
     * @paramLabel _
     */
    setStencilStoreAction<MTLRenderCommandEncoder>(param1: Metal.MTLStoreAction): void;
    /**
     * Specifies store action options for a color attachment.
     * @paramLabel _
     * @paramLabel index
     */
    setColorStoreActionOptions<MTLRenderCommandEncoder>(param1: Metal.MTLStoreActionOptions, index: Swift.Int): void;
    /**
     * Specifies store action options for the depth attachment.
     * @paramLabel _
     */
    setDepthStoreActionOptions<MTLRenderCommandEncoder>(param1: Metal.MTLStoreActionOptions): void;
    /**
     * Specifies store action options for the stencil attachment.
     * @paramLabel _
     */
    setStencilStoreActionOptions<MTLRenderCommandEncoder>(param1: Metal.MTLStoreActionOptions): void;
    /**
     * @paramLabel _
     * @paramLabel length
     * @paramLabel index
     */
    setObjectBytes<MTLRenderCommandEncoder>(param1: Swift.UnsafeRawPointer, length: Swift.Int, index: Swift.Int): void;
    /**
     * @paramLabel _
     * @paramLabel offset
     * @paramLabel index
     */
    setObjectBuffer<MTLRenderCommandEncoder>(param1: Metal.MTLBuffer, offset: Swift.Int, index: Swift.Int): void;
    /**
     * @paramLabel _
     * @paramLabel index
     */
    setObjectBufferOffset<MTLRenderCommandEncoder>(param1: Swift.Int, index: Swift.Int): void;
    /**
     * @paramLabel _
     * @paramLabel index
     */
    setObjectTexture<MTLRenderCommandEncoder>(param1: Metal.MTLTexture, index: Swift.Int): void;
    /**
     * @paramLabel _
     * @paramLabel index
     */
    setObjectSamplerState<MTLRenderCommandEncoder>(param1: Metal.MTLSamplerState, index: Swift.Int): void;
    /**
     * @paramLabel _
     * @paramLabel lodMinClamp
     * @paramLabel lodMaxClamp
     * @paramLabel index
     */
    setObjectSamplerState<MTLRenderCommandEncoder>(param1: Metal.MTLSamplerState, lodMinClamp: Swift.Float, lodMaxClamp: Swift.Float, index: Swift.Int): void;
    /**
     * @paramLabel _
     * @paramLabel index
     */
    setObjectThreadgroupMemoryLength<MTLRenderCommandEncoder>(param1: Swift.Int, index: Swift.Int): void;
    /**
     * @paramLabel _
     * @paramLabel length
     * @paramLabel index
     */
    setMeshBytes<MTLRenderCommandEncoder>(param1: Swift.UnsafeRawPointer, length: Swift.Int, index: Swift.Int): void;
    /**
     * @paramLabel _
     * @paramLabel offset
     * @paramLabel index
     */
    setMeshBuffer<MTLRenderCommandEncoder>(param1: Metal.MTLBuffer, offset: Swift.Int, index: Swift.Int): void;
    /**
     * @paramLabel _
     * @paramLabel index
     */
    setMeshBufferOffset<MTLRenderCommandEncoder>(param1: Swift.Int, index: Swift.Int): void;
    /**
     * @paramLabel _
     * @paramLabel index
     */
    setMeshTexture<MTLRenderCommandEncoder>(param1: Metal.MTLTexture, index: Swift.Int): void;
    /**
     * @paramLabel _
     * @paramLabel index
     */
    setMeshSamplerState<MTLRenderCommandEncoder>(param1: Metal.MTLSamplerState, index: Swift.Int): void;
    /**
     * @paramLabel _
     * @paramLabel lodMinClamp
     * @paramLabel lodMaxClamp
     * @paramLabel index
     */
    setMeshSamplerState<MTLRenderCommandEncoder>(param1: Metal.MTLSamplerState, lodMinClamp: Swift.Float, lodMaxClamp: Swift.Float, index: Swift.Int): void;
    /**
     * @paramLabel _
     * @paramLabel threadsPerObjectThreadgroup
     * @paramLabel threadsPerMeshThreadgroup
     */
    drawMeshThreadgroups<MTLRenderCommandEncoder>(param1: Metal.MTLSize, threadsPerObjectThreadgroup: Metal.MTLSize, threadsPerMeshThreadgroup: Metal.MTLSize): void;
    /**
     * @paramLabel _
     * @paramLabel threadsPerObjectThreadgroup
     * @paramLabel threadsPerMeshThreadgroup
     */
    drawMeshThreads<MTLRenderCommandEncoder>(param1: Metal.MTLSize, threadsPerObjectThreadgroup: Metal.MTLSize, threadsPerMeshThreadgroup: Metal.MTLSize): void;
    /**
     * @paramLabel indirectBuffer
     * @paramLabel indirectBufferOffset
     * @paramLabel threadsPerObjectThreadgroup
     * @paramLabel threadsPerMeshThreadgroup
     */
    drawMeshThreadgroups<MTLRenderCommandEncoder>(indirectBuffer: Metal.MTLBuffer, indirectBufferOffset: Swift.Int, threadsPerObjectThreadgroup: Metal.MTLSize, threadsPerMeshThreadgroup: Metal.MTLSize): void;
    /**
     * Encodes a command to render a number of instances of primitives using vertex data in contiguous array elements, starting from a base instance.
     * @paramLabel type
     * @paramLabel vertexStart
     * @paramLabel vertexCount
     * @paramLabel instanceCount
     */
    drawPrimitives<MTLRenderCommandEncoder>(type: Metal.MTLPrimitiveType, vertexStart: Swift.Int, vertexCount: Swift.Int, instanceCount: Swift.Int): void;
    /**
     * Encodes a command to render a number of instances of primitives using vertex data in contiguous array elements, starting from a base instance.
     * @paramLabel type
     * @paramLabel vertexStart
     * @paramLabel vertexCount
     */
    drawPrimitives<MTLRenderCommandEncoder>(type: Metal.MTLPrimitiveType, vertexStart: Swift.Int, vertexCount: Swift.Int): void;
    /**
     * Encodes a command to render a number of instances of primitives using index data in contiguous array elements, starting from the base vertex of a base instance.
     * @paramLabel type
     * @paramLabel indexCount
     * @paramLabel indexType
     * @paramLabel indexBuffer
     * @paramLabel indexBufferOffset
     * @paramLabel instanceCount
     */
    drawIndexedPrimitives<MTLRenderCommandEncoder>(type: Metal.MTLPrimitiveType, indexCount: Swift.Int, indexType: Metal.MTLIndexType, indexBuffer: Metal.MTLBuffer, indexBufferOffset: Swift.Int, instanceCount: Swift.Int): void;
    /**
     * Encodes a command to render a number of instances of primitives using index data in contiguous array elements, starting from the base vertex of a base instance.
     * @paramLabel type
     * @paramLabel indexCount
     * @paramLabel indexType
     * @paramLabel indexBuffer
     * @paramLabel indexBufferOffset
     */
    drawIndexedPrimitives<MTLRenderCommandEncoder>(type: Metal.MTLPrimitiveType, indexCount: Swift.Int, indexType: Metal.MTLIndexType, indexBuffer: Metal.MTLBuffer, indexBufferOffset: Swift.Int): void;
    /**
     * Encodes a command to render a number of instances of primitives using vertex data in contiguous array elements, starting from a base instance.
     * @paramLabel type
     * @paramLabel vertexStart
     * @paramLabel vertexCount
     * @paramLabel instanceCount
     * @paramLabel baseInstance
     */
    drawPrimitives<MTLRenderCommandEncoder>(type: Metal.MTLPrimitiveType, vertexStart: Swift.Int, vertexCount: Swift.Int, instanceCount: Swift.Int, baseInstance: Swift.Int): void;
    /**
     * Encodes a command to render a number of instances of primitives using index data in contiguous array elements, starting from the base vertex of a base instance.
     * @paramLabel type
     * @paramLabel indexCount
     * @paramLabel indexType
     * @paramLabel indexBuffer
     * @paramLabel indexBufferOffset
     * @paramLabel instanceCount
     * @paramLabel baseVertex
     * @paramLabel baseInstance
     */
    drawIndexedPrimitives<MTLRenderCommandEncoder>(type: Metal.MTLPrimitiveType, indexCount: Swift.Int, indexType: Metal.MTLIndexType, indexBuffer: Metal.MTLBuffer, indexBufferOffset: Swift.Int, instanceCount: Swift.Int, baseVertex: Swift.Int, baseInstance: Swift.Int): void;
    /**
     * Encodes a command to render a number of instances of primitives using vertex data in contiguous array elements, starting from a base instance.
     * @paramLabel type
     * @paramLabel indirectBuffer
     * @paramLabel indirectBufferOffset
     */
    drawPrimitives<MTLRenderCommandEncoder>(type: Metal.MTLPrimitiveType, indirectBuffer: Metal.MTLBuffer, indirectBufferOffset: Swift.Int): void;
    /**
     * Encodes a command to render a number of instances of primitives using index data in contiguous array elements, starting from the base vertex of a base instance.
     * @paramLabel type
     * @paramLabel indexType
     * @paramLabel indexBuffer
     * @paramLabel indexBufferOffset
     * @paramLabel indirectBuffer
     * @paramLabel indirectBufferOffset
     */
    drawIndexedPrimitives<MTLRenderCommandEncoder>(type: Metal.MTLPrimitiveType, indexType: Metal.MTLIndexType, indexBuffer: Metal.MTLBuffer, indexBufferOffset: Swift.Int, indirectBuffer: Metal.MTLBuffer, indirectBufferOffset: Swift.Int): void;
    /**
     * Updates the given fence to capture all GPU work enqueued by the command encoder up to the given render stage.
     * @paramLabel _
     * @paramLabel after
     */
    updateFence<MTLRenderCommandEncoder>(param1: Metal.MTLFence, after: Metal.MTLRenderStages): void;
    /**
     * Prevents further GPU work to be enqueued by the command encoder until the given fence is reached for the given render stage.
     * @paramLabel _
     * @paramLabel before
     */
    waitForFence<MTLRenderCommandEncoder>(param1: Metal.MTLFence, before: Metal.MTLRenderStages): void;
    /**
     * Sets the per-patch tessellation factors buffer for the tessellator.
     * @paramLabel _
     * @paramLabel offset
     * @paramLabel instanceStride
     */
    setTessellationFactorBuffer<MTLRenderCommandEncoder>(param1: Metal.MTLBuffer, offset: Swift.Int, instanceStride: Swift.Int): void;
    /**
     * Sets the scale factor applied to the per-patch tessellation factors.
     * @paramLabel _
     */
    setTessellationFactorScale<MTLRenderCommandEncoder>(param1: Swift.Float): void;
    /**
     * Encodes a command to render a number of instances of tessellated patches, using an indirect buffer.
     * @paramLabel numberOfPatchControlPoints
     * @paramLabel patchStart
     * @paramLabel patchCount
     * @paramLabel patchIndexBuffer
     * @paramLabel patchIndexBufferOffset
     * @paramLabel instanceCount
     * @paramLabel baseInstance
     */
    drawPatches<MTLRenderCommandEncoder>(numberOfPatchControlPoints: Swift.Int, patchStart: Swift.Int, patchCount: Swift.Int, patchIndexBuffer: Metal.MTLBuffer, patchIndexBufferOffset: Swift.Int, instanceCount: Swift.Int, baseInstance: Swift.Int): void;
    /**
     * Encodes a command to render a number of instances of tessellated patches, using an indirect buffer.
     * @paramLabel numberOfPatchControlPoints
     * @paramLabel patchIndexBuffer
     * @paramLabel patchIndexBufferOffset
     * @paramLabel indirectBuffer
     * @paramLabel indirectBufferOffset
     */
    drawPatches<MTLRenderCommandEncoder>(numberOfPatchControlPoints: Swift.Int, patchIndexBuffer: Metal.MTLBuffer, patchIndexBufferOffset: Swift.Int, indirectBuffer: Metal.MTLBuffer, indirectBufferOffset: Swift.Int): void;
    /**
     * Encodes a command to render a number of instances of tessellated patches, using a control point index buffer and an indirect buffer.
     * @paramLabel numberOfPatchControlPoints
     * @paramLabel patchStart
     * @paramLabel patchCount
     * @paramLabel patchIndexBuffer
     * @paramLabel patchIndexBufferOffset
     * @paramLabel controlPointIndexBuffer
     * @paramLabel controlPointIndexBufferOffset
     * @paramLabel instanceCount
     * @paramLabel baseInstance
     */
    drawIndexedPatches<MTLRenderCommandEncoder>(numberOfPatchControlPoints: Swift.Int, patchStart: Swift.Int, patchCount: Swift.Int, patchIndexBuffer: Metal.MTLBuffer, patchIndexBufferOffset: Swift.Int, controlPointIndexBuffer: Metal.MTLBuffer, controlPointIndexBufferOffset: Swift.Int, instanceCount: Swift.Int, baseInstance: Swift.Int): void;
    /**
     * Encodes a command to render a number of instances of tessellated patches, using a control point index buffer and an indirect buffer.
     * @paramLabel numberOfPatchControlPoints
     * @paramLabel patchIndexBuffer
     * @paramLabel patchIndexBufferOffset
     * @paramLabel controlPointIndexBuffer
     * @paramLabel controlPointIndexBufferOffset
     * @paramLabel indirectBuffer
     * @paramLabel indirectBufferOffset
     */
    drawIndexedPatches<MTLRenderCommandEncoder>(numberOfPatchControlPoints: Swift.Int, patchIndexBuffer: Metal.MTLBuffer, patchIndexBufferOffset: Swift.Int, controlPointIndexBuffer: Metal.MTLBuffer, controlPointIndexBufferOffset: Swift.Int, indirectBuffer: Metal.MTLBuffer, indirectBufferOffset: Swift.Int): void;
    /**
     * The width of the tile, in pixels, for this render pass.
     */
    tileWidth: Swift.Int
    /**
     * The height of the tile, in pixels, for this render pass.
     */
    tileHeight: Swift.Int
    /**
     * Sets a block of data for the tile function at an index in the buffer argument table.
     * @paramLabel _
     * @paramLabel length
     * @paramLabel index
     */
    setTileBytes<MTLRenderCommandEncoder>(param1: Swift.UnsafeRawPointer, length: Swift.Int, index: Swift.Int): void;
    /**
     * Sets a buffer for the tile function at an index in the buffer argument table. 
     * @paramLabel _
     * @paramLabel offset
     * @paramLabel index
     */
    setTileBuffer<MTLRenderCommandEncoder>(param1: Metal.MTLBuffer, offset: Swift.Int, index: Swift.Int): void;
    /**
     * Sets an offset specifying the start of the data for a buffer already bound to the tile function.
     * @paramLabel _
     * @paramLabel index
     */
    setTileBufferOffset<MTLRenderCommandEncoder>(param1: Swift.Int, index: Swift.Int): void;
    /**
     * Sets a texture for the tile function at an index in the texture argument table.
     * @paramLabel _
     * @paramLabel index
     */
    setTileTexture<MTLRenderCommandEncoder>(param1: Metal.MTLTexture, index: Swift.Int): void;
    /**
     * Sets a sampler state for the tile function at an index in the sampler state argument table, specifying clamp values for the level of detail.
     * @paramLabel _
     * @paramLabel index
     */
    setTileSamplerState<MTLRenderCommandEncoder>(param1: Metal.MTLSamplerState, index: Swift.Int): void;
    /**
     * Sets a sampler state for the tile function at an index in the sampler state argument table, specifying clamp values for the level of detail.
     * @paramLabel _
     * @paramLabel lodMinClamp
     * @paramLabel lodMaxClamp
     * @paramLabel index
     */
    setTileSamplerState<MTLRenderCommandEncoder>(param1: Metal.MTLSamplerState, lodMinClamp: Swift.Float, lodMaxClamp: Swift.Float, index: Swift.Int): void;
    /**
     * Sets a visible function table for the tile function.
     * @paramLabel _
     * @paramLabel bufferIndex
     */
    setTileVisibleFunctionTable<MTLRenderCommandEncoder>(param1: Metal.MTLVisibleFunctionTable, bufferIndex: Swift.Int): void;
    /**
     * Sets a intersection function table for the tile function.
     * @paramLabel _
     * @paramLabel bufferIndex
     */
    setTileIntersectionFunctionTable<MTLRenderCommandEncoder>(param1: Metal.MTLIntersectionFunctionTable, bufferIndex: Swift.Int): void;
    /**
     * Sets an acceleration structure for the tile function.
     * @paramLabel _
     * @paramLabel bufferIndex
     */
    setTileAccelerationStructure<MTLRenderCommandEncoder>(param1: Metal.MTLAccelerationStructure, bufferIndex: Swift.Int): void;
    /**
     * Encodes a dispatch call to perform a midrender compute operation.
     * @paramLabel _
     */
    dispatchThreadsPerTile<MTLRenderCommandEncoder>(param1: Metal.MTLSize): void;
    /**
     * Sets the size of a threadgroup memory buffer for the tile function at an index in the argument table.
     * @paramLabel _
     * @paramLabel offset
     * @paramLabel index
     */
    setThreadgroupMemoryLength<MTLRenderCommandEncoder>(param1: Swift.Int, offset: Swift.Int, index: Swift.Int): void;
    /**
     * Adds an untracked resource to the render pass.
     * @paramLabel _
     * @paramLabel usage
     */
    useResource<MTLRenderCommandEncoder>(param1: Metal.MTLResource, usage: Metal.MTLResourceUsage): void;
    /**
     * Adds an untracked resource to the render pass.
     * @paramLabel _
     * @paramLabel usage
     * @paramLabel stages
     */
    useResource<MTLRenderCommandEncoder>(param1: Metal.MTLResource, usage: Metal.MTLResourceUsage, stages: Metal.MTLRenderStages): void;
    /**
     * Adds the resources in a heap to the render pass.
     * @paramLabel _
     */
    useHeap<MTLRenderCommandEncoder>(param1: Metal.MTLHeap): void;
    /**
     * Adds the resources in a heap to the render pass.
     * @paramLabel _
     * @paramLabel stages
     */
    useHeap<MTLRenderCommandEncoder>(param1: Metal.MTLHeap, stages: Metal.MTLRenderStages): void;
    /**
     * Encodes a barrier so that data written to memory by commands encoded before the barrier is available to commands encoded after the barrier.
     * @paramLabel scope
     * @paramLabel after
     * @paramLabel before
     */
    memoryBarrier<MTLRenderCommandEncoder>(scope: Metal.MTLBarrierScope, after: Metal.MTLRenderStages, before: Metal.MTLRenderStages): void;
    /**
     * Encodes a command to sample hardware counters at this point in the render pass and store the samples into a counter sample buffer.
     * @paramLabel sampleBuffer
     * @paramLabel sampleIndex
     * @paramLabel barrier
     */
    sampleCounters<MTLRenderCommandEncoder>(sampleBuffer: Metal.MTLCounterSampleBuffer, sampleIndex: Swift.Int, barrier: Swift.Bool): void;
    /**
     * Adds an array of untracked resources to the render pass.
     * @paramLabel _
     * @paramLabel usage
     */
    useResources<MTLRenderCommandEncoder>(param1: Metal.MTLResource[], usage: Metal.MTLResourceUsage): void;
    /**
     * Adds the resources in an array of heaps to the render pass.
     * @paramLabel _
     */
    useHeaps<MTLRenderCommandEncoder>(param1: Metal.MTLHeap[]): void;
    /**
     * Adds an array of untracked resources to the render pass.
     * @paramLabel _
     * @paramLabel usage
     * @paramLabel stages
     */
    useResources<MTLRenderCommandEncoder>(param1: Metal.MTLResource[], usage: Metal.MTLResourceUsage, stages: Metal.MTLRenderStages): void;
    /**
     * Adds the resources in an array of heaps to the render pass.
     * @paramLabel _
     * @paramLabel stages
     */
    useHeaps<MTLRenderCommandEncoder>(param1: Metal.MTLHeap[], stages: Metal.MTLRenderStages): void;
    /**
     * Adds the resources in an array of heaps to the render pass, specifying which render stages need them.
     * @paramLabel _
     * @paramLabel usage
     * @paramLabel stages
     */
    use<MTLRenderCommandEncoder>(param1: Metal.MTLResource, usage: Metal.MTLResourceUsage, stages: Metal.MTLRenderStages): void;
    /**
     * Adds the resources in an array of heaps to the render pass, specifying which render stages need them.
     * @paramLabel _
     * @paramLabel count
     * @paramLabel usage
     * @paramLabel stages
     */
    use<MTLRenderCommandEncoder>(param1: Swift.UnsafePointer<Metal.MTLResource>, count: Swift.Int, usage: Metal.MTLResourceUsage, stages: Metal.MTLRenderStages): void;
    /**
     * Adds the resources in an array of heaps to the render pass, specifying which render stages need them.
     * @paramLabel _
     * @paramLabel stages
     */
    use<MTLRenderCommandEncoder>(param1: Metal.MTLHeap, stages: Metal.MTLRenderStages): void;
    /**
     * Adds the resources in an array of heaps to the render pass, specifying which render stages need them.
     * @paramLabel _
     * @paramLabel count
     * @paramLabel stages
     */
    use<MTLRenderCommandEncoder>(param1: Swift.UnsafePointer<Metal.MTLHeap>, count: Swift.Int, stages: Metal.MTLRenderStages): void;
    /**
     * Sets an array of viewports.
     * @paramLabel _
     */
    setViewports<MTLRenderCommandEncoder>(param1: Metal.MTLViewport[]): void;
    /**
     * Sets an array of scissor rectangles.
     * @paramLabel _
     */
    setScissorRects<MTLRenderCommandEncoder>(param1: Metal.MTLScissorRect[]): void;
    /**
     * Sets an array of buffers for the vertex function.
     * @paramLabel _
     * @paramLabel offsets
     * @paramLabel range
     */
    setVertexBuffers<MTLRenderCommandEncoder>(param1: Metal.MTLBuffer[], offsets: Swift.Int[], range: Swift.Range<Swift.Int>): void;
    /**
     * Sets an array of textures for the vertex function.
     * @paramLabel _
     * @paramLabel range
     */
    setVertexTextures<MTLRenderCommandEncoder>(param1: Metal.MTLTexture[], range: Swift.Range<Swift.Int>): void;
    /**
     * Sets a sampler state for the vertex function in a range of indices in the sampler state argument table, with clamp values for the level of detail.
     * @paramLabel _
     * @paramLabel range
     */
    setVertexSamplerStates<MTLRenderCommandEncoder>(param1: Metal.MTLSamplerState[], range: Swift.Range<Swift.Int>): void;
    /**
     * Sets a sampler state for the vertex function in a range of indices in the sampler state argument table, with clamp values for the level of detail.
     * @paramLabel _
     * @paramLabel lodMinClamps
     * @paramLabel lodMaxClamps
     * @paramLabel range
     */
    setVertexSamplerStates<MTLRenderCommandEncoder>(param1: Metal.MTLSamplerState[], lodMinClamps: Swift.Float[], lodMaxClamps: Swift.Float[], range: Swift.Range<Swift.Int>): void;
    /**
     * Sets an array of buffers for the fragment function in a range of indices in the buffer argument table.
     * @paramLabel _
     * @paramLabel offsets
     * @paramLabel range
     */
    setFragmentBuffers<MTLRenderCommandEncoder>(param1: Metal.MTLBuffer[], offsets: Swift.Int[], range: Swift.Range<Swift.Int>): void;
    /**
     * Sets an array of textures for the fragment function in a range of indices in the texture argument table. 
     * @paramLabel _
     * @paramLabel range
     */
    setFragmentTextures<MTLRenderCommandEncoder>(param1: Metal.MTLTexture[], range: Swift.Range<Swift.Int>): void;
    /**
     * Sets an array of sampler states for the fragment shader function in a range of indices in the sampler state argument table. 
     * @paramLabel _
     * @paramLabel range
     */
    setFragmentSamplerStates<MTLRenderCommandEncoder>(param1: Metal.MTLSamplerState[], range: Swift.Range<Swift.Int>): void;
    /**
     * Sets an array of sampler states for the fragment shader function in a range of indices in the sampler state argument table. 
     * @paramLabel _
     * @paramLabel lodMinClamps
     * @paramLabel lodMaxClamps
     * @paramLabel range
     */
    setFragmentSamplerStates<MTLRenderCommandEncoder>(param1: Metal.MTLSamplerState[], lodMinClamps: Swift.Float[], lodMaxClamps: Swift.Float[], range: Swift.Range<Swift.Int>): void;
    /**
     * Sets an array of buffers for the tile function in a range of indices in the buffer argument table. 
     * @paramLabel _
     * @paramLabel offsets
     * @paramLabel range
     */
    setTileBuffers<MTLRenderCommandEncoder>(param1: Metal.MTLBuffer[], offsets: Swift.Int[], range: Swift.Range<Swift.Int>): void;
    /**
     * Sets an array of textures for the tile function in a range of indices in the texture argument table. 
     * @paramLabel _
     * @paramLabel range
     */
    setTileTextures<MTLRenderCommandEncoder>(param1: Metal.MTLTexture[], range: Swift.Range<Swift.Int>): void;
    /**
     * Sets a sampler state for the tile function in a range of indices in the sampler state argument table, specifying clamp values for the level of detail.
     * @paramLabel _
     * @paramLabel range
     */
    setTileSamplerStates<MTLRenderCommandEncoder>(param1: Metal.MTLSamplerState[], range: Swift.Range<Swift.Int>): void;
    /**
     * Sets a sampler state for the tile function in a range of indices in the sampler state argument table, specifying clamp values for the level of detail.
     * @paramLabel _
     * @paramLabel lodMinClamps
     * @paramLabel lodMaxClamps
     * @paramLabel range
     */
    setTileSamplerStates<MTLRenderCommandEncoder>(param1: Metal.MTLSamplerState[], lodMinClamps: Swift.Float[], lodMaxClamps: Swift.Float[], range: Swift.Range<Swift.Int>): void;
    /**
     * @paramLabel _
     * @paramLabel offsets
     * @paramLabel range
     */
    setObjectBuffers<MTLRenderCommandEncoder>(param1: Metal.MTLBuffer[], offsets: Swift.Int[], range: Swift.Range<Swift.Int>): void;
    /**
     * @paramLabel _
     * @paramLabel range
     */
    setObjectTextures<MTLRenderCommandEncoder>(param1: Metal.MTLTexture[], range: Swift.Range<Swift.Int>): void;
    /**
     * @paramLabel _
     * @paramLabel range
     */
    setObjectSamplerStates<MTLRenderCommandEncoder>(param1: Metal.MTLSamplerState[], range: Swift.Range<Swift.Int>): void;
    /**
     * @paramLabel _
     * @paramLabel lodMinClamps
     * @paramLabel lodMaxClamps
     * @paramLabel range
     */
    setObjectSamplerStates<MTLRenderCommandEncoder>(param1: Metal.MTLSamplerState[], lodMinClamps: Swift.Float[], lodMaxClamps: Swift.Float[], range: Swift.Range<Swift.Int>): void;
    /**
     * @paramLabel _
     * @paramLabel offsets
     * @paramLabel range
     */
    setMeshBuffers<MTLRenderCommandEncoder>(param1: Metal.MTLBuffer[], offsets: Swift.Int[], range: Swift.Range<Swift.Int>): void;
    /**
     * @paramLabel _
     * @paramLabel range
     */
    setMeshTextures<MTLRenderCommandEncoder>(param1: Metal.MTLTexture[], range: Swift.Range<Swift.Int>): void;
    /**
     * @paramLabel _
     * @paramLabel range
     */
    setMeshSamplerStates<MTLRenderCommandEncoder>(param1: Metal.MTLSamplerState[], range: Swift.Range<Swift.Int>): void;
    /**
     * @paramLabel _
     * @paramLabel lodMinClamps
     * @paramLabel lodMaxClamps
     * @paramLabel range
     */
    setMeshSamplerStates<MTLRenderCommandEncoder>(param1: Metal.MTLSamplerState[], lodMinClamps: Swift.Float[], lodMaxClamps: Swift.Float[], range: Swift.Range<Swift.Int>): void;
    /**
     * Encodes a barrier so that data written to memory by commands encoded before the barrier is available to commands encoded after the barrier.
     * @paramLabel resources
     * @paramLabel after
     * @paramLabel before
     */
    memoryBarrier<MTLRenderCommandEncoder>(resources: Metal.MTLResource[], after: Metal.MTLRenderStages, before: Metal.MTLRenderStages): void;
    /**
     * Encodes a command to execute commands in an indirect command buffer, specifying the range indirectly.
     * @paramLabel _
     * @paramLabel range
     */
    executeCommandsInBuffer<MTLRenderCommandEncoder>(param1: Metal.MTLIndirectCommandBuffer, range: Swift.Range<Swift.Int>): void;
    /**
     * Encodes a command to execute commands in an indirect command buffer, specifying the range indirectly.
     * @paramLabel _
     * @paramLabel indirectBuffer
     * @paramLabel offset
     */
    executeCommandsInBuffer<MTLRenderCommandEncoder>(param1: Metal.MTLIndirectCommandBuffer, indirectBuffer: Metal.MTLBuffer, offset: Swift.Int): void;
    /**
     * @paramLabel _
     * @paramLabel bufferRange
     */
    setVertexVisibleFunctionTables<MTLRenderCommandEncoder>(param1: Metal.MTLVisibleFunctionTable[], bufferRange: Swift.Range<Swift.Int>): void;
    /**
     * @paramLabel _
     * @paramLabel bufferRange
     */
    setFragmentVisibleFunctionTables<MTLRenderCommandEncoder>(param1: Metal.MTLVisibleFunctionTable[], bufferRange: Swift.Range<Swift.Int>): void;
    /**
     * @paramLabel _
     * @paramLabel bufferRange
     */
    setTileVisibleFunctionTables<MTLRenderCommandEncoder>(param1: Metal.MTLVisibleFunctionTable[], bufferRange: Swift.Range<Swift.Int>): void;
    /**
     * @paramLabel _
     * @paramLabel bufferRange
     */
    setVertexIntersectionFunctionTables<MTLRenderCommandEncoder>(param1: Metal.MTLIntersectionFunctionTable[], bufferRange: Swift.Range<Swift.Int>): void;
    /**
     * @paramLabel _
     * @paramLabel bufferRange
     */
    setFragmentIntersectionFunctionTables<MTLRenderCommandEncoder>(param1: Metal.MTLIntersectionFunctionTable[], bufferRange: Swift.Range<Swift.Int>): void;
    /**
     * @paramLabel _
     * @paramLabel bufferRange
     */
    setTileIntersectionFunctionTables<MTLRenderCommandEncoder>(param1: Metal.MTLIntersectionFunctionTable[], bufferRange: Swift.Range<Swift.Int>): void;
}