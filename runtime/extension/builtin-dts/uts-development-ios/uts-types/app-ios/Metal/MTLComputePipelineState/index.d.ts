import * as Metal from 'Metal';
import * as Swift from 'Swift';

/**
 * An object that contains a compiled compute pipeline.
 */
export interface MTLComputePipelineState<MTLComputePipelineState> extends NSObjectProtocol{
    /**
     * A string that identifies the compute pipeline state object.
     */
    label: Swift.String
    /**
     * The Metal device object that created the pipeline state.
     */
    device: Metal.MTLDevice
    /**
     * The maximum number of threads in a threadgroup that you can dispatch to the pipeline.
     */
    maxTotalThreadsPerThreadgroup: Swift.Int
    /**
     * The number of threads that the GPU executes simultaneously.
     */
    threadExecutionWidth: Swift.Int
    /**
     * The length, in bytes, of statically allocated threadgroup memory.
     */
    staticThreadgroupMemoryLength: Swift.Int
    /**
     * Returns the imageblock memory length, in bytes, for the specified imageblock dimensions.
     * @paramLabel forDimensions
     */
    imageblockMemoryLength<MTLComputePipelineState>(forDimensions: Metal.MTLSize): Swift.Int;
    /**
     * A Boolean value that indicates whether the pipeline supports indirect command buffers.
     */
    supportIndirectCommandBuffers: Swift.Bool
    gpuResourceID: Metal.MTLResourceID
    /**
     * Creates a function handle for a visible function.
     * @paramLabel function
     */
    functionHandle<MTLComputePipelineState>(_function: Metal.MTLFunction): Metal.MTLFunctionHandle;
    /**
     * Creates a new pipeline state object with additional callable functions.
     * @paramLabel functions
     */
    makeComputePipelineStateWithAdditionalBinaryFunctions<MTLComputePipelineState>(functions: Metal.MTLFunction[]): Metal.MTLComputePipelineState;
    /**
     * Creates a new visible function table.
     * @paramLabel descriptor
     */
    makeVisibleFunctionTable<MTLComputePipelineState>(descriptor: Metal.MTLVisibleFunctionTableDescriptor): Metal.MTLVisibleFunctionTable;
    /**
     * Creates a new intersection function table.
     * @paramLabel descriptor
     */
    makeIntersectionFunctionTable<MTLComputePipelineState>(descriptor: Metal.MTLIntersectionFunctionTableDescriptor): Metal.MTLIntersectionFunctionTable;
}