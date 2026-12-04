import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as QuartzCore from 'QuartzCore';
import * as Foundation from 'Foundation';
import * as Metal from 'Metal';
import * as CoreFoundation from 'CoreFoundation';
import * as MetalKit from 'MetalKit';

/**
 * A specialized view that creates, configures, and displays Metal objects.
 */
export class MTKView extends UIKit.UIView{
    /**
     * Initializes a view with the specified frame rectangle and Metal device.
     * @paramLabel frame
     * @paramLabel device
     */
    constructor(frame: CoreFoundation.CGRect, device: Metal.MTLDevice);
    /**
     * Initializes a view with the specified frame rectangle and Metal device.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * The view’s delegate.
     */
    delegate: MetalKit.MTKViewDelegate
    /**
     * The device object the view uses to create its Metal objects.
     */
    device: Metal.MTLDevice
    /**
     * The drawable to use for the current frame.
     */
    currentDrawable: QuartzCore.CAMetalDrawable
    /**
     * A Boolean value that determines whether the drawable’s textures are used only for rendering.
     */
    framebufferOnly: Swift.Bool
    /**
     * The texture usage characteristics that the view uses when creating the depth and stencil textures.
     */
    depthStencilAttachmentTextureUsage: Metal.MTLTextureUsage
    /**
     * The texture usage characteristics that the view uses when creating multisample textures.
     */
    multisampleColorAttachmentTextureUsage: Metal.MTLTextureUsage
    /**
     * A Boolean value that determines whether the view presents its content using a Core Animation transaction.
     */
    presentsWithTransaction: Swift.Bool
    /**
     * The color pixel format for the current drawable’s texture.
     */
    colorPixelFormat: Metal.MTLPixelFormat
    /**
     * The format used to generate the 
 object.
     */
    depthStencilPixelFormat: Metal.MTLPixelFormat
    depthStencilStorageMode: Metal.MTLStorageMode
    /**
     * The sample count used to generate the 
 object.
     */
    sampleCount: Swift.Int
    /**
     * The color to use to clear the color target when creating a render pass descriptor.
     */
    clearColor: Metal.MTLClearColor
    /**
     * The depth value to use to clear the depth target when creating a render pass descriptor.
     */
    clearDepth: Swift.Double
    /**
     * The stencil value to use to clear the stencil target when creating a render pass descriptor.
     */
    clearStencil: Swift.UInt32
    /**
     * A packed depth and stencil texture associated with the 
 object’s texture.
     */
    depthStencilTexture: Metal.MTLTexture
    /**
     * The multisample color sample texture to render into.
     */
    multisampleColorTexture: Metal.MTLTexture
    /**
     * Releases the 
 and 
 objects.
     */
    releaseDrawables(): void;
    /**
     * Creates a render pass descriptor to draw into the current drawable.
     */
    currentRenderPassDescriptor: Metal.MTLRenderPassDescriptor
    /**
     * The rate at which the view redraws its contents.
     */
    preferredFramesPerSecond: Swift.Int
    /**
     * A Boolean value that indicates whether the view responds to 
.
     */
    enableSetNeedsDisplay: Swift.Bool
    /**
     * A Boolean value that controls whether to resize the drawable as the view changes size.
     */
    autoResizeDrawable: Swift.Bool
    /**
     * The current size of drawable textures.
     */
    drawableSize: CoreFoundation.CGSize
    /**
     * The recommended dimensions of the drawable.
     */
    preferredDrawableSize: CoreFoundation.CGSize
    /**
     * The device object that the system recommends using for this view.
     */
    preferredDevice: Metal.MTLDevice
    /**
     * A Boolean value that indicates whether the draw loop is paused.
     */
    isPaused: Swift.Bool
    /**
     * Redraws the view’s contents immediately.
     */
    draw(): void;
    /**
     * Initializes a view with the specified frame rectangle and Metal device.
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * Initializes a view with the specified frame rectangle and Metal device.
     */
    constructor();
}