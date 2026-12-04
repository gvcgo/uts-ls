import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';
import * as Swift from 'Swift';

/**
 * An object that configures new render pipeline state objects for tile shading. 
 */
export class MTLTileRenderPipelineDescriptor extends ObjectiveC.NSObject{
    /**
     * A string that identifies the tile pipeline descriptor.
     */
    label: Swift.String
    /**
     * The compute kernel or fragment function the pipeline calls.
     */
    tileFunction: Metal.MTLFunction
    /**
     * The number of samples in each fragment.
     */
    rasterSampleCount: Swift.Int
    /**
     * An array of attachments that store color data.
     */
    colorAttachments: Metal.MTLTileRenderPipelineColorAttachmentDescriptorArray
    /**
     * A Boolean value that indicates whether all threadgroups for this pipeline completely cover tiles.
     */
    threadgroupSizeMatchesTileSize: Swift.Bool
    /**
     * An array that contains the buffer mutability options for a render pipeline’s tile function. 
     */
    tileBuffers: Metal.MTLPipelineBufferDescriptorArray
    /**
     * The maximum number of threads in a threadgroup when dispatching a command using the pipeline.
     */
    maxTotalThreadsPerThreadgroup: Swift.Int
    /**
     * An array of binary archives to search for precompiled versions of the shader.
     */
    binaryArchives: Metal.MTLBinaryArchive[]
    preloadedLibraries: Metal.MTLDynamicLibrary[]
    /**
     * Functions that you can specify as function arguments for the tile shader when encoding commands that use the pipeline. 
     */
    linkedFunctions: Metal.MTLLinkedFunctions
    /**
     * A Boolean value that indicates whether you can use the pipeline to create new pipelines by adding binary functions to its callable functions list.
     */
    supportAddingBinaryFunctions: Swift.Bool
    /**
     * The maximum function call depth from the top-most shader function.
     */
    maxCallStackDepth: Swift.Int
    /**
     * Specifies the default rendering pipeline state values for the descriptor.
     */
    reset(): void;
    constructor();
}