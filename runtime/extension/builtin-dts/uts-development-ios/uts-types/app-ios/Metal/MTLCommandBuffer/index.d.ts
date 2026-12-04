import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * A container that stores encoded commands for the GPU to execute.
 */
export interface MTLCommandBuffer<MTLCommandBuffer> extends NSObjectProtocol{
    /**
     * The device from which this command buffer was created.
     */
    device: Metal.MTLDevice
    /**
     * The command queue that created the command buffer.
     */
    commandQueue: Metal.MTLCommandQueue
    /**
     * A Boolean value that indicates whether the command buffer maintains strong references to associated resource objects (textures, buffers) necessary to complete execution of any encoded commands.
     */
    retainedReferences: Swift.Bool
    /**
     * Settings that determine what and how the command buffer records information about execution errors.
     */
    errorOptions: Metal.MTLCommandBufferErrorOption
    /**
     * A string that identifies this object.
     */
    label: Swift.String
    /**
     * The host time, in seconds, when the CPU began scheduling this command buffer for execution.
     */
    kernelStartTime: Swift.Double
    /**
     * The host time, in seconds, when the CPU finished scheduling this command buffer for execution.
     */
    kernelEndTime: Swift.Double
    __logs: Metal.__MTLLogContainer
    /**
     * The host time, in seconds, when the GPU began executing this command buffer.
     */
    gpuStartTime: Swift.Double
    /**
     * The host time, in seconds, when the GPU finished executing this command buffer.
     */
    gpuEndTime: Swift.Double
    /**
     * Reserves a place for the command buffer on the associated command queue.
     */
    enqueue<MTLCommandBuffer>(): void;
    /**
     * Commits the command buffer for execution.
     */
    commit<MTLCommandBuffer>(): void;
    /**
     * Registers a block of code that Metal calls immediately after it schedules the command buffer for execution on the GPU.
     * @paramLabel _
     */
    addScheduledHandler<MTLCommandBuffer>(param1: (param0: (Metal.MTLCommandBuffer))=> void): void;
    /**
     * Registers a drawable presentation to occur at a specific host time.
     * @paramLabel _
     */
    present<MTLCommandBuffer>(param1: Metal.MTLDrawable): void;
    /**
     * Registers a drawable presentation to occur at a specific host time.
     * @paramLabel _
     * @paramLabel atTime
     */
    present<MTLCommandBuffer>(param1: Metal.MTLDrawable, atTime: Swift.Double): void;
    /**
     * Registers a drawable presentation to occur at a specific host time.
     * @paramLabel _
     * @paramLabel afterMinimumDuration
     */
    present<MTLCommandBuffer>(param1: Metal.MTLDrawable, afterMinimumDuration: Swift.Double): void;
    /**
     * Blocks execution of the current thread until the command buffer is scheduled.
     */
    waitUntilScheduled<MTLCommandBuffer>(): void;
    /**
     * Registers a block of code that Metal calls immediately after the GPU finishes executing the commands in the command buffer.
     * @paramLabel _
     */
    addCompletedHandler<MTLCommandBuffer>(param1: (param0: (Metal.MTLCommandBuffer))=> void): void;
    /**
     * Blocks execution of the current thread until execution of the command buffer is completed.
     */
    waitUntilCompleted<MTLCommandBuffer>(): void;
    /**
     * The current stage in the lifetime of the command buffer.
     */
    status: Metal.MTLCommandBufferStatus
    /**
     * The error that occurred when the command buffer was executed.
     */
    error: Error
    /**
     * Creates an object from a descriptor to encode a block information transfer (blit) pass into the command buffer.
     */
    makeBlitCommandEncoder<MTLCommandBuffer>(): Metal.MTLBlitCommandEncoder;
    /**
     * Creates an object from a descriptor to encode a rendering pass into the command buffer.
     * @paramLabel descriptor
     */
    makeRenderCommandEncoder<MTLCommandBuffer>(descriptor: Metal.MTLRenderPassDescriptor): Metal.MTLRenderCommandEncoder;
    /**
     * Creates an object to encode a sequential compute pass into the command buffer.
     * @paramLabel descriptor
     */
    makeComputeCommandEncoder<MTLCommandBuffer>(descriptor: Metal.MTLComputePassDescriptor): Metal.MTLComputeCommandEncoder;
    /**
     * Creates an object from a descriptor to encode a block information transfer (blit) pass into the command buffer.
     * @paramLabel descriptor
     */
    makeBlitCommandEncoder<MTLCommandBuffer>(descriptor: Metal.MTLBlitPassDescriptor): Metal.MTLBlitCommandEncoder;
    /**
     * Creates an object to encode a sequential compute pass into the command buffer.
     */
    makeComputeCommandEncoder<MTLCommandBuffer>(): Metal.MTLComputeCommandEncoder;
    /**
     * Creates an object to encode a sequential compute pass into the command buffer.
     * @paramLabel dispatchType
     */
    makeComputeCommandEncoder<MTLCommandBuffer>(dispatchType: Metal.MTLDispatchType): Metal.MTLComputeCommandEncoder;
    /**
     * Encodes a command that blocks the execution of the command buffer until the given event reaches the given value.
     * @paramLabel _
     * @paramLabel value
     */
    encodeWaitForEvent<MTLCommandBuffer>(param1: Metal.MTLEvent, value: Swift.UInt64): void;
    /**
     * Encodes a command that signals the given event, updating it to a new value.
     * @paramLabel _
     * @paramLabel value
     */
    encodeSignalEvent<MTLCommandBuffer>(param1: Metal.MTLEvent, value: Swift.UInt64): void;
    /**
     * Creates an object that can split the work of encoding commands for a single render pass.
     * @paramLabel descriptor
     */
    makeParallelRenderCommandEncoder<MTLCommandBuffer>(descriptor: Metal.MTLRenderPassDescriptor): Metal.MTLParallelRenderCommandEncoder;
    /**
     * Creates an object to encode a resource state pass into the command buffer.
     */
    makeResourceStateCommandEncoder<MTLCommandBuffer>(): Metal.MTLResourceStateCommandEncoder;
    /**
     * Creates an object from a descriptor to encode resource state pass into the command buffer.
     * @paramLabel with
     */
    resourceStateCommandEncoder<MTLCommandBuffer>(_with: Metal.MTLResourceStatePassDescriptor): Metal.MTLResourceStateCommandEncoder;
    /**
     * Creates an object to encode an acceleration structure pass into the command buffer.
     */
    makeAccelerationStructureCommandEncoder<MTLCommandBuffer>(): Metal.MTLAccelerationStructureCommandEncoder;
    /**
     * Creates an object to encode an acceleration structure pass into the command buffer.
     * @paramLabel descriptor
     */
    makeAccelerationStructureCommandEncoder<MTLCommandBuffer>(descriptor: Metal.MTLAccelerationStructurePassDescriptor): Metal.MTLAccelerationStructureCommandEncoder;
    /**
     * A string that identifies this object.
     * @paramLabel _
     */
    pushDebugGroup<MTLCommandBuffer>(param1: Swift.String): void;
    /**
     * A string that identifies this object.
     */
    popDebugGroup<MTLCommandBuffer>(): void;
    /**
     * Logged messages that were recorded when the queue executed the command buffer.
     */
    logs: Metal.MTLLogContainer
}