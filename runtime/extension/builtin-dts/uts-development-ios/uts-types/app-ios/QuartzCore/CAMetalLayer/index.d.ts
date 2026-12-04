import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as QuartzCore from 'QuartzCore';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * A Core Animation layer that Metal can render into, typically to be displayed onscreen.
 */
export class CAMetalLayer extends QuartzCore.CALayer{
    /**
     * The Metal device responsible for the layer’s drawable resources.
     */
    device: Metal.MTLDevice
    /**
     * The device object that the system recommends using for this layer.
     */
    preferredDevice: Metal.MTLDevice
    /**
     * The pixel format of the layer’s textures.
     */
    pixelFormat: Metal.MTLPixelFormat
    /**
     * A Boolean value that determines whether the layer’s textures are used only for rendering.
     */
    framebufferOnly: Swift.Bool
    /**
     * The size, in pixels, of textures for rendering layer content.
     */
    drawableSize: CoreFoundation.CGSize
    /**
     * Waits until a Metal drawable is available, and then returns it.
     */
    nextDrawable(): QuartzCore.CAMetalDrawable;
    /**
     * The number of Metal drawables in the resource pool managed by Core Animation.
     */
    maximumDrawableCount: Swift.Int
    /**
     * A Boolean value that determines whether the layer presents its content using a Core Animation transaction.
     */
    presentsWithTransaction: Swift.Bool
    /**
     * The color space of the rendered content.
     */
    colorspace: CoreGraphics.CGColorSpace
    /**
     * Enables extended dynamic range values onscreen.
     */
    wantsExtendedDynamicRangeContent: Swift.Bool
    /**
     * Metadata describing the tone mapping to apply to the extended dynamic range (EDR) values in the layer.
     */
    edrMetadata: QuartzCore.CAEDRMetadata
    /**
     * A Boolean value that determines whether requests for a new buffer expire if the system can’t satisfy them.
     */
    allowsNextDrawableTimeout: Swift.Bool
    developerHUDProperties: 
    constructor();
    /**
     * @paramLabel layer
     */
    constructor(layer: any);
}