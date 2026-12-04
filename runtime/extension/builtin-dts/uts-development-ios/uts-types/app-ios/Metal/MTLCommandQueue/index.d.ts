import * as Metal from 'Metal';
import * as Swift from 'Swift';

/**
 * A queue that organizes command buffers for the GPU to execute. 
 */
export interface MTLCommandQueue<MTLCommandQueue> extends NSObjectProtocol{
    /**
     * A string that identifies the command queue.
     */
    label: Swift.String
    /**
     * The device from which the command queue was created.
     */
    device: Metal.MTLDevice
    /**
     * Creates a command buffer using the specified description.
     */
    makeCommandBuffer<MTLCommandQueue>(): Metal.MTLCommandBuffer;
    /**
     * Creates a command buffer using the specified description.
     * @paramLabel descriptor
     */
    makeCommandBuffer<MTLCommandQueue>(descriptor: Metal.MTLCommandBufferDescriptor): Metal.MTLCommandBuffer;
    /**
     * Creates a command buffer that doesn't hold strong references to any objects required to execute the command buffer.
     */
    makeCommandBufferWithUnretainedReferences<MTLCommandQueue>(): Metal.MTLCommandBuffer;
    /**
     * Informs Xcode about when GPU Frame Capture starts and stops.
     */
    insertDebugCaptureBoundary<MTLCommandQueue>(): void;
}