import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * A color render target that specifies the color configuration and color operations for a render pipeline.
 */
export class MTLRenderPipelineColorAttachmentDescriptor extends ObjectiveC.NSObject{
    /**
     * The pixel format of the color attachment’s texture.
     */
    pixelFormat: Metal.MTLPixelFormat
    /**
     * A Boolean value that determines whether blending is enabled.
     */
    isBlendingEnabled: Swift.Bool
    /**
     * The source blend factor (SBF) used by the RGB blend operation.
     */
    sourceRGBBlendFactor: Metal.MTLBlendFactor
    /**
     * The destination blend factor (DBF) used by the RGB blend operation.
     */
    destinationRGBBlendFactor: Metal.MTLBlendFactor
    /**
     * The blend operation assigned for the RGB data.
     */
    rgbBlendOperation: Metal.MTLBlendOperation
    /**
     * The source blend factor (SBF) used by the alpha blend operation.
     */
    sourceAlphaBlendFactor: Metal.MTLBlendFactor
    /**
     * The destination blend factor (DBF) used by the alpha blend operation.
     */
    destinationAlphaBlendFactor: Metal.MTLBlendFactor
    /**
     * The blend operation assigned for the alpha data.
     */
    alphaBlendOperation: Metal.MTLBlendOperation
    /**
     * A bitmask that restricts which color channels are written into the texture.
     */
    writeMask: Metal.MTLColorWriteMask
    constructor();
}