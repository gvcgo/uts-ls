import * as Metal from 'Metal';
import * as Swift from 'Swift';

/**
 * An object that contains graphics functions and configuration state to use in a render command.
 */
export interface MTLRenderPipelineState<MTLRenderPipelineState> extends NSObjectProtocol{
    /**
     * A string that identifies the render pipeline state object.
     */
    label: Swift.String
    /**
     * The device object that created the pipeline state object.
     */
    device: Metal.MTLDevice
    /**
     * The maximum number of threads that can be in a single threadgroup.
     */
    maxTotalThreadsPerThreadgroup: Swift.Int
    /**
     * A Boolean value that indicates whether the pipeline state object requires a threadgroup size equal to the tile size.
     */
    threadgroupSizeMatchesTileSize: Swift.Bool
    /**
     * The size, in bytes, of the render pipeline's imageblock for a single sample.
     */
    imageblockSampleLength: Swift.Int
    /**
     * Returns the imageblock memory length for the specified imageblock dimensions.
     * @paramLabel forDimensions
     */
    imageblockMemoryLength<MTLRenderPipelineState>(forDimensions: Metal.MTLSize): Swift.Int;
    /**
     * A Boolean value that indicates whether you can encode commands into an indirect command buffer using the render pipeline. 
     */
    supportIndirectCommandBuffers: Swift.Bool
    maxTotalThreadsPerObjectThreadgroup: Swift.Int
    maxTotalThreadsPerMeshThreadgroup: Swift.Int
    objectThreadExecutionWidth: Swift.Int
    meshThreadExecutionWidth: Swift.Int
    maxTotalThreadgroupsPerMeshGrid: Swift.Int
    gpuResourceID: Metal.MTLResourceID
    /**
     * Creates a function handle for a visible function.
     * @paramLabel function
     * @paramLabel stage
     */
    functionHandle<MTLRenderPipelineState>(_function: Metal.MTLFunction, stage: Metal.MTLRenderStages): Metal.MTLFunctionHandle;
    /**
     * Creates a new visible function table.
     * @paramLabel descriptor
     * @paramLabel stage
     */
    makeVisibleFunctionTable<MTLRenderPipelineState>(descriptor: Metal.MTLVisibleFunctionTableDescriptor, stage: Metal.MTLRenderStages): Metal.MTLVisibleFunctionTable;
    /**
     * Creates a new intersection function table.
     * @paramLabel descriptor
     * @paramLabel stage
     */
    makeIntersectionFunctionTable<MTLRenderPipelineState>(descriptor: Metal.MTLIntersectionFunctionTableDescriptor, stage: Metal.MTLRenderStages): Metal.MTLIntersectionFunctionTable;
    /**
     * Creates a new pipeline state object with additional callable functions.
     * @paramLabel additionalBinaryFunctions
     */
    makeRenderPipelineState<MTLRenderPipelineState>(additionalBinaryFunctions: Metal.MTLRenderPipelineFunctionsDescriptor): Metal.MTLRenderPipelineState;
}