import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';
import * as Swift from 'Swift';

/**
 * An object for customizing the compilation of a new compute pipeline state object.
 */
export class MTLComputePipelineDescriptor extends ObjectiveC.NSObject{
    /**
     * A string that identifies the object.
     */
    label: Swift.String
    /**
     * The compute kernel the pipeline calls.
     */
    computeFunction: Metal.MTLFunction
    /**
     * A Boolean value that indicates whether the threadgroup size must always be a multiple of the thread execution width.
     */
    threadGroupSizeIsMultipleOfThreadExecutionWidth: Swift.Bool
    /**
     * The maximum number of threads in a threadgroup that you can dispatch to the compute function.
     */
    maxTotalThreadsPerThreadgroup: Swift.Int
    /**
     * The organization of input and output data for the compute function. 
     */
    stageInputDescriptor: Metal.MTLStageInputOutputDescriptor
    /**
     * The buffer mutability options for a compute pipeline's kernel function.
     */
    buffers: Metal.MTLPipelineBufferDescriptorArray
    /**
     * A Boolean value that indicates whether you can encode commands that reference the pipeline state object into an indirect command buffer.
     */
    supportIndirectCommandBuffers: Swift.Bool
    /**
     * The dynamic libraries that contain any precompiled shader functions you want to link.
     */
    insertLibraries: Metal.MTLDynamicLibrary[]
    preloadedLibraries: Metal.MTLDynamicLibrary[]
    /**
     * The binary archives that contain any precompiled shader functions you want to link.
     */
    binaryArchives: Metal.MTLBinaryArchive[]
    /**
     * Resets all compute pipeline descriptor properties to their default values.
     */
    reset(): void;
    /**
     * The functions that you can specify as function arguments when encoding commands that use this pipeline.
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
    constructor();
}