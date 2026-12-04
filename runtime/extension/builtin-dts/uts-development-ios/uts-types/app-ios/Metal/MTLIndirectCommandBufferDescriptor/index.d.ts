import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * An object that configures new 
 objects.
 */
export class MTLIndirectCommandBufferDescriptor extends ObjectiveC.NSObject{
    /**
     * The set of command types that you can encode into the indirect command buffer.
     */
    commandTypes: Metal.MTLIndirectCommandType
    /**
     * A Boolean value that determines where commands in the indirect command buffer get their pipeline state from when you execute them.
     */
    inheritPipelineState: Swift.Bool
    /**
     * A Boolean value that determines where commands in the indirect command buffer get their buffer arguments from when you execute them.
     */
    inheritBuffers: Swift.Bool
    /**
     * The maximum number of argument buffers that you can set per command for the vertex stage.
     */
    maxVertexBufferBindCount: Swift.Int
    /**
     * The maximum number of argument buffers that you can set per command for the fragment stage.
     */
    maxFragmentBufferBindCount: Swift.Int
    /**
     * The maximum number of argument buffers that you can set per command for the compute kernel.
     */
    maxKernelBufferBindCount: Swift.Int
    supportRayTracing: Swift.Bool
    constructor();
}