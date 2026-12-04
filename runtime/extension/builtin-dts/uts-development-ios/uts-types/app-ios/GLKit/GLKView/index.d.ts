import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as OpenGLES from 'OpenGLES';
import * as CoreFoundation from 'CoreFoundation';
import * as GLKit from 'GLKit';

/**
 * A default implementation for views that draw their content using OpenGL ES.
 */
export class GLKView extends UIKit.UIView{
    /**
     * Initializes a new view.
     * @paramLabel frame
     * @paramLabel context
     */
    constructor(frame: CoreFoundation.CGRect, context: OpenGLES.EAGLContext);
    /**
     * The view’s delegate.
     */
    delegate: GLKit.GLKViewDelegate
    /**
     * The OpenGL ES context used when drawing the view’s contents.
     */
    context: OpenGLES.EAGLContext
    /**
     * The width, in pixels, of the underlying framebuffer object.
     */
    drawableWidth: Swift.Int
    /**
     * The height, in pixels, of the underlying framebuffer object.
     */
    drawableHeight: Swift.Int
    /**
     * The format of the color renderbuffer.
     */
    drawableColorFormat: GLKit.GLKViewDrawableColorFormat
    /**
     * The format of the depth renderbuffer
     */
    drawableDepthFormat: GLKit.GLKViewDrawableDepthFormat
    /**
     * The format of the stencil renderbuffer.
     */
    drawableStencilFormat: GLKit.GLKViewDrawableStencilFormat
    /**
     * The format of the multisampling buffer.
     */
    drawableMultisample: GLKit.GLKViewDrawableMultisample
    /**
     * Binds the underlying framebuffer object to OpenGL ES.
     */
    bindDrawable(): void;
    /**
     * Deletes the drawable object associated with the view.
     */
    deleteDrawable(): void;
    /**
     * Draws the contents of the view and returns them as a new image object.
     */
    snapshot: UIKit.UIImage
    /**
     * A Boolean value that indicates whether the view responds to messages that invalidate the view’s contents.
     */
    enableSetNeedsDisplay: Swift.Bool
    /**
     * Redraws the view’s contents immediately.
     */
    display(): void;
    /**
     * Initializes a new view.
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * Initializes a new view.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Initializes a new view.
     */
    constructor();
}