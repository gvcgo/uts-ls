import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * A group of render targets that hold the results of a render pass.
 */
export class MTLRenderPassDescriptor extends ObjectiveC.NSObject{
    /**
     * An array of state information for attachments that store color data.
     */
    colorAttachments: Metal.MTLRenderPassColorAttachmentDescriptorArray
    /**
     * State information for an attachment that stores depth data.
     */
    depthAttachment: Metal.MTLRenderPassDepthAttachmentDescriptor
    /**
     * State information for an attachment that stores stencil data.
     */
    stencilAttachment: Metal.MTLRenderPassStencilAttachmentDescriptor
    /**
     * A buffer where the GPU writes visibility test results when fragments pass depth and stencil tests.
     */
    visibilityResultBuffer: Metal.MTLBuffer
    /**
     * The number of active layers that all attachments must have for layered rendering.
     */
    renderTargetArrayLength: Swift.Int
    /**
     * The per-sample size, in bytes, of the largest explicit imageblock layout in the render pass.
     */
    imageblockSampleLength: Swift.Int
    /**
     * The per-tile size, in bytes, of the persistent threadgroup memory allocation.
     */
    threadgroupMemoryLength: Swift.Int
    /**
     * The tile width, in pixels.
     */
    tileWidth: Swift.Int
    /**
     * The tile height, in pixels.
     */
    tileHeight: Swift.Int
    /**
     * The raster sample count for the render pass when the render pass doesn’t have explicit attachments.
     */
    defaultRasterSampleCount: Swift.Int
    /**
     * The width, in pixels, to constrain the render target to.
     */
    renderTargetWidth: Swift.Int
    /**
     * The height, in pixels, to constrain the render target to.
     */
    renderTargetHeight: Swift.Int
    /**
     * The rasterization rate map to use when executing the render pass.
     */
    rasterizationRateMap: Metal.MTLRasterizationRateMap
    /**
     * The array of sample buffers that the render pass can access.
     */
    sampleBufferAttachments: Metal.MTLRenderPassSampleBufferAttachmentDescriptorArray
    constructor();
    /**
     * Sets the programmable sample positions for a render pass.
     * @paramLabel _
     */
    setSamplePositions(param1: Metal.MTLSamplePosition[]): void;
    /**
     * Returns the programmable sample positions set for a render pass.
     */
    getSamplePositions(): Metal.MTLSamplePosition[];
}