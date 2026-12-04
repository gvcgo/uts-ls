import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * Options for controlling a blit operation.
 */
export class MTLBlitOption{
    /**
     * Returns a new blit option from a specified raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * Copies the depth portion of a combined depth and stencil resource.
     */
    static depthFromDepthStencil: Metal.MTLBlitOption
    /**
     * Copies the stencil portion of a combined depth and stencil resource.
     */
    static stencilFromDepthStencil: Metal.MTLBlitOption
    /**
     * Copies PVRTC data to or from a buffer.
     */
    static rowLinearPVRTC: Metal.MTLBlitOption
}