import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * A command buffer that contains input/output commands that work with files in the file systems and Metal resources.
 */
export interface MTLIOCommandBuffer<MTLIOCommandBuffer> extends NSObjectProtocol{
    /**
     * Adds a closure that Metal calls immediately after the GPU finishes executing the commands in the input/output command buffer.
     * @paramLabel _
     */
    addCompletedHandler<MTLIOCommandBuffer>(param1: (param0: (Metal.MTLIOCommandBuffer))=> void): void;
    /**
     * Encodes a command that loads data from a file handle into CPU-accessible memory buffer.
     * @paramLabel _
     * @paramLabel size
     * @paramLabel sourceHandle
     * @paramLabel sourceHandleOffset
     */
    loadBytes<MTLIOCommandBuffer>(param1: Swift.UnsafeMutableRawPointer, size: Swift.Int, sourceHandle: Metal.MTLIOFileHandle, sourceHandleOffset: Swift.Int): void;
    /**
     * Encodes a command that loads data from a file handle into a GPU texture.
     * @paramLabel _
     * @paramLabel offset
     * @paramLabel size
     * @paramLabel sourceHandle
     * @paramLabel sourceHandleOffset
     */
    load<MTLIOCommandBuffer>(param1: Metal.MTLBuffer, offset: Swift.Int, size: Swift.Int, sourceHandle: Metal.MTLIOFileHandle, sourceHandleOffset: Swift.Int): void;
    /**
     * Encodes a command that loads data from a file handle into a GPU texture.
     * @paramLabel _
     * @paramLabel slice
     * @paramLabel level
     * @paramLabel size
     * @paramLabel sourceBytesPerRow
     * @paramLabel sourceBytesPerImage
     * @paramLabel destinationOrigin
     * @paramLabel sourceHandle
     * @paramLabel sourceHandleOffset
     */
    load<MTLIOCommandBuffer>(param1: Metal.MTLTexture, slice: Swift.Int, level: Swift.Int, size: Metal.MTLSize, sourceBytesPerRow: Swift.Int, sourceBytesPerImage: Swift.Int, destinationOrigin: Metal.MTLOrigin, sourceHandle: Metal.MTLIOFileHandle, sourceHandleOffset: Swift.Int): void;
    /**
     * Encodes a command that writes the input/output command buffer’s status to a buffer.
     * @paramLabel buffer
     * @paramLabel offset
     */
    copyStatus<MTLIOCommandBuffer>(buffer: Metal.MTLBuffer, offset: Swift.Int): void;
    /**
     * Submits the command buffer to the queue for execution on the GPU.
     */
    commit<MTLIOCommandBuffer>(): void;
    /**
     * Blocks the current thread until the GPU finishes executing the input/output command buffer and all of its completion handlers.
     */
    waitUntilCompleted<MTLIOCommandBuffer>(): void;
    /**
     * Submits a request to abandon a command buffer the queue is currently running.
     */
    tryCancel<MTLIOCommandBuffer>(): void;
    /**
     * Encodes a barrier into the command buffer.
     */
    addBarrier<MTLIOCommandBuffer>(): void;
    /**
     * Sets the current name for this input/output command encoder by adding it to the top of the debug name stack.
     * @paramLabel _
     */
    pushDebugGroup<MTLIOCommandBuffer>(param1: Swift.String): void;
    /**
     * Restores the previous name for this input/output command encoder by removing the top item of the debug name stack.
     */
    popDebugGroup<MTLIOCommandBuffer>(): void;
    /**
     * Reserves a place for the input/output command buffer in the input/output command queue without committing the command buffer.
     */
    enqueue<MTLIOCommandBuffer>(): void;
    /**
     * Encodes a command that pauses the command buffer’s execution until another part of your app signals a shared event.
     * @paramLabel _
     * @paramLabel value
     */
    waitForEvent<MTLIOCommandBuffer>(param1: Metal.MTLSharedEvent, value: Swift.UInt64): void;
    /**
     * Encodes a command that signals a shared event to other parts of your app.
     * @paramLabel _
     * @paramLabel value
     */
    signalEvent<MTLIOCommandBuffer>(param1: Metal.MTLSharedEvent, value: Swift.UInt64): void;
    /**
     * An optional name for the input/output command buffer.
     */
    label: Swift.String
    /**
     * Represents the state of the input/output command buffer.
     */
    status: Metal.MTLIOStatus
    /**
     * Stores the details of an error when the GPU experienced a problem with the input/output command buffer.
     */
    error: Error
}